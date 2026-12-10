import type { BookFile } from './api';
import { serializeBookMeta, type BookMeta } from './book-meta';
import { headingSlug, plainHeadingText, type Toc, type TocChapter, type TocPart, type TocSection } from './toc';
import { chapterIdFromFile, sectionNumberFromLabel, tocToYaml } from './toc-yaml';
import type { SupportedLang } from '../types';

const CYRILLIC_MAP: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh',
  з: 'z', и: 'i', й: 'j', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o',
  п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts',
  ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

/** Build a clean filesystem-friendly folder name from an arbitrary book title. */
export function slugifyFolderName(title: string): string {
  let out = '';
  for (const ch of title.toLowerCase()) {
    if (CYRILLIC_MAP[ch] !== undefined) {
      out += CYRILLIC_MAP[ch];
    } else if (/[a-z0-9]/.test(ch)) {
      out += ch;
    } else if (/[\s_.-]/.test(ch)) {
      out += '-';
    }
  }
  const normalized = out.replace(/-+/g, '-').replace(/^-|-$/g, '');
  return normalized || 'new-book';
}

/** Normalize a relative chapter filename inside the book directory. */
export function sanitizeChapterPath(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .split('/')
    .filter((seg) => seg && seg !== '.' && seg !== '..')
    .join('/');
  if (!cleaned) return '';
  if (/\.(md|markdown)$/i.test(cleaned)) return cleaned;
  return `${cleaned}.md`;
}

/** Suggest the next numbered chapter file (`chapter_01.md`, `chapter_02.md`, ...). */
export function suggestNextChapterFile(parts: TocPart[]): string {
  let maxNum = 0;
  const used = new Set<string>();
  for (const part of parts) {
    for (const ch of part.chapters) {
      used.add(ch.file);
      const m = ch.file.match(/chapter_(\d+)\.md$/i);
      if (m) {
        const n = Number(m[1]);
        if (n > maxNum) maxNum = n;
      }
    }
  }
  let next = maxNum + 1;
  while (next < 999) {
    const candidate = `chapter_${String(next).padStart(2, '0')}.md`;
    if (!used.has(candidate)) return candidate;
    next += 1;
  }
  return `chapter_${Date.now()}.md`;
}

/** Suggest a sensible default label for a new chapter based on count & language. */
export function suggestChapterLabel(index1Based: number, lang: SupportedLang): string {
  return lang === 'en'
    ? `Chapter ${index1Based}. New Chapter`
    : `Глава ${index1Based}. Новая глава`;
}

/** Suggest a sensible default label for a new part based on count & language. */
export function suggestPartLabel(index1Based: number, lang: SupportedLang): string {
  const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  const num = numerals[index1Based - 1] ?? String(index1Based);
  return lang === 'en'
    ? `Part ${num}. New Part`
    : `Часть ${num}. Новый раздел`;
}

/** Extract `##` and `###` headings outside fenced code blocks as TOC sections. */
export function extractChapterSections(markdown: string): TocSection[] {
  const lines = markdown.split(/\r?\n/);
  const sections: TocSection[] = [];
  let inFence = false;
  let fenceMarker = '';

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!inFence) {
        inFence = true;
        fenceMarker = marker;
      } else if (marker === fenceMarker) {
        inFence = false;
        fenceMarker = '';
      }
      continue;
    }
    if (inFence) continue;

    const headingMatch = trimmed.match(/^(#{2,3})\s+(.+?)\s*#*$/);
    if (!headingMatch) continue;
    const rawHeading = headingMatch[2].trim();
    const label = plainHeadingText(rawHeading);
    if (!label) continue;
    const number = sectionNumberFromLabel(label);
    const anchor = headingSlug(rawHeading);
    sections.push({
      number,
      title: number === null ? label : null,
      label,
      anchor: anchor || null,
    });
  }
  return sections;
}

/** Generate or update contents.md while preserving any custom book introduction above `## Оглавление` / `## Contents`. */
export function tocToContentsMd(
  toc: Toc,
  meta: BookMeta,
  existingContents = '',
  lang: SupportedLang = 'ru'
): string {
  const title = meta.title.trim() || toc.title.trim() || (lang === 'en' ? 'Untitled Book' : 'Новая книга');
  const tocHeading = lang === 'en' ? '## Contents' : '## Оглавление';

  let intro = '';
  const trimmedExisting = existingContents.trim();
  if (trimmedExisting) {
    // NB: JS \b is ASCII-based and never matches after Cyrillic, so anchor the
    // end of the heading line instead of using \b.
    const markerMatch = trimmedExisting.match(/^##\s+(?:Оглавление|Contents)\s*$/im);
    if (markerMatch && markerMatch.index !== undefined) {
      const before = trimmedExisting.slice(0, markerMatch.index).trimEnd();
      if (/^#\s+/m.test(before)) {
        intro = before.replace(/^#\s+.*$/m, `# ${title}`);
      } else if (before) {
        intro = `# ${title}\n\n${before}`;
      }
    }
  }

  if (!intro) {
    const desc = meta.description.trim() || meta.subtitle.trim();
    intro = desc ? `# ${title}\n\n*${desc}*` : `# ${title}`;
  }

  const bodyLines: string[] = [intro, '', tocHeading, ''];
  for (const part of toc.parts) {
    bodyLines.push(`### ${part.label.trim() || (lang === 'en' ? 'Part' : 'Часть')}`);
    for (const ch of part.chapters) {
      if (!ch.file.trim()) continue;
      bodyLines.push(`- [${ch.label.trim() || ch.file}](${ch.file.trim()})`);
    }
    bodyLines.push('');
  }

  return `${bodyLines.join('\n').trimEnd()}\n`;
}

/** Starter markdown scaffold for a newly created chapter file. */
export function starterChapterMarkdown(chapter: TocChapter, lang: SupportedLang = 'ru'): string {
  const lines: string[] = [`# ${chapter.label.trim() || chapter.file}`, ''];
  if (chapter.sections.length > 0) {
    for (const sec of chapter.sections) {
      lines.push(`## ${sec.label}`, '', lang === 'en' ? 'Section text…' : 'Текст раздела…', '');
    }
  } else {
    const secHeading = lang === 'en' ? '## Introduction' : '## Введение';
    const prompt =
      lang === 'en'
        ? 'Write your chapter content here. Formulas like $f(x) = \\int_a^b g(t)\\,dt$ and display blocks `$$…$$` are supported.'
        : 'Начните писать текст главы. Поддерживаются строчные формулы $f(x) = \\int_a^b g(t)\\,dt$ и блочные формулы `$$…$$`.';
    lines.push(secHeading, '', prompt, '');
  }
  return `${lines.join('\n').trimEnd()}\n`;
}

export interface NewBookPreset {
  id: 'blank' | 'course' | 'reference';
  parts: TocPart[];
}

export function getNewBookPresets(lang: SupportedLang): NewBookPreset[] {
  if (lang === 'en') {
    return [
      {
        id: 'course',
        parts: [
          {
            label: 'Part I. Foundations',
            chapters: [
              { id: 'ch-1', label: 'Chapter 1. Introduction', file: 'chapter_01.md', sections: [] },
              { id: 'ch-2', label: 'Chapter 2. Core Definitions', file: 'chapter_02.md', sections: [] },
            ],
          },
          {
            label: 'Part II. Main Theory',
            chapters: [
              { id: 'ch-3', label: 'Chapter 3. Theorems and Proofs', file: 'chapter_03.md', sections: [] },
              { id: 'ch-4', label: 'Chapter 4. Worked Examples', file: 'chapter_04.md', sections: [] },
            ],
          },
        ],
      },
      {
        id: 'reference',
        parts: [
          {
            label: 'Part I. Handbook',
            chapters: [
              { id: 'ch-1', label: 'Chapter 1. Overview', file: 'chapter_01.md', sections: [] },
              { id: 'ch-2', label: 'Chapter 2. Formulas & Rules', file: 'chapter_02.md', sections: [] },
              { id: 'ch-3', label: 'Chapter 3. Practice Problems', file: 'chapter_03.md', sections: [] },
            ],
          },
        ],
      },
      {
        id: 'blank',
        parts: [
          {
            label: 'Part I. Main',
            chapters: [
              { id: 'ch-1', label: 'Chapter 1. Start Here', file: 'chapter_01.md', sections: [] },
            ],
          },
        ],
      },
    ];
  }

  return [
    {
      id: 'course',
      parts: [
        {
          label: 'Часть I. Основные понятия',
          chapters: [
            { id: 'ch-1', label: 'Глава 1. Введение', file: 'chapter_01.md', sections: [] },
            { id: 'ch-2', label: 'Глава 2. Базовые определения и свойства', file: 'chapter_02.md', sections: [] },
          ],
        },
        {
          label: 'Часть II. Основная теория',
          chapters: [
            { id: 'ch-3', label: 'Глава 3. Основные теоремы', file: 'chapter_03.md', sections: [] },
            { id: 'ch-4', label: 'Глава 4. Примеры и задачи', file: 'chapter_04.md', sections: [] },
          ],
        },
      ],
    },
    {
      id: 'reference',
      parts: [
        {
          label: 'Часть I. Справочник',
          chapters: [
            { id: 'ch-1', label: 'Глава 1. Обзор темы', file: 'chapter_01.md', sections: [] },
            { id: 'ch-2', label: 'Глава 2. Формулы и правила', file: 'chapter_02.md', sections: [] },
            { id: 'ch-3', label: 'Глава 3. Задачи для самопроверки', file: 'chapter_03.md', sections: [] },
          ],
        },
      ],
    },
    {
      id: 'blank',
      parts: [
        {
          label: 'Часть I. Основная',
          chapters: [
            { id: 'ch-1', label: 'Глава 1. Начало', file: 'chapter_01.md', sections: [] },
          ],
        },
      ],
    },
  ];
}

/** Build the complete file bundle (`book.yaml`, `toc.yaml`, `contents.md`, chapters, optional cover) for `saveBook`. */
export function buildNewBookFiles(options: {
  meta: BookMeta;
  toc: Toc;
  coverFile?: { ext: string; base64: string } | null;
  lang?: SupportedLang;
}): BookFile[] {
  const lang = options.lang ?? 'ru';
  const coverRel = options.coverFile ? `cover.${options.coverFile.ext}` : options.meta.cover;
  const normalizedMeta: BookMeta = {
    ...options.meta,
    cover: coverRel,
    updated: options.meta.updated || new Date().toISOString().slice(0, 10),
  };

  const normalizedParts: TocPart[] = options.toc.parts
    .map((part) => ({
      label: part.label.trim() || (lang === 'en' ? 'Part' : 'Часть'),
      chapters: part.chapters
        .map((ch) => {
          const file = sanitizeChapterPath(ch.file);
          return {
            ...ch,
            id: file ? chapterIdFromFile(file) : ch.id,
            label: ch.label.trim() || file,
            file,
          };
        })
        .filter((ch) => Boolean(ch.file)),
    }))
    .filter((part) => part.chapters.length > 0 || part.label.trim() !== '');

  const normalizedToc: Toc = {
    title: normalizedMeta.title || options.toc.title,
    parts: normalizedParts,
  };

  const files: BookFile[] = [];
  const bookYaml = serializeBookMeta(normalizedMeta);
  if (bookYaml) {
    files.push({ path: 'book.yaml', content: bookYaml });
  }
  files.push({ path: 'toc.yaml', content: tocToYaml(normalizedToc) });
  files.push({
    path: 'contents.md',
    content: tocToContentsMd(normalizedToc, normalizedMeta, '', lang),
  });

  const seenFiles = new Set<string>(['book.yaml', 'toc.yaml', 'contents.md']);
  for (const part of normalizedToc.parts) {
    for (const ch of part.chapters) {
      if (seenFiles.has(ch.file)) continue;
      seenFiles.add(ch.file);
      files.push({
        path: ch.file,
        content: starterChapterMarkdown(ch, lang),
      });
    }
  }

  if (options.coverFile) {
    files.push({
      path: `cover.${options.coverFile.ext}`,
      content: options.coverFile.base64,
      encoding: 'base64',
    });
  }

  return files;
}
