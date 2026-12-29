# Matan Viewer

<img width="1402" height="932" alt="image" src="https://github.com/user-attachments/assets/f3e4c457-31b9-4a47-8b8f-026d51d8ee06" />

<img width="1402" height="932" alt="image" src="https://github.com/user-attachments/assets/f56b103b-475a-4176-9f5a-9f2bf20de424" />

A mathematical analysis textbook (a first-year university course, modeled on
V. A. Zorich's course) and the desktop app **Matan Viewer** for reading and
editing it.

*This README is also available in Russian: [README_ru.md](README_ru.md).*
*Privacy policy: [PRIVACY_POLICY.md](PRIVACY_POLICY.md) — the app collects no
personal data.*

## Repository layout

```
examples/analysis/   the textbook (a book folder)
  book.yaml          book metadata (title, authors, edition, cover, …)
  toc.yaml           table of contents (the viewer navigation source, DocFX-style)
  contents.md        planned full course: 6 parts and 15 chapters
  chapter_01.md, chapter_02.md  the chapters currently present
  appendix_B.md      the appendix currently present
  cover.jpg          the book cover
  images/            images linked by the markup
examples/shaposhnikov/ lectures by S. V. Shaposhnikov (five lectures)
  lecture_01.md, lecture_02.md, lecture_03.md,
  lecture_13.md, lecture_14.md
  book.yaml, toc.yaml, cover.jpg
  work/              ASR transcripts, drafts, audits and notes
examples/cover-book/ an example book with a cover and images
examples/user-guide/ the user guide (a demo book with screen screenshots, Russian)
examples/user-guide-en/ the user guide, English edition (the same book, translated)
viewer/              the Matan Viewer app (build instructions — viewer/README.md)
```

The `toc.yaml` for `analysis` also contains planned chapters that have not yet
been created; only `chapter_01.md`, `chapter_02.md` and `appendix_B.md` are
currently present in that folder.

## Book format

A book is a folder marked by `toc.yaml` or `contents.md`; chapters, the cover
and images live in it (the textbook is `examples/analysis/`). Paths in the table
of contents and in the markup are relative to this folder: `chapter_01.md`,
`images/parabola.png`.

- Every chapter is a separate Markdown file. The textbook uses `chapter_NN.md`;
  other books may use other filenames, provided that `href` points to the file.
- A chapter section is a second-level heading with a number:
  `## 1.2. Operations on sets…`.
- Special chapter sections are the headings
  `## Problem examples with detailed solutions` and
  `## Problems for independent work` (in the table of contents they are bold).
- The problem difficulty scale: ● basic, ◐ medium, ★ advanced.
- Formulas are KaTeX (`$…$`, `$$…$$`); a literal dollar sign in prose is
  written `\$` so it does not open a formula; the viewer renders them
  in the preview.

### Table of contents (toc.yaml)

The explicit source of the sidebar navigation is `toc.yaml` in the
DocFX/Diplodoc format (DocFX `toc.yml`): a list of elements, each with `name`
(the row text), `href` (a book file) and `items` (nested elements). The top
level is parts, children are chapters (`href: chapter_01.md`), grandchildren
are headings below the chapter level (`href: chapter_01.md#10-elements-…`).

```yaml
- name: "Part I. Introduction to analysis. Sets, numbers, logic"
  items:
    - name: "Chapter 1. Sets, mappings, elements of mathematical logic"
      href: chapter_01.md
      items:
        - name: "1.0. Elements of logical symbolism…"
          href: chapter_01.md#10-elements-of-logical-symbolism-…
```

The file is generated from `contents.md` by the command
`node viewer/scripts/gen-toc.mjs` (anchors are the heading slug as on GitHub)
and is edited together with it. If `toc.yaml` is not in the book folder, the
viewer builds the same hierarchy from `contents.md` from the canonical
constructs:

| Entry in contents.md                      | Meaning                                          |
|-----------------------------------------|-------------------------------------------------|
| `## Part I. Introduction to analysis…`  | part (a group heading in the contents)           |
| `### Chapter 1. Sets…`                  | chapter → file `chapter_01.md`                  |
| `- 1.0. Elements of logical symbolism…` | a chapter section (the document structure)       |
| `- B.1. Hints to problems…`             | an appendix section (the letter → Latin in name) |
| `- **Problem examples with detailed solutions**` | a special chapter section          |
| `## Appendix A. Hints and answers`      | appendix → `appendix_A.md`                      |
| `## Index of terms`                     | → `index.md`                                    |

The rule: **chapters are numbered as in the table of contents; the textbook uses
`chapter_NN.md` with two digits.** If a chapter file is missing, the viewer shows
“File not found”, and saving creates the file — this is how a book can be filled
in gradually.

A book folder can also be produced from an FB2 e-book:
`node viewer/scripts/fb2-to-matan.mjs <file.fb2> [--out <dir>] [--mbk]` builds
`book.yaml`, `toc.yaml`, the `chapter_NN.md` files and the referenced images
under `images/` (top-level sections become parts/chapters, repeated section
titles inside one chapter are numbered so every toc row resolves to exactly one
heading, the first referenced image becomes the cover). `--mbk` additionally
packs the folder into a `.mbk` book archive; `viewer/scripts/pack-book.mjs`
packs any book folder into an archive the same way.

### Book metadata (book.yaml)

In the book folder there is an optional file `book.yaml` — the book metadata,
a YAML map `key: value` (the same minimal YAML as `toc.yaml`):

```yaml
title: "A textbook on mathematical analysis"
subtitle: "A course for the first year of university"
authors:
  - "Dmitry Kolchev"
edition: "1st edition"
description: "The classic level of rigor, modeled on V. A. Zorich's course…"
cover: cover.jpg          # a path inside the book folder
language: en
license: MIT
version: "1.2"
updated: 2026-12-08
```

All fields are optional. The viewer shows `title` (overriding the
`contents.md` heading), the authors and the number of chapters on the start
screen tile, the metadata line (authors · edition · version · updated ·
language · license) in the settings book list; `cover` sets the tile cover and
overrides the `cover.*` file. When a book is downloaded from GitHub,
`book.yaml` is downloaded together with the text and the images.

### Cover and images (the optional part of a book)

- **The cover** is a file `cover.jpg` in the book folder (`cover.jpeg`,
  `cover.png`, `cover.webp` are accepted too; the name can be set by the
  `cover` field in `book.yaml`). The viewer shows it as the start-screen
  tile; a book without a cover shows the first letter of its name.
- **Images** live next to the text, in the book folder (usually `images/`),
  and the link in the markup is written relative to the book folder:
  `![Fig. 1. Parabola](images/parabola.png)`. A link on its own line becomes
  an image block. The app reads the book path through its file API and
  substitutes a data: URL into `<img>` (the image is read once and cached),
  so the image is visible both in Tauri and in the browser. A link to a
  missing file keeps its alt text in the text, instead of a broken icon.
- When a book is downloaded from GitHub, the **whole set** is downloaded:
  the text (`md`, `yaml`, `txt`), the cover and the images. Repository
  subfolders are preserved: a file is written by its relative path into
  `books folder/name/…`, so the image from
  `examples/book/images/parabola.png` lands in `name/images/parabola.png`
  and the link `![…](images/parabola.png)` from the chapter is found.

### Interactive function plots (`plot` / `graph` blocks)

Fenced code blocks with the language tag `plot` or `graph` are automatically
rendered in the viewer as interactive 2D plots — curves, tangents, shaded
integration areas and labeled points — without external SVG or PNG files.

#### Basic DSL format

````markdown
```plot
title: Parabola and tangent
x: [-2.5, 4.5]
y: [-1, 7]
xlabel: x
ylabel: y
f: x^2 / 2 | label=f(x) | color=#6366f1 | style=solid
tangent: x^2 / 2 at x0 = 2 | label=Tangent
area: x^2 / 2 from 0 to 2 | label=∫ f(x)dx
point: (2, 2, "P(2, 2)")
```
````

Comments starting with `#` or `//` and optional YAML list prefixes (`- f: ...`)
are ignored. Attributes after `|` can use `key=value` or `key:value` (for
`tangent`, `area`, and `point`, space-separated inline attributes are accepted
too).

#### Header and viewport keys

| Key | Format / values | Default |
|---|---|---|
| `title` | Plot title (quotes optional) | `Function Plot` |
| `x` / `domain` | `[min, max]` or `min..max` (constant expressions allowed, e.g. `[-pi, pi]`) | `[-5, 5]` |
| `y` / `range` | `[min, max]`, `min..max`, or `auto` (asymptote-safe percentile clipping) | `auto` |
| `xlabel`, `ylabel` | Axis labels | `x`, `y` |
| `grid` | `true` / `false` (`yes`/`no`, `on`/`off`, `1`/`0`) | `true` |
| `equal` / `aspect` | `true` / `false` / `equal` / `1:1` (locks 1:1 axis scale) | `false` |
| `height` | Canvas height in pixels (`200`–`620`) | `320` |

#### Curves (`f`, `fn`, `func`, `function`)

- Write `f: <expr>` or a bare expression on its own line (`sin(x)`,
  `y = x^2 - 1`, `f(x) = ln(x)` — leading `y =` and `f(x) =` are stripped).
- Optional attributes after `|`: `label=...`, `color=#hex` (or any CSS color),
  `style=solid|dashed|dotted` (`dash`/`dot` aliases also work).
- Discontinuities and vertical asymptotes are detected automatically so jumps
  are not connected across the plot.

#### Tangents (`tangent`, `tangents`)

Computes the value and numerical derivative at $x_0$ and draws the dashed
tangent line, the point of tangency, and the slope `k` in the legend:

- `tangent: x^2 / 2 at x0 = 2` (also accepts `@`, `при`, `x=`, `at=`)
- `tangent: at = pi/3` (uses the first `f:` curve when no function is specified)
- `tangent: f=sin(x) at=0 label="y = x" color=#f59e0b`

#### Shaded areas & integrals (`area`, `integral`, `shade`)

Shades the region on $[a, b]$ and evaluates $\int_a^b (f(x) - g(x))\,dx$
numerically (Simpson's rule), showing the integral value in the legend:

- `area: x^2 from 0 to 2`
- `area: from=-1 to=1.5` (defaults to the first curve above the $x$-axis)
- `area: sin(x) [0, pi]` or `area: on=[0, pi]`
- Region between two curves: `area: sqrt(x) from 0 to 1 between x^2`
  (aliases for the lower curve: `between=...`, `lower=...`, `g=...`)

#### Labeled points (`point`, `points`)

- Tuple form: `point: (2, 2, "P(2, 2)") | color=#ec4899`
- Key-value or positional form: `point: x=pi/2 y=1 label="Max"` or `point: 1.5`
  (when `y` is omitted, $y = f(x)$ is evaluated on the first curve; `y` can also
  depend on `x`, e.g. `y=sin(x)`).

#### Math expression syntax

Expressions are evaluated by a built-in AST parser (no `eval`):

- **Variable & constants**: `x`, `pi` / `π`, `e`, `tau` / `τ`, scientific
  notation (`1e-3`).
- **Operators**: `+`, `-`, `*`, `/`, `^` (right-associative: `2^3^2 = 512`),
  unary `-` (`-x^2 = -(x^2)`), Unicode `−`, `·`, `×`, `÷`, and implicit
  multiplication (`2x`, `3sin(x)cos(x)`, `(x+1)(x-1)`).
- **Functions**: `sin`, `cos`, `tan` (`tg`), `cot` (`ctg`), `sec`, `csc`,
  `asin` (`arcsin`), `acos` (`arccos`), `atan` (`arctan`), `atan2(y, x)`,
  `sinh`, `cosh`, `tanh`, `ln`, `log(x)` / `log(x, base)`, `log10` (`lg`),
  `log2`, `exp`, `sqrt`, `cbrt`, `abs`, `sign` (`sgn`), `floor`, `ceil`,
  `round`, `min(...)`, `max(...)`, `pow(a, b)`.

#### JSON format

A `plot` / `graph` block whose content starts with `{` is parsed as JSON:

````markdown
```graph
{
  "title": "Sine and integral",
  "domain": ["-pi", "pi"],
  "equal": true,
  "functions": [{ "fn": "sin(x)", "label": "sin x" }],
  "tangents": [{ "at": 0, "label": "Tangent at 0" }],
  "areas": [{ "fn": "sin(x)", "from": 0, "to": "pi", "label": "∫ sin x dx" }],
  "points": [{ "x": "pi/2", "y": 1, "label": "Max" }]
}
```
````

#### Interactive controls in the viewer

- **Pan**: drag the canvas with the mouse or touch pointer.
- **Zoom**: hold `Ctrl` + mouse wheel (`Cmd` + wheel on macOS) to zoom around
  the cursor without trapping normal page scrolling, or use the `+` / `−`
  toolbar buttons.
- **Reset**: click the reset button or double-click the canvas to restore the
  initial viewport.
- **Inspect & filter**: hover over the plot for live `(x, y)` and `f(x)`
  crosshair coordinates, toggle the grid in the toolbar, and click items in the
  legend to show/hide individual curves, tangents, areas, or points.

### Mermaid diagrams (`mermaid` blocks)

Fenced code blocks with the language tag `mermaid` render as interactive SVG
diagrams (beautiful-mermaid): flowcharts (`graph` / `flowchart`), sequence,
state (`stateDiagram-v2`), class and ER diagrams, and `xychart-beta` charts
(bars, lines, combinations). The colours inherit the app theme. The card
toolbar zooms, fits, resets, downloads the SVG and shows/copies the source;
dragging pans, `Ctrl` + wheel zooms, a double-click fits, and the expand
button opens the diagram in the full viewer (`Esc` returns); unparsable code
shows the error message.

### Interactive whiteboard (`Alt+B`)

The whiteboard is a full-screen deck of slides for hand work over the book:
pen, eraser, line, arrow, rectangle, diamond, ellipse, triangle, axes,
LaTeX formulas and text blocks with inline `$…$` math — formulas and text
open an inline composer at the click point (live preview, snippets, bold,
scale), and pen strokes are vectorized (corner-preserving simplification
plus Bézier smoothing, Off/Low/Med/High). Hand-drawn primitives
auto-align; shapes and strokes rotate (Shift snaps to 15°), overlapping
objects cycle layers (`Ctrl+[` / `Ctrl+]`), and the eraser has preset and
slider sizes that erase ink only. Undo/redo `Ctrl+Z` / `Ctrl+Y`,
«Clear slide» and PNG export. The slide list (create, duplicate, rename,
delete) is a side drawer; the deck persists in `localStorage`
(`matanviewer_whiteboard_deck_v1`).

### Example book: examples/cover-book

A mini-book of two chapters that shows the optional parts — metadata, the
cover and images. Its folder is the book folder, so the download dialog
points at it directly:

```
examples/cover-book/
  book.yaml           metadata: title, authors, cover: cover.png
  cover.png           the cover (the start-screen tile)
  toc.yaml            table of contents (parts → chapters)
  contents.md         # A test book with a cover — the book title
  chapter_01.md       a chapter with links to images/parabola.png, images/slope.png
                      and a link to a missing file (the alt-text check)
  chapter_02.md
  images/             parabola.png, slope.png
```

Load the book in the app: URL `https://github.com/dmitrykolchev/matan`, book
folder `examples/cover-book` — the library gets a book “cover-book” with a
cover on its tile, and the images open inside the chapters.

## Matan Viewer — usage

Running (build details are in `viewer/README.md`, currently Russian only):

```powershell
cd viewer
npm start          # tauri dev — the app (Rust required)
# or in the browser: npm run server + npm run dev, open http://127.0.0.1:3101
```

The book is looked for in the folder next to the program; the root is set by
the environment variable `MATAN_ROOT`.

### Table of contents and navigation

- When a book folder is opened, the viewer reads `toc.yaml` and builds the
  contents hierarchy from it (parts → chapters → sections); without
  `toc.yaml` — from `contents.md`. The left panel carries two tabs that
  switch themselves: “Book” with the book title while the textbook is open,
  “Files” while an external document is open; the last opened book stays
  reachable, and without a book the “Book” tab offers “Open a book…”.
- **Table of contents** on the left is a staircase: parts (collapsible) →
  chapters (the active one highlighted, the read ones marked with a check) →
  sections and subsections of the chapter (`## N.M.`), the nesting kept as
  indents. Every row is a real link (`href="chapter_01.md"` or an anchor), so
  the row shows what it opens (tooltip and `title` — the file path).
- Clicking a link opens the chapter file; clicking an active link again
  scrolls the reader to the start of the chapter. Above the list is a quick
  filter that narrows the contents by the row labels.
- The structure of the open document is also shown on the right —
  **Document structure** (document outline): all chapter headings; the active
  one is tracked while scrolling (scroll-spy) and highlighted; clicking an
  item scrolls to it (in the editor it moves the cursor to the heading line).
- The command palette opens `contents.md` itself; `Alt+←`/`Alt+→` step
  between chapters, `Alt+[`/`Alt+]` (and the header arrow buttons) walk the
  navigation history, restoring the scroll position.
- Books are opened from the start-screen tiles (the switch goes through the
  unsaved-changes dialog); the last opened chapter and the scroll position
  are remembered per book. `Ctrl+Shift+L` opens the **statements and problems
  catalog** — a searchable index of the book's numbered definitions,
  theorems, lemmas, examples and exercises with filters (kind, difficulty,
  chapter), a preview and a jump into the text.
- Hovering a cross-reference link (“theorem 1.2”, “example 1.11”) or moving
  focus to it opens a compact quick-view popover next to the text: the
  statement title, chapter, file and line, a snippet of the text; the popover
  offers “Open in modal” (the full card) and “Go to source”.

### Start screen and book library

- The app opens on the **start screen**: a compact 4:5 tile for every book
  of the library — the cover fills the card (or the first letter of the name,
  if there is no cover), while the title from `book.yaml` (or the first
  heading of `contents.md`), the authors, the progress and the actions sit on
  a translucent matte overlay at the bottom that densifies on hover and
  focus. The magnifier button (when a cover exists) and a click on the cover
  thumbnail in the metadata card open the cover full-screen with 100–300%
  zoom (buttons, wheel, +/-/0 keys, dragging). Clicking a tile opens the book
  (through the unsaved-changes dialog, like a chapter switch).
- Above the tiles there is a library search field and a row of sort buttons:
  “Recent”, “Title”, “Progress” (`libraryFilter`, `librarySort`).
  Search keeps the tiles where the query appears in the title, the authors or
  the folder name; sorting rearranges the tiles, “Progress” puts first the
  books with the most chapters marked as read.
- Above the grid sits the «Continue reading» strip: the last unfinished book
  with its last opened chapter, a relative date, the progress and a
  «Continue» button. The reading-status switch with counters («All», «In
  progress», «Not started», «Completed») works with search and sorting; the
  empty state offers to reset the filters. Cards show the last opened
  chapter, the relative date and a «Completed» badge. On touch screens the
  zoom and delete buttons stay visible; tiles carry bookmark and note
  counters and a «With notes» filter.
- A «Tiles / List» view switch (remembered) gives compact rows: cover
  thumbnail, title, authors, last chapter, progress, opened date and
  bookmark/note counters; the pin icon keeps a book at the top of the
  shelf under any sorting.
- **One way into a book**: the “Open a book…” tile (the same icon-button in
  the header, the command palette, `Ctrl+Shift+G`). The dialog takes one
  field — a GitHub repository URL, a path to a book folder or a path to a
  book archive (`.mbk`/`.matan`, legacy `.zip` too); a URL opens the
  repository fields, a folder path — the folder buttons, an archive — the
  archive check: “Check the archive” lists its files and the book marker,
  “Unpack into the library” unpacks it into the books folder and opens the
  book (the archive layout is the book folder layout; a single root prefix is
  stripped).
- URL: “Find the book files” lists the given repository folder through the
  GitHub Contents API (recursively) and checks the book marker — `toc.yaml`
  or `contents.md`; “Download” fetches `.md`/`.yaml`/`.txt` and images
  (`.png`/`.jpg`/`.jpeg`/`.gif`/`.webp`/`.svg`/`.bmp`/`.ico`) from
  `raw.githubusercontent.com` (the progress bar runs over files) and writes
  the whole set into `books folder/name/…`, then opens the book.
- Path: the book opens where it lies, without copying into the library. The
  app normalizes the folder to the book folder (the book files lie directly
  in it), remembers it, and its tile appears on the start screen. In Tauri
  the field is filled by the system folder picker; in the dev mode the path
  is typed.
- **Close the book** (the icon in the header, the command palette,
  `Ctrl+W`) returns to the start screen; the book folder stays
  selected, the last opened chapter of every book is remembered.
- **The books folder** is one folder where books live: each book is a
  subfolder with `toc.yaml` (or `contents.md`). The default is
  `~/Documents/MatanBooks` on every platform (on Windows
  `%USERPROFILE%\Documents\MatanBooks`), created on first use; it is set in
  the settings (field + system dialog), the command palette, and
  remembered. The “Book library” section of the settings has only this field
  and its picker: the book list there is removed, books are shown as tiles on
  the start screen. Books opened from a folder outside the library stay in
  the list too.
- A tile with a cover reads the cover through the app file API (as chapter
  images do), so the book is seen with its cover in Tauri and in the browser.
- The `(i)` icon in the bottom right corner of the tile — the book metadata
  card from `book.yaml` (title, subtitle, authors, edition, description,
  language, license, version, updated date, number of chapters, folder). The
  icon shows only for books with `book.yaml`. The “Edit” button turns the
  card into a form for editing the same fields (authors — separated by
  commas); “Save” writes the book's `book.yaml` (`writeBookFile` /
  `write_book_file`), sets the `updated` field to today's date, recomputes
  the book key and moves the reader data (notes, bookmarks, progress,
  checklists) from the old key to the new one; an open book changes its
  title. The “Reveal in Explorer / Finder” button opens the book folder
  (`reveal_book_dir`).
- **Drag and drop into the window** (Tauri): `onDrop` and the
  `inspect_dropped_path` command determine what is dropped: a folder with a
  book marker opens as a book, a `.md` file opens as a document, a book
  archive (`.mbk`/`.matan`/`.zip`) goes into the “Open a book” dialog with the
  path filled in; anything else gets the hint “Drop an .md file, a book
  archive, or a book folder”.
- **Demo books on first launch**: the “Demo books” dialog offers to load the
  books of the `examples` folder of this repository (`dmitrykolchev/matan`).
  Every subfolder with a book marker is downloaded — the textbook, the
  guides, the courses and the other demo books. The branch archive is
  downloaded from
  `codeload.github.com` in one request — this host sends no
  `Access-Control-Allow-Origin` for the app origin, so the download goes
  through the shell: in Tauri via `tauri-plugin-http` (the capabilities allow
  the GitHub hosts only), in the dev mode via `/api/zip?url=…` of the local
  server. The answer (“Not now” or “Download the demo books”) is stored in
  the `demoAsked` key of the settings, the dialog appears once; if the books
  folder is empty, its selection is asked for first.
- **Starter book updates**: the «Book updates» button on the start-screen
  shelf (an empty library shows «Get starter books…»), the «Starter library
  books» row of the settings («Check book updates») and the palette command
  «Update starter books…» open the same manager. It lists the repository
  `examples/` books with a status — «Update», «New» or «Up to date» —
  comparing the `book.yaml` versions and updated dates, so untouched books
  are not rewritten; the books are picked by hand («Select all», «Updates
  only») and the chosen ones download into the library. At launch the check
  runs no more than once a day and again right after an app update; when
  updates are found the manager opens by itself. An updated book that is
  open reloads with the new content when it has no unsaved edits (otherwise
  the dialog warns to save them first).
- **New version check**: at launch the app asks GitHub for the latest release
  of `dmitrykolchev/matan` — no more than once a day, the check time is
  stored in the `updateCheckAt` key of the settings, so a day sends one
  request (the day is marked on a failed check and on a manual one too). If
  the release is newer than the current version, the “A new version is
  available” dialog offers to open the releases page, where the installer for
  the platform is downloaded: in the app it opens in the system browser, in
  the browser — in a tab. The “Updates” row in the settings shows the app
  version, the date of the last check, its result and the “Check for
  updates” button.
- **“Take out of the list”** — the X button in the top right corner of the
  tile: the book disappears from the start screen, the files on disk stay.
  Removed books are the `removedBooks` key in `settings.json`; a book returns
  to the list when its folder is opened. The app closes a removed current
  book first (the unsaved-changes dialog when editing).

### GitHub: what the dialog accepts

- A URL is accepted as `https://github.com/owner/repo`, `owner/repo`,
  `git@github.com:owner/repo.git` or a `/tree/<branch>/<folder>` /
  `/blob/<branch>/<folder>/<file>` link — the branch and the book folder are
  taken from it. The branch is chosen from a list (default branch by
  default), the book name in the library defaults to the repository name.
- Public repositories only, no token needed: `api.github.com` and
  `raw.githubusercontent.com` serve the CORS header `*`, so requests work in
  WebView2 and in the browser. The unauthenticated API limit is 60 requests
  per hour, downloading files stays under the limit.
- A book to test with: `https://github.com/dmitrykolchev/matan`, folder
  `examples/cover-book` (cover + images, see above).

### Modes

The top bar is compact: the actions stand in logical groups separated by
dividers, and the rarer ones live in a dropdown menu with hotkey hints —
«Files & book» (new file, open file, open book, save as…, reveal the
book folder, print/PDF, close book, command palette, shortcuts cheat
sheet, settings). Reading and study controls live in the preview-panel
toolbar: text size, column width (Narrow 60 / Standard 76 / Full width),
study mode, mark chapter as completed, bookmark, scratchpad and the
statements & problems catalog; the whiteboard is a direct top-bar button.
On the book screen the main actions stay one click away: the side panels,
focus mode, the book search, the «View / Split / Editor» mode switch and
the AI assistant.
The mobile header keeps only the essentials (the document title, the AI
assistant and «Menu & tools»), freeing room for the document name.

The mode switchers:

- **View** (the eye icon) — formatted Markdown preview (KaTeX, code blocks
  with a copy button, book images, GitHub-style footnotes `[^1]`, interactive
  function plots from fenced `plot`/`graph` code blocks — curves, tangent,
  area under the curve, marked point, drag-to-pan and zoom); long chapters
  with formulas scroll with the wheel without freezes (off-screen blocks are
  excluded from hit-testing and painting), formulas are not selectable by
  mouse then; paragraphs, headings, quotes, lists, whole callouts and code blocks
  are edited inline — a hover button or a double-click on an ordinary block opens
  a built-in Markdown editor in place of the block, the edit applies to the tab
  buffer with `Ctrl+Enter` (a dot appears on the tab, Monaco syncs, nothing is
  written to disk), `Esc` cancels. For Mermaid and `plot`/`graph`, use the edit
  button (a double-click on the canvas keeps the native reset action), and a
  `latex` code block remains in the formula builder (guide, chapter 4.6);
- **Editor** (the pencil icon) — the Markdown source (Monaco) with a compact
  toolbar: `H2` `H3` `H4`, `B` `I`, “Code”, “Code block”, inline formula
  `$…$` and a formula as a block `$$…$$`, the **“Textbook”** menu with
  ready-made callouts (definition, theorem, proof, remark, example, exercise,
  function plot) and mathematical symbols (sets, quantifiers, limits, sums,
  integrals, fractions, cases); the rarer elements (“Quote”, “List”,
  “Checklist”, “Link”, “Image”, “Table”, “Divider”) live in the **“More”**
  dropdown so the toolbar does not sprawl; next are the in-document search
  and the editor settings (line numbers, word wrap — the choice is
  remembered), icon-only with tooltips. Buttons insert a Markdown snippet
  around the selection (or a placeholder, if nothing is selected) and scroll
  the cursor to the inserted text; inserting marks the document unsaved at
  once. `Ctrl+V` in the editor pastes an image from the clipboard: it is
  written into the book's `images/` (`save_book_image` / `/api/bookimage`,
  the name `paste-<time>.png`) and the line `![name](images/…)` goes into the
  text. The editor status line (`analyzeMarkdownDocument`) counts words,
  reading time and formulas and checks the balance of `$`, `$$`, `\[`, `\]`
  and braces; on a problem it names the line and the reason, and clicking it
  moves the cursor to the next problem (`diagIndex`). While reading, the
  reading time and word count also appear at the top of the chapter and in
  the structure panel.
- **Split** — reader and editor side by side, the divider is dragged;
- **Open book…**, **Close the book** and **Save as…** stand in the «Files &
  book» menu (and the palette); **Settings** (the gear, `Ctrl+,`) — themes,
  colors, density, language, the book library, the Monaco options, the AI provider and updates; the window carries a pinned six-section sidebar («General», «Theme», «Reading», «Editor», «Library», «AI»), narrow screens get a scrollable tab strip.
  The mode switch, save and zoom stand on the book screen only: the start
  screen needs no document; it has its own row — new file, open file, open
  book, AI assistant, whiteboard, command palette and settings.

The layout is responsive: on a narrow screen the header becomes compact, the
extra actions move into the drawers and the bottom “Menu & tools” bar, the
document scrolls itself (the browser address bar hides), font sizes are fixed
so the browser does not auto-zoom the text, and formulas and tables fit the
screen width without horizontal scrolling (the mobile reader, user guide 4.4).

### Notes, bookmarks and the study notes

- A note is attached to a phrase (a selection in the reader) or to a
  paragraph (the button next to a paragraph) and is stored in `localStorage`
  under the book key (`matanviewer_annotations:<bookKey>`). A note has a
  category — “Note”, “Important / exam” or “Question / unclear”
  (`category`), chosen when it is created.
- The right panel (the “Notes” tab) above the list has a search field
  (`notesSearch`, searching the note text and the text of the place it is
  attached to) and a row of filter buttons: “All” and one button per
  category with the number of notes (`notesCategoryFilter`); “Reset filter”
  returns the full list. The “Expand all” and “Collapse all” buttons
  (`expandAllNotes`, `collapseAllNotes`) expand and collapse every note of
  the list at once.
- A bookmark saves the current place (`Ctrl+D`, the bookmark icon in the
  header): file, chapter, heading and scroll; the bookmark list is the
  “Bookmarks” tab of the right panel, following a bookmark returns to the
  same place, removing it is the same button. Bookmarks are the key
  `matanviewer_bookmarks:<bookKey>`.
- The “Export notes (.md)” button collects the book's bookmarks and notes
  into one markdown file (`buildStudyNotesMarkdown`) and saves it with the
  “Save as” dialog (`saveTextFile` / `save_text_dialog`); with an empty list
  the export reports that there is nothing to export.
- All reader data (notes, bookmarks, chapter progress, checklists) travel
  with the book: changing the metadata recomputes the book key and moves the
  storage keys (`migrateBookKeyStorage`).
- The **scratchpad** (the header button, the palette command “Open
  scratchpad panel”) is a working panel beside the text for draft work: “LaTeX”
  tab (intermediate derivations with a live formula preview), “Sketch” tab
  (hand sketches — pen, eraser, grid, color, undo, clear) or “Both”; it docks
  to the right or the bottom (the state survives restarts), finds the nearest
  document block (problem, theorem, heading) itself and can save the draft
  into a note of that problem (“Save to problem notes”, the category is
  chosen): the text goes into the annotation, the sketch as an image.

### AI assistant (OpenAI-compatible provider)

The **AI assistant** is a side drawer for working with readable texts:
**summarize**, extract **key concepts and formulas**, **explain** a hard
fragment in simpler words, generate **self-check questions**, **verify a
proof** (rigor, hidden assumptions, edge cases), or **chat** about the open
chapter or the selected excerpt. The reply card streams the work live —
«Connecting to model…», «Reasoning…», «Writing answer…» with a timer — and
«reasoning» models (DeepSeek R1, for example) show their thinking process
in a collapsible panel while and after generating. Under each answer there
are the model name and the generation time plus the buttons «Copy answer»,
«Regenerate», «Save to notes», «To scratchpad», «Insert in doc» (into
the open file in the editor mode) and «Compare (Diff)» (a diff dialog
improving the answer); a failed reply offers «Retry request».
The dialogue is stored on the device per document (up to twenty of the
latest) and survives a restart. It opens from the sparkle button in the top
bar (on the start screen and in the book), the mobile menu, the palette
commands of the «AI» category (toggle, summarize, explain, improve
fragment with a Diff preview, configure provider), the `Alt+A` hotkey and
the «Ask AI» button that appears over a text selection. The drawer docks
to the right or the bottom, switches the
context between «Full document» and «Selected excerpt» (the selection can
be reset), shows the approximate context size in tokens with a «trimmed»
badge and a quick context expansion, and the model-name pill opens a
quick-settings popover (profiles, suggested models, temperature, reasoning
depth). Without an open document it still answers general questions.
Answers render through the standard safe markdown renderer (formulas
included, no raw HTML).

In the editor mode the assistant becomes a co-author: the quick actions
switch to the «Write» tab («Continue», «Polish text», «Format LaTeX»,
«Draft block», «Verify proof»), the assistant reads the live editor
buffer, the editor toolbar carries the same «AI» menu with «Ask AI about
selection», and an answer can be inserted at the editor cursor or replace
the editor selection («Replace selection»).

«Improve / rewrite (Diff)» (editor toolbar «AI» menu, selection context
menu, the «AI» palette command or «Compare (Diff)» under an answer) opens
a diff dialog: the goal is the selection or the paragraph at the cursor,
goal presets «Style & clarity», «Format LaTeX», «Check & fix proof» and
«Make concise» plus a custom hint and «Regenerate»; the streaming preview
has three views — unified Diff, Before / After and rendered LaTeX — and
the revision is accepted with «Accept» (Ctrl/Cmd+Enter, kept as an undo
step) or rejected with «Reject» (Esc).

The provider is configured in **Settings → «AI provider (OpenAI-compatible
API)»**: presets «OpenAI API», «OpenRouter», «DeepSeek» (V3/R1 with a live
reasoning stream), «Google Gemini», «Groq», «Ollama (local)»
(`localhost:11434`, no key), «LM Studio (local)» (`localhost:1234`) and a
custom `/v1` URL, with the address and model remembered per preset; saved
**profiles** switch a whole provider-model-parameters bundle in one click
(from the settings or the quick popover). Every preset lists suggested
models as chips, and «Test connection» checks the endpoint and lists up to
eighty available models with a name filter. The response style is a 0–1.5
slider with preset chips, the document context limit goes up to 128k
characters (24k by default) with a token estimate, and the response length
is «Auto» (no `max_tokens` cap) or up to 32,768 tokens; «reasoning» models
add a reasoning-depth control (Auto / Low / Medium / High), a live-reasoning
display switch and free «Custom AI instructions» with the «Strict
reviewer», «Concise summary» and «Step-by-step tutor» templates. Until a
provider or the key is set, the drawer shows a friendly status panel with a
step-by-step hint and a jump into the settings.

In the desktop app, the remote provider key can be entered in the **API key**
field and is saved in the app's `settings.json`; if no saved key exists, the
shell falls back to `MATAN_AI_API_KEY` or `OPENAI_API_KEY`. The web proxy reads
the key from the server environment (`.env`, see `.env.example`). Local Ollama /
LM Studio work without a key. `MATAN_AI_BASE_URL` and
`MATAN_AI_MODEL` prefill the settings defaults. Both modes validate the
provider address the same way — external `http://` URLs, credentials in the
URL and cloud-metadata hosts are rejected (the web proxy additionally
rejects redirects and private ranges) — limit the message history and scrub
error messages of possible tokens. The web mode sends the requests through
the local Matan server (`/api/ai/status`, `/api/ai/test`, `/api/ai/chat`);
the desktop app talks to the provider through its built-in HTTP client.
Localhost providers (Ollama, LM Studio) work in both modes; on a web-library
server published to the network a localhost URL is accepted only for
requests that come from the server machine itself.

### Saving

- `Ctrl+S` (the command palette, the disk icon in the header) writes the
  book file or the open file (writing is allowed for `.md`, `.markdown`,
  `.txt`). The header indicator shows “Saved” / “Not saved”.
- Moving to another file with unsaved changes gives a dialog: “Save and
  open”, “Discard changes”, “Cancel”.
- A missing file (a chapter without a file) is saved and creates the file.
- **New file** (the top-bar button, the start screen, the opened-files list,
  the mobile menu, the palette; `Ctrl+N` in the desktop app, `Alt+N` in the
  browser) creates a blank Markdown draft and opens it in the editor with
  focus; the draft carries the «Draft» badge and has no disk path until
  saved. An empty draft offers three starter templates on the right
  («Lecture notes», «Theorem & proof», «Problem solution»), and its name
  follows the first `#` heading as you type.
- Switching between chapters, opened documents or creating another draft
  never loses work: an unsaved draft (or a browser-local file) is stashed in
  memory and restored when you come back, without the unsaved-changes
  dialog; a still-empty draft shows a «Save as…» button in the top bar
  instead of the saved check.
- Saving a draft, or “Save as…” (`Ctrl+Shift+S`) for any file, picks the
  target: in Tauri — the native save dialog (`save_md_as`, the name
  suggested from the first heading); in the browser — the save modal (file
  name with the extension unselected, the last folder remembered, quick
  folder buttons «Current book» / «Library folder» / «Recent folder»,
  target-path preview; in the web library — “Choose location…” through the
  File System Access handle, or “Download (.md)”). After the save the draft
  is bound to the chosen file and updates in the opened documents; later
  saves write silently.

### Opened files

- **Open a file…** (the command palette, `Ctrl+Shift+O`, the “+”
  button in the panel section) opens a Markdown file outside the book folder:
  in Tauri — a system dialog with the `md`/`markdown` filter, in the browser
  (dev mode) — a dialog with a path field. The file is read and written by
  its own absolute path.
- The sidebar's **“Files”** tab holds the opened-files list:
  a framed, collapsible block (the chevron collapses and expands it, the
  state survives restarts) with a counter of the open files in its header
  and a “New file” button (`Ctrl+N`) that creates a blank draft; a draft
  row carries the “Draft” badge until it is saved to disk.
  A row per file, the active one highlighted, a click opens the file again,
  the × button removes the row from the list; under the file name is the
  abbreviated parent folder (the full path is in the tooltip), so files
  with identical names in different directories stay distinguishable. A
  file missing on disk shows the row struck through; the list scrolls with
  the app theme.
- While an external file is open, the viewer shows only that file: the
  unrelated book contents are not loaded and the book tools (search, the
  statements catalog) are hidden. The book contents section below the file
  list is separated by the “Current book” heading, and when a book was open
  in the session a “Back to book” button appears under the list for a quick
  return.
- Removing the active file transitions smoothly — to the next readable
  opened file, to the active book, or to the start screen — instead of an
  empty error state.
- The list is stored by the shell side (`openFiles` in the app
  `settings.json` and in the dev server `dev-settings.json`), so it survives
  restarts; the behavior is the same in Tauri and in the browser. An opened
  file does not take part in the book contents and does not change the book
  root, the “Document structure” rail works on its headings.

### Opening a file from the operating system

The app registers as a handler of `.md` and `.markdown` (mimeType
`text/markdown`), so a file opens by double click:

- **Windows** — the installer writes the association into the registry
  (“Markdown document” with the app icon), double click launches
  `matan-viewer.exe "<file>"`. A second double click while the app is running
  hands the file to the working window (the second instance passes the
  arguments).
- **macOS** — `CFBundleDocumentTypes` in `Info.plist`, the file arrives as an
  open-file event.
- **Linux** — `MimeTypes=text/markdown` in the `.desktop`, the file arrives
  as an argument.

The file opens as a document in focus mode (the sidebar and the right rail
are hidden, `Esc` / `F11` brings them back), as a single file the shell
asked to view; `Esc` / `F11` leaves focus mode, `F11` is the focus-mode
button in the header. A row appears in the “Opened files” section,
the book next to it shows its table of contents. Only
`md`/`markdown`/`txt` can be opened, and the file must be on disk.

### Text zoom (as in the BusinessUI blog reader)

- The Zoom Out / Zoom In buttons change the preview text zoom by a 5% step
  (the range 90–200%), the “100%” button — the presets 90/100/110/125/150/175/200.
- `Ctrl+Plus` / `Ctrl+Minus` / `Ctrl+0` — increase/decrease/reset.
- The zoom is remembered between launches.
- The column-width switch («Narrow (60 ch)», «Standard (76 ch)», «Full
  width») stands in the preview-panel toolbar next to the zoom, is
  duplicated in the mobile menu and the command palette, and is remembered
  between launches.

### Theme and settings

The “Settings” button in the header (in the app also `Ctrl+,` and the
command palette) opens “Interface settings” — the
full BusinessUI theme system:

- 6 themes: Dark, Light (default), Cyberpunk (Neon), Matrix (Terminal),
  Barbie (Glamour), High contrast (AAA);
- background presets (Standard, Midnight, Obsidian, Nordic, Forest) — for all
  themes, plus “Custom color”;
- accent colors (Indigo/Emerald/Cyan/Violet/Amber, for dark/light), the base
  colors of the current theme and ready palettes;
- interface density (Comfortable/Compact) and language (Русский/English);
- the «Editor» section — advanced Monaco options in one JSON file with
  comments (the «Monaco options (JSON)…» button opens them in the built-in
  editor with autocomplete and hover docs; on desktop the file lives next to
  settings.json and survives reinstalls, on the web in browser storage with
  download/upload buttons);
- the “Updates” row — the app version, the date of the last check and its
  result, the “Check for updates” button (at launch GitHub is asked no more
  than once a day);
- the “AI provider” row — the presets (OpenAI API, OpenRouter, DeepSeek,
  Google Gemini, Groq, Ollama, LM Studio, a custom `/v1`), saved profiles,
  suggested models, the temperature, context (up to 128K characters) and
  answer-length («Auto» or up to 32K tokens) sliders, the reasoning depth
  and custom instructions, the desktop “API key” field and key status, “Test
  connection” (model list with a filter) and “Reset AI”;
- the “Starter library books” row — “Check book updates” for the installed
  books of the repository;
- the Monaco editor inherits the light/dark base palette of the active theme.

Settings and zoom are stored in the app localStorage; “Reset to defaults”
returns the light theme.

## Releases

Ready installers for Windows, macOS and Linux are built by GitHub Actions on
a tag `v*` (see `.github/workflows/release.yml` and the “Releases” section of
`viewer/README.md`).

The app can be used **without installation**: the whole interface is embedded
in the executable, one file is enough to download and run:

- **Windows**: `Matan.Viewer_<version>_x64-setup.exe` or `_x64_en-US.msi`
  for installation; `Matan.Viewer_<version>_windows_x64_portable.zip` — unpack
  and run `matan-viewer.exe` (the WebView2 Runtime is required, it is present in
  Windows 10/11);
- **Linux**: `Matan.Viewer_<version>_amd64.AppImage` — `chmod +x` and run;
  deb and rpm packages are also uploaded;
- **macOS**: only `Matan.Viewer_<version>_aarch64.dmg` and
  `Matan.Viewer_<version>_aarch64.app.tar.gz` are built by CI (Apple Silicon;
  there are no x86_64 macOS assets). Unpack `Matan Viewer.app` from the tar.gz
  and run it; the build is ad-hoc signed (no Apple certificate, no
  notarization), so the first launch opens by right click → “Open” (Gatekeeper).

The Windows builds are unsigned, the macOS builds are ad-hoc signed and the
Linux builds are unsigned.

CI attempts to add a GitHub artifact attestation for each release asset (SLSA
build provenance, signed through Sigstore with the workflow's OIDC identity, no
secrets needed). The attestation step uses `continue-on-error`, so the presence
of an attestation for a particular asset should be checked rather than assumed.
A downloaded file is verified with the GitHub CLI:

```
gh attestation verify Matan.Viewer_1.3.8_amd64.deb --repo dmitrykolchev/matan \
  --signer-workflow dmitrykolchev/matan/.github/workflows/release.yml
```

Attestations of every run are listed in the “Attestations” tab of the Actions
tab. Note that Windows SmartScreen and macOS Gatekeeper do not check these
signatures — attestation is verifiable provenance, not publisher trust.

Settings, the chosen book root, the books folder and the list of open books
(`bookRoot`, `booksDir`, `knownBooks` in `settings.json`) live in the user
configuration directory (not next to the file), the app finds the book by the
neighboring folder, `MATAN_ROOT` or the saved choice, so the portable launch
works next to the book.

After installation the app should find the book: it looks for the book folder
next to itself, by the environment variable `MATAN_ROOT` or by the saved
choice. If the app is installed away from the book, the start screen and the
sidebar offer **Open book…** — the same entry as the start-screen tile, the
folder icon-button in the header and the command palette
(`Ctrl+Shift+G`): the dialog takes a path to a book folder (in Tauri the
field is filled by the system folder picker) or a GitHub URL. A book folder
(containing `toc.yaml` or `contents.md`), a repository `book` folder, and a
repository root with the textbook in `examples/analysis` all work — the
choice is normalized to the book folder and remembered.
