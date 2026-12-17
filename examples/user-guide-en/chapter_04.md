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

Text zoom is changed by the «Text size» menu in the header: it shows the
current percent, the zoom in/out buttons and the presets; the keys
`Ctrl+=`, `Ctrl+-` and `Ctrl+0` do the same, and the choice is saved between
launches. When everything extra gets in the way, switch on **focus mode**:
`F11` (or `Esc` to exit; it also lives in the «Study & tools» menu). The
table of contents and panels are removed, and only a clean strip of text
remains.

![Focus mode](images/gs-zen.png)

A file opened from the shell (double-clicking a `.md` file when the app is
assigned to Markdown) opens in its own window, straight in focus mode: one
file, panels hidden; `Esc` or `F11` brings the table of contents and panels
back.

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

The reader interface is optimized for narrow screens: the header is light
down to the essentials — the document title, the AI assistant and «Menu &
tools» — and the extra actions move into sliding panels and the bottom menu:
no function is lost, and the chapter name gets more room. In reading mode
and in focus mode the document itself scrolls: the browser address bar
hides, and more text stays on screen.

![Reading on a phone: the bottom menu with reading tools](images/gs-mobile.png)

The text is no longer enlarged by the browser automatically: font sizes
are fixed, and formulas and tables are constrained to the screen width —
there is no horizontal scrolling. On the book screen the header shows the
chapter title; the book can be closed from the bottom menu — the
«Close the book» button.

## 4.5. AI assistant

Next to the reader lives the **AI assistant** — a side panel for working
through what you have read. It opens with the sparkle button in the header
(on the start screen and in the book), from the mobile menu, with the
palette commands of the «AI» category and the `Alt+A` key; the «Ask AI»
button appears right over a text selection too. The assistant has four
ready actions — «Summarize» (a concise summary and the main ideas), «Key
concepts» (definitions, theorems, notations), «Explain clearly» (the logic
and the intuition) and «Self-check» (questions on the reading) — and a free
chat: the context switches between «Full document» and «Selected excerpt»,
and the excerpt can be reset. The answer streams in as the model writes it:
the text grows live in the panel, and the «Stop» button interrupts the
generation, keeping whatever has already arrived. The panel docks to the
right or to the bottom,
answers general questions even without an open document, and any answer can
be filed into the book's notes with «Save to notes» (chapter 7) or copied.
Answers render through the safe markdown renderer together with the
formulas.

The connection is configured in «Settings → AI Provider»: the ready
presets OpenAI API and OpenRouter, the local Ollama (no key) and LM Studio,
the `/v1` address, the response style, the context size and the response
length. The model name does not have to be typed by hand: the «Test
connection» button lists the available models and the wanted one is picked
with a single click. The API
key of a remote provider is never entered in the interface: the web mode
reads it from the server environment (`MATAN_AI_API_KEY` in `.env`), the
desktop app from its own environment variables; the local Ollama and LM
Studio work without a key. The requests run through the local Matan Viewer
server (`/api/ai/*`) in the web mode and through the built-in HTTP client
in the desktop app; localhost addresses work in both modes. Until a
provider is configured, the panel calmly explains what is missing and leads
to the settings.
