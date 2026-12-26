# Chapter 1. About the app and about this book

**Matan Viewer** is an app for reading textbooks in Markdown: with formulas,
images, a table of contents, full-book search, and your own notes. It runs on
Windows, macOS and Linux, needs no internet after installation, and opens books
that live in a folder on your computer, are downloaded from GitHub, or arrive
as an archive.

This book is designed as a textbook with a guide. Parts I–III and V explain
the app step by step; part IV is a short course in mathematical analysis,
typeset with the very markup the app understands, demonstrating it live. Read
parts IV and III together: every theorem comes with a note on how to work with
it in study mode.

Installation is simple: download the installer for your system (or, on
Windows, the portable file — it runs without installation), launch it and
follow the prompts. On macOS the downloaded app is checked by Gatekeeper: the
build is ad-hoc signed, so the first launch opens the app by right click →
“Open”. After installation the app opens with the library start screen.

The interface speaks Russian and English: the language is switched in the
settings (`Ctrl+,`). The screenshots of this guide are taken in the Russian
interface; the labels quoted here are the English ones, and the buttons are
recognized by their icons and places.

## 1.1. Demo books

The first launch asks one question:

![First launch: the offer to load demo books](images/gs-demo.png)

The app offers to load the demo books of the `dmitrykolchev/matan` repository
(the `examples` folder). Accept if you want all the repository books right
away: the mathematical analysis textbook, this guide, its Russian version,
the courses, and a mini-book with a cover and images that demonstrates the
book format. The «Not now» button declines
politely: the app never returns to this question, and you can load the demo
books later by hand at any time (chapter 2).

The library folder defaults to `~/Documents/MatanBooks` (on Windows
`%USERPROFILE%\Documents\MatanBooks`) and is created on first launch; you can
change it in the settings (chapter 12). The answer about demo books is stored
in the settings, so the dialog appears exactly once.

The starter books can be updated. The «Book updates» button on the
start-screen shelf (an empty library shows «Get starter books…»), the
«Starter library books» row in the settings and the palette command
«Update starter books…» open the same dialog: it compares the installed
books' `book.yaml` versions and dates with the repository and marks each
row with a status — «Update», «New» or «Up to date» — so untouched books
are not rewritten. The books are picked by checkboxes («Select all»,
«Updates only»), and the chosen ones download into the library. At launch
the check runs no more than once a day and again right after an app
update; when updates are found, the dialog opens by itself. An updated
book that is open reloads with the new content — if it has no unsaved
edits (otherwise the app asks to save them first).

## 1.2. The start screen

The library greets you with tiles: one per book. Tiles are compact 4:5: the
cover fills the card, while the title, authors, progress and actions sit on a
translucent matte overlay at the bottom that densifies on hover and focus.
The cover opens full-screen with zoom: the magnifier button on a tile (when a
cover exists) and a click on the cover thumbnail in the metadata card; the
100–300% scale changes with buttons, the mouse wheel and the +/-/0 keys, an
enlarged cover can be dragged, and Escape closes the preview over the
metadata window without closing the window itself. Above the grid sits the
«Continue reading» strip: the last unfinished book with its last opened
chapter, a relative opened date, the progress and a «Continue» button.
Beside it a reading-status switch with counters — «All», «In progress»,
«Not started», «Completed» — works together with search and sorting, and
the empty state offers to reset the filters. Cards show the last opened
chapter, the relative date and a «Completed» badge. On touch screens the zoom and delete buttons stay
visible; tiles carry bookmark and note counters and a «With notes» filter.
Above the grid sits the «Tiles / List» view switch — the choice is
remembered; list rows show the cover thumbnail, title, authors, last
chapter, progress, opened date and bookmark/note counters. The pin icon
keeps a book at the top of the shelf under any sorting.

![The library start screen](images/gs-start.png)

Above the tiles there is a library search field and a row of sort buttons:
«Recent», «Title», «Progress». Search keeps the tiles whose title,
authors or folder name contain the query; sorting rearranges them, and
«Progress» puts first the books you have read the most.

![Library search and sorting](images/gs-library-filter.png)

A tile has six places of control:

* clicking the tile opens the book;
* the magnifier button (when the book has a cover) — the cover full-screen
  with zoom (see above);
* the pin button — pin the book to the top of the shelf under any sorting
  (a «Pinned» badge marks pinned books);
* the `(i)` icon in the bottom right corner — the book metadata card (title,
  subtitle, authors, edition, description, language, license, version,
  updated date, number of chapters and folder). The icon shows only for books
  with a `book.yaml` file;
* the `X` icon in the top right corner — remove the book from the library
  list. Removal is confirmed by a dialog and only by confirmation; the book
  files on disk stay untouched, and the book returns to the list if its
  folder is opened again;
* the pencil icon — editing metadata: the card turns into a form of fields
  (title, subtitle, authors separated by commas, edition, language, license,
  version, description) and a «Reveal in Explorer / Finder» button. «Save»
  writes the book's `book.yaml` and, if the book is open, changes the window
  title and the tiles; the «Updated» field gets today's date.

![The metadata editing form](images/gs-meta-edit.png)

The last tile — «Open a book…»: it opens the dialog that fills the library
(chapter 2).

The «About» dialog opens from the information button in the start-screen top
bar and from the footer of the web welcome screen. It shows the current version,
the four topological surfaces of the welcome screen (clicking switches between
faceted and wireframe views), and update checks. Each surface card has a fullscreen
button on hover or focus, and double-clicking the card opens the same mode. The
fullscreen view supports mouse rotation, wheel zoom, synchronized faceted/wireframe
switching, viewpoint reset, and navigation between all four figures with ←/→ or
the buttons at the bottom. Escape closes only the fullscreen view and leaves the
dialog open. The theme and background color are applied before the first render,
so startup does not flash.

> **Tip.** Remove everything you are not reading from the list, and the
> library becomes short and clear: tiles sort by title, the current book is
> marked with the «Opened» label.
