// FB2 (FictionBook 2.0) → readable Markdown for the built-in viewer converter.
// Mirrors the parser/renderer approach of scripts/fb2-to-matan.mjs (which
// exports whole book folders) but produces a single preview document: section
// headings, epigraph/poem/cite blockquotes, tables, and images as data URLs
// within bounded size limits. No dependencies — runs in browser and Node.

import { formatFileSize } from './file-types';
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
  const root: XmlNode = { name: '#root', attrs: {}, kids: [] };
  const stack: XmlNode[] = [root];
  let i = 0;
  const n = text.length;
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
      pushText(decodeEntities(text.slice(i)));
      break;
    }
    if (lt > i) pushText(decodeEntities(text.slice(i, lt)));
    if (text.startsWith('<!--', lt)) {
      const e = text.indexOf('-->', lt);
      i = e < 0 ? n : e + 3;
      continue;
    }
    if (text.startsWith('<![CDATA[', lt)) {
      const e = text.indexOf(']]>', lt);
      i = e < 0 ? n : e + 3;
      continue;
    }
    if (text.startsWith('<?', lt) || text.startsWith('<!', lt)) {
      const e = text.startsWith('<?', lt) ? text.indexOf('?>', lt) : text.indexOf('>', lt);
      i = e < 0 ? n : e + 2;
      continue;
    }
    if (text.startsWith('</', lt)) {
      const e = text.indexOf('>', lt);
      const name = localName(text.slice(lt + 2, e < 0 ? n : e).trim());
      for (let s = stack.length - 1; s > 0; s--) {
        if (stack[s].name === name) {
          stack.length = s;
          break;
        }
      }
      i = e < 0 ? n : e + 1;
      continue;
    }
    const end = findTagEnd(text, lt);
    if (end < 0) {
      pushText('<');
      i = lt + 1;
      continue;
    }
    const inner = text.slice(lt + 1, end);
    const selfClosing = inner.endsWith('/');
    const body = selfClosing ? inner.slice(0, -1) : inner;
    const nameMatch = body.match(/^[\s:a-zA-Z_][\w:.-]*/);
    const name = nameMatch ? localName(nameMatch[0]) : '';
    const node: XmlNode = { name, attrs: {}, kids: [] };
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

  const lines: string[] = [];
  const titleNode = descendants(description, 'book-title')[0];
  const title = collapse(titleNode ? textOf(titleNode) : '') || input.fileName;
  lines.push(`# ${title}`, '');

  const authors = descendants(description, 'author')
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
    lines.push(`**${authors.join(', ')}**`, '');
  }
  const genres = descendants(description, 'genre').map((g) => collapse(textOf(g))).filter(Boolean);
  if (genres.length) {
    lines.push(`*Жанр: ${genres.join(', ')}*`, '');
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
      lines.push(`> ${annotation}`, '');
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
    let out = '';
    for (const k of node.kids) {
      if (typeof k === 'string') {
        out += k;
        continue;
      }
      switch (k.name) {
        case 'strong': {
          const t = collapse(renderInline(k));
          if (t) out += `**${t}**`;
          break;
        }
        case 'em': {
          const t = collapse(renderInline(k));
          if (t) out += `*${t}*`;
          break;
        }
        case 'style': {
          const t = collapse(renderInline(k));
          if (!t) break;
          const sName = (k.attrs.name ?? '').toLowerCase();
          out += sName === 'strong' ? `**${t}**` : sName === 'emphasis' || sName === 'italic' ? `*${t}*` : t;
          break;
        }
        case 'a': {
          const t = collapse(renderInline(k));
          const href = (k.attrs['l:href'] ?? k.attrs.href ?? '').trim();
          out += t && href ? `[${t}](${href})` : t;
          break;
        }
        case 'image': {
          const img = imageRef(k);
          if (img) out += img;
          break;
        }
        default:
          out += renderInline(k);
      }
    }
    return out;
  };

  const quoteLines = (node: XmlNode): string[] => {
    const out: string[] = [];
    for (const k of node.kids) {
      if (typeof k === 'string') {
        const t = collapse(k);
        if (t) out.push(`> ${t}`);
        continue;
      }
      if (k.name === 'p' || k.name === 'v') {
        const cls = (k.attrs.class ?? '').toLowerCase();
        const t = collapse(renderInline(k));
        if (t) out.push(cls.includes('text-author') ? `> *— ${t}*` : `> ${t}`);
      } else if (k.name === 'cite' || k.name === 'text-author') {
        const t = collapse(textOf(k));
        if (t) out.push(`> *— ${t}*`);
      } else if (k.name === 'stanza') {
        if (out.length && out[out.length - 1] !== '>') out.push('>');
        out.push(...quoteLines(k));
      } else {
        out.push(...quoteLines(k));
      }
    }
    return out;
  };

  const renderTable = (node: XmlNode): string[] => {
    const rows = descendants(node, 'tr')
      .map((tr) =>
        el(tr, 'td')
          .concat(el(tr, 'th'))
          .map((td) => collapse(renderInline(td)).replace(/\|/g, '\\|')),
      )
      .filter((r) => r.length);
    if (!rows.length) return [];
    const width = Math.max(...rows.map((r) => r.length));
    const grid = rows.map((r) => Array.from({ length: width }, (_, i) => r[i] ?? ''));
    const out = [`| ${grid[0].join(' | ')} |`, `| ${grid[0].map(() => '---').join(' | ')} |`];
    for (let i = 1; i < grid.length; i++) out.push(`| ${grid[i].join(' | ')} |`);
    return out;
  };

  const renderBlocks = (node: XmlNode, depth: number): void => {
    for (const k of node.kids) {
      if (typeof k === 'string') {
        const t = collapse(k);
        if (t) lines.push(t, '');
        continue;
      }
      switch (k.name) {
        case 'title':
        case 'subtitle': {
          const t = plainTitle(k);
          if (t) {
            const level = Math.min(depth + 2, 6);
            lines.push(`${'#'.repeat(level)} ${t}`, '');
          }
          break;
        }
        case 'epigraph':
        case 'cite':
        case 'poem': {
          const q = quoteLines(k);
          if (q.length) lines.push(...q, '');
          break;
        }
        case 'p': {
          const t = collapse(renderInline(k));
          if (t) lines.push(t, '');
          break;
        }
        case 'table': {
          const t = renderTable(k);
          if (t.length) lines.push(...t, '');
          break;
        }
        case 'image': {
          const img = imageRef(k);
          if (img) lines.push(img, '');
          break;
        }
        case 'date':
        case 'signature': {
          const t = collapse(textOf(k));
          if (t) lines.push(`*${t}*`, '');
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
          if (t) lines.push(t, '');
          break;
        }
        default: {
          const t = collapse(textOf(k));
          if (t) lines.push(t, '');
        }
      }
    }
  };

  const renderSection = (node: XmlNode, depth: number): void => {
    const t = plainTitle(node);
    if (t) {
      const level = Math.min(depth + 2, 6);
      lines.push(`${'#'.repeat(level)} ${t}`, '');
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
    markdown: lines.join('\n'),
    warnings,
  };
}