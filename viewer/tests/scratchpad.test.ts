import { describe, expect, it } from 'vitest';
import {
  buildScratchpadDraftKey,
  extractDocumentTargets,
  pickNearestTargetLine,
} from '../src/domain/scratchpad';

describe('scratchpad document target extraction', () => {
  it('classifies headings, definitions, theorems, examples, and exercises with line numbers', () => {
    const md = [
      '## 1.1. Предел последовательности',
      '',
      '**Определение 1.1.** Последовательность $a_n$ сходится к $L$.',
      '',
      '**Теорема 1.2 (единственность предела).** Предел единственен.',
      '',
      '**Пример 1.3.** Вычислить $\\lim_{n\\to\\infty} \\frac{1}{n}$.',
      '',
      '**Упр. 1.4.** Докажите ограниченность сходящейся последовательности.',
    ].join('\n');

    const targets = extractDocumentTargets(md);
    expect(targets.map((t) => t.kind)).toEqual([
      'heading',
      'definition',
      'theorem',
      'example',
      'exercise',
    ]);
    expect(targets[0].blockLine).toBe(1);
    expect(targets[1].blockLine).toBe(3);
    expect(targets[4].blockLine).toBe(9);
  });

  it('picks the nearest preceding target block for a visible line', () => {
    const targets = extractDocumentTargets(
      [
        '## Раздел 1',
        '',
        '**Определение 1.** Текст определения.',
        '',
        'Дополнительное пояснение к определению.',
        '',
        '**Упражнение 1.** Решите задачу.',
      ].join('\n')
    );

    expect(pickNearestTargetLine(targets, 5)).toBe(5);
    expect(pickNearestTargetLine(targets, 4)).toBe(3);
    expect(pickNearestTargetLine(targets, 100)).toBe(7);
    expect(pickNearestTargetLine(targets, null)).toBe(3);
    expect(pickNearestTargetLine([], 10)).toBeNull();
  });

  it('builds stable per-document storage keys for book and external docs', () => {
    expect(buildScratchpadDraftKey('bk_123', { file: 'chapter_01.md' })).toBe(
      'matanviewer_scratchpad:bk_123:chapter_01.md'
    );
    expect(buildScratchpadDraftKey('bk_123', { file: '/tmp/notes.md', external: true })).toBe(
      'matanviewer_scratchpad:ext:/tmp/notes.md'
    );
    expect(buildScratchpadDraftKey('bk_123', null)).toBeNull();
  });
});
