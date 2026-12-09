import { fetchRoutes, type KernelHandle } from "unkernel/web";
import {
	DOCKER_REGISTRY_HOST,
	serveDockerRegistry,
} from "./sandbox-docker-registry";
import type {
	SandboxNetworkFetchRequest,
	SandboxNpmInstallRequest,
	SandboxNpmInstallFromPackageJsonRequest,
} from "@/services/sandbox-container/types";

const REGISTRY_HOST = "registry.npmjs.org";
const REGISTRY = `https://${REGISTRY_HOST}/`;
const GUEST_REGISTRY = `http://${REGISTRY_HOST}/`;

export const sandboxGuestEnvironment = {
	npm_config_registry: GUEST_REGISTRY,
	npm_config_audit: "false",
	npm_config_fund: "false",
	npm_config_fetch_retries: "0",
};

/**
 * The registry answers CORS preflights with 404, so only a CORS-safelisted
 * Accept value may be forwarded. npm's abbreviated-metadata Accept value is
 * safelisted, and it makes package documents about half the size.
 */
function safelistedAccept(value: string | null | undefined) {
	return value &&
		value.length <= 128 &&
		!/[^\t\x20-\x7e]|["():<>?@[\\\]{}]/.test(value)
		? value
		: undefined;
}

function registryFetch(
	url: URL,
	method: string,
	signal: AbortSignal,
	accept?: string | null,
) {
	if (url.origin !== new URL(REGISTRY).origin || url.username || url.password)
		throw new Error(
			"Only the public npm registry is available in this Linux sandbox.",
		);
	if (method !== "GET" && method !== "HEAD")
		throw new Error("The Linux sandbox npm registry supports reads.");
	const forwardedAccept = safelistedAccept(accept);
	return fetch(url, {
		method,
		signal,
		credentials: "omit",
		redirect: "error",
		headers: forwardedAccept ? { accept: forwardedAccept } : undefined,
	});
}

export function createSandboxNetwork() {
	return fetchRoutes(undefined, {
		[DOCKER_REGISTRY_HOST]: serveDockerRegistry,
		[REGISTRY_HOST]: async (request) => {
			const url = new URL(request.url);
			const upstream = new URL(url.pathname + url.search, REGISTRY);
			const response = await registryFetch(
				upstream,
				request.method,
				request.signal,
				request.headers.get("accept"),
			);
			const contentType =
				response.headers.get("content-type") ?? "application/octet-stream";
			const headers = { "content-type": contentType };
			if (
				!response.ok ||
				request.method === "HEAD" ||
				url.pathname.endsWith(".tgz")
			)
				return new Response(response.body, {
					status: response.status,
					headers,
				});
			const text = await response.text();
			// npm resolves distribution archives inside the guest over the same
			// route; the browser always fetches their original HTTPS URLs.
			return new Response(text.replaceAll(REGISTRY, GUEST_REGISTRY), {
				status: response.status,
				headers,
			});
		},
	});
}

export async function fetchSandboxRegistry(
	request: SandboxNetworkFetchRequest,
	signal: AbortSignal,
) {
	const url = new URL(request.url);
	const response = await registryFetch(url, request.method ?? "GET", signal);
	const contentType = response.headers.get("content-type") ?? "";
	const responseType =
		request.responseType && request.responseType !== "auto"
			? request.responseType
			: contentType.includes("json")
				? "json"
				: contentType.includes("text/html")
					? "html"
					: "text";
	return {
		url: url.href,
		status: response.status,
		ok: response.ok,
		contentType,
		responseType,
		body: (await response.text()).slice(0, 512 * 1024),
	};
}

async function npm(
	vm: KernelHandle,
	args: string[],
	signal: AbortSignal,
	cwd = "/workspace",
) {
	const result = await vm.exec("npm", args, {
		cwd,
		env: sandboxGuestEnvironment,
		signal,
		maxBuffer: 2 * 1024 * 1024,
	});
	if (result.exitCode !== 0 && args[0] !== "ls")
		throw new Error(
			(result.stderr || result.stdout || "npm failed").trim().slice(-12000),
		);
	return result.stdout;
}

export async function listSandboxPackages(
	vm: KernelHandle,
	signal: AbortSignal,
) {
	const result = JSON.parse(
		await npm(vm, ["ls", "--json", "--depth=0"], signal),
	);
	const packages: Record<string, string> = {};
	for (const [name, value] of Object.entries(result.dependencies ?? {})) {
		const version = (value as { version?: unknown })?.version;
		if (typeof version === "string") packages[name] = version;
	}
	return { packages };
}

export async function installSandboxPackages(
	vm: KernelHandle,
	request: SandboxNpmInstallRequest | SandboxNpmInstallFromPackageJsonRequest,
	signal: AbortSignal,
	cwd = "/workspace",
) {
	const args = ["install"];
	if (request.saveDev) args.push("--save-dev");
	else if (request.save === false) args.push("--no-save");
	if ("packageSpec" in request) args.push("--", request.packageSpec);
	await npm(vm, args, signal, cwd);
	if (cwd !== "/workspace") return { success: true, installed: {} };
	return {
		success: true,
		installed: (await listSandboxPackages(vm, signal)).packages,
	};
}
