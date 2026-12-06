import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { ButtonSize } from '../app-button/app-button';
import styles from './app-toolbar-separator.css';

/**
 * Visual divider between toolbar buttons. It carries its own canonical size
 * (xs / sm / md / lg) rendered on the control-height tokens; a parent
 * app-toolbar translates its row size into this attribute, so the separator
 * matches the control scale of its row without any consumer hooks. Standalone
 * use defaults to md.
 */
@customElement('app-toolbar-separator')
export class AppToolbarSeparator extends LitElement {
  @property({ type: String, reflect: true }) size: ButtonSize = 'md';

  static styles = styles;

  render() {
    return html`<div class="sep" aria-hidden="true"></div>`;
  }
}
