import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { isTauri } from '../../../domain/api';
import type { FileLibrary } from '../../../domain/libraries';
import type { InputChangeDetail } from '../../common/app-input/app-input';
import '../../common/app-modal/app-modal';
import '../../common/app-input/app-input';
import '../../common/app-button/app-button';
import styles from './viewer-library-dialog.css';

@customElement('viewer-library-dialog')
export class ViewerLibraryDialog extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property({ type: Boolean }) open = false;
  @property({ attribute: false }) editing: FileLibrary | null = null;
  @property() errorText = '';

  @state() private name = '';
  @state() private path = '';

  static styles = styles;

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('open') && this.open) {
      this.name = this.editing?.name ?? '';
      this.path = this.editing?.path ?? '';
    }
  }

  public setPath(nextPath: string) {
    this.path = nextPath;
  }

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private handleSubmit(e?: Event) {
    e?.preventDefault();
    const path = this.path.trim();
    if (!path) return;
    this.emit('lib-dialog-save', {
      id: this.editing?.id ?? '',
      name: this.name.trim(),
      path,
    });
  }

  render() {
    const t = getTranslation(this.lang);
    const lib = t.libraries;
    const isEdit = Boolean(this.editing);

    return html`
      <app-modal
        .open="${this.open}"
        .caption="${isEdit ? lib.editDialogTitle : lib.addDialogTitle}"
        size="md"
        @close="${() => this.emit('lib-dialog-close')}"
      >
        <form class="lib-dialog-body" @submit="${this.handleSubmit}">
          <div class="lib-field">
            <label class="lib-label">${lib.nameLabel}</label>
            <app-input
              .value="${this.name}"
              placeholder="${lib.namePlaceholder}"
              @change="${(e: CustomEvent<InputChangeDetail>) => {
                this.name = e.detail.value;
              }}"
              @input="${(e: Event) => {
                const el = e.target as HTMLInputElement;
                if (typeof el.value === 'string') this.name = el.value;
              }}"
            ></app-input>
          </div>

          <div class="lib-field">
            <label class="lib-label">${lib.pathLabel}</label>
            <div class="lib-path-row">
              <app-input
                .value="${this.path}"
                placeholder="${lib.pathPlaceholder}"
                @change="${(e: CustomEvent<InputChangeDetail>) => {
                  this.path = e.detail.value;
                }}"
                @input="${(e: Event) => {
                  const el = e.target as HTMLInputElement;
                  if (typeof el.value === 'string') this.path = el.value;
                }}"
              ></app-input>
              ${isTauri()
                ? html`
                    <app-button
                      size="sm"
                      variant="secondary"
                      @click="${() => this.emit('lib-dialog-browse')}"
                    >${lib.browseAction}</app-button>
                  `
                : nothing}
            </div>
            <span class="lib-hint">${lib.pathHint}</span>
          </div>

          ${this.errorText ? html`<div class="lib-error">${this.errorText}</div>` : nothing}
        </form>

        <div slot="footer" class="lib-dialog-footer">
          <app-button
            size="sm"
            variant="ghost"
            @click="${() => this.emit('lib-dialog-close')}"
          >${t.viewer.cancel}</app-button>
          <app-button
            size="sm"
            variant="primary"
            ?disabled="${!this.path.trim()}"
            @click="${() => this.handleSubmit()}"
          >${isEdit ? t.viewer.save : lib.addAction}</app-button>
        </div>
      </app-modal>
    `;
  }
}
