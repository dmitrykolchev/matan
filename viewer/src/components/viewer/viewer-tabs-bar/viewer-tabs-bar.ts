import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  collectTabsToClose,
  type OpenDocTab,
  type TabCloseScope,
} from '../../../domain/open-tabs';
import { getTranslation } from '../../../i18n';
import { libraryDocLocationLabel } from '../../../domain/libraries';
import type { SupportedLang } from '../../../types';
import { iconFile, iconFileText, iconGitCompare, iconPin, iconX } from '../../common/icons';
import { portalManager, type PortalHandle } from '../../common/app-modal-portal/app-modal-portal';
import type { MenuItem, MenuSelectDetail } from '../../common/app-menu/app-menu';
import '../../common/app-menu/app-menu';
import resetStyles from '../../../styles/reset.css';
import styles from './viewer-tabs-bar.css';

export type { OpenDocTab, TabCloseScope };

export interface TabReorderDetail {
  fromId: string;
  toId: string;
  position: 'before' | 'after';
}

export interface TabCloseBatchDetail {
  ids: string[];
  scope: TabCloseScope;
  targetId: string;
}

const TAB_DRAG_MIME = 'application/x-matan-tab';

@customElement('viewer-tabs-bar')
export class ViewerTabsBar extends LitElement {
  static styles = [resetStyles, styles];

  @property({ attribute: false }) tabs: OpenDocTab[] = [];
  @property({ type: String }) activeId = '';
  @property({ type: String }) lang: SupportedLang = 'ru';
  @property({ type: Boolean }) hasCompareSelected = false;
  @property({ type: String }) compareSelectedId = '';
  // libraries for human-readable tab tooltips: library documents show their
  // name and relative path, never the internal lib: token
  @property({ attribute: false }) libraries: Array<{ id: string; name: string }> = [];

  @state() private draggingTabId: string | null = null;
  @state() private dropTargetId: string | null = null;
  @state() private dropPosition: 'before' | 'after' = 'before';
  @state() private menuItems: MenuItem[] | null = null;
  @state() private menuStyle = '';

  private menuTargetId: string | null = null;
  private menuPortal: PortalHandle | null = null;

  private emitSelect(id: string) {
    this.dispatchEvent(
      new CustomEvent<{ id: string }>('tab-select', {
        detail: { id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitPin(id: string) {
    this.dispatchEvent(
      new CustomEvent<{ id: string }>('tab-pin', {
        detail: { id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitClose(id: string) {
    this.dispatchEvent(
      new CustomEvent<{ id: string }>('tab-close', {
        detail: { id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitCloseBatch(targetId: string, scope: TabCloseScope) {
    const ids = collectTabsToClose(this.tabs, targetId, scope);
    if (ids.length === 0) return;
    if (scope === 'single' && ids.length === 1) {
      this.emitClose(ids[0]);
      return;
    }
    this.dispatchEvent(
      new CustomEvent<TabCloseBatchDetail>('tab-close-batch', {
        detail: { ids, scope, targetId },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitReorder(detail: TabReorderDetail) {
    this.dispatchEvent(
      new CustomEvent<TabReorderDetail>('tab-reorder', {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleAuxClick(e: MouseEvent, id: string) {
    if (e.button === 1) {
      e.preventDefault();
      this.emitClose(id);
    }
  }

  private openContextMenu(e: MouseEvent, tab: OpenDocTab, index: number) {
    e.preventDefault();
    e.stopPropagation();
    const v = getTranslation(this.lang).viewer;
    const fc = getTranslation(this.lang).fileCompare;
    const hasLeft = index > 0;
    const hasRight = index < this.tabs.length - 1;
    const hasOthers = this.tabs.length > 1;
    const isActive = tab.id === this.activeId;
    const canCompareWithCurrent = Boolean(this.activeId && !isActive);
    const isThisCompareSelected = Boolean(
      this.hasCompareSelected && this.compareSelectedId === tab.id,
    );
    const canCompareWithSelected = Boolean(
      this.hasCompareSelected && this.compareSelectedId !== tab.id,
    );

    const items: MenuItem[] = [];
    if (tab.preview) {
      items.push({ id: 'pin', label: v.tabPin, icon: iconPin(14) });
      items.push({ id: 'sep-pin', divider: true });
    }
    if (canCompareWithCurrent) {
      items.push({
        id: 'compare-with-current',
        label: fc.compareWithCurrent,
        icon: iconGitCompare(14),
      });
    }
    if (isThisCompareSelected) {
      items.push({
        id: 'clear-compare',
        label: fc.clearCompare,
        icon: iconX(14),
      });
    } else {
      items.push({
        id: 'compare-select',
        label: fc.selectForCompare,
        icon: iconGitCompare(14),
      });
    }
    if (canCompareWithSelected) {
      items.push({
        id: 'compare-with-selected',
        label: fc.compareWithSelected,
        icon: iconGitCompare(14),
      });
      items.push({
        id: 'clear-compare',
        label: fc.clearCompare,
        icon: iconX(14),
      });
    }
    items.push(
      { id: 'sep-compare', divider: true },
      { id: 'close', label: v.tabClose, shortcut: 'Ctrl+W', icon: iconX(13) },
      { id: 'close-others', label: v.tabCloseOthers, disabled: !hasOthers },
      { id: 'close-left', label: v.tabCloseLeft, disabled: !hasLeft },
      { id: 'close-right', label: v.tabCloseRight, disabled: !hasRight },
      { id: 'sep-all', divider: true },
      { id: 'close-all', label: v.tabCloseAll, danger: true },
    );

    this.menuTargetId = tab.id;
    this.menuItems = items;

    const width = 228;
    const height = Math.min(360, items.length * 34 + 14);
    const left = Math.max(8, Math.min(e.clientX, window.innerWidth - width - 8));
    let top = e.clientY + 2;
    if (top + height > window.innerHeight - 8) {
      top = Math.max(8, e.clientY - height - 2);
    }
    this.menuStyle = `left: ${Math.round(left)}px; top: ${Math.round(top)}px; max-height: ${Math.round(height)}px;`;
  }

  private closeContextMenu() {
    this.menuItems = null;
    this.menuTargetId = null;
    const portal = this.menuPortal;
    this.menuPortal = null;
    portal?.close();
  }

  private handleMenuSelect = (e: CustomEvent<MenuSelectDetail>) => {
    const action = e.detail.id;
    const targetId = this.menuTargetId;
    this.closeContextMenu();
    if (!targetId) return;
    switch (action) {
      case 'pin':
        this.emitPin(targetId);
        break;
      case 'compare-with-current':
        this.dispatchEvent(
          new CustomEvent<{ id: string }>('tab-compare-current', {
            detail: { id: targetId },
            bubbles: true,
            composed: true,
          }),
        );
        break;
      case 'compare-select':
        this.dispatchEvent(
          new CustomEvent<{ id: string }>('tab-compare-select', {
            detail: { id: targetId },
            bubbles: true,
            composed: true,
          }),
        );
        break;
      case 'compare-with-selected':
        this.dispatchEvent(
          new CustomEvent<{ id: string }>('tab-compare-with-selected', {
            detail: { id: targetId },
            bubbles: true,
            composed: true,
          }),
        );
        break;
      case 'clear-compare':
        this.dispatchEvent(
          new CustomEvent('tab-compare-clear', {
            bubbles: true,
            composed: true,
          }),
        );
        break;
      case 'close':
        this.emitCloseBatch(targetId, 'single');
        break;
      case 'close-others':
        this.emitCloseBatch(targetId, 'others');
        break;
      case 'close-left':
        this.emitCloseBatch(targetId, 'left');
        break;
      case 'close-right':
        this.emitCloseBatch(targetId, 'right');
        break;
      case 'close-all':
        this.emitCloseBatch(targetId, 'all');
        break;
    }
  };

  private isTabDrag(e: DragEvent): boolean {
    if (this.draggingTabId) return true;
    return Boolean(e.dataTransfer?.types?.includes(TAB_DRAG_MIME));
  }

  private handleDragStart(e: DragEvent, tab: OpenDocTab) {
    const target = e.target as HTMLElement | null;
    if (target?.closest('.close-btn')) {
      e.preventDefault();
      return;
    }
    this.closeContextMenu();
    this.draggingTabId = tab.id;
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData(TAB_DRAG_MIME, tab.id);
      e.dataTransfer.setData('text/plain', tab.id);
    }
  }

  private handleDragOver(e: DragEvent, tab: OpenDocTab) {
    if (!this.isTabDrag(e)) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = 'move';
    }
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const mid = rect.left + rect.width / 2;
    const position: 'before' | 'after' = e.clientX >= mid ? 'after' : 'before';
    if (this.dropTargetId !== tab.id || this.dropPosition !== position) {
      this.dropTargetId = tab.id;
      this.dropPosition = position;
    }
  }

  private handleDragLeave(e: DragEvent, tab: OpenDocTab) {
    const el = e.currentTarget as HTMLElement;
    const related = e.relatedTarget as Node | null;
    if (related && el.contains(related)) return;
    if (this.dropTargetId === tab.id) {
      this.dropTargetId = null;
    }
  }

  private handleDrop(e: DragEvent, tab: OpenDocTab) {
    if (!this.isTabDrag(e)) return;
    e.preventDefault();
    e.stopPropagation();
    const fromId =
      this.draggingTabId ||
      e.dataTransfer?.getData(TAB_DRAG_MIME) ||
      e.dataTransfer?.getData('text/plain') ||
      '';
    const position = this.dropPosition;
    this.clearDragState();
    if (fromId && fromId !== tab.id) {
      this.emitReorder({ fromId, toId: tab.id, position });
    }
  }

  private clearDragState() {
    this.draggingTabId = null;
    this.dropTargetId = null;
    this.dropPosition = 'before';
  }

  protected updated() {
    if (this.menuItems) {
      const template = html`
        <div class="ctx-menu" style="${this.menuStyle}">
          <app-menu .items="${this.menuItems}" @select="${this.handleMenuSelect}"></app-menu>
        </div>
      `;
      if (!this.menuPortal) {
        this.menuPortal = portalManager.mountTemplate({
          kind: 'popup',
          styles,
          template,
          host: this,
          closeOnBackdrop: true,
          onClose: () => {
            this.closeContextMenu();
          },
        });
      } else {
        this.menuPortal.update(template);
      }
    } else if (this.menuPortal) {
      this.menuPortal.close();
      this.menuPortal = null;
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.closeContextMenu();
  }

  render() {
    if (!this.tabs || this.tabs.length === 0) return nothing;
    const v = getTranslation(this.lang).viewer;
    const fc = getTranslation(this.lang).fileCompare;
    return html`
      <div class="tabs-strip" role="tablist" aria-label="${v.tabsAriaLabel}">
        ${this.tabs.map((tab, index) => {
          const active = tab.id === this.activeId;
          const isPreview = Boolean(tab.preview);
          const isCompareSelected = Boolean(
            this.hasCompareSelected && this.compareSelectedId === tab.id,
          );
          const isDragging = this.draggingTabId === tab.id;
          const isDropBefore = this.dropTargetId === tab.id && this.dropPosition === 'before' && !isDragging;
          const isDropAfter = this.dropTargetId === tab.id && this.dropPosition === 'after' && !isDragging;
          const titleParts = [libraryDocLocationLabel(tab.path, this.libraries)];
          if (isPreview) titleParts.push(v.tabPreviewHint);
          if (isCompareSelected) titleParts.push(fc.selectedForCompareHint);
          const tabTitle = titleParts.join(' — ');
          const classes = [
            'tab-item',
            active ? 'is-active' : '',
            isPreview ? 'is-preview' : '',
            isCompareSelected ? 'is-compare-selected' : '',
            isDragging ? 'is-dragging' : '',
            isDropBefore ? 'is-drop-before' : '',
            isDropAfter ? 'is-drop-after' : '',
          ]
            .filter(Boolean)
            .join(' ');
          return html`
            <div
              role="tab"
              draggable="true"
              tabindex="${active ? 0 : -1}"
              aria-selected="${active ? 'true' : 'false'}"
              data-compare-selected="${isCompareSelected ? 'true' : nothing}"
              class="${classes}"
              title="${tabTitle}"
              @click="${() => this.emitSelect(tab.id)}"
              @dblclick="${() => this.emitPin(tab.id)}"
              @auxclick="${(e: MouseEvent) => this.handleAuxClick(e, tab.id)}"
              @contextmenu="${(e: MouseEvent) => this.openContextMenu(e, tab, index)}"
              @dragstart="${(e: DragEvent) => this.handleDragStart(e, tab)}"
              @dragover="${(e: DragEvent) => this.handleDragOver(e, tab)}"
              @dragleave="${(e: DragEvent) => this.handleDragLeave(e, tab)}"
              @drop="${(e: DragEvent) => this.handleDrop(e, tab)}"
              @dragend="${() => this.clearDragState()}"
              @keydown="${(e: KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  this.emitSelect(tab.id);
                }
              }}"
            >
              <span class="tab-icon" aria-hidden="true">
                ${tab.kind === 'chapter' ? iconFileText(13) : iconFile(13)}
              </span>
              ${tab.dirty
                ? html`<span class="dirty-dot" title="${v.tabUnsavedTitle}" aria-label="${v.tabUnsavedLabel}"></span>`
                : nothing}
              <span class="tab-label">${tab.label}</span>
              ${isCompareSelected
                ? html`
                    <button
                      type="button"
                      class="compare-mark"
                      title="${fc.clearCompareHint}"
                      aria-label="${fc.clearCompareHint}"
                      @click="${(e: MouseEvent) => {
                        e.stopPropagation();
                        this.dispatchEvent(
                          new CustomEvent('tab-compare-clear', {
                            bubbles: true,
                            composed: true,
                          }),
                        );
                      }}"
                      @keydown="${(e: KeyboardEvent) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          this.dispatchEvent(
                            new CustomEvent('tab-compare-clear', {
                              bubbles: true,
                              composed: true,
                            }),
                          );
                        }
                      }}"
                    >
                      <span class="mark-compare">${iconGitCompare(12)}</span>
                      <span class="mark-clear">${iconX(12)}</span>
                    </button>
                  `
                : nothing}
              <button
                type="button"
                class="close-btn"
                title="${v.tabCloseTitle}"
                aria-label="${v.tabClose} ${tab.label}"
                @click="${(e: MouseEvent) => {
                  e.stopPropagation();
                  this.emitClose(tab.id);
                }}"
              >
                ${iconX(12)}
              </button>
            </div>
          `;
        })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-tabs-bar': ViewerTabsBar;
  }
}
