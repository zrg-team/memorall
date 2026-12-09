import { type BlockDevice, type KernelHandle, MemoryFs } from "unkernel/web";
import lock from "../../../apps/web/unkernel-alpine.lock.json";
import nodeRuntime from "./sandbox-node-guest.cjs?raw";
import desktopLauncher from "./sandbox-desktop.sh?raw";
import appLauncher from "./sandbox-open-app.sh?raw";
import dockerLauncher from "./sandbox-docker.sh?raw";
import mariadbLauncher from "./sandbox-mariadb.sh?raw";
import openboxConfig from "./sandbox-openbox.xml?raw";
import postgresLauncher from "./sandbox-postgres.sh?raw";
import valkeyLauncher from "./sandbox-valkey.sh?raw";
import xorgConfig from "./sandbox-xorg.conf?raw";
import {
	linuxAssetFileSystem,
	loadLinuxAsset,
	observeLinuxAssetDownloads,
} from "./sandbox-linux-assets";
import debianRoot from "./sandbox-debian-root.sh?raw";
import { execLines } from "./sandbox-processes";

type PackageEntry = [repo: string, file: string, size: number, sha256: string];
export type AlpineApp = keyof typeof lock.apps | "bun";
const STAMP_DIRECTORY = "/var/lib/memorall";
const bunArchive = lock.bun.archive;
const bunMount = "/mnt/memorall-bun";

/** Bytes of the packages an app group installs. */
export const alpineAppSize = (app: AlpineApp) =>
	app === "bun"
		? bunArchive.size
		: (lock.apps[app] as PackageEntry[]).reduce(
				(sum, [, , size]) => sum + size,
				0,
			);

/**
 * Progress of installing `files`: half for downloading them, half for apk's
 * "(n/N) Installing" steps, each in proportion to their size.
 */
function packageProgress(
	files: PackageEntry[],
	onProgress: (fraction: number) => void,
) {
	const sizes = new Map(files.map(([, file, size]) => [file, size]));
	const total = Math.max(
		1,
		files.reduce((sum, [, , size]) => sum + size, 0),
	);
	const downloads = new Map<string, number>();
	let downloaded = 0;
	let installed = 0;
	const report = () =>
		onProgress(Math.min(1, (downloaded + installed * total) / (2 * total)));
	const stop = observeLinuxAssetDownloads((name, loaded) => {
		const previous = downloads.get(name) ?? 0;
		if (!sizes.has(name) || loaded <= previous) return;
		downloads.set(name, loaded);
		downloaded += loaded - previous;
		report();
	});
	return {
		line(line: string) {
			const step = /^\((\d+)\/(\d+)\)/.exec(line);
			if (!step) return;
			installed = (Number(step[1]) - 1) / Number(step[2]);
			report();
		},
		stop,
	};
}

const apkFiles = linuxAssetFileSystem(
	(
		[...lock.packages, ...Object.values(lock.apps).flat()] as PackageEntry[]
	).map(([, filename, size, sha256]) => [filename, size, sha256] as const),
);

export async function loadAlpineDisk(): Promise<BlockDevice> {
	const bytes = await loadLinuxAsset(
		lock.distro.file,
		lock.distro.size,
		lock.distro.sha256,
	);
	return {
		size: bytes.byteLength,
		readOnly: true,
		read(offset, views) {
			for (const view of views) {
				view.set(bytes.subarray(offset, offset + view.length));
				offset += view.length;
			}
		},
		write() {
			throw new Error("The Alpine base disk is read-only");
		},
	};
}

export const NODE_GUEST_HELPER = "/mnt/memorall/node-runtime.cjs";
export const alpineToolMounts = {
	"/mnt/memorall-apks": { fs: apkFiles, readOnly: true },
	[bunMount]: {
		fs: linuxAssetFileSystem([
			[bunArchive.file, bunArchive.size, bunArchive.sha256],
		]),
		readOnly: true,
	},
	"/mnt/memorall": {
		fs: new MemoryFs({
			"node-runtime.cjs": nodeRuntime,
			"desktop.sh": desktopLauncher,
			"debian-root.sh": debianRoot,
			"open-app.sh": appLauncher,
			"openbox.xml": openboxConfig,
			"valkey.sh": valkeyLauncher,
			"postgres.sh": postgresLauncher,
			"mariadb.sh": mariadbLauncher,
			"docker.sh": dockerLauncher,
			"xorg.conf": xorgConfig,
		}),
		readOnly: true,
	},
};

export async function installAlpineTools(
	vm: KernelHandle,
	app?: AlpineApp,
	signal?: AbortSignal,
	onProgress?: (fraction: number) => void,
): Promise<void> {
	if (app === "bun") return installBun(vm, signal, onProgress);
	if (!app) {
		// On boots using a tmpfs overlay, its default cap is too small for
		// larger app groups in the 2 GiB guest.
		const overlay = await vm.exec(
			"sh",
			[
				"-c",
				'read -r label total unit < /proc/meminfo; if [ "$total" -ge 1900000 ] && grep -q " /run/kw-lower/kw/tmp tmpfs " /proc/mounts; then mount -o remount,size=1280m /run/kw-lower/kw/tmp; fi',
			],
			{ user: "root", signal: AbortSignal.timeout(15_000) },
		);
		if (overlay.exitCode !== 0)
			throw new Error(`Could not prepare Linux app storage: ${overlay.stderr}`);
	}
	const files = (app ? lock.apps[app] : lock.packages) as PackageEntry[];
	// Installs persist on the data disk. A later boot skips apk, which would
	// otherwise fetch and reopen every archive (about 96 MB for the base tools).
	const group = app ?? "base";
	const stamp = `${STAMP_DIRECTORY}/apk-${group}-${await packageFingerprint(files)}`;
	const installed = await vm.exec("test", ["-f", stamp], {
		signal: AbortSignal.timeout(15_000),
	});
	if (installed.exitCode === 0) return;
	const progress = onProgress && packageProgress(files, onProgress);
	const result = await execLines(
		vm,
		"apk",
		[
			"--repositories-file",
			"/dev/null",
			"add",
			"--no-network",
			"--no-cache",
			...files.map(([, file]) => `/mnt/memorall-apks/${file}`),
		],
		{
			cwd: "/tmp",
			user: "root",
			// apk fetches each archive as it opens it: Java and Rust download
			// 160 MB or more on first install. Apps get the Debian installs'
			// budget, inside the caller's.
			signal: app
				? AbortSignal.any([
						...(signal ? [signal] : []),
						AbortSignal.timeout(540_000),
					])
				: AbortSignal.timeout(160_000),
			maxBuffer: 128 * 1024,
		},
		(line) => progress?.line(line),
	).finally(() => progress?.stop());
	if (result.exitCode !== 0)
		throw new Error(
			`Linux ${app ?? "sandbox tool"} installation failed: ${(result.stderr || result.stdout).trim().slice(-4000)}`,
		);
	// The stamp is written last and flushed with the packages, so an
	// interrupted install is retried on the next boot.
	const finished = await vm.exec(
		"sh",
		[
			"-c",
			`${app ? "" : "ln -sf /usr/bin/python3 /usr/local/bin/py && "}mkdir -p "$1" && rm -f "$1/apk-$2-"* && touch "$3" && sync`,
			"memorall-apk",
			STAMP_DIRECTORY,
			group,
			stamp,
		],
		{ user: "root", signal: AbortSignal.timeout(120_000) },
	);
	if (finished.exitCode !== 0)
		throw new Error(
			`Linux ${app ?? "sandbox tool"} installation could not be saved: ${finished.stderr.trim().slice(-4000)}`,
		);
}

async function installBun(
	vm: KernelHandle,
	signal?: AbortSignal,
	onProgress?: (fraction: number) => void,
) {
	const stop = observeLinuxAssetDownloads((name, loaded) => {
		if (name === bunArchive.file)
			onProgress?.((loaded / bunArchive.size) * 0.9);
	});
	try {
		const result = await vm.exec(
			"sh",
			[
				"-eu",
				"-c",
				[
					"archive=$1; state=$2; stamp=$3",
					"target=/usr/local/bin/bun",
					'if [ -x "$target" ] && [ -f "$stamp" ]; then exit 0; fi',
					'mkdir -p /usr/local/bin "$state"',
					"temp=$(mktemp /usr/local/bin/.bun.XXXXXX)",
					"trap 'rm -f \"$temp\"' EXIT",
					'tar -xzOf "$archive" package/bin/bun > "$temp"',
					'test -s "$temp"',
					'chmod 755 "$temp"',
					'rm -f "$state"/bun-*',
					'mv -f "$temp" "$target"',
					'touch "$stamp"',
					"sync",
				].join("\n"),
				"memorall-bun",
				`${bunMount}/${bunArchive.file}`,
				STAMP_DIRECTORY,
				`${STAMP_DIRECTORY}/bun-${bunArchive.sha256}`,
			],
			{
				user: "root",
				signal: AbortSignal.any([
					...(signal ? [signal] : []),
					AbortSignal.timeout(540_000),
				]),
			},
		);
		if (result.exitCode !== 0)
			throw new Error(
				`Bun installation failed: ${(result.stderr || result.stdout).trim()}`,
			);
	} finally {
		stop();
	}
}

async function packageFingerprint(files: PackageEntry[]): Promise<string> {
	const digest = await crypto.subtle.digest(
		"SHA-256",
		new TextEncoder().encode(files.map(([, , , sha256]) => sha256).join("\n")),
	);
	return Array.from(new Uint8Array(digest).subarray(0, 16), (byte) =>
		byte.toString(16).padStart(2, "0"),
	).join("");
}
