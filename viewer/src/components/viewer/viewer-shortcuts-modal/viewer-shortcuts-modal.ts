import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { iconCommand } from '../../common/icons';
import '../../common/app-button/app-button';
import '../../common/app-modal/app-modal';
import styles from './viewer-shortcuts-modal.css';

interface ShortcutEntry {
  keys: string[];
  label: string;
}

interface ShortcutGroup {
  title: string;
  items: ShortcutEntry[];
}

// Keyboard shortcuts cheat-sheet modal (opened via `?`, the command palette, or
// the Files menu). No baseStyles: the app-modal portal copies this component's
// stylesheet into the portal, and the base :host rule would squeeze the shell.
@customElement('viewer-shortcuts-modal')
export class ViewerShortcutsModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;

  static styles = styles;

  private emit(name: string) {
    this.dispatchEvent(new CustomEvent(name, { bubbles: true, composed: true }));
  }

  private buildGroups(): ShortcutGroup[] {
    const s = getTranslation(this.lang).shortcuts;
    return [
      {
        title: s.groupGeneral,
        items: [
          { keys: ['Ctrl', 'K'], label: s.commandPalette },
          { keys: ['?'], label: s.openHelp },
          { keys: ['Ctrl', ','], label: s.settings },
          { keys: ['Ctrl', 'N'], label: s.newFile },
          { keys: ['Ctrl', 'Shift', 'O'], label: s.openFile },
          { keys: ['Ctrl', 'Shift', 'G'], label: s.openBook },
          { keys: ['Ctrl', 'W'], label: s.closeBook },
          { keys: ['Esc'], label: s.escape },
        ],
      },
      {
        title: s.groupReading,
        items: [
          { keys: ['Ctrl', 'B'], label: s.toggleSidebar },
          { keys: ['Ctrl', 'O'], label: s.openContents },
          { keys: ['Ctrl', 'Shift', 'F'], label: s.bookSearch },
          { keys: ['Ctrl', 'Shift', 'L'], label: s.toggleCatalog },
          { keys: ['Alt', '← / →'], label: s.prevNextChapter },
          { keys: ['Alt', '[ / ]'], label: s.historyBackForward },
          { keys: ['F11'], label: s.zenMode },
          { keys: ['Ctrl', 'D'], label: s.toggleBookmark },
          { keys: ['Ctrl', 'P'], label: s.printDoc },
        ],
      },
      {
        title: s.groupTools,
        items: [
          { keys: ['Ctrl', '+ / −'], label: s.zoomStep },
          { keys: ['Ctrl', '0'], label: s.zoomReset },
          { keys: ['Ctrl', 'S'], label: s.save },
          { keys: ['Ctrl', 'Shift', 'S'], label: s.saveAs },
          { keys: ['Alt', 'A'], label: s.toggleAi },
          { keys: ['Alt', 'B'], label: s.toggleWhiteboard },
          { keys: ['Alt', 'N'], label: s.quickNewFile },
        ],
      },
    ];
  }

  render() {
    const t = getTranslation(this.lang);
    const s = t.shortcuts;
    const groups = this.buildGroups();
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${s.title}"
        size="md"
        .headerIcon="${iconCommand(16)}"
        @close="${() => this.emit('shortcuts-close')}"
      >
        <div class="shortcuts-body">
          <p class="shortcuts-hint">${s.hint}</p>
          <div class="shortcuts-groups">
            ${groups.map(
              (group) => html`
                <section class="shortcuts-group">
                  <h3 class="shortcuts-group-title">${group.title}</h3>
                  <dl class="shortcuts-list">
                    ${group.items.map(
                      (item) => html`
                        <div class="shortcuts-row">
                          <dt class="shortcuts-label">${item.label}</dt>
                          <dd class="shortcuts-keys">
                            ${item.keys.map(
                              (key, idx) => html`
                                ${idx > 0 ? html`<span class="shortcuts-plus">+</span>` : ''}
                                <kbd class="shortcuts-kbd">${key}</kbd>
                              `
                            )}
                          </dd>
                        </div>
                      `
                    )}
                  </dl>
                </section>
              `
            )}
          </div>
        </div>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          @click="${() => this.emit('shortcuts-close')}"
        >
          ${t.common.close}
        </app-button>
      </app-modal>
    `;
  }
}
