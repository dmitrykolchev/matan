// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/viewer/viewer-rail';
import { AppViewer } from '../../src/components/viewer/app-viewer';
import { reorderBookmarks, type BookBookmark } from '../../src/domain/bookmarks';
import type {
  BookmarkReorderDetail,
  ViewerRail,
} from '../../src/components/viewer/viewer-rail';

const bookmarks = (): BookBookmark[] => [
  {
    id: 'a',
    file: 'chapter_01.md',
    chapterLabel: 'Chapter 1',
    headingSlug: 'a',
    headingLabel: 'A',
    scrollTop: 0,
    createdAt: 1,
  },
  {
    id: 'b',
    file: 'chapter_01.md',
    chapterLabel: 'Chapter 1',
    headingSlug: 'b',
    headingLabel: 'B',
    scrollTop: 100,
    createdAt: 2,
  },
  {
    id: 'c',
    file: 'chapter_02.md',
    chapterLabel: 'Chapter 2',
    headingSlug: 'c',
    headingLabel: 'C',
    scrollTop: 0,
    createdAt: 3,
  },
];

afterEach(() => {
  document.body.innerHTML = '';
  localStorage.removeItem('matanviewer_bookmarks:test-book');
});

describe('bookmark reordering', () => {
  it('moves a bookmark before or after another bookmark', () => {
    const items = bookmarks();
    expect(reorderBookmarks(items, 'a', 'c', 'after').map((item) => item.id)).toEqual(['b', 'c', 'a']);
    expect(reorderBookmarks(items, 'c', 'a', 'before').map((item) => item.id)).toEqual(['c', 'a', 'b']);
    expect(reorderBookmarks(items, 'a', 'b', 'before')).toBe(items);
  });

  it('emits reorder-bookmark on drag and drop in the bookmarks rail', async () => {
    const el = document.createElement('viewer-rail') as ViewerRail;
    el.lang = 'ru';
    el.activeTab = 'bookmarks';
    el.bookmarks = bookmarks();

    let detail: BookmarkReorderDetail | null = null;
    el.addEventListener('reorder-bookmark', (event: Event) => {
      detail = (event as CustomEvent<BookmarkReorderDetail>).detail;
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const items = el.shadowRoot!.querySelectorAll<HTMLElement>('.bookmark-rail-item');
    expect(items).toHaveLength(3);
    items[2].getBoundingClientRect = () =>
      ({
        left: 0,
        width: 200,
        top: 0,
        height: 100,
        right: 200,
        bottom: 100,
        x: 0,
        y: 0,
        toJSON: () => {},
      }) as DOMRect;

    const dataTransfer = {
      effectAllowed: '',
      dropEffect: '',
      types: ['application/x-matan-bookmark', 'text/plain'],
      setData: () => {},
      getData: (type: string) => (type === 'application/x-matan-bookmark' ? 'a' : ''),
    };
    const makeDragEvent = (type: string, clientY = 0) => {
      const event = new Event(type, { bubbles: true, cancelable: true }) as DragEvent;
      Object.defineProperty(event, 'dataTransfer', { value: dataTransfer });
      Object.defineProperty(event, 'clientY', { value: clientY });
      return event;
    };

    items[0].dispatchEvent(makeDragEvent('dragstart'));
    items[2].dispatchEvent(makeDragEvent('dragover', 75));
    await el.updateComplete;
    expect(items[2].classList.contains('is-drop-after')).toBe(true);

    items[2].dispatchEvent(makeDragEvent('drop', 75));
    expect(detail).toEqual({ fromId: 'a', toId: 'c', position: 'after' });
  });

  it('persists the new bookmark order in the shell', () => {
    type BookmarkViewer = {
      bookmarks: BookBookmark[];
      bookKey: string;
      handleBookmarkReorder(detail: BookmarkReorderDetail): void;
    };
    const viewer = new AppViewer() as unknown as BookmarkViewer;
    viewer.bookKey = 'test-book';
    viewer.bookmarks = bookmarks();

    viewer.handleBookmarkReorder({ fromId: 'a', toId: 'c', position: 'after' });

    expect(viewer.bookmarks.map((item) => item.id)).toEqual(['b', 'c', 'a']);
    expect(JSON.parse(localStorage.getItem('matanviewer_bookmarks:test-book')!)).toEqual(viewer.bookmarks);
  });
});
