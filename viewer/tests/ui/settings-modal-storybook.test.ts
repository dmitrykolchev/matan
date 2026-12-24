// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-settings-modal';
import type { ViewerSettingsModal } from '../../src/components/viewer/viewer-settings-modal';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('viewer-settings-modal → open-storybook', () => {
  it('forwards the panel storybook button event to the host (portal-safe)', async () => {
    const el = document.createElement('viewer-settings-modal') as ViewerSettingsModal;
    el.lang = 'en';
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;

    // app-modal portals itself into app-modal-portal's nested .portal-shadow-host
    // shadowRoot after app-modal and app-modal-portal finish their own update cycles
    await new Promise((r) => setTimeout(r, 0));
    const portal = document.querySelector('app-modal-portal') as
      | (HTMLElement & { updateComplete?: Promise<boolean> })
      | null;
    if (portal?.updateComplete) await portal.updateComplete;
    const hosts = portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [];
    const modal = hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-modal') ?? null;
    expect(modal).toBeTruthy();

    const panel = modal!.querySelector('viewer-settings-panel') as
      | (HTMLElement & { shadowRoot: ShadowRoot | null; updateComplete?: Promise<boolean> })
      | null;
    expect(panel).toBeTruthy();

    // switch the panel to the converters section where the button lives
    const tab = panel!.shadowRoot?.getElementById('settings-tab-converters') as
      | HTMLButtonElement
      | null;
    expect(tab).toBeTruthy();
    tab!.click();
    await panel!.updateComplete;

    const fired: string[] = [];
    el.addEventListener('open-storybook', () => fired.push('open-storybook'));

    const buttons = Array.from(panel!.shadowRoot?.querySelectorAll<HTMLElement>('app-button') ?? []);
    const storybookBtn = buttons.find((b) => b.textContent?.includes('Open Storybook'));
    expect(storybookBtn).toBeTruthy();
    storybookBtn!.click();
    await el.updateComplete;

    // the host must re-emit the event so the shell listener survives the portal move
    expect(fired).toContain('open-storybook');
  });
});