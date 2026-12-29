# Features

Everything below is part of the desktop app; the screenshots show the
default Cyberpunk (Chrome Violet) theme.

## The reader

Formatted Markdown preview with KaTeX formulas, book images, GitHub-style
footnotes and code blocks with a copy button. Paragraphs, headings and callouts
edit inline in place (`Ctrl+Enter` applies, `Esc` cancels). Text zoom, column
width and study mode sit in the preview toolbar.

![The reader: chapter text, formulas and the contents staircase](images/site-reader.png)

## Navigation and search

The left panel is a contents staircase: parts → chapters → sections, with the
active chapter highlighted and read chapters checked; a quick filter narrows
the list by row labels. The right rail shows the document outline with
scroll-spy. `Alt+←`/`Alt+→` step between chapters, `Alt+[`/`Alt+]` walk the
navigation history. Hovering a cross-reference link («theorem 1.2») opens a
quick-view popover with a snippet and «Go to source».

## Statements and problems catalog

`Ctrl+Shift+L` opens a searchable index of the book's numbered definitions,
theorems, lemmas, examples and exercises with filters (kind, difficulty,
chapter), a preview and a jump into the text.

![The statements and problems catalog](images/site-catalog.png)

## Study tools

Notes attach to a phrase or a paragraph with categories («Note», «Important /
exam», «Question»); bookmarks save the exact place; the scratchpad docks
beside the text for LaTeX drafts and sketches and saves them into notes.
«Export notes (.md)» collects everything into one file.

## Interactive whiteboard

`Alt+B` opens a full-screen deck of slides: pen, eraser, shapes, LaTeX
formulas and text with live preview; strokes are vectorized and shapes
auto-align. Undo/redo, the slide drawer and PNG export included.

![The interactive whiteboard](images/site-whiteboard.png)

## Modes: view / split / editor

The mode switch toggles the formatted preview, the reader+editor split with a
dragged divider, and the Monaco editor with a compact toolbar: headings, bold,
code, inline and block math, the «Textbook» menu with ready-made callouts
(definition, theorem, proof, exercise) and math symbols.

![Split mode: reader and editor side by side](images/site-split.png)

![The editor with the textbook toolbar](images/site-editor.png)

## AI assistant

`Alt+A` opens the assistant drawer: summarize, explain, key concepts,
self-check questions, proof verification, chat about the open chapter or a
selection; «reasoning» models stream their thinking. In the editor it becomes
a co-author («Continue», «Polish text», «Format LaTeX») with a Diff dialog
for rewrites. Any OpenAI-compatible provider (OpenAI, OpenRouter, DeepSeek,
Gemini, Groq, local Ollama / LM Studio) with saved profiles.

## Settings and themes

`Ctrl+,` opens the settings: six themes, background presets, accent colors,
density, language, Monaco options, the AI provider, the books folder and the
update checks. The default theme is **Cyberpunk (Chrome Violet)** — the one
this website uses too.

![The settings dialog with the theme palette](images/site-settings.png)

## Topological surfaces

The About dialog (and the web welcome page) showcase interactive 3D
topological manifolds — the same parametric surfaces the graphics below are
rendered from, live in the browser:

<figure class="topo-grid">
  <div class="topo-cell"><canvas data-topo="klein" data-static="1"></canvas><figcaption>Klein bottle</figcaption></div>
  <div class="topo-cell"><canvas data-topo="mobius" data-static="1"></canvas><figcaption>Möbius strip</figcaption></div>
  <div class="topo-cell"><canvas data-topo="torusWave" data-static="1"></canvas><figcaption>Wave torus</figcaption></div>
  <div class="topo-cell"><canvas data-topo="enneper" data-static="1"></canvas><figcaption>Enneper surface</figcaption></div>
</figure>

## Creating books

The book wizard and Book Studio guide a whole book cycle: idea → plan →
sections → chapters, with a style card and a glossary, keeping the author in
control (every generation is reviewed before it enters the text).