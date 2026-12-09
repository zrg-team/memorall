import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { gzipSync } from "node:zlib";
import {
	completeGroup,
	formatLock,
	imageSatisfies,
	parseAdditions,
	packageFile,
	packageInfoOf,
	parseIndex,
	providerMap,
	satisfies,
	unmetDependencies,
} from "./update-unkernel-alpine-lock.mjs";

const pkg = (name, version, depends = [], provides = []) => ({
	repo: "main",
	name,
	version,
	size: 1,
	depends,
	provides,
	priority: 0,
});

/** A tar segment without end blocks, as apk writes them. */
function tarSegment(name, text) {
	const data = Buffer.from(text);
	const header = Buffer.alloc(512);
	header.write(name, 0, "latin1");
	header.write(`${data.length.toString(8).padStart(11, "0")}\0`, 124, "latin1");
	const padding = Buffer.alloc((512 - (data.length % 512)) % 512);
	return Buffer.concat([header, data, padding]);
}

test("reads names and versions from Alpine package files", () => {
	assert.deepEqual(packageFile("lua5.4-5.4.8-r0.apk"), {
		name: "lua5.4",
		version: "5.4.8-r0",
	});
	assert.deepEqual(packageFile("ca-certificates-bundle-20261020-r0.apk"), {
		name: "ca-certificates-bundle",
		version: "20261020-r0",
	});
	assert.deepEqual(packageFile("libncursesw-6.6_p20260516-r0.apk"), {
		name: "libncursesw",
		version: "6.6_p20260516-r0",
	});
	assert.throws(() => packageFile("bun-1.4.5-LICENSE.md"));
});

test("parses an APKINDEX, telling package names from provides", () => {
	const index = parseIndex(
		"C:Q1abc=\nP:libffi\nV:3.8.3-r0\nS:19100\nD:so:libc.musl-aarch64.so.1\np:so:libffi.so.8=8.5.2\n\nP:busybox-binsh\nV:1.37.0-r32\nS:1547\nD:busybox=1.37.0-r32\np:/bin/sh cmd:sh=1.37.0-r32\nk:100\n",
		"main",
	);
	assert.deepEqual(index.get("libffi"), {
		repo: "main",
		name: "libffi",
		version: "3.8.3-r0",
		size: 19100,
		depends: ["so:libc.musl-aarch64.so.1"],
		provides: ["so:libffi.so.8=8.5.2"],
		priority: 0,
	});
	assert.equal(index.get("busybox-binsh").priority, 100);
	assert.deepEqual(index.get("busybox-binsh").provides, [
		"/bin/sh",
		"cmd:sh=1.37.0-r32",
	]);
});

test("reads .PKGINFO from a package made of concatenated gzip members", () => {
	const apk = Buffer.concat([
		gzipSync(tarSegment(".SIGN.RSA.key.rsa.pub", "signature")),
		gzipSync(
			tarSegment(
				".PKGINFO",
				"# generated\npkgname = libffi\npkgver = 3.8.1-r0\nprovides = so:libffi.so.8=8.5.1\ndepend = so:libc.musl-aarch64.so.1\n",
			),
		),
		gzipSync(tarSegment("usr/lib/libffi.so.8", "binary")),
	]);
	assert.deepEqual(packageInfoOf(apk), {
		name: "libffi",
		version: "3.8.1-r0",
		depends: ["so:libc.musl-aarch64.so.1"],
		provides: ["so:libffi.so.8=8.5.1"],
	});
});

test("matches dependencies by name, and exact versions only for =", () => {
	const providers = providerMap([
		pkg(
			"imagemagick-libs",
			"7.1.2.36-r0",
			[],
			["so:libMagickCore-7.Q16HDRI.so.10=10.0.2"],
		),
	]);
	assert.ok(satisfies(providers, "imagemagick-libs=7.1.2.36-r0"));
	assert.ok(!satisfies(providers, "imagemagick-libs=7.1.2.35-r0"));
	assert.ok(satisfies(providers, "imagemagick-libs>=7"));
	assert.ok(satisfies(providers, "so:libMagickCore-7.Q16HDRI.so.10"));
	assert.ok(!satisfies(providers, "so:libMagickWand-7.Q16HDRI.so.10"));
	assert.ok(satisfies(providers, "!imagemagick-libs"));
});

test("infers what the image provides from the previous pins", () => {
	const image = unmetDependencies([
		pkg("busybox", "1.37.0-r31", ["so:libc.musl-aarch64.so.1"]),
		pkg("musl-dev", "1.2.6-r3", ["musl=1.2.6-r3"]),
		pkg("libffi", "3.8.1-r0", [], ["so:libffi.so.8=8.5.1"]),
		pkg("ruby-libs", "3.4.13-r0", ["so:libffi.so.8"]),
	]);
	assert.deepEqual([...image.keys()].sort(), [
		"musl",
		"so:libc.musl-aarch64.so.1",
	]);
	assert.ok(imageSatisfies(image, "so:libc.musl-aarch64.so.1"));
	assert.ok(imageSatisfies(image, "musl=1.2.6-r3"));
	assert.ok(!imageSatisfies(image, "musl=1.2.6-r4"));
	assert.ok(!imageSatisfies(image, "so:libffi.so.8"));
});

test("adds the packages a new revision needs, and only those", () => {
	const index = new Map(
		[
			pkg("musl", "1.2.6-r4", [], ["so:libc.musl-aarch64.so.1=1"]),
			pkg("musl-dev", "1.2.6-r4", ["musl=1.2.6-r4"]),
			pkg(
				"libdav1d",
				"1.5.3-r0",
				["so:libc.musl-aarch64.so.1"],
				["so:libdav1d.so.7=7.0.0"],
			),
			pkg(
				"libnew",
				"1.0-r0",
				["so:libc.musl-aarch64.so.1"],
				["so:libnew.so.1=1.0"],
			),
			pkg("ffmpeg-libavcodec", "8.1.4-r0", [
				"so:libdav1d.so.7",
				"so:libnew.so.1",
			]),
		].map((entry) => [entry.name, entry]),
	);
	const image = new Map([
		["so:libc.musl-aarch64.so.1", new Set()],
		["musl", new Set(["1.2.6-r3"])],
	]);
	const base = new Map(
		["libdav1d", "ffmpeg-libavcodec"].map((name) => [name, index.get(name)]),
	);
	assert.deepEqual(completeGroup(base, [], image, index), ["libnew"]);

	// musl-dev now asks for a newer musl than the image's: apk would refuse
	// it unless the group brings that musl.
	const cpp = new Map([["musl-dev", index.get("musl-dev")]]);
	assert.deepEqual(completeGroup(cpp, [...base.values()], image, index), [
		"musl",
	]);

	const broken = new Map([["x", pkg("x", "1-r0", ["so:libgone.so.1"])]]);
	assert.throws(
		() => completeGroup(broken, [], image, index),
		/Nothing in the repositories provides so:libgone\.so\.1/,
	);
});

test("reads --add requests by group", () => {
	assert.deepEqual(
		parseAdditions([
			"--add",
			"base:sqlite",
			"--check",
			"--add",
			"postgres:postgresql18,postgresql18-client",
			"--add",
			"base:libstdc++",
		]),
		new Map([
			["base", ["sqlite", "libstdc++"]],
			["postgres", ["postgresql18", "postgresql18-client"]],
		]),
	);
	assert.deepEqual(parseAdditions(["--check"]), new Map());
	assert.throws(() => parseAdditions(["--add", "postgres"]), /--add group:/);
	assert.throws(() => parseAdditions(["--add"]), /--add group:/);
});

test("writes the lock in its checked-in layout", async () => {
	const text = await readFile(
		new URL("../apps/web/unkernel-alpine.lock.json", import.meta.url),
		"utf8",
	);
	assert.equal(formatLock(JSON.parse(text)), text);
});
