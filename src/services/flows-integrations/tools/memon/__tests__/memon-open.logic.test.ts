import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/memon/machine-registry", () => ({
	getMemonMachine: vi.fn(),
}));

import { getMemonMachine } from "@/services/memon/machine-registry";
import { createMemonOpenTool } from "../memon-open";

/** The computer as memon_open uses it for apps. */
const fakeMachine = () => ({
	beginRun: vi.fn(),
	waitForAgentTurn: async () => "ready",
	runAgentAction: async (
		_label: string,
		_target: unknown,
		body: () => Promise<unknown>,
	) => body(),
	readScreen: () => "screen",
	snapshot: () => ({
		revision: 1,
		focusedWindowId: null,
		windows: [],
		installedLinuxApps: ["bun", "postgres"],
	}),
	findWindow: () => undefined,
	openWindow: vi.fn((app: string) => {
		if (app === "rust")
			throw new Error("Install this app from the App Store first.");
		return { id: "w7", app };
	}),
});

const run = async (machine: ReturnType<typeof fakeMachine>, app: string) => {
	vi.mocked(getMemonMachine).mockResolvedValue(machine as never);
	const result = (await createMemonOpenTool().execute({ app }, undefined)) as {
		content: unknown;
		isError?: boolean;
	};
	return {
		text: typeof result.content === "string" ? result.content : "",
		isError: result.isError,
	};
};

describe("memon_open with Linux apps", () => {
	beforeEach(() => {
		vi.mocked(getMemonMachine).mockReset();
	});

	it("opens the App Store and an installed app by its id or title", async () => {
		const machine = fakeMachine();
		expect((await run(machine, "appStore")).text).toContain(
			"Brought the App Store to the front.",
		);
		expect(machine.openWindow).toHaveBeenLastCalledWith("appStore");
		expect((await run(machine, "Bun")).text).toContain("Opened Bun in w7.");
		expect(machine.openWindow).toHaveBeenLastCalledWith("bun");
		await run(machine, "PostgreSQL");
		expect(machine.openWindow).toHaveBeenLastCalledWith("postgres");
	});

	it("says what to do about a missing or unknown app", async () => {
		const machine = fakeMachine();
		const missing = await run(machine, "rust");
		expect(missing.isError).toBe(true);
		expect(missing.text).toContain(
			"Install this app from the App Store first.",
		);
		const unknown = await run(machine, "photoshop");
		expect(unknown.isError).toBe(true);
		expect(unknown.text).toContain(
			'There is no app "photoshop". Open browser, files, editor, terminal, tasks, visualize, video, appStore, or an installed Linux app: bun, postgres.',
		);
	});
});
