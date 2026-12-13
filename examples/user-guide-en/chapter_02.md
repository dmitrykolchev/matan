# Chapter 2. How to open a book

All roads lead to one dialog — «Open a book». It opens from the «Open a book…»
tile, from the folder icon in the window header, from the command palette
(chapter 12, `Ctrl+K`) and by the `Ctrl+Shift+G` shortcut. The dialog
understands three sources:
GitHub, a folder on disk, and a zip archive. The «GitHub URL or the path of a
book folder» field detects what you typed and rearranges the other fields.

## 2.1. A book from GitHub

Type the repository address — the app accepts every form people copy from
GitHub: `https://github.com/owner/repo`, the short pair `owner/repo`,
`git@github.com:owner/repo.git` and a subfolder link of the form
`/tree/<branch>/<folder>`. Fields appear: «Book folder in the repository»
(default `book`), «Branch» (the branch list from the API, the default branch
selected) and «Book name in the library».

The «Find the book files» button lists the folder through the GitHub API and
shows the file list — check it first. A book is recognised by its navigation
marker: a `toc.yaml` or `contents.md` file in the folder root. «Download»
fetches the files (the progress bar runs over files), writes them into the
library folder and opens the book at once. If a book with this name is already
in the library, the dialog warns that its files will be overwritten.

The app also understands repositories that do not keep the book in a single
folder: if the repository is laid out like a DocFX textbook (a `book` folder
inside) or like this repository (`examples/analysis`), the folder is
normalized automatically.

![The «Open a book» dialog: a GitHub URL](images/gs-dialog.png)

## 2.2. A book from a folder

If the field contains a folder path, the dialog offers «Choose a book folder…» —
the system folder picker. The folder that contains `toc.yaml` or
`contents.md` becomes a book: it is normalized (the app finds the book in a
subfolder if you pointed at the whole repository), remembered, and its tile
appears on the start screen.

## 2.3. A book from a zip archive

The field also accepts a path to a `.zip`. In the Tauri app the
«Choose an archive…» button is convenient — a system dialog with a zip filter.
The archive structure is that of a book folder: in the root (or in one root
folder, the prefix is stripped automatically) there are
`toc.yaml`/`contents.md`, chapters, `book.yaml`, the cover, images in
`images/`.

The «Check the archive» button reads the file as bytes, unpacks it and shows the
file list and the book marker. «Unpack into the library» writes the files into
`books folder/name`, where the name comes from the archive name, and opens the
book. Images are written losslessly; archive service files (`__MACOSX`,
`Thumbs.db`) are skipped.

In browser mode the archive is loaded straight from your computer: the shelf
on the start screen carries an «Upload .zip…» button, and the «Open a book»
dialog has an «Open your own book (.zip)» section with a «Choose .zip file…»
button. The archive is checked (its root must hold `toc.yaml` or
`contents.md`, otherwise the app says so), unpacked into the browser's local
storage (IndexedDB) and opened for reading right away; the tile of such a book
is marked «Local .zip archive (saved in browser)».

> **Tip.** Send a book to a friend as an archive: a zip with the same
> structure unpacks into the library with one click.

## 2.4. Drag and drop

A file or a folder can be dropped straight into the app window. The app
detects what you dropped and acts by type:

* a folder containing `toc.yaml` or `contents.md` opens as a book; its tile
  appears on the start screen;
* a `.md` file opens as a document (chapter 12);
* a `.zip` archive: in the Tauri app it goes into the «Open a book» dialog
  with the path already filled in — press «Unpack into the library»; in
  browser mode it opens right away, unpacked into the browser storage (the
  overlay hint reads «Drop a .zip book archive to open it in your browser»).

An unsuitable file is named back: «Drop a .md file, book .zip archive, or
book folder». That is how a book travels from the file manager in one motion,
without a folder dialog. In browser (web library) mode the window accepts
book `.zip` archives only: anything else is refused with «Only .zip book
archives can be opened in Web Library mode.»
