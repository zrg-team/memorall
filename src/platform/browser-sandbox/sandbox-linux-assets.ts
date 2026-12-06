import { type Fs, FsError } from "unkernel/web";
import alpine from "../../../apps/web/unkernel-alpine.lock.json";
import distribution from "../../../apps/web/unkernel-distribution.json";

const bootFiles = new Set([
	alpine.distro.file,
	...alpine.packages.map(([, file]) => file),
]);

type DownloadListener = (name: string, loaded: number) => void;
const downloadListeners = new Set<DownloadListener>();

/**
 * Calls `listener` as the guest's staged assets download, with each one's
 * bytes so far. A file the guest opens again downloads again from 0.
 */
export function observeLinuxAssetDownloads(
	listener: DownloadListener,
): () => void {
	downloadListeners.add(listener);
	return () => downloadListeners.delete(listener);
}

export async function loadLinuxAsset(
	name: string,
	size: number,
	sha256: string,
	base?: URL,
	onProgress?: (loaded: number) => void,
): Promise<Uint8Array> {
	const hosted =
		self.location.protocol.endsWith("-extension:") &&
		!bootFiles.has(name) &&
		size > distribution.extensionMaxBundledOptionalBytes;
	const remoteBase = hosted ? new URL(distribution.pagesBaseUrl) : base;
	const url = remoteBase
		? new URL(name, remoteBase)
		: new URL(
				`${import.meta.env.BASE_URL}linux-sandbox/${name}`,
				self.location.origin,
			);
	if (hosted) url.searchParams.set("sha256", sha256);
	const response = await fetch(url, {
		redirect: "error",
		credentials: remoteBase ? "omit" : "same-origin",
		signal: AbortSignal.timeout(120_000),
	});
	if (!response.ok || !response.body)
		throw new Error(`Linux sandbox asset ${name}: HTTP ${response.status}`);
	const bytes = new Uint8Array(size);
	let loaded = 0;
	const reader = response.body.getReader();
	for (;;) {
		const { value, done } = await reader.read();
		if (done) break;
		if (loaded + value.byteLength > size) {
			await reader.cancel();
			throw new Error(`Linux sandbox asset ${name} is larger than expected`);
		}
		bytes.set(value, loaded);
		loaded += value.byteLength;
		onProgress?.(loaded);
	}
	if (loaded !== size)
		throw new Error(`Incomplete Linux sandbox asset: ${name}`);
	if (remoteBase) {
		const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
		const hash = Array.from(digest, (byte) =>
			byte.toString(16).padStart(2, "0"),
		).join("");
		if (hash !== sha256)
			throw new Error(`Linux sandbox asset checksum mismatch: ${name}`);
	}
	return bytes;
}

/** Serve staged assets to the guest. Open files fetch their contents on first read. */
export function linuxAssetFileSystem(
	entries: Iterable<readonly [string, number, string]>,
	base?: URL,
): Fs {
	const files = new Map(
		[...entries].map(([name, size, sha256]) => [`/${name}`, { size, sha256 }]),
	);
	function entryAt(path: string) {
		const entry = files.get(path);
		if (!entry) throw new FsError("ENOENT");
		return entry;
	}
	return {
		getattr(path) {
			return path === "/"
				? { type: "dir", mode: 0o755 }
				: { type: "file", mode: 0o444, size: entryAt(path).size };
		},
		readdir(path) {
			if (path !== "/") throw new FsError("ENOTDIR");
			return [...files.keys()].map((path) => ({
				name: path.slice(1),
				type: "file",
			}));
		},
		open(path, flags) {
			if (flags.write) throw new FsError("EROFS");
			const { size, sha256 } = entryAt(path);
			const name = path.slice(1);
			const report = (loaded: number) => {
				for (const listener of downloadListeners) listener(name, loaded);
			};
			let content: Promise<Uint8Array> | undefined;
			return {
				async read(offset, length) {
					content ??= loadLinuxAsset(name, size, sha256, base, report);
					return (await content).subarray(offset, offset + length);
				},
			};
		},
	};
}
