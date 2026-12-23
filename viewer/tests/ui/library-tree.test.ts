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
  it('renders rows and keeps the status strip mounted when toggling moveError', async () => {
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

    const slotBefore = el.shadowRoot!.querySelector('.tree-status');
    expect(slotBefore).toBeTruthy();
    expect(slotBefore!.classList.contains('is-error')).toBe(false);

    el.moveError = 'Cannot move folder into itself';
    await el.updateComplete;

    const slotAfter = el.shadowRoot!.querySelector('.tree-status');
    expect(slotAfter).toBe(slotBefore);
    expect(slotAfter!.classList.contains('is-error')).toBe(true);
    expect(slotAfter!.getAttribute('title')).toBe('Cannot move folder into itself');
  });
});
