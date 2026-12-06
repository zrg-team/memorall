import { BrowserSandboxRuntime } from "../browser-sandbox/sandbox-runtime";
import type {
	SandboxRuntimePort,
	SandboxRuntimeStatus,
} from "../contracts/core";

const channelName = "memorall-extension-linux-sandbox";
const localRuntime = new BrowserSandboxRuntime(
	() =>
		new Worker(chrome.runtime.getURL("linux-worker/sandbox-worker.js"), {
			type: "module",
			name: "memorall-linux-sandbox",
		}),
	() => chrome.runtime.getURL("sandbox-linux/preview-sw.js"),
);
type Call =
	| { action: "request"; operation: string; payload: unknown; timeout: number }
	| { action: "status" | "stop" };
type Message =
	| { type: "call"; id: string; client: string; call: Call }
	| { type: "response"; id: string; result?: unknown; error?: string }
	| { type: "hello" }
	| { type: "ready" };

/**
 * Every extension page with the control channel open receives what is posted
 * on it. Responses, which carry display frames and file contents, go only to
 * the page that asked, on a channel of its own.
 */
const replyChannelName = (client: string) => `${channelName}:${client}`;
const MAX_REPLY_CHANNELS = 16;

let hosting = false;
let client: BroadcastChannel | undefined;
let clientReady = false;
const clientId = crypto.randomUUID();
const pending = new Map<
	string,
	{
		message: Extract<Message, { type: "call" }>;
		resolve(result: unknown): void;
		reject(error: Error): void;
		timer: ReturnType<typeof setTimeout>;
		sent: boolean;
	}
>();

function browserClient(): BroadcastChannel {
	if (client) return client;
	const channel = new BroadcastChannel(channelName);
	channel.onmessage = ({ data }: MessageEvent<Message>) => {
		if (data?.type !== "ready") return;
		clientReady = true;
		for (const request of pending.values()) {
			if (request.sent) continue;
			request.sent = true;
			channel.postMessage(request.message);
		}
	};
	const replies = new BroadcastChannel(replyChannelName(clientId));
	replies.onmessage = ({ data }: MessageEvent<Message>) => {
		if (data?.type !== "response") return;
		const request = pending.get(data.id);
		if (!request) return;
		pending.delete(data.id);
		clearTimeout(request.timer);
		if (data.error !== undefined) request.reject(new Error(data.error));
		else request.resolve(data.result);
	};
	client = channel;
	channel.postMessage({ type: "hello" } satisfies Message);
	return channel;
}

function callHost<T>(call: Call): Promise<T> {
	const channel = browserClient();
	const id = crypto.randomUUID();
	const message = { type: "call", id, client: clientId, call } as const;
	const timeout = (call.action === "request" ? call.timeout : 30_000) + 5_000;
	return new Promise<T>((resolve, reject) => {
		const timer = setTimeout(() => {
			pending.delete(id);
			reject(new Error("The extension Linux sandbox did not respond."));
		}, timeout);
		pending.set(id, {
			message,
			resolve: (value) => resolve(value as T),
			reject,
			timer,
			sent: clientReady,
		});
		try {
			if (clientReady) channel.postMessage(message);
		} catch (error) {
			clearTimeout(timer);
			pending.delete(id);
			reject(error);
		}
	});
}

export const extensionBrowserSandboxRuntime: SandboxRuntimePort = {
	request<T>(operation: string, payload?: unknown, timeout = 30_000) {
		return hosting
			? localRuntime.request<T>(operation, payload, timeout)
			: callHost<T>({ action: "request", operation, payload, timeout });
	},
	status() {
		return hosting
			? localRuntime.status()
			: callHost<SandboxRuntimeStatus>({ action: "status" });
	},
	stop() {
		return hosting ? localRuntime.stop() : callHost<void>({ action: "stop" });
	},
};

/** The offscreen document owns the kernel for both the agent and the UI. */
export function registerExtensionBrowserSandboxRuntime(): void {
	if (hosting) return;
	hosting = true;
	const channel = new BroadcastChannel(channelName);
	const replyChannels = new Map<string, BroadcastChannel>();
	const reply = (client: string, message: Message) => {
		let replies = replyChannels.get(client);
		if (replies) replyChannels.delete(client);
		else replies = new BroadcastChannel(replyChannelName(client));
		// Most recently used last. Pages that have gone away age out.
		replyChannels.set(client, replies);
		for (const [stale, staleChannel] of replyChannels) {
			if (replyChannels.size <= MAX_REPLY_CHANNELS) break;
			staleChannel.close();
			replyChannels.delete(stale);
		}
		replies.postMessage(message);
	};
	channel.onmessage = async ({ data }: MessageEvent<Message>) => {
		if (data?.type === "hello")
			channel.postMessage({ type: "ready" } satisfies Message);
		if (data?.type !== "call" || typeof data.client !== "string") return;
		const { id, client, call } = data;
		try {
			const result =
				call.action === "request"
					? await localRuntime.request(
							call.operation,
							call.payload,
							call.timeout,
						)
					: await localRuntime[call.action]();
			reply(client, { type: "response", id, result });
		} catch (error) {
			reply(client, {
				type: "response",
				id,
				error: error instanceof Error ? error.message : String(error),
			});
		}
	};
	channel.postMessage({ type: "ready" } satisfies Message);
}
