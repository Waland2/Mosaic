# Mosaic

Mosaic is an [Obsidian](https://obsidian.md/) plugin that converts text selections into Markdown tables, exports notes to PDF, and encrypts or decrypts files and folders with a passphrase.


## Installation

### Using BRAT

1. In Obsidian, open **Settings → Community plugins → Browse**.
2. Search for and install **BRAT (Beta Reviewer's Auto-update Tester)**.
3. Open the BRAT settings and click **Add Beta Plugin**.
4. Enter this repository URL:

   ```
   https://github.com/Waland2/Mosaic
   ```
5. Enable Mosaic from the Obsidian plugin settings.

### From Releases

1. Download the latest release from the [Releases](https://github.com/Waland2/Mosaic/releases) page.
2. Extract the archive into your vault’s `.obsidian/plugins/mosaic` folder.
3. Reload Obsidian and enable Mosaic in the community plugins settings.

## Features

* **Insert Table from Selection** - transform selected text into a Markdown table.
* **Insert Numbered Table from Selection** - same as above, but automatically adds a row number column.
* **Convert File to PDF** - export a Markdown note using Obsidian's PDF dialog.
* **Encrypt File by Key** - encrypt the current file with a passphrase.
* **Decrypt File by Key** - decrypt an encrypted file with the same passphrase.
* **Encrypt Folder by Key** - encrypt all supported text files inside a chosen folder (skips already encrypted).
* **Decrypt Folder by Key** - decrypt all supported text files inside a chosen folder (skips files that are not encrypted or cannot be decrypted).

### Export a note to PDF

Open a Markdown note and run **Mosaic: Convert File to PDF** from the command palette, or right-click a Markdown file in the file explorer and choose **Convert File to PDF**. Choose the page settings and save the PDF. The original note stays in your vault.

This command requires a version of Obsidian with PDF export. Decrypt encrypted notes first. With **Enhanced Markdown tables** enabled, the export keeps merged cells and column proportions in top-level Markdown tables and fits wide tables to the page.

### Enhanced Markdown tables

In Obsidian 1.5 or later, turn on **Settings → Mosaic → Enhanced Markdown tables**. The setting is off by default. If you previously used the standalone Native Table Layout plugin, disable it before enabling the Mosaic setting. Existing table layouts carry over.

Tables can extend into either margin of the note. Live Preview and Reading view both remember where you placed the first column's outer edge. Use horizontal scrolling for tables wider than the pane.

| Action | Gesture |
| --- | --- |
| Resize the first or last column independently | Drag its outer border. The table grows or shrinks by the same amount. |
| Adjust adjacent columns | Drag their shared border to transfer width from one column to the other. |
| Resize the whole table | Drag the ↔ handle in the bottom corner. Double-click it to restore full width. |
| Center a table | Right-click the ↔ handle and toggle **Center table**. Turning it off restores Obsidian's alignment. |
| Merge cells | Alt-click (Option-click on macOS) two opposite corners of a rectangle. Press Escape to cancel. |
| Split a merged cell | Alt-click or Option-click the merged cell. |

Reading view displays the saved layout. Mosaic stores layout information in an HTML comment in the table header. Merging displays the top-left cell and preserves the other cells' contents for splitting. Turning the setting off restores native rendering and keeps the saved layout for next time.

## Important Information
Obsidian’s **File Recovery** core plugin stores file history in an unencrypted form, even if the files themselves are encrypted with Mosaic.  
For better security, it is strongly recommended to **disable File Recovery** in *Settings → Core plugins* when using Mosaic for encryption.

## License

This project is licensed under the [MIT License](LICENSE.md).
