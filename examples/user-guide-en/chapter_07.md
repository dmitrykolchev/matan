# Chapter 7. Annotations

Notes on a textbook are part of studying: write your own thought at a
definition, mark the place where you stumbled, connect two chapters with one
sentence. Matan Viewer keeps annotations together with the book, and they
survive closing the app.

How to make an annotation:

1. select a phrase in the reader — an action bar appears above the selection
   («Annotate phrase»), and to the right of the paragraph an icon
   «Annotate paragraph»;
2. press the button — the «New annotation» window opens; the annotation text is
   written in the same Markdown markup, with formulas (the «Write (Markdown)»
   tab, preview on the neighboring tab);
3. press «Save note» — the annotation becomes visible: the block it is
   attached to gets an icon, and in the right panel (the «Notes» tab) it
   stands in the list, in the order of the book text.

![A note on a textbook fragment](images/gs-notes.png)

A note is attached to its place robustly: the app remembers the paragraph
number and the text around it, and when the file is edited (chapter 12) it
reattaches the annotation if the paragraph moved. You can jump to an
annotation from the notes list — the «Jump to text» button expands a folded
proof if the annotation is inside it, and scrolls to the place.

Editing («Edit») and deleting an annotation is done from the notes list — the
place it is attached to is visible there too. The annotations of each book are
stored separately: books do not mix foreign notes.

## 7.1. Categories and filter

Notes come in kinds: an explanation of a place, something to memorize, a
question you have not answered yet. When creating a note you choose its type —
«Note», «Important / exam» or «Question / unclear» — and in the list each one
gets a colored tag. The top of the list has a row of filter buttons: «All» and
one button per category, with the number of notes in that category;
«Important / exam» keeps before your eyes only what is worth repeating before
the exam. Next to them is a search field: it searches the note text and the text
of the place the note is attached to. The «Reset filter» button returns the
full list.

![Notes with categories, filter and search](images/gs-notes-filter.png)

Notes attached to folded blocks expand one by one; the «Expand all» and
«Collapse all» buttons work with the whole list at once, so your filtered set
is read in a row without clicking every note.

## 7.2. Bookmarks and exporting the study notes

A bookmark marks the place where you stopped: the bookmark button (in the
preview-panel toolbar) and `Ctrl+D` save the current place of the chapter, the bookmark
goes into the right panel (the «Bookmarks» tab) with the chapter and heading
label, and it returns you to the same place. A bookmark is removed by the same
button (`Ctrl+D`). Bookmarks can be reordered by dragging them; the new order
is saved.

![The bookmarks panel](images/gs-bookmarks.png)

The «Export notes (.md)» button at the bottom of the panel collects everything
you have accumulated in the book into one markdown file: bookmarks as a list,
then notes in the order of the book text, with date, category and attachment
place. The file is saved by the ordinary «Save as» dialog, and you can put it
into your own notes book or send it to a friend: the app reads it as ordinary
Markdown. If the book has neither notes nor bookmarks, the export says there
is nothing to export.

> **Tip.** Before an exam filter the notes by the «Important / exam» category
> and export them: you get the list of what you yourself counted as
> essential, already with links to the definitions.

- [ ] Make the first annotation on a definition
- [ ] Jump to it from the notes list
- [ ] Write the chapter thesis in your own words
- [ ] Filter notes by the «Important / exam» category
- [ ] Place a bookmark (`Ctrl+D`) and return to it
- [ ] Export the book's study notes to `.md`
