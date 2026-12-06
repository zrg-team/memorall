import type { KernelHandle, Subprocess } from "unkernel/web";
import type {
	SandboxExecutionRequest,
	SandboxExecutionResult,
	SandboxLogEntry,
	SandboxReplEvalRequest,
	SandboxRunFileRequest,
} from "@/services/sandbox-container/types";
import { normalizeSandboxPath } from "@/services/filesystem/sandbox-paths";
import { NODE_GUEST_HELPER } from "./sandbox-alpine";
import { guestWorkspacePath } from "./sandbox-processes";

const MAX_BUFFER = 2 * 1024 * 1024;
const DEFAULT_FILE = "/workspace/.memorall-runtime.cjs";
const nodeOptions = { cwd: "/workspace", env: { NO_COLOR: "1" } };
const READY_LINE = "\0memorall-node-ready\n";
const HELPER_START_MS = 30_000;

/** A started Node.js process waiting for one request on stdin. */
interface NodeHelper {
	child: Subprocess;
	stdout: ReadableStreamDefaultReader<Uint8Array>;
	decoder: TextDecoder;
	/** Output after the ready line. */
	output: string;
}

async function startNodeHelper(
	vm: KernelHandle,
	signal: AbortSignal,
): Promise<NodeHelper> {
	signal.throwIfAborted();
	const child = await vm.spawn("node", [NODE_GUEST_HELPER], {
		...nodeOptions,
		pty: false,
	});
	const stop = () => child.kill("SIGKILL");
	signal.addEventListener("abort", stop, { once: true });
	const stdout = child.stdout.getReader();
	const decoder = new TextDecoder();
	let output = "";
	try {
		while (!output.includes(READY_LINE)) {
			const { value, done } = await stdout.read();
			if (done) {
				const stderr = await new Response(child.stderr).text();
				throw new Error(
					stderr.trim().slice(-12000) ||
						"The Linux Node.js process exited while starting.",
				);
			}
			output += decoder.decode(value, { stream: true });
			if (output.length > MAX_BUFFER)
				throw new Error("The Linux Node.js process wrote too much output.");
		}
	} catch (error) {
		stop();
		void child.close().catch(() => undefined);
		throw error;
	} finally {
		signal.removeEventListener("abort", stop);
	}
	output = output.slice(output.indexOf(READY_LINE) + READY_LINE.length);
	return { child, stdout, decoder, output };
}

async function writeRequest(helper: NodeHelper, message: string) {
	const writer = helper.child.stdin.getWriter();
	try {
		await writer.write(message);
		await writer.close();
	} finally {
		writer.releaseLock();
	}
}

/** stdout up to MAX_BUFFER and the end of stderr, until the process exits. */
async function collectOutput(helper: NodeHelper) {
	const stderr = new Response(helper.child.stderr)
		.text()
		.catch(() => "")
		.then((text) => text.slice(-12000));
	let stdout = helper.output;
	try {
		for (;;) {
			const { value, done } = await helper.stdout.read();
			if (done) break;
			stdout += helper.decoder.decode(value, { stream: true });
			if (stdout.length > MAX_BUFFER) {
				helper.child.kill("SIGKILL");
				throw new Error("The Linux Node.js output exceeded 2 MiB.");
			}
		}
		stdout += helper.decoder.decode();
	} finally {
		await stderr;
	}
	return { stdout, stderr: await stderr };
}

function failure(
	started: number,
	error: string,
	timedOut = false,
): SandboxExecutionResult {
	return {
		status: timedOut ? "timeout" : "error",
		error,
		durationMs: Date.now() - started,
		logs: [],
		truncatedLogs: 0,
	};
}

class GuestRepl {
	private readonly reader;
	private readonly writer;
	private readonly decoder = new TextDecoder();
	private remainder = "";
	private pending = Promise.resolve();

	constructor(private readonly child: Subprocess) {
		this.reader = child.stdout.getReader();
		this.writer = child.stdin.getWriter();
		void child.stderr.cancel().catch(() => undefined);
		void child.ended.catch(() => undefined);
	}

	evaluate(
		message: string,
		id: string,
		signal: AbortSignal,
	): Promise<SandboxExecutionResult> {
		const result = this.pending.then(async () => {
			signal.throwIfAborted();
			const stop = () => this.child.kill("SIGKILL");
			signal.addEventListener("abort", stop, { once: true });
			try {
				await this.writer.write(message);
				while (!signal.aborted) {
					for (
						let newline = this.remainder.indexOf("\n");
						newline >= 0;
						newline = this.remainder.indexOf("\n")
					) {
						const line = this.remainder.slice(0, newline);
						this.remainder = this.remainder.slice(newline + 1);
						if (line.startsWith(id + " "))
							return JSON.parse(line.slice(id.length + 1));
					}
					const { value, done } = await this.reader.read();
					if (done) throw new Error("The Linux Node.js REPL exited.");
					this.remainder += this.decoder.decode(value, { stream: true });
					if (this.remainder.length > MAX_BUFFER)
						throw new Error("The REPL exceeded its output limit.");
				}
				throw signal.reason;
			} finally {
				signal.removeEventListener("abort", stop);
			}
		});
		this.pending = result.then(
			() => undefined,
			() => undefined,
		);
		return result;
	}

	stop() {
		this.child.kill("SIGKILL");
	}
}

export class SandboxNode {
	private readonly repls = new Map<string, GuestRepl>();
	private startingRepls = 0;
	/**
	 * Node.js takes about a second to start in the guest. One process is
	 * started ahead, after a run, so the next run skips that wait. Each still
	 * runs a single request and exits, so runs share no state.
	 */
	private spare?: Promise<NodeHelper>;

	constructor(
		private readonly vm: KernelHandle,
		private readonly log: (logs: SandboxLogEntry[]) => void,
	) {}

	private async takeHelper(signal: AbortSignal): Promise<NodeHelper> {
		const spare = this.spare;
		this.spare = undefined;
		return (
			(await spare?.catch(() => undefined)) ?? startNodeHelper(this.vm, signal)
		);
	}

	private refillSpare(): void {
		if (this.spare) return;
		const spare = startNodeHelper(
			this.vm,
			AbortSignal.timeout(HELPER_START_MS),
		);
		spare.catch(() => undefined);
		this.spare = spare;
	}

	private async run(
		request: {
			operation: "code" | "file";
			code?: string;
			filename: string;
			maxLogEntries?: number;
			timeoutMs?: number;
		},
		signal: AbortSignal,
	): Promise<SandboxExecutionResult> {
		const started = Date.now();
		const timeout = AbortSignal.timeout(request.timeoutMs ?? 30_000);
		const abort = AbortSignal.any([signal, timeout]);
		const id = crypto.randomUUID();
		const message = `${JSON.stringify({ ...request, id })}\n`;
		let helper: NodeHelper | undefined;
		const stop = () => helper?.child.kill("SIGKILL");
		abort.addEventListener("abort", stop, { once: true });
		try {
			helper = await this.takeHelper(abort);
			abort.throwIfAborted();
			try {
				await writeRequest(helper, message);
			} catch {
				// The process ended before it got the request, which it never
				// ran, so a fresh one can take it.
				void helper.child.close().catch(() => undefined);
				helper = await startNodeHelper(this.vm, abort);
				await writeRequest(helper, message);
			}
			const { stdout, stderr } = await collectOutput(helper);
			abort.throwIfAborted();
			const line = stdout
				.split("\n")
				.reverse()
				.find((line) => line.startsWith(id + " "));
			if (!line)
				return failure(
					started,
					stderr.slice(-12000) ||
						"The Linux Node.js process exited without returning a result.",
				);
			const result = JSON.parse(
				line.slice(id.length + 1),
			) as SandboxExecutionResult;
			this.log(result.logs);
			return result;
		} catch (error) {
			if (signal.aborted) throw signal.reason;
			return failure(
				started,
				timeout.aborted
					? `The Linux Node.js run timed out after ${request.timeoutMs ?? 30_000} ms.`
					: error instanceof Error
						? error.message
						: String(error),
				timeout.aborted,
			);
		} finally {
			abort.removeEventListener("abort", stop);
			if (helper) void helper.child.close().catch(() => undefined);
			if (!signal.aborted) this.refillSpare();
		}
	}

	execute(request: SandboxExecutionRequest, signal: AbortSignal) {
		return this.run(
			{
				...request,
				operation: "code",
				filename: request.filename
					? guestWorkspacePath(normalizeSandboxPath(request.filename))
					: DEFAULT_FILE,
			},
			signal,
		);
	}

	async runFile(request: SandboxRunFileRequest, signal: AbortSignal) {
		const path = normalizeSandboxPath(request.path);
		return {
			...(await this.run(
				{
					...request,
					operation: "file",
					filename: guestWorkspacePath(path),
				},
				signal,
			)),
			path,
		};
	}

	async createRepl(signal: AbortSignal) {
		if (this.repls.size + this.startingRepls >= 8)
			throw new Error("Too many Linux sandbox REPLs.");
		this.startingRepls++;
		try {
			const child = await this.vm.spawn("node", [NODE_GUEST_HELPER, "repl"], {
				...nodeOptions,
				pty: false,
				signal,
			});
			const replId = crypto.randomUUID();
			this.repls.set(replId, new GuestRepl(child));
			void child.ended.then(
				() => this.repls.delete(replId),
				() => this.repls.delete(replId),
			);
			return { replId };
		} finally {
			this.startingRepls--;
		}
	}

	closeRepls(): void {
		for (const repl of this.repls.values()) repl.stop();
		this.repls.clear();
	}

	async evaluate(request: SandboxReplEvalRequest, signal: AbortSignal) {
		const repl = this.repls.get(request.replId);
		if (!repl) throw new Error(`REPL not found: ${request.replId}`);
		const id = crypto.randomUUID();
		const timeout = AbortSignal.timeout(request.timeoutMs ?? 30_000);
		const started = Date.now();
		try {
			const message =
				JSON.stringify({
					id,
					operation: "repl",
					filename: DEFAULT_FILE,
					code: request.code,
				}) + "\n";
			const result = await repl.evaluate(
				message,
				id,
				AbortSignal.any([signal, timeout]),
			);
			this.log(result.logs);
			return result;
		} catch (error) {
			repl.stop();
			this.repls.delete(request.replId);
			if (signal.aborted) throw signal.reason;
			return failure(
				started,
				error instanceof Error ? error.message : String(error),
				timeout.aborted,
			);
		}
	}
}
