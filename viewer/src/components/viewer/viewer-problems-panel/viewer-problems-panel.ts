import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { BookLintIssue, BookLintSeverity } from '../../../domain/book-lint';
import resetStyles from '../../../styles/reset.css';
import styles from './viewer-problems-panel.css';

export interface JumpIssueDetail {
  file: string;
  line: number;
}

const KIND_LABELS: Record<BookLintIssue['kind'], string> = {
  'broken-ref': 'ссылка',
  katex: 'KaTeX',
  mermaid: 'Mermaid',
  plot: 'plot',
  numbering: 'нумерация',
  'unused-image': 'файл',
};

@customElement('viewer-problems-panel')
export class ViewerProblemsPanel extends LitElement {
  static styles = [resetStyles, styles];

  @property({ attribute: false }) issues: BookLintIssue[] = [];
  @property({ type: Boolean }) scanning = false;
  @property({ type: String }) scopeLabel = '';

  @state() private filter: 'all' | BookLintSeverity = 'all';

  private baseName(path: string): string {
    return path.split(/[\\/]/).filter(Boolean).pop() ?? path;
  }

  private emitRefresh() {
    this.dispatchEvent(new CustomEvent('lint-refresh', { bubbles: true, composed: true }));
  }

  private emitJump(issue: BookLintIssue) {
    this.dispatchEvent(
      new CustomEvent<JumpIssueDetail>('jump-issue', {
        detail: { file: issue.file, line: issue.line },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    const errors = this.issues.filter((i) => i.severity === 'error').length;
    const warnings = this.issues.filter((i) => i.severity === 'warning').length;
    const infos = this.issues.filter((i) => i.severity === 'info').length;
    const filtered =
      this.filter === 'all' ? this.issues : this.issues.filter((i) => i.severity === this.filter);

    const summaryText = this.scanning
      ? 'Проверка документа…'
      : this.issues.length === 0
        ? `Проблем не найдено${this.scopeLabel ? ` · ${this.scopeLabel}` : ''}`
        : `Ошибок: ${errors} · Предупр.: ${warnings} · Инфо: ${infos}`;

    return html`
      <div class="problems-header">
        <span class="problems-title">Проблемы книги</span>
        <button
          type="button"
          class="refresh-btn"
          ?disabled="${this.scanning}"
          @click="${() => this.emitRefresh()}"
        >
          ${this.scanning ? 'Поиск…' : 'Проверить'}
        </button>
      </div>

      <div class="filter-row" role="tablist" aria-label="Фильтр проблем">
        <button
          type="button"
          class="filter-btn ${this.filter === 'all' ? 'is-active' : ''}"
          @click="${() => { this.filter = 'all'; }}"
        >
          Все (${this.issues.length})
        </button>
        <button
          type="button"
          class="filter-btn ${this.filter === 'error' ? 'is-active' : ''}"
          @click="${() => { this.filter = 'error'; }}"
        >
          <span class="sev-dot sev-error"></span>${errors}
        </button>
        <button
          type="button"
          class="filter-btn ${this.filter === 'warning' ? 'is-active' : ''}"
          @click="${() => { this.filter = 'warning'; }}"
        >
          <span class="sev-dot sev-warning"></span>${warnings}
        </button>
        <button
          type="button"
          class="filter-btn ${this.filter === 'info' ? 'is-active' : ''}"
          @click="${() => { this.filter = 'info'; }}"
        >
          <span class="sev-dot sev-info"></span>${infos}
        </button>
      </div>

      <div class="summary-slot ${errors > 0 ? 'has-errors' : ''}" title="${summaryText}">
        ${summaryText}
      </div>

      <div class="issues-list" role="list">
        ${filtered.length === 0
          ? html`
              <div class="empty-state">
                ${this.issues.length === 0
                  ? 'Ошибок KaTeX, Mermaid, plot, битых ссылок и пропусков нумерации не обнаружено.'
                  : 'Нет элементов для выбранного фильтра.'}
              </div>
            `
          : filtered.map(
              (issue) => html`
                <div class="issue-row">
                  <button
                    type="button"
                    role="listitem"
                    class="issue-item"
                    title="${issue.file}:${issue.line} — ${issue.message}"
                    @click="${() => this.emitJump(issue)}"
                  >
                    <div class="issue-top">
                      <span class="sev-dot sev-${issue.severity}" aria-hidden="true"></span>
                      <span class="issue-kind">${KIND_LABELS[issue.kind]}</span>
                      <span class="issue-loc">${this.baseName(issue.file)}:${issue.line}</span>
                    </div>
                    <div class="issue-msg">${issue.message}</div>
                  </button>
                  ${issue.kind === 'numbering'
                    ? html`
                        <button
                          type="button"
                          class="quickfix-btn"
                          title="Перенумеровать утверждения и обновить ссылки в главе"
                          @click="${(e: MouseEvent) => {
                            e.stopPropagation();
                            this.dispatchEvent(
                              new CustomEvent<{ file: string }>('fix-numbering', {
                                detail: { file: issue.file },
                                bubbles: true,
                                composed: true,
                              }),
                            );
                          }}"
                        >
                          Исправить нумерацию
                        </button>
                      `
                    : ''}
                </div>
              `,
            )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-problems-panel': ViewerProblemsPanel;
  }
}
