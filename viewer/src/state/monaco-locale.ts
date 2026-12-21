// Monaco's npm ESM build resolves its UI strings (context menu, find widget,
// notifications…) through a global NLS message table: every localize() call
// reads globalThis._VSCODE_NLS_MESSAGES live, falling back to the English
// string when the table is absent. The package ships per-language tables under
// nls/lang/<lang>.js — importing one installs it into that global. English is
// the built-in fallback, so clearing the table restores it.
import type { SupportedLang } from '../types';

let applied: SupportedLang | null = null;

export async function applyMonacoLocale(lang: SupportedLang): Promise<void> {
  if (applied === lang) return;
  const g = globalThis as {
    _VSCODE_NLS_MESSAGES?: string[];
    _VSCODE_NLS_LANGUAGE?: string;
  };
  if (lang === 'ru') {
    // Side-effect module: assigns globalThis._VSCODE_NLS_MESSAGES from the
    // package's own Russian table (exports map "./*" -> "./esm/vs/*").
    await import('monaco-editor/nls/lang/ru.js');
    g._VSCODE_NLS_LANGUAGE = 'ru';
  } else {
    delete g._VSCODE_NLS_MESSAGES;
    g._VSCODE_NLS_LANGUAGE = 'en';
  }
  applied = lang;
}