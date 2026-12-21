// Ambient typings for the monaco-editor internals used by
// restoreEditorHoverDelegate (app-code-editor) to repair the module-global
// hover-delegate factory after foreign standalone editors (the diff editor)
// are created or disposed. The package ships no .d.ts for these paths.
declare module 'monaco-editor/base/browser/ui/hover/hoverDelegateFactory' {
  export type HoverDelegateFactory = (
    placement: 'mouse' | 'element',
    enableInstantHover: boolean,
  ) => unknown;
  export function setHoverDelegateFactory(factory: HoverDelegateFactory): void;
}

declare module 'monaco-editor/platform/hover/browser/hover' {
  export const WorkbenchHoverDelegate: new (...args: any[]) => unknown;
}

// Side-effect module: importing it installs the Russian NLS message table
// into globalThis._VSCODE_NLS_MESSAGES (state/monaco-locale.ts).
declare module 'monaco-editor/nls/lang/ru.js';