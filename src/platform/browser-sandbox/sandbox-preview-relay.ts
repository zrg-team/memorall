import type { MessagePortRuntimeTransport } from "../transports";

interface PreviewRequest {
	type: "request";
	id: string;
	token: string;
	port: number;
	method: string;
	path: string;
	headers: Record<string, string>;
	body: ArrayBuffer | null;
}

export class SandboxPreviewRelay {
	private channel?: BroadcastChannel;
	private starting?: Promise<void>;
	private closed = false;
	private readonly grants = new Map<string, string>();

	constructor(
		private readonly transport: MessagePortRuntimeTransport,
		private readonly scriptUrl: string,
	) {}

	start(): Promise<void> {
		this.starting ??= this.register().catch((error) => {
			this.starting = undefined;
			throw error;
		});
		return this.starting;
	}

	private async register(): Promise<void> {
		const registration = await navigator.serviceWorker.register(
			this.scriptUrl,
			// Its imports (preview-document.js) are checked for a new build too.
			{ type: "module", updateViaCache: "none" },
		);
		// A worker from an older build would serve pages with its own CSP and
		// rewrite: a new build's worker takes over before the first preview.
		await registration.update().catch(() => undefined);
		if (
			!registration.active ||
			registration.installing ||
			registration.waiting
		) {
			const worker = registration.installing ?? registration.waiting;
			if (!worker)
				throw new Error("Linux sandbox preview worker could not be installed.");
			const activated = new Promise<void>((resolve, reject) => {
				const timeout = setTimeout(
					() => done(new Error("Linux preview worker did not activate.")),
					10_000,
				);
				const stateChanged = () => {
					if (worker.state === "activated") done();
					if (worker.state === "redundant")
						done(new Error("Linux preview worker failed to activate."));
				};
				const done = (error?: Error) => {
					clearTimeout(timeout);
					worker.removeEventListener("statechange", stateChanged);
					if (error) reject(error);
					else resolve();
				};
				worker.addEventListener("statechange", stateChanged);
				stateChanged();
			});
			// A new build's worker that fails leaves the one that works.
			await activated.catch((error: unknown) => {
				if (!registration.active) throw error;
			});
		}
		if (this.closed) throw new Error("Linux sandbox was stopped.");
		const channel = new BroadcastChannel("memorall-unkernel-previews");
		channel.onmessage = ({ data }: MessageEvent<PreviewRequest>) => {
			if (
				data?.type !== "request" ||
				this.grants.get(String(data.port)) !== data.token
			)
				return;
			void this.transport
				.request("preview.fetch", data, AbortSignal.timeout(30_000))
				.then(
					(result) =>
						channel.postMessage({ type: "response", id: data.id, result }),
					(error: unknown) => {
						if (!this.closed)
							channel.postMessage({
								type: "response",
								id: data.id,
								error: error instanceof Error ? error.message : String(error),
							});
					},
				);
		};
		this.channel = channel;
	}

	remember(result: unknown): void {
		const { renderUrl, url } = result as { renderUrl?: string; url?: string };
		const match = (renderUrl ?? url)?.match(
			/\/sandbox-linux\/([\da-f-]+)\/(\d+)\//i,
		);
		if (match) this.grants.set(match[2], match[1]);
	}

	forget(port?: number): void {
		if (port === undefined) this.grants.clear();
		else this.grants.delete(String(port));
	}

	close(): void {
		this.closed = true;
		this.grants.clear();
		this.channel?.close();
	}
}
