# Chapter 5. Search and cross-reference links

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
itself; the «Go to source» button scrolls the reader to the place.

![A cross-reference link card](images/gs-refs.png)

> **Remark 5.1 (on numbering).** A link works when the number is written the
> same way as in the callout itself: "theorem 2.15" finds "Theorem 2.15",
> "def. 2.17" — "Definition 2.17". Abbreviations (def., thm., rem., ex.) are
> recognized too. A link to a number that is not in the book gives a polite
> message, not emptiness.
