export type EditableBlockKind = 'paragraph' | 'callout' | 'heading' | 'quote' | 'list' | 'code';

export interface EditableBlockTarget {
  kind: EditableBlockKind;
  /** 1-based inclusive start line in the document source. */
  startLine: number;
  /** 1-based inclusive end line in the document source. */
  endLine: number;
  /** Exact raw Markdown slice captured when editing started (normalized to LF). */
  source: string;
}

export type BlockReplaceResult =
  | { ok: true; next: string }
  | { ok: false; reason: 'invalid-range' | 'conflict' };

/** Map a parsed Markdown block type to its inline-editable kind, if supported. */
export function editableBlockKindForType(type: string): EditableBlockKind | null {
  switch (type) {
    case 'p':
      return 'paragraph';
    case 'h1':
    case 'h2':
    case 'h3':
    case 'h4':
    case 'h5':
    case 'h6':
      return 'heading';
    case 'quote':
      return 'quote';
    case 'ul':
    case 'ol':
    case 'checklist':
      return 'list';
    case 'code':
    case 'mermaid':
      return 'code';
    default:
      return null;
  }
}

/** Normalize CRLF/CR line endings to LF for safe comparison and slicing. */
export function normalizeLineEndings(text: string): string {
  return text.replace(/\r\n?/g, '\n');
}

/** Extract lines `startLine..endLine` (1-based inclusive) as an LF-normalized string. */
export function extractSourceLineRange(
  source: string,
  startLine: number,
  endLine: number,
): string {
  if (!source) return '';
  if (!Number.isInteger(startLine) || !Number.isInteger(endLine) || startLine < 1 || endLine < startLine) {
    return '';
  }
  const lines = normalizeLineEndings(source).split('\n');
  if (startLine > lines.length) return '';
  const clampedEnd = Math.min(endLine, lines.length);
  return lines.slice(startLine - 1, clampedEnd).join('\n');
}

/**
 * Replace a verified 1-based inclusive line range inside `source` while preserving
 * the document's original line-ending style (`\r\n` vs `\n`).
 *
 * - Returns `{ ok: false, reason: 'conflict' }` if the current lines no longer
 *   match `target.source` (e.g., concurrent edit in split-pane Monaco editor).
 * - If `nextBlockSource` is blank/whitespace-only, deletes the block cleanly
 *   and collapses a duplicate adjacent blank line so formatting stays neat.
 */
export function replaceSourceLineRange(
  source: string,
  target: EditableBlockTarget,
  nextBlockSource: string,
): BlockReplaceResult {
  const { startLine, endLine } = target;
  if (!Number.isInteger(startLine) || !Number.isInteger(endLine) || startLine < 1 || endLine < startLine) {
    return { ok: false, reason: 'invalid-range' };
  }

  const eol = source.includes('\r\n') ? '\r\n' : '\n';
  const lines = normalizeLineEndings(source).split('\n');
  if (startLine > lines.length || endLine > lines.length) {
    return { ok: false, reason: 'conflict' };
  }

  const currentSlice = lines.slice(startLine - 1, endLine).join('\n');
  const expectedSlice = normalizeLineEndings(target.source);
  if (currentSlice !== expectedSlice) {
    return { ok: false, reason: 'conflict' };
  }

  const normalizedNext = normalizeLineEndings(nextBlockSource).replace(/\n+$/, '');
  const isDeleting = normalizedNext.trim().length === 0;

  let spliceStart = startLine - 1;
  let deleteCount = endLine - startLine + 1;
  let replacement: string[];

  if (isDeleting) {
    replacement = [];
    // Collapse one redundant blank line adjacent to the deleted block so we do
    // not leave double empty separators behind.
    const hasBlankBefore = spliceStart > 0 && lines[spliceStart - 1].trim() === '';
    const hasBlankAfter = spliceStart + deleteCount < lines.length && lines[spliceStart + deleteCount].trim() === '';
    if (hasBlankAfter && (hasBlankBefore || spliceStart === 0)) {
      deleteCount += 1;
    } else if (hasBlankBefore && spliceStart + deleteCount === lines.length) {
      spliceStart -= 1;
      deleteCount += 1;
    }
  } else {
    replacement = normalizedNext.split('\n');
  }

  const updated = lines.slice();
  updated.splice(spliceStart, deleteCount, ...replacement);
  return { ok: true, next: updated.join(eol) };
}
