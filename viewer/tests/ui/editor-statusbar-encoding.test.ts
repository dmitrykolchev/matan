// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/viewer/viewer-editor-statusbar';
import type { ViewerEditorStatusbar } from '../../src/components/viewer/viewer-editor-statusbar';
import { TEXT_ENCODINGS } from '../../src/domain/file-encoding';

afterEach(() => {
  document.body.innerHTML = '';
});

function mount(props: Partial<ViewerEditorStatusbar> = {}) {
  const el = document.createElement('viewer-editor-statusbar') as ViewerEditorStatusbar;
  Object.assign(el, { lang: 'ru', fileMeta: ['12 KB'], ...props });
  document.body.appendChild(el);
  return el;
}

describe('<viewer-editor-statusbar> reading encoding', () => {
  it('hides the button when no encoding label is set', async () => {
    const el = mount();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.encoding-btn')).toBeNull();
  });

  it('shows the encoding button, opens the picker and emits the choice', async () => {
    const el = mount({ fileEncodingLabel: 'UTF-8', encodingOptions: TEXT_ENCODINGS });
    await el.updateComplete;

    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('.encoding-btn')!;
    expect(btn.textContent).toContain('UTF-8');
    expect(el.shadowRoot!.querySelector('.encoding-menu')).toBeNull();

    btn.click();
    await el.updateComplete;
    const menu = el.shadowRoot!.querySelectorAll<HTMLElement>('.encoding-menu button');
    expect(menu).toHaveLength(TEXT_ENCODINGS.length);
    expect(menu[0].getAttribute('aria-checked')).toBe('true');

    let chosen = '';
    el.addEventListener('file-encoding-change', (e: Event) => {
      chosen = (e as CustomEvent<{ name: string }>).detail.name;
    });
    const cp1251 = Array.from(menu).find((item) => item.textContent?.includes('Windows-1251'))!;
    cp1251.click();
    await el.updateComplete;

    expect(chosen).toBe('windows-1251');
    expect(el.shadowRoot!.querySelector('.encoding-menu')).toBeNull();
  });
});
