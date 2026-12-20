import { html, TemplateResult } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { renderToString } from 'katex';
import { findInlineRefs } from '../../domain/book-tools';
import { parseMermaidDiagram, type MermaidParseResult } from '../../domain/mermaid';

export interface MarkdownCell {
  text: string;
  align: 'left' | 'center' | 'right';
}

export interface MarkdownListItem {
  text: string;
  checked?: boolean;
  line?: number;
  /** Nesting depth (0 = top level); 2 leading spaces = one level, tab counts as 4. */
  level?: number;
  /** Numbered marker (`1.`) for this item — a nested list keeps its own marker type. */
  ordered?: boolean;
  /** The literal number of an ordered item (`3.` → 3): the rendered <ol> starts
      from it, so a list that begins at «3.» in the source is not renumbered to 1. */
  num?: number;
}

export interface MarkdownBlock {
  type: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'quote' | 'ul' | 'ol' | 'checklist' | 'code' | 'mermaid' | 'table' | 'math' | 'hr' | 'image' | 'footnote';
  /** 1-based source line where this block starts. */
  startLine?: number;
  /** a blank source line separates this block from the previous one: statement
      callouts (definitions, theorems) span every block up to the first blank line */
  blankBefore?: boolean;
  text?: string;
  lang?: string;
  /** Parsed Mermaid diagram layout & diagnostics when `type === 'mermaid'`. */
  mermaid?: MermaidParseResult;
  // image block: alt text (figcaption), text carries the src
  alt?: string;
  items?: MarkdownListItem[];
  header?: MarkdownCell[];
  rows?: MarkdownCell[][];
  /** Nested blocks of a blockquote: the `>` prefix is stripped from every
      consecutive quote line (the empty quote line `>` keeps the run together as a
      blank inner line) and the inner lines parse as blocks of their own
      (paragraphs, `$$` math, lists, nested quotes). An empty quote line between
      blocks becomes an empty paragraph (`text: ''`), rendered as a blank line. */
  blocks?: MarkdownBlock[];
  /** Footnote definition (`[^label]: …`): the label an inline `[^label]`
   * reference jumps to. The definition content parses into `blocks` (like a
   * blockquote's); `text` stays empty. */
  label?: string;
}

export interface MarkdownFenceExtension {
  id: string;
  match: (lang: string, body: string) => boolean;
  parse: (ctx: { lang: string; text: string; startLine: number }) => MarkdownBlock | null;
}

const fenceExtensions: MarkdownFenceExtension[] = [
  {
    id: 'mermaid',
    match: (lang) => {
      const norm = lang.trim().toLowerCase();
      return norm === 'mermaid' || norm === 'mmd';
    },
    parse: ({ lang, text, startLine }) => ({
      type: 'mermaid',
      lang: lang || 'mermaid',
      text,
      startLine,
      mermaid: parseMermaidDiagram(text),
    }),
  },
];

/**
 * Register or replace a Markdown fenced-block extension (e.g. diagram languages).
 */
export function registerMarkdownFenceExtension(ext: MarkdownFenceExtension): void {
  const idx = fenceExtensions.findIndex((item) => item.id === ext.id);
  if (idx >= 0) fenceExtensions[idx] = ext;
  else fenceExtensions.push(ext);
  parsedBlocksCache.clear();
}

export function getMarkdownFenceExtensions(): readonly MarkdownFenceExtension[] {
  return fenceExtensions;
}

/** List item line: bullet, numbered or checklist marker (after trim). */
const LIST_MARKER = /^([-*] |\d+\. |- \[[xX ]\] )/;

/** Footnote definition marker: `[^label]: text` — the label holds no spaces or `]`. */
const FOOTNOTE_DEF_RE = /^\[\^([^\]\s]+)\]:[ \t]?(.*)$/;

function classifyListItem(trimmed: string): 'check' | 'ul' | 'ol' {
  if (/^- \[[xX ]\] /.test(trimmed)) return 'check';
  if (/^\d+\. /.test(trimmed)) return 'ol';
  return 'ul';
}

function stripListMarker(trimmed: string): string {
  if (classifyListItem(trimmed) === 'check') return trimmed.slice(6);
  const num = /^\d+\./.exec(trimmed);
  return trimmed.slice((num ? num[0].length : 1) + 1);
}

/** Leading indentation in spaces (tab counts as 4); 2 spaces = one nesting level. */
function leadingIndent(raw: string): number {
  const m = /^[ \t]+/.exec(raw);
  return m ? m[0].replace(/\t/g, '    ').length : 0;
}

/** GFM pipe-table row: `| a | b |` — cells split on pipes, outer pipes stripped. */
function splitTableRow(trimmed: string): string[] {
  let body = trimmed;
  if (body.startsWith('|')) body = body.slice(1);
  if (body.endsWith('|')) body = body.slice(0, -1);
  return body.split('|').map((cell) => cell.trim());
}

/** Separator row `|---|:-:|` marks a table; per-cell colons set the alignment. */
function isTableSeparator(trimmed: string): boolean {
  if (!trimmed.startsWith('|') || trimmed.length < 3) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((cell) => /^:?-+:?$/.test(cell));
}

function cellAlignsFromSeparator(trimmed: string): MarkdownCell['align'][] {
  return splitTableRow(trimmed).map((cell) => {
    if (cell.startsWith(':') && cell.endsWith(':')) return 'center';
    if (cell.endsWith(':')) return 'right';
    return 'left';
  });
}

/** Blockquote line: `> text`, a nested `> > text`, and the empty quote line `>`
 * (a blank paragraph inside the quote). Every consecutive quote line belongs to
 * one blockquote block. */
function isQuoteLine(trimmed: string): boolean {
  return trimmed.startsWith('>');
}

/** Strip the `>` marker and the one space that may follow it: a bare `>` becomes
 * an empty line, which separates the inner paragraphs when the quote is parsed.
 * Deeper indentation after the marker is kept, so a list nested inside a quote
 * (`>   - item`) keeps its nesting level. */
function stripQuotePrefix(trimmed: string): string {
  return trimmed.replace(/^> ?/, '');
}

/**
 * Display math fence `$$ ... $$` / `\[ ... \]`: a single-line fence closes on
 * the same line, otherwise lines are collected up to the closing delimiter.
 */
function readMathFence(
  lines: string[],
  start: number,
  open: string,
  close: string
): { text: string; next: number } {
  const first = lines[start].trim().slice(open.length);
  if (first.endsWith(close) && first.length > close.length) {
    return { text: first.slice(0, -close.length), next: start + 1 };
  }
  const mathLines: string[] = [];
  let j = start + 1;
  while (j < lines.length && !lines[j].trim().endsWith(close)) {
    mathLines.push(lines[j]);
    j += 1;
  }
  if (j < lines.length) {
    const last = lines[j].trim();
    mathLines.push(last.length > close.length ? last.slice(0, -close.length) : '');
    j += 1;
  }
  return { text: mathLines.join('\n'), next: j };
}

const MATH_CACHE_MAX = 4000;
const mathHtmlCache = new Map<string, string>();

function renderMathHtml(latex: string, displayMode: boolean): string {
  const key = `${displayMode ? 'D' : 'I'}:${latex}`;
  const cached = mathHtmlCache.get(key);
  if (cached !== undefined) {
    if (mathHtmlCache.size > MATH_CACHE_MAX / 2) {
      mathHtmlCache.delete(key);
      mathHtmlCache.set(key, cached);
    }
    return cached;
  }
  const rendered = renderToString(latex, {
    displayMode,
    throwOnError: false,
    output: 'html',
  });
  if (mathHtmlCache.size >= MATH_CACHE_MAX) {
    const oldest = mathHtmlCache.keys().next().value;
    if (oldest !== undefined) mathHtmlCache.delete(oldest);
  }
  mathHtmlCache.set(key, rendered);
  return rendered;
}

const KATEX_INLINE_PREFIX = '<span class="katex"><span class="katex-html" aria-hidden="true">';
const KATEX_INLINE_SUFFIX = '</span></span>';
const KATEX_BASE_MARKER = '<span class="katex-base">';

function wrapMathSpan(mathHtml: string, displayMode = false): TemplateResult {
  return html`<span class="${displayMode ? 'math-display' : 'math-inline'}">${unsafeHTML(mathHtml)}</span>`;
}

/** Render LaTeX through KaTeX (offline, cached, no throw on invalid input). */
export function renderMath(latex: string, displayMode: boolean): TemplateResult {
  try {
    return wrapMathSpan(renderMathHtml(latex, displayMode), displayMode);
  } catch {
    return html`<code>${latex}</code>`;
  }
}

/**
 * Render inline KaTeX while gluing leading opening punctuation (`(`, `«`, …)
 * to the first `.katex-base` box and trailing punctuation (`.`, `).`, `,`, …)
 * to the last `.katex-base` box, preserving internal line wrapping for long formulas.
 */
function renderMathWithPunct(
  latex: string,
  lead: string,
  trail: string
): TemplateResult | (string | TemplateResult)[] {
  try {
    const mathHtml = renderMathHtml(latex, false);
    if (!lead && !trail) {
      return wrapMathSpan(mathHtml, false);
    }
    if (mathHtml.startsWith(KATEX_INLINE_PREFIX) && mathHtml.endsWith(KATEX_INLINE_SUFFIX)) {
      const inner = mathHtml.slice(KATEX_INLINE_PREFIX.length, -KATEX_INLINE_SUFFIX.length);
      const firstIdx = inner.indexOf(KATEX_BASE_MARKER);
      const secondIdx =
        firstIdx >= 0 ? inner.indexOf(KATEX_BASE_MARKER, firstIdx + KATEX_BASE_MARKER.length) : -1;
      if (secondIdx >= 0) {
        const lastIdx = inner.lastIndexOf(KATEX_BASE_MARKER);
        const out: (string | TemplateResult)[] = [];
        if (lead) {
          const headHtml = `${KATEX_INLINE_PREFIX}${inner.slice(0, secondIdx)}${KATEX_INLINE_SUFFIX}`;
          out.push(html`<span class="prose-nowrap">${lead}${wrapMathSpan(headHtml, false)}</span>`);
        } else if (lastIdx > 0) {
          const bodyHtml = `${KATEX_INLINE_PREFIX}${inner.slice(0, lastIdx)}${KATEX_INLINE_SUFFIX}`;
          out.push(wrapMathSpan(bodyHtml, false));
        }
        if (lead && trail && lastIdx > secondIdx) {
          const midHtml = `${KATEX_INLINE_PREFIX}${inner.slice(secondIdx, lastIdx)}${KATEX_INLINE_SUFFIX}`;
          out.push(wrapMathSpan(midHtml, false));
        } else if (lead && !trail) {
          const restHtml = `${KATEX_INLINE_PREFIX}${inner.slice(secondIdx)}${KATEX_INLINE_SUFFIX}`;
          out.push(wrapMathSpan(restHtml, false));
        }
        if (trail) {
          const tailHtml = `${KATEX_INLINE_PREFIX}${inner.slice(lastIdx)}${KATEX_INLINE_SUFFIX}`;
          out.push(html`<span class="prose-nowrap">${wrapMathSpan(tailHtml, false)}${trail}</span>`);
        }
        return out;
      }
    }
    return html`<span class="prose-nowrap">${lead}${wrapMathSpan(mathHtml, false)}${trail}</span>`;
  } catch {
    return lead || trail
      ? html`<span class="prose-nowrap">${lead}<code>${latex}</code>${trail}</span>`
      : html`<code>${latex}</code>`;
  }
}

/**
 * Split markdown lines into blocks: headings, paragraphs, quotes, bullet /
 * numbered lists, checklists, fenced code and GFM pipe tables. Inline markup is
 * left intact for `renderInlineMarkdown`; `offset` is the index of the first line
 * in the original source, so checklist items keep their real line numbers when a
 * nested block (a blockquote) is parsed recursively. `inQuote` is set for the
 * inner lines of a blockquote: there an empty line (the source `>` line with no
 * content) is an empty paragraph of its own, not just a block separator.
 */
function parseBlocks(lines: string[], offset: number, inQuote = false): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  let i = 0;
  // whether a blank line separates the next pushed block from the previous one:
  // statement callouts in the renderer span every block up to the first blank line
  let blankPending = !inQuote;
  const push = (block: MarkdownBlock) => {
    block.blankBefore = blankPending;
    blankPending = false;
    blocks.push(block);
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      blankPending = true;
      // inside a quote the empty `>` line is a blank paragraph: keep it as an
      // empty paragraph block so the rendered quote shows the empty line between
      // its paragraphs. Consecutive empty quote lines collapse into one, and a
      // quote that starts with an empty `>` line gets no leading blank line
      if (inQuote && blocks.length) {
        const last = blocks[blocks.length - 1];
        if (last.type !== 'p' || last.text) {
          push({ type: 'p', text: '' });
        }
      }
      i += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const startLine = offset + i + 1;
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      const body = codeLines.join('\n');
      let extBlock: MarkdownBlock | null = null;
      for (const ext of fenceExtensions) {
        if (ext.match(lang, body)) {
          extBlock = ext.parse({ lang, text: body, startLine });
          if (extBlock) break;
        }
      }
      push(extBlock ?? { type: 'code', lang, text: body, startLine });
      continue;
    }

    // a line that is exactly one image is its own block: figure with the alt text
    // as caption, not inline math/link inside a paragraph
    const imageLine = /^!\[([^\]\n]*)\]\(([^)\s\n]+)\)$/.exec(trimmed);
    if (imageLine) {
      push({ type: 'image', text: imageLine[2], alt: imageLine[1], startLine: offset + i + 1 });
      i += 1;
      continue;
    }

    if (trimmed.startsWith('$$')) {
      const startLine = offset + i + 1;
      const fence = readMathFence(lines, i, '$$', '$$');
      push({ type: 'math', text: fence.text, startLine });
      i = fence.next;
      continue;
    }

    if (trimmed.startsWith('\\[')) {
      const startLine = offset + i + 1;
      const fence = readMathFence(lines, i, '\\[', '\\]');
      push({ type: 'math', text: fence.text, startLine });
      i = fence.next;
      continue;
    }

    // a line that opens with \( is a display formula: the LaTeX convention used
    // for standalone equations (\( ... \) spanning lines, closing on the last line)
    if (trimmed.startsWith('\\(')) {
      const startLine = offset + i + 1;
      const fence = readMathFence(lines, i, '\\(', '\\)');
      push({ type: 'math', text: fence.text, startLine });
      i = fence.next;
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      push({ type: 'hr', startLine: offset + i + 1 });
      i += 1;
      continue;
    }

    // ATX heading: `# ` .. `###### `, level = hash count (7+ hashes stay a paragraph)
    const headingMatch = /^(#{1,6}) (.*)$/.exec(trimmed);
    if (headingMatch) {
      push({
        type: `h${headingMatch[1].length}` as MarkdownBlock['type'],
        text: headingMatch[2],
        startLine: offset + i + 1,
      });
      i += 1;
      continue;
    }

    if (isQuoteLine(trimmed)) {
      const quoteLines: string[] = [];
      const start = i;
      while (i < lines.length && isQuoteLine(lines[i].trim())) {
        quoteLines.push(stripQuotePrefix(lines[i].trim()));
        i += 1;
      }
      const innerBlocks = parseBlocks(quoteLines, offset + start, true);
      // a quote that ends with empty `>` lines gets no trailing blank line
      while (innerBlocks.length && innerBlocks[innerBlocks.length - 1].type === 'p' && !innerBlocks[innerBlocks.length - 1].text) {
        innerBlocks.pop();
      }
      // a quote made only of empty `>` lines has nothing to render: consume the lines
      if (innerBlocks.length) {
        push({
          type: 'quote',
          text: quoteLines.filter((line) => line).join(' '),
          blocks: innerBlocks,
          startLine: offset + start + 1,
        });
      }
      continue;
    }

    if (LIST_MARKER.test(trimmed)) {
      const startLine = offset + i + 1;
      const items: MarkdownListItem[] = [];
      const firstKind = classifyListItem(trimmed);
      let prevLevel = 0;
      while (i < lines.length) {
        const raw = lines[i];
        const cur = raw.trim();
        if (!cur || !LIST_MARKER.test(cur)) {
          // a non-marker line indented under the previous item continues it (the
          // paragraph-joining space keeps inline markup valid); a line at the list
          // margin ends the list
          if (cur && items.length > 0 && leadingIndent(raw) >= 2) {
            items[items.length - 1].text += ` ${cur}`;
            i += 1;
            continue;
          }
          break;
        }
        const level = Math.min(prevLevel + 1, Math.floor(leadingIndent(raw) / 2));
        const kind = classifyListItem(cur);
        if (level === 0 && kind !== firstKind) break;
        const numMatch = /^(\d+)\./.exec(cur);
        items.push({
          text: stripListMarker(cur),
          checked: kind === 'check' ? cur[3].toLowerCase() === 'x' : undefined,
          line: offset + i,
          level,
          ordered: kind === 'ol',
          num: numMatch ? Number(numMatch[1]) : undefined,
        });
        prevLevel = level;
        i += 1;
      }
      push(
        firstKind === 'check'
          ? { type: 'checklist', items, startLine }
          : firstKind === 'ol'
            ? { type: 'ol', items, startLine }
            : { type: 'ul', items, startLine },
      );
      continue;
    }

    if (trimmed.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1].trim())) {
      const startLine = offset + i + 1;
      const aligns = cellAlignsFromSeparator(lines[i + 1].trim());
      const headerCells = splitTableRow(trimmed);
      const header: MarkdownCell[] = headerCells.map((text, cIdx) => ({
        text,
        align: aligns[cIdx] || 'left',
      }));
      i += 2;
      const rows: MarkdownCell[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = splitTableRow(lines[i].trim());
        rows.push(cells.map((text, cIdx) => ({ text, align: aligns[cIdx] || 'left' })));
        i += 1;
      }
      push({ type: 'table', header, rows, startLine });
      continue;
    }

    // GitHub-style footnote definition `[^label]: text`: continuation lines are
    // indented by 4 spaces (a blank line keeps the definition open only when an
    // indented line follows), so the content parses as blocks of its own — like
    // a blockquote. The first paragraph also takes lazy continuation lines
    // (unindented text joins it, as in a normal paragraph, cmark-gfm behaviour);
    // headings, lists, fences, quotes and the next definition interrupt it.
    // Books keep the definitions at the end of the file, where the blocks
    // render in place.
    const fnMatch = FOOTNOTE_DEF_RE.exec(trimmed);
    if (fnMatch) {
      const startLine = offset + i + 1;
      const innerLines: string[] = [fnMatch[2]];
      let lazyOk = true;
      i += 1;
      while (i < lines.length) {
        const raw = lines[i];
        if (!raw.trim()) {
          let k = i;
          while (k < lines.length && !lines[k].trim()) k += 1;
          if (k < lines.length && leadingIndent(lines[k]) >= 4) {
            for (; i < k; i += 1) innerLines.push('');
            lazyOk = false;
            continue;
          }
          break;
        }
        const lineTrimmed = raw.trim();
        if (leadingIndent(raw) < 4) {
          const interrupts =
            lineTrimmed.startsWith('#') ||
            lineTrimmed.startsWith('>') ||
            lineTrimmed.startsWith('```') ||
            lineTrimmed.startsWith('|') ||
            lineTrimmed.startsWith('$$') ||
            lineTrimmed.startsWith('\\[') ||
            lineTrimmed.startsWith('\\(') ||
            lineTrimmed.startsWith('![') ||
            /^(-{3,}|\*{3,}|_{3,})$/.test(lineTrimmed) ||
            /^[-*] /.test(lineTrimmed) ||
            /^\d+\. /.test(lineTrimmed) ||
            FOOTNOTE_DEF_RE.test(lineTrimmed);
          if (!lazyOk || interrupts) break;
          innerLines.push(lineTrimmed);
          i += 1;
          continue;
        }
        innerLines.push(raw.startsWith('    ') ? raw.slice(4) : raw.replace(/^[ \t]+/, ''));
        i += 1;
      }
      while (innerLines.length && !innerLines[innerLines.length - 1].trim()) innerLines.pop();
      push({
        type: 'footnote',
        label: fnMatch[1],
        blocks: parseBlocks(innerLines, startLine - 1),
        startLine,
      });
      continue;
    }

    const startLine = offset + i + 1;
    const paraLines: string[] = [trimmed];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('$$') &&
      !lines[i].trim().startsWith('\\[') &&
      // a line opening with \( is a display formula: it must break the paragraph
      // so the equation becomes its own centered block, not inline math
      !lines[i].trim().startsWith('\\(') &&
      // a line opening with ![ is an image: its own figure block, not paragraph text
      !lines[i].trim().startsWith('![') &&
      // a footnote definition `[^label]: …` opens a block of its own
      !FOOTNOTE_DEF_RE.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim()) &&
      !/^[-*] /.test(lines[i].trim()) &&
      !/^\d+\. /.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    push({ type: 'p', text: paraLines.join(' '), startLine });
  }

  return blocks;
}

const PARSED_BLOCKS_CACHE_MAX = 12;
const parsedBlocksCache = new Map<string, MarkdownBlock[]>();

/**
 * Split raw markdown into top-level blocks for the renderer (memoized across callers).
 */
export function parseMarkdownBlocks(raw: string): MarkdownBlock[] {
  const normalized = raw || '';
  const cached = parsedBlocksCache.get(normalized);
  if (cached !== undefined) {
    parsedBlocksCache.delete(normalized);
    parsedBlocksCache.set(normalized, cached);
    return cached;
  }
  const blocks = parseBlocks(normalized.split('\n'), 0);
  if (parsedBlocksCache.size >= PARSED_BLOCKS_CACHE_MAX) {
    const oldest = parsedBlocksCache.keys().next().value;
    if (oldest !== undefined) parsedBlocksCache.delete(oldest);
  }
  parsedBlocksCache.set(normalized, blocks);
  return blocks;
}

/**
 * Return the exact raw Markdown source (with inline `$...$` and display `$$...$$`
 * LaTeX preserved verbatim) spanning from the first to the last covered block
 * start line, stopping right before the next top-level block.
 */
export function extractMarkdownBlocksSlice(
  source: string,
  blocks: readonly MarkdownBlock[],
  coveredLines: readonly number[]
): string {
  if (!source) return '';
  const validLines = coveredLines.filter((n) => Number.isFinite(n) && n > 0);
  if (validLines.length === 0) return '';
  const srcLines = source.replace(/\r\n/g, '\n').split('\n');
  const first = Math.min(...validLines);
  const last = Math.max(...validLines);
  if (first > srcLines.length) return '';
  let endLine = srcLines.length;
  const next = blocks.find((b) => (b.startLine ?? 0) > last);
  if (next?.startLine) endLine = next.startLine - 1;
  endLine = Math.max(Math.min(endLine, srcLines.length), Math.min(last, srcLines.length));
  return srcLines.slice(Math.max(0, first - 1), endLine).join('\n').trim();
}

function isSafeExternalHref(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/#/') ||
    trimmed.startsWith('#/')
  );
}

/** Safe book-relative markdown paths (`chapter_02.md`, `appendix_B.md#sec`) and `#anchor` links. */
export function isInternalDocHref(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  if (isSafeExternalHref(trimmed)) return false;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return false;
  if (trimmed.startsWith('/')) return false;
  const pathPart = trimmed.split('#')[0];
  if (pathPart && pathPart.split(/[\\/]/).some((seg) => seg === '..')) return false;
  return trimmed.startsWith('#') || /^[A-Za-z0-9_./-]+(#[^\s]*)?$/.test(trimmed);
}

function isSafeHref(url: string): boolean {
  return isSafeExternalHref(url) || isInternalDocHref(url);
}

/** Image sources accept external/app hrefs plus embedded data:image URIs. */
export function isSafeImageSrc(url: string): boolean {
  const trimmed = url.trim();
  return isSafeExternalHref(trimmed) || trimmed.startsWith('data:image/');
}

/** Nesting limit for inline markup parsed inside bold / italic / strike spans. */
const MAX_INLINE_DEPTH = 6;

/** Inline markdown: `code` spans, **bold**, *italic*, ~~strike~~, [links](url),
 * footnote refs `[^label]`, escaped `\$` (a literal dollar sign that never
 * opens a math span), and `$...$` / `\( ... \)` math. A `$$ ... $$` pair is
 * matched first: inline
 * `$ ... $` must never start or end on a `$` that belongs to a display fence,
 * otherwise the prose after a fence gets paired into a math span and rendered by
 * KaTeX (which collapses the spaces of the text it is fed). The content of a
 * bold / italic / strike span is parsed again, so markup nested inside formatting
 * (`**Непрерывность $f$ в точке $c$**`) keeps working. */
export interface InlineRenderOptions {
  knownRefs?: Set<string> | null;
  skipRefKey?: string | null;
  inLink?: boolean;
}

const INLINE_SPLIT_RE =
  /(!\[[^\]\n]*\]\([^)\s\n]+\)|\[\^[^\]\s]+\]|`[^`]+`|\[[^\]\n]+\]\([^)\s\n]+\)|\*\*[^*]+\*\*|~~[^~]+~~|\*[^*\n]+\*|\\\$|\$\$[^$\n]*\$\$|\$(?!\$)[^$\n]*\$(?!\$)|\\\((?:\\.|[^\n\\])*?\\\))/g;
const INLINE_IMAGE_RE = /^!\[([^\]\n]*)\]\(([^)\s\n]+)\)$/;
const INLINE_LINK_RE = /^\[([^\]\n]+)\]\(([^)\s\n]+)\)$/;
const FOOTNOTE_REF_RE = /^\[\^([^\]\s]+)\]$/;
const HAS_DIGIT_RE = /\d/;
const HAS_WHITESPACE_RE = /\s/;
const LEAD_PUNCT_RE = /([(\[{«„“‘№]+|(?:^|(?<=[\s(\[{«„“‘—–-]))["']+)$/;
const TRAIL_PUNCT_RE =
  /^(?:-[а-яА-ЯёЁa-zA-Z0-9]{1,18}[.,;:!?…)\]\}»”’"'%°‰]*|[.,;:!?…)\]\}»”’"'%°‰]+|[ \u00A0][—–](?=[ \t]|$))/;
const PLAIN_DASH_RE = /(\S)[ \t]+([—–])(?=[ \t]|$)/g;

const INLINE_CACHE_MAX = 3000;
const inlineCache = new Map<string, (string | TemplateResult)[]>();
const knownRefsIdMap = new WeakMap<Set<string>, number>();
let nextKnownRefsId = 1;

function getKnownRefsCacheId(knownRefs?: Set<string> | null): number {
  if (!knownRefs || knownRefs.size === 0) return 0;
  let id = knownRefsIdMap.get(knownRefs);
  if (id === undefined) {
    id = nextKnownRefsId++;
    knownRefsIdMap.set(knownRefs, id);
  }
  return id;
}

function bindPlainDashes(text: string): string {
  if (!text || (!text.includes('—') && !text.includes('–'))) return text;
  return text.replace(PLAIN_DASH_RE, '$1\u00A0$2');
}

function renderPlainWithRefs(text: string, opts?: InlineRenderOptions): string | (string | TemplateResult)[] {
  const boundText = bindPlainDashes(text);
  const known = opts?.knownRefs;
  if (!known || known.size === 0 || opts?.inLink) return boundText;
  // Every inline cross-reference requires a number (e.g. "1.2"); skip plain fragments without digits.
  if (boundText.length < 6 || !HAS_DIGIT_RE.test(boundText)) return boundText;
  const hits = findInlineRefs(boundText).filter((h) => h.key !== opts?.skipRefKey && known.has(h.key));
  if (hits.length === 0) return boundText;

  const out: (string | TemplateResult)[] = [];
  let cursor = 0;
  for (let i = 0; i < hits.length; i++) {
    const hit = hits[i];
    const rawPre = boundText.slice(cursor, hit.start);
    const leadMatch = LEAD_PUNCT_RE.exec(rawPre);
    const lead = leadMatch ? leadMatch[1] : '';
    const preRest = lead ? rawPre.slice(0, rawPre.length - lead.length) : rawPre;
    if (preRest) out.push(preRest);

    const nextBound = i + 1 < hits.length ? hits[i + 1].start : boundText.length;
    const rawPost = boundText.slice(hit.end, nextBound);
    const trailMatch = TRAIL_PUNCT_RE.exec(rawPost);
    const trail = trailMatch ? trailMatch[0] : '';

    const btn = html`<button type="button" class="prose-ref" data-ref="${hit.key}">${hit.text}</button>`;
    out.push(
      lead || trail
        ? html`<span class="prose-nowrap">${lead}${btn}${trail}</span>`
        : btn
    );
    cursor = hit.end + trail.length;
  }
  if (cursor < boundText.length) out.push(boundText.slice(cursor));
  return out;
}

function inlineTokenCanBindPunct(part: string): boolean {
  if (
    (part.startsWith('$') && part.endsWith('$') && part.length >= 3) ||
    (part.startsWith('\\(') && part.endsWith('\\)') && part.length >= 4)
  ) {
    return true;
  }
  if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
    return !HAS_WHITESPACE_RE.test(part.slice(1, -1));
  }
  if (
    (part.startsWith('**') && part.endsWith('**') && part.length >= 4) ||
    (part.startsWith('~~') && part.endsWith('~~') && part.length >= 4)
  ) {
    return !HAS_WHITESPACE_RE.test(part.slice(2, -2));
  }
  if (part.startsWith('*') && part.endsWith('*') && part.length >= 3) {
    return !HAS_WHITESPACE_RE.test(part.slice(1, -1));
  }
  if (FOOTNOTE_REF_RE.test(part)) {
    return true;
  }
  const linkMatch = INLINE_LINK_RE.exec(part);
  if (linkMatch) {
    return !HAS_WHITESPACE_RE.test(linkMatch[1]);
  }
  return false;
}

export function renderInlineMarkdown(
  text: string,
  depth = 0,
  opts?: InlineRenderOptions
): (string | TemplateResult)[] {
  if (!text) return [''];

  const canCache = depth === 0 && !opts?.inLink;
  let cacheKey = '';
  if (canCache) {
    const refsId = getKnownRefsCacheId(opts?.knownRefs);
    cacheKey = `${refsId}\0${opts?.skipRefKey ?? ''}\0${text}`;
    const cached = inlineCache.get(cacheKey);
    if (cached !== undefined) {
      if (inlineCache.size > INLINE_CACHE_MAX / 2) {
        inlineCache.delete(cacheKey);
        inlineCache.set(cacheKey, cached);
      }
      return cached;
    }
  }

  const tokens = text.split(INLINE_SPLIT_RE);
  const tokenLeads = new Array<string>(tokens.length).fill('');
  const tokenTrails = new Array<string>(tokens.length).fill('');

  for (let i = 1; i < tokens.length; i += 2) {
    const part = tokens[i];
    if (!part || !inlineTokenCanBindPunct(part)) continue;

    const prev = tokens[i - 1] || '';
    if (prev) {
      const leadMatch = LEAD_PUNCT_RE.exec(prev);
      if (leadMatch) {
        tokenLeads[i] = leadMatch[1];
        tokens[i - 1] = prev.slice(0, prev.length - leadMatch[1].length);
      }
    }

    const next = tokens[i + 1] || '';
    if (next) {
      const trailMatch = TRAIL_PUNCT_RE.exec(next);
      if (trailMatch) {
        tokenTrails[i] = trailMatch[0];
        tokens[i + 1] = next.slice(trailMatch[0].length);
      }
    }
  }

  const nested = (inner: string, nextOpts?: InlineRenderOptions) =>
    depth < MAX_INLINE_DEPTH ? renderInlineMarkdown(inner, depth + 1, nextOpts ?? opts) : [inner];

  const result: (string | TemplateResult)[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const part = tokens[i];
    if (!part) continue;

    if (i % 2 === 0) {
      const withRefs = renderPlainWithRefs(part, opts);
      if (Array.isArray(withRefs)) result.push(...withRefs);
      else if (withRefs) result.push(withRefs);
      continue;
    }

    const lead = tokenLeads[i];
    const trail = tokenTrails[i];
    const wrapEdge = (tpl: TemplateResult) =>
      lead || trail ? html`<span class="prose-nowrap">${lead}${tpl}${trail}</span>` : tpl;

    const imageMatch = INLINE_IMAGE_RE.exec(part);
    if (imageMatch) {
      const [, alt, src] = imageMatch;
      if (isSafeImageSrc(src)) {
        result.push(html`<img class="prose-img" src="${src.trim()}" alt="${alt}" loading="lazy" />`);
      } else if (alt) {
        result.push(alt);
      }
      continue;
    }
    const fnRefMatch = FOOTNOTE_REF_RE.exec(part);
    if (fnRefMatch) {
      const label = fnRefMatch[1];
      result.push(
        wrapEdge(
          html`<sup class="footnote-ref" id="fnref-${label}"
            ><a href="#fn-${label}">${label}</a></sup
          >`
        )
      );
      continue;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      result.push(wrapEdge(html`<code>${part.slice(1, -1)}</code>`));
      continue;
    }
    // an escaped dollar `\$` is literal text: it never opens or closes a
    // math span, so currency amounts ("5\$ до 10\$") survive KaTeX
    if (part === '\\$') {
      result.push('$');
      continue;
    }
    const linkMatch = INLINE_LINK_RE.exec(part);
    if (linkMatch) {
      const [, label, rawHref] = linkMatch;
      const href = rawHref.trim();
      const linkOpts = opts ? { ...opts, inLink: true } : { inLink: true };
      if (isInternalDocHref(href)) {
        result.push(
          wrapEdge(
            html`<a
              class="prose-link is-internal"
              href="${href}"
              data-internal-href="${href}"
              >${nested(label, linkOpts)}</a
            >`
          )
        );
      } else if (isSafeHref(href)) {
        const isExternal = href.startsWith('http://') || href.startsWith('https://');
        result.push(
          wrapEdge(
            html`<a
              class="prose-link"
              href="${href}"
              target="${isExternal ? '_blank' : '_self'}"
              rel="${isExternal ? 'noopener noreferrer' : ''}"
              >${nested(label, linkOpts)}</a
            >`
          )
        );
      } else if (label) {
        result.push(label);
      }
      continue;
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      result.push(wrapEdge(html`<strong>${nested(part.slice(2, -2))}</strong>`));
      continue;
    }
    if (part.startsWith('~~') && part.endsWith('~~') && part.length >= 4) {
      result.push(wrapEdge(html`<del>${nested(part.slice(2, -2))}</del>`));
      continue;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 3) {
      result.push(wrapEdge(html`<em>${nested(part.slice(1, -1))}</em>`));
      continue;
    }
    if (part.startsWith('$$') && part.endsWith('$$') && part.length >= 5) {
      result.push(renderMath(part.slice(2, -2), true));
      continue;
    }
    if (part.startsWith('$') && part.endsWith('$') && part.length >= 3) {
      const mathNodes = renderMathWithPunct(part.slice(1, -1), lead, trail);
      if (Array.isArray(mathNodes)) result.push(...mathNodes);
      else result.push(mathNodes);
      continue;
    }
    if (part.startsWith('\\(') && part.endsWith('\\)') && part.length >= 4) {
      const mathNodes = renderMathWithPunct(part.slice(2, -2), lead, trail);
      if (Array.isArray(mathNodes)) result.push(...mathNodes);
      else result.push(mathNodes);
      continue;
    }
    const withRefs = renderPlainWithRefs(part, opts);
    if (Array.isArray(withRefs)) result.push(...withRefs);
    else if (withRefs) result.push(withRefs);
  }

  if (canCache) {
    if (inlineCache.size >= INLINE_CACHE_MAX) {
      const oldest = inlineCache.keys().next().value;
      if (oldest !== undefined) inlineCache.delete(oldest);
    }
    inlineCache.set(cacheKey, result);
  }
  return result;
}
