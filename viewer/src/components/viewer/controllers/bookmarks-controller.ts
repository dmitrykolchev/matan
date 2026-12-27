import {
  createBookmarkId,
  reorderBookmarks,
  saveBookmarks,
  type BookBookmark,
} from '../../../domain/bookmarks';
import { headingSlug } from '../../../domain/toc';
import type { BookmarkReorderDetail } from '../viewer-rail';

export interface BookmarkTarget {
  file: string;
  chapterLabel: string;
  headingSlug: string;
  headingLabel: string;
  scrollTop: number;
}

export interface BookmarksControllerHost {
  getBookKey(): string;
  getActiveDoc(): { file: string; label: string; external?: boolean } | null;
  getActiveHeading(): { text: string; slug: string | null } | null;
  getScrollTop(): number;
  getBookmarks(): BookBookmark[];
  setBookmarks(next: BookBookmark[]): void;
  getLabels(): { added: string; removed: string };
  showNotice(text: string): void;
}

/**
 * Manages book-level reading bookmarks: current target matching, toggle, delete,
 * and drag-and-drop reordering with persistence.
 */
export class BookmarksController {
  private readonly host: BookmarksControllerHost;

  constructor(host: BookmarksControllerHost) {
    this.host = host;
  }

  currentTarget(): BookmarkTarget | null {
    const doc = this.host.getActiveDoc();
    if (!doc || doc.external) return null;
    const head = this.host.getActiveHeading();
    const headingLabel = (head?.text || '').trim();
    const slug = head?.slug || (headingLabel ? headingSlug(headingLabel) : '');
    return {
      file: doc.file,
      chapterLabel: doc.label,
      headingSlug: slug,
      headingLabel: headingLabel || doc.label,
      scrollTop: Math.round(this.host.getScrollTop()),
    };
  }

  private findMatching(target: BookmarkTarget): BookBookmark | undefined {
    return this.host.getBookmarks().find(
      (b) =>
        b.file === target.file &&
        (target.headingSlug
          ? b.headingSlug === target.headingSlug
          : !b.headingSlug && Math.abs(b.scrollTop - target.scrollTop) < 120),
    );
  }

  isCurrentBookmarked(): boolean {
    const cur = this.currentTarget();
    if (!cur) return false;
    return Boolean(this.findMatching(cur));
  }

  toggle(): void {
    const cur = this.currentTarget();
    const bookKey = this.host.getBookKey();
    if (!cur || !bookKey) return;
    const labels = this.host.getLabels();
    const existing = this.findMatching(cur);
    if (existing) {
      const next = this.host.getBookmarks().filter((b) => b.id !== existing.id);
      this.host.setBookmarks(next);
      saveBookmarks(bookKey, next);
      this.host.showNotice(labels.removed);
      return;
    }
    const created: BookBookmark = {
      id: createBookmarkId(),
      file: cur.file,
      chapterLabel: cur.chapterLabel,
      headingSlug: cur.headingSlug,
      headingLabel: cur.headingLabel,
      scrollTop: cur.scrollTop,
      createdAt: Date.now(),
    };
    const next = [created, ...this.host.getBookmarks()];
    this.host.setBookmarks(next);
    saveBookmarks(bookKey, next);
    this.host.showNotice(labels.added);
  }

  delete(id: string): void {
    const next = this.host.getBookmarks().filter((b) => b.id !== id);
    this.host.setBookmarks(next);
    saveBookmarks(this.host.getBookKey(), next);
  }

  reorder(detail: BookmarkReorderDetail): void {
    const current = this.host.getBookmarks();
    const next = reorderBookmarks(current, detail.fromId, detail.toId, detail.position);
    if (next !== current) {
      this.host.setBookmarks(next);
      saveBookmarks(this.host.getBookKey(), next);
    }
  }
}
