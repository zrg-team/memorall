/// <reference types="vite/client" />

import { createKernel, fetchOver, type KernelHandle } from "unkernel/web";
import kernelUrl from "unkernel/unkernel.wasm?url";
import type {
	SandboxExecuteCommandRequest,
	SandboxExecutionRequest,
	SandboxListenCommandRequest,
	SandboxLogEntry,
	SandboxGetLogsRequest,
	SandboxHandleSwRequestPayload,
	SandboxNetworkFetchRequest,
	SandboxNpmInstallRequest,
	SandboxNpmInstallFromPackageJsonRequest,
	SandboxReplEvalRequest,
	SandboxRunFileRequest,
	SandboxRestoreSnapshotRequest,
	SandboxSendCommandInputRequest,
	SandboxServerRequest,
	SandboxServerRenderUrlRequest,
	SandboxStartServerRequest,
	SandboxStopServerRequest,
	SandboxStopCommandRequest,
} from "@/services/sandbox-container/types";
import { MessagePortRuntimeHost } from "../transports";
import {
	alpineToolMounts,
	installAlpineTools,
	loadAlpineDisk,
} from "./sandbox-alpine";
import { SandboxNode } from "./sandbox-node";
import { DisplayInputQueue, LinuxDisplayFrames } from "./sandbox-display";
import { debianAppDataDisk } from "./sandbox-debian";
import { SandboxLinuxApps } from "./sandbox-linux-apps";
import type { SandboxOperationPayloadMap } from "@/services/sandbox-container/types";
import {
	createSandboxNetwork,
	fetchSandboxRegistry,
	installSandboxPackages,
	listSandboxPackages,
} from "./sandbox-registry";
import { guestWorkspacePath, SandboxProcesses } from "./sandbox-processes";
import { createSandboxWorkspace } from "./sandbox-workspace";
import { cookieConnect } from "./sandbox-cookie-transport";
import { PreviewCookieJar } from "./sandbox-cookies";
import { prepareSandboxSnapshot } from "./sandbox-snapshot";
import { checkSandboxPort, SandboxServers } from "./sandbox-servers";
import { inlineClassicScripts } from "../../../public/sandbox-linux/preview-document.js";

const WORKSPACE_ALIASES = new Set([
	"workspace",
	"dev",
	"proc",
	"sys",
	"tmp",
	"etc",
	"root",
	"home",
	"run",
	"usr",
	"var",
	"bin",
	"sbin",
	"lib",
	"mnt",
	"opt",
]);
const PREVIEW_LIMIT = 512 * 1024;
const SHUTDOWN_SYNC_MS = 6_000;

async function requestServer(
	vm: KernelHandle,
	request: SandboxServerRequest,
	signal: AbortSignal,
) {
	const { port, method = "GET", path = "/" } = request;
	checkSandboxPort(port);
	const url = new URL(
		`http://127.0.0.1:${port}${path.startsWith("/") ? path : `/${path}`}`,
	);
	const response = await vm.fetch(url, {
		method,
		headers: request.headers,
		body: request.body,
		signal,
	});
	const contentType = response.headers.get("content-type") ?? "";
	const reader = response.body?.getReader();
	const decoder = new TextDecoder();
	let body = "";
	let remaining = PREVIEW_LIMIT;
	if (reader) {
		try {
			while (remaining > 0) {
				const { value, done } = await reader.read();
				if (done) break;
				body += decoder.decode(value.subarray(0, remaining), { stream: true });
				remaining -= value.byteLength;
			}
			body += decoder.decode();
		} finally {
			await reader.cancel();
		}
	}
	return {
		port,
		url: url.href,
		status: response.status,
		ok: response.ok,
		contentType,
		headers: Object.fromEntries(response.headers),
		responseType:
			request.responseType && request.responseType !== "auto"
				? request.responseType
				: contentType.includes("json")
					? "json"
					: contentType.includes("text/html")
						? "html"
						: "text",
		body,
	};
}

/** A page's request that must not carry cookies (fetch's credentials: "omit"). */
const OMIT_CREDENTIALS = "x-memorall-credentials";
/** Where a page's document.cookie writes reach the preview's cookie jar. */
const COOKIE_PATH = "/__memorall_cookies__";
/** The cookies a page's script may read, sent with each relayed response. */
const COOKIE_HEADER = "x-memorall-cookies";

async function proxyGuestPreview(
	vm: KernelHandle,
	request: Pick<
		SandboxHandleSwRequestPayload,
		"port" | "method" | "path" | "headers" | "body"
	>,
	signal: AbortSignal,
	cookies?: PreviewCookieJar,
) {
	const { port, method, path } = request;
	checkSandboxPort(port);
	if (
		!path.startsWith("/") ||
		!["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"].includes(
			method,
		)
	)
		throw new Error("Invalid Linux preview request.");
	const headers = { ...request.headers };
	const omit = headers[OMIT_CREDENTIALS] === "omit";
	delete headers[OMIT_CREDENTIALS];
	const jar = omit ? undefined : cookies;
	const url = new URL(`http://127.0.0.1:${port}${path}`);
	const init = {
		method,
		headers,
		body: request.body ?? undefined,
		signal,
	};
	// Cookies go on the wire: a browser's Request and Response drop them.
	const response = jar
		? await fetchOver(
				cookieConnect(
					(guestPort, options) => vm.connect(guestPort, options),
					jar.header(path),
					(values) => {
						for (const value of values) jar.setFromResponse(value, path);
					},
				),
				url,
				init,
			)
		: await vm.fetch(url, init);
	const chunks: Uint8Array<ArrayBuffer>[] = [];
	let size = 0;
	const reader = response.body?.getReader();
	if (reader) {
		try {
			for (;;) {
				const { value, done } = await reader.read();
				if (done) break;
				size += value.byteLength;
				if (size > 8 * 1024 * 1024)
					throw new Error("Linux preview response exceeds 8 MiB.");
				chunks.push(value.slice());
			}
		} finally {
			await reader.cancel();
		}
	}
	const responseHeaders: Record<string, string> = {};
	response.headers.forEach((value, name) => {
		if (name !== "set-cookie") responseHeaders[name] = value;
	});
	return {
		status: response.status,
		statusText: response.statusText,
		headers: responseHeaders,
		contentType: response.headers.get("content-type"),
		location: response.headers.get("location"),
		body: await new Blob(chunks).arrayBuffer(),
		cookies: cookies?.visible() ?? [],
	};
}

function base64(body: ArrayBuffer) {
	const bytes = new Uint8Array(body);
	let text = "";
	for (let offset = 0; offset < bytes.length; offset += 0x8000)
		text += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
	return btoa(text);
}

self.addEventListener(
	"message",
	({ data: port }: MessageEvent<MessagePort>) => {
		const workspace = createSandboxWorkspace();
		const displayFrames = new LinuxDisplayFrames();
		// The guest's servers' cookies, for its pages in the computer's browser.
		const cookies = new PreviewCookieJar();
		const logs: SandboxLogEntry[] = [];
		const log = (entries: SandboxLogEntry[]) => {
			logs.push(...entries);
			if (logs.length > 500) logs.splice(0, logs.length - 500);
		};
		const dataDisk = debianAppDataDisk();
		const vm = Promise.all([loadAlpineDisk(), dataDisk]).then(
			([distro, disk]) =>
				createKernel({
					kernel: new URL(kernelUrl, self.location.href),
					// The bundler hashes the kernel's file name, so the browser's
					// caching rules apply instead of a revalidation on every boot.
					kernelFetch: { cache: "default" },
					distro,
					disks: [disk.spec],
					memoryMiB: 2048,
					memoryFallbackMiB: [1536, 1024, 768],
					// Compressed swap in guest memory lets compilers and package
					// installs outgrow memoryMiB instead of meeting the OOM killer.
					zram: true,
					cpus: 1,
					worker: false,
					display: { width: 800, height: 600 },
					mounts: { ...alpineToolMounts, "/workspace": workspace.files },
					net: createSandboxNetwork(),
					log: (message) =>
						log([{ level: "info", message, timestamp: Date.now() }]),
				}),
		);
		let booted: KernelHandle | undefined;
		const displayInput = new DisplayInputQueue(() => booted?.evdev);
		void vm.then(
			(kernel) => {
				booted = kernel;
			},
			() => undefined,
		);
		const initialized = vm.then(async (kernel) => {
			await installAlpineTools(kernel);
			const processes = new SandboxProcesses(kernel);
			return {
				initializedAt: Date.now(),
				processes,
				apps: new SandboxLinuxApps(kernel, processes),
				node: new SandboxNode(kernel, log),
				servers: new SandboxServers(
					kernel,
					processes,
					workspace.files,
					(path, content) =>
						workspace.request("fs.writeFile", { path, content }),
				),
			};
		});
		const aliases = new Set(WORKSPACE_ALIASES);
		let installingAliases = Promise.resolve();

		async function prepareCwd(cwd = "/"): Promise<void> {
			if (workspace.files.stat(cwd)?.type !== "dir")
				throw new Error(`Sandbox working directory does not exist: ${cwd}`);
			// Keep logical workspace roots available by absolute path, as in the desktop guest.
			const names = workspace.files
				.list("/")
				.filter((name) => !aliases.has(name));
			if (names.length === 0) return installingAliases;
			for (const name of names) aliases.add(name);
			installingAliases = installingAliases
				.catch(() => undefined)
				.then(async () => {
					const kernel = await vm;
					const result = await kernel.exec(
						"/bin/sh",
						[
							"-c",
							'for name do [ -e "/$name" ] || [ -L "/$name" ] || ln -s "/workspace/$name" "/$name" || exit; done',
							"memorall-workspace",
							...names,
						],
						{ cwd: guestWorkspacePath(), user: "root" },
					);
					if (result.exitCode !== 0)
						throw new Error(
							result.stderr || "Could not map the Linux workspace",
						);
				})
				.catch((error) => {
					for (const name of names) aliases.delete(name);
					throw error;
				});
			return installingAliases;
		}

		new MessagePortRuntimeHost(port, {
			health: async () => ({
				ready: true,
				initializedAt: (await initialized).initializedAt,
			}),
			// Terminating the worker alone loses what the guest has not written
			// back to the persistent disk, and holds the disk until teardown.
			"runtime.shutdown": async () => {
				const kernel = booted;
				if (!kernel) return { stopped: false };
				await kernel.sync({ timeout: SHUTDOWN_SYNC_MS }).catch(() => false);
				await kernel.stop().catch(() => undefined);
				// The SDK closes its disks just after the exit, once their saves
				// settle. Let that run before another sandbox may open the disk.
				await new Promise((resolve) => setTimeout(resolve, 0));
				(await dataDisk).release();
				return { stopped: true };
			},
			"runtime.executeCode": async (params, { signal }) => {
				await prepareCwd();
				return (await initialized).node.execute(
					params as SandboxExecutionRequest,
					signal,
				);
			},
			"runtime.runFile": async (params, { signal }) => {
				await prepareCwd();
				return (await initialized).node.runFile(
					params as SandboxRunFileRequest,
					signal,
				);
			},
			"runtime.createRepl": async (_params, { signal }) => {
				await prepareCwd();
				return (await initialized).node.createRepl(signal);
			},
			"runtime.replEval": async (params, { signal }) =>
				(await initialized).node.evaluate(
					params as SandboxReplEvalRequest,
					signal,
				),
			"runtime.executeCommand": async (params, { signal }) => {
				const request = params as SandboxExecuteCommandRequest;
				await prepareCwd(request.cwd);
				return (await initialized).processes.start(request, signal);
			},
			"runtime.listenCommand": async (params, { signal }) =>
				(await initialized).processes.read(
					params as SandboxListenCommandRequest,
					signal,
				),
			"runtime.sendCommandInput": async (params) => {
				const { commandId, input, appendNewline } =
					params as SandboxSendCommandInputRequest;
				return (await initialized).processes.write(
					commandId,
					input,
					appendNewline,
				);
			},
			"runtime.stopCommand": async (params) =>
				(await initialized).processes.stop(
					(params as SandboxStopCommandRequest).commandId,
				),
			"runtime.listCommands": async () => (await initialized).processes.list(),
			"linuxDisplay.frame": async (params) => {
				const { app, since } =
					params as SandboxOperationPayloadMap["linuxDisplay.frame"];
				return (await initialized).apps.isActive(app)
					? displayFrames.read(await vm, since)
					: null;
			},
			"linuxDisplay.input": async (params) => {
				const { app, input } =
					params as SandboxOperationPayloadMap["linuxDisplay.input"];
				if ((await initialized).apps.isActive(app)) displayInput.push(input);
			},
			"linuxApps.open": async (params, { signal }) => {
				const request = params as SandboxOperationPayloadMap["linuxApps.open"];
				await prepareCwd(request.cwd);
				return (await initialized).apps.open(request, signal);
			},
			"linuxApps.install": async (params, { signal }) => {
				const { app } =
					params as SandboxOperationPayloadMap["linuxApps.install"];
				await (await initialized).apps.installApp(app, signal);
			},
			"linuxApps.installProgress": async (params) => {
				const { app } =
					params as SandboxOperationPayloadMap["linuxApps.installProgress"];
				return {
					progress: (await initialized).apps.installProgress(app) ?? null,
				};
			},
			"linuxApps.close": async (params) => {
				const { app } = params as SandboxOperationPayloadMap["linuxApps.close"];
				await (await initialized).apps.close(app);
			},
			"linuxApps.resizeTerminal": async (params) => {
				const { commandId, cols, rows } =
					params as SandboxOperationPayloadMap["linuxApps.resizeTerminal"];
				(await initialized).apps.resizeTerminal(commandId, cols, rows);
			},
			"runtime.getLogs": (params) => {
				const { limit = 100, level } = (params ?? {}) as SandboxGetLogsRequest;
				return {
					logs: logs
						.filter((log) => !level || log.level === level)
						.slice(-limit),
				};
			},
			"runtime.clearLogs": () => {
				logs.length = 0;
				return { cleared: true };
			},
			"network.fetch": (params, { signal }) =>
				fetchSandboxRegistry(params as SandboxNetworkFetchRequest, signal),
			"npm.install": async (params, { signal }) =>
				installSandboxPackages(
					await vm,
					params as SandboxNpmInstallRequest,
					signal,
				),
			"npm.installFromPackageJson": async (params, { signal }) =>
				installSandboxPackages(
					await vm,
					(params ?? {}) as SandboxNpmInstallFromPackageJsonRequest,
					signal,
				),
			"npm.list": async (_params, { signal }) =>
				listSandboxPackages(await vm, signal),
			"snapshot.get": () => workspace.capture(),
			"snapshot.restore": async (params) => {
				const { snapshot } = params as SandboxRestoreSnapshotRequest;
				const next = prepareSandboxSnapshot(snapshot);
				const { processes, node, servers } = await initialized;
				servers.revokeAll();
				node.closeRepls();
				await processes.stopAll();
				return workspace.restore(next);
			},
			"server.start": async (params, { signal }) =>
				(await initialized).servers.start(
					params as SandboxStartServerRequest,
					signal,
				),
			"server.stop": async (params) =>
				(await initialized).servers.stop(
					(params as SandboxStopServerRequest).port,
				),
			"server.list": async () => (await initialized).servers.list(),
			"server.listening": async (_params, { signal }) =>
				(await initialized).servers.listening(signal),
			"server.renderUrl": async (params, { signal }) =>
				(await initialized).servers.renderUrl(
					params as SandboxServerRenderUrlRequest,
					signal,
				),
			"server.request": async (params, { signal }) =>
				requestServer(await vm, params as SandboxServerRequest, signal),
			"preview.fetch": async (params, { signal }) => {
				const request = params as SandboxHandleSwRequestPayload & {
					token: string;
				};
				if (
					!(await initialized).servers.authorized(request.port, request.token)
				)
					throw new Error("The Linux preview grant expired.");
				return proxyGuestPreview(await vm, request, signal, cookies);
			},
			// Requests a guest page makes in the computer's browser, relayed by
			// the window that embeds it (the page's origin is opaque, so the
			// preview service worker does not see them).
			"server.handleSwRequest": async (params, { signal }) => {
				const { port, method, path, headers, body } =
					params as SandboxHandleSwRequestPayload;
				const visible = () =>
					encodeURIComponent(JSON.stringify(cookies.visible()));
				if (path === COOKIE_PATH && method === "PUT") {
					const { text, documentPath } = JSON.parse(
						new TextDecoder().decode(body ?? new ArrayBuffer(0)),
					) as { text: string; documentPath: string };
					cookies.setFromScript(String(text), String(documentPath || "/"));
					return {
						statusCode: 204,
						statusMessage: "No Content",
						headers: { [COOKIE_HEADER]: visible() },
						bodyBase64: "",
					};
				}
				const response = await proxyGuestPreview(
					await vm,
					{ port, method, path, headers: headers ?? {}, body },
					signal,
					cookies,
				);
				return {
					statusCode: response.status,
					statusMessage: response.statusText,
					headers: { ...response.headers, [COOKIE_HEADER]: visible() },
					bodyBase64: base64(response.body),
				};
			},
			"preview.document": async (params, { signal }) => {
				const { port, path = "/" } = params as SandboxServerRequest;
				const kernel = await vm;
				const fetchAsset = (path: string) =>
					proxyGuestPreview(
						kernel,
						{
							port,
							path: path.startsWith("/") ? path : "/" + path,
							method: "GET",
							headers: {},
							body: null,
						},
						signal,
						cookies,
					);
				const response = await fetchAsset(path);
				if (!/^text\/html\b/i.test(response.contentType ?? ""))
					throw new Error(
						"The Linux preview server did not return an HTML document.",
					);
				const html = await inlineClassicScripts(
					new TextDecoder().decode(response.body),
					port,
					path,
					fetchAsset,
				);
				return { html, status: response.status };
			},
			...Object.fromEntries(
				[
					"fs.writeFile",
					"fs.readFile",
					"fs.mkdir",
					"fs.readdir",
					"fs.unlink",
					"fs.rename",
					"fs.exists",
					"sync.state",
					"sync.apply",
					"sync.collect",
					"sync.ack",
					"sync.stubs",
					"sync.packLocal",
					"sync.restoreLocal",
				].map((operation) => [
					operation,
					(payload: unknown) => workspace.request(operation, payload),
				]),
			),
		});
	},
	{ once: true },
);
