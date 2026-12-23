// Unified user snippets & LaTeX macros store shared across Monaco editor,
// editor toolbar, Markdown block editor, and LaTeX builder.

import {
  buildKatexMacros,
  exportMacrosAsPreamble,
  loadLatexBuilderStore,
  normalizeMacroName,
  saveLatexBuilderStore,
  type LatexUserMacro,
} from '../components/viewer/viewer-latex-builder/latex-storage';

export type UserSnippetCategory = 'section' | 'theorem' | 'math' | 'custom';

export interface UserSnippet {
  id: string;
  trigger: string;
  label: string;
  body: string;
  category: UserSnippetCategory;
  description?: string;
}

const SNIPPETS_STORAGE_KEY = 'matanviewer_user_snippets_v1';

export const DEFAULT_USER_SNIPPETS: UserSnippet[] = [
  {
    id: 'snip-def',
    trigger: 'опр',
    label: 'Определение',
    category: 'theorem',
    description: 'Блок определения со ссылкой на номер',
    body: '**Определение 1.1 (название).** $x \\in \\RR$ — ...',
  },
  {
    id: 'snip-thm',
    trigger: 'теор',
    label: 'Теорема + доказательство',
    category: 'theorem',
    description: 'Формулировка теоремы и каркас доказательства',
    body: '**Теорема 1.1 (название).** Пусть ... Тогда ...\n\n**Доказательство.** ...\n∎',
  },
  {
    id: 'snip-section',
    trigger: 'разд',
    label: 'Раздел лекции',
    category: 'section',
    description: 'Шаблон раздела с блоком содержания',
    body: '## 1.1. Название раздела\n\n**Содержание раздела**\n\n- *Первый пункт*\n- *Второй пункт*\n\n---\n\n',
  },
  {
    id: 'snip-plot',
    trigger: 'plot',
    label: 'Интерактивный график',
    category: 'math',
    description: 'Блок графика с параметром',
    body: '```plot\nx: [-5, 5]\ny: [-3, 3]\na = [0, 3] value=1 step=0.2\ngrid: true\nf(x) = a * sin(x)\n```',
  },
  {
    id: 'snip-callout',
    trigger: 'callout',
    label: 'Выноска [!NOTE]',
    category: 'custom',
    description: 'Информационная заметка',
    body: '> [!NOTE] Замечание\n> Важное пояснение к материалу.',
  },
];

const listeners = new Set<() => void>();

export function subscribeUserSnippets(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notifyChange() {
  for (const fn of listeners) {
    try {
      fn();
    } catch {
      // ignore subscriber errors
    }
  }
}

export function loadUserSnippets(): UserSnippet[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return [...DEFAULT_USER_SNIPPETS];
    }
    const raw = window.localStorage.getItem(SNIPPETS_STORAGE_KEY);
    if (!raw) return [...DEFAULT_USER_SNIPPETS];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...DEFAULT_USER_SNIPPETS];
    const valid = parsed.filter(
      (item): item is UserSnippet =>
        Boolean(
          item &&
            typeof item.id === 'string' &&
            typeof item.trigger === 'string' &&
            typeof item.label === 'string' &&
            typeof item.body === 'string',
        ),
    );
    return valid;
  } catch {
    return [...DEFAULT_USER_SNIPPETS];
  }
}

export function saveUserSnippets(snippets: UserSnippet[]): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(SNIPPETS_STORAGE_KEY, JSON.stringify(snippets));
    }
  } catch {
    // ignore quota errors
  }
  notifyChange();
}

export function addUserSnippet(input: Omit<UserSnippet, 'id'>): UserSnippet[] {
  const list = loadUserSnippets();
  const next: UserSnippet = {
    ...input,
    id: `snip-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    trigger: input.trigger.trim(),
    label: input.label.trim(),
  };
  const updated = [next, ...list];
  saveUserSnippets(updated);
  return updated;
}

export function removeUserSnippet(id: string): UserSnippet[] {
  const updated = loadUserSnippets().filter((s) => s.id !== id);
  saveUserSnippets(updated);
  return updated;
}

export function resetDefaultSnippets(): UserSnippet[] {
  const updated = [...DEFAULT_USER_SNIPPETS];
  saveUserSnippets(updated);
  return updated;
}

// Bridge directly to latex-storage.ts so LaTeX Builder, Preview, Export & Settings share one list
export function loadUserMacros(): LatexUserMacro[] {
  return loadLatexBuilderStore().macros;
}

export function addUserMacro(name: string, expansion: string, description?: string): LatexUserMacro[] {
  const clean = normalizeMacroName(name);
  if (!clean || !expansion.trim()) return loadUserMacros();
  const store = loadLatexBuilderStore();
  const filtered = store.macros.filter((m) => normalizeMacroName(m.name) !== clean);
  const next: LatexUserMacro = {
    id: `mac-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name: clean,
    expansion: expansion.trim(),
    description: description?.trim() || undefined,
  };
  const updated = { ...store, macros: [next, ...filtered] };
  saveLatexBuilderStore(updated);
  notifyChange();
  return updated.macros;
}

export function removeUserMacro(id: string): LatexUserMacro[] {
  const store = loadLatexBuilderStore();
  const updated = { ...store, macros: store.macros.filter((m) => m.id !== id) };
  saveLatexBuilderStore(updated);
  notifyChange();
  return updated.macros;
}

export function getAllKatexMacros(): Record<string, string> {
  return buildKatexMacros(loadUserMacros());
}

export function getCombinedPreamble(): string {
  return exportMacrosAsPreamble(loadUserMacros());
}

export type { LatexUserMacro };
