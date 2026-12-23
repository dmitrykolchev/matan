import { describe, expect, it } from 'vitest';
import {
  clampScrollRatio,
  computeScrollRatio,
  computeScrollTopForRatio,
  shouldUseRelativeScrollSync,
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
});
