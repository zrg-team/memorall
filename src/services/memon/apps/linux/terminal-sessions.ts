import type { MemonLinuxApp } from "../../constants";

/** A Linux terminal app, as its window and the agent know it. */
export interface MemonLinuxTerminalState {
	status: "starting" | "running" | "closed";
	/** The app's process: the window shows it and types into it. */
	commandId?: string;
	error?: string;
	/** Its terminal as the agent reads it: scrollback, then the screen. */
	lines: string[];
	cols: number;
	rows: number;
}

/** What the sessions need from the Linux guest. */
export interface MemonLinuxTerminalPort {
	/** Starts the app in a terminal of this size, or finds it running. */
	open(
		app: MemonLinuxApp,
		cwd: string,
		size: { cols: number; rows: number },
	): Promise<{ commandId: string }>;
	/** Its output after `offset`, waiting up to `waitMs` for some. */
	read(
		commandId: string,
		offset: number,
		waitMs: number,
	): Promise<{ text: string; nextOffset: number; completed: boolean }>;
	/** Bytes for the app, as a terminal sends keys. */
	write(commandId: string, input: string): Promise<void>;
	resize(commandId: string, cols: number, rows: number): Promise<void>;
}

/** A terminal screen with no page to draw on: bytes in, lines out. */
export interface TerminalScreen {
	write(data: string): Promise<void>;
	resize(cols: number, rows: number): void;
	/** Scrollback, then the screen, without the blank rows below the last text. */
	lines(): string[];
	dispose(): void;
}

export type TerminalScreenFactory = (
	cols: number,
	rows: number,
) => Promise<TerminalScreen>;

/** xterm.js, as the window uses it, without opening it on the page. */
export const xtermScreen: TerminalScreenFactory = async (cols, rows) => {
	const { Terminal } = await import("@xterm/xterm");
	const terminal = new Terminal({ cols, rows, scrollback: 1_000 });
	return {
		write: (data) =>
			new Promise<void>((resolve) => terminal.write(data, resolve)),
		resize: (nextCols, nextRows) => terminal.resize(nextCols, nextRows),
		lines() {
			const buffer = terminal.buffer.active;
			const lines: string[] = [];
			for (let index = 0; index < buffer.length; index++)
				lines.push(buffer.getLine(index)?.translateToString(true) ?? "");
			while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
			return lines;
		},
		dispose: () => terminal.dispose(),
	};
};

const NAMED_KEYS: Record<string, string> = {
	enter: "\r",
	return: "\r",
	tab: "\t",
	escape: "\x1b",
	esc: "\x1b",
	backspace: "\x7f",
	delete: "\x1b[3~",
	space: " ",
	arrowup: "\x1b[A",
	arrowdown: "\x1b[B",
	arrowright: "\x1b[C",
	arrowleft: "\x1b[D",
	up: "\x1b[A",
	down: "\x1b[B",
	right: "\x1b[C",
	left: "\x1b[D",
	home: "\x1b[H",
	end: "\x1b[F",
	pageup: "\x1b[5~",
	pagedown: "\x1b[6~",
	insert: "\x1b[2~",
	f1: "\x1bOP",
	f2: "\x1bOQ",
	f3: "\x1bOR",
	f4: "\x1bOS",
	f5: "\x1b[15~",
	f6: "\x1b[17~",
	f7: "\x1b[18~",
	f8: "\x1b[19~",
	f9: "\x1b[20~",
	f10: "\x1b[21~",
	f11: "\x1b[23~",
	f12: "\x1b[24~",
};

/**
 * The bytes a terminal sends for a key such as "Enter", "Control+c",
 * "Alt+x", "F10" or "q"; undefined for a key it does not know.
 */
export function keySequence(key: string): string | undefined {
	const parts = key.trim().split("+");
	const name = parts.pop()?.trim() ?? "";
	if (!name) return parts.length ? "+" : undefined;
	const modifiers = new Set(parts.map((part) => part.trim().toLowerCase()));
	let sequence =
		NAMED_KEYS[name.toLowerCase()] ??
		([...name].length === 1 ? name : undefined);
	if (sequence === undefined) return undefined;
	if (modifiers.has("control") || modifiers.has("ctrl")) {
		const code = name.toUpperCase().charCodeAt(0);
		if (name.length !== 1 || code < 64 || code > 95) return undefined;
		sequence = String.fromCharCode(code - 64);
	}
	if (modifiers.has("alt") || modifiers.has("meta"))
		sequence = `\x1b${sequence}`;
	return sequence;
}

interface Session {
	app: MemonLinuxApp;
	state: Omit<MemonLinuxTerminalState, "lines">;
	screen?: TerminalScreen;
	offset: number;
	stopped: boolean;
	/** When output last arrived. */
	outputAt: number;
}

/**
 * The computer's Linux terminal apps (Bun, psql, htop…): each runs while its
 * window is open, whether or not a page shows it, and keeps a screen the
 * agent reads and types into as the window's user does.
 */
export class MemonLinuxTerminals {
	private readonly sessions = new Map<MemonLinuxApp, Session>();

	constructor(
		private readonly port: MemonLinuxTerminalPort,
		private readonly changed: () => void,
		private readonly createScreen: TerminalScreenFactory = xtermScreen,
	) {}

	/** Starts the app, unless it runs already (a closed one starts again). */
	start(app: MemonLinuxApp, cwd: string): void {
		const existing = this.sessions.get(app);
		if (existing && existing.state.status !== "closed") return;
		if (existing) this.stop(app);
		const session: Session = {
			app,
			state: { status: "starting", cols: 100, rows: 30 },
			offset: 0,
			stopped: false,
			outputAt: Date.now(),
		};
		this.sessions.set(app, session);
		this.changed();
		void this.run(session, cwd);
	}

	private async run(session: Session, cwd: string): Promise<void> {
		try {
			const { cols, rows } = session.state;
			session.screen = await this.createScreen(cols, rows);
			const { commandId } = await this.port.open(session.app, cwd, {
				cols,
				rows,
			});
			if (session.stopped) return;
			session.state = { ...session.state, status: "running", commandId };
			this.changed();
			for (;;) {
				const output = await this.port.read(commandId, session.offset, 1_200);
				if (session.stopped) return;
				session.offset = output.nextOffset;
				if (output.text) {
					session.outputAt = Date.now();
					await session.screen.write(output.text);
				}
				if (output.completed) {
					session.state = { ...session.state, status: "closed" };
					this.changed();
					return;
				}
			}
		} catch (error) {
			if (session.stopped) return;
			session.state = {
				...session.state,
				status: "closed",
				error: error instanceof Error ? error.message : String(error),
			};
			this.changed();
		}
	}

	/** The app's terminal now, as the agent reads it. */
	state(app: MemonLinuxApp): MemonLinuxTerminalState | undefined {
		const session = this.sessions.get(app);
		if (!session) return undefined;
		return { ...session.state, lines: session.screen?.lines() ?? [] };
	}

	private running(
		app: MemonLinuxApp,
	): Session & { state: { commandId: string } } {
		const session = this.sessions.get(app);
		if (session?.state.status !== "running" || !session.state.commandId)
			throw new Error(
				session?.state.status === "starting"
					? "The app is still starting; read the screen again in a moment."
					: "The app is not running; open it again.",
			);
		return session as Session & { state: { commandId: string } };
	}

	/** Types text; a line break is Enter. */
	async type(app: MemonLinuxApp, text: string): Promise<void> {
		const session = this.running(app);
		await this.port.write(
			session.state.commandId,
			text.replace(/\r?\n/g, "\r"),
		);
	}

	/** Presses a key, such as "Enter", "Control+c" or "ArrowUp". */
	async press(app: MemonLinuxApp, key: string): Promise<void> {
		const session = this.running(app);
		const sequence = keySequence(key);
		if (sequence === undefined)
			throw new Error(
				`Unknown key "${key}": use a name such as Enter, Tab, Escape, ArrowUp, F10, Control+c, or a single character.`,
			);
		await this.port.write(session.state.commandId, sequence);
	}

	/** The window's terminal size, for the app and the agent's screen. */
	async resize(app: MemonLinuxApp, cols: number, rows: number): Promise<void> {
		const session = this.sessions.get(app);
		if (
			!session ||
			(cols === session.state.cols && rows === session.state.rows)
		)
			return;
		session.state = { ...session.state, cols, rows };
		session.screen?.resize(cols, rows);
		if (session.state.commandId)
			await this.port.resize(session.state.commandId, cols, rows);
	}

	/**
	 * Resolves once the app has been quiet for `quietMs` (or after `maxMs`),
	 * so what a key or line printed is on the screen.
	 */
	async settle(
		app: MemonLinuxApp,
		quietMs = 400,
		maxMs = 4_000,
	): Promise<void> {
		const started = Date.now();
		for (;;) {
			const session = this.sessions.get(app);
			if (session?.state.status !== "running") return;
			const now = Date.now();
			if (now - started >= maxMs) return;
			if (now - session.outputAt >= quietMs && now - started >= quietMs) return;
			await new Promise((resolve) => setTimeout(resolve, 100));
		}
	}

	/** Forgets the app's terminal; its process is closed by the caller. */
	stop(app: MemonLinuxApp): void {
		const session = this.sessions.get(app);
		if (!session) return;
		session.stopped = true;
		session.screen?.dispose();
		this.sessions.delete(app);
		this.changed();
	}

	stopAll(): void {
		for (const app of [...this.sessions.keys()]) this.stop(app);
	}
}
