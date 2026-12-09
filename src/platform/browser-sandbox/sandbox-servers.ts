import type { KernelHandle, MemoryFs } from "unkernel/web";
import type {
	SandboxServerInfo,
	SandboxServerRenderUrlRequest,
	SandboxStartServerRequest,
	SandboxStartServerResult,
} from "@/services/sandbox-container/types";
import { FRAMEWORK_TEMPLATES } from "../../../public/sandbox/core/sandbox-templates.js";
import { parseListeningPorts } from "./sandbox-listening-ports";
import { guestWorkspacePath, type SandboxProcesses } from "./sandbox-processes";
import { installSandboxPackages } from "./sandbox-registry";

const prefix = `${import.meta.env.BASE_URL}sandbox-linux/`;
const quote = (text: string) => "'" + text.replaceAll("'", "'\\''") + "'";

export function checkSandboxPort(port: number): void {
	if (!Number.isInteger(port) || port < 1 || port > 65535)
		throw new Error("Invalid Linux sandbox preview port");
}

export class SandboxServers {
	private readonly active = new Map<
		number,
		{ info: SandboxServerInfo; commandId: string }
	>();
	private readonly starting = new Set<number>();
	private readonly grants = new Map<number, string>();

	constructor(
		private readonly vm: KernelHandle,
		private readonly processes: SandboxProcesses,
		private readonly files: MemoryFs,
		private readonly writeFile: (
			path: string,
			content: string,
		) => Promise<unknown>,
	) {}

	private url(port: number, path = "/"): string {
		let token = this.grants.get(port);
		if (!token) {
			token = crypto.randomUUID();
			this.grants.set(port, token);
		}
		const safePath = new URL(
			path.startsWith("/") ? `.${path}` : path,
			"http://127.0.0.1/",
		);
		return new URL(
			`${prefix}${token}/${port}${safePath.pathname}${safePath.search}${safePath.hash}`,
			self.location.origin,
		).href;
	}

	authorized(port: number, token: string): boolean {
		return this.grants.get(port) === token;
	}

	/**
	 * Every web server listening in the guest, whoever started it: one from
	 * a terminal, in a container (they share the guest's network), or from
	 * an app. A port that does not answer HTTP (a database) is left out.
	 */
	async listening(signal: AbortSignal): Promise<{ ports: number[] }> {
		const read = await this.vm.exec(
			"cat",
			["/proc/net/tcp", "/proc/net/tcp6"],
			{
				signal,
				maxBuffer: 1024 * 1024,
			},
		);
		const answers = await Promise.all(
			parseListeningPorts(read.stdout).map(async (port) => {
				try {
					const response = await this.vm.fetch(`http://127.0.0.1:${port}/`, {
						method: "HEAD",
						signal: AbortSignal.any([signal, AbortSignal.timeout(2_000)]),
					});
					await response.body?.cancel();
					return port;
				} catch {
					return null;
				}
			}),
		);
		return {
			ports: answers.filter((port): port is number => port !== null),
		};
	}

	private async checkServer(port: number, signal: AbortSignal) {
		const socket = await this.vm.connect(port, { timeout: 1500, signal });
		socket.close();
	}

	async renderUrl(
		{ port, path }: SandboxServerRenderUrlRequest,
		signal: AbortSignal,
	) {
		checkSandboxPort(port);
		await this.checkServer(port, signal);
		return { port, url: this.url(port, path) };
	}

	async start(
		request: SandboxStartServerRequest,
		signal: AbortSignal,
	): Promise<SandboxStartServerResult> {
		const { port, rootDir = "/", template } = request;
		checkSandboxPort(port);
		this.list();
		if (this.active.has(port) || this.starting.has(port))
			throw new Error(
				`A Linux sandbox server is already running on port ${port}.`,
			);
		this.starting.add(port);
		let commandId: string | undefined;
		try {
			const project = rootDir === "/" ? "" : rootDir;
			const manifestPath = `${project}/package.json`;
			const createdFiles: string[] = [];
			if (template) {
				if (this.files.exists(rootDir) && this.files.list(rootDir).length)
					throw new Error(
						"Choose an empty directory for the sandbox template.",
					);
				const files = FRAMEWORK_TEMPLATES[template];
				if (!files) throw new Error(`Unknown sandbox template: ${template}`);
				for (const [path, content] of Object.entries(files)) {
					const target = project + path;
					const body = String(content).replace(
						"app.listen(3000,",
						"app.listen(Number(process.env.PORT || 3000),",
					);
					await this.writeFile(target, body);
					createdFiles.push(target);
				}
				if (template === "express") {
					await this.writeFile(
						manifestPath,
						JSON.stringify({
							private: true,
							dependencies: { express: "^5.1.0" },
						}),
					);
					createdFiles.push(manifestPath);
				}
				if (request.autoInstall !== false)
					await installSandboxPackages(
						this.vm,
						{},
						signal,
						guestWorkspacePath(rootDir),
					);
			}
			const manifest = this.files.exists(manifestPath)
				? JSON.parse(this.files.readText(manifestPath))
				: {};
			const dependencies = {
				...manifest.dependencies,
				...manifest.devDependencies,
			};
			const kind =
				request.kind ??
				(dependencies.next ? "next" : dependencies.vite ? "vite" : "express");
			const entry = request.entryPath ?? `${project}/server.js`;
			const command =
				kind === "express"
					? `exec node ${quote(guestWorkspacePath(entry))}`
					: `exec npm run dev -- ${kind === "vite" ? "--host 127.0.0.1 --strictPort" : "--hostname 127.0.0.1"} --port ${port}`;
			const started = await this.processes.start(
				{
					cwd: rootDir,
					command,
					env: { PORT: String(port) },
					waitTimeoutMs: 0,
				},
				signal,
			);
			commandId = started.commandId;
			const startedAt = Date.now();
			for (;;) {
				try {
					await this.checkServer(port, signal);
					break;
				} catch (error) {
					const current = await this.processes.read(
						{ commandId, waitTimeoutMs: 0 },
						signal,
					);
					if (current.completed || Date.now() - startedAt > 45_000)
						throw new Error(
							current.stderr ||
								current.stdout ||
								`Linux server did not open port ${port}.`,
							{ cause: error },
						);
					await new Promise((resolve) => setTimeout(resolve, 150));
				}
			}
			const renderUrl = this.url(port);
			const info = { kind, port, rootDir, url: renderUrl, renderUrl };
			this.active.set(port, { info, commandId });
			return { ...info, createdFiles };
		} catch (error) {
			if (commandId) this.processes.stop(commandId);
			throw error;
		} finally {
			this.starting.delete(port);
		}
	}

	stop(port: number) {
		const server = this.active.get(port);
		if (!server) throw new Error(`Sandbox server not found on port ${port}.`);
		this.processes.stop(server.commandId);
		this.active.delete(port);
		this.grants.delete(port);
		return { port };
	}

	revokeAll(): void {
		this.active.clear();
		this.grants.clear();
	}

	list() {
		const running = new Set<string>(
			this.processes
				.list()
				.commands.filter(({ status }) => status === "running")
				.map(({ commandId }) => commandId),
		);
		for (const [port, server] of this.active) {
			if (running.has(server.commandId)) continue;
			this.active.delete(port);
			this.grants.delete(port);
		}
		return { servers: [...this.active.values()].map(({ info }) => info) };
	}
}
