import { describe, expect, it } from 'vitest';
import { splitMarkdownIntoSlides } from '../src/domain/slides.ts';

describe('slides', () => {
  it('splits by horizontal rules and ignores --- inside fenced code blocks', () => {
    const md = [
      '---',
      'title: Demo',
      '---',
      '',
      '# Слайд 1',
      '',
      '```yaml',
      '---',
      'key: val',
      '```',
      '',
      '---',
      '',
      '## Слайд 2',
      '',
      'Формула $a+b$.',
      '',
      '---',
      '',
      '## Слайд 3',
      '',
      'Финал.',
    ].join('\n');

    const slides = splitMarkdownIntoSlides(md, 'auto');
    expect(slides).toHaveLength(3);
    expect(slides[0].title).toBe('Слайд 1');
    expect(slides[1].title).toBe('Слайд 2');
    expect(slides[2].title).toBe('Слайд 3');
  });

  it('splits by ## headings when h2 mode is chosen', () => {
    const md = '# Титул\n\nIntro\n\n## Пункт 1\n\nText 1\n\n## Пункт 2\n\nText 2';
    const slides = splitMarkdownIntoSlides(md, 'h2');
    expect(slides).toHaveLength(3);
    expect(slides[1].title).toBe('Пункт 1');
  });
});
