// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import { buildLazyLibraryRows, makeLibraryDocPath, type FileLibrary, type LibraryTreeNode } from '../../src/domain/libraries';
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

    // right-click the first file row (root row + two files); file rows have no inline action buttons
    const fileRow = el.shadowRoot!.querySelectorAll('.tree-row')[1]!;
    expect(fileRow.querySelector('.tree-row-actions')).toBeNull();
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
    expect(labels).toContain('Reveal in file manager');
    expect(labels).toContain('Rename');
    expect(labels).toContain('Move to trash');
    expect(labels).not.toContain('Delete permanently');

    // pick Delete: the event reaches the shell and the menu layer is dropped
    const delBtn = Array.from(menu!.shadowRoot!.querySelectorAll<HTMLButtonElement>('button.menu-item')).find(
      (b) => b.textContent?.includes('Move to trash')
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

  it('emits lib-file-reveal from the file context menu and shows F2 shortcut on Rename', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    el.matchCount = 2;
    let revealDetail: { libraryId: string; path: string } | null = null;
    el.addEventListener('lib-file-reveal', (e: Event) => {
      revealDetail = (e as CustomEvent<{ libraryId: string; path: string }>).detail;
    });
    document.body.appendChild(el);
    await el.updateComplete;

    const fileRow = el.shadowRoot!.querySelectorAll('.tree-row')[1]!;
    fileRow.dispatchEvent(
      new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 100, clientY: 140 })
    );
    await el.updateComplete;

    const portal = document.querySelector('app-modal-portal') as HTMLElement | null;
    const shadowHost = portal?.shadowRoot?.querySelector('.portal-shadow-host') as HTMLElement | null;
    const menu = shadowHost?.shadowRoot?.querySelector('app-menu') as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    await menu.updateComplete;

    const renameBtn = Array.from(menu.shadowRoot!.querySelectorAll<HTMLButtonElement>('button.menu-item')).find(
      (b) => b.textContent?.includes('Rename')
    )!;
    expect(renameBtn.textContent).toContain('F2');

    const revealBtn = Array.from(menu.shadowRoot!.querySelectorAll<HTMLButtonElement>('button.menu-item')).find(
      (b) => b.textContent?.includes('Reveal in file manager')
    )!;
    expect(revealBtn).toBeTruthy();
    revealBtn.click();
    await el.updateComplete;

    expect(revealDetail).toEqual({ libraryId: 'lib-1', path: 'chapter_01.md' });
  });

  it('uses platform-specific file reveal labels', async () => {
    const cases = [
      { platform: 'windows', label: 'Открыть в проводнике' },
      { platform: 'macos', label: 'Открыть в Finder' },
      { platform: 'linux', label: 'Открыть в файловом менеджере' },
    ] as const;

    for (const { platform, label } of cases) {
      const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
      el.lang = 'ru';
      el.platform = platform;
      el.libraries = LIBS;
      el.activeLibraryId = 'lib-1';
      el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
      document.body.appendChild(el);
      await el.updateComplete;

      const fileRow = el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row')[1]!;
      fileRow.dispatchEvent(
        new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 100, clientY: 140 }),
      );
      await el.updateComplete;

      const portal = document.querySelector('app-modal-portal') as HTMLElement | null;
      const shadowHost = portal?.shadowRoot?.querySelector('.portal-shadow-host') as HTMLElement | null;
      const menu = shadowHost!.shadowRoot!.querySelector('app-menu') as HTMLElement & {
        updateComplete: Promise<unknown>;
      };
      await menu.updateComplete;
      const labels = Array.from(menu.shadowRoot!.querySelectorAll('.menu-item-label')).map((n) => n.textContent);
      expect(labels).toContain(label);

      el.remove();
      document.body.innerHTML = '';
    }
  });

  it('opens inline rename on F2 for files and folders and renders textbox inside the row', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    const nodesWithDir: LibraryTreeNode[] = [
      { path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
      ...NODES,
    ];
    el.rows = buildLazyLibraryRows(nodesWithDir, new Set(['']), new Set(['docs'])).rows;
    el.matchCount = 2;

    const renameRequests: Array<{ libraryId: string; path: string; name: string; kind: 'file' | 'dir' }> = [];
    let submittedName = '';
    let cancelledCount = 0;
    el.addEventListener('lib-rename-open', (e: Event) => {
      renameRequests.push((e as CustomEvent<{ libraryId: string; path: string; name: string; kind: 'file' | 'dir' }>).detail);
    });
    el.addEventListener('lib-rename-submit', (e: Event) => {
      submittedName = (e as CustomEvent<{ name: string }>).detail.name;
    });
    el.addEventListener('lib-rename-cancel', () => {
      cancelledCount++;
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const rows = el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row');
    // root = 0, dir = 1, chapter_01.md = 2
    rows[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'F2', bubbles: true, cancelable: true }));
    rows[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'F2', bubbles: true, cancelable: true }));
    expect(renameRequests).toEqual([
      { libraryId: 'lib-1', path: 'docs', name: 'docs', kind: 'dir' },
      { libraryId: 'lib-1', path: 'chapter_01.md', name: 'chapter_01.md', kind: 'file' },
    ]);

    el.renameDialog = {
      libraryId: 'lib-1',
      path: 'chapter_01.md',
      name: 'chapter_01.md',
      kind: 'file',
    };
    await el.updateComplete;

    const fileRow = el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row')[2];
    expect(fileRow.classList.contains('is-renaming')).toBe(true);
    expect(fileRow.querySelector('.tree-name')).toBeNull();
    const input = fileRow.querySelector<HTMLInputElement>('.tree-rename-input');
    expect(input).toBeTruthy();
    expect(input!.value).toBe('chapter_01.md');
    expect(input!.selectionStart).toBe(0);
    expect(input!.selectionEnd).toBe('chapter_01'.length);

    // F2 while typing inside the inline textbox must not re-emit lib-rename-open
    input!.dispatchEvent(new KeyboardEvent('keydown', { key: 'F2', bubbles: true, cancelable: true }));
    expect(renameRequests).toHaveLength(2);

    input!.value = 'chapter_01_renamed.md';
    input!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    expect(submittedName).toBe('chapter_01_renamed.md');

    input!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    expect(cancelledCount).toBe(1);
  });

  it('returns focus to the tree after rename submit and cancel', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    document.body.appendChild(el);
    await el.updateComplete;

    el.renameDialog = { libraryId: 'lib-1', path: 'chapter_01.md', name: 'chapter_01.md', kind: 'file' };
    await el.updateComplete;
    const input = el.shadowRoot!.querySelector<HTMLInputElement>('.tree-rename-input')!;
    input.value = 'chapter_01_renamed.md';
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));

    // Simulate the shell completing the relocation before closing the prompt.
    el.rows = buildLazyLibraryRows([
      { path: 'chapter_01_renamed.md', name: 'chapter_01_renamed.md', kind: 'file', size: 1200, mtimeMs: 0, ext: '.md' },
      NODES[1],
    ], new Set(['']), new Set()).rows;
    el.selectedPath = 'chapter_01_renamed.md';
    el.renameDialog = null;
    await el.updateComplete;
    const renamedRow = el.shadowRoot!.querySelector<HTMLElement>('[data-tree-path="chapter_01_renamed.md"]')!;
    expect(el.shadowRoot!.activeElement).toBe(renamedRow);

    el.renameDialog = { libraryId: 'lib-1', path: 'notes.txt', name: 'notes.txt', kind: 'file' };
    await el.updateComplete;
    const cancelInput = el.shadowRoot!.querySelector<HTMLInputElement>('.tree-rename-input')!;
    cancelInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    el.renameDialog = null;
    await el.updateComplete;
    const notesRow = el.shadowRoot!.querySelector<HTMLElement>('[data-tree-path="notes.txt"]')!;
    expect(el.shadowRoot!.activeElement).toBe(notesRow);
  });

  it('marks the file selected for compare with class, data attribute, and icon', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    el.matchCount = 2;
    el.hasCompareSelected = true;
    el.compareSelectedPath = makeLibraryDocPath('lib-1', 'chapter_01.md');
    document.body.appendChild(el);
    await el.updateComplete;

    const rows = el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row');
    expect(rows[1].classList.contains('is-compare-selected')).toBe(true);
    expect(rows[1].getAttribute('data-compare-selected')).toBe('true');
    const markBtn = rows[1].querySelector<HTMLButtonElement>('.tree-compare-mark');
    expect(markBtn).toBeTruthy();
    expect(rows[1].getAttribute('title')).toContain('Selected for compare');

    let cleared = 0;
    let opened = 0;
    el.addEventListener('lib-compare-clear', () => { cleared++; });
    el.addEventListener('lib-open-file', () => { opened++; });
    markBtn!.click();
    expect(cleared).toBe(1);
    expect(opened).toBe(0);

    // context menu on the marked file shows "Clear compare selection"
    rows[1].dispatchEvent(
      new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 100, clientY: 140 })
    );
    await el.updateComplete;
    const portal = document.querySelector('app-modal-portal') as HTMLElement | null;
    const shadowHost = portal?.shadowRoot?.querySelector('.portal-shadow-host') as HTMLElement | null;
    const menu = shadowHost?.shadowRoot?.querySelector('app-menu') as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    await menu.updateComplete;
    const clearItem = Array.from(menu.shadowRoot!.querySelectorAll<HTMLButtonElement>('button.menu-item')).find(
      (b) => b.textContent?.includes('Clear compare selection')
    );
    expect(clearItem).toBeTruthy();
    clearItem!.click();
    expect(cleared).toBe(2);

    expect(rows[2].classList.contains('is-compare-selected')).toBe(false);
    expect(rows[2].getAttribute('data-compare-selected')).toBeNull();
    expect(rows[2].querySelector('.tree-compare-mark')).toBeNull();
  });

  it('keeps children of the scrollable tree at their natural flex size', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    el.matchCount = 2;
    document.body.appendChild(el);
    await el.updateComplete;

    const scroll = el.shadowRoot!.querySelector('.lib-tree-scroll')!;
    expect(scroll.querySelector('.tree-row')).toBeTruthy();
    const { readFileSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    const cssText = readFileSync(
      resolve(process.cwd(), 'src/components/viewer/viewer-library-tree/viewer-library-tree.css'),
      'utf8',
    );
    expect(cssText).toMatch(/\.lib-tree-scroll > \*\s*\{[^}]*flex-shrink:\s*0/);
  });

  it('highlights selectedPath and emits lib-select-entry for root, dir, and file clicks', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    const nodesWithDir: LibraryTreeNode[] = [
      { path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
      ...NODES,
    ];
    el.rows = buildLazyLibraryRows(nodesWithDir, new Set(['']), new Set(['docs'])).rows;
    el.matchCount = 2;
    el.selectedPath = 'docs';

    const selected: Array<{ path: string; kind: string }> = [];
    el.addEventListener('lib-select-entry', (e: Event) => {
      const d = (e as CustomEvent<{ path: string; kind: string }>).detail;
      selected.push({ path: d.path, kind: d.kind });
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const rows = el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row');
    expect(rows[1].classList.contains('is-selected')).toBe(true);

    rows[0].click();
    rows[1].click();
    rows[2].click();
    expect(selected).toEqual([
      { path: '', kind: 'root' },
      { path: 'docs', kind: 'dir' },
      { path: 'chapter_01.md', kind: 'file' },
    ]);
  });

  it('opens file information with Alt+Enter without opening the file', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    const infoRequests: Array<{ libraryId: string; path: string }> = [];
    const opened: string[] = [];
    el.addEventListener('lib-info-open', (e: Event) => {
      infoRequests.push((e as CustomEvent<{ libraryId: string; path: string }>).detail);
    });
    el.addEventListener('lib-open-file', (e: Event) => {
      opened.push((e as CustomEvent<{ relPath: string }>).detail.relPath);
    });
    document.body.appendChild(el);
    await el.updateComplete;

    const fileRow = el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row')[1]!;
    fileRow.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', altKey: true, bubbles: true, cancelable: true }),
    );
    expect(infoRequests).toEqual([{ libraryId: 'lib-1', path: 'chapter_01.md' }]);
    expect(opened).toEqual([]);
    expect(el.shadowRoot!.activeElement).toBe(fileRow);
  });

  it('requests Trash for Del and permanent deletion for Shift+Del, including macOS Backspace', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    const requests: Array<{ path: string; permanent: boolean }> = [];
    const opened: string[] = [];
    el.addEventListener('lib-delete-request', (e: Event) => {
      const detail = (e as CustomEvent<{ path: string; permanent: boolean }>).detail;
      requests.push({ path: detail.path, permanent: detail.permanent });
    });
    el.addEventListener('lib-open-file', (e: Event) => {
      opened.push((e as CustomEvent<{ relPath: string }>).detail.relPath);
    });
    document.body.appendChild(el);
    await el.updateComplete;

    const fileRow = el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row')[1]!;
    const press = (key: string, shiftKey = false) => {
      fileRow.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true }));
    };
    press('Delete');
    press('Delete', true);
    press('Backspace');
    press('Backspace', true);

    expect(requests).toEqual([
      { path: 'chapter_01.md', permanent: false },
      { path: 'chapter_01.md', permanent: true },
      { path: 'chapter_01.md', permanent: false },
      { path: 'chapter_01.md', permanent: true },
    ]);
    expect(opened).toEqual([]);
  });

  it('refreshes the active library with F5 and restores row focus', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    const refreshed: string[] = [];
    el.addEventListener('lib-refresh', (e: Event) => {
      refreshed.push((e as CustomEvent<{ id: string }>).detail.id);
    });
    document.body.appendChild(el);
    await el.updateComplete;

    const fileRow = el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row')[1]!;
    fileRow.focus();
    await el.updateComplete;
    fileRow.dispatchEvent(new KeyboardEvent('keydown', { key: 'F5', bubbles: true, cancelable: true }));

    expect(refreshed).toEqual(['lib-1']);

    el.loading = true;
    await el.updateComplete;
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    el.loading = false;
    await el.updateComplete;

    const refreshedRow = el.shadowRoot!.querySelector<HTMLElement>('[data-tree-path="chapter_01.md"]')!;
    expect(el.shadowRoot!.activeElement).toBe(refreshedRow);
  });

  it('restores inline input focus after a tree refresh', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    document.body.appendChild(el);
    await el.updateComplete;

    el.renameDialog = { libraryId: 'lib-1', path: 'chapter_01.md', name: 'chapter_01.md', kind: 'file' };
    await el.updateComplete;
    const input = el.shadowRoot!.querySelector<HTMLInputElement>('.tree-rename-input')!;
    expect(el.shadowRoot!.activeElement).toBe(input);

    el.loading = true;
    await el.updateComplete;
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    el.loading = false;
    await el.updateComplete;

    const refreshedInput = el.shadowRoot!.querySelector<HTMLInputElement>('.tree-rename-input')!;
    expect(el.shadowRoot!.activeElement).toBe(refreshedInput);
  });

  it('supports standard keyboard navigation: roving tabindex, arrows, Home/End, Enter, Delete, and type-ahead', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    const treeNodes: LibraryTreeNode[] = [
      { path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
      { path: 'docs/intro.md', name: 'intro.md', kind: 'file', size: 500, mtimeMs: 0, ext: '.md' },
      { path: 'chapter_01.md', name: 'chapter_01.md', kind: 'file', size: 1200, mtimeMs: 0, ext: '.md' },
      { path: 'notes.txt', name: 'notes.txt', kind: 'file', size: 400, mtimeMs: 0, ext: '.txt' },
    ];
    // Start with docs collapsed
    el.rows = buildLazyLibraryRows(treeNodes, new Set(['', 'docs']), new Set(['docs'])).rows;

    const selected: string[] = [];
    const toggled: string[] = [];
    const opened: string[] = [];
    const deleted: string[] = [];
    el.addEventListener('lib-select-entry', (e: Event) => {
      selected.push((e as CustomEvent<{ path: string }>).detail.path);
    });
    el.addEventListener('lib-toggle-dir', (e: Event) => {
      toggled.push((e as CustomEvent<{ path: string }>).detail.path);
    });
    el.addEventListener('lib-open-file', (e: Event) => {
      opened.push((e as CustomEvent<{ relPath: string }>).detail.relPath);
    });
    el.addEventListener('lib-delete-request', (e: Event) => {
      deleted.push((e as CustomEvent<{ path: string }>).detail.path);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const getRows = () => el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row');
    const tabZeros = () => Array.from(getRows()).filter((r) => r.getAttribute('tabindex') === '0');

    // Only root has tabindex="0" initially, with aria-level="1"
    expect(tabZeros()).toHaveLength(1);
    expect(getRows()[0].getAttribute('tabindex')).toBe('0');
    expect(getRows()[0].getAttribute('aria-level')).toBe('1');
    expect(getRows()[1].getAttribute('aria-level')).toBe('2');

    // ArrowDown from root -> docs
    getRows()[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).toBe(getRows()[1]);
    expect(tabZeros()).toEqual([getRows()[1]]);
    expect(selected.at(-1)).toBe('docs');

    // ArrowRight on collapsed dir expands it (emits lib-toggle-dir)
    getRows()[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
    expect(toggled).toEqual(['docs']);

    // Delete on dir does nothing
    getRows()[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true, cancelable: true }));
    expect(deleted).toEqual([]);

    // Expand docs in rows -> root, docs, docs/intro.md, chapter_01.md, notes.txt
    el.rows = buildLazyLibraryRows(treeNodes, new Set(['', 'docs']), new Set()).rows;
    await el.updateComplete;

    // ArrowRight on expanded dir moves focus to first child (docs/intro.md)
    getRows()[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).toBe(getRows()[2]);
    expect(getRows()[2].dataset.treePath).toBe('docs/intro.md');
    expect(getRows()[2].getAttribute('aria-level')).toBe('3');

    // Enter on file opens it
    getRows()[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    expect(opened).toEqual(['docs/intro.md']);

    // ArrowLeft on file moves focus back to parent dir (docs)
    getRows()[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).toBe(getRows()[1]);
    expect(getRows()[1].dataset.treePath).toBe('docs');

    // ArrowLeft on expanded dir collapses it
    getRows()[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }));
    expect(toggled).toEqual(['docs', 'docs']);

    // End jumps to last row (notes.txt), Delete emits lib-delete-request
    getRows()[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).toBe(getRows()[4]);
    getRows()[4].dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true, cancelable: true }));
    expect(deleted).toEqual(['notes.txt']);

    // ArrowUp moves to chapter_01.md
    getRows()[4].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).toBe(getRows()[3]);
    expect(getRows()[3].dataset.treePath).toBe('chapter_01.md');

    // Home jumps back to root
    getRows()[3].dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).toBe(getRows()[0]);
    expect(getRows()[0].dataset.treePath).toBe('');

    // Type-ahead 'n' jumps to notes.txt
    getRows()[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'n', bubbles: true, cancelable: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).toBe(getRows()[4]);
    expect(getRows()[4].dataset.treePath).toBe('notes.txt');

    // Moving with arrows never opens files
    expect(opened).toEqual(['docs/intro.md']);
  });

  it('highlights search matches and offers a clear-filter button when empty', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.filter = 'ch';
    const treeNodes: LibraryTreeNode[] = [
      { path: 'charts', name: 'charts', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
      { path: 'chapter_01.md', name: 'chapter_01.md', kind: 'file', size: 1200, mtimeMs: 0, ext: '.md' },
    ];
    el.rows = buildLazyLibraryRows(treeNodes, new Set(['']), new Set(['charts'])).rows;
    el.matchCount = 2;

    let clearedFilter: string | null = null;
    el.addEventListener('lib-filter', (e: Event) => {
      clearedFilter = (e as CustomEvent<{ value: string }>).detail.value;
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const marks = Array.from(el.shadowRoot!.querySelectorAll('mark.tree-match')).map((m) => m.textContent);
    expect(marks).toEqual(['ch', 'ch']);

    el.rows = [];
    el.matchCount = 0;
    await el.updateComplete;

    const clearBtn = el.shadowRoot!.querySelector<HTMLButtonElement>('.tree-clear-filter-btn');
    expect(clearBtn).toBeTruthy();
    clearBtn!.click();
    expect(clearedFilter).toBe('');
  });

  it('renders a single folder icon on the root row without a duplicate chevron icon', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    document.body.appendChild(el);
    await el.updateComplete;

    const rootRow = el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row')[0];
    expect(rootRow.querySelector('.tree-chevron')).toBeNull();
    expect(rootRow.querySelectorAll('.tree-icon svg')).toHaveLength(1);
  });

  it('auto-cancels inline rename and new-item inputs on blur without double-emitting after Escape', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;

    let renameCancels = 0;
    let newFileCancels = 0;
    el.addEventListener('lib-rename-cancel', () => { renameCancels++; });
    el.addEventListener('lib-new-file-cancel', () => { newFileCancels++; });

    document.body.appendChild(el);

    // Inline rename blur
    el.renameDialog = { libraryId: 'lib-1', path: 'chapter_01.md', name: 'chapter_01.md', kind: 'file' };
    await el.updateComplete;
    const renameInput = el.shadowRoot!.querySelector<HTMLInputElement>('.tree-rename-input')!;
    renameInput.dispatchEvent(new FocusEvent('blur'));
    expect(renameCancels).toBe(1);

    // Escape followed by blur must not double-emit
    el.renameDialog = null;
    await el.updateComplete;
    el.renameDialog = { libraryId: 'lib-1', path: 'notes.txt', name: 'notes.txt', kind: 'file' };
    await el.updateComplete;
    const renameInput2 = el.shadowRoot!.querySelector<HTMLInputElement>('.tree-rename-input')!;
    renameInput2.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    renameInput2.dispatchEvent(new FocusEvent('blur'));
    expect(renameCancels).toBe(2);

    // Inline new-item blur
    el.renameDialog = null;
    el.newFileDialog = { dir: '', kind: 'file' };
    await el.updateComplete;
    const newInput = el.shadowRoot!.querySelector<HTMLInputElement>('.tree-new-file-input')!;
    newInput.dispatchEvent(new FocusEvent('blur'));
    expect(newFileCancels).toBe(1);

    // Escape followed by blur must not double-emit
    el.newFileDialog = null;
    await el.updateComplete;
    el.newFileDialog = { dir: '', kind: 'folder' };
    await el.updateComplete;
    const newInput2 = el.shadowRoot!.querySelector<HTMLInputElement>('.tree-new-file-input')!;
    newInput2.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    newInput2.dispatchEvent(new FocusEvent('blur'));
    expect(newFileCancels).toBe(2);
  });

  it('emits quick action events from root and folder rows without toggling folders', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    const treeNodes: LibraryTreeNode[] = [
      { path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
      ...NODES,
    ];
    el.rows = buildLazyLibraryRows(treeNodes, new Set(['']), new Set(['docs'])).rows;

    const newFiles: Array<{ libraryId: string; dir: string }> = [];
    const newFolders: Array<{ libraryId: string; dir: string }> = [];
    const toggled: string[] = [];
    el.addEventListener('lib-new-file-open', (e: Event) => {
      newFiles.push((e as CustomEvent<{ libraryId: string; dir: string }>).detail);
    });
    el.addEventListener('lib-new-folder-open', (e: Event) => {
      newFolders.push((e as CustomEvent<{ libraryId: string; dir: string }>).detail);
    });
    el.addEventListener('lib-toggle-dir', (e: Event) => {
      toggled.push((e as CustomEvent<{ path: string }>).detail.path);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const rows = el.shadowRoot!.querySelectorAll<HTMLElement>('.tree-row');
    const rootButtons = rows[0].querySelectorAll<HTMLButtonElement>('.tree-row-action-btn');
    expect(rootButtons).toHaveLength(2);
    rootButtons[0].click();
    rootButtons[1].click();

    const dirButtons = rows[1].querySelectorAll<HTMLButtonElement>('.tree-row-action-btn');
    expect(dirButtons).toHaveLength(2);
    dirButtons[0].click();
    dirButtons[1].click();

    expect(newFiles).toEqual([
      { libraryId: 'lib-1', dir: '' },
      { libraryId: 'lib-1', dir: 'docs' },
    ]);
    expect(newFolders).toEqual([
      { libraryId: 'lib-1', dir: '' },
      { libraryId: 'lib-1', dir: 'docs' },
    ]);
    expect(toggled).toEqual([]);
  });

  it('focusFirstItem focuses the first filtered row when searching, or root otherwise', async () => {
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = LIBS;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    document.body.appendChild(el);
    await el.updateComplete;

    el.focusFirstItem();
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).toBe(el.shadowRoot!.querySelectorAll('.tree-row')[0]);

    el.filter = 'chap';
    await el.updateComplete;
    el.focusFirstItem();
    await el.updateComplete;
    const focused = el.shadowRoot!.activeElement as HTMLElement;
    expect(focused.dataset.treePath).toBe('chapter_01.md');
  });

  it('marks a git-integrated project root with the git glyph and hides it for plain projects', async () => {
    const libs: FileLibrary[] = [
      { id: 'lib-1', name: 'Analysis', path: '/tmp/analysis', exists: true, isGit: true, addedAt: 0 },
      { id: 'lib-2', name: 'Notes', path: '/tmp/notes', exists: true, addedAt: 0 },
    ];
    const el = document.createElement('viewer-library-tree') as ViewerLibraryTree;
    el.lang = 'en';
    el.libraries = libs;
    el.activeLibraryId = 'lib-1';
    el.rows = buildLazyLibraryRows(NODES, new Set(['']), new Set()).rows;
    document.body.appendChild(el);
    await el.updateComplete;

    const rootRow = el.shadowRoot!.querySelector<HTMLElement>('.tree-row.is-root')!;
    const badge = rootRow.querySelector('.tree-git-badge');
    expect(badge).toBeTruthy();
    expect(badge!.getAttribute('title')).toBe('Project integrated with Git');
    expect(badge!.querySelector('svg')).toBeTruthy();

    // switching to a plain project hides the glyph
    el.activeLibraryId = 'lib-2';
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.tree-row.is-root .tree-git-badge')).toBeNull();
  });
});
