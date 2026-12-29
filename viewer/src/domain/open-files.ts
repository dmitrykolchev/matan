import type { OpenFile } from './api';
import { isLibraryDocPath, parseLibraryDocPath } from './libraries';

export function isDraftPath(filePath: string): boolean {
  return /^draft:/i.test(filePath);
}

// Opening is determined by the document path, not by the tab's display kind:
// book paths are relative to the current book, while library, absolute and
// browser-local paths have their own external representation.
export function isExternalDocumentPath(file: string): boolean {
  return (
    isLibraryDocPath(file) ||
    isDraftPath(file) ||
    /^(local-file|drop):/i.test(file) ||
    file.startsWith('/') ||
    /^[A-Za-z]:[\\/]/.test(file) ||
    /^\\\\/.test(file)
  );
}

/**
 * Normalizes a markdown file name, appending `.md` unless it already has a
 * supported text/markdown extension.
 */
export function ensureMarkdownExtension(rawName: string, fallback = 'untitled.md'): string {
  const cleaned = String(rawName || '')
    .trim()
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '')
    .replace(/^\.+/, '')
    .trim();
  if (!cleaned) return fallback;
  if (/\.(md|markdown|txt)$/i.test(cleaned)) return cleaned;
  return `${cleaned.replace(/\.+$/, '') || fallback.replace(/\.[^.]+$/, '')}.md`;
}

/**
 * Extracts a clean suggested filename from the first markdown heading if present.
 */
export function suggestMarkdownFileName(content: string, fallback = 'untitled.md'): string {
  const match = String(content || '').match(/^\s{0,3}#{1,6}\s+(.+?)(?:\s+#+)?\s*$/m);
  if (!match) return ensureMarkdownExtension(fallback);
  const heading = match[1]
    .replace(/[*_`~[\]]+/g, '')
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 64);
  if (!heading) return ensureMarkdownExtension(fallback);
  return ensureMarkdownExtension(heading, fallback);
}

/**
 * Joins a directory path and filename using the directory's native separator.
 */
export function joinSavePath(directory: string, fileName: string): string {
  const name = ensureMarkdownExtension(fileName);
  const dir = String(directory || '').trim().replace(/[\\/]+$/, '');
  if (!dir) return name;
  const sep = dir.includes('\\') && !dir.includes('/') ? '\\' : '/';
  return `${dir}${sep}${name}`;
}

/**
 * Splits an arbitrary path into parent directory and base file name.
 */
export function splitSaveTarget(filePath: string, fallbackDir = ''): { directory: string; fileName: string } {
  if (!filePath || /^(local-file|drop|draft):/i.test(filePath)) {
    const rawName = filePath.replace(/^(local-file|drop|draft):/i, '');
    return {
      directory: fallbackDir,
      fileName: ensureMarkdownExtension(rawName),
    };
  }
  // Library documents have a virtual path (`lib:library::relative/file.md`).
  // Only the relative part names the file; the virtual prefix is not a save
  // directory and must not leak into the suggested name.
  const library = parseLibraryDocPath(filePath);
  if (library) {
    const lastSep = Math.max(library.relPath.lastIndexOf('/'), library.relPath.lastIndexOf('\\'));
    return {
      directory: fallbackDir,
      fileName: ensureMarkdownExtension(library.relPath.slice(lastSep + 1)),
    };
  }
  const lastSep = Math.max(filePath.lastIndexOf('/'), filePath.lastIndexOf('\\'));
  if (lastSep < 0) {
    return { directory: fallbackDir, fileName: ensureMarkdownExtension(filePath) };
  }
  const dir = filePath.slice(0, lastSep) || (filePath.startsWith('/') ? '/' : fallbackDir);
  const name = filePath.slice(lastSep + 1);
  return {
    directory: dir,
    fileName: ensureMarkdownExtension(name),
  };
}

/**
 * Generates a unique virtual key and display label for a new unsaved draft file.
 */
export function nextDraftEntry(existingPaths: string[], baseTitle = 'untitled'): { path: string; name: string } {
  const used = new Set(existingPaths);
  const cleanTitle = baseTitle.replace(/\.[^.]+$/, '').trim() || 'untitled';
  for (let i = 1; i < 1000; i++) {
    const suffix = i === 1 ? '' : `-${i}`;
    const labelSuffix = i === 1 ? '' : ` ${i}`;
    const virtualPath = `draft:untitled${suffix}.md`;
    const name = `${cleanTitle}${labelSuffix}.md`;
    if (!used.has(virtualPath)) {
      return { path: virtualPath, name };
    }
  }
  const ts = Date.now();
  return { path: `draft:untitled-${ts}.md`, name: `${cleanTitle}-${ts}.md` };
}

/**
 * Formats an abbreviated parent folder path for display beneath an opened
 * file name so files with identical names from different directories remain
 * distinguishable without crowding the narrow sidebar.
 */
export function formatParentDir(filePath: string, maxSegments = 2): string {
  if (!filePath || /^(local-file|drop|draft):/i.test(filePath)) return '';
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

export interface QuickSaveDir {
  path: string;
  label: string;
}

/**
 * Builds a deduplicated list of quick-pick destination directories for the
 * Save As dialog (recent save folder, active book folder, library folder).
 */
export function buildQuickSaveDirs(options: {
  lastSaveDir?: string;
  bookDir?: string;
  libraryDir?: string;
  lastLabel: string;
  bookLabel: string;
  libraryLabel: string;
}): QuickSaveDir[] {
  const candidates: Array<{ raw?: string; label: string }> = [
    { raw: options.lastSaveDir, label: options.lastLabel },
    { raw: options.bookDir, label: options.bookLabel },
    { raw: options.libraryDir, label: options.libraryLabel },
  ];
  const seen = new Set<string>();
  const result: QuickSaveDir[] = [];
  for (const item of candidates) {
    const trimmed = String(item.raw || '').trim().replace(/[\\/]+$/, '');
    if (!trimmed) continue;
    const key = /^[A-Za-z]:/.test(trimmed) || trimmed.includes('\\')
      ? trimmed.replace(/\//g, '\\').toLowerCase()
      : trimmed;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({ path: trimmed, label: item.label });
  }
  return result;
}
