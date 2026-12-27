// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import { html } from 'lit';
import '../../src/components/common/app-select/app-select';

afterEach(() => {
  document.body.innerHTML = '';
});

interface TestSelect extends HTMLElement {
  options: Array<{ value: string; label: string; icon?: unknown }>;
  value: string;
  updateComplete: Promise<unknown>;
}

function glyph(): ReturnType<typeof html> {
  return html`<svg class="git-glyph" width="13" height="13" viewBox="0 0 24 24"></svg>`;
}

describe('<app-select> option icons', () => {
  it('renders the icon on the trigger and only on the matching dropdown row', async () => {
    const el = document.createElement('app-select') as TestSelect;
    el.options = [
      { value: 'git-project', label: 'Analysis', icon: glyph() },
      { value: 'plain-project', label: 'Notes' },
    ];
    el.value = 'git-project';
    document.body.appendChild(el);
    await el.updateComplete;

    // the trigger carries the glyph of the selected option
    expect(el.shadowRoot!.querySelector('.trigger-icon .git-glyph')).toBeTruthy();

    // open the dropdown: the glyph appears on the git row only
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
    expect(rows[0].querySelector('.option-icon .git-glyph')).toBeTruthy();
    expect(rows[1].querySelector('.option-icon')).toBeNull();
  });

  it('keeps the trigger clean when no option carries an icon', async () => {
    const el = document.createElement('app-select') as TestSelect;
    el.options = [{ value: 'a', label: 'Alpha' }];
    el.value = 'a';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.trigger-icon')).toBeNull();
  });
});