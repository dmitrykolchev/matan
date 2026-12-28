// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/common/app-markdown/app-markdown';
import type { AppMarkdown } from '../../src/components/common/app-markdown/app-markdown';

const SVG_SAMPLE = '<svg viewBox="0 0 40 20" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="20" fill="red"/></svg>';

function decodeDataUrl(src: string): string {
  const prefix = 'data:image/svg+xml;base64,';
  expect(src.startsWith(prefix)).toBe(true);
  return Buffer.from(src.slice(prefix.length), 'base64').toString('utf8');
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<app-markdown> svg code blocks', () => {
  it('renders fenced svg blocks as a plain image with intrinsic size injected', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = ['```svg', SVG_SAMPLE, '```'].join('\n');
    document.body.appendChild(md);
    await md.updateComplete;

    const wrap = md.shadowRoot!.querySelector<HTMLElement>('.svg-block-wrap');
    expect(wrap).toBeTruthy();
    const img = wrap!.querySelector<HTMLImageElement>('img.svg-block-img');
    expect(img).toBeTruthy();
    const decoded = decodeDataUrl(img!.getAttribute('src') ?? '');
    expect(decoded).toContain('<svg');
    // viewBox-only svg gets width/height injected so the image has a real box
    expect(decoded).toMatch(/width="40" height="20"/);
    // the raw markup is not inlined into the DOM
    expect(md.shadowRoot!.innerHTML).not.toContain('<rect');
  });

  it('falls back to the code view when the block content is not svg', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = ['```svg', 'not an svg at all', '```'].join('\n');
    document.body.appendChild(md);
    await md.updateComplete;

    expect(md.shadowRoot!.querySelector('.svg-block-wrap')).toBeNull();
    const codeWrap = md.shadowRoot!.querySelector<HTMLElement>('.code-block-wrap');
    expect(codeWrap).toBeTruthy();
    expect(codeWrap!.textContent).toContain('not an svg at all');
  });

  it('keeps an explicit width/height untouched', async () => {
    const sized =
      '<svg width="64" height="32" viewBox="0 0 64 32" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="16" r="10"/></svg>';
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = ['```svg', sized, '```'].join('\n');
    document.body.appendChild(md);
    await md.updateComplete;

    const img = md.shadowRoot!.querySelector<HTMLImageElement>('img.svg-block-img');
    expect(img).toBeTruthy();
    const decoded = decodeDataUrl(img!.getAttribute('src') ?? '');
    expect(decoded).toContain('width="64" height="32"');
  });
});