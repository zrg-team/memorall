import type { KernelHandle, Pty } from "unkernel/web";
import { sandboxGuestEnvironment } from "./sandbox-registry";
import type {
	SandboxCommandResult,
	SandboxExecuteCommandRequest,
	SandboxListenCommandRequest,
} from "@/services/sandbox-container/types";

const MAX_PROCESSES = 16;
const MAX_RETAINED = 64;
const MAX_CHARS = 256_000;

export const guestWorkspacePath = (path = "/") =>
	`/workspace${path === "/" ? "" : path}`;

/**
 * Like vm.exec(), and hands each line of stdout to `onLine` as it comes.
 * Keeps the last `maxBuffer` characters of stdout and of stderr.
 */
export async function execLines(
	vm: KernelHandle,
	file: string,
	args: string[],
	options: {
		cwd?: string;
		user?: string;
		signal: AbortSignal;
		maxBuffer: number;
	},
	onLine: (line: string) => void,
): Promise<{ exitCode: number | null; stdout: string; stderr: string }> {
	const { signal, maxBuffer } = options;
	signal.throwIfAborted();
	const child = await vm.spawn(file, args, {
		cwd: options.cwd,
		user: options.user,
		pty: false,
		signal,
	});
	const kill = () => child.kill("SIGKILL");
	signal.addEventListener("abort", kill, { once: true });
	if (signal.aborted) kill();
	try {
		const stderr = new Response(child.stderr).text().catch(() => "");
		const reader = child.stdout.getReader();
		const decoder = new TextDecoder();
		let stdout = "";
		let partial = "";
		for (;;) {
			const { value: bytes, done } = await reader.read();
			if (done) break;
			const value = decoder.decode(bytes, { stream: true });
			stdout = (stdout + value).slice(-maxBuffer);
			const lines = (partial + value).split("\n");
			partial = (lines.pop() ?? "").slice(-maxBuffer);
			for (const line of lines) onLine(line);
		}
		if (partial) onLine(partial);
		const end = await child.ended;
		signal.throwIfAborted();
		return {
			exitCode: end.type === "exit" ? end.code : null,
			stdout,
			stderr: (await stderr).slice(-maxBuffer),
		};
	} finally {
		signal.removeEventListener("abort", kill);
		void child.close().catch(() => undefined);
	}
}

class GuestProcess {
	readonly id = crypto.randomUUID();
	readonly startedAt = Date.now();
	readonly chunks: Array<{ stdout: string; stderr: string }> = [];
	updatedAt = this.startedAt;
	status: SandboxCommandResult["status"] = "running";
	exitCode?: number;
	private chars = 0;
	private firstOffset = 0;
	private requestedStop = false;
	private readonly waiters = new Set<() => void>();

	get nextOffset(): number {
		return this.firstOffset + this.chunks.length;
	}

	constructor(
		readonly pty: Pty,
		readonly command: string,
		readonly cwd: string,
		private readonly stopGracefully: boolean,
		private readonly keepRecentOutput: boolean,
		timeoutMs?: number,
	) {
		const timer =
			timeoutMs === undefined
				? undefined
				: setTimeout(() => this.stop(), timeoutMs);
		const decoder = new TextDecoder();
		void Promise.all([
			pty.output.pipeTo(
				new WritableStream<Uint8Array>({
					write: (bytes) =>
						this.append(decoder.decode(bytes, { stream: true })),
					close: () => this.append(decoder.decode()),
				}),
			),
			pty.ended,
		])
			.then(
				([, end]) => {
					this.exitCode =
						end.type === "exit"
							? end.code
							: end.type === "signal"
								? 128 + end.signal
								: undefined;
					this.status = this.requestedStop
						? "stopped"
						: this.exitCode === 0
							? "completed"
							: "failed";
				},
				(error: unknown) => {
					this.append(
						error instanceof Error ? error.message : String(error),
						true,
					);
					this.status = this.requestedStop ? "stopped" : "failed";
				},
			)
			.finally(() => {
				clearTimeout(timer);
				this.notify();
			});
	}

	private append(text: string, error = false): void {
		if (this.keepRecentOutput) return this.appendRecent(text, error);
		if (!text || this.chars >= MAX_CHARS) return;
		const retained = text.slice(0, MAX_CHARS - this.chars);
		this.chars += retained.length;
		const output =
			this.chars === MAX_CHARS
				? `${retained}\n[Linux sandbox output limit reached]\n`
				: retained;
		this.chunks.push({
			stdout: error ? "" : output,
			stderr: error ? output : "",
		});
		this.notify();
	}

	private appendRecent(text: string, error = false): void {
		if (!text) return;
		const output = text.slice(-MAX_CHARS);
		this.chunks.push({
			stdout: error ? "" : output,
			stderr: error ? output : "",
		});
		this.chars += output.length;
		if (this.chars > MAX_CHARS) {
			let drop = 0;
			while (this.chars > MAX_CHARS) {
				const chunk = this.chunks[drop++];
				this.chars -= chunk.stdout.length + chunk.stderr.length;
			}
			this.chunks.splice(0, drop);
			this.firstOffset += drop;
		}
		this.notify();
	}

	private notify(): void {
		this.updatedAt = Date.now();
		for (const wake of this.waiters) wake();
	}

	stop(): void {
		if (this.status !== "running" || this.requestedStop) return;
		this.requestedStop = true;
		if (!this.stopGracefully) {
			this.pty.kill("SIGKILL");
			return;
		}
		this.pty.kill("SIGTERM");
		const timer = setTimeout(() => {
			this.pty.kill("SIGKILL");
			void this.pty.close().catch(() => undefined);
		}, 5_000);
		void this.pty.ended
			.catch(() => undefined)
			.finally(() => clearTimeout(timer));
	}

	private wait(timeoutMs: number, signal: AbortSignal): Promise<void> {
		return new Promise((resolve) => {
			const wake = () => {
				clearTimeout(timer);
				signal.removeEventListener("abort", wake);
				this.waiters.delete(wake);
				resolve();
			};
			const timer = setTimeout(wake, timeoutMs);
			signal.addEventListener("abort", wake, { once: true });
			this.waiters.add(wake);
		});
	}

	async read(
		offset: number,
		waitMs: number,
		signal: AbortSignal,
	): Promise<SandboxCommandResult> {
		signal.throwIfAborted();
		if (offset >= this.nextOffset && this.status === "running" && waitMs > 0)
			await this.wait(waitMs, signal);
		signal.throwIfAborted();
		const chunks = this.chunks.slice(Math.max(0, offset - this.firstOffset));
		return {
			commandId: this.id,
			command: this.command,
			cwd: this.cwd,
			status: this.status,
			completed: this.status !== "running",
			chunks,
			stdout: chunks.map((chunk) => chunk.stdout).join(""),
			stderr: chunks.map((chunk) => chunk.stderr).join(""),
			nextOffset: this.nextOffset,
			exitCode: this.exitCode,
			startedAt: this.startedAt,
			updatedAt: this.updatedAt,
		};
	}
}

export class SandboxProcesses {
	private readonly processes = new Map<string, GuestProcess>();
	private starting = 0;

	constructor(private readonly vm: KernelHandle) {}

	private get(id: string): GuestProcess {
		const process = this.processes.get(id);
		if (!process) throw new Error(`Command ${id} not found`);
		return process;
	}

	async start(
		request: SandboxExecuteCommandRequest,
		signal: AbortSignal,
		options?: {
			user?: string;
			stopGracefully?: boolean;
			keepRecentOutput?: boolean;
			size?: { cols: number; rows: number };
		},
	) {
		const running = [...this.processes.values()].filter(
			(process) => process.status === "running",
		).length;
		if (running + this.starting >= MAX_PROCESSES)
			throw new Error("Too many Linux sandbox processes");
		const cwd = request.cwd ?? "/";
		this.starting++;
		let pty: Pty;
		try {
			pty = await this.vm.spawn("/bin/sh", ["-c", request.command], {
				cwd: guestWorkspacePath(cwd),
				user: options?.user,
				...options?.size,
				env: { ...sandboxGuestEnvironment, TERM: "dumb", ...request.env },
				signal,
			});
		} finally {
			this.starting--;
		}
		const process = new GuestProcess(
			pty,
			request.command,
			cwd,
			options?.stopGracefully ?? false,
			options?.keepRecentOutput ?? false,
			request.commandTimeoutMs,
		);
		this.processes.set(process.id, process);
		for (const item of this.processes.values()) {
			if (this.processes.size <= MAX_RETAINED) break;
			if (item.status !== "running") this.processes.delete(item.id);
		}
		const cancel = () => process.stop();
		signal.addEventListener("abort", cancel, { once: true });
		try {
			return await process.read(0, request.waitTimeoutMs ?? 10_000, signal);
		} finally {
			signal.removeEventListener("abort", cancel);
		}
	}

	read(
		{
			commandId,
			offset = 0,
			waitTimeoutMs = 10_000,
		}: SandboxListenCommandRequest,
		signal: AbortSignal,
	) {
		return this.get(commandId).read(offset, waitTimeoutMs, signal);
	}

	async write(id: string, input: string, appendNewline = true) {
		await this.get(id).pty.write(appendNewline ? `${input}\n` : input);
		return { commandId: id, sent: true };
	}

	stop(id: string) {
		this.get(id).stop();
		return { commandId: id, stopped: true };
	}

	waitForExit(id: string) {
		return this.get(id).pty.ended;
	}

	async stopApplication(id: string): Promise<void> {
		if (!this.isRunning(id)) return;
		this.stop(id);
		let timer: ReturnType<typeof setTimeout> | undefined;
		try {
			await Promise.race([
				this.waitForExit(id).catch(() => undefined),
				new Promise<void>((resolve) => {
					timer = setTimeout(resolve, 8_000);
				}),
			]);
		} finally {
			clearTimeout(timer);
		}
	}

	isRunning(id: string): boolean {
		return this.processes.get(id)?.status === "running";
	}

	resize(id: string, cols: number, rows: number) {
		this.processes.get(id)?.pty.resize(cols, rows);
	}

	async stopAll(): Promise<void> {
		const active = [...this.processes.values()].filter(
			(process) => process.status === "running",
		);
		for (const process of active) process.stop();
		await Promise.allSettled(active.map((process) => process.pty.ended));
		this.processes.clear();
	}

	list() {
		return {
			commands: [...this.processes.values()].map((process) => ({
				commandId: process.id,
				command: process.command,
				cwd: process.cwd,
				status: process.status,
				startedAt: process.startedAt,
				updatedAt: process.updatedAt,
				nextOffset: process.nextOffset,
				outputTail: process.chunks
					.slice(-8)
					.map(({ stdout, stderr }) => stdout + stderr)
					.join("")
					.slice(-4000),
			})),
		};
	}
}
