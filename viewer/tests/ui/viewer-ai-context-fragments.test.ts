// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { store } from '../../src/state/store';
import '../../src/components/viewer/viewer-ai-drawer/viewer-ai-drawer';
import '../../src/components/viewer/viewer-editor-toolbar';
import type { ViewerAiDrawer } from '../../src/components/viewer/viewer-ai-drawer/viewer-ai-drawer';
import type { ViewerEditorToolbar } from '../../src/components/viewer/viewer-editor-toolbar';

async function flush(el: HTMLElement & { updateComplete: Promise<boolean> }) {
  await el.updateComplete;
  await new Promise((r) => setTimeout(r, 0));
  await el.updateComplete;
}

describe('explicit Add to AI context workflow', () => {
  beforeEach(() => {
    store.setLanguage('ru');
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('exposes explicit add-context action in editor toolbar AI menu', async () => {
    const toolbar = document.createElement('viewer-editor-toolbar') as ViewerEditorToolbar;
    toolbar.lang = 'ru';
    document.body.appendChild(toolbar);
    await flush(toolbar);

    const item = toolbar.shadowRoot!.querySelector('app-menu-item[value="add-context"]');
    expect(item).not.toBeNull();
    expect(item!.getAttribute('label')).toBe('Добавить в контекст ИИ');
  });

  it('shows Add selection button in AI drawer when editing with selection and manages multiple fragments', async () => {
    const drawer = document.createElement('viewer-ai-drawer') as ViewerAiDrawer;
    drawer.open = true;
    drawer.editing = true;
    drawer.hasEditorSelection = true;
    drawer.documentTitle = 'Лекция 1';
    drawer.documentText = 'Полный текст документа';
    document.body.appendChild(drawer);
    await flush(drawer);

    let addEventCount = 0;
    drawer.addEventListener('add-editor-selection', () => {
      addEventCount += 1;
    });

    const addBtn = drawer.shadowRoot!.querySelector<HTMLButtonElement>('.ai-add-sel-btn');
    expect(addBtn).not.toBeNull();
    expect(addBtn!.textContent).toContain('Добавить выделение');
    addBtn!.click();
    expect(addEventCount).toBe(1);

    // Populate multiple fragments and verify cards, badges, count label, and removal event
    drawer.contextFragments = [
      { id: 'f1', text: 'Определение предела', line: 10 },
      { id: 'f2', text: 'Критерий Коши для последовательностей', line: 28 },
    ];
    await flush(drawer);

    const scopeButtons = Array.from(drawer.shadowRoot!.querySelectorAll<HTMLButtonElement>('.ai-scope-btn'));
    expect(scopeButtons.some((b) => b.textContent?.includes('Фрагменты (2)'))).toBe(true);

    const cards = drawer.shadowRoot!.querySelectorAll('.ai-fragment-card');
    expect(cards.length).toBe(2);
    expect(cards[0].querySelector('.ai-fragment-line')?.textContent?.trim()).toBe('Стр. 10');
    expect(cards[1].querySelector('.ai-fragment-line')?.textContent?.trim()).toBe('Стр. 28');

    let removedId = '';
    drawer.addEventListener('remove-context-fragment', (e: Event) => {
      removedId = (e as CustomEvent<{ id: string }>).detail.id;
    });
    const removeFirst = cards[0].querySelector<HTMLButtonElement>('.ai-fragment-remove');
    expect(removeFirst).not.toBeNull();
    removeFirst!.click();
    expect(removedId).toBe('f1');

    let cleared = false;
    drawer.addEventListener('clear-selection', () => {
      cleared = true;
    });
    const clearAll = drawer.shadowRoot!.querySelector<HTMLButtonElement>('.ai-clear-sel');
    expect(clearAll).not.toBeNull();
    clearAll!.click();
    expect(cleared).toBe(true);
  });
});
