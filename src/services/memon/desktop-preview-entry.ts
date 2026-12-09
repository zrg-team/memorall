import { runPreviewOperation } from "./preview-operations";

// Runs inside an untrusted preview page. This bridge exposes only that page's
// DOM; it has no app APIs, filesystem access, credentials, or native invokes.
const cleanUrl = new URL(location.href);
cleanUrl.searchParams.delete("__memorall_preview");
cleanUrl.searchParams.delete("__memorall_guest_port");
history.replaceState(
	history.state,
	"",
	cleanUrl.pathname + cleanUrl.search + cleanUrl.hash,
);
const notify = () =>
	parent.postMessage(
		{
			type: "memorall-preview-ready",
			path: location.pathname + location.search,
		},
		"*",
	);
window.addEventListener("message", (event) => {
	if (
		event.source !== parent ||
		event.data?.type !== "memorall-preview-request" ||
		typeof event.data.id !== "string"
	)
		return;
	const { id, operation, payload } = event.data;
	void runPreviewOperation(document, operation, payload).then(
		(result) =>
			parent.postMessage(
				{ type: "memorall-preview-response", id, result },
				event.origin,
			),
		(error) =>
			parent.postMessage(
				{ type: "memorall-preview-response", id, error: String(error) },
				event.origin,
			),
	);
});
window.addEventListener("load", notify);
window.addEventListener("popstate", notify);
for (const key of ["pushState", "replaceState"] as const) {
	const original = history[key].bind(history);
	history[key] = (data: unknown, unused: string, url?: string | URL | null) => {
		original(data, unused, url);
		notify();
	};
}
if (document.readyState === "complete") notify();
