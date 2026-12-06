import type { DataDiskSpec, KernelHandle, Mount } from "unkernel/web";
import lock from "../../../apps/web/unkernel-debian.lock.json";
import {
	linuxAssetFileSystem,
	observeLinuxAssetDownloads,
} from "./sandbox-linux-assets";
import { execLines } from "./sandbox-processes";

export type DebianApp = keyof typeof lock.apps;
type PackageEntry = [
	name: string,
	source: string,
	size: number,
	sha256: string,
];
const packageMount = "/mnt/memorall-debs";
const packages = new Map(
	(lock.packages as PackageEntry[]).map(([name, , size, hash]) => [
		name,
		{ size, hash },
	]),
);
const externalDebianAssets =
	import.meta.env.VITE_MEMORALL_WEB_LINUX_DEBIAN_ASSETS_URL?.trim();
const assetBase = externalDebianAssets
	? new URL(externalDebianAssets.replace(/\/?$/, "/"))
	: undefined;
const assets = linuxAssetFileSystem(
	[
		[lock.distro.file, lock.distro.size, lock.distro.sha256],
		...[...packages].map(
			([name, { size, hash }]) => [name, size, hash] as const,
		),
	],
	assetBase,
);

export const isDebianApp = (app: string): app is DebianApp =>
	Object.hasOwn(lock.apps, app);

/** How long a new sandbox waits for a stopping one to hand over the disk. */
const DISK_LOCK_WAIT_MS = 3_000;
/**
 * The bundled template is a 4 GiB disk. Every App Store group installed is
 * about 2 GiB in Alpine, before Debian apps and package caches. The disk is sparse, so only written blocks use browser storage,
 * and the guest grows a saved disk's file system at boot.
 */
const DATA_DISK_BYTES = 16 * 1024 ** 3;

export async function debianAppDataDisk(): Promise<{
	spec: DataDiskSpec;
	/** Lets another sandbox take the disk once this kernel has stopped. */
	release(): void;
}> {
	const name = "memorall-web-linux-apps";
	let release: () => void = () => undefined;
	const mode = await new Promise<"persistent" | "snapshot">((resolve) => {
		if (!navigator.locks) return resolve("snapshot");
		// The lock lives with the sandbox worker, or until release(). A restart
		// can overlap the previous worker for a moment, so wait briefly before
		// giving this sandbox a private disk, as a second tab gets.
		void navigator.locks
			.request(name, { signal: AbortSignal.timeout(DISK_LOCK_WAIT_MS) }, () => {
				resolve("persistent");
				return new Promise<void>((done) => {
					release = done;
				});
			})
			.catch(() => resolve("snapshot"));
	});
	return {
		spec: {
			kind: "data",
			template: "bundled",
			name,
			mode,
			size: DATA_DISK_BYTES,
			...(mode === "persistent" ? { backend: "opfs" } : {}),
		},
		release: () => release(),
	};
}

export class SandboxDebianApps {
	private mount?: Promise<Mount>;
	private readonly installed = new Set<DebianApp>();
	/** The Debian root is mounted in the guest for this boot. */
	private prepared = false;

	constructor(private readonly vm: KernelHandle) {}

	/** Bytes an install may still download: the root image, then the app's packages. */
	pendingSize(app: DebianApp): number {
		if (this.installed.has(app)) return 0;
		return (
			(this.prepared ? 0 : lock.distro.size) +
			lock.apps[app].reduce(
				(sum, name) => sum + (packages.get(name)?.size ?? 0),
				0,
			)
		);
	}

	async install(
		app: DebianApp,
		signal: AbortSignal,
		onProgress?: (fraction: number) => void,
	): Promise<void> {
		signal.throwIfAborted();
		if (this.installed.has(app)) return;
		this.mount ??= this.vm
			.mount(packageMount, assets, { readOnly: true })
			.catch((error) => {
				this.mount = undefined;
				throw error;
			});
		await this.mount;
		const files = lock.apps[app];
		const fingerprint = new Uint8Array(
			await crypto.subtle.digest(
				"SHA-256",
				new TextEncoder().encode(
					files.map((name) => packages.get(name)?.hash).join("\n"),
				),
			),
		);
		const stamp = `${app}-${Array.from(fingerprint, (byte) => byte.toString(16).padStart(2, "0")).join("")}`;
		// Downloads (the root image when not mounted yet, then each package)
		// and dpkg's steps: it unpacks, then sets up, each package.
		const names = new Set<string>(files);
		if (!this.prepared) names.add(lock.distro.file);
		const packageBytes = files.reduce(
			(sum, name) => sum + (packages.get(name)?.size ?? 0),
			0,
		);
		const total = Math.max(1, this.pendingSize(app) + packageBytes);
		const downloads = new Map<string, number>();
		let downloaded = 0;
		let steps = 0;
		let configured = 0;
		const report = () =>
			onProgress?.(
				Math.min(1, (downloaded + configured * packageBytes) / total),
			);
		const stop = onProgress
			? observeLinuxAssetDownloads((name, loaded) => {
					const previous = downloads.get(name) ?? 0;
					if (!names.has(name) || loaded <= previous) return;
					downloads.set(name, loaded);
					downloaded += loaded - previous;
					report();
				})
			: undefined;
		const result = await execLines(
			this.vm,
			"sh",
			[
				"/mnt/memorall/debian-root.sh",
				"install",
				stamp,
				...files.map((name) => `${packageMount}/${name}`),
			],
			{
				user: "root",
				cwd: "/tmp",
				signal: AbortSignal.any([signal, AbortSignal.timeout(540_000)]),
				maxBuffer: 512 * 1024,
			},
			(line) => {
				if (!/^(?:Unpacking|Setting up) /.test(line)) return;
				steps += 1;
				configured = Math.min(1, steps / (2 * Math.max(1, files.length)));
				report();
			},
		).finally(() => stop?.());
		if (result.exitCode !== 0)
			throw new Error(
				`Linux ${app} installation failed: ${(result.stderr || result.stdout).trim().slice(-4000)}`,
			);
		this.prepared = true;
		this.installed.add(app);
	}
}
