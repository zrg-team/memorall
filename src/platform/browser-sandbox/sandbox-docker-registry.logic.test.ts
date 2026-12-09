import { afterEach, describe, expect, it, vi } from "vitest";
import lock from "../../../apps/web/docker-images.lock.json";
import {
	DOCKER_REGISTRY_HOST,
	dockerImageNames,
	serveDockerRegistry,
} from "./sandbox-docker-registry";

const registry = (path: string, method = "GET") =>
	serveDockerRegistry(
		new Request(`http://${DOCKER_REGISTRY_HOST}${path}`, { method }),
	);

const alpine = lock.images["library/alpine"].latest;
const alpineManifest = (
	lock.manifests as Record<string, { mediaType: string; size: number }>
)[alpine];
const blobs = Object.entries(
	lock.blobs as Record<string, { size: number; parts: number }>,
);

describe("the guest's Docker registry", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("answers the API check and lists what a pull can name", async () => {
		expect((await registry("/v2/")).status).toBe(200);
		const names = await (await registry("/images")).text();
		expect(names.trim().split("\n")).toEqual(dockerImageNames());
		expect(dockerImageNames()).toContain("alpine:latest");
		expect(dockerImageNames()).toContain("postgres:alpine");
	});

	it("serves a tag's manifest from the published files, typed for Docker", async () => {
		const fetch = vi.fn(async () => new Response('{"schemaVersion":2}'));
		vi.stubGlobal("fetch", fetch);
		const head = await registry("/v2/library/alpine/manifests/latest", "HEAD");
		expect(head.status).toBe(200);
		expect(head.headers.get("content-type")).toBe(alpineManifest.mediaType);
		expect(head.headers.get("content-length")).toBe(
			String(alpineManifest.size),
		);
		expect(fetch).not.toHaveBeenCalled();

		// A mirror request carries ?ns=docker.io; by digest works the same.
		const byTag = await registry(
			"/v2/library/alpine/manifests/latest?ns=docker.io",
		);
		const byDigest = await registry(`/v2/library/alpine/manifests/${alpine}`);
		expect(byTag.status).toBe(200);
		expect(byDigest.status).toBe(200);
		expect(fetch).toHaveBeenCalledWith(
			`${lock.base}manifests/${alpine.slice("sha256:".length)}.json`,
			expect.objectContaining({ credentials: "omit" }),
		);
	});

	it("joins a blob published in parts into one body", async () => {
		const split = blobs.find(([, blob]) => blob.parts > 1);
		if (!split) throw new Error("No blob in parts to test with");
		const [digest, blob] = split;
		const fetch = vi.fn(
			async (url: string) => new Response(url.slice(url.lastIndexOf(".") + 1)),
		);
		vi.stubGlobal("fetch", fetch);
		const response = await registry(`/v2/library/postgres/blobs/${digest}`);
		expect(response.headers.get("content-length")).toBe(String(blob.size));
		expect(await response.text()).toBe(
			Array.from({ length: blob.parts }, (_, part) => part).join(""),
		);
		expect(fetch).toHaveBeenCalledTimes(blob.parts);
	});

	it("names the images it has when asked for another, and only reads", async () => {
		const missing = await registry("/v2/library/ubuntu/manifests/latest");
		expect(missing.status).toBe(404);
		const { errors } = (await missing.json()) as {
			errors: Array<{ code: string; message: string }>;
		};
		expect(errors[0].code).toBe("MANIFEST_UNKNOWN");
		expect(errors[0].message).toContain("ubuntu:latest");
		expect(errors[0].message).toContain("alpine:latest");
		// A manifest of one repository is not another's.
		expect(
			(await registry(`/v2/library/postgres/manifests/${alpine}`)).status,
		).toBe(404);
		expect(
			(await registry(`/v2/library/alpine/blobs/sha256:${"0".repeat(64)}`))
				.status,
		).toBe(404);
		expect(
			(await registry("/v2/library/alpine/blobs/uploads/", "POST")).status,
		).toBe(405);
	});
});
