import { createHash } from "node:crypto";
import { afterEach, expect, it, vi } from "vitest";
import alpine from "../../../apps/web/unkernel-alpine.lock.json";
import distribution from "../../../apps/web/unkernel-distribution.json";
import { loadLinuxAsset } from "./sandbox-linux-assets";

const extensionLocation = {
	protocol: "chrome-extension:",
	origin: "chrome-extension://example",
};

afterEach(() => vi.unstubAllGlobals());

it("loads extension assets at the size limit from the extension package", async () => {
	vi.stubGlobal("self", { location: extensionLocation });
	const fetchAsset = vi
		.fn()
		.mockResolvedValue(new Response(null, { status: 404 }));
	vi.stubGlobal("fetch", fetchAsset);

	await expect(
		loadLinuxAsset(
			"local.apk",
			distribution.extensionMaxBundledOptionalBytes,
			"unused",
		),
	).rejects.toThrow("HTTP 404");
	expect(fetchAsset).toHaveBeenCalledWith(
		new URL("chrome-extension://example/linux-sandbox/local.apk"),
		expect.objectContaining({ credentials: "same-origin" }),
	);
});

it("keeps larger Alpine boot packages local", async () => {
	vi.stubGlobal("self", { location: extensionLocation });
	const entry = alpine.packages.find(([, name]) =>
		String(name).startsWith("nodejs-"),
	)!;
	const [, name, size, sha256] = entry as [string, string, number, string];
	expect(size).toBeGreaterThan(distribution.extensionMaxBundledOptionalBytes);
	const fetchAsset = vi
		.fn()
		.mockResolvedValue(new Response(null, { status: 404 }));
	vi.stubGlobal("fetch", fetchAsset);

	await expect(loadLinuxAsset(name, size, sha256)).rejects.toThrow("HTTP 404");
	expect(fetchAsset).toHaveBeenCalledWith(
		new URL(`chrome-extension://example/linux-sandbox/${name}`),
		expect.objectContaining({ credentials: "same-origin" }),
	);
});

it("fetches larger extension assets from Pages and verifies their contents", async () => {
	vi.stubGlobal("self", { location: extensionLocation });
	const bytes = new Uint8Array(
		distribution.extensionMaxBundledOptionalBytes + 1,
	);
	const sha256 = createHash("sha256").update(bytes).digest("hex");
	const fetchAsset = vi.fn().mockImplementation(() => new Response(bytes));
	vi.stubGlobal("fetch", fetchAsset);

	const installed = await loadLinuxAsset(
		"hosted.apk",
		bytes.byteLength,
		sha256,
	);
	expect(installed.byteLength).toBe(bytes.byteLength);
	expect(fetchAsset).toHaveBeenCalledWith(
		new URL(`hosted.apk?sha256=${sha256}`, distribution.pagesBaseUrl),
		expect.objectContaining({ credentials: "omit", redirect: "error" }),
	);

	await expect(
		loadLinuxAsset("hosted.apk", bytes.byteLength, "0".repeat(64)),
	).rejects.toThrow("checksum mismatch");
});
