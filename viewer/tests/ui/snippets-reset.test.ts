// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/viewer/viewer-snippets-panel/viewer-snippets-panel';
import { DEFAULT_USER_SNIPPETS, loadUserSnippets } from '../../src/domain/user-snippets';

const STORAGE_KEY = 'matanviewer_user_snippets_v1';

type SnippetsResetTestElement = HTMLElement & {
  resetConfirmOpen: boolean;
  updateComplete: Promise<unknown>;
};

afterEach(() => {
  document.body.innerHTML = '';
  window.localStorage.removeItem(STORAGE_KEY);
});

function buttonByText(root: ParentNode, text: string): HTMLElement | null {
  return Array.from(root.querySelectorAll<HTMLElement>('button, app-button')).find((button) =>
    button.textContent?.includes(text),
  ) ?? null;
}

async function findConfirmationModal(el: SnippetsResetTestElement): Promise<HTMLElement | null> {
  await new Promise((resolve) => setTimeout(resolve, 0));
  const portal = document.querySelector('app-modal-portal') as
    | (HTMLElement & { updateComplete?: Promise<unknown> })
    | null;
  if (portal?.updateComplete) await portal.updateComplete;
  const hosts = Array.from(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? []);
  for (const host of hosts) {
    const modal = (host as HTMLElement).shadowRoot?.querySelector('app-modal.snippets-reset-confirm-modal');
    if (modal) return modal as HTMLElement;
  }
  return el.shadowRoot?.querySelector('app-modal.snippets-reset-confirm-modal') ?? null;
}

describe('viewer-snippets-panel reset confirmation', () => {
  it('does not reset snippets until the confirmation is accepted', async () => {
    const customSnippets = [
      {
        id: 'custom-snippet',
        trigger: 'custom',
        label: 'Custom snippet',
        category: 'custom',
        body: 'Custom body',
      },
    ];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customSnippets));

    const el = document.createElement('viewer-snippets-panel') as unknown as SnippetsResetTestElement;
    document.body.appendChild(el);
    await el.updateComplete;

    buttonByText(el.shadowRoot!, 'Сбросить')!.click();
    await el.updateComplete;

    expect(el.resetConfirmOpen).toBe(true);
    expect(loadUserSnippets()).toEqual(customSnippets);

    const confirmation = await findConfirmationModal(el);
    expect(confirmation).toBeTruthy();
    expect(confirmation!.textContent).toContain('Все пользовательские сниппеты');
    buttonByText(confirmation!, 'Отмена')!.click();
    await el.updateComplete;

    expect(el.resetConfirmOpen).toBe(false);
    expect(loadUserSnippets()).toEqual(customSnippets);

    buttonByText(el.shadowRoot!, 'Сбросить')!.click();
    await el.updateComplete;
    const confirmed = await findConfirmationModal(el);
    buttonByText(confirmed!, 'Сбросить')!.click();
    await el.updateComplete;

    expect(el.resetConfirmOpen).toBe(false);
    expect(loadUserSnippets()).toEqual(DEFAULT_USER_SNIPPETS);
  });
});
