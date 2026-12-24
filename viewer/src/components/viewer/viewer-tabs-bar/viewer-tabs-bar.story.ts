import { LitElement, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { pinDocTab, reorderDocTabs } from '../../../domain/open-tabs';
import './viewer-tabs-bar';
import type { OpenDocTab, TabCloseBatchDetail, TabReorderDetail } from './viewer-tabs-bar';

const INITIAL_TABS: OpenDocTab[] = [
  { id: 'chapter_01.md', label: 'Глава 1. Пределы', path: 'examples/analysis/chapter_01.md', kind: 'chapter', dirty: false, preview: false },
  { id: 'chapter_02.md', label: 'Глава 2. Непрерывность', path: 'examples/analysis/chapter_02.md', kind: 'chapter', dirty: true, preview: false },
  { id: 'toc.yaml', label: 'toc.yaml', path: 'examples/analysis/toc.yaml', kind: 'file', dirty: false, preview: true },
  { id: 'notes.md', label: 'Заметки', path: 'notes.md', kind: 'file', dirty: false, preview: false },
];

@customElement('viewer-tabs-bar-story-demo')
class ViewerTabsBarStoryDemo extends LitElement {
  @state() private tabs: OpenDocTab[] = [...INITIAL_TABS];
  @state() private activeId = 'chapter_02.md';

  private closeIds(ids: string[]) {
    const drop = new Set(ids);
    const next = this.tabs.filter((t) => !drop.has(t.id));
    this.tabs = next;
    if (drop.has(this.activeId)) {
      this.activeId = next[0]?.id ?? '';
    }
  }

  render() {
    return html`
      <div style="border: 1px solid var(--border-subtle); border-radius: 8px; overflow: hidden; background: var(--bg-canvas);">
        <viewer-tabs-bar
          .tabs="${this.tabs}"
          .activeId="${this.activeId}"
          lang="ru"
          @tab-select="${(e: CustomEvent<{ id: string }>) => {
            this.activeId = e.detail.id;
          }}"
          @tab-pin="${(e: CustomEvent<{ id: string }>) => {
            this.tabs = pinDocTab(this.tabs, e.detail.id);
          }}"
          @tab-close="${(e: CustomEvent<{ id: string }>) => this.closeIds([e.detail.id])}"
          @tab-close-batch="${(e: CustomEvent<TabCloseBatchDetail>) => this.closeIds(e.detail.ids)}"
          @tab-reorder="${(e: CustomEvent<TabReorderDetail>) => {
            this.tabs = reorderDocTabs(this.tabs, e.detail.fromId, e.detail.toId, e.detail.position);
          }}"
        ></viewer-tabs-bar>
        <div style="padding: 16px; color: var(--text-secondary); font-size: 0.82rem; display: flex; align-items: center; justify-content: space-between; gap: 12px;">
          <span>
            ${this.tabs.length > 0
              ? `Активная вкладка: ${this.activeId} · Попробуйте ПКМ по вкладке или drag-and-drop`
              : 'Все вкладки закрыты'}
          </span>
          ${this.tabs.length < INITIAL_TABS.length
            ? html`<button
                type="button"
                style="padding: 4px 10px; border-radius: 6px; border: 1px solid var(--border-subtle); background: var(--bg-surface); color: var(--text-primary); cursor: pointer;"
                @click="${() => {
                  this.tabs = [...INITIAL_TABS];
                  this.activeId = 'chapter_02.md';
                }}"
              >
                Восстановить
              </button>`
            : ''}
        </div>
      </div>
    `;
  }
}

export const meta = {
  id: 'viewer-tabs-bar',
  title: 'Viewer / Tabs Bar',
  description: 'Панель открытых вкладок с верхним акцентом активной вкладки, аккуратной SVG-кнопкой закрытия, контекстным меню и drag-and-drop.',
};

export function renderStory() {
  return html`<viewer-tabs-bar-story-demo></viewer-tabs-bar-story-demo>`;
}
