// @vitest-environment happy-dom
import { describe, expect, it, beforeEach } from 'vitest';
import {
  DEFAULT_USER_SNIPPETS,
  addUserMacro,
  addUserSnippet,
  getAllKatexMacros,
  getCombinedPreamble,
  loadUserSnippets,
  removeUserMacro,
  removeUserSnippet,
  resetDefaultSnippets,
} from '../src/domain/user-snippets.ts';

beforeEach(() => {
  window.localStorage.clear();
});

describe('user-snippets', () => {
  it('returns defaults initially and supports add/remove/reset', () => {
    const initial = loadUserSnippets();
    expect(initial.length).toBe(DEFAULT_USER_SNIPPETS.length);

    const added = addUserSnippet({
      trigger: 'лем',
      label: 'Лемма',
      category: 'theorem',
      body: '**Лемма 1.1.** ...',
    });
    expect(added.some((s) => s.trigger === 'лем')).toBe(true);
    const created = added.find((s) => s.trigger === 'лем')!;

    const afterRemove = removeUserSnippet(created.id);
    expect(afterRemove.some((s) => s.id === created.id)).toBe(false);

    const afterReset = resetDefaultSnippets();
    expect(afterReset.length).toBe(DEFAULT_USER_SNIPPETS.length);
  });

  it('syncs custom LaTeX macros with KaTeX map and preamble export', () => {
    const macros = addUserMacro('CC', '\\mathbb{C}', 'Комплексные числа');
    expect(macros.some((m) => m.name === 'CC')).toBe(true);

    const map = getAllKatexMacros();
    expect(map['\\CC']).toBe('\\mathbb{C}');
    expect(getCombinedPreamble()).toContain('\\newcommand{\\CC}{\\mathbb{C}}');

    const cc = macros.find((m) => m.name === 'CC')!;
    removeUserMacro(cc.id);
    expect(getAllKatexMacros()['\\CC']).toBeUndefined();
  });
});
