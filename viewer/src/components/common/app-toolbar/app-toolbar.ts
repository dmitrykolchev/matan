import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { ButtonSize } from '../app-button/app-button';
import styles from './app-toolbar.css';

/* the scaled children of a toolbar row: both carry their own canonical size
   property, the toolbar translates its size into that attribute */
const SCALED_CHILD_TAGS = new Set(['APP-TOOLBAR-BUTTON', 'APP-TOOLBAR-SEPARATOR']);

/**
 * Row container for toolbar buttons (app-toolbar-button), separators
 * (app-toolbar-separator) and any slotted content. The size property sets the
 * canonical control scale once: on every size change and slotchange the row
 * translates its size into the `size` attribute of its app-toolbar-button and
 * app-toolbar-separator children, so every child control matches the toolbar
 * row pixel-for-pixel — no consumer styles or hooks are involved.
 *
 * The appearance property owns the outer frame of the row:
 * - frame — the canonical framed row (padding band, background, border);
 * - ghost — the padding band without the frame (transparent background/border);
 * - bare — no padding and no frame, the row is exactly as large as its buttons.
 */
@customElement('app-toolbar')
export class AppToolbar extends LitElement {
  @property({ type: String, reflect: true }) size: ButtonSize = 'md';
  @property({ type: String, reflect: true }) appearance: 'frame' | 'ghost' | 'bare' = 'frame';

  static styles = styles;

  render() {
    return html`
      <div class="toolbar" role="toolbar">
        <slot @slotchange="${this.propagateSize}"></slot>
      </div>
    `;
  }

  protected firstUpdated() {
    this.propagateSize();
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('size')) {
      this.propagateSize();
    }
  }

  private propagateSize() {
    for (const child of Array.from(this.children)) {
      if (SCALED_CHILD_TAGS.has(child.tagName)) {
        child.setAttribute('size', this.size);
      }
    }
  }
}
