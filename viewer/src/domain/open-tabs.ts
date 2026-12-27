import { parseLibraryDocPath } from './libraries';

export interface OpenDocTab {
  id: string;
  label: string;
  path: string;
  kind?: string;
  dirty?: boolean;
  /** True for temporary (preview) tabs that can be replaced while active until interacted with. */
  preview?: boolean;
}

export interface ActiveDocTabInput {
  id: string;
  label: string;
  path: string;
  kind?: string;
  dirty: boolean;
  draft?: boolean;
}

export interface UpsertDocTabOptions {
  /** True: every chapter opens in a new tab. False/omitted: chapters reuse
   *  one tab (the previous clean chapter tab is replaced in place). */
  openChapterInNewTab?: boolean;
}

/**
 * Sync the currently opened document with the open tabs strip.
 * - Existing tab: updates label/dirty; clears preview when dirty or draft.
 * - New doc while the previously active tab is an unmodified preview tab
 *   and the new doc is not a draft: replaces that active preview tab in place.
 * - Otherwise: appends a new tab (preview unless dirty or draft).
 */
export function upsertActiveDocTab(
  tabs: OpenDocTab[],
  next: ActiveDocTabInput,
  prevActiveId: string,
  options?: UpsertDocTabOptions,
): OpenDocTab[] {
  const existingIdx = tabs.findIndex((t) => t.id === next.id);
  if (existingIdx >= 0) {
    const existing = tabs[existingIdx];
    const nextPreview = next.dirty || next.draft ? false : Boolean(existing.preview);
    if (
      existing.label === next.label &&
      Boolean(existing.dirty) === next.dirty &&
      Boolean(existing.preview) === nextPreview
    ) {
      return tabs;
    }
    return tabs.map((t, i) =>
      i === existingIdx
        ? { ...t, label: next.label, dirty: next.dirty, preview: nextPreview }
        : t,
    );
  }

  const nextTab: OpenDocTab = {
    id: next.id,
    label: next.label,
    path: next.path,
    kind: next.kind,
    dirty: next.dirty,
    preview: !next.dirty && !next.draft,
  };

  // chapter tab mode: «new tab per chapter» always appends; «single tab»
  // (default) reuses the previous chapter tab unless it has unsaved edits
  if (next.kind === 'chapter' && !next.draft) {
    if (options?.openChapterInNewTab) {
      return [...tabs, nextTab];
    }
    if (prevActiveId && prevActiveId !== next.id) {
      const prevIdx = tabs.findIndex((t) => t.id === prevActiveId);
      if (prevIdx >= 0) {
        const prevTab = tabs[prevIdx];
        if (prevTab.kind === 'chapter' && !prevTab.dirty) {
          return tabs.map((t, i) => (i === prevIdx ? nextTab : t));
        }
      }
    }
  }

  if (!next.draft && prevActiveId && prevActiveId !== next.id) {
    const prevIdx = tabs.findIndex((t) => t.id === prevActiveId);
    if (prevIdx >= 0) {
      const prevTab = tabs[prevIdx];
      if (prevTab.preview && !prevTab.dirty) {
        return tabs.map((t, i) => (i === prevIdx ? nextTab : t));
      }
    }
  }

  return [...tabs, nextTab];
}

/**
 * Replace the previous active tab with a saved copy. Unlike opening another
 * document, Save As must not leave the old dirty tab behind: its buffer has
 * already been written to the new file. Keep the old tab's position, or update
 * an already open destination tab without duplicating it.
 */
export function replaceActiveDocTab(
  tabs: OpenDocTab[],
  previousId: string,
  next: ActiveDocTabInput,
): OpenDocTab[] {
  if (!previousId || previousId === next.id) {
    return upsertActiveDocTab(tabs, next, previousId);
  }

  const previousIdx = tabs.findIndex((t) => t.id === previousId);
  if (previousIdx < 0) return upsertActiveDocTab(tabs, next, '');

  const nextTab: OpenDocTab = {
    id: next.id,
    label: next.label,
    path: next.path,
    kind: next.kind,
    dirty: next.dirty,
    preview: !next.dirty && !next.draft,
  };

  // If the destination is already open, update that tab and remove only the
  // old active one; do not create a duplicate destination tab.
  if (tabs.some((t) => t.id === next.id)) {
    return upsertActiveDocTab(
      tabs.filter((t) => t.id !== previousId),
      next,
      '',
    );
  }

  const result = [...tabs];
  result[previousIdx] = nextTab;
  return result;
}

/** Mark a temporary preview tab as permanent (pinned). */
export function pinDocTab(tabs: OpenDocTab[], id: string): OpenDocTab[] {
  const idx = tabs.findIndex((t) => t.id === id);
  if (idx < 0 || !tabs[idx].preview) return tabs;
  return tabs.map((t, i) => (i === idx ? { ...t, preview: false } : t));
}

export type TabCloseScope = 'single' | 'others' | 'left' | 'right' | 'all';

/** Move `fromId` immediately before or after `toId`, returning the same array when unchanged. */
export function reorderDocTabs(
  tabs: OpenDocTab[],
  fromId: string,
  toId: string,
  position: 'before' | 'after' = 'before',
): OpenDocTab[] {
  if (!fromId || !toId || fromId === toId) return tabs;
  const fromIdx = tabs.findIndex((t) => t.id === fromId);
  const toIdx = tabs.findIndex((t) => t.id === toId);
  if (fromIdx < 0 || toIdx < 0) return tabs;

  const moved = tabs[fromIdx];
  const rest = tabs.filter((_, i) => i !== fromIdx);
  const anchorIdx = rest.findIndex((t) => t.id === toId);
  if (anchorIdx < 0) return tabs;
  const insertIdx = position === 'after' ? anchorIdx + 1 : anchorIdx;
  if (insertIdx === fromIdx) return tabs;

  const next = [...rest];
  next.splice(insertIdx, 0, moved);
  return next;
}

/** Collect tab IDs to close relative to `targetId` for tab context menu actions. */
export function collectTabsToClose(
  tabs: ReadonlyArray<{ id: string }>,
  targetId: string,
  scope: TabCloseScope,
): string[] {
  if (scope === 'all') return tabs.map((t) => t.id);
  const idx = tabs.findIndex((t) => t.id === targetId);
  if (idx < 0) return [];
  switch (scope) {
    case 'single':
      return [targetId];
    case 'others':
      return tabs.filter((t) => t.id !== targetId).map((t) => t.id);
    case 'left':
      return tabs.slice(0, idx).map((t) => t.id);
    case 'right':
      return tabs.slice(idx + 1).map((t) => t.id);
  }
}

/**
 * True when a tab belongs to the currently open book: its path is relative to
 * the book root (chapter, contents, book file) and is neither a library
 * document nor an external file. Such tabs go stale when the book changes and
 * must close together with it. `isExternal` reports the shell-side knowledge
 * (opened-files list, browser-local store) that a plain path check misses.
 */
export function isBookBoundTab(
  tab: { path: string },
  isExternal: (path: string) => boolean,
): boolean {
  if (!tab.path) return false;
  return !parseLibraryDocPath(tab.path) && !isExternal(tab.path);
}

/** IDs of every book-bound tab, in strip order — the tabs to close with the book. */
export function collectBookBoundTabIds(
  tabs: ReadonlyArray<{ id: string; path: string }>,
  isExternal: (path: string) => boolean,
): string[] {
  return tabs.filter((t) => isBookBoundTab(t, isExternal)).map((t) => t.id);
}

