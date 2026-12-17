import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store } from '../../../state/store';
import { getTranslation } from '../../../i18n';
import styles from './app-input.css';

export type InputSize = 'sm' | 'md' | 'lg'; // canonical control scale (docs/ComponentApiSpecs.md, Priority E)

// detail of the `input` and `change` events (named event-detail interface, AGENTS.md §6)
export interface InputChangeDetail {
  value: string;
}

@customElement('app-input')
export class AppInput extends LitElement {
  @property({ type: String }) label: string = '';
  @property({ type: String }) placeholder: string = '';
  @property({ type: String }) value: string = '';
  @property({ type: String }) type: string = 'text';
  @property({ type: Boolean }) required: boolean = false;
  @property({ type: Boolean }) disabled: boolean = false;
  @property({ type: String }) error: string = '';
  @property({ type: String }) helper: string = '';
  @property({ type: Boolean, attribute: 'clearable' }) clearable: boolean = false;
  // canonical control size scale, md default = historical pixel-identical look
  @property({ type: String }) size: InputSize = 'md';

  @state() private currentLang = store.customization.language;
  private unsubscribe?: () => void;

  static styles = styles;

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
  }

  focusAndSelect(stemOnly = false) {
    const input = this.shadowRoot?.querySelector('input') as HTMLInputElement | null;
    if (!input) return;
    input.focus();
    if (!stemOnly) {
      input.select();
      return;
    }
    const val = input.value || '';
    const dot = val.lastIndexOf('.');
    if (dot > 0) {
      input.setSelectionRange(0, dot);
    } else {
      input.select();
    }
  }

  render() {
    const commonT = getTranslation(this.currentLang).common;
    return html`
      <div class="form-group">
        ${this.label
          ? html`
              <label>
                ${this.label}
                ${this.required ? html`<span class="required-star">*</span>` : ''}
              </label>
            `
          : ''}
        <div class="input-wrapper size-${this.size} ${this.error ? 'has-error' : ''} ${this.disabled ? 'is-disabled' : ''}">
          <div class="icon-slot">
            <slot name="icon"></slot>
          </div>
          <input
            type="${this.type}"
            .value="${this.value || ''}"
            placeholder="${this.placeholder}"
            ?required="${this.required}"
            ?disabled="${this.disabled}"
            @input="${this.handleInput}"
            @change="${this.handleChange}"
          />
          ${this.clearable && this.value && !this.disabled
            ? html`
                <button type="button" class="clear-btn" @click="${this.handleClear}" aria-label="${commonT.clear}">
                  &times;
                </button>
              `
            : ''}
        </div>
        ${this.error
          ? html`<div class="error-text">${this.error}</div>`
          : this.helper
          ? html`<div class="helper-text">${this.helper}</div>`
          : ''}
      </div>
    `;
  }

  private handleInput(e: Event) {
    const input = e.target as HTMLInputElement;
    this.value = input.value;
    // Blink fires native 'input' as composed, so the raw event escapes the shadow
    // root and hits host listeners with detail = 0: stop it here, only the
    // component's own CustomEvent below may leave the component
    e.stopPropagation();
    this.dispatchEvent(
      new CustomEvent<InputChangeDetail>('input', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.value = input.value;
    this.dispatchEvent(
      new CustomEvent<InputChangeDetail>('change', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleClear() {
    this.value = '';
    this.dispatchEvent(
      new CustomEvent<InputChangeDetail>('input', {
        detail: { value: '' },
        bubbles: true,
        composed: true,
      })
    );
    this.dispatchEvent(
      new CustomEvent<InputChangeDetail>('change', {
        detail: { value: '' },
        bubbles: true,
        composed: true,
      })
    );
  }
}
