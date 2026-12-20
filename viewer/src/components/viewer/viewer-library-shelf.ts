import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import { isTauri } from '../../domain/api';
import type { BookTile, LibrarySort } from '../../domain/library-tiles';
import { hasMeta } from '../../domain/library-tiles';
import {
  iconDownload,
  iconEdit,
  iconFilePlus,
  iconFileText,
  iconFolder,
  iconFolderOpen,
  iconInfo,
  iconPlus,
  iconRefreshCw,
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
  @property() libraryCategory = '';
  @property({ type: Number }) demoUpdatesCount = 0;
  @property({ type: Boolean }) demoChecking = false;

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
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
            ${this.categories.length >= 2
              ? html`
                  <div class="library-categories" role="group" aria-label="${t.library.categoriesLabel}">
                    <button
                      type="button"
                      class="library-cat-btn ${this.libraryCategory === '' ? 'is-active' : ''}"
                      @click="${() => this.emit('category-change', { category: '' })}"
                    >
                      ${t.library.allCategories}
                    </button>
                    ${this.categories.map(
                      (category) => html`
                        <button
                          type="button"
                          class="library-cat-btn ${this.libraryCategory === category ? 'is-active' : ''}"
                          @click="${() => this.emit('category-change', { category })}"
                        >
                          ${category}
                        </button>
                      `
                    )}
                  </div>
                `
              : ''}
          `
        : ''}
      <div class="tiles">
        ${this.tiles.map(
          (tile) => html`
            <div class="tile ${tile.current ? 'is-current' : ''}" title="${tile.name}">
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
                    ${tile.current
                      ? html`<span class="tile-current">${t.library.current}</span>`
                      : html`<span class="tile-meta-inline">${t.library.chapters.replace('{n}', String(tile.chapters))}</span>`}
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
          `
        )}
        <button type="button" class="tile tile-action" @click="${() => this.emit('open-dialog')}">
          <span class="tile-action-inner">
            <span class="tile-action-icon">${iconFolder(28)}</span>
            <span class="tile-title">${t.library.open}</span>
            <span class="tile-meta">${t.library.openHint}</span>
          </span>
        </button>
      </div>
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
          ? html`<div class="start-empty">${this.libraryCategory ? t.library.categoryEmpty : t.library.searchEmpty}</div>`
          : ''}
    `;
  }
}
