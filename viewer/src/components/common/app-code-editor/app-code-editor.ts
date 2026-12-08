import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type * as Monaco from 'monaco-editor';
import EditorWorker from 'monaco-editor/editor/editor.worker?worker';
import TsWorker from 'monaco-editor/language/typescript/ts.worker?worker';
import JsonWorker from 'monaco-editor/language/json/json.worker?worker';
import styles from './app-code-editor.css';

// detail of the `change` event (named event-detail interface, AGENTS.md §6)
export interface CodeEditorChangeDetail {
  value: string;
}

export interface CodeEditorImagePasteDetail {
  name: string;
  base64: string;
  mimeType: string;
}

// Monaco is loaded lazily (dynamic import splits it into its own chunk). Its CSS
// cannot rely on bundler css-import injection: the project's litCssPlugin turns
// every .css import into a lit CSSResult that is never injected, and shadow DOM
// does not see head styles anyway. So the component ships the aggregated
// monaco stylesheet (min/vs/editor/editor.main.css, same MIT package) as inline
// text and injects it into every instance's shadow root; Monaco's own dynamic
// theme rules are injected into the same shadow root by the library.
import monacoCssText from '../../../../node_modules/monaco-editor/min/vs/editor/editor.main.css?inline';

let monacoPromise: Promise<typeof Monaco> | null = null;

function loadMonaco(): Promise<typeof Monaco> {
  if (!monacoPromise) {
    monacoPromise = import('monaco-editor');
  }
  return monacoPromise;
}

// The bundler inlines the package's codicon.ttf into this css import as a base64
// data URL, and Chrome never loads an @font-face declared inside a shadow root:
// every codicon icon (find widget, suggest widget, scrollbars) renders as a tofu
// box. The font is self-hosted from the same package at /fonts/codicon.ttf and
// declared in src/index.css (document scope); shadow trees resolve font-family
// against the document font set, so Monaco's `.codicon` rules only need the dead
// data-URL rule stripped from the injected stylesheet.
function stripCodiconFace(cssText: string): string {
  return cssText.replace(/@font-face\{font-family:codicon;[^}]*\}/, '');
}

const monacoShadowCss = stripCodiconFace(monacoCssText);

// Custom CSS layer appended after Monaco's bundled CSS in both shadowRoot and
// widgetsLayer so hardcoded VS Code hex values (QuickInput highlights, keybinding
// badges, default Segoe UI widget fonts, context menu shadows/radii) follow the
// active application theme tokens cleanly.
const monacoThemeOverridesCss = `
.monaco-component,
.monaco-component.context-view.fixed,
.quick-input-widget,
.monaco-menu {
  font-family: var(--font-sans, 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
}
.context-view.monaco-menu-container {
  border-radius: var(--radius-md, 8px);
  box-shadow: var(--shadow-lg, 0 10px 25px rgba(0, 0, 0, 0.35));
}
.monaco-menu {
  border-radius: var(--radius-md, 8px);
}
.monaco-menu .monaco-action-bar.vertical {
  padding: 4px 0;
}
.monaco-menu .monaco-action-bar.vertical .action-menu-item {
  border-radius: var(--radius-sm, 6px);
}
.monaco-menu .monaco-action-bar.vertical .action-item.disabled .action-label,
.monaco-menu .monaco-action-bar.vertical .action-item.disabled .keybinding {
  color: var(--vscode-disabledForeground) !important;
}
.monaco-menu .monaco-action-bar.vertical .keybinding {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 0.75em;
  color: var(--vscode-descriptionForeground);
  opacity: 0.85;
}
.quick-input-widget {
  border-radius: var(--radius-lg, 12px) !important;
  box-shadow: var(--shadow-xl, 0 20px 30px rgba(0, 0, 0, 0.45)) !important;
  overflow: hidden;
}
.quick-input-widget .quick-input-titlebar {
  border-bottom: 1px solid var(--vscode-pickerGroup-border, var(--border-subtle, #334155));
}
.quick-input-widget .monaco-highlighted-label .highlight,
.vs .quick-input-widget .monaco-list-row.focused .monaco-highlighted-label .highlight,
.vs-dark .quick-input-widget .monaco-list-row.focused .monaco-highlighted-label .highlight,
.hc-black .quick-input-widget .monaco-list-row.focused .monaco-highlighted-label .highlight,
.hc-light .quick-input-widget .monaco-list-row.focused .monaco-highlighted-label .highlight {
  color: var(--vscode-list-highlightForeground, var(--accent-primary, #6366f1)) !important;
}
.monaco-keybinding > .monaco-keybinding-key {
  background-color: var(--vscode-keybindingLabel-background) !important;
  border-color: var(--vscode-keybindingLabel-border) !important;
  border-bottom-color: var(--vscode-keybindingLabel-bottomBorder) !important;
  color: var(--vscode-keybindingLabel-foreground) !important;
  box-shadow: none !important;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
}
`;

function injectMonacoStyles(shadowRoot: ShadowRoot) {
  const base = document.createElement('style');
  base.setAttribute('data-monaco-base', '');
  base.textContent = monacoShadowCss;
  shadowRoot.appendChild(base);

  const overrides = document.createElement('style');
  overrides.setAttribute('data-monaco-overrides', '');
  overrides.textContent = monacoThemeOverridesCss;
  shadowRoot.appendChild(overrides);
}

// Monaco's overflow/context widgets (context menus, find-widget tooltips, suggest
// popups) render inside the shadow root: they paint in the component's stacking
// context and get covered by the modal surface. A light-DOM layer anchored at the
// editor host rect hosts the context-view element — Monaco positions widget
// children with offsets relative to that anchor, so geometry is preserved. Styles
// (including dynamic .monaco-colors) are synchronized into this layer so menus
// and popups receive up-to-date --vscode-* CSS custom properties.
const widgetsLayers = new WeakMap<ShadowRoot, HTMLElement>();

function syncWidgetsLayer(
  shadowRoot: ShadowRoot,
  hostEl: HTMLElement,
  baseTheme: Monaco.editor.BuiltinTheme = 'vs-dark'
): HTMLElement {
  let layer = widgetsLayers.get(shadowRoot);
  if (!layer) {
    layer = document.createElement('div');
    const st = document.createElement('style');
    st.setAttribute('data-monaco-base', '');
    st.textContent = monacoShadowCss;
    layer.appendChild(st);
    // hover tooltips must not wrap: a two-line tooltip ("Close (Escape)") grows
    // downward over the find widget's ✕ button and swallows its clicks. One line
    // keeps the tooltip above the toolbar, click-through restored. The workbench
    // hover rule sets white-space: pre-wrap with higher specificity, so nowrap is
    // important.
    const nowrap = document.createElement('style');
    nowrap.setAttribute('data-monaco-nowrap', '');
    nowrap.textContent =
      '.monaco-hover .markdown-hover > .hover-contents:not(.code-hover-contents)' +
      '{ word-wrap: normal; overflow-wrap: normal; white-space: nowrap; }' +
      '.monaco-hover .hover-contents { white-space: nowrap !important; }';
    layer.appendChild(nowrap);

    const overrides = document.createElement('style');
    overrides.setAttribute('data-monaco-overrides', '');
    overrides.textContent = monacoThemeOverridesCss;
    layer.appendChild(overrides);

    document.body.appendChild(layer);
    widgetsLayers.set(shadowRoot, layer);
  }
  layer.className = `monaco-component ${baseTheme}`;
  const r = hostEl.getBoundingClientRect();
  layer.style.cssText =
    'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width +
    'px;height:' + r.height + 'px;z-index:10000;pointer-events:none;' +
    'color:var(--vscode-foreground, var(--text-primary));';
  // marker for the modal portal's Escape guard: keys typed in this layer belong to
  // the code editor (find widget, suggest popup, context menu), not to the modal
  layer.setAttribute('data-code-editor-widgets', '');
  return layer;
}

function removeWidgetsLayer(shadowRoot: ShadowRoot) {
  const layer = widgetsLayers.get(shadowRoot);
  if (layer) {
    layer.remove();
    widgetsLayers.delete(shadowRoot);
  }
}

// Monaco injects runtime styles (context-view popup layer, global menu styles,
// widget motion rules) into document.head; shadow DOM does not see head styles, so
// matching styles are mirrored (and updated in place when mutated) inside every
// mounted instance's shadow root right before the overrides block.
const editorShadowRoots = new Set<ShadowRoot>();
const headStyleClones = new WeakMap<HTMLStyleElement, WeakMap<ShadowRoot, HTMLStyleElement>>();

function isMonacoHeadStyle(style: HTMLStyleElement): boolean {
  if (style.hasAttribute('data-vite-dev-id') || style.hasAttribute('data-monaco-context-layer')) {
    return false;
  }
  const text = style.textContent || '';
  return (
    text.includes('.monaco-') ||
    text.includes('.context-view') ||
    text.includes('.quick-input') ||
    text.includes('.codicon') ||
    text.includes('--vscode-')
  );
}

function syncHeadStyleToRoot(src: HTMLStyleElement, sr: ShadowRoot) {
  let rootMap = headStyleClones.get(src);
  if (!rootMap) {
    rootMap = new WeakMap<ShadowRoot, HTMLStyleElement>();
    headStyleClones.set(src, rootMap);
  }
  let clone = rootMap.get(sr);
  const text = src.textContent || '';
  if (!clone || !clone.isConnected) {
    clone = document.createElement('style');
    clone.setAttribute('data-monaco-head-mirror', '');
    clone.textContent = text;
    const overrides = sr.querySelector('style[data-monaco-overrides]');
    if (overrides) {
      sr.insertBefore(clone, overrides);
    } else {
      sr.appendChild(clone);
    }
    rootMap.set(sr, clone);
  } else if (clone.textContent !== text) {
    clone.textContent = text;
  }
}

function syncAllHeadStyles(targetRoot?: ShadowRoot) {
  const headStyles = Array.from(document.head.querySelectorAll('style'));
  const roots = targetRoot ? [targetRoot] : Array.from(editorShadowRoots);
  for (const s of headStyles) {
    if (isMonacoHeadStyle(s)) {
      for (const sr of roots) {
        syncHeadStyleToRoot(s, sr);
      }
    }
  }
}

let headObserverStarted = false;

function startHeadObserver() {
  if (headObserverStarted) {
    return;
  }
  headObserverStarted = true;
  syncAllHeadStyles();
  const observer = new MutationObserver((records) => {
    for (const rec of records) {
      if (rec.type === 'childList') {
        for (const node of Array.from(rec.addedNodes)) {
          if (node instanceof HTMLStyleElement && isMonacoHeadStyle(node)) {
            for (const sr of editorShadowRoots) {
              syncHeadStyleToRoot(node, sr);
            }
          }
        }
        if (rec.target instanceof HTMLStyleElement && isMonacoHeadStyle(rec.target)) {
          for (const sr of editorShadowRoots) {
            syncHeadStyleToRoot(rec.target, sr);
          }
        }
      } else if (rec.type === 'characterData') {
        const parentStyle = rec.target.parentElement;
        if (parentStyle instanceof HTMLStyleElement && isMonacoHeadStyle(parentStyle)) {
          for (const sr of editorShadowRoots) {
            syncHeadStyleToRoot(parentStyle, sr);
          }
        }
      }
    }
  });
  observer.observe(document.head, { childList: true, subtree: true, characterData: true });
}

function registerShadowRoot(shadowRoot: ShadowRoot) {
  editorShadowRoots.add(shadowRoot);
  startHeadObserver();
  ensureContextViewLayer();
  syncAllHeadStyles(shadowRoot);
}

// Monaco's body-level context-view host (popups that leave the editor DOM) sits
// below the modal portal (z-index 9000), so suggestion and hover popups opened
// inside a modal render under the modal surface. A head style lifts the layer
// above every portal entry; it is a plain element without the vite dev id.
let contextViewLayerAdded = false;

function ensureContextViewLayer() {
  if (contextViewLayerAdded) {
    return;
  }
  contextViewLayerAdded = true;
  const st = document.createElement('style');
  st.setAttribute('data-monaco-context-layer', '');
  st.textContent = '.context-view { z-index: 10000; }';
  document.head.appendChild(st);
}

// Monaco validates every theme color with /^#?([0-9a-fA-F]{6})([0-9a-fA-F]{2})?$/ —
// a shorthand token value (#fff) or rgba() throws "Illegal value for token color".
function hexOf(color: string, fallback = '#1e1e1e'): string {
  const t = color.trim();
  const hex = t.replace(/^#/, '');
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    return '#' + hex;
  }
  if (/^[0-9a-fA-F]{8}$/.test(hex)) {
    return '#' + hex;
  }
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    return '#' + hex.split('').map((c) => c + c).join('');
  }
  if (/^[0-9a-fA-F]{4}$/.test(hex)) {
    const rgb = hex.slice(0, 3).split('').map((c) => c + c).join('');
    return '#' + rgb + hex[3] + hex[3];
  }
  const m = t.match(/^rgba?\(([^)]*)\)$/);
  if (m) {
    const parts = m[1].split(/[,\s/]+/).filter((s) => s !== '').map(parseFloat);
    if (parts.length >= 3 && parts.slice(0, 3).every((n) => Number.isFinite(n))) {
      const h = (n: number) =>
        Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, '0');
      let out = '#' + h(parts[0]) + h(parts[1]) + h(parts[2]);
      if (parts.length >= 4 && Number.isFinite(parts[3])) {
        out += h(Math.max(0, Math.min(1, parts[3])) * 255);
      }
      return out;
    }
  }
  return fallback;
}

function alphaHex(color: string, alpha2: string): string {
  return color.slice(0, 7) + alpha2;
}

interface ThemePalette {
  bg: string;
  elevated: string;
  canvas: string;
  subtle: string;
  hover: string;
  active: string;
  fg: string;
  fgSecondary: string;
  muted: string;
  borderSubtle: string;
  borderStrong: string;
  accent: string;
  onAccent: string;
}

const DARK_PALETTE: ThemePalette = {
  bg: '#111827',
  elevated: '#162032',
  canvas: '#090d16',
  subtle: '#1a2438',
  hover: '#223049',
  active: '#2b3d5c',
  fg: '#f8fafc',
  fgSecondary: '#94a3b8',
  muted: '#64748b',
  borderSubtle: '#1e293b',
  borderStrong: '#334155',
  accent: '#6366f1',
  onAccent: '#ffffff',
};

const LIGHT_PALETTE: ThemePalette = {
  bg: '#ffffff',
  elevated: '#ffffff',
  canvas: '#f8fafc',
  subtle: '#f1f5f9',
  hover: '#e2e8f0',
  active: '#cbd5e1',
  fg: '#0f172a',
  fgSecondary: '#475569',
  muted: '#64748b',
  borderSubtle: '#e2e8f0',
  borderStrong: '#cbd5e1',
  accent: '#6366f1',
  onAccent: '#ffffff',
};

let themeSeq = 0;

// Each instance owns its theme name: monaco.editor.defineTheme is global, so
// per-instance names keep independent theme properties isolated when needed.
function defineAppTheme(
  monaco: typeof Monaco,
  host: HTMLElement,
  dark: boolean,
  name: string
): Monaco.editor.BuiltinTheme {
  const isDocDark = document.documentElement.classList.contains('dark');
  const useTokens = dark === isDocDark;
  const isHighContrast =
    useTokens && document.documentElement.getAttribute('data-theme') === 'high-contrast';
  const baseTheme: Monaco.editor.BuiltinTheme = isHighContrast
    ? dark
      ? 'hc-black'
      : 'hc-light'
    : dark
    ? 'vs-dark'
    : 'vs';

  const fallback = dark ? DARK_PALETTE : LIGHT_PALETTE;
  const cs = getComputedStyle(host);
  const tok = (token: string, fb: string) => hexOf(cs.getPropertyValue(token) || fb, fb);

  const p: ThemePalette = useTokens
    ? {
        bg: tok('--bg-surface', fallback.bg),
        elevated: tok('--bg-surface-elevated', fallback.elevated),
        canvas: tok('--bg-canvas', fallback.canvas),
        subtle: tok('--bg-subtle', fallback.subtle),
        hover: tok('--bg-hover', fallback.hover),
        active: tok('--bg-active', fallback.active),
        fg: tok('--text-primary', fallback.fg),
        fgSecondary: tok('--text-secondary', fallback.fgSecondary),
        muted: tok('--text-muted', fallback.muted),
        borderSubtle: tok('--border-subtle', fallback.borderSubtle),
        borderStrong: tok('--border-strong', fallback.borderStrong),
        accent: tok('--accent-primary', fallback.accent),
        onAccent: tok('--text-on-accent', fallback.onAccent),
      }
    : fallback;

  const colors: Record<string, string> = {
    'foreground': p.fg,
    'disabledForeground': alphaHex(p.muted, '99'),
    'descriptionForeground': p.fgSecondary,
    'focusBorder': p.accent,
    'widget.border': p.borderStrong,
    'widget.shadow': dark ? '#00000080' : '#0f172a24',
    'selection.background': alphaHex(p.accent, '40'),

    'editor.background': p.bg,
    'editor.foreground': p.fg,
    'editorLineNumber.foreground': p.muted,
    'editorLineNumber.activeForeground': p.fg,
    'editor.lineHighlightBackground': p.subtle,
    'editor.selectionBackground': alphaHex(p.accent, dark ? '38' : '2c'),
    'editor.inactiveSelectionBackground': alphaHex(p.accent, dark ? '22' : '1a'),
    'editor.selectionHighlightBackground': alphaHex(p.borderSubtle, '70'),
    'editor.findMatchBackground': alphaHex(p.accent, '48'),
    'editor.findMatchHighlightBackground': alphaHex(p.accent, '28'),
    'editor.findMatchBorder': p.accent,
    'editorCursor.foreground': p.accent,
    'editorGutter.background': p.bg,
    'editorBracketMatch.background': alphaHex(p.accent, '26'),
    'editorBracketMatch.border': p.accent,

    'editorWidget.background': p.elevated,
    'editorWidget.foreground': p.fg,
    'editorWidget.border': p.borderStrong,
    'editorHoverWidget.background': p.elevated,
    'editorHoverWidget.foreground': p.fg,
    'editorHoverWidget.border': p.borderStrong,
    'editorSuggestWidget.background': p.elevated,
    'editorSuggestWidget.foreground': p.fg,
    'editorSuggestWidget.border': p.borderStrong,
    'editorSuggestWidget.selectedBackground': p.hover,
    'editorSuggestWidget.selectedForeground': p.fg,
    'editorSuggestWidget.highlightForeground': p.accent,
    'editorSuggestWidget.focusHighlightForeground': p.accent,

    // Context menu (.context-view / .monaco-menu)
    'menu.background': p.elevated,
    'menu.foreground': p.fg,
    'menu.border': p.borderStrong,
    'menu.separatorBackground': p.borderSubtle,
    'menu.selectionBackground': p.hover,
    'menu.selectionForeground': p.fg,
    'menu.selectionBorder': isHighContrast ? p.accent : p.hover,

    // Command palette & Quick Pick (.quick-input-widget)
    'quickInput.background': p.elevated,
    'quickInput.foreground': p.fg,
    'quickInputTitle.background': p.subtle,
    'quickInputList.focusBackground': p.hover,
    'quickInputList.focusForeground': p.fg,
    'quickInputList.focusIconForeground': p.accent,
    'quickInputList.focusHighlightForeground': p.accent,
    'pickerGroup.border': p.borderSubtle,
    'pickerGroup.foreground': p.accent,

    // Lists & dropdowns inside widgets
    'list.hoverBackground': p.hover,
    'list.hoverForeground': p.fg,
    'list.activeSelectionBackground': p.active,
    'list.activeSelectionForeground': p.fg,
    'list.inactiveSelectionBackground': p.subtle,
    'list.inactiveSelectionForeground': p.fg,
    'list.focusBackground': p.hover,
    'list.focusForeground': p.fg,
    'list.focusOutline': isHighContrast ? p.accent : alphaHex(p.accent, '66'),
    'list.highlightForeground': p.accent,
    'list.focusHighlightForeground': p.accent,
    'dropdown.background': p.elevated,
    'dropdown.foreground': p.fg,
    'dropdown.border': p.borderStrong,

    // Inputs, toggles, buttons, badges, keybindings
    'input.background': p.canvas,
    'input.foreground': p.fg,
    'input.border': p.borderStrong,
    'input.placeholderForeground': p.muted,
    'inputOption.activeBorder': p.accent,
    'inputOption.activeBackground': alphaHex(p.accent, '2e'),
    'inputOption.activeForeground': p.fg,
    'button.background': p.accent,
    'button.foreground': p.onAccent,
    'button.hoverBackground': p.accent,
    'badge.background': p.accent,
    'badge.foreground': p.onAccent,
    'progressBar.background': p.accent,
    'keybindingLabel.background': p.subtle,
    'keybindingLabel.foreground': p.fgSecondary,
    'keybindingLabel.border': p.borderSubtle,
    'keybindingLabel.bottomBorder': p.borderStrong,

    // Scrollbars
    'scrollbar.shadow': '#00000000',
    'scrollbarSlider.background': alphaHex(p.muted, '55'),
    'scrollbarSlider.hoverBackground': alphaHex(p.muted, '85'),
    'scrollbarSlider.activeBackground': alphaHex(p.muted, 'b5'),
  };

  if (isHighContrast) {
    colors['contrastBorder'] = p.borderStrong;
    colors['contrastActiveBorder'] = p.accent;
  }

  monaco.editor.defineTheme(name, {
    base: baseTheme,
    inherit: true,
    rules: [],
    colors,
  });

  return baseTheme;
}

let workerEnvConfigured = false;
let latexCompletionRegistered = false;

const LATEX_SNIPPETS: { label: string; insertText: string; detail: string }[] = [
  { label: '\\mathbb{R}', insertText: '\\mathbb{R}', detail: 'Вещественные числа ℝ' },
  { label: '\\mathbb{N}', insertText: '\\mathbb{N}', detail: 'Натуральные числа ℕ' },
  { label: '\\mathbb{Z}', insertText: '\\mathbb{Z}', detail: 'Целые числа ℤ' },
  { label: '\\mathbb{Q}', insertText: '\\mathbb{Q}', detail: 'Рациональные числа ℚ' },
  { label: '\\mathbb{C}', insertText: '\\mathbb{C}', detail: 'Комплексные числа ℂ' },
  { label: '\\mathcal{P}', insertText: '\\mathcal{P}($1)', detail: 'Булеан / семейство' },
  { label: '\\forall', insertText: '\\forall ', detail: 'Квантор всеобщности ∀' },
  { label: '\\exists', insertText: '\\exists ', detail: 'Квантор существования ∃' },
  { label: '\\varepsilon', insertText: '\\varepsilon', detail: 'Эпсилон ε' },
  { label: '\\delta', insertText: '\\delta', detail: 'Дельта δ' },
  { label: '\\varphi', insertText: '\\varphi', detail: 'Фи φ' },
  { label: '\\lambda', insertText: '\\lambda', detail: 'Лямбда λ' },
  { label: '\\infty', insertText: '\\infty', detail: 'Бесконечность ∞' },
  { label: '\\varnothing', insertText: '\\varnothing', detail: 'Пустое множество ∅' },
  { label: '\\in', insertText: '\\in ', detail: 'Принадлежит ∈' },
  { label: '\\notin', insertText: '\\notin ', detail: 'Не принадлежит ∉' },
  { label: '\\subseteq', insertText: '\\subseteq ', detail: 'Подмножество ⊆' },
  { label: '\\subset', insertText: '\\subset ', detail: 'Строгое подмножество ⊂' },
  { label: '\\cup', insertText: '\\cup ', detail: 'Объединение ∪' },
  { label: '\\cap', insertText: '\\cap ', detail: 'Пересечение ∩' },
  { label: '\\setminus', insertText: '\\setminus ', detail: 'Разность множеств \\' },
  { label: '\\le', insertText: '\\le ', detail: 'Меньше или равно ≤' },
  { label: '\\ge', insertText: '\\ge ', detail: 'Больше или равно ≥' },
  { label: '\\neq', insertText: '\\neq ', detail: 'Не равно ≠' },
  { label: '\\approx', insertText: '\\approx ', detail: 'Приближённо равно ≈' },
  { label: '\\equiv', insertText: '\\equiv ', detail: 'Тождественно / сравнимо ≡' },
  { label: '\\to', insertText: '\\to ', detail: 'Стремится / отображение →' },
  { label: '\\mapsto', insertText: '\\mapsto ', detail: 'Отображает ↦' },
  { label: '\\Rightarrow', insertText: '\\Rightarrow ', detail: 'Следует ⇒' },
  { label: '\\Leftrightarrow', insertText: '\\Leftrightarrow ', detail: 'Равносильно ⇔' },
  { label: '\\frac', insertText: '\\frac{$1}{$2}', detail: 'Дробь a/b' },
  { label: '\\sqrt', insertText: '\\sqrt{$1}', detail: 'Квадратный корень' },
  { label: '\\lim', insertText: '\\lim_{$1 \\to $2} ', detail: 'Предел' },
  { label: '\\sum', insertText: '\\sum_{$1}^{$2} ', detail: 'Сумма' },
  { label: '\\prod', insertText: '\\prod_{$1}^{$2} ', detail: 'Произведение' },
  { label: '\\int', insertText: '\\int_{$1}^{$2} $3\\,dx', detail: 'Определённый интеграл' },
  { label: '\\sup', insertText: '\\sup ', detail: 'Супремум' },
  { label: '\\inf', insertText: '\\inf ', detail: 'Инфимум' },
  { label: '\\operatorname', insertText: '\\operatorname{$1}', detail: 'Оператор (Dom, sgn, …)' },
  { label: '\\text', insertText: '\\text{$1}', detail: 'Текст внутри формулы' },
  {
    label: '\\begin{cases}',
    insertText: '\\begin{cases}\n  $1, & $2 \\\\\\\\\n  $3, & $4\n\\end{cases}',
    detail: 'Фигурная скобка (кусочное задание)',
  },
  {
    label: '\\begin{pmatrix}',
    insertText: '\\begin{pmatrix}\n  $1 & $2 \\\\\\\\\n  $3 & $4\n\\end{pmatrix}',
    detail: 'Матрица в круглых скобках',
  },
];

function registerLatexCompletions(monaco: typeof Monaco) {
  if (latexCompletionRegistered) return;
  latexCompletionRegistered = true;
  monaco.languages.registerCompletionItemProvider('markdown', {
    triggerCharacters: ['\\'],
    provideCompletionItems: (model, position) => {
      const linePrefix = model.getValueInRange({
        startLineNumber: position.lineNumber,
        startColumn: 1,
        endLineNumber: position.lineNumber,
        endColumn: position.column,
      });
      const match = /\\[a-zA-Z]*$/.exec(linePrefix);
      if (!match) return { suggestions: [] };
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: position.column - match[0].length,
        endColumn: position.column,
      };
      return {
        suggestions: LATEX_SNIPPETS.map((item) => ({
          label: item.label,
          kind: monaco.languages.CompletionItemKind.Snippet,
          detail: item.detail,
          insertText: item.insertText,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          range,
        })),
      };
    },
  });
}

function configureWorkerEnv() {
  const env = self as { MonacoEnvironment?: unknown };
  if (workerEnvConfigured || env.MonacoEnvironment) return;
  env.MonacoEnvironment = {
    getWorker: (_workerId: string, label: string) => {
      if (label === 'typescript' || label === 'javascript') return new TsWorker();
      if (label === 'json') return new JsonWorker();
      return new EditorWorker();
    },
  };
  workerEnvConfigured = true;
}

/**
 * Code editor for Markdown and programming languages, built on the MIT-licensed
 * Monaco Editor. The library is loaded lazily on first mount (own bundle chunk),
 * its styles are cloned into the shadow root, and the canonical control scale
 * applies through --code-editor-height (default 320px) and --code-editor-width
 * (default 100% — a definite width keeps Monaco's automaticLayout from feeding
 * its own measured size back into the host).
 *
 * Properties: value (synced both ways), language, theme (dark / light base of a
 * custom palette built from the application CSS tokens), readonly, fontSize. The
 * component emits the canonical change event with { value } on user edits;
 * getEditor() exposes the underlying Monaco instance for advanced use.
 */
@customElement('app-code-editor')
export class AppCodeEditor extends LitElement {
  @property({ type: String }) value: string = '';
  @property({ type: String }) language: string = 'typescript';
  @property({ type: String, reflect: true }) theme: 'dark' | 'light' = 'dark';
  @property({ type: Boolean, reflect: true }) readonly: boolean = false;
  @property({ type: Number, attribute: 'font-size' }) fontSize: number = 14;
  // line numbers gutter on the left edge; markdown editors turn it off
  @property({ type: String, attribute: 'line-numbers' }) lineNumbers: 'on' | 'off' = 'on';
  // soft word wrapping; markdown editors wrap so no horizontal scrollbar appears
  @property({ type: String, attribute: 'word-wrap' }) wordWrap: 'on' | 'off' = 'off';
  // code folding arrows in the left margin; markdown editors turn them off
  @property({ type: Boolean, reflect: true }) folding: boolean = true;

  @state() private ready: boolean = false;

  private editor: Monaco.editor.IStandaloneCodeEditor | null = null;
  private layerResizeHandler: (() => void) | null = null;
  private layerObserver: ResizeObserver | null = null;
  private contextViewObserver: MutationObserver | null = null;
  private docThemeObserver: MutationObserver | null = null;
  private mirrorStylesFn: (() => void) | null = null;
  private themeRefreshRaf: number | null = null;
  private currentBaseTheme: Monaco.editor.BuiltinTheme = 'vs-dark';
  private internalValueSet = false;
  private suppressScrollEvent = false;
  private pendingRevealLine: number | null = null;
  private pasteCleanup: (() => void) | null = null;
  // per-instance Monaco theme name (theme definitions are global in Monaco)
  private themeName = '';

  static styles = styles;

  render() {
    return html`
      <div class="editor-wrap">
        <div class="editor-host"></div>
        ${this.ready ? nothing : html`<div class="loading-overlay" aria-hidden="true"></div>`}
      </div>
    `;
  }

  protected async firstUpdated() {
    const monaco = await loadMonaco();
    if (!this.isConnected) return;

    const root = this.shadowRoot!;
    injectMonacoStyles(root);
    registerShadowRoot(root);

    configureWorkerEnv();
    registerLatexCompletions(monaco);

    this.themeName = 'projectflow-' + ++themeSeq;
    this.currentBaseTheme = defineAppTheme(monaco, this, this.theme === 'dark', this.themeName);

    const hostEl = root.querySelector('.editor-host') as HTMLElement;
    // Monaco renders its widgets (find-widget tooltips, suggest popups, context
    // menus) inside the shadow root, where they paint in the component's stacking
    // context and get covered by the modal surface. fixedOverflowWidgets makes them
    // position:fixed; overflowWidgetsDomNode moves them into the light-DOM layer
    // anchored at the editor host rect, and the context-view element is relocated
    // to the same anchor so context menus and hover tooltips escape the shadow tree.
    const widgetsLayer = syncWidgetsLayer(root, hostEl, this.currentBaseTheme);
    const editor = monaco.editor.create(hostEl, {
      value: this.value,
      language: this.language,
      theme: this.themeName,
      readOnly: this.readonly,
      fontSize: this.fontSize,
      fontFamily: "'JetBrains Mono', monospace",
      lineNumbers: this.lineNumbers,
      wordWrap: this.wordWrap,
      folding: this.folding,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      automaticLayout: true,
      renderLineHighlight: 'all',
      padding: { top: 8, bottom: 8 },
      scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
      fixedOverflowWidgets: true,
      overflowWidgetsDomNode: widgetsLayer,
    });
    this.editor = editor;

    // Reconcile every dynamic <style> in shadowRoot (notably Monaco's
    // `.monaco-colors` sheet and head-mirrored runtime styles) into widgetsLayer
    // in place so theme changes immediately update `--vscode-*` CSS variables
    // for relocated `.context-view` menus without leaving stale theme sheets.
    const layerStyleClones = new Map<HTMLStyleElement, HTMLStyleElement>();
    const mirrorStylesToLayer = () => {
      const overridesNode = widgetsLayer.querySelector('style[data-monaco-overrides]');
      const activeSources = new Set<HTMLStyleElement>();
      for (const st of Array.from(root.querySelectorAll('style'))) {
        if (st.hasAttribute('data-monaco-base') || st.hasAttribute('data-monaco-overrides')) {
          continue;
        }
        // Only mirror top-level shadow styles and head mirrors (widget-owned
        // stylesheets inside overflow/context containers stay inside their DOM).
        if (st.parentNode !== root) {
          continue;
        }
        activeSources.add(st);
        const text = st.textContent || '';
        let clone = layerStyleClones.get(st);
        if (!clone || !clone.isConnected) {
          clone = document.createElement('style');
          if (st.className) clone.className = st.className;
          clone.setAttribute('data-monaco-shadow-mirror', '');
          clone.textContent = text;
          if (overridesNode) {
            widgetsLayer.insertBefore(clone, overridesNode);
          } else {
            widgetsLayer.appendChild(clone);
          }
          layerStyleClones.set(st, clone);
        } else if (clone.textContent !== text) {
          clone.textContent = text;
        }
      }
      for (const [src, clone] of Array.from(layerStyleClones.entries())) {
        if (!activeSources.has(src)) {
          clone.remove();
          layerStyleClones.delete(src);
        }
      }
    };
    this.mirrorStylesFn = mirrorStylesToLayer;

    const relocateContextView = () => {
      const cv = root.querySelector('.context-view') as HTMLElement | null;
      if (cv && cv.parentElement !== widgetsLayer) {
        cv.style.pointerEvents = 'auto';
        widgetsLayer.appendChild(cv);
      }
      mirrorStylesToLayer();
    };

    relocateContextView();
    const contextViewWatcher = new MutationObserver(relocateContextView);
    contextViewWatcher.observe(root, { childList: true, subtree: true, characterData: true });
    this.contextViewObserver = contextViewWatcher;

    // Re-sync Monaco's custom theme even when switching between themes of the same
    // light/dark family (dark → cyberpunk → matrix → high-contrast, light → barbie)
    // or changing accent colors, background presets, and custom color overrides.
    const docThemeWatcher = new MutationObserver(() => {
      this.scheduleThemeRefresh();
    });
    docThemeWatcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-accent', 'data-bg', 'class', 'style'],
    });
    this.docThemeObserver = docThemeWatcher;

    const syncLayer = () => syncWidgetsLayer(root, hostEl, this.currentBaseTheme);
    // the layer anchor follows every host geometry change (modal open, layout, resize)
    const observer = new ResizeObserver(syncLayer);
    observer.observe(hostEl);
    this.layerObserver = observer;
    window.addEventListener('resize', syncLayer);
    this.layerResizeHandler = syncLayer;

    editor.onDidChangeModelContent(() => {
      const v = editor.getValue();
      this.internalValueSet = true;
      this.value = v;
      this.dispatchEvent(
        new CustomEvent<CodeEditorChangeDetail>('change', {
          detail: { value: v },
          bubbles: true,
          composed: true,
        })
      );
    });

    editor.onDidScrollChange((e) => {
      if (!e.scrollTopChanged || this.suppressScrollEvent) return;
      const layoutHeight = editor.getLayoutInfo().height;
      const maxScroll = Math.max(0, e.scrollHeight - layoutHeight);
      const fraction = maxScroll > 0 ? Math.min(1, Math.max(0, e.scrollTop / maxScroll)) : 0;
      this.dispatchEvent(
        new CustomEvent<{ fraction: number }>('editor-scroll', {
          detail: { fraction },
          bubbles: true,
          composed: true,
        })
      );
    });

    const onPaste = (e: ClipboardEvent) => {
      if (this.readonly || !e.clipboardData) return;
      const items = Array.from(e.clipboardData.items ?? []);
      const imgItem = items.find((item) => item.kind === 'file' && item.type.startsWith('image/'));
      const file = imgItem?.getAsFile();
      if (!file) return;
      e.preventDefault();
      e.stopPropagation();
      const mimeType = file.type || 'image/png';
      const rawExt = mimeType.split('/')[1]?.split('+')[0]?.toLowerCase() || 'png';
      const ext = rawExt === 'jpeg' ? 'jpg' : rawExt;
      const fallbackName = `pasted-${Date.now()}.${ext}`;
      const name = file.name && file.name !== 'image.png' ? file.name : fallbackName;
      void file.arrayBuffer().then((buf) => {
        const bytes = new Uint8Array(buf);
        let binary = '';
        const chunk = 0x8000;
        for (let i = 0; i < bytes.length; i += chunk) {
          binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
        }
        const base64 = btoa(binary);
        this.dispatchEvent(
          new CustomEvent<CodeEditorImagePasteDetail>('image-paste', {
            detail: { name, base64, mimeType },
            bubbles: true,
            composed: true,
          })
        );
      });
    };
    hostEl.addEventListener('paste', onPaste, true);
    this.pasteCleanup = () => hostEl.removeEventListener('paste', onPaste, true);

    this.ready = true;
    if (this.pendingRevealLine !== null) {
      const targetLine = this.pendingRevealLine;
      this.pendingRevealLine = null;
      requestAnimationFrame(() => this.revealLine(targetLine));
    }
  }

  private scheduleThemeRefresh() {
    if (this.themeRefreshRaf !== null) {
      cancelAnimationFrame(this.themeRefreshRaf);
    }
    this.themeRefreshRaf = requestAnimationFrame(() => {
      this.themeRefreshRaf = null;
      void this.applyCurrentTheme();
    });
  }

  private async applyCurrentTheme() {
    if (!this.editor || !this.isConnected) return;
    const monaco = await loadMonaco();
    if (!this.editor || !this.isConnected) return;

    this.currentBaseTheme = defineAppTheme(monaco, this, this.theme === 'dark', this.themeName);
    this.editor.updateOptions({ theme: this.themeName });

    const root = this.shadowRoot;
    const hostEl = root?.querySelector('.editor-host') as HTMLElement | null;
    if (root && hostEl) {
      syncWidgetsLayer(root, hostEl, this.currentBaseTheme);
    }
    this.mirrorStylesFn?.();
  }

  protected updated(changed: Map<string, unknown>) {
    if (!this.editor) return;

    if (changed.has('value')) {
      if (this.internalValueSet) {
        this.internalValueSet = false;
      } else if (this.editor.getValue() !== this.value) {
        this.editor.setValue(this.value);
      }
    }
    if (changed.has('language')) {
      const model = this.editor.getModel();
      if (model && model.getLanguageId() !== this.language) {
        monacoSetLanguage(this.editor, this.language);
      }
    }
    if (changed.has('theme')) {
      this.scheduleThemeRefresh();
    }
    if (changed.has('readonly') || changed.has('fontSize')) {
      this.editor.updateOptions({
        readOnly: this.readonly,
        fontSize: this.fontSize,
      });
    }
    if (changed.has('lineNumbers') || changed.has('wordWrap') || changed.has('folding')) {
      this.editor.updateOptions({
        lineNumbers: this.lineNumbers,
        wordWrap: this.wordWrap,
        folding: this.folding,
      });
    }
  }

  // public API: the underlying Monaco instance (null before the lazy load finished)
  public getEditor(): Monaco.editor.IStandaloneCodeEditor | null {
    return this.editor;
  }

  // public API: open Monaco's built-in find widget (actions.find). No-op until
  // the lazy-loaded editor exists; Ctrl+F in the focused editor does the same.
  public openFind(): void {
    const action = this.editor?.getAction('actions.find');
    if (action) {
      void action.run();
    }
  }

  public setScrollFraction(fraction: number): void {
    if (!this.editor) return;
    const clamped = Math.min(1, Math.max(0, fraction));
    const maxScroll = Math.max(0, this.editor.getScrollHeight() - this.editor.getLayoutInfo().height);
    this.suppressScrollEvent = true;
    this.editor.setScrollTop(clamped * maxScroll);
    requestAnimationFrame(() => {
      this.suppressScrollEvent = false;
    });
  }

  public revealLine(lineNumber: number): void {
    if (!this.editor) {
      this.pendingRevealLine = lineNumber;
      return;
    }
    const lineCount = this.editor.getModel()?.getLineCount() ?? 1;
    const clamped = Math.max(1, Math.min(lineCount, Math.round(lineNumber)));
    this.editor.revealLineInCenter(clamped);
    this.editor.setPosition({ lineNumber: clamped, column: 1 });
    this.editor.focus();
  }

  public insertText(text: string): void {
    if (!this.editor) return;
    const model = this.editor.getModel();
    if (!model) return;
    const sel = this.editor.getSelection();
    const startOffset = sel
      ? model.getOffsetAt({ lineNumber: sel.startLineNumber, column: sel.startColumn })
      : model.getValueLength();
    const endOffset = sel
      ? model.getOffsetAt({ lineNumber: sel.endLineNumber, column: sel.endColumn })
      : model.getValueLength();
    const pos = model.getPositionAt(endOffset);
    this.editor.executeEdits('insert-text', [
      {
        range: {
          startLineNumber: sel ? sel.startLineNumber : pos.lineNumber,
          startColumn: sel ? sel.startColumn : pos.column,
          endLineNumber: sel ? sel.endLineNumber : pos.lineNumber,
          endColumn: sel ? sel.endColumn : pos.column,
        },
        text,
        forceMoveMarkers: true,
      },
    ]);
    const nextPos = model.getPositionAt(startOffset + text.length);
    this.editor.setPosition(nextPos);
    this.editor.focus();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    editorShadowRoots.delete(this.shadowRoot!);
    if (this.themeRefreshRaf !== null) {
      cancelAnimationFrame(this.themeRefreshRaf);
      this.themeRefreshRaf = null;
    }
    if (this.layerResizeHandler) {
      window.removeEventListener('resize', this.layerResizeHandler);
      this.layerResizeHandler = null;
    }
    if (this.layerObserver) {
      this.layerObserver.disconnect();
      this.layerObserver = null;
    }
    if (this.contextViewObserver) {
      this.contextViewObserver.disconnect();
      this.contextViewObserver = null;
    }
    if (this.docThemeObserver) {
      this.docThemeObserver.disconnect();
      this.docThemeObserver = null;
    }
    this.pasteCleanup?.();
    this.pasteCleanup = null;
    this.mirrorStylesFn = null;
    removeWidgetsLayer(this.shadowRoot!);
    if (this.editor) {
      this.editor.dispose();
      this.editor = null;
    }
  }
}

function monacoSetLanguage(editor: Monaco.editor.IStandaloneCodeEditor, language: string) {
  void import('monaco-editor').then((monaco) => {
    const model = editor.getModel();
    if (model) {
      monaco.editor.setModelLanguage(model, language);
    }
  });
}
