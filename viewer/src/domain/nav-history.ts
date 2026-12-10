export type NavEntrySource =
  | 'open'
  | 'outline'
  | 'scroll'
  | 'ref'
  | 'search'
  | 'bookmark'
  | 'note';

export interface NavHistoryEntry {
  kind: 'book' | 'external';
  file: string;
  label: string;
  anchor?: string;
  line?: number;
  targetLabel?: string;
  scrollTop?: number;
  resumeScrollTop?: number;
  source?: NavEntrySource;
  annId?: string;
}

export const MAX_NAV_HISTORY = 100;

function normAnchor(anchor?: string): string {
  if (!anchor) return '';
  let decoded = anchor.trim();
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // keep raw anchor when percent-encoding is malformed
  }
  return decoded.toLowerCase();
}

function isTargetedLineJump(entry: NavHistoryEntry): boolean {
  return (
    (entry.source === 'ref' || entry.source === 'search' || entry.source === 'note') &&
    typeof entry.line === 'number' &&
    entry.line > 0
  );
}

/**
 * Determine whether two navigation entries refer to the same destination.
 * Targeted jumps to numbered objects / search hits / annotations are compared
 * by line (and annotation id when present) so jumps inside the same heading
 * section stay distinct from the section heading itself.
 */
export function isSameNavLocation(a: NavHistoryEntry, b: NavHistoryEntry): boolean {
  if (a.kind !== b.kind || a.file !== b.file) return false;

  if (a.annId || b.annId) {
    return Boolean(a.annId && b.annId && a.annId === b.annId);
  }

  const aTargeted = isTargetedLineJump(a);
  const bTargeted = isTargetedLineJump(b);
  if (aTargeted || bTargeted) {
    return aTargeted && bTargeted && a.line === b.line;
  }

  const anchorA = normAnchor(a.anchor);
  const anchorB = normAnchor(b.anchor);
  if (anchorA !== anchorB) return false;

  if (
    !anchorA &&
    !anchorB &&
    (a.source === 'bookmark' || b.source === 'bookmark') &&
    (typeof a.scrollTop === 'number' || typeof b.scrollTop === 'number')
  ) {
    return Math.abs((a.scrollTop ?? 0) - (b.scrollTop ?? 0)) < 80;
  }

  return true;
}

export class NavHistoryStack {
  private entries: NavHistoryEntry[] = [];
  private index = -1;
  private readonly maxEntries: number;

  constructor(maxEntries = MAX_NAV_HISTORY) {
    this.maxEntries = Math.max(2, maxEntries);
  }

  clear(): void {
    this.entries = [];
    this.index = -1;
  }

  get size(): number {
    return this.entries.length;
  }

  getIndex(): number {
    return this.index;
  }

  getEntries(): readonly NavHistoryEntry[] {
    return this.entries;
  }

  current(): NavHistoryEntry | null {
    return this.index >= 0 && this.index < this.entries.length ? this.entries[this.index] : null;
  }

  at(index: number): NavHistoryEntry | null {
    return index >= 0 && index < this.entries.length ? this.entries[index] : null;
  }

  canGoBack(): boolean {
    return this.index > 0;
  }

  canGoForward(): boolean {
    return this.index >= 0 && this.index < this.entries.length - 1;
  }

  backEntry(): NavHistoryEntry | null {
    return this.canGoBack() ? this.entries[this.index - 1] : null;
  }

  forwardEntry(): NavHistoryEntry | null {
    return this.canGoForward() ? this.entries[this.index + 1] : null;
  }

  push(entry: NavHistoryEntry): boolean {
    const normalized: NavHistoryEntry = { ...entry };
    if (this.index < this.entries.length - 1) {
      this.entries = this.entries.slice(0, this.index + 1);
    }

    const cur = this.current();
    if (cur && isSameNavLocation(cur, normalized)) {
      this.entries[this.index] = {
        ...cur,
        ...normalized,
        resumeScrollTop: normalized.resumeScrollTop,
      };
      return false;
    }

    this.entries.push(normalized);
    if (this.entries.length > this.maxEntries) {
      const overflow = this.entries.length - this.maxEntries;
      this.entries = this.entries.slice(overflow);
    }
    this.index = this.entries.length - 1;
    return true;
  }

  updateCurrent(patch: Partial<NavHistoryEntry>): boolean {
    if (this.index < 0 || this.index >= this.entries.length) return false;
    this.entries[this.index] = { ...this.entries[this.index], ...patch };
    return true;
  }

  /**
   * Refine the current entry once its canonical anchor/line is resolved in the DOM,
   * collapsing it into the preceding entry if they turn out to represent the same target.
   */
  refineCurrent(patch: Partial<NavHistoryEntry>): boolean {
    if (this.index < 0 || this.index >= this.entries.length) return false;
    const updated: NavHistoryEntry = { ...this.entries[this.index], ...patch };
    if (this.index > 0 && isSameNavLocation(this.entries[this.index - 1], updated)) {
      this.entries[this.index - 1] = {
        ...this.entries[this.index - 1],
        ...updated,
        resumeScrollTop: updated.resumeScrollTop,
      };
      this.entries.splice(this.index, 1);
      this.index -= 1;
      return true;
    }
    this.entries[this.index] = updated;
    return true;
  }

  back(): NavHistoryEntry | null {
    if (!this.canGoBack()) return null;
    this.index -= 1;
    return this.entries[this.index];
  }

  forward(): NavHistoryEntry | null {
    if (!this.canGoForward()) return null;
    this.index += 1;
    return this.entries[this.index];
  }

  moveTo(targetIndex: number): NavHistoryEntry | null {
    if (targetIndex < 0 || targetIndex >= this.entries.length) return null;
    this.index = targetIndex;
    return this.entries[this.index];
  }
}
