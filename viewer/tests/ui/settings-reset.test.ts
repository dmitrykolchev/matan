// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../src/components/viewer/viewer-settings-modal';
import { store } from '../../src/state/store';

type SettingsResetTestElement = HTMLElement & {
  lang: 'en';
  resetConfirmOpen: boolean;
  themeResetTarget: string | null;
  updateComplete: Promise<unknown>;
};

afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

function buttonByText(root: ParentNode, text: string): HTMLElement | null {
  return Array.from(root.querySelectorAll<HTMLElement>('app-button')).find((button) =>
    button.textContent?.includes(text),
  ) ?? null;
}

async function findConfirmationModal(
  el: SettingsResetTestElement,
  className = 'settings-reset-confirm-modal',
): Promise<HTMLElement | null> {
  await new Promise((resolve) => setTimeout(resolve, 0));
  const portal = document.querySelector('app-modal-portal') as
    | (HTMLElement & { updateComplete?: Promise<unknown> })
    | null;
  if (portal?.updateComplete) await portal.updateComplete;
  const hosts = Array.from(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? []);
  for (const host of hosts) {
    const modal = (host as HTMLElement).shadowRoot?.querySelector(`app-modal.${className}`);
    if (modal) return modal as HTMLElement;
  }
  return el.shadowRoot?.querySelector(`app-modal.${className}`) ?? null;
}

describe('viewer-settings-modal reset confirmation', () => {
  it('does not reset until the confirmation is accepted', async () => {
    const resetSpy = vi.spyOn(store, 'resetCustomization').mockImplementation(() => {});
    const el = document.createElement('viewer-settings-modal') as unknown as SettingsResetTestElement;
    el.lang = 'en';
    document.body.appendChild(el);
    await el.updateComplete;

    buttonByText(el.shadowRoot!, 'Reset to Defaults')!.click();
    await el.updateComplete;

    expect(el.resetConfirmOpen).toBe(true);
    expect(resetSpy).not.toHaveBeenCalled();

    const confirmation = await findConfirmationModal(el);
    expect(confirmation).toBeTruthy();
    expect(confirmation!.textContent).toContain('All settings will be restored to their defaults');
    buttonByText(confirmation!, 'Cancel')!.click();
    await el.updateComplete;

    expect(el.resetConfirmOpen).toBe(false);
    expect(resetSpy).not.toHaveBeenCalled();

    buttonByText(el.shadowRoot!, 'Reset to Defaults')!.click();
    await el.updateComplete;
    const confirmed = await findConfirmationModal(el);
    buttonByText(confirmed!, 'Reset to Defaults')!.click();
    await el.updateComplete;

    expect(resetSpy).toHaveBeenCalledTimes(1);
    expect(el.resetConfirmOpen).toBe(false);
  });

  it('does not reset theme colors until confirmation is accepted', async () => {
    const resetSpy = vi.spyOn(store, 'resetThemeBaseColors').mockImplementation(() => {});
    vi.spyOn(store, 'hasThemeOverrides').mockReturnValue(true);
    const theme = store.customization.theme;
    const el = document.createElement('viewer-settings-modal') as unknown as SettingsResetTestElement;
    el.lang = 'en';
    document.body.appendChild(el);
    await el.updateComplete;

    const panel = el.shadowRoot?.querySelector('viewer-settings-panel') as unknown as HTMLElement & {
      activeSection: string;
      updateComplete: Promise<unknown>;
    };
    panel.activeSection = 'theme';
    await panel.updateComplete;

    buttonByText(panel.shadowRoot!, 'Reset theme colors')!.click();
    await el.updateComplete;

    expect(el.themeResetTarget).toBe(theme);
    expect(resetSpy).not.toHaveBeenCalled();

    const confirmation = await findConfirmationModal(el, 'settings-theme-reset-confirm-modal');
    expect(confirmation).toBeTruthy();
    expect(confirmation!.textContent).toContain('Custom colors of the selected theme');
    buttonByText(confirmation!, 'Cancel')!.click();
    await el.updateComplete;

    expect(el.themeResetTarget).toBeNull();
    expect(resetSpy).not.toHaveBeenCalled();

    buttonByText(panel.shadowRoot!, 'Reset theme colors')!.click();
    await el.updateComplete;
    const confirmed = await findConfirmationModal(el, 'settings-theme-reset-confirm-modal');
    buttonByText(confirmed!, 'Reset theme colors')!.click();
    await el.updateComplete;

    expect(resetSpy).toHaveBeenCalledTimes(1);
    expect(resetSpy).toHaveBeenCalledWith(theme);
    expect(el.themeResetTarget).toBeNull();
  });
});
