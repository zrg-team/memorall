import type { MemoryFs, FsFileType } from "unkernel/web";
import { normalizeSandboxPath } from "@/services/filesystem/sandbox-paths";

const MAX_BYTES = 96 * 1024 * 1024;
const MAX_ENTRIES = 50_000;

type SnapshotEntry = {
	path: string;
	type: "file" | "directory" | "symlink";
	content?: string;
	target?: string;
	mode?: number;
};

function encode(bytes: Uint8Array) {
	let raw = "";
	for (let offset = 0; offset < bytes.byteLength; offset += 8192)
		raw += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
	return btoa(raw);
}

const typeOf = (type: FsFileType) => (type === "dir" ? "directory" : type);

function* walk(
	fs: MemoryFs,
	parent = "/",
): Generator<{
	path: string;
	type: SnapshotEntry["type"];
	mode?: number;
}> {
	for (const entry of fs.readdir(parent)) {
		const path = parent === "/" ? `/${entry.name}` : `${parent}/${entry.name}`;
		yield { path, type: typeOf(entry.type), mode: fs.getattr(path).mode };
		if (entry.type === "dir") yield* walk(fs, path);
	}
}

export function captureSandboxSnapshot(fs: MemoryFs) {
	const files: SnapshotEntry[] = [];
	let size = 0;
	for (const entry of walk(fs)) {
		if (files.length >= MAX_ENTRIES)
			throw new Error("The workspace snapshot has too many files.");
		if (entry.type === "file") {
			size += fs.getattr(entry.path).size ?? 0;
			if (size > MAX_BYTES)
				throw new Error("The workspace is too large to snapshot.");
			files.push({ ...entry, content: encode(fs.readFile(entry.path)) });
		} else if (entry.type === "symlink")
			files.push({ ...entry, target: fs.readlink(entry.path) });
		else files.push(entry);
	}
	return { snapshot: { files } };
}

export type SnapshotChanges = (
	path: string,
	type: "remove" | "write" | "symlink" | "mkdir",
) => void;

export function prepareSandboxSnapshot(value: unknown) {
	const input = (value as { files?: unknown } | null)?.files;
	if (!Array.isArray(input) || input.length > MAX_ENTRIES)
		throw new Error("Invalid sandbox snapshot file list.");
	const entries = new Map<
		string,
		{ entry: SnapshotEntry; bytes?: Uint8Array }
	>();
	let size = 0;
	for (const raw of input) {
		const entry = raw as SnapshotEntry | null;
		if (
			!entry ||
			typeof entry.path !== "string" ||
			!["file", "directory", "symlink"].includes(entry.type) ||
			(entry.mode !== undefined &&
				(!Number.isInteger(entry.mode) ||
					entry.mode < 0 ||
					entry.mode > 0o7777))
		)
			throw new Error("Invalid sandbox snapshot file entry.");
		const path = normalizeSandboxPath(entry.path);
		if (path === "/" && entry.type === "directory") continue;
		if (path === "/" || entries.has(path))
			throw new Error("Duplicate sandbox snapshot path.");
		let bytes: Uint8Array | undefined;
		if (entry.type === "file") {
			if (
				typeof entry.content !== "string" ||
				entry.content.length > (MAX_BYTES * 4) / 3 + 4
			)
				throw new Error("Invalid sandbox snapshot file contents.");
			const raw = atob(entry.content);
			size += raw.length;
			if (size > MAX_BYTES)
				throw new Error("The workspace snapshot is too large.");
			bytes = Uint8Array.from(raw, (char) => char.charCodeAt(0));
		}
		if (
			entry.type === "symlink" &&
			(typeof entry.target !== "string" || entry.target.includes("\0"))
		)
			throw new Error("Invalid sandbox snapshot symbolic link.");
		entries.set(path, { entry: { ...entry, path }, bytes });
	}
	for (const path of entries.keys()) {
		for (
			let parent = path.slice(0, path.lastIndexOf("/"));
			parent;
			parent = parent.slice(0, parent.lastIndexOf("/"))
		) {
			const directory = entries.get(parent);
			if (directory && directory.entry.type !== "directory")
				throw new Error("Invalid sandbox snapshot directory.");
		}
	}
	return entries;
}

export function restoreSandboxSnapshot(
	fs: MemoryFs,
	snapshot: ReturnType<typeof prepareSandboxSnapshot>,
	changed: SnapshotChanges,
) {
	for (const current of Array.from(walk(fs))) {
		const next = snapshot.get(current.path)?.entry;
		if ((!next || next.type !== current.type) && fs.exists(current.path)) {
			fs.rm(current.path, { recursive: true });
			changed(current.path, "remove");
		}
	}
	const entries = [...snapshot.values()].sort(
		(a, b) => a.entry.path.length - b.entry.path.length,
	);
	for (const { entry, bytes } of entries) {
		const { path, type, mode, target } = entry;
		if (type === "directory") {
			fs.mkdirp(path, { mode });
			changed(path, "mkdir");
		} else if (bytes) {
			fs.writeFile(path, bytes, { mode });
			changed(path, "write");
		} else if (type === "symlink" && target !== undefined) {
			if (fs.exists(path)) fs.rm(path);
			fs.writeLink(path, target);
			changed(path, "symlink");
		}
	}
	return { restored: true };
}
