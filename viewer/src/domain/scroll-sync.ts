// Relative scroll synchronization helpers for Split mode (used for converted
// non-markdown documents whose preview does not carry 1:1 data-line anchors).

export function clampScrollRatio(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function computeScrollRatio(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const maxScroll = Math.max(0, scrollHeight - clientHeight);
  if (maxScroll <= 0) return 0;
  return clampScrollRatio(scrollTop / maxScroll);
}

export function computeScrollTopForRatio(
  ratio: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const maxScroll = Math.max(0, scrollHeight - clientHeight);
  if (maxScroll <= 0) return 0;
  return clampScrollRatio(ratio) * maxScroll;
}

export function shouldUseRelativeScrollSync(fileKind: string): boolean {
  return fileKind !== 'markdown';
}

// Line-map sync for converted documents: the converter records, per generated
// markdown line, the source line it derived from (0 = unmapped). The helpers
// translate between the two coordinate systems so split-mode sync can place the
// editor on the block a preview block came from, and vice versa.

interface LineMapIndex {
  /** 1-based markdown line numbers for every mapped (src > 0) entry, ascending. */
  mdLines: number[];
  /** Corresponding 1-based source line numbers. */
  srcLines: number[];
  /** True when srcLines is non-decreasing (enables binary search for source → markdown). */
  monotonic: boolean;
}

const lineMapIndexCache = new WeakMap<number[], LineMapIndex>();

function getLineMapIndex(lineMap: number[]): LineMapIndex {
  const cached = lineMapIndexCache.get(lineMap);
  if (cached) return cached;
  const mdLines: number[] = [];
  const srcLines: number[] = [];
  let monotonic = true;
  let prevSrc = 0;
  for (let i = 0; i < lineMap.length; i++) {
    const src = lineMap[i];
    if (src > 0) {
      if (src < prevSrc) monotonic = false;
      prevSrc = src;
      mdLines.push(i + 1);
      srcLines.push(src);
    }
  }
  const index: LineMapIndex = { mdLines, srcLines, monotonic };
  lineMapIndexCache.set(lineMap, index);
  return index;
}

/** The 1-based markdown line whose mapped source line is the last one at or
 *  before sourceLine (scanning from the end); 1 when the source precedes every
 *  mapped line. Unmapped entries (0) never win. */
export function markdownLineForSourceLine(lineMap: number[], sourceLine: number): number {
  if (lineMap.length === 0) return 1;
  const index = getLineMapIndex(lineMap);
  const { mdLines, srcLines, monotonic } = index;
  if (mdLines.length === 0) return 1;
  if (monotonic) {
    // Upper-bound binary search: last entry with srcLines[mid] <= sourceLine
    let lo = 0;
    let hi = srcLines.length - 1;
    let ans = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >>> 1;
      if (srcLines[mid] <= sourceLine) {
        ans = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return ans >= 0 ? mdLines[ans] : 1;
  }
  for (let i = srcLines.length - 1; i >= 0; i--) {
    if (srcLines[i] <= sourceLine) return mdLines[i];
  }
  return 1;
}

/** The source line a markdown line derives from: its own mapping when present,
 *  otherwise the nearest mapped line above it; 0 when nothing is mapped at or
 *  before the line. */
export function sourceLineForMarkdownLine(lineMap: number[], markdownLine: number): number {
  if (lineMap.length === 0 || markdownLine <= 0) return 0;
  const { mdLines, srcLines } = getLineMapIndex(lineMap);
  if (mdLines.length === 0) return 0;
  // Upper-bound binary search on strictly ascending mdLines
  let lo = 0;
  let hi = mdLines.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (mdLines[mid] <= markdownLine) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans >= 0 ? srcLines[ans] : 0;
}

export type SplitScrollSource = 'editor' | 'preview';

export const SCROLL_LEADER_TTL_MS = 700;
export const FOLLOWER_SUPPRESS_MS = 250;

const PREVIEW_SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
  'Spacebar',
]);

export function isPreviewScrollKey(e: Pick<KeyboardEvent, 'key' | 'ctrlKey' | 'metaKey' | 'altKey'>): boolean {
  if (e.ctrlKey || e.metaKey || e.altKey) return false;
  return PREVIEW_SCROLL_KEYS.has(e.key);
}

export function isEditorUserInputKey(e: Pick<KeyboardEvent, 'ctrlKey' | 'metaKey' | 'altKey'>): boolean {
  return !e.ctrlKey && !e.metaKey && !e.altKey;
}

const INTERACTIVE_SELECTOR = 'button, a, input, textarea, select, summary, [role="button"]';

export function isInteractiveScrollTarget(event: Event, container: EventTarget | null): boolean {
  const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
  for (const node of path) {
    if (node === container) break;
    if (node && typeof (node as Element).matches === 'function' && (node as Element).matches(INTERACTIVE_SELECTOR)) {
      return true;
    }
  }
  return false;
}

/**
 * Ensures only direct user interaction (mouse wheel, pointer/scrollbar drag,
 * touch, or keyboard navigation) can elect a split-mode pane as the scroll
 * leader. Programmatic follower scrolls, layout shifts, and virtual-scroll
 * chunk measurements never pull the active pane back.
 */
export class SplitScrollSyncGuard {
  private leader: SplitScrollSource | null = null;
  private leaderExpiresAt = 0;
  private suppressedUntil: Record<SplitScrollSource, number> = {
    editor: 0,
    preview: 0,
  };

  public markUserInteraction(
    source: SplitScrollSource,
    now: number = performance.now(),
    ttlMs: number = SCROLL_LEADER_TTL_MS,
  ): void {
    this.leader = source;
    this.leaderExpiresAt = now + ttlMs;
    this.suppressedUntil[source] = 0;
  }

  public canSyncFrom(source: SplitScrollSource, now: number = performance.now()): boolean {
    if (this.leader !== source) return false;
    if (now > this.leaderExpiresAt) {
      this.leader = null;
      return false;
    }
    if (now < this.suppressedUntil[source]) return false;
    return true;
  }

  public markSynced(
    from: SplitScrollSource,
    now: number = performance.now(),
    leaderExtendMs: number = SCROLL_LEADER_TTL_MS,
    suppressMs: number = FOLLOWER_SUPPRESS_MS,
  ): void {
    const target: SplitScrollSource = from === 'editor' ? 'preview' : 'editor';
    this.leader = from;
    this.leaderExpiresAt = Math.max(this.leaderExpiresAt, now + leaderExtendMs);
    this.suppressedUntil[target] = now + suppressMs;
  }

  public suppressBoth(
    now: number = performance.now(),
    durationMs: number = FOLLOWER_SUPPRESS_MS,
  ): void {
    this.leader = null;
    this.leaderExpiresAt = 0;
    this.suppressedUntil.editor = now + durationMs;
    this.suppressedUntil.preview = now + durationMs;
  }

  public isSyncing(now: number = performance.now()): boolean {
    return this.leader !== null && now <= this.leaderExpiresAt;
  }

  public getLeader(now: number = performance.now()): SplitScrollSource | null {
    if (this.leader !== null && now > this.leaderExpiresAt) {
      this.leader = null;
    }
    return this.leader;
  }

  public reset(): void {
    this.leader = null;
    this.leaderExpiresAt = 0;
    this.suppressedUntil.editor = 0;
    this.suppressedUntil.preview = 0;
  }
}

