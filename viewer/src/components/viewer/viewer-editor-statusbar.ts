import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { DocumentStats } from '../../domain/book-tools';
import type { EncodingOption } from '../../domain/file-encoding';
import { iconAlertTriangle, iconCheck } from '../common/icons';
import baseStyles from '../../styles/reset.css';
import styles from './viewer-editor-statusbar.css';

export interface FileEncodingChangeDetail {
  name: string;
}

// a diagnostics chip click: the shell reveals the line in Monaco and rotates the
// active issue when there is more than one
export interface EditorDiagClickDetail {
  line: number;
  activeIdx: number;
  count: number;
}

// the editor footer status bar: document stats and the LaTeX diagnostics chip.
// A dumb renderer over the shell state (props): the Monaco reveal and the issue
// rotation live in the shell. The host is display: contents so the statusbar
// stays a direct flex item of .editor-pane, exactly as in the shell.
@customElement('viewer-editor-statusbar')
export class ViewerEditorStatusbar extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ attribute: false }) stats: DocumentStats = {
    words: 0,
    readingMinutes: 0,
    formulas: 0,
    issues: [],
  };
  @property({ type: Number }) diagIndex = 0;
  // file-viewer metadata (size, converter summary, extension badge): the
  // converter bar is gone from text files, so the stats row carries it now
  @property({ attribute: false }) fileMeta: string[] = [];
  // text-content bands: image previews have no words/formulas/diagnostics, so
  // the shell hides both and keeps the metadata row only
  @property({ type: Boolean }) showStats = true;
  @property({ type: Boolean }) showDiag = true;
  // converter warnings/errors: the notice chip takes the diagnostics slot when
  // present (the binary preview's math diagnostics are meaningless)
  @property({ attribute: false }) notice: string[] = [];
  // reading-encoding button: the label is empty for documents whose bytes are
  // not decoded as text (image, binary) or in the web library — then hidden
  @property({ type: String }) fileEncodingLabel = '';
  @property({ attribute: false }) encodingOptions: EncodingOption[] = [];

  @state() private encodingOpen = false;

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    const stats = this.stats;
    const activeDiagIdx = stats.issues.length > 0 ? this.diagIndex % stats.issues.length : 0;
    const issue = stats.issues[activeDiagIdx];
    const issueMsg =
      issue?.kind === 'dollar'
        ? t.viewer.mathUnclosedDollar
        : issue?.kind === 'block'
          ? t.viewer.mathUnclosedBlock
          : t.viewer.mathUnmatchedBrace;
    return html`
      <div class="editor-statusbar">
        <div class="editor-left">
          ${this.showStats
            ? html`
                <div class="editor-stats">
                  <span>${t.viewer.wordsCount.replace('{n}', String(stats.words))}</span>
                  <span>${t.viewer.readTime.replace('{n}', String(stats.readingMinutes))}</span>
                  <span>${t.viewer.formulasCount.replace('{n}', String(stats.formulas))}</span>
                </div>
              `
            : nothing}
          ${this.fileMeta.length
            ? html`
                <div class="editor-meta">
                  ${this.fileMeta.map((item) => html`<span>${item}</span>`)}
                </div>
              `
            : nothing}
          ${this.fileEncodingLabel
            ? html`
                <div class="encoding-picker">
                  <button
                    type="button"
                    class="encoding-btn"
                    title="${t.viewer.encodingTitle}"
                    aria-haspopup="menu"
                    aria-expanded="${this.encodingOpen ? 'true' : 'false'}"
                    @click="${() => (this.encodingOpen = !this.encodingOpen)}"
                  >
                    ${this.fileEncodingLabel}
                  </button>
                  ${this.encodingOpen
                    ? html`
                        <div class="encoding-menu" role="menu">
                          ${this.encodingOptions.map(
                            (opt) => html`
                              <button
                                type="button"
                                role="menuitemradio"
                                aria-checked="${opt.label === this.fileEncodingLabel ? 'true' : 'false'}"
                                class="${opt.label === this.fileEncodingLabel ? 'is-current' : ''}"
                                @click="${() => {
                                  this.encodingOpen = false;
                                  this.emit('file-encoding-change', { name: opt.name });
                                }}"
                              >
                                ${opt.label}
                              </button>
                            `,
                          )}
                        </div>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>
        ${this.notice.length
          ? html`
              <span class="editor-diag is-warn editor-notice" title="${this.notice.join(' · ')}">
                ${iconAlertTriangle(13)}
                <span>${this.notice.join(' · ')}</span>
              </span>
            `
          : this.showDiag && issue
          ? html`
              <button
                type="button"
                class="editor-diag is-warn"
                @click="${() =>
                  this.emit('editor-diag-click', {
                    line: issue.line,
                    activeIdx: activeDiagIdx,
                    count: stats.issues.length,
                  })}"
              >
                ${iconAlertTriangle(13)}
                <span>
                  ${t.viewer.mathWarning.replace('{line}', String(issue.line)).replace('{msg}', issueMsg)}
                  ${stats.issues.length > 1
                    ? ` (${activeDiagIdx + 1}/${stats.issues.length} · ${t.viewer.mathMoreIssues.replace('{n}', String(stats.issues.length - 1))})`
                    : ''}
                </span>
              </button>
            `
          : this.showDiag
          ? html`
              <span class="editor-diag is-ok">
                ${iconCheck(13)}
                <span>${t.viewer.mathOk}</span>
              </span>
            `
          : nothing}
      </div>
    `;
  }
}
