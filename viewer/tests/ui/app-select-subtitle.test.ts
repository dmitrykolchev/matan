// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/common/app-select/app-select';

afterEach(() => {
  document.body.innerHTML = '';
});

interface TestSelect extends HTMLElement {
  options: Array<{ value: string; label: string; subtitle?: string }>;
  value: string;
  updateComplete: Promise<unknown>;
}

describe('<app-select> option subtitle', () => {
  it('renders the subtitle on the dropdown row with its full text in title', async () => {
    const el = document.createElement('app-select') as TestSelect;
    el.options = [
      { value: 'a', label: 'Analysis', subtitle: 'matan-analysis' },
      { value: 'b', label: 'Notes' },
    ];
    el.value = 'a';
    document.body.appendChild(el);
    await el.updateComplete;

    // the trigger stays clean: only the label of the selected option
    expect(el.shadowRoot!.querySelector('.option-subtitle')).toBeNull();

    (el.shadowRoot!.querySelector('.select-trigger') as HTMLElement).dispatchEvent(
      new MouseEvent('click', { bubbles: true }),
    );
    await el.updateComplete;

    const portal = document.querySelector('app-modal-portal') as HTMLElement | null;
    const shadowHost = portal?.shadowRoot?.querySelector('.portal-shadow-host') as HTMLElement | null;
    const panel = shadowHost?.shadowRoot?.querySelector('.dropdown-panel') as HTMLElement | null;
    expect(panel).toBeTruthy();

    const rows = panel!.querySelectorAll('.option-item');
    expect(rows).toHaveLength(2);
    const sub = rows[0].querySelector('.option-subtitle');
    expect(sub).toBeTruthy();
    expect(sub!.textContent).toBe('matan-analysis');
    expect(sub!.getAttribute('title')).toBe('matan-analysis');
    expect(rows[1].querySelector('.option-subtitle')).toBeNull();
  });
});