import { App, MarkdownView, Notice, Plugin, TFile } from "obsidian";
import { looksLikeEncryptedPayload } from "./utils";

// Obsidian's command registry is not exposed in the public App typings.
interface PdfApp extends App {
	commands?: { executeCommandById(id: string): boolean };
}

async function exportPdf(app: PdfApp, file: TFile) {
	const { workspace } = app;
	try {
		// The native exporter always targets the active Markdown view.
		if (workspace.getActiveViewOfType(MarkdownView)?.file !== file) {
			const leaf = workspace.getLeavesOfType("markdown")
				.find(leaf => leaf.view instanceof MarkdownView && leaf.view.file === file);
			if (leaf) {
				await workspace.revealLeaf(leaf);
				workspace.setActiveLeaf(leaf, { focus: true });
			} else {
				await workspace.getLeaf(true).openFile(file, { active: true });
			}
		}

		const view = workspace.getActiveViewOfType(MarkdownView);
		if (view?.file !== file) {
			new Notice("Could not open the selected Markdown file.");
			return;
		}
		if (looksLikeEncryptedPayload(view.getViewData().trim())) {
			new Notice("Decrypt the file before exporting it to PDF.");
			return;
		}

		// Obsidian reads the saved file when printing. Flush pending edits first.
		await view.save();
		if (workspace.getActiveViewOfType(MarkdownView)?.file !== file) {
			new Notice("The active file changed. PDF export cancelled.");
			return;
		}
		if (!app.commands?.executeCommandById?.("workspace:export-pdf")) {
			new Notice("PDF export is unavailable in this version of Obsidian.");
		}
	} catch (error) {
		console.error("Mosaic: failed to start PDF export", error);
		new Notice("Could not start PDF export.");
	}
}

export function registerPdfExport(plugin: Plugin) {
	const { app } = plugin;
	const name = "Convert File to PDF";
	plugin.addCommand({
		id: "convert-file-to-pdf",
		name,
		checkCallback(checking) {
			const file = app.workspace.getActiveViewOfType(MarkdownView)?.file;
			if (!file || file.extension.toLowerCase() !== "md") return false;
			if (!checking) void exportPdf(app, file);
			return true;
		}
	});

	plugin.registerEvent(app.workspace.on("file-menu", (menu, file, source) => {
		if (source !== "file-explorer-context-menu") return;
		if (!(file instanceof TFile) || file.extension.toLowerCase() !== "md") return;
		menu.addItem(item => item
			.setTitle(name)
			.setIcon("file-down")
			.onClick(() => exportPdf(app, file)));
	}));
}
