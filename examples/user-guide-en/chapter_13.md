# Chapter 13. Creating a book

## 13.1. The book wizard

The app creates a whole book: a folder with the table of contents
(`toc.yaml`), metadata (`book.yaml`), the `contents.md` file, and the
chapter `.md` files. The "Create a book…" button on the start screen
and the palette command "Create a new book…" open the wizard.

![The book wizard](images/gs-create-book.png)

The first fields are the book title and the "Library folder name" — a
Latin folder name the wizard suggests from the title, editable. The
subtitle, authors (comma-separated), language, version, license and
description go into `book.yaml`. The cover is chosen with
"Choose image…"; without a cover, the library tile shows the first
letter of the title.

The "Starter structure" template sets the starting parts and chapters:
"Textbook course (2 parts, 4 chapters)", "Reference guide (1 part, 3
chapters)", "Minimal (1 part, 1 chapter)". Parts and chapters are
edited right in the wizard — "Add part", "Add chapter", move, delete
(trash); every chapter has its `.md` file name, and the wizard
suggests the next number. "Create and open" writes the book into the
library folder: new files are created, files with matching names are
updated (the wizard warns when the folder already exists). The app
reports "Book "…" created (N files)", the tile appears in the
library, and, when "Open the first chapter right away in Split Editor
mode" is checked, the first chapter opens straight away in split mode.

## 13.2. Book Studio

The book structure stays editable after creation. The "Book structure"
button (layers icon) in the contents panel, the palette command, and
the "Create book structure here…" prompt in an opened empty folder
open "Book Studio: Table of Contents & Metadata".

![Book Studio](images/gs-book-studio.png)

The "Contents (toc.yaml)" tab shows the same parts and chapters:
adding, renaming, moving ("Move up", "Move down") and deleting; next
to every chapter the file status is visible — "Exists" or "Will
create". "Scan file headings" collects the `##` and `###` sections of
a chapter from its file, "Add folder .md files (N)" appends files
missing from the table of contents. "Sync contents.md" rewrites the
contents file, keeping the custom introduction; "Show YAML" shows the
resulting `toc.yaml`. "Save book" writes `toc.yaml` and `book.yaml`.

The "Metadata (book.yaml)" tab edits the title, subtitle, authors,
language, edition, version, license and cover. All changes are stored
by the same "Save book" button.
