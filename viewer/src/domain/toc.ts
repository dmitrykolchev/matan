// TOC model of the book. The explicit source is toc.yaml in the book folder
// (DocFX-style: parts → chapters with href to the book file → section headings
// below chapter level), parsed in toc-yaml.ts; parseContents is the fallback for
// a book folder without toc.yaml, building the same model from contents.md:
// parts («Часть …»), chapters («### Глава N»), appendices («## Приложение X»)
// and the subject index. The sidebar lists part labels, chapter links and the
// chapter's section rows; the section entries are also the hierarchy of chapter
// structure, which the reader shows in its document outline rail.

export interface TocSection {
  /** '1.0', 'A.1' — heading number to match in the file; null for special items */
  number: string | null;
  /** for special items (**Примеры задач…**) — the exact heading text to match */
  title: string | null;
  /** sidebar row text */
  label: string;
  /** toc.yaml href anchor (file#anchor) — the slug to scroll to; null when the
      section is matched by its number (contents.md fallback sections) */
  anchor: string | null;
  /** nesting level below chapter: 1 = section, 2 = subsection */
  depth?: 1 | 2;
}

/**
 * Determine whether a chapter TOC entry is a section (depth 1) or subsection (depth 2).
 * Subsections arise from explicit nesting (`depth: 2`), multi-part numbering like `1.2.3`,
 * or unnumbered subheadings sandwiched between numbered sections.
 */
export function sectionDepth(sec: TocSection, index: number, all: TocSection[]): 1 | 2 {
  if (sec.depth && sec.depth >= 2) return 2;
  if (sec.number && sec.number.split('.').length >= 3) return 2;
  if (sec.number === null && index > 0 && index < all.length - 1) {
    const hasPrevNumbered = all.slice(0, index).some((s) => s.number !== null);
    const hasNextNumbered = all.slice(index + 1).some((s) => s.number !== null);
    if (hasPrevNumbered && hasNextNumbered) return 2;
  }
  return 1;
}

// the stable identity of a TOC section row: its number when it has one, else the
// exact title of the special item, else the row label
export function tocSectionKey(sec: TocSection): string {
  return sec.number ?? sec.title ?? sec.label;
}

export interface TocChapter {
  /** stable key: 'ch-1', 'ap-A', 'index' */
  id: string;
  label: string;
  /** book-relative file path, e.g. 'chapter_01.md' */
  file: string;
  sections: TocSection[];
}

export interface TocPart {
  label: string;
  chapters: TocChapter[];
}

export interface Toc {
  /** book title from the first h1 of contents.md */
  title: string;
  parts: TocPart[];
}

const CHAPTER_HEADING = /^###\s+Глава\s+(\d+)\.\s*(.+)$/;
const APPENDIX_HEADING = /^##\s+Приложение\s+([А-ЯA-Za-z])\.\s*(.+)$/;
const INDEX_HEADING = /^##\s+Предметный указатель\s*$/;
const PART_HEADING = /^##\s+(Часть\s+.+)$/;
// section list item: '- 1.0. ...', '- 1.2.3. ...', '- Б.1. ...'
const SECTION_ITEM = /^-\s+(\d+(?:\.\d+)+|[А-Яа-яA-Za-z]\.\d+(?:\.\d+)*)\.\s*(.+)$/;
// special list item: '- **Примеры задач с подробными решениями**'
const SPECIAL_ITEM = /^-\s+\*\*(.+?)\*\*\s*$/;

// appendix letters are filenames in Latin: А→A, Б→B, В→C (the Cyrillic letters
// have no uppercase-to-Latin mapping, so every letter is mapped explicitly)
function appendixLetter(letter: string): string {
  if (letter === 'А') return 'A';
  if (letter === 'Б') return 'B';
  if (letter === 'В') return 'C';
  return letter.toUpperCase();
}

function chapterFile(number: number): string {
  return `chapter_${String(number).padStart(2, '0')}.md`;
}

export function parseContents(text: string): Toc {
  const lines = text.split(/\r?\n/);
  const toc: Toc = { title: '', parts: [] };
  let currentPart: TocPart | null = null;
  let currentChapter: TocChapter | null = null;
  // chapters in contents.md live under «Часть» parts; the intro section
  // («## Оглавление», «### Структура каждой главы») is not navigable
  let started = false;

  for (const raw of lines) {
    const trimmedRight = raw.trimEnd();
    const indent = trimmedRight.length - trimmedRight.trimStart().length;
    const line = trimmedRight.trimStart();

    if (!toc.title && /^#\s+/.test(line)) {
      toc.title = line.replace(/^#\s+/, '');
      continue;
    }

    const partMatch = line.match(PART_HEADING);
    if (partMatch) {
      started = true;
      currentPart = { label: partMatch[1], chapters: [] };
      toc.parts.push(currentPart);
      currentChapter = null;
      continue;
    }

    const appendixMatch = line.match(APPENDIX_HEADING);
    if (appendixMatch) {
      started = true;
      const letter = appendixLetter(appendixMatch[1]);
      currentPart = toc.parts.find((p) => p.label === 'Приложения') || null;
      if (!currentPart) {
        currentPart = { label: 'Приложения', chapters: [] };
        toc.parts.push(currentPart);
      }
      currentChapter = {
        id: `ap-${letter}`,
        label: `Приложение ${appendixMatch[1]}. ${appendixMatch[2]}`,
        file: `appendix_${letter}.md`,
        sections: [],
      };
      currentPart.chapters.push(currentChapter);
      continue;
    }

    if (INDEX_HEADING.test(line)) {
      started = true;
      const part: TocPart = { label: 'Предметный указатель', chapters: [] };
      toc.parts.push(part);
      currentPart = part;
      currentChapter = { id: 'index', label: 'Предметный указатель', file: 'index.md', sections: [] };
      part.chapters.push(currentChapter);
      continue;
    }

    if (!started) continue;

    const chapterMatch = line.match(CHAPTER_HEADING);
    if (chapterMatch && currentPart) {
      const number = Number(chapterMatch[1]);
      currentChapter = {
        id: `ch-${number}`,
        label: `Глава ${number}. ${chapterMatch[2]}`,
        file: chapterFile(number),
        sections: [],
      };
      currentPart.chapters.push(currentChapter);
      continue;
    }

    const sectionMatch = line.match(SECTION_ITEM);
    if (sectionMatch && currentChapter) {
      const num = sectionMatch[1];
      const depth: 1 | 2 = indent >= 2 || num.split('.').length >= 3 ? 2 : 1;
      currentChapter.sections.push({
        number: num,
        title: null,
        label: `${num}. ${sectionMatch[2]}`,
        anchor: null,
        depth,
      });
      continue;
    }

    const specialMatch = line.match(SPECIAL_ITEM);
    if (specialMatch && currentChapter) {
      currentChapter.sections.push({
        number: null,
        title: specialMatch[1],
        label: specialMatch[1],
        anchor: null,
        depth: indent >= 2 ? 2 : 1,
      });
      continue;
    }
  }

  return toc;
}

/** book title: the first h1 of contents.md, shown in the topbar */
export function bookTitle(contents: string): string {
  const match = contents.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : '';
}

/** heading text normalized for matching: markdown markup stripped */
export function plainHeadingText(raw: string): string {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\$([^$]*)\$/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

/** GitHub/DocFX-compatible heading anchor slug matching scripts/gen-toc.mjs */
export function headingSlug(raw: string): string {
  return raw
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

/**
 * A stable per-book key (FNV-1a, 8 hex chars) for persisting reader data
 * (annotations, progress, scroll positions, UI state). It is derived from the
 * book identity (title + chapter file list), not from the absolute folder
 * path: renaming or moving the book folder keeps the key, so the reader's
 * notes and progress survive the move.
 */
export function stableBookKey(title: string, files: string[]): string {
  const input = `${title.trim()}\n${[...files].sort().join('\n')}`;
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

