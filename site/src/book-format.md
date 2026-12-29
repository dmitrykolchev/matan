# Book format

A book is a folder marked by `toc.yaml` or `contents.md`; chapters, the cover
and images live in it. This is the format the app reads, edits and writes —
the full reference is chapter 12.6 and chapter 13 of the user guide.

- **Chapters** are separate Markdown files, each a section of the book; the
  textbook uses `chapter_NN.md`. A chapter section is a numbered heading:
  `## 1.2. Operations on sets…`.
- **toc.yaml** (DocFX style) is the sidebar source: parts → chapters →
  sections; `href` is a book file or a heading anchor. Without it the viewer
  builds the same hierarchy from `contents.md`.
- **book.yaml** is optional metadata: `title`, `subtitle`, `authors`,
  `edition`, `description`, `cover`, `language`, `license`, `version`,
  `updated`.
- **Cover and images**: `cover.jpg` in the book folder (also `.png`/`.webp`);
  images live next to the text, usually under `images/`, linked relatively:
  `![Fig.](images/parabola.png)`.
- **Math** is KaTeX (`$…$`, `$$…$$`); a literal dollar is `\$`.
- **Interactive blocks**: fenced `plot` / `graph` code blocks render 2D
  function plots (curves, tangents, shaded areas, points — pan, zoom, legend
  filters); `mermaid` blocks render SVG diagrams; a `latex` block opens the
  formula builder.

![An interactive function plot with a tangent line](images/site-plot.png)

The repository books are live examples: `examples/analysis` (the textbook),
`examples/user-guide-en` (this site's source guide) and `examples/cover-book`
(a mini-book with cover and images). Any public repository folder with a book
marker opens through «Open a book…».