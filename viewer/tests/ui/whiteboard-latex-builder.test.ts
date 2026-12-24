// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-whiteboard/viewer-whiteboard';

afterEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
});

// the whiteboard formula dialogs («Новая формула LaTeX» / «Редактировать
// формулу») were replaced by the shared <viewer-latex-builder> modal; this
// guards the integration: the builder is embedded, opens per placement and
// its latex-insert result lands on the board as a formula element.
describe('viewer-whiteboard → shared LaTeX builder', () => {
  it('embeds the builder, opens it per placement and stores the inserted formula', async () => {
    const el = document.createElement('viewer-whiteboard') as HTMLElement & {
      open?: boolean;
      updateComplete?: Promise<boolean>;
    };
    el.open = true; // render() is gated on open
    document.body.appendChild(el);
    await el.updateComplete;

    const builder = el.shadowRoot?.querySelector('viewer-latex-builder') as
      | (HTMLElement & { open?: boolean; initialLatex?: string })
      | null;
    expect(builder).toBeTruthy();
    expect(builder!.open).toBe(false);

    const wb = el as unknown as {
      formulaEditor: {
        editingId: string | null;
        x: number;
        y: number;
        latex: string;
        colorIndex: number;
        scale: number;
      } | null;
      deck: { slides: Array<{ id: string; formulas: Array<{ latex: string }> }> };
      applyFormulaBuilder(detail: { latex: string; displayMode: boolean }): void;
    };

    // formula-tool placement: the builder opens with an empty draft
    wb.formulaEditor = { editingId: null, x: 0.5, y: 0.5, latex: '', colorIndex: 0, scale: 1.15 };
    await el.updateComplete;
    expect(builder!.open).toBe(true);
    expect(builder!.initialLatex).toBe('');

    wb.applyFormulaBuilder({ latex: 'x^2 + 1', displayMode: true });
    await el.updateComplete;

    expect(builder!.open).toBe(false);
    const formulas = wb.deck.slides[0]?.formulas ?? [];
    expect(formulas).toHaveLength(1);
    expect(formulas[0].latex).toBe('x^2 + 1');
  });
});