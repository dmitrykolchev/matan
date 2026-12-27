// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/viewer/viewer-settings-panel';

type PanelTestElement = HTMLElement & {
  activeSection: string;
  pandocStatus: unknown;
  pandocBusy: boolean;
  updateComplete: Promise<unknown>;
};

function buttonByText(root: ParentNode, text: string): HTMLElement | null {
  return Array.from(root.querySelectorAll<HTMLElement>('button, app-button')).find((button) =>
    button.textContent?.includes(text),
  ) ?? null;
}

const INSTALLED_STATUS = {
  ok: true,
  state: 'installed',
  pinnedVersion: '3.15',
  installedVersion: '3.15',
  platform: 'windows-x86_64',
  supported: true,
  binaryPath: 'C:\\data\\pandoc\\3.15\\pandoc.exe',
  installDir: 'C:\\data\\pandoc\\3.15',
  assetUrl: '',
  assetFilename: '',
  approxBytes: 0,
  sha256: '',
  error: '',
};

describe('viewer-settings-panel Pandoc removal confirmation', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  async function mountedPanel(): Promise<PanelTestElement> {
    const el = document.createElement('viewer-settings-panel') as unknown as PanelTestElement;
    document.body.appendChild(el);
    await el.updateComplete;
    el.activeSection = 'converters';
    el.pandocStatus = INSTALLED_STATUS;
    await el.updateComplete;
    return el;
  }

  it('does not remove Pandoc until the confirmation is accepted', async () => {
    const el = await mountedPanel();
    let removedEvents = 0;
    el.addEventListener('pandoc-remove', () => {
      removedEvents++;
    });

    buttonByText(el.shadowRoot!, 'Remove')!.click();
    await el.updateComplete;
    expect(removedEvents).toBe(0);
    const confirmRow = el.shadowRoot!.querySelector('.pandoc-confirm');
    expect(confirmRow).toBeTruthy();
    expect(confirmRow!.textContent).toContain('Pandoc 3.15');

    buttonByText(el.shadowRoot!, 'Cancel')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.pandoc-confirm')).toBeFalsy();
    expect(removedEvents).toBe(0);

    buttonByText(el.shadowRoot!, 'Remove')!.click();
    await el.updateComplete;
    buttonByText(el.shadowRoot!, 'Remove')!.click();
    await el.updateComplete;
    expect(removedEvents).toBe(1);
    expect(el.shadowRoot!.querySelector('.pandoc-confirm')).toBeFalsy();
  });

  it('disarms the confirmation when an operation starts', async () => {
    const el = await mountedPanel();
    buttonByText(el.shadowRoot!, 'Remove')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.pandoc-confirm')).toBeTruthy();
    el.pandocBusy = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.pandoc-confirm')).toBeFalsy();
  });
});