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

  it('opens a context menu on right-click and emits the selected action', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    el.matchCount = 2;
    const events: string[] = [];
    el.addEventListener('lib-delete-request', () => events.push('lib-delete-request'));
    document.body.appendChild(el);
    await el.updateComplete;

    // the in-row action buttons are gone: rows reserve no space for operations
    expect(el.shadowRoot!.querySelector('.tree-row-actions')).toBeNull();

    // right-click the first file row (root row + two files)
    const fileRow = el.shadowRoot!.querySelectorAll('.tree-row')[1]!;
    fileRow.dispatchEvent(
      new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 120, clientY: 160 })
    );
    await el.updateComplete;

    const portal = document.querySelector('app-modal-portal') as HTMLElement | null;
    const shadowHost = portal?.shadowRoot?.querySelector('.portal-shadow-host') as HTMLElement | null;
    const menu = shadowHost?.shadowRoot?.querySelector('app-menu') as HTMLElement | null;
    expect(menu).toBeTruthy();
    // the menu renders inside the portal's own update cycle: await it first
    await (menu as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    const labels = Array.from(menu!.shadowRoot!.querySelectorAll('.menu-item-label')).map((n) => n.textContent);
    expect(labels).toContain('Rename');
    expect(labels).toContain('Delete file');

    // pick Delete: the event reaches the shell and the menu layer is dropped
    const delBtn = Array.from(menu!.shadowRoot!.querySelectorAll<HTMLButtonElement>('button.menu-item')).find(
      (b) => b.textContent?.includes('Delete file')
    )!;
    delBtn.click();
    await el.updateComplete;
    expect(events).toEqual(['lib-delete-request']);
    // the menu layer is dropped: no app-menu survives in any portal entry
    const leftoverMenus = Array.from(document.querySelectorAll('app-modal-portal')).flatMap((p) => {
      const host = p.shadowRoot?.querySelector('.portal-shadow-host') as HTMLElement | null;
      return host?.shadowRoot ? Array.from(host.shadowRoot.querySelectorAll('app-menu')) : [];
    });
    expect(leftoverMenus).toHaveLength(0);
  });
});
