# Quick start

## First launch

The first launch asks one question: load the demo books of the
`dmitrykolchev/matan` repository (the `examples` folder)? Accept and the app
downloads the mathematical analysis textbook, the user guides, the courses
and a mini-book with a cover and images right away.

![The first-launch offer to load the demo books](images/site-demo.png)

The library folder defaults to `~/Documents/MatanBooks` (on Windows
`%USERPROFILE%\Documents\MatanBooks`) and is created on first use.

## The start screen

The library greets you with tiles: one per book. Each tile shows the cover,
the title, the authors, the reading progress and the actions; a magnifier
opens the cover full-screen, the `(i)` icon opens the metadata card from
`book.yaml`. Above the grid: search, sorting («Recent», «Title»,
«Progress»), the «Continue reading» strip and the reading-status filters.

## Opening a book

One entry point — «Open a book…» (the tile, the header folder icon, the
command palette, `Ctrl+Shift+G`):

- **GitHub URL** — `https://github.com/dmitrykolchev/matan` with the book
  folder `examples/analysis` (the textbook) or `examples/user-guide-en`; the
  app lists the folder through the GitHub API and downloads the whole set
  (text, cover, images).
- **Folder** — a folder containing `toc.yaml` or `contents.md`; the book
  opens where it lies.
- **Archive** — `.mbk`/`.matan` (legacy `.zip`): «Check the archive» lists
  the files, «Unpack into the library» installs it.
- **Drag and drop** (desktop): a book folder opens as a book, an `.md` file
  opens as a document, an archive goes into the open-book dialog.

The last opened chapter and the scroll position are remembered per book;
«Close the book» (`Ctrl+W`) returns to the start screen.