// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/common/app-markdown/app-markdown';
import type { AppMarkdown } from '../../src/components/common/app-markdown/app-markdown';

function makeLongMarkdown(paragraphs: number): string {
  const parts: string[] = [];
  for (let i = 1; i <= paragraphs; i++) {
    if (i % 40 === 1) {
      parts.push(`## Глава ${Math.ceil(i / 40)}`);
    }
    parts.push(`Абзац номер ${i}. Длинный текст для проверки виртуализации чанков и плавной прокрутки.`);
  }
  return parts.join('\n\n');
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<app-markdown> chunk virtualization', () => {
  it('mounts a bounded sliding window of chunks for large documents', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    // > 12 chunks (CHUNK_SIZE = 24 blocks, so 400 paragraphs => ~17+ chunks)
    md.content = makeLongMarkdown(400);
    document.body.appendChild(md);
    await md.updateComplete;

    const sr = md.shadowRoot!;
    const chunks = sr.querySelectorAll('.prose-chunk[data-chunk]');
    expect(chunks.length).toBeGreaterThan(0);
    expect(chunks.length).toBeLessThan(12);

    const topSpacer = sr.querySelector('.prose-spacer-top') as HTMLElement | null;
    const bottomSpacer = sr.querySelector('.prose-spacer-bottom') as HTMLElement | null;
    expect(topSpacer).toBeTruthy();
    expect(bottomSpacer).toBeTruthy();
    expect(bottomSpacer!.hidden).toBe(false);
    expect(Number.parseFloat(bottomSpacer!.style.height)).toBeGreaterThan(0);
  });

  it('keeps non-virtualized rendering for short documents', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = makeLongMarkdown(10);
    document.body.appendChild(md);
    await md.updateComplete;

    const sr = md.shadowRoot!;
    expect(sr.querySelector('.prose-spacer-top')).toBeNull();
    expect(sr.querySelector('.prose-spacer-bottom')).toBeNull();
    expect(sr.querySelectorAll('.prose-chunk[data-chunk]').length).toBeGreaterThan(0);
  });

  it('jumps the virtual window directly on scrollToLine and mounts all chunks on ensureAllRendered', async () => {
    const scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    Object.defineProperty(scroller, 'clientHeight', { value: 600, configurable: true });
    Object.defineProperty(scroller, 'scrollHeight', { value: 8000, configurable: true });
    const md = document.createElement('app-markdown') as AppMarkdown;
    const content = makeLongMarkdown(400);
    md.content = content;
    scroller.appendChild(md);
    document.body.appendChild(scroller);
    await md.updateComplete;

    const targetIdx = content.indexOf('Абзац номер 350.');
    const targetLine = content.slice(0, targetIdx).split('\n').length;

    const jumped = await md.scrollToLine(targetLine);
    expect(jumped).toBe(true);
    await md.updateComplete;

    const sr = md.shadowRoot!;
    const mountedText = Array.from(sr.querySelectorAll('.prose-chunk[data-chunk]'))
      .map((el) => el.textContent ?? '')
      .join(' ');
    expect(mountedText).toContain('Абзац номер 350.');

    // Top spacer should now be active since we jumped near the end
    const topSpacer = sr.querySelector('.prose-spacer-top') as HTMLElement | null;
    expect(topSpacer).toBeTruthy();
    expect(Number.parseFloat(topSpacer!.style.height)).toBeGreaterThan(0);

    // ensureAllRendered switches out of windowing so print/export has full DOM
    await md.ensureAllRendered();
    await md.updateComplete;
    const allChunks = sr.querySelectorAll('.prose-chunk[data-chunk]');
    expect(allChunks.length).toBeGreaterThanOrEqual(15);
    expect(sr.querySelector('.prose-spacer-top')).toBeNull();
    expect(sr.querySelector('.prose-spacer-bottom')).toBeNull();
  });

  it('resolves findSyncLineAtOffset and scrollToLineForSync without crashing on virtualized docs', async () => {
    const scroller = document.createElement('div');
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = makeLongMarkdown(400);
    scroller.appendChild(md);
    document.body.appendChild(scroller);
    await md.updateComplete;

    const line = md.findSyncLineAtOffset(0);
    expect(line).toBeGreaterThanOrEqual(0);

    const ok = md.scrollToLineForSync(600, scroller);
    expect(ok).toBe(true);
  });
});
