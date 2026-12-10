/**
 * Files the user takes from the computer to their own machine. Files keeps
 * them in the documents tree this page reads directly, so the download
 * starts here, with no trip through the machine.
 */

/** A file or folder in the computer's Files, to download. */
export interface MemonDownloadItem {
	path: string;
	type: "file" | "dir";
}

const nameOf = (path: string): string => path.split("/").pop() || path;

/**
 * Downloads each file as it is and each folder as a .zip, one after another
 * so the browser hands them over in order.
 */
export const downloadFromComputer = async (
	items: MemonDownloadItem[],
): Promise<void> => {
	const [
		{ documentFileSystemService },
		{ downloadFolderAsZip, saveBytesAsDownload },
	] = await Promise.all([
		import("@/services/filesystem/document-filesystem"),
		import("@/main/modules/files/utils/save-download"),
	]);
	for (const item of items) {
		if (item.type === "dir") {
			await downloadFolderAsZip(item.path);
		} else {
			saveBytesAsDownload(
				await documentFileSystemService.readMediaFile(item.path),
				nameOf(item.path),
			);
		}
	}
};
