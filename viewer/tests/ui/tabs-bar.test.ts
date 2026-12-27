// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-tabs-bar/viewer-tabs-bar';
import type { ViewerTabsBar } from '../../src/components/viewer/viewer-tabs-bar/viewer-tabs-bar';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<viewer-tabs-bar>', () => {
  it('renders dirty dot, switches tabs on click, and closes on button or middle-click', async () => {
    const el = document.createElement('viewer-tabs-bar') as ViewerTabsBar;
    el.tabs = [
      { id: 'a.md', label: 'A', path: '/book/a.md', dirty: false },
      { id: 'b.md', label: 'B', path: '/book/b.md', dirty: true },
    ];
    el.activeId = 'a.md';

    let selected = '';
    let closed = '';
    el.addEventListener('tab-select', (e: Event) => {
      selected = (e as CustomEvent<{ id: string }>).detail.id;
    });
    el.addEventListener('tab-close', (e: Event) => {
      closed = (e as CustomEvent<{ id: string }>).detail.id;
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const tabs = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab-item');
    expect(tabs).toHaveLength(2);
    expect(tabs[1].querySelector('.dirty-dot')).toBeTruthy();

    tabs[1].click();
    expect(selected).toBe('b.md');

    tabs[0].dispatchEvent(new MouseEvent('auxclick', { button: 1, bubbles: true }));
    expect(closed).toBe('a.md');

    closed = '';
    tabs[1].querySelector<HTMLButtonElement>('.close-btn')!.click();
    expect(closed).toBe('b.md');
  });

  it('marks preview tabs with is-preview and emits tab-pin on double-click', async () => {
    const el = document.createElement('viewer-tabs-bar') as ViewerTabsBar;
    el.tabs = [
      { id: 'a.md', label: 'A', path: '/book/a.md', preview: false },
      { id: 'b.md', label: 'B', path: '/book/b.md', preview: true },
    ];
    el.activeId = 'b.md';

    let pinned = '';
    el.addEventListener('tab-pin', (e: Event) => {
      pinned = (e as CustomEvent<{ id: string }>).detail.id;
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const tabs = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab-item');
    expect(tabs[0].classList.contains('is-preview')).toBe(false);
    expect(tabs[1].classList.contains('is-preview')).toBe(true);
    expect(tabs[1].getAttribute('title')).toContain('временная вкладка');

    tabs[1].dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    expect(pinned).toBe('b.md');
  });

  it('shows a human-readable tooltip for library documents, never the lib: token', async () => {
    const libPath = 'lib:lib-abc%3A::sub/notes.fb2';
    const el = document.createElement('viewer-tabs-bar') as ViewerTabsBar;
    el.tabs = [
      { id: libPath, label: 'notes.fb2', path: libPath, preview: true },
      { id: 'a.md', label: 'A', path: '/book/a.md' },
    ];
    el.libraries = [{ id: 'lib-abc:', name: 'Lib' }];

    document.body.appendChild(el);
    await el.updateComplete;

    const tabs = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab-item');
    const title = tabs[0].getAttribute('title') ?? '';
    expect(title).toContain('Lib/sub/notes.fb2');
    expect(title).not.toContain('lib:');
    expect(title).toContain('временная вкладка');
    expect(tabs[1].getAttribute('title')).toBe('/book/a.md');
  });

  it('shows dirty dots on multiple modified tabs at the same time', async () => {
    const el = document.createElement('viewer-tabs-bar') as ViewerTabsBar;
    el.tabs = [
      { id: 'a.md', label: 'A', path: '/book/a.md', dirty: true },
      { id: 'b.md', label: 'B', path: '/book/b.md', dirty: false },
      { id: 'c.md', label: 'C', path: '/book/c.md', dirty: true },
    ];
    el.activeId = 'b.md';

    document.body.appendChild(el);
    await el.updateComplete;

    const tabs = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab-item');
    expect(tabs[0].querySelector('.dirty-dot')).toBeTruthy();
    expect(tabs[1].querySelector('.dirty-dot')).toBeNull();
    expect(tabs[2].querySelector('.dirty-dot')).toBeTruthy();
  });

  it('renders centered SVG close icon inside close button', async () => {
    const el = document.createElement('viewer-tabs-bar') as ViewerTabsBar;
    el.tabs = [{ id: 'a.md', label: 'A', path: '/book/a.md' }];
    el.activeId = 'a.md';
    document.body.appendChild(el);
    await el.updateComplete;

    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('.close-btn')!;
    expect(btn.querySelector('svg')).toBeTruthy();
  });

  it('opens context menu on right-click and emits tab-close-batch for left/right/all', async () => {
    const el = document.createElement('viewer-tabs-bar') as ViewerTabsBar;
    el.lang = 'ru';
    el.tabs = [
      { id: 'a.md', label: 'A', path: '/book/a.md' },
      { id: 'b.md', label: 'B', path: '/book/b.md', preview: true },
      { id: 'c.md', label: 'C', path: '/book/c.md' },
    ];
    el.activeId = 'b.md';

    let batchDetail: { ids: string[]; scope: string; targetId: string } | null = null;
    el.addEventListener('tab-close-batch', (e: Event) => {
      batchDetail = (e as CustomEvent<{ ids: string[]; scope: string; targetId: string }>).detail;
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const tabs = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab-item');
    tabs[1].dispatchEvent(
      new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 120, clientY: 20 }),
    );
    await el.updateComplete;

    const portal = document.querySelector('app-modal-portal');
    const hosts = portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [];
    const menu = hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-menu') as
      | (HTMLElement & { updateComplete: Promise<boolean> })
      | null;
    expect(menu).toBeTruthy();
    await menu!.updateComplete;

    const items = menu!.shadowRoot!.querySelectorAll<HTMLButtonElement>('button.menu-item');
    const closeRight = Array.from(items).find((btn) =>
      btn.textContent?.includes('Закрыть вкладки справа'),
    );
    expect(closeRight).toBeTruthy();
    expect(closeRight!.disabled).toBe(false);
    closeRight!.click();

    expect(batchDetail).toEqual({ ids: ['c.md'], scope: 'right', targetId: 'b.md' });
  });

  it('emits tab-reorder on drag and drop with before/after position', async () => {
    const el = document.createElement('viewer-tabs-bar') as ViewerTabsBar;
    el.tabs = [
      { id: 'a.md', label: 'A', path: '/book/a.md' },
      { id: 'b.md', label: 'B', path: '/book/b.md' },
      { id: 'c.md', label: 'C', path: '/book/c.md' },
    ];
    el.activeId = 'a.md';

    let reorderDetail: { fromId: string; toId: string; position: string } | null = null;
    el.addEventListener('tab-reorder', (e: Event) => {
      reorderDetail = (e as CustomEvent<{ fromId: string; toId: string; position: string }>).detail;
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const tabs = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab-item');
    tabs[2].getBoundingClientRect = () =>
      ({ left: 200, width: 100, top: 0, height: 36, right: 300, bottom: 36, x: 200, y: 0, toJSON: () => {} }) as DOMRect;

    const dt = {
      effectAllowed: '',
      dropEffect: '',
      types: ['application/x-matan-tab', 'text/plain'],
      setData: () => {},
      getData: (type: string) => (type === 'application/x-matan-tab' ? 'a.md' : ''),
    };
    const makeDragEvent = (type: string, clientX = 0) => {
      const ev = new Event(type, { bubbles: true, cancelable: true }) as DragEvent;
      Object.defineProperty(ev, 'dataTransfer', { value: dt });
      Object.defineProperty(ev, 'clientX', { value: clientX });
      return ev;
    };

    tabs[0].dispatchEvent(makeDragEvent('dragstart'));
    tabs[2].dispatchEvent(makeDragEvent('dragover', 280));
    await el.updateComplete;
    expect(tabs[2].classList.contains('is-drop-after')).toBe(true);

    tabs[2].dispatchEvent(makeDragEvent('drop', 280));
    expect(reorderDetail).toEqual({ fromId: 'a.md', toId: 'c.md', position: 'after' });
  });

  it('removes the context menu portal when dismissed via backdrop or Escape', async () => {
    const el = document.createElement('viewer-tabs-bar') as ViewerTabsBar;
    el.lang = 'ru';
    el.tabs = [
      { id: 'a.md', label: 'A', path: '/book/a.md' },
      { id: 'b.md', label: 'B', path: '/book/b.md' },
    ];
    el.activeId = 'a.md';
    document.body.appendChild(el);
    await el.updateComplete;

    const getPortal = () => document.querySelector('app-modal-portal');
    const countMenus = () =>
      Array.from(getPortal()?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? []).filter((h) =>
        h.shadowRoot?.querySelector('app-menu'),
      ).length;

    const beforeCount = countMenus();
    const tabs = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab-item');

    // Dismiss via backdrop pointerdown
    tabs[0].dispatchEvent(
      new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 80, clientY: 20 }),
    );
    await el.updateComplete;
    expect(countMenus()).toBe(beforeCount + 1);

    const backdrops = getPortal()!.shadowRoot!.querySelectorAll<HTMLElement>('.portal-backdrop.kind-popup');
    backdrops[backdrops.length - 1].dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await el.updateComplete;
    expect(countMenus()).toBe(beforeCount);

    // Dismiss via Escape
    tabs[1].dispatchEvent(
      new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 160, clientY: 20 }),
    );
    await el.updateComplete;
    expect(countMenus()).toBe(beforeCount + 1);

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await el.updateComplete;
    expect(countMenus()).toBe(beforeCount);
  });

  it('marks the tab selected for compare with class, data attribute, tooltip, and icon', async () => {
    const el = document.createElement('viewer-tabs-bar') as ViewerTabsBar;
    el.lang = 'en';
    el.tabs = [
      { id: 'a.md', label: 'A', path: '/book/a.md' },
      { id: 'b.md', label: 'B', path: '/book/b.md' },
    ];
    el.activeId = 'a.md';
    el.hasCompareSelected = true;
    el.compareSelectedId = 'b.md';
    document.body.appendChild(el);
    await el.updateComplete;

    const tabs = el.shadowRoot!.querySelectorAll<HTMLElement>('.tab-item');
    expect(tabs[0].classList.contains('is-compare-selected')).toBe(false);
    expect(tabs[0].getAttribute('data-compare-selected')).toBeNull();
    expect(tabs[0].querySelector('.compare-mark')).toBeNull();

    expect(tabs[1].classList.contains('is-compare-selected')).toBe(true);
    expect(tabs[1].getAttribute('data-compare-selected')).toBe('true');
    const markBtn = tabs[1].querySelector<HTMLButtonElement>('.compare-mark');
    expect(markBtn).toBeTruthy();
    expect(tabs[1].getAttribute('title')).toContain('Selected for compare');

    let cleared = 0;
    let selected = 0;
    el.addEventListener('tab-compare-clear', () => { cleared++; });
    el.addEventListener('tab-select', () => { selected++; });
    markBtn!.click();
    expect(cleared).toBe(1);
    expect(selected).toBe(0);

    tabs[1].dispatchEvent(
      new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 120, clientY: 20 })
    );
    await el.updateComplete;
    const portal = document.querySelector('app-modal-portal');
    const hosts = portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [];
    const menu = hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-menu') as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    await menu.updateComplete;
    const clearItem = Array.from(menu.shadowRoot!.querySelectorAll<HTMLButtonElement>('button.menu-item')).find(
      (b) => b.textContent?.includes('Clear compare selection')
    );
    expect(clearItem).toBeTruthy();
    clearItem!.click();
    expect(cleared).toBe(2);
  });

  it('is hidden by the print styles', async () => {
    const { readFileSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    const cssText = readFileSync(
      resolve(process.cwd(), 'src/components/viewer/viewer-tabs-bar/viewer-tabs-bar.css'),
      'utf8',
    );
    expect(cssText).toMatch(/@media print\s*\{\s*:host\s*\{\s*display:\s*none\s*!important;/);
  });
});



