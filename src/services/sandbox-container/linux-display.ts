export interface LinuxDisplayFrame {
	revision: number;
	width: number;
	height: number;
	x: number;
	y: number;
	patchWidth: number;
	patchHeight: number;
	data: Uint8ClampedArray<ArrayBuffer>;
}

export interface LinuxDisplaySize {
	width: number;
	height: number;
}

export type LinuxDisplayInput =
	| { type: "key"; code: string; down: boolean }
	| { type: "move"; x: number; y: number; dx: number; dy: number }
	| { type: "button"; button: number; down: boolean }
	| { type: "wheel"; clicks: number }
	| { type: "release" };
