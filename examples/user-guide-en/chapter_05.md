# Chapter 5. Search, cross-references and the catalog

Finding a word across the whole book is a routine task when working with a
textbook: where a concept is defined, where it is applied. Full search opens
with `Ctrl+Shift+F` (or the magnifier button in the header). Type two
characters or more — the app rereads the book chapters and shows every match:
file, line, and the piece of text around the hit. Clicking a result line opens
the chapter and scrolls to the place.

![Search across the whole book](images/gs-search.png)

For navigating the table of contents there is a quick filter in the left panel
(chapter 3): it searches part and chapter titles, not the text.

## 5.1. Cross-reference links

A textbook refers to itself: "by Theorem 2.15", "to Definition 2.17",
"Remark 2.8", "Ex. 1.7". Matan Viewer recognizes such links: the words
"theorem", "lemma", "definition", "corollary", "claim", "remark",
"example", "problem", "exercise" with a number become clickable. A click
opens the source card — the name and the place where it is defined; the
«Go to source» button scrolls the reader to the required chapter and line.

So cross-reference links turn from a decoration into navigation: the
definition today, its application three chapters later — one click. Clicking a
link opens a card: the name, the chapter, the line and the callout text
itself; the «Go to source» button scrolls the reader to the place. The card
also carries a reverse list — «Referenced in»: every place in the book that
links to this statement (chapter, file, line and a piece of text); clicking a
row jumps to the place. With no references the list says so.

![A cross-reference link card](images/gs-refs.png)

A click is not required: hover the link or move the keyboard focus onto it —
a compact popover opens right next to the text: the callout name, the
chapter, the file and line, and a piece of the statement. The popover lives
while the pointer is inside it, and its header carries two buttons:
«Open in modal» (the full card) and «Go to source» (the jump to the place).
On a phone the popover is not shown — there the ordinary click works.

> **Remark 5.1 (on numbering).** A link works when the number is written the
> same way as in the callout itself: "theorem 2.15" finds "Theorem 2.15",
> "def. 2.17" — "Definition 2.17". Abbreviations (def., thm., rem., ex.) are
> recognized too. A link to a number that is not in the book gives a polite
> message, not emptiness.

## 5.2. Statements and problems catalog

A textbook scatters its definitions, theorems and exercises across chapters.
The catalog gathers all of them in one place: definitions, theorems, lemmas,
corollaries, propositions, examples, problems, exercises and remarks — with
numbers, titles and a piece of text.

It opens with the preview-panel toolbar button, a palette command or
`Ctrl+Shift+L`, and
closes with `Esc`. On top are the search row and the filters: by callout
type, by difficulty (●, ◐, ★ — when the book marks it) and by chapter or
file. A card shows the type, the number, the title and a preview with
formulas; the «Go to text» button scrolls the book to the place and records
the jump in the navigation history (chapter 3).

![Statements and problems catalog](images/gs-catalog.png)

On the right of the catalog status bar there is a «Graph» button: it builds
the book's statement-dependency graph (an edge means one statement cites
another) as a Mermaid diagram and highlights cycles in red. With a chapter or
file filter active, the graph is built for that file only.

When the book carries an answers appendix, exercises gain an «Answer»
button: it opens the card with the solution from the appendix — self-study
problems can be checked without flipping to the end of the book.
