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
names the line). The right panel highlights the heading you have read to; the reading
time and word count also appear at the top of the chapter and in the
structure panel, not only in the editor status line.

## 4.1. Zoom and focus mode

Text zoom is changed by the preview-panel toolbar: it shows the
current percent, the zoom in/out buttons and the presets; the keys
`Ctrl+=`, `Ctrl+-` and `Ctrl+0` do the same, and the choice is saved between
launches. Next to the zoom stands the **text-width switch**: «Narrow (60
ch)», «Standard (76 ch)» or «Full width»; the mobile menu and the command
palette carry the same switch. If the text-size or text-width menu opens near
the screen edge, it aligns to the button's left edge. In focus mode, opening a
menu or modal dialog does not shift the document or hide its scrollbar. When
everything extra gets in the way, switch on **focus mode**:
`F11` (or `Esc` to exit; the focus button lives in the top bar). The
table of contents and panels are removed, and only a clean strip of text
remains.

![Focus mode](images/gs-zen.png)

A file opened from the shell (double-clicking a `.md` file when the app is
assigned to Markdown) opens as a new tab of the running window, straight in
focus mode: one file, panels hidden; `Esc` or `F11` brings the table of
contents and panels back.

Images open full screen on click: it is convenient to examine a graph or a
diagram, and you exit with the `Esc` key or a click outside the image.

![An image full screen](images/gs-lightbox.png)

The book can be printed: `Ctrl+P` prints the current document as a page.
The print layout behaves like a book: from the second page on, the running
header at the top left carries the chapter title and the bottom centre
shows the page counter «N / M»; the first page has no header because the
chapter opens with its own heading. The layout keeps the structure:
headings, formulas and callouts move whole, never torn between sheets.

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
button appears right over a text selection too. The assistant has five
ready actions — «Summarize» (a concise summary and the main ideas), «Key
concepts» (definitions, theorems, notations), «Explain clearly» (the logic
and the intuition), «Self-check» (questions on the reading) and «Verify
proof» (rigor of the reasoning: hidden assumptions, edge cases, theorem
conditions) — and a free chat: the context switches between «Full document»
and «Selected excerpt», the excerpt can be reset and its preview collapses
to the first 140 characters until you click it open. The explicit «Add to
AI context» action — in the editor toolbar's «AI» menu, the selection
context menu, and the «Add selection» button in the assistant's context
header — saves the selected excerpt into the context without running a
prompt and keeps focus in the editor; distinct excerpts stack as separate
cards with a line number, expand/collapse, individual removal, and a
clear-all reset, duplicates are dropped. The panel docks to
the right or to the bottom and answers general questions even without an
open document. Answers render through the safe markdown renderer together
with the formulas.

In the editor mode the assistant works as a co-author: the actions get
the «Write» and «Analyze» tabs, and «Write» offers «Continue» (write the
next paragraph or proof step), «Polish text» (clarity and rigor
editing), «Format LaTeX» (rough formulas into neat Markdown + KaTeX),
«Draft block» (example, theorem or section), «Verify proof» and
«Improve / rewrite (Diff)» (a live comparison of the revision against
the text). The assistant sees the live editor text; the same actions and
«Ask AI about selection» are duplicated in the «AI» menu of the editor
toolbar and in the selection context menu.

«Improve / rewrite (Diff)» launches from the editor toolbar «AI» menu,
the selection context menu, the palette («AI: improve fragment (Diff
preview)») and the «Compare (Diff)» button under an assistant answer; in
view mode it switches the screen to split on its own. The goal is the
selected fragment or the paragraph at the cursor (the dialog shows the
lines), the goal presets are «Style & clarity», «Format LaTeX», «Check &
fix proof» and «Make concise», with a custom-hint field and
«Regenerate». The preview streams live and has three views — unified
«Diff», «Before / After» and rendered «LaTeX» — with a «+added /
-removed» counter. The comparison is drawn by the Monaco diff editor
with line-level highlighting; in «Before / After» the line wrap follows
the editor's own wrap setting. «Accept» (or Ctrl/Cmd+Enter, kept as an undo step)
inserts the revision into the document, «Reject» (Esc) closes the dialog
without changes.

«Translate…» launches from the editor toolbar «AI» menu and the selection
context menu: it opens the same dialog, but the goal presets are replaced
by a target-language picker (native names; the last choice is remembered
and the first run defaults to the language opposite the UI). The
translation streams live and is shown without word-level highlighting — a
translation rewords the whole fragment; «Accept» replaces the fragment
with the translation, «Reject» (Esc) closes the dialog without changes.

The answer arrives as the model writes it: the reply card shows the phase
«Connecting to model…», «Reasoning…» or «Writing answer…» with a live
timer, and the «Stop» button interrupts the generation, keeping whatever
has already arrived. «Reasoning» models (DeepSeek R1, for example) also
emit their thinking process: it streams into a separate scrollable panel
in real time and after the answer folds into a «Reasoning process» block
with the total time — the block can be hidden in the settings. The
reasoning stream is captured from the main provider formats both in the
web mode and on the desktop.

Under each answer there are the model name and the generation time and a
set of buttons: «Copy answer», «Regenerate» (regenerate the answer to the
same question), «Save to notes» of the book (chapter 7), «To scratchpad»
(the scratchpad, chapter 6), «Insert in doc» — pasted straight into
the open file and «Compare (Diff)» — a diff dialog improving this answer;
in the editor mode the answer lands at the editor cursor,
and with an editor selection «Replace selection» is available too. On a
failure there is a «Retry request» button. The dialogue is stored on the
device per document (up to twenty of the latest) and survives a restart.

The model-name pill in the panel header opens the quick settings «Quick
model settings»: saved profiles, suggested models, the response-style
slider, the reasoning depth and the reasoning display — switching in one
click; the «All AI settings…» link leads to the settings. The context bar
shows the approximate size of the text in tokens; if the text does not fit
the limit, a «trimmed» badge appears with a quick context-expansion button
(64K or 128K characters).

External files can be attached to the assistant's context: the paperclip
button in the bottom bar opens a multi-file picker. Attachments appear as
chips above the input (name, type icon, cross to remove), and the sent
message shows the attachment names. Text documents (md, txt, json, csv,
yaml, tex, source code and the like, up to 200 000 characters) join the
prompt after the document text as sections labelled with their names and
are cut first when the context budget runs out; images (png/jpeg/gif/webp,
up to 8 MB) go multimodally — as image parts of the last user message. Up
to eight attachments; «Clear chat» resets them too.

The connection is configured in «Settings → AI provider». Presets: OpenAI
API, OpenRouter, DeepSeek (V3 and R1 with a live reasoning stream), Google
Gemini, Groq, the local Ollama (no key) and LM Studio, a custom `/v1`
address; the address and the model are remembered per preset. The set of
«profiles» stores a provider-model-parameters bundle under its own name
and switches in one click from the settings or from the quick settings.
Every preset has suggested model chips, and «Test connection» lists up to
eighty available models with a name filter — the name does not have to be
typed by hand. The response style is a 0–1.5 slider with preset chips; the
context size goes up to 128,000 characters (24,000 by default) with a
token estimate; the answer length is «Auto» (no hard cap) or a slider up
to 32,768 tokens. For thinking models there is the reasoning depth (Auto,
Low, Medium, High) and a reasoning-display switch; «Custom AI
instructions» is a free field with the «Strict reviewer», «Concise
summary» and «Step-by-step tutor» templates. In the desktop app, the remote
provider API key can be entered in the «API key» field and is saved in the
app settings. If no saved key exists, `MATAN_AI_API_KEY` or `OPENAI_API_KEY`
from the app environment is used. The web mode reads the key from the server
environment (`MATAN_AI_API_KEY` in `.env`); local Ollama and LM Studio work
without a key. The requests run through the local Matan Viewer server
(`/api/ai/*`) in the web mode and through the built-in HTTP client in the
desktop app; localhost addresses work in both modes. Until a provider is
configured, the panel calmly explains what is missing and leads to the
settings.

The assistant's role and tone are set by the domain profile — the «AI
Domain Profile» section in «Settings → AI». Four built-in presets —
«Math» (default), «Physics», «Chemistry» (with SMILES/Molfile notation)
and «IT» — are protected from editing: the «Duplicate» button creates an
editable copy. Custom profiles are fully configurable: name and
description, system prompts for the reading mode, the editing mode and
the no-document mode, chat quick actions (panels «Analyze»/«Write»,
enable switches, ↑/↓ ordering, templates with `{target}`, `{scope}`
substitutions), rewrite (Diff) goals and Writing Studio prompts (section,
full chapter, chapter summary). The active profile applies immediately: a
profile badge appears in the assistant header (a click leads to the
settings), the action panels and Diff goals rebuild, and the studio
prompts update. If every action of a tab is disabled, the panel shows an
empty state with a link to the settings; deleting the active profile
switches back to «Math». The JSON format requirement for the chapter
summary in the studio is fixed and appended to the prompt automatically.

## 4.6. Inline block editing

Paragraphs, headings, quotes, lists, whole callouts and code blocks can be
edited right in the reader, without hunting for the spot in the file text.
Hovering over a block reveals an edit button (next to the annotation button),
and a double-click on an ordinary block opens editing: double-clicks on links,
formulas, checkboxes, annotation cards and spoiler buttons are ignored — they
have their own actions; inside collapsed study-mode spoilers and for read-only
documents the triggers are hidden.

Ordinary code blocks, including indented code, are edited as a whole raw source
— fences and the language line included. `mermaid`/`mmd` and `plot`/`graph`
blocks use the same editor, and applying an edit rerenders the diagram or plot.
On interactive canvases a double-click keeps the native fit/reset action, so use
the edit button for these blocks. A `latex` code block still opens the formula
builder; a code block inside a callout is edited together with the whole callout.

The block is replaced in place by a card with a built-in Markdown editor: the
header shows the block kind and line numbers, the field auto-adjusts its
height and scrolls long text, and a reserved status line shows the hint
(`Ctrl+Enter` to apply, `Esc` to cancel) and error messages. The «Apply»
button stays inactive until the text changes; an emptied block is removed
cleanly on apply.

The edit is applied to the current tab's buffer: a dot appears on its tab, in
Split mode the Monaco editor syncs while keeping the undo history, and nothing
is written to disk until an explicit save (`Ctrl+S`, chapter 12). If the
block's source text changed while the editor was open (say, in the adjacent
pane), the app warns instead of overwriting someone else's edit. Only one
inline editor is active at a time: moving to another block while a draft is
unsaved asks — apply, discard or stay.
