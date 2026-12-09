import { LINUX_APPS } from "@/services/sandbox-container/linux-apps";
import {
	englishKitText,
	type MemonKitApp,
	type MemonViewNode,
} from "../app-kit/types";
import { isMemonLinuxApp, type MemonLinuxApp } from "../constants";

type Group = (typeof LINUX_APPS)[MemonLinuxApp]["group"] | "system";

/** The window's sections, in its order, with their English names. */
const GROUPS: Array<[Group, string]> = [
	["runtimes", "Programming languages"],
	["browsers", "Browsers"],
	["tools", "Developer tools"],
	["agents", "AI"],
	["linux", "Linux"],
	["desktop", "Desktop"],
	["servers", "Servers"],
	["games", "Games"],
	["system", "System"],
];

/** Apps the computer has without installing, listed with the Linux ones. */
const BUILT_IN = {
	terminal: { title: "Terminal", group: "system" },
	fx: { title: "fx", group: "agents" },
} as const;

type StoreApp = MemonLinuxApp | keyof typeof BUILT_IN;

const titleOf = (app: StoreApp): string =>
	isMemonLinuxApp(app) ? LINUX_APPS[app].title : BUILT_IN[app].title;

/**
 * The App Store: the Linux apps the computer offers, by section. The agent
 * installs and opens them with the same buttons the user clicks.
 */
export const appStoreApp: MemonKitApp = {
	refPrefix: "a",

	view(snapshot, t = englishKitText) {
		const installed = new Set(snapshot.installedLinuxApps ?? []);
		const installing = snapshot.installingLinuxApps ?? {};
		const apps: Array<{ app: StoreApp; group: Group }> = [
			...(snapshot.availableLinuxApps ?? []).map((app) => ({
				app,
				group: LINUX_APPS[app].group as Group,
			})),
			{ app: "terminal", group: BUILT_IN.terminal.group },
			...(snapshot.builtInApps?.includes("fx")
				? [{ app: "fx" as const, group: BUILT_IN.fx.group }]
				: []),
		];
		const nodes: MemonViewNode[] = [];
		for (const [group, english] of GROUPS) {
			const inGroup = apps.filter((entry) => entry.group === group);
			if (!inGroup.length) continue;
			nodes.push({
				type: "heading",
				text: t(`appStore.groups.${group}`, english),
			});
			for (const { app } of inGroup) {
				const title = titleOf(app);
				const linux = isMemonLinuxApp(app);
				if (linux && app in installing) {
					const percent = installing[app];
					nodes.push({
						type: "item",
						id: app,
						title,
						badges: [
							{
								text:
									typeof percent === "number"
										? t(
												"appStore.installingPercent",
												"installing {{percent}}%",
												{ percent },
											)
										: t("appStore.installing", "installing"),
								tone: "info",
							},
						],
					});
					continue;
				}
				const ready = !linux || installed.has(app);
				nodes.push({
					type: "item",
					id: app,
					title,
					badges: linux && ready ? [t("appStore.installed", "installed")] : [],
					children: [
						ready
							? {
									type: "button",
									id: `open:${app}`,
									label: t("appStore.open", "Open"),
									icon: "open",
								}
							: {
									type: "button",
									id: `install:${app}`,
									label: t("appStore.install", "Install"),
									icon: "upload",
								},
					],
				});
			}
		}
		return nodes;
	},

	async act(machine, id) {
		const separator = id.indexOf(":");
		const verb = id.slice(0, separator);
		const app = id.slice(separator + 1) as StoreApp;
		if (verb === "install" && isMemonLinuxApp(app)) {
			await machine.installLinuxApp(app);
			return `Installed ${titleOf(app)}. Its Open button opens it.`;
		}
		if (verb === "open") {
			const window = machine.openWindow(app);
			return `Opened ${titleOf(app)} in ${window.id}.`;
		}
		throw new Error(`The App Store has no control ${id}.`);
	},
};
