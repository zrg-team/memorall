import type { KernelHandle } from "unkernel/web";
import {
	isLinuxAppEnabled,
	isLinuxLaunchApp,
	isLinuxTerminalApp,
	isLinuxX11App,
	type LinuxApp,
	type LinuxGraphicalApp,
	type LinuxLaunchApp,
	type LinuxTerminalApp,
	type LinuxX11App,
} from "@/services/sandbox-container/linux-apps";
import type { SandboxOperationPayloadMap } from "@/services/sandbox-container/types";
import {
	type AlpineApp,
	alpineAppSize,
	installAlpineTools,
} from "./sandbox-alpine";
import {
	type DebianApp,
	isDebianApp,
	SandboxDebianApps,
} from "./sandbox-debian";
import type { SandboxProcesses } from "./sandbox-processes";
import { fitLinuxDisplay } from "./sandbox-display";

const APP_PACKAGES: Partial<Record<LinuxLaunchApp, readonly AlpineApp[]>> = {
	bun: ["bun"],
	htop: ["htop"],
	go: ["go"],
	bash: ["bash"],
	lua: ["lua"],
	php: ["php"],
	ruby: ["ruby"],
	cpp: ["cpp"],
	rust: ["cpp", "rust"],
	typescript: ["typescript"],
	java: ["java"],
	postgres: ["postgres"],
	mariadb: ["mariadb"],
	valkey: ["valkey"],
	docker: ["docker"],
};
const TERMINAL_COMMANDS: Partial<Record<LinuxTerminalApp, string>> = {
	htop: "exec htop",
	node: "exec node -i",
	bun: "bun --version && exec sh -i",
	python: "exec python3 -i",
	git: "git --version && exec sh -i",
	go: "go version && exec sh -i",
	bash: "exec bash -i",
	lua: "exec lua5.4 -i",
	php: "exec php85 -a",
	ruby: "ruby --version && exec sh -i",
	cpp: "gcc --version && g++ --version && exec sh -i",
	rust: "rustc --version && cargo --version && exec sh -i",
	typescript: "tsc --version && exec sh -i",
	java: "java -version && javac -version && exec sh -i",
	sqlite: "exec sqlite3",
	postgres: "exec sh /mnt/memorall/postgres.sh",
	mariadb: "exec sh /mnt/memorall/mariadb.sh",
	valkey: "exec sh /mnt/memorall/valkey.sh",
	docker: "exec sh /mnt/memorall/docker.sh",
};
const DEBIAN_COMMANDS = {
	mc: "mc",
	nvim: "nvim",
	tmux: "tmux new-session -A -s memonos",
	galculator: "dbus-run-session -- galculator",
	l3afpad: "dbus-run-session -- l3afpad",
	xpaint: "xpaint",
	thunar: "dbus-run-session -- thunar .",
} as const satisfies Record<DebianApp, string>;

/** Progress over steps of known sizes, as a fraction of the whole. */
class StepProgress {
	private weights: number[] = [];
	private done: number[] = [];

	/** Starts measuring: one weight per step. */
	plan(weights: number[]): void {
		this.weights = weights;
		this.done = weights.map(() => 0);
	}

	step(index: number): (fraction: number) => void {
		return (fraction) => {
			if (index < this.done.length)
				this.done[index] = Math.max(this.done[index], fraction);
		};
	}

	/** null until the work is planned, or when it has no measure. */
	get value(): number | null {
		const total = this.weights.reduce((sum, weight) => sum + weight, 0);
		if (!total) return null;
		return (
			this.weights.reduce(
				(sum, weight, index) => sum + weight * this.done[index],
				0,
			) / total
		);
	}
}

export class SandboxLinuxApps {
	private readonly installed = new Set<AlpineApp>();
	private readonly installs = new Map<LinuxApp, StepProgress>();
	private pending: Promise<unknown> = Promise.resolve();
	private readonly openApps = new Map<LinuxLaunchApp, string>();
	private readonly debian: SandboxDebianApps;
	private desktopId?: string;
	private activeApp?: LinuxGraphicalApp;

	constructor(
		private readonly vm: KernelHandle,
		private readonly processes: SandboxProcesses,
	) {
		this.debian = new SandboxDebianApps(vm);
	}

	private enqueue<T>(action: () => Promise<T>): Promise<T> {
		const result = this.pending.catch(() => undefined).then(action);
		this.pending = result;
		return result;
	}

	private async prepareApp(
		app: LinuxLaunchApp,
		signal: AbortSignal,
		progress?: StepProgress,
	) {
		const groups: AlpineApp[] = [
			...(isLinuxX11App(app) ? (["x11"] as const) : []),
			...(APP_PACKAGES[app] ?? []),
		].filter((group) => !this.installed.has(group));
		progress?.plan([
			...groups.map(alpineAppSize),
			...(isDebianApp(app) ? [this.debian.pendingSize(app)] : []),
		]);
		for (const [index, group] of groups.entries())
			await this.install(group, signal, progress?.step(index));
		if (isDebianApp(app))
			await this.debian.install(app, signal, progress?.step(groups.length));
	}

	private async install(
		group: AlpineApp,
		signal: AbortSignal,
		onProgress?: (fraction: number) => void,
	) {
		signal.throwIfAborted();
		if (!this.installed.has(group)) {
			await installAlpineTools(this.vm, group, signal, onProgress);
			this.installed.add(group);
		}
		onProgress?.(1);
		signal.throwIfAborted();
	}

	/**
	 * How far the app's install has come, 0 to 1. null while it waits for
	 * another install, or when its work has no measure; undefined when the
	 * app is not being installed.
	 */
	installProgress(app: LinuxApp): number | null | undefined {
		return this.installs.get(app)?.value;
	}

	installApp(app: LinuxApp, signal: AbortSignal) {
		if (!isLinuxLaunchApp(app) || !isLinuxAppEnabled(app))
			throw new Error("This Linux app is unavailable.");
		const progress = new StepProgress();
		this.installs.set(app, progress);
		return this.enqueue(async () => {
			await this.prepareApp(app, signal, progress);
		}).finally(() => {
			if (this.installs.get(app) === progress) this.installs.delete(app);
		});
	}

	open(
		{
			app,
			cwd,
			cols,
			rows,
			display,
		}: SandboxOperationPayloadMap["linuxApps.open"],
		signal: AbortSignal,
	) {
		if (!isLinuxLaunchApp(app) || !isLinuxAppEnabled(app))
			throw new Error("This Linux app is unavailable.");
		return this.enqueue(async () => {
			signal.throwIfAborted();
			const windowed = isLinuxX11App(app);
			const debian = isDebianApp(app);
			const existing = this.openApps.get(app);
			if (existing && this.processes.isRunning(existing)) {
				if (windowed) await this.raiseWindow(app, existing, signal);
				return { commandId: existing };
			}
			await this.prepareApp(app, signal);
			if (
				display &&
				(windowed || app === "glimmer") &&
				!this.vm.display?.mode &&
				Number.isFinite(display.width) &&
				Number.isFinite(display.height) &&
				display.width > 0 &&
				display.height > 0
			)
				this.vm.updateDisplaySize(fitLinuxDisplay(display));
			if (windowed) await this.startDesktop(signal);
			if (app === "glimmer" && this.vm.display?.mode)
				throw new Error(
					"Close other Linux graphical apps before starting Glimmer.",
				);
			const command = debian
				? `exec sh /mnt/memorall/debian-root.sh run ${DEBIAN_COMMANDS[app]}`
				: windowed
					? `exec sh /mnt/memorall/open-app.sh ${app}`
					: app === "glimmer"
						? "exec glimmer"
						: TERMINAL_COMMANDS[app];
			if (!command)
				throw new Error("No Linux command is configured for this app.");
			const interactive = isLinuxTerminalApp(app);
			try {
				const result = await this.processes.start(
					{
						command,
						cwd,
						env: interactive ? { TERM: "xterm-256color" } : undefined,
						waitTimeoutMs: 500,
					},
					signal,
					{
						// Debian apps chroot, and Docker starts its daemon: both as root,
						// then drop to the guest's user.
						user: debian || app === "docker" ? "root" : undefined,
						stopGracefully: true,
						keepRecentOutput: interactive,
						size: cols && rows ? { cols, rows } : undefined,
					},
				);
				if (result.completed)
					throw new Error(
						result.stderr ||
							result.stdout ||
							"The Linux app exited during startup.",
					);
				const { commandId } = result;
				this.openApps.set(app, commandId);
				void this.processes
					.waitForExit(commandId)
					.then(() =>
						this.enqueue(async () => {
							if (this.openApps.get(app) === commandId) {
								this.openApps.delete(app);
								if (this.activeApp === app) this.activeApp = undefined;
							}
							await this.stopIdleDesktop();
						}),
					)
					.catch(() => undefined);
				if (windowed) await this.raiseWindow(app, commandId, signal);
				if (app === "glimmer") this.activeApp = app;
				return { commandId };
			} catch (error) {
				await this.closeApp(app);
				await this.stopIdleDesktop();
				throw error;
			}
		});
	}

	isActive(app: LinuxGraphicalApp): boolean {
		const id = this.openApps.get(app);
		return app === this.activeApp && !!id && this.processes.isRunning(id);
	}

	close(app: LinuxLaunchApp) {
		return this.enqueue(async () => {
			await this.closeApp(app);
			await this.stopIdleDesktop();
		});
	}

	private async closeApp(app: LinuxLaunchApp) {
		const id = this.openApps.get(app);
		this.openApps.delete(app);
		if (this.activeApp === app) this.activeApp = undefined;
		if (id) await this.processes.stopApplication(id);
	}

	resizeTerminal(commandId: string, cols: number, rows: number) {
		if (
			[...this.openApps].some(
				([app, id]) => id === commandId && isLinuxTerminalApp(app),
			)
		)
			this.processes.resize(commandId, cols, rows);
	}

	private async raiseWindow(
		app: LinuxX11App,
		commandId: string,
		signal: AbortSignal,
	) {
		if (this.activeApp === app) return;
		this.activeApp = undefined;
		this.vm.evdev?.releaseAll();
		const deadline = Date.now() + 120_000;
		while (Date.now() < deadline) {
			const result = await this.vm.exec(
				"sh",
				["/mnt/memorall/open-app.sh", "focus", app],
				{ signal: AbortSignal.any([signal, AbortSignal.timeout(5_000)]) },
			);
			if (result.exitCode === 0) {
				this.activeApp = app;
				return;
			}
			const output = await this.processes.read(
				{ commandId, waitTimeoutMs: 0 },
				signal,
			);
			if (output.completed)
				throw new Error(
					output.stderr ||
						output.stdout.slice(-4000) ||
						"The Linux app window closed before opening.",
				);
			await new Promise((resolve) => setTimeout(resolve, 250));
		}
		const output = await this.processes.read(
			{ commandId, waitTimeoutMs: 0 },
			signal,
		);
		const detail = (output.stderr || output.stdout).trim().slice(-1600);
		throw new Error(
			`The Linux app window did not open in time.${detail ? `\n${detail}` : ""}`,
		);
	}

	private async startDesktop(signal: AbortSignal) {
		if (this.desktopId && this.processes.isRunning(this.desktopId)) return;
		if (this.vm.display?.mode)
			throw new Error(
				"Close the current Linux display app before launching another graphical app.",
			);
		const { commandId } = await this.processes.start(
			{
				command: "exec sh /mnt/memorall/desktop.sh",
				waitTimeoutMs: 0,
			},
			signal,
			{ user: "root", stopGracefully: true },
		);
		this.desktopId = commandId;
		try {
			const deadline = Date.now() + 25_000;
			while (Date.now() < deadline) {
				const ready = await this.vm.exec(
					"test",
					["-f", "/run/memorall-desktop-ready"],
					{ signal },
				);
				if (ready.exitCode === 0 && this.vm.display?.mode) return;
				const output = await this.processes.read(
					{ commandId, waitTimeoutMs: 0 },
					signal,
				);
				if (output.completed)
					throw new Error(
						output.stderr ||
							output.stdout.slice(-4000) ||
							"The Linux display exited during startup.",
					);
				await new Promise((resolve) => setTimeout(resolve, 200));
			}
			throw new Error("The Linux display did not become ready.");
		} catch (error) {
			await this.stopIdleDesktop();
			throw error;
		}
	}

	private async stopIdleDesktop() {
		if ([...this.openApps.keys()].some(isLinuxX11App) || !this.desktopId)
			return;
		const id = this.desktopId;
		this.desktopId = undefined;
		await this.processes.stopApplication(id);
	}
}
