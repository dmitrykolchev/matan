// @vitest-environment happy-dom
import { describe, expect, it, afterEach, vi } from 'vitest';
import '../../src/components/common/app-markdown/app-markdown';
import type { AppMarkdown } from '../../src/components/common/app-markdown/app-markdown';
import type { AppMenu } from '../../src/components/common/app-menu/app-menu';

async function waitUpdates(md: AppMarkdown) {
  await md.updateComplete;
  await new Promise((r) => setTimeout(r, 0));
  await md.updateComplete;
}

function getContextMenu(md: AppMarkdown): AppMenu | null {
  return md.shadowRoot?.querySelector<AppMenu>('.prose-context-menu app-menu') ?? null;
}

function openContextMenuOn(target: Element, clientX = 120, clientY = 140) {
  const ev = new MouseEvent('contextmenu', {
    bubbles: true,
    composed: true,
    cancelable: true,
    clientX,
    clientY,
  });
  target.dispatchEvent(ev);
  return ev;
}

afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('<app-markdown> preview context menu', () => {
  it('opens with standard actions on right-click in read-only mode', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = 'Первый абзац с формулой $x^2 + 1$.\n\nВторой абзац.';
    document.body.appendChild(md);
    await waitUpdates(md);

    const block = md.shadowRoot!.querySelector<HTMLElement>('.prose-block[data-ann-block], [data-line]');
    expect(block).toBeTruthy();

    const ev = openContextMenuOn(block!);
    expect(ev.defaultPrevented).toBe(true);
    await waitUpdates(md);

    const menu = getContextMenu(md);
    expect(menu).toBeTruthy();
    const ids = menu!.items.filter((i) => !i.divider).map((i) => i.id);
    expect(ids).toContain('copy');
    expect(ids).toContain('copy-markdown');
    expect(ids).toContain('add-ai-context');
    expect(ids).toContain('ask-ai');
    expect(ids).toContain('select-all');
    expect(ids).not.toContain('rewrite-diff');
    expect(ids).not.toContain('add-note');
    expect(ids).not.toContain('edit-block');
  });

  it('includes rewrite-diff, add-note, and edit-block when editable and annotatable', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.editable = true;
    md.annotatable = true;
    md.content = 'Редактируемый абзац с текстом.';
    document.body.appendChild(md);
    await waitUpdates(md);

    const block = md.shadowRoot!.querySelector<HTMLElement>('.prose-block[data-ann-block], [data-line]');
    expect(block).toBeTruthy();

    openContextMenuOn(block!);
    await waitUpdates(md);

    const menu = getContextMenu(md);
    expect(menu).toBeTruthy();
    const ids = menu!.items.filter((i) => !i.divider).map((i) => i.id);
    expect(ids).toContain('rewrite-diff');
    expect(ids).toContain('add-note');
    expect(ids).toContain('edit-block');
  });

  it('emits ai-add-context, ai-ask-selection, and ai-rewrite-diff-preview with markdown source', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.editable = true;
    md.content = 'Абзац с **жирным** текстом и $E = mc^2$.';
    document.body.appendChild(md);
    await waitUpdates(md);

    const getBlock = () =>
      md.shadowRoot!.querySelector<HTMLElement>('.prose-block[data-ann-block], [data-line]')!;
    const addEvents: Array<{ text: string; blockLine?: number }> = [];
    const askEvents: Array<{ text: string; blockLine?: number }> = [];
    const rewriteEvents: Array<{ text: string; blockLine?: number }> = [];

    md.addEventListener('ai-add-context', (e) => {
      addEvents.push((e as CustomEvent<{ text: string; blockLine?: number }>).detail);
    });
    md.addEventListener('ai-ask-selection', (e) => {
      askEvents.push((e as CustomEvent<{ text: string; blockLine?: number }>).detail);
    });
    md.addEventListener('ai-rewrite-diff-preview', (e) => {
      rewriteEvents.push((e as CustomEvent<{ text: string; blockLine?: number }>).detail);
    });

    // add-ai-context
    openContextMenuOn(getBlock());
    await waitUpdates(md);
    getContextMenu(md)!.dispatchEvent(
      new CustomEvent('select', { detail: { id: 'add-ai-context', item: { id: 'add-ai-context' } } }),
    );
    await waitUpdates(md);
    expect(getContextMenu(md)).toBeNull();
    expect(addEvents).toHaveLength(1);
    expect(addEvents[0].text).toContain('$E = mc^2$');
    expect(addEvents[0].blockLine).toBe(1);

    // ask-ai
    openContextMenuOn(getBlock());
    await waitUpdates(md);
    getContextMenu(md)!.dispatchEvent(
      new CustomEvent('select', { detail: { id: 'ask-ai', item: { id: 'ask-ai' } } }),
    );
    await waitUpdates(md);
    expect(askEvents).toHaveLength(1);
    expect(askEvents[0].text).toContain('**жирным**');

    // rewrite-diff
    openContextMenuOn(getBlock());
    await waitUpdates(md);
    getContextMenu(md)!.dispatchEvent(
      new CustomEvent('select', { detail: { id: 'rewrite-diff', item: { id: 'rewrite-diff' } } }),
    );
    await waitUpdates(md);
    expect(rewriteEvents).toHaveLength(1);
    expect(rewriteEvents[0].text).toContain('$E = mc^2$');
  });

  it('copies markdown and dispatches preview-notice', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = 'Формула: $a^2 + b^2 = c^2$.';
    document.body.appendChild(md);
    await waitUpdates(md);

    const notices: string[] = [];
    md.addEventListener('preview-notice', (e) => {
      notices.push((e as CustomEvent<{ message: string }>).detail.message);
    });

    const block = md.shadowRoot!.querySelector<HTMLElement>('.prose-block[data-ann-block], [data-line]')!;
    openContextMenuOn(block);
    await waitUpdates(md);

    getContextMenu(md)!.dispatchEvent(
      new CustomEvent('select', { detail: { id: 'copy-markdown', item: { id: 'copy-markdown' } } }),
    );
    await waitUpdates(md);

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toContain('$a^2 + b^2 = c^2$');
    expect(notices).toHaveLength(1);
  });

  it('dismisses on Escape key and on outside pointerdown', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = 'Текст для проверки закрытия меню.';
    document.body.appendChild(md);
    await waitUpdates(md);

    const block = md.shadowRoot!.querySelector<HTMLElement>('.prose-block[data-ann-block], [data-line]')!;
    openContextMenuOn(block);
    await waitUpdates(md);
    expect(getContextMenu(md)).toBeTruthy();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await waitUpdates(md);
    expect(getContextMenu(md)).toBeNull();
    expect(block.isConnected).toBe(true);

    openContextMenuOn(block);
    await waitUpdates(md);
    expect(getContextMenu(md)).toBeTruthy();

    document.body.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    await waitUpdates(md);
    expect(getContextMenu(md)).toBeNull();
  });

  it('does not hijack right-click inside embedded widget tags', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = 'Обычный абзац.';
    document.body.appendChild(md);
    await waitUpdates(md);

    const prose = md.shadowRoot!.querySelector<HTMLElement>('.prose')!;
    const smiles = document.createElement('app-smiles');
    prose.appendChild(smiles);

    const ev = openContextMenuOn(smiles);
    expect(ev.defaultPrevented).toBe(false);
    await waitUpdates(md);
    expect(getContextMenu(md)).toBeNull();
  });
});
