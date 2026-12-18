import { describe, expect, it } from 'vitest';
import {
  buildSideBySideRows,
  computeInlineSpans,
  computeLineDiff,
  summarizeDiffStats,
} from '../src/domain/text-diff';

describe('text-diff domain engine', () => {
  it('handles empty and identical inputs cleanly', () => {
    expect(computeLineDiff('', '')).toEqual([]);
    const same = computeLineDiff('Line 1\nLine 2', 'Line 1\nLine 2', 10);
    expect(same).toEqual([
      { type: 'equal', text: 'Line 1', oldLine: 10, newLine: 10 },
      { type: 'equal', text: 'Line 2', oldLine: 11, newLine: 11 },
    ]);
    expect(summarizeDiffStats(same)).toEqual({
      added: 0,
      removed: 0,
      unchanged: 2,
      changed: false,
    });
  });

  it('normalizes CRLF line endings so line breaks do not produce false diffs', () => {
    const diff = computeLineDiff('Первая строка\r\nВторая строка', 'Первая строка\nВторая строка', 5);
    expect(summarizeDiffStats(diff).changed).toBe(false);
    expect(diff.map((d) => d.oldLine)).toEqual([5, 6]);
  });

  it('computes unified line diff with startLine offsets and inline spans on modified lines', () => {
    const orig = [
      '**Теорема.** Пусть $x_n -> a$.',
      'Тогда $|x_n - a| <= \\varepsilon$.',
      'Доказательство закончено.',
    ].join('\n');
    const next = [
      '**Теорема.** Пусть $x_n \\to a$.',
      'Тогда $|x_n - a| \\le \\varepsilon$ для всех $n > N$.',
      'Доказательство закончено.',
    ].join('\n');

    const lines = computeLineDiff(orig, next, 42);
    const stats = summarizeDiffStats(lines);
    expect(stats).toEqual({
      added: 2,
      removed: 2,
      unchanged: 1,
      changed: true,
    });

    const firstRemoved = lines.find((l) => l.type === 'remove');
    const firstAdded = lines.find((l) => l.type === 'add');
    expect(firstRemoved?.oldLine).toBe(42);
    expect(firstAdded?.newLine).toBe(42);
    expect(firstRemoved?.spans?.some((s) => s.type === 'removed')).toBe(true);
    expect(firstAdded?.spans?.some((s) => s.type === 'added' && s.text.includes('\\to'))).toBe(true);

    const lastEqual = lines[lines.length - 1];
    expect(lastEqual).toEqual({
      type: 'equal',
      text: 'Доказательство закончено.',
      oldLine: 44,
      newLine: 44,
    });
  });

  it('keeps LaTeX commands and Cyrillic words intact when computing inline token spans', () => {
    const { oldSpans, newSpans } = computeInlineSpans(
      'Возьмем \\epsilon > 0 и число $a$.',
      'Возьмём \\varepsilon > 0 и число $a \\in \\mathbb{R}$.'
    );

    const removedTokens = oldSpans.filter((s) => s.type === 'removed').map((s) => s.text).join('');
    const addedTokens = newSpans.filter((s) => s.type === 'added').map((s) => s.text).join('');
    expect(removedTokens).toContain('\\epsilon');
    expect(addedTokens).toContain('\\varepsilon');
    expect(addedTokens).toContain('\\mathbb');
    expect(oldSpans.map((s) => s.text).join('')).toBe('Возьмем \\epsilon > 0 и число $a$.');
    expect(newSpans.map((s) => s.text).join('')).toBe(
      'Возьмём \\varepsilon > 0 и число $a \\in \\mathbb{R}$.'
    );
  });

  it('aligns side-by-side rows with empty placeholders when insertions or deletions are unbalanced', () => {
    const lines = computeLineDiff('A\nB', 'A\nB1\nB2\nB3', 1);
    const rows = buildSideBySideRows(lines);
    expect(rows).toHaveLength(4);
    expect(rows[0].left.type).toBe('equal');
    expect(rows[0].right.type).toBe('equal');
    expect(rows[1].left.type).toBe('remove');
    expect(rows[1].right.type).toBe('add');
    expect(rows[2].left.type).toBe('empty');
    expect(rows[2].right.type).toBe('add');
    expect(rows[3].left.type).toBe('empty');
    expect(rows[3].right.text).toBe('B3');
  });
});
