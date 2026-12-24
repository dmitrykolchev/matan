import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { SupportedLang } from '../../../types';
import { getTranslation } from '../../../i18n';
import resetStyles from '../../../styles/reset.css';
import {
  iconBookOpen,
  iconCommand,
  iconFilePlus,
  iconFileText,
  iconFolderOpen,
} from '../../common/icons';
import styles from './viewer-empty-workspace.css';

export type EmptyWorkspaceRecentKind = 'file' | 'chapter' | 'library';

export interface EmptyWorkspaceRecentItem {
  id: string;
  label: string;
  subtitle?: string;
  path: string;
  kind: EmptyWorkspaceRecentKind;
}

@customElement('viewer-empty-workspace')
export class ViewerEmptyWorkspace extends LitElement {
  static styles = [resetStyles, styles];

  @property({ type: String }) lang: SupportedLang = 'ru';
  @property({ attribute: false }) recentItems: EmptyWorkspaceRecentItem[] = [];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(
      new CustomEvent(name, {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private renderRecentIcon(kind: EmptyWorkspaceRecentKind) {
    if (kind === 'chapter') return iconBookOpen(16);
    if (kind === 'library') return iconFolderOpen(16);
    return iconFileText(16);
  }

  private kindLabel(kind: EmptyWorkspaceRecentKind, v: ReturnType<typeof getTranslation>['viewer']) {
    if (kind === 'chapter') return v.emptyWorkspaceKindChapter;
    if (kind === 'library') return v.emptyWorkspaceKindLibrary;
    return v.emptyWorkspaceKindFile;
  }

  render() {
    const v = getTranslation(this.lang).viewer;
    const items = this.recentItems ?? [];
    return html`
      <div class="empty-stage" role="region" aria-label="${v.emptyWorkspaceTitle}">
        <header class="empty-hero">
          <div class="empty-mark" aria-hidden="true">${iconBookOpen(24)}</div>
          <h2 class="empty-title">${v.emptyWorkspaceTitle}</h2>
          <p class="empty-subtitle">${v.emptyWorkspaceSubtitle}</p>
        </header>

        <div class="actions-grid">
          <button
            type="button"
            class="action-card is-primary"
            data-action="open-file"
            @click="${() => this.emit('open-file')}"
          >
            <span class="action-head">
              <span class="action-icon" aria-hidden="true">${iconFolderOpen(18)}</span>
              <kbd>Ctrl+O</kbd>
            </span>
            <span class="action-title">${v.emptyWorkspaceOpen}</span>
            <span class="action-desc">${v.emptyWorkspaceOpenHint}</span>
          </button>

          <button
            type="button"
            class="action-card"
            data-action="new-file"
            @click="${() => this.emit('new-file')}"
          >
            <span class="action-head">
              <span class="action-icon" aria-hidden="true">${iconFilePlus(18)}</span>
            </span>
            <span class="action-title">${v.emptyWorkspaceNew}</span>
            <span class="action-desc">${v.emptyWorkspaceNewHint}</span>
          </button>

          <button
            type="button"
            class="action-card"
            data-action="open-palette"
            @click="${() => this.emit('open-command-palette')}"
          >
            <span class="action-head">
              <span class="action-icon" aria-hidden="true">${iconCommand(18)}</span>
              <kbd>Ctrl+K</kbd>
            </span>
            <span class="action-title">${v.emptyWorkspacePalette}</span>
            <span class="action-desc">${v.emptyWorkspacePaletteHint}</span>
          </button>
        </div>

        <section class="recent-section" aria-label="${v.emptyWorkspaceRecent}">
          <h3 class="section-title">${v.emptyWorkspaceRecent}</h3>
          ${items.length > 0
            ? html`
                <div class="recent-list" role="list">
                  ${items.map((item) => {
                    const kindText = this.kindLabel(item.kind, v);
                    const metaText = item.subtitle ? `${kindText} · ${item.subtitle}` : kindText;
                    return html`
                      <button
                        type="button"
                        role="listitem"
                        class="recent-row"
                        title="${item.path}"
                        @click="${() => this.emit('open-recent', { item })}"
                      >
                        <span class="recent-main">
                          <span class="recent-icon" aria-hidden="true">${this.renderRecentIcon(item.kind)}</span>
                          <span class="recent-name">${item.label}</span>
                        </span>
                        <span class="recent-meta">${metaText}</span>
                      </button>
                    `;
                  })}
                </div>
              `
            : html`<p class="recent-empty">${v.emptyWorkspaceNoRecent}</p>`}
        </section>

        <footer class="shortcuts-bar" aria-label="${v.emptyWorkspaceShortcutsHint}">
          <span class="shortcut-item">
            <kbd>Ctrl+O</kbd>
            <span>${v.emptyWorkspaceShortcutOpen}</span>
          </span>
          <span class="shortcut-item">
            <kbd>Ctrl+K</kbd>
            <span>${v.emptyWorkspaceShortcutPalette}</span>
          </span>
          <span class="shortcut-item">
            <kbd>Ctrl+W</kbd>
            <span>${v.emptyWorkspaceShortcutClose}</span>
          </span>
        </footer>
        ${nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-empty-workspace': ViewerEmptyWorkspace;
  }
}
