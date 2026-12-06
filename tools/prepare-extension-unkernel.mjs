import { fileURLToPath } from "node:url";
import { build } from "vite";
import {
	prepareUnkernelAssets,
	unkernelCache,
} from "./prepare-unkernel-assets.mjs";

const root = new URL("../", import.meta.url);
const file = (path) => fileURLToPath(new URL(path, root));
const outDir = file("publish/.cache/unkernel-extension-worker");

await prepareUnkernelAssets(unkernelCache, "extension");
await build({
	configFile: false,
	root: file("."),
	base: "./",
	publicDir: false,
	define: {
		"import.meta.env.VITE_MEMORALL_WEB_LINUX_DEBIAN_ASSETS_URL": "undefined",
	},
	resolve: { alias: { "@": file("src") } },
	build: {
		outDir,
		emptyOutDir: true,
		assetsInlineLimit: 0,
		modulePreload: false,
		rolldownOptions: {
			input: file("src/platform/browser-sandbox/sandbox-runtime.worker.ts"),
			output: { entryFileNames: "sandbox-worker.js", codeSplitting: false },
		},
	},
});
