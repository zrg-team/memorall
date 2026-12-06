import { FitAddon } from "@xterm/addon-fit";
import { WebLinksAddon } from "@xterm/addon-web-links";
import { Terminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/main/components/ui/button";
import {
	LINUX_APPS,
	type LinuxTerminalApp,
} from "@/services/sandbox-container/linux-apps";
import { SandboxContainerServiceMain } from "@/services/sandbox-container/sandbox-container-service-main";

export function LinuxTerminalWindow({
	app,
	cwd,
}: {
	app: LinuxTerminalApp;
	cwd: string;
}) {
	const { t } = useTranslation("common");
	const title = LINUX_APPS[app].title;
	const host = useRef<HTMLDivElement>(null);
	const [retry, setRetry] = useState(0);
	const [status, setStatus] = useState<"starting" | "running" | "closed">(
		"starting",
	);
	const [error, setError] = useState<string>();
	useEffect(() => {
		const element = host.current;
		if (!element) return;
		let disposed = false;
		let commandId: string | undefined;
		const sandbox = SandboxContainerServiceMain.getInstance();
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
		const observer = new ResizeObserver(() => fit.fit());
		observer.observe(element);
		let writes: Promise<unknown> = Promise.resolve();
		const input = terminal.onData((data) => {
			const id = commandId;
			if (!id) return;
			writes = writes
				.then(() =>
					disposed
						? undefined
						: sandbox.sendCommandInput({
								commandId: id,
								input: data,
								appendNewline: false,
							}),
				)
				.catch(() => undefined);
		});
		const resize = terminal.onResize(({ cols, rows }) => {
			if (commandId)
				void sandbox
					.request("linuxApps.resizeTerminal", { commandId, cols, rows })
					.catch(() => undefined);
		});
		setStatus("starting");
		setError(undefined);
		void (async () => {
			try {
				const result = await sandbox.openLinuxApp({
					app,
					cwd,
					cols: terminal.cols,
					rows: terminal.rows,
				});
				if (disposed) return;
				commandId = result.commandId;
				setStatus("running");
				terminal.focus();
				let offset = 0;
				while (!disposed) {
					const output = await sandbox.listenCommand({
						commandId,
						offset,
						waitTimeoutMs: 1_200,
					});
					if (disposed) return;
					if (output.chunks)
						for (const chunk of output.chunks)
							terminal.write(chunk.stdout + chunk.stderr);
					else terminal.write(output.stdout + output.stderr);
					offset = output.nextOffset;
					if (output.completed) {
						setStatus("closed");
						return;
					}
				}
			} catch (cause) {
				if (disposed) return;
				setError(cause instanceof Error ? cause.message : String(cause));
				setStatus("closed");
			}
		})();
		return () => {
			disposed = true;
			observer.disconnect();
			input.dispose();
			resize.dispose();
			terminal.dispose();
		};
	}, [app, cwd, retry]);
	return (
		<div className="flex min-h-0 flex-1 flex-col bg-[#18181e] text-zinc-200">
			{status !== "running" && (
				<div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-3 py-2 text-xs">
					<p role={error ? "alert" : "status"}>
						{error ??
							(status === "starting"
								? t("memonComputer.linuxApp.starting", { app: title })
								: t("memonComputer.linuxApp.closed", { app: title }))}
					</p>
					{status === "closed" && (
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={() => setRetry((value) => value + 1)}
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
