// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/viewer/viewer-markdown-blocks-editor/viewer-markdown-blocks-editor';

type MarkdownBlocksResetTestElement = HTMLElement & {
  lang: 'en';
  resetConfirmOpen: boolean;
  updateComplete: Promise<unknown>;
};

afterEach(() => {
  document.body.innerHTML = '';
});

function buttonByText(root: ParentNode, text: string): HTMLElement | null {
  return Array.from(root.querySelectorAll<HTMLElement>('app-button')).find((button) =>
    button.textContent?.includes(text),
  ) ?? null;
}

async function findConfirmationModal(el: MarkdownBlocksResetTestElement): Promise<HTMLElement | null> {
  await new Promise((resolve) => setTimeout(resolve, 0));
  const portal = document.querySelector('app-modal-portal') as
    | (HTMLElement & { updateComplete?: Promise<unknown> })
    | null;
  if (portal?.updateComplete) await portal.updateComplete;
  const hosts = Array.from(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? []);
  for (const host of hosts) {
    const modal = (host as HTMLElement).shadowRoot?.querySelector('app-modal.mb-reset-confirm-modal');
    if (modal) return modal as HTMLElement;
  }
  return el.shadowRoot?.querySelector('app-modal.mb-reset-confirm-modal') ?? null;
}

describe('viewer-markdown-blocks-editor reset confirmation', () => {
  it('does not emit blocks-reset until the confirmation is accepted', async () => {
    const el = document.createElement('viewer-markdown-blocks-editor') as unknown as MarkdownBlocksResetTestElement;
    el.lang = 'en';
    let resetEvents = 0;
    el.addEventListener('blocks-reset', () => {
      resetEvents += 1;
    });
    document.body.appendChild(el);
    await el.updateComplete;

    buttonByText(el.shadowRoot!, 'Reset blocks')!.click();
    await el.updateComplete;

    expect(el.resetConfirmOpen).toBe(true);
    expect(resetEvents).toBe(0);

    const confirmation = await findConfirmationModal(el);
    expect(confirmation).toBeTruthy();
    expect(confirmation!.textContent).toContain('All custom callout and block quote types');
    buttonByText(confirmation!, 'Cancel')!.click();
    await el.updateComplete;

    expect(el.resetConfirmOpen).toBe(false);
    expect(resetEvents).toBe(0);

    buttonByText(el.shadowRoot!, 'Reset blocks')!.click();
    await el.updateComplete;
    const confirmed = await findConfirmationModal(el);
    buttonByText(confirmed!, 'Reset blocks')!.click();
    await el.updateComplete;

    expect(resetEvents).toBe(1);
    expect(el.resetConfirmOpen).toBe(false);
  });
});
