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
