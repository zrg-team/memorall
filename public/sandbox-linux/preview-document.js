const MAX_SCRIPT_BYTES = 4 * 1024 * 1024;

function base64(bytes) {
	let text = "";
	for (let offset = 0; offset < bytes.length; offset += 8192)
		text += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
	return btoa(text);
}

/** Opaque documents cannot load dynamic assets through the app's service worker. */
export async function inlineClassicScripts(html, port, path, fetchAsset) {
	const scripts = [...html.matchAll(/<script\b([^>]*)>/gi)];
	const origin = `http://127.0.0.1:${port}`;
	let remaining = MAX_SCRIPT_BYTES;
	let position = 0;
	const parts = [];
	for (const match of scripts.slice(0, 32)) {
		const source = /\s+src\s*=\s*(["'])(.*?)\1/i.exec(match[1]);
		if (!source || /\btype\s*=\s*["']?module\b/i.test(match[1])) continue;
		const url = new URL(source[2], origin + path);
		if (url.origin !== origin) continue;
		const asset = await fetchAsset(url.pathname + url.search);
		if (
			asset.status !== 200 ||
			!/javascript|ecmascript/i.test(asset.contentType ?? "")
		)
			continue;
		if (asset.body.byteLength > remaining)
			throw new Error("Linux preview scripts exceed 4 MiB.");
		remaining -= asset.body.byteLength;
		const encoded = base64(new Uint8Array(asset.body));
		parts.push(
			html.slice(position, match.index),
			match[0].replace(
				source[0],
				` src="data:text/javascript;base64,${encoded}"`,
			),
		);
		position = match.index + match[0].length;
	}
	return parts.join("") + html.slice(position);
}

const LOOPBACK = new Set(["localhost", "127.0.0.1", "0.0.0.0", "[::1]"]);
const ELEMENT =
	/<!--[\s\S]*?-->|<(script|style|textarea|title)\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/\1\s*>|<([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
const ATTRIBUTE =
	/(\s)([^\s"'<>/=]+)(?:(\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
/** Attributes whose URLs the page loads; the preview client loads them instead. */
const ASSETS = {
	img: ["src", "srcset"],
	source: ["src", "srcset"],
	video: ["src", "poster"],
	audio: ["src"],
	track: ["src"],
	input: ["src"],
	embed: ["src"],
	object: ["data"],
	link: ["href"],
};
/** Attributes the page navigates to: kept inside the preview directory. */
const NAVIGATIONS = { a: "href", area: "href", form: "action" };

function attributesOf(source) {
	return [...source.matchAll(ATTRIBUTE)].map((match) => ({
		match: match[0],
		name: match[2].toLowerCase(),
		value: match[4] ?? match[5] ?? match[6] ?? (match[3] ? "" : null),
	}));
}

const escapeAttribute = (value) =>
	value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

/**
 * A page from the guest, prepared for the computer's browser: the preview
 * client runs first and loads what the page references through the
 * embedding window; ES modules run through es-module-shims; links and
 * forms stay inside the preview directory.
 *
 * @param {string} html
 * @param {{
 *   port: number;
 *   path: string;
 *   directory: string;
 *   scope: string;
 *   cookies?: Array<{ name: string; value: string; path: string; expires?: number; httpOnly: boolean }>;
 * }} options
 * @returns {string}
 */
export function rewritePreviewHtml(
	html,
	{ port, path, directory, scope, cookies = [] },
) {
	const documentUrl = `http://127.0.0.1:${port}${path}`;
	/** The guest URL a reference names, or null for another site. */
	const guestUrl = (raw) => {
		const value = raw.trim();
		if (!value || /^(data:|blob:|javascript:|mailto:|tel:|#)/i.test(value)) return null;
		let url;
		try {
			url = new URL(value, documentUrl);
		} catch {
			return null;
		}
		if (!/^https?:$/.test(url.protocol) || !LOOPBACK.has(url.hostname)) return null;
		return url;
	};
	const sameServer = (url) =>
		Number(url.port || (url.protocol === "https:" ? 443 : 80)) === port;
	let modules = false;
	let injected = false;
	const client = `<script data-memorall-preview src="${escapeAttribute(
		`${scope}preview-client.js?${new URLSearchParams({
			port: String(port),
			directory,
			path,
			// The cookies the page's script may read, as document.cookie.
			cookies: JSON.stringify(cookies),
		})}`,
	)}"></script>`;
	const shims = `<script data-memorall-preview src="${escapeAttribute(`${scope}es-module-shims.js`)}"></script>`;

	const rewriteTag = (name, attributes) => {
		const tag = name.toLowerCase();
		const list = attributesOf(attributes);
		const replace = (attribute, next) => {
			attributes = attributes.replace(attribute.match, next);
		};
		if (tag === "script") {
			const type = list.find(({ name }) => name === "type");
			const value = type?.value?.trim().toLowerCase();
			if (value === "module" || value === "importmap") {
				modules = true;
				replace(type, ` type="${value === "module" ? "module-shim" : "importmap-shim"}"`);
				const src = list.find(({ name }) => name === "src");
				const url = src?.value == null ? null : guestUrl(src.value);
				if (url) replace(src, ` src="${escapeAttribute(url.href)}"`);
			}
			return attributes;
		}
		if (tag === "link") {
			const rel = list.find(({ name }) => name === "rel");
			if (/\bmodulepreload\b/i.test(rel?.value ?? "")) {
				modules = true;
				replace(rel, ' rel="memorall-modulepreload"');
				return attributes;
			}
			if (!/\b(stylesheet|icon)\b/i.test(rel?.value ?? "")) return attributes;
		}
		if (NAVIGATIONS[tag]) {
			const attribute = list.find(({ name }) => name === NAVIGATIONS[tag]);
			const url = attribute?.value == null ? null : guestUrl(attribute.value);
			// A relative link already resolves inside the directory; a
			// root-relative or absolute one would leave it.
			if (url && sameServer(url) && /^\s*(\/|https?:)/i.test(attribute.value))
				replace(
					attribute,
					` ${attribute.name}="${escapeAttribute(`${directory}${url.pathname.slice(1)}${url.search}${url.hash}`)}"`,
				);
			return attributes;
		}
		for (const attribute of list) {
			if (!ASSETS[tag]?.includes(attribute.name) || attribute.value == null) continue;
			const value =
				attribute.name === "srcset"
					? attribute.value
							.split(",")
							.map((candidate) => {
								const [url, ...descriptors] = candidate.trim().split(/\s+/);
								const target = url ? guestUrl(url) : null;
								return [target ? target.href : url, ...descriptors].join(" ");
							})
							.join(", ")
					: guestUrl(attribute.value)?.href;
			if (!value || value === attribute.value) continue;
			replace(
				attribute,
				` data-memorall-${attribute.name}="${escapeAttribute(value)}"`,
			);
		}
		return attributes;
	};

	let output = html.replace(
		ELEMENT,
		(whole, rawTag, rawAttributes, content, tag, attributes) => {
			if (whole.startsWith("<!--")) return whole;
			if (rawTag) {
				const opening = `<${rawTag}${rewriteTag(rawTag, rawAttributes)}>`;
				return `${opening}${content}</${rawTag}>`;
			}
			let rewritten = `<${tag}${rewriteTag(tag, attributes)}>`;
			if (!injected && /^head$/i.test(tag)) {
				injected = true;
				rewritten += "\u0000memorall-preview\u0000";
			}
			return rewritten;
		},
	);
	const head = `${client}${modules ? shims : ""}`;
	if (injected) return output.replace("\u0000memorall-preview\u0000", head);
	const opening = /<html\b(?:[^>"']|"[^"]*"|'[^']*')*>/i.exec(output);
	if (opening)
		return (
			output.slice(0, opening.index + opening[0].length) +
			head +
			output.slice(opening.index + opening[0].length)
		);
	const doctype = /^\s*<!doctype[^>]*>/i.exec(output);
	output = doctype
		? doctype[0] + head + output.slice(doctype[0].length)
		: head + output;
	return output;
}
