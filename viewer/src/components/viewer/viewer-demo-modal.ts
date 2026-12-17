import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { DemoBookCandidate } from '../../domain/demo-books';
import { iconAlertTriangle, iconRefreshCw } from '../common/icons';
import '../common/app-button/app-button';
import '../common/app-checkbox/app-checkbox';
import '../common/app-modal/app-modal';
import '../common/app-progress-bar/app-progress-bar';
import styles from './viewer-demo-modal.css';

// Starter / demo books modal: supports both the first-launch prompt (import all
// starter books from dmitrykolchev/matan/examples) and the selective update
// manager (diff installed books against repository versions, pick individual books
// to install, update, or reinstall). The app-modal portal copies this
// component's styles; no baseStyles so portal geometry stays clean.
@customElement('viewer-demo-modal')
export class ViewerDemoModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() mode: 'first-launch' | 'manage' = 'first-launch';
  @property({ type: Boolean }) checking = false;
  @property({ type: Boolean }) busy = false;
  @property({ type: Number }) done = 0;
  @property({ type: Number }) total = 0;
  @property() status = '';
  @property() kind: 'info' | 'ok' | 'error' = 'info';
  @property({ attribute: false }) candidates: DemoBookCandidate[] = [];
  @property({ attribute: false }) selected: string[] = [];
  @property({ type: Boolean }) openBookDirty = false;

  static styles = styles;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private renderVersionMeta(c: DemoBookCandidate, t: ReturnType<typeof getTranslation>): string {
    const parts: string[] = [];
    if (c.status === 'update') {
      const fromVer = c.installedVersion || c.installedUpdated;
      const toVer = c.meta.version || c.meta.updated;
      if (fromVer && toVer && fromVer !== toVer) {
        parts.push(`${fromVer} → ${toVer}`);
      } else if (toVer) {
        parts.push(toVer);
      }
    } else if (c.status === 'current') {
      const ver = c.installedVersion || c.meta.version || c.installedUpdated || c.meta.updated;
      if (ver) parts.push(t.library.demoInstalledVer.replace('{v}', ver));
    } else {
      const ver = c.meta.version || c.meta.updated;
      if (ver) parts.push(ver);
    }
    if (c.chaptersCount > 0) {
      parts.push(t.library.chapters.replace('{n}', String(c.chaptersCount)));
    }
    return parts.join(' · ');
  }

  private renderLeadText(t: ReturnType<typeof getTranslation>, updatesCount: number): string {
    if (this.mode === 'first-launch' && this.candidates.length === 0) {
      return t.library.demoText;
    }
    if (this.checking) {
      return t.library.demoChecking;
    }
    if (updatesCount > 0) {
      return t.library.demoUpdatesText.replace('{n}', String(updatesCount));
    }
    if (this.candidates.some((c) => c.status !== 'new')) {
      return t.library.demoAllCurrentText;
    }
    return t.library.demoManageText;
  }

  render() {
    const t = getTranslation(this.lang);
    const lib = t.library;
    const selectedSet = new Set(this.selected.map((s) => s.toLowerCase()));
    const selectedCount = this.candidates.filter((c) => selectedSet.has(c.name.toLowerCase())).length;
    const updatesCount = this.candidates.filter((c) => c.status === 'update').length;
    const hasUpdateSelected = this.candidates.some(
      (c) => selectedSet.has(c.name.toLowerCase()) && c.status === 'update'
    );
    const showDirtyWarn =
      this.openBookDirty &&
      this.candidates.some(
        (c) => c.isCurrentOpen && selectedSet.has(c.name.toLowerCase())
      );

    const caption = this.mode === 'manage' ? lib.demoManageTitle : lib.demoTitle;
    const primaryLabel =
      this.candidates.length > 0
        ? (hasUpdateSelected ? lib.demoUpdateBtn : lib.demoInstallSelectedBtn).replace(
            '{n}',
            String(selectedCount)
          )
        : lib.demoDownload;
    const primaryDisabled =
      this.busy || this.checking || (this.candidates.length > 0 && selectedCount === 0);

    return html`
      <app-modal
        .open="${this.open}"
        .caption="${caption}"
        size="${this.candidates.length > 0 || this.mode === 'manage' ? 'lg' : 'md'}"
        @close="${() => this.emit('demo-later')}"
      >
        <div class="demo-body">
          <p class="demo-text">${this.renderLeadText(t, updatesCount)}</p>

          ${this.checking
            ? html`<div class="demo-checking-bar" role="progressbar" aria-busy="true"><span class="demo-checking-fill"></span></div>`
            : nothing}

          ${!this.checking && this.candidates.length > 0
            ? html`
                <div class="demo-toolbar">
                  <div class="demo-toolbar-actions">
                    ${updatesCount > 0 && updatesCount < this.candidates.length
                      ? html`
                          <app-button
                            size="xs"
                            variant="ghost"
                            ?disabled="${this.busy}"
                            @click="${() => this.emit('demo-select-preset', { preset: 'updates' })}"
                          >
                            ${lib.demoSelectUpdates}
                          </app-button>
                        `
                      : nothing}
                    <app-button
                      size="xs"
                      variant="ghost"
                      ?disabled="${this.busy}"
                      @click="${() => this.emit('demo-select-preset', { preset: 'all' })}"
                    >
                      ${lib.demoSelectAll}
                    </app-button>
                  </div>
                  ${this.mode === 'manage'
                    ? html`
                        <app-button
                          size="xs"
                          variant="ghost"
                          ?disabled="${this.busy}"
                          @click="${() => this.emit('demo-recheck')}"
                        >
                          <span slot="start">${iconRefreshCw(13)}</span>
                          <span>${lib.demoRefreshCheck}</span>
                        </app-button>
                      `
                    : nothing}
                </div>

                <div class="demo-list" role="list">
                  ${this.candidates.map((c) => {
                    const checked = selectedSet.has(c.name.toLowerCase());
                    const badgeLabel =
                      c.status === 'update'
                        ? lib.demoStatusUpdate
                        : c.status === 'new'
                          ? lib.demoStatusNew
                          : lib.demoStatusCurrent;
                    return html`
                      <div
                        class="demo-item is-${c.status} ${checked ? 'is-selected' : ''}"
                        role="listitem"
                        @click="${(e: Event) => {
                          if (this.busy) return;
                          const target = e.target as HTMLElement | null;
                          if (target?.closest('app-checkbox')) return;
                          this.emit('demo-toggle', { name: c.name, checked: !checked });
                        }}"
                      >
                        <app-checkbox
                          .checked="${checked}"
                          ?disabled="${this.busy}"
                          @change="${(e: CustomEvent<{ checked: boolean }>) =>
                            this.emit('demo-toggle', { name: c.name, checked: e.detail.checked })}"
                        ></app-checkbox>
                        <div class="demo-item-info">
                          <div class="demo-item-title-row">
                            <span class="demo-item-title">${c.title || c.name}</span>
                            ${c.isCurrentOpen && this.openBookDirty
                              ? html`<span class="demo-item-warn" title="${lib.demoOpenDirtyWarn}">
                                  ${iconAlertTriangle(13)}
                                </span>`
                              : nothing}
                          </div>
                          <div class="demo-item-meta">
                            <span class="demo-item-folder">${c.name}</span>
                            ${this.renderVersionMeta(c, t)
                              ? html`<span class="demo-item-sep">·</span><span>${this.renderVersionMeta(c, t)}</span>`
                              : nothing}
                          </div>
                        </div>
                        <span class="demo-badge is-${c.status}">${badgeLabel}</span>
                      </div>
                    `;
                  })}
                </div>
              `
            : nothing}

          ${showDirtyWarn
            ? html`<p class="demo-status error">${lib.demoOpenDirtyWarn}</p>`
            : nothing}

          ${this.busy
            ? html`<app-progress-bar
                size="sm"
                show-label
                .value="${this.total > 0 ? Math.round((this.done / this.total) * 100) : 0}"
              ></app-progress-bar>`
            : nothing}

          ${this.status
            ? html`<p class="demo-status ${this.kind}">${this.status}</p>`
            : nothing}
        </div>

        ${this.mode === 'manage' && !this.checking && this.candidates.length === 0
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="secondary"
                ?disabled="${this.busy}"
                @click="${() => this.emit('demo-recheck')}"
              >
                <span slot="start">${iconRefreshCw(14)}</span>
                <span>${lib.demoRefreshCheck}</span>
              </app-button>
            `
          : nothing}

        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('demo-later')}">
          ${this.mode === 'manage' ? lib.demoClose : lib.demoLater}
        </app-button>

        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${primaryDisabled}"
          @click="${() => this.emit('demo-download')}"
        >
          ${primaryLabel}
        </app-button>
      </app-modal>
    `;
  }
}
