// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-slides-overlay/viewer-slides-overlay';
import type { ViewerSlidesOverlay } from '../../src/components/viewer/viewer-slides-overlay/viewer-slides-overlay';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<viewer-slides-overlay>', () => {
  it('stays hidden (no open attribute) when closed and opens cleanly when open=true', async () => {
    const el = document.createElement('viewer-slides-overlay') as ViewerSlidesOverlay;
    el.markdown = '# Slide 1\n\n---\n\n## Slide 2';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.hasAttribute('open')).toBe(false);
    expect(el.shadowRoot!.querySelector('.slide-stage')).toBeNull();
    const { readFileSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    const cssText = readFileSync(
      resolve(process.cwd(), 'src/components/viewer/viewer-slides-overlay/viewer-slides-overlay.css'),
      'utf8',
    );
    expect(cssText).toMatch(/:host\s*\{\s*display:\s*none;/);
    expect(cssText).toMatch(/:host\(\[open\]\)\s*\{/);

    el.open = true;
    await el.updateComplete;
    expect(el.hasAttribute('open')).toBe(true);
    expect(el.shadowRoot!.querySelector('.counter')?.textContent?.trim()).toBe('1 / 2');
  });
});
