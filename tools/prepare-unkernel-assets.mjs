import { createHash } from "node:crypto";
import {
	copyFile,
	mkdir,
	readFile,
	rename,
	rm,
	writeFile,
} from "node:fs/promises";
import { createReadStream, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import distribution from "../apps/web/unkernel-distribution.json" with {
	type: "json",
};

export const unkernelCache = fileURLToPath(
	new URL("../publish/.cache/unkernel-alpine", import.meta.url),
);

const lock = JSON.parse(
	await readFile(
		new URL("../apps/web/unkernel-alpine.lock.json", import.meta.url),
		"utf8",
	),
);
const debian = JSON.parse(
	await readFile(
		new URL("../apps/web/unkernel-debian.lock.json", import.meta.url),
		"utf8",
	),
);

function distroAsset({ release, distro: { file, size, sha256 } }) {
	return [
		file,
		{
			size,
			sha256,
			url: `https://github.com/pithings/unkernel/releases/download/${release}/${file}`,
		},
	];
}

const alpineFiles = new Map([
	distroAsset(lock),
	...Object.values(lock.bun).map((asset) => [asset.file, asset]),
	...[...lock.packages, ...Object.values(lock.apps).flat()].map(
		([repo, file, size, sha256]) => [
			file,
			{ size, sha256, url: `${lock.repositoryBase}${repo}/aarch64/${file}` },
		],
	),
]);
const debianFiles = new Map([
	distroAsset(debian),
	...debian.packages.map(([file, url, size, sha256]) => [
		file,
		{ url, size, sha256 },
	]),
]);

const allFiles = new Map([...alpineFiles, ...debianFiles]);
const bootFiles = new Set([
	lock.distro.file,
	...lock.packages.map(([, file]) => file),
]);
const hostedFiles = new Map(
	[...allFiles].filter(
		([file, { size }]) =>
			!bootFiles.has(file) &&
			size > distribution.extensionMaxBundledOptionalBytes,
	),
);
const assetFiles = {
	alpine: alpineFiles,
	debian: debianFiles,
	all: allFiles,
	extension: new Map([...allFiles].filter(([file]) => !hostedFiles.has(file))),
	"extension-hosted": hostedFiles,
};

export function unkernelAssetFiles(selection = "all") {
	return [...assetFiles[selection].keys()];
}

export async function copyUnkernelAssets(destination, selection = "all") {
	await mkdir(destination, { recursive: true });
	await Promise.all(
		unkernelAssetFiles(selection).map((file) =>
			copyFile(join(unkernelCache, file), join(destination, file)),
		),
	);
}

export async function removeLegacyBrowserSandboxAssets(outputRoot) {
	await Promise.all(
		[
			"__sw__.js",
			"esbuild.wasm",
			"core",
			"runtime",
			"vendors",
			"pages/sandbox-container-runtime.html",
			"pages/sandbox-container-runtime.js",
		].map((path) =>
			rm(join(outputRoot, "sandbox", path), { recursive: true, force: true }),
		),
	);
}

export async function prepareUnkernelAssets(directory, selection = "all") {
	await mkdir(directory, { recursive: true });
	const pending = Array.from(assetFiles[selection]);
	await Promise.all(
		Array.from({ length: 8 }, async () => {
			let entry;
			while ((entry = pending.pop())) {
				const [file, { size, sha256, url }] = entry;
				const path = join(directory, file);
				const digest = (data) =>
					createHash("sha256").update(data).digest("hex");
				const existing = await readFile(path).catch((error) => {
					if (error.code !== "ENOENT") throw error;
					return undefined;
				});
				if (existing?.byteLength === size && digest(existing) === sha256)
					continue;
				const response = await fetch(url, {
					signal: AbortSignal.timeout(120_000),
				});
				if (!response.ok)
					throw new Error(`Unkernel asset ${file}: HTTP ${response.status}`);
				const data = Buffer.from(await response.arrayBuffer());
				if (data.byteLength !== size || digest(data) !== sha256)
					throw new Error(`Unkernel asset checksum mismatch: ${file}`);
				const partial = `${path}.${process.pid}.partial`;
				try {
					await writeFile(partial, data);
					await rename(partial, path);
				} finally {
					await rm(partial, { force: true });
				}
			}
		}),
	);
}

export function serveUnkernelAsset(
	directory,
	request,
	response,
	next,
	selection = "all",
) {
	const file = request.url?.split("?")[0]?.slice(1);
	if (
		!assetFiles[selection].has(file) ||
		!["GET", "HEAD"].includes(request.method)
	) {
		next();
		return;
	}
	const path = join(directory, file);
	response.setHeader("Content-Type", "application/octet-stream");
	response.setHeader("Content-Length", statSync(path).size);
	if (request.method === "HEAD") response.end();
	else createReadStream(path).pipe(response);
}
