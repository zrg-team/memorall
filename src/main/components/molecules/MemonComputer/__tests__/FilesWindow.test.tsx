import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { copyPathsToClipboard } from "@/main/modules/files/utils/copy-paths";
import type { MemonFilesState } from "@/services/memon/types";
import {
	contextMenuActions,
	type MemonMenuAction,
} from "../context-menu-actions";
import { downloadFromComputer } from "../download";
import { FilesWindow } from "../windows/FilesWindow";

vi.mock("../upload", () => ({
	pickFiles: vi.fn(),
	uploadToComputer: vi.fn(),
}));
vi.mock("../download", () => ({
	downloadFromComputer: vi.fn(async () => undefined),
}));
vi.mock("@/main/modules/files/utils/save-download", () => ({
	downloadFolderAsZip: vi.fn(),
}));
vi.mock("@/main/modules/files/utils/copy-paths", () => ({
	copyPathsToClipboard: vi.fn(),
}));

const files: MemonFilesState = {
	cwd: "/work",
	entries: [
		{ name: "docs", path: "/work/docs", type: "dir" },
		{ name: "a.md", path: "/work/a.md", type: "file", size: 10 },
		{ name: "b.md", path: "/work/b.md", type: "file", size: 20 },
		{ name: "site.zip", path: "/work/site.zip", type: "file", size: 30 },
	],
	clipboard: { mode: "copy", paths: ["/elsewhere/c.md"] },
};

/** Files, with what each right-click would offer recorded. */
const setup = () => {
	const send = vi.fn(async () => undefined);
	const menus: MemonMenuAction[][] = [];
	render(
		// biome-ignore lint/a11y/noStaticElementInteractions: stands in for the desktop's menu.
		<div onContextMenu={(event) => menus.push(contextMenuActions(event))}>
			<FilesWindow
				machineKey="k"
				files={files}
				home="/agents/guest"
				send={send}
			/>
		</div>,
	);
	const row = (name: string) => {
		const button = screen.getByText(name).closest("button");
		if (!button) throw new Error(`${name} is not a row`);
		return button;
	};
	const labels = () => menus.at(-1)?.map((action) => action.label);
	const run = (label: string) =>
		menus
			.at(-1)
			?.find((action) => action.label === label)
			?.run();
	return { send, row, labels, run };
};

describe("FilesWindow", () => {
	it("selects on one click and opens on two, or with Enter", () => {
		const { send, row } = setup();
		fireEvent.click(row("a.md"));
		expect(row("a.md")).toHaveAttribute("aria-pressed", "true");
		expect(send).not.toHaveBeenCalled();

		fireEvent.doubleClick(row("a.md"));
		expect(send).toHaveBeenLastCalledWith("files.ref", {
			key: "k",
			ref: row("a.md").dataset.memonRef,
		});
		fireEvent.keyDown(row("b.md"), { key: "Enter" });
		expect(send).toHaveBeenLastCalledWith("files.ref", {
			key: "k",
			ref: row("b.md").dataset.memonRef,
		});
	});

	it("offers open, cut, copy, paste and delete on a right-click", () => {
		const { send, row, labels, run } = setup();
		fireEvent.contextMenu(row("docs/"));
		expect(labels()).toEqual([
			"memonComputer.files.open",
			"memonComputer.files.downloadZip",
			"memonComputer.files.cut",
			"memonComputer.files.copy",
			"memonComputer.files.copyPath",
			"memonComputer.files.pasteInto",
			"buttons.delete",
		]);
		run("memonComputer.files.pasteInto");
		expect(send).toHaveBeenLastCalledWith("files.paste", {
			key: "k",
			to: "/work/docs",
		});

		// A right-click inside the selection acts on all of it.
		fireEvent.click(row("a.md"));
		fireEvent.click(row("b.md"), { ctrlKey: true });
		fireEvent.contextMenu(row("b.md"));
		expect(labels()).not.toContain("memonComputer.files.pasteInto");
		run("memonComputer.files.cut");
		expect(send).toHaveBeenLastCalledWith("files.clipboard", {
			key: "k",
			mode: "cut",
			paths: ["/work/a.md", "/work/b.md"],
		});

		// Empty space pastes into the open folder.
		fireEvent.contextMenu(
			screen.getByText("memonComputer.dropHint", { exact: false }),
		);
		expect(labels()).toEqual(["memonComputer.files.paste"]);
		run("memonComputer.files.paste");
		expect(send).toHaveBeenLastCalledWith("files.paste", { key: "k" });
	});

	it("unzips a .zip, and copies the paths right-clicked", () => {
		const { send, row, labels, run } = setup();
		fireEvent.contextMenu(row("site.zip"));
		expect(labels()?.slice(0, 2)).toEqual([
			"memonComputer.files.open",
			"memonComputer.files.unzip",
		]);
		run("memonComputer.files.unzip");
		expect(send).toHaveBeenLastCalledWith("files.unzip", {
			key: "k",
			path: "/work/site.zip",
		});

		fireEvent.contextMenu(row("a.md"));
		expect(labels()).not.toContain("memonComputer.files.unzip");
		run("memonComputer.files.copyPath");
		expect(copyPathsToClipboard).toHaveBeenLastCalledWith(["/work/a.md"]);
	});

	it("downloads a file, a folder as a zip, or the whole selection", async () => {
		const { row, labels, run } = setup();
		// Each download is through before the next starts.
		const runDownload = async (label: string) => {
			await act(async () => {
				run(label);
			});
		};
		fireEvent.contextMenu(row("a.md"));
		expect(labels()).toContain("memonComputer.files.download");
		await runDownload("memonComputer.files.download");
		expect(downloadFromComputer).toHaveBeenLastCalledWith([
			{ path: "/work/a.md", type: "file" },
		]);

		fireEvent.contextMenu(row("docs/"));
		await runDownload("memonComputer.files.downloadZip");
		expect(downloadFromComputer).toHaveBeenLastCalledWith([
			{ path: "/work/docs", type: "dir" },
		]);

		fireEvent.click(row("docs/"));
		fireEvent.click(row("b.md"), { ctrlKey: true });
		fireEvent.contextMenu(row("b.md"));
		await runDownload("memonComputer.files.downloadMany");
		expect(downloadFromComputer).toHaveBeenLastCalledWith([
			{ path: "/work/docs", type: "dir" },
			{ path: "/work/b.md", type: "file" },
		]);
	});

	it("shows how far an unzip has got", () => {
		render(
			<FilesWindow
				machineKey="k"
				files={{ ...files, unzipping: { name: "site.zip", percent: 42 } }}
				home="/agents/guest"
				send={vi.fn(async () => undefined)}
			/>,
		);
		expect(screen.getByRole("status")).toHaveTextContent(
			"memonComputer.files.unzipping",
		);
	});

	it("deletes only once the user confirms", () => {
		const { send, row } = setup();
		fireEvent.click(row("a.md"));
		fireEvent.keyDown(row("a.md"), { key: "Delete" });
		const dialog = screen.getByRole("alertdialog");
		expect(
			within(dialog).getByText("memonComputer.files.deleteOne"),
		).toBeInTheDocument();
		expect(send).not.toHaveBeenCalled();

		fireEvent.click(
			within(dialog).getByRole("button", { name: "buttons.delete" }),
		);
		expect(send).toHaveBeenCalledWith("files.delete", {
			key: "k",
			paths: ["/work/a.md"],
		});
	});
});
