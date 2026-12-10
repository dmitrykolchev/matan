import { describe, expect, it } from 'vitest';
import { isSameNavLocation, NavHistoryEntry, NavHistoryStack } from '../src/domain/nav-history';

const ch1: NavHistoryEntry = {
  kind: 'book',
  file: 'chapter_01.md',
  label: 'Chapter 1',
  source: 'open',
};

const sec12: NavHistoryEntry = {
  kind: 'book',
  file: 'chapter_01.md',
  label: 'Chapter 1',
  anchor: '1-2-limits',
  targetLabel: '1.2. Limits',
  line: 40,
  source: 'outline',
};

const thm12: NavHistoryEntry = {
  kind: 'book',
  file: 'chapter_01.md',
  label: 'Chapter 1',
  anchor: '1-2-limits',
  targetLabel: 'Теорема 1.2 (О единственности предела)',
  line: 145,
  source: 'ref',
};

describe('isSameNavLocation', () => {
  it('treats same file and normalized anchor as identical across open/outline/scroll', () => {
    expect(
      isSameNavLocation(
        { ...sec12, source: 'outline' },
        { ...sec12, anchor: '1-2-LIMITS', source: 'scroll' }
      )
    ).toBe(true);
  });

  it('keeps numbered object jumps distinct from section headings in the same section', () => {
    expect(isSameNavLocation(sec12, thm12)).toBe(false);
    expect(
      isSameNavLocation(thm12, { ...thm12, line: 210, targetLabel: 'Определение 1.3' })
    ).toBe(false);
    expect(isSameNavLocation(thm12, { ...thm12 })).toBe(true);
  });

  it('keeps distinct annotation jumps separate', () => {
    expect(
      isSameNavLocation(
        { ...ch1, source: 'note', line: 50, annId: 'a1' },
        { ...ch1, source: 'note', line: 50, annId: 'a2' }
      )
    ).toBe(false);
  });

  it('separates external files from book files even with matching basename', () => {
    expect(
      isSameNavLocation(ch1, { kind: 'external', file: 'chapter_01.md', label: 'chapter_01.md', source: 'open' })
    ).toBe(false);
  });
});

describe('NavHistoryStack', () => {
  it('pushes, goes back, goes forward, and truncates forward branch on new push', () => {
    const stack = new NavHistoryStack();
    expect(stack.canGoBack()).toBe(false);
    expect(stack.canGoForward()).toBe(false);

    expect(stack.push(ch1)).toBe(true);
    expect(stack.push(sec12)).toBe(true);
    expect(stack.push(thm12)).toBe(true);
    expect(stack.size).toBe(3);
    expect(stack.canGoBack()).toBe(true);
    expect(stack.canGoForward()).toBe(false);

    const prev = stack.back();
    expect(prev?.anchor).toBe('1-2-limits');
    expect(prev?.source).toBe('outline');
    expect(stack.canGoBack()).toBe(true);
    expect(stack.canGoForward()).toBe(true);
    expect(stack.forwardEntry()?.targetLabel).toContain('Теорема 1.2');

    const fwd = stack.forward();
    expect(fwd?.line).toBe(145);
    expect(stack.canGoForward()).toBe(false);

    stack.back();
    stack.back();
    expect(stack.current()?.file).toBe('chapter_01.md');

    const ch2: NavHistoryEntry = {
      kind: 'book',
      file: 'chapter_02.md',
      label: 'Chapter 2',
      source: 'open',
    };
    expect(stack.push(ch2)).toBe(true);
    expect(stack.size).toBe(2);
    expect(stack.canGoForward()).toBe(false);
    expect(stack.backEntry()?.file).toBe('chapter_01.md');
  });

  it('deduplicates consecutive pushes to the same location while updating metadata', () => {
    const stack = new NavHistoryStack();
    stack.push(sec12);
    expect(stack.push({ ...sec12, resumeScrollTop: undefined })).toBe(false);
    expect(stack.size).toBe(1);
  });

  it('preserves departure scrollTop via updateCurrent before pushing next entry', () => {
    const stack = new NavHistoryStack();
    stack.push(sec12);
    stack.updateCurrent({ resumeScrollTop: 840 });
    stack.push(thm12);
    const back = stack.back();
    expect(back?.resumeScrollTop).toBe(840);
  });

  it('caps history at maxEntries and keeps cursor aligned', () => {
    const stack = new NavHistoryStack(3);
    for (let i = 1; i <= 5; i++) {
      stack.push({ kind: 'book', file: `ch_${i}.md`, label: `Ch ${i}`, source: 'open' });
    }
    expect(stack.size).toBe(3);
    expect(stack.getEntries().map((e) => e.file)).toEqual(['ch_3.md', 'ch_4.md', 'ch_5.md']);
    expect(stack.getIndex()).toBe(2);
    expect(stack.back()?.file).toBe('ch_4.md');
  });

  it('treats ref and search jumps to the same file and line as identical', () => {
    expect(
      isSameNavLocation(thm12, { ...thm12, source: 'search', targetLabel: 'Theorem 1.2' })
    ).toBe(true);
  });

  it('collapses duplicate entry via refineCurrent when resolved slug matches previous entry', () => {
    const stack = new NavHistoryStack();
    stack.push(ch1);
    stack.push(sec12);
    expect(stack.size).toBe(2);

    // User clicks TOC section '1.2' which resolves to the same heading slug as sec12
    stack.push({
      kind: 'book',
      file: 'chapter_01.md',
      label: 'Chapter 1',
      anchor: '1.2',
      targetLabel: '1.2. Limits',
      source: 'outline',
    });
    expect(stack.size).toBe(3);

    stack.refineCurrent({ anchor: '1-2-limits', line: 40 });
    expect(stack.size).toBe(2);
    expect(stack.getIndex()).toBe(1);
    expect(stack.back()?.source).toBe('open');
  });

  it('clears stale resumeScrollTop when re-navigating to the same heading top', () => {
    const stack = new NavHistoryStack();
    stack.push(sec12);
    stack.updateCurrent({ resumeScrollTop: 950 });
    stack.push({ ...sec12 });
    expect(stack.size).toBe(1);
    expect(stack.current()?.resumeScrollTop).toBeUndefined();
  });
});
