import { expect, it } from "vitest";
import { LinuxDisplayFrames } from "./sandbox-display";

it("sends changed Linux pixels and recovers a client that misses a frame", () => {
	const display = new LinuxDisplayFrames();
	let width = 4;
	let height = 3;
	let pixels = new Uint8ClampedArray(width * height * 4);
	const vm = {
		frame(out?: Uint8ClampedArray) {
			const data = out?.length === pixels.length ? out : pixels.slice();
			data.set(pixels);
			return { width, height, data };
		},
	};
	const first = display.read(vm)!;
	expect(first).toMatchObject({ x: 0, y: 0, patchWidth: 4, patchHeight: 3 });
	expect(display.read(vm, first.revision)).toBeNull();

	pixels[4 * (width + 2)] = 125;
	const patch = display.read(vm, first.revision)!;
	expect(patch).toMatchObject({ x: 2, y: 1, patchWidth: 1, patchHeight: 1 });
	expect([...patch.data]).toEqual([125, 0, 0, 0]);
	expect(display.read(vm, patch.revision)).toBeNull();

	pixels[0] = 255;
	const catchUp = display.read(vm, first.revision)!;
	expect(catchUp).toMatchObject({ x: 0, y: 0, patchWidth: 4, patchHeight: 3 });
	expect(catchUp.data).toEqual(pixels);
	width = 3;
	height = 2;
	pixels = new Uint8ClampedArray(width * height * 4);
	expect(display.read(vm, catchUp.revision)).toMatchObject({
		x: 0,
		y: 0,
		patchWidth: 3,
		patchHeight: 2,
	});
});
