// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/common/app-modal/app-modal';
import type { AppModal } from '../../src/components/common/app-modal/app-modal';

function deepActiveElement(): HTMLElement | null {
  let el: Element | null = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  return el instanceof HTMLElement ? el : null;
}

async function settlePortal(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 30));
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('modal portal focus', () => {
  it('keeps initial, pointer and keyboard focus inside the active modal', async () => {
    const outside = document.createElement('input');
    outside.className = 'outside-input';
    document.body.appendChild(outside);
    outside.focus();

    // A shadow host mirrors the viewer shell: app-modal is moved into a nested
    // portal shadow root rather than remaining in the document light DOM.
    const host = document.createElement('div');
    const hostRoot = host.attachShadow({ mode: 'open' });
    const modal = document.createElement('app-modal') as AppModal;
    modal.open = true;
    modal.hideClose = true;
    modal.caption = 'Warning';
    modal.innerHTML = '<input class="modal-input" aria-label="Name"><button class="modal-action" type="button">OK</button>';
    hostRoot.appendChild(modal);
    document.body.appendChild(host);
    await modal.updateComplete;
    await settlePortal();

    const input = modal.querySelector<HTMLInputElement>('.modal-input')!;
    const action = modal.querySelector<HTMLButtonElement>('.modal-action')!;
    expect(deepActiveElement()).toBe(input);

    outside.focus();
    expect(deepActiveElement()).toBe(input);

    action.focus();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }));
    expect(deepActiveElement()).toBe(input);

    input.focus();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }));
    expect(deepActiveElement()).toBe(action);

    modal.open = false;
    await modal.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(deepActiveElement()).toBe(outside);
  });
});
