// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-scratchpad/viewer-scratchpad';
import type { LatexInsertDetail } from '../../src/components/viewer/viewer-latex-builder/viewer-latex-builder';
import type { ViewerScratchpad } from '../../src/components/viewer/viewer-scratchpad/viewer-scratchpad';

afterEach(() => {
  document.body.innerHTML = '';
});

function mountScratchpad(): ViewerScratchpad {
  const el = document.createElement('viewer-scratchpad') as ViewerScratchpad;
  document.body.appendChild(el);
  return el;
}

function shadowTextarea(el: ViewerScratchpad): HTMLTextAreaElement {
  return el.shadowRoot!.querySelector<HTMLTextAreaElement>('.sp-textarea')!;
}

describe('<viewer-scratchpad> formula builder', () => {
  it('opens the builder seeded with the selected scratch text', async () => {
    const el = mountScratchpad();
    await el.updateComplete;

    const ta = shadowTextarea(el);
    ta.value = 'x^2 + y^2';
    ta.setSelectionRange(0, ta.value.length);

    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('.sp-builder-btn');
    expect(btn).toBeTruthy();
    btn!.click();
    await el.updateComplete;

    const builder = el.shadowRoot!.querySelector('viewer-latex-builder') as
      | (HTMLElement & { open: boolean; initialLatex: string; initialDisplayMode: boolean })
      | null;
    expect(builder).toBeTruthy();
    expect(builder!.open).toBe(true);
    expect(builder!.initialLatex).toBe('x^2 + y^2');
    expect(builder!.initialDisplayMode).toBe(true);
  });

  it('inserts the builder result into the draft at the caret', async () => {
    const el = mountScratchpad();
    await el.updateComplete;

    const ta = shadowTextarea(el);
    ta.value = 'keep-me';
    ta.setSelectionRange(5, 7); // over "me"

    const builder = el.shadowRoot!.querySelector('viewer-latex-builder');
    builder!.dispatchEvent(
      new CustomEvent<LatexInsertDetail>('latex-insert', {
        detail: { latex: '\\frac{1}{2}', displayMode: false },
        bubbles: true,
        composed: true,
      })
    );
    await el.updateComplete;

    expect(ta.value).toBe('keep-$\\frac{1}{2}$');
  });

  it('wraps display-mode results in a $$ block and appends when the pane is hidden', async () => {
    const el = mountScratchpad();
    await el.updateComplete;

    el.insertLatexFormula('\\int_0^1 x\\,dx', true);
    await el.updateComplete;

    // tabMode defaults to 'latex', so the textarea is mounted and receives the block
    expect(shadowTextarea(el).value).toBe('\n$$\n\\int_0^1 x\\,dx\n$$\n');
  });
});
