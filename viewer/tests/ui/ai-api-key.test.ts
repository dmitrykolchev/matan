// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const invokeMock = vi.fn();
vi.mock('@tauri-apps/api/core', () => ({
  invoke: (...args: unknown[]) => invokeMock(...args),
}));

import '../../src/components/viewer/viewer-settings-panel';

type AiKeyPanel = HTMLElement & {
  activeSection: string;
  webLibrary: boolean;
  updateComplete: Promise<unknown>;
};

let savedKey = '';

beforeEach(() => {
  savedKey = '';
  invokeMock.mockReset();
  invokeMock.mockImplementation((command: string, args?: { apiKey?: string }) => {
    if (command === 'get_ai_env_config') {
      return Promise.resolve({
        apiKey: savedKey,
        keySource: savedKey ? 'settings' : 'none',
        defaultBaseUrl: '',
        defaultModel: '',
      });
    }
    if (command === 'set_ai_api_key') {
      savedKey = args?.apiKey ?? '';
      return Promise.resolve();
    }
    if (command === 'clear_ai_api_key') {
      savedKey = '';
      return Promise.resolve();
    }
    return Promise.resolve({});
  });
  (window as unknown as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__ = {};
});

afterEach(() => {
  document.body.innerHTML = '';
  delete (window as unknown as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__;
  invokeMock.mockReset();
});

function buttonByText(root: ParentNode, text: string): HTMLElement | null {
  return Array.from(root.querySelectorAll<HTMLElement>('app-button')).find((button) =>
    button.textContent?.includes(text),
  ) ?? null;
}

describe('desktop AI API key settings', () => {
  it('shows a password field and saves and clears the key through Tauri', async () => {
    const el = document.createElement('viewer-settings-panel') as AiKeyPanel;
    el.webLibrary = true;
    document.body.appendChild(el);
    await el.updateComplete;
    el.activeSection = 'ai';
    await el.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 0));
    await el.updateComplete;

    const keyInput = Array.from(el.shadowRoot?.querySelectorAll('app-input') ?? []).find(
      (input) => input.getAttribute('label') === 'API key',
    ) as (HTMLElement & { shadowRoot: ShadowRoot; value: string }) | undefined;
    expect(keyInput).toBeTruthy();
    expect(keyInput!.getAttribute('type')).toBe('password');

    const nativeInput = keyInput!.shadowRoot!.querySelector('input')!;
    nativeInput.value = 'secret-key';
    nativeInput.dispatchEvent(new Event('input'));
    await el.updateComplete;

    buttonByText(el.shadowRoot!, 'Save key')!.click();
    await new Promise((resolve) => setTimeout(resolve, 0));
    await el.updateComplete;

    expect(savedKey).toBe('secret-key');
    expect(invokeMock).toHaveBeenCalledWith('set_ai_api_key', { apiKey: 'secret-key' });
    expect(keyInput!.value).toBe('');
    expect(el.shadowRoot!.textContent).toContain('API key saved in desktop settings.');

    buttonByText(el.shadowRoot!, 'Remove saved key')!.click();
    await new Promise((resolve) => setTimeout(resolve, 0));
    await el.updateComplete;

    expect(savedKey).toBe('');
    expect(invokeMock).toHaveBeenCalledWith('clear_ai_api_key');
    expect(el.shadowRoot!.textContent).toContain('Saved API key removed.');
  });
});
