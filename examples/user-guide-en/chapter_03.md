# Chapter 3. Table of contents and navigation

On the left is the book's table-of-contents panel: parts and chapters, in the
order they appear in the book's table of contents (`toc.yaml` or
`contents.md`). Clicking a chapter opens it; the current chapter is
highlighted, and a finished chapter carries a checkmark — so you can see what
you have already read.

The left panel carries tabs: «Book» (the contents of the open book),
«Projects» (files from disk) and «Files» (the list of opened documents).
The «Book» tab appears only while a book is open for reading: it is opened
explicitly from the shelf (a book tile or «Continue reading»); with no book
the tab stays hidden and the panel switches to «Projects». The tab also
switches itself when you work with a separate file — «Files» is shown.
On desktop and on a phone the panel is arranged the same way.

The «Projects» tab holds disk folders connected as projects — areas for
creating a book or a large document with version control (Git). At the top
there is the active-project switcher and an «Add project» button (name and
directory path); the project list is sorted alphabetically and each entry
shows the project's folder name. Projects inside a Git repository are marked
with a git glyph in the switcher and at the tree root, so they stand out from
plain projects.
Below is the file tree: search by name and text, files and
folders open on click (images in the viewer, binary files in the binary
view). Row actions live in a context menu (right-click a row; from the
keyboard — the Menu key or Shift+F10): «New file» and «New folder»,
«Rename», «Refresh folder», «Open folder in Explorer»; files also carry
«Move to trash». This action requires confirmation and moves the file to the
system trash. Permanent deletion is available only from the keyboard: Shift+Del
(on macOS, Shift+Backspace); it also requires confirmation. After creating a
file with «New file», it is automatically selected, expanded in the tree, and
opened. Files and folders can be dragged from
one directory into another: the drop target highlights on hover, the name is
kept across the move; an occupied landing spot and a folder dropped into
itself are rejected — a status bar above the tree reports the rejection and
can be dismissed with its × button. If an open file is moved, its edits and unsaved state
are kept — saving writes to the new location. In the desktop app the project
also gains a service `.matan/` folder: the notes, scratchpad drafts and the
file states persist there next to the documents — it is created on the first
write, stays out of the tree, and travels with the project folder (backups,
sync). Each project file remembers its own state — view mode, zoom, pane
position and sync scroll, converter settings; a file without a saved state
inherits the state of the previously opened file, and without one the defaults
apply.

The panel builds the hierarchy as a staircase: parts are the top level,
chapters are indented from there, chapter sections are indented one more step
to the right, and subsections one more still; multi-level nesting is
preserved, so it is always clear which section or subsection the current
point belongs to.

![The book table of contents in the left panel](images/gs-filter.png)

At the top of the panel there is a quick filter row: type "Real numbers" and
only the matching chapters stay in the contents; clear the field and the whole
table of contents returns. Parts of the list collapse so that a long book does
not spill outside the window.

Navigation without the mouse:

* `Alt+→` — next chapter, `Alt+←` — previous chapter;
* `Alt+[` and `Alt+]` — back and forward through the navigation history;
  the same keys with `Ctrl` (`Ctrl+Alt+←` / `Ctrl+Alt+→`) and the arrow
  buttons in the header do the same;
* `Ctrl+B` — show or hide the table-of-contents panel;
* the «Back to top» button appears at the bottom of the page when you have scrolled
  far, and one touch returns you to the start of the chapter.

The history writes itself: clicks in the table of contents, jumps from the
chapter structure, from search, the statements catalog and cross-reference
links stack up. The back and forward buttons in the header page through it,
and the scroll position comes back to where you came from.

Clicking the app logo in the header returns to the start screen: the book
closes, and unsaved edits are confirmed in a dialog.

The app takes care of your place in the book:

* the last opened chapter is remembered for each book — coming back, you land
  where you stopped;
* the scroll position of a chapter is restored if you left for another book
  and returned.

On the right is the structure panel of the current chapter: headings in order.
Clicking a heading scrolls the text to it, and in editor mode it puts the
editor cursor on the line of that heading (chapter 12).

> **Tip.** The table of contents of the book you are editing changes as soon
> as you save the file: the app rereads the contents and rebuilds the panel.

## 3.1. Project tree and metadata

The file selected for comparison is marked with an icon, highlight, and tooltip;
the same markers appear in tabs. Renaming, moving, or deleting the file updates
or clears the link. Clear the marker by clicking the icon — it becomes a cross on
hover — or by choosing «Clear compare selection» in the context menu.

Press F2 to rename an entry directly in its tree row; for a file, the name without
its extension is selected. The file context menu includes «Reveal in file manager».
The tree supports keyboard navigation: `ArrowUp` / `ArrowDown` and `Home` / `End`
move the selection with automatic scrolling; `ArrowRight` / `ArrowLeft` expand,
collapse, and move between levels without automatically opening files. `Enter` /
`Space` open or switch documents, `Delete` requests file deletion,
`ContextMenu` / `Shift+F10` opens the context menu, and typing the first letters
performs a search. Search highlights matches and has a clear-filter button;
`ArrowDown` moves focus from the search field to the tree, and `Escape` clears
the filter. Losing focus cancels inline renaming and new-item prompts without
modifying files. Rows offer quick actions on hover and a «Collapse all» button;
the project root row has no duplicate folder icon. Single-click file opening is
unchanged. The tree refreshes automatically when disk contents change: in web
mode through
`fs.watch` and the `/api/lib/watch` stream, and in Tauri through periodic
synchronization every five seconds while a tab is active.

In a local project, `Ctrl+N` opens an inline new-file field in the tree row,
and `Ctrl+Shift+N` opens a new-folder field; the parent folder is the selected
folder or the folder containing the selected file. With focus on a tree row,
`F5` refreshes the active project, and `Alt+Enter` opens the information panel
for the current row. `Delete` (on macOS, `Backspace`) moves a file to the trash,
while `Shift+Delete` deletes it permanently; both require confirmation. After
renaming, focus returns to the tree row.

The info button with the `i` icon enables an information panel at the bottom of
the sidebar. Selecting a file, folder, or project root shows its type, size,
modification and creation dates, permissions, and path with a copy button. Files
also show line, word, and character counts, encoding, and MIME type; folders show
file/subfolder counts and total size. The panel state is kept between sessions,
its height is fixed, and metadata is cached with invalidation on changes. In
Tauri, full metadata is read through the local `library_entry_meta` command; web
mode uses `/api/lib/meta`.

In the desktop app, the Git button opens the «Git and GitHub» dialog with the
branch, remote repository, changed files, and commit, pull, push, and fetch
actions. For a project without a repository the dialog offers «Create
repository» — git init in the project folder; the action is idempotent and
never touches an existing history. It opens fullscreen with a flat layout; the diff pane shows the added
and removed line counts plus «Previous change» / «Next change» buttons for
jumping between hunks. The dialog footer contains a «Close» button.
