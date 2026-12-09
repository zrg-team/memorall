import { FitAddon } from "@xterm/addon-fit";
import { WebLinksAddon } from "@xterm/addon-web-links";
import { Terminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/main/components/ui/button";
import type { MemonLinuxTerminalState } from "@/services/memon/apps/linux/terminal-sessions";
import {
	LINUX_APPS,
	type LinuxTerminalApp,
} from "@/services/sandbox-container/linux-apps";
import { SandboxContainerServiceMain } from "@/services/sandbox-container/sandbox-container-service-main";
import type { MemonSend } from "../types";

/**
 * A Linux terminal app's window. The computer runs the app (so the agent
 * can use it too, shown or not); this window shows its process and types
 * into it.
 */
export function LinuxTerminalWindow({
	app,
	machineKey,
	state,
	send,
}: {
	app: LinuxTerminalApp;
	machineKey: string;
	state: MemonLinuxTerminalState | undefined;
	send: MemonSend;
}) {
	const { t } = useTranslation("common");
	const title = LINUX_APPS[app].title;
	const host = useRef<HTMLDivElement>(null);
	const terminalRef = useRef<Terminal | null>(null);
	const commandId = state?.status === "running" ? state.commandId : undefined;

	// The terminal, laid out in the window; its size goes to the app.
	useEffect(() => {
		const element = host.current;
		if (!element) return;
		const terminal = new Terminal({
			fontFamily: '"IBM Plex Mono", monospace',
			fontSize: 12,
			cursorBlink: true,
			scrollback: 2_000,
			allowProposedApi: false,
			theme: { background: "#18181e", foreground: "#e5e7eb" },
		});
		const fit = new FitAddon();
		terminal.loadAddon(fit);
		terminal.loadAddon(new WebLinksAddon());
		terminal.open(element);
		fit.fit();
		terminalRef.current = terminal;
		const observer = new ResizeObserver(() => fit.fit());
		observer.observe(element);
		const resize = terminal.onResize(({ cols, rows }) => {
			void send("linuxTerminal.resize", { key: machineKey, app, cols, rows });
		});
		void send("linuxTerminal.resize", {
			key: machineKey,
			app,
			cols: terminal.cols,
			rows: terminal.rows,
		});
		return () => {
			observer.disconnect();
			resize.dispose();
			terminal.dispose();
			terminalRef.current = null;
		};
	}, [app, machineKey, send]);

	// The app's process: its output so far and as it comes, and the user's keys.
	useEffect(() => {
		const terminal = terminalRef.current;
		if (!terminal || !commandId) return;
		let disposed = false;
		const sandbox = SandboxContainerServiceMain.getInstance();
		terminal.reset();
		let writes: Promise<unknown> = Promise.resolve();
		const input = terminal.onData((data) => {
			writes = writes
				.then(() =>
					disposed
						? undefined
						: sandbox.sendCommandInput({
								commandId,
								input: data,
								appendNewline: false,
							}),
				)
				.catch(() => undefined);
		});
		terminal.focus();
		void (async () => {
			// The computer started the app, maybe in another page (the
			// extension's offscreen document). Reading it is a passive call,
			// which this page's sandbox answers only once it is initialized.
			await sandbox.initialize().catch(() => undefined);
			let offset = 0;
			while (!disposed) {
				const output = await sandbox
					.listenCommand({ commandId, offset, waitTimeoutMs: 1_200 })
					.catch(() => null);
				if (disposed) return;
				if (!output) {
					// A failed read is tried again: the window stays on its app.
					await new Promise((resolve) => setTimeout(resolve, 1_000));
					continue;
				}
				if (output.chunks)
					for (const chunk of output.chunks)
						terminal.write(chunk.stdout + chunk.stderr);
				else terminal.write(output.stdout + output.stderr);
				offset = output.nextOffset;
				if (output.completed) return;
			}
		})();
		return () => {
			disposed = true;
			input.dispose();
		};
	}, [commandId]);

	const status = state?.status ?? "starting";
	return (
		<div className="flex min-h-0 flex-1 flex-col bg-[#18181e] text-zinc-200">
			{status !== "running" && (
				<div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-3 py-2 text-xs">
					<p role={state?.error ? "alert" : "status"}>
						{state?.error ??
							(status === "starting"
								? t("memonComputer.linuxApp.starting", { app: title })
								: t("memonComputer.linuxApp.closed", { app: title }))}
					</p>
					{status === "closed" && (
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={() => void send("window.open", { key: machineKey, app })}
						>
							{t("memonComputer.windowRetry")}
						</Button>
					)}
				</div>
			)}
			<div
				ref={host}
				data-testid={`memon-linux-terminal-${app}`}
				className="min-h-0 flex-1 overflow-hidden p-2"
			/>
		</div>
	);
}
