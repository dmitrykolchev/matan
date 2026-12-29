import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type * as Monaco from 'monaco-editor';
import EditorWorker from 'monaco-editor/editor/editor.worker?worker';
import TsWorker from 'monaco-editor/language/typescript/ts.worker?worker';
import JsonWorker from 'monaco-editor/language/json/json.worker?worker';
import styles from './app-code-editor.css';
import { expandDottedOptions, sanitizeEditorOptions } from '../../../domain/monaco-options';
import { loadUserMacros, loadUserSnippets } from '../../../domain/user-snippets';

// detail of the `change` event (named event-detail interface, AGENTS.md §6)
export interface CodeEditorChangeDetail {
  value: string;
}

export interface CodeEditorImagePasteDetail {
  name: string;
  base64: string;
  mimeType: string;
}

export interface CodeEditorSelectionDetail {
  hasSelection: boolean;
  text: string;
  startLine: number;
  endLine: number;
}

export interface CodeEditorAskAiDetail {
  text: string;
  blockLine: number;
}

export interface CodeEditorRange {
  startLine: number;
  startColumn: number;
  endLine: number;
  endColumn: number;
}

export interface CodeEditorRewriteTarget extends CodeEditorRange {
  text: string;
  isParagraphFallback: boolean;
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

export function loadMonaco(): Promise<typeof Monaco> {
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

export function injectMonacoStyles(shadowRoot: ShadowRoot) {
  // re-initialization after a portal reconnect must not stack duplicates
  shadowRoot.querySelector('style[data-monaco-base]')?.remove();
  shadowRoot.querySelector('style[data-monaco-overrides]')?.remove();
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
  // Monaco scopes most widget rules under a .monaco-editor ancestor (suggest
  // panel background/border, hover border/color, list row colors), so widgets
  // hosted here — outside the editor's .monaco-editor container — would never
  // match them. Tagging the layer as a .monaco-editor re-enables those rules
  // for everything it hosts; the base .monaco-editor rule is neutralised by
  // the patch below, because the layer must stay transparent and click-through
  // instead of painting an editor surface over the editor. Re-asserted on
  // every sync so a layer that outlived a code update heals.
  layer.className = `monaco-component monaco-editor ${baseTheme}`;
  if (!layer.querySelector('style[data-layer-patch]')) {
    const patch = document.createElement('style');
    patch.setAttribute('data-layer-patch', '');
    patch.textContent = '[data-code-editor-widgets].monaco-editor{background-color:transparent;}';
    const overrides = layer.querySelector('style[data-monaco-overrides]');
    if (overrides) {
      layer.insertBefore(patch, overrides);
    } else {
      layer.appendChild(patch);
    }
  }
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

export function registerShadowRoot(shadowRoot: ShadowRoot) {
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

// Every value handed to monaco.editor.defineTheme must match the library's
// validator /^#?([0-9A-Fa-f]{6})([0-9A-Fa-f]{2})?$/ — six hex digits, optionally
// plus two alpha digits. Shorthand (#fff) or rgb()/rgba() throw "Illegal value
// for token color" and break editor creation. alpha() composes translucent
// eight-digit variants of six-digit palette colors; validatedThemeColors()
// re-checks every map entry against the same regex before defineTheme sees it.
function alpha(hex: string, a: number): string {
  const base = /^#[0-9a-fA-F]{6}/.test(hex) ? hex.slice(0, 7) : '#000000';
  const aa = Math.round(Math.max(0, Math.min(1, a)) * 255)
    .toString(16)
    .padStart(2, '0');
  return base + aa;
}

const MONACO_THEME_COLOR = /^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/;

function validatedThemeColors(colors: Record<string, string>, fallback: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [id, value] of Object.entries(colors)) {
    out[id] = MONACO_THEME_COLOR.test(value) ? value : fallback;
  }
  return out;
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
  accentHover: string;
  error: string;
  warning: string;
  info: string;
  success: string;
  onAccent: string;
  onWarning: string;
  shadow: string;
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
  accentHover: '#4f46e5',
  error: '#f87171',
  warning: '#fbbf24',
  info: '#38bdf8',
  success: '#34d399',
  onAccent: '#ffffff',
  onWarning: '#111827',
  shadow: '#000000a6',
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
  accentHover: '#4f46e5',
  error: '#dc2626',
  warning: '#d97706',
  info: '#0284c7',
  success: '#059669',
  onAccent: '#ffffff',
  onWarning: '#ffffff',
  shadow: '#0f172a1f',
};

// Categorical hues not derived from app tokens (chart series, bracket pair
// guides) — they encode meaning rather than theme, so both bases share them.
const CHART_HUES = {
  red: '#ef4444',
  green: '#22c55e',
  blue: '#3b82f6',
  yellow: '#eab308',
  orange: '#f97316',
  purple: '#a855f7',
};

const BRACKET_HUES = ['#6366f1', '#22c55e', '#e879f9', '#f59e0b', '#38bdf8', '#fb7185'];

// Full-registry theme colors: every ID Monaco's standalone bundle registers
// (vs/platform/theme/common/colors/*, vs/editor/common/core/editorColorRegistry.js,
// contrib registries) so widgets and overlays adapt to the app theme, not just
// the core editor keys. symbolIcon.* are intentionally left to the base theme:
// they carry language semantics (class / method / field hues), the same category
// as syntax token rules, which are inherited as well. confetti.* is registered
// only since monaco 0.58 and stays out while the package is on 0.57.
function appThemeColors(p: ThemePalette, dark: boolean): Record<string, string> {
  return {
    // --- base / workbench text & surfaces ---
    foreground: p.fg,
    strongForeground: p.fg,
    disabledForeground: alpha(p.muted, 0.6),
    errorForeground: p.error,
    descriptionForeground: p.fgSecondary,
    'icon.foreground': p.muted,
    focusBorder: p.accent,
    'selection.background': alpha(p.accent, 0.25),
    'textSeparator.foreground': p.borderSubtle,
    'textLink.foreground': p.accent,
    'textLink.activeForeground': p.accentHover,
    'textPreformat.foreground': p.fg,
    'textPreformat.background': p.subtle,
    'textPreformat.border': p.borderSubtle,
    'textBlockQuote.background': p.subtle,
    'textBlockQuote.border': p.accent,
    'textCodeBlock.background': p.subtle,
    'widget.shadow': p.shadow,
    'widget.border': p.borderStrong,
    'actionBar.toggledBackground': alpha(p.accent, 0.2),

    // --- badges & status ---
    'badge.background': p.accent,
    'badge.foreground': p.onAccent,
    'activityErrorBadge.background': p.error,
    'activityErrorBadge.foreground': p.onAccent,
    'activityWarningBadge.background': p.warning,
    'activityWarningBadge.foreground': p.onWarning,
    'progressBar.background': p.accent,
    'problemsErrorIcon.foreground': p.error,
    'problemsWarningIcon.foreground': p.warning,
    'problemsInfoIcon.foreground': p.info,
    'search.resultsInfoForeground': p.muted,

    // --- breadcrumbs ---
    'breadcrumb.background': p.elevated,
    'breadcrumb.foreground': p.muted,
    'breadcrumb.focusForeground': p.accent,
    'breadcrumb.activeSelectionForeground': p.accent,
    'breadcrumbPicker.background': p.elevated,

    // --- buttons ---
    'button.background': p.accent,
    'button.border': p.accent,
    'button.foreground': p.onAccent,
    'button.hoverBackground': p.accentHover,
    'button.separator': alpha(p.onAccent, 0.4),
    'button.secondaryBackground': p.subtle,
    'button.secondaryBorder': p.borderSubtle,
    'button.secondaryForeground': p.fg,
    'button.secondaryHoverBackground': p.subtle,

    // --- charts (categorical series + chrome) ---
    'chart.axis': p.muted,
    'chart.guide': alpha(p.muted, 0.3),
    'chart.line': p.accent,
    'charts.foreground': p.fg,
    'charts.lines': alpha(p.muted, 0.4),
    'charts.red': CHART_HUES.red,
    'charts.green': CHART_HUES.green,
    'charts.blue': CHART_HUES.blue,
    'charts.yellow': CHART_HUES.yellow,
    'charts.orange': CHART_HUES.orange,
    'charts.purple': CHART_HUES.purple,

    // --- checkbox & radio ---
    'checkbox.background': p.elevated,
    'checkbox.border': p.borderSubtle,
    'checkbox.foreground': p.fg,
    'checkbox.selectBackground': p.accent,
    'checkbox.selectBorder': p.accent,
    'checkbox.disabled.background': p.subtle,
    'checkbox.disabled.foreground': alpha(p.muted, 0.6),
    'radio.activeBackground': alpha(p.accent, 0.2),
    'radio.activeBorder': p.accent,
    'radio.activeForeground': p.accent,
    'radio.inactiveBackground': p.elevated,
    'radio.inactiveBorder': p.borderSubtle,
    'radio.inactiveForeground': p.muted,
    'radio.inactiveHoverBackground': p.subtle,

    // --- diff editor ---
    'diffEditor.border': p.borderSubtle,
    'diffEditor.diagonalFill': alpha(p.muted, 0.2),
    'diffEditor.insertedLineBackground': alpha(p.success, 0.12),
    'diffEditor.insertedTextBackground': alpha(p.success, 0.18),
    'diffEditor.insertedTextBorder': alpha(p.success, 0.5),
    'diffEditor.removedLineBackground': alpha(p.error, 0.12),
    'diffEditor.removedTextBackground': alpha(p.error, 0.18),
    'diffEditor.removedTextBorder': alpha(p.error, 0.5),
    'diffEditor.move.border': alpha(p.accent, 0.5),
    'diffEditor.moveActive.border': p.accent,
    'diffEditor.unchangedCodeBackground': alpha(p.borderSubtle, 0.12),
    'diffEditor.unchangedRegionBackground': p.bg,
    'diffEditor.unchangedRegionForeground': p.muted,
    'diffEditor.unchangedRegionShadow': p.shadow,
    'diffEditorGutter.insertedLineBackground': alpha(p.success, 0.25),
    'diffEditorGutter.removedLineBackground': alpha(p.error, 0.25),
    'diffEditorOverview.insertedForeground': p.success,
    'diffEditorOverview.removedForeground': p.error,

    // --- dropdown ---
    'dropdown.background': p.elevated,
    'dropdown.border': p.borderStrong,
    'dropdown.foreground': p.fg,
    'dropdown.listBackground': p.elevated,

    // --- editor core ---
    'editor.background': p.bg,
    'editor.foreground': p.fg,
    'editor.compositionBorder': alpha(p.accent, 0.8),
    'editor.lineHighlightBackground': p.subtle,
    'editor.lineHighlightBorder': '#00000000',
    'editor.inactiveLineHighlightBackground': p.subtle,
    'editor.selectionBackground': alpha(p.accent, dark ? 0.22 : 0.17),
    'editor.selectionForeground': p.fg,
    'editor.inactiveSelectionBackground': alpha(p.accent, dark ? 0.13 : 0.1),
    'editor.selectionHighlightBackground': alpha(p.borderSubtle, 0.44),
    'editor.selectionHighlightBorder': p.borderSubtle,
    'editor.wordHighlightBackground': alpha(p.accent, 0.12),
    'editor.wordHighlightBorder': alpha(p.accent, 0.35),
    'editor.wordHighlightStrongBackground': alpha(p.accent, 0.2),
    'editor.wordHighlightStrongBorder': alpha(p.accent, 0.5),
    'editor.wordHighlightTextBackground': alpha(p.accent, 0.1),
    'editor.wordHighlightTextBorder': alpha(p.accent, 0.3),
    'editor.symbolHighlightBackground': alpha(p.accent, 0.25),
    'editor.symbolHighlightBorder': alpha(p.accent, 0.5),
    'editor.rangeHighlightBackground': alpha(p.accent, 0.1),
    'editor.rangeHighlightBorder': alpha(p.accent, 0.3),
    'editor.hoverHighlightBackground': alpha(p.accent, 0.1),
    'editor.linkedEditingBackground': alpha(p.accent, 0.08),

    // --- find widget ---
    'editor.findMatchBackground': alpha(p.accent, 0.28),
    'editor.findMatchBorder': p.accent,
    'editor.findMatchForeground': p.fg,
    'editor.findMatchHighlightBackground': alpha(p.accent, 0.16),
    'editor.findMatchHighlightBorder': alpha(p.accent, 0.5),
    'editor.findMatchHighlightForeground': p.fg,
    'editor.findRangeHighlightBackground': alpha(p.accent, 0.12),
    'editor.findRangeHighlightBorder': alpha(p.accent, 0.35),
    'searchEditor.findMatchBackground': alpha(p.accent, 0.28),
    'searchEditor.findMatchBorder': p.accent,

    // --- folding & snippets ---
    'editor.foldBackground': alpha(p.muted, 0.1),
    'editor.foldPlaceholderForeground': p.muted,
    'editor.snippetTabstopHighlightBackground': alpha(p.accent, 0.15),
    'editor.snippetTabstopHighlightBorder': alpha(p.accent, 0.5),
    'editor.snippetFinalTabstopHighlightBackground': alpha(p.accent, 0.3),
    'editor.snippetFinalTabstopHighlightBorder': p.accent,

    // --- text decorations ---
    'editor.placeholder.foreground': alpha(p.muted, 0.75),
    'editorUnicodeHighlight.background': alpha(p.warning, 0.2),
    'editorUnicodeHighlight.border': p.warning,
    'editorUnnecessaryCode.border': '#00000000',
    // opacity carrier: alpha channel is the unwanted-code dimming (monaco
    // defaults #000a dark / #0007 light)
    'editorUnnecessaryCode.opacity': dark ? '#000000aa' : '#00000077',
    'editorGhostText.background': '#00000000',
    'editorGhostText.border': '#00000000',
    'editorGhostText.foreground': alpha(p.muted, 0.75),
    'editorWhitespace.foreground': alpha(p.muted, 0.5),
    'editorWordWrapIndicator.foreground': p.muted,

    // --- cursor & multi-cursor ---
    'editorCursor.background': '#00000000',
    'editorCursor.foreground': p.accent,
    'editorMultiCursor.primary.background': p.accent,
    'editorMultiCursor.primary.foreground': '#00000000',
    'editorMultiCursor.secondary.background': alpha(p.accent, 0.55),
    'editorMultiCursor.secondary.foreground': '#00000000',

    // --- line numbers & gutter ---
    'editorLineNumber.foreground': p.muted,
    'editorLineNumber.activeForeground': p.fg,
    'editorLineNumber.dimmedForeground': alpha(p.muted, 0.6),
    'editorActiveLineNumber.foreground': p.fg,
    'editorGutter.background': p.bg,
    'editorGutter.foldingControlForeground': p.muted,
    'editorRuler.foreground': alpha(p.muted, 0.4),
    'editorCodeLens.foreground': p.muted,
    'editorIndentGuide.background': alpha(p.muted, 0.2),
    'editorIndentGuide.background1': alpha(p.muted, 0.2),
    'editorIndentGuide.background2': alpha(p.muted, 0.2),
    'editorIndentGuide.background3': alpha(p.muted, 0.2),
    'editorIndentGuide.background4': alpha(p.muted, 0.2),
    'editorIndentGuide.background5': alpha(p.muted, 0.2),
    'editorIndentGuide.background6': alpha(p.muted, 0.2),
    'editorIndentGuide.activeBackground': alpha(p.muted, 0.45),
    'editorIndentGuide.activeBackground1': alpha(p.muted, 0.45),
    'editorIndentGuide.activeBackground2': alpha(p.muted, 0.45),
    'editorIndentGuide.activeBackground3': alpha(p.muted, 0.45),
    'editorIndentGuide.activeBackground4': alpha(p.muted, 0.45),
    'editorIndentGuide.activeBackground5': alpha(p.muted, 0.45),
    'editorIndentGuide.activeBackground6': alpha(p.muted, 0.45),

    // --- brackets ---
    'editorBracketMatch.background': alpha(p.accent, 0.15),
    'editorBracketMatch.border': p.accent,
    'editorBracketMatch.foreground': p.accent,
    'editorBracketHighlight.foreground1': BRACKET_HUES[0],
    'editorBracketHighlight.foreground2': BRACKET_HUES[1],
    'editorBracketHighlight.foreground3': BRACKET_HUES[2],
    'editorBracketHighlight.foreground4': BRACKET_HUES[3],
    'editorBracketHighlight.foreground5': BRACKET_HUES[4],
    'editorBracketHighlight.foreground6': BRACKET_HUES[5],
    'editorBracketHighlight.unexpectedBracket.foreground': p.error,
    'editorBracketPairGuide.background1': alpha(BRACKET_HUES[0], 0.35),
    'editorBracketPairGuide.background2': alpha(BRACKET_HUES[1], 0.35),
    'editorBracketPairGuide.background3': alpha(BRACKET_HUES[2], 0.35),
    'editorBracketPairGuide.background4': alpha(BRACKET_HUES[3], 0.35),
    'editorBracketPairGuide.background5': alpha(BRACKET_HUES[4], 0.35),
    'editorBracketPairGuide.background6': alpha(BRACKET_HUES[5], 0.35),
    'editorBracketPairGuide.activeBackground1': alpha(BRACKET_HUES[0], 0.65),
    'editorBracketPairGuide.activeBackground2': alpha(BRACKET_HUES[1], 0.65),
    'editorBracketPairGuide.activeBackground3': alpha(BRACKET_HUES[2], 0.65),
    'editorBracketPairGuide.activeBackground4': alpha(BRACKET_HUES[3], 0.65),
    'editorBracketPairGuide.activeBackground5': alpha(BRACKET_HUES[4], 0.65),
    'editorBracketPairGuide.activeBackground6': alpha(BRACKET_HUES[5], 0.65),

    // --- diagnostics (squiggles, marker navigation) ---
    'editorError.background': alpha(p.error, 0.15),
    'editorError.border': alpha(p.error, 0.75),
    'editorError.foreground': p.error,
    'editorWarning.background': alpha(p.warning, 0.15),
    'editorWarning.border': alpha(p.warning, 0.75),
    'editorWarning.foreground': p.warning,
    'editorInfo.background': alpha(p.info, 0.15),
    'editorInfo.border': alpha(p.info, 0.75),
    'editorInfo.foreground': p.info,
    'editorHint.border': p.borderSubtle,
    'editorHint.foreground': p.muted,
    'editorMarkerNavigation.background': p.elevated,
    'editorMarkerNavigationError.background': alpha(p.error, 0.2),
    'editorMarkerNavigationError.headerBackground': alpha(p.error, 0.35),
    'editorMarkerNavigationWarning.background': alpha(p.warning, 0.2),
    'editorMarkerNavigationWarning.headerBackground': alpha(p.warning, 0.35),
    'editorMarkerNavigationInfo.background': alpha(p.info, 0.2),
    'editorMarkerNavigationInfo.headerBackground': alpha(p.info, 0.35),

    // --- light bulb ---
    'editorLightBulb.foreground': p.warning,
    'editorLightBulbAutoFix.foreground': p.muted,
    'editorLightBulbAi.foreground': p.accent,

    // --- hover widget ---
    'editorHoverWidget.background': p.elevated,
    'editorHoverWidget.border': p.borderStrong,
    'editorHoverWidget.foreground': p.fg,
    'editorHoverWidget.highlightForeground': p.accent,
    'editorHoverWidget.statusBarBackground': p.subtle,

    // --- suggest widget ---
    'editorSuggestWidget.background': p.elevated,
    'editorSuggestWidget.border': p.borderStrong,
    'editorSuggestWidget.foreground': p.fg,
    'editorSuggestWidget.selectedBackground': p.hover,
    'editorSuggestWidget.selectedForeground': p.fg,
    'editorSuggestWidget.selectedIconForeground': p.accent,
    'editorSuggestWidget.highlightForeground': p.accent,
    'editorSuggestWidget.focusHighlightForeground': p.accent,
    'editorSuggestWidget.focusOutline': p.accent,
    'editorSuggestWidgetStatus.foreground': p.muted,
    'editorActionList.background': p.elevated,
    'editorActionList.foreground': p.fg,
    'editorActionList.focusBackground': alpha(p.accent, 0.2),
    'editorActionList.focusForeground': p.fg,

    // --- inlay hints ---
    'editorInlayHint.background': alpha(p.muted, 0.1),
    'editorInlayHint.foreground': p.muted,
    'editorInlayHint.typeBackground': alpha(p.muted, 0.1),
    'editorInlayHint.typeForeground': p.muted,
    'editorInlayHint.parameterBackground': alpha(p.muted, 0.1),
    'editorInlayHint.parameterForeground': p.muted,

    // --- sticky scroll & widgets ---
    'editorStickyScroll.background': p.bg,
    'editorStickyScroll.border': p.borderSubtle,
    'editorStickyScroll.shadow': p.shadow,
    'editorStickyScrollGutter.background': p.bg,
    'editorStickyScrollHover.background': p.subtle,
    'editorWidget.background': p.elevated,
    'editorWidget.border': p.borderStrong,
    'editorWidget.foreground': p.fg,
    'editorWidget.resizeBorder': p.accent,

    // --- overview ruler ---
    'editorOverviewRuler.background': p.bg,
    'editorOverviewRuler.border': p.borderSubtle,
    'editorOverviewRuler.findMatchForeground': alpha(p.accent, 0.6),
    'editorOverviewRuler.selectionHighlightForeground': alpha(p.accent, 0.45),
    'editorOverviewRuler.rangeHighlightForeground': alpha(p.accent, 0.5),
    'editorOverviewRuler.wordHighlightForeground': alpha(p.accent, 0.5),
    'editorOverviewRuler.wordHighlightStrongForeground': alpha(p.accent, 0.7),
    'editorOverviewRuler.wordHighlightTextForeground': alpha(p.accent, 0.4),
    'editorOverviewRuler.bracketMatchForeground': p.accent,
    'editorOverviewRuler.errorForeground': p.error,
    'editorOverviewRuler.warningForeground': p.warning,
    'editorOverviewRuler.infoForeground': p.info,
    'editorOverviewRuler.currentContentForeground': p.accent,
    'editorOverviewRuler.incomingContentForeground': p.info,
    'editorOverviewRuler.commonContentForeground': p.muted,

    // --- links ---
    'editorLink.activeForeground': p.accentHover,

    // --- inline edits (AI ghost text areas) ---
    'inlineEdit.gutterIndicator.background': p.elevated,
    'inlineEdit.gutterIndicator.primaryBackground': alpha(p.accent, 0.2),
    'inlineEdit.gutterIndicator.primaryBorder': p.accent,
    'inlineEdit.gutterIndicator.primaryForeground': p.fg,
    'inlineEdit.gutterIndicator.secondaryBackground': p.subtle,
    'inlineEdit.gutterIndicator.secondaryBorder': p.borderSubtle,
    'inlineEdit.gutterIndicator.secondaryForeground': p.muted,
    'inlineEdit.gutterIndicator.successfulBackground': alpha(p.success, 0.2),
    'inlineEdit.gutterIndicator.successfulBorder': p.success,
    'inlineEdit.gutterIndicator.successfulForeground': p.fg,
    'inlineEdit.modifiedBackground': alpha(p.success, 0.1),
    'inlineEdit.modifiedBorder': alpha(p.success, 0.4),
    'inlineEdit.modifiedChangedLineBackground': alpha(p.success, 0.2),
    'inlineEdit.modifiedChangedTextBackground': alpha(p.success, 0.25),
    'inlineEdit.originalBackground': alpha(p.error, 0.1),
    'inlineEdit.originalBorder': alpha(p.error, 0.4),
    'inlineEdit.originalChangedLineBackground': alpha(p.error, 0.2),
    'inlineEdit.originalChangedTextBackground': alpha(p.error, 0.25),
    'inlineEdit.tabWillAcceptModifiedBorder': p.accent,
    'inlineEdit.tabWillAcceptOriginalBorder': p.accent,

    // --- inputs & validation ---
    'input.background': p.canvas,
    'input.border': p.borderStrong,
    'input.foreground': p.fg,
    'input.placeholderForeground': p.muted,
    'inputOption.activeBackground': alpha(p.accent, 0.18),
    'inputOption.activeBorder': p.accent,
    'inputOption.activeForeground': p.fg,
    'inputOption.hoverBackground': p.subtle,
    'inputValidation.errorBackground': alpha(p.error, 0.18),
    'inputValidation.errorBorder': p.error,
    'inputValidation.errorForeground': p.error,
    'inputValidation.warningBackground': alpha(p.warning, 0.18),
    'inputValidation.warningBorder': p.warning,
    'inputValidation.warningForeground': p.warning,
    'inputValidation.infoBackground': alpha(p.info, 0.18),
    'inputValidation.infoBorder': p.info,
    'inputValidation.infoForeground': p.info,

    // --- keybinding labels ---
    'keybindingLabel.background': p.subtle,
    'keybindingLabel.border': p.borderSubtle,
    'keybindingLabel.bottomBorder': p.borderStrong,
    'keybindingLabel.foreground': p.fgSecondary,

    // --- lists (suggest / quick pick internals) ---
    'list.activeSelectionBackground': p.active,
    'list.activeSelectionForeground': p.fg,
    'list.activeSelectionIconForeground': p.accent,
    'list.inactiveSelectionBackground': p.subtle,
    'list.inactiveSelectionForeground': p.fg,
    'list.inactiveSelectionIconForeground': p.muted,
    'list.focusBackground': p.hover,
    'list.focusForeground': p.fg,
    'list.focusOutline': alpha(p.accent, 0.4),
    'list.focusAndSelectionOutline': p.accent,
    'list.inactiveFocusBackground': alpha(p.accent, 0.08),
    'list.inactiveFocusOutline': alpha(p.accent, 0.4),
    'list.hoverBackground': p.hover,
    'list.hoverForeground': p.fg,
    'list.dropBackground': alpha(p.accent, 0.25),
    'list.dropBetweenBackground': p.accent,
    'list.highlightForeground': p.accent,
    'list.focusHighlightForeground': p.accent,
    'list.invalidItemForeground': p.error,
    'list.errorForeground': p.error,
    'list.warningForeground': p.warning,
    'list.deemphasizedForeground': p.muted,
    'list.filterMatchBackground': alpha(p.accent, 0.3),
    'list.filterMatchBorder': p.accent,
    'listFilterWidget.background': p.elevated,
    'listFilterWidget.outline': p.accent,
    'listFilterWidget.noMatchesOutline': p.error,
    'listFilterWidget.shadow': p.shadow,
    'quickInput.list.focusBackground': p.hover,
    'quickInputList.focusBackground': p.hover,
    'quickInputList.focusForeground': p.fg,
    'quickInputList.focusHighlightForeground': p.accent,
    'quickInputList.focusIconForeground': p.accent,

    // --- menus & toolbars ---
    'menu.background': p.elevated,
    'menu.border': p.borderStrong,
    'menu.foreground': p.fg,
    'menu.selectionBackground': p.hover,
    'menu.selectionForeground': p.fg,
    'menu.selectionBorder': p.hover,
    'menu.separatorBackground': p.borderSubtle,
    'toolbar.hoverBackground': p.subtle,
    'toolbar.hoverOutline': p.accent,
    'toolbar.activeBackground': alpha(p.accent, 0.15),

    // --- merge editor ---
    'merge.border': p.borderSubtle,
    'merge.currentHeaderBackground': alpha(p.accent, 0.2),
    'merge.currentContentBackground': p.bg,
    'merge.incomingHeaderBackground': alpha(p.info, 0.2),
    'merge.incomingContentBackground': p.bg,
    'merge.commonHeaderBackground': alpha(p.muted, 0.15),
    'merge.commonContentBackground': p.bg,

    // --- multi diff editor ---
    'multiDiffEditor.background': p.bg,
    'multiDiffEditor.border': p.borderSubtle,
    'multiDiffEditor.headerBackground': p.subtle,

    // --- minimap (disabled in this editor, mapped for completeness) ---
    'minimap.background': p.bg,
    // opacity carrier (monaco default #000f on both bases)
    'minimap.foregroundOpacity': '#000000f0',
    'minimap.errorHighlight': p.error,
    'minimap.warningHighlight': p.warning,
    'minimap.infoHighlight': p.info,
    'minimap.findMatchHighlight': alpha(p.accent, 0.6),
    'minimap.selectionOccurrenceHighlight': alpha(p.accent, 0.4),
    'minimap.selectionHighlight': alpha(p.accent, 0.3),
    'minimapSlider.background': alpha(p.muted, 0.2),
    'minimapSlider.hoverBackground': alpha(p.muted, 0.35),
    'minimapSlider.activeBackground': alpha(p.muted, 0.5),

    // --- peek view ---
    'peekView.border': p.borderSubtle,
    'peekViewEditor.background': p.bg,
    'peekViewEditor.matchHighlightBackground': alpha(p.accent, 0.3),
    'peekViewEditor.matchHighlightBorder': p.accent,
    'peekViewEditorGutter.background': p.bg,
    'peekViewEditorStickyScroll.background': p.bg,
    'peekViewEditorStickyScrollGutter.background': p.bg,
    'peekViewResult.background': p.elevated,
    'peekViewResult.fileForeground': p.muted,
    'peekViewResult.lineForeground': p.muted,
    'peekViewResult.matchHighlightBackground': alpha(p.accent, 0.3),
    'peekViewResult.selectionBackground': alpha(p.accent, 0.2),
    'peekViewResult.selectionForeground': p.fg,
    'peekViewTitle.background': p.subtle,
    'peekViewTitleDescription.foreground': p.muted,
    'peekViewTitleLabel.foreground': p.fg,

    // --- quick input & pickers ---
    'quickInput.background': p.elevated,
    'quickInput.foreground': p.fg,
    'quickInputTitle.background': p.subtle,
    'pickerGroup.border': p.borderSubtle,
    'pickerGroup.foreground': p.accent,

    // --- sash & scrollbars ---
    'sash.hoverBorder': p.accent,
    'scrollbar.background': '#00000000',
    'scrollbar.shadow': '#00000000',
    'scrollbarSlider.background': alpha(p.muted, 0.33),
    'scrollbarSlider.hoverBackground': alpha(p.muted, 0.52),
    'scrollbarSlider.activeBackground': alpha(p.muted, 0.71),

    // --- tree (table / list decorations) ---
    'tree.indentGuidesStroke': alpha(p.muted, 0.3),
    'tree.inactiveIndentGuidesStroke': alpha(p.muted, 0.15),
    'tree.tableColumnsBorder': p.borderSubtle,
    'tree.tableOddRowsBackground': p.subtle,

    // NOTE: symbolIcon.* (33 IDs) are intentionally not mapped — they inherit
    // from the vs / vs-dark base theme like syntax token rules.
  };
}

let themeSeq = 0;

// Each instance owns its theme name: monaco.editor.defineTheme is global, so
// per-instance names keep independent theme properties isolated when needed.
export function defineAppTheme(
  monaco: typeof Monaco,
  host: HTMLElement,
  darkHint: boolean,
  name: string
): Monaco.editor.BuiltinTheme {
  // The document's theme attributes are the single source of truth: the store
  // applies the classes and tokens (applyThemeAndCustomization) before it
  // notifies components, so once data-theme is present the document is at
  // least as current as the component's theme hint. The live tokens are read
  // whenever the theme has been applied — this keeps first-run initialization
  // (the editor created while the store settles) on the right side of the
  // light/dark line instead of the hardcoded fallback palettes, which a stale
  // hint would otherwise pick (dark editor in a light app).
  const themed = document.documentElement.hasAttribute('data-theme');
  const isDocDark = document.documentElement.classList.contains('dark');
  const dark = themed ? isDocDark : darkHint;
  const isHighContrast =
    themed && document.documentElement.getAttribute('data-theme') === 'high-contrast';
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

  const p: ThemePalette = themed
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
        accentHover: tok('--accent-hover', fallback.accentHover),
        error: tok('--color-danger', fallback.error),
        warning: tok('--color-warning', fallback.warning),
        info: tok('--color-info', fallback.info),
        success: tok('--color-success', fallback.success),
        onAccent: tok('--text-on-accent', fallback.onAccent),
        // fixed per base: readable on the warning badge fill in both themes
        onWarning: fallback.onWarning,
        shadow: fallback.shadow,
      }
    : fallback;

  // Full color registry, re-validated against monaco's own theme color regex:
  // any entry that is not a six/eight-digit hex falls back to the editor
  // surface color instead of throwing "Illegal value for token color".
  const colors = validatedThemeColors(appThemeColors(p, dark), fallback.bg);

  if (isHighContrast) {
    colors['contrastBorder'] = p.borderStrong;
    colors['contrastActiveBorder'] = p.accent;
    colors['list.focusOutline'] = p.accent;
    colors['menu.selectionBorder'] = p.accent;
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
      if (match) {
        const range = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: position.column - match[0].length,
          endColumn: position.column,
        };
        const userMacros = loadUserMacros().map((m) => ({
          label: `\\${m.name}`,
          kind: monaco.languages.CompletionItemKind.Snippet,
          detail: m.description ? `${m.description} (${m.expansion})` : m.expansion,
          insertText: `\\${m.name}`,
          range,
        }));
        return {
          suggestions: [
            ...userMacros,
            ...LATEX_SNIPPETS.map((item) => ({
              label: item.label,
              kind: monaco.languages.CompletionItemKind.Snippet,
              detail: item.detail,
              insertText: item.insertText,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              range,
            })),
          ],
        };
      }
      const wordMatch = /[\p{L}\p{N}_-]+$/u.exec(linePrefix);
      if (!wordMatch || wordMatch[0].length < 2) return { suggestions: [] };
      const wordRange = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: position.column - wordMatch[0].length,
        endColumn: position.column,
      };
      const userSnippets = loadUserSnippets().map((s) => ({
        label: s.trigger,
        kind: monaco.languages.CompletionItemKind.Snippet,
        detail: `${s.label}${s.description ? ` — ${s.description}` : ''}`,
        insertText: s.body,
        range: wordRange,
      }));
      return { suggestions: userSnippets };
    },
  });
}

export function configureWorkerEnv() {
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

// Every standalone Monaco editor rebinds a module-global hover-delegate
// factory to its own services (StandaloneCodeEditor constructor), so the most
// recently constructed editor owns it. Foreign editors created outside this
// module (the diff editor) leave the factory pointing at their services once
// disposed, breaking hover and context-menu widgets of the main editor
// ("InstantiationService has been disposed"). Rebind the factory to the last
// live app-code-editor instance instead.
const hoverDelegateOwners = new Set<Monaco.editor.IStandaloneCodeEditor>();

export async function restoreEditorHoverDelegate(): Promise<void> {
  const owner = [...hoverDelegateOwners].pop();
  if (!owner) return;
  const svc = (owner as unknown as {
    _instantiationService?: { createInstance<T>(ctor: unknown, ...args: unknown[]): T };
  })._instantiationService;
  if (!svc) return;
  const [{ setHoverDelegateFactory }, { WorkbenchHoverDelegate }] = await Promise.all([
    import('monaco-editor/base/browser/ui/hover/hoverDelegateFactory'),
    import('monaco-editor/platform/hover/browser/hover'),
  ]);
  setHoverDelegateFactory((placement, enableInstantHover) =>
    svc.createInstance(WorkbenchHoverDelegate, placement, { instantHover: enableInstantHover }, {}));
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
 * custom palette built from the application CSS tokens and covering Monaco's
 * full color registry), readonly, fontSize. The component emits the canonical
 * change event with { value } on user edits; getEditor() exposes the underlying
 * Monaco instance for advanced use.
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
  // label for the editor's selection context-menu "Add to AI context" action
  @property({ type: String, attribute: 'add-ai-context-label' }) addAiContextLabel: string = 'Add to AI context';
  // label for the editor's selection context-menu "Ask AI" action
  @property({ type: String, attribute: 'ask-ai-label' }) askAiLabel: string = 'Ask AI';
  // label for the editor's context-menu "Improve / rewrite (Diff)" action
  @property({ type: String, attribute: 'rewrite-diff-label' }) rewriteDiffLabel: string = 'Improve / rewrite (Diff)';
  // label for the editor's context-menu "Translate…" action
  @property({ type: String, attribute: 'translate-label' }) translateLabel: string = 'Translate…';
  // advanced editor options from the JSON config (already sanitized by the
  // caller; sanitized again here as a safety net); dotted keys are expanded
  // into Monaco's nested form and win over the app defaults below
  @property({ attribute: false }) editorOptions?: Record<string, unknown>;

  @state() private ready: boolean = false;

  private editor: Monaco.editor.IStandaloneCodeEditor | null = null;
  private layerResizeHandler: (() => void) | null = null;
  private layerObserver: ResizeObserver | null = null;
  private contextViewObserver: MutationObserver | null = null;
  private docThemeObserver: MutationObserver | null = null;
  private mirrorStylesFn: (() => void) | null = null;
  private themeRefreshRaf: number | null = null;
  private currentBaseTheme: Monaco.editor.BuiltinTheme = 'vs-dark';
  private suppressContentEcho = false;
  private suppressScrollEvent = false;
  private pendingRevealLine: number | null = null;
  private pendingFocus = false;
  private pasteCleanup: (() => void) | null = null;
  private addAiContextActionDisposable: Monaco.IDisposable | null = null;
  private askAiActionDisposable: Monaco.IDisposable | null = null;
  private rewriteDiffActionDisposable: Monaco.IDisposable | null = null;
  private translateActionDisposable: Monaco.IDisposable | null = null;
  private selectionDisposable: Monaco.IDisposable | null = null;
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
    await this.initEditor();
  }

  // The modal portal moves elements between shadow roots and the disconnect
  // disposes Monaco; firstUpdated runs once per element, so the creation lives
  // in initEditor and connectedCallback re-runs it on reconnect.
  private editorInitPending = false;

  private async initEditor() {
    if (this.editor || this.editorInitPending) return;
    this.editorInitPending = true;
    const monaco = await loadMonaco();
    this.editorInitPending = false;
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
      ...expandDottedOptions(sanitizeEditorOptions(this.editorOptions ?? {}).options),
    });
    this.editor = editor;
    hoverDelegateOwners.add(editor);

    // Reconcile every dynamic <style> in shadowRoot (head-mirrored runtime
    // styles) into widgetsLayer in place, plus a dedicated single clone of
    // Monaco's `.monaco-colors` theme sheet, so theme changes immediately
    // update `--vscode-*` CSS variables for relocated `.context-view` menus
    // without leaving stale theme sheets.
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
      // Monaco emits its theme colors as a rule matching `.monaco-editor,
      // .monaco-diff-editor, .monaco-component` (standaloneThemeService) and
      // injects it as a .monaco-colors style inside the editor container —
      // widgets relocated into this light-DOM layer match neither the style's
      // tree nor its selectors, so without a clone here they render with
      // undefined --vscode-* variables (transparent backgrounds, invisible
      // text). The layer carries the monaco-component / monaco-editor classes,
      // so the mirrored rule applies to it and the widgets inherit the
      // variables. monaco rewrites the source style's textContent in place on
      // theme changes, so the layer keeps exactly one marked clone and
      // refreshes it instead of accumulating stale stylesheets.
      const colorsSrc = root.querySelector('style.monaco-colors');
      if (colorsSrc) {
        let colorsClone = widgetsLayer.querySelector('style[data-monaco-colors]');
        if (!colorsClone || !colorsClone.isConnected) {
          colorsClone = document.createElement('style');
          colorsClone.setAttribute('data-monaco-colors', '');
          if (overridesNode) {
            widgetsLayer.insertBefore(colorsClone, overridesNode);
          } else {
            widgetsLayer.appendChild(colorsClone);
          }
        }
        const colorsText = colorsSrc.textContent || '';
        if (colorsClone.textContent !== colorsText) {
          colorsClone.textContent = colorsText;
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
      // Context menus and hovers are hosted by monaco in a div.shadow-root-host
      // with its own shadow root, appended inside the editor DOM next to the
      // .monaco-editor element that carries the theme variables. Neither the
      // document head nor this shadow root's styles reach the host's shadow
      // content, so marking the host monaco-component makes the theme rule
      // (selector .monaco-editor / .monaco-component) apply to it and the
      // --vscode-* variables inherit through the shadow boundary.
      for (const sh of Array.from(root.querySelectorAll('.shadow-root-host'))) {
        if (!sh.classList.contains('monaco-component')) {
          sh.classList.add('monaco-component');
        }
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
      // the echo of our own setValue must not reach the shell: it would look
      // like an edit and swallow the next external value update
      if (this.suppressContentEcho) {
        this.suppressContentEcho = false;
        return;
      }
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
      const layout = editor.getLayoutInfo();
      const maxScroll = Math.max(0, e.scrollHeight - layout.height);
      const fraction = maxScroll > 0 ? Math.min(1, Math.max(0, e.scrollTop / maxScroll)) : 0;
      // the line at the vertical centre of the viewport: the split sync places
      // its counterpart block at the centre of the neighbour pane; the middle of
      // the visible range is the centre line (wrapped lines make per-line maths
      // unreliable, the visible span averages them out)
      const visible = editor.getVisibleRanges();
      const first = visible.length > 0 ? visible[0].startLineNumber : 1;
      const last = visible.length > 0 ? visible[visible.length - 1].endLineNumber : first;
      const centerLine = Math.round((first + last) / 2);
      this.dispatchEvent(
        new CustomEvent<{ fraction: number; centerLine: number }>('editor-scroll', {
          detail: { fraction, centerLine },
          bubbles: true,
          composed: true,
        })
      );
    });

    this.registerAskAiAction();
    this.selectionDisposable = editor.onDidChangeCursorSelection(() => {
      const info = this.getSelectionInfo();
      this.dispatchEvent(
        new CustomEvent<CodeEditorSelectionDetail>('editor-selection-change', {
          detail: info,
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
      this.pendingFocus = false;
      requestAnimationFrame(() => this.revealLine(targetLine));
    } else if (this.pendingFocus) {
      this.pendingFocus = false;
      requestAnimationFrame(() => this.editor?.focus());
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
      if (this.editor.getValue() !== this.value) {
        this.suppressContentEcho = true;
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
    if (
      changed.has('addAiContextLabel') ||
      changed.has('askAiLabel') ||
      changed.has('rewriteDiffLabel') ||
      changed.has('translateLabel')
    ) {
      this.registerAskAiAction();
    }
    if (changed.has('editorOptions')) {
      this.editor.updateOptions(expandDottedOptions(sanitizeEditorOptions(this.editorOptions ?? {}).options));
    }
  }

  private registerAskAiAction(): void {
    this.addAiContextActionDisposable?.dispose();
    this.addAiContextActionDisposable = null;
    this.askAiActionDisposable?.dispose();
    this.askAiActionDisposable = null;
    this.rewriteDiffActionDisposable?.dispose();
    this.rewriteDiffActionDisposable = null;
    this.translateActionDisposable?.dispose();
    this.translateActionDisposable = null;
    if (!this.editor) return;
    this.addAiContextActionDisposable = this.editor.addAction({
      id: 'matan-add-to-ai-context',
      label: this.addAiContextLabel || 'Add to AI context',
      contextMenuGroupId: '9_cutcopypaste',
      contextMenuOrder: 1.48,
      precondition: 'editorHasSelection',
      run: () => {
        const info = this.getSelectionInfo();
        if (!info.text.trim()) return;
        this.dispatchEvent(
          new CustomEvent<CodeEditorAskAiDetail>('ai-add-context', {
            detail: { text: info.text, blockLine: info.startLine },
            bubbles: true,
            composed: true,
          })
        );
      },
    });
    this.askAiActionDisposable = this.editor.addAction({
      id: 'matan-ask-ai-selection',
      label: this.askAiLabel || 'Ask AI',
      contextMenuGroupId: '9_cutcopypaste',
      contextMenuOrder: 1.5,
      precondition: 'editorHasSelection',
      run: () => {
        const info = this.getSelectionInfo();
        if (!info.text.trim()) return;
        this.dispatchEvent(
          new CustomEvent<CodeEditorAskAiDetail>('ai-ask-selection', {
            detail: { text: info.text, blockLine: info.startLine },
            bubbles: true,
            composed: true,
          })
        );
      },
    });
    this.rewriteDiffActionDisposable = this.editor.addAction({
      id: 'matan-rewrite-diff-selection',
      label: this.rewriteDiffLabel || 'Improve / rewrite (Diff)',
      contextMenuGroupId: '9_cutcopypaste',
      contextMenuOrder: 1.4,
      precondition: '!editorReadonly',
      run: () => {
        const target = this.getRewriteTarget();
        this.dispatchEvent(
          new CustomEvent<CodeEditorRewriteTarget | null>('ai-rewrite-diff', {
            detail: target,
            bubbles: true,
            composed: true,
          })
        );
      },
    });
    this.translateActionDisposable = this.editor.addAction({
      id: 'matan-translate-selection',
      label: this.translateLabel || 'Translate…',
      contextMenuGroupId: '9_cutcopypaste',
      contextMenuOrder: 1.45,
      precondition: '!editorReadonly',
      run: () => {
        const target = this.getRewriteTarget();
        this.dispatchEvent(
          new CustomEvent<CodeEditorRewriteTarget | null>('ai-translate', {
            detail: target,
            bubbles: true,
            composed: true,
          })
        );
      },
    });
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

  // scroll so the given line sits at the vertical centre of the viewport (split
  // sync); the scroll echo is suppressed so the neighbour pane is not pulled back
  public scrollLineToCenter(lineNumber: number): void {
    if (!this.editor) return;
    const layout = this.editor.getLayoutInfo();
    const model = this.editor.getModel();
    const lineCount = model?.getLineCount() ?? 1;
    const line = Math.max(1, Math.min(lineCount, Math.round(lineNumber)));
    const top = this.editor.getTopForLineNumber(line);
    // average line height over a window: wrapped lines cancel out in the mean
    const end = Math.min(lineCount, line + 20);
    const span = Math.max(1, end - line);
    const lineHeight = Math.max(1, (this.editor.getTopForLineNumber(end) - top) / span);
    this.suppressScrollEvent = true;
    this.editor.setScrollTop(top + lineHeight / 2 - layout.height / 2);
    requestAnimationFrame(() => {
      this.suppressScrollEvent = false;
    });
  }

  // scroll to a relative vertical position [0..1] (split sync for converted
  // non-markdown files); the scroll echo is suppressed so the preview is not pulled back
  public scrollToFraction(fraction: number): void {
    if (!this.editor) return;
    const layout = this.editor.getLayoutInfo();
    const maxScroll = Math.max(0, this.editor.getScrollHeight() - layout.height);
    const clamped = Number.isFinite(fraction) ? Math.min(1, Math.max(0, fraction)) : 0;
    this.suppressScrollEvent = true;
    this.editor.setScrollTop(Math.round(clamped * maxScroll));
    requestAnimationFrame(() => {
      this.suppressScrollEvent = false;
    });
  }

  public focusEditor(): void {
    if (!this.editor) {
      this.pendingFocus = true;
      return;
    }
    this.editor.focus();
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

  public getSelectionInfo(): CodeEditorSelectionDetail {
    const model = this.editor?.getModel();
    const sel = this.editor?.getSelection();
    if (!model || !sel || sel.isEmpty()) {
      const pos = this.editor?.getPosition();
      const line = pos?.lineNumber ?? 1;
      return { hasSelection: false, text: '', startLine: line, endLine: line };
    }
    return {
      hasSelection: true,
      text: model.getValueInRange(sel),
      startLine: sel.startLineNumber,
      endLine: sel.endLineNumber,
    };
  }

  public insertTextAtCursor(text: string): void {
    if (!this.editor) return;
    const model = this.editor.getModel();
    if (!model) return;
    const sel = this.editor.getSelection();
    const pos = sel
      ? { lineNumber: sel.endLineNumber, column: sel.endColumn }
      : model.getPositionAt(model.getValueLength());
    const startOffset = model.getOffsetAt(pos);
    this.editor.executeEdits('insert-text-cursor', [
      {
        range: {
          startLineNumber: pos.lineNumber,
          startColumn: pos.column,
          endLineNumber: pos.lineNumber,
          endColumn: pos.column,
        },
        text,
        forceMoveMarkers: true,
      },
    ]);
    this.editor.setPosition(model.getPositionAt(startOffset + text.length));
    this.editor.focus();
  }

  public replaceSelectionOrInsert(text: string): boolean {
    if (!this.editor) return false;
    const sel = this.editor.getSelection();
    const hadSelection = Boolean(sel && !sel.isEmpty());
    this.insertText(text);
    return hadSelection;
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

  /**
   * Returns the selected range or falls back to the contiguous non-empty
   * paragraph/block under the cursor so AI diff rewrite works without manual selection.
   */
  public getRewriteTarget(): CodeEditorRewriteTarget | null {
    const model = this.editor?.getModel();
    if (!model) return null;
    const sel = this.editor?.getSelection();
    if (sel && !sel.isEmpty()) {
      const text = model.getValueInRange(sel);
      if (text.trim()) {
        return {
          text,
          startLine: sel.startLineNumber,
          startColumn: sel.startColumn,
          endLine: sel.endLineNumber,
          endColumn: sel.endColumn,
          isParagraphFallback: false,
        };
      }
    }

    const pos = this.editor?.getPosition();
    const lineCount = model.getLineCount();
    let anchor = pos?.lineNumber ?? 1;
    if (anchor < 1) anchor = 1;
    if (anchor > lineCount) anchor = lineCount;

    if (!model.getLineContent(anchor).trim()) {
      return null;
    }

    let startLine = anchor;
    while (startLine > 1 && model.getLineContent(startLine - 1).trim()) {
      startLine--;
    }
    let endLine = anchor;
    while (endLine < lineCount && model.getLineContent(endLine + 1).trim()) {
      endLine++;
    }
    const endColumn = model.getLineMaxColumn(endLine);
    const range = {
      startLineNumber: startLine,
      startColumn: 1,
      endLineNumber: endLine,
      endColumn,
    };
    const text = model.getValueInRange(range);
    if (!text.trim()) return null;
    return {
      text,
      startLine,
      startColumn: 1,
      endLine,
      endColumn,
      isParagraphFallback: true,
    };
  }

  public replaceRange(range: CodeEditorRange, text: string): boolean {
    if (!this.editor) return false;
    const model = this.editor.getModel();
    if (!model) return false;
    const startOffset = model.getOffsetAt({ lineNumber: range.startLine, column: range.startColumn });
    this.editor.executeEdits('ai-rewrite-diff', [
      {
        range: {
          startLineNumber: range.startLine,
          startColumn: range.startColumn,
          endLineNumber: range.endLine,
          endColumn: range.endColumn,
        },
        text,
        forceMoveMarkers: true,
      },
    ]);
    const endPos = model.getPositionAt(startOffset + text.length);
    this.editor.setPosition(endPos);
    this.editor.revealPositionInCenterIfOutsideViewport(endPos);
    this.editor.focus();
    return true;
  }

  public relayout(): void {
    requestAnimationFrame(() => {
      this.editor?.layout();
    });
  }

  connectedCallback() {
    super.connectedCallback();
    // reconnect after a portal move: the shadow root already carries the rendered
    // editor markup, so rebuild Monaco here (the disconnect disposed it)
    if (!this.editor && this.shadowRoot?.querySelector('.editor-host')) {
      void this.initEditor();
    }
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
    this.addAiContextActionDisposable?.dispose();
    this.addAiContextActionDisposable = null;
    this.askAiActionDisposable?.dispose();
    this.askAiActionDisposable = null;
    this.rewriteDiffActionDisposable?.dispose();
    this.rewriteDiffActionDisposable = null;
    this.translateActionDisposable?.dispose();
    this.translateActionDisposable = null;
    this.selectionDisposable?.dispose();
    this.selectionDisposable = null;
    this.pasteCleanup?.();
    this.pasteCleanup = null;
    this.mirrorStylesFn = null;
    removeWidgetsLayer(this.shadowRoot!);
    if (this.editor) {
      hoverDelegateOwners.delete(this.editor);
      this.editor.dispose();
      this.editor = null;
      // this editor owned the global hover-delegate factory; hand it back to
      // the remaining live editor so hover / context menus keep working
      void restoreEditorHoverDelegate();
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
