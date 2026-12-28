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

/** The 1-based markdown line whose mapped source line is the last one at or
 *  before sourceLine (scanning from the end); 1 when the source precedes every
 *  mapped line. Unmapped entries (0) never win. */
export function markdownLineForSourceLine(lineMap: number[], sourceLine: number): number {
  for (let i = lineMap.length - 1; i >= 0; i--) {
    const src = lineMap[i];
    if (src > 0 && src <= sourceLine) return i + 1;
  }
  return 1;
}

/** The source line a markdown line derives from: its own mapping when present,
 *  otherwise the nearest mapped line above it; 0 when nothing is mapped at or
 *  before the line. */
export function sourceLineForMarkdownLine(lineMap: number[], markdownLine: number): number {
  for (let i = Math.min(lineMap.length, markdownLine) - 1; i >= 0; i--) {
    const src = lineMap[i];
    if (src > 0) return src;
  }
  return 0;
}
