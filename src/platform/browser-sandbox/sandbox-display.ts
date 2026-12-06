import {
	domButtonToLinux,
	domCodeToLinux,
	type Evdev,
	type KernelHandle,
} from "unkernel/web";
import type {
	LinuxDisplayFrame,
	LinuxDisplayInput,
	LinuxDisplaySize,
} from "@/services/sandbox-container/linux-display";

type Bounds = { x: number; y: number; patchWidth: number; patchHeight: number };

/** Keeps the last frame so unchanged screens and small redraws stay off the transport. */
export class LinuxDisplayFrames {
	private pixels?: Uint8ClampedArray<ArrayBuffer>;
	private scratch?: Uint8ClampedArray<ArrayBuffer>;
	private size?: LinuxDisplaySize;
	private revision = 0;
	private change?: Bounds;

	read(
		vm: Pick<KernelHandle, "frame">,
		since?: number,
	): LinuxDisplayFrame | null {
		const frame = vm.frame(this.scratch);
		if (!frame) return null;
		const { width, height } = frame;
		const next =
			frame.data.buffer instanceof ArrayBuffer
				? new Uint8ClampedArray(
						frame.data.buffer,
						frame.data.byteOffset,
						frame.data.byteLength,
					)
				: new Uint8ClampedArray(frame.data);
		const full = { x: 0, y: 0, patchWidth: width, patchHeight: height };
		const sameSize = this.size?.width === width && this.size.height === height;
		const change =
			sameSize && this.pixels
				? changedBounds(this.pixels, next, width, height)
				: full;
		if (change) {
			this.scratch =
				sameSize && this.pixels
					? this.pixels
					: new Uint8ClampedArray(next.length);
			this.pixels = next;
			this.size = { width, height };
			this.revision++;
			this.change = change;
		}
		if (since === this.revision || !this.pixels) return null;

		const bounds =
			since === this.revision - 1 && this.change ? this.change : full;
		if (bounds.patchWidth === width && bounds.patchHeight === height)
			return {
				revision: this.revision,
				width,
				height,
				...bounds,
				data: this.pixels,
			};
		const rowBytes = bounds.patchWidth * 4;
		const data = new Uint8ClampedArray(rowBytes * bounds.patchHeight);
		for (let row = 0; row < bounds.patchHeight; row++) {
			const offset = ((bounds.y + row) * width + bounds.x) * 4;
			data.set(this.pixels.subarray(offset, offset + rowBytes), row * rowBytes);
		}
		return { revision: this.revision, width, height, ...bounds, data };
	}
}

function changedBounds(
	previous: Uint8ClampedArray<ArrayBuffer>,
	current: Uint8ClampedArray<ArrayBuffer>,
	width: number,
	height: number,
): Bounds | undefined {
	const words = (pixels: Uint8ClampedArray<ArrayBuffer>) =>
		new Uint32Array(pixels.buffer, pixels.byteOffset, pixels.length / 4);
	const a = words(previous);
	const b = words(current);
	let left = width;
	let right = -1;
	let top = height;
	let bottom = -1;
	for (let y = 0; y < height; y++) {
		const start = y * width;
		let first = 0;
		while (first < width && a[start + first] === b[start + first]) first++;
		if (first === width) continue;
		let last = width - 1;
		while (last > first && a[start + last] === b[start + last]) last--;
		left = Math.min(left, first);
		right = Math.max(right, last);
		top = Math.min(top, y);
		bottom = y;
	}
	if (right < 0) return undefined;
	return {
		x: left,
		y: top,
		patchWidth: right - left + 1,
		patchHeight: bottom - top + 1,
	};
}

export function fitLinuxDisplay({
	width,
	height,
}: LinuxDisplaySize): LinuxDisplaySize {
	const fit = Math.min(1, 1200 / width, 800 / height);
	return {
		width: Math.max(640, Math.round((width * fit) / 8) * 8),
		height: Math.max(400, Math.round(height * fit)),
	};
}

/** Inputs handed to the guest at once: a key press is two kernel events. */
const INPUT_BATCH = 8;
const INPUT_BATCH_MS = 16;

/**
 * Input reaches the worker in bursts while the guest keeps it busy. The
 * guest's evdev buffer holds 64 events and drops what overflows, so typing
 * during a busy moment would lose a run of keys. Inputs go in small batches,
 * the next one after the guest has had a turn to read the last.
 */
export class DisplayInputQueue {
	private readonly pending: LinuxDisplayInput[] = [];
	private timer?: ReturnType<typeof setTimeout>;

	constructor(private readonly evdev: () => Evdev | undefined) {}

	push(input: LinuxDisplayInput): void {
		if (input.type === "release") {
			// Releases every key, including presses still waiting here.
			this.pending.length = 0;
			sendDisplayInput(this.evdev(), input);
			return;
		}
		const last = this.pending.at(-1);
		if (input.type === "move" && last?.type === "move")
			this.pending[this.pending.length - 1] = {
				...input,
				dx: last.dx + input.dx,
				dy: last.dy + input.dy,
			};
		else this.pending.push(input);
		if (this.timer === undefined) this.flush();
	}

	private readonly flush = () => {
		const batch = this.pending.splice(0, INPUT_BATCH);
		const evdev = this.evdev();
		for (const input of batch) sendDisplayInput(evdev, input);
		this.timer = batch.length
			? setTimeout(this.flush, INPUT_BATCH_MS)
			: undefined;
	};
}

export function sendDisplayInput(
	evdev: Evdev | undefined,
	input: LinuxDisplayInput,
) {
	if (!evdev) return;
	switch (input.type) {
		case "key": {
			const code = domCodeToLinux(input.code);
			if (code) evdev.key(code, input.down);
			break;
		}
		case "move":
			if (evdev.tabletOpen) evdev.moveTo(input.x, input.y);
			else evdev.move(input.dx, input.dy);
			break;
		case "button": {
			const code = domButtonToLinux(input.button);
			if (!code) break;
			if (evdev.tabletOpen) evdev.tabletButton(code, input.down);
			else evdev.button(code, input.down);
			break;
		}
		case "wheel":
			if (evdev.tabletOpen) evdev.tabletWheel(input.clicks);
			else evdev.wheel(input.clicks);
			break;
		case "release":
			evdev.releaseAll();
			break;
	}
}
