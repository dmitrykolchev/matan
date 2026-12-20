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

## 13.3. Step-by-step book writing process

If you start a new work from scratch, everything begins with the
"Create a book…" button (it creates the book folder with `book.yaml`,
`toc.yaml` and the starter chapter files, then opens it in the editor).
If the book already exists, there is no need to create it again: just
open its folder in the library and go straight to the Book Studio
("Plan & style" / "Outline wizard") and the "Write" mode of the AI
panel.

1. **Prepare the book card.** Open the Book Studio and switch to the
   "Plan & style" tab. Set the format/genre, target audience, core
   goal, tone and presentation rules, plus the base glossary and the
   recurring characters/entities. This data is stored in
   `book-plan.json` and passed to the AI automatically, keeping the
   style and terminology consistent.
2. **Build the book structure.** On the "Outline wizard" tab describe
   the premise, set the number of parts and chapters, the focus, and
   mark whether a glossary is needed. After generation, review the
   preview, drop the extra items and press "Append to structure" or
   "Replace empty chapters" (existing chapter files are never deleted).
3. **Work out each chapter's brief.** In the contents tab open "Brief"
   for the chapter: set the goal, target words, status (Idea → Planned
   → Draft → Revision → Done) and the section bullets. If needed, press
   "Elaborate with AI" to refine the chapter's sections and bullets.
   Save the structure.
4. **Write the text in the AI panel.** Open the chapter and switch the
   AI panel to the "Write" mode. Expand "Book context" to review and,
   if you wish, switch off individual layers (brief & style, glossary,
   characters/entities, previous summaries, outline map, current draft
   text) and the summaries limit. Pick a mode: "By section" (fragment
   format and length are adjustable) or "Full chapter" (from the brief
   and sections of the plan). Review the draft in "Preview" or
   "Markdown" and move it into the editor safely: "At cursor",
   "Append", "Fill chapter" (for an empty chapter) or "Compare
   (Diff)".
5. **Lock in the book memory and move on.** Once the chapter draft is
   done, press "Generate summary" in the "Chapter summary (book
   memory)" block and save it — it is picked up automatically when the
   following chapters are written. If the AI suggests new concepts, add
   them with the "+ glossary" button. Update the chapter status and
   press "Next chapter" to repeat the cycle.
