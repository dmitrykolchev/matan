import { describe, expect, it } from 'vitest';
import { lintBookDocuments } from '../src/domain/book-lint.ts';

describe('book-lint', () => {
  it('detects broken refs, KaTeX errors, plot errors, mermaid errors, numbering gaps, and unused images', () => {
    const ch1 = [
      '# Глава 1',
      '',
      '**Теорема 1.1.** Первая.',
      '',
      '**Теорема 1.3.** Пропуск перед этой.',
      '',
      'См. теорема 1.9 и [главу 9](chapter_09.md).',
      '',
      '$$\\frac{1}{$$',
      '',
      '```plot',
      'f(x) = ???',
      '```',
      '',
      '```mermaid',
      'invalidDiagramHeader',
      '```',
      '',
      '![ok](images/used.png)',
    ].join('\n');

    const issues = lintBookDocuments({
      files: [{ path: 'chapter_01.md', content: ch1 }],
      imagePaths: ['images/used.png', 'images/unused.png'],
    });

    const kinds = new Set(issues.map((i) => i.kind));
    expect(kinds.has('numbering')).toBe(true);
    expect(kinds.has('broken-ref')).toBe(true);
    expect(kinds.has('katex')).toBe(true);
    expect(kinds.has('plot')).toBe(true);
    expect(kinds.has('mermaid')).toBe(true);
    expect(kinds.has('unused-image')).toBe(true);
    expect(issues.some((i) => i.file === 'images/unused.png')).toBe(true);
    expect(issues.some((i) => i.file === 'images/used.png')).toBe(false);
  });

  it('respects user macros when validating KaTeX', () => {
    const issues = lintBookDocuments({
      files: [{ path: 'a.md', content: '# OK\n\nПусть $x \\in \\RR$.' }],
      macros: { '\\RR': '\\mathbb{R}' },
    });
    expect(issues).toHaveLength(0);
  });
});
