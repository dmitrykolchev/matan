// FB2 (FictionBook 2.0) → readable Markdown for the built-in viewer converter.
// Mirrors the parser/renderer approach of scripts/fb2-to-matan.mjs (which
// exports whole book folders) but produces a single preview document: section
// headings, epigraph/poem/cite blockquotes, tables, and images as data URLs
// within bounded size limits. No dependencies — runs in browser and Node.

import { formatFileSize } from './file-types';
import { MdLines } from './md-lines';
import type { ConverterInput, ConverterOutput } from './converters';

// Per-image base64 cap, total embedded-image cap, and max embedded count:
// oversized images stay as textual notes so previews of image-heavy books do
// not blow up the work area.
const IMG_MAX_BASE64_CHARS = 400_000;
const IMG_MAX_TOTAL_CHARS = 2_000_000;
const IMG_MAX_COUNT = 24;

interface XmlNode {
  name: string;
  attrs: Record<string, string>;
  kids: Array<XmlNode | string>;
  /** 1-based source line where the element starts (0 when unknown) */
  line: number;
}

function localName(name: string): string {
  const i = name.indexOf(':');
  return i < 0 ? name : name.slice(i + 1);
}

function decodeEntities(s: string): string {
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g, (m, e: string) => {
    if (e[0] === '#') {
      const cp = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : m;
    }
    switch (e) {
      case 'amp': return '&';
      case 'lt': return '<';
      case 'gt': return '>';
      case 'quot': return '"';
      case 'apos': return "'";
      case 'nbsp': return ' ';
      default: return m;
    }
  });
}

function findTagEnd(text: string, start: number): number {
  let i = start + 1;
  let quote = '';
  while (i < text.length) {
    const c = text[i];
    if (quote) {
      if (c === quote) quote = '';
    } else if (c === '"' || c === "'") quote = c;
    else if (c === '>') return i;
    i++;
  }
  return -1;
}

// Minimal tolerant XML parser: elements, attributes, text, entities; comments,
// CDATA, PIs and doctype are skipped. Namespaces are ignored — every element
// is matched by its local name.
function parseXml(text: string): XmlNode {
  const root: XmlNode = { name: '#root', attrs: {}, kids: [], line: 0 };
  const stack: XmlNode[] = [root];
  let i = 0;
  let curLine = 1;
  const n = text.length;
  // count newlines over every consumed range so each element records the
  // source line it starts at (the scroll-sync map reads those lines)
  const bump = (from: number, to: number) => {
    let j = text.indexOf('\n', from);
    while (j >= 0 && j < to) {
      curLine++;
      j = text.indexOf('\n', j + 1);
    }
  };
  const top = () => stack[stack.length - 1];
  const pushText = (s: string) => {
    if (!s) return;
    const kids = top().kids;
    if (typeof kids[kids.length - 1] === 'string') kids[kids.length - 1] += s;
    else kids.push(s);
  };
  while (i < n) {
    const lt = text.indexOf('<', i);
    if (lt < 0) {
      bump(i, n);
      pushText(decodeEntities(text.slice(i)));
      break;
    }
    if (lt > i) {
      bump(i, lt);
      pushText(decodeEntities(text.slice(i, lt)));
    }
    const nodeLine = curLine;
    if (text.startsWith('<!--', lt)) {
      const e = text.indexOf('-->', lt);
      const stop = e < 0 ? n : e + 3;
      bump(lt, stop);
      i = stop;
      continue;
    }
    if (text.startsWith('<![CDATA[', lt)) {
      const e = text.indexOf(']]>', lt);
      const stop = e < 0 ? n : e + 3;
      bump(lt, stop);
      i = stop;
      continue;
    }
    if (text.startsWith('<?', lt) || text.startsWith('<!', lt)) {
      const e = text.startsWith('<?', lt) ? text.indexOf('?>', lt) : text.indexOf('>', lt);
      const stop = e < 0 ? n : e + 2;
      bump(lt, stop);
      i = stop;
      continue;
    }
    if (text.startsWith('</', lt)) {
      const e = text.indexOf('>', lt);
      const stop = e < 0 ? n : e + 1;
      bump(lt, stop);
      const name = localName(text.slice(lt + 2, e < 0 ? n : e).trim());
      for (let s = stack.length - 1; s > 0; s--) {
        if (stack[s].name === name) {
          stack.length = s;
          break;
        }
      }
      i = stop;
      continue;
    }
    const end = findTagEnd(text, lt);
    if (end < 0) {
      pushText('<');
      i = lt + 1;
      continue;
    }
    bump(lt, end + 1);
    const inner = text.slice(lt + 1, end);
    const selfClosing = inner.endsWith('/');
    const body = selfClosing ? inner.slice(0, -1) : inner;
    const nameMatch = body.match(/^[\s:a-zA-Z_][\w:.-]*/);
    const name = nameMatch ? localName(nameMatch[0]) : '';
    const node: XmlNode = { name, attrs: {}, kids: [], line: nodeLine };
    if (name) {
      const attrRe = /([\w:.-]+)\s*=\s*("([^"]*)"|'([^']*)')/g;
      let m: RegExpExecArray | null;
      while ((m = attrRe.exec(body)) !== null) {
        node.attrs[m[1]] = decodeEntities(m[3] ?? m[4] ?? '');
      }
      top().kids.push(node);
      if (!selfClosing) stack.push(node);
    }
    i = end + 1;
  }
  return root;
}

const el = (node: XmlNode, name: string): XmlNode[] =>
  node.kids.filter((k): k is XmlNode => typeof k !== 'string' && k.name === name);
const first = (node: XmlNode, name: string): XmlNode | null => el(node, name)[0] ?? null;
const descendants = (node: XmlNode, name: string): XmlNode[] => {
  const out: XmlNode[] = [];
  const walk = (k: XmlNode) => {
    for (const c of k.kids) {
      if (typeof c !== 'string') {
        if (c.name === name) out.push(c);
        walk(c);
      }
    }
  };
  walk(node);
  return out;
};
const textOf = (node: XmlNode): string =>
  node.kids.map((k) => (typeof k === 'string' ? k : textOf(k))).join('');
const collapse = (s: string): string => s.replace(/\s+/g, ' ').trim();

function plainTitle(node: XmlNode): string {
  const t = first(node, 'title');
  if (!t) return '';
  const text = el(t, 'p').map((p) => collapse(textOf(p))).join(' ') || collapse(textOf(t));
  return text.replace(/[*_`$]/g, '').trim();
}

export function convertFb2ToMarkdown(input: ConverterInput): ConverterOutput {
  const warnings: string[] = [];
  const text = input.text ?? '';
  const root = parseXml(text);
  const fb = first(root, 'FictionBook') ?? root;
  if (!first(root, 'FictionBook')) {
    warnings.push('Корень FictionBook не найден — показаны найденные элементы.');
  }
  const description = first(fb, 'description') ?? fb;
  const body = first(fb, 'body');

  const binaries = new Map<string, { type: string; text: string }>();
  for (const b of descendants(fb, 'binary')) {
    const id = b.attrs.id;
    // base64 never carries meaningful whitespace: FB2 generators wrap long
    // payloads over several lines, and every space/newline is stripped so the
    // data URL stays a single unbroken token the markdown parser accepts
    if (id) binaries.set(id, { type: (b.attrs['content-type'] ?? '').toLowerCase(), text: textOf(b).replace(/\s+/g, '') });
  }

  // every emitted block records the source line of the element it renders, so
  // split-mode scroll sync can map editor lines onto converted blocks
  const out = new MdLines();
  const titleNode = descendants(description, 'book-title')[0];
  const title = collapse(titleNode ? textOf(titleNode) : '') || input.fileName;
  out.push(`# ${title}`, titleNode?.line ?? 0);
  out.push('');

  const authorNodes = descendants(description, 'author');
  const authors = authorNodes
    .map((a) =>
      collapse(
        ['first-name', 'middle-name', 'last-name', 'nickname']
          .map((t) => {
            const nn = descendants(a, t)[0];
            return nn ? collapse(textOf(nn)) : '';
          })
          .filter(Boolean)
          .join(' '),
      ),
    )
    .filter(Boolean);
  if (authors.length) {
    out.push(`**${authors.join(', ')}**`, authorNodes[0]?.line ?? 0);
    out.push('');
  }
  const genreNodes = descendants(description, 'genre');
  const genres = genreNodes.map((g) => collapse(textOf(g))).filter(Boolean);
  if (genres.length) {
    out.push(`*Жанр: ${genres.join(', ')}*`, genreNodes[0]?.line ?? 0);
    out.push('');
  }
  const annotationNode = descendants(description, 'annotation')[0];
  if (annotationNode) {
    const annotation =
      collapse(
        descendants(annotationNode, 'p')
          .map((p) => collapse(textOf(p)))
          .join(' '),
      ) || collapse(textOf(annotationNode));
    if (annotation) {
      out.push(`> ${annotation}`, annotationNode.line);
      out.push('');
    }
  }

  // image embedding state
  let embeddedImages = 0;
  let embeddedChars = 0;
  let skippedImages = 0;

  const imageRef = (imageNode: XmlNode): string | null => {
    const href = (imageNode.attrs['l:href'] ?? imageNode.attrs.href ?? '').trim();
    const id = href.startsWith('#') ? href.slice(1) : '';
    const bin = binaries.get(id);
    if (!bin || !bin.type.startsWith('image/')) return null;
    if (embeddedImages >= IMG_MAX_COUNT || embeddedChars + bin.text.length > IMG_MAX_TOTAL_CHARS) {
      skippedImages++;
      return null;
    }
    if (bin.text.length > IMG_MAX_BASE64_CHARS) {
      skippedImages++;
      return null;
    }
    embeddedImages++;
    embeddedChars += bin.text.length;
    return `![${title}](data:${bin.type};base64,${bin.text})`;
  };

  const renderInline = (node: XmlNode): string => {
    let acc = '';
    for (const k of node.kids) {
      if (typeof k === 'string') {
        acc += k;
        continue;
      }
      switch (k.name) {
        case 'strong': {
          const t = collapse(renderInline(k));
          if (t) acc += `**${t}**`;
          break;
        }
        case 'em': {
          const t = collapse(renderInline(k));
          if (t) acc += `*${t}*`;
          break;
        }
        case 'style': {
          const t = collapse(renderInline(k));
          if (!t) break;
          const sName = (k.attrs.name ?? '').toLowerCase();
          acc += sName === 'strong' ? `**${t}**` : sName === 'emphasis' || sName === 'italic' ? `*${t}*` : t;
          break;
        }
        case 'a': {
          const t = collapse(renderInline(k));
          const href = (k.attrs['l:href'] ?? k.attrs.href ?? '').trim();
          acc += t && href ? `[${t}](${href})` : t;
          break;
        }
        case 'image': {
          const img = imageRef(k);
          if (img) acc += img;
          break;
        }
        default:
          acc += renderInline(k);
      }
    }
    return acc;
  };

  interface QuotedLine {
    text: string;
    line: number;
  }

  const quoteLines = (node: XmlNode): QuotedLine[] => {
    const res: QuotedLine[] = [];
    for (const k of node.kids) {
      if (typeof k === 'string') {
        const t = collapse(k);
        if (t) res.push({ text: `> ${t}`, line: node.line });
        continue;
      }
      if (k.name === 'p' || k.name === 'v') {
        const cls = (k.attrs.class ?? '').toLowerCase();
        const t = collapse(renderInline(k));
        if (t) res.push({ text: cls.includes('text-author') ? `> *— ${t}*` : `> ${t}`, line: k.line });
      } else if (k.name === 'cite' || k.name === 'text-author') {
        const t = collapse(textOf(k));
        if (t) res.push({ text: `> *— ${t}*`, line: k.line });
      } else if (k.name === 'stanza') {
        if (res.length && res[res.length - 1].text !== '>') res.push({ text: '>', line: 0 });
        res.push(...quoteLines(k));
      } else {
        res.push(...quoteLines(k));
      }
    }
    return res;
  };

  interface TableRow {
    text: string;
    line: number;
  }

  const renderTable = (node: XmlNode): TableRow[] => {
    const trNodes = descendants(node, 'tr');
    const rows = trNodes
      .map((tr) =>
        el(tr, 'td')
          .concat(el(tr, 'th'))
          .map((td) => collapse(renderInline(td)).replace(/\|/g, '\\|')),
      )
      .filter((r) => r.length);
    if (!rows.length) return [];
    const width = Math.max(...rows.map((r) => r.length));
    const grid = rows.map((r) => Array.from({ length: width }, (_, i) => r[i] ?? ''));
    // keep the tr nodes aligned with the rendered rows (empty rows are dropped)
    const kept: number[] = [];
    for (let i = 0; i < trNodes.length && kept.length < rows.length; i++) {
      const cells = el(trNodes[i], 'td').concat(el(trNodes[i], 'th'));
      if (cells.length) kept.push(i);
    }
    const res: TableRow[] = [];
    res.push({ text: `| ${grid[0].join(' | ')} |`, line: trNodes[kept[0]]?.line ?? node.line });
    res.push({ text: `| ${grid[0].map(() => '---').join(' | ')} |`, line: trNodes[kept[0]]?.line ?? node.line });
    for (let i = 1; i < grid.length; i++) {
      res.push({ text: `| ${grid[i].join(' | ')} |`, line: trNodes[kept[i]]?.line ?? node.line });
    }
    return res;
  };

  const renderBlocks = (node: XmlNode, depth: number): void => {
    for (const k of node.kids) {
      if (typeof k === 'string') {
        const t = collapse(k);
        if (t) {
          out.push(t, node.line);
          out.push('');
        }
        continue;
      }
      switch (k.name) {
        case 'title':
        case 'subtitle': {
          const t = plainTitle(k);
          if (t) {
            const level = Math.min(depth + 2, 6);
            out.push(`${'#'.repeat(level)} ${t}`, k.line);
            out.push('');
          }
          break;
        }
        case 'epigraph':
        case 'cite':
        case 'poem': {
          const q = quoteLines(k);
          if (q.length) {
            for (const { text, line } of q) out.push(text, line);
            out.push('');
          }
          break;
        }
        case 'p': {
          const t = collapse(renderInline(k));
          if (t) {
            out.push(t, k.line);
            out.push('');
          }
          break;
        }
        case 'table': {
          const t = renderTable(k);
          if (t.length) {
            for (const { text, line } of t) out.push(text, line);
            out.push('');
          }
          break;
        }
        case 'image': {
          const img = imageRef(k);
          if (img) {
            out.push(img, k.line);
            out.push('');
          }
          break;
        }
        case 'date':
        case 'signature': {
          const t = collapse(textOf(k));
          if (t) {
            out.push(`*${t}*`, k.line);
            out.push('');
          }
          break;
        }
        case 'section': {
          renderSection(k, depth);
          break;
        }
        case 'empty-line':
          break;
        case 'strong':
        case 'em':
        case 'style':
        case 'a':
        case 'text-author': {
          const t = collapse(renderInline(k));
          if (t) {
            out.push(t, k.line);
            out.push('');
          }
          break;
        }
        default: {
          const t = collapse(textOf(k));
          if (t) {
            out.push(t, k.line);
            out.push('');
          }
        }
      }
    }
  };

  const renderSection = (node: XmlNode, depth: number): void => {
    const t = plainTitle(node);
    if (t) {
      const level = Math.min(depth + 2, 6);
      out.push(`${'#'.repeat(level)} ${t}`, node.line);
      out.push('');
    }
    renderBlocks(node, depth + 1);
  };

  const sections = body ? el(body, 'section') : [];
  for (const s of sections) renderSection(s, 0);
  if (body && !sections.length) {
    renderBlocks(body, 0);
  }
  if (!sections.length && !body) {
    warnings.push('В файле нет тела книги (body) — показаны только метаданные.');
  }
  if (skippedImages > 0) {
    warnings.push(`Картинки выше лимита или их слишком много — пропущено: ${skippedImages}.`);
  }

  const sectionCount = descendants(body ?? fb, 'section').length;
  return {
    converterId: 'fb2',
    title: input.fileName,
    summary: `FB2 · ${formatFileSize(input.size)} · ${sectionCount} разделов${embeddedImages ? ` · ${embeddedImages} изобр.` : ''}`,
    markdown: out.markdown,
    warnings,
    lineMap: out.unmapped ? undefined : out.lineMap,
  };
}