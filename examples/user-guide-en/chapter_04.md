# Chapter 4. The reader

A book page is exactly the Markdown that lies in the chapter file: headings,
lists, tables, code, images and formulas. Formulas are written in LaTeX and
rendered cleanly (KaTeX); every block formula has a copy button — a formula
can be moved into your own notes with one touch. And code blocks with the
language `plot` or `graph` become interactive function plots: curves,
tangents and integration areas that you can zoom and pan (the block format —
chapter 12).

![The reader: a textbook chapter with formulas and callouts](images/gs-reader.png)

At the bottom of the window is the chapter status line: the number of words,
the approximate reading time and the number of formulas; next to it the
message of the formula check (if the markup has an unclosed bracket, the app
names the line). The right panel highlights the heading you have read to.

## 4.1. Zoom and focus mode

Text zoom is changed by the magnifier buttons in the header; the keys
`Ctrl+=`, `Ctrl+-` and `Ctrl+0` do the same, and the choice is saved between
launches. When everything extra gets in the way, switch on **focus mode**:
`F11` (or `Esc` to exit). The table of contents and panels are removed, and
only a clean strip of text remains.

![Focus mode](images/gs-zen.png)

A file opened from the shell (double-clicking a `.md` file when the app is
assigned to Markdown) opens straight in focus mode: one file, panels
hidden; `Esc` or `F11` brings the table of contents and panels back.

Images open full screen on click: it is convenient to examine a graph or a
diagram, and you exit with the `Esc` key or a click outside the image.

![An image full screen](images/gs-lightbox.png)

The book can be printed: `Ctrl+P` prints the current document as a page. The
print layout keeps the structure: headings, formulas and callouts move
whole, never torn between sheets.

## 4.2. Checklists

Many textbooks put checklists into chapters: "check yourself", "do these
exercises". In Matan Viewer such lists are live: the boxes are ticked by
clicking, the state is saved for the book, and you can see what you have
already done.

- [ ] Read the chapter and write down the main definitions
- [ ] Solve the exercises at the end of the chapter
- [ ] Mark what is done in the checklist

## 4.3. Textbook callouts

Textbook text is marked up with callouts: definitions, theorems, remarks,
examples, historical notes. The app recognizes them by the first words and
colors them separately, so «Definition 2.1» and «Remark 2.7» are visible at
once, even in fast scrolling.

**Definition 4.1 (callout).** A callout is a block of text starting with a
bold name of the form «Definition 1.1», «Theorem 1.2», «Example 1.3»,
«Problem 1.4», «Ex. 1.5»; callouts get their own color and take part in
cross-reference links (chapter 5). The «Proof» and «Solution» blocks fold
into expandable buttons.

## 4.4. Reading on a phone

The reader interface is optimized for narrow screens: the header becomes
compact, and the extra actions move into sliding panels and the bottom
«Menu & tools» menu — no function is lost. In reading mode and in focus
mode the document itself scrolls: the browser address bar hides, and more
text stays on screen.

![Reading on a phone: the bottom menu with reading tools](images/gs-mobile.png)

The text is no longer enlarged by the browser automatically: font sizes
are fixed, and formulas and tables are constrained to the screen width —
there is no horizontal scrolling. On the book screen the header shows the
chapter title; the book can be closed from the bottom menu — the
«Close the book» button.
