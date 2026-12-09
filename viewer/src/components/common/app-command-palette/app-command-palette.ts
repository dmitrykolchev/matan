import { LitElement, html, nothing, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import { store } from '../../../state/store';
import type { SupportedLang } from '../../../types';
import { PortalHandle, portalManager } from '../app-modal-portal/app-modal-portal';
import { iconCheck, iconCommand, iconSearch, iconX } from '../icons';
import styles from './app-command-palette.css';

export interface CommandPaletteItem {
  id: string;
  label: string;
  category: string;
  subtitle?: string;
  shortcut?: string;
  keywords?: string;
  icon?: TemplateResult;
  active?: boolean;
  disabled?: boolean;
  action: () => void;
}

@customElement('app-command-palette')
export class AppCommandPalette extends LitElement {
  @property({ type: Boolean }) open = false;
  @property({ type: Array, attribute: false }) items: CommandPaletteItem[] = [];

  @state() private isVisualOpen = false;
  @state() private query = '';
  @state() private activeIndex = 0;
  @state() private currentLang: SupportedLang = store.customization.language;

  private portalHandle: PortalHandle | null = null;
  private anchorComment: Comment | null = null;
  private closeTimer: number | null = null;
  private isMovingPortal = false;
  private unsubscribe: (() => void) | null = null;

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
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
    }
    if (this.isMovingPortal) return;
    if (this.closeTimer !== null) {
      window.clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    if (this.portalHandle) {
      this.portalHandle.close();
      this.portalHandle = null;
    }
    if (this.anchorComment) {
      this.anchorComment.remove();
      this.anchorComment = null;
    }
  }

  protected updated(changed: Map<PropertyKey, unknown>) {
    if (changed.has('open')) {
      if (this.open) {
        this.query = '';
        this.mountInPortal();
        this.resetActiveIndex();
        requestAnimationFrame(() => {
          const input = this.shadowRoot?.querySelector<HTMLInputElement>('.palette-input');
          input?.focus();
          input?.select();
        });
      } else {
        this.scheduleRestoreFromPortal();
      }
    } else if (changed.has('items') && this.open) {
      this.ensureValidActiveIndex();
    }
  }

  private mountInPortal() {
    if (this.closeTimer !== null) {
      window.clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    if (!this.portalHandle) {
      if (!this.anchorComment && this.parentNode) {
        this.anchorComment = document.createComment('app-command-palette-anchor');
        this.parentNode.insertBefore(this.anchorComment, this);
      }
      this.isMovingPortal = true;
      try {
        this.portalHandle = portalManager.mountElement({
          kind: 'modal',
          element: this,
          closeOnBackdrop: true,
          onClose: () => this.close(),
        });
      } finally {
        this.isMovingPortal = false;
      }
    }
    this.portalHandle.setActive(true);
    requestAnimationFrame(() => {
      if (this.open) {
        this.isVisualOpen = true;
      }
    });
  }

  private scheduleRestoreFromPortal() {
    queueMicrotask(() => {
      if (!this.open) {
        this.isVisualOpen = false;
      }
    });
    this.portalHandle?.setActive(false);
    if (this.closeTimer !== null) {
      window.clearTimeout(this.closeTimer);
    }
    this.closeTimer = window.setTimeout(() => {
      this.closeTimer = null;
      if (!this.open) {
        this.restoreFromPortal();
      }
    }, 160);
  }

  private restoreFromPortal() {
    if (!this.portalHandle && !this.anchorComment) return;
    this.isMovingPortal = true;
    try {
      if (this.portalHandle) {
        this.portalHandle.close();
        this.portalHandle = null;
      }
      if (this.anchorComment?.parentNode) {
        this.anchorComment.parentNode.insertBefore(this, this.anchorComment);
        this.anchorComment.remove();
      }
      this.anchorComment = null;
    } finally {
      this.isMovingPortal = false;
    }
  }

  private filteredItems(): CommandPaletteItem[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.items;
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored: { item: CommandPaletteItem; score: number }[] = [];
    for (const item of this.items) {
      const labelLow = item.label.toLowerCase();
      const subtitleLow = (item.subtitle ?? '').toLowerCase();
      const categoryLow = item.category.toLowerCase();
      const keywordsLow = (item.keywords ?? '').toLowerCase();
      const shortcutLow = (item.shortcut ?? '').toLowerCase();
      const haystack = `${labelLow} ${subtitleLow} ${categoryLow} ${keywordsLow} ${shortcutLow}`;
      if (!tokens.every((tok) => haystack.includes(tok))) continue;

      let score = 100;
      if (labelLow.startsWith(q)) score -= 50;
      else if (tokens.every((tok) => labelLow.includes(tok))) score -= 25;
      if (item.disabled) score += 40;
      scored.push({ item, score });
    }
    scored.sort((a, b) => a.score - b.score);
    return scored.map((entry) => entry.item);
  }

  private resetActiveIndex() {
    const list = this.filteredItems();
    const idx = list.findIndex((item) => !item.disabled);
    this.activeIndex = idx >= 0 ? idx : 0;
  }

  private ensureValidActiveIndex() {
    const list = this.filteredItems();
    if (list.length === 0) {
      this.activeIndex = 0;
      return;
    }
    const clamped = Math.min(Math.max(0, this.activeIndex), list.length - 1);
    if (!list[clamped]?.disabled) {
      this.activeIndex = clamped;
      return;
    }
    const nextEnabled = list.findIndex((item) => !item.disabled);
    this.activeIndex = nextEnabled >= 0 ? nextEnabled : 0;
  }

  private moveSelection(step: 1 | -1) {
    const list = this.filteredItems();
    if (list.length === 0) return;
    const total = list.length;
    let idx = this.activeIndex;
    for (let i = 0; i < total; i++) {
      idx = (idx + step + total) % total;
      if (!list[idx]?.disabled) {
        this.activeIndex = idx;
        this.scrollActiveIntoView(idx);
        return;
      }
    }
  }

  private jumpEdge(edge: 'start' | 'end') {
    const list = this.filteredItems();
    if (list.length === 0) return;
    if (edge === 'start') {
      const idx = list.findIndex((item) => !item.disabled);
      if (idx >= 0) {
        this.activeIndex = idx;
        this.scrollActiveIntoView(idx);
      }
    } else {
      for (let i = list.length - 1; i >= 0; i--) {
        if (!list[i]?.disabled) {
          this.activeIndex = i;
          this.scrollActiveIntoView(i);
          return;
        }
      }
    }
  }

  private scrollActiveIntoView(idx: number) {
    requestAnimationFrame(() => {
      const btn = this.shadowRoot?.querySelector<HTMLElement>(`.palette-item[data-idx="${idx}"]`);
      btn?.scrollIntoView({ block: 'nearest' });
    });
  }

  private runItem(item: CommandPaletteItem) {
    if (item.disabled) return;
    this.close();
    requestAnimationFrame(() => {
      item.action();
    });
  }

  private handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.moveSelection(1);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.moveSelection(-1);
      return;
    }
    if (e.key === 'Home') {
      e.preventDefault();
      this.jumpEdge('start');
      return;
    }
    if (e.key === 'End') {
      e.preventDefault();
      this.jumpEdge('end');
      return;
    }
    if (e.key === 'Enter') {
      const list = this.filteredItems();
      const target = list[this.activeIndex];
      if (target && !target.disabled) {
        e.preventDefault();
        this.runItem(target);
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.close();
    }
  }

  private close() {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.currentLang).viewer;
    const list = this.filteredItems();
    const isSearching = Boolean(this.query.trim());
    let lastCategory = '';

    return html`
      <div
        class="palette-backdrop ${this.isVisualOpen ? 'is-open' : ''}"
        @click="${(e: MouseEvent) => {
          if (e.target === e.currentTarget) this.close();
        }}"
      >
        <div
          class="palette-card"
          role="dialog"
          aria-modal="true"
          aria-label="${t.commandPalette}"
          @click="${(e: MouseEvent) => e.stopPropagation()}"
          @keydown="${(e: KeyboardEvent) => this.handleKeyDown(e)}"
        >
          <div class="palette-search-row">
            <span class="palette-search-icon" aria-hidden="true">${iconSearch(16)}</span>
            <input
              type="text"
              class="palette-input"
              .value="${this.query}"
              placeholder="${t.cmdPlaceholder}"
              aria-label="${t.cmdPlaceholder}"
              autocomplete="off"
              spellcheck="false"
              @input="${(e: InputEvent) => {
                this.query = (e.target as HTMLInputElement).value;
                this.resetActiveIndex();
              }}"
            />
            ${this.query
              ? html`
                  <button
                    type="button"
                    class="palette-clear-btn"
                    aria-label="${t.notesResetFilter}"
                    @click="${() => {
                      this.query = '';
                      this.resetActiveIndex();
                      this.shadowRoot?.querySelector<HTMLInputElement>('.palette-input')?.focus();
                    }}"
                  >
                    ${iconX(14)}
                  </button>
                `
              : nothing}
            <kbd class="palette-kbd">Ctrl+K</kbd>
          </div>

          <div class="palette-list" role="listbox">
            ${list.length === 0
              ? html`<div class="palette-empty">${t.cmdEmpty}</div>`
              : list.map((item, idx) => {
                  const showGroup = !isSearching && item.category !== lastCategory;
                  if (showGroup) lastCategory = item.category;
                  const selected = idx === this.activeIndex;
                  return html`
                    ${showGroup
                      ? html`<div class="palette-group-label">${item.category}</div>`
                      : nothing}
                    <button
                      type="button"
                      role="option"
                      data-idx="${idx}"
                      aria-selected="${selected ? 'true' : 'false'}"
                      class="palette-item ${selected ? 'is-selected' : ''} ${item.active ? 'is-active-state' : ''}"
                      ?disabled="${Boolean(item.disabled)}"
                      @mousemove="${() => {
                        if (!item.disabled && this.activeIndex !== idx) {
                          this.activeIndex = idx;
                        }
                      }}"
                      @click="${() => this.runItem(item)}"
                    >
                      <span class="palette-item-icon" aria-hidden="true">
                        ${item.icon ?? iconCommand(14)}
                      </span>
                      <span class="palette-item-main">
                        <span class="palette-item-label">${item.label}</span>
                        ${item.subtitle || (isSearching && item.category)
                          ? html`
                              <span class="palette-item-subtitle">
                                ${isSearching
                                  ? item.subtitle
                                    ? `${item.category} · ${item.subtitle}`
                                    : item.category
                                  : item.subtitle}
                              </span>
                            `
                          : nothing}
                      </span>
                      <span class="palette-item-right">
                        ${item.active
                          ? html`<span class="palette-item-check" aria-hidden="true">${iconCheck(14)}</span>`
                          : nothing}
                        ${item.shortcut
                          ? html`<kbd class="palette-kbd">${item.shortcut}</kbd>`
                          : nothing}
                      </span>
                    </button>
                  `;
                })}
          </div>

          <div class="palette-footer">
            <div class="palette-hints">
              <span>${t.cmdNavigate}</span>
              <span>${t.cmdExecute}</span>
              <span>${t.cmdClose}</span>
            </div>
            <span>${list.length}</span>
          </div>
        </div>
      </div>
    `;
  }
}
