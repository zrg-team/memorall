import { platform } from "@/platform/current";
import { documentFileSystemService } from "@/services/filesystem/document-filesystem";
import { normalizeSandboxPath } from "@/services/filesystem/sandbox-paths";
import { logError, logInfo, logWarn } from "@/utils/logger";
import { runHostCommandLine, usesHostCommand } from "./host-commands";
import { createCurlHttp } from "./host-commands/curl/http";
import type { HostFiles } from "./host-commands/types";
import type { ISandboxContainerService } from "./interfaces/sandbox-container-service.interface";
import {
	createMemoryLocalTreeStore,
	createOpfsLocalTreeStore,
	LocalTreeCache,
} from "./local-tree-cache";
import {
	decodeSwResponseBodyPreview,
	delay,
	getLocalBuildRetryDelayMs,
	hasSwTransformErrorHeader,
	isLikelyPendingLocalBuildResponse,
} from "./sw-response-utils";
import type {
	SandboxCommandResult,
	SandboxErrorEnvelope,
	SandboxExecuteCommandRequest,
	SandboxExecutionRequest,
	SandboxExecutionResult,
	SandboxFsExistsRequest,
	SandboxFsExistsResult,
	SandboxFsMkdirRequest,
	SandboxFsReaddirRequest,
	SandboxFsReaddirResult,
	SandboxFsReadFileRequest,
	SandboxFsReadFileResult,
	SandboxFsRenameRequest,
	SandboxFsUnlinkRequest,
	SandboxFsWriteFileRequest,
	SandboxGetLogsRequest,
	SandboxGetLogsResult,
	SandboxHandleSwRequestResult,
	SandboxListCommandsResult,
	SandboxListenCommandRequest,
	SandboxListServersResult,
	SandboxNetworkFetchRequest,
	SandboxNetworkFetchResult,
	SandboxNpmInstallFromPackageJsonRequest,
	SandboxNpmInstallRequest,
	SandboxNpmInstallResult,
	SandboxNpmListResult,
	SandboxOperation,
	SandboxOperationPayloadMap,
	SandboxOperationResultMap,
	SandboxRequestEnvelope,
	SandboxResponseMessage,
	SandboxRestoreSnapshotRequest,
	SandboxRunFileRequest,
	SandboxRunFileResult,
	SandboxSendCommandInputRequest,
	SandboxServerRenderUrlRequest,
	SandboxServerRenderUrlResult,
	SandboxServerRequest,
	SandboxServerRequestResult,
	SandboxStartServerRequest,
	SandboxStartServerResult,
	SandboxStopCommandRequest,
	SandboxStopServerRequest,
} from "./types";
import { DEFAULT_WORKSPACE_SYNC_LIMITS, WorkspaceSync } from "./workspace-sync";
import { desktopSandboxController } from "./desktop-sandbox-controller";
import { renderLinuxPreview } from "./render-linux-preview";

interface PendingRequest {
	timeoutId: number;
	resolve: (value: unknown) => void;
	reject: (reason?: unknown) => void;
	operation: SandboxOperation;
}

interface RendererPreviewConfig {
	path: string;
	virtualUrl: string;
	rendererUrl: string;
	importMap: Record<string, string>;
}

export interface SandboxContainerInitOptions {
	frameUrl?: string;
	loadTimeoutMs?: number;
	requestTimeoutMs?: number;
}

const SANDBOX_CHANNEL = "memorall-sandbox-container" as const;
const DEFAULT_FRAME_URL = "sandbox/pages/sandbox-container-runtime.html";
const DEFAULT_LOAD_TIMEOUT_MS = 20_000;
const DEFAULT_REQUEST_TIMEOUT_MS = 30_000;
const DEFAULT_COMMAND_WAIT_TIMEOUT_MS = 10_000;
const COMMAND_REQUEST_TIMEOUT_BUFFER_MS = 5_000;
const EMPTY_LOCAL_BUILD_RETRY_ATTEMPTS = 20;
const SANDBOX_PREVIEW_RELAY_CHANNEL = "memorall-sandbox-preview-relay";
/** The runtime posts this when sandbox code has changes waiting to be saved. */
const WORKSPACE_OPS_PENDING_CHANNEL = "memorall-sandbox-fs-pending";
/** Filling a VFS sends a whole filesystem: its batches may take a while. */
const SYNC_REQUEST_TIMEOUT_MS = 120_000;
const PASSIVE_NATIVE_OPERATIONS = new Set<SandboxOperation>([
	"sync.collect",
	"sync.ack",
	"runtime.listenCommand",
	"runtime.listCommands",
	"runtime.stopCommand",
	"linuxDisplay.frame",
	"linuxDisplay.input",
	"linuxApps.installProgress",
	"linuxApps.close",
	"linuxApps.resizeTerminal",
	"server.list",
	"server.listening",
	"server.stop",
]);

const DIRECT_WORKSPACE_CONTENT_TYPES: Record<string, string> = {
	".js": "application/javascript; charset=utf-8",
	".mjs": "application/javascript; charset=utf-8",
	".json": "application/json; charset=utf-8",
	".svg": "image/svg+xml",
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".gif": "image/gif",
	".webp": "image/webp",
	".ico": "image/x-icon",
	".txt": "text/plain; charset=utf-8",
};

/**
 * Resolves the worker of one specific registration once it is activated.
 * `navigator.serviceWorker.ready` cannot be used for this: it answers for the
 * registration controlling the page, and the Web build also has an application
 * shell worker registered at a broader scope.
 */
const waitForActiveWorker = (
	registration: ServiceWorkerRegistration,
): Promise<ServiceWorker | null> => {
	if (registration.active) return Promise.resolve(registration.active);
	const pending = registration.installing ?? registration.waiting;
	if (!pending) return Promise.resolve(null);
	return new Promise((resolve) => {
		const check = () => {
			if (pending.state === "activated") {
				pending.removeEventListener("statechange", check);
				resolve(pending);
				return;
			}
			if (pending.state === "redundant") {
				pending.removeEventListener("statechange", check);
				resolve(registration.active ?? null);
			}
		};
		pending.addEventListener("statechange", check);
		check();
	});
};

const isObject = (value: unknown): value is Record<string, unknown> =>
	typeof value === "object" && value !== null;

const isSandboxResponseMessage = (
	value: unknown,
): value is SandboxResponseMessage<SandboxOperation> => {
	if (!isObject(value)) {
		return false;
	}
	return (
		value.channel === SANDBOX_CHANNEL &&
		value.direction === "response" &&
		typeof value.requestId === "string" &&
		typeof value.operation === "string"
	);
};

const isSandboxErrorEnvelope = (
	value: SandboxResponseMessage<SandboxOperation>,
): value is SandboxErrorEnvelope<SandboxOperation> => value.ok === false;

export class SandboxContainerServiceMain implements ISandboxContainerService {
	private static instance: SandboxContainerServiceMain;

	private iframe: HTMLIFrameElement | null = null;
	private initialized = false;
	private initializing: Promise<void> | null = null;
	private initializedAt: number | null = null;
	private readonly pending = new Map<string, PendingRequest>();
	private readonly options: Required<SandboxContainerInitOptions>;
	private hostFiles: HostFiles | null = null;
	/** Keeps the sandbox's VFS and the documents filesystem in step. */
	private readonly workspaceSync: WorkspaceSync;
	/** Relay channel: port1 stays here, port2 is transferred to the SW as mainPort. */
	private swRelayChannel: MessageChannel | null = null;
	private swRelayReady: Promise<void> | null = null;
	private swBroadcastChannel: BroadcastChannel | null = null;
	/** Last known active service worker — used to re-init relay if SW restarts. */
	private swInstance: ServiceWorker | null = null;
	/** Keepalive timer — sends a periodic ping to prevent Chrome from killing the SW. */
	private swKeepaliveTimer: ReturnType<typeof setInterval> | null = null;
	private vmSyncTimer: ReturnType<typeof setInterval> | null = null;

	private get runtime() {
		return platform.sandboxRuntime ?? platform.browserSandboxRuntime;
	}

	private constructor(options: SandboxContainerInitOptions = {}) {
		this.options = {
			frameUrl: options.frameUrl ?? DEFAULT_FRAME_URL,
			loadTimeoutMs: options.loadTimeoutMs ?? DEFAULT_LOAD_TIMEOUT_MS,
			requestTimeoutMs: options.requestTimeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS,
		};
		this.workspaceSync = new WorkspaceSync(
			{
				list: (root) => documentFileSystemService.listEntries(root),
				stat: (path) => documentFileSystemService.statEntry(path),
				read: (path) => documentFileSystemService.readFile(path),
				apply: (ops, buffer, origin) =>
					documentFileSystemService.applyChanges(ops, buffer, origin),
				catchUp: (afterSeq) => documentFileSystemService.catchUp(afterSeq),
				subscribe: (listener) =>
					documentFileSystemService.onFilesystemChanged(listener),
			},
			{
				state: () => this.request("sync.state", undefined),
				apply: (batch) =>
					this.request(
						"sync.apply",
						batch,
						SYNC_REQUEST_TIMEOUT_MS,
						batch.buffer ? [batch.buffer] : [],
					),
				collect: (options) =>
					this.request("sync.collect", options, SYNC_REQUEST_TIMEOUT_MS),
				ack: async (batchId, failures) => {
					await this.request("sync.ack", { batchId, failures });
				},
				packLocal: (root) =>
					this.request("sync.packLocal", { root }, SYNC_REQUEST_TIMEOUT_MS),
				restoreLocal: (pack) =>
					this.request("sync.restoreLocal", pack, SYNC_REQUEST_TIMEOUT_MS, [
						pack.buffer,
					]),
			},
			this.runtime
				? {
						...DEFAULT_WORKSPACE_SYNC_LIMITS,
						batchBytes: 1024 * 1024,
						batchOps: 64,
						...(platform.browserSandboxRuntime && {
							maxFillBytes: 64 * 1024 * 1024,
							maxRestoreBytes: 64 * 1024 * 1024,
						}),
					}
				: DEFAULT_WORKSPACE_SYNC_LIMITS,
			// node_modules and ignored caches outlive the sandbox here: in OPFS,
			// or for this session where it is missing.
			new LocalTreeCache(
				createOpfsLocalTreeStore(
					platform.browserSandboxRuntime
						? "sandbox-local-trees-unkernel"
						: undefined,
				) ?? createMemoryLocalTreeStore(),
			),
		);
	}

	static getInstance(
		options?: SandboxContainerInitOptions,
	): SandboxContainerServiceMain {
		if (!SandboxContainerServiceMain.instance) {
			SandboxContainerServiceMain.instance = new SandboxContainerServiceMain(
				options,
			);
		}
		return SandboxContainerServiceMain.instance;
	}

	isReady(): boolean {
		return (
			this.initialized && (this.runtime !== undefined || this.iframe !== null)
		);
	}

	/**
	 * Whether the runtime was started. Listing what runs in it must not start
	 * it: pages ask on every open, and a started runtime is a service worker, an
	 * iframe and the AlmostNode VFS kept alive from then on.
	 */
	private isStarted(): boolean {
		return this.initialized || this.initializing !== null;
	}

	getInitializedAt(): number | null {
		return this.initializedAt;
	}

	async initialize(): Promise<void> {
		if (
			platform.sandboxRuntime &&
			desktopSandboxController(platform.sandboxRuntime).isStoppedByUser()
		)
			throw new Error(
				"Sandbox was stopped. Start it from Runtime or computer settings before running commands.",
			);
		if (this.initialized) {
			return;
		}
		if (this.initializing) {
			return this.initializing;
		}

		this.initializing = this.initializeInternal();
		try {
			await this.initializing;
		} finally {
			this.initializing = null;
		}
	}

	async prepareWorkspace(): Promise<void> {
		await this.initialize();
		if (!platform.sandboxRuntime) return;
		await this.workspaceSync.ready();
		await this.workspaceSync.drain();
		await this.workspaceSync.ready();
		await this.workspaceSync.flush();
	}

	private async initializeInternal(): Promise<void> {
		const runtime = this.runtime;
		if (runtime) {
			await runtime.request("health", undefined, 180_000);
			if (
				platform.sandboxRuntime &&
				desktopSandboxController(platform.sandboxRuntime).isStoppedByUser()
			)
				throw new Error("Sandbox startup was cancelled.");
			this.initialized = true;
			this.initializedAt = Date.now();
			this.workspaceSync.start();
			this.vmSyncTimer = setInterval(
				() => this.workspaceSync.notePending(),
				1000,
			);
			return;
		}
		if (typeof window === "undefined" || typeof document === "undefined") {
			throw new Error("SandboxContainerService requires DOM APIs.");
		}
		this.ensureSwBroadcastRelay();

		// Register the AlmostNode service worker from this outer (non-sandboxed)
		// page so it can control the sandbox iframe context. Manifest sandbox pages
		// have null origin and cannot register service workers themselves.
		await this.registerSandboxServiceWorker();

		window.addEventListener("message", this.onMessage);
		window.addEventListener("message", this.onFsMessage);
		this.workspaceSync.start();

		const iframe = document.createElement("iframe");
		iframe.style.display = "none";
		const manifest =
			platform.environment === "extension"
				? ((await fetch(platform.assets.url("manifest.json")).then(
						(response) => {
							if (!response.ok) {
								throw new Error(
									`Failed to read extension manifest: ${response.status}`,
								);
							}
							return response.json();
						},
					)) as { sandbox?: { pages?: string[] } })
				: { sandbox: { pages: [this.options.frameUrl] } };
		const manifestSandboxPages = manifest.sandbox?.pages ?? [];
		const runtimePage =
			manifestSandboxPages.find((page) =>
				page.includes("sandbox-container-runtime"),
			) ?? manifestSandboxPages.at(-1);
		iframe.src = platform.assets.url(runtimePage ?? this.options.frameUrl);

		const loaded = new Promise<void>((resolve, reject) => {
			const timeoutId = window.setTimeout(() => {
				reject(
					new Error(
						`Sandbox iframe load timeout after ${this.options.loadTimeoutMs}ms`,
					),
				);
			}, this.options.loadTimeoutMs);

			iframe.addEventListener(
				"load",
				() => {
					window.clearTimeout(timeoutId);
					resolve();
				},
				{ once: true },
			);

			iframe.addEventListener(
				"error",
				() => {
					window.clearTimeout(timeoutId);
					reject(new Error("Sandbox iframe failed to load."));
				},
				{ once: true },
			);
		});

		try {
			document.body.appendChild(iframe);
			await loaded;

			this.iframe = iframe;
			this.initialized = true;
			this.initializedAt = Date.now();

			await this.request("health", undefined, 10_000);
			logInfo("✅ SandboxContainerService initialized");
		} catch (error) {
			iframe.remove();
			this.iframe = null;
			this.initialized = false;
			this.initializedAt = null;
			window.removeEventListener("message", this.onMessage);
			throw error;
		}
	}

	/**
	 * Register the AlmostNode service worker from this outer (non-sandboxed) page
	 * and set up a relay channel so the SW can route /__virtual__/<port>/ requests
	 * through the sandbox iframe's AlmostNode bridge.
	 *
	 * Manifest sandbox pages (pages/sandbox-container-runtime.html) have a sandboxed
	 * browsing context and can never register service workers themselves, so
	 * registration must happen here in the extension popup context.
	 */
	private async registerSandboxServiceWorker(): Promise<void> {
		if (!("serviceWorker" in navigator)) {
			logWarn("[SW] navigator.serviceWorker not available");
			return;
		}
		try {
			const swUrl = platform.assets.url("sandbox/__sw__.js");
			const reg = await navigator.serviceWorker.register(swUrl);
			logInfo(
				"[SW] Registered sandbox service worker, scope:",
				reg.scope,
				swUrl,
			);

			// Wait for this worker to become active. `navigator.serviceWorker.ready`
			// and `.controller` answer for whichever registration controls the
			// current page, which on the Web build is the application shell worker
			// at ./ rather than this one at ./sandbox/ — sending the relay port
			// there would hand it to a worker that never answers the handshake.
			const sw = await waitForActiveWorker(reg);
			if (!sw) {
				logWarn(
					"[SW] No active SW found after ready — page reload may be needed",
				);
				return;
			}

			await this.initSwRelay(sw);

			// Re-init the relay when a newer sandbox worker takes over, which drops
			// the mainPort held by the previous one.
			reg.addEventListener("updatefound", () => {
				const installing = reg.installing;
				if (!installing) return;
				installing.addEventListener("statechange", () => {
					if (installing.state !== "activated") return;
					logInfo("[SW] Sandbox worker replaced — re-initialising relay");
					void this.initSwRelay(installing, true).catch((error) =>
						logWarn("[SW] Failed to re-initialise relay", error),
					);
				});
			});

			// SW asks clients to re-send init when it loses its mainPort.
			// NOTE: offscreen documents are NOT in the SW scope (/sandbox/),
			// so navigator.serviceWorker.controller is always null here.
			// We must use this.swInstance (stored during registration).
			navigator.serviceWorker.addEventListener(
				"message",
				(event: MessageEvent) => {
					if (event.data?.type === "sw-needs-init") {
						const activeSw = this.swInstance;
						if (activeSw) {
							void this.initSwRelay(activeSw, true).catch((error) =>
								logWarn("[SW] Failed to recover relay", error),
							);
						}
					}
				},
			);
		} catch (err) {
			logWarn("[SW] Service worker registration failed:", err);
		}
	}

	private initSwRelay(sw: ServiceWorker, force = false): Promise<void> {
		if (!force && this.swInstance === sw && this.swRelayReady) {
			return this.swRelayReady;
		}
		this.swInstance = sw;
		// Close any previous relay channel.
		if (this.swRelayChannel) {
			this.swRelayChannel.port1.close();
		}
		this.swRelayChannel = new MessageChannel();

		const ready = new Promise<void>((resolve, reject) => {
			const timeoutId = window.setTimeout(
				() =>
					reject(
						new Error("Sandbox service-worker relay handshake timed out."),
					),
				5_000,
			);
			this.swRelayChannel!.port1.onmessage = (event: MessageEvent) => {
				if (event.data?.type === "relay-ready") {
					window.clearTimeout(timeoutId);
					resolve();
					return;
				}
				void this.relaySwMessage(event.data);
			};
		});
		this.swRelayChannel.port1.start();

		// Send port2 to SW — it becomes mainPort inside __sw__.js.
		sw.postMessage({ type: "init" }, [this.swRelayChannel.port2]);
		logInfo("[SW] Relay channel initialised");

		// Keep the SW alive with a periodic ping so Chrome doesn't kill it and
		// lose mainPort. The SW ignores the message type; receiving any message
		// resets Chrome's idle-kill timer (~30 s). We ping every 20 s.
		if (this.swKeepaliveTimer) clearInterval(this.swKeepaliveTimer);
		this.swKeepaliveTimer = setInterval(() => {
			sw.postMessage({ type: "keepalive" });
		}, 20_000);
		this.swRelayReady = ready;
		void ready.catch(() => {
			if (this.swRelayReady === ready) {
				this.swRelayReady = null;
			}
		});
		return ready;
	}

	private ensureSwBroadcastRelay(): void {
		if (this.swBroadcastChannel || typeof BroadcastChannel === "undefined")
			return;
		this.swBroadcastChannel = new BroadcastChannel(
			SANDBOX_PREVIEW_RELAY_CHANNEL,
		);
		this.swBroadcastChannel.onmessage = (event: MessageEvent) => {
			void this.relaySwMessage(event.data, (message) =>
				this.swBroadcastChannel?.postMessage(message),
			);
		};
	}

	/**
	 * Call server.handleSwRequest and retry once if a workspace file needs
	 * materialization. This covers both explicit HTTP failures and Vite/Next
	 * transform errors, which come back as 200 + X-Transform-Error.
	 * Used by both relaySwMessage (SW mainPort path) and renderViaIframe messageHandler.
	 */
	async handleSwRequestWithRetry(params: {
		id: number;
		port: number;
		method: string;
		path: string;
		headers: Record<string, string>;
		body: ArrayBuffer | null;
	}): Promise<SandboxHandleSwRequestResult> {
		// The Linux guest answers as a real server: an empty file is empty.
		const linuxGuest = Boolean(
			!platform.sandboxRuntime && platform.browserSandboxRuntime,
		);
		const makeRequest = () =>
			this.request(
				"server.handleSwRequest",
				{
					id: params.id,
					port: params.port,
					method: params.method,
					path: params.path,
					headers: params.headers,
					body: params.body,
				},
				120_000,
			);

		const retriedMissingPaths = new Set<string>();
		let lastResult: SandboxHandleSwRequestResult | null = null;

		for (
			let attempt = 0;
			attempt <= EMPTY_LOCAL_BUILD_RETRY_ATTEMPTS;
			attempt++
		) {
			const result = await makeRequest();
			lastResult = result;
			const shouldInspectBody =
				(result.statusCode ?? 200) >= 400 || hasSwTransformErrorHeader(result);

			if (shouldInspectBody) {
				const bodyText = decodeSwResponseBodyPreview(result, 1200);
				const transformError = hasSwTransformErrorHeader(result);

				logInfo(
					`[SW relay] ${params.method} ${params.path} → ${result.statusCode ?? 200} | transformError=${transformError} | bodyBase64 length=${result.bodyBase64?.length ?? 0} | bodyText=${bodyText || "(empty)"}`,
				);

				const missingPath = this.extractUnmaterializedWorkspacePath(bodyText);
				if (missingPath && !retriedMissingPaths.has(missingPath)) {
					retriedMissingPaths.add(missingPath);
					logInfo(
						`[SW relay] materializing ${missingPath} and retrying ${params.method} ${params.path}`,
					);
					await this.workspaceSync.materialize([
						this.toWorkspaceCanonicalPath(missingPath),
					]);
					continue;
				}
				if (missingPath && retriedMissingPaths.has(missingPath)) {
					const directResponse = await this.tryServeDirectWorkspaceFile({
						method: params.method,
						missingPath,
					});
					if (directResponse) {
						return directResponse;
					}
				}

				if ((result.statusCode ?? 200) >= 400 || transformError) {
					logError(
						`[SW relay] ${params.method} ${params.path} → ${result.statusCode ?? 200} no retry match`,
						bodyText || "(no body)",
					);
				}
			}

			if (
				!linuxGuest &&
				attempt < EMPTY_LOCAL_BUILD_RETRY_ATTEMPTS &&
				isLikelyPendingLocalBuildResponse(result, params)
			) {
				const delayMs = getLocalBuildRetryDelayMs(attempt);
				logInfo(
					`[SW relay] ${params.method} ${params.path} returned empty build asset; retrying in ${delayMs}ms (${attempt + 1}/${EMPTY_LOCAL_BUILD_RETRY_ATTEMPTS})`,
				);
				await delay(delayMs);
				continue;
			}

			return result;
		}

		return lastResult ?? makeRequest();
	}

	private async relaySwMessage(
		msg: {
			type: string;
			id: number;
			data: {
				port: number;
				method: string;
				url: string;
				headers: Record<string, string>;
				body: ArrayBuffer | null;
			};
		},
		reply: (message: unknown) => void = (message) =>
			this.swRelayChannel?.port1.postMessage(message),
	): Promise<void> {
		if (msg.type !== "request") return;
		const { id, data } = msg;
		try {
			const result = await this.handleSwRequestWithRetry({
				id,
				port: data.port,
				method: data.method,
				path: data.url,
				headers: data.headers ?? {},
				body: data.body ?? null,
			});
			reply({
				type: "response",
				id,
				data: result,
			});
		} catch (err) {
			logError(`[SW relay] ${data.method} ${data.url} → error`, err);
			reply({
				type: "response",
				id,
				error: err instanceof Error ? err.message : String(err),
			});
		}
	}

	// The runtime says sandbox code has changes waiting: they are saved
	// shortly, so a long-running process's files reach the host as it runs.
	private onFsMessage = (event: MessageEvent<unknown>): void => {
		if (event.source !== this.iframe?.contentWindow) return;
		const data = event.data as Record<string, unknown> | null;
		if (data?.channel === WORKSPACE_OPS_PENDING_CHANNEL) {
			this.workspaceSync.notePending();
		}
	};

	private onMessage = (event: MessageEvent<unknown>): void => {
		if (!this.iframe?.contentWindow) {
			return;
		}
		if (event.source !== this.iframe.contentWindow) {
			return;
		}
		if (!isSandboxResponseMessage(event.data)) {
			return;
		}

		const envelope = event.data;
		const pending = this.pending.get(envelope.requestId);
		if (!pending) {
			return;
		}

		window.clearTimeout(pending.timeoutId);
		this.pending.delete(envelope.requestId);

		if (isSandboxErrorEnvelope(envelope)) {
			const remoteStack = envelope.error.stack
				? `\nRemote sandbox stack:\n${envelope.error.stack}`
				: "";
			pending.reject(
				new Error(
					`Sandbox operation failed (${envelope.operation}): ${envelope.error.message}${remoteStack}`,
				),
			);
			return;
		}

		pending.resolve(envelope.result);
	};

	private buildRequest<T extends SandboxOperation>(
		operation: T,
		payload: SandboxOperationPayloadMap[T],
	): SandboxRequestEnvelope<T> {
		return {
			channel: SANDBOX_CHANNEL,
			direction: "request",
			requestId: crypto.randomUUID(),
			operation,
			payload,
		};
	}

	async request<T extends SandboxOperation>(
		operation: T,
		payload: SandboxOperationPayloadMap[T],
		timeoutMs: number = this.options.requestTimeoutMs,
		transfer: Transferable[] = [],
	): Promise<SandboxOperationResultMap[T]> {
		const runtime = this.runtime;
		if (runtime && PASSIVE_NATIVE_OPERATIONS.has(operation)) {
			// A late poll must not call initialize(), whose health request boots
			// the VM. Shutdown can still flush an already initialized runtime.
			if (!this.initialized)
				throw new Error(
					"Sandbox is stopped. Start it from Runtime or computer settings.",
				);
			return runtime.request<SandboxOperationResultMap[T]>(
				operation,
				payload,
				timeoutMs,
			);
		}
		await this.initialize();
		if (runtime) {
			return runtime.request<SandboxOperationResultMap[T]>(
				operation,
				payload,
				timeoutMs,
			);
		}
		if (!this.iframe?.contentWindow) {
			throw new Error("Sandbox iframe is not available.");
		}

		const request = this.buildRequest(operation, payload);

		return new Promise<SandboxOperationResultMap[T]>((resolve, reject) => {
			const timeoutId = window.setTimeout(() => {
				this.pending.delete(request.requestId);
				reject(
					new Error(
						`Sandbox request timed out (${operation}) after ${timeoutMs}ms`,
					),
				);
			}, timeoutMs);

			this.pending.set(request.requestId, {
				timeoutId,
				resolve: (value) => resolve(value as SandboxOperationResultMap[T]),
				reject,
				operation,
			});

			this.iframe?.contentWindow?.postMessage(request, "*", transfer);
		});
	}

	private resolveCommandRequestTimeout(waitTimeoutMs?: number): number {
		const normalizedWaitTimeout = Number.isFinite(waitTimeoutMs)
			? Math.max(0, Math.floor(waitTimeoutMs!))
			: DEFAULT_COMMAND_WAIT_TIMEOUT_MS;
		return Math.max(
			this.options.requestTimeoutMs,
			normalizedWaitTimeout + COMMAND_REQUEST_TIMEOUT_BUFFER_MS,
		);
	}

	private async prepareCommandExecution(
		request: SandboxExecuteCommandRequest,
	): Promise<SandboxExecuteCommandRequest> {
		const cwd = request.cwd
			? this.toWorkspaceCanonicalPath(this.normalizeVirtualPath(request.cwd))
			: undefined;

		// A shell command reads files synchronously, with no way to fetch one it
		// lacks: the host's files, and its own working directory in full, are in
		// the runtime before it starts.
		const cdTarget = /^\s*cd\s+([^;&|]+?)\s*&&/
			.exec(request.command)?.[1]
			.replace(/^(["'])(.*)\1$/, "$2");
		const workDir = cdTarget
			? this.toWorkspaceCanonicalPath(
					cdTarget.startsWith("/") ? cdTarget : `${cwd ?? "/"}/${cdTarget}`,
				)
			: cwd;
		const roots = workDir && workDir !== "/" ? [workDir] : [];
		if (platform.sandboxRuntime && request.interactive)
			await this.workspaceSync.readyInteractive(roots);
		else await this.workspaceSync.ready(roots);

		return { ...request, cwd };
	}

	async dispose(): Promise<void> {
		if (this.vmSyncTimer) {
			clearInterval(this.vmSyncTimer);
			this.vmSyncTimer = null;
		}
		if (this.runtime && this.initialized)
			await this.workspaceSync
				.flush()
				.catch((error) =>
					logWarn("Could not save VM files before shutdown", error),
				);
		for (const [, pending] of this.pending) {
			window.clearTimeout(pending.timeoutId);
			pending.reject(new Error("Sandbox service disposed."));
		}
		this.pending.clear();
		this.workspaceSync.dispose();
		await this.runtime?.stop();
		if (this.swKeepaliveTimer !== null) {
			clearInterval(this.swKeepaliveTimer);
			this.swKeepaliveTimer = null;
		}
		this.swRelayChannel?.port1.close();
		this.swRelayChannel = null;
		this.swRelayReady = null;
		this.swInstance = null;
		this.swBroadcastChannel?.close();
		this.swBroadcastChannel = null;

		if (typeof window !== "undefined") {
			window.removeEventListener("message", this.onMessage);
			window.removeEventListener("message", this.onFsMessage);
		}

		if (this.iframe) {
			this.iframe.remove();
			this.iframe = null;
		}

		this.initialized = false;
		this.initializedAt = null;
		logInfo("🧹 SandboxContainerService disposed");
	}

	async resetRuntime(): Promise<void> {
		// Saved first: the reset drops the VFS, and what it had not saved yet.
		await this.workspaceSync
			.flush()
			.catch((error) =>
				logWarn("Failed to save the sandbox's changes before a reset", error),
			);
		// And its node_modules and caches, to put back into the next one.
		await this.workspaceSync
			.saveLocalTrees()
			.catch((error) =>
				logWarn("Failed to cache the sandbox's trees before a reset", error),
			);
		this.workspaceSync.invalidate();
		try {
			await this.request("runtime.reset", undefined);
		} catch (error) {
			logWarn("Sandbox runtime reset request failed", error);
		}
	}

	async executeCode(
		request: SandboxExecutionRequest,
	): Promise<SandboxExecutionResult> {
		return this.executeWithLazyDocumentsSupport("runtime.executeCode", request);
	}

	async health(): Promise<SandboxOperationResultMap["health"]> {
		return this.request("health", undefined);
	}

	async openLinuxApp(request: SandboxOperationPayloadMap["linuxApps.open"]) {
		await this.initialize();
		const cwd = this.toWorkspaceCanonicalPath(
			this.normalizeVirtualPath(request.cwd),
		);
		await this.workspaceSync.ready(cwd === "/" ? [] : [cwd]);
		return this.request("linuxApps.open", { ...request, cwd }, 720_000);
	}

	async runFile(request: SandboxRunFileRequest): Promise<SandboxRunFileResult> {
		return this.executeWithLazyDocumentsSupport("runtime.runFile", {
			...request,
			path: this.normalizeVirtualPath(request.path),
		});
	}

	async executeCommand(
		request: SandboxExecuteCommandRequest,
	): Promise<SandboxCommandResult> {
		if (!this.runtime && usesHostCommand(request.command)) {
			// Host commands (git, py, curl, ffmpeg, magick) read the host's
			// files: the sandbox's changes first, and every other context's, so
			// they read the latest.
			await this.workspaceSync.flush().catch((error) =>
				logWarn("Failed to save the sandbox's changes before a host command", {
					error,
				}),
			);
			await documentFileSystemService.ensureFresh().catch((error) =>
				logWarn("Failed to load the latest files before a host command", {
					error,
				}),
			);
			return runHostCommandLine(
				{
					...request,
					cwd: request.cwd
						? this.toWorkspaceCanonicalPath(
								this.normalizeVirtualPath(request.cwd),
							)
						: "/",
				},
				{
					files: await this.getHostFiles(),
					runShell: (command, cwd) =>
						this.executeShellCommand({ ...request, command, cwd }),
					runShellWithInput: (command, cwd, input) =>
						this.executeShellCommandWithInput(request, command, cwd, input),
					http: createCurlHttp({
						servers: async () =>
							(await this.listServers()).servers.map((server) => server.port),
						relay: (payload) => this.handleSwRequestWithRetry(payload),
						fetch: (input, init) => fetch(input, init),
					}),
					runPython: (payload) =>
						this.request(
							"python.run",
							payload,
							(payload.timeoutMs ?? 60_000) + COMMAND_REQUEST_TIMEOUT_BUFFER_MS,
						),
					runMedia: (payload) =>
						this.request(
							"media.run",
							payload,
							(payload.timeoutMs ?? 600_000) +
								COMMAND_REQUEST_TIMEOUT_BUFFER_MS,
						),
					filesChanged: () => {
						// Changed on the host behind its change events: the sync
						// compares the tree, and the Files views refresh.
						documentFileSystemService.notifyExternalChange(null);
					},
				},
			);
		}
		return this.executeShellCommand(request);
	}

	/**
	 * Loaded on the first git or py command: the host files open ZenFS, which
	 * importing this service must not do.
	 */
	private async getHostFiles(): Promise<HostFiles> {
		if (!this.hostFiles) {
			const { createHostFiles } = await import("./host-commands/host-files");
			this.hostFiles = createHostFiles();
		}
		return this.hostFiles;
	}

	/**
	 * Runs a shell command with `input` on its stdin, the way a pipe from a
	 * host command feeds it: the input waits in a file only the sandbox has.
	 */
	private async executeShellCommandWithInput(
		request: SandboxExecuteCommandRequest,
		command: string,
		cwd: string,
		input: string,
	): Promise<SandboxCommandResult> {
		const dir = "/node_modules/.memorall-pipes";
		const path = `${dir}/${crypto.randomUUID()}`;
		await this.request("fs.mkdir", { path: dir, recursive: true });
		await this.request("fs.writeFile", { path, content: input });
		try {
			return await this.executeShellCommand({
				...request,
				command: `cat '${path}' | ${command}`,
				cwd,
			});
		} finally {
			await this.request("fs.unlink", { path }).catch(() => undefined);
		}
	}

	private async executeShellCommand(
		request: SandboxExecuteCommandRequest,
	): Promise<SandboxCommandResult> {
		const preparedRequest = await this.prepareCommandExecution(request);
		const result = await this.request(
			"runtime.executeCommand",
			preparedRequest,
			this.resolveCommandRequestTimeout(preparedRequest.waitTimeoutMs),
		);
		if (platform.sandboxRuntime && request.interactive)
			this.workspaceSync.notePending();
		else
			await this.workspaceSync.flush().catch((error) =>
				logWarn("Failed to save the sandbox's changes after a command", {
					error,
				}),
			);
		return result;
	}

	async listenCommand(
		request: SandboxListenCommandRequest,
	): Promise<SandboxCommandResult> {
		const result = await this.request(
			"runtime.listenCommand",
			request,
			this.resolveCommandRequestTimeout(request.waitTimeoutMs),
		);
		if (platform.sandboxRuntime && request.interactive)
			this.workspaceSync.notePending();
		else
			await this.workspaceSync.flush().catch((error) =>
				logWarn(
					"Failed to save the sandbox's changes after reading a command",
					{
						error,
					},
				),
			);
		return result;
	}

	async sendCommandInput(
		request: SandboxSendCommandInputRequest,
	): Promise<{ commandId: string; sent: true }> {
		return this.request("runtime.sendCommandInput", request);
	}

	async stopCommand(
		request: SandboxStopCommandRequest,
	): Promise<{ commandId: string; stopped: true }> {
		const result = await this.request("runtime.stopCommand", request);
		if (platform.sandboxRuntime && request.interactive)
			this.workspaceSync.notePending();
		else
			await this.workspaceSync.flush().catch((error) =>
				logWarn(
					"Failed to save the sandbox's changes after stopping a command",
					{
						error,
					},
				),
			);
		return result;
	}

	async listCommands(): Promise<SandboxListCommandsResult> {
		if (!this.isStarted()) return { commands: [] };
		return this.request("runtime.listCommands", undefined);
	}

	async createRepl(): Promise<SandboxOperationResultMap["runtime.createRepl"]> {
		return this.request("runtime.createRepl", undefined);
	}

	async replEval(
		request: SandboxOperationPayloadMap["runtime.replEval"],
	): Promise<SandboxExecutionResult> {
		return this.request("runtime.replEval", request);
	}

	async getLogs(
		request: SandboxGetLogsRequest = {},
	): Promise<SandboxGetLogsResult> {
		if (!this.isStarted()) return { logs: [] };
		return this.request("runtime.getLogs", request);
	}

	async clearLogs(): Promise<{ cleared: true }> {
		return this.request("runtime.clearLogs", undefined);
	}

	async fetchResource(
		request: SandboxNetworkFetchRequest,
	): Promise<SandboxNetworkFetchResult> {
		return this.request("network.fetch", request);
	}

	async writeFile(
		request: SandboxFsWriteFileRequest,
	): Promise<{ path: string }> {
		const normalizedPath = this.normalizeVirtualPath(request.path);
		const workspacePath = this.toWorkspaceCanonicalPath(normalizedPath);
		await this.workspaceSync.ready();
		const result = await this.request("fs.writeFile", {
			...request,
			path: workspacePath,
		});
		await this.workspaceSync.flush();
		return result;
	}

	async readFile(
		request: SandboxFsReadFileRequest,
	): Promise<SandboxFsReadFileResult> {
		const normalizedPath = this.normalizeVirtualPath(request.path);
		const workspacePath = this.toWorkspaceCanonicalPath(normalizedPath);
		// Its content in full, even when it is too large to copy up front.
		await this.workspaceSync.ready([workspacePath]);
		return this.request("fs.readFile", { path: workspacePath });
	}

	async mkdir(request: SandboxFsMkdirRequest): Promise<{ path: string }> {
		const normalizedPath = this.normalizeVirtualPath(request.path);
		const workspacePath = this.toWorkspaceCanonicalPath(normalizedPath);
		await this.workspaceSync.ready();
		const result = await this.request("fs.mkdir", {
			...request,
			path: workspacePath,
		});
		await this.workspaceSync.flush();
		return result;
	}

	async readdir(
		request: SandboxFsReaddirRequest,
	): Promise<SandboxFsReaddirResult> {
		const normalizedPath = this.normalizeVirtualPath(request.path);
		const workspacePath = this.toWorkspaceCanonicalPath(normalizedPath);
		await this.workspaceSync.ready();
		return this.request("fs.readdir", { path: workspacePath });
	}

	async unlink(request: SandboxFsUnlinkRequest): Promise<{ path: string }> {
		const normalizedPath = this.normalizeVirtualPath(request.path);
		const workspacePath = this.toWorkspaceCanonicalPath(normalizedPath);
		await this.workspaceSync.ready();
		const result = await this.request("fs.unlink", {
			...request,
			path: workspacePath,
		});
		await this.workspaceSync.flush();
		return result;
	}

	async rename(
		request: SandboxFsRenameRequest,
	): Promise<{ oldPath: string; newPath: string }> {
		const oldPath = this.toWorkspaceCanonicalPath(
			this.normalizeVirtualPath(request.oldPath),
		);
		const newPath = this.toWorkspaceCanonicalPath(
			this.normalizeVirtualPath(request.newPath),
		);
		await this.workspaceSync.ready();
		const result = await this.request("fs.rename", { oldPath, newPath });
		await this.workspaceSync.flush();
		return result;
	}

	async exists(
		request: SandboxFsExistsRequest,
	): Promise<SandboxFsExistsResult> {
		const normalizedPath = this.normalizeVirtualPath(request.path);
		const workspacePath = this.toWorkspaceCanonicalPath(normalizedPath);
		await this.workspaceSync.ready();
		return this.request("fs.exists", { path: workspacePath });
	}

	private normalizeVirtualPath(inputPath: string): string {
		const raw = inputPath.trim().replace(/\\/g, "/");
		if (!raw) return "/";
		const candidate = raw.startsWith("/") ? raw : `/${raw}`;
		const parts = candidate.split("/").filter(Boolean);
		const resolved: string[] = [];
		for (const part of parts) {
			if (part === ".") continue;
			if (part === "..") {
				resolved.pop();
				continue;
			}
			resolved.push(part);
		}
		return resolved.length ? `/${resolved.join("/")}` : "/";
	}

	// ── Workspace helpers ────────────────────────────────────────────────────

	private toWorkspaceCanonicalPath(path: string): string {
		return normalizeSandboxPath(path);
	}

	private encodeBytesBase64(bytes: Uint8Array): string {
		if (bytes.byteLength === 0) return "";
		let binary = "";
		const chunkSize = 8192;
		for (let i = 0; i < bytes.byteLength; i += chunkSize) {
			binary += String.fromCharCode(
				...bytes.subarray(i, Math.min(i + chunkSize, bytes.byteLength)),
			);
		}
		return btoa(binary);
	}

	private getDirectWorkspaceContentType(sandboxPath: string): string | null {
		const lowerPath = sandboxPath.toLowerCase();
		const extension = Object.keys(DIRECT_WORKSPACE_CONTENT_TYPES).find((ext) =>
			lowerPath.endsWith(ext),
		);
		return extension ? DIRECT_WORKSPACE_CONTENT_TYPES[extension] : null;
	}

	private async tryServeDirectWorkspaceFile(params: {
		method: string;
		missingPath: string;
	}): Promise<SandboxHandleSwRequestResult | null> {
		const method = params.method.toUpperCase();
		if (method !== "GET" && method !== "HEAD") {
			return null;
		}

		const sandboxPath = this.toWorkspaceCanonicalPath(params.missingPath);
		const contentType = this.getDirectWorkspaceContentType(sandboxPath);
		if (!contentType) {
			return null;
		}

		try {
			const bytes = await documentFileSystemService.readFile(sandboxPath);
			logInfo(
				`[SW relay] serving ${sandboxPath} directly from workspace storage after materialization miss`,
			);
			return {
				statusCode: 200,
				statusMessage: "OK",
				headers: {
					"Content-Type": contentType,
					"Content-Length": String(bytes.byteLength),
					"Cache-Control": "no-cache",
					"X-Workspace-Direct-Fallback": "true",
				},
				bodyBase64: method === "HEAD" ? "" : this.encodeBytesBase64(bytes),
			};
		} catch (error) {
			logWarn("[SW relay] direct workspace file fallback failed", {
				sandboxPath,
				error,
			});
			return null;
		}
	}

	private extractUnmaterializedWorkspacePath(
		errorMessage?: string,
	): string | null {
		if (!errorMessage) return null;
		const match = errorMessage.match(
			/(?:Workspace file not materialized|Mounted file is not materialized in sandbox runtime): (\/[^\s]+)/,
		);
		return match?.[1] ? this.toWorkspaceCanonicalPath(match[1]) : null;
	}

	// ── End Workspace helpers ─────────────────────────────────────────────────

	/**
	 * Runs code with the host's files in the runtime. A file too large to copy
	 * up front fails its first read: its content is sent, and the code runs
	 * again, a few times at most.
	 */
	private async executeWithLazyDocumentsSupport<
		T extends "runtime.executeCode" | "runtime.runFile",
	>(
		operation: T,
		payload: SandboxOperationPayloadMap[T],
	): Promise<SandboxOperationResultMap[T]> {
		const maxRetries = 5;
		const retriedPaths = new Set<string>();
		await this.workspaceSync.ready(platform.sandboxRuntime ? ["/"] : []);
		try {
			for (let attempt = 0; attempt < maxRetries; attempt++) {
				const result = await this.request(operation, payload);
				if (result.status !== "error") return result;
				const missing = this.extractUnmaterializedWorkspacePath(result.error);
				if (!missing || retriedPaths.has(missing)) return result;
				retriedPaths.add(missing);
				if (!(await this.workspaceSync.materialize([missing]))) return result;
			}
			return await this.request(operation, payload);
		} finally {
			await this.workspaceSync.flush().catch((error) =>
				logWarn("Failed to save the sandbox's changes after running code", {
					error,
				}),
			);
		}
	}

	async installPackage(
		request: SandboxNpmInstallRequest,
	): Promise<SandboxNpmInstallResult> {
		await this.workspaceSync.ready();
		const result = await this.request(
			"npm.install",
			request,
			platform.sandboxRuntime
				? 660_000
				: platform.browserSandboxRuntime
					? 120_000
					: this.options.requestTimeoutMs,
		);
		await this.workspaceSync.flush();
		return result;
	}

	async installFromPackageJson(
		request: SandboxNpmInstallFromPackageJsonRequest = {},
	): Promise<SandboxNpmInstallResult> {
		await this.workspaceSync.ready();
		const result = await this.request(
			"npm.installFromPackageJson",
			request,
			platform.sandboxRuntime
				? 660_000
				: platform.browserSandboxRuntime
					? 120_000
					: this.options.requestTimeoutMs,
		);
		await this.workspaceSync.flush();
		return result;
	}

	async listInstalledPackages(): Promise<SandboxNpmListResult> {
		await this.workspaceSync.ready();
		return this.request("npm.list", undefined);
	}

	/**
	 * Resolve a relative renderUrl (e.g. "/sandbox/__virtual__/3000/") to a
	 * fully-qualified chrome-extension URL so popup iframes can navigate to it
	 * via the almostnode service worker.
	 */
	private resolveRenderUrl(rawUrl: string): string {
		if (rawUrl.startsWith("/")) {
			const base = this.assetBaseUrl().replace(/\/$/, "");
			return base + rawUrl;
		}
		return rawUrl;
	}

	private buildVirtualServerUrl(port: number, path: string): string {
		return (
			this.assetBaseUrl() +
			`__virtual__/${port}${path.startsWith("/") ? path : `/${path}`}`
		);
	}

	private assetBaseUrl(): string {
		const sentinel = "__memorall_asset_root__";
		return platform.assets.url(sentinel).slice(0, -sentinel.length);
	}

	private async buildRendererImportMap(
		_port: number,
	): Promise<Record<string, string>> {
		// Manifest V3 forbids downloading executable modules at runtime. Package
		// installation stays isolated in the local sandbox, but preview rendering
		// never maps dependencies to a remote module CDN.
		return {};
	}

	private async buildRendererPreviewConfig(
		port: number,
		requestPath: string | undefined,
	): Promise<RendererPreviewConfig> {
		const path = requestPath ?? "/";
		const virtualUrl = this.buildVirtualServerUrl(port, path);
		const importMap = await this.buildRendererImportMap(port);
		const rendererUrl =
			platform.assets.url("sandbox/pages/renderer.html") +
			`?port=${port}&path=${encodeURIComponent(path)}&importMap=${encodeURIComponent(JSON.stringify(importMap))}`;

		return {
			path,
			virtualUrl,
			rendererUrl,
			importMap,
		};
	}

	private resolveServerEntryPath(
		rootDir: string | undefined,
		entryPath: string | undefined,
	): string | undefined {
		if (!entryPath) {
			return undefined;
		}

		const normalizedEntry = this.normalizeVirtualPath(entryPath);
		if (entryPath.startsWith("/")) {
			return normalizedEntry;
		}

		const normalizedRoot = rootDir
			? this.normalizeVirtualPath(rootDir)
			: undefined;
		if (!normalizedRoot || normalizedRoot === "/") {
			return normalizedEntry;
		}

		const relativeEntry = normalizedEntry.replace(/^\/+/, "");
		return this.normalizeVirtualPath(`${normalizedRoot}/${relativeEntry}`);
	}

	async startServer(
		request: SandboxStartServerRequest,
	): Promise<SandboxStartServerResult> {
		const resolvedEntryPath = this.resolveServerEntryPath(
			request.rootDir,
			request.entryPath,
		);

		// The server reads its files synchronously, as a command does: its
		// folder's files are in the runtime, in full, before it starts.
		const serverDir = request.rootDir
			? this.toWorkspaceCanonicalPath(request.rootDir)
			: resolvedEntryPath
				? this.toWorkspaceCanonicalPath(resolvedEntryPath).replace(
						/\/[^/]*$/,
						"",
					)
				: "";
		await this.workspaceSync.ready(
			serverDir && serverDir !== "/" ? [serverDir] : [],
		);

		// Allow extra time when a template will be scaffolded + npm-installed.
		const timeoutMs = platform.sandboxRuntime
			? 660_000
			: request.template
				? 300_000
				: 60_000;
		const result = await this.request(
			"server.start",
			{
				...request,
				rootDir: request.rootDir
					? this.toWorkspaceCanonicalPath(request.rootDir)
					: request.rootDir,
				entryPath: resolvedEntryPath
					? this.toWorkspaceCanonicalPath(resolvedEntryPath)
					: resolvedEntryPath,
			},
			timeoutMs,
		);
		// Scaffolded template files, saved like any change.
		await this.workspaceSync.flush().catch((error) =>
			logWarn("Failed to save the sandbox's changes after server.start", {
				error,
			}),
		);
		return { ...result, renderUrl: this.resolveRenderUrl(result.renderUrl) };
	}

	async stopServer(
		request: SandboxStopServerRequest,
	): Promise<{ port: number }> {
		return this.request("server.stop", request);
	}

	async listServers(): Promise<SandboxListServersResult> {
		if (!this.isStarted()) return { servers: [] };
		return this.request("server.list", undefined);
	}

	/**
	 * Ports of every web server in the Linux guest: also ones started in a
	 * terminal or in a container, which server.list does not know. None when
	 * there is no guest, or it is not running.
	 */
	async listeningPorts(): Promise<number[]> {
		if (!platform.browserSandboxRuntime || !this.isStarted()) return [];
		return (await this.request("server.listening", undefined)).ports;
	}

	async requestServer(
		request: SandboxServerRequest,
	): Promise<SandboxServerRequestResult> {
		if (platform.browserSandboxRuntime && request.useIframe) {
			if (request.method && request.method !== "GET")
				throw new Error("Rendering a Linux preview requires a GET request.");
			const { url } = await this.getServerRenderUrl(request);
			const preview = await platform.browserSandboxRuntime.request<{
				html: string;
				status: number;
			}>("preview.document", request, request.timeoutMs ?? 30_000);
			return renderLinuxPreview(request, url, preview);
		}
		if (this.runtime)
			return this.request(
				"server.request",
				request,
				request.timeoutMs ?? 120_000,
			);
		if (request.useIframe) {
			return this.renderViaIframe(request);
		}
		return this.request(
			"server.request",
			request,
			request.timeoutMs ?? 120_000,
		);
	}

	/**
	 * Render a virtual server page and return the fully rendered HTML.
	 *
	 * We load /sandbox/pages/renderer.html (a normal extension page within the SW's
	 * /sandbox/ scope). The renderer fetches /__virtual__/<port>/* — the SW
	 * intercepts those fetches and relays them to the sandbox via
	 * server.handleSwRequest → handleRequest. Once React mounts, the renderer
	 * sends a postMessage back with the final outerHTML.
	 */
	private async renderViaIframe(
		request: SandboxServerRequest,
	): Promise<SandboxServerRequestResult> {
		// The SW is killed by Chrome when idle and restarts with mainPort=null.
		// Re-send the relay port before the renderer iframe makes any fetches.
		const sw =
			this.swInstance ??
			navigator.serviceWorker.controller ??
			(await navigator.serviceWorker.ready).active;
		if (sw) {
			await this.initSwRelay(sw).catch((error) =>
				logWarn("[SW] Falling back to the extension job bridge", error),
			);
		}

		const previewConfig = await this.buildRendererPreviewConfig(
			request.port,
			request.path,
		);
		const { virtualUrl, rendererUrl, importMap } = previewConfig;
		const timeoutMs = request.timeoutMs ?? 120_000;
		// Unique ID to match the postMessage from renderer-utils.js.
		// Passed via iframe.name (survives document.write inside the renderer).
		const renderId = Math.random().toString(36).slice(2, 10);

		if (Object.keys(importMap).length > 0) {
			sw?.postMessage({
				type: "set-import-map",
				data: { port: request.port, importMap },
			});
		}

		return new Promise<SandboxServerRequestResult>((resolve) => {
			const iframe = document.createElement("iframe");
			iframe.style.cssText =
				"position:fixed;top:-9999px;left:-9999px;width:1280px;height:800px;opacity:0;pointer-events:none;";
			// window.name in the renderer survives document.write; used by
			// renderer-utils.js to include the renderId in its postMessage.
			iframe.name = renderId;

			let settled = false;
			const settle = (html: string, keepIframe = false) => {
				if (settled) return;
				settled = true;
				clearTimeout(timeoutId);
				window.removeEventListener("message", messageHandler);
				if (!keepIframe) iframe.remove();
				resolve({
					port: request.port,
					url: virtualUrl,
					status: 200,
					ok: true,
					contentType: "text/html",
					responseType: "html",
					headers: {},
					body: html,
				});
			};

			// renderer-utils.js postMessages once React has mounted.
			// renderer.js also relays SW fetch requests through this handler.
			const messageHandler = (event: MessageEvent) => {
				if (
					event.data?.type === "virtual-renderer-ready" &&
					event.data.renderId === renderId
				) {
					settle((event.data.html as string) ?? "");
					return;
				}

				if (
					event.data?.type === "sw-relay-request" &&
					event.source === iframe.contentWindow
				) {
					const {
						id,
						portNum,
						method,
						url: swUrl,
						headers,
						body,
					} = event.data as {
						id: number;
						portNum: number;
						method: string;
						url: string;
						headers: Record<string, string>;
						body: ArrayBuffer | null;
					};
					void this.handleSwRequestWithRetry({
						id,
						port: portNum,
						method,
						path: swUrl,
						headers: headers ?? {},
						body: body ?? null,
					})
						.then((result) => {
							iframe.contentWindow?.postMessage(
								{ type: "sw-relay-response", id, data: result },
								"*",
							);
						})
						.catch((err: unknown) => {
							iframe.contentWindow?.postMessage(
								{
									type: "sw-relay-response",
									id,
									error: err instanceof Error ? err.message : String(err),
								},
								"*",
							);
						});
				}
			};
			window.addEventListener("message", messageHandler);

			const timeoutId = window.setTimeout(() => {
				logWarn(
					"[renderViaIframe] Timeout — keeping iframe alive for inspection. Check devtools for the hidden iframe.",
				);
				// DEBUG: pass true so settle() does NOT remove the iframe.
				// Revert: change settle("", true) back to settle("") when done debugging.
				settle("", true);
			}, timeoutMs);

			document.body.appendChild(iframe);
			iframe.src = rendererUrl;
		});
	}

	async getServerRenderUrl(
		request: SandboxServerRenderUrlRequest,
	): Promise<SandboxServerRenderUrlResult> {
		if (this.runtime) return this.request("server.renderUrl", request);
		const serviceWorker = navigator.serviceWorker;
		const sw = serviceWorker
			? (this.swInstance ??
				serviceWorker.controller ??
				(await serviceWorker.ready).active)
			: null;
		if (sw) {
			await this.initSwRelay(sw).catch((error) =>
				logWarn("[SW] Render URL will use the extension job bridge", error),
			);
		}
		const previewConfig = await this.buildRendererPreviewConfig(
			request.port,
			request.path,
		);
		return { port: request.port, url: previewConfig.rendererUrl };
	}

	async getSnapshot(): Promise<{ snapshot: unknown }> {
		if (platform.browserSandboxRuntime) await this.workspaceSync.ready(["/"]);
		return this.request("snapshot.get", undefined);
	}

	async restoreSnapshot(
		request: SandboxRestoreSnapshotRequest,
	): Promise<{ restored: true }> {
		if (platform.browserSandboxRuntime) await this.workspaceSync.ready(["/"]);
		const result = await this.request("snapshot.restore", request, 60_000);
		// The restored files, and deletes of the ones it lacks, saved on the
		// host; the new VFS is filled from it on next use.
		await this.workspaceSync.flush();
		this.workspaceSync.invalidate();
		return result;
	}
}

export { SandboxContainerServiceMain as SandboxContainerService };

export const sandboxContainerMainService =
	SandboxContainerServiceMain.getInstance();

export const ensureSandboxContainerMainReady = async (): Promise<void> => {
	try {
		await sandboxContainerMainService.initialize();
	} catch (error) {
		logError("Failed to initialize SandboxContainerServiceMain", error);
		throw error;
	}
};
