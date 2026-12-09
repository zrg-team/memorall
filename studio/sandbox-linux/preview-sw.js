import { inlineClassicScripts, rewritePreviewHtml } from "./preview-document.js";

/* Routes an opaque-origin browser preview to one guest's HTTP server. */
const SCOPE = new URL(self.registration.scope);
const channel = new BroadcastChannel("memorall-unkernel-previews");
const pending = new Map();
const MAX_REQUEST = 2 * 1024 * 1024;

self.addEventListener("install", (event) =>
	event.waitUntil(self.skipWaiting()),
);
self.addEventListener("activate", (event) =>
	event.waitUntil(self.clients.claim()),
);
channel.onmessage = ({ data }) => {
	if (data?.type === "response") pending.get(data.id)?.(data);
};

function route(url) {
	if (url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname))
		return null;
	return /^([\da-f-]{36})\/(\d+)(\/.*)$/i.exec(
		url.pathname.slice(SCOPE.pathname.length),
	);
}

function requestGuest(payload) {
	return new Promise((resolve, reject) => {
		const id = crypto.randomUUID();
		const timeout = setTimeout(() => {
			pending.delete(id);
			reject(new Error("Linux preview is no longer connected."));
		}, 30000);
		pending.set(id, (message) => {
			clearTimeout(timeout);
			pending.delete(id);
			if (message.error) reject(new Error(message.error));
			else resolve(message.result);
		});
		channel.postMessage({ type: "request", id, ...payload });
	});
}

async function preview(request, url, matched) {
	const [, token, port, path] = matched;
	const directory = `${SCOPE.href}${token}/${port}/`;
	const headers = {
		"access-control-allow-origin": "*",
		"access-control-allow-methods":
			"GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS",
		"access-control-allow-headers": "content-type, accept",
		"cache-control": "no-store",
		"x-content-type-options": "nosniff",
		"referrer-policy": "no-referrer",
		// The page's origin stays opaque: it cannot read the app's storage.
		// What it loads after its HTML arrives as blob: URLs from the preview
		// client, which asks the embedding window (preview-client.js).
		"content-security-policy": [
			"sandbox allow-scripts allow-forms",
			"default-src 'none'",
			`script-src 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' data: blob: ${SCOPE.href}preview-client.js ${SCOPE.href}preview-bridge.js ${SCOPE.href}es-module-shims.js ${directory}`,
			`style-src 'unsafe-inline' blob: ${directory}`,
			`img-src data: blob: ${directory}`,
			`font-src data: blob: ${directory}`,
			`media-src data: blob: ${directory}`,
			`connect-src data: blob: ${directory}`,
			"worker-src blob:",
			`form-action ${directory}`,
			"base-uri 'none'",
		].join("; "),
	};
	if (
		request.method === "OPTIONS" &&
		request.headers.has("access-control-request-method")
	)
		return new Response(null, { status: 204, headers });
	const forwarded = Object.fromEntries(
		["accept", "content-type"].flatMap((key) => {
			const value = request.headers.get(key);
			return value ? [[key, value]] : [];
		}),
	);
	let body = null;
	if (request.body) {
		const reader = request.body.getReader();
		const chunks = [];
		let count = 0;
		try {
			for (;;) {
				const { value, done } = await reader.read();
				if (done) break;
				count += value.byteLength;
				if (count > MAX_REQUEST)
					return new Response(null, { status: 413, headers });
				chunks.push(value);
			}
			body = await new Blob(chunks).arrayBuffer();
		} finally {
			await reader.cancel();
		}
	}
	const response = await requestGuest({
		token,
		port: Number(port),
		method: request.method,
		path: path + url.search,
		headers: forwarded,
		body,
	});
	const contentType = response.contentType || "application/octet-stream";
	headers["content-type"] = contentType;
	if (response.location) {
		const target = new URL(
			response.location,
			`http://127.0.0.1:${port}${path}`,
		);
		if (target.hostname !== "127.0.0.1" && target.hostname !== "localhost")
			return new Response(
				"External redirects are unavailable in this preview.",
				{ status: 502, headers },
			);
		headers.location =
			directory + target.pathname.slice(1) + target.search + target.hash;
	}
	let bytes =
		[204, 205, 304].includes(response.status) || request.method === "HEAD"
			? null
			: response.body;
	if (bytes && /^text\/html\b/i.test(contentType)) {
		const html = await inlineClassicScripts(
			new TextDecoder().decode(bytes),
			Number(port),
			path,
			(assetPath) =>
				requestGuest({
					token,
					port: Number(port),
					method: "GET",
					path: assetPath,
					headers: { accept: "text/javascript" },
					body: null,
				}),
		);
		bytes = rewritePreviewHtml(html, {
			port: Number(port),
			path: path + url.search,
			directory,
			scope: SCOPE.href,
			cookies: response.cookies,
		});
	}
	return new Response(bytes, { status: response.status, headers });
}

self.addEventListener("fetch", (event) => {
	const url = new URL(event.request.url);
	const matched = route(url);
	if (!matched) return;
	event.respondWith(
		preview(event.request, url, matched).catch(
			(error) =>
				new Response(error.message, {
					status: 502,
					headers: {
						"content-type": "text/plain",
						"cache-control": "no-store",
					},
				}),
		),
	);
});
