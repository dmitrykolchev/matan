import { describe, expect, it } from 'vitest';
import {
  clampScrollRatio,
  computeScrollRatio,
  computeScrollTopForRatio,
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
});
