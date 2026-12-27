// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/viewer/viewer-sidebar';
import type { Toc } from '../../src/domain/toc';

afterEach(() => {
  document.body.innerHTML = '';
});

interface TestSidebar extends HTMLElement {
  lang: string;
  toc: Toc | null;
  rootPath: string;
  rootFound: boolean;
  activeTab: string;
  bookSectionOpen: boolean;
  updateComplete: Promise<unknown>;
}

const bookToc: Toc = {
  title: 'Test book',
  parts: [
    {
      label: 'Part 1',
      chapters: [{ id: 'ch-1', label: 'Chapter 1', file: 'chapter_01.md', sections: [] }],
    },
  ],
};

function mount(props: Partial<TestSidebar>): TestSidebar {
  const el = document.createElement('viewer-sidebar') as TestSidebar;
  el.lang = 'ru';
  el.toc = null;
  el.rootPath = '';
  el.rootFound = true;
  el.activeTab = 'book';
  el.bookSectionOpen = false;
  for (const [key, value] of Object.entries(props)) {
    (el as unknown as Record<string, unknown>)[key] = value;
  }
  document.body.appendChild(el);
  return el;
}

describe('<viewer-sidebar> book section visibility', () => {
  it('hides the book tab and panel while no book is open', async () => {
    const el = mount({});
    await el.updateComplete;
    // the book tab is gone and the reader falls back to the projects tab
    expect(el.shadowRoot?.querySelector('#sidebar-tab-book')).toBeNull();
    expect(el.shadowRoot?.querySelector('#sidebar-panel-book')).toBeNull();
    expect(el.shadowRoot?.querySelector('#sidebar-tab-libraries')?.classList.contains('is-active')).toBe(true);
  });

  it('hides the section for a startup-restored book until it is opened', async () => {
    // the shell auto-restores the last book at startup (toc + rootPath); the
    // section stays hidden until the reader opens a book explicitly
    const el = mount({ toc: bookToc, rootPath: 'E:/books/test' });
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('#sidebar-tab-book')).toBeNull();
    expect(el.shadowRoot?.querySelector('#sidebar-panel-book')).toBeNull();
  });

  it('shows the book tab and panel while a book is open for reading', async () => {
    const el = mount({ toc: bookToc, bookSectionOpen: true });
    await el.updateComplete;
    const tab = el.shadowRoot?.querySelector('#sidebar-tab-book');
    expect(tab).not.toBeNull();
    expect(tab?.classList.contains('is-active')).toBe(true);
    expect(el.shadowRoot?.querySelector('#sidebar-panel-book')).not.toBeNull();
  });

  it('shows the book tab while the book folder is only being pointed at', async () => {
    // rootPath set, the TOC not loaded yet: the section exists (loading state)
    const el = mount({ rootPath: 'E:/books/test', bookSectionOpen: true });
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('#sidebar-tab-book')).not.toBeNull();
    expect(el.shadowRoot?.querySelector('.sidebar-loading')).not.toBeNull();
  });

  it('keeps an explicitly chosen tab when a book is open', async () => {
    const el = mount({ toc: bookToc, bookSectionOpen: true, activeTab: 'files' });
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('#sidebar-tab-files')?.classList.contains('is-active')).toBe(true);
    expect(el.shadowRoot?.querySelector('#sidebar-tab-book')?.classList.contains('is-active')).toBe(false);
  });
});