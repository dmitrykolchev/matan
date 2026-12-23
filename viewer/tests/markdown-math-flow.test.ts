// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { parseMarkdownBlocks } from '../src/components/common/markdown';

describe('math flow tokenizer', () => {
  // micromark's dev assert requires an open token for every consume: the
  // closing-fence construct used to consume leading/trailing whitespace bare,
  // which crashed dev-mode parses of indented display math (exported .tex
  // previews hit exactly this)
  it('parses display math with indented content and closing fences', () => {
    const md = [
      '# Раздел',
      '',
      '$$',
      '  a &= b + c',
      '  $$',
      '',
      'между $$x^2$$ формулы',
      '',
      '$$\\int_0^1 x\\,dx$$',
      '',
    ].join('\n');
    const blocks = parseMarkdownBlocks(md);
    expect(blocks.length).toBeGreaterThan(0);
    expect(blocks.some((b) => b.type === 'math')).toBe(true);
  });

  it('parses math blocks nested in list items', () => {
    const md = ['- пункт с формулой:', '  - $$e = mc^2$$', '- следующий'].join('\n');
    const blocks = parseMarkdownBlocks(md);
    expect(blocks.length).toBeGreaterThan(0);
  });
});