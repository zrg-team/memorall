#!/usr/bin/env node
// Docker images for the computer's Linux guest, which has no way to reach a
// registry (none sends CORS headers, and there are no servers of ours).
// A few official images are pinned here and published as static files on
// GitHub Pages; the guest's dockerd pulls them through a registry route in
// the sandbox worker (sandbox-docker-registry.ts).
//
//   node tools/build-docker-images.mjs --update        re-pin the tags below
//   node tools/build-docker-images.mjs --out <dir>     write the files to publish
//
// The files go to the root of the assets site (LOCK.base), as
//   docker/manifests/<hex>.json and docker/blobs/<hex>[.<part>]
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lockPath = path.join(root, "apps/web/docker-images.lock.json");
const BASE = "https://zrg-team.github.io/memorall-assets/docker/";
/** The guest's platform. */
const PLATFORM = { os: "linux", architecture: "arm64" };
/** GitHub refuses files over 100 MB; larger blobs are published in parts. */
const PART_BYTES = 40 * 1024 * 1024;
/** One tag an image: each tag is a build of its own, as big as the rest. */
const IMAGES = {
	"library/alpine": ["latest"],
	"library/busybox": ["latest"],
	"library/nginx": ["alpine"],
	"library/postgres": ["alpine"],
	"library/redis": ["alpine"],
	"library/node": ["lts-alpine"],
	"library/python": ["alpine"],
};
const MANIFEST_TYPES = [
	"application/vnd.oci.image.index.v1+json",
	"application/vnd.docker.distribution.manifest.list.v2+json",
	"application/vnd.oci.image.manifest.v1+json",
	"application/vnd.docker.distribution.manifest.v2+json",
];
const INDEX_TYPES = new Set(MANIFEST_TYPES.slice(0, 2));

const sha256 = (bytes) =>
	`sha256:${createHash("sha256").update(bytes).digest("hex")}`;
const hexOf = (digest) => {
	if (!/^sha256:[\da-f]{64}$/.test(digest))
		throw new Error(`Unexpected digest ${digest}`);
	return digest.slice("sha256:".length);
};

const tokens = new Map();
async function token(name) {
	if (!tokens.has(name)) {
		const response = await fetch(
			`https://auth.docker.io/token?service=registry.docker.io&scope=repository:${name}:pull`,
		);
		if (!response.ok) throw new Error(`Token for ${name}: ${response.status}`);
		tokens.set(name, (await response.json()).token);
	}
	return tokens.get(name);
}

async function hub(name, kind, reference, accept) {
	const response = await fetch(
		`https://registry-1.docker.io/v2/${name}/${kind}/${reference}`,
		{
			headers: {
				authorization: `Bearer ${await token(name)}`,
				...(accept ? { accept } : {}),
			},
		},
	);
	if (!response.ok)
		throw new Error(`${name} ${kind} ${reference}: ${response.status}`);
	return response;
}

async function manifest(name, reference) {
	const response = await hub(
		name,
		"manifests",
		reference,
		MANIFEST_TYPES.join(", "),
	);
	const bytes = Buffer.from(await response.arrayBuffer());
	const json = JSON.parse(bytes.toString("utf8"));
	return {
		bytes,
		json,
		mediaType: json.mediaType ?? response.headers.get("content-type"),
	};
}

/** The tag's image for the guest's platform, by digest. */
async function resolve(name, tag) {
	const top = await manifest(name, tag);
	if (!INDEX_TYPES.has(top.mediaType)) return sha256(top.bytes);
	const match = top.json.manifests.find(
		(entry) =>
			entry.platform?.os === PLATFORM.os &&
			entry.platform?.architecture === PLATFORM.architecture &&
			(entry.platform.variant ?? "v8") === "v8",
	);
	if (!match) throw new Error(`${name}:${tag} has no linux/arm64 image`);
	return match.digest;
}

async function update() {
	const lock = { base: BASE, platform: "linux/arm64", images: {}, manifests: {}, blobs: {} };
	for (const [name, tags] of Object.entries(IMAGES)) {
		lock.images[name] = {};
		for (const tag of tags) {
			const digest = await resolve(name, tag);
			lock.images[name][tag] = digest;
			if (lock.manifests[digest]) continue;
			const image = await manifest(name, digest);
			if (sha256(image.bytes) !== digest)
				throw new Error(`${name}@${digest} does not match its digest`);
			lock.manifests[digest] = {
				mediaType: image.mediaType,
				size: image.bytes.length,
				repository: name,
			};
			for (const blob of [image.json.config, ...image.json.layers]) {
				lock.blobs[blob.digest] = {
					size: blob.size,
					parts: Math.max(1, Math.ceil(blob.size / PART_BYTES)),
					repository: name,
				};
			}
			console.log(`${name}:${tag} ${digest}`);
		}
	}
	fs.writeFileSync(lockPath, `${JSON.stringify(lock, null, "\t")}\n`);
	const total = Object.values(lock.blobs).reduce((sum, blob) => sum + blob.size, 0);
	console.log(
		`Pinned ${Object.keys(lock.manifests).length} images, ${(total / 2 ** 20).toFixed(1)} MiB of blobs: ${path.relative(root, lockPath)}`,
	);
}

async function write(out) {
	const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));
	const manifests = path.join(out, "docker/manifests");
	const blobs = path.join(out, "docker/blobs");
	fs.mkdirSync(manifests, { recursive: true });
	fs.mkdirSync(blobs, { recursive: true });
	for (const [digest, entry] of Object.entries(lock.manifests)) {
		const file = path.join(manifests, `${hexOf(digest)}.json`);
		if (fs.existsSync(file) && sha256(fs.readFileSync(file)) === digest) continue;
		const image = await manifest(entry.repository, digest);
		if (sha256(image.bytes) !== digest)
			throw new Error(`${entry.repository}@${digest} does not match its digest`);
		fs.writeFileSync(file, image.bytes);
	}
	for (const [digest, entry] of Object.entries(lock.blobs)) {
		const hex = hexOf(digest);
		const names =
			entry.parts === 1
				? [hex]
				: Array.from({ length: entry.parts }, (_, index) => `${hex}.${index}`);
		if (names.every((name) => fs.existsSync(path.join(blobs, name)))) continue;
		const response = await hub(entry.repository, "blobs", digest);
		const bytes = Buffer.from(await response.arrayBuffer());
		if (bytes.length !== entry.size || sha256(bytes) !== digest)
			throw new Error(`Blob ${digest} does not match its digest`);
		for (const [index, name] of names.entries()) {
			fs.writeFileSync(
				path.join(blobs, name),
				bytes.subarray(index * PART_BYTES, (index + 1) * PART_BYTES),
			);
		}
		console.log(`${digest} ${(entry.size / 2 ** 20).toFixed(1)} MiB`);
	}
	console.log(`Wrote the images to ${path.join(out, "docker")}`);
}

const args = process.argv.slice(2);
if (args.includes("--update")) await update();
else if (args.includes("--out")) await write(path.resolve(args[args.indexOf("--out") + 1]));
else {
	console.error("Usage: node tools/build-docker-images.mjs --update | --out <dir>");
	process.exit(1);
}
