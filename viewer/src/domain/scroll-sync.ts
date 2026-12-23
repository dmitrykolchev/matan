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
