import type { MarkdownBlock } from '../components/common/markdown';

export type AnnotationTargetType = 'paragraph' | 'phrase';
export type AnnotationCategory = 'note' | 'important' | 'question';

export function normalizeAnnotationCategory(value: unknown): AnnotationCategory {
  if (value === 'important' || value === 'question') return value;
  return 'note';
}

export interface TextAnnotation {
  id: string;
  targetType: AnnotationTargetType;
  /** Semantic category: neutral note, important/exam, or question/unclear. */
  category?: AnnotationCategory;
  /** 1-based startLine from parseMarkdownBlocks. */
  blockLine: number;
  /** Normalized plain-text snippet of the target block (for resilient re-anchoring). */
  blockSnippet: string;
  /** Selected phrase text when targetType === 'phrase'. */
  phrase?: string;
  /** Context before the phrase inside the block to disambiguate repeated phrases. */
  phrasePrefix?: string;
  /** Context after the phrase inside the block to disambiguate repeated phrases. */
  phraseSuffix?: string;
  /** Markdown (+ LaTeX) body of the user's annotation. */
  markdown: string;
  createdAt: number;
  updatedAt: number;
}

export interface AnnotationAnchorRequest {
  targetType: AnnotationTargetType;
  category?: AnnotationCategory;
  blockLine: number;
  blockSnippet: string;
  phrase?: string;
  phrasePrefix?: string;
  phraseSuffix?: string;
}

const ANNOTATIONS_PREFIX = 'matanviewer_annotations:';

// the storage prefix of every annotation of one book; the key migration uses
// it to move the whole book at once
export function buildAnnotationsBookPrefix(bookKey: string): string {
  return `${ANNOTATIONS_PREFIX}${bookKey}:`;
}

// the annotation storage key of a document: the stable per-book key (not the
// absolute folder path) keeps the notes attached to the book when its folder is
// renamed or moved
export function buildAnnotationDocKey(
  bookKey: string,
  doc: { file: string; external?: boolean } | null | undefined
): string | null {
  if (!doc?.file) return null;
  return doc.external
    ? `${ANNOTATIONS_PREFIX}ext:${doc.file}`
    : `${ANNOTATIONS_PREFIX}${bookKey}:${doc.file}`;
}

// the pre-bookKey storage key (absolute book path): kept to migrate existing
// notes forward on first open
export function legacyAnnotationDocKey(
  rootPath: string,
  doc: { file: string; external?: boolean } | null | undefined
): string | null {
  if (!rootPath || !doc?.file || doc.external) return null;
  return `${ANNOTATIONS_PREFIX}${rootPath}:${doc.file}`;
}

export function loadAnnotations(docKey: string | null): TextAnnotation[] {
  if (!docKey) return [];
  try {
    const raw = localStorage.getItem(docKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidAnnotation).map((item) => ({
      ...item,
      category: normalizeAnnotationCategory(item.category),
    }));
  } catch {
    return [];
  }
}

/** Count saved annotations for a chapter, falling back to legacy path-keyed storage if needed. */
export function countChapterAnnotations(bookKey: string, rootPath: string, file: string): number {
  const key = buildAnnotationDocKey(bookKey, { file });
  if (key && localStorage.getItem(key) !== null) {
    return loadAnnotations(key).length;
  }
  const legacy = legacyAnnotationDocKey(rootPath, { file });
  if (legacy && localStorage.getItem(legacy) !== null) {
    return loadAnnotations(legacy).length;
  }
  return 0;
}

export function saveAnnotations(docKey: string | null, items: TextAnnotation[]): void {
  if (!docKey) return;
  try {
    if (items.length === 0) {
      localStorage.removeItem(docKey);
    } else {
      localStorage.setItem(docKey, JSON.stringify(items));
    }
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

function isValidAnnotation(item: unknown): item is TextAnnotation {
  if (!item || typeof item !== 'object') return false;
  const a = item as Partial<TextAnnotation>;
  return (
    typeof a.id === 'string' &&
    (a.targetType === 'paragraph' || a.targetType === 'phrase') &&
    typeof a.blockLine === 'number' &&
    typeof a.blockSnippet === 'string' &&
    typeof a.markdown === 'string'
  );
}

export function createAnnotationId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `ann-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function normalizeAnnotationText(text: string): string {
  return (text || '').replace(/\s+/g, ' ').trim();
}

export function makeBlockSnippet(text: string, maxLen = 90): string {
  const norm = normalizeAnnotationText(text);
  if (norm.length <= maxLen) return norm;
  return norm.slice(0, maxLen).trim();
}

export function stripBlockMarkdownForSnippet(block: MarkdownBlock): string {
  if (block.text) return makeBlockSnippet(block.text.replace(/[*_`>#~[\]]/g, ''));
  if (block.blocks?.length) {
    return makeBlockSnippet(block.blocks.map((b) => stripBlockMarkdownForSnippet(b)).join(' '));
  }
  if (block.items?.length) {
    return makeBlockSnippet(block.items.map((it) => it.text).join(' '));
  }
  if (block.header?.length) {
    return makeBlockSnippet(block.header.map((c) => c.text).join(' | '));
  }
  return makeBlockSnippet(block.alt || '');
}

/**
 * Resolve an annotation's target `[data-line]` block inside the current DOM / parsed blocks.
 * Prefers exact `blockLine` when its text still matches; falls back to snippet matching if lines shifted.
 */
export function resolveAnnotationLine(
  blockInfos: readonly { line: number; text: string }[],
  ann: TextAnnotation
): number | null {
  if (blockInfos.length === 0) return null;
  const snippet = normalizeAnnotationText(ann.blockSnippet);
  const exact = blockInfos.find((b) => b.line === ann.blockLine);
  if (exact) {
    if (!snippet) return exact.line;
    const exactNorm = normalizeAnnotationText(exact.text);
    const probe = snippet.slice(0, Math.min(32, snippet.length));
    if (exactNorm.includes(probe) || (ann.phrase && exactNorm.includes(normalizeAnnotationText(ann.phrase)))) {
      return exact.line;
    }
  }

  // Fallback 1: find block containing the exact annotated phrase + prefix/suffix if available
  if (ann.targetType === 'phrase' && ann.phrase) {
    const phraseNorm = normalizeAnnotationText(ann.phrase);
    const ctxProbe = normalizeAnnotationText(`${ann.phrasePrefix || ''}${ann.phrase}${ann.phraseSuffix || ''}`);
    if (ctxProbe.length > phraseNorm.length) {
      const ctxMatch = blockInfos.find((b) => normalizeAnnotationText(b.text).includes(ctxProbe));
      if (ctxMatch) return ctxMatch.line;
    }
    const phraseMatch = blockInfos.find((b) => normalizeAnnotationText(b.text).includes(phraseNorm));
    if (phraseMatch) return phraseMatch.line;
  }

  // Fallback 2: find block matching snippet prefix
  if (snippet) {
    const probe = snippet.slice(0, Math.min(36, snippet.length));
    const snippetMatch = blockInfos.find((b) => normalizeAnnotationText(b.text).includes(probe));
    if (snippetMatch) return snippetMatch.line;
  }

  // Fallback 3: exact line if it still exists
  return exact ? exact.line : null;
}
