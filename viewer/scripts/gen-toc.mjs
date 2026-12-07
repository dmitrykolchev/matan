// Generate the book TOC file (toc.yaml) from contents.md, both in the book folder.
//
// The file uses the DocFX / Diplodoc table-of-contents shape: a list of items,
// each with `name` (the row text) and optional `href` (the file it opens) and
// `items` (nested children). The top level is the parts (Часть …, Приложения,
// Предметный указатель), the children are chapters (links to the chapter files),
// the grandchildren are the headings below chapter level (`href: file#anchor`).
//
// Usage: node scripts/gen-toc.mjs [bookRoot]
// (default: examples/analysis of the repo above viewer/)

import fs from 'node:fs';
import path from 'node:path';

const bookRoot = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.resolve(import.meta.dirname, '..', '..', 'examples', 'analysis');
const contentsPath = path.join(bookRoot, 'contents.md');

// the canonical constructs of contents.md, same rules as src/domain/toc.ts
const CHAPTER = /^###\s+Глава\s+(\d+)\.\s*(.+)$/;
const APPENDIX = /^##\s+Приложение\s+([А-ЯA-Za-z])\.\s*(.+)$/;
const INDEX = /^##\s+Предметный указатель\s*$/;
const PART = /^##\s+(Часть\s+.+)$/;
const SECTION = /^-\s+(\d+\.\d+|[А-Яа-яA-Za-z]\.\d+)\.\s*(.+)$/;
const SPECIAL = /^-\s+\*\*(.+?)\*\*\s*$/;

// appendix letters are filenames in Latin: А→A, Б→B, В→C
function latinLetter(letter) {
  if (letter === 'А') return 'A';
  if (letter === 'Б') return 'B';
  if (letter === 'В') return 'C';
  return letter.toUpperCase();
}

// heading anchor as GitHub renders it for a markdown heading: lowercase, markup
// and punctuation dropped, spaces become dashes
function anchor(text) {
  return text
    .replace(/\$[^$]*\$/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\\[a-zA-Z]+/g, '')
    .toLowerCase()
    .trim()
    .replace(/[\s]+/g, '-')
    .replace(/[^\p{L}\p{N}-]/gu, '');
}

function q(text) {
  return JSON.stringify(text);
}

const parts = [];
let part = null;
let chapter = null;

for (const raw of fs.readFileSync(contentsPath, 'utf-8').split(/\r?\n/)) {
  const line = raw.trimEnd();

  const partMatch = line.match(PART);
  if (partMatch) {
    part = { name: partMatch[1], items: [] };
    parts.push(part);
    chapter = null;
    continue;
  }

  const appendixMatch = line.match(APPENDIX);
  if (appendixMatch) {
    const letter = latinLetter(appendixMatch[1]);
    if (!part || part.name !== 'Приложения') {
      part = { name: 'Приложения', items: [] };
      parts.push(part);
    }
    chapter = {
      name: `Приложение ${appendixMatch[1]}. ${appendixMatch[2]}`,
      href: `appendix_${letter}.md`,
      items: [],
    };
    part.items.push(chapter);
    continue;
  }

  if (INDEX.test(line)) {
    part = { name: 'Предметный указатель', items: [] };
    parts.push(part);
    chapter = { name: 'Предметный указатель', href: 'index.md', items: [] };
    part.items.push(chapter);
    continue;
  }

  const chapterMatch = line.match(CHAPTER);
  if (chapterMatch && part) {
    const number = Number(chapterMatch[1]);
    chapter = {
      name: `Глава ${number}. ${chapterMatch[2]}`,
      href: `chapter_${String(number).padStart(2, '0')}.md`,
      items: [],
    };
    part.items.push(chapter);
    continue;
  }

  if (!chapter) continue;

  const sectionMatch = line.match(SECTION);
  if (sectionMatch) {
    const label = `${sectionMatch[1]}. ${sectionMatch[2]}`;
    chapter.items.push({ name: label, href: `${chapter.href}#${anchor(label)}` });
    continue;
  }

  const specialMatch = line.match(SPECIAL);
  if (specialMatch) {
    chapter.items.push({ name: specialMatch[1], href: `${chapter.href}#${anchor(specialMatch[1])}` });
  }
}

// the generated file is written by hand: a header comment, then the list, each
// item on its own lines with 2-space nesting (the canonical DocFX layout)
const out = [
  '# Таблица contents книги «Матан» — DocFX-style toc.yaml (в папке книги).',
  '# Верхний уровень: части; children: главы (href = файл книги);',
  '# grandchildren: заголовки ниже уровня глав (href = файл#якорь).',
  '# Файл создаёт `node scripts/gen-toc.mjs` из contents.md, правьте вместе с ней.',
  '# ',
];

for (const part of parts) {
  out.push(`- name: ${q(part.name)}`);
  if (part.items.length > 0) out.push('  items:');
  for (const ch of part.items) {
    out.push(`    - name: ${q(ch.name)}`);
    out.push(`      href: ${ch.href}`);
    if (ch.items.length > 0) out.push('      items:');
    for (const sec of ch.items) {
      out.push(`        - name: ${q(sec.name)}`);
      out.push(`          href: ${sec.href}`);
    }
  }
}

const target = path.join(bookRoot, 'toc.yaml');
fs.writeFileSync(target, out.join('\n') + '\n', 'utf-8');

const chapters = parts.reduce((n, p) => n + p.items.length, 0);
const sections = parts.reduce((n, p) => n + p.items.reduce((m, c) => m + c.items.length, 0), 0);
console.log(`${target}: ${parts.length} parts, ${chapters} chapters, ${sections} sections`);
