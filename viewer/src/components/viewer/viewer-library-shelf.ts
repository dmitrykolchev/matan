import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import { isTauri } from '../../domain/api';
import {
  formatRelativeOpened,
  hasMeta,
  tileStatus,
  type BookTile,
  type LibrarySort,
  type LibraryStatus,
  type LibraryView,
} from '../../domain/library-tiles';
import {
  iconArrowRight,
  iconBookmark,
  iconBookOpen,
  iconCheck,
  iconDownload,
  iconEdit,
  iconFilePlus,
  iconFileText,
  iconFolder,
  iconFolderOpen,
  iconGrid,
  iconInfo,
  iconList,
  iconMessageSquare,
  iconPin,
  iconPlus,
  iconRefreshCw,
  iconRotateCcw,
  iconSearch,
  iconX,
  iconZoomIn,
} from '../common/icons';
import '../common/app-button/app-button';
import baseStyles from '../../styles/base.css';
import styles from './viewer-library-shelf.css';

// the local library shelf of the start screen (Web Library mode renders
// viewer-web-welcome instead): the search/sort/category toolbar, the book tile
// grid with the two action tiles, and the empty states. A dumb renderer over the
// shell state (the visible tiles and the filter state are props); every reader
// intent goes up as an event. The host is display: contents so the toolbar, the
// grid and the empty states stay direct children of .start-screen, exactly as
// when the markup lived in the shell.
@customElement('viewer-library-shelf')
export class ViewerLibraryShelf extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ attribute: false }) tiles: BookTile[] = [];
  // the unfiltered tile count: the toolbar and the «no books» empty state key
  // off it, not the visible list
  @property({ type: Number }) tileCount = 0;
  @property({ attribute: false }) categories: string[] = [];
  @property() libraryFilter = '';
  @property() librarySort: LibrarySort = 'recent';
  @property() libraryView: LibraryView = 'grid';
  @property() libraryCategory = '';
  @property() libraryStatus: LibraryStatus = 'all';
  @property({ type: Boolean }) libraryOnlyNotes = false;
  @property({ type: Number }) booksWithNotesCount = 0;
  @property({ attribute: false }) statusCounts: Record<LibraryStatus, number> = {
    all: 0,
    'in-progress': 0,
    unread: 0,
    done: 0,
  };
  @property({ attribute: false }) continueTile: BookTile | null = null;
  @property({ type: Number }) demoUpdatesCount = 0;
  @property({ type: Boolean }) demoChecking = false;

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    const relativeLabels = { today: t.library.openedToday, yesterday: t.library.openedYesterday };
    const statusItems: Array<{ key: LibraryStatus; label: string }> = [
      { key: 'all', label: t.library.statusAll },
      { key: 'in-progress', label: t.library.statusInProgress },
      { key: 'unread', label: t.library.statusUnread },
      { key: 'done', label: t.library.statusDone },
    ];
    const hasActiveFilters = Boolean(
      this.libraryFilter.trim() || this.libraryCategory || this.libraryStatus !== 'all' || this.libraryOnlyNotes
    );
    const cont = this.continueTile;
    return html`
      ${cont
        ? html`
            <section class="continue-banner" aria-label="${t.library.continueReading}">
              ${cont.cover
                ? html`
                    <button
                      type="button"
                      class="continue-cover"
                      style="background-image: url(${cont.cover})"
                      aria-label="${t.library.zoomCover}"
                      title="${t.library.zoomCover}"
                      @click="${() =>
                        this.emit('preview-cover', {
                          src: cont.cover,
                          alt: cont.title || cont.name,
                        })}"
                    >
                      <span class="continue-cover-zoom" aria-hidden="true">${iconZoomIn(14)}</span>
                    </button>
                  `
                : html`
                    <span class="continue-cover is-monogram" aria-hidden="true">
                      ${(cont.title || cont.name).slice(0, 1).toUpperCase()}
                    </span>
                  `}
              <div class="continue-body">
                <div class="continue-kicker">
                  ${iconBookOpen(13)}
                  <span>${t.library.continueReading}</span>
                  ${cont.lastOpenedAt > 0
                    ? html`<span class="continue-time">· ${formatRelativeOpened(cont.lastOpenedAt, this.lang, relativeLabels)}</span>`
                    : ''}
                </div>
                <div class="continue-title">${cont.title || cont.name}</div>
                ${cont.lastChapterLabel
                  ? html`<div class="continue-chapter" title="${cont.lastChapterLabel}">${cont.lastChapterLabel}</div>`
                  : cont.authors
                    ? html`<div class="continue-chapter">${cont.authors}</div>`
                    : ''}
                ${cont.chapters > 0
                  ? html`
                      <div class="continue-progress">
                        <span class="tile-progress-track">
                          <span class="tile-progress-fill" style="width: ${cont.progressPct}%"></span>
                        </span>
                        <span class="mono continue-progress-label">
                          ${t.library.tileProgress
                            .replace('{done}', String(cont.doneChapters))
                            .replace('{total}', String(cont.chapters))} · ${cont.progressPct}%
                        </span>
                      </div>
                    `
                  : ''}
              </div>
              <app-button
                class="continue-cta"
                size="sm"
                variant="primary"
                @click="${() => this.emit('open-book', { root: cont.root })}"
              >
                <span>${t.library.continueBtn}</span>
                <span slot="end">${iconArrowRight(14)}</span>
              </app-button>
            </section>
          `
        : ''}
      ${this.tileCount > 0
        ? html`
            <div class="library-toolbar">
              <div class="library-search">
                <span class="toc-search-icon">${iconSearch(14)}</span>
                <input
                  type="search"
                  class="toc-search-input library-search-input"
                  .value="${this.libraryFilter}"
                  placeholder="${t.library.searchPlaceholder}"
                  aria-label="${t.library.searchPlaceholder}"
                  @input="${(e: InputEvent) => this.emit('filter-change', { value: (e.target as HTMLInputElement).value })}"
                />
                ${this.libraryFilter
                  ? html`
                      <button
                        type="button"
                        class="toc-search-clear"
                        aria-label="${t.common.close}"
                        @click="${() => this.emit('filter-clear')}"
                      >
                        ${iconX(13)}
                      </button>
                    `
                  : ''}
              </div>
              <div class="library-sort" role="group" aria-label="${t.library.sortLabel}">
                ${(['recent', 'title', 'progress'] as const).map((sortKey) => {
                  const label =
                    sortKey === 'recent'
                      ? t.library.sortRecent
                      : sortKey === 'title'
                        ? t.library.sortTitle
                        : t.library.sortProgress;
                  return html`
                    <button
                      type="button"
                      class="library-sort-btn ${this.librarySort === sortKey ? 'is-active' : ''}"
                      @click="${() => this.emit('sort-change', { sort: sortKey })}"
                    >
                      ${label}
                    </button>
                  `;
                })}
              </div>
              <div class="library-view-toggle" role="group" aria-label="${t.library.viewLabel}">
                <button
                  type="button"
                  class="library-sort-btn library-view-btn ${this.libraryView === 'grid' ? 'is-active' : ''}"
                  aria-pressed="${this.libraryView === 'grid' ? 'true' : 'false'}"
                  aria-label="${t.library.viewGrid}"
                  title="${t.library.viewGrid}"
                  @click="${() => this.emit('view-change', { view: 'grid' })}"
                >
                  ${iconGrid(14)}
                </button>
                <button
                  type="button"
                  class="library-sort-btn library-view-btn ${this.libraryView === 'list' ? 'is-active' : ''}"
                  aria-pressed="${this.libraryView === 'list' ? 'true' : 'false'}"
                  aria-label="${t.library.viewList}"
                  title="${t.library.viewList}"
                  @click="${() => this.emit('view-change', { view: 'list' })}"
                >
                  ${iconList(14)}
                </button>
              </div>
              <app-button
                size="sm"
                variant="${this.demoUpdatesCount > 0 ? 'primary' : 'secondary'}"
                ?disabled="${this.demoChecking}"
                @click="${() => this.emit('check-demo-updates')}"
              >
                <span slot="start">${iconRefreshCw(14)}</span>
                <span>${this.demoUpdatesCount > 0
                  ? t.library.demoCheckBtnCount.replace('{n}', String(this.demoUpdatesCount))
                  : t.library.demoCheckBtn}</span>
              </app-button>
              <app-button size="sm" variant="secondary" @click="${() => this.emit('new-file')}">
                <span slot="start">${iconFilePlus(14)}</span>
                <span>${t.viewer.newFile}</span>
              </app-button>
              <app-button size="sm" variant="secondary" @click="${() => this.emit('pick-file')}">
                <span slot="start">${iconFileText(14)}</span>
                <span>${t.viewer.openFile}</span>
              </app-button>
              <app-button size="sm" variant="primary" @click="${() => this.emit('create-book')}">
                <span slot="start">${iconPlus(14)}</span>
                <span>${t.authoring.createBook}</span>
              </app-button>
            </div>
            <div class="library-filters-row">
              <div class="library-status" role="group" aria-label="${t.library.statusLabel}">
                ${statusItems.map(
                  (item) => html`
                    <button
                      type="button"
                      class="library-cat-btn ${this.libraryStatus === item.key ? 'is-active' : ''}"
                      aria-pressed="${this.libraryStatus === item.key ? 'true' : 'false'}"
                      @click="${() => this.emit('status-change', { status: item.key })}"
                    >
                      <span>${item.label}</span>
                      <span class="library-filter-count mono">${this.statusCounts[item.key] ?? 0}</span>
                    </button>
                  `
                )}
              </div>
              ${this.categories.length >= 2
                ? html`
                    <div class="library-categories" role="group" aria-label="${t.library.categoriesLabel}">
                      <button
                        type="button"
                        class="library-cat-btn ${this.libraryCategory === '' ? 'is-active' : ''}"
                        aria-pressed="${this.libraryCategory === '' ? 'true' : 'false'}"
                        @click="${() => this.emit('category-change', { category: '' })}"
                      >
                        ${t.library.allCategories}
                      </button>
                      ${this.categories.map(
                        (category) => html`
                          <button
                            type="button"
                            class="library-cat-btn ${this.libraryCategory === category ? 'is-active' : ''}"
                            aria-pressed="${this.libraryCategory === category ? 'true' : 'false'}"
                            @click="${() => this.emit('category-change', { category })}"
                          >
                            ${category}
                          </button>
                        `
                      )}
                    </div>
                  `
                : ''}
              <button
                type="button"
                class="library-notes-toggle ${this.libraryOnlyNotes ? 'is-active' : ''}"
                aria-pressed="${this.libraryOnlyNotes ? 'true' : 'false'}"
                @click="${() => this.emit('notes-filter-toggle')}"
              >
                ${iconBookmark(12)}
                <span>${t.library.withNotes}</span>
                <span class="library-filter-count mono">${this.booksWithNotesCount}</span>
              </button>
            </div>
          `
        : ''}
      ${this.libraryView === 'list'
        ? html`
            <div class="tiles-list">
              ${this.tiles.map((tile) => {
                const isDone = tileStatus(tile) === 'done';
                const relOpened = formatRelativeOpened(tile.lastOpenedAt, this.lang, relativeLabels);
                const pinLabel = tile.pinned ? t.library.unpinBook : t.library.pinBook;
                return html`
                  <div
                    class="tile-row ${tile.current ? 'is-current' : ''} ${tile.pinned ? 'is-pinned' : ''} ${isDone ? 'is-done' : ''}"
                    title="${tile.name}"
                  >
                    ${tile.cover
                      ? html`
                          <button
                            type="button"
                            class="tile-row-cover"
                            style="background-image: url(${tile.cover})"
                            aria-label="${t.library.zoomCover}"
                            title="${t.library.zoomCover}"
                            @click="${() =>
                              this.emit('preview-cover', {
                                src: tile.cover,
                                alt: tile.title || tile.name,
                              })}"
                          ></button>
                        `
                      : html`
                          <span class="tile-row-cover is-monogram" aria-hidden="true">
                            ${(tile.title || tile.name).slice(0, 1).toUpperCase()}
                          </span>
                        `}
                    <button
                      type="button"
                      class="tile-row-main"
                      @click="${() => this.emit('open-book', { root: tile.root })}"
                    >
                      <span class="tile-row-title-line">
                        <span class="tile-row-title">${tile.title || tile.name}</span>
                        ${tile.pinned
                          ? html`<span class="tile-pin-badge">${iconPin(10)}<span>${t.library.pinnedBadge}</span></span>`
                          : ''}
                        ${isDone
                          ? html`<span class="tile-done-badge">${iconCheck(11)}<span>${t.library.completedBadge}</span></span>`
                          : tile.current
                            ? html`<span class="tile-current">${t.library.current}</span>`
                            : ''}
                      </span>
                      <span class="tile-row-sub">
                        ${tile.authors ? html`<span>${tile.authors}</span>` : ''}
                        ${tile.lastChapterLabel
                          ? html`<span class="tile-last-chapter">${tile.lastChapterLabel}</span>`
                          : ''}
                      </span>
                    </button>
                    <div class="tile-row-stats">
                      ${tile.chapters > 0
                        ? html`
                            <div class="tile-row-progress">
                              <span class="tile-progress-track">
                                <span class="tile-progress-fill" style="width: ${tile.progressPct}%"></span>
                              </span>
                              <span class="mono tile-progress-pct">${tile.progressPct}%</span>
                            </div>
                          `
                        : html`<span class="tile-meta-inline">${t.library.chapters.replace('{n}', String(tile.chapters))}</span>`}
                      <div class="tile-row-meta">
                        ${relOpened ? html`<span class="tile-meta-inline">${relOpened}</span>` : ''}
                        ${(tile.bookmarkCount ?? 0) > 0
                          ? html`<span
                              class="tile-stat"
                              title="${t.library.bookmarksCount.replace('{n}', String(tile.bookmarkCount ?? 0))}"
                            >${iconBookmark(11)}<span>${tile.bookmarkCount}</span></span>`
                          : ''}
                        ${(tile.annotationCount ?? 0) > 0
                          ? html`<span
                              class="tile-stat"
                              title="${t.library.notesCount.replace('{n}', String(tile.annotationCount ?? 0))}"
                            >${iconMessageSquare(11)}<span>${tile.annotationCount}</span></span>`
                          : ''}
                      </div>
                    </div>
                    <div class="tile-row-actions">
                      <app-button
                        class="tile-footer-btn ${tile.pinned ? 'is-pinned' : ''}"
                        size="xs"
                        variant="ghost"
                        aria-label="${pinLabel}"
                        aria-pressed="${tile.pinned ? 'true' : 'false'}"
                        title="${pinLabel}"
                        @click="${() => this.emit('toggle-pin', { tile })}"
                      >
                        <span slot="start">${iconPin(14)}</span>
                      </app-button>
                      ${isTauri()
                        ? html`
                            <app-button
                              class="tile-footer-btn"
                              size="xs"
                              variant="ghost"
                              aria-label="${t.library.revealFolder}"
                              title="${t.library.revealFolder}"
                              @click="${() => this.emit('reveal-folder', { root: tile.root })}"
                            >
                              <span slot="start">${iconFolderOpen(14)}</span>
                            </app-button>
                          `
                        : ''}
                      <app-button
                        class="tile-footer-btn"
                        size="xs"
                        variant="ghost"
                        aria-label="${t.library.info}"
                        title="${t.library.info}"
                        @click="${() => this.emit('open-meta', { tile })}"
                      >
                        <span slot="start">${hasMeta(tile) ? iconInfo(14) : iconEdit(14)}</span>
                      </app-button>
                      <app-button
                        class="tile-footer-btn is-danger"
                        size="xs"
                        variant="ghost"
                        aria-label="${t.library.remove}"
                        title="${t.library.remove}"
                        @click="${() => this.emit('remove-tile', { tile })}"
                      >
                        <span slot="start">${iconX(14)}</span>
                      </app-button>
                    </div>
                  </div>
                `;
              })}
              <button type="button" class="tile-row tile-row-action" @click="${() => this.emit('open-dialog')}">
                <span class="tile-action-icon is-sm">${iconFolder(18)}</span>
                <span class="tile-row-main">
                  <span class="tile-row-title">${t.library.open}</span>
                  <span class="tile-row-sub">${t.library.openHint}</span>
                </span>
              </button>
            </div>
          `
        : html`
            <div class="tiles">
              ${this.tiles.map(
                (tile) => {
                  const isDone = tileStatus(tile) === 'done';
                  const relOpened = formatRelativeOpened(tile.lastOpenedAt, this.lang, relativeLabels);
                  const pinLabel = tile.pinned ? t.library.unpinBook : t.library.pinBook;
                  return html`
                  <div class="tile ${tile.current ? 'is-current' : ''} ${tile.pinned ? 'is-pinned' : ''} ${isDone ? 'is-done' : ''}" title="${tile.name}">
                    <button
                      type="button"
                      class="tile-open"
                      aria-label="${tile.title || tile.name}"
                      @click="${() => this.emit('open-book', { root: tile.root })}"
                    >
                      <span
                        class="tile-cover ${tile.cover ? 'has-image' : ''}"
                        style="${tile.cover ? `background-image: url(${tile.cover})` : ''}"
                      >${tile.cover ? '' : tile.name.slice(0, 1).toUpperCase()}</span>
                    </button>
                    <div class="tile-top-left">
                      <app-button
                        class="tile-pin ${tile.pinned ? 'is-pinned' : ''}"
                        size="xs"
                        variant="ghost"
                        aria-label="${pinLabel}"
                        aria-pressed="${tile.pinned ? 'true' : 'false'}"
                        title="${pinLabel}"
                        @click="${() => this.emit('toggle-pin', { tile })}"
                      >
                        <span slot="start">${iconPin(14)}</span>
                      </app-button>
                      ${tile.cover
                        ? html`
                            <app-button
                              class="tile-zoom"
                              size="xs"
                              variant="ghost"
                              aria-label="${t.library.zoomCover}"
                              title="${t.library.zoomCover}"
                              @click="${() =>
                                this.emit('preview-cover', {
                                  src: tile.cover,
                                  alt: tile.title || tile.name,
                                })}"
                            >
                              <span slot="start">${iconZoomIn(14)}</span>
                            </app-button>
                          `
                        : ''}
                    </div>
                    <app-button
                      class="tile-remove"
                      size="xs"
                      variant="ghost"
                      aria-label="${t.library.remove}"
                      title="${t.library.remove}"
                      @click="${() => this.emit('remove-tile', { tile })}"
                    >
                      <span slot="start">${iconX(14)}</span>
                    </app-button>
                    <div class="tile-overlay">
                      <div class="tile-overlay-info">
                        <span class="tile-title">${tile.title || tile.name}</span>
                        ${tile.authors ? html`<span class="tile-authors">${tile.authors}</span>` : ''}
                        ${tile.lastChapterLabel
                          ? html`<span class="tile-last-chapter" title="${tile.lastChapterLabel}">${tile.lastChapterLabel}</span>`
                          : ''}
                        ${tile.chapters > 0
                          ? html`
                              <span class="tile-progress">
                                <span class="tile-progress-row">
                                  <span class="tile-progress-label">${t.library.tileProgress
                                    .replace('{done}', String(tile.doneChapters))
                                    .replace('{total}', String(tile.chapters))}</span>
                                  <span class="mono tile-progress-pct">${tile.progressPct}%</span>
                                </span>
                                <span class="tile-progress-track">
                                  <span class="tile-progress-fill" style="width: ${tile.progressPct}%"></span>
                                </span>
                              </span>
                            `
                          : html`
                              <span class="tile-meta">
                                ${t.library.chapters.replace('{n}', String(tile.chapters))}
                              </span>
                            `}
                      </div>
                      <div class="tile-footer">
                        <span class="tile-footer-left">
                          ${isDone
                            ? html`<span class="tile-done-badge">${iconCheck(11)}<span>${t.library.completedBadge}</span></span>`
                            : tile.current
                              ? html`<span class="tile-current">${t.library.current}${relOpened ? ` · ${relOpened}` : ''}</span>`
                              : relOpened
                                ? html`<span class="tile-meta-inline">${relOpened}</span>`
                                : html`<span class="tile-meta-inline">${t.library.chapters.replace('{n}', String(tile.chapters))}</span>`}
                          ${(tile.bookmarkCount ?? 0) > 0 || (tile.annotationCount ?? 0) > 0
                            ? html`
                                <span class="tile-notes-stats">
                                  ${(tile.bookmarkCount ?? 0) > 0
                                    ? html`<span
                                        class="tile-stat"
                                        title="${t.library.bookmarksCount.replace('{n}', String(tile.bookmarkCount ?? 0))}"
                                      >${iconBookmark(11)}<span>${tile.bookmarkCount}</span></span>`
                                    : ''}
                                  ${(tile.annotationCount ?? 0) > 0
                                    ? html`<span
                                        class="tile-stat"
                                        title="${t.library.notesCount.replace('{n}', String(tile.annotationCount ?? 0))}"
                                      >${iconMessageSquare(11)}<span>${tile.annotationCount}</span></span>`
                                    : ''}
                                </span>
                              `
                            : ''}
                        </span>
                        <div class="tile-footer-actions">
                          ${isTauri()
                            ? html`
                                <app-button
                                  class="tile-footer-btn"
                                  size="xs"
                                  variant="ghost"
                                  aria-label="${t.library.revealFolder}"
                                  title="${t.library.revealFolder}"
                                  @click="${() => this.emit('reveal-folder', { root: tile.root })}"
                                >
                                  <span slot="start">${iconFolderOpen(14)}</span>
                                </app-button>
                              `
                            : ''}
                          <app-button
                            class="tile-footer-btn"
                            size="xs"
                            variant="ghost"
                            aria-label="${t.library.info}"
                            title="${t.library.info}"
                            @click="${() => this.emit('open-meta', { tile })}"
                          >
                            <span slot="start">${hasMeta(tile) ? iconInfo(14) : iconEdit(14)}</span>
                          </app-button>
                        </div>
                      </div>
                    </div>
                  </div>
                `;
                }
              )}
              <button type="button" class="tile tile-action" @click="${() => this.emit('open-dialog')}">
                <span class="tile-action-inner">
                  <span class="tile-action-icon">${iconFolder(28)}</span>
                  <span class="tile-title">${t.library.open}</span>
                  <span class="tile-meta">${t.library.openHint}</span>
                </span>
              </button>
            </div>
          `}
      ${this.tileCount === 0
        ? html`
            <div class="start-empty">${t.library.noBooks}</div>
            <div class="start-empty-actions">
              <app-button
                size="sm"
                variant="secondary"
                ?disabled="${this.demoChecking}"
                @click="${() => this.emit('check-demo-updates')}"
              >
                <span slot="start">${iconDownload(14)}</span>
                <span>${t.library.demoInstallEmptyBtn}</span>
              </app-button>
            </div>
          `
        : this.tiles.length === 0
          ? html`
              <div class="start-empty">
                ${this.libraryOnlyNotes && !this.libraryFilter.trim() && !this.libraryCategory && this.libraryStatus === 'all'
                  ? t.library.notesFilterEmpty
                  : this.libraryOnlyNotes || this.libraryStatus !== 'all' || (this.libraryCategory && this.libraryFilter.trim())
                    ? t.library.filterEmpty
                    : this.libraryCategory
                      ? t.library.categoryEmpty
                      : t.library.searchEmpty}
              </div>
              ${hasActiveFilters
                ? html`
                    <div class="start-empty-actions">
                      <app-button size="sm" variant="secondary" @click="${() => this.emit('reset-filters')}">
                        <span slot="start">${iconRotateCcw(14)}</span>
                        <span>${t.library.resetFilters}</span>
                      </app-button>
                    </div>
                  `
                : ''}
            `
          : ''}
    `;
  }
}
