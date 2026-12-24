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

/** Mark a temporary preview tab as permanent (pinned). */
export function pinDocTab(tabs: OpenDocTab[], id: string): OpenDocTab[] {
  const idx = tabs.findIndex((t) => t.id === id);
  if (idx < 0 || !tabs[idx].preview) return tabs;
  return tabs.map((t, i) => (i === idx ? { ...t, preview: false } : t));
}
