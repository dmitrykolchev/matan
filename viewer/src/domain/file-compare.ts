import { monacoLanguageForFile } from './file-types';
import { isLibraryDocPath, makeLibraryDocPath, parseLibraryDocPath } from './libraries';
import type { OpenDocTab } from './open-tabs';
import type { TabDocBuffer } from './tab-buffers';
import { computeLineDiff, summarizeDiffStats } from './text-diff';
import type { Toc } from './toc';

export type CompareFileKind =
  | 'active'
  | 'tab'
  | 'chapter'
  | 'book-file'
  | 'library'
  | 'external'
  | 'local-file';

export interface CompareFileRef {
  /** Stable unique identifier used as dropdown value and deduplication key. */
  id: string;
  label: string;
  /** Book-relative path, absolute path, or `lib:<id>::<relPath>` token. */
  path: string;
  kind: CompareFileKind;
  dirty?: boolean;
  language?: string;
  libraryId?: string;
  relPath?: string;
  /** In-memory content when available (e.g. active doc, dirty tab buffer, browser File upload). */
  content?: string;
}

export interface CompareStatsSummary {
  added: number;
  removed: number;
  unchanged: number;
  changed: boolean;
  identical: boolean;
  skipped: boolean;
}

export const MAX_COMPARE_BYTES = 2 * 1024 * 1024;
export const MAX_STATS_CHARS = 250_000;

/** Determine Monaco syntax language for a compared file path. */
export function detectCompareLanguage(filePath: string): string {
  if (!filePath) return 'plaintext';
  const clean = isLibraryDocPath(filePath)
    ? parseLibraryDocPath(filePath)?.relPath ?? filePath
    : filePath;
  return monacoLanguageForFile(clean) || 'plaintext';
}

/**
 * Guard against loading dense binary text into Monaco Diff Editor.
 * Matches the server heuristic (more than 32 NUL bytes in the first 4 KiB).
 */
export function isLikelyBinaryText(text: string): boolean {
  const len = Math.min(text.length, 4096);
  let nuls = 0;
  for (let i = 0; i < len; i += 1) {
    if (text.charCodeAt(i) === 0) {
      nuls += 1;
      if (nuls > 32) return true;
    }
  }
  return false;
}

export function normalizeCompareNewlines(text: string): string {
  return String(text ?? '').replace(/\r\n?/g, '\n');
}

/**
 * Compute lightweight diff statistics for the modal header badge.
 * Skips full LCS diff on very large files to keep the UI responsive while
 * Monaco's worker computes the interactive diff asynchronously.
 */
export function computeCompareStats(
  original: string,
  modified: string,
  ignoreTrimWhitespace = false,
): CompareStatsSummary {
  const normA = normalizeCompareNewlines(original);
  const normB = normalizeCompareNewlines(modified);

  const cmpA = ignoreTrimWhitespace
    ? normA
        .split('\n')
        .map((l) => l.trim())
        .join('\n')
    : normA;
  const cmpB = ignoreTrimWhitespace
    ? normB
        .split('\n')
        .map((l) => l.trim())
        .join('\n')
    : normB;

  if (cmpA === cmpB) {
    const lineCount = cmpA === '' ? 0 : cmpA.split('\n').length;
    return {
      added: 0,
      removed: 0,
      unchanged: lineCount,
      changed: false,
      identical: true,
      skipped: false,
    };
  }

  if (normA.length + normB.length > MAX_STATS_CHARS) {
    return {
      added: 0,
      removed: 0,
      unchanged: 0,
      changed: true,
      identical: false,
      skipped: true,
    };
  }

  const linesA = ignoreTrimWhitespace ? cmpA : normA;
  const linesB = ignoreTrimWhitespace ? cmpB : normB;
  const stats = summarizeDiffStats(computeLineDiff(linesA, linesB));
  return {
    added: stats.added,
    removed: stats.removed,
    unchanged: stats.unchanged,
    changed: stats.changed,
    identical: !stats.changed,
    skipped: false,
  };
}

export function swapComparePair<T>(left: T, right: T): [T, T] {
  return [right, left];
}

export interface BuildCompareCandidatesParams {
  activeDoc: {
    file: string;
    label: string;
    content: string;
    dirty: boolean;
    external?: boolean;
  } | null;
  openTabs: readonly OpenDocTab[];
  tabBuffers: ReadonlyMap<string, TabDocBuffer>;
  toc: Toc | null;
  contentsFile?: string;
}

/**
 * Build a deduplicated, prioritized list of files available for quick picking
 * in the file comparison modal: active document first, then other open tabs
 * (carrying live unsaved buffers when present), then remaining TOC chapters.
 */
export function buildCompareCandidates(
  params: BuildCompareCandidatesParams,
): CompareFileRef[] {
  const out: CompareFileRef[] = [];
  const seen = new Set<string>();

  const pushUnique = (ref: CompareFileRef) => {
    if (!ref.id || seen.has(ref.id)) return;
    seen.add(ref.id);
    out.push(ref);
  };

  if (params.activeDoc?.file) {
    const file = params.activeDoc.file;
    const lib = isLibraryDocPath(file) ? parseLibraryDocPath(file) : null;
    pushUnique({
      id: file,
      label: params.activeDoc.label || file,
      path: file,
      kind: 'active',
      dirty: params.activeDoc.dirty,
      language: detectCompareLanguage(file),
      libraryId: lib?.libraryId,
      relPath: lib?.relPath,
      content: params.activeDoc.content,
    });
  }

  for (const tab of params.openTabs) {
    const buf = params.tabBuffers.get(tab.path) ?? params.tabBuffers.get(tab.id);
    const lib = isLibraryDocPath(tab.path) ? parseLibraryDocPath(tab.path) : null;
    pushUnique({
      id: tab.path,
      label: tab.label || tab.path,
      path: tab.path,
      kind: lib ? 'library' : tab.kind === 'file' ? 'external' : 'tab',
      dirty: Boolean(buf?.dirty || tab.dirty),
      language: detectCompareLanguage(tab.path),
      libraryId: lib?.libraryId,
      relPath: lib?.relPath,
      content: buf ? buf.content : undefined,
    });
  }

  if (params.contentsFile) {
    const buf = params.tabBuffers.get(params.contentsFile);
    pushUnique({
      id: params.contentsFile,
      label: params.contentsFile,
      path: params.contentsFile,
      kind: 'book-file',
      dirty: Boolean(buf?.dirty),
      language: detectCompareLanguage(params.contentsFile),
      content: buf ? buf.content : undefined,
    });
  }

  if (params.toc) {
    for (const part of params.toc.parts) {
      for (const ch of part.chapters) {
        if (!ch.file) continue;
        const buf = params.tabBuffers.get(ch.file);
        pushUnique({
          id: ch.file,
          label: ch.label || ch.file,
          path: ch.file,
          kind: 'chapter',
          dirty: Boolean(buf?.dirty),
          language: detectCompareLanguage(ch.file),
          content: buf ? buf.content : undefined,
        });
      }
    }
  }

  return out;
}

/** Build a CompareFileRef for an arbitrary library tree file row. */
export function buildLibraryCompareRef(
  libraryId: string,
  relPath: string,
  label: string,
  tabBuffers?: ReadonlyMap<string, TabDocBuffer>,
): CompareFileRef {
  // must match the tree/tab docKey format: makeLibraryDocPath percent-encodes
  // the id, so a raw token would never match `compareSelectedPath === docKey`
  const token = makeLibraryDocPath(libraryId, relPath);
  const buf = tabBuffers?.get(token);
  return {
    id: token,
    label: label || relPath,
    path: token,
    kind: 'library',
    dirty: Boolean(buf?.dirty),
    language: detectCompareLanguage(relPath),
    libraryId,
    relPath,
    content: buf ? buf.content : undefined,
  };
}

/** Build a CompareFileRef for an arbitrary disk/local file picked by the user. */
export function buildDiskCompareRef(
  filePath: string,
  label: string,
  content?: string,
  kind: CompareFileKind = 'external',
): CompareFileRef {
  return {
    id: kind === 'local-file' ? `local:${label}:${Date.now()}` : filePath,
    label: label || filePath,
    path: filePath,
    kind,
    dirty: false,
    language: detectCompareLanguage(label || filePath),
    content,
  };
}
