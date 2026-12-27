import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { store } from '../../../state/store';
import { getTranslation } from '../../../i18n';
import type {
  BookCatalogEntry,
  CatalogDifficulty,
  CatalogKind,
} from '../../../domain/book-tools';
import {
  iconArrowUpRight,
  iconBookOpen,
  iconCatalog,
  iconCheckCircle,
  iconChevronDown,
  iconChevronUp,
  iconRefreshCw,
  iconSearch,
  iconX,
} from '../../common/icons';
import '../../common/app-markdown/app-markdown';
import '../../common/app-select/app-select';
import type { SelectChangeDetail } from '../../common/app-select/app-select';
import styles from './viewer-book-catalog.css';

export type CatalogKindFilter = 'all' | 'def' | 'thm' | 'lem' | 'cor' | 'ex' | 'exr' | 'rem';

export interface CatalogJumpDetail {
  entry: BookCatalogEntry;
}

export interface CatalogOpenRefDetail {
  key: string;
}

function matchesKindFilter(entryKind: CatalogKind, filter: CatalogKindFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'cor') return entryKind === 'cor' || entryKind === 'prop';
  if (filter === 'exr') return entryKind === 'exr' || entryKind === 'prob';
  return entryKind === filter;
}

function difficultyGlyph(difficulty: CatalogDifficulty): string {
  if (difficulty === 'basic') return '●';
  if (difficulty === 'medium') return '◐';
  return '★';
}

@customElement('viewer-book-catalog')
export class ViewerBookCatalog extends LitElement {
  @property({ type: Array }) entries: BookCatalogEntry[] = [];
  @property({ type: Boolean }) loading = false;
  @property({ type: String }) activeFile = '';
  @property({ attribute: false }) knownRefs: Set<string> = new Set();

  @state() private currentLang = store.customization.language;
  @state() private kindFilter: CatalogKindFilter = 'all';
  @state() private difficultyFilter: 'all' | CatalogDifficulty = 'all';
  @state() private chapterFilter = '';
  @state() private searchQuery = '';
  @state() private expandedIds = new Set<string>();

  private searchInputRef = createRef<HTMLInputElement>();
  private unsubscribe?: () => void;

  static styles = styles;

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
  }

  public async focusSearch(): Promise<void> {
    await this.updateComplete;
    const input = this.searchInputRef.value;
    if (input) {
      input.focus();
      input.select();
    }
  }

  public resetFilters(): void {
    this.kindFilter = 'all';
    this.difficultyFilter = 'all';
    this.chapterFilter = '';
    this.searchQuery = '';
  }

  private get hasActiveFilters(): boolean {
    return (
      this.kindFilter !== 'all' ||
      this.difficultyFilter !== 'all' ||
      this.chapterFilter !== '' ||
      this.searchQuery.trim() !== ''
    );
  }

  private get chapterOptions(): { file: string; label: string }[] {
    const map = new Map<string, string>();
    for (const entry of this.entries) {
      if (!map.has(entry.file)) {
        map.set(entry.file, entry.chapterLabel || entry.file);
      }
    }
    return Array.from(map.entries()).map(([file, label]) => ({ file, label }));
  }

  private matchesSearchAndChapter(entry: BookCatalogEntry): boolean {
    if (this.chapterFilter && entry.file !== this.chapterFilter) return false;
    const rawQuery = this.searchQuery.trim().toLowerCase();
    if (!rawQuery) return true;
    const tokens = rawQuery.split(/\s+/).filter(Boolean);
    for (const token of tokens) {
      if (!entry.searchText.includes(token)) return false;
    }
    return true;
  }

  private togglePreview(id: string) {
    const next = new Set(this.expandedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.expandedIds = next;
  }

  private emitClose() {
    this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
  }

  private emitJump(entry: BookCatalogEntry) {
    this.dispatchEvent(
      new CustomEvent<CatalogJumpDetail>('catalog-jump', {
        detail: { entry },
        bubbles: true,
        composed: true,
      })
    );
  }

  private emitOpenRef(key: string) {
    this.dispatchEvent(
      new CustomEvent<CatalogOpenRefDetail>('catalog-open-ref', {
        detail: { key },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    const t = getTranslation(this.currentLang);
    const cat = t.catalog;
    const chapters = this.chapterOptions;

    const baseMatched = this.entries.filter((e) => this.matchesSearchAndChapter(e));
    const forKindCounts = baseMatched.filter(
      (e) => this.difficultyFilter === 'all' || e.difficulty === this.difficultyFilter
    );
    const forDifficultyCounts = baseMatched.filter((e) =>
      matchesKindFilter(e.kind, this.kindFilter)
    );
    const filtered = forKindCounts.filter((e) => matchesKindFilter(e.kind, this.kindFilter));

    const kindFilters: { id: CatalogKindFilter; label: string; count: number }[] = [
      { id: 'all', label: cat.kinds.all, count: forKindCounts.length },
      { id: 'def', label: cat.kinds.def, count: forKindCounts.filter((e) => matchesKindFilter(e.kind, 'def')).length },
      { id: 'thm', label: cat.kinds.thm, count: forKindCounts.filter((e) => matchesKindFilter(e.kind, 'thm')).length },
      { id: 'lem', label: cat.kinds.lem, count: forKindCounts.filter((e) => matchesKindFilter(e.kind, 'lem')).length },
      { id: 'cor', label: cat.kinds.cor, count: forKindCounts.filter((e) => matchesKindFilter(e.kind, 'cor')).length },
      { id: 'ex', label: cat.kinds.ex, count: forKindCounts.filter((e) => matchesKindFilter(e.kind, 'ex')).length },
      { id: 'exr', label: cat.kinds.exr, count: forKindCounts.filter((e) => matchesKindFilter(e.kind, 'exr')).length },
      { id: 'rem', label: cat.kinds.rem, count: forKindCounts.filter((e) => matchesKindFilter(e.kind, 'rem')).length },
    ];

    const diffFilters: { id: 'all' | CatalogDifficulty; label: string; count: number }[] = [
      { id: 'all', label: cat.difficulties.all, count: forDifficultyCounts.length },
      { id: 'basic', label: cat.difficulties.basic, count: forDifficultyCounts.filter((e) => e.difficulty === 'basic').length },
      { id: 'medium', label: cat.difficulties.medium, count: forDifficultyCounts.filter((e) => e.difficulty === 'medium').length },
      { id: 'hard', label: cat.difficulties.hard, count: forDifficultyCounts.filter((e) => e.difficulty === 'hard').length },
    ];

    const countText = cat.countLabel
      .replace('{shown}', String(filtered.length))
      .replace('{total}', String(this.entries.length));

    return html`
      <div class="catalog-header">
        <div class="catalog-heading">
          <div class="catalog-title-row">
            ${iconCatalog(16)}
            <span>${cat.title}</span>
          </div>
          <p class="catalog-subtitle">${cat.subtitle}</p>
        </div>
        <button
          type="button"
          class="catalog-close-btn"
          aria-label="${cat.closeTooltip}"
          title="${cat.closeTooltip}"
          @click="${() => this.emitClose()}"
        >
          ${iconX(15)}
        </button>
      </div>

      <div class="catalog-controls">
        <div class="catalog-search-row">
          <div class="catalog-search-wrap">
            <span class="catalog-search-icon">${iconSearch(14)}</span>
            <input
              ${ref(this.searchInputRef)}
              type="search"
              class="catalog-search-input"
              .value="${this.searchQuery}"
              placeholder="${cat.searchPlaceholder}"
              aria-label="${cat.searchPlaceholder}"
              @input="${(e: InputEvent) => {
                this.searchQuery = (e.target as HTMLInputElement).value;
              }}"
            />
            ${this.searchQuery
              ? html`
                  <button
                    type="button"
                    class="catalog-search-clear"
                    aria-label="${t.common.close}"
                    @click="${() => (this.searchQuery = '')}"
                  >
                    ${iconX(13)}
                  </button>
                `
              : nothing}
          </div>

          ${chapters.length > 1
            ? html`
                <app-select
                  size="sm"
                  .options="${[
                    { value: '', label: cat.allChapters },
                    ...chapters.map((ch) => ({ value: ch.file, label: ch.label })),
                  ]}"
                  .value="${this.chapterFilter}"
                  @change="${(e: CustomEvent<SelectChangeDetail>) => {
                    this.chapterFilter = e.detail.value;
                  }}"
                ></app-select>
              `
            : nothing}
        </div>

        <div class="catalog-filter-block">
          <span class="catalog-filter-label">${cat.kindLabel}</span>
          <div class="catalog-filter-grid" role="group" aria-label="${cat.kindLabel}">
            ${kindFilters.map(
              (f) => html`
                <button
                  type="button"
                  class="catalog-filter-btn ${this.kindFilter === f.id ? 'is-active' : ''} ${f.count === 0 ? 'is-zero' : ''}"
                  aria-pressed="${this.kindFilter === f.id ? 'true' : 'false'}"
                  @click="${() => (this.kindFilter = f.id)}"
                >
                  <span>${f.label}</span>
                  <span class="catalog-filter-count">${f.count}</span>
                </button>
              `
            )}
          </div>
        </div>

        <div class="catalog-filter-block">
          <span class="catalog-filter-label">${cat.difficultyLabel}</span>
          <div class="catalog-filter-grid" role="group" aria-label="${cat.difficultyLabel}">
            ${diffFilters.map(
              (f) => html`
                <button
                  type="button"
                  class="catalog-filter-btn ${f.id !== 'all' ? `is-diff-${f.id}` : ''} ${this.difficultyFilter === f.id ? 'is-active' : ''} ${f.count === 0 ? 'is-zero' : ''}"
                  aria-pressed="${this.difficultyFilter === f.id ? 'true' : 'false'}"
                  @click="${() => (this.difficultyFilter = f.id)}"
                >
                  <span>${f.label}</span>
                  <span class="catalog-filter-count">${f.count}</span>
                </button>
              `
            )}
          </div>
        </div>
      </div>

      <div class="catalog-status-bar">
        <span class="catalog-count">${this.loading ? cat.loading : countText}</span>
        <div class="catalog-status-actions">
          ${this.entries.length > 0
            ? html`
                <button
                  type="button"
                  class="catalog-reset-btn"
                  title="${cat.graphTitle}"
                  @click="${() =>
                    this.dispatchEvent(
                      new CustomEvent('catalog-graph', {
                        detail: { filterFile: this.chapterFilter || '' },
                        bubbles: true,
                        composed: true,
                      }),
                    )}"
                >
                  <span>${cat.graphButton}</span>
                </button>
              `
            : nothing}
          ${this.hasActiveFilters
            ? html`
                <button
                  type="button"
                  class="catalog-reset-btn"
                  @click="${() => this.resetFilters()}"
                >
                  ${iconRefreshCw(12)}
                  <span>${cat.resetFilters}</span>
                </button>
              `
            : nothing}
        </div>
      </div>

      <div class="catalog-list">
        ${this.loading && this.entries.length === 0
          ? html`<div class="catalog-empty">${cat.loading}</div>`
          : this.entries.length === 0
            ? html`<div class="catalog-empty">${cat.emptyBook}</div>`
            : filtered.length === 0
              ? html`
                  <div class="catalog-empty">
                    <span>${cat.emptyMatches}</span>
                    ${this.hasActiveFilters
                      ? html`
                          <button
                            type="button"
                            class="catalog-action-btn"
                            @click="${() => this.resetFilters()}"
                          >
                            ${iconRefreshCw(12)}
                            <span>${cat.resetFilters}</span>
                          </button>
                        `
                      : nothing}
                  </div>
                `
              : filtered.map((entry) => {
                  const isExpanded = this.expandedIds.has(entry.id);
                  const isCurrentFile = Boolean(this.activeFile && entry.file === this.activeFile);
                  const locationMeta = [
                    entry.chapterLabel || entry.file,
                    entry.sectionLabel && entry.sectionLabel !== entry.chapterLabel
                      ? entry.sectionLabel
                      : '',
                    `${entry.file}:${entry.line}`,
                  ]
                    .filter(Boolean)
                    .join(' · ');

                  return html`
                    <article class="catalog-card ${isCurrentFile ? 'is-current-file' : ''}">
                      <div class="catalog-card-head">
                        <button
                          type="button"
                          class="catalog-jump-btn"
                          title="${cat.jumpToSource}"
                          @click="${() => this.emitJump(entry)}"
                        >
                          <span class="catalog-title-line">
                            <span class="catalog-kind-label is-${entry.kind}">
                              ${cat.kindSingular[entry.kind]}
                            </span>
                            <span class="catalog-entry-title">${entry.title}</span>
                          </span>
                          ${entry.subtitle
                            ? html`<span class="catalog-entry-subtitle">${entry.subtitle}</span>`
                            : nothing}
                        </button>

                        <div class="catalog-head-right">
                          ${entry.difficulty
                            ? html`
                                <span
                                  class="catalog-diff-glyph is-${entry.difficulty}"
                                  title="${cat.difficulties[entry.difficulty]}"
                                  aria-label="${cat.difficulties[entry.difficulty]}"
                                >
                                  ${difficultyGlyph(entry.difficulty)}
                                </span>
                              `
                            : nothing}
                        </div>
                      </div>

                      <div class="catalog-meta-line" title="${locationMeta}">${locationMeta}</div>

                      ${!isExpanded && entry.excerpt
                        ? html`<div class="catalog-excerpt">${entry.excerpt}</div>`
                        : nothing}

                      ${isExpanded
                        ? html`
                            <div class="catalog-preview-box">
                              <app-markdown
                                .content="${entry.markdown}"
                                .knownRefs="${this.knownRefs}"
                                @ref-click="${(e: CustomEvent<{ key: string }>) =>
                                  this.emitOpenRef(e.detail.key)}"
                              ></app-markdown>
                            </div>
                          `
                        : nothing}

                      <div class="catalog-card-actions">
                        <div class="catalog-action-group">
                          <button
                            type="button"
                            class="catalog-action-btn"
                            aria-expanded="${isExpanded ? 'true' : 'false'}"
                            @click="${() => this.togglePreview(entry.id)}"
                          >
                            ${isExpanded ? iconChevronUp(13) : iconChevronDown(13)}
                            <span>${isExpanded ? cat.previewHide : cat.previewShow}</span>
                          </button>
                          ${entry.answerEntry
                            ? html`
                                <button
                                  type="button"
                                  class="catalog-action-btn is-answer"
                                  title="${cat.answerTooltip}"
                                  @click="${() => this.emitOpenRef(entry.answerEntry!.key)}"
                                >
                                  ${iconCheckCircle(12, false)}
                                  <span>${cat.answerBadge}</span>
                                </button>
                              `
                            : nothing}
                        </div>

                        <button
                          type="button"
                          class="catalog-action-btn is-primary"
                          title="${cat.jumpToSource}"
                          @click="${() => this.emitJump(entry)}"
                        >
                          ${iconBookOpen(12)}
                          <span>${cat.jumpToSource}</span>
                          ${iconArrowUpRight(12)}
                        </button>
                      </div>
                    </article>
                  `;
                })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-book-catalog': ViewerBookCatalog;
  }
}
