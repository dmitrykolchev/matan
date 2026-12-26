// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-remove-file-modal';
import type { ViewerRemoveFileModal } from '../../src/components/viewer/viewer-remove-file-modal';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<viewer-remove-file-modal>', () => {
  it('shows Trash confirmation for Del and permanent warning for Shift+Del', async () => {
    const el = document.createElement('viewer-remove-file-modal') as ViewerRemoveFileModal;
    el.lang = 'en';
    el.name = 'notes.txt';
    document.body.appendChild(el);
    await el.updateComplete;

    const modal = el.shadowRoot!.querySelector('app-modal') as HTMLElement & {
      caption: string;
      updateComplete: Promise<unknown>;
    };
    expect(modal.caption).toBe('Move file to trash');
    expect(modal.textContent).toContain('can be restored');
    expect(modal.textContent).toContain('Move to trash');

    el.permanent = true;
    await el.updateComplete;
    await modal.updateComplete;
    expect(modal.caption).toBe('Delete file permanently');
    expect(modal.textContent).toContain('cannot be restored');
    expect(modal.textContent).toContain('Delete permanently');
  });

  it('reopens after Escape closes the confirmation', async () => {
    const el = document.createElement('viewer-remove-file-modal') as ViewerRemoveFileModal;
    el.lang = 'en';
    el.name = 'notes.txt';
    let cancellations = 0;
    el.addEventListener('lib-file-remove-cancel', () => {
      cancellations += 1;
      el.open = false;
    });
    document.body.appendChild(el);
    await el.updateComplete;
    const modal = el.shadowRoot!.querySelector('app-modal') as HTMLElement & {
      open: boolean;
      updateComplete: Promise<unknown>;
    };

    el.open = true;
    await el.updateComplete;
    await modal.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 300));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    await el.updateComplete;
    await modal.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 300));

    expect(cancellations).toBe(1);
    expect(el.open).toBe(false);

    el.open = true;
    await el.updateComplete;
    await modal.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(modal.open).toBe(true);
  });
});
