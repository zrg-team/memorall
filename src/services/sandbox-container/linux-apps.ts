// Keep disabled IDs recognizable for existing shortcuts and app requests.
export const LINUX_APPS = {
	dillo: { title: "Dillo", mode: "x11", group: "browsers", disabled: true },
	firefox: { title: "Firefox", mode: "x11", group: "browsers", disabled: true },
	chromium: {
		title: "Chromium",
		mode: "x11",
		group: "browsers",
		disabled: true,
	},
	ladybird: {
		title: "Ladybird",
		mode: "x11",
		group: "browsers",
		disabled: true,
	},
	docker: { title: "Docker", mode: "service", group: "linux", disabled: true },
	claudeCode: {
		title: "Claude Code",
		mode: "terminal",
		group: "agents",
		disabled: true,
	},
	glimmer: { title: "Glimmer", mode: "framebuffer", group: "games" },
	htop: { title: "htop", mode: "terminal", group: "linux" },
	node: { title: "Node.js", mode: "terminal", group: "runtimes" },
	bun: { title: "Bun", mode: "terminal", group: "runtimes" },
	python: { title: "Python", mode: "terminal", group: "runtimes" },
	git: { title: "Git", mode: "terminal", group: "tools" },
	go: { title: "Go", mode: "terminal", group: "runtimes" },
	bash: { title: "Bash", mode: "terminal", group: "runtimes" },
	lua: { title: "Lua", mode: "terminal", group: "runtimes" },
	php: { title: "PHP", mode: "terminal", group: "runtimes" },
	ruby: { title: "Ruby", mode: "terminal", group: "runtimes" },
	cpp: { title: "C / C++", mode: "terminal", group: "runtimes" },
	rust: { title: "Rust", mode: "terminal", group: "runtimes" },
	typescript: { title: "TypeScript", mode: "terminal", group: "runtimes" },
	java: { title: "Java", mode: "terminal", group: "runtimes" },
	mc: { title: "Midnight Commander", mode: "terminal", group: "linux" },
	nvim: { title: "Neovim", mode: "terminal", group: "tools" },
	tmux: { title: "tmux", mode: "terminal", group: "tools" },
	sqlite: { title: "SQLite", mode: "terminal", group: "servers" },
	postgres: { title: "PostgreSQL", mode: "terminal", group: "servers" },
	mariadb: { title: "MariaDB (MySQL)", mode: "terminal", group: "servers" },
	valkey: { title: "Valkey", mode: "terminal", group: "servers" },
	galculator: { title: "Galculator", mode: "x11", group: "desktop" },
	l3afpad: { title: "l3afpad", mode: "x11", group: "desktop" },
	xpaint: { title: "XPaint", mode: "x11", group: "desktop" },
	thunar: { title: "Thunar", mode: "x11", group: "desktop" },
} as const;

export type LinuxApp = keyof typeof LINUX_APPS;
type Mode = (typeof LINUX_APPS)[LinuxApp]["mode"];
type AppsWithMode<M extends Mode> = {
	[App in LinuxApp]: (typeof LINUX_APPS)[App]["mode"] extends M ? App : never;
}[LinuxApp];

export type LinuxX11App = AppsWithMode<"x11">;
export type LinuxGraphicalApp = AppsWithMode<"x11" | "framebuffer">;
export type LinuxTerminalApp = AppsWithMode<"terminal">;
export type LinuxLaunchApp = LinuxGraphicalApp | LinuxTerminalApp;

export const isLinuxApp = (app: string): app is LinuxApp =>
	Object.hasOwn(LINUX_APPS, app);
export const isLinuxAppEnabled = (app: LinuxApp): boolean =>
	!("disabled" in LINUX_APPS[app]);
export const isLinuxLaunchApp = (app: string): app is LinuxLaunchApp =>
	isLinuxApp(app) && LINUX_APPS[app].mode !== "service";
export const isLinuxX11App = (app: string): app is LinuxX11App =>
	isLinuxApp(app) && LINUX_APPS[app].mode === "x11";
export const isLinuxGraphicalApp = (app: string): app is LinuxGraphicalApp =>
	isLinuxApp(app) &&
	(LINUX_APPS[app].mode === "x11" || LINUX_APPS[app].mode === "framebuffer");
export const isLinuxTerminalApp = (app: string): app is LinuxTerminalApp =>
	isLinuxApp(app) && LINUX_APPS[app].mode === "terminal";

export function linuxAppValues<T>(
	values: Record<Mode, T>,
): Record<LinuxApp, T> {
	return Object.fromEntries(
		Object.entries(LINUX_APPS).map(([app, { mode }]) => [app, values[mode]]),
	) as Record<LinuxApp, T>;
}
