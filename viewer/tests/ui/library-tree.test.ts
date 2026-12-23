// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import { buildLazyLibraryRows, type FileLibrary, type LibraryTreeNode } from '../../src/domain/libraries';
import '../../src/components/viewer/viewer-library-tree/viewer-library-tree';
import type { ViewerLibraryTree } from '../../src/components/viewer/viewer-library-tree/viewer-library-tree';

afterEach(() => {
  document.body.innerHTML = '';
});

const LIBS: FileLibrary[] = [
  { id: 'lib-1', name: 'Analysis', path: '/tmp/analysis', exists: true, addedAt: 0 },
];

const NODES: LibraryTreeNode[] = [
  { path: 'chapter_01.md', name: 'chapter_01.md', kind: 'file', size: 1200, mtimeMs: 0, ext: '.md' },
  { path: 'notes.txt', name: 'notes.txt', kind: 'file', size: 400, mtimeMs: 0, ext: '.txt' },
];

describe('<viewer-library-tree>', () => {
  it('shows the move status bar above the tree, dismissible with ×, re-shown on a new error', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    el.matchCount = 2;
    document.body.appendChild(el);
    await el.updateComplete;

    // the old in-flow slot between the root row and the branches is gone
    expect(el.shadowRoot!.querySelector('.tree-error-slot')).toBeNull();
    // no error: the status bar is not mounted and takes no space
    expect(el.shadowRoot!.querySelector('.tree-status')).toBeNull();

    el.moveError = 'Cannot move folder into itself';
    await el.updateComplete;

    const bar = el.shadowRoot!.querySelector('.tree-status');
    expect(bar).toBeTruthy();
    // the bar sits above the tree (first child of the panel, before the scroller)
    expect(el.shadowRoot!.querySelector('.lib-panel')!.firstElementChild).toBe(bar);
    expect(bar!.querySelector('.tree-status-text')!.textContent).toBe('Cannot move folder into itself');

    // dismiss with ×: the bar leaves the DOM and takes no space again
    bar!.querySelector('.tree-status-close')!.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.tree-status')).toBeNull();

    // a new error re-shows the bar
    el.moveError = 'Another move problem';
    await el.updateComplete;
    const bar2 = el.shadowRoot!.querySelector('.tree-status');
    expect(bar2).toBeTruthy();
    expect(bar2!.querySelector('.tree-status-text')!.textContent).toBe('Another move problem');

    // the very same message with a bumped seq (a repeated failure) re-shows it too
    bar2!.querySelector('.tree-status-close')!.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.tree-status')).toBeNull();
    el.moveErrorSeq = 2;
    await el.updateComplete;
    const bar3 = el.shadowRoot!.querySelector('.tree-status');
    expect(bar3).toBeTruthy();
    expect(bar3!.querySelector('.tree-status-text')!.textContent).toBe('Another move problem');
  });
});
