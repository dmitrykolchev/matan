import { html, TemplateResult } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { renderToString } from 'katex';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfm } from 'micromark-extension-gfm';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import type {
  Blockquote,
  Code,
  Content,
  Definition,
  FootnoteDefinition,
  Heading,
  Html,
  Image,
  ImageReference,
  Link,
  LinkReference,
  List,
  ListItem,
  Paragraph,
  PhrasingContent,
  Root,
  Table,
  TableCell,
} from 'mdast';
import { findInlineRefs } from '../../domain/book-tools';
import { parseMermaidDiagram, type MermaidParseResult } from '../../domain/mermaid';
import {
  latexMath,
  latexMathFromMarkdown,
  preprocessTablePipes,
  restoreTablePipes,
  type InlineMathNode,
  type MathFlowNode,
} from './markdown-extensions';

export interface MarkdownCell {
  text: string;
  align: 'left' | 'center' | 'right';
  /** Pre-parsed phrasing AST nodes from the document parser. */
  inline?: PhrasingContent[];
}

export interface MarkdownListItem {
  text: string;
  checked?: boolean;
  line?: number;
  /** Nesting depth (0 = top level). */
  level?: number;
  /** Numbered marker (`1.` / `1)`) for this item. */
  ordered?: boolean;
  /** The literal number of an ordered item (`3.` → 3). */
  num?: number;
  /** Pre-parsed phrasing AST nodes for the item's primary paragraph. */
  inline?: PhrasingContent[];
  /** Additional GFM blocks inside this item (extra paragraphs, code, math, quotes, tables). */
  extraBlocks?: MarkdownBlock[];
}

export interface MarkdownBlock {
  type:
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'p'
    | 'quote'
    | 'ul'
    | 'ol'
    | 'checklist'
    | 'code'
    | 'mermaid'
    | 'table'
    | 'math'
    | 'hr'
    | 'image'
    | 'footnote';
  /** 1-based source line where this block starts. */
  startLine?: number;
  /** 1-based source line where this block ends (inclusive). */
  endLine?: number;
  /** A blank source line separates this block from the previous one: statement
      callouts (definitions, theorems) span every block up to the first blank line. */
  blankBefore?: boolean;
  text?: string;
  lang?: string;
  /** Parsed Mermaid diagram layout & diagnostics when `type === 'mermaid'`. */
  mermaid?: MermaidParseResult;
  // image block: alt text (figcaption), text carries the src, title carries optional title
  alt?: string;
  title?: string;
  items?: MarkdownListItem[];
  header?: MarkdownCell[];
  rows?: MarkdownCell[][];
  /** Nested blocks of a blockquote or footnote definition. */
  blocks?: MarkdownBlock[];
  /** Footnote definition (`[^label]: …`): original label text for `#fn-...` / `#fnref-...`. */
  label?: string;
  /** Pre-parsed phrasing AST nodes for headings and paragraphs. */
  inline?: PhrasingContent[];
}

export interface MarkdownLinkDefinition {
  url: string;
  title?: string;
}

export type MarkdownLinkDefinitions = Map<string, MarkdownLinkDefinition>;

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

/** Normalize a reference identifier according to CommonMark (case-insensitive, collapsed whitespace). */
function normalizeRefId(id: string): string {
  return id.trim().replace(/\s+/g, ' ').toLowerCase();
}

function normalizeNewlines(raw: string): string {
  return (raw || '').replace(/\r\n?/g, '\n');
}

function parseMdast(normalizedSource: string): Root {
  const masked = preprocessTablePipes(normalizedSource);
  return fromMarkdown(masked.text, {
    extensions: [gfm({ singleTilde: false }), latexMath()],
    mdastExtensions: [gfmFromMarkdown(), latexMathFromMarkdown()],
  });
}

// ---------------------------------------------------------------------------
// KaTeX math rendering (cached, offline, punctuation-gluing)
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// AST -> MarkdownBlock adapter (preserves all existing contracts + positions)
// ---------------------------------------------------------------------------

function rawNodeSlice(source: string, node: { position?: { start: { offset?: number }; end: { offset?: number } } }): string {
  const start = node.position?.start.offset;
  const end = node.position?.end.offset;
  if (typeof start !== 'number' || typeof end !== 'number') return '';
  return source.slice(start, end);
}

/**
 * Restore any table-pipe sentinels inside a parsed phrasing/block AST node
 * subtree so rendering never leaks `\uE000`.
 */
function restoreAstPipes<T>(node: T): T {
  if (!node || typeof node !== 'object') return node;
  const rec = node as Record<string, unknown>;
  if (typeof rec.value === 'string' && rec.value.includes('\uE000')) {
    rec.value = restoreTablePipes(rec.value);
  }
  if (typeof rec.url === 'string' && rec.url.includes('\uE000')) {
    rec.url = restoreTablePipes(rec.url);
  }
  if (typeof rec.alt === 'string' && rec.alt.includes('\uE000')) {
    rec.alt = restoreTablePipes(rec.alt);
  }
  if (typeof rec.title === 'string' && rec.title.includes('\uE000')) {
    rec.title = restoreTablePipes(rec.title);
  }
  if (Array.isArray(rec.children)) {
    for (const child of rec.children) restoreAstPipes(child);
  }
  return node;
}

/** Strip container prefixes (`> `, footnote indent) from a multi-line raw paragraph slice and join lines with spaces. */
function cleanParagraphText(raw: string, quoteDepth: number): string {
  const lines = raw.split('\n').map((line) => {
    let s = line;
    for (let d = 0; d < quoteDepth; d += 1) {
      s = s.replace(/^\s{0,3}>\s?/, '');
    }
    return s.trim();
  });
  return restoreTablePipes(lines.filter((l) => l.length > 0).join(' '));
}

function headingContentText(source: string, node: Heading, quoteDepth: number): string {
  if (node.children.length > 0) {
    const first = node.children[0].position?.start.offset;
    const last = node.children[node.children.length - 1].position?.end.offset;
    if (typeof first === 'number' && typeof last === 'number') {
      return cleanParagraphText(source.slice(first, last), quoteDepth);
    }
  }
  return cleanParagraphText(rawNodeSlice(source, node).replace(/^#{1,6}\s*/, '').replace(/\s+#+\s*$/, ''), quoteDepth);
}

function collectLinkDefinitions(root: Root): MarkdownLinkDefinitions {
  const defs: MarkdownLinkDefinitions = new Map();
  const walk = (node: unknown) => {
    if (!node || typeof node !== 'object') return;
    const rec = node as { type?: string; children?: unknown[] };
    if (rec.type === 'definition') {
      const def = node as Definition;
      const key = normalizeRefId(def.identifier);
      if (key && !defs.has(key)) {
        defs.set(key, {
          url: restoreTablePipes(def.url || ''),
          title: def.title ? restoreTablePipes(def.title) : undefined,
        });
      }
      return;
    }
    if (Array.isArray(rec.children)) {
      for (const child of rec.children) walk(child);
    }
  };
  walk(root);
  return defs;
}

function isStandaloneImageParagraph(
  node: Paragraph,
  defs: MarkdownLinkDefinitions
): { url: string; alt: string; title?: string } | null {
  if (node.children.length !== 1) return null;
  const only = node.children[0];
  if (only.type === 'image') {
    const img = only as Image;
    return {
      url: restoreTablePipes(img.url || ''),
      alt: restoreTablePipes(img.alt || ''),
      title: img.title ? restoreTablePipes(img.title) : undefined,
    };
  }
  if (only.type === 'imageReference') {
    const ref = only as ImageReference;
    const def = defs.get(normalizeRefId(ref.identifier));
    if (!def) return null;
    return {
      url: def.url,
      alt: restoreTablePipes(ref.alt || ''),
      title: def.title,
    };
  }
  return null;
}

function flattenListNode(
  listNode: List,
  level: number,
  source: string,
  defs: MarkdownLinkDefinitions,
  quoteDepth: number,
  out: MarkdownListItem[]
): void {
  const isOrdered = Boolean(listNode.ordered);
  let nextNum = typeof listNode.start === 'number' ? listNode.start : 1;

  for (const child of listNode.children) {
    if (child.type !== 'listItem') continue;
    const li = child as ListItem;
    const line = li.position?.start.line ? li.position.start.line - 1 : undefined;
    const checked = typeof li.checked === 'boolean' ? li.checked : undefined;
    const itemNum = isOrdered ? nextNum++ : undefined;

    let text = '';
    let inline: PhrasingContent[] | undefined;
    const extraBlocks: MarkdownBlock[] = [];
    const nestedLists: List[] = [];
    let consumedPrimary = false;

    for (let cIdx = 0; cIdx < li.children.length; cIdx += 1) {
      const sub = li.children[cIdx];
      if (!consumedPrimary && sub.type === 'paragraph') {
        const para = sub as Paragraph;
        text = cleanParagraphText(rawNodeSlice(source, para), quoteDepth);
        inline = restoreAstPipes(para.children.slice());
        consumedPrimary = true;
        continue;
      }
      if (sub.type === 'list' && extraBlocks.length === 0) {
        nestedLists.push(sub as List);
        consumedPrimary = true;
        continue;
      }
      consumedPrimary = true;
      const converted = convertBlockNode(sub, source, defs, quoteDepth, cIdx === 0);
      if (converted) extraBlocks.push(converted);
    }

    const item: MarkdownListItem = {
      text,
      checked,
      line,
      level,
      ordered: isOrdered,
      num: itemNum,
      inline,
      extraBlocks: extraBlocks.length > 0 ? extraBlocks : undefined,
    };
    out.push(item);

    for (const nested of nestedLists) {
      flattenListNode(nested, level + 1, source, defs, quoteDepth, out);
    }
  }
}

function tableCellText(cell: TableCell, source: string): string {
  if (cell.children.length === 0) return '';
  const first = cell.children[0].position?.start.offset;
  const last = cell.children[cell.children.length - 1].position?.end.offset;
  if (typeof first === 'number' && typeof last === 'number') {
    return restoreTablePipes(source.slice(first, last).trim());
  }
  return '';
}

function convertBlockNode(
  node: Content | MathFlowNode,
  source: string,
  defs: MarkdownLinkDefinitions,
  quoteDepth: number,
  blankBefore: boolean
): MarkdownBlock | null {
  const startLine = node.position?.start.line;
  const endLine = node.position?.end.line ?? startLine;

  const withEndLine = (block: MarkdownBlock | null): MarkdownBlock | null => {
    if (!block) return null;
    if (block.endLine === undefined && endLine !== undefined) {
      block.endLine = endLine;
    }
    return block;
  };

  switch (node.type) {
    case 'definition':
      // Reference link definitions are collected document-wide and do not render visually.
      return null;

    case 'heading': {
      const h = node as Heading;
      const depth = Math.min(6, Math.max(1, h.depth));
      return withEndLine({
        type: `h${depth}` as MarkdownBlock['type'],
        text: headingContentText(source, h, quoteDepth),
        inline: restoreAstPipes(h.children.slice()),
        startLine,
        blankBefore,
      });
    }

    case 'thematicBreak':
      return withEndLine({ type: 'hr', startLine, blankBefore });

    case 'code': {
      const c = node as Code;
      const lang = (c.lang || '').trim();
      const body = restoreTablePipes(c.value || '');
      // ```latex fences are display math, exactly like $$ blocks
      if (lang.trim().toLowerCase() === 'latex') {
        return withEndLine({ type: 'math', text: restoreTablePipes(c.value || ''), startLine, blankBefore });
      }
      let extBlock: MarkdownBlock | null = null;
      for (const ext of fenceExtensions) {
        if (ext.match(lang, body)) {
          extBlock = ext.parse({ lang, text: body, startLine: startLine ?? 1 });
          if (extBlock) break;
        }
      }
      if (extBlock) {
        extBlock.blankBefore = blankBefore;
        return withEndLine(extBlock);
      }
      return withEndLine({ type: 'code', lang, text: body, startLine, blankBefore });
    }

    case 'math': {
      const m = node as unknown as MathFlowNode;
      return withEndLine({
        type: 'math',
        text: restoreTablePipes(m.value || ''),
        startLine,
        blankBefore,
      });
    }

    case 'paragraph': {
      const p = node as Paragraph;
      const standaloneImg = isStandaloneImageParagraph(p, defs);
      if (standaloneImg) {
        return withEndLine({
          type: 'image',
          text: standaloneImg.url,
          alt: standaloneImg.alt,
          title: standaloneImg.title,
          startLine,
          blankBefore,
        });
      }
      return withEndLine({
        type: 'p',
        text: cleanParagraphText(rawNodeSlice(source, p), quoteDepth),
        inline: restoreAstPipes(p.children.slice()),
        startLine,
        blankBefore,
      });
    }

    case 'blockquote': {
      const bq = node as Blockquote;
      const innerBlocks = convertBlockList(bq.children, source, defs, quoteDepth + 1, true);
      while (
        innerBlocks.length &&
        innerBlocks[innerBlocks.length - 1].type === 'p' &&
        !innerBlocks[innerBlocks.length - 1].text
      ) {
        innerBlocks.pop();
      }
      if (innerBlocks.length === 0) return null;
      const summary = innerBlocks
        .map((b) => b.text || '')
        .filter((s) => s.length > 0)
        .join(' ');
      return withEndLine({
        type: 'quote',
        text: summary,
        blocks: innerBlocks,
        startLine,
        blankBefore,
      });
    }

    case 'list': {
      const list = node as List;
      const items: MarkdownListItem[] = [];
      flattenListNode(list, 0, source, defs, quoteDepth, items);
      const hasTask = items.some((it) => it.level === 0 && it.checked !== undefined);
      const type: MarkdownBlock['type'] = hasTask ? 'checklist' : list.ordered ? 'ol' : 'ul';
      return withEndLine({
        type,
        items,
        startLine,
        blankBefore,
      });
    }

    case 'table': {
      const tbl = node as Table;
      const colCount = tbl.children[0]?.children.length ?? 0;
      const aligns: MarkdownCell['align'][] = [];
      for (let i = 0; i < colCount; i += 1) {
        const a = tbl.align?.[i];
        aligns.push(a === 'center' ? 'center' : a === 'right' ? 'right' : 'left');
      }
      const headerRow = tbl.children[0];
      const header: MarkdownCell[] = headerRow
        ? headerRow.children.map((cell, cIdx) => ({
            text: tableCellText(cell, source),
            align: aligns[cIdx] || 'left',
            inline: restoreAstPipes(cell.children.slice()),
          }))
        : [];
      const rows: MarkdownCell[][] = tbl.children.slice(1).map((row) => {
        const cells: MarkdownCell[] = [];
        for (let cIdx = 0; cIdx < colCount; cIdx += 1) {
          const cell = row.children[cIdx];
          if (cell) {
            cells.push({
              text: tableCellText(cell, source),
              align: aligns[cIdx] || 'left',
              inline: restoreAstPipes(cell.children.slice()),
            });
          } else {
            cells.push({ text: '', align: aligns[cIdx] || 'left', inline: [] });
          }
        }
        return cells;
      });
      return withEndLine({ type: 'table', header, rows, startLine, blankBefore });
    }

    case 'footnoteDefinition': {
      const fn = node as FootnoteDefinition;
      const innerBlocks = convertBlockList(fn.children, source, defs, quoteDepth, false);
      return withEndLine({
        type: 'footnote',
        label: restoreTablePipes(fn.label || fn.identifier || ''),
        blocks: innerBlocks,
        startLine,
        blankBefore,
      });
    }

    case 'html': {
      const rawHtml = (node as Html).value || '';
      const trimmed = rawHtml.trim();
      // Preserve `<br>` / `<br/>` / `<br />` block lines as empty spacer paragraph;
      // all other raw HTML blocks stay safely escaped as literal paragraph text.
      if (/^<br\s*\/?>$/i.test(trimmed)) {
        return withEndLine({ type: 'p', text: '', startLine, blankBefore });
      }
      return withEndLine({
        type: 'p',
        text: trimmed,
        inline: [{ type: 'text', value: trimmed }],
        startLine,
        blankBefore,
      });
    }

    default:
      return null;
  }
}

function convertBlockList(
  nodes: readonly (Content | MathFlowNode)[],
  source: string,
  defs: MarkdownLinkDefinitions,
  quoteDepth: number,
  inQuote: boolean
): MarkdownBlock[] {
  const out: MarkdownBlock[] = [];
  let prevEndLine: number | null = null;
  let pendingBlank = !inQuote;

  for (const node of nodes) {
    if (node.type === 'definition') {
      continue;
    }
    const startLine = node.position?.start.line ?? null;
    const endLine = node.position?.end.line ?? startLine;

    const hasBlankGap = prevEndLine !== null && startLine !== null && startLine > prevEndLine + 1;
    if (hasBlankGap && prevEndLine !== null) {
      pendingBlank = true;
      // Preserve empty `>` separator lines inside blockquotes identically to prior renderer
      if (inQuote && out.length > 0) {
        const last = out[out.length - 1];
        if (last.type !== 'p' || last.text) {
          out.push({ type: 'p', text: '', startLine: prevEndLine + 1, blankBefore: true });
          pendingBlank = false;
        }
      }
    }

    const block = convertBlockNode(node, source, defs, quoteDepth, pendingBlank);
    if (block) {
      out.push(block);
      pendingBlank = false;
    }
    if (endLine !== null) {
      prevEndLine = endLine;
    }
  }

  return out;
}

const PARSED_BLOCKS_CACHE_MAX = 12;
const parsedBlocksCache = new Map<string, MarkdownBlock[]>();
const blocksDefinitionsMap = new WeakMap<readonly MarkdownBlock[], MarkdownLinkDefinitions>();

/** Retrieve the document-wide reference-link definitions associated with a parsed block array. */
export function getParsedLinkDefinitions(blocks: readonly MarkdownBlock[]): MarkdownLinkDefinitions | undefined {
  return blocksDefinitionsMap.get(blocks);
}

/**
 * Parse raw markdown into top-level blocks using micromark + mdast + GFM + LaTeX math
 * (memoized across callers).
 */
export function parseMarkdownBlocks(raw: string): MarkdownBlock[] {
  const normalized = normalizeNewlines(raw);
  const cached = parsedBlocksCache.get(normalized);
  if (cached !== undefined) {
    parsedBlocksCache.delete(normalized);
    parsedBlocksCache.set(normalized, cached);
    return cached;
  }
  const tree = parseMdast(normalized);
  const defs = collectLinkDefinitions(tree);
  const blocks = convertBlockList(tree.children as (Content | MathFlowNode)[], normalized, defs, 0, false);
  blocksDefinitionsMap.set(blocks, defs);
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
  const srcLines = normalizeNewlines(source).split('\n');
  const first = Math.min(...validLines);
  const last = Math.max(...validLines);
  if (first > srcLines.length) return '';
  let endLine = srcLines.length;
  const next = blocks.find((b) => (b.startLine ?? 0) > last);
  if (next?.startLine) endLine = next.startLine - 1;
  endLine = Math.max(Math.min(endLine, srcLines.length), Math.min(last, srcLines.length));
  return srcLines.slice(Math.max(0, first - 1), endLine).join('\n').trim();
}

// ---------------------------------------------------------------------------
// URL & HTML security policy (strictly unchanged)
// ---------------------------------------------------------------------------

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

/** Image sources accept external/app hrefs plus embedded data:image/audio/video URIs. */
export function isSafeImageSrc(url: string): boolean {
  const trimmed = url.trim();
  return (
    isSafeExternalHref(trimmed) ||
    // the app's own library image endpoint: the browser preview of a library
    // file resolves its relative images to same-origin raw URLs
    trimmed.startsWith('/api/lib/raw') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('data:audio/') ||
    trimmed.startsWith('data:video/')
  );
}

const AUDIO_SRC_EXTS = new Set(['mp3', 'wav', 'ogg', 'oga', 'm4a', 'aac', 'flac', 'opus']);
const VIDEO_SRC_EXTS = new Set(['mp4', 'm4v', 'webm', 'mov', 'ogv']);

export type MediaKind = 'audio' | 'video';

/** Media type of an image-style src: data: media URLs (books resolve media to
 * data URLs, where the extension is gone) and known audio/video extensions. */
export function mediaKindForSrc(url: string): MediaKind | null {
  const trimmed = url.trim();
  if (trimmed.startsWith('data:audio/')) return 'audio';
  if (trimmed.startsWith('data:video/')) return 'video';
  const ext = trimmed.split(/[?#]/)[0].split('.').pop()?.toLowerCase() ?? '';
  if (AUDIO_SRC_EXTS.has(ext)) return 'audio';
  if (VIDEO_SRC_EXTS.has(ext)) return 'video';
  return null;
}

// ---------------------------------------------------------------------------
// Safe inline HTML subset (`<br>`, `<sup>`, `<sub>`, `<kbd>`) — no unsafeHTML
// ---------------------------------------------------------------------------

type SafeHtmlTag = 'sup' | 'sub' | 'kbd';
type SafeBrNode = { type: 'safeBr' };
type SafeHtmlElementNode = { type: 'safeHtmlEl'; tag: SafeHtmlTag; children: InlineAstNode[] };
type InlineAstNode = PhrasingContent | InlineMathNode | SafeBrNode | SafeHtmlElementNode;

const SAFE_BR_RE = /^<br\s*\/?>$/i;
const SAFE_OPEN_TAG_RE = /^<(sup|sub|kbd)(?:\s[^<>]*)?>$/i;
const SAFE_CLOSE_TAG_RE = /^<\/(sup|sub|kbd)\s*>$/i;

function groupSafeInlineHtml(nodes: readonly (PhrasingContent | InlineMathNode)[]): InlineAstNode[] {
  const root: InlineAstNode[] = [];
  const stack: { tag: SafeHtmlTag; children: InlineAstNode[]; rawOpen: string; parent: InlineAstNode[] }[] = [];

  const currentList = () => (stack.length > 0 ? stack[stack.length - 1].children : root);

  for (const node of nodes) {
    if (node.type === 'html') {
      const raw = (node as Html).value || '';
      const trimmed = raw.trim();
      if (SAFE_BR_RE.test(trimmed)) {
        currentList().push({ type: 'safeBr' });
        continue;
      }
      const openMatch = SAFE_OPEN_TAG_RE.exec(trimmed);
      if (openMatch) {
        const tag = openMatch[1].toLowerCase() as SafeHtmlTag;
        stack.push({ tag, children: [], rawOpen: raw, parent: currentList() });
        continue;
      }
      const closeMatch = SAFE_CLOSE_TAG_RE.exec(trimmed);
      if (closeMatch) {
        const closeTag = closeMatch[1].toLowerCase() as SafeHtmlTag;
        const matchIdx = stack.map((s) => s.tag).lastIndexOf(closeTag);
        if (matchIdx >= 0) {
          // Unwind any unclosed inner safe tags as literal text first
          while (stack.length - 1 > matchIdx) {
            const unclosed = stack.pop()!;
            unclosed.parent.push({ type: 'text', value: unclosed.rawOpen });
            unclosed.parent.push(...unclosed.children);
          }
          const matched = stack.pop()!;
          matched.parent.push({ type: 'safeHtmlEl', tag: matched.tag, children: matched.children });
          continue;
        }
      }
      // Disallowed or unmatched HTML tag stays escaped literal text
      currentList().push({ type: 'text', value: raw });
      continue;
    }

    currentList().push(node);
  }

  // Unwind any remaining unclosed safe tags as literal text
  while (stack.length > 0) {
    const unclosed = stack.pop()!;
    unclosed.parent.push({ type: 'text', value: unclosed.rawOpen });
    unclosed.parent.push(...unclosed.children);
  }

  return root;
}

// ---------------------------------------------------------------------------
// Inline AST renderer (preserves KaTeX punctuation gluing, cross-refs, dashes)
// ---------------------------------------------------------------------------

const MAX_INLINE_DEPTH = 12;

export interface InlineRenderOptions {
  knownRefs?: Set<string> | null;
  skipRefKey?: string | null;
  inLink?: boolean;
  /** Document-level reference link definitions (`[id]: url`). */
  definitions?: MarkdownLinkDefinitions | null;
  /** Optional pre-parsed mdast phrasing AST nodes (avoids re-parsing). */
  inlineNodes?: PhrasingContent[] | null;
}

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

const STANDALONE_FOOTNOTE_REF_RE = /\[\^([^\]\s]+)\]/g;

function renderPlainWithFootnoteRefs(text: string, opts?: InlineRenderOptions): string | (string | TemplateResult)[] {
  if (!text.includes('[^')) return renderPlainWithRefs(text, opts);
  const out: (string | TemplateResult)[] = [];
  let cursor = 0;
  STANDALONE_FOOTNOTE_REF_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = STANDALONE_FOOTNOTE_REF_RE.exec(text)) !== null) {
    const start = match.index;
    const end = start + match[0].length;
    const label = match[1];
    const rawPre = text.slice(cursor, start);
    const leadMatch = LEAD_PUNCT_RE.exec(rawPre);
    const lead = leadMatch ? leadMatch[1] : '';
    const preRest = lead ? rawPre.slice(0, rawPre.length - lead.length) : rawPre;
    if (preRest) {
      const prev = renderPlainWithRefs(preRest, opts);
      if (Array.isArray(prev)) out.push(...prev);
      else if (prev) out.push(prev);
    }
    const rawPost = text.slice(end);
    const trailMatch = TRAIL_PUNCT_RE.exec(rawPost);
    const trail = trailMatch ? trailMatch[0] : '';
    const sup = html`<sup class="footnote-ref" id="fnref-${label}"
      ><a href="#fn-${label}">${label}</a></sup
    >`;
    out.push(lead || trail ? html`<span class="prose-nowrap">${lead}${sup}${trail}</span>` : sup);
    cursor = end + trail.length;
    STANDALONE_FOOTNOTE_REF_RE.lastIndex = cursor;
  }
  if (cursor < text.length) {
    const tail = renderPlainWithRefs(text.slice(cursor), opts);
    if (Array.isArray(tail)) out.push(...tail);
    else if (tail) out.push(tail);
  }
  return out.length > 0 ? out : renderPlainWithRefs(text, opts);
}

function renderPlainWithRefs(text: string, opts?: InlineRenderOptions): string | (string | TemplateResult)[] {
  const boundText = bindPlainDashes(text);
  const known = opts?.knownRefs;
  if (!known || known.size === 0 || opts?.inLink) return boundText;
  if (boundText.length < 6 || !HAS_DIGIT_RE.test(boundText)) return boundText;
  const hits = findInlineRefs(boundText).filter((h) => h.key !== opts?.skipRefKey && known.has(h.key));
  if (hits.length === 0) return boundText;

  const out: (string | TemplateResult)[] = [];
  let cursor = 0;
  for (let i = 0; i < hits.length; i += 1) {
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
      lead || trail ? html`<span class="prose-nowrap">${lead}${btn}${trail}</span>` : btn
    );
    cursor = hit.end + trail.length;
  }
  if (cursor < boundText.length) out.push(boundText.slice(cursor));
  return out;
}

function plainTextFromNodes(nodes: readonly PhrasingContent[]): string {
  let out = '';
  for (const n of nodes) {
    if ('value' in n && typeof n.value === 'string') out += n.value;
    else if ('children' in n && Array.isArray(n.children)) out += plainTextFromNodes(n.children as PhrasingContent[]);
  }
  return out;
}

function nodeCanBindPunct(node: InlineAstNode): boolean {
  switch (node.type) {
    case 'inlineMath':
      return !(node as InlineMathNode).display;
    case 'footnoteReference':
      return true;
    case 'inlineCode':
      return !HAS_WHITESPACE_RE.test(node.value || '');
    case 'strong':
    case 'emphasis':
    case 'delete':
      return !HAS_WHITESPACE_RE.test(plainTextFromNodes(node.children));
    case 'link':
    case 'linkReference':
      return !HAS_WHITESPACE_RE.test(plainTextFromNodes(node.children));
    default:
      return false;
  }
}

function renderLinkHref(
  href: string,
  title: string | undefined,
  children: PhrasingContent[],
  depth: number,
  opts?: InlineRenderOptions
): TemplateResult | (string | TemplateResult)[] {
  const trimmed = href.trim();
  const linkOpts: InlineRenderOptions = opts
    ? { ...opts, inLink: true, inlineNodes: null }
    : { inLink: true };
  const labelNodes = renderAstInlineNodes(children, depth + 1, linkOpts);
  const titleAttr = title || undefined;

  if (isInternalDocHref(trimmed)) {
    return html`<a
      class="prose-link is-internal"
      href="${trimmed}"
      data-internal-href="${trimmed}"
      title="${titleAttr ?? ''}"
      >${labelNodes}</a
    >`;
  }
  if (isSafeHref(trimmed)) {
    const isExternal = trimmed.startsWith('http://') || trimmed.startsWith('https://');
    return html`<a
      class="prose-link"
      href="${trimmed}"
      title="${titleAttr ?? ''}"
      target="${isExternal ? '_blank' : '_self'}"
      rel="${isExternal ? 'noopener noreferrer' : ''}"
      >${labelNodes}</a
    >`;
  }
  // Blocked schemes (e.g. javascript:, mailto:) render as literal text
  return labelNodes;
}

function renderAstInlineNodes(
  rawNodes: readonly (PhrasingContent | InlineMathNode)[],
  depth: number,
  opts?: InlineRenderOptions
): (string | TemplateResult)[] {
  if (!rawNodes || rawNodes.length === 0) return [''];
  if (depth > MAX_INLINE_DEPTH) {
    return [plainTextFromNodes(rawNodes as PhrasingContent[])];
  }

  const nodes = groupSafeInlineHtml(rawNodes);
  // Pre-slice leading/trailing punctuation off adjacent plain text nodes so formulas,
  // footnote superscripts, and short inline tokens never orphan punctuation across lines.
  const textOverrides = new Map<number, string>();
  const leads = new Array<string>(nodes.length).fill('');
  const trails = new Array<string>(nodes.length).fill('');

  const getText = (idx: number): string | null => {
    if (textOverrides.has(idx)) return textOverrides.get(idx)!;
    const n = nodes[idx];
    return n && n.type === 'text' ? n.value : null;
  };

  for (let i = 0; i < nodes.length; i += 1) {
    if (!nodeCanBindPunct(nodes[i])) continue;

    if (i > 0) {
      const prev = getText(i - 1);
      if (prev) {
        const leadMatch = LEAD_PUNCT_RE.exec(prev);
        if (leadMatch) {
          leads[i] = leadMatch[1];
          textOverrides.set(i - 1, prev.slice(0, prev.length - leadMatch[1].length));
        }
      }
    }

    if (i + 1 < nodes.length) {
      const next = getText(i + 1);
      if (next) {
        const trailMatch = TRAIL_PUNCT_RE.exec(next);
        if (trailMatch) {
          trails[i] = trailMatch[0];
          textOverrides.set(i + 1, next.slice(trailMatch[0].length));
        }
      }
    }
  }

  const nested = (children: readonly (PhrasingContent | InlineMathNode)[], nextOpts?: InlineRenderOptions) =>
    depth < MAX_INLINE_DEPTH
      ? renderAstInlineNodes(children, depth + 1, nextOpts ?? opts)
      : [plainTextFromNodes(children as PhrasingContent[])];

  const defs = opts?.definitions;
  const result: (string | TemplateResult)[] = [];

  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    const lead = leads[i];
    const trail = trails[i];
    const wrapEdge = (tpl: TemplateResult | (string | TemplateResult)[]) =>
      lead || trail ? html`<span class="prose-nowrap">${lead}${tpl}${trail}</span>` : tpl;

    switch (node.type) {
      case 'text': {
        const val = textOverrides.has(i) ? textOverrides.get(i)! : node.value;
        if (!val) break;
        const withRefs = renderPlainWithFootnoteRefs(val, opts);
        if (Array.isArray(withRefs)) result.push(...withRefs);
        else if (withRefs) result.push(withRefs);
        break;
      }

      case 'break':
      case 'safeBr':
        result.push(html`<br />`);
        break;

      case 'safeHtmlEl': {
        const inner = nested(node.children as PhrasingContent[]);
        if (node.tag === 'sup') result.push(html`<sup>${inner}</sup>`);
        else if (node.tag === 'sub') result.push(html`<sub>${inner}</sub>`);
        else result.push(html`<kbd>${inner}</kbd>`);
        break;
      }

      case 'inlineCode':
        result.push(wrapEdge(html`<code>${node.value}</code>`) as TemplateResult);
        break;

      case 'strong':
        result.push(wrapEdge(html`<strong>${nested(node.children)}</strong>`) as TemplateResult);
        break;

      case 'emphasis':
        result.push(wrapEdge(html`<em>${nested(node.children)}</em>`) as TemplateResult);
        break;

      case 'delete':
        result.push(wrapEdge(html`<del>${nested(node.children)}</del>`) as TemplateResult);
        break;

      case 'inlineMath': {
        const mathNode = node as InlineMathNode;
        if (mathNode.display) {
          result.push(renderMath(mathNode.value, true));
        } else {
          const rendered = renderMathWithPunct(mathNode.value, lead, trail);
          if (Array.isArray(rendered)) result.push(...rendered);
          else result.push(rendered);
        }
        break;
      }

      case 'footnoteReference': {
        const label = node.label || node.identifier || '';
        result.push(
          wrapEdge(
            html`<sup class="footnote-ref" id="fnref-${label}"
              ><a href="#fn-${label}">${label}</a></sup
            >`
          ) as TemplateResult
        );
        break;
      }

      case 'image': {
        const img = node as Image;
        const src = (img.url || '').trim();
        if (!isSafeImageSrc(src)) {
          if (img.alt) result.push(img.alt);
          break;
        }
        const kind = mediaKindForSrc(src);
        if (kind === 'audio') {
          result.push(
            html`<audio class="prose-media" controls preload="metadata" src="${src}" title="${img.title ?? img.alt ?? ''}"></audio>` as TemplateResult
          );
        } else if (kind === 'video') {
          result.push(
            html`<video class="prose-media prose-media-video" controls preload="metadata" src="${src}" title="${img.title ?? img.alt ?? ''}"></video>` as TemplateResult
          );
        } else {
          result.push(
            html`<img class="prose-img" src="${src}" alt="${img.alt || ''}" title="${img.title ?? ''}" loading="lazy" decoding="async" />`
          );
        }
        break;
      }

      case 'imageReference': {
        const ref = node as ImageReference;
        const def = defs?.get(normalizeRefId(ref.identifier));
        if (def && isSafeImageSrc(def.url)) {
          const src = def.url.trim();
          const kind = mediaKindForSrc(src);
          if (kind === 'audio') {
            result.push(
              html`<audio class="prose-media" controls preload="metadata" src="${src}" title="${def.title ?? ref.alt ?? ''}"></audio>` as TemplateResult
            );
          } else if (kind === 'video') {
            result.push(
              html`<video class="prose-media prose-media-video" controls preload="metadata" src="${src}" title="${def.title ?? ref.alt ?? ''}"></video>` as TemplateResult
            );
          } else {
            result.push(
              html`<img class="prose-img" src="${src}" alt="${ref.alt || ''}" title="${def.title ?? ''}" loading="lazy" decoding="async" />`
            );
          }
        } else if (def && ref.alt) {
          result.push(ref.alt);
        } else {
          const label = ref.label || ref.identifier || '';
          const suffix =
            ref.referenceType === 'shortcut' ? '' : ref.referenceType === 'collapsed' ? '[]' : `[${label}]`;
          result.push(`![${ref.alt || ''}]${suffix}`);
        }
        break;
      }

      case 'link': {
        const lnk = node as Link;
        const rendered = renderLinkHref(lnk.url || '', lnk.title ?? undefined, lnk.children, depth, opts);
        const wrapped = wrapEdge(rendered);
        if (Array.isArray(wrapped)) result.push(...wrapped);
        else result.push(wrapped);
        break;
      }

      case 'linkReference': {
        const ref = node as LinkReference;
        const def = defs?.get(normalizeRefId(ref.identifier));
        if (!def) {
          // Undefined reference renders faithfully as plain bracketed text
          const label = ref.label || ref.identifier || '';
          const inner = nested(ref.children);
          result.push('[');
          result.push(...inner);
          result.push(
            ref.referenceType === 'shortcut'
              ? ']'
              : ref.referenceType === 'collapsed'
                ? '][]'
                : `][${label}]`
          );
          break;
        }
        const rendered = renderLinkHref(def.url, def.title, ref.children, depth, opts);
        const wrapped = wrapEdge(rendered);
        if (Array.isArray(wrapped)) result.push(...wrapped);
        else result.push(wrapped);
        break;
      }

      default:
        break;
    }
  }

  return result;
}

function parseInlinePhrasing(text: string): PhrasingContent[] {
  const tree = parseMdast(normalizeNewlines(text));
  if (tree.children.length === 1 && tree.children[0].type === 'paragraph') {
    return restoreAstPipes((tree.children[0] as Paragraph).children);
  }
  const out: PhrasingContent[] = [];
  for (const child of tree.children) {
    if (child.type === 'paragraph') {
      out.push(...restoreAstPipes((child as Paragraph).children));
    } else if (child.type === 'math') {
      const m = child as unknown as MathFlowNode;
      out.push({ type: 'inlineMath', value: restoreTablePipes(m.value), display: true } as unknown as PhrasingContent);
    } else {
      const raw = text.slice(child.position?.start.offset ?? 0, child.position?.end.offset ?? text.length);
      if (raw) out.push({ type: 'text', value: restoreTablePipes(raw) });
    }
  }
  return out;
}

export function renderInlineMarkdown(
  text: string,
  depth = 0,
  opts?: InlineRenderOptions
): (string | TemplateResult)[] {
  if (opts?.inlineNodes && opts.inlineNodes.length > 0) {
    return renderAstInlineNodes(opts.inlineNodes, depth, opts);
  }
  if (!text) return [''];

  const hasDefs = Boolean(opts?.definitions && opts.definitions.size > 0);
  const canCache = depth === 0 && !opts?.inLink && !hasDefs;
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

  const nodes = parseInlinePhrasing(text);
  const result = renderAstInlineNodes(nodes, depth, opts);

  if (canCache) {
    if (inlineCache.size >= INLINE_CACHE_MAX) {
      const oldest = inlineCache.keys().next().value;
      if (oldest !== undefined) inlineCache.delete(oldest);
    }
    inlineCache.set(cacheKey, result);
  }
  return result;
}
