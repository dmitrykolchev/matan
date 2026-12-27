import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import { store } from '../../state/store';
import type { ConverterConfigState } from '../../domain/converters';
import type { PandocStatus } from '../../domain/pandoc';
import type { SupportedLang, ThemeMode } from '../../types';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import './viewer-settings-panel';
import styles from './viewer-settings-modal.css';

// the settings modal wrapper: the settings panel plus the update row below it
// (GitHub is asked for the latest release at startup, at most once a day; the
// row is hidden in Web Library mode). A thin wrapper: the panel keeps its own
// state and events, the wrapper forwards them; the shell keeps the save/check
// handlers. No baseStyles: the app-modal portal copies this component's styles,
// and the base :host geometry would squeeze the shell column (see
// viewer-meta-modal.css).
@customElement('viewer-settings-modal')
export class ViewerSettingsModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() booksDir = '';
  @property({ type: Boolean }) webLibrary = false;
  @property() appVersion = '';
  @property({ type: Number }) updateCheckedAt = 0;
  @property() updateState: 'idle' | 'latest' | 'new' | 'fail' = 'idle';
  @property() latestVersion = '';
  @property({ type: Number }) demoUpdatesCount = 0;
  // the converter config of the open project file (per-file state); null keeps
  // the panel's global config
  @property({ attribute: false }) converterConfig: ConverterConfigState | null = null;
  @property({ attribute: false }) pandocStatus: PandocStatus | null = null;
  @property({ type: Boolean }) pandocBusy = false;
  @state() private resetConfirmOpen = false;
  @state() private themeResetTarget: ThemeMode | null = null;

  static styles = styles;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private closeSettings() {
    this.resetConfirmOpen = false;
    this.themeResetTarget = null;
    this.emit('settings-close');
  }

  private requestResetDefaults() {
    this.resetConfirmOpen = true;
  }

  private cancelResetDefaults() {
    this.resetConfirmOpen = false;
  }

  private confirmResetDefaults() {
    store.resetCustomization();
    this.resetConfirmOpen = false;
  }

  private requestThemeReset(theme: ThemeMode) {
    this.themeResetTarget = theme;
  }

  private cancelThemeReset() {
    this.themeResetTarget = null;
  }

  private confirmThemeReset() {
    const theme = this.themeResetTarget;
    if (!theme) return;
    store.resetThemeBaseColors(theme);
    this.themeResetTarget = null;
  }

  public scrollToAiSection() {
    void this.updateComplete.then(() => {
      const panel = this.querySelector('viewer-settings-panel') as { scrollToAiSection?: () => void } | null;
      const srPanel = this.shadowRoot?.querySelector('viewer-settings-panel') as { scrollToAiSection?: () => void } | null;
      (panel ?? srPanel)?.scrollToAiSection?.();
    });
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.settings.title}"
        size="xl"
        @close="${() => this.closeSettings()}"
      >
        <viewer-settings-panel
          .booksDir="${this.booksDir}"
          .webLibrary="${this.webLibrary}"
          .converterConfig="${this.converterConfig}"
          .pandocStatus="${this.pandocStatus}"
          .pandocBusy="${this.pandocBusy}"
          @save-books-dir="${(e: CustomEvent<{ value: string }>) => this.emit('settings-save-dir', e.detail)}"
          @choose-books-dir="${() => this.emit('settings-choose-dir')}"
          @reset-theme-colors-request="${(e: CustomEvent<{ theme: ThemeMode }>) => this.requestThemeReset(e.detail.theme)}"
          @editor-options-open="${() => this.emit('settings-editor-options')}"
          @open-storybook="${() => this.emit('open-storybook')}"
          @pandoc-install="${() => this.emit('pandoc-install')}"
          @pandoc-remove="${() => this.emit('pandoc-remove')}"
          @pandoc-import="${() => this.emit('pandoc-import')}"
          @pandoc-export="${() => this.emit('pandoc-export')}"
        >
          ${this.webLibrary
            ? ''
            : html`
                <div slot="general-extra" class="updates-row">
                  <div class="updates-info">
                    <div class="updates-title">${t.library.updatesTitle}</div>
                    <div class="updates-current">
                      ${t.library.updatesCurrent.replace('{v}', this.appVersion)}
                    </div>
                    <div class="updates-last">
                      ${t.library.updatesLast.replace(
                        '{d}',
                        this.updateCheckedAt
                          ? new Date(this.updateCheckedAt).toLocaleDateString(
                              this.lang === 'ru' ? 'ru-RU' : 'en-GB'
                            )
                          : '—',
                      )}
                    </div>
                    ${this.updateState === 'new'
                      ? html`<div class="updates-new">${t.library.updatesNew.replace('{v}', this.latestVersion)}</div>`
                      : ''}
                    ${this.updateState === 'latest'
                      ? html`<div class="updates-latest">${t.library.updatesLatest}</div>`
                      : ''}
                    ${this.updateState === 'fail'
                      ? html`<div class="updates-fail">${t.library.updateCheckFail}</div>`
                      : ''}
                  </div>
                  <app-button
                    size="sm"
                    variant="secondary"
                    @click="${() => this.emit('settings-check-update')}"
                  >
                    ${t.library.updatesCheck}
                  </app-button>
                </div>
                <div slot="library-extra" class="updates-row">
                  <div class="updates-info">
                    <div class="updates-title">${t.library.demoUpdatesSettingsTitle}</div>
                    <div class="updates-current">${t.library.demoUpdatesSettingsDesc}</div>
                    ${this.demoUpdatesCount > 0
                      ? html`<div class="updates-new">${t.library.demoUpdatesText.replace('{n}', String(this.demoUpdatesCount))}</div>`
                      : ''}
                  </div>
                  <app-button
                    size="sm"
                    variant="${this.demoUpdatesCount > 0 ? 'primary' : 'secondary'}"
                    @click="${() => this.emit('settings-update-books')}"
                  >
                    ${t.library.demoUpdatesSettingsAction}
                  </app-button>
                </div>
              `}
        </viewer-settings-panel>
        <div slot="footer" class="modal-footer-bar">
          <app-button
            size="sm"
            variant="outline"
            @click="${() => this.requestResetDefaults()}"
          >
            ${t.settings.resetDefaults}
          </app-button>
          <app-button
            size="sm"
            variant="primary"
            @click="${() => this.closeSettings()}"
          >
            ${t.common.close}
          </app-button>
        </div>
      </app-modal>
      <app-modal
        class="settings-reset-confirm-modal"
        .open="${this.resetConfirmOpen}"
        .caption="${t.settings.resetDefaults}"
        size="sm"
        hideclose
        @close="${() => this.cancelResetDefaults()}"
      >
        <p class="settings-reset-confirm-text">${t.settings.resetDefaultsConfirm}</p>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => this.cancelResetDefaults()}"
        >
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="danger"
          @click="${() => this.confirmResetDefaults()}"
        >
          ${t.settings.resetDefaults}
        </app-button>
      </app-modal>
      <app-modal
        class="settings-theme-reset-confirm-modal"
        .open="${this.themeResetTarget !== null}"
        .caption="${t.settings.resetThemeColors}"
        size="sm"
        hideclose
        @close="${() => this.cancelThemeReset()}"
      >
        <p class="settings-reset-confirm-text">${t.settings.resetThemeColorsConfirm}</p>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => this.cancelThemeReset()}"
        >
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="danger"
          @click="${() => this.confirmThemeReset()}"
        >
          ${t.settings.resetThemeColors}
        </app-button>
      </app-modal>
    `;
  }
}
