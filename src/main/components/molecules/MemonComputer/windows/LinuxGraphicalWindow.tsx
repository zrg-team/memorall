import {
	useEffect,
	useRef,
	useState,
	type KeyboardEvent,
	type PointerEvent,
} from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/main/components/ui/button";
import {
	LINUX_APPS,
	type LinuxGraphicalApp,
} from "@/services/sandbox-container/linux-apps";
import type { LinuxDisplayInput } from "@/services/sandbox-container/linux-display";
import { SandboxContainerServiceMain } from "@/services/sandbox-container/sandbox-container-service-main";

export function LinuxGraphicalWindow({
	app,
	cwd,
	focused,
}: {
	app: LinuxGraphicalApp;
	cwd: string;
	focused: boolean;
}) {
	const { t } = useTranslation("common");
	const surface = useRef<HTMLDivElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);
	const pointerFrame = useRef<number | undefined>(undefined);
	const pendingMove = useRef<Extract<
		LinuxDisplayInput,
		{ type: "move" }
	> | null>(null);
	const [hasFrame, setHasFrame] = useState(false);
	const [error, setError] = useState<string>();
	const [retry, setRetry] = useState(0);
	const sandbox = SandboxContainerServiceMain.getInstance();
	const title = LINUX_APPS[app].title;

	const send = (input: LinuxDisplayInput) => {
		void sandbox
			.request("linuxDisplay.input", { app, input }, 3_000)
			.catch(() => undefined);
	};

	const flushPointer = () => {
		if (pointerFrame.current !== undefined)
			cancelAnimationFrame(pointerFrame.current);
		pointerFrame.current = undefined;
		const movement = pendingMove.current;
		pendingMove.current = null;
		if (movement) send(movement);
	};

	const releasePointer = () => {
		if (pointerFrame.current !== undefined)
			cancelAnimationFrame(pointerFrame.current);
		pointerFrame.current = undefined;
		pendingMove.current = null;
		send({ type: "release" });
	};

	useEffect(() => {
		if (!focused) return;
		const screen = canvas.current;
		const context = screen?.getContext("2d", { alpha: false });
		if (!screen || !context) return;
		let cancelled = false;
		let timer: ReturnType<typeof setTimeout>;
		let revision: number | undefined;
		let nextProcessCheck = 0;
		const wheel = (event: WheelEvent) => {
			if (document.activeElement !== screen) return;
			event.preventDefault();
			void sandbox
				.request(
					"linuxDisplay.input",
					{
						app,
						input: { type: "wheel", clicks: -Math.sign(event.deltaY) },
					},
					3_000,
				)
				.catch(() => undefined);
		};
		const fail = (cause: unknown) => {
			if (cancelled) return;
			setHasFrame(false);
			setError(cause instanceof Error ? cause.message : String(cause));
		};
		const draw = async (commandId: string) => {
			try {
				const frame = await sandbox.request(
					"linuxDisplay.frame",
					{ app, since: revision },
					5_000,
				);
				if (cancelled) return;
				if (frame) {
					if (
						revision === undefined ||
						screen.width !== frame.width ||
						screen.height !== frame.height
					) {
						screen.width = frame.width;
						screen.height = frame.height;
						screen.style.width = `min(100%, calc(100cqh * ${frame.width / frame.height}))`;
					}
					context.putImageData(
						new ImageData(frame.data, frame.patchWidth, frame.patchHeight),
						frame.x,
						frame.y,
					);
					if (revision === undefined) setHasFrame(true);
					revision = frame.revision;
				} else if (performance.now() >= nextProcessCheck) {
					nextProcessCheck = performance.now() + 1_000;
					const process = await sandbox.listenCommand({
						commandId,
						waitTimeoutMs: 0,
					});
					if (cancelled) return;
					if (process.completed)
						throw new Error(
							process.stderr ||
								t("memonComputer.linuxApp.closed", { app: title }),
						);
				}
				timer = setTimeout(() => void draw(commandId), frame ? 32 : 56);
			} catch (cause) {
				fail(cause);
			}
		};
		setError(undefined);
		screen.addEventListener("wheel", wheel, { passive: false });
		const viewport = surface.current?.getBoundingClientRect();
		const display = viewport
			? { width: viewport.width, height: viewport.height }
			: undefined;
		void sandbox
			.openLinuxApp({ app, cwd, display })
			.then(({ commandId }) => {
				if (cancelled) return;
				void draw(commandId);
			}, fail);
		return () => {
			cancelled = true;
			clearTimeout(timer);
			if (pointerFrame.current !== undefined)
				cancelAnimationFrame(pointerFrame.current);
			pointerFrame.current = undefined;
			pendingMove.current = null;
			screen.removeEventListener("wheel", wheel);
			void sandbox
				.request(
					"linuxDisplay.input",
					{ app, input: { type: "release" } },
					3_000,
				)
				.catch(() => undefined);
		};
	}, [app, cwd, focused, retry, sandbox, t, title]);

	const key = (event: KeyboardEvent<HTMLCanvasElement>, down: boolean) => {
		if (event.shiftKey && event.code === "Escape") {
			event.preventDefault();
			event.currentTarget.blur();
			return;
		}
		event.preventDefault();
		event.stopPropagation();
		if (!event.repeat) send({ type: "key", code: event.code, down });
	};

	const move = (event: PointerEvent<HTMLCanvasElement>) => {
		const screen = event.currentTarget;
		if (document.activeElement !== screen) return;
		const rect = screen.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;
		pendingMove.current = {
			type: "move",
			x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
			y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)),
			dx:
				(pendingMove.current?.dx ?? 0) +
				(event.movementX * screen.width) / rect.width,
			dy:
				(pendingMove.current?.dy ?? 0) +
				(event.movementY * screen.height) / rect.height,
		};
		pointerFrame.current ??= requestAnimationFrame(flushPointer);
	};

	return (
		<div className="flex min-h-0 flex-1 flex-col">
			<div
				ref={surface}
				style={{ containerType: "size" }}
				className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-muted/20"
			>
				{!hasFrame && (
					<div className="flex max-w-lg flex-col items-center gap-3 p-4 text-center text-sm text-muted-foreground">
						{error ? (
							<>
								<p role="alert" className="line-clamp-6 text-destructive">
									{error}
								</p>
								<Button
									size="sm"
									variant="outline"
									onClick={() => setRetry((value) => value + 1)}
								>
									{t("memonComputer.windowRetry")}
								</Button>
							</>
						) : (
							<p role="status">
								{t("memonComputer.linuxApp.starting", { app: title })}
							</p>
						)}
					</div>
				)}
				<canvas
					ref={canvas}
					tabIndex={0}
					aria-label={t("memonComputer.linuxApp.display", { app: title })}
					title={t("memonComputer.linuxApp.keyboardHint")}
					hidden={!hasFrame}
					className="h-auto max-h-full max-w-full touch-none bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
					onKeyDown={(event) => key(event, true)}
					onKeyUp={(event) => key(event, false)}
					onBlur={releasePointer}
					onContextMenu={(event) => event.preventDefault()}
					onPointerMove={move}
					onPointerDown={(event) => {
						event.currentTarget.focus();
						event.currentTarget.setPointerCapture(event.pointerId);
						move(event);
						flushPointer();
						send({ type: "button", button: event.button, down: true });
					}}
					onPointerUp={(event) => {
						flushPointer();
						send({ type: "button", button: event.button, down: false });
					}}
					onPointerCancel={releasePointer}
				/>
			</div>
		</div>
	);
}
