import {
	AppWindow,
	Camera,
	Crop,
	FileText,
	Hand,
	Loader2,
	Maximize,
	Maximize2,
	MessageSquare,
	MessageSquarePlus,
	Minimize,
	Minimize2,
	Monitor,
	PanelLeftClose,
	Pause,
	Play,
	Power,
} from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Button } from "@/main/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/main/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger } from "@/main/components/ui/tabs";
import { useMediaQuery } from "@/main/hooks/use-viewport";
import type { HostedAppFrameHandle } from "@/main/modules/files/components/HostedAppFrame";
import { useMemonMachineStore } from "@/main/stores/memon-machine";
import { useShellLayoutStore } from "@/main/stores/shell-layout";
import { useWorkspaceModeStore } from "@/main/stores/workspace-mode";
import { platform } from "@/platform/current";
import { isZipFileName } from "@/services/filesystem/folder-zip";
import { isHostedAppId } from "@/services/memon/apps/hosted/catalog";
import {
	MEMON_BUILTIN_APPS,
	MEMON_LINUX_APPS,
	isMemonLinuxApp,
	MEMON_TASKS_FILE_NAME,
	type MemonWindowApp,
	memonDisplayPath,
	memonOpensAsApp,
} from "@/services/memon/constants";
import { serializeScreen } from "@/services/memon/screen-serializer";
import type {
	MemonFileEntry,
	MemonMachineSnapshot,
	MemonStatus,
	MemonWindowState,
} from "@/services/memon/types";
import {
	isLinuxGraphicalApp,
	isLinuxTerminalApp,
} from "@/services/sandbox-container/linux-apps";
import { logError } from "@/utils/logger";
import { askInChat, memonWindowTarget } from "./ask-in-chat";
import { type CaptureCrop, captureComputerScreen } from "./capture-screen";
import {
	addContextMenuActions,
	fileMenuActions,
	pasteMenuAction,
} from "./context-menu-actions";
import { downloadFromComputer } from "./download";
import { MemonConfigPanel } from "./MemonConfigPanel";
import type { MemonDockLauncher } from "./dock-layout";
import { MemonAgentCursor, MemonUserCursor } from "./MemonAgentCursor";
import { MemonCaptureOverlay } from "./MemonCaptureOverlay";
import { MemonDesktopIcons } from "./MemonDesktopIcons";
import { MemonDock } from "./MemonDock";
import { MemonWindowErrorBoundary } from "./MemonWindowErrorBoundary";
import { MemonStartupProgress } from "./MemonStartupProgress";
import { MemonLogo, MemonWindowFrame } from "./MemonWindowFrame";
import { useDeleteConfirm } from "./use-delete-confirm";
import { useMemonExportDownloads } from "./use-export-downloads";
import { useMemonAskMenu } from "./use-memon-ask-menu";
import { AppStoreWindow } from "./windows/AppStoreWindow";
import { BrowserWindow } from "./windows/BrowserWindow";
import { EditorWindow } from "./windows/EditorWindow";
import { FilesWindow } from "./windows/FilesWindow";
import { FxWindow } from "./windows/FxWindow";
import { HostedAppWindow } from "./windows/HostedAppWindow";
import { KitWindow } from "./windows/KitWindow";
import { LinuxGraphicalWindow } from "./windows/LinuxGraphicalWindow";
import { LinuxTerminalWindow } from "./windows/LinuxTerminalWindow";
import { PiCodeWindow } from "./windows/PiCodeWindow";
import { TerminalWindow } from "./windows/TerminalWindow";
import { VideoWindow } from "./windows/VideoWindow";
import { ViewerWindow } from "./windows/ViewerWindow";
import { VisualizeWindow } from "./windows/VisualizeWindow";

const COMPACT_WIDTH = 600;
/** Where the app shell stacks chat and the right panel instead. */
const NARROW_SHELL_QUERY = "(max-width: 640px)";
const HEADER_ICON_BUTTON =
	"h-8 w-8 rounded-md text-muted-foreground hover:text-foreground";

/** Blue while the bot drives, orange while the user does, neutral otherwise. */
type StatusTone = "memon" | "you" | "idle";

const statusTone = (status: MemonStatus, userDriving: boolean): StatusTone =>
	userDriving || status === "waiting-for-user"
		? "you"
		: status === "working"
			? "memon"
			: "idle";

const STATUS_TONES: Record<
	StatusTone,
	{ pill: string; dot: string; ping: boolean }
> = {
	memon: {
		pill: "border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300",
		dot: "bg-blue-500",
		ping: true,
	},
	you: {
		pill: "border-orange-400 bg-orange-400 text-orange-950",
		dot: "bg-orange-950",
		ping: false,
	},
	idle: {
		pill: "border-border bg-muted/60 text-muted-foreground",
		dot: "bg-muted-foreground/70",
		ping: false,
	},
};

const StatusPill: React.FC<{
	tone: StatusTone;
	label: string;
	/** A spinner in place of the dot: the computer is still starting. */
	busy?: boolean;
}> = ({ tone, label, busy }) => {
	const style = STATUS_TONES[tone];
	return (
		<span
			role="status"
			className={cn(
				"inline-flex h-8 shrink-0 items-center gap-2 rounded-full border pl-2.5 pr-3 text-[13px] font-semibold",
				style.pill,
			)}
		>
			{busy ? (
				<Loader2 size={12} className="shrink-0 animate-spin" />
			) : (
				<span className="relative flex h-2.5 w-2.5">
					{style.ping ? (
						<span
							className={cn(
								"absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:animate-none",
								style.dot,
							)}
						/>
					) : null}
					<span
						className={cn("relative h-2.5 w-2.5 rounded-full", style.dot)}
					/>
				</span>
			)}
			{label}
		</span>
	);
};

/** Header buttons: one colored primary action per state, the rest quiet. */
const QUIET_BUTTON = "h-8 rounded-md text-[13px]";
const SEGMENT =
	"h-7 rounded-[4px] px-3 py-0 text-[13px] data-[state=active]:bg-background data-[state=active]:shadow-sm dark:data-[state=active]:bg-white/[0.12]";
const YOU_BUTTON =
	"h-8 rounded-md border-transparent bg-orange-400 text-[13px] font-semibold text-orange-950 hover:bg-orange-300 hover:text-orange-950";
const MEMON_BUTTON =
	"h-8 rounded-md border-transparent bg-blue-600 text-[13px] font-semibold text-white hover:bg-blue-500 hover:text-white";

const windowTitle = (
	snapshot: MemonMachineSnapshot,
	window: MemonWindowState,
	t: (key: string, values?: Record<string, unknown>) => string,
): string => {
	const app = window.app;
	if (isMemonLinuxApp(app)) return MEMON_LINUX_APPS[app];
	if (isHostedAppId(app)) {
		const file = snapshot.hosted?.[app]?.path?.split("/").pop();
		return file
			? `${t(`memonComputer.apps.${app}`)} · ${file}`
			: t(`memonComputer.apps.${app}`);
	}
	switch (app) {
		case "browser": {
			const tab = snapshot.browser.tabs.find(
				(candidate) => candidate.id === snapshot.browser.activeTabId,
			);
			return tab?.title || tab?.url || t("memonComputer.apps.browser");
		}
		case "files":
			return `${t("memonComputer.apps.files")} · ${memonDisplayPath(snapshot.files.cwd, snapshot.home)}`;
		case "editor":
			return `${t("memonComputer.apps.editor")} · ${snapshot.editor.path?.split("/").pop() ?? ""}${snapshot.editor.saved ? "" : " •"}`;
		case "viewer":
			return `${t("memonComputer.apps.viewer")} · ${snapshot.viewer.path?.split("/").pop() ?? ""}`;
		case "tasks": {
			const open = snapshot.tasks.items.filter(
				(task) => task.state !== "done" && task.state !== "dropped",
			).length;
			const file = snapshot.tasks.path?.split("/").pop();
			return `${t("memonComputer.apps.tasks")}${file && file !== MEMON_TASKS_FILE_NAME ? ` · ${file}` : ""} · ${t("memonComputer.tasksOpen", { count: open })}`;
		}
		case "scheduler":
			return `${t("memonComputer.apps.scheduler")} · ${snapshot.scheduler.agentName ?? ""}`;
		case "studio":
			return t("memonComputer.apps.studio");
		case "skills":
			return t("memonComputer.apps.skills");
		case "connections":
			return t("memonComputer.apps.connections");
		case "terminal":
			return `${t("memonComputer.apps.terminal")} · ${memonDisplayPath(snapshot.terminal.cwd, snapshot.home)}`;
		case "appStore":
			return t(`memonComputer.apps.${app}`);
		case "visualize":
			return snapshot.visual.path
				? `${t("memonComputer.apps.visualize")} · ${snapshot.visual.title}`
				: t("memonComputer.apps.visualize");
		case "pi":
			return snapshot.piCode?.cwd
				? `${t("memonComputer.apps.pi")} · ${memonDisplayPath(snapshot.piCode.cwd, snapshot.home)}`
				: t("memonComputer.apps.pi");
		case "fx":
			return snapshot.fx?.cwd
				? `${t("memonComputer.apps.fx")} · ${memonDisplayPath(snapshot.fx.cwd, snapshot.home)}`
				: t("memonComputer.apps.fx");
		case "video":
			return snapshot.video?.path
				? `${t("memonComputer.apps.video")} · ${snapshot.video.name ?? memonDisplayPath(snapshot.video.path, snapshot.home)}`
				: t("memonComputer.apps.video");
	}
};

/**
 * Whether the element is narrower than `limit`. A boolean, not the width: the
 * panel renders only when it crosses the limit, not on every pixel of a
 * resize or a maximize transition.
 */
const useNarrowerThan = (
	ref: React.RefObject<HTMLElement | null>,
	limit: number,
): boolean => {
	const [narrow, setNarrow] = React.useState(false);
	React.useLayoutEffect(() => {
		const element = ref.current;
		if (!element) return;
		const observer = new ResizeObserver(([entry]) => {
			const width = entry.contentRect.width;
			setNarrow(width > 0 && width < limit);
		});
		observer.observe(element);
		return () => observer.disconnect();
	}, [ref, limit]);
	return narrow;
};

/** One empty list, so a machine without servers does not re-render its browser. */
const NO_SERVERS: NonNullable<MemonMachineSnapshot["terminal"]["servers"]> = [];

/**
 * The MemonOS Bot computer: the agent's windows, drawn from the same snapshot
 * its screen text is built from. Any input here goes to the machine as the
 * user; input while the agent is acting takes the computer over first.
 */
export const MemonComputerPanel = React.memo<{
	machineKey: string | null;
	/** Shown while there is no computer, e.g. a way to start one. */
	emptyState?: React.ReactNode;
}>(function MemonComputerPanel({ machineKey, emptyState }) {
	const { t } = useTranslation("common");
	const snapshot = useMemonMachineStore((state) =>
		machineKey ? state.snapshots[machineKey] : undefined,
	);
	const watch = useMemonMachineStore((state) => state.watch);
	const send = useMemonMachineStore((state) => state.send);
	const error = useMemonMachineStore((state) => state.error);
	const clearError = useMemonMachineStore((state) => state.clearError);
	const [view, setView] = React.useState<"desktop" | "text">("desktop");
	const [settingsOpen, setSettingsOpen] = React.useState(false);
	const openSettings = React.useCallback(() => setSettingsOpen(true), []);
	const desktopRef = React.useRef<HTMLDivElement>(null);
	// Desktop plus dock: where the user's own cursor is drawn.
	const areaRef = React.useRef<HTMLDivElement>(null);
	// Open hosted app windows, by window, so an app saves before its window closes.
	const hostedFrames = React.useRef(new Map<string, HostedAppFrameHandle>());
	const hostedFrameRefs = React.useRef(
		new Map<string, (handle: HostedAppFrameHandle | null) => void>(),
	);
	const hostedFrameRef = (windowId: string) => {
		let ref = hostedFrameRefs.current.get(windowId);
		if (!ref) {
			ref = (handle) => {
				if (handle) hostedFrames.current.set(windowId, handle);
				else hostedFrames.current.delete(windowId);
			};
			hostedFrameRefs.current.set(windowId, ref);
		}
		return ref;
	};
	const [capturing, setCapturing] = React.useState(false);
	const [captureError, setCaptureError] = React.useState<string | null>(null);
	const [captureMode, setCaptureMode] = React.useState<
		"window" | "area" | null
	>(null);
	const cancelCapture = React.useCallback(() => setCaptureMode(null), []);
	const compact = useNarrowerThan(desktopRef, COMPACT_WIDTH);
	const askMenu = useMemonAskMenu(snapshot, desktopRef);
	useMemonExportDownloads(snapshot?.files.exported);
	const { confirmDelete, dialog: deleteDialog } = useDeleteConfirm((paths) => {
		if (snapshot) void send("files.delete", { key: snapshot.key, paths });
	});
	// Maximized: the computer takes the whole right panel, its tab bar and
	// page header too; chat stays beside it.
	const maximized = useShellLayoutStore((state) => state.rightPanelMaximized);
	const narrowShell = useMediaQuery(NARROW_SHELL_QUERY);
	// Full screen: the panel covers the page, and the page fills the screen
	// when the browser allows it. The page goes full screen, not the panel, so
	// menus and dialogs drawn at the end of the page still show.
	const [fullscreen, setFullscreen] = React.useState(false);
	// A computer that shuts down leaves full screen with it.
	const running = Boolean(machineKey && snapshot);
	React.useEffect(() => {
		if (!running) setFullscreen(false);
		// Its page gets its header back when the computer goes, or this panel.
		if (!running) useShellLayoutStore.getState().setRightPanelMaximized(false);
		return () => useShellLayoutStore.getState().setRightPanelMaximized(false);
	}, [running]);
	React.useEffect(() => {
		if (!fullscreen) return;
		// Esc, or the browser's own control, leaves full screen.
		const onChange = () => {
			if (!document.fullscreenElement) setFullscreen(false);
		};
		document.addEventListener("fullscreenchange", onChange);
		return () => {
			document.removeEventListener("fullscreenchange", onChange);
			if (document.fullscreenElement) {
				void document.exitFullscreen().catch(() => undefined);
			}
		};
	}, [fullscreen]);
	const toggleFullscreen = () => {
		if (fullscreen) {
			setFullscreen(false);
			return;
		}
		setFullscreen(true);
		// Asked from the click itself: browsers only allow it from a gesture.
		if (document.fullscreenEnabled && !document.fullscreenElement) {
			void document.documentElement.requestFullscreen().catch(() => undefined);
		}
	};

	// Full screen covers the chat column: a panel beside the computer shows
	// the chat's messages and input instead (ChatPage renders them into it),
	// so the user watches the computer and chats at once.
	const [chatOpen, setChatOpen] = React.useState(false);
	const showChat = fullscreen && chatOpen;
	React.useEffect(() => {
		if (!showChat) return;
		// ChatPage draws the thread; it must be there, under the cover.
		const layout = useShellLayoutStore.getState();
		if (layout.chatShellCollapsed) layout.setChatShellCollapsed(false);
		useWorkspaceModeStore.getState().setMode("chat");
	}, [showChat]);
	const chatSlotRef = React.useCallback((element: HTMLElement | null) => {
		useShellLayoutStore.getState().setChatThreadSlot(element);
	}, []);

	// The machine's snapshot is kept current only while this shows it.
	React.useEffect(
		() => (machineKey ? watch(machineKey) : undefined),
		[machineKey, watch],
	);

	// Stable while the files they act on are, so the desktop icons (sorted on
	// every render) render only when the desktop changes.
	const snapshotKey = snapshot?.key;
	const hasClipboard = Boolean(snapshot?.files.clipboard);
	const openDesktopEntry = React.useCallback(
		(path: string) => {
			if (snapshotKey) void send("files.open", { key: snapshotKey, path });
		},
		[send, snapshotKey],
	);
	const desktopEntryMenu = React.useCallback(
		(entry: MemonFileEntry) =>
			fileMenuActions({
				t,
				paths: [entry.path],
				folder: entry.type === "dir" ? entry.path : undefined,
				canPaste: hasClipboard,
				open: () => openDesktopEntry(entry.path),
				edit:
					entry.type === "file" && memonOpensAsApp(entry.path) && snapshotKey
						? () =>
								void send("files.edit", { key: snapshotKey, path: entry.path })
						: undefined,
				toClipboard: (mode, paths) => {
					if (snapshotKey)
						void send("files.clipboard", { key: snapshotKey, mode, paths });
				},
				paste: (to) => {
					if (snapshotKey) void send("files.paste", { key: snapshotKey, to });
				},
				remove: confirmDelete,
				unzip:
					entry.type === "file" && isZipFileName(entry.name) && snapshotKey
						? () =>
								void send("files.unzip", { key: snapshotKey, path: entry.path })
						: undefined,
				download: () =>
					void downloadFromComputer([
						{ path: entry.path, type: entry.type },
					]).catch((error) =>
						logError(`[MEMON] Could not download ${entry.path}:`, error),
					),
			}),
		[t, hasClipboard, openDesktopEntry, send, snapshotKey, confirmDelete],
	);
	const deleteDesktopEntry = React.useCallback(
		(path: string) => confirmDelete([path]),
		[confirmDelete],
	);
	// Built only for the Screen text view, and once per snapshot there.
	const screenText = React.useMemo(
		() => (view === "text" && snapshot ? serializeScreen(snapshot) : ""),
		[view, snapshot],
	);

	if (!machineKey || !snapshot) {
		if (emptyState) return <>{emptyState}</>;
		return (
			<div className="flex h-full items-center justify-center p-4">
				<div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border/70 p-6 text-center text-sm text-muted-foreground">
					<Monitor size={20} />
					<p>{t("memonComputer.empty")}</p>
				</div>
			</div>
		);
	}

	const key = snapshot.key;
	const userDriving = snapshot.driver === "user";
	const agentActive =
		snapshot.status === "working" || snapshot.status === "paused";
	const tone = statusTone(snapshot.status, userDriving);
	// Just powered on: files and apps are still arriving. Said where an
	// emptier desktop would otherwise pass for the whole one.
	const starting = snapshot.starting;
	const focused = snapshot.windows.find(
		(window) => window.id === snapshot.focusedWindowId && !window.minimized,
	);
	const visibleWindows = snapshot.windows.filter(
		(window) => !window.minimized && (!compact || window === focused),
	);
	const enabledApps = snapshot.apps.filter((app) => app.enabled);
	// The agent's apps, then the built-in ones.
	const launchers: MemonDockLauncher[] = [
		...enabledApps.map(({ id, available, reason }) => ({
			id,
			available,
			reason,
		})),
		// Spreadsheet, Documents, Presentation, Whiteboard, PDF: with Files.
		...(snapshot.hostedApps ?? []).map((id) => ({ id, available: true })),
		...(snapshot.builtInApps ?? MEMON_BUILTIN_APPS).map((id) => ({
			id,
			available: true,
		})),
	];

	const renderBody = (window: MemonWindowState) => {
		const app = window.app;
		if (isLinuxGraphicalApp(app))
			return (
				<LinuxGraphicalWindow
					app={app}
					cwd={snapshot.home}
					focused={window.id === snapshot.focusedWindowId}
				/>
			);
		if (isLinuxTerminalApp(app))
			return (
				<LinuxTerminalWindow
					app={app}
					machineKey={key}
					state={snapshot.linuxTerminals?.[app]}
					send={send}
				/>
			);
		if (isHostedAppId(app)) {
			return (
				<HostedAppWindow
					ref={hostedFrameRef(window.id)}
					app={app}
					machineKey={key}
					state={snapshot.hosted?.[app]}
					home={snapshot.home}
					send={send}
					agentId={snapshot.agentId}
				/>
			);
		}
		switch (app) {
			case "browser":
				return (
					<BrowserWindow
						machineKey={key}
						home={snapshot.home}
						browser={snapshot.browser}
						servers={snapshot.terminal.servers ?? NO_SERVERS}
						send={send}
					/>
				);
			case "files":
				return (
					<FilesWindow
						machineKey={key}
						files={snapshot.files}
						home={snapshot.home}
						send={send}
					/>
				);
			case "editor":
				return (
					<EditorWindow machineKey={key} editor={snapshot.editor} send={send} />
				);
			case "viewer":
				return <ViewerWindow viewer={snapshot.viewer} />;
			case "tasks":
			case "scheduler":
			case "studio":
			case "skills":
			case "connections":
				return (
					<KitWindow
						app={app}
						machineKey={key}
						snapshot={snapshot}
						send={send}
					/>
				);
			case "visualize":
				return (
					<VisualizeWindow
						machineKey={key}
						visual={snapshot.visual}
						home={snapshot.home}
						send={send}
					/>
				);
			case "terminal":
				return (
					<TerminalWindow
						machineKey={key}
						terminal={snapshot.terminal}
						home={snapshot.home}
						send={send}
						onOpenSettings={openSettings}
					/>
				);
			case "appStore":
				return (
					<AppStoreWindow
						machineKey={key}
						installed={snapshot.installedLinuxApps ?? []}
						available={snapshot.availableLinuxApps ?? []}
						installing={snapshot.installingLinuxApps ?? {}}
						showFx={snapshot.builtInApps?.includes("fx") ?? false}
						send={send}
					/>
				);
			case "pi":
				return (
					<PiCodeWindow
						machineKey={key}
						state={snapshot.piCode}
						home={snapshot.home}
						focused={window.id === snapshot.focusedWindowId}
						send={send}
					/>
				);
			case "fx":
				return (
					<FxWindow
						machineKey={key}
						state={snapshot.fx}
						home={snapshot.home}
						focused={window.id === snapshot.focusedWindowId}
						send={send}
					/>
				);
			case "video":
				return (
					<VideoWindow
						machineKey={key}
						state={snapshot.video}
						home={snapshot.home}
						send={send}
					/>
				);
		}
	};

	const openApp = (app: MemonWindowApp) => {
		const existing = snapshot.windows.find((window) => window.app === app);
		if (
			existing &&
			!existing.minimized &&
			existing.id === snapshot.focusedWindowId
		) {
			void send("window.minimize", { key, windowId: existing.id });
		} else if (existing) {
			void send("window.focus", { key, windowId: existing.id });
		} else {
			void send("window.open", { key, app });
		}
	};

	/**
	 * A picture of the desktop, one window, or an area of the desktop,
	 * attached to the chat composer.
	 */
	const sendScreenshot = async (crop?: CaptureCrop, front?: string) => {
		const desktop = desktopRef.current;
		if (!desktop || capturing) return;
		setCaptureMode(null);
		setCapturing(true);
		try {
			const ref = await captureComputerScreen(desktop, crop, front);
			useShellLayoutStore.getState().setChatShellCollapsed(false);
			useWorkspaceModeStore.getState().sendDocumentRefsToChat([ref]);
		} catch (reason) {
			logError("[MEMON] Screenshot failed:", reason);
			setCaptureError(
				reason instanceof Error ? reason.message : String(reason),
			);
		} finally {
			setCapturing(false);
		}
	};

	return (
		<div
			className={cn(
				"flex h-full min-h-0 flex-col",
				fullscreen && "fixed inset-0 z-50 h-auto bg-background",
			)}
		>
			<div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b bg-background px-3 py-2">
				<div className="flex min-w-0 items-center gap-2.5">
					{fullscreen ? (
						<Button
							type="button"
							variant="ghost"
							size="icon"
							className={HEADER_ICON_BUTTON}
							aria-pressed={chatOpen}
							aria-label={
								chatOpen
									? t("memonComputer.hideChat")
									: t("memonComputer.showChat")
							}
							title={
								chatOpen
									? t("memonComputer.hideChat")
									: t("memonComputer.showChat")
							}
							onClick={() => setChatOpen((open) => !open)}
						>
							{chatOpen ? (
								<PanelLeftClose size={15} />
							) : (
								<MessageSquare size={15} />
							)}
						</Button>
					) : null}
					<MemonLogo size={26} />
					<span className="text-sm font-semibold tracking-tight">
						{t("memonComputer.title")}
					</span>
					<StatusPill
						tone={tone}
						busy={Boolean(starting) && tone === "idle"}
						label={
							starting && tone === "idle"
								? t("memonComputer.starting")
								: t(`memonComputer.status.${snapshot.status}`)
						}
					/>
				</div>
				<div className="ml-auto flex flex-wrap items-center gap-2">
					<Tabs
						value={view}
						onValueChange={(value) => {
							setCaptureMode(null);
							setView(value as "desktop" | "text");
						}}
					>
						{/* Same 32px height as the buttons beside it; segments fill it exactly. */}
						<TabsList className="h-8 gap-0.5 rounded-md p-0.5">
							<TabsTrigger value="desktop" className={SEGMENT}>
								{t("memonComputer.desktopView")}
							</TabsTrigger>
							<TabsTrigger value="text" className={SEGMENT}>
								{t("memonComputer.screenTextView")}
							</TabsTrigger>
						</TabsList>
					</Tabs>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								type="button"
								variant="outline"
								size="sm"
								className={QUIET_BUTTON}
								disabled={capturing}
							>
								{capturing ? (
									<Loader2 size={13} className="animate-spin" />
								) : (
									<MessageSquarePlus size={13} />
								)}
								{t("memonComputer.sendToChat")}
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							<DropdownMenuItem onSelect={() => void sendScreenshot()}>
								<Camera size={14} />
								{t("memonComputer.sendScreenshot")}
							</DropdownMenuItem>
							<DropdownMenuItem
								disabled={view !== "desktop"}
								onSelect={() => setCaptureMode("window")}
							>
								<AppWindow size={14} />
								{t("memonComputer.sendWindowShot")}
							</DropdownMenuItem>
							<DropdownMenuItem
								disabled={view !== "desktop"}
								onSelect={() => setCaptureMode("area")}
							>
								<Crop size={14} />
								{t("memonComputer.sendAreaShot")}
							</DropdownMenuItem>
							<DropdownMenuItem
								onSelect={() =>
									askInChat(
										{
											kind: "text",
											source: t("memonComputer.screenTextView"),
											text: serializeScreen(snapshot),
										},
										t,
									)
								}
							>
								<FileText size={14} />
								{t("memonComputer.sendScreenText")}
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
					<span aria-hidden="true" className="mx-0.5 h-5 w-px bg-border" />
					{userDriving ? (
						<Button
							type="button"
							variant="outline"
							size="sm"
							className={MEMON_BUTTON}
							onClick={() => void send("control.resume", { key })}
						>
							<Play size={13} />
							{t("sandboxPanel.managedBrowserResume")}
						</Button>
					) : agentActive ? (
						<>
							<Button
								type="button"
								variant="outline"
								size="sm"
								className={
									snapshot.status === "paused" ? MEMON_BUTTON : QUIET_BUTTON
								}
								onClick={() =>
									void send(
										snapshot.status === "paused"
											? "control.resume"
											: "control.pause",
										{ key },
									)
								}
							>
								{snapshot.status === "paused" ? (
									<Play size={13} />
								) : (
									<Pause size={13} />
								)}
								{snapshot.status === "paused"
									? t("memonComputer.resume")
									: t("memonComputer.pause")}
							</Button>
							<Button
								type="button"
								variant="outline"
								size="sm"
								className={
									snapshot.status === "paused" ? QUIET_BUTTON : YOU_BUTTON
								}
								onClick={() => void send("control.takeover", { key })}
							>
								<Hand size={13} />
								{t("sandboxPanel.managedBrowserTakeover")}
							</Button>
						</>
					) : null}
					{snapshot.status !== "working" ? (
						<Button
							type="button"
							variant="ghost"
							size="sm"
							className="h-8 rounded-md text-[13px] text-muted-foreground hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400"
							onClick={() => void send("machine.stop", { key })}
						>
							<Power size={13} />
							{t("memonComputer.shutDown")}
						</Button>
					) : null}
					<span aria-hidden="true" className="mx-0.5 h-5 w-px bg-border" />
					<div className="flex items-center gap-0.5">
						{!narrowShell && !fullscreen ? (
							<Button
								type="button"
								variant="ghost"
								size="icon"
								className={HEADER_ICON_BUTTON}
								aria-pressed={maximized}
								aria-label={
									maximized
										? t("memonComputer.restorePanel")
										: t("memonComputer.maximizePanel")
								}
								title={
									maximized
										? t("memonComputer.restorePanel")
										: t("memonComputer.maximizePanel")
								}
								onClick={() =>
									useShellLayoutStore
										.getState()
										.setRightPanelMaximized(!maximized)
								}
							>
								{maximized ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
							</Button>
						) : null}
						<Button
							type="button"
							variant="ghost"
							size="icon"
							className={HEADER_ICON_BUTTON}
							aria-pressed={fullscreen}
							aria-label={
								fullscreen
									? t("memonComputer.exitFullscreen")
									: t("memonComputer.fullscreen")
							}
							title={
								fullscreen
									? t("memonComputer.exitFullscreen")
									: t("memonComputer.fullscreen")
							}
							onClick={toggleFullscreen}
						>
							{fullscreen ? <Minimize size={15} /> : <Maximize size={15} />}
						</Button>
					</div>
				</div>
			</div>

			{captureError ? (
				<button
					type="button"
					onClick={() => setCaptureError(null)}
					className="border-b border-red-600/20 bg-red-600/5 px-4 py-1.5 text-left text-xs text-red-700 dark:text-red-300"
				>
					{t("memonComputer.screenshotFailed", { error: captureError })}
				</button>
			) : null}
			{error ? (
				<button
					type="button"
					onClick={clearError}
					className="border-b border-red-600/20 bg-red-600/5 px-4 py-1.5 text-left text-xs text-red-700 dark:text-red-300"
				>
					{error}
				</button>
			) : null}

			<div className="flex min-h-0 flex-1">
				{showChat ? (
					<aside
						ref={chatSlotRef}
						aria-label={t("memonComputer.chatPanel")}
						className="flex w-[min(26rem,40vw)] min-w-72 shrink-0 flex-col border-r bg-background"
					/>
				) : null}
				<div
					ref={areaRef}
					className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden"
				>
					{/* biome-ignore lint/a11y/noStaticElementInteractions: right-click asks about what is under the pointer; every window's content stays reachable without it. */}
					<div
						ref={desktopRef}
						onContextMenu={(event) => {
							// Empty desktop: paste into the home it shows.
							if (
								event.target === event.currentTarget &&
								snapshot.files.clipboard
							) {
								addContextMenuActions(event, [
									pasteMenuAction(
										t,
										() => void send("files.paste", { key, to: snapshot.home }),
									),
								]);
							}
							askMenu.onContextMenu(event);
						}}
						// `isolate`: windows stack by an ever-growing z (one more per focus),
						// so keep it inside the desktop. Left in the page's stacking, a
						// window past z 50 covers the menus its own buttons open.
						className="relative isolate min-h-0 flex-1 overflow-hidden bg-muted/30 bg-[image:radial-gradient(hsl(var(--foreground)/0.07)_1px,transparent_1px)] [background-size:22px_22px]"
					>
						{view === "text" ? (
							<pre className="absolute inset-0 overflow-auto whitespace-pre-wrap break-words bg-background px-5 py-4 font-mono text-xs leading-relaxed text-foreground/90">
								{screenText}
							</pre>
						) : (
							<>
								<MemonDesktopIcons
									entries={snapshot.desktop}
									apps={snapshot.builtInApps?.filter(isMemonLinuxApp)}
									onOpenApp={(app) => void send("window.open", { key, app })}
									onOpen={openDesktopEntry}
									menuActions={desktopEntryMenu}
									onDelete={deleteDesktopEntry}
								/>
								{starting ? <MemonStartupProgress startup={starting} /> : null}
								{visibleWindows.map((window) => (
									<MemonWindowFrame
										key={window.id}
										window={window}
										title={windowTitle(snapshot, window, t)}
										focused={window.id === snapshot.focusedWindowId}
										userDriving={userDriving}
										compact={compact}
										desktopRef={desktopRef}
										onFocus={() => {
											if (window.id !== snapshot.focusedWindowId) {
												void send("window.focus", { key, windowId: window.id });
											}
										}}
										onMinimize={() =>
											void send("window.minimize", { key, windowId: window.id })
										}
										onMaximize={() =>
											void send("window.maximize", { key, windowId: window.id })
										}
										onClose={() => {
											// The computer quits a Linux app as its window closes.
											// A hosted app saves what it still holds first.
											void (
												hostedFrames.current.get(window.id)?.requestClose() ??
												Promise.resolve()
											).then(() =>
												send("window.close", { key, windowId: window.id }),
											);
										}}
										onMove={(rect) =>
											send("window.move", { key, windowId: window.id, rect })
										}
										onAsk={
											memonWindowTarget(snapshot, window)
												? () => {
														const target = memonWindowTarget(snapshot, window);
														if (target) askInChat(target, t);
													}
												: undefined
										}
									>
										<MemonWindowErrorBoundary
											key={window.id}
											labels={{
												failed: t("memonComputer.windowFailed"),
												retry: t("memonComputer.windowRetry"),
											}}
										>
											{renderBody(window)}
										</MemonWindowErrorBoundary>
									</MemonWindowFrame>
								))}
								<MemonAgentCursor
									cursor={snapshot.cursor}
									visible={snapshot.status === "working"}
									desktopRef={desktopRef}
									revision={snapshot.revision}
								/>
								{captureMode ? (
									<MemonCaptureOverlay
										mode={captureMode}
										desktopRef={desktopRef}
										labels={{
											window: t("memonComputer.captureWindowHint"),
											area: t("memonComputer.captureAreaHint"),
										}}
										onWindow={(element) => {
											// The desktop drawn with this window in front, cut to
											// the window: drawing a window alone misplaces it.
											const desktop = desktopRef.current;
											const id = element.getAttribute("data-memon-window");
											if (!desktop || !id) return;
											const box = desktop.getBoundingClientRect();
											const rect = element.getBoundingClientRect();
											void sendScreenshot(
												{
													x: rect.left - box.left,
													y: rect.top - box.top,
													width: rect.width,
													height: rect.height,
												},
												`[data-memon-window="${id}"]`,
											);
										}}
										onArea={(crop) => void sendScreenshot(crop)}
										onCancel={cancelCapture}
									/>
								) : null}
							</>
						)}
						{askMenu.menu}
						{userDriving ? (
							<div className="absolute bottom-4 left-1/2 z-[9100] flex max-w-[calc(100%-1.5rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-orange-400/80 bg-background/95 py-1.5 pl-3.5 pr-1.5 text-[13px] text-foreground shadow-xl shadow-black/15 backdrop-blur">
								<span className="relative flex h-2.5 w-2.5 shrink-0">
									<span className="absolute inset-0 animate-ping rounded-full bg-orange-400 opacity-60 motion-reduce:animate-none" />
									<span className="relative h-2.5 w-2.5 rounded-full bg-orange-400" />
								</span>
								<span className="truncate">
									{snapshot.browser.wallTabId
										? t("memonComputer.wall.pill")
										: t("memonComputer.userDriving")}
								</span>
								<button
									type="button"
									onClick={() =>
										void send(
											// Stopped on a wall: Done checks the page is through.
											snapshot.browser.wallTabId
												? "browser.recheckWall"
												: "control.resume",
											{ key },
										)
									}
									className="shrink-0 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
								>
									{snapshot.browser.wallTabId
										? t("memonComputer.wall.done")
										: t("sandboxPanel.managedBrowserResume")}
								</button>
							</div>
						) : null}
					</div>

					<MemonDock
						label={t("memonComputer.title")}
						launchers={launchers}
						windows={snapshot.windows}
						focusedWindowId={snapshot.focusedWindowId}
						compact={compact}
						piWorking={snapshot.piCode?.working}
						piAttention={Boolean(snapshot.piCode?.approval)}
						fxWorking={snapshot.fx?.working}
						onOpen={openApp}
						tray={
							platform.sandboxRuntime ? (
								<MemonConfigPanel
									runtime={platform.sandboxRuntime}
									open={settingsOpen}
									onOpenChange={setSettingsOpen}
									compact={compact}
								/>
							) : null
						}
					/>
					<MemonUserCursor
						areaRef={areaRef}
						enabled={view === "desktop" && !captureMode}
						label={t("memonComputer.you")}
					/>
				</div>
			</div>
			{deleteDialog}
		</div>
	);
});
