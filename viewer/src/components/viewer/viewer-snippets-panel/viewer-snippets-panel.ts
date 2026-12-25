import { LitElement, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import {
  addUserMacro,
  addUserSnippet,
  getCombinedPreamble,
  loadUserMacros,
  loadUserSnippets,
  removeUserMacro,
  removeUserSnippet,
  resetDefaultSnippets,
  subscribeUserSnippets,
  type LatexUserMacro,
  type UserSnippet,
  type UserSnippetCategory,
} from '../../../domain/user-snippets';
import '../../common/app-button/app-button';
import '../../common/app-modal/app-modal';
import resetStyles from '../../../styles/reset.css';
import styles from './viewer-snippets-panel.css';

@customElement('viewer-snippets-panel')
export class ViewerSnippetsPanel extends LitElement {
  static styles = [resetStyles, styles];

  @state() private snippets: UserSnippet[] = loadUserSnippets();
  @state() private macros: LatexUserMacro[] = loadUserMacros();
  @state() private status = '';
  @state() private resetConfirmOpen = false;

  @state() private newTrigger = '';
  @state() private newLabel = '';
  @state() private newCategory: UserSnippetCategory = 'theorem';
  @state() private newBody = '';

  @state() private macroName = '';
  @state() private macroExpansion = '';
  @state() private macroDesc = '';

  private unsub?: () => void;
  private statusTimer?: number;

  connectedCallback() {
    super.connectedCallback();
    this.sync();
    this.unsub = subscribeUserSnippets(() => this.sync());
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsub?.();
    if (this.statusTimer) window.clearTimeout(this.statusTimer);
  }

  private sync() {
    this.snippets = loadUserSnippets();
    this.macros = loadUserMacros();
  }

  private flash(msg: string) {
    this.status = msg;
    if (this.statusTimer) window.clearTimeout(this.statusTimer);
    this.statusTimer = window.setTimeout(() => {
      this.status = '';
    }, 2600);
  }

  private handleAddSnippet() {
    if (!this.newTrigger.trim() || !this.newLabel.trim() || !this.newBody.trim()) {
      this.flash('Заполните триггер, название и текст сниппета.');
      return;
    }
    this.snippets = addUserSnippet({
      trigger: this.newTrigger,
      label: this.newLabel,
      category: this.newCategory,
      body: this.newBody,
    });
    this.newTrigger = '';
    this.newLabel = '';
    this.newBody = '';
    this.flash('Сниппет добавлен и доступен в редакторе.');
  }

  private handleAddMacro() {
    if (!this.macroName.trim() || !this.macroExpansion.trim()) {
      this.flash('Укажите имя команды и разложение LaTeX.');
      return;
    }
    this.macros = addUserMacro(this.macroName, this.macroExpansion, this.macroDesc);
    this.macroName = '';
    this.macroExpansion = '';
    this.macroDesc = '';
    this.flash('Макрос сохранён и синхронизирован с конструктором LaTeX.');
  }

  private async handleCopyPreamble() {
    const text = getCombinedPreamble();
    if (!text) {
      this.flash('Список макросов пуст.');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      this.flash('Преамбула \\newcommand скопирована.');
    } catch {
      this.flash('Не удалось скопировать в буфер обмена.');
    }
  }

  private requestReset() {
    this.resetConfirmOpen = true;
  }

  private cancelReset() {
    this.resetConfirmOpen = false;
  }

  private confirmReset() {
    this.snippets = resetDefaultSnippets();
    this.resetConfirmOpen = false;
    this.flash('Восстановлены шаблоны по умолчанию.');
  }

  render() {
    return html`
      <div class="status-slot" role="status" title="${this.status}">${this.status}</div>

      <section class="section-card">
        <div class="section-head">
          <div>
            <h4>Сниппеты и шаблоны текста</h4>
            <p class="section-sub">Доступны в автодополнении Monaco и в панели редактора</p>
          </div>
          <button
            type="button"
            class="btn"
            @click="${() => this.requestReset()}"
          >
            Сбросить
          </button>
        </div>

        <div class="form-grid">
          <input
            type="text"
            placeholder="Триггер (напр. лем)"
            .value="${this.newTrigger}"
            @input="${(e: Event) => { this.newTrigger = (e.target as HTMLInputElement).value; }}"
          />
          <input
            type="text"
            placeholder="Название шаблона"
            .value="${this.newLabel}"
            @input="${(e: Event) => { this.newLabel = (e.target as HTMLInputElement).value; }}"
          />
          <select
            .value="${this.newCategory}"
            @change="${(e: Event) => { this.newCategory = (e.target as HTMLSelectElement).value as UserSnippetCategory; }}"
          >
            <option value="theorem">Теорема / опр.</option>
            <option value="section">Раздел</option>
            <option value="math">Формула / plot</option>
            <option value="custom">Другое</option>
          </select>
        </div>

        <textarea
          placeholder="Текст Markdown-сниппета…"
          .value="${this.newBody}"
          @input="${(e: Event) => { this.newBody = (e.target as HTMLTextAreaElement).value; }}"
        ></textarea>

        <div class="btn-row">
          <button type="button" class="btn btn-primary" @click="${() => this.handleAddSnippet()}">
            Добавить сниппет
          </button>
        </div>

        <div class="item-list">
          ${this.snippets.map(
            (s) => html`
              <div class="item-row">
                <div class="item-main">
                  <div class="item-title">
                    <span>${s.label}</span>
                    <span class="mono">${s.trigger}</span>
                  </div>
                  <div class="item-desc" title="${s.body}">${s.body.replace(/\n/g, ' ')}</div>
                </div>
                <button
                  type="button"
                  class="remove-btn"
                  title="Удалить сниппет"
                  @click="${() => {
                    this.snippets = removeUserSnippet(s.id);
                    this.flash('Сниппет удалён.');
                  }}"
                >
                  ×
                </button>
              </div>
            `,
          )}
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <div>
            <h4>Пользовательские макросы LaTeX</h4>
            <p class="section-sub">Единый словарь для конструктора формул, превью и экспорта в .tex</p>
          </div>
          <button type="button" class="btn" @click="${() => void this.handleCopyPreamble()}">
            Копировать \newcommand
          </button>
        </div>

        <div class="form-grid">
          <input
            type="text"
            placeholder="Имя (напр. CC)"
            .value="${this.macroName}"
            @input="${(e: Event) => { this.macroName = (e.target as HTMLInputElement).value; }}"
          />
          <input
            type="text"
            placeholder="Разложение (напр. \\mathbb{C})"
            .value="${this.macroExpansion}"
            @input="${(e: Event) => { this.macroExpansion = (e.target as HTMLInputElement).value; }}"
          />
          <input
            type="text"
            placeholder="Описание (необяз.)"
            .value="${this.macroDesc}"
            @input="${(e: Event) => { this.macroDesc = (e.target as HTMLInputElement).value; }}"
          />
        </div>

        <div class="btn-row">
          <button type="button" class="btn btn-primary" @click="${() => this.handleAddMacro()}">
            Сохранить макрос
          </button>
        </div>

        <div class="item-list">
          ${this.macros.map(
            (m) => html`
              <div class="item-row">
                <div class="item-main">
                  <div class="item-title">
                    <span class="mono">\\${m.name}</span>
                    <span>→</span>
                    <span class="mono">${m.expansion}</span>
                  </div>
                  ${m.description ? html`<div class="item-desc">${m.description}</div>` : ''}
                </div>
                <button
                  type="button"
                  class="remove-btn"
                  title="Удалить макрос"
                  @click="${() => {
                    this.macros = removeUserMacro(m.id);
                    this.flash('Макрос удалён.');
                  }}"
                >
                  ×
                </button>
              </div>
            `,
          )}
        </div>
      </section>
      <app-modal
        class="snippets-reset-confirm-modal"
        .open="${this.resetConfirmOpen}"
        .caption="Сбросить сниппеты"
        size="sm"
        hideclose
        @close="${() => this.cancelReset()}"
      >
        <p class="snippets-reset-confirm-text">
          Все пользовательские сниппеты и шаблоны текста будут возвращены к значениям по умолчанию. Это действие нельзя отменить.
        </p>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => this.cancelReset()}"
        >
          Отмена
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="danger"
          @click="${() => this.confirmReset()}"
        >
          Сбросить
        </app-button>
      </app-modal>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-snippets-panel': ViewerSnippetsPanel;
  }
}
