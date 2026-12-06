import { Download, Loader2, Search } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Button } from "@/main/components/ui/button";
import { Input } from "@/main/components/ui/input";
import {
	isMemonLinuxApp,
	type MemonLinuxApp,
} from "@/services/memon/constants";
import { LINUX_APPS } from "@/services/sandbox-container/linux-apps";
import type { MemonSend } from "../types";
import { MEMON_APP_ICONS, MEMON_APP_TINTS } from "../MemonWindowFrame";

type AppGroup = (typeof LINUX_APPS)[MemonLinuxApp]["group"] | "system";
const groups: AppGroup[] = [
	"runtimes",
	"browsers",
	"tools",
	"agents",
	"linux",
	"desktop",
	"servers",
	"games",
	"system",
];
const items: {
	app: MemonLinuxApp | "terminal" | "fx";
	title: string;
	group: AppGroup;
}[] = [
	...Object.keys(LINUX_APPS)
		.filter(isMemonLinuxApp)
		.map((app) => ({ app, ...LINUX_APPS[app] })),
	{ app: "terminal", title: "Terminal", group: "system" },
	{ app: "fx", title: "fx", group: "agents" },
];

/** An install under way: a bar under the app's name, filled as it goes. */
function InstallProgress({
	label,
	percent,
}: {
	label: string;
	/** null while the install has no measure yet. */
	percent: number | null;
}) {
	return (
		<div
			role="progressbar"
			aria-label={label}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={percent ?? undefined}
			className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-muted"
		>
			{percent === null ? (
				<div className="h-full w-1/3 animate-pulse rounded-full bg-primary/70" />
			) : (
				<div
					className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none"
					style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
				/>
			)}
		</div>
	);
}

export function AppStoreWindow({
	machineKey,
	installed,
	available,
	installing,
	showFx,
	send,
}: {
	machineKey: string;
	installed: MemonLinuxApp[];
	/** The Linux apps offered here. */
	available: MemonLinuxApp[];
	/** Installs under way: percent done, or null while it has no measure. */
	installing: Partial<Record<MemonLinuxApp, number | null>>;
	showFx: boolean;
	send: MemonSend;
}) {
	const { t } = useTranslation("common");
	const [query, setQuery] = useState("");
	// Shown until the computer reports the install, a moment after the click.
	const [requested, setRequested] = useState<ReadonlySet<MemonLinuxApp>>(
		new Set(),
	);
	const [error, setError] = useState<string>();
	const install = async (app: MemonLinuxApp) => {
		setError(undefined);
		setRequested((apps) => new Set(apps).add(app));
		try {
			await send("apps.install", { key: machineKey, app }, { rethrow: true });
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : String(cause));
		} finally {
			setRequested((apps) => {
				const next = new Set(apps);
				next.delete(app);
				return next;
			});
		}
	};
	const progressOf = (app: MemonLinuxApp): number | null | undefined =>
		app in installing
			? (installing[app] ?? null)
			: requested.has(app)
				? null
				: undefined;
	const search = query.trim().toLowerCase();
	const shown = items.filter(
		({ app, title, group }) =>
			(app !== "fx" || showFx) &&
			(!isMemonLinuxApp(app) || available.includes(app)) &&
			`${title} ${app} ${t(`memonComputer.appStore.groups.${group}`)}`
				.toLowerCase()
				.includes(search),
	);
	return (
		<div className="flex min-h-0 flex-1 flex-col">
			<div className="flex shrink-0 items-center gap-3 border-b bg-background px-4 py-3">
				<div className="relative w-full max-w-sm">
					<Search
						className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
						size={15}
					/>
					<Input
						type="search"
						className="h-9 pl-9"
						aria-label={t("memonComputer.appStore.search")}
						placeholder={t("memonComputer.appStore.search")}
						value={query}
						onChange={(event) => setQuery(event.target.value)}
					/>
				</div>
			</div>
			{error && (
				<p
					role="alert"
					className="shrink-0 border-b px-4 py-2 text-sm text-destructive"
				>
					{error}
				</p>
			)}
			<div className="min-h-0 flex-1 space-y-5 overflow-auto bg-muted/20 p-4">
				{shown.length === 0 && (
					<p className="p-6 text-center text-sm text-muted-foreground">
						{t("memonComputer.appStore.empty")}
					</p>
				)}
				{groups.map((group) => {
					const apps = shown.filter((item) => item.group === group);
					if (apps.length === 0) return null;
					return (
						<section key={group}>
							<h2 className="mb-2 text-sm font-semibold">
								{t(`memonComputer.appStore.groups.${group}`)}
							</h2>
							<div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-2.5">
								{apps.map(({ app, title }) => {
									const Icon = MEMON_APP_ICONS[app];
									const progress = isMemonLinuxApp(app)
										? progressOf(app)
										: undefined;
									return (
										<article
											key={app}
											aria-label={title}
											aria-busy={progress !== undefined}
											className="flex min-w-0 items-center gap-3 rounded-lg border bg-background px-3 py-2.5"
										>
											<span
												className={cn(
													"grid h-9 w-9 shrink-0 place-items-center rounded-md",
													MEMON_APP_TINTS[app],
												)}
											>
												<Icon size={17} />
											</span>
											<div className="min-w-0 flex-1">
												<h3
													title={title}
													className="truncate text-sm font-medium"
												>
													{title}
												</h3>
												{progress !== undefined && (
													<InstallProgress
														label={t("memonComputer.appStore.installingNamed", {
															app: title,
														})}
														percent={progress}
													/>
												)}
											</div>
											{progress !== undefined ? (
												<Button
													size="sm"
													variant="secondary"
													disabled
													className="tabular-nums"
												>
													<Loader2
														size={13}
														className="animate-spin motion-reduce:animate-none"
													/>
													{progress === null
														? t("memonComputer.appStore.installing")
														: `${progress}%`}
												</Button>
											) : isMemonLinuxApp(app) && !installed.includes(app) ? (
												<Button
													size="sm"
													variant="secondary"
													onClick={() => void install(app)}
												>
													<Download size={13} />
													{t("memonComputer.appStore.install")}
												</Button>
											) : (
												<Button
													size="sm"
													variant="outline"
													onClick={() =>
														void send("window.open", { key: machineKey, app })
													}
												>
													{t("memonComputer.appStore.open")}
												</Button>
											)}
										</article>
									);
								})}
							</div>
						</section>
					);
				})}
			</div>
		</div>
	);
}
