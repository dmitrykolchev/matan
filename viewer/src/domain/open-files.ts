import type { OpenFile } from './api';

/**
 * Formats an abbreviated parent folder path for display beneath an opened
 * file name so files with identical names from different directories remain
 * distinguishable without crowding the narrow sidebar.
 */
export function formatParentDir(filePath: string, maxSegments = 2): string {
  if (!filePath || /^(local-file|drop):/i.test(filePath)) return '';
  const normalized = filePath.replace(/\\/g, '/').replace(/\/+$/, '');
  const parts = normalized.split('/').filter(Boolean);
  if (parts.length <= 1) return '';
  const dirParts = parts.slice(0, -1);
  if (dirParts.length <= maxSegments) {
    return normalized.startsWith('/') && !/^[A-Za-z]:/.test(dirParts[0] ?? '')
      ? `/${dirParts.join('/')}`
      : dirParts.join('/');
  }
  return `…/${dirParts.slice(-maxSegments).join('/')}`;
}

export type SidebarHeaderKind = 'open-files' | 'book-contents';

export function sidebarHeaderKind(isExternalDoc: boolean): SidebarHeaderKind {
  return isExternalDoc ? 'open-files' : 'book-contents';
}

export type RemoveOpenFileDecision =
  | { kind: 'keep' }
  | { kind: 'open-file'; path: string }
  | { kind: 'return-to-book' }
  | { kind: 'start-screen' };

/**
 * Decides what document (or screen) to display after removing an entry from
 * the Opened Files list. Avoids leaving the reader on an empty "missing file"
 * error screen when they intentionally closed the active file.
 */
export function pickNextAfterClose(options: {
  removedPath: string;
  activeFile: string | null;
  remaining: OpenFile[];
  hasActiveBook: boolean;
}): RemoveOpenFileDecision {
  const { removedPath, activeFile, remaining, hasActiveBook } = options;
  if (activeFile !== removedPath) return { kind: 'keep' };
  const nextReadable = remaining.find((file) => !file.missing);
  if (nextReadable) return { kind: 'open-file', path: nextReadable.path };
  if (hasActiveBook) return { kind: 'return-to-book' };
  return { kind: 'start-screen' };
}
