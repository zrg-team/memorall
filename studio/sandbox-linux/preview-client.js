/*
 * Runs first in a page from the computer's own server, shown in the
 * computer's browser. The page's origin is opaque, so the preview service
 * worker never sees what it loads after its HTML. This script sends those
 * requests (fetch, XHR, stylesheets and what they reference, images,
 * media, scripts and ES modules) to the window that embeds the page, which
 * asks the server in the Linux guest. It also gives the page the server's
 * cookies and, while embedded, the server's own paths for its router.
 */
(() => {
	const config = new URL(document.currentScript.src).searchParams;
	const bridgeUrl = new URL("preview-bridge.js", document.currentScript.src).href;
	const port = Number(config.get("port"));
	const directory = new URL(config.get("directory"));
	const embedded = parent !== window;
	const LOOPBACK = new Set(["localhost", "127.0.0.1", "0.0.0.0", "[::1]"]);
	const NULL_BODY = new Set([101, 103, 204, 205, 304]);
	const REDIRECT = new Set([301, 302, 303, 307, 308]);
	const MARK = "data-memorall-preview";
	const RENAMED = "data-memorall-";
	// Shared with the Linux runtime worker (sandbox-runtime.worker.ts).
	const COOKIE_PATH = "/__memorall_cookies__";
	const COOKIE_HEADER = "x-memorall-cookies";
	const OMIT_CREDENTIALS = "x-memorall-credentials";

	/** The guest server and path a URL names, or null for another site. */
	function guestOf(raw, base = document.baseURI) {
		let url;
		try {
			url = new URL(raw, base);
		} catch {
			return null;
		}
		if (url.protocol !== "http:" && url.protocol !== "https:") return null;
		const rest = url.search;
		// The app's own origin first: it may itself be on loopback (a local
		// build at 127.0.0.1:4173). A root-relative URL ("/api/time") leaves
		// the preview directory: it means the server's root, as it would on
		// the server's own origin.
		if (url.origin === directory.origin) {
			const inside = url.pathname.startsWith(directory.pathname);
			return {
				port,
				path: `${inside ? `/${url.pathname.slice(directory.pathname.length)}` : url.pathname}${rest}`,
				hash: url.hash,
			};
		}
		if (LOOPBACK.has(url.hostname))
			return {
				port: Number(url.port) || (url.protocol === "https:" ? 443 : 80),
				path: url.pathname + rest,
				hash: url.hash,
			};
		return null;
	}
	const serverUrl = (target) => `http://127.0.0.1:${target.port}${target.path}`;
	const pageUrl = (target) =>
		target.port === port
			? `${directory.href}${target.path.slice(1)}`
			: `http://localhost:${target.port}${target.path}`;

	// The embedding window answers "sw-relay-request" messages.
	const pending = new Map();
	let nextId = Math.floor(Math.random() * 2 ** 30);
	addEventListener("message", (event) => {
		const data = event.data;
		if (event.source !== parent || data?.type !== "sw-relay-response") return;
		const waiting = pending.get(data.id);
		if (!waiting) return;
		pending.delete(data.id);
		if (data.error) waiting.reject(new TypeError(data.error));
		else waiting.resolve(data.data);
	});
	function relay(target, method, headers, body) {
		if (parent === window)
			return Promise.reject(
				new TypeError("Open this page in the computer's browser to reach its server."),
			);
		return new Promise((resolve, reject) => {
			const id = nextId++;
			pending.set(id, { resolve, reject });
			parent.postMessage(
				{
					type: "sw-relay-request",
					id,
					portNum: target.port,
					method,
					url: target.path,
					headers,
					body,
				},
				"*",
				body ? [body] : [],
			);
		});
	}
	function bytesOf(base64) {
		const text = atob(base64 || "");
		const bytes = new Uint8Array(text.length);
		for (let index = 0; index < text.length; index++)
			bytes[index] = text.charCodeAt(index);
		return bytes;
	}
	function abortable(promise, signal) {
		if (!signal) return promise;
		return new Promise((resolve, reject) => {
			const abort = () =>
				reject(signal.reason ?? new DOMException("The request was aborted.", "AbortError"));
			if (signal.aborted) return abort();
			signal.addEventListener("abort", abort, { once: true });
			promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", abort));
		});
	}

	/** A Request for the guest, answered as fetch() would, redirects followed. */
	async function send(request, target) {
		let method = request.method;
		const headers = {};
		request.headers.forEach((value, name) => {
			headers[name] = value;
		});
		if (request.credentials === "omit") headers[OMIT_CREDENTIALS] = "omit";
		let body =
			method === "GET" || method === "HEAD" ? null : await request.arrayBuffer();
		for (let redirects = 0; ; redirects++) {
			const result = await abortable(
				relay(target, method, headers, body && body.slice(0)),
				request.signal,
			);
			const status = result.statusCode;
			syncCookies(result);
			const responseHeaders = new Headers();
			for (const [name, value] of Object.entries(result.headers || {})) {
				// The guest's bytes arrive decoded and whole.
				if (/^(content-encoding|content-length|transfer-encoding)$/i.test(name)) continue;
				if (name.toLowerCase() === COOKIE_HEADER) continue;
				try {
					responseHeaders.append(name, value);
				} catch {}
			}
			const location = responseHeaders.get("location");
			if (REDIRECT.has(status) && location && request.redirect !== "manual") {
				const next = guestOf(location, serverUrl(target));
				if (request.redirect === "error" || redirects >= 20 || !next)
					throw new TypeError("Failed to fetch");
				if (status === 303 || ((status === 301 || status === 302) && method === "POST")) {
					method = "GET";
					body = null;
					delete headers["content-type"];
				}
				target = next;
				continue;
			}
			const response = new Response(
				NULL_BODY.has(status) || method === "HEAD" ? null : bytesOf(result.bodyBase64),
				{
					status: status >= 200 && status <= 599 ? status : 502,
					statusText: result.statusMessage || "",
					headers: responseHeaders,
				},
			);
			Object.defineProperties(response, {
				url: { value: pageUrl(target) },
				redirected: { value: redirects > 0 },
			});
			return response;
		}
	}

	/* Cookies: an opaque page has none of its own. The jar lives with the
	 * Linux guest, which sends the cookies with every request the page makes;
	 * this is the page's copy of the ones its script may read. */
	let cookieList = [];
	try {
		cookieList = JSON.parse(config.get("cookies") || "[]");
	} catch {}
	const guestPathname = () =>
		(guestOf(location.href)?.path ?? "/").split("?")[0];
	function cookiePathMatches(path, cookiePath) {
		if (path === cookiePath) return true;
		return (
			path.startsWith(cookiePath) &&
			(cookiePath.endsWith("/") || path[cookiePath.length] === "/")
		);
	}
	function syncCookies(result) {
		const entry = Object.entries(result?.headers || {}).find(
			([name]) => name.toLowerCase() === COOKIE_HEADER,
		);
		if (!entry) return;
		try {
			cookieList = JSON.parse(decodeURIComponent(entry[1]));
		} catch {}
	}
	function readCookies() {
		const now = Date.now();
		const path = guestPathname();
		return cookieList
			.filter(
				(cookie) =>
					(cookie.expires == null || cookie.expires > now) &&
					cookiePathMatches(path, cookie.path),
			)
			.sort((a, b) => b.path.length - a.path.length)
			.map((cookie) => `${cookie.name}=${cookie.value}`)
			.join("; ");
	}
	function writeCookie(text) {
		const documentPath = guestPathname();
		// document.cookie is synchronous: the page's copy changes now, and
		// the guest's jar (which also keeps HttpOnly cookies) right after.
		const [pair, ...attributes] = text.split(";");
		const equals = pair.indexOf("=");
		const name = equals > 0 ? pair.slice(0, equals).trim() : "";
		if (name) {
			const last = documentPath.lastIndexOf("/");
			const cookie = {
				name,
				value: pair.slice(equals + 1).trim(),
				path: last <= 0 ? "/" : documentPath.slice(0, last),
				httpOnly: false,
			};
			let maxAge;
			for (const attribute of attributes) {
				const separator = attribute.indexOf("=");
				const key = (separator < 0 ? attribute : attribute.slice(0, separator))
					.trim()
					.toLowerCase();
				const value = separator < 0 ? "" : attribute.slice(separator + 1).trim();
				if (key === "path" && value.startsWith("/")) cookie.path = value;
				else if (key === "max-age" && /^-?\d+$/.test(value)) maxAge = Number(value);
				else if (key === "expires" && maxAge === undefined && !Number.isNaN(Date.parse(value)))
					cookie.expires = Date.parse(value);
			}
			if (maxAge !== undefined) cookie.expires = Date.now() + maxAge * 1000;
			cookieList = cookieList.filter(
				(other) => other.name !== cookie.name || other.path !== cookie.path,
			);
			if (cookie.expires == null || cookie.expires > Date.now())
				cookieList.push(cookie);
		}
		const body = new TextEncoder().encode(JSON.stringify({ text, documentPath }));
		relay(
			{ port, path: COOKIE_PATH },
			"PUT",
			{ "content-type": "application/json" },
			body.buffer,
		).then(syncCookies, () => undefined);
	}
	Object.defineProperty(document, "cookie", {
		configurable: true,
		get: readCookies,
		set: (value) => writeCookie(String(value)),
	});

	const nativeFetch = window.fetch.bind(window);
	window.fetch = function fetch(input, init) {
		let request;
		try {
			request = new Request(input, init);
		} catch (error) {
			return Promise.reject(error);
		}
		const target = guestOf(request.url);
		return target ? send(request, target) : nativeFetch(input, init);
	};

	/** XMLHttpRequest over fetch(), for the guest's URLs (asynchronous only). */
	class GuestXMLHttpRequest extends EventTarget {
		constructor() {
			super();
			this.readyState = 0;
			this.status = 0;
			this.statusText = "";
			this.responseURL = "";
			this.responseType = "";
			this.timeout = 0;
			this.withCredentials = false;
			this.upload = new EventTarget();
			this._requestHeaders = {};
			this._responseHeaders = new Headers();
			this._bytes = null;
		}
		open(method, url, async = true) {
			if (async === false)
				throw new DOMException(
					"Synchronous requests are unavailable in this preview.",
					"InvalidAccessError",
				);
			this._controller?.abort();
			this._method = String(method).toUpperCase();
			this._url = new URL(url, document.baseURI).href;
			this._requestHeaders = {};
			this._responseHeaders = new Headers();
			this._bytes = null;
			this._aborted = false;
			this._timedOut = false;
			this.status = 0;
			this.statusText = "";
			this._state(1);
		}
		setRequestHeader(name, value) {
			if (this.readyState !== 1) throw new DOMException("", "InvalidStateError");
			const key = String(name).toLowerCase();
			this._requestHeaders[key] =
				key in this._requestHeaders
					? `${this._requestHeaders[key]}, ${value}`
					: String(value);
		}
		overrideMimeType() {}
		getResponseHeader(name) {
			return this.readyState < 2 ? null : this._responseHeaders.get(name);
		}
		getAllResponseHeaders() {
			if (this.readyState < 2) return "";
			let text = "";
			this._responseHeaders.forEach((value, name) => {
				text += `${name}: ${value}\r\n`;
			});
			return text;
		}
		abort() {
			this._aborted = true;
			this._controller?.abort();
		}
		send(body = null) {
			if (this.readyState !== 1) throw new DOMException("", "InvalidStateError");
			const controller = new AbortController();
			this._controller = controller;
			const timer =
				this.timeout > 0
					? setTimeout(() => {
							this._timedOut = true;
							controller.abort();
						}, this.timeout)
					: undefined;
			const init = {
				method: this._method,
				headers: this._requestHeaders,
				signal: controller.signal,
				credentials: this.withCredentials ? "include" : "same-origin",
			};
			if (body != null && this._method !== "GET" && this._method !== "HEAD")
				init.body =
					typeof Document !== "undefined" && body instanceof Document
						? new XMLSerializer().serializeToString(body)
						: body;
			this._emit("loadstart");
			window.fetch(this._url, init).then(
				async (response) => {
					const bytes = new Uint8Array(await response.arrayBuffer());
					clearTimeout(timer);
					if (this._controller !== controller) return;
					this.status = response.status;
					this.statusText = response.statusText;
					this.responseURL = response.url || this._url;
					this._responseHeaders = response.headers;
					this._bytes = bytes;
					this._state(2);
					this._state(3);
					this._emit("progress", bytes.length);
					this._state(4);
					this._emit("load", bytes.length);
					this._emit("loadend", bytes.length);
				},
				() => {
					clearTimeout(timer);
					if (this._controller !== controller) return;
					this._state(4);
					this._emit(this._timedOut ? "timeout" : this._aborted ? "abort" : "error");
					this._emit("loadend");
				},
			);
		}
		get responseText() {
			if (this.responseType !== "" && this.responseType !== "text")
				throw new DOMException("", "InvalidStateError");
			return this._bytes ? new TextDecoder().decode(this._bytes) : "";
		}
		get response() {
			const text = this.responseType === "" || this.responseType === "text";
			if (this.readyState !== 4 || !this._bytes) return text ? "" : null;
			const type = this._responseHeaders.get("content-type") || "";
			switch (this.responseType) {
				case "arraybuffer":
					return this._bytes.slice().buffer;
				case "blob":
					return new Blob([this._bytes], { type });
				case "json":
					try {
						return JSON.parse(new TextDecoder().decode(this._bytes));
					} catch {
						return null;
					}
				case "document":
					return this.responseXML;
				default:
					return new TextDecoder().decode(this._bytes);
			}
		}
		get responseXML() {
			if (!this._bytes) return null;
			const type = this._responseHeaders.get("content-type") || "";
			return new DOMParser().parseFromString(
				new TextDecoder().decode(this._bytes),
				/xml/.test(type) ? "application/xml" : "text/html",
			);
		}
		_state(state) {
			this.readyState = state;
			this._emit("readystatechange");
		}
		_emit(type, loaded = 0) {
			const event =
				type === "readystatechange"
					? new Event(type)
					: new ProgressEvent(type, { lengthComputable: loaded > 0, loaded, total: loaded });
			this.dispatchEvent(event);
			const handler = this[`on${type}`];
			if (typeof handler === "function") handler.call(this, event);
		}
	}
	["UNSENT", "OPENED", "HEADERS_RECEIVED", "LOADING", "DONE"].forEach((name, value) => {
		GuestXMLHttpRequest[name] = value;
		GuestXMLHttpRequest.prototype[name] = value;
	});
	for (const type of [
		"readystatechange",
		"loadstart",
		"progress",
		"abort",
		"error",
		"load",
		"timeout",
		"loadend",
	])
		GuestXMLHttpRequest.prototype[`on${type}`] = null;
	window.XMLHttpRequest = GuestXMLHttpRequest;

	if (navigator.sendBeacon) {
		const nativeBeacon = navigator.sendBeacon.bind(navigator);
		navigator.sendBeacon = (url, data) => {
			if (!guestOf(url)) return nativeBeacon(url, data);
			window.fetch(url, { method: "POST", body: data ?? null }).catch(() => undefined);
			return true;
		};
	}

	// ES modules: es-module-shims, loaded next, fetches them through fetch().
	window.esmsInitOptions = {
		shimMode: true,
		fetch: (url, options) => window.fetch(url, options),
		...window.esmsInitOptions,
	};

	/* Assets the browser would fetch itself: loaded here as blob: URLs. */
	const loaded = new Map();
	function load(target, css) {
		const key = `${serverUrl(target)}${css ? " css" : ""}`;
		let url = loaded.get(key);
		if (!url) {
			url = send(new Request(serverUrl(target)), target).then(async (response) => {
				if (!response.ok) throw new Error(`${response.status} ${target.path}`);
				const blob = css
					? new Blob([await rewriteCss(await response.text(), serverUrl(target))], {
							type: "text/css",
						})
					: await response.blob();
				return URL.createObjectURL(blob);
			});
			loaded.set(key, url);
			url.catch(() => loaded.delete(key));
		}
		return url;
	}

	const CSS_REFERENCE = /(@import\s*)?url\(\s*(["']?)([^"')]+?)\2\s*\)|@import\s*(["'])([^"']+)\4/gi;
	// CSS with the guest's url() and import references as blob: URLs.
	async function rewriteCss(text, base) {
		const found = new Map();
		for (const match of text.matchAll(CSS_REFERENCE)) {
			const raw = match[3] ?? match[5];
			if (found.has(raw) || /^(data:|blob:|#|about:)/i.test(raw)) continue;
			const target = guestOf(raw, base);
			if (!target) continue;
			const imported = match[1] !== undefined || match[5] !== undefined;
			found.set(raw, load(target, imported).catch(() => null));
		}
		if (!found.size) return text;
		const urls = new Map();
		for (const [raw, url] of found) urls.set(raw, await url);
		return text.replace(CSS_REFERENCE, (whole, importUrl, _quote, raw, _quote2, importRaw) => {
			const url = urls.get(raw ?? importRaw);
			if (!url) return whole;
			return raw !== undefined ? `${importUrl ?? ""}url("${url}")` : `@import "${url}"`;
		});
	}

	const ASSETS = {
		IMG: ["src", "srcset"],
		SOURCE: ["src", "srcset"],
		VIDEO: ["src", "poster"],
		AUDIO: ["src"],
		TRACK: ["src"],
		INPUT: ["src"],
		EMBED: ["src"],
		OBJECT: ["data"],
		LINK: ["href"],
		SCRIPT: ["src"],
	};
	const setAttribute = Element.prototype.setAttribute;
	const requested = new WeakMap();

	function handles(element, attribute) {
		if (!ASSETS[element.tagName]?.includes(attribute) || element.hasAttribute(MARK))
			return false;
		if (element.tagName === "LINK")
			return /\b(stylesheet|icon)\b/i.test(element.getAttribute("rel") || "");
		if (element.tagName === "SCRIPT") {
			const type = (element.getAttribute("type") || "").trim().toLowerCase();
			if (type === "module") {
				// es-module-shims runs module-shim scripts; the browser fetches none.
				setAttribute.call(element, "type", "module-shim");
				return false;
			}
			return !type || /^(text|application)\/(java|ecma)script$/.test(type);
		}
		return true;
	}

	/** Loads a guest URL for an element's attribute; false for other sites. */
	function assign(element, attribute, raw) {
		if (/^(data:|blob:)/i.test(raw)) return false;
		const css = element.tagName === "LINK" && /\bstylesheet\b/i.test(element.getAttribute("rel") || "");
		let urls;
		if (attribute === "srcset") {
			const candidates = raw.split(",").map((part) => part.trim().split(/\s+/));
			const targets = candidates.map(([url]) => (url ? guestOf(url) : null));
			if (!targets.some(Boolean)) return false;
			urls = Promise.all(
				candidates.map(([url, ...descriptors], index) =>
					(targets[index] ? load(targets[index]) : Promise.resolve(url)).then((loadedUrl) =>
						[loadedUrl, ...descriptors].join(" "),
					),
				),
			).then((parts) => parts.join(", "));
		} else {
			const target = guestOf(raw);
			if (!target) return false;
			urls = load(target, css);
		}
		const requests = requested.get(element) ?? {};
		requests[attribute] = raw;
		requested.set(element, requests);
		urls.then(
			(url) => {
				if (requested.get(element)?.[attribute] === raw)
					setAttribute.call(element, attribute, url);
			},
			() => element.dispatchEvent(new Event("error")),
		);
		return true;
	}

	Element.prototype.setAttribute = function (name, value) {
		const attribute = String(name).toLowerCase();
		if (handles(this, attribute) && assign(this, attribute, String(value))) return;
		return setAttribute.call(this, name, value);
	};
	for (const [owner, property, attribute = property] of [
		[HTMLImageElement, "src"],
		[HTMLImageElement, "srcset"],
		[HTMLSourceElement, "src"],
		[HTMLSourceElement, "srcset"],
		[HTMLMediaElement, "src"],
		[HTMLVideoElement, "poster"],
		[HTMLTrackElement, "src"],
		[HTMLInputElement, "src"],
		[HTMLEmbedElement, "src"],
		[HTMLObjectElement, "data"],
		[HTMLLinkElement, "href"],
		[HTMLScriptElement, "src"],
	]) {
		const descriptor = Object.getOwnPropertyDescriptor(owner.prototype, property);
		if (!descriptor?.set) continue;
		Object.defineProperty(owner.prototype, property, {
			...descriptor,
			set(value) {
				if (handles(this, attribute) && assign(this, attribute, String(value))) return;
				descriptor.set.call(this, value);
			},
		});
	}

	const styled = new WeakMap();
	function rewriteStyle(element, read, write) {
		const text = read();
		if (!/url\(|@import/i.test(text) || styled.get(element) === text) return;
		styled.set(element, text);
		rewriteCss(text, document.baseURI).then((next) => {
			if (next !== text && read() === text) {
				styled.set(element, next);
				write(next);
			}
		});
	}
	function visit(element) {
		for (const attribute of ASSETS[element.tagName] ?? []) {
			// The service worker renames the page's own references, so the
			// browser does not fetch them from the app's host first.
			const renamed = element.getAttribute(RENAMED + attribute);
			if (renamed !== null) {
				element.removeAttribute(RENAMED + attribute);
				if (!(handles(element, attribute) && assign(element, attribute, renamed)))
					setAttribute.call(element, attribute, renamed);
				continue;
			}
			const value = element.getAttribute(attribute);
			if (value !== null && requested.get(element)?.[attribute] !== value && handles(element, attribute))
				assign(element, attribute, value);
		}
		if (element.tagName === "STYLE")
			rewriteStyle(
				element,
				() => element.textContent,
				(text) => {
					element.textContent = text;
				},
			);
		if (element.hasAttribute("style"))
			rewriteStyle(
				element,
				() => element.getAttribute("style") || "",
				(text) => setAttribute.call(element, "style", text),
			);
	}
	new MutationObserver((records) => {
		for (const record of records) {
			if (record.type === "attributes") {
				visit(record.target);
				continue;
			}
			for (const node of record.addedNodes) {
				if (node.nodeType !== 1) continue;
				visit(node);
				for (const child of node.querySelectorAll("*")) visit(child);
			}
		}
	}).observe(document, {
		childList: true,
		subtree: true,
		attributes: true,
		attributeFilter: ["style"],
	});

	/* Routing: while embedded, the page shows the server's own path, so a
	 * router reads /about, not the preview's prefix. The embedding window
	 * follows its moves, and sends a reload or full navigation that leaves
	 * the preview back into it (attachSandboxFrame in embedded-frame.ts). */
	if (embedded) {
		const here = guestOf(location.href);
		if (here?.port === port)
			history.replaceState(history.state, "", here.path + here.hash);
		const report = () => {
			const current = guestOf(location.href);
			if (current)
				parent.postMessage(
					{ type: "memorall-preview-ready", port: current.port, path: current.path },
					"*",
				);
		};
		for (const name of ["pushState", "replaceState"]) {
			const native = history[name];
			history[name] = function (...args) {
				const result = native.apply(this, args);
				report();
				return result;
			};
		}
		addEventListener("popstate", report);
		addEventListener("hashchange", report);
		if (document.readyState === "loading")
			addEventListener("DOMContentLoaded", report, { once: true });
		else report();

		/* The agent reads and uses this page as it does any other: the
		 * embedding window cannot reach an opaque document, so it asks, and a
		 * bridge loaded on first use answers from the page's own DOM
		 * (src/services/memon/linux-preview-bridge-entry.ts). Addresses come
		 * back as the server's own (http://localhost:PORT/path). */
		let bridge;
		const loadBridge = () => {
			bridge ??= new Promise((resolve, reject) => {
				const script = document.createElement("script");
				script.setAttribute(MARK, "");
				script.onload = () => {
					const loaded = window.__memorallPreviewBridge;
					if (loaded) resolve(loaded);
					else reject(new Error("The page bridge did not start."));
				};
				script.onerror = () => {
					// Tried again after a while, not on every read meanwhile.
					setTimeout(() => {
						bridge = undefined;
					}, 5_000);
					reject(new Error("The page bridge could not load."));
				};
				setAttribute.call(script, "src", bridgeUrl);
				(document.head ?? document.documentElement).append(script);
			});
			return bridge;
		};
		const serverAddress = (raw) => {
			const target = typeof raw === "string" ? guestOf(raw) : null;
			return target
				? `http://localhost:${target.port}${target.path}${target.hash}`
				: raw;
		};
		const toServer = (outline) =>
			outline && typeof outline === "object" && Array.isArray(outline.blocks)
				? {
						...outline,
						url: serverAddress(outline.url),
						blocks: outline.blocks.map((block) =>
							typeof block.href === "string"
								? { ...block, href: serverAddress(block.href) }
								: block,
						),
					}
				: outline;
		addEventListener("message", (event) => {
			const data = event.data;
			if (
				event.source !== parent ||
				data?.type !== "memorall-preview-request" ||
				typeof data.id !== "string"
			)
				return;
			const answer = (message) =>
				parent.postMessage({ type: "memorall-preview-response", id: data.id, ...message }, "*");
			loadBridge()
				.then((loaded) => loaded.run(data.operation, data.payload))
				.then(
					(result) =>
						answer({
							result:
								data.operation === "outline"
									? toServer(result)
									: data.operation === "act" && result
										? { ...result, outline: toServer(result.outline) }
										: result,
						}),
					(error) => answer({ error: String(error?.message ?? error) }),
				);
		});
	}

	/* Navigations to the server's own pages stay in the preview directory. */
	function previewHref(raw) {
		const target = guestOf(raw);
		if (!target || target.port !== port) return null;
		const href = pageUrl(target) + target.hash;
		return href === new URL(raw, document.baseURI).href ? null : href;
	}
	addEventListener("click", (event) => {
		if (event.defaultPrevented || event.button !== 0) return;
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const anchor = event.target?.closest?.("a[href]");
		if (!anchor || anchor.hasAttribute("download")) return;
		if (anchor.target && anchor.target !== "_self") return;
		if (anchor.getAttribute("href").startsWith("#")) return;
		const href = previewHref(anchor.href);
		if (!href) return;
		event.preventDefault();
		location.href = href;
	});
	addEventListener(
		"submit",
		(event) => {
			const form = event.target;
			if (!(form instanceof HTMLFormElement)) return;
			const href = previewHref(form.action);
			if (href) setAttribute.call(form, "action", href);
		},
		true,
	);
})();
