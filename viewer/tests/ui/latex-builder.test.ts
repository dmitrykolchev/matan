// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-latex-builder/viewer-latex-builder';
import type {
  LatexInsertDetail,
  ViewerLatexBuilder,
} from '../../src/components/viewer/viewer-latex-builder/viewer-latex-builder';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<viewer-latex-builder>', () => {
  it('keeps the status slot mounted and emits latex-insert on submit', async () => {
    const el = document.createElement('viewer-latex-builder') as ViewerLatexBuilder;
    el.lang = 'en';
    el.open = true;
    el.initialLatex = '\\frac{a}{b}';
    el.initialDisplayMode = true;
    document.body.appendChild(el);
    await el.updateComplete;

    // app-modal portals itself into app-modal-portal's nested .portal-shadow-host shadowRoot
    // after app-modal and app-modal-portal finish their own Lit update cycles.
    await new Promise((r) => setTimeout(r, 0));
    const portal = document.querySelector('app-modal-portal') as (HTMLElement & { updateComplete?: Promise<boolean> }) | null;
    if (portal?.updateComplete) await portal.updateComplete;
    const hosts = portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [];
    const modal = hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-modal') ?? null;
    expect(modal).toBeTruthy();

    const status = modal!.querySelector('.lb-status');
    expect(status).toBeTruthy();

    const emitted: LatexInsertDetail[] = [];
    el.addEventListener('latex-insert', (e) => {
      emitted.push((e as CustomEvent<LatexInsertDetail>).detail);
    });

    const buttons = Array.from(modal!.querySelectorAll<HTMLElement>('app-button'));
    const insertBtn = buttons.find((b) => b.getAttribute('variant') === 'primary');
    expect(insertBtn).toBeTruthy();
    insertBtn!.click();
    await el.updateComplete;

    expect(emitted.length).toBe(1);
    expect(emitted[0].latex).toBe('\\frac{a}{b}');
    expect(emitted[0].displayMode).toBe(true);
  });
});
