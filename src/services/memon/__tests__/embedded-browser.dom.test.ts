import { afterEach, describe, expect, it, vi } from "vitest";
import type { WebPageOutline } from "@/services/web-browser/web-browser-protocol";
import {
	createMemonEmbeddedPort,
	serveEmbeddedPage,
} from "../embedded-browser";
import {
	frameOutline,
	isLocalAddress,
	sandboxServerUrl,
	sandboxTargetOf,
} from "../embedded-frame";

const sandbox = () => ({
	getServerRenderUrl: vi.fn(async () => ({ url: "about:blank" })),
	handleSwRequestWithRetry: vi.fn(),
	listServers: vi.fn(async () => ({
		servers: [{ port: 5173 }, { port: 3000 }],
	})),
});

const hostOutline: WebPageOutline = {
	url: "http://localhost:3000/",
	title: "Todo app",
	docToken: "doc-1",
	blocks: [{ kind: "heading", level: 1, text: "Todos" }],
	omittedAbove: 0,
	omittedBelow: 0,
	scroll: { y: 0, viewportHeight: 800, pageHeight: 800 },
};

/** BroadcastChannel delivers on a later task. */
const settle = () => new Promise((resolve) => setTimeout(resolve, 30));

describe("embedded page addresses", () => {
	it("authenticates cross-origin preview replies and reports the guest address", async () => {
		const iframe = document.createElement("iframe");
		iframe.src =
			"http://127.0.0.1:43000/?__memorall_guest_port=5173&__memorall_preview=secret";
		document.body.appendChild(iframe);
		const send = vi
			.spyOn(iframe.contentWindow!, "postMessage")
			.mockImplementation(() => undefined);
		try {
			const result = frameOutline(iframe);
			const [request, origin] = send.mock.calls[0]!;
			expect(origin).toBe("http://127.0.0.1:43000");
			const response = {
				type: "memorall-preview-response",
				id: request.id,
				result: { ...hostOutline, url: "http://127.0.0.1:43000/todos" },
			};
			let resolved = false;
			void Promise.resolve(result).then(() => {
				resolved = true;
			});
			window.dispatchEvent(
				new MessageEvent("message", {
					source: iframe.contentWindow,
					origin: "https://attacker.test",
					data: response,
				}),
			);
			await Promise.resolve();
			expect(resolved).toBe(false);
			window.dispatchEvent(
				new MessageEvent("message", {
					source: iframe.contentWindow,
					origin: String(origin),
					data: response,
				}),
			);
			expect((await result).url).toBe("http://localhost:5173/todos");
		} finally {
			send.mockRestore();
			iframe.remove();
		}
	});
	it("asks a Linux guest's opaque page through its bridge", async () => {
		const iframe = document.createElement("iframe");
		iframe.src =
			"http://127.0.0.1:4173/studio/sandbox-linux/0f0e0d0c-0b0a-4909-8807-060504030201/3002/";
		document.body.appendChild(iframe);
		const send = vi
			.spyOn(iframe.contentWindow!, "postMessage")
			.mockImplementation(() => undefined);
		try {
			const result = frameOutline(iframe);
			const [request, target] = send.mock.calls[0]!;
			// The page's origin is opaque: addressed as "*", it answers as "null".
			expect(target).toBe("*");
			expect(request).toMatchObject({
				type: "memorall-preview-request",
				operation: "outline",
			});
			const response = {
				type: "memorall-preview-response",
				id: request.id,
				result: { ...hostOutline, url: "http://localhost:3002/notes" },
			};
			let resolved = false;
			void Promise.resolve(result).then(() => {
				resolved = true;
			});
			// Only the frame's own window answers for its page.
			window.dispatchEvent(
				new MessageEvent("message", {
					source: window,
					origin: "null",
					data: response,
				}),
			);
			await Promise.resolve();
			expect(resolved).toBe(false);
			window.dispatchEvent(
				new MessageEvent("message", {
					source: iframe.contentWindow,
					origin: "null",
					data: response,
				}),
			);
			expect((await result).url).toBe("http://localhost:3002/notes");
		} finally {
			send.mockRestore();
			iframe.remove();
		}
	});
	it("maps local addresses and the sandbox's own urls to servers", () => {
		expect(isLocalAddress("localhost:3000/todos")).toBe(true);
		expect(isLocalAddress("example.com")).toBe(false);
		expect(sandboxTargetOf("http://localhost:3000/todos?x=1")).toEqual({
			port: 3000,
			path: "/todos?x=1",
		});
		expect(sandboxTargetOf("127.0.0.1:8080")).toEqual({
			port: 8080,
			path: "/",
		});
		expect(
			sandboxTargetOf(
				"chrome-extension://abc/sandbox/pages/renderer.html?port=3000&path=%2Fabout",
			),
		).toEqual({ port: 3000, path: "/about" });
		expect(
			sandboxTargetOf("chrome-extension://abc/__virtual__/3000/a.css"),
		).toEqual({ port: 3000, path: "/a.css" });
		expect(sandboxTargetOf("https://example.com/")).toBeNull();
		expect(sandboxTargetOf("http://localhost/")).toBeNull();
		expect(sandboxServerUrl({ port: 3000, path: "about" })).toBe(
			"http://localhost:3000/about",
		);
	});
});

describe("embedded browser port", () => {
	afterEach(() => {
		document.body.innerHTML = "";
	});

	it("opens only servers of the computer, and loads a page no window shows in a hidden frame", async () => {
		const host = sandbox();
		const port = createMemonEmbeddedPort(async () => host, {
			readyTimeoutMs: 5,
			claimWaitMs: 20,
		});
		await expect(port.open("https://example.com/", {})).rejects.toThrow(
			"https://example.com/ is not a server in this computer.",
		);
		host.getServerRenderUrl.mockRejectedValueOnce(
			new Error("Connection refused"),
		);
		await expect(port.open("http://localhost:4000/", {})).rejects.toThrow(
			"Connection refused",
		);
		const opened = await port.open("http://localhost:3000/", {});
		expect(opened.url).toBe("http://localhost:3000/");
		// The tab is there before its page: the window that shows it loads it.
		expect(document.querySelectorAll("iframe")).toHaveLength(0);
		// No window took it: the computer loads it for the agent's read.
		await port.outline(opened.sessionId);
		expect(document.querySelectorAll("iframe")).toHaveLength(1);
		expect(await port.servers()).toEqual([3000, 5173]);
		await port.close(opened.sessionId);
		expect(document.querySelectorAll("iframe")).toHaveLength(0);
	});

	it("reads and drives the page the Computer window shows while it shows it", async () => {
		const port = createMemonEmbeddedPort(async () => sandbox(), {
			readyTimeoutMs: 5,
			claimWaitMs: 20,
		});
		const { sessionId } = await port.open("http://localhost:3000/", {});
		const host = {
			outline: vi.fn(() => hostOutline),
			act: vi.fn(async () => ({
				result: { ok: true as const, action: "click" as const, ref: "b1" },
				outline: hostOutline,
			})),
			navigate: vi.fn(async () => undefined),
			history: vi.fn(async () => undefined),
			capture: vi.fn(async () => ({
				dataUrl: "data:image/png;base64,AAAA",
				width: 880,
				height: 594,
			})),
		};
		const release = serveEmbeddedPage(sessionId, host);
		await settle();
		// The window's frame is the page now; the hidden one is gone.
		expect(document.querySelectorAll("iframe")).toHaveLength(0);
		expect(await port.outline(sessionId)).toEqual(hostOutline);
		await port.act(sessionId, { ref: "b1", action: "click" });
		expect(host.act).toHaveBeenCalledWith({ ref: "b1", action: "click" });
		// A picture is taken where the page is shown.
		expect(
			await port.capture(sessionId, { ref: "b1", docToken: "d1" }),
		).toMatchObject({ width: 880, height: 594 });
		expect(host.capture).toHaveBeenCalledWith({ ref: "b1", docToken: "d1" });
		await port.navigate(sessionId, "http://localhost:3000/done");
		expect(host.navigate).toHaveBeenCalledWith("http://localhost:3000/done");

		release();
		await settle();
		// Without the window, the computer loads the page itself again.
		const outline = await port.outline(sessionId);
		expect(host.outline).toHaveBeenCalledTimes(1);
		expect(outline.blocks).toEqual([]);
		expect(document.querySelectorAll("iframe")).toHaveLength(1);
	});
});
