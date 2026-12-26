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
  @property({ type: Boolean }) webLibrary = false;
  @property({ type: Boolean }) cloning = false;
  @property({ attribute: false }) editing: FileLibrary | null = null;
  @property() errorText = '';

  @state() private mode: 'local' | 'clone' = 'local';
  @state() private name = '';
  @state() private path = '';
  @state() private cloneUrl = '';
  @state() private cloneBranch = '';

  static styles = styles;

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('open') && this.open) {
      this.mode = 'local';
      this.name = this.editing?.name ?? '';
      this.path = this.editing?.path ?? '';
      this.cloneUrl = '';
      this.cloneBranch = '';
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
    if (this.cloning) return;
    const path = this.path.trim();
    if (this.mode === 'clone' && !this.editing) {
      const url = this.cloneUrl.trim();
      if (!url || !path) return;
      this.emit('lib-dialog-clone', {
        url,
        targetDir: path,
        name: this.name.trim(),
        branch: this.cloneBranch.trim(),
      });
      return;
    }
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
    const git = t.libraryGit;
    const isEdit = Boolean(this.editing);
    const isClone = !isEdit && !this.webLibrary && this.mode === 'clone';
    const canSubmit = isClone
      ? Boolean(this.cloneUrl.trim() && this.path.trim()) && !this.cloning
      : Boolean(this.path.trim());

    return html`
      <app-modal
        .open="${this.open}"
        .caption="${isEdit ? lib.editDialogTitle : lib.addDialogTitle}"
        size="md"
        @close="${() => this.emit('lib-dialog-close')}"
      >
        <form class="lib-dialog-body" @submit="${this.handleSubmit}">
          ${!isEdit && !this.webLibrary
            ? html`
                <div class="lib-mode-switch" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${this.mode === 'local' ? 'true' : 'false'}"
                    class="lib-mode-btn ${this.mode === 'local' ? 'is-active' : ''}"
                    ?disabled="${this.cloning}"
                    @click="${() => {
                      this.mode = 'local';
                    }}"
                  >${git.modeLocal}</button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${this.mode === 'clone' ? 'true' : 'false'}"
                    class="lib-mode-btn ${this.mode === 'clone' ? 'is-active' : ''}"
                    ?disabled="${this.cloning}"
                    @click="${() => {
                      this.mode = 'clone';
                    }}"
                  >${git.modeClone}</button>
                </div>
              `
            : nothing}

          ${isClone
            ? html`
                <div class="lib-field">
                  <label class="lib-label">${git.cloneUrlLabel}</label>
                  <app-input
                    .value="${this.cloneUrl}"
                    placeholder="${git.cloneUrlPlaceholder}"
                    ?disabled="${this.cloning}"
                    @change="${(e: CustomEvent<InputChangeDetail>) => {
                      this.cloneUrl = e.detail.value;
                    }}"
                    @input="${(e: Event) => {
                      const el = e.target as HTMLInputElement;
                      if (typeof el.value === 'string') this.cloneUrl = el.value;
                    }}"
                  ></app-input>
                </div>
                <div class="lib-field">
                  <label class="lib-label">${git.cloneBranchLabel}</label>
                  <app-input
                    .value="${this.cloneBranch}"
                    placeholder="${git.cloneBranchPlaceholder}"
                    ?disabled="${this.cloning}"
                    @change="${(e: CustomEvent<InputChangeDetail>) => {
                      this.cloneBranch = e.detail.value;
                    }}"
                    @input="${(e: Event) => {
                      const el = e.target as HTMLInputElement;
                      if (typeof el.value === 'string') this.cloneBranch = el.value;
                    }}"
                  ></app-input>
                </div>
              `
            : nothing}

          <div class="lib-field">
            <label class="lib-label">${lib.nameLabel}</label>
            <app-input
              .value="${this.name}"
              placeholder="${lib.namePlaceholder}"
              ?disabled="${this.cloning}"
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
            <label class="lib-label">${isClone ? git.cloneTargetLabel : lib.pathLabel}</label>
            <div class="lib-path-row">
              <app-input
                .value="${this.path}"
                placeholder="${isClone ? git.cloneTargetPlaceholder : lib.pathPlaceholder}"
                ?disabled="${this.cloning}"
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
                      ?disabled="${this.cloning}"
                      @click="${() => this.emit('lib-dialog-browse')}"
                    >${lib.browseAction}</app-button>
                  `
                : nothing}
            </div>
            <span class="lib-hint">${isClone ? git.cloneHint : lib.pathHint}</span>
          </div>

          <div class="lib-error-slot" role="status" aria-live="polite">
            <span class="lib-error ${this.errorText ? 'is-visible' : ''}" title="${this.errorText || ''}">
              ${this.errorText || '\u00A0'}
            </span>
          </div>
        </form>

        <div slot="footer" class="lib-dialog-footer">
          <app-button
            size="sm"
            variant="ghost"
            ?disabled="${this.cloning}"
            @click="${() => this.emit('lib-dialog-close')}"
          >${t.viewer.cancel}</app-button>
          <app-button
            class="lib-submit-btn"
            size="sm"
            variant="primary"
            ?disabled="${!canSubmit}"
            @click="${() => this.handleSubmit()}"
          >${isEdit ? t.viewer.save : isClone ? (this.cloning ? git.cloning : git.cloneAction) : lib.addAction}</app-button>
        </div>
      </app-modal>
    `;
  }
}
