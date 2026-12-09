import { runPreviewOperation } from "./preview-operations";

// Loaded into a Linux guest's page by its preview client
// (public/sandbox-linux/preview-client.js) the first time the embedding
// window asks to read or use the page. Like the desktop bridge, it reaches
// only this page's DOM: no app APIs, storage or credentials.
(
	globalThis as {
		__memorallPreviewBridge?: {
			run(operation: unknown, payload: unknown): Promise<unknown>;
		};
	}
).__memorallPreviewBridge = {
	run: (operation, payload) =>
		runPreviewOperation(document, operation, payload),
};
