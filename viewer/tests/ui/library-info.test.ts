// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import type { LibraryEntryMeta } from '../../src/domain/libraries';
import '../../src/components/viewer/viewer-library-info/viewer-library-info';
import type { ViewerLibraryInfo } from '../../src/components/viewer/viewer-library-info/viewer-library-info';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<viewer-library-info>', () => {
  it('renders empty state when nothing is selected and emits lib-info-close', async () => {
    const el = document.createElement('viewer-library-info') as ViewerLibraryInfo;
    el.lang = 'en';
    let closed = 0;
    el.addEventListener('lib-info-close', () => {
      closed++;
    });
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.info-empty')).toBeTruthy();
    el.shadowRoot!.querySelector<HTMLButtonElement>('.info-close-btn')!.click();
    expect(closed).toBe(1);
  });

  it('renders file attributes and metadata including text stats', async () => {
    const meta: LibraryEntryMeta = {
      ok: true,
      name: 'chapter_01.md',
      path: 'docs/chapter_01.md',
      absPath: '/tmp/book/docs/chapter_01.md',
      kind: 'file',
      size: 2048,
      mtimeMs: Date.UTC(2026, 5, 10, 14, 30),
      birthtimeMs: Date.UTC(2026, 4, 1, 9, 0),
      readonly: false,
      permissions: '0644',
      ext: '.md',
      mime: 'text/markdown',
      isBinary: false,
      encoding: 'UTF-8',
      lines: 120,
      words: 540,
      chars: 2010,
    };
    const el = document.createElement('viewer-library-info') as ViewerLibraryInfo;
    el.lang = 'en';
    el.meta = meta;
    document.body.appendChild(el);
    await el.updateComplete;

    const text = el.shadowRoot!.textContent ?? '';
    expect(text).toContain('chapter_01.md');
    expect(text).toContain('Markdown document');
    expect(text).toContain('120');
    expect(text).toContain('540');
    expect(text).toContain('UTF-8');
    expect(text).toContain('text/markdown');
    expect(text).toContain('Read & write (0644)');
    expect(text).toContain('docs/chapter_01.md');
    expect(el.shadowRoot!.querySelector('.info-copy-btn')).toBeTruthy();
  });

  it('renders directory counts and total size', async () => {
    const meta: LibraryEntryMeta = {
      ok: true,
      name: 'docs',
      path: 'docs',
      absPath: '/tmp/book/docs',
      kind: 'dir',
      size: 0,
      mtimeMs: Date.UTC(2026, 5, 10, 14, 30),
      readonly: true,
      permissions: '0555',
      ext: '',
      directFiles: 3,
      directDirs: 1,
      totalFiles: 12,
      totalDirs: 2,
      totalSize: 40960,
      truncated: false,
    };
    const el = document.createElement('viewer-library-info') as ViewerLibraryInfo;
    el.lang = 'en';
    el.meta = meta;
    document.body.appendChild(el);
    await el.updateComplete;

    const text = el.shadowRoot!.textContent ?? '';
    expect(text).toContain('Folder');
    expect(text).toContain('3 / 12');
    expect(text).toContain('1 / 2');
    expect(text).toContain('Read-only (0555)');
    expect(el.shadowRoot!.querySelector('.info-subtitle')).toBeTruthy();
    expect(el.shadowRoot!.querySelector('.info-path-bar')).toBeTruthy();
  });

  it('keeps fixed slot counts mounted for minimal fallback metadata to avoid layout shift', async () => {
    const minimal: LibraryEntryMeta = {
      ok: true,
      name: 'data.bin',
      path: 'bin/data.bin',
      kind: 'file',
      size: 512,
      mtimeMs: 0,
      ext: '.bin',
    };
    const el = document.createElement('viewer-library-info') as ViewerLibraryInfo;
    el.lang = 'en';
    el.meta = minimal;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot!.querySelectorAll('.info-metric')).toHaveLength(3);
    expect(el.shadowRoot!.querySelectorAll('.info-meta-item')).toHaveLength(2);
    expect(el.shadowRoot!.querySelectorAll('.info-attr-row')).toHaveLength(2);
    expect(el.shadowRoot!.querySelector('.info-path-bar')).toBeTruthy();
  });
});
