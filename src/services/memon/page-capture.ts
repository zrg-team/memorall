/**
 * Pictures of page elements, for the agent to look at: a canvas (a game, a
 * chart), an image, or any other part of a page. A picture is cut to the
 * element and scaled down until its longest side fits CAPTURE_MAX_SIDE.
 */

import { screenshotArea } from "@/services/web-browser/page-screenshot";

export interface MemonPageCapture {
	/** A PNG data URL. */
	dataUrl: string;
	width: number;
	height: number;
	/** An image's own address, when the element is one. */
	source?: string;
	/** The page was too long to keep whole: the picture stops short of its end. */
	cut?: boolean;
}

/**
 * Which element to picture: a ref of the outline the agent read. Without
 * one, the page as its viewport shows it.
 */
export interface MemonCaptureRequest {
	ref?: string;
	docToken?: string;
	/**
	 * Keep the picture's own pixels, for a file, rather than scaling it down
	 * to CAPTURE_MAX_SIDE for the model.
	 */
	fullSize?: boolean;
	/** The whole page, top to bottom, not only what the viewport shows. */
	fullPage?: boolean;
	/**
	 * A rectangle, in CSS pixels: of the viewport, or with `fullPage`, of the
	 * page from its top-left corner. Not with a ref.
	 */
	area?: CaptureRect;
}

export interface CaptureRect {
	x: number;
	y: number;
	width: number;
	height: number;
}

/** The longest side a picture keeps: enough to read, light on tokens. */
export const CAPTURE_MAX_SIDE = 1024;
/** How long a canvas waits for its page to draw a frame before it is read anyway. */
const FRAME_WAIT_MS = 500;

type Picture = Omit<MemonPageCapture, "source">;

const newCanvas = (
	width: number,
	height: number,
): HTMLCanvasElement | OffscreenCanvas => {
	if (typeof document !== "undefined") {
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		return canvas;
	}
	return new OffscreenCanvas(width, height);
};

const toDataUrl = async (
	canvas: HTMLCanvasElement | OffscreenCanvas,
): Promise<string> => {
	if ("toDataURL" in canvas) return canvas.toDataURL("image/png");
	const blob = await canvas.convertToBlob({ type: "image/png" });
	const bytes = new Uint8Array(await blob.arrayBuffer());
	let binary = "";
	for (let i = 0; i < bytes.length; i += 0x8000) {
		binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
	}
	return `data:image/png;base64,${btoa(binary)}`;
};

/** `area` cut to what lies inside `size`. */
const within = (
	area: CaptureRect,
	size: { width: number; height: number },
): CaptureRect => {
	const x = Math.max(0, area.x);
	const y = Math.max(0, area.y);
	return {
		x,
		y,
		width: Math.min(area.x + area.width, size.width) - x,
		height: Math.min(area.y + area.height, size.height) - y,
	};
};

/** The longest side a picture keeps: the model's, or a file's own. */
export const pictureMaxSide = (request?: MemonCaptureRequest): number =>
	request?.fullSize ? Number.POSITIVE_INFINITY : CAPTURE_MAX_SIDE;

/**
 * Draws `area` of `source` (all of it by default), scaled to fit `maxSide`.
 * The draw happens before the first await, so a caller can read a WebGL
 * canvas in the same task the page drew it in.
 */
export const fitPicture = async (
	source: CanvasImageSource,
	size: { width: number; height: number },
	area?: CaptureRect,
	maxSide = CAPTURE_MAX_SIDE,
): Promise<Picture> => {
	const crop = within(area ?? { x: 0, y: 0, ...size }, size);
	if (!(crop.width >= 1 && crop.height >= 1)) {
		throw new Error("The element is not on screen: scroll it into view first.");
	}
	const scale = Math.min(1, maxSide / Math.max(crop.width, crop.height));
	const width = Math.max(1, Math.round(crop.width * scale));
	const height = Math.max(1, Math.round(crop.height * scale));
	const canvas = newCanvas(width, height);
	const context = canvas.getContext("2d") as
		| CanvasRenderingContext2D
		| OffscreenCanvasRenderingContext2D
		| null;
	if (!context) throw new Error("Pictures cannot be drawn here.");
	context.drawImage(
		source,
		crop.x,
		crop.y,
		crop.width,
		crop.height,
		0,
		0,
		width,
		height,
	);
	return { dataUrl: await toDataUrl(canvas), width, height };
};

/** `area` of a screenshot (a data URL), in the screenshot's own pixels. */
export const cropScreenshot = async (
	dataUrl: string,
	area: CaptureRect,
	maxSide = CAPTURE_MAX_SIDE,
): Promise<Picture> => {
	const blob = await (await fetch(dataUrl)).blob();
	const bitmap = await createImageBitmap(blob);
	try {
		return await fitPicture(
			bitmap,
			{ width: bitmap.width, height: bitmap.height },
			area,
			maxSide,
		);
	} finally {
		bitmap.close();
	}
};

/**
 * A canvas as the page last drew it. A WebGL canvas is blank between
 * frames, so it is read right after the page's next animation frame, in
 * the same task; a page that draws no frame is read after a moment anyway.
 */
const readCanvas = (
	canvas: HTMLCanvasElement,
	maxSide: number,
): Promise<Picture> => {
	const view = canvas.ownerDocument.defaultView;
	const size = { width: canvas.width, height: canvas.height };
	if (!view) return fitPicture(canvas, size, undefined, maxSide);
	return new Promise<Picture>((resolve, reject) => {
		const original = view.requestAnimationFrame;
		let read = false;
		const finish = () => {
			if (read) return;
			read = true;
			clearTimeout(timer);
			view.requestAnimationFrame = original;
			fitPicture(canvas, size, undefined, maxSide).then(resolve, reject);
		};
		const timer = setTimeout(finish, FRAME_WAIT_MS);
		view.requestAnimationFrame = (callback) =>
			original.call(view, (time) => {
				try {
					callback(time);
				} finally {
					finish();
				}
			});
	});
};

/** An image file's bytes as a picture, scaled down as page pictures are. */
export const pictureOfImage = async (
	bytes: Uint8Array,
	mimeType: string,
): Promise<MemonPageCapture> => {
	let bitmap: ImageBitmap;
	try {
		bitmap = await createImageBitmap(
			new Blob([bytes as BlobPart], { type: mimeType }),
		);
	} catch {
		throw new Error("The image could not be decoded.");
	}
	try {
		return await fitPicture(bitmap, {
			width: bitmap.width,
			height: bitmap.height,
		});
	} finally {
		bitmap.close();
	}
};

/**
 * A page with an opaque origin (a Linux guest's, isolated from the app)
 * cannot read the frame html2canvas copies it into: that frame gets an
 * origin of its own. It is drawn from an SVG image of itself instead.
 */
const isOpaque = (doc: Document): boolean => doc.defaultView?.origin === "null";

const drawFromSvg = async (
	node: HTMLElement,
	size?: { width: number; height: number },
): Promise<HTMLCanvasElement> => {
	const { toCanvas } = await import("html-to-image");
	// A browser paints the page's background (the root's, or else the body's)
	// under all of it; a copy of the root paints it only where content is.
	const doc = node.ownerDocument;
	const backgroundColor = [doc.documentElement, doc.body]
		.map((element) =>
			element ? getComputedStyle(element).backgroundColor : "transparent",
		)
		.find((color) => !/^(transparent|rgba\(.*,\s*0\))$/.test(color));
	return toCanvas(node, {
		pixelRatio: 1,
		...(backgroundColor ? { backgroundColor } : {}),
		// What the page drew stays readable: a picture that fails to embed is
		// left out, not the whole capture.
		imagePlaceholder:
			"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",
		...(size ?? {}),
	});
};

/** The part of a page this window can reach that its viewport shows. */
export const captureViewport = async (
	doc: Document,
	maxSide = CAPTURE_MAX_SIDE,
	{ fullPage, area }: Pick<MemonCaptureRequest, "fullPage" | "area"> = {},
): Promise<MemonPageCapture> => {
	const view = doc.defaultView;
	// The part of the page to draw: the viewport, a rectangle, or all of it.
	const planned = view
		? screenshotArea(
				{ fullPage, clip: area },
				{
					scrollX: view.scrollX,
					scrollY: view.scrollY,
					viewportWidth: doc.documentElement.clientWidth || view.innerWidth,
					viewportHeight: doc.documentElement.clientHeight || view.innerHeight,
					pageHeight: Math.max(
						doc.documentElement.scrollHeight,
						doc.body?.scrollHeight ?? 0,
					),
					devicePixelRatio: 1,
				},
			)
		: null;
	if (view && !planned) {
		throw new Error(
			fullPage
				? "That rectangle is not on the page."
				: "That rectangle is not in the viewport: give x, y within it, or take the whole page.",
		);
	}
	if (isOpaque(doc)) {
		const root = doc.documentElement;
		const size = {
			width: Math.max(root.scrollWidth, root.clientWidth),
			height: Math.max(root.scrollHeight, doc.body?.scrollHeight ?? 0),
		};
		const drawn = await drawFromSvg(root, size);
		const picture = await fitPicture(drawn, size, planned?.area, maxSide);
		return planned?.cut ? { ...picture, cut: true } : picture;
	}
	const { default: html2canvas } = await import("html2canvas");
	const drawn = await html2canvas(doc.documentElement, {
		backgroundColor: null,
		logging: false,
		useCORS: true,
		scale: 1,
		...(view && planned
			? {
					...planned.area,
					windowWidth: view.innerWidth,
					windowHeight: view.innerHeight,
				}
			: {}),
	});
	const picture = await fitPicture(
		drawn,
		{ width: drawn.width, height: drawn.height },
		undefined,
		maxSide,
	);
	return planned?.cut ? { ...picture, cut: true } : picture;
};

/** A picture of an element of a page this window can reach (same origin). */
export const captureElement = async (
	element: Element,
	source?: string,
	maxSide = CAPTURE_MAX_SIDE,
): Promise<MemonPageCapture> => {
	const tag = element.tagName.toLowerCase();
	let picture: Picture;
	if (tag === "canvas") {
		picture = await readCanvas(element as HTMLCanvasElement, maxSide);
	} else if (
		tag === "img" &&
		(element as HTMLImageElement).complete &&
		(element as HTMLImageElement).naturalWidth > 0
	) {
		const image = element as HTMLImageElement;
		picture = await fitPicture(
			image,
			{ width: image.naturalWidth, height: image.naturalHeight },
			undefined,
			maxSide,
		);
	} else {
		const drawn = isOpaque(element.ownerDocument)
			? await drawFromSvg(element as HTMLElement)
			: await (await import("html2canvas")).default(element as HTMLElement, {
					backgroundColor: null,
					logging: false,
					useCORS: true,
					scale: 1,
				});
		picture = await fitPicture(
			drawn,
			{ width: drawn.width, height: drawn.height },
			undefined,
			maxSide,
		);
	}
	return source ? { ...picture, source } : picture;
};
