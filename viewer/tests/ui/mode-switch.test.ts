// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-mode-switch/viewer-mode-switch';
import type { ViewerModeSwitch, WorkspaceMode } from '../../src/components/viewer/viewer-mode-switch/viewer-mode-switch';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<viewer-mode-switch>', () => {
  it('marks the active mode button with aria-pressed="true" and emits set-mode on click', async () => {
    const el = document.createElement('viewer-mode-switch') as ViewerModeSwitch;
    el.lang = 'en';
    el.mode = 'view';
    document.body.appendChild(el);
    await el.updateComplete;

    const buttons = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('button.mode-btn'));
    expect(buttons).toHaveLength(3);
    expect(buttons[0].getAttribute('aria-pressed')).toBe('true');
    expect(buttons[1].getAttribute('aria-pressed')).toBe('false');
    expect(buttons[2].getAttribute('aria-pressed')).toBe('false');

    const emitted: WorkspaceMode[] = [];
    el.addEventListener('set-mode', (e) => {
      emitted.push((e as CustomEvent<{ mode: WorkspaceMode }>).detail.mode);
    });

    buttons[1].click();
    buttons[2].click();
    expect(emitted).toEqual(['split', 'edit']);

    el.mode = 'split';
    await el.updateComplete;
    expect(buttons[0].getAttribute('aria-pressed')).toBe('false');
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true');
  });
});
