import { buildAnnotationDocKey, loadAnnotations, normalizeAnnotationCategory, type AnnotationCategory, type TextAnnotation } from './annotations';

export interface BookBookmark {
  id: string;
  file: string;
  chapterLabel: string;
  headingSlug: string;
  headingLabel: string;
  scrollTop: number;
  createdAt: number;
}

const BOOKMARKS_PREFIX = 'matanviewer_bookmarks:';

export function buildBookmarksKey(bookKey: string): string {
  return `${BOOKMARKS_PREFIX}${bookKey}`;
}

export function createBookmarkId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `bm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function isValidBookmark(item: unknown): item is BookBookmark {
  if (!item || typeof item !== 'object') return false;
  const b = item as Partial<BookBookmark>;
  return (
    typeof b.id === 'string' &&
    typeof b.file === 'string' &&
    typeof b.chapterLabel === 'string' &&
    typeof b.headingSlug === 'string' &&
    typeof b.headingLabel === 'string' &&
    typeof b.scrollTop === 'number' &&
    typeof b.createdAt === 'number'
  );
}

export function loadBookmarks(bookKey: string): BookBookmark[] {
  if (!bookKey) return [];
  try {
    const raw = localStorage.getItem(buildBookmarksKey(bookKey));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter(isValidBookmark) : [];
  } catch {
    return [];
  }
}

export function saveBookmarks(bookKey: string, items: BookBookmark[]): void {
  if (!bookKey) return;
  try {
    const key = buildBookmarksKey(bookKey);
    if (items.length === 0) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(items));
    }
  } catch {
    // ignore quota / storage errors
  }
}

/** Move a bookmark immediately before or after another bookmark. */
export function reorderBookmarks(
  items: BookBookmark[],
  fromId: string,
  toId: string,
  position: 'before' | 'after' = 'before',
): BookBookmark[] {
  if (!fromId || !toId || fromId === toId) return items;
  const fromIdx = items.findIndex((item) => item.id === fromId);
  const toIdx = items.findIndex((item) => item.id === toId);
  if (fromIdx < 0 || toIdx < 0) return items;

  const moved = items[fromIdx];
  const rest = items.filter((_, index) => index !== fromIdx);
  const anchorIdx = rest.findIndex((item) => item.id === toId);
  if (anchorIdx < 0) return items;
  const insertIdx = position === 'after' ? anchorIdx + 1 : anchorIdx;
  if (insertIdx === fromIdx) return items;

  const next = [...rest];
  next.splice(insertIdx, 0, moved);
  return next;
}

export interface StudyNotesExportOptions {
  bookTitle: string;
  bookKey: string;
  chapters: { file: string; label: string }[];
  bookmarks: BookBookmark[];
  labels: {
    heading: string;
    bookmarksSection: string;
    notesSection: string;
    phraseLabel: string;
    paragraphLabel: string;
    linePrefix?: string;
    categories?: Record<AnnotationCategory, string>;
    empty: string;
  };
}

/** Collect all bookmarks and per-chapter Markdown annotations of the current book into one .md document. */
export function buildStudyNotesMarkdown(opts: StudyNotesExportOptions): string {
  const lines: string[] = [`# ${opts.labels.heading}: ${opts.bookTitle}`, ''];
  let hasContent = false;

  if (opts.bookmarks.length > 0) {
    hasContent = true;
    lines.push(`## ${opts.labels.bookmarksSection}`, '');
    for (const bm of opts.bookmarks) {
      const target = bm.headingLabel && bm.headingLabel !== bm.chapterLabel
        ? `${bm.chapterLabel} — ${bm.headingLabel}`
        : bm.chapterLabel;
      const anchor = bm.headingSlug ? `#${bm.headingSlug}` : '';
      lines.push(`- [${target}](${bm.file}${anchor})`);
    }
    lines.push('');
  }

  const chapterNotes: { label: string; file: string; items: TextAnnotation[] }[] = [];
  for (const ch of opts.chapters) {
    const items = loadAnnotations(buildAnnotationDocKey(opts.bookKey, { file: ch.file }));
    if (items.length > 0) {
      chapterNotes.push({ label: ch.label, file: ch.file, items });
    }
  }

  if (chapterNotes.length > 0) {
    hasContent = true;
    lines.push(`## ${opts.labels.notesSection}`, '');
    for (const group of chapterNotes) {
      lines.push(`### ${group.label} (\`${group.file}\`)`, '');
      for (const ann of group.items) {
        const kind = ann.targetType === 'phrase' ? opts.labels.phraseLabel : opts.labels.paragraphLabel;
        const cat = normalizeAnnotationCategory(ann.category);
        const catLabel = opts.labels.categories?.[cat];
        const prefix = catLabel ? `[${catLabel}] ` : '';
        const quote = (ann.targetType === 'phrase' && ann.phrase ? ann.phrase : ann.blockSnippet).trim();
        lines.push(`**${prefix}${kind}** *(${opts.labels.linePrefix ?? 'L'}${ann.blockLine})*`);
        if (quote) {
          lines.push(`> ${quote}`);
        }
        lines.push('', ann.markdown.trim(), '', '---', '');
      }
    }
  }

  if (!hasContent) {
    lines.push(opts.labels.empty, '');
  }

  return lines.join('\n');
}
