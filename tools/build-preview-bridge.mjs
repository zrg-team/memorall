// Bundles the page bridge that Linux guest pages load when the agent reads or
// uses them (src/services/memon/linux-preview-bridge-entry.ts) into
// public/sandbox-linux/preview-bridge.js, next to the preview client. The web
// build runs this directly; the extension build through copy-bundled-assets.
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export async function buildPreviewBridge() {
	const outfile = path.join(root, "public/sandbox-linux/preview-bridge.js");
	await build({
		entryPoints: [
			path.join(root, "src/services/memon/linux-preview-bridge-entry.ts"),
		],
		outfile,
		bundle: true,
		platform: "browser",
		format: "iife",
		target: "es2022",
		minify: true,
		legalComments: "none",
		define: { "process.env.NODE_ENV": '"production"' },
		tsconfig: path.join(root, "tsconfig.json"),
		logLevel: "warning",
	});
	console.log(`Built: ${path.relative(process.cwd(), outfile)}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
	await buildPreviewBridge();
