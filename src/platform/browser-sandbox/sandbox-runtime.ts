import type {
	SandboxRuntimePort,
	SandboxRuntimeStatus,
} from "../contracts/core";
import { MessagePortRuntimeTransport } from "../transports";
import { SandboxPreviewRelay } from "./sandbox-preview-relay";

const wasm = globalThis.WebAssembly as
	| { Suspending?: unknown; promising?: unknown }
	| undefined;
const supported =
	typeof Worker === "function" &&
	typeof wasm?.Suspending === "function" &&
	typeof wasm.promising === "function";
/** Covers the worker's disk flush (6 s) and the kernel stop. */
const SHUTDOWN_TIMEOUT_MS = 10_000;

export class BrowserSandboxRuntime implements SandboxRuntimePort {
	private connection?: {
		worker: Worker;
		transport: MessagePortRuntimeTransport;
		preview: SandboxPreviewRelay;
	};
	private initializedAt: number | null = null;
	private failure = supported
		? null
		: "The Linux sandbox requires WebAssembly JSPI.";

	constructor(
		private readonly createWorker: () => Worker,
		private readonly previewWorkerUrl: () => string,
		/** Whether the guest reaches public sites, known without starting it. */
	) {}

	async request<T>(operation: string, payload?: unknown, timeoutMs = 30_000) {
		if (!supported) throw new Error(this.failure ?? undefined);
		if (operation === "runtime.reset") {
			await this.stop();
			return { reset: true } as T;
		}
		const connection = this.connection ?? this.connect();
		const deadline = AbortSignal.timeout(timeoutMs);
		try {
			const opensPreview =
				operation === "server.start" || operation === "server.renderUrl";
			if (opensPreview) await connection.preview.start();
			const result = await connection.transport.request<T>(
				operation,
				payload,
				deadline,
			);
			if (opensPreview) connection.preview.remember(result);
			if (operation === "server.stop")
				connection.preview.forget((payload as { port: number }).port);
			if (operation === "snapshot.restore") connection.preview.forget();
			if (operation === "health" && connection === this.connection)
				this.initializedAt = (
					result as { initializedAt: number }
				).initializedAt;
			return result;
		} catch (error) {
			if (operation === "health" && connection === this.connection) {
				this.failure = error instanceof Error ? error.message : String(error);
				await this.stop();
			}
			if (deadline.aborted)
				throw new Error(
					`Linux sandbox operation "${operation}" timed out after ${timeoutMs} ms`,
					{ cause: error },
				);
			throw error;
		}
	}

	private connect() {
		const worker = this.createWorker();
		const { port1, port2 } = new MessageChannel();
		const transport = new MessagePortRuntimeTransport(port1, {
			requestTimeoutMs: 0,
		});
		const connection = {
			worker,
			transport,
			preview: new SandboxPreviewRelay(transport, this.previewWorkerUrl()),
		};
		this.connection = connection;
		this.failure = null;
		worker.addEventListener("error", (event) => {
			if (this.connection !== connection) return;
			this.failure = event.message || "Linux sandbox worker failed.";
			void this.disconnect(false);
		});
		worker.postMessage(port2, [port2]);
		return connection;
	}

	stop(): Promise<void> {
		return this.disconnect(true);
	}

	/**
	 * A graceful stop flushes the guest's disks and hands the persistent disk
	 * over before the worker ends. A new request meanwhile starts a new worker,
	 * which waits for that handover.
	 */
	private async disconnect(graceful: boolean): Promise<void> {
		const connection = this.connection;
		this.connection = undefined;
		this.initializedAt = null;
		if (!connection) return;
		connection.preview.close();
		if (graceful)
			await connection.transport
				.request(
					"runtime.shutdown",
					undefined,
					AbortSignal.timeout(SHUTDOWN_TIMEOUT_MS),
				)
				.catch(() => undefined);
		connection.worker.terminate();
		await connection.transport.close();
	}

	async status(): Promise<SandboxRuntimeStatus> {
		return {
			state: this.failure
				? "unavailable"
				: this.initializedAt
					? "ready"
					: this.connection
						? "starting"
						: "stopped",
			ready: !!this.initializedAt,
			initializedAt: this.initializedAt,
			failure: this.failure,
		};
	}
}
