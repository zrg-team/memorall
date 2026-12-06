import {
	type FsAttr,
	FsError,
	type FsFile,
	type FsOpenFlags,
	type FsSetAttr,
	MemoryFs,
} from "unkernel/web";
import {
	installSyncCapture,
	isStubPath,
	listStubs,
	handleSyncOperation,
	recordMountedFileChange,
} from "../../../public/sandbox/core/sandbox-sync.js";
import { handleFsOperation } from "../../../public/sandbox/core/sandbox-fs-handlers.js";
import {
	captureSandboxSnapshot,
	restoreSandboxSnapshot,
	type prepareSandboxSnapshot,
} from "./sandbox-snapshot";

const MIB = 1024 * 1024;
const encoder = new TextEncoder();

/** Limit JS-side growth from guest I/O, including sparse writes and open unlinked files. */
class WorkspaceFiles extends MemoryFs {
	private remainingGrowth = 192 * MIB;
	private remainingEntries = 25_000;

	private chargeEntry() {
		if (this.remainingEntries === 0) throw new FsError("ENOSPC");
		this.remainingEntries--;
	}

	private checkGrowth(current: number, size: number) {
		const growth = Math.max(0, size - current);
		if (!Number.isSafeInteger(size) || size < 0 || size > 16 * MIB)
			throw new FsError("EFBIG");
		if (growth > this.remainingGrowth) throw new FsError("ENOSPC");
		this.remainingGrowth -= growth;
	}

	private bound(file: FsFile, append = false): FsFile {
		// MemoryFs implements these operations synchronously, so concurrent
		// writers cannot race the size check with an extending write.
		const size = () => (file.getattr?.() as FsAttr | undefined)?.size ?? 0;
		const { write, setattr } = file;
		return {
			...file,
			write:
				write &&
				((offset, bytes) => {
					const length = size();
					this.checkGrowth(
						length,
						(append ? length : offset) + bytes.byteLength,
					);
					return write(offset, bytes);
				}),
			setattr:
				setattr &&
				((attr) => {
					if (attr.size !== undefined) this.checkGrowth(size(), attr.size);
					return setattr(attr);
				}),
		};
	}

	override open(path: string, flags: FsOpenFlags) {
		if (isStubPath(path) && !flags.truncate)
			throw new FsError("EIO", `Workspace file not materialized: ${path}`);
		return this.bound(super.open(path, flags), flags.append);
	}

	override create(path: string, mode: number) {
		this.chargeEntry();
		return this.bound(super.create(path, mode));
	}

	override mkdir(path: string, mode: number) {
		this.chargeEntry();
		super.mkdir(path, mode);
	}

	override symlink(path: string, target: string) {
		this.chargeEntry();
		super.symlink(path, target);
	}

	override setattr(path: string, attr: FsSetAttr) {
		if (attr.size !== undefined)
			this.checkGrowth(this.getattr(path).size ?? 0, attr.size);
		super.setattr(path, attr);
	}
}

export function createSandboxWorkspace() {
	const files = new WorkspaceFiles();
	const vfs = {
		writeFileSync: (
			path: string,
			data: string | Uint8Array,
			options?: { mode?: number },
		) =>
			files.writeFile(
				path,
				typeof data === "string" ? encoder.encode(data) : data,
				options,
			),
		readFileSync: (path: string) => files.readFile(path),
		mkdirSync: (
			path: string,
			options?: { recursive?: boolean; mode?: number },
		) =>
			options?.recursive
				? files.mkdirp(path, options)
				: files.mkdir(path, options?.mode ?? 0o755),
		readlinkSync: (path: string) => files.readlink(path),
		symlinkSync: (target: string, path: string) =>
			files.writeLink(path, target),
		unlinkSync: (path: string) => files.remove(path, false),
		rmdirSync: (path: string) => files.remove(path, true),
		renameSync: (from: string, to: string) => files.move(from, to),
		readdirSync: (path: string) => files.list(path),
		existsSync: (path: string) => files.exists(path),
		statSync: (path: string) => {
			const attr = files.getattr(path);
			return {
				size: attr.size ?? 0,
				mode: attr.mode,
				isFile: () => attr.type === "file",
				isDirectory: () => attr.type === "dir",
				isSymbolicLink: () => attr.type === "symlink",
			};
		},
	};
	installSyncCapture(vfs);
	files.onChange((change) => recordMountedFileChange(vfs, change));
	return {
		files,
		capture() {
			if (listStubs().length)
				throw new Error(
					"The workspace includes files that are too large to snapshot.",
				);
			return captureSandboxSnapshot(files);
		},
		restore(snapshot: ReturnType<typeof prepareSandboxSnapshot>) {
			return restoreSandboxSnapshot(files, snapshot, (path, type) =>
				recordMountedFileChange(vfs, { path, type }),
			);
		},
		async request(operation: string, payload: unknown) {
			return operation.startsWith("sync.")
				? handleSyncOperation(operation, payload, vfs)
				: handleFsOperation(operation, payload, { vfs });
		},
	};
}
