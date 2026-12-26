// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-unsaved-modal';
import type { UnsavedAction, ViewerUnsavedModal } from '../../src/components/viewer/viewer-unsaved-modal';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<viewer-unsaved-modal>', () => {
  it('emits unsaved-confirm for cancel, discard, and save buttons', async () => {
    const el = document.createElement('viewer-unsaved-modal') as ViewerUnsavedModal;
    el.lang = 'en';
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const actions: UnsavedAction[] = [];
    el.addEventListener('unsaved-confirm', (e) => {
      actions.push((e as CustomEvent<{ action: UnsavedAction }>).detail.action);
    });

    // app-modal portals itself into app-modal-portal's nested .portal-shadow-host shadowRoot
    // after app-modal and app-modal-portal finish their own Lit update cycles.
    await new Promise((r) => setTimeout(r, 0));
    const portal = document.querySelector('app-modal-portal') as (HTMLElement & { updateComplete?: Promise<boolean> }) | null;
    if (portal?.updateComplete) await portal.updateComplete;
    const hosts = portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [];
    const modal = hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-modal') ?? null;
    expect(modal).toBeTruthy();

    const buttons = Array.from(modal!.querySelectorAll<HTMLElement>('app-button[slot="footer"]'));
    expect(buttons).toHaveLength(3);
    buttons[0].click();
    buttons[1].click();
    buttons[2].click();

    expect(actions).toEqual(['cancel', 'discard', 'save']);
  });

  it('emits cancel when Escape closes the modal', async () => {
    const el = document.createElement('viewer-unsaved-modal') as ViewerUnsavedModal;
    el.lang = 'en';
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const actions: UnsavedAction[] = [];
    el.addEventListener('unsaved-confirm', (e) => {
      actions.push((e as CustomEvent<{ action: UnsavedAction }>).detail.action);
    });

    await new Promise((r) => setTimeout(r, 0));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));

    expect(actions).toEqual(['cancel']);
  });
});
