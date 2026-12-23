// Local persistence for LaTeX Builder favorites, recent history, and custom course macros.

export interface SavedFormula {
  id: string;
  latex: string;
  label?: string;
  displayMode: boolean;
  updatedAt: number;
}

export interface LatexUserMacro {
  id: string;
  /** Command name without leading backslash, e.g. "RR" or "inner" */
  name: string;
  /** KaTeX expansion string, e.g. "\\mathbb{R}" or "\\langle #1, #2 \\rangle" */
  expansion: string;
  /** Optional number of macro arguments (0..9) */
  description?: string;
}

export interface LatexBuilderStoreState {
  favorites: SavedFormula[];
  history: SavedFormula[];
  macros: LatexUserMacro[];
}

const STORAGE_KEY = 'matanviewer_latex_builder_v1';
const MAX_HISTORY = 30;
const MAX_FAVORITES = 60;

export const DEFAULT_LATEX_MACROS: LatexUserMacro[] = [
  { id: 'def-rr', name: 'RR', expansion: '\\mathbb{R}', description: 'Множество вещественных чисел' },
  { id: 'def-nn', name: 'NN', expansion: '\\mathbb{N}', description: 'Множество натуральных чисел' },
  { id: 'def-zz', name: 'ZZ', expansion: '\\mathbb{Z}', description: 'Множество целых чисел' },
  { id: 'def-eps', name: 'eps', expansion: '\\varepsilon', description: 'Эпсилон' },
  { id: 'def-norm', name: 'norm', expansion: '\\left\\lVert #1 \\right\\rVert', description: 'Норма (1 аргумент)' },
  { id: 'def-abs', name: 'abs', expansion: '\\left\\lvert #1 \\right\\rvert', description: 'Модуль (1 аргумент)' },
];

export function emptyLatexBuilderStore(): LatexBuilderStoreState {
  return {
    favorites: [],
    history: [],
    macros: [...DEFAULT_LATEX_MACROS],
  };
}

export function loadLatexBuilderStore(): LatexBuilderStoreState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return emptyLatexBuilderStore();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyLatexBuilderStore();
    const parsed = JSON.parse(raw) as Partial<LatexBuilderStoreState>;
    const favorites = Array.isArray(parsed.favorites)
      ? parsed.favorites.filter(
          (item): item is SavedFormula =>
            Boolean(item && typeof item.id === 'string' && typeof item.latex === 'string'),
        )
      : [];
    const history = Array.isArray(parsed.history)
      ? parsed.history.filter(
          (item): item is SavedFormula =>
            Boolean(item && typeof item.id === 'string' && typeof item.latex === 'string'),
        )
      : [];
    const macros = Array.isArray(parsed.macros)
      ? parsed.macros.filter(
          (item): item is LatexUserMacro =>
            Boolean(item && typeof item.id === 'string' && typeof item.name === 'string' && typeof item.expansion === 'string'),
        )
      : [...DEFAULT_LATEX_MACROS];
    return { favorites, history, macros };
  } catch {
    return emptyLatexBuilderStore();
  }
}

export function saveLatexBuilderStore(state: LatexBuilderStoreState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function addFormulaToHistory(
  state: LatexBuilderStoreState,
  latex: string,
  displayMode: boolean,
): LatexBuilderStoreState {
  const trimmed = latex.trim();
  if (!trimmed) return state;
  const filtered = state.history.filter((f) => f.latex.trim() !== trimmed);
  const entry: SavedFormula = {
    id: `hist-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    latex: trimmed,
    displayMode,
    updatedAt: Date.now(),
  };
  return {
    ...state,
    history: [entry, ...filtered].slice(0, MAX_HISTORY),
  };
}

export function toggleFormulaFavorite(
  state: LatexBuilderStoreState,
  latex: string,
  displayMode: boolean,
  label?: string,
): { state: LatexBuilderStoreState; added: boolean } {
  const trimmed = latex.trim();
  if (!trimmed) return { state, added: false };
  const exists = state.favorites.some((f) => f.latex.trim() === trimmed);
  if (exists) {
    return {
      added: false,
      state: {
        ...state,
        favorites: state.favorites.filter((f) => f.latex.trim() !== trimmed),
      },
    };
  }
  const entry: SavedFormula = {
    id: `fav-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    latex: trimmed,
    label: label?.trim() || undefined,
    displayMode,
    updatedAt: Date.now(),
  };
  return {
    added: true,
    state: {
      ...state,
      favorites: [entry, ...state.favorites].slice(0, MAX_FAVORITES),
    },
  };
}

export function isFormulaFavorited(state: LatexBuilderStoreState, latex: string): boolean {
  const trimmed = latex.trim();
  if (!trimmed) return false;
  return state.favorites.some((f) => f.latex.trim() === trimmed);
}

export function normalizeMacroName(raw: string): string {
  return raw.trim().replace(/^\\+/, '').replace(/[^a-zA-Z]/g, '');
}

export function buildKatexMacros(macros: LatexUserMacro[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of macros) {
    const clean = normalizeMacroName(m.name);
    if (!clean || !m.expansion.trim()) continue;
    out[`\\${clean}`] = m.expansion;
  }
  return out;
}

export function exportMacrosAsPreamble(macros: LatexUserMacro[]): string {
  return macros
    .map((m) => {
      const clean = normalizeMacroName(m.name);
      if (!clean) return '';
      const argMatches = m.expansion.match(/#([1-9])/g) ?? [];
      const maxArg = argMatches.reduce((mx, tok) => Math.max(mx, Number(tok[1])), 0);
      const arity = maxArg > 0 ? `[${maxArg}]` : '';
      return `\\newcommand{\\${clean}}${arity}{${m.expansion}}`;
    })
    .filter(Boolean)
    .join('\n');
}
