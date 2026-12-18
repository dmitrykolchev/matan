import { LitElement, html, css } from 'lit';
import { createRef, ref } from 'lit/directives/ref.js';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import { isTauri } from '../../domain/api';
import { parseEditorOptionsText, monacoOptionsSchema } from '../../domain/monaco-options';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import { loadMonaco, type CodeEditorChangeDetail } from '../common/app-code-editor/app-code-editor';

// the advanced Monaco options editor: one JSON-with-comments file edited in the
// built-in editor (JSON schema gives autocomplete and hover docs inside it).
// Save parses, sanitizes through the whitelist and applies live; the shell
// persists the raw text (a file next to settings.json on Tauri, localStorage
// in the browser). Web builds also get download/upload for moving the config
// between browsers; Tauri gets a reveal-in-folder button.
@customElement('viewer-editor-options-modal')
export class ViewerEditorOptionsModal extends LitElement {
  @property({ type: Boolean }) open = false;
  @property() lang: SupportedLang = 'en';
  @property({ type: String }) text = '';

  @state() private draft = '';
  @state() private errors: string[] = [];
  @state() private applied = false;

  private uploadRef = createRef<HTMLInputElement>();

  static styles = css`
    .eo-hint {
      margin: 0 0 0.7rem;
      font-size: 0.8rem;
      color: var(--text-muted, #94a3b8);
    }
    .eo-editor {
      display: block;
      --code-editor-height: 56vh;
    }
    .eo-errors {
      margin: 0.7rem 0 0;
      padding: 0.55rem 0.75rem;
      border: 1px solid var(--color-danger, #ef4444);
      border-radius: var(--radius-md, 8px);
      font-size: 0.8rem;
      color: var(--color-danger, #ef4444);
      list-style: none;
    }
    .eo-errors li + li {
      margin-top: 0.25rem;
    }
    .eo-applied {
      margin: 0.7rem 0 0;
      font-size: 0.8rem;
      color: var(--color-success, #10b981);
    }
    .eo-actions {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      align-items: center;
    }
    .eo-spacer {
      flex: 1;
    }
    .eo-upload {
      display: none;
    }
  `;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private onWindowKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.open) this.emit('options-close');
  };

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('keydown', this.onWindowKeydown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.onWindowKeydown);
  }

  protected firstUpdated() {
    // JSON schema for completion and diagnostics inside the options editor;
    // monaco.languages.json is typed deprecated in the public d.ts but the
    // jsonDefaults service is the live one the worker reads (the json worker is
    // already registered by app-code-editor)
    void loadMonaco().then((monaco) => {
      // monaco 0.57 keeps the JSON language service defaults on the top-level
      // `json` namespace (older builds had languages.json); read whichever exists
      const jsonNs =
        (monaco as unknown as {
          json?: { jsonDefaults: { setDiagnosticsOptions(o: Record<string, unknown>): void } };
        }).json ??
        (monaco.languages as unknown as {
          json?: { jsonDefaults: { setDiagnosticsOptions(o: Record<string, unknown>): void } };
        }).json;
      const jsonDefaults = jsonNs?.jsonDefaults;
      if (!jsonDefaults) return;
      jsonDefaults.setDiagnosticsOptions({
        validate: true,
        allowComments: true,
        schemas: [
          {
            uri: 'inmemory://matan/editor-options',
            fileMatch: ['*'],
            schema: monacoOptionsSchema(this.lang === 'ru' ? 'ru' : 'en'),
          },
        ],
      });
    });
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if ((changed.has('text') && this.open) || changed.has('open')) {
      if (this.open) {
        this.draft = this.text;
        this.errors = [];
        this.applied = false;
      }
    }
  }

  private handleSave() {
    const result = parseEditorOptionsText(this.draft, this.lang === 'ru' ? 'ru' : 'en');
    if (result.errors.length > 0) {
      this.errors = result.errors;
      this.applied = false;
      return;
    }
    this.errors = [];
    this.applied = true;
    this.emit('options-apply', { text: this.draft, options: result.options });
    this.emit('options-close');
  }

  private handleDownload() {
    const blob = new Blob([this.draft], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'editor-options.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  private handleUploadPick() {
    this.uploadRef.value?.click();
  }

  private handleUploadFile(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.draft = String(reader.result ?? '');
      this.errors = [];
    };
    reader.readAsText(file);
    input.value = '';
  }

  render() {
    const t = getTranslation(this.lang);
    const eo = t.viewer.editorOptions;
    const tauri = isTauri();
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${eo.title}"
        size="xl"
        @close="${() => this.emit('options-close')}"
      >
        <p class="eo-hint">${eo.hint} ${tauri ? eo.hintFile : eo.hintStorage}</p>
        <app-code-editor
          class="eo-editor"
          .value="${this.draft}"
          language="json"
          line-numbers="on"
          word-wrap="off"
          folding="off"
          font-size="13"
          @change="${(e: CustomEvent<CodeEditorChangeDetail>) => {
            this.draft = e.detail.value;
          }}"
        ></app-code-editor>
        <input
          ${ref(this.uploadRef)}
          class="eo-upload"
          type="file"
          accept=".json,.jsonc,.txt"
          @change="${(e: Event) => this.handleUploadFile(e)}"
        />
        ${this.errors.length > 0
          ? html`<ul class="eo-errors">${this.errors.map((err) => html`<li>${err}</li>`)}</ul>`
          : ''}
        ${this.applied ? html`<p class="eo-applied">${eo.applied}</p>` : ''}
        <div slot="footer" class="eo-actions">
          ${tauri
            ? ''
            : html`
                <app-button size="sm" variant="outline" @click="${() => this.handleDownload()}">
                  ${eo.download}
                </app-button>
                <app-button size="sm" variant="outline" @click="${() => this.handleUploadPick()}">
                  ${eo.upload}
                </app-button>
              `}
          ${tauri
            ? html`<app-button size="sm" variant="outline" @click="${() => this.emit('options-reveal')}">
                ${eo.reveal}
              </app-button>`
            : ''}
          <span class="eo-spacer"></span>
          <app-button size="sm" variant="secondary" @click="${() => this.emit('options-close')}">
            ${eo.cancel}
          </app-button>
          <app-button size="sm" variant="primary" @click="${() => this.handleSave()}">${eo.save}</app-button>
        </div>
      </app-modal>
    `;
  }
}