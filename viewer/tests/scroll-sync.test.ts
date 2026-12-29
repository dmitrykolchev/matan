import { describe, expect, it } from 'vitest';
import {
  SplitScrollSyncGuard,
  clampScrollRatio,
  computeScrollRatio,
  computeScrollTopForRatio,
  isEditorUserInputKey,
  isPreviewScrollKey,
  markdownLineForSourceLine,
  shouldUseRelativeScrollSync,
  sourceLineForMarkdownLine,
} from '../src/domain/scroll-sync.ts';

describe('scroll-sync helpers', () => {
  it('clamps scroll ratios safely to [0, 1]', () => {
    expect(clampScrollRatio(-0.5)).toBe(0);
    expect(clampScrollRatio(0.42)).toBe(0.42);
    expect(clampScrollRatio(1.8)).toBe(1);
    expect(clampScrollRatio(Number.NaN)).toBe(0);
  });

  it('computes relative scroll ratio from pane geometry', () => {
    expect(computeScrollRatio(0, 1000, 400)).toBe(0);
    expect(computeScrollRatio(300, 1000, 400)).toBe(0.5);
    expect(computeScrollRatio(600, 1000, 400)).toBe(1);
    expect(computeScrollRatio(999, 1000, 400)).toBe(1);
    // Non-scrollable pane
    expect(computeScrollRatio(50, 300, 400)).toBe(0);
  });

  it('maps relative scroll ratio back to target scrollTop', () => {
    expect(computeScrollTopForRatio(0, 1200, 400)).toBe(0);
    expect(computeScrollTopForRatio(0.25, 1200, 400)).toBe(200);
    expect(computeScrollTopForRatio(1, 1200, 400)).toBe(800);
    expect(computeScrollTopForRatio(1.5, 1200, 400)).toBe(800);
    expect(computeScrollTopForRatio(0.5, 300, 400)).toBe(0);
  });

  it('uses relative sync for non-markdown converted files only', () => {
    expect(shouldUseRelativeScrollSync('markdown')).toBe(false);
    expect(shouldUseRelativeScrollSync('convertible-text')).toBe(true);
    expect(shouldUseRelativeScrollSync('code')).toBe(true);
  });

  it('maps a source line onto the last markdown line derived from it', () => {
    // index 0 = markdown line 1: md1 unmapped, md2–3 from src 5, md4 from src 9
    const map = [0, 5, 5, 9];
    expect(markdownLineForSourceLine(map, 1)).toBe(1); // before every mapped line
    expect(markdownLineForSourceLine(map, 5)).toBe(3); // last md line with src ≤ 5
    expect(markdownLineForSourceLine(map, 7)).toBe(3); // between 5 and 9
    expect(markdownLineForSourceLine(map, 9)).toBe(4);
    expect(markdownLineForSourceLine(map, 100)).toBe(4);
  });

  it('maps a markdown line back to its source line', () => {
    const map = [0, 5, 5, 9];
    expect(sourceLineForMarkdownLine(map, 1)).toBe(0); // unmapped, nothing above
    expect(sourceLineForMarkdownLine(map, 2)).toBe(5);
    expect(sourceLineForMarkdownLine(map, 3)).toBe(5);
    expect(sourceLineForMarkdownLine(map, 4)).toBe(9);
    expect(sourceLineForMarkdownLine(map, 99)).toBe(9); // beyond the map
  });

  it('handles large monotonic line maps with unmapped gaps and duplicate source lines', () => {
    const size = 20_000;
    const map = new Array<number>(size);
    let src = 0;
    for (let i = 0; i < size; i++) {
      if (i % 7 === 0) {
        map[i] = 0; // unmapped blank/generated markdown line
      } else {
        if (i % 3 !== 0) src += 1;
        map[i] = src;
      }
    }
    const midIdx = 12_345;
    const midSrc = map[midIdx];
    expect(midSrc).toBeGreaterThan(0);

    // Find expected last index with src <= midSrc via reference linear scan
    let expectedMd = 1;
    for (let i = 0; i < map.length; i++) {
      if (map[i] > 0 && map[i] <= midSrc) expectedMd = i + 1;
    }
    expect(markdownLineForSourceLine(map, midSrc)).toBe(expectedMd);
    expect(markdownLineForSourceLine(map, 0)).toBe(1);
    expect(markdownLineForSourceLine(map, src + 50)).toBe(expectedMd === size ? size : map.length - (map[size - 1] === 0 ? 1 : 0));

    // Unmapped gap resolves backward to last mapped source line
    const gapIdx = 14; // 14 % 7 === 0
    expect(map[gapIdx]).toBe(0);
    expect(sourceLineForMarkdownLine(map, gapIdx + 1)).toBe(map[gapIdx - 1]);
  });

  it('falls back accurately on non-monotonic line maps', () => {
    // e.g. footnote block moved to end of converted document
    const map = [0, 10, 12, 5, 20, 0, 25];
    expect(markdownLineForSourceLine(map, 12)).toBe(4); // index 3 has src 5 <= 12
    expect(markdownLineForSourceLine(map, 10)).toBe(4); // index 3 has src 5 <= 10
    expect(markdownLineForSourceLine(map, 20)).toBe(5);
    expect(markdownLineForSourceLine(map, 25)).toBe(7);
    expect(sourceLineForMarkdownLine(map, 4)).toBe(5);
    expect(sourceLineForMarkdownLine(map, 6)).toBe(20);
    expect(sourceLineForMarkdownLine(map, 7)).toBe(25);
  });
});

describe('SplitScrollSyncGuard', () => {
  it('blocks sync from both panes until direct user interaction occurs', () => {
    const guard = new SplitScrollSyncGuard();
    expect(guard.canSyncFrom('editor', 100)).toBe(false);
    expect(guard.canSyncFrom('preview', 100)).toBe(false);
    expect(guard.getLeader(100)).toBeNull();
  });

  it('prevents follower preview scroll from pulling editor back after editor scroll', () => {
    const guard = new SplitScrollSyncGuard();
    guard.markUserInteraction('editor', 1000);
    expect(guard.canSyncFrom('editor', 1000)).toBe(true);
    expect(guard.canSyncFrom('preview', 1000)).toBe(false);

    guard.markSynced('editor', 1010);
    // Simulated delayed preview scroll events across subsequent animation frames
    expect(guard.canSyncFrom('preview', 1026)).toBe(false);
    expect(guard.canSyncFrom('preview', 1400)).toBe(false);
    // Leader continues smoothly while user keeps scrolling editor
    expect(guard.canSyncFrom('editor', 1500)).toBe(true);
    guard.markSynced('editor', 1500);
    expect(guard.canSyncFrom('editor', 2000)).toBe(true);
  });

  it('transfers leadership immediately when the user interacts with the opposite pane', () => {
    const guard = new SplitScrollSyncGuard();
    guard.markUserInteraction('editor', 1000);
    guard.markSynced('editor', 1010);
    expect(guard.canSyncFrom('preview', 1020)).toBe(false);

    // User wheels on preview pane while editor lease and preview suppression are still active
    guard.markUserInteraction('preview', 1030);
    expect(guard.canSyncFrom('preview', 1030)).toBe(true);
    expect(guard.canSyncFrom('editor', 1030)).toBe(false);

    guard.markSynced('preview', 1040);
    expect(guard.canSyncFrom('editor', 1060)).toBe(false);
  });

  it('expires leadership when idle so layout shifts never trigger spurious jumps', () => {
    const guard = new SplitScrollSyncGuard();
    guard.markUserInteraction('editor', 1000, 500);
    expect(guard.canSyncFrom('editor', 1400)).toBe(true);
    expect(guard.canSyncFrom('editor', 1600)).toBe(false);
    expect(guard.getLeader(1600)).toBeNull();
  });

  it('filters keyboard inputs to real scroll/navigation keys without global shortcuts', () => {
    expect(isPreviewScrollKey({ key: 'ArrowDown', ctrlKey: false, metaKey: false, altKey: false })).toBe(true);
    expect(isPreviewScrollKey({ key: 'PageUp', ctrlKey: false, metaKey: false, altKey: false })).toBe(true);
    expect(isPreviewScrollKey({ key: ' ', ctrlKey: false, metaKey: false, altKey: false })).toBe(true);
    expect(isPreviewScrollKey({ key: 'a', ctrlKey: false, metaKey: false, altKey: false })).toBe(false);
    expect(isPreviewScrollKey({ key: 'ArrowDown', ctrlKey: true, metaKey: false, altKey: false })).toBe(false);

    expect(isEditorUserInputKey({ ctrlKey: false, metaKey: false, altKey: false })).toBe(true);
    expect(isEditorUserInputKey({ ctrlKey: true, metaKey: false, altKey: false })).toBe(false);
    expect(isEditorUserInputKey({ ctrlKey: false, metaKey: true, altKey: false })).toBe(false);
  });
});

