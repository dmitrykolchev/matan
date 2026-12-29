# Advanced Markdown Authoring

Beyond plain Markdown, the app carries a full authoring toolkit: file
libraries with projects and converters, a LaTeX formula builder, chemical
formulas from SMILES/Molfile, interactive Mermaid diagrams — and exports that
keep all of it (formulas included) outside the app.

*On this static site the `mermaid`, `smiles` and `plot` blocks show as code —
the real rendering inside the app is what the screenshots below demonstrate.*

## Libraries and projects

Several folders can be connected as **libraries**: any directory with files,
listed in a unified sidebar tree with a switcher. The tree shows nested
folders and file-type icons, filters in real time, and marks projects
integrated with **Git** (a git glyph in the switcher and a badge on the
project root). Files on disk are never moved by the app; libraries can be
renamed, refreshed or detached.

The single work area picks the view by file type: Markdown preview, Monaco
code editor, image viewer, or a converter result with an instant switch to
the source. Open documents live in a tab bar with per-tab unsaved buffers;
new documents open as temporary tabs and pin on the first interaction.

Built-in **converters** turn other formats into a readable Markdown view:
CSV/TSV tables (with an interactive table editor in view mode), JSON/YAML,
XML, TOML/INI, `.tex`, FB2 books, DOCX/ODT (through Pandoc), SQLite3 schemas,
ZIP/TAR/7z listings, PDF metadata, PE dumps and hex dumps. Local JS plugins
extend the list; they run in an isolated Web Worker without DOM, storage or
network access.

![The CSV converter view: an editable table from data.csv](images/site-convert.png)

**Pandoc** (managed download from GitHub releases, SHA-256 verified, pinned
inside the app data) imports and exports external documents: DOCX, EPUB,
LaTeX, HTML, ODT, RTF — as a single `.md` file or as a whole «Matan book»
folder (`book.yaml`, `toc.yaml`, chapters, images).

## LaTeX formula builder

The `$$` button in the editor toolbar and the formula tool on the whiteboard
open the builder: live KaTeX preview, templates, symbol palettes, undo/redo,
search, `Tab` jumps between `{…}`, `Ctrl+Enter` inserts.

![The LaTeX formula builder with a live preview](images/site-latex.png)

- **Saved** tab: favorite formulas and the last 30 used ones, stored locally.
- **Two-way editing**: a rendered formula in reading mode carries «Edit» —
  the builder opens with it and replaces it on apply.
- **Matrix N×M** tab: interactive sizes and environments (`pmatrix`,
  `bmatrix`, `vmatrix`, `cases`, …), cell-by-cell editing, generated LaTeX.
- **Macros** tab: a user macro dictionary (e.g. `\RR` → `\mathbb{R}`) shared
  by the preview, the book lint and the `.tex` export (`\newcommand`
  preamble); installed by default: `\RR`, `\NN`, `\ZZ`, `\eps`, `\norm`,
  `\abs`.

Text **snippets** (trigger + body, e.g. a numbered definition or a theorem
skeleton) and the macro dictionary live in Settings → «Editor» and feed the
Monaco autocomplete, the builder, the preview, the lint and the export at once.

## Chemical formulas: SMILES and Molfile

Fenced blocks with the language `smiles` (or `smi`) draw 2D molecular
structures; `molfile`/`mol`/`sdf` draw MDL Molfiles (V2000/V3000) and SDF
records. The drawing library (OpenChemLib JS) loads lazily on the first
block.

![Rendered SMILES structures in the Cyberpunk theme](images/site-smiles.png)

```smiles
CCO Ethanol
OC(=O)C(O)C(O)C(O)CO L-ascorbic acid
```

One molecule per line; the title follows the SMILES after a space or sits in
a `# Title` comment line above; invalid lines report their number while valid
neighbours still render. Bond/wedge/heteroatom colors follow the active theme
(contrast CPK palettes); zoom, pan, fit, reset, source copy, standalone
`.svg` export and a fullscreen window are on the structure card, and a
«Drawing options» popover exposes 24 OpenChemLib parameters (implicit
hydrogens, molecular formula, CIP/chiral labels, atom numbers, …). The
chemistry builder (flask button in the editor toolbar) adds templates with
thumbnails and a live preview.

![The chemistry builder with molecule templates](images/site-chemistry.png)

## Mermaid diagrams

Fenced `mermaid` blocks render as interactive SVG: flowcharts, sequence,
state, class and ER diagrams, and `xychart-beta` charts. Colors inherit the
app theme; the card toolbar zooms, fits, resets, downloads the SVG and shows
the source; dragging pans, `Ctrl` + wheel zooms, double-click fits, and the
expand button opens the diagram fullscreen (`Esc` returns).

![A rendered mermaid diagram with the card toolbar](images/site-mermaid.png)

```mermaid
flowchart LR
  A[Chapter] --> B{Lint clean?}
  B -- yes --> C[Export .tex / HTML]
  B -- no --> D[Fix numbering] --> C
```

## Exports and lint

- **Standalone HTML**: one self-contained file — book with table of contents
  and chapter switching, KaTeX MathML (no network), plots as SVG.
- **LaTeX (.tex)**: headings and statement callouts, formulas, plots as SVG,
  user macros as a `\newcommand` preamble; engine-adaptive (LuaLaTeX/XeLaTeX
  fontspec, pdfLaTeX inputenc/T2A), Cyrillic in all three engines.
- **Book archive (.mbk)**: the book folder structure for sharing.
- **Lint** tab: broken links and anchors, unresolvable references, KaTeX and
  plot syntax, Mermaid problems, numbering gaps and duplicates — with a
  «Fix numbering» action that renumbers and updates references in place.