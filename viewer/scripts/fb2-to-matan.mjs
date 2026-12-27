// Convert an FB2 (FictionBook 2.0) e-book into a Matan book folder: book.yaml
// metadata, toc.yaml (DocFX shape: parts → chapters → sections), chapter files
// chapter_NN.md and the referenced images under images/.
//
// Structure mapping: a top-level body section with titled sub-sections becomes
// a part (its titled sub-sections are the chapters); a top-level section
// without titled sub-sections is itself a chapter under one implicit part named
// after the book. Inside a chapter, its direct titled sub-sections are the «##»
// sections listed in toc.yaml; deeper titles stay as «###»-level headings in
// the text. Repeated section titles inside one chapter get «N.S. » numbers so
// every toc row resolves to exactly one heading (the viewer anchors are plain
// heading slugs, so a bare repeat would jump to the first occurrence).
//
// Images: every referenced image/* binary is written to images/imgNN.<ext> and
// linked as ![](images/imgNN.<ext>); the first referenced image becomes the
// book cover (book.yaml `cover`). Text files are written CRLF, UTF-8, no BOM.
//
// Usage: node scripts/fb2-to-matan.mjs <file.fb2> [--out <dir>] [--mbk]
// (default output folder: <source folder>/<file base name>; --mbk also packs
// the folder into <folder>.mbk via scripts/pack-book.mjs)

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const positional = [];
let outDir = '';
let wantMbk = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') outDir = args[++i] ?? '';
  else if (args[i] === '--mbk') wantMbk = true;
  else positional.push(args[i]);
}
if (!positional[0] || !fs.existsSync(positional[0])) {
  console.error('usage: node scripts/fb2-to-matan.mjs <file.fb2> [--out <dir>] [--mbk]');
  process.exit(1);
}
const srcPath = path.resolve(positional[0]);
const baseName = path.basename(srcPath).replace(/\.[^.]+$/, '');
const target = outDir ? path.resolve(outDir) : path.join(path.dirname(srcPath), baseName);

// ---------------------------------------------------------------- XML parser
// A minimal tolerant parser for machine-generated FB2: elements, attributes,
// text, entities; comments/CDATA/PI/doctype are skipped. Namespaces are
// ignored — every element is matched by its local name.
function localName(name) {
  const i = name.indexOf(':');
  return i < 0 ? name : name.slice(i + 1);
}

function decodeEntities(s) {
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g, (m, e) => {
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

function findTagEnd(text, start) {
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

function parseXml(text) {
  const root = { name: '#root', attrs: {}, kids: [] };
  const stack = [root];
  let i = 0;
  const n = text.length;
  const top = () => stack[stack.length - 1];
  const pushText = (s) => {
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
    const node = { name, attrs: {}, kids: [] };
    if (name) {
      const attrRe = /([\w:.-]+)\s*=\s*("([^"]*)"|'([^']*)')/g;
      let m;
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

// ---------------------------------------------------------------- tree utils
const el = (node, name) => node.kids.filter((k) => typeof k !== 'string' && k.name === name);
const first = (node, name) => el(node, name)[0] ?? null;
const descendants = (node, name) => {
  const out = [];
  (function walk(k) {
    for (const c of k.kids) {
      if (typeof c !== 'string') {
        if (c.name === name) out.push(c);
        walk(c);
      }
    }
  })(node);
  return out;
};
const textOf = (node) =>
  node.kids.map((k) => (typeof k === 'string' ? k : textOf(k))).join('');
const collapse = (s) => s.replace(/\s+/g, ' ').trim();

// ---------------------------------------------------------------- FB2 model
const doc = parseXml(fs.readFileSync(srcPath, 'utf-8'));
const fb = (el(doc, 'FictionBook')[0]) ?? doc;
const description = first(fb, 'description') ?? fb;
const body = first(fb, 'body');

const bookTitleNode = descendants(description, 'book-title')[0];
const bookTitle = collapse(bookTitleNode ? textOf(bookTitleNode) : '') || baseName;
const authors = descendants(description, 'author').map((a) =>
  collapse(
    ['first-name', 'middle-name', 'last-name', 'nickname']
      .map((t) => {
        const n = descendants(a, t)[0];
        return n ? collapse(textOf(n)) : '';
      })
      .filter(Boolean)
      .join(' ')
  )
).filter(Boolean);
const annotationNode = descendants(description, 'annotation')[0];
const annotation = annotationNode
  ? collapse(
      descendants(annotationNode, 'p')
        .map((p) => collapse(textOf(p)))
        .join(' ') || collapse(textOf(annotationNode))
    )
  : '';
const language = (fb.attrs.lang ?? fb.attrs.language ?? description.attrs.lang ?? '').trim();

const binaries = new Map();
for (const b of descendants(fb, 'binary')) {
  const id = b.attrs.id;
  if (id) binaries.set(id, { type: (b.attrs['content-type'] ?? '').toLowerCase(), text: collapse(textOf(b)) });
}

const sections = body ? el(body, 'section') : [];

// ---------------------------------------------------------------- rendering
const IMG_EXT = {
  'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png', 'image/gif': 'gif',
  'image/webp': 'webp', 'image/svg+xml': 'svg', 'image/bmp': 'bmp', 'image/x-icon': 'ico',
};
const imageFiles = new Map(); // binary id -> images/imgNN.ext
let imageCount = 0;
const coverOrder = []; // referenced image paths in document order
function imageRef(imageNode) {
  const href = (imageNode.attrs['l:href'] ?? imageNode.attrs.href ?? '').trim();
  const id = href.startsWith('#') ? href.slice(1) : '';
  const bin = binaries.get(id);
  if (!bin || !bin.type.startsWith('image/')) return null;
  if (!imageFiles.has(id)) {
    imageCount++;
    const ext = IMG_EXT[bin.type] ?? bin.type.split('/')[1] ?? 'bin';
    imageFiles.set(id, `images/img${String(imageCount).padStart(2, '0')}.${ext}`);
  }
  const rel = imageFiles.get(id);
  coverOrder.push(rel);
  return rel;
}

// inline text with **bold** / *italic* / [link](href)
function renderInline(node) {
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
        const s = (k.attrs.name ?? '').toLowerCase();
        out += s === 'strong' ? `**${t}**` : s === 'emphasis' || s === 'italic' ? `*${t}*` : t;
        break;
      }
      case 'a': {
        const t = collapse(renderInline(k));
        const href = (k.attrs['l:href'] ?? '').trim();
        out += t && href ? `[${t}](${href})` : t;
        break;
      }
      case 'v':
        out += collapse(textOf(k));
        break;
      case 'image': {
        const rel = imageRef(k);
        if (rel) out += `![](${rel})`;
        break;
      }
      default:
        out += renderInline(k);
    }
  }
  return out;
}

// plain heading text: no inline markup, single line
function plainTitle(node) {
  const t = first(node, 'title');
  if (!t) return '';
  const text = el(t, 'p').map((p) => collapse(textOf(p))).join(' ') || collapse(textOf(t));
  return text.replace(/[*_`$]/g, '').trim();
}

const titledChildSections = (node) =>
  el(node, 'section').filter((s) => plainTitle(s));

// blockquote for epigraph/cite/poem content
function quoteLines(node, prefix = '> ') {
  const lines = [];
  for (const k of node.kids) {
    if (typeof k === 'string') {
      const t = collapse(k);
      if (t) lines.push(prefix + t);
      continue;
    }
    if (k.name === 'p' || k.name === 'v') {
      const cls = (k.attrs.class ?? '').toLowerCase();
      const t = collapse(renderInline(k));
      if (t) lines.push(cls.includes('text-author') ? `${prefix}*— ${t}*` : prefix + t);
    } else if (k.name === 'cite') {
      const t = collapse(textOf(k));
      if (t) lines.push(prefix + `*— ${t}*`);
    } else if (k.name === 'stanza') {
      if (lines.length && lines[lines.length - 1] !== '>') lines.push('>');
      lines.push(...quoteLines(k, prefix));
    } else {
      lines.push(...quoteLines(k, prefix));
    }
  }
  return lines;
}

function renderTable(node) {
  const rows = descendants(node, 'tr').map((tr) =>
    el(tr, 'td')
      .concat(el(tr, 'th'))
      .map((td) => collapse(renderInline(td)).replace(/\|/g, '\\|'))
  ).filter((r) => r.length);
  if (!rows.length) return [];
  const width = Math.max(...rows.map((r) => r.length));
  const grid = rows.map((r) => Array.from({ length: width }, (_, i) => r[i] ?? ''));
  const out = [`| ${grid[0].join(' | ')} |`, `| ${grid[0].map(() => '---').join(' | ')} |`];
  for (const r of grid.slice(1)) out.push(`| ${r.join(' | ')} |`);
  return out;
}

// render one section's content; depth 2 = toc-level chapter sections («##»)
function renderBlocks(node, depth, displayName, blocks) {
  const title = first(node, 'title');
  for (const k of node.kids) {
    if (k === title) continue;
    if (typeof k === 'string') continue;
    switch (k.name) {
      case 'section': {
        const t = plainTitle(k);
        if (t) {
          const name = depth === 2 && displayName ? displayName(k) : t;
          blocks.push(`${'#'.repeat(Math.min(depth, 6))} ${name}`, '');
          renderBlocks(k, depth + 1, displayName, blocks);
        } else {
          renderBlocks(k, depth, displayName, blocks);
        }
        break;
      }
      case 'p': {
        const t = collapse(renderInline(k));
        if (t) blocks.push(t, '');
        break;
      }
      case 'image': {
        const rel = imageRef(k);
        if (rel) blocks.push(`![](${rel})`, '');
        break;
      }
      case 'epigraph':
      case 'cite': {
        const lines = quoteLines(k);
        if (lines.length) blocks.push(lines.join('\n'), '');
        break;
      }
      case 'poem':
      case 'stanza':
      case 'verse': {
        const lines = quoteLines(k);
        if (lines.length) blocks.push(lines.join('\n'), '');
        break;
      }
      case 'table': {
        const lines = renderTable(k);
        if (lines.length) blocks.push(lines.join('\n'), '');
        break;
      }
      case 'subtitle':
      case 'date': {
        const t = collapse(renderInline(k));
        if (t) blocks.push(k.name === 'subtitle' ? `**${t}**` : t, '');
        break;
      }
      case 'empty-line':
        break;
      default: {
        const t = collapse(renderInline(k));
        if (t) blocks.push(t, '');
      }
    }
  }
}

// ---------------------------------------------------------------- build book
const chapters = []; // { file, title, part }
let currentPart = null;
const hasNested = sections.some((s) => titledChildSections(s).length > 0);

const pushChapter = (secNode, partName) => {
  const chaptersNo = chapters.length + 1;
  chapters.push({
    file: `chapter_${String(chaptersNo).padStart(2, '0')}.md`,
    title: plainTitle(secNode) || bookTitle,
    part: partName,
    node: secNode,
    no: chaptersNo,
  });
};

if (hasNested) {
  for (const sec of sections) {
    const partName = plainTitle(sec) || bookTitle;
    currentPart = partName;
    const kids = titledChildSections(sec);
    if (kids.length) {
      for (const kid of kids) pushChapter(kid, partName);
    } else {
      pushChapter(sec, partName); // a leaf part keeps itself as its only chapter
    }
  }
} else {
  currentPart = bookTitle;
  if (sections.length) for (const sec of sections) pushChapter(sec, bookTitle);
  else pushChapter({ kids: [] }, bookTitle); // no structure at all: one flat chapter
}

// render chapter files; duplicate «##» titles inside a chapter get N.S. numbers
const CRLF = '\r\n';
const writtenFiles = new Map(); // file -> text
const tocParts = []; // { name, chapters: [{ name, href, sections: [{ name, href }] }] }
const partIndex = new Map();
for (const ch of chapters) {
  if (!partIndex.has(ch.part)) {
    partIndex.set(ch.part, { name: ch.part, chapters: [] });
    tocParts.push(partIndex.get(ch.part));
  }
  const part = partIndex.get(ch.part);
  const kids = titledChildSections(ch.node);
  const titles = kids.map(plainTitle);
  const numbered = new Set(titles).size !== titles.length;
  const displayName = numbered
    ? (node) => {
        const idx = kids.indexOf(node);
        return `${ch.no}.${idx + 1}. ${plainTitle(node)}`;
      }
    : null;
  const blocks = [];
  if (plainTitle(ch.node)) blocks.push(`# ${plainTitle(ch.node)}`, '');
  renderBlocks(ch.node, 2, displayName, blocks);
  const text = blocks.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
  writtenFiles.set(ch.file, text);
  const sectionsOut = kids.map((kid, i) => {
    const name = displayName ? displayName(kid) : plainTitle(kid);
    return { name, href: `${ch.file}#${slugOf(name)}` };
  });
  part.chapters.push({ name: ch.title, href: ch.file, sections: sectionsOut });
}

// anchors: the same slug pipeline as the viewer's headingSlug
function slugOf(text) {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\$[^$]*\$/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\\[a-zA-Z]+/g, '')
    .toLowerCase()
    .trim()
    .replace(/[\s]+/g, '-')
    .replace(/[^\p{L}\p{N}-]/gu, '');
}

// ---------------------------------------------------------------- write files
fs.mkdirSync(path.join(target, 'images'), { recursive: true });
const writeText = (name, text) =>
  fs.writeFileSync(path.join(target, name), text.replace(/\n/g, CRLF), 'utf-8');

for (const ch of chapters) writeText(ch.file, writtenFiles.get(ch.file));

for (const [id, rel] of imageFiles) {
  const bin = binaries.get(id);
  fs.writeFileSync(path.join(target, rel), Buffer.from(bin.text, 'base64'));
}

const cover = coverOrder.length ? coverOrder[0] : '';
const metaLines = [`title: ${JSON.stringify(bookTitle)}`];
if (authors.length) {
  metaLines.push('authors:');
  for (const a of authors) metaLines.push(`  - ${JSON.stringify(a)}`);
}
if (annotation) metaLines.push(`description: ${JSON.stringify(annotation)}`);
if (cover) metaLines.push(`cover: ${JSON.stringify(cover)}`);
if (language) metaLines.push(`language: ${JSON.stringify(language)}`);
metaLines.push(`updated: ${JSON.stringify(new Date().toISOString().slice(0, 10))}`);
writeText('book.yaml', metaLines.join('\n') + '\n');

const tocLines = [
  '# Таблица toc.yaml — сгенерирована из FB2 командой `node scripts/fb2-to-matan.mjs`.',
  '# Верхний уровень: части; главы: href = файл книги; секции: href = файл#якорь.',
];
for (const part of tocParts) {
  tocLines.push(`- name: ${JSON.stringify(part.name)}`);
  if (part.chapters.length) tocLines.push('  items:');
  for (const ch of part.chapters) {
    tocLines.push(`    - name: ${JSON.stringify(ch.name)}`);
    tocLines.push(`      href: ${ch.href}`);
    if (ch.sections.length) tocLines.push('      items:');
    for (const sec of ch.sections) {
      tocLines.push(`        - name: ${JSON.stringify(sec.name)}`);
      tocLines.push(`          href: ${sec.href}`);
    }
  }
}
writeText('toc.yaml', tocLines.join('\n') + '\n');

// ---------------------------------------------------------------- self-check
let problems = 0;
const seen = new Map(); // file -> Set(slugs)
for (const part of tocParts) {
  for (const ch of part.chapters) {
    const file = writtenFiles.get(ch.href);
    const slugs = [...file.matchAll(/^#{1,6} (.+)$/gm)].map((m) => slugOf(m[1]));
    const set = seen.get(ch.href) ?? new Set();
    seen.set(ch.href, set);
    for (const sec of ch.sections) {
      const anchor = sec.href.split('#')[1];
      const count = slugs.filter((s) => s === anchor).length;
      if (count !== 1) {
        problems++;
        console.log(`BAD: ${sec.name} -> ${sec.href}: ${count} matching headings`);
      }
      if (set.has(anchor)) {
        problems++;
        console.log(`DUP ANCHOR: ${ch.href}#${anchor}`);
      }
      set.add(anchor);
    }
  }
}

if (wantMbk) {
  const mbk = path.join(path.dirname(target), `${path.basename(target)}.mbk`);
  const res = spawnSync(process.execPath, [path.join(import.meta.dirname, 'pack-book.mjs'), target, '--out', mbk], { stdio: 'inherit' });
  if (res.status !== 0) process.exit(res.status ?? 1);
}

const sectionCount = tocParts.reduce((n, p) => n + p.chapters.reduce((m, c) => m + c.sections.length, 0), 0);
console.log(
  `${target}: ${tocParts.length} parts, ${chapters.length} chapters, ${sectionCount} sections, ` +
    `${imageFiles.size} images${cover ? `, cover ${cover}` : ''}, ${problems} problems`
);
if (problems) process.exit(1);