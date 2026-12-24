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
});

