import {
	actOnRef,
	buildPageOutline,
	elementOfRef,
	type PageOutlineActionRequest,
} from "@/co-agent/dom/page-outline";
import {
	captureElement,
	captureViewport,
	type MemonCaptureRequest,
	pictureMaxSide,
} from "./page-capture";

/**
 * What the agent asks of a page it cannot reach itself (a preview with an
 * origin of its own), answered inside that page from its own DOM: the
 * outline, an action on a ref, a picture, a step through its history.
 */
export const runPreviewOperation = async (
	doc: Document,
	operation: unknown,
	payload: unknown,
): Promise<unknown> => {
	const view = doc.defaultView ?? window;
	const options = (payload ?? {}) as {
		maxChars?: number;
		request?: PageOutlineActionRequest;
	};
	if (operation === "outline")
		return buildPageOutline(doc, { maxChars: options.maxChars });
	if (operation === "act") {
		if (!options.request) throw new Error("Missing the action");
		const result = actOnRef(doc, options.request);
		await new Promise((resolve) => setTimeout(resolve, 120));
		return {
			result,
			outline: buildPageOutline(doc, { maxChars: options.maxChars }),
		};
	}
	if (operation === "capture") {
		const request = (payload ?? {}) as MemonCaptureRequest;
		if (!request.ref)
			return captureViewport(doc, pictureMaxSide(request), request);
		const described = actOnRef(doc, { ...request, action: "describe" });
		return captureElement(
			elementOfRef(doc, request.ref, request.docToken),
			described.ok ? described.detail : undefined,
			pictureMaxSide(request),
		);
	}
	if (operation === "history") {
		if (payload === "back") view.history.back();
		else view.history.forward();
		return null;
	}
	throw new Error("Unsupported preview operation");
};
