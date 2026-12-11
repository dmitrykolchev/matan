import { LitElement, html, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { store } from '../../../state/store';
import { getTranslation } from '../../../i18n';
import type { InputChangeDetail } from '../../common/app-input/app-input';
import { STORY_REGISTRY, type RegisteredComponentStory } from './story-registry';
import '../../common/app-input/app-input';
import styles from './viewer-storybook.css';

/**
 * In-app Storybook browser displaying all available Lit web components from
 * *.story.ts modules under active application theme tokens.
 */
@customElement('viewer-storybook')
export class ViewerStorybook extends LitElement {
  @state() private currentLang = store.customization.language;
  @state() private filter = '';
  @state() private activeId = STORY_REGISTRY[0]?.id ?? '';
  @state() private activeVariant = 0;

  private unsubscribe?: () => void;

  static styles = [styles];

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

  private get t() {
    return getTranslation(this.currentLang).storybook;
  }

  private filteredComponents(): RegisteredComponentStory[] {
    const q = this.filter.trim().toLowerCase();
    if (!q) return STORY_REGISTRY;
    return STORY_REGISTRY.filter(
      (item) =>
        item.meta.title.toLowerCase().includes(q) ||
        item.meta.component.toLowerCase().includes(q) ||
        item.meta.description.toLowerCase().includes(q)
    );
  }

  render() {
    const t = this.t;
    const filtered = this.filteredComponents();
    const selected =
      filtered.find((c) => c.id === this.activeId) ??
      STORY_REGISTRY.find((c) => c.id === this.activeId) ??
      filtered[0] ??
      null;
    const variantIdx = selected && this.activeVariant < selected.stories.length ? this.activeVariant : 0;
    const activeStory = selected ? selected.stories[variantIdx] : null;

    const groups = ['Viewer', 'Common'].map((category) => ({
      category,
      items: filtered.filter((item) => item.category === category),
    }));

    return html`
      <div class="storybook-shell">
        <aside class="sb-sidebar">
          <p class="sb-subtitle">${t.subtitle}</p>
          <app-input
            size="sm"
            .value="${this.filter}"
            placeholder="${t.searchPlaceholder}"
            @change="${(e: CustomEvent<InputChangeDetail>) => {
              this.filter = e.detail.value;
            }}"
          ></app-input>

          <nav class="sb-nav" aria-label="${t.title}">
            ${filtered.length === 0
              ? html`<div class="sb-empty">${t.empty}</div>`
              : groups.map((group) =>
                  group.items.length
                    ? html`
                        <div class="sb-group">
                          <div class="sb-group-title">${group.category}</div>
                          ${group.items.map(
                            (item) => html`
                              <button
                                type="button"
                                class="sb-item ${selected?.id === item.id ? 'is-active' : ''}"
                                @click="${() => {
                                  this.activeId = item.id;
                                  this.activeVariant = 0;
                                }}"
                              >
                                <span class="sb-item-title">${item.meta.title.replace(/^[^/]+\//, '')}</span>
                                <span class="sb-item-tag">&lt;${item.meta.component}&gt;</span>
                              </button>
                            `
                          )}
                        </div>
                      `
                    : nothing
                )}
          </nav>
        </aside>

        <main class="sb-main">
          ${selected && activeStory
            ? html`
                <header class="sb-header">
                  <div class="sb-title-row">
                    <h2 class="sb-title">${selected.meta.title}</h2>
                    <span class="sb-tag">&lt;${selected.meta.component}&gt;</span>
                  </div>
                  <p class="sb-desc">${selected.meta.description}</p>
                  <div class="sb-variants" role="tablist" aria-label="${t.variantsLabel}">
                    ${selected.stories.map(
                      (variant, idx) => html`
                        <button
                          type="button"
                          role="tab"
                          aria-selected="${variantIdx === idx}"
                          class="sb-variant-btn ${variantIdx === idx ? 'is-active' : ''}"
                          @click="${() => {
                            this.activeVariant = idx;
                          }}"
                        >
                          ${variant.name}
                        </button>
                      `
                    )}
                  </div>
                </header>

                <div class="sb-stage">
                  <div class="sb-frame">${activeStory.render()}</div>
                </div>
              `
            : html`<div class="sb-empty">${t.empty}</div>`}
        </main>
      </div>
    `;
  }
}
