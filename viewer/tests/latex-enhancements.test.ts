import { describe, expect, it } from 'vitest';
import {
  addFormulaToHistory,
  buildKatexMacros,
  emptyLatexBuilderStore,
  exportMacrosAsPreamble,
  isFormulaFavorited,
  normalizeMacroName,
  toggleFormulaFavorite,
} from '../src/components/viewer/viewer-latex-builder/latex-storage';
import {
  fillDiagonalMatrix,
  fillIdentityMatrix,
  fillIndexedMatrix,
  fillZeroMatrix,
  generateMatrixLatex,
  resizeMatrixCells,
} from '../src/components/viewer/viewer-latex-builder/latex-matrix-helper';
import { replaceDisplayMathInSource } from '../src/components/viewer/controllers/latex-controller';

describe('latex-storage', () => {
  it('manages history, favorites, and macro exports', () => {
    let state = emptyLatexBuilderStore();
    state = addFormulaToHistory(state, 'x^2 + 1', true);
    state = addFormulaToHistory(state, '\\int_0^1 x\\,dx', true);
    expect(state.history.length).toBe(2);
    expect(state.history[0].latex).toBe('\\int_0^1 x\\,dx');

    const added = toggleFormulaFavorite(state, 'x^2 + 1', true, 'Квадрат');
    expect(added.added).toBe(true);
    state = added.state;
    expect(isFormulaFavorited(state, 'x^2 + 1')).toBe(true);

    const removed = toggleFormulaFavorite(state, 'x^2 + 1', true);
    expect(removed.added).toBe(false);
    expect(isFormulaFavorited(removed.state, 'x^2 + 1')).toBe(false);

    expect(normalizeMacroName('RR')).toBe('RR');
    expect(normalizeMacroName('\\eps')).toBe('eps');
    const macros = buildKatexMacros([{ id: '1', name: '\\eps', expansion: '\\varepsilon' }]);
    expect(macros['\\eps']).toBe('\\varepsilon');
    const preamble = exportMacrosAsPreamble([{ id: '1', name: '\\eps', expansion: '\\varepsilon' }]);
    expect(preamble).toContain('\\newcommand{\\eps}{\\varepsilon}');
  });
});

describe('latex-matrix-helper', () => {
  it('resizes, fills, and generates matrix/cases LaTeX', () => {
    const id = fillIdentityMatrix(3, 3);
    expect(generateMatrixLatex('pmatrix', 3, 3, id)).toContain('\\begin{pmatrix}');
    expect(generateMatrixLatex('pmatrix', 3, 3, id)).toContain('1 & 0 & 0');

    const resized = resizeMatrixCells([['a', 'b']], 2, 3, 'pmatrix');
    expect(resized.length).toBe(2);
    expect(resized[0].length).toBe(3);
    expect(resized[0][1]).toBe('b');

    expect(fillZeroMatrix(2, 2)[1][1]).toBe('0');
    expect(fillDiagonalMatrix(2, 2)[1][1]).toBe('\\lambda_2');
    expect(fillIndexedMatrix(2, 2)[1][0]).toBe('a_{21}');
    expect(generateMatrixLatex('cases', 2, 2, [['x', 'x \\ge 0'], ['-x', 'x < 0']])).toContain('\\begin{cases}');
  });
});

describe('replaceDisplayMathInSource', () => {
  it('replaces a single-line or multi-line display math block cleanly', () => {
    const doc = [
      '# Title',
      'Intro',
      '$$a^2 + b^2 = c^2$$',
      'Outro',
    ].join('\n');
    const updated = replaceDisplayMathInSource(doc, { latex: 'a^2 + b^2 = c^2', startLine: 3 }, 'E = mc^2', true);
    expect(updated).toContain('E = mc^2');
    expect(updated).not.toContain('a^2 + b^2 = c^2');

    const multi = [
      '$$',
      'x = 1',
      '$$',
    ].join('\n');
    const updatedMulti = replaceDisplayMathInSource(multi, { latex: 'x = 1', startLine: 1 }, 'x = 2', true);
    expect(updatedMulti).toContain('x = 2');
  });
});
