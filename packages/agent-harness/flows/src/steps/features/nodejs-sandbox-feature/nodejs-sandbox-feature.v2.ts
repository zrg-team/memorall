import { defineStep, bindStep } from "../../../interfaces/engine/step.js";
import type {
	BoundStep,
	StepFactoryFromSpec,
	StepSpecFromDefinition,
	StepFactoryContext,
} from "../../../interfaces/engine/step.js";
import type { ChatCompletionMessageParam } from "../../../interfaces/engine/messages.js";
import type { AllServices } from "../../../interfaces/services/services.js";
import { GraphBase, type GraphTool } from "../../../graph/graph.base.js";
import { stepRegistry } from "../../../registries/step-registry.js";
import { logError } from "../../../logging/logger.js";
import {
	getSandboxToolsForProfile,
	SANDBOX_WEB_APP_TOOLS,
	type SandboxToolName,
	type SandboxToolProfile,
} from "../../../tools/agent-sandbox/profiles.js";
import {
	getFlowRuntimeVars,
	getRuntimeGraphId,
} from "../../../context/runtime-context.js";
import {
	ARTIFACT_FEATURE_SYSTEM_PROMPT,
	ARTIFACT_FEATURE_TOOLS,
} from "../artifact-feature.js";

const STEP_NAME = "nodejs-sandbox-feature" as const;

// Keep the persisted identifier while exposing browser-oriented names to new code.
export const BROWSER_SANDBOX_FEATURE_NAME = STEP_NAME;
export const NODEJS_SANDBOX_FEATURE_NAME = BROWSER_SANDBOX_FEATURE_NAME;

export interface NodejsSandboxFeatureInput {
	messages: ChatCompletionMessageParam[];
	tools: GraphTool[];
}

export interface NodejsSandboxFeatureOutput {
	tools?: GraphTool[];
	messages?: ChatCompletionMessageParam[];
}

export interface NodejsSandboxFeatureConfig {
	profile?: SandboxToolProfile;
	/** Tools provided by another surface; keep the remaining feature tools. */
	excludedTools?: readonly SandboxToolName[];
}

export type NodejsSandboxFeatureServices =
	| Pick<AllServices, "sandboxRuntime">
	| undefined;

export const BROWSER_SANDBOX_FEATURE_DESCRIPTION =
	"Run code, commands, npm packages, and web previews in a reusable isolated sandbox session.";
export const NODEJS_SANDBOX_FEATURE_DESCRIPTION =
	BROWSER_SANDBOX_FEATURE_DESCRIPTION;

/** Python as the sandbox reports it in `capabilities.extensions.python`. */
export interface SandboxPythonCapability {
	runtime?: "native";
	/** Importable besides the standard library, by pip name; nothing else can be installed. */
	packages: readonly string[];
	/** The same packages described for the agent: what to import, and what for. */
	summary?: string;
	/** How to use them here, one tip each (no window, so charts go to files…). */
	notes?: readonly string[];
}

const strings = (value: unknown): string[] =>
	Array.isArray(value)
		? value.filter(
				(item): item is string => typeof item === "string" && !!item.trim(),
			)
		: [];

/** The sandbox's Python, when it reports one. */
export const readSandboxPython = (
	extensions: Record<string, unknown> | undefined,
): SandboxPythonCapability | undefined => {
	const python = extensions?.python;
	if (!python || typeof python !== "object") return undefined;
	const { packages, summary, notes, runtime } = python as {
		runtime?: unknown;
		packages?: unknown;
		summary?: unknown;
		notes?: unknown;
	};
	return {
		...(runtime === "native" ? { runtime: "native" as const } : {}),
		packages: strings(packages),
		...(typeof summary === "string" && summary.trim()
			? { summary: summary.trim() }
			: {}),
		...(strings(notes).length ? { notes: strings(notes) } : {}),
	};
};

const pythonGuidance = ({
	runtime,
	packages,
	summary,
	notes = [],
}: SandboxPythonCapability): string => {
	const listed = summary ?? packages.join(", ");
	const extras = listed
		? `the standard library plus ${listed}`
		: "the standard library only";
	return [
		runtime === "native"
			? "- Python runs inside the Linux VM. Use py for system Python and a virtual environment with pip for project dependencies."
			: `- Python: run \`py file.py\` or \`py -c "..."\` as a command. It is Pyodide in the browser with ${extras}; importing them loads them, and pip cannot install anything else. Use it when Python is asked for or suits the task.`,
		...notes.map((note) => `- ${note}`),
	].join("\n");
};

/**
 * A command the sandbox has installed, as it reports them in
 * `capabilities.extensions.commands` (ffmpeg, magick…).
 */
export interface SandboxInstalledCommand {
	/** The names it runs by, its own first. */
	names: readonly string[];
	summary?: string;
	/** How to use it here, one tip each. */
	notes?: readonly string[];
}

/** The commands the sandbox reports as installed; empty when it reports none. */
export const readSandboxCommands = (
	extensions: Record<string, unknown> | undefined,
): SandboxInstalledCommand[] => {
	const commands = extensions?.commands;
	if (!Array.isArray(commands)) return [];
	return commands.flatMap((command) => {
		if (!command || typeof command !== "object") return [];
		const { names, summary, notes } = command as {
			names?: unknown;
			summary?: unknown;
			notes?: unknown;
		};
		if (!strings(names).length) return [];
		return [
			{
				names: strings(names),
				...(typeof summary === "string" && summary.trim()
					? { summary: summary.trim() }
					: {}),
				...(strings(notes).length ? { notes: strings(notes) } : {}),
			},
		];
	});
};

/**
 * The sandbox's own notes on how its runtime works, one each, as it reports
 * them in `capabilities.extensions.notes`: limits a provider has that others
 * may not.
 */
export const readSandboxNotes = (
	extensions: Record<string, unknown> | undefined,
): string[] => strings(extensions?.notes);

const commandsGuidance = (
	commands: readonly SandboxInstalledCommand[],
	native = false,
): string =>
	[
		native
			? "- Available Linux commands (installed on first use when necessary):"
			: "- Installed by default, run as commands (never install them, with npm, pip, apt or anything else):",
		...commands.flatMap(({ names, summary, notes = [] }) => [
			`  - ${names.map((name) => `\`${name}\``).join(", ")}${summary ? `: ${summary}.` : ""}`,
			...notes.map((note) => `    ${note}`),
		]),
	].join("\n");

export const buildBrowserSandboxPrompt = (
	tools: readonly string[],
	python?: SandboxPythonCapability,
	commands: readonly SandboxInstalledCommand[] = [],
	notes: readonly string[] = [],
	runtime = "almostnode",
): string => {
	const linux = runtime === "unkernel";
	const desktop = runtime.startsWith("qemu-");
	const runtimeNote = linux
		? "- The runtime is an Alpine Linux guest in the browser. Run shell commands and use the mounted workspace for files."
		: desktop
			? "- The runtime is an Ubuntu Linux VM with real shell commands and native Node.js. Tools install on first use and persist. Persistent REPL and snapshots are unavailable."
			: "- The runtime is AlmostNode in the browser, not OS Node.js. Browser-compatible JavaScript, TypeScript, npm packages, and common Node shims are supported; native addons and OS process assumptions are not.";
	return tools.length === 0
		? ""
		: `# SANDBOX
Use the active sandbox when code must be executed, packages tested, commands run, or a web app previewed.

Available sandbox tools: ${tools.join(", ")}.

${runtimeNote}${python ? `\n${pythonGuidance(python)}` : ""}${commands.length ? `\n${commandsGuidance(commands, desktop)}` : ""}${notes.map((note) => `\n- ${note}`).join("")}
${[
	tools.includes("sandbox_run") &&
		"- Use the existing fs_read, fs_write, fs_edit, fs_ls, fs_glob, fs_grep, fs_mkdir, and fs_remove tools for workspace files. The harness synchronizes those files with the sandbox.",
	tools.includes("sandbox_run") &&
		(linux
			? "- Use sandbox_run with operation command for Linux shell commands. Its code, file, and repl operations use native Node.js when available."
			: desktop
				? "- Use sandbox_run for code, workspace files, and shell commands."
				: "- Use sandbox_run for code, workspace files, commands, and REPL evaluation."),
	tools.includes("sandbox_process") &&
		"- For a running command, continue with sandbox_process read and its returned nextCursor; never invent or alter opaque IDs and cursors. Output, logs, and response bodies are bounded; continue reads when output is truncated or the process is still running.",
	tools.includes("sandbox_packages") &&
		"- Use sandbox_packages only when a dependency is required.",
	tools.includes("sandbox_preview") &&
		(linux
			? "- Use sandbox_preview with operation request and the guest server's port to make HTTP requests. Open the returned renderUrl when a preview is started."
			: desktop
				? "- Use sandbox_preview for server lifecycle and HTTP requests. Open the returned preview URL with render_artifact to view a web page; never construct a localhost URL."
				: "- Use sandbox_preview for web server lifecycle. Use request for APIs and render for visible web pages. Always use the returned preview URL or render result; never construct localhost URLs. After changing files used by a running preview, call sandbox_preview with restart before checking the result."),
	tools.includes("sandbox_inspect") &&
		"- Use sandbox_inspect for status and diagnostics. Reset only when session state must be discarded.",
	tools.includes("sandbox_snapshot") &&
		"- Use sandbox_snapshot to capture or restore sandbox state. Use the snapshot ID returned by capture.",
]
	.filter(Boolean)
	.join("\n")}`;
};

export const BROWSER_SANDBOX_FEATURE_SYSTEM_PROMPT = buildBrowserSandboxPrompt(
	SANDBOX_WEB_APP_TOOLS,
);
export const NODEJS_SANDBOX_FEATURE_SYSTEM_PROMPT =
	BROWSER_SANDBOX_FEATURE_SYSTEM_PROMPT;

export const BROWSER_SANDBOX_FEATURE_TOOLS = [
	...SANDBOX_WEB_APP_TOOLS,
	...ARTIFACT_FEATURE_TOOLS,
] as const;
export const NODEJS_SANDBOX_FEATURE_TOOLS = BROWSER_SANDBOX_FEATURE_TOOLS;

const definition = defineStep<
	NodejsSandboxFeatureInput,
	NodejsSandboxFeatureOutput,
	NodejsSandboxFeatureServices,
	NodejsSandboxFeatureConfig
>({
	name: STEP_NAME,
	execute: async ({ input, services, config, runConfig }) => {
		try {
			const profile = config?.profile ?? "web_app";
			const excludedTools = new Set(config?.excludedTools ?? []);
			const requestedTools = getSandboxToolsForProfile(profile).filter(
				(tool) => !excludedTools.has(tool),
			);
			const runtimeVars = getFlowRuntimeVars(runConfig);
			const sessionKey = getRuntimeGraphId(runtimeVars);
			const capabilities =
				requestedTools.length > 0 && services?.sandboxRuntime
					? await services.sandboxRuntime.getCapabilities({
							operationId: "browser-sandbox-feature:capabilities",
							sessionKey,
						})
					: undefined;
			const sandboxTools = getSandboxToolsForProfile(
				profile,
				capabilities?.supported,
			).filter((tool) => !excludedTools.has(tool));
			const tools = GraphBase.chat.addTool(
				input.tools,
				...sandboxTools,
				...ARTIFACT_FEATURE_TOOLS,
			);
			const extensions = capabilities?.extensions as
				| Record<string, unknown>
				| undefined;
			const python = readSandboxPython(extensions);
			const commands = readSandboxCommands(extensions);
			const notes = readSandboxNotes(extensions);
			const messages = GraphBase.chat.systemMessage(
				input.messages,
				[
					buildBrowserSandboxPrompt(
						sandboxTools,
						python,
						commands,
						notes,
						typeof extensions?.runtime === "string"
							? extensions.runtime
							: undefined,
					),
					ARTIFACT_FEATURE_SYSTEM_PROMPT,
				]
					.filter(Boolean)
					.join("\n\n"),
			);

			return { output: { tools, messages } };
		} catch (error) {
			logError("[BROWSER_SANDBOX_FEATURE] Failed:", error);
			return {
				output: {
					tools: input.tools,
					messages: input.messages,
					errors: [
						error instanceof Error
							? error.message
							: "Sandbox feature step failed",
					],
				},
			};
		}
	},
});

type NodejsSandboxFeatureSpec = StepSpecFromDefinition<typeof definition>;

export const createNodejsSandboxFeatureStep: StepFactoryFromSpec<
	NodejsSandboxFeatureSpec
> = (
	services: NodejsSandboxFeatureServices,
	config?: NodejsSandboxFeatureConfig,
	context?: StepFactoryContext,
): BoundStep<NodejsSandboxFeatureInput, NodejsSandboxFeatureOutput> =>
	bindStep(definition, services, config, context);

export const createBrowserSandboxFeatureStep = createNodejsSandboxFeatureStep;

stepRegistry.register(STEP_NAME, createNodejsSandboxFeatureStep, {
	description: BROWSER_SANDBOX_FEATURE_DESCRIPTION,
	defaultStateMapping: { messages: "messages", tools: "tools" },
	enabledByDefault: false,
	feature: {
		id: "step-nodejs-sandbox-feature",
		type: "feature",
		graphTypes: ["foundation"],
		inputs: [
			{
				name: "messages",
				type: "Message[]",
				required: true,
				description: "Current chat messages",
			},
			{
				name: "tools",
				type: "Tool[]",
				required: true,
				description: "Current available tools",
			},
		],
		outputs: [
			{
				name: "messages",
				type: "Message[]",
				description: "Messages with Sandbox instructions",
			},
			{
				name: "tools",
				type: "Tool[]",
				description: "Tools extended with the selected sandbox profile",
			},
		],
	},
});

declare global {
	interface StepTypeRegistry {
		[STEP_NAME]: NodejsSandboxFeatureSpec;
	}
}
