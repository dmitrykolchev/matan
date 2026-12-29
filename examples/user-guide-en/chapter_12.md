# Chapter 12. Editor, settings, and book format

## 12.1. Editor mode

A book is a folder of Markdown files, and it can be edited right in the app.
The mode switcher — view, split (reader and editor side by side), and
editor — lives at the trailing edge of the viewer and editor toolbars,
next to the save button. In split mode the chapter text is typed on the
left and read on the right; the divider is dragged. Editor and reader
scrolling is synchronized: by source line for Markdown and converted files
(converters remember which source line each block came from; without such a
map — by relative position); the toggle is the link-icon button on the preview panel
and the «Sync scroll» item in the editor settings menu, on by default and
kept between sessions. Only the pane the user explicitly interacted with
(mouse, wheel, touch, scrollbar, keyboard) becomes the sync leader; the
other pane's programmatic scroll never steals it, and the leader resets
when idle and on programmatic transitions. The panes can be swapped (for Markdown and for
converted files alike): the arrows button next to the sync-scroll toggle
on the preview panel and the «Swap split panes» item in the editor settings
menu. The swap never recreates the editor — the cursor, undo history and
scroll position are kept; the divider drag direction adapts automatically,
and the chosen arrangement is remembered between sessions.

The top bar became compact: the scattered buttons are joined into logical
groups with separators, and the rarer ones are gathered into a themed
menu with hotkey hints — «Files & book» (new file, open file, open book,
«Save as…», print/PDF, presentation (slides), export to HTML,
.tex and .mbk, close book, command palette, settings). Reading and study
controls live in the preview-panel toolbar:
text size, text width, study mode, mark chapter, bookmark and
the statements & problems catalog; the interactive whiteboard and the
scratchpad are direct top-bar buttons. A right click in the reader
opens a context menu — «Copy», «Copy Markdown», «Add to AI context»,
«Ask AI», «Improve / rewrite (Diff)», «Add note», «Edit block», «Select
all» — over a selected excerpt or a single block, read-only mode included;
embedded widgets and input fields keep their own menus. The main actions of the book screen
stay one click away: the side panels, focus mode, search and the AI
assistant (chapter 4); the view/split/edit mode switch moved to the
trailing edge of the viewer and editor toolbars — next to the save button.

![Split mode: reader and editor](images/gs-split.png)

The editor is a full Monaco editor with Markdown highlighting: lines, line
numbers (optional), word wrap, saving with `Ctrl+S`. The structure panel
links the modes: clicking a heading of the chapter's table of contents puts
the editor cursor on the line of that heading, and vice versa, editing the
contents is visible at once.

The editor toolbar is compact: headings H2–H4, bold, italic,
the `$...$` inline formula and the `$$` button opening the LaTeX formula
builder (live KaTeX preview, ready-made templates, symbol palettes,
undo/redo, search, Tab jumps between `{…}`, Ctrl+Enter inserts), the
«Textbook» menu with
ready-made textbook callouts (definition, theorem, proof, remark, example,
exercise, function plot) and mathematical symbols (sets, quantifiers,
limits, sums, integrals, fractions, cases). The rarer elements — «Quote»,
«List», «Checklist», «Link», «Image», «Table», «Divider», «Code» and «Code
block» — live in the «More» dropdown so the toolbar does not sprawl; the
«Textbook» and «More» buttons are icons with tooltips. Next to them is the
«AI» menu («AI writing helper»): «Continue writing», «Rewrite & polish»,
«Format Markdown / LaTeX», «Draft section / example», «Translate…», «Check rigor &
formulas», «Improve / rewrite (Diff)» and «Ask AI about selection»
(chapter 4). Then the in-document
search, the gear with the editor settings (line numbers, wrapping,
sync scroll, «Monaco options (JSON)…») and the «Save» button at the end of the row:
icon only, without a label, with a tooltip.

A separate Markdown or text file opens right from the running viewer: the
button in the top bar, the palette command
(`Ctrl+Shift+O`), the mobile menu, or by dragging a `.md`, `.markdown` or
`.txt` file into the app window; the browser mode also has the
«Choose from computer…» button, and double-clicking a `.md` file (when the
app is assigned to Markdown) opens it as a new tab of the running window. Such files live in the same modes: they are
read, edited, saved. Close a document — `Ctrl+W`; with unsaved changes the
app asks: «Save and continue», «Continue without saving» or «Cancel» — the
last option keeps you in the document. Switching to another library file or
chapter is free: the unsaved edits stay in the tab's buffer (section 12.13).
The header shows a library file by its library name and relative path, not by
the internal `lib:` token. The file's statusbar shows the encoding it is read
with; the button with the encoding name switches it (UTF-8, Windows-1251,
Windows-1252, ISO-8859-2, KOI8-R, IBM-866, UTF-16 LE/BE): the file is
re-read in the chosen encoding, unsaved edits are kept, and the choice is
remembered for that file.

The «New file» button (it also lives in the mobile menu and in the command
palette; `Ctrl+N` in the desktop app, `Alt+N` in the browser) creates a
blank Markdown document and opens it right away in editor mode with the
focus on the text. An empty draft offers three ready templates on the
right: «Lecture notes», «Theorem & proof» and «Problem solution». Such a
document is a draft: the opened-files list marks it with the «Draft»
badge, and it has no path on disk yet; its name follows the first `#`
heading as you type.

Switching between chapters, opened documents, or creating another file
never loses work: each tab's unsaved edits are kept in its own memory
buffer and come back in place when you return — without the
unsaved-changes dialog. A still-empty draft shows the «Save as…» button in
the header instead of the «Saved» check.

Saving a draft — `Ctrl+S` or the «Save as…» command (`Ctrl+Shift+S`, works
for a regular file too): the desktop app opens the system dialog for the
folder and the file name, the web app opens the save window: the file name
is selected up to the extension, the last folder is remembered, there are
quick folder buttons («Current book», «Library folder», «Recent folder»)
and a target-path preview (in the web library — «Choose location…» through
the browser file API, or «Download (.md)»). For a draft, the name is suggested
from the document's first heading; for an already open file, its current name
is suggested without the library's virtual prefix. After saving to a new file,
the editor switches to that copy: the old tab and its buffer are replaced, while
the old file on disk remains untouched. For a draft, the «Draft» badge
disappears, the file updates in the opened documents, and further edits save
silently — with the same `Ctrl+S`.

## 12.2. Images from the clipboard

`Ctrl+V` in the editor pastes an image from the clipboard: the app saves it
into the book's `images/` folder (the file gets the name
`paste-<time>.png` and the same name the source gave the snapshot), writes
the line `![name](images/paste-....png)` into the text, and says where the
file landed. The image is made by a screen capture, copied from a browser or
from a graphics editor — formats png, jpg, gif, webp, svg. The image becomes
part of the book: it is read in the reader, lies next to the chapters, and
goes into the book's archive (.mbk).

## 12.3. Formula checking

The editor status line watches the mathematical markup: the app counts
formulas and checks that `$`, `$$`, `\[` and `\]` and the braces inside
formulas are balanced. All is well — the line says «Formulas & braces
balanced». There is a problem — the line names the line number and the
reason («unclosed $ delimiter», «unclosed $$ block», «unmatched curly
braces { }»); if there are several problems, a counter like `2/3 (2 more)`
shows on the right, and clicking the line jumps to the next problem, putting
the editor cursor on its line.

![The status line: a warning about an unclosed brace](images/gs-editor-diag.png)

## 12.4. Settings

The settings menu (the gear in the header, `Ctrl+,`) governs the interface
language (Russian and English), the theme and base colors, interface
density, the library folder, editor parameters (line numbers, wrapping),
the advanced Monaco options (JSON) and reading typography (column width,
font). On the first run the language
follows the OS settings: Russian only when the system's primary language is
Russian, English everywhere else; a language chosen by hand is remembered.
The library folder defaults to
`~/Documents/MatanBooks` (on Windows `%USERPROFILE%\Documents\MatanBooks`)
and is created automatically; you can change it in the same place.
Downloaded books are written there, and the start screen is built from it.

The settings window carries a pinned left sidebar with eight sections —
«General», «Theme», «Reading», «Chemistry», «Editor», «Library»,
«Converters», «AI» (the «Library» section is hidden in the web build):
only the active section shows and the last choice is remembered; keyboard navigation works
with the arrow keys, and jumping to the AI settings opens the «AI» section.
The window has a fixed height so it does not jump between sections; on
narrow screens (up to 640px) the navigation turns into a horizontally
scrollable tab strip on top. The «Reset to default settings» button is
pinned at the left of the footer. Resetting settings, theme colors, Markdown
blocks, snippets, and AI requires confirmation.

The «Editor» section holds the advanced Monaco options: one JSON file with
comments — the «Monaco options (JSON)…» button opens it in the built-in
editor, where option hints and autocomplete work. On desktop the file lies
next to settings.json in the app config directory and survives
reinstalls; in the web build the options live in browser storage, with
«Download JSON» and «Upload JSON» buttons for moving them to another
browser. The file comes pre-filled with the defaults and an explanation of
every option. The same section holds the «User Snippets & LaTeX Macros»
card — section 12.10.

The «Chemistry» section holds the default chemical-structure drawing
parameters (section 12.18) with a live preview: the OpenChemLib flags,
the label size and the molecular formula display; changes apply to the
formulas in the open document right away.

![The app settings](images/gs-settings.png)

The update check lives in the «General» and «Library» sections (hidden in
the web build): the app version, the date of the last check, its result, and
the «Check for updates» button. At
launch the app asks GitHub about the latest repository release, no more than
once a day — the check day is remembered in the settings. If the release is
newer, the «A new version is available» dialog offers to open the releases
page, where the installer for your system lies; the app cannot replace
itself, the installer must be downloaded by hand. A manual check from the
settings works the same day: it also marks the day as checked.

The «AI provider» row configures the AI assistant (chapter 4): the provider
presets (OpenAI API, OpenRouter, DeepSeek, Google Gemini, Groq, Ollama, LM
Studio, a custom `/v1`), saved profiles and suggested models, the
response-style, context (up to 128K characters) and answer-length («Auto»
or up to 32K tokens) sliders, the reasoning depth, custom instructions,
the desktop «API key» field and key status, and the «Test connection» (model list with a filter)
and «Reset AI» buttons. The «Starter library books» row — the «Check book
updates» button: comparing the installed repository books with the new
versions (chapter 1).

## 12.5. Hotkeys

* `Ctrl+Shift+G` — the «Open a book» dialog;
* `Ctrl+Shift+O` — open a Markdown or text file;
* `Ctrl+Shift+D` — duplicate the current place in a new window;
* `Ctrl+N` (desktop) / `Alt+N` (browser) — new file (draft); in the
  «Projects» tab of a local project, `Ctrl+N` / `Ctrl+Shift+N` create a file or
  folder in the tree (chapter 3);
* `Ctrl+Shift+S` — «Save as…» for the open file;
* `Ctrl+Shift+F` — search across the whole book;
* `Ctrl+W` — close the book or document;
* `Alt+B` — the interactive whiteboard (chapter 6);
* `Alt+A` — the AI assistant (chapter 4);
* `Ctrl+B` — the table-of-contents panel;
* `Ctrl+O` — jump to the book contents;
* `F11` / `Esc` — focus mode;
* `Alt+→`, `Alt+←` — chapters;
* `Ctrl+=`, `Ctrl+-`, `Ctrl+0` — text zoom;
* `Ctrl+S` — save (a draft opens «Save as…»); `Ctrl+P` — print;
* `Ctrl+D` — bookmark and remove bookmark (chapter 7);
* `Ctrl+V` — paste an image from the clipboard in the editor (chapter 12);
* `Ctrl+,` — settings;
* `Ctrl+K` — the command palette;
* `Ctrl+Shift+L` — the statements and problems catalog (chapter 5);
* `Alt+[`, `Alt+]`, `Ctrl+Alt+←`, `Ctrl+Alt+→` — the navigation history
  (chapter 3);
* `?` — the keyboard shortcuts cheat sheet: every combination in one window
  (also from the palette and the «Files & book» menu).

Several windows open at once: `Ctrl+Shift+D` or the «Duplicate window»
item in the «Files & book» menu gives the new window the current
place; from the shell, launching the app with `--new-window` (or `-n`)
creates another window in the running instance, and double-clicking a
`.md` while the app runs opens it as a new tab of the running window. The windows keep their
places independently, while notes, bookmarks and settings are shared: they
live on the device. Unsaved edits stay in the window they were made in.

The command palette (`Ctrl+K` or the header button) collects every app
action: modes, opening a book or file, jumping to a chapter, book search,
zoom and column width, editor settings, themes, language, quit, the AI
assistant commands, including «improve fragment (Diff)»
(the «AI» category: open the assistant, summarize, explain, configure the
provider) and «Update starter books…». Type a couple of
characters — the palette keeps the matching commands; the arrows pick a
command, `Enter` runs it, `Esc` closes the palette. While the palette is
open, the other viewer hotkeys do not act. The mode switches only through
the header buttons, the palette, or hotkeys: double-clicking the text does
not change the mode.

The save indicator lives in the header next to the document title. While
there are unsaved edits it shows an amber «Unsaved» button — clicking it
saves the file right away (`Ctrl+S` works too). After a save, a green
«Saved» confirmation shows for a couple of seconds, then a quiet document
icon with a check is left. A draft that is not saved yet shows the
«Save as…» button in place of the indicator.

## 12.6. Book format

A book is a folder with a navigation marker: `toc.yaml` or `contents.md`.
The fullest form:

```text
book/
  toc.yaml        parts and chapters: name + href, a chapter has subsections
  contents.md     the table of contents in markdown (the book marker)
  book.yaml       metadata: title, subtitle, authors, edition,
                  description, cover, language, license, version, updated
  cover.jpg       the tile cover (or cover.png, cover.webp)
  chapter_01.md   chapters
  images/         the images the markup links to
```

Chapter markup is ordinary Markdown with the extensions the app understands:
LaTeX formulas (`$...$` and `$$...$$` blocks — ```latex fences become
display formulas just like `$$`; write a dollar sign in the prose as `\$`,
otherwise two `$` in a paragraph pair up into a formula),
tables, lists, checklists `- [ ]`, fenced code,
images `![caption](images/x.png)`, footnotes `[^1]`. External links
(`http://`, `https://`) open in the system browser. The markup follows
CommonMark and GFM: nested emphasis (`*`, `_`, `**`, `__`, `***`) and
strikethrough `~~text~~`, tables that survive `|` inside formulas and
code, nested and multi-paragraph lists, `~~~` fences and multi-character
code spans, reference links `[text][id]` with definitions anywhere in the
chapter, autolinks `<https://…>` and the safe HTML `<br>`, `<sup>`,
`<sub>`, `<kbd>` (any other HTML prints as text).
Callouts are recognized by their first words:

* `**Definition 2.1.**`, `**Theorem 2.2.**`, `**Lemma 2.3.**`,
  `**Corollary 2.4.**`, `**Claim 2.5.**`, `**Axiom 2.6.**`,
  `**Example 2.7.**`, `**Problem 2.8.**`, `**Ex. 2.9.**`
  (the number gives the cross-reference key; in parentheses you can write
  the callout name — it stays in the text);
* a callout must be an ordinary paragraph, not a quote: only a paragraph
  gets the color and the link key; «Remark N.M» is the exception, it is
  formatted as a quote `> **Remark 5.1.** ...`;
* `*Proof.*` and `*Solution.*` are foldable blocks;
* links of the form "theorem 2.2", "def. 2.1", "remark 2.8", "ex. 2.6"
  become clickable;
* GitHub-style footnotes: a `[^1]` reference in the text and a
  `[^1]: …` definition (usually at the end of the chapter); a
  continuation paragraph is indented by four spaces, and the label can
  be any word without spaces (`[^source]`);
* function graphics: code blocks with the language `plot` (or `graph`)
  build interactive 2D plots — details in section 12.7;
* mermaid diagrams: code blocks with the language `mermaid` build
  interactive diagrams — details in section 12.8;
* chemical structures: code blocks with the language `smiles` (or
  `smi`), `molfile`, `mol` and `sdf` draw 2D molecular structures —
  details in section 12.18;
* svg images: code blocks with the language `svg` draw their content
  as a centered image; non-svg content stays code.

A book can be sent as an archive (the structure is that of the folder,
chapter 2) or placed in a GitHub repository: the app finds it both in the
subfolder `book` and in the `examples/...` layout.

## 12.7. Interactive function plots

A code block with the language `plot` or `graph` is drawn by the reader as
an interactive 2D plot: curves, parametric and polar curves, implicit
equations, vector fields, tangents, shaded integral areas and labeled
points — without external images. Cartesian plots need at least one
function:

```plot
title: Parabola and tangent
x: [-2.5, 4.5]
y: [-1, 7]
f: x^2 / 2 | label=f(x) | color=#6366f1 | style=solid
tangent: x^2 / 2 at x0 = 2 | label=Tangent
area: x^2 / 2 from 0 to 2 | label=∫ f(x)dx
point: (2, 2, "P(2, 2)")
```

Comments starting with `#` or `//` and YAML list prefixes (`- f: ...`) are
ignored. Attributes after `|` are written as `key=value` or `key:value` (for
`tangent`, `area` and `point`, space-separated inline attributes work too).

Title and viewport:

| Field | Format / values | Default |
|---|---|---|
| `title` | plot title (quotes optional) | `Function Plot` |
| `x` / `domain` | `[min, max]` or `min..max`; constant expressions allowed, e.g. `[-pi, pi]` | `[-5, 5]` |
| `y` / `range` | `[min, max]`, `min..max` or `auto` (asymptote-safe percentile clipping) | `auto` |
| `xlabel`, `ylabel` | axis labels | `x`, `y` |
| `grid` | `true` / `false` (`yes`/`no`, `on`/`off`, `1`/`0`) | `true` |
| `equal` / `aspect` | `true` / `false` / `equal` / `1:1` — locks the 1:1 axis scale | `false` |
| `height` | block height in pixels (200–620) | `320` |

Curves. An `f: <expression>` line or a bare expression on its own line
(`sin(x)`, `y = x^2 - 1`, `f(x) = ln(x)` — a leading `y =` and `f(x) =` are
stripped). Attributes after `|`: `label=...`, `color=#hex` (or any CSS
color), `style=solid|dashed|dotted` (the aliases `dash`/`dot` also work).
Discontinuities and vertical asymptotes are detected automatically, so
jumps are not connected across the plot.

Parameters and animation. The `param:` / `slider:` lines (or a bare line
`a = [0, 5] value=2 step=0.5`) declare named parameters: the `[min, max]`
range and the optional `value=` (default — the midpoint) and `step=`
(default — a hundredth of the range). Parameters are available to any
curve: `f: a * sin(x)`, `parametric: a * cos(t), a * sin(t)`. A slider
appears below the plot for each parameter; the animation button
(Play/Pause) sweeps the parameter back and forth over the whole range (a
full pass takes about 4 seconds); one parameter animates at a time.

Other curves and fields. `parametric:` (alias `curve:`) draws the
parametric curve `x(t), y(t)` with the range `t=[0, 2*pi]` (default
`[0, 2π]`; the `x(t) = ..., y(t) = ...` form is accepted too); `polar:`
draws the polar curve `r(θ)` (the variable is `theta` or `t`, the range
goes in `t=`); `implicit:` draws the implicit curve $F(x, y) = 0$
(`x^2 + y^2 = 4` is equivalent: the right-hand side moves to the left)
with the marching squares method; `vector:` (aliases `vectorfield`,
`field`) draws the vector field `(P(x, y), Q(x, y))` with the attributes
`density=` (5–24, default 13) and `normalize=` (default true). These
lines do not require `f:`.

Tangents. `tangent` computes the value and the numerical derivative at the
point $x_0$ and draws the dashed tangent line, the point of tangency and the
slope `k` in the legend:

* `tangent: x^2 / 2 at x0 = 2` (`@`, `при`, `x=` and `at=` are accepted too);
* `tangent: at = pi/3` — the tangent to the first `f:` curve;
* `tangent: f=sin(x) at=0 label="y = x" color=#f59e0b`.

Areas and integrals. `area` shades the region on $[a, b]$ and evaluates the
integral numerically (Simpson's rule), showing the value in the legend:

* `area: x^2 from 0 to 2`;
* `area: from=-1 to=1.5` — defaults to the first curve above the x-axis;
* `area: sin(x) [0, pi]` or `area: on=[0, pi]`;
* between two curves: `area: sqrt(x) from 0 to 1 between x^2`
  (aliases for the lower curve: `between=...`, `lower=...`, `g=...`).

Points.

* Tuple form: `point: (2, 2, "P(2, 2)") | color=#ec4899`;
* named or positional form: `point: x=pi/2 y=1 label="Max"` or
  `point: 1.5` (when `y` is omitted, it is evaluated as f(x) on the first
  curve; `y` may depend on `x`, e.g. `y=sin(x)`).

Expressions are evaluated by a built-in parser (no eval): the variable `x`,
the constants `pi` / `π`, `e`, `tau` / `τ`, scientific notation (`1e-3`);
the operators `+`, `-`, `*`, `/`, `^` (right-associative: `2^3^2 = 512`),
unary minus, the Unicode `−`, `·`, `×`, `÷` and implicit multiplication
(`2x`, `3sin(x)cos(x)`, `(x+1)(x-1)`); the functions `sin`, `cos`, `tan`
(`tg`), `cot` (`ctg`), `sec`, `csc`, `asin` (`arcsin`), `acos` (`arccos`),
`atan` (`arctan`), `atan2(y, x)`, `sinh`, `cosh`, `tanh`, `ln`, `log(x)` /
`log(x, base)`, `log10` (`lg`), `log2`, `exp`, `sqrt`, `cbrt`, `abs`,
`sign` (`sgn`), `floor`, `ceil`, `round`, `min(...)`, `max(...)`,
`pow(a, b)`.

JSON format. A block that starts with `{` is parsed as JSON:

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

Interaction. Dragging the canvas with the mouse or a finger pans the plot.
`Ctrl` + wheel (`Cmd` + wheel on macOS) zooms around the cursor without
trapping the page scroll; there are also the `+` / `−` buttons in the
toolbar. Reset — the reset button or a double-click on the canvas. Hovering
shows the crosshair coordinates (x, y) and the f(x) values; the grid can be
toggled in the toolbar, and clicking a legend item shows or hides the
matching curve, tangent, area or point. The plot toolbar also has the
«SVG» and «PNG» buttons: the plot downloads as a vector or raster image.

## 12.8. Mermaid diagrams

Code blocks with the language `mermaid` render as interactive diagrams. All
types beautiful-mermaid draws are supported: flowcharts (`graph`,
`flowchart`), sequence diagrams (`sequenceDiagram`), state diagrams
(`stateDiagram-v2`), class diagrams (`classDiagram`), ER diagrams
(`erDiagram`) and `xychart-beta` charts (bars, lines, combinations). The
syntax is plain Mermaid; the diagram colours inherit the app theme.

The diagram lives in a card: the title comes from the block's frontmatter
or the diagram kind, and the card toolbar has zoom in/out, «Fit», «100%»,
SVG download, and showing/copying the source code. Dragging pans, `Ctrl` +
wheel or `+` / `−` zoom, a double-click fits to the screen; the expand
button opens the diagram in the full viewer (`Esc` returns). If the code
does not parse, the card shows the error message.

## 12.9. LaTeX formula builder

The `$$` button in the editor toolbar (section 12.1) and the formula
tool on the interactive whiteboard (section 6.2) open the formula
builder: live KaTeX preview, templates, symbol palettes, undo/redo,
search, Tab jumps between `{…}`, Ctrl+Enter inserts. New capabilities:

* the «Saved» tab with the history: favorite formulas and the last 30
  used ones are stored locally (the app storage); the star on a formula
  card adds it to favorites or removes it;
* two-way editing from reading mode: a rendered formula has the
  «Edit» button — a click opens the builder with that formula, and after
  the edit it replaces the original in the text;
* the «Matrix N×M» tab: interactive matrix and system sizes — the
  environment (`pmatrix`, `bmatrix`, `vmatrix`, `Vmatrix`, `Bmatrix`,
  `matrix`, `cases`), the row and column count, cell-by-cell editing;
  the LaTeX is generated automatically;
* the «Macros» tab: the user macro dictionary (a name and a KaTeX
  expansion, e.g. `\RR` → `\mathbb{R}`); the macros work in the builder
  preview, the book check (section 12.12) and the `.tex` export
  (section 12.11, the `\newcommand` preamble). Installed by default:
  `\RR`, `\NN`, `\ZZ`, `\eps`, `\norm`, `\abs`.

## 12.10. Snippets and LaTeX macros

The settings, in the «Editor» section (section 12.4), hold the «User
Snippets & LaTeX Macros» card. It has two lists:

* text snippets: a trigger, a label, a body. Built-in: «опр»
  (definition with a number), «теор» (theorem and proof skeleton),
  «разд» (section with the contents block), «plot» (plot with a
  parameter), «callout» (a `[!NOTE]` callout) — the triggers are the
  literal strings typed in the editor. Snippets are available in the
  editor autocomplete and toolbar; user ones are added and removed, and
  the set resets to the built-in ones;
* LaTeX macros: the same dictionary as the builder's «Macros» tab
  (section 12.9).

The lists are stored locally and shared by every tool at once: the
Monaco autocomplete, the formula builder, the preview, the book check
and the `.tex` export.

## 12.11. Exporting books and documents

The «Files & book» menu (section 12.1) has three export items; on the
desktop every export opens the native save dialog:

* «Export standalone HTML» — one self-contained HTML file. With a book
  open: all chapters from `toc.yaml` with the table of contents and
  chapter switching; with a document open: the single file. Formulas are
  rendered with KaTeX (MathML, no network), plots are embedded as SVG,
  Mermaid diagrams stay code blocks; the file switches between the light
  and dark themes;
* «Export to LaTeX (.tex)» — the current document: headings, theorem,
  definition and proof callouts, notes, lists, formulas, plots (as SVG)
  and the preamble with the user macros (`\newcommand`); the preamble
  adapts to the engine: LuaLaTeX and XeLaTeX get fontspec with a
  Cyrillic-capable family, pdfLaTeX keeps inputenc and T2A; the babel
  language follows the document content, so Cyrillic typesets in all
  three engines;
* «Export book (.mbk)» — the book archive: `toc.yaml`, `book.yaml`,
  `contents.md`, chapters and images — the structure of the book folder
  (chapter 2).

## 12.12. Book problems (lint)

The sidebar has the fourth tab «Lint» with the problem-count badge. The
check runs when the tab opens: with a book open — all Markdown chapters
of the book (up to 80 files); with a separate document open — it. The
check covers:

* broken file and anchor links, unresolvable statement references
  («theorem 1.2» without a label);
* KaTeX formulas (with the user macros): syntax errors, unclosed `$$`
  blocks;
* `plot` code-block syntax;
* Mermaid: an unknown diagram type, an empty block;
* statement numbering: gaps and duplicate numbers inside a chapter;
* unused images in `images/`.

Problems split into three severities (error, warning, info) and filter;
clicking a problem opens the file and puts the cursor on the line (in
view mode the app switches to split). The refresh button re-runs the
check. Numbering problems carry a «Fix numbering» button on their row: it
renumbers the chapter's statements and updates the references to them in
the same chapter (the open document is patched in the editor, a file on disk
is rewritten), then the check runs again.

## 12.13. Open tabs bar

Above the work area runs the horizontal bar of the open-document tabs:
book chapters and separate files. Each tab keeps its own buffer of unsaved
edits: a modified tab shows the dot on its own label, and switching
between files, chapters and tabs is free — returning to a tab shows its
unsaved edits from memory in the editor and the preview, not what is on
disk. When returning to a tab or following a bookmark, the app identifies the
document by its path, not by the tab label (“Book”, “Project” or “File”).
Same-named files from a book and a project remain distinct documents. Project
virtual paths are read through the project API, and unsaved edits are restored
from the tab buffer. Tabs close with the × button, the middle mouse button or
`Ctrl+W` — after closing, the focus moves to the neighbouring tab. Printing
hides the document tabs; deleting a file also closes its tab.

Closing a modified tab — even a background one — moves the focus to it and
opens the confirmation dialog («Save and continue», «Continue without
saving», «Cancel»): before answering you see exactly the text you are
about to save or discard. Book tabs close together with the book — when
the book is closed and when another book is opened; modified book tabs are
confirmed while the book is still open, so their edits save into the right
folder. Other tabs are untouched; closing a book or the window still checks
their modified versions: the focus moves to the first modified one and the
dialog opens. The command palette (`Ctrl+K`) carries the «Save all modified
files» command: all modified tabs are saved in one action (a count notice
is shown); a nameless new draft is moved to focus so you can pick a save
path.

When a modal dialog opens, focus moves inside it; `Tab` and `Shift+Tab` do not
move focus outside the dialog. After closing, focus returns to the element that
was active before opening; for nested dialogs, it returns to the previous layer.

Temporary tabs (like in VS Code): new documents — from libraries, from
files and from book chapters — open with an italic title and replace the
current active temporary tab until you start working in it. A tab pins on
your own scrolling of the document (programmatic scrolling and the
sync-echo do not count), on a click, focus, text selection or any text
change, and on a double click on the tab itself; new drafts open pinned
right away. Pinning on scroll is configurable in Settings → Reading
(«Tab pinning»): when disabled, scrolling no longer pins — the tab stays
temporary until pinned explicitly. The chapter tab mode («Chapter tabs» in
the same settings): by default chapters open in one tab (the previous clean
chapter tab is replaced in place), optionally each chapter opens in a new
tab; tabs with unsaved edits are never replaced in either mode.

When the last tab is closed, the document state is cleared completely
and the work area shows an empty screen with quick actions — open a file,
open a book, create a new document, open the command palette (`Ctrl+K`) —
and the list of recent files and chapters. Files from libraries are included in
this list as well.

## 12.14. Presentation (slides)

The «Files & book» menu («Presentation (Slides)») and the preview
toolbar button open the current document as slides. The slide card
fills the whole available area with the stage padding accounted for;
every slide has the same card height and long content scrolls inside
it. The split modes on
the bottom bar: auto (by `##` headings, or by `---` lines when there are
two or more of them), and manually `##` or `---`; markers inside code
blocks and the frontmatter are ignored. Navigation: `←` / `→` / `Space`
/ `PageUp` / `PageDown` / `Home` / `End`, exit — `Esc`; at the bottom —
the progress bar and the slide counter. The marker button (or the `D`
key) turns on drawing over the slide: the pen colors are picked, the
clear button erases the drawings of the current slide; ⛶ toggles
fullscreen.

## 12.15. File converters

The settings, in the «Converters» section (section 12.4), manage the
built-in converters and register local JS plugins. The built-in
converters turn files into a readable Markdown view in the work area:

* tables: CSV/TSV — Markdown tables; in view mode the interactive table
  editor opens (filter, sorting, cell editing, saving to the file);
* structured data: JSON/YAML, XML, TOML/INI (and `.cfg`, `.conf`);
* LaTeX (`.tex`): headings, statement callouts, lists and `$…$` / `$$…$$`
  formulas — a readable Markdown preview;
* FB2 books (`.fb2`, FictionBook 2.0): headings and parts, epigraphs,
  poetry and quotes, tables and embedded images — a readable Markdown
  preview;
* office documents: Word (`.docx`) and OpenDocument (`.odt`) — a
  readable Markdown preview through Pandoc (text, tables, images);
  a local Pandoc copy is required (set it up via «Import with
  Pandoc…», section 12.17); without Pandoc the hex dump remains
  available; while the binary runs the panel shows a «Converting
  with Pandoc…» state;
* databases: SQLite3 (`.db`, `.sqlite`, `.sqlite3`) — the schema and the
  first rows;
* archives: ZIP — the contents; TAR, TAR.GZ, TGZ, GZ — the file list;
  7z — the archive header;
* PDF: the version, the size, the approximate page count and the
  metadata (Title, Author, Creator, Producer);
* executables: the PE dump; audio and video: the player; everything
  else: the hex dump.

Plugins run in an isolated Web Worker without access to the DOM, storage
or network. The sandbox has ready templates, and the test button shows
the fixed output console: the captured `console.log` / `info` / `warn` /
`error` and the execution time.

## 12.16. Comparing files

File comparison opens in a separate modal window based on `app-monaco-diff`.
The editor is read-only and does not change open tabs. There are two scenarios:
«Compare with current…» compares the active document with a selected file, while
«Compare two files…» provides independent left and right slots. Entry points are
the context menus of tabs and library-tree files («Compare with current», «Select
for compare», «Compare with selected») and the command palette (`Ctrl+K`). The file
selected for comparison carries an icon, highlight, and tooltip; clear the marker
by clicking the icon or by choosing «Clear compare selection».

Files can be chosen from open tabs, book chapters, libraries, and disk. If a file
is open in a tab with unsaved edits, the comparison uses the tab buffer and marks
it as «unsaved». In browser mode a local file is chosen through `<input type="file">`;
an arbitrary path through the file API is available only where that API is supported.

Controls include «Diff» / «Before / After», swapping sides, ignoring leading and
trailing whitespace, word wrap, previous/next change navigation, and `+N / −M`
stats. Identical texts are reported in the status line. Binary files and files
larger than 2 MB are not compared; the reason appears in the reserved status row.
Closing the window with `Esc` or the «Close» button in the footer leaves tabs and
their buffers untouched.

> **Tip.** Start your own notes book: a folder, `toc.yaml`, chapters with
> definitions and problems. The app becomes a working notebook: checklists,
> annotations, search across all chapters and cross-reference links — all on
> your own files.

## 12.17. Pandoc: document import and export

External documents (DOCX, EPUB, LaTeX, HTML, ODT, RTF) import and export
through managed Pandoc: the «single file» mode (a plain `.md` with images) or
the «Matan book» mode (a folder with `book.yaml`, `toc.yaml`, `chapter_NN.md`
chapters and images in `images/`). Exporting takes the current document or the
whole book in `toc.yaml` chapter order, with format and options (table of
contents, section numbering, standalone HTML).

Pandoc is never searched for in the system: on first use the app shows a
confirmation dialog — the `github.com/jgm/pandoc` source, version, platform,
archive size and the install location inside the app data directory. The
download runs over HTTPS from GitHub releases only, the SHA-256 checksum is
verified before unpacking, the archive is protected against path traversal and
symlinks, the binary gets execute permissions and is checked with a
`--version` run. The copy is pinned inside the app data and reused; the
Settings carry a Pandoc status block (version, path, «Install/Reinstall»,
«Remove» — removal asks for confirmation).

Book import splits the Markdown into chapters by the chosen heading level,
generates unique anchors and `toc.yaml`, moves images to `images/` (the first
one can become the cover) and shows a summary with Pandoc warnings. The target
folder can be picked with «Browse folder…» (the native dialog on desktop), the
«Project folder» / «Books folder» quick chips, or typed manually; the «Result»
row previews the final path. The web library (read-only mode) does not support
the feature: `/api/pandoc/*` routes are refused with 403; the desktop app and
the local server support it.

## 12.18. Chemical formulas

Code blocks with the language `smiles` (or `smi`) draw 2D molecular
structures; `molfile`, `mol` and `sdf` draw MDL Molfiles (V2000/V3000) and
SDF files with several records separated by `$$$$`. The drawing library
(OpenChemLib JS) loads lazily on the first block, in a separate chunk; a
load failure shows a retry button.

SMILES block syntax: one or more molecules, one per line; the title goes
either after a space following the SMILES (`CCO Ethanol`) or as a
`# Title` comment line right above the molecule line. Molfile blocks take
the title from the first line of the record. Invalid lines report an error
with their line number while the valid neighbours still render.

The structure card: bond, wedge and heteroatom colors come from the active
theme (contrast CPK palettes for light and dark themes; a theme switch
redraws the structures instantly). Available are zoom (`+/−` buttons, wheel
with `Ctrl`), panning, fit and reset, viewing and copying the source code,
exporting a standalone `.svg` with the theme background, and expanding into
a fullscreen window. The «Drawing options» button opens a popover with the
24 OpenChemLib parameters (implicit hydrogens, molecular formula, CIP and
chiral labels, atom and bond numbers, heteroatom colors, …) with instant
redraws from the cache; the defaults are configured in the settings
«Chemistry» section (section 12.4).

The chemistry formula builder (the flask button on the editor toolbar):
SMILES/Molfile modes, replace or append into the document, a live preview,
search and a catalog of verified templates with thumbnails in the current
theme colors.
