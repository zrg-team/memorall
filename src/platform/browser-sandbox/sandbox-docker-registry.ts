import lock from "../../../apps/web/docker-images.lock.json";

/**
 * Docker images for the guest. No registry can be reached from a page (none
 * sends CORS headers) and there are no servers of ours, so a few official
 * images are pinned (apps/web/docker-images.lock.json, written by
 * tools/build-docker-images.mjs) and published as static files on GitHub
 * Pages. The guest's dockerd uses this host as its registry mirror
 * (sandbox-docker.sh), and this route answers from those files, read-only.
 */
export const DOCKER_REGISTRY_HOST = "registry.memorall";

interface DockerImagesLock {
	/** Where the files are published: manifests/<hex>.json, blobs/<hex>[.<n>]. */
	base: string;
	platform: string;
	/** Repository (library/alpine) to tag to manifest digest. */
	images: Record<string, Record<string, string>>;
	manifests: Record<
		string,
		{ mediaType: string; size: number; repository: string }
	>;
	/** Blobs over GitHub's file limit are published in parts. */
	blobs: Record<string, { size: number; parts: number }>;
}

const images = lock as DockerImagesLock;
const DIGEST = /^sha256:([\da-f]{64})$/;

/** The images a pull can name, as `docker pull` takes them. */
export const dockerImageNames = (): string[] =>
	Object.entries(images.images).flatMap(([repository, tags]) =>
		Object.keys(tags).map(
			(tag) => `${repository.replace(/^library\//, "")}:${tag}`,
		),
	);

const answer = (status: number, body: unknown) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json" },
	});

const unknown = (code: string, what: string) =>
	answer(404, {
		errors: [
			{
				code,
				message: `${what} is not one of this computer's images (${dockerImageNames().join(", ")}). Others cannot be pulled here; docker load or docker import an image file instead.`,
			},
		],
	});

/** The published files of a blob, read one after another as one body. */
const concatenated = (urls: string[], signal: AbortSignal) => {
	let index = 0;
	let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
	return new ReadableStream<Uint8Array>({
		async pull(controller) {
			for (;;) {
				if (!reader) {
					if (index >= urls.length) {
						controller.close();
						return;
					}
					const response = await fetch(urls[index++], {
						signal,
						credentials: "omit",
					});
					if (!response.ok || !response.body)
						throw new Error(`The image file answered ${response.status}.`);
					reader = response.body.getReader();
				}
				const { value, done } = await reader.read();
				if (done) {
					reader = undefined;
					continue;
				}
				controller.enqueue(value);
				return;
			}
		},
		cancel(reason) {
			return reader?.cancel(reason);
		},
	});
};

/** A Docker Registry HTTP API v2 request, answered from the published files. */
export async function serveDockerRegistry(request: Request): Promise<Response> {
	const url = new URL(request.url);
	if (request.method !== "GET" && request.method !== "HEAD")
		return answer(405, {
			errors: [{ code: "UNSUPPORTED", message: "This registry is read-only." }],
		});
	if (url.pathname === "/v2/" || url.pathname === "/v2") return answer(200, {});
	// For people: what a pull can name, one per line (sandbox-docker.sh).
	if (url.pathname === "/images")
		return new Response(`${dockerImageNames().join("\n")}\n`, {
			headers: { "content-type": "text/plain" },
		});
	const match = /^\/v2\/(.+)\/(manifests|blobs)\/([^/]+)$/.exec(url.pathname);
	if (!match) return unknown("NAME_UNKNOWN", url.pathname);
	const [, repository, kind, reference] = match;
	const head = request.method === "HEAD";
	if (kind === "manifests") {
		const digest = DIGEST.test(reference)
			? reference
			: images.images[repository]?.[reference];
		const entry = digest ? images.manifests[digest] : undefined;
		if (!digest || entry?.repository !== repository)
			return unknown(
				"MANIFEST_UNKNOWN",
				`${repository.replace(/^library\//, "")}:${reference}`,
			);
		const headers = {
			"content-type": entry.mediaType,
			"content-length": String(entry.size),
			etag: `"${digest}"`,
		};
		if (head) return new Response(null, { headers });
		const response = await fetch(
			`${images.base}manifests/${DIGEST.exec(digest)?.[1]}.json`,
			{ signal: request.signal, credentials: "omit" },
		);
		if (!response.ok)
			return answer(502, {
				errors: [
					{
						code: "UNAVAILABLE",
						message: `The image could not be downloaded (${response.status}).`,
					},
				],
			});
		return new Response(response.body, { headers });
	}
	const hex = DIGEST.exec(reference)?.[1];
	const entry = hex ? images.blobs[reference] : undefined;
	if (!hex || !entry) return unknown("BLOB_UNKNOWN", reference);
	const headers = {
		"content-type": "application/octet-stream",
		"content-length": String(entry.size),
		etag: `"${reference}"`,
	};
	if (head) return new Response(null, { headers });
	const files =
		entry.parts === 1
			? [`${images.base}blobs/${hex}`]
			: Array.from(
					{ length: entry.parts },
					(_, part) => `${images.base}blobs/${hex}.${part}`,
				);
	return new Response(concatenated(files, request.signal), { headers });
}
