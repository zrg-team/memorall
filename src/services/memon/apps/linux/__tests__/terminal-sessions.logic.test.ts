import { describe, expect, it, vi } from "vitest";
import {
	keySequence,
	MemonLinuxTerminals,
	type MemonLinuxTerminalPort,
	type TerminalScreen,
} from "../terminal-sessions";

/** A screen that keeps what it was written, line by line. */
const fakeScreen = async (): Promise<TerminalScreen> => {
	let text = "";
	return {
		write: async (data) => {
			text += data;
		},
		resize: () => undefined,
		lines: () => text.split("\n").filter(Boolean),
		dispose: () => undefined,
	};
};

/** A guest whose app prints what it is fed, then ends when told. */
function fakeGuest() {
	const outputs: string[] = [];
	let ended = false;
	const written: string[] = [];
	const resized: Array<[number, number]> = [];
	let wake: (() => void) | undefined;
	const port: MemonLinuxTerminalPort = {
		open: vi.fn(async () => ({ commandId: "cmd-1" })),
		async read(_commandId, offset) {
			if (offset >= outputs.length && !ended)
				await new Promise<void>((resolve) => {
					wake = resolve;
				});
			return {
				text: outputs.slice(offset).join(""),
				nextOffset: outputs.length,
				completed: ended,
			};
		},
		write: vi.fn(async (_commandId, input) => {
			written.push(input);
		}),
		resize: vi.fn(async (_commandId, cols, rows) => {
			resized.push([cols, rows]);
		}),
	};
	return {
		port,
		written,
		resized,
		print(text: string) {
			outputs.push(text);
			wake?.();
		},
		end() {
			ended = true;
			wake?.();
		},
	};
}

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("keySequence", () => {
	it("sends what a terminal sends for named keys, chords and characters", () => {
		expect(keySequence("Enter")).toBe("\r");
		expect(keySequence("ArrowUp")).toBe("\x1b[A");
		expect(keySequence("F10")).toBe("\x1b[21~");
		expect(keySequence("Control+c")).toBe("\x03");
		expect(keySequence("ctrl+D")).toBe("\x04");
		expect(keySequence("Alt+x")).toBe("\x1bx");
		expect(keySequence("q")).toBe("q");
		expect(keySequence("Control+Enter")).toBeUndefined();
		expect(keySequence("Hyper")).toBeUndefined();
	});
});

describe("MemonLinuxTerminals", () => {
	it("runs the app, keeps its screen, and takes the agent's keys", async () => {
		const guest = fakeGuest();
		const changed = vi.fn();
		const terminals = new MemonLinuxTerminals(guest.port, changed, fakeScreen);
		terminals.start("bun", "/home/user");
		expect(terminals.state("bun")?.status).toBe("starting");
		await tick();
		await tick();
		expect(guest.port.open).toHaveBeenCalledWith("bun", "/home/user", {
			cols: 100,
			rows: 30,
		});
		expect(terminals.state("bun")).toMatchObject({
			status: "running",
			commandId: "cmd-1",
		});
		guest.print("Welcome to Bun\n> \n");
		await tick();
		await tick();
		expect(terminals.state("bun")?.lines).toEqual(["Welcome to Bun", "> "]);
		await terminals.type("bun", "6 * 7\n");
		await terminals.press("bun", "Control+c");
		expect(guest.written).toEqual(["6 * 7\r", "\x03"]);
		await terminals.resize("bun", 120, 40);
		expect(guest.resized).toEqual([[120, 40]]);
		// Starting again while it runs changes nothing.
		terminals.start("bun", "/home/user");
		expect(guest.port.open).toHaveBeenCalledTimes(1);
		guest.end();
		await tick();
		await tick();
		expect(terminals.state("bun")?.status).toBe("closed");
		await expect(terminals.type("bun", "x")).rejects.toThrow(/not running/);
		expect(changed).toHaveBeenCalled();
	});

	it("refuses a key it does not know, and forgets a stopped app", async () => {
		const guest = fakeGuest();
		const terminals = new MemonLinuxTerminals(
			guest.port,
			() => undefined,
			fakeScreen,
		);
		terminals.start("htop", "/");
		await tick();
		await tick();
		await expect(terminals.press("htop", "Hyper")).rejects.toThrow(
			/Unknown key/,
		);
		terminals.stop("htop");
		expect(terminals.state("htop")).toBeUndefined();
	});
});
