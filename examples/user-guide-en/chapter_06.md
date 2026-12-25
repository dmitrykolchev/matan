# Chapter 6. Study mode

A book is learned by working with it, not by rereading it. **Study mode** is
switched on by an item of the «Study & tools» menu in the header and saved
between launches. In it, the book separates what you must remember from what
you must check. Study mode is a book feature: library files get no button;
the scratchpad, on the contrary, is available with any open document.

Proofs of theorems and problem solutions fold into expandable blocks:
«Proof.» and «Solution.» appear as buttons, the content is hidden. You state
it yourself first, then expand and compare. Problems with answers get an
answer button — the same trick: think first, then check.

![Study mode: folded proofs and progress](images/gs-study.png)

Reading progress is kept per chapter: in the table of contents a chapter you
marked as read gets a checkmark, and the contents panel shows the
«Completed: N of M» line with the percent. Marking a chapter is a button in
the contents row (and an item of the «Study & tools» menu); the same touch
removes it.

How to work in study mode:

1. open a chapter and read the statements (the «Definition» and «Theorem»
   callouts do not fold — they are the subject of study);
2. for each theorem try to prove it yourself first, then expand «Proof»;
3. solve problems on paper, check the answer with the button;
4. tick the chapter checklists as you complete them;
5. at the end of the chapter mark it «read» — the book progress updates;
   the «Complete & next» button does the same and opens the next chapter
   right away.

> **Tip.** Study mode is friends with annotations (chapter 7): when you jump
> to a note, the app expands the folded proof that contains it by itself.

## 6.1. Scratchpad

Scratch work should not crowd the margins of the book. The **Scratchpad** is
a working panel next to the text: it opens with the topbar button (right
after the whiteboard) with any open document, a library file included, or
the palette command «Open scratchpad panel». On desktop it can be
docked to the right or to the bottom (the dock button in the panel header);
on a phone it opens as a bottom sheet; whether it is open and where it is
docked is remembered between launches. For library files the desktop app
keeps the drafts in the service `.matan/` folder next to the documents.

The panel has two tools, switched by the «LaTeX», «Sketch» and «Both» tabs:

* **LaTeX** — intermediate work with a live preview: `$...$` and `$$...$$`
  formulas turn into neat renders as you type; the three-dot button opens
  the shared LaTeX formula builder (section 12.9): the selected scratch
  fragment seeds it, and the assembled formula lands in the work at the
  caret;
* **Sketch** — freehand diagrams with a mouse or stylus: pen, eraser, grid
  background, ink color, undo stroke and clear canvas;
* **Both** — the work and the canvas side by side.

The scratchpad knows the context of the document: it finds the nearest block
— a problem, a theorem or a heading — and puts it into the «Attach to
block» field; the block can also be picked by hand. The «Save to problem
notes» button files the draft into a note — the category is your choice:
«Note», «Important / exam» or «Question / unclear». The work text goes into
the annotation, the sketch — as an image (chapter 7).

## 6.2. Interactive whiteboard

The **Interactive whiteboard** is a deck of slides for working through
material by hand: diagrams, formulas and constructions on a grid. It opens
as a full-screen layer over the app (`Alt+B`, the top-bar button,
the mobile menu, the palette command «Open interactive whiteboard»);
`Esc` or the close button in the whiteboard header returns to the book.

![The interactive whiteboard: shapes, an arrow and a LaTeX formula](images/gs-whiteboard.png)

The slides are managed in the side drawer «Slides»: create (new slides
automatically get a unique number), duplicate, rename, delete (with
confirmation). The deck is stored in the app storage and survives
restarts.

![The «Slides» drawer: the deck's slide list](images/gs-whiteboard-slides.png)

The bottom toolbar holds the tools: select and move (`V`), pen, eraser,
line segment, arrow, double arrow, rectangle, diamond, ellipse/circle,
triangle, right triangle, coordinate axes, a LaTeX formula and a text
block. Next to them are the ink-colour palette (light and dark themes),
the stroke widths S/M/L and the dashed line.

Text is embedded right on the board: click where you want it and a
compact editor with a live preview appears at that spot (bold and scale;
inline `$…$` formulas work inside text). `Ctrl+Enter` places it, `Esc`
cancels, and clicking outside softly saves a non-empty draft. Formulas
are edited in the shared LaTeX builder (section 12.9): a click with the
LaTeX-formula tool, a double click on a formula block, or the «Edit
formula» button on the selection open the builder — templates, symbols,
history and macros all live there — and after inserting, the formula is
placed at the clicked spot. After placing, the tool switches to
«Select», and double-clicking a block edits it.

The pen smooths and simplifies every stroke: Off / Low / Med / High levels
in the toolbar (Med by default), corners and key geometry preserved, with
a «Path simplified: N → M pts» hint; «Auto-shapes» still take priority.

A selected shape or stroke can be rotated: the handle above the selection,
drag to rotate around the centre, `Shift` snaps to 15°; selection uses the
rotated object's real bounds. A selected object moves pixel by pixel with
the arrow keys (`Shift` — 10 px steps); a whole nudge run undoes with a
single `Ctrl+Z`. The eraser has its own size: 12/22/36/56
presets and an 8–72 px slider, a round cursor shows the erased area; only
ink and shapes are erased (the ruling stays), and the size is remembered.
Overlapping objects: clicking the same spot again (or `Alt`-click) cycles
the layer — a «Layer X of Y» hint; «Send to back» (`Ctrl+[`) and «Bring to
front» (`Ctrl+]`) reorder the selection.

Hand-drawn primitives auto-align: draw a line, circle, rectangle, diamond
or triangle in one stroke and the shape straightens (`Ctrl+Z` brings the
original stroke back). Board marking: none, grid, dots, ruled lines,
coordinate axes; the background is auto (follows the app theme), light or
dark. `Ctrl+Z` / `Ctrl+Y` undo and redo, `Del` deletes the selection,
«Clear slide» wipes the slide (with confirmation, `Ctrl+Z` brings it
back), «Export PNG» saves the current slide as an image.
