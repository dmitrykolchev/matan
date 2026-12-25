// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../src/components/viewer/viewer-settings-panel';
import { store } from '../../src/state/store';

type AiResetTestElement = HTMLElement & {
  activeSection: string;
  aiResetConfirmOpen: boolean;
  aiTestResult: unknown;
  aiModelFilter: string;
  updateComplete: Promise<unknown>;
};

afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

function buttonByText(root: ParentNode, text: string): HTMLElement | null {
  return Array.from(root.querySelectorAll<HTMLElement>('button, app-button')).find((button) =>
    button.textContent?.includes(text),
  ) ?? null;
}

async function findConfirmationModal(el: AiResetTestElement): Promise<HTMLElement | null> {
  await new Promise((resolve) => setTimeout(resolve, 0));
  const portal = document.querySelector('app-modal-portal') as
    | (HTMLElement & { updateComplete?: Promise<unknown> })
    | null;
  if (portal?.updateComplete) await portal.updateComplete;
  const hosts = Array.from(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? []);
  for (const host of hosts) {
    const modal = (host as HTMLElement).shadowRoot?.querySelector('app-modal.ai-reset-confirm-modal');
    if (modal) return modal as HTMLElement;
  }
  return el.shadowRoot?.querySelector('app-modal.ai-reset-confirm-modal') ?? null;
}

describe('viewer-settings-panel AI reset confirmation', () => {
  it('does not reset AI until the confirmation is accepted', async () => {
    const currentAi = store.getAiConfig();
    vi.spyOn(store, 'getAiConfig').mockReturnValue({
      ...currentAi,
      baseUrl: 'https://example.test/v1',
      model: 'custom-model',
    });
    const resetSpy = vi.spyOn(store, 'resetAiConfig').mockImplementation(() => {});

    const el = document.createElement('viewer-settings-panel') as unknown as AiResetTestElement;
    document.body.appendChild(el);
    await el.updateComplete;
    el.activeSection = 'ai';
    await el.updateComplete;
    el.aiTestResult = { ok: true };
    el.aiModelFilter = 'custom-model';

    buttonByText(el.shadowRoot!, 'Reset AI')!.click();
    await el.updateComplete;

    expect(el.aiResetConfirmOpen).toBe(true);
    expect(resetSpy).not.toHaveBeenCalled();

    const confirmation = await findConfirmationModal(el);
    expect(confirmation).toBeTruthy();
    expect(confirmation!.textContent).toContain('All AI settings');
    buttonByText(confirmation!, 'Cancel')!.click();
    await el.updateComplete;

    expect(el.aiResetConfirmOpen).toBe(false);
    expect(resetSpy).not.toHaveBeenCalled();

    buttonByText(el.shadowRoot!, 'Reset AI')!.click();
    await el.updateComplete;
    const confirmed = await findConfirmationModal(el);
    buttonByText(confirmed!, 'Reset AI')!.click();
    await el.updateComplete;

    expect(resetSpy).toHaveBeenCalledTimes(1);
    expect(el.aiResetConfirmOpen).toBe(false);
    expect(el.aiTestResult).toBeNull();
    expect(el.aiModelFilter).toBe('');
  });
});
