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
