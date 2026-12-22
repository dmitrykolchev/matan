import { describe, expect, it } from 'vitest';
import { renderToString } from 'katex';
import {
  LATEX_SYMBOL_GROUPS,
  LATEX_TEMPLATES,
  findNextBracePlaceholder,
  insertLatexSnippet,
  stripMathDelimiters,
} from '../src/components/viewer/viewer-latex-builder/latex-catalog';

describe('LaTeX formula builder catalog', () => {
  it('renders every template with KaTeX throwOnError=true', () => {
    for (const tpl of LATEX_TEMPLATES) {
      expect(() =>
        renderToString(tpl.latex, {
          displayMode: true,
          throwOnError: true,
          output: 'html',
        }),
      ).not.toThrow(`Template "${tpl.id}" failed: ${tpl.latex}`);
    }
  });

  it('renders every symbol palette preview with KaTeX throwOnError=true', () => {
    for (const [tabId, groups] of Object.entries(LATEX_SYMBOL_GROUPS)) {
      for (const group of groups) {
        for (const item of group.items) {
          expect(() =>
            renderToString(item.preview, {
              displayMode: false,
              throwOnError: true,
              output: 'html',
            }),
          ).not.toThrow(`Symbol preview [${tabId}/${group.id}] "${item.en}" failed: ${item.preview}`);
        }
      }
    }
  });

  it('inserts snippets with $sel wrapping and $0 cursor placement', () => {
    const wrapped = insertLatexSnippet('a + x + b', 4, 5, '\\frac{$sel$0}{}');
    expect(wrapped.value).toBe('a + \\frac{x}{} + b');
    expect(wrapped.selectionStart).toBe(11);
    expect(wrapped.selectionEnd).toBe(11);

    const empty = insertLatexSnippet('', 0, 0, '\\sqrt[$0]{$sel}');
    expect(empty.value).toBe('\\sqrt[]{}');
    expect(empty.selectionStart).toBe(6);
  });

  it('jumps between empty {} placeholders wrapping around', () => {
    const expr = '\\frac{a}{} + \\sum_{}{ }';
    expect(findNextBracePlaceholder(expr, 0)).toBe(9);
    expect(findNextBracePlaceholder(expr, 9)).toBe(19);
    expect(findNextBracePlaceholder(expr, 19)).toBe(9);
    expect(findNextBracePlaceholder('x^2 + 1', 0)).toBeNull();
  });

  it('strips surrounding $$...$$ and $...$ delimiters', () => {
    expect(stripMathDelimiters('$$\n  x^2 + 1\n$$')).toEqual({ latex: 'x^2 + 1', displayMode: true });
    expect(stripMathDelimiters('$\\alpha + \\beta$')).toEqual({ latex: '\\alpha + \\beta', displayMode: false });
    expect(stripMathDelimiters('x^2 + y^2')).toEqual({ latex: 'x^2 + y^2', displayMode: null });
  });
});
