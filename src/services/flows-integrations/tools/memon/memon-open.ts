import type {
	Tool,
	ToolFactory,
} from "@memorall/agent-harness-flows/interfaces/engine/tool";
import { toolRegistry } from "@memorall/agent-harness-flows/registries/tool-registry";
import z from "zod";
import { MEMON_OPEN_TOOL } from "@/services/memon/constants";
import {
	isLinuxApp,
	LINUX_APPS,
	type LinuxApp,
} from "@/services/sandbox-container/linux-apps";
import { runMemonTool } from "./memon-tool-utils";

/** A Linux app by its id ("node") or its title ("Node.js"). */
const linuxAppNamed = (name: string): LinuxApp | undefined => {
	const given = name.trim();
	if (isLinuxApp(given)) return given;
	const wanted = given.toLowerCase();
	if (isLinuxApp(wanted)) return wanted;
	return (Object.keys(LINUX_APPS) as LinuxApp[]).find(
		(app) => LINUX_APPS[app].title.toLowerCase() === wanted,
	);
};

const schema = z
	.object({
		app: z
			.string()
			.describe(
				'The app to open or bring to the front: "browser", "files", "editor", "terminal", "tasks", "visualize", "video", "appStore" (installs Linux apps), or an installed Linux app by name, such as "node", "bun", "python", "rust", "postgres". A Linux terminal app runs while its window is open; memon_act types into it by its l ref.',
			),
		url: z
			.string()
			.optional()
			.describe(
				"Browser: the page to open. Plain words search DuckDuckGo instead.",
			),
		newTab: z
			.boolean()
			.optional()
			.describe("Browser: open in a new tab and keep the current page."),
		embedded: z
			.boolean()
			.optional()
			.describe(
				"Browser: a local address a Terminal server listens on (http://localhost:PORT) opens embedded; any other opens in a real browser tab, where the user's own servers are. true or false forces one.",
			),
		path: z
			.string()
			.optional()
			.describe(
				'Files: the folder to show (default "/"), or a file to open in its app: a .terminal launcher or a shell script (.sh, .bash) runs in a new Terminal tab, a .studio app opens Studio set up, a .tasks file opens in Tasks. Editor: the file to open as text (a launcher or studio app too, to read or change it without running it); a missing file starts empty and is created on save. Visualize: the .openui file to open. Video: a HyperFrames project folder (or its index.html) or a video file to play.',
			),
		exportMp4: z
			.boolean()
			.optional()
			.describe(
				"Video: also export the project to MP4 in the Video window and wait for it; the file is saved as {project}/renders/{name}.mp4.",
			),
	})
	.describe("Open an app on the computer, a page in the Browser, or a file.");

type Input = z.infer<typeof schema>;

export const createMemonOpenTool: ToolFactory<Input> = (): Tool<Input> => ({
	name: MEMON_OPEN_TOOL,
	description:
		"Open an app on the computer and return the screen. Browser opens a url (or a search) and waits for the page to finish drawing itself; Files shows a folder; Editor opens a file; Terminal brings up the shell; Video plays a HyperFrames project or a video file, and with exportMp4 renders the project to an MP4.",
	schema,
	execute: (input, context) =>
		runMemonTool(
			MEMON_OPEN_TOOL,
			context,
			input.app === "browser"
				? `Opening ${input.url ?? "the browser"}`
				: `Opening ${input.path ?? input.app}`,
			() => ({}),
			async (machine) => {
				switch (input.app) {
					case "browser":
						if (input.url) {
							await machine.openUrl(input.url, {
								newTab: input.newTab,
								embedded: input.embedded,
							});
							return `Opened ${input.url}.`;
						}
						machine.openWindow("browser");
						return "Brought the Browser to the front.";
					case "files": {
						const path = input.path ?? "/";
						if (await machine.isFolder(path)) {
							await machine.openFolder(path);
							return `Opened ${path} in Files.`;
						}
						await machine.openFile(path);
						return `Opened ${path}.`;
					}
					case "editor":
						if (!input.path)
							throw new Error("Give the path of the file to open.");
						await machine.openFile(input.path, { create: true, asText: true });
						return `Opened ${input.path}.`;
					case "terminal":
						machine.openWindow("terminal");
						return "Brought the Terminal to the front.";
					case "tasks":
						machine.openWindow("tasks");
						return "Brought Tasks to the front.";
					case "visualize":
						if (input.path) {
							await machine.openVisual(input.path);
							return `Opened ${input.path} in Visualize.`;
						}
						machine.openWindow("visualize");
						return "Brought Visualize to the front.";
					case "video": {
						if (!input.path) {
							machine.openWindow("video");
							return "Brought Video to the front.";
						}
						await machine.openVideo(input.path);
						if (!input.exportMp4) return `Opened ${input.path} in Video.`;
						const { path } = await machine.exportVideo();
						return `Exported ${input.path} to ${path}.`;
					}
					default: {
						if (/^app ?store$/i.test(input.app)) {
							machine.openWindow("appStore");
							return "Brought the App Store to the front.";
						}
						const app = linuxAppNamed(input.app);
						if (!app) {
							const installed = machine.snapshot().installedLinuxApps ?? [];
							throw new Error(
								`There is no app "${input.app}". Open browser, files, editor, terminal, tasks, visualize, video, appStore${installed.length ? `, or an installed Linux app: ${installed.join(", ")}` : ""}.`,
							);
						}
						const window = machine.openWindow(app);
						return `Opened ${LINUX_APPS[app].title} in ${window.id}.`;
					}
				}
			},
		),
});

toolRegistry.register(MEMON_OPEN_TOOL, createMemonOpenTool);

declare global {
	interface ToolTypeRegistry {
		[MEMON_OPEN_TOOL]: { input: Input; services: void };
	}
}
