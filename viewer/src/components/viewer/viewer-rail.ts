import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation, type TranslationType } from '../../i18n';
import type { SupportedLang } from '../../types';
import { normalizeAnnotationCategory, type AnnotationCategory, type TextAnnotation } from '../../domain/annotations';
import type { BookBookmark } from '../../domain/bookmarks';
import {
  iconBookmark,
  iconChevronsDown,
  iconChevronsUp,
  iconClock,
  iconDownload,
  iconEdit,
  iconHelpCircle,
  iconList,
  iconMessageSquare,
  iconSearch,
  iconStar,
  iconTrash,
  iconX,
} from '../common/icons';
import baseStyles from '../../styles/reset.css';
import styles from './viewer-rail.css';

// topic outline entry: a heading block in document order
export interface OutlineItem {
  level: number;
  label: string;
  line?: number;
}

export interface BookmarkReorderDetail {
  fromId: string;
  toId: string;
  position: 'before' | 'after';
}

const BOOKMARK_DRAG_MIME = 'application/x-matan-bookmark';

// the right rail of the viewer shell: the outline / annotations / bookmarks
// tabs, the annotation controls (search, category filter, expand/collapse) and
// the three tab bodies. A dumb renderer over the shell state (props) that
// reports the reader intents back as events; the shell keeps the state and the
// orchestration. The host is display: contents so the <aside> stays a direct
// flex item of .content, exactly as when the markup lived in the shell.
@customElement('viewer-rail')
export class ViewerRail extends LitElement {
  @property() lang: SupportedLang = 'en';
  // the resolved tab (the shell falls back to notes when there is no outline)
  @property() activeTab: 'outline' | 'notes' | 'bookmarks' = 'outline';
  @property({ type: Boolean }) hasOutline = false;
  @property({ attribute: false }) outlineItems: OutlineItem[] = [];
  @property({ type: Number }) activeHeadingIndex = -1;
  @property({ attribute: false }) annotations: TextAnnotation[] = [];
  @property() notesSearch = '';
  @property() notesCategoryFilter: 'all' | AnnotationCategory = 'all';
  @property({ attribute: false }) bookmarks: BookBookmark[] = [];
  @property({ type: Number }) readingMinutes = 0;
  @property({ type: Number }) wordCount = 0;

  @state() private draggingBookmarkId: string | null = null;
  @state() private bookmarkDropTargetId: string | null = null;
  @state() private bookmarkDropPosition: 'before' | 'after' = 'before';

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private categoryIcon(cat: AnnotationCategory, size = 12) {
    if (cat === 'important') return iconStar(size);
    if (cat === 'question') return iconHelpCircle(size);
    return iconMessageSquare(size);
  }

  private categoryLabel(cat: AnnotationCategory, t: TranslationType): string {
    if (cat === 'important') return t.markdown.categoryImportant;
    if (cat === 'question') return t.markdown.categoryQuestion;
    return t.markdown.categoryNote;
  }

  private renderNotesControls(t: TranslationType) {
    const catCounts: Record<AnnotationCategory, number> = { note: 0, important: 0, question: 0 };
    for (const ann of this.annotations) {
      catCounts[normalizeAnnotationCategory(ann.category)] += 1;
    }
    return html`
      <div class="notes-rail-controls">
        <div class="toc-search notes-rail-search">
          <span class="toc-search-icon">${iconSearch(13)}</span>
          <input
            type="search"
            class="toc-search-input"
            .value="${this.notesSearch}"
            placeholder="${t.viewer.notesSearchPlaceholder}"
            aria-label="${t.viewer.notesSearchPlaceholder}"
            @input="${(e: InputEvent) => this.emit('notes-search', { value: (e.target as HTMLInputElement).value })}"
          />
          ${this.notesSearch
            ? html`
                <button
                  type="button"
                  class="toc-search-clear"
                  aria-label="${t.common.close}"
                  @click="${() => this.emit('notes-clear')}"
                >
                  ${iconX(12)}
                </button>
              `
            : ''}
        </div>
        <div class="notes-filter-row" role="group" aria-label="${t.viewer.annotationCategoryLabel}">
          <button
            type="button"
            class="notes-filter-btn ${this.notesCategoryFilter === 'all' ? 'is-active' : ''}"
            @click="${() => this.emit('notes-category', { cat: 'all' })}"
          >
            <span>${t.viewer.notesFilterAll}</span>
            <span class="mono">${this.annotations.length}</span>
          </button>
          ${(['note', 'important', 'question'] as const).map(
            (cat) => html`
              <button
                type="button"
                class="notes-filter-btn is-cat-${cat} ${this.notesCategoryFilter === cat ? 'is-active' : ''}"
                @click="${() => this.emit('notes-category', { cat })}"
              >
                ${this.categoryIcon(cat, 11)}
                <span>${this.categoryLabel(cat, t)}</span>
                <span class="mono">${catCounts[cat]}</span>
              </button>
            `
          )}
        </div>
        <div class="notes-bulk-row">
          <button type="button" class="notes-bulk-btn" @click="${() => this.emit('expand-notes')}">
            ${iconChevronsDown(12)}
            <span>${t.viewer.expandAllNotes}</span>
          </button>
          <button type="button" class="notes-bulk-btn" @click="${() => this.emit('collapse-notes')}">
            ${iconChevronsUp(12)}
            <span>${t.viewer.collapseAllNotes}</span>
          </button>
        </div>
      </div>
    `;
  }

  private renderNotesRail(t: TranslationType) {
    if (this.annotations.length === 0) {
      return html`<div class="notes-rail-empty">${t.viewer.annotationsEmpty}</div>`;
    }

    const q = this.notesSearch.trim().toLowerCase();
    const filtered = this.annotations
      .filter((ann) => {
        const cat = normalizeAnnotationCategory(ann.category);
        if (this.notesCategoryFilter !== 'all' && cat !== this.notesCategoryFilter) return false;
        if (!q) return true;
        return (
          ann.markdown.toLowerCase().includes(q) ||
          (ann.phrase ?? '').toLowerCase().includes(q) ||
          ann.blockSnippet.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.blockLine - b.blockLine || a.createdAt - b.createdAt);

    if (filtered.length === 0) {
      return html`
        <div class="notes-rail-empty">
          <div>${t.viewer.notesFilterEmpty}</div>
          <button type="button" class="notes-reset-btn" @click="${() => this.emit('notes-reset')}">
            ${t.viewer.notesResetFilter}
          </button>
        </div>
      `;
    }

    return html`
      <div class="notes-rail-list">
        ${filtered.map((ann) => {
          const cat = normalizeAnnotationCategory(ann.category);
          const anchorLabel =
            ann.targetType === 'phrase' && ann.phrase
              ? `«${ann.phrase}»`
              : ann.blockSnippet || t.viewer.annotationTargetParagraph;
          const previewText = ann.markdown.replace(/\s+/g, ' ').trim();
          return html`
            <div class="notes-rail-item is-cat-${cat}">
              <button
                type="button"
                class="notes-rail-jump"
                title="${t.viewer.annotationJump}"
                @click="${() => this.emit('jump-annotation', { annotation: ann })}"
              >
                <div class="notes-rail-meta">
                  <span class="notes-rail-cat is-cat-${cat}">
                    ${this.categoryIcon(cat, 11)}
                    <span>${this.categoryLabel(cat, t)}</span>
                  </span>
                  <span class="notes-rail-kind">
                    ${ann.targetType === 'phrase' ? t.viewer.annotationTargetPhrase : t.viewer.annotationTargetParagraph}
                    · ${t.viewer.lineShort}${ann.blockLine}
                  </span>
                </div>
                <div class="notes-rail-anchor ${ann.targetType === 'phrase' ? 'is-phrase' : ''}">${anchorLabel}</div>
                <div class="notes-rail-excerpt">${previewText}</div>
              </button>
              <div class="notes-rail-actions">
                <button
                  type="button"
                  class="notes-rail-tool"
                  title="${t.markdown.editNote}"
                  aria-label="${t.markdown.editNote}"
                  @click="${() => this.emit('edit-annotation', { annotation: ann })}"
                >
                  ${iconEdit(12)}
                </button>
                <button
                  type="button"
                  class="notes-rail-tool is-danger"
                  title="${t.markdown.deleteNote}"
                  aria-label="${t.markdown.deleteNote}"
                  @click="${() => this.emit('delete-annotation', { id: ann.id })}"
                >
                  ${iconTrash(12)}
                </button>
              </div>
            </div>
          `;
        })}
      </div>
    `;
  }

  private isBookmarkDrag(e: DragEvent): boolean {
    if (this.draggingBookmarkId) return true;
    return Boolean(e.dataTransfer?.types?.includes(BOOKMARK_DRAG_MIME));
  }

  private handleBookmarkDragStart(e: DragEvent, bm: BookBookmark) {
    const target = e.target as HTMLElement | null;
    if (target?.closest('.notes-rail-tool')) {
      e.preventDefault();
      return;
    }
    this.draggingBookmarkId = bm.id;
    this.bookmarkDropTargetId = null;
    this.bookmarkDropPosition = 'before';
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData(BOOKMARK_DRAG_MIME, bm.id);
      e.dataTransfer.setData('text/plain', bm.id);
    }
  }

  private handleBookmarkDragOver(e: DragEvent, bm: BookBookmark) {
    if (!this.isBookmarkDrag(e)) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const position: 'before' | 'after' =
      e.clientY >= rect.top + rect.height / 2 ? 'after' : 'before';
    if (this.bookmarkDropTargetId !== bm.id || this.bookmarkDropPosition !== position) {
      this.bookmarkDropTargetId = bm.id;
      this.bookmarkDropPosition = position;
    }
  }

  private handleBookmarkDragLeave(e: DragEvent, bm: BookBookmark) {
    const el = e.currentTarget as HTMLElement;
    const related = e.relatedTarget as Node | null;
    if (related && el.contains(related)) return;
    if (this.bookmarkDropTargetId === bm.id) this.bookmarkDropTargetId = null;
  }

  private handleBookmarkDrop(e: DragEvent, bm: BookBookmark) {
    if (!this.isBookmarkDrag(e)) return;
    e.preventDefault();
    e.stopPropagation();
    const fromId =
      this.draggingBookmarkId ||
      e.dataTransfer?.getData(BOOKMARK_DRAG_MIME) ||
      e.dataTransfer?.getData('text/plain') ||
      '';
    const position = this.bookmarkDropPosition;
    this.clearBookmarkDragState();
    if (fromId && fromId !== bm.id) {
      this.emit('reorder-bookmark', { fromId, toId: bm.id, position });
    }
  }

  private clearBookmarkDragState() {
    this.draggingBookmarkId = null;
    this.bookmarkDropTargetId = null;
    this.bookmarkDropPosition = 'before';
  }

  private renderBookmarksRail(t: TranslationType) {
    if (this.bookmarks.length === 0) {
      return html`<div class="notes-rail-empty">${t.viewer.bookmarksEmpty}</div>`;
    }
    return html`
      <div class="notes-rail-list">
        ${this.bookmarks.map(
          (bm) => html`
            <div
              class="notes-rail-item bookmark-rail-item ${this.draggingBookmarkId === bm.id
                ? 'is-dragging'
                : ''} ${this.bookmarkDropTargetId === bm.id && this.bookmarkDropPosition === 'before' && this.draggingBookmarkId !== bm.id
                ? 'is-drop-before'
                : ''} ${this.bookmarkDropTargetId === bm.id && this.bookmarkDropPosition === 'after' && this.draggingBookmarkId !== bm.id
                ? 'is-drop-after'
                : ''}"
              draggable="true"
              @dragstart="${(e: DragEvent) => this.handleBookmarkDragStart(e, bm)}"
              @dragover="${(e: DragEvent) => this.handleBookmarkDragOver(e, bm)}"
              @dragleave="${(e: DragEvent) => this.handleBookmarkDragLeave(e, bm)}"
              @drop="${(e: DragEvent) => this.handleBookmarkDrop(e, bm)}"
              @dragend="${() => this.clearBookmarkDragState()}"
            >
              <button type="button" class="notes-rail-jump" @click="${() => this.emit('jump-bookmark', { bookmark: bm })}">
                <div class="notes-rail-meta">
                  <span class="notes-rail-kind">${bm.chapterLabel}</span>
                </div>
                <div class="notes-rail-anchor">${bm.headingLabel || bm.file}</div>
              </button>
              <div class="notes-rail-actions">
                <button
                  type="button"
                  class="notes-rail-tool is-danger"
                  title="${t.viewer.bookmarkDelete}"
                  aria-label="${t.viewer.bookmarkDelete}"
                  @click="${() => this.emit('delete-bookmark', { id: bm.id })}"
                >
                  ${iconTrash(12)}
                </button>
              </div>
            </div>
          `
        )}
      </div>
    `;
  }

  render() {
    const t = getTranslation(this.lang);

    return html`
      <aside class="reader-outline" aria-label="${t.viewer.outlineTitle}">
        <div class="outline-header">
          <div class="outline-heading">
            <div class="outline-title-row">
              ${iconList(16)}
              <span>${t.viewer.outlineTitle}</span>
            </div>
            <p class="outline-subtitle">${t.viewer.outlineSubtitle}</p>
            ${this.readingMinutes > 0
              ? html`
                  <div class="outline-reading-meta">
                    ${iconClock(12)}
                    <span>${t.viewer.readTime.replace('{n}', String(this.readingMinutes))}</span>
                    ${this.wordCount > 0
                      ? html`<span class="outline-reading-sep">·</span><span>${t.viewer.wordsCount.replace('{n}', String(this.wordCount))}</span>`
                      : ''}
                  </div>
                `
              : ''}
          </div>
          <button
            type="button"
            class="outline-close-btn"
            aria-label="${t.common.close}"
            title="${t.common.close}"
            @click="${() => this.emit('close')}"
          >
            ${iconX(15)}
          </button>
        </div>
        <div class="outline-controls">
          <div class="outline-tabs" role="tablist">
            ${this.hasOutline
              ? html`
                  <button
                    type="button"
                    role="tab"
                    class="outline-tab-btn ${this.activeTab === 'outline' ? 'is-active' : ''}"
                    aria-selected="${this.activeTab === 'outline' ? 'true' : 'false'}"
                    @click="${() => this.emit('set-tab', { tab: 'outline' })}"
                  >
                    ${iconList(13)}
                    <span>${t.viewer.outlineTab}</span>
                  </button>
                `
              : ''}
            <button
              type="button"
              role="tab"
              class="outline-tab-btn ${this.activeTab === 'notes' ? 'is-active' : ''}"
              aria-selected="${this.activeTab === 'notes' ? 'true' : 'false'}"
              @click="${() => this.emit('set-tab', { tab: 'notes' })}"
            >
              ${iconMessageSquare(13)}
              <span>${t.viewer.annotationsTab}</span>
              ${this.annotations.length > 0
                ? html`<span class="outline-tab-count">${this.annotations.length}</span>`
                : ''}
            </button>
            <button
              type="button"
              role="tab"
              class="outline-tab-btn ${this.activeTab === 'bookmarks' ? 'is-active' : ''}"
              aria-selected="${this.activeTab === 'bookmarks' ? 'true' : 'false'}"
              @click="${() => this.emit('set-tab', { tab: 'bookmarks' })}"
            >
              ${iconBookmark(13, false)}
              <span>${t.viewer.bookmarksTab}</span>
              ${this.bookmarks.length > 0
                ? html`<span class="outline-tab-count">${this.bookmarks.length}</span>`
                : ''}
            </button>
          </div>
          ${this.activeTab === 'notes' && this.annotations.length > 0
            ? this.renderNotesControls(t)
            : ''}
        </div>
        <div class="outline-body">
          ${this.activeTab === 'outline'
            ? html`
                <nav class="outline-list">
                  ${this.outlineItems.map(
                    (item, idx) => html`
                      <button
                        type="button"
                        class="outline-item lvl-${item.level} ${idx === this.activeHeadingIndex ? 'is-active' : ''}"
                        title="${item.label}"
                        @click="${() => this.emit('jump-heading', { index: idx })}"
                      >
                        <span>${item.label}</span>
                      </button>
                    `
                  )}
                </nav>
              `
            : this.activeTab === 'notes'
              ? this.renderNotesRail(t)
              : this.renderBookmarksRail(t)}
        </div>
        ${this.activeTab === 'notes' || this.activeTab === 'bookmarks'
          ? html`
              <div class="outline-footer">
                <button type="button" class="rail-export-btn" @click="${() => this.emit('export-notes')}">
                  ${iconDownload(13)}
                  <span>${t.viewer.exportNotes}</span>
                </button>
              </div>
            `
          : ''}
      </aside>
    `;
  }
}
