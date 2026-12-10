import { Check, Circle, Loader2 } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import type { MemonStartupState } from "@/services/memon/types";

/**
 * A computer powering on: a bar of the steps done and each step's state, so
 * an emptier desktop reads as one still loading, and the user sees what it
 * waits on. Clicks pass through to the icons already there.
 */
export const MemonStartupProgress = React.memo<{
	startup: MemonStartupState;
}>(function MemonStartupProgress({ startup }) {
	const { t } = useTranslation("common");
	const total = startup.steps.length;
	const done = startup.steps.filter((step) => step.state === "done").length;
	const title = t("memonComputer.startup.title");
	return (
		<div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
			<div className="w-72 max-w-full rounded-lg border bg-background/90 p-4 shadow-lg shadow-black/10 backdrop-blur">
				<div className="flex items-center justify-between gap-3">
					<span className="flex min-w-0 items-center gap-2 text-[13px] font-semibold">
						<Loader2
							size={14}
							className="shrink-0 animate-spin text-blue-500"
						/>
						<span className="truncate">{title}</span>
					</span>
					<span className="shrink-0 text-xs tabular-nums text-muted-foreground">
						{t("memonComputer.startup.count", { done, total })}
					</span>
				</div>
				<div
					role="progressbar"
					aria-label={title}
					aria-valuemin={0}
					aria-valuemax={total}
					aria-valuenow={done}
					className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"
				>
					<div
						className="h-full rounded-full bg-blue-500 transition-[width] duration-300 ease-out"
						style={{ width: `${total ? (done / total) * 100 : 0}%` }}
					/>
				</div>
				<ul className="mt-3 space-y-1.5">
					{startup.steps.map(({ id, state }) => (
						<li
							key={id}
							className={cn(
								"flex items-center gap-2 text-xs",
								state === "running"
									? "font-medium text-foreground"
									: "text-muted-foreground",
								state === "waiting" && "opacity-60",
							)}
						>
							{state === "done" ? (
								<Check size={13} className="shrink-0 text-emerald-500" />
							) : state === "running" ? (
								<Loader2
									size={13}
									className="shrink-0 animate-spin text-blue-500"
								/>
							) : (
								<Circle size={13} className="shrink-0" />
							)}
							<span className="truncate">
								{t(`memonComputer.startup.steps.${id}`)}
							</span>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
});
