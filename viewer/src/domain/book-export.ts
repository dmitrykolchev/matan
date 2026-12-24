// Exporters for documents and whole books:
// 1. Standalone self-contained HTML (TOC, rendered Markdown, KaTeX HTML, inline plot SVGs, Mermaid blocks).
// 2. Book archive (.zip) symmetric to domain/book-zip.ts using fflate.
// 3. LaTeX (.tex) converting headings, theorems/definitions/proofs, callouts, lists, formulas, and plots.

import katex from 'katex';
import { strToU8, zipSync } from 'fflate';
import type { BookFile } from './api.ts';
import { parsePlotSpec, type MathEnv } from './plot-math.ts';
import { buildPlotSvg } from '../components/common/app-plot/app-plot-svg.ts';

export interface ExportChapter {
  path: string;
  title: string;
  markdown: string;
}

export interface HtmlExportOptions {
  title: string;
  subtitle?: string;
  authors?: string;
  language?: string;
  macros?: Record<string, string>;
  theme?: 'light' | 'dark';
}

export interface LatexExportOptions {
  title: string;
  authors?: string;
  language?: 'ru' | 'en';
  preambleMacros?: string;
}

const PLOT_PALETTE_LIGHT = ['#4f46e5', '#059669', '#0284c7', '#d97706', '#dc2626', '#7c3aed'];
const PLOT_PALETTE_DARK = ['#818cf8', '#34d399', '#38bdf8', '#fbbf24', '#f87171', '#a78bfa'];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function renderKatexSafe(tex: string, displayMode: boolean, macros?: Record<string, string>): string {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      output: 'mathml',
      macros: macros ? { ...macros } : undefined,
    });
  } catch {
    return `<code class="tex-error">${escapeHtml(tex)}</code>`;
  }
}

function renderPlotBlockHtml(body: string, dark: boolean): string {
  try {
    const spec = parsePlotSpec(body);
    const hasDrawable =
      spec.series.length > 0 ||
      spec.parametric.length > 0 ||
      spec.polar.length > 0 ||
      spec.implicit.length > 0 ||
      spec.vectorFields.length > 0;
    if (spec.errors.length > 0 && !hasDrawable) {
      return `<pre class="code-block plot-fallback"><code>${escapeHtml(body)}</code></pre>`;
    }
    const params: MathEnv = {};
    for (const p of spec.params) {
      params[p.name] = p.value;
    }
    const [xMin, xMax] = spec.domain;
    const [yMin, yMax] = spec.range ?? [-5, 5];
    const palette = dark ? PLOT_PALETTE_DARK : PLOT_PALETTE_LIGHT;
    const svg = buildPlotSvg({
      spec,
      view: { xMin, xMax, yMin, yMax },
      width: 640,
      height: 360,
      showGrid: spec.grid,
      hiddenIds: [],
      params,
      theme: dark
        ? {
            bg: '#0f172a',
            borderSubtle: '#334155',
            textPrimary: '#e2e8f0',
            textMuted: '#94a3b8',
            accent: '#818cf8',
          }
        : {
            bg: '#ffffff',
            borderSubtle: '#cbd5e1',
            textPrimary: '#0f172a',
            textMuted: '#64748b',
            accent: '#4f46e5',
          },
      colorFor: (idx, custom) => custom || palette[idx % palette.length],
    });
    const caption = spec.title ? `<figcaption>${escapeHtml(spec.title)}</figcaption>` : '';
    return `<figure class="plot-figure">${svg}${caption}</figure>`;
  } catch {
    return `<pre class="code-block plot-fallback"><code>${escapeHtml(body)}</code></pre>`;
  }
}

function renderInlineMarkdown(text: string, macros?: Record<string, string>): string {
  const placeholders: string[] = [];
  const stash = (html: string) => {
    const idx = placeholders.length;
    placeholders.push(html);
    return `\u0000P${idx}\u0000`;
  };

  // Inline code first so `$` inside code is untouched
  let out = text.replace(/`([^`\n]+)`/g, (_, code: string) => stash(`<code>${escapeHtml(code)}</code>`));

  // Display math inline fallback (rare) and inline $...$
  out = out.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) =>
    stash(`<div class="math-block">${renderKatexSafe(tex.trim(), true, macros)}</div>`),
  );
  out = out.replace(/(?<!\\)\$([^$\n]+?)\$/g, (_, tex: string) =>
    stash(`<span class="math-inline">${renderKatexSafe(tex.trim(), false, macros)}</span>`),
  );

  // Escape remaining HTML
  out = escapeHtml(out);

  // Images and links
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, (_, alt: string, src: string) =>
    stash(`<img class="doc-img" src="${escapeHtml(src)}" alt="${alt}" loading="lazy" />`),
  );
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, href: string) => {
    const safeHref = href.startsWith('#') || /^https?:\/\//i.test(href) || !href.includes(':') ? href : '#';
    return `<a href="${escapeHtml(safeHref)}">${label}</a>`;
  });

  // Bold / italic / strike
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  out = out.replace(/~~([^~]+)~~/g, '<del>$1</del>');

  // Restore placeholders: stashed content may itself contain placeholders
  // (a link label with math), so repeat until none survives — one pass never
  // rescans replacement text and nested placeholders would leak as raw NULs
  for (;;) {
    const next = out.replace(/\u0000P(\d+)\u0000/g, (_, i: string) => placeholders[Number(i)] ?? '');
    if (next === out) break;
    out = next;
  }
  return out;
}

interface HtmlTocItem {
  id: string;
  text: string;
  level: number;
}

function renderMarkdownBodyToHtml(
  markdown: string,
  chapterSlug: string,
  options: { macros?: Record<string, string>; dark: boolean },
): { html: string; toc: HtmlTocItem[] } {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const toc: HtmlTocItem[] = [];
  const parts: string[] = [];

  let i = 0;
  // Skip YAML frontmatter
  if (lines[0]?.trim() === '---') {
    let end = 1;
    while (end < lines.length && lines[end].trim() !== '---') end++;
    if (end < lines.length) i = end + 1;
  }

  let paragraph: string[] = [];
  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    parts.push(`<p>${renderInlineMarkdown(paragraph.join(' '), options.macros)}</p>`);
    paragraph = [];
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      i++;
      continue;
    }

    // Fenced code blocks (including plot & mermaid)
    const fenceMatch = /^(`{3,}|~{3,})\s*([^\s]*)/.exec(trimmed);
    if (fenceMatch) {
      flushParagraph();
      const marker = fenceMatch[1];
      const lang = (fenceMatch[2] || '').toLowerCase();
      const bodyLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith(marker)) {
        bodyLines.push(lines[i]);
        i++;
      }
      i++; // consume closing fence
      const body = bodyLines.join('\n');
      if (lang === 'plot') {
        parts.push(renderPlotBlockHtml(body, options.dark));
      } else if (lang === 'mermaid') {
        parts.push(
          `<div class="mermaid-block"><div class="mermaid-label">Mermaid diagram</div><pre><code>${escapeHtml(body)}</code></pre></div>`,
        );
      } else if (lang === 'latex') {
        // ```latex fences are display math, exactly like $$ blocks
        parts.push(`<div class="math-block">${renderKatexSafe(body, true, options.macros)}</div>`);
      } else {
        const cls = lang ? ` class="language-${escapeHtml(lang)}"` : '';
        parts.push(`<pre class="code-block"><code${cls}>${escapeHtml(body)}</code></pre>`);
      }
      continue;
    }

    // Single-line or multi-line display math $$...$$
    if (trimmed.startsWith('$$')) {
      flushParagraph();
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        const tex = trimmed.slice(2, -2).trim();
        parts.push(`<div class="math-block">${renderKatexSafe(tex, true, options.macros)}</div>`);
        i++;
      } else {
        const mathLines: string[] = [];
        const rest = trimmed.slice(2);
        if (rest) mathLines.push(rest);
        i++;
        while (i < lines.length && !lines[i].trim().endsWith('$$')) {
          mathLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) {
          const last = lines[i].trim().slice(0, -2);
          if (last) mathLines.push(last);
          i++;
        }
        parts.push(`<div class="math-block">${renderKatexSafe(mathLines.join('\n').trim(), true, options.macros)}</div>`);
      }
      continue;
    }

    // Horizontal rule
    if (/^(?:---+|\*\*\*+|___+)$/.test(trimmed)) {
      flushParagraph();
      parts.push('<hr />');
      i++;
      continue;
    }

    // Headings
    const headingMatch = /^(#{1,6})\s+(.+?)\s*$/.exec(trimmed);
    if (headingMatch) {
      flushParagraph();
      const level = headingMatch[1].length;
      const rawText = headingMatch[2].replace(/\s+#+\s*$/, '');
      const id = `${chapterSlug}-${slugifyHeading(rawText)}`;
      if (level <= 3) toc.push({ id, text: rawText, level });
      parts.push(`<h${level} id="${escapeHtml(id)}">${renderInlineMarkdown(rawText, options.macros)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote / callout
    if (trimmed.startsWith('>')) {
      flushParagraph();
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const first = quoteLines[0] ?? '';
      const calloutMatch = /^\[!(\w+)\]\s*(.*)$/i.exec(first);
      if (calloutMatch) {
        const kind = calloutMatch[1].toLowerCase();
        const title = calloutMatch[2] || calloutMatch[1];
        const body = quoteLines.slice(1).map((l) => renderInlineMarkdown(l, options.macros)).join('<br />');
        parts.push(
          `<aside class="callout callout-${escapeHtml(kind)}"><div class="callout-title">${escapeHtml(title)}</div><div>${body}</div></aside>`,
        );
      } else {
        const body = quoteLines.map((l) => renderInlineMarkdown(l, options.macros)).join('<br />');
        parts.push(`<blockquote>${body}</blockquote>`);
      }
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      flushParagraph();
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInlineMarkdown(lines[i].trim().replace(/^[-*+]\s+/, ''), options.macros)}</li>`);
        i++;
      }
      parts.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      flushParagraph();
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInlineMarkdown(lines[i].trim().replace(/^\d+\.\s+/, ''), options.macros)}</li>`);
        i++;
      }
      parts.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    paragraph.push(trimmed);
    i++;
  }

  flushParagraph();
  return { html: parts.join('\n'), toc };
}

function buildStandaloneHtmlShell(
  options: HtmlExportOptions,
  tocHtml: string,
  contentHtml: string,
): string {
  const dark = options.theme === 'dark';
  const lang = options.language || 'ru';
  const title = escapeHtml(options.title || 'Matan Document');
  const subtitle = options.subtitle ? `<p class="subtitle">${escapeHtml(options.subtitle)}</p>` : '';
  const authors = options.authors ? `<p class="authors">${escapeHtml(options.authors)}</p>` : '';

  return `<!DOCTYPE html>
<html lang="${escapeHtml(lang)}" data-theme="${dark ? 'dark' : 'light'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --border: #e2e8f0;
      --text: #0f172a;
      --muted: #475569;
      --accent: #4f46e5;
      --code-bg: #f1f5f9;
      --callout-bg: #eef2ff;
    }
    html[data-theme="dark"] {
      --bg: #0b1120;
      --surface: #111827;
      --border: #1e293b;
      --text: #e2e8f0;
      --muted: #94a3b8;
      --accent: #818cf8;
      --code-bg: #0f172a;
      --callout-bg: #1e1b4b;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Manrope", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.65;
    }
    .layout { display: grid; grid-template-columns: 270px minmax(0, 1fr); min-height: 100vh; }
    .sidebar {
      position: sticky; top: 0; height: 100vh; overflow-y: auto;
      padding: 1.25rem 1rem; border-right: 1px solid var(--border); background: var(--surface);
    }
    .sidebar-head { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 1rem; }
    .sidebar h2 { font-size: 0.9rem; margin: 0; letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted); }
    .theme-btn {
      border: 1px solid var(--border); background: var(--bg); color: var(--text);
      border-radius: 6px; padding: 0.25rem 0.55rem; cursor: pointer; font-size: 0.78rem;
    }
    .toc-list { list-style: none; padding: 0; margin: 0; }
    .toc-list li { margin: 0.25rem 0; }
    .toc-list a { color: var(--text); text-decoration: none; font-size: 0.88rem; display: block; padding: 0.18rem 0.35rem; border-radius: 4px; }
    .toc-list a:hover { background: var(--callout-bg); color: var(--accent); }
    .toc-l2 { padding-left: 0.9rem; }
    .toc-l3 { padding-left: 1.7rem; font-size: 0.82rem; color: var(--muted); }
    main { max-width: 860px; width: 100%; margin: 0 auto; padding: 2.5rem 2.25rem 4rem; }
    .doc-header { border-bottom: 1px solid var(--border); padding-bottom: 1.25rem; margin-bottom: 2rem; }
    .doc-header h1 { margin: 0 0 0.4rem; font-size: 2rem; line-height: 1.2; }
    .subtitle { margin: 0.2rem 0; color: var(--muted); font-size: 1.05rem; }
    .authors { margin: 0.3rem 0 0; color: var(--muted); font-size: 0.9rem; }
    .chapter { margin-bottom: 3rem; padding-bottom: 2rem; border-bottom: 1px dashed var(--border); }
    .chapter:last-child { border-bottom: 0; }
    h1, h2, h3, h4 { scroll-margin-top: 1.5rem; }
    a { color: var(--accent); }
    code { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace; font-size: 0.88em; background: var(--code-bg); padding: 0.1em 0.35em; border-radius: 4px; }
    pre.code-block, .mermaid-block pre { background: var(--code-bg); border: 1px solid var(--border); border-radius: 8px; padding: 0.9rem 1rem; overflow-x: auto; }
    pre code { background: transparent; padding: 0; }
    .math-block { overflow-x: auto; padding: 0.75rem 0; text-align: center; font-size: 1.12em; }
    .math-inline { font-size: 1.02em; }
    .plot-figure { margin: 1.25rem 0; text-align: center; border: 1px solid var(--border); border-radius: 10px; padding: 0.75rem; background: var(--surface); }
    .plot-figure svg { max-width: 100%; height: auto; display: block; margin: 0 auto; }
    .plot-figure figcaption { margin-top: 0.5rem; font-size: 0.85rem; color: var(--muted); }
    .mermaid-block { margin: 1.25rem 0; }
    .mermaid-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin-bottom: 0.25rem; }
    blockquote { margin: 1rem 0; padding: 0.5rem 1rem; border-left: 3px solid var(--accent); background: var(--code-bg); border-radius: 0 6px 6px 0; }
    .callout { margin: 1rem 0; padding: 0.75rem 1rem; border-left: 4px solid var(--accent); background: var(--callout-bg); border-radius: 0 8px 8px 0; }
    .callout-title { font-weight: 700; margin-bottom: 0.25rem; }
    .doc-img { max-width: 100%; height: auto; border-radius: 6px; }
    hr { border: 0; border-top: 1px solid var(--border); margin: 1.8rem 0; }
    @media (max-width: 820px) {
      .layout { grid-template-columns: 1fr; }
      .sidebar { position: static; height: auto; border-right: 0; border-bottom: 1px solid var(--border); }
      main { padding: 1.5rem 1.1rem 3rem; }
    }
    @media print {
      .sidebar { display: none; }
      .layout { grid-template-columns: 1fr; }
      main { max-width: none; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="layout">
    <aside class="sidebar">
      <div class="sidebar-head">
        <h2>Содержание</h2>
        <button class="theme-btn" id="themeToggle" type="button">${dark ? 'Светлая' : 'Тёмная'}</button>
      </div>
      <nav><ul class="toc-list">${tocHtml}</ul></nav>
    </aside>
    <main>
      <header class="doc-header">
        <h1>${title}</h1>
        ${subtitle}
        ${authors}
      </header>
      ${contentHtml}
    </main>
  </div>
  <script>
    (function(){
      var btn = document.getElementById('themeToggle');
      if (!btn) return;
      btn.addEventListener('click', function(){
        var root = document.documentElement;
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        btn.textContent = next === 'dark' ? 'Светлая' : 'Тёмная';
      });
    })();
  </script>
</body>
</html>`;
}

export function exportDocumentToHtml(markdown: string, options: HtmlExportOptions): string {
  const dark = options.theme === 'dark';
  const rendered = renderMarkdownBodyToHtml(markdown, 'doc', { macros: options.macros, dark });
  const tocHtml = rendered.toc
    .map(
      (item) =>
        `<li class="toc-l${item.level}"><a href="#${escapeHtml(item.id)}">${escapeHtml(item.text)}</a></li>`,
    )
    .join('\n');
  return buildStandaloneHtmlShell(options, tocHtml, `<article class="chapter">${rendered.html}</article>`);
}

export function exportBookToHtml(chapters: ExportChapter[], options: HtmlExportOptions): string {
  const dark = options.theme === 'dark';
  const tocItems: string[] = [];
  const bodyParts: string[] = [];

  chapters.forEach((chapter, idx) => {
    const slug = `ch-${idx + 1}`;
    const rendered = renderMarkdownBodyToHtml(chapter.markdown, slug, { macros: options.macros, dark });
    tocItems.push(`<li><a href="#${slug}"><strong>${escapeHtml(chapter.title)}</strong></a></li>`);
    for (const item of rendered.toc) {
      if (item.level <= 2) {
        tocItems.push(
          `<li class="toc-l${item.level + 1}"><a href="#${escapeHtml(item.id)}">${escapeHtml(item.text)}</a></li>`,
        );
      }
    }
    bodyParts.push(`<section class="chapter" id="${slug}">${rendered.html}</section>`);
  });

  return buildStandaloneHtmlShell(options, tocItems.join('\n'), bodyParts.join('\n'));
}

// ── Book .zip export (symmetric to book-zip.ts) ──────────────────────────────

function fromBase64(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

function sanitizeZipFolderName(raw: string): string {
  return (
    raw
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}_-]+/gu, '-')
      .replace(/^-+|-+$/g, '') || 'book'
  );
}

export function exportBookToZip(bookTitle: string, files: BookFile[]): Uint8Array {
  const root = sanitizeZipFolderName(bookTitle);
  const zipEntries: Record<string, Uint8Array> = {};
  for (const file of files) {
    const rel = file.path.replace(/\\/g, '/').replace(/^\/+/, '');
    if (!rel) continue;
    const key = `${root}/${rel}`;
    zipEntries[key] = file.encoding === 'base64' ? fromBase64(file.content) : strToU8(file.content);
  }
  return zipSync(zipEntries, { level: 6 });
}

// ── LaTeX (.tex) export ──────────────────────────────────────────────────────

function escapeLatexText(text: string): string {
  return text
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([&%$#_{}])/g, '\\$1')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

// difficulty-scale and proof markers: raw Unicode glyphs (★ ● ◐ ■ ∎) are
// missing from most text fonts — Times New Roman has none of them — so emit
// LaTeX equivalents instead (amsthm/amssymb/CM, engine- and font-independent)
function latexMapGlyphs(text: string): string {
  return text
    .replace(/∎/g, '\\qedsymbol')
    .replace(/■/g, '\\blacksquare')
    .replace(/★/g, '$\\bigstar$')
    .replace(/●/g, '\\textbullet')
    .replace(/◐/g, '\\textcircled{\\scriptsize\\textbullet}');
}

function convertInlineToLatex(text: string): string {
  const placeholders: string[] = [];
  const stash = (raw: string) => {
    const idx = placeholders.length;
    placeholders.push(raw);
    return `\u0000L${idx}\u0000`;
  };

  let out = text.replace(/`([^`\n]+)`/g, (_, code: string) => stash(`\\texttt{${latexMapGlyphs(escapeLatexText(code))}}`));
  out = out.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) => stash(`\\[${tex.trim()}\\]`));
  out = out.replace(/(?<!\\)\$([^$\n]+?)\$/g, (_, tex: string) => stash(`$${tex.trim()}$`));
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, url: string) =>
    stash(`\\href{${url}}{${latexMapGlyphs(escapeLatexText(label))}}`),
  );

  out = out.replace(/\*\*([^*]+)\*\*/g, (_, s: string) => stash(`\\textbf{${latexMapGlyphs(escapeLatexText(s))}}`));
  out = out.replace(/\*([^*\n]+)\*/g, (_, s: string) => stash(`\\emph{${latexMapGlyphs(escapeLatexText(s))}}`));

  out = latexMapGlyphs(escapeLatexText(out));
  // same nested-placeholder rule as renderInlineMarkdown: bold/italic/link
  // stashes may wrap math placeholders, restore until none survives
  for (;;) {
    const next = out.replace(/\u0000L(\d+)\u0000/g, (_, i: string) => placeholders[Number(i)] ?? '');
    if (next === out) break;
    out = next;
  }
  return out;
}

const STATEMENT_ENV_MAP: Array<{ pattern: RegExp; env: string }> = [
  { pattern: /^\*\*(Определение|Definition)(?=$|[\s.(])([^*]*)\.\*\*\s*(.*)$/i, env: 'definition' },
  { pattern: /^\*\*(Теорема|Theorem)(?=$|[\s.(])([^*]*)\.\*\*\s*(.*)$/i, env: 'theorem' },
  { pattern: /^\*\*(Лемма|Lemma)(?=$|[\s.(])([^*]*)\.\*\*\s*(.*)$/i, env: 'lemma' },
  { pattern: /^\*\*(Следствие|Corollary)(?=$|[\s.(])([^*]*)\.\*\*\s*(.*)$/i, env: 'corollary' },
  { pattern: /^\*\*(Замечание|Remark)(?=$|[\s.(])([^*]*)\.\*\*\s*(.*)$/i, env: 'remark' },
  { pattern: /^\*\*(Доказательство|Proof)(?=$|[\s.(])([^*]*)\.\*\*\s*(.*)$/i, env: 'proof' },
];

export function exportMarkdownToLatex(markdown: string, options: LatexExportOptions): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const body: string[] = [];
  let i = 0;

  // Skip YAML frontmatter
  if (lines[0]?.trim() === '---') {
    let end = 1;
    while (end < lines.length && lines[end].trim() !== '---') end++;
    if (end < lines.length) i = end + 1;
  }

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      body.push('');
      i++;
      continue;
    }

    // Fenced code / plot / mermaid
    const fence = /^(`{3,}|~{3,})\s*([^\s]*)/.exec(trimmed);
    if (fence) {
      const marker = fence[1];
      const lang = (fence[2] || '').toLowerCase();
      const block: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith(marker)) {
        block.push(lines[i]);
        i++;
      }
      i++;
      if (lang === 'plot') {
        const spec = parsePlotSpec(block.join('\n'));
        const [xMin, xMax] = spec.domain;
        const [yMin, yMax] = spec.range ?? [-5, 5];
        body.push('% --- Interactive plot exported from Matan Viewer ---');
        body.push('\\begin{center}');
        body.push('\\begin{tikzpicture}');
        body.push(
          `  \\begin{axis}[grid=${spec.grid ? 'major' : 'none'}, xmin=${xMin}, xmax=${xMax}, ymin=${yMin}, ymax=${yMax}${spec.title ? `, title={${escapeLatexText(spec.title)}}` : ''}]`,
        );
        for (const s of spec.series) {
          body.push(`    \\addplot[domain=${xMin}:${xMax}, samples=120] {${s.expr}};`);
        }
        for (const p of spec.parametric) {
          body.push(`    % parametric curve: (${p.xExpr}, ${p.yExpr})`);
        }
        for (const p of spec.polar) {
          body.push(`    % polar curve: r(t) = ${p.rExpr}`);
        }
        for (const im of spec.implicit) {
          body.push(`    % implicit curve: ${im.expr}`);
        }
        body.push('  \\end{axis}');
        body.push('\\end{tikzpicture}');
        body.push('\\end{center}');
      } else if (lang === 'latex') {
        // ```latex fences are display math, exactly like $$ blocks
        body.push('\\[');
        body.push(...block);
        body.push('\\]');
      } else {
        body.push('\\begin{verbatim}');
        body.push(...block);
        body.push('\\end{verbatim}');
      }
      continue;
    }

    // Display math
    if (trimmed.startsWith('$$')) {
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        body.push('\\[');
        body.push(trimmed.slice(2, -2).trim());
        body.push('\\]');
        i++;
      } else {
        const mathLines: string[] = [];
        if (trimmed.slice(2).trim()) mathLines.push(trimmed.slice(2).trim());
        i++;
        while (i < lines.length && !lines[i].trim().endsWith('$$')) {
          mathLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) {
          const last = lines[i].trim().slice(0, -2).trim();
          if (last) mathLines.push(last);
          i++;
        }
        body.push('\\[');
        body.push(...mathLines);
        body.push('\\]');
      }
      continue;
    }

    // Headings
    const heading = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (heading) {
      const level = heading[1].length;
      const cmd = level === 1 ? 'section' : level === 2 ? 'subsection' : level === 3 ? 'subsubsection' : 'paragraph';
      body.push(`\\${cmd}{${convertInlineToLatex(heading[2])}}`);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(?:---+|\*\*\*+|___+)$/.test(trimmed)) {
      body.push('\\medskip\\hrule\\medskip');
      i++;
      continue;
    }

    // Statement environments (**Определение 1.1.** ...)
    let matchedStatement = false;
    for (const rule of STATEMENT_ENV_MAP) {
      const m = rule.pattern.exec(trimmed);
      if (m) {
        const titleNote = m[2].trim();
        const rest = m[3].replace(/∎|■/g, '').trim();
        const opt = titleNote ? `[${latexMapGlyphs(escapeLatexText(titleNote))}]` : '';
        body.push(`\\begin{${rule.env}}${opt}`);
        if (rest) body.push(convertInlineToLatex(rest));
        body.push(`\\end{${rule.env}}`);
        matchedStatement = true;
        i++;
        break;
      }
    }
    if (matchedStatement) continue;

    // Blockquote / callout
    if (trimmed.startsWith('>')) {
      const q: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        q.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      body.push('\\begin{quote}');
      const first = q[0] ?? '';
      const callout = /^\[!(\w+)\]\s*(.*)$/i.exec(first);
      if (callout) {
        body.push(`\\textbf{${escapeLatexText(callout[2] || callout[1])}}\\\\`);
        for (const l of q.slice(1)) body.push(convertInlineToLatex(l));
      } else {
        for (const l of q) body.push(convertInlineToLatex(l));
      }
      body.push('\\end{quote}');
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      body.push('\\begin{itemize}');
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        body.push(`  \\item ${convertInlineToLatex(lines[i].trim().replace(/^[-*+]\s+/, ''))}`);
        i++;
      }
      body.push('\\end{itemize}');
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      body.push('\\begin{enumerate}');
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        body.push(`  \\item ${convertInlineToLatex(lines[i].trim().replace(/^\d+\.\s+/, ''))}`);
        i++;
      }
      body.push('\\end{enumerate}');
      continue;
    }

    body.push(convertInlineToLatex(trimmed));
    i++;
  }

  const isRu = (options.language ?? 'ru') === 'ru';
  // babel follows the document content, not the UI language: Cyrillic text
  // needs the russian babel (it sets up the T2A current encoding for pdfLaTeX;
  // english babel leaves T1 current and every Cyrillic glyph fails there)
  const hasCyrillic = /[\u0400-\u04FF]/.test(markdown);
  const babelLine = isRu || hasCyrillic ? '\\usepackage[russian]{babel}' : '\\usepackage[english]{babel}';
  const envLabels = isRu
    ? [
        '\\newtheorem{theorem}{Теорема}[section]',
        '\\newtheorem{lemma}[theorem]{Лемма}',
        '\\newtheorem{corollary}[theorem]{Следствие}',
        '\\theoremstyle{definition}',
        '\\newtheorem{definition}[theorem]{Определение}',
        '\\newtheorem{remark}[theorem]{Замечание}',
      ]
    : [
        '\\newtheorem{theorem}{Theorem}[section]',
        '\\newtheorem{lemma}[theorem]{Lemma}',
        '\\newtheorem{corollary}[theorem]{Corollary}',
        '\\theoremstyle{definition}',
        '\\newtheorem{definition}[theorem]{Definition}',
        '\\newtheorem{remark}[theorem]{Remark}',
      ];

  const preamble = [
    '\\documentclass[12pt,a4paper]{article}',
    // Unicode engines (XeLaTeX/LuaLaTeX) read the source as UTF-8 natively and
    // need a Cyrillic-capable family through fontspec; pdfLaTeX keeps the
    // classic inputenc + T2A/T1 path (MiKTeX ships the CM-SL Cyrillic fonts)
    '\\usepackage{iftex}',
    '\\ifluatex',
    '  \\usepackage{fontspec}',
    '  \\setmainfont{Times New Roman}',
    '\\else',
    '  \\ifxetex',
    '    \\usepackage{fontspec}',
    '    \\setmainfont{Times New Roman}',
    '  \\else',
    '    \\usepackage[utf8]{inputenc}',
    '    \\usepackage[T2A,T1]{fontenc}',
    '  \\fi',
    '\\fi',
    babelLine,
    '\\usepackage{amsmath,amssymb,amsthm}',
    '\\usepackage{hyperref}',
    '\\usepackage{pgfplots}',
    '\\pgfplotsset{compat=1.18}',
    ...envLabels,
    options.preambleMacros?.trim() ? `% User macros\n${options.preambleMacros.trim()}` : '',
    `\\title{${escapeLatexText(options.title || 'Document')}}`,
    options.authors ? `\\author{${escapeLatexText(options.authors)}}` : '',
    '\\date{}',
    '\\begin{document}',
    '\\maketitle',
    '',
  ]
    .filter(Boolean)
    .join('\n');

  return `${preamble}\n${body.join('\n')}\n\n\\end{document}\n`;
}

// ── Browser download helper ──────────────────────────────────────────────────

export function triggerDownload(filename: string, content: string | Uint8Array, mimeType: string): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;
  const blobPart: BlobPart =
    typeof content === 'string'
      ? content
      : new Uint8Array(content.buffer.slice(content.byteOffset, content.byteOffset + content.byteLength) as ArrayBuffer);
  const blob = new Blob([blobPart], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
