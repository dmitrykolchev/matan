// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/viewer/viewer-remove-file-modal';
import type { ViewerRemoveFileModal } from '../../src/components/viewer/viewer-remove-file-modal';

function deepActiveElement(): HTMLElement | null {
  let el: Element | null = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  return el instanceof HTMLElement ? el : null;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('library deletion modal focus', () => {
  it('moves focus into the confirmation and blocks tree keyboard navigation', async () => {
    const treeRow = document.createElement('div');
    treeRow.className = 'tree-row';
    treeRow.tabIndex = 0;
    let treeKeydowns = 0;
    treeRow.addEventListener('keydown', () => {
      treeKeydowns += 1;
    });
    document.body.appendChild(treeRow);
    treeRow.focus();

    const el = document.createElement('viewer-remove-file-modal') as ViewerRemoveFileModal;
    el.lang = 'en';
    el.name = 'notes.txt';
    document.body.appendChild(el);
    await el.updateComplete;
    const modal = el.shadowRoot!.querySelector('app-modal') as HTMLElement & {
      updateComplete: Promise<unknown>;
      open: boolean;
    };
    el.open = true;
    await el.updateComplete;
    await modal.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 300));

    const cancelButton = modal.querySelector('app-button')!.shadowRoot!.querySelector('button')!;
    expect(deepActiveElement()).toBe(cancelButton);

    treeRow.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    expect(treeKeydowns).toBe(0);
    expect(deepActiveElement()).not.toBe(treeRow);
  });
});
