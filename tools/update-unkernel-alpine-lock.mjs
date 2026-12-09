// Re-pins the Alpine packages in apps/web/unkernel-alpine.lock.json to the
// revisions the lock's repositories serve now. Alpine keeps only the newest
// revision of a package, so older pins stop downloading after an update.
//
// The guest installs each group with `apk add --no-network`: the base
// packages, then an app group's on top of them. Every group must therefore
// bring all its dependencies, apart from what the distro image already has.
// The image's share is inferred from the previous lock, which installed:
// whatever its packages depended on that none of them provided. A new
// dependency is resolved from the repository index and added to its group.
//
//   node tools/update-unkernel-alpine-lock.mjs           update the lock
//   node tools/update-unkernel-alpine-lock.mjs --check   report, exit 1 if stale
//   node tools/update-unkernel-alpine-lock.mjs --add postgres:postgresql18,postgresql18-client
//       also pin these packages, with their dependencies, in a group: `base`
//       or an app group, made if new (wire the app up in sandbox-linux-apps.ts)
//
// apk in the guest remains the final check: it also enforces the version
// ranges this script only reads by name.

import { createHash } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";

const ARCH = "aarch64";
const lockUrl = new URL(
	"../apps/web/unkernel-alpine.lock.json",
	import.meta.url,
);

/** The entries of a tar stream; apk segments are tars without end blocks. */
export function* tarEntries(buffer) {
	let offset = 0;
	while (offset + 512 <= buffer.length) {
		const header = buffer.subarray(offset, offset + 512);
		if (header.every((byte) => byte === 0)) {
			offset += 512;
			continue;
		}
		const field = (start, end) =>
			header.subarray(start, end).toString("latin1").replace(/\0.*$/s, "");
		const size = Number.parseInt(field(124, 136).trim() || "0", 8);
		const start = offset + 512;
		yield { name: field(0, 100), data: buffer.subarray(start, start + size) };
		offset = start + Math.ceil(size / 512) * 512;
	}
}

/** Name and version of an Alpine package file: `name-version-rN.apk`. */
export function packageFile(file) {
	const match = /^(.+)-([^-]+-r\d+)\.apk$/.exec(file);
	if (!match) throw new Error(`Not an Alpine package file name: ${file}`);
	return { name: match[1], version: match[2] };
}

const words = (value) => (value ? value.split(" ").filter(Boolean) : []);

/** Packages of an APKINDEX, by name. */
export function parseIndex(text, repo) {
	const packages = new Map();
	for (const block of text.split(/\n\n+/)) {
		const fields = {};
		for (const line of block.split("\n")) {
			const match = /^([A-Za-z]):(.*)$/.exec(line);
			if (match) fields[match[1]] = match[2];
		}
		if (!fields.P || !fields.V) continue;
		packages.set(fields.P, {
			repo,
			name: fields.P,
			version: fields.V,
			size: Number(fields.S),
			depends: words(fields.D),
			provides: words(fields.p),
			priority: Number(fields.k ?? 0),
		});
	}
	return packages;
}

/** Name, version, dependencies and provides of a package's .PKGINFO. */
export function parsePkgInfo(text) {
	const info = { depends: [], provides: [] };
	for (const line of text.split("\n")) {
		const match = /^(\w+) = (.*)$/.exec(line);
		if (!match) continue;
		const [, key, value] = match;
		if (key === "pkgname") info.name = value;
		else if (key === "pkgver") info.version = value;
		else if (key === "depend") info.depends.push(value);
		else if (key === "provides") info.provides.push(value);
	}
	return info;
}

export function packageInfoOf(apk) {
	for (const { name, data } of tarEntries(gunzipSync(apk)))
		if (name === ".PKGINFO") return parsePkgInfo(data.toString("utf8"));
	throw new Error("The package has no .PKGINFO");
}

/** `so:libz.so.1=1.3`, `name>=2`, `!name`: what it names, and how. */
export function parseDependency(token) {
	const match = /^(!?)([^<>=~]+)(?:([<>=~]+)(.*))?$/.exec(token);
	if (!match) throw new Error(`Unreadable dependency: ${token}`);
	return {
		conflict: match[1] === "!",
		name: match[2],
		operator: match[3],
		version: match[4],
	};
}

/** What a set of packages provides: each name with its versions. */
export function providerMap(packages) {
	const providers = new Map();
	const add = (name, version) => {
		if (!providers.has(name)) providers.set(name, new Set());
		providers.get(name).add(version);
	};
	for (const pkg of packages) {
		add(pkg.name, pkg.version);
		for (const token of pkg.provides) {
			const { name, version } = parseDependency(token);
			add(name, version);
		}
	}
	return providers;
}

/** Whether `providers` answers `token`. Only an exact `=` version is compared. */
export function satisfies(providers, token) {
	const dependency = parseDependency(token);
	if (dependency.conflict) return true;
	const versions = providers.get(dependency.name);
	if (!versions) return false;
	return dependency.operator === "=" ? versions.has(dependency.version) : true;
}

/**
 * What the packages need but do not provide themselves, as a provider map:
 * each name with the exact versions asked for (`=`), if any.
 */
export function unmetDependencies(packages, into = new Map()) {
	const providers = providerMap(packages);
	for (const pkg of packages)
		for (const token of pkg.depends) {
			if (satisfies(providers, token)) continue;
			const { conflict, name, operator, version } = parseDependency(token);
			if (conflict) continue;
			if (!into.has(name)) into.set(name, new Set());
			if (operator === "=") into.get(name).add(version);
		}
	return into;
}

/**
 * Whether the image answers `token`, as far as the previous lock shows: by
 * name, and for an exact `=` only at a version a previous pin asked for.
 */
export function imageSatisfies(imageProvides, token) {
	const { name, operator, version } = parseDependency(token);
	const versions = imageProvides.get(name);
	if (!versions) return false;
	return operator === "=" ? versions.has(version) : true;
}

/** The package of `index` that should answer `token`, or undefined. */
export function providerFor(index, token) {
	const { name } = parseDependency(token);
	const exact = index.get(name);
	if (exact && satisfies(providerMap([exact]), token)) return exact;
	const candidates = [...index.values()].filter((pkg) =>
		satisfies(providerMap([pkg]), token),
	);
	candidates.sort(
		(a, b) => b.priority - a.priority || a.name.localeCompare(b.name),
	);
	return candidates[0];
}

/**
 * Adds to `members` (by name) the index packages their dependencies need,
 * until `base`, `members` and what the image provides answer every one.
 * Returns the names it added.
 */
export function completeGroup(members, base, imageProvides, index) {
	const added = [];
	for (;;) {
		const providers = providerMap([...base, ...members.values()]);
		let missing;
		for (const pkg of members.values())
			for (const token of pkg.depends) {
				if (satisfies(providers, token)) continue;
				if (imageSatisfies(imageProvides, token)) continue;
				missing = { pkg, token };
				break;
			}
		if (!missing) return added;
		const provider = providerFor(index, missing.token);
		if (!provider)
			throw new Error(
				`Nothing in the repositories provides ${missing.token}, which ${missing.pkg.name} ${missing.pkg.version} needs.`,
			);
		members.set(provider.name, provider);
		added.push(provider.name);
	}
}

/** `--add group:a,b` arguments, as package names by group. */
export function parseAdditions(args) {
	const additions = new Map();
	args.forEach((arg, position) => {
		if (arg !== "--add") return;
		const match = /^([\w-]+):([\w.+-]+(?:,[\w.+-]+)*)$/.exec(
			args[position + 1] ?? "",
		);
		if (!match)
			throw new Error(
				"Use --add group:package[,package...], such as base:sqlite.",
			);
		const names = additions.get(match[1]) ?? [];
		names.push(...match[2].split(","));
		additions.set(match[1], names);
	});
	return additions;
}

const entryLine = (entry) => JSON.stringify(entry);

/** The lock in its checked-in layout: one compact line per package. */
export function formatLock(lock) {
	const list = (entries, indent) =>
		entries.length === 0
			? "[]"
			: `[\n${entries.map((entry) => `${indent}  ${entryLine(entry)}`).join(",\n")}\n${indent}]`;
	const bun = JSON.stringify(lock.bun, null, 2).replaceAll("\n", "\n  ");
	const apps = Object.entries(lock.apps)
		.map(
			([app, entries]) =>
				`    ${JSON.stringify(app)}: ${list(entries, "    ")}`,
		)
		.join(",\n");
	return `{
  "release": ${JSON.stringify(lock.release)},
  "repositoryBase": ${JSON.stringify(lock.repositoryBase)},
  "distro": ${JSON.stringify(lock.distro)},
  "bun": ${bun},
  "packages": ${list(lock.packages, "  ")},
  "apps": {
${apps}
  }
}
`;
}

const byFile = (a, b) => (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0);
const sha256 = (data) => createHash("sha256").update(data).digest("hex");

async function download(url, timeout = 300_000) {
	const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
	if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
	return Buffer.from(await response.arrayBuffer());
}

async function loadIndex(repositoryBase, repos) {
	const index = new Map();
	for (const repo of repos) {
		const archive = await download(
			`${repositoryBase}${repo}/${ARCH}/APKINDEX.tar.gz`,
		);
		const entry = [...tarEntries(gunzipSync(archive))].find(
			({ name }) => name === "APKINDEX",
		);
		if (!entry) throw new Error(`${repo}: the archive has no APKINDEX`);
		for (const [name, pkg] of parseIndex(entry.data.toString("utf8"), repo))
			if (!index.has(name)) index.set(name, pkg);
	}
	return index;
}

/** A pinned package as it was: from the index, the cache, or the mirror. */
async function previousPackage(entry, index, cache, repositoryBase) {
	const [repo, file, , hash] = entry;
	const { name, version } = packageFile(file);
	const current = index.get(name);
	if (current?.version === version) return current;
	const bytes = await readFile(join(cache, file)).catch(() =>
		download(`${repositoryBase}${repo}/${ARCH}/${file}`).catch(() => undefined),
	);
	if (!bytes || sha256(bytes) !== hash) return undefined;
	return { repo, ...packageInfoOf(bytes) };
}

async function main() {
	const check = process.argv.includes("--check");
	const requested = parseAdditions(process.argv.slice(2));
	const { unkernelCache } = await import("./prepare-unkernel-assets.mjs");
	const distribution = JSON.parse(
		await readFile(
			new URL("../apps/web/unkernel-distribution.json", import.meta.url),
			"utf8",
		),
	);
	const lock = JSON.parse(await readFile(lockUrl, "utf8"));
	const groups = { base: lock.packages, ...lock.apps };
	const pinned = new Map(
		Object.values(groups)
			.flat()
			.map((entry) => [entry[1], entry]),
	);
	const repos = [...new Set([...pinned.values()].map(([repo]) => repo))];
	const index = await loadIndex(lock.repositoryBase, repos);

	// What the distro image provides: what the previous groups needed and did
	// not bring themselves.
	const previous = new Map();
	await Promise.all(
		[...pinned.values()].map(async (entry) =>
			previous.set(
				entry[1],
				await previousPackage(entry, index, unkernelCache, lock.repositoryBase),
			),
		),
	);
	const unknown = [...previous].filter(([, pkg]) => !pkg).map(([file]) => file);
	if (unknown.length)
		console.warn(
			`No metadata for ${unknown.length} previous pins (${unknown.join(", ")}); dependencies only they had are not counted as the image's.`,
		);
	const packagesOf = (entries) =>
		entries.map(([, file]) => previous.get(file)).filter(Boolean);
	const basePrevious = packagesOf(lock.packages);
	const imageProvides = unmetDependencies(basePrevious);
	for (const entries of Object.values(lock.apps))
		unmetDependencies([...basePrevious, ...packagesOf(entries)], imageProvides);

	// The current revision of every pinned package, then what they now need.
	const current = (file) => {
		const { name } = packageFile(file);
		const pkg = index.get(name);
		if (!pkg)
			throw new Error(
				`${name} is no longer in the ${repos.join(" or ")} repository of ${lock.repositoryBase}.`,
			);
		return pkg;
	};
	const resolved = {};
	const additions = [];
	/** A group's pinned packages at their current revisions, and the requested ones. */
	const membersOf = (group, entries) => {
		const members = new Map(
			entries.map(([, file]) => [current(file).name, current(file)]),
		);
		for (const name of requested.get(group) ?? []) {
			const pkg = index.get(name);
			if (!pkg)
				throw new Error(
					`${name} is not in the ${repos.join(" or ")} repository of ${lock.repositoryBase}.`,
				);
			if (!members.has(name)) additions.push(`${name} (${group})`);
			members.set(name, pkg);
		}
		return members;
	};
	const baseMembers = membersOf("base", lock.packages);
	for (const name of completeGroup(baseMembers, [], imageProvides, index))
		additions.push(`${name} (base, dependency)`);
	resolved.base = baseMembers;
	const appGroups = { ...lock.apps };
	for (const group of requested.keys())
		if (group !== "base" && !appGroups[group]) appGroups[group] = [];
	for (const [app, entries] of Object.entries(appGroups)) {
		const members = membersOf(app, entries);
		for (const name of completeGroup(
			members,
			[...baseMembers.values()],
			imageProvides,
			index,
		))
			additions.push(`${name} (${app}, dependency)`);
		resolved[app] = members;
	}

	const fileOf = (pkg) => `${pkg.name}-${pkg.version}.apk`;
	const changes = new Map();
	for (const file of pinned.keys()) {
		const pkg = current(file);
		if (fileOf(pkg) !== file) changes.set(file, fileOf(pkg));
	}
	const pending = new Map();
	for (const members of Object.values(resolved))
		for (const pkg of members.values())
			if (!pinned.has(fileOf(pkg))) pending.set(fileOf(pkg), pkg);

	for (const [from, to] of changes) console.log(`${from} -> ${to}`);
	for (const addition of additions) console.log(`added ${addition}`);
	if (pending.size === 0) {
		console.log("The Alpine lock is current.");
		return;
	}
	if (check) {
		console.log(`${pending.size} package files are out of date.`);
		process.exitCode = 1;
		return;
	}

	// Download what changed, check it against the index, and stage it in the
	// build cache so the next build does not fetch it again.
	await mkdir(unkernelCache, { recursive: true });
	const hashes = new Map();
	const queue = [...pending.values()];
	await Promise.all(
		Array.from({ length: 8 }, async () => {
			for (let pkg = queue.pop(); pkg; pkg = queue.pop()) {
				const file = fileOf(pkg);
				const data = await download(
					`${lock.repositoryBase}${pkg.repo}/${ARCH}/${file}`,
				);
				if (data.byteLength !== pkg.size)
					throw new Error(
						`${file}: ${data.byteLength} bytes, the index says ${pkg.size}`,
					);
				const info = packageInfoOf(data);
				if (info.name !== pkg.name || info.version !== pkg.version)
					throw new Error(`${file} contains ${info.name} ${info.version}`);
				hashes.set(file, sha256(data));
				const path = join(unkernelCache, file);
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

	const entriesOf = (members) =>
		[...members.values()]
			.map((pkg) => {
				const file = fileOf(pkg);
				const kept = pinned.get(file);
				return kept ?? [pkg.repo, file, pkg.size, hashes.get(file)];
			})
			.sort(byFile);
	const { base, ...apps } = resolved;
	const next = {
		...lock,
		packages: entriesOf(base),
		apps: Object.fromEntries(
			Object.entries(apps).map(([app, members]) => [app, entriesOf(members)]),
		),
	};
	await writeFile(lockUrl, formatLock(next));

	const bootFiles = new Set(next.packages.map(([, file]) => file));
	const hosted = [...pending.values()]
		.filter(
			(pkg) =>
				!bootFiles.has(fileOf(pkg)) &&
				pkg.size > distribution.extensionMaxBundledOptionalBytes,
		)
		.map(fileOf);
	console.log(
		`Updated ${fileURLToPath(lockUrl)}: ${pending.size} package files changed.`,
	);
	if (hosted.length)
		console.log(
			`The extension downloads these from GitHub Pages; deploy them before shipping it (node tools/deploy-github-pages.mjs --linux-assets-only): ${hosted.join(", ")}`,
		);
}

if (
	process.argv[1] &&
	fileURLToPath(import.meta.url).toLowerCase() === process.argv[1].toLowerCase()
)
	await main();
