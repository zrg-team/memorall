import type { WebPageOutline } from "@/services/web-browser/web-browser-protocol";
import type { ConnectionStatus } from "@/services/mcp-connections/status";
import type { StudioContentPart } from "@/types/studio";
import type {
	MemonAppId,
	MemonBuiltinApp,
	MemonLinuxApp,
	MemonStartupStep,
	MemonStudioToolId,
	MemonWindowApp,
} from "./constants";
import type { HostedAppId } from "./apps/hosted/catalog";
import type { MemonHostedAppState } from "./apps/hosted/hosted-apps-app";
import type { MemonLinuxTerminalState } from "./apps/linux/terminal-sessions";
import type { MemonViewerKind } from "./file-kinds";

export type { MemonHostedAppState };
import type { MemonStudioAppSettings } from "./studio-app-file";
import type { MemonVerificationWall } from "./verification-wall";

export type MemonDriver = "agent" | "user";
export type MemonStatus = "idle" | "working" | "paused" | "waiting-for-user";

/** Window geometry as fractions of the desktop, so any panel size works. */
export interface MemonWindowState {
	id: string;
	app: MemonWindowApp;
	x: number;
	y: number;
	w: number;
	h: number;
	z: number;
	minimized: boolean;
	maximized: boolean;
	/**
	 * How far the agent scrolled the window's list, in lines: from the top,
	 * or back from the newest in the Terminal and pi code. Absent at rest.
	 */
	scroll?: number;
}

export interface MemonBrowserTab {
	id: string;
	sessionId: string;
	/**
	 * "embedded": a page of a server started in the Terminal, shown in the
	 * Browser window itself (a real browser tab cannot reach it).
	 */
	kind?: "embedded";
	url: string;
	title: string;
	outline: WebPageOutline | null;
	/**
	 * Pages this tab has shown, for Back/Forward. Chrome skips history entries
	 * a page reached without a user gesture (every agent-driven navigation), so
	 * the tab keeps its own.
	 */
	history: string[];
	historyIndex: number;
	error?: string;
	/**
	 * The page is a verification wall (a CAPTCHA, a Cloudflare check) only a
	 * person can get past.
	 */
	wall?: MemonVerificationWall;
}

export interface MemonBrowserState {
	tabs: MemonBrowserTab[];
	activeTabId: string | null;
	/** Browser window the tabs share (extension window mode), when known. */
	windowId?: number;
	/**
	 * The tab whose verification wall stopped the agent: it waits until the
	 * user gets the page through, or lets it continue anyway.
	 */
	wallTabId?: string;
	/**
	 * The browser refused a screenshot of a tab until the user allows it
	 * (the extension asks for that from a click).
	 */
	captureBlocked?: boolean;
	/** The screenshot saved last, for the Browser to say where it went. */
	shot?: MemonBrowserShot;
}

export interface MemonBrowserShot {
	/** Counts up with each screenshot, so the same path saved twice still shows. */
	id: number;
	/** The PNG in Files. */
	path: string;
	width: number;
	height: number;
	/** The page was too long to keep whole: the picture stops short of its end. */
	cut?: boolean;
}

export interface MemonFileEntry {
	name: string;
	path: string;
	type: "file" | "dir";
	size?: number;
}

/** Entries cut or copied in Files, waiting to be pasted. */
export interface MemonFileClipboard {
	mode: "copy" | "cut";
	paths: string[];
}

export interface MemonFilesState {
	cwd: string;
	entries: MemonFileEntry[];
	error?: string;
	/** Shared by the user and the agent, like a real clipboard. */
	clipboard?: MemonFileClipboard | null;
	/**
	 * The latest folder the agent zipped for the user. The Computer panel
	 * downloads each one to the user's machine once (by `id`).
	 */
	exported?: MemonFileExport | null;
	/** A .zip being unpacked, for the window's progress bar. */
	unzipping?: MemonFileUnzip | null;
}

export interface MemonFileUnzip {
	/** The zip's name. */
	name: string;
	/** 0 to 100. */
	percent: number;
}

export interface MemonFileExport {
	id: number;
	/** The zip in Files. */
	path: string;
	name: string;
	/** When it was made, so a panel opened much later does not download it. */
	at: number;
}

export interface MemonEditorState {
	path: string | null;
	content: string;
	saved: boolean;
	/** First line of the page the agent's screen shows (0-based). */
	screenLine: number;
	/**
	 * The file's text, when it changed on disk under unsaved edits. Saving
	 * would replace it, so a save is refused until the file is reloaded or
	 * overwritten on purpose.
	 */
	conflict?: string;
}

/**
 * Where a task stands. The agent proposes ("new") and the user approves;
 * a task the user adds or asks for in chat needs no approval.
 */
export type MemonTaskState =
	| "new"
	| "approved"
	| "in_progress"
	| "done"
	| "dropped";

export interface MemonTaskCheck {
	text: string;
	done: boolean;
}

/** A piece of work the user and the agent share, with its checklist. */
export interface MemonTask {
	/** Stable number, shown as #3; never reused. */
	id: number;
	title: string;
	state: MemonTaskState;
	checklist: MemonTaskCheck[];
	createdBy: "agent" | "user";
	createdAt: number;
	updatedAt: number;
	/** When it was last done or dropped. */
	finishedAt?: number;
}

/** The Tasks app: every task, kept in a `.tasks` file across chats. */
export interface MemonTasksState {
	/** Oldest first. */
	items: MemonTask[];
	/** The `.tasks` file they are kept in: ~/.tasks unless another is open. */
	path?: string;
	/** Why the file could not be read; the next change writes it again. */
	error?: string;
}

export type MemonScheduleStatus = "active" | "paused" | "draft";

/** One of the agent's scheduled prompts, as the Scheduler shows it. */
export interface MemonSchedule {
	id: string;
	name: string;
	status: MemonScheduleStatus;
	/** 5-field cron, local time. */
	scheduleExpression: string;
	prompt: string;
	/** The schedule form's hints: daily / weekly / raw, time, weekday. */
	metadata?: Record<string, unknown>;
	nextRunAt?: number;
	lastRunAt?: number;
	lastStatus?: string;
	lastError?: string;
}

/** The Scheduler app: the scheduled prompts of the agent using the computer. */
export interface MemonSchedulerState {
	agentId: string | null;
	agentName?: string;
	items: MemonSchedule[];
	loading: boolean;
	error?: string;
}

/** A skill in the Skills app, and whether the agent uses it. */
export interface MemonSkillItem {
	name: string;
	description: string;
	origin: "default" | "custom";
	readOnly: boolean;
	enabled: boolean;
}

/** The skill open in the Skills app. */
export interface MemonOpenSkill {
	name: string;
	description: string;
	body: string;
	origin: "default" | "custom";
	readOnly: boolean;
}

export interface MemonSkillsState {
	agentId: string | null;
	agentName?: string;
	items: MemonSkillItem[];
	open: MemonOpenSkill | null;
	loading: boolean;
	error?: string;
}

export interface MemonConnectionTool {
	name: string;
	description: string;
	readOnly?: boolean;
	destructive?: boolean;
}

/**
 * One provider the user can grant the agent: a Composio app, or a whole
 * server connection.
 */
export interface MemonConnectionItem {
	key: string;
	connectionId: string;
	label: string;
	connectionName: string;
	kind: "composio" | "template" | "custom";
	appId?: string;
	logo?: string;
	status: ConnectionStatus;
	granted: boolean;
	tools: MemonConnectionTool[];
	error?: string;
}

export interface MemonConnectionsState {
	agentId: string | null;
	agentName?: string;
	items: MemonConnectionItem[];
	/** The passkey is unlocked, so saved credentials can be used. */
	unlocked: boolean;
	/** The connection whose tools are shown. */
	selected: string | null;
	loading: boolean;
	error?: string;
}

export interface MemonStudioToolState {
	id: MemonStudioToolId;
	ready: boolean;
	/** The model chosen for this studio. */
	model?: string;
	/** Why the tool cannot run, e.g. no model chosen. */
	reason?: string;
	/** What the model does, for Image tools and Text tools. */
	task?: string;
	/** Voices the speech model offers. */
	voices?: string[];
}

export type MemonStudioRunStatus = "running" | "done" | "failed";

/** One studio run on the computer, by the agent. */
export interface MemonStudioRun {
	id: string;
	tool: MemonStudioToolId;
	status: MemonStudioRunStatus;
	/** The input in short: the text, prompt or file. */
	input: string;
	/** The result as text: what the agent reads. */
	text?: string;
	/** The result as the Studio stores it: audio, images, labels, answers. */
	parts: StudioContentPart[];
	model?: string;
	error?: string;
	startedAt: number;
	/** The `.studio` app it ran with, by title. */
	app?: string;
	/** Where the run is kept in Studio history. */
	conversationId?: string;
	itemId?: string;
}

/** A `.studio` file open in Studio: a tool set up for one job. */
export interface MemonStudioAppFile {
	path: string;
	title: string;
	tool: MemonStudioToolId;
	/** Its settings; the form's fields go over them. */
	settings: MemonStudioAppSettings;
}

export interface MemonStudioState {
	tools: MemonStudioToolState[];
	/** The `.studio` app the form was filled from, if any. */
	app?: MemonStudioAppFile | null;
	/** The tool whose runs the window shows; null shows them all. */
	selected: MemonStudioToolId | null;
	runs: MemonStudioRun[];
	loading: boolean;
	error?: string;
}

/** A file the Editor cannot show as text: PDF, image, media, spreadsheet. */
export interface MemonViewerState {
	path: string | null;
	kind: MemonViewerKind | null;
	size?: number;
	/**
	 * What the agent reads: extracted text for PDFs and spreadsheets, a short
	 * description for images and media. The user sees the real preview.
	 */
	text: string;
	loading: boolean;
	error?: string;
	screenLine: number;
}

export type MemonTerminalLineKind =
	| "command"
	| "stdout"
	| "stderr"
	| "system"
	/** Typed into a running command (its stdin). */
	| "input";

export interface MemonTerminalLine {
	kind: MemonTerminalLineKind;
	text: string;
	cwd?: string;
	/**
	 * Printed without a newline yet (a prompt waiting for an answer, a
	 * progress line): what comes next continues it on screen.
	 */
	partial?: boolean;
}

/** A command of the agent's that waits for the user's go-ahead. */
export interface MemonTerminalApproval {
	id: string;
	command: string;
	gate: "installs" | "deletes";
	reason: string;
	requestedAt: number;
	/** The agent's tool call is waiting on the answer. */
	agentWaiting: boolean;
	/** The Terminal tab the command runs in once approved. */
	terminalId?: string;
}

/** A Terminal tab: its own working directory and output. */
export interface MemonTerminalTab {
	id: string;
	cwd: string;
	/** The running command belongs to this tab. */
	running: boolean;
	/** The command running in it, or the last one it ran. */
	command?: string;
	/** The last command's exit code, once it finished. */
	lastExitCode?: number | null;
	/** Commands run in this tab, oldest first (the latest few). */
	recent?: string[];
}

/**
 * The Terminal: `cwd`, `lines` and `lastExitCode` are the tab in front's.
 * One command keeps running at a time, in `runningTabId`'s tab.
 */
export interface MemonTerminalState {
	cwd: string;
	lines: MemonTerminalLine[];
	/**
	 * The front tab's lines dropped before `lines` (it keeps the latest only):
	 * `lines[0]` is line `lineOffset` of its screen.
	 */
	lineOffset?: number;
	/** The front tab's screen: a new one after `clear`, so it is drawn anew. */
	screenId?: number;
	runningProcessId: string | null;
	/** The command that is running, from the moment it starts. */
	runningCommand: string | null;
	startedAt: number | null;
	/** When the running command last printed something. */
	lastOutputAt: number | null;
	lastExitCode: number | null;
	approval: MemonTerminalApproval | null;
	/** Ports of servers running in the sandbox (the Browser embeds them). */
	servers?: number[];
	tabs: MemonTerminalTab[];
	activeTabId: string;
	runningTabId: string | null;
	/** The running tab's last lines, while another tab is in front. */
	runningTabTail?: MemonTerminalLine[];
	/** Commands run before, oldest first, as the history file keeps them. */
	history?: string[];
	/** The file the history is kept in: ~/.terminal_history. */
	historyPath?: string;
}

export interface MemonAppAvailability {
	id: MemonAppId;
	enabled: boolean;
	available: boolean;
	reason?: string;
}

/** Where the agent's cursor points: a window, optionally one ref in it. */
export interface MemonCursorState {
	windowId: string | null;
	ref?: string;
	label: string;
	at: number;
}

export interface MemonStartupState {
	/** Every step, in a fixed order, with how far it is. */
	steps: Array<{
		id: MemonStartupStep;
		state: "waiting" | "running" | "done";
	}>;
}

export interface MemonMachineSnapshot {
	key: string;
	revision: number;
	/** The agent using the computer, once one has. */
	agentId?: string | null;
	driver: MemonDriver;
	status: MemonStatus;
	/**
	 * Just powered on: what it is still loading. Its desktop's files and apps
	 * show up as their steps finish.
	 */
	starting?: MemonStartupState;
	apps: MemonAppAvailability[];
	/** The built-in apps this computer has (pi code can be turned off). */
	builtInApps?: MemonBuiltinApp[];
	installedLinuxApps?: MemonLinuxApp[];
	/** Installs under way: percent done, or null while it has no measure. */
	installingLinuxApps?: Partial<Record<MemonLinuxApp, number | null>>;
	/** The Linux apps offered in the App Store. */
	availableLinuxApps?: MemonLinuxApp[];
	/** Each open Linux terminal app: its process and its screen. */
	linuxTerminals?: Partial<Record<MemonLinuxApp, MemonLinuxTerminalState>>;
	/** The hosted apps this computer has (they come with Files). */
	hostedApps?: HostedAppId[];
	/** Each open hosted app window: its file and what the agent reads of it. */
	hosted?: Partial<Record<HostedAppId, MemonHostedAppState>>;
	windows: MemonWindowState[];
	focusedWindowId: string | null;
	browser: MemonBrowserState;
	files: MemonFilesState;
	editor: MemonEditorState;
	viewer: MemonViewerState;
	tasks: MemonTasksState;
	scheduler: MemonSchedulerState;
	studio: MemonStudioState;
	skills: MemonSkillsState;
	connections: MemonConnectionsState;
	terminal: MemonTerminalState;
	/**
	 * What is in the agent's home, drawn as the desktop: Bot.md, Memory.md
	 * and everything else in it, hidden (dot) files left out.
	 */
	desktop: MemonFileEntry[];
	visual: MemonVisualState;
	/** pi code, while its window is open (absent before it is opened). */
	piCode?: MemonPiCodeState;
	/** fx, while its window is open (absent before it is opened). */
	fx?: MemonFxState;
	/** The Video app, while its window is open. */
	video?: MemonVideoState;
	/** The agent's home folder, `/agents/<agent name>` (shown as `~`). */
	home: string;
	cursor: MemonCursorState | null;
	/** User changes the agent has not read yet. */
	pendingUserChanges: string[];
	/**
	 * What is typed into the apps' fields (a new task, a studio prompt, a
	 * skill being written), by key. Held here so the user and the agent fill
	 * the same form.
	 */
	drafts: Record<string, unknown>;
	updatedAt: number;
}

/** The slim bus message; the full snapshot is pulled on demand. */
export interface MemonMachineSummary {
	key: string;
	revision: number;
	driver: MemonDriver;
	status: MemonStatus;
	focusedWindowId: string | null;
	windows: Array<Pick<MemonWindowState, "id" | "app" | "minimized">>;
	cursor: MemonCursorState | null;
	/** Whether the UI should open Runtime → Computer when this machine works. */
	showComputer: "auto" | "manual";
	updatedAt: number;
	disposed?: boolean;
}

/**
 * fx: Vercel's fx coding agent, its terminal running in the computer with
 * the chat's model. Its screen is a terminal the window streams.
 */
export interface MemonFxState {
	/** choosing: the window asks which folder to open fx in. */
	status: "choosing" | "starting" | "running" | "error";
	/** Which start this is: a view that saw another one replays from scratch. */
	instance?: number;
	/** fx is answering or running a command. */
	working: boolean;
	cwd?: string;
	error?: string;
}

/** How an MP4 export is made: the export settings of the HyperFrames player. */
export interface MemonVideoExportSettings {
	fps?: 24 | 25 | 30 | 60;
	quality?: "standard" | "high" | "max";
	size?: "native" | "720p" | "1080p" | "1440p" | "2160p";
}

/** A HyperFrames project: a folder whose index.html is a composition. */
export interface MemonVideoProject {
	path: string;
	name: string;
	width?: number;
	height?: number;
	/** Seconds. */
	duration?: number;
	/** MP4s exported from it, in its renders folder. */
	renders: string[];
}

/** The Video app: a HyperFrames project or a video file, playing. */
export interface MemonVideoState extends Partial<MemonVideoProject> {
	/** choosing: the window lists the projects to open. */
	status: "choosing" | "open";
	kind?: "project" | "video";
	renders: string[];
	/** The agent asked for an MP4: the window exports it, then reports back. */
	exportRequest?: { id: number } & MemonVideoExportSettings;
	/** The last MP4 exported here. */
	lastExport?: string;
}

/**
 * pi code: the pi coding agent, running in the computer with the chat's
 * model. Its screen is a terminal the window streams, not snapshot fields.
 */
export interface MemonPiCodeState {
	/**
	 * idle: nothing runs yet, only the agent's request waits. choosing: the
	 * user opened pi code; it starts in the folder they pick.
	 */
	status: "idle" | "choosing" | "starting" | "running" | "error";
	/** pi is busy: a model turn, a tool, a ! command or compaction. */
	working: boolean;
	cwd?: string;
	/** provider/model its next turn uses. */
	model?: string;
	thinkingLevel?: string;
	/** Share of the model's context window in use, 0–100. */
	contextPercent?: number;
	sessionName?: string;
	error?: string;
	/** What pi does right now, e.g. "running bash", while it works. */
	activity?: string;
	/**
	 * Which start of pi this is. pi starts again on /resume and in another
	 * folder, sometimes faster than a view sees "starting": a view attaches
	 * again whenever it changes.
	 */
	instance?: number;
	/** pi's conversation, oldest first, the latest entries only. */
	transcript?: MemonPiCodeEntry[];
	/** Entries before the transcript that are left out. */
	earlier?: number;
	/** Messages waiting for pi's next turn, in order. */
	queued?: MemonPiCodeQueued[];
	/** The agent asks to use pi code; the user answers in the window. */
	approval?: MemonPiCodeApproval;
}

/** One entry of pi's conversation, as the agent and the panel read it. */
export interface MemonPiCodeEntry {
	kind: "user" | "assistant" | "tool" | "bash" | "summary" | "error";
	text: string;
	/** A tool's name. */
	name?: string;
	/** A tool or ! command that failed. */
	failed?: boolean;
}

export interface MemonPiCodeQueued {
	mode: "steer" | "followUp";
	text: string;
}

/** A folder pi saved sessions in, as the folder picker lists it. */
export interface MemonPiCodeFolder {
	path: string;
	/** When pi last wrote to a session there (ms). */
	lastUsed: number;
	/** Sessions saved there. */
	sessions: number;
	/** The latest of them, to continue. */
	latest: {
		file: string;
		/** Its name, else its first prompt. */
		title?: string;
	};
}

/** The folders in a folder, for the folder picker to go through. */
export interface MemonPiCodeBrowse {
	dir: string;
	/** Its parent; none at the top. */
	parent?: string;
	folders: Array<{ name: string; path: string }>;
	/** Its files' names: shown so the folder is known, not to be picked. */
	files: string[];
}

/** The agent waits for the user to let it hand work to pi code. */
export interface MemonPiCodeApproval {
	id: string;
	/** The work the agent would give pi. */
	task: string;
	requestedAt: number;
}

/** The Visualize window: one visual, kept as an OpenUI Lang file. */
export interface MemonVisualState {
	/** Its file; null before anything is shown. */
	path: string | null;
	title: string;
	/** OpenUI Lang, as the file holds it. */
	source: string;
	theme: "shadcn" | "wireframe" | "glass";
	/** First source line on the agent's screen. */
	screenLine: number;
	error?: string;
}
