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

function injectMonacoStyles(shadowRoot: ShadowRoot) {
  const st = document.createElement('style');
  st.textContent = monacoShadowCss;
  shadowRoot.appendChild(st);
}

// Monaco's overflow/context widgets (find-widget tooltips, suggest popups) render
// inside the shadow root: they paint in the component's stacking context and get
// covered by the modal surface. A light-DOM layer anchored at the editor host rect
// hosts the context-view element — Monaco positions widget children with offsets
// relative to that anchor, so geometry is preserved. The stylesheet is copied
// because the light DOM does not see the shadow-root styles. The layer is click-
// transparent (pointer-events: none); the context-view re-enables its own events.
const widgetsLayers = new WeakMap<ShadowRoot, HTMLElement>();

function syncWidgetsLayer(shadowRoot: ShadowRoot, hostEl: HTMLElement): HTMLElement {
  let layer = widgetsLayers.get(shadowRoot);
  if (!layer) {
    layer = document.createElement('div');
    const st = document.createElement('style');
    st.textContent = monacoShadowCss;
    layer.appendChild(st);
    // hover tooltips must not wrap: a two-line tooltip ("Close (Escape)") grows
    // downward over the find widget's ✕ button and swallows its clicks. One line
    // keeps the tooltip above the toolbar, click-through restored. The workbench
    // hover rule sets white-space: pre-wrap with higher specificity, so nowrap is
    // important.
    const nowrap = document.createElement('style');
    nowrap.textContent =
      '.monaco-hover .markdown-hover > .hover-contents:not(.code-hover-contents)' +
      '{ word-wrap: normal; overflow-wrap: normal; white-space: nowrap; }' +
      '.monaco-hover .hover-contents { white-space: nowrap !important; }';
    layer.appendChild(nowrap);
    document.body.appendChild(layer);
    widgetsLayers.set(shadowRoot, layer);
  }
  const r = hostEl.getBoundingClientRect();
  layer.style.cssText =
    'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width +
    'px;height:' + r.height + 'px;z-index:10000;pointer-events:none;';
  // marker for the modal portal's Escape guard: keys typed in this layer belong to
  // the code editor (find widget, suggest popup), not to the modal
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

// Monaco injects its runtime styles (context-view popup layer, widget motion
// rules) into document.head; shadow DOM does not see head styles, so every
// monaco style added to head is mirrored as a fresh <style> into every mounted
// instance's shadow root. The clones are plain elements without the vite dev id,
// so the dev client never dedupes them away.
const editorShadowRoots = new Set<ShadowRoot>();
const mirroredStyleTexts = new Set<string>();

function isMonacoStyle(text: string): boolean {
  return text.includes('.monaco-editor') || text.includes('.context-view') || text.includes('.monaco-component');
}

function mirrorStyleToRoots(text: string) {
  if (mirroredStyleTexts.has(text)) {
    return;
  }
  mirroredStyleTexts.add(text);
  for (const sr of editorShadowRoots) {
    const st = document.createElement('style');
    st.textContent = text;
    sr.appendChild(st);
  }
}

function mirrorHeadStyles() {
  for (const s of Array.from(document.head.querySelectorAll('style'))) {
    const t = s.textContent || '';
    if (isMonacoStyle(t)) {
      mirrorStyleToRoots(t);
    }
  }
}

let headObserverStarted = false;

function startHeadObserver() {
  if (headObserverStarted) {
    return;
  }
  headObserverStarted = true;
  mirrorHeadStyles();
  const observer = new MutationObserver((records) => {
    for (const rec of records) {
      for (const node of Array.from(rec.addedNodes)) {
        if (node instanceof HTMLStyleElement) {
          const t = node.textContent || '';
          if (isMonacoStyle(t)) {
            mirrorStyleToRoots(t);
          }
        }
      }
    }
  });
  observer.observe(document.head, { childList: true, subtree: true });
}

function registerShadowRoot(shadowRoot: ShadowRoot) {
  editorShadowRoots.add(shadowRoot);
  startHeadObserver();
  ensureContextViewLayer();
  mirrorHeadStyles();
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
  st.textContent = '.context-view { z-index: 10000; }';
  document.head.appendChild(st);
}

let workerEnvConfigured = false;

// Monaco's stock themes (vs / vs-dark) carry their own palette that clashes with
// the app tokens. A custom theme is defined from the component's computed CSS
// tokens — editor surface, text, line numbers, cursor, selection, suggestion
// popup and scrollbars all follow the active application theme.
function hexOf(color: string): string {
  // Monaco validates every theme color with /^#?([0-9a-fA-F]{6})([0-9a-fA-F]{2})?$/ —
  // a shorthand token value (#fff) throws "Illegal value for token color" and the
  // editor fails to create. Any CSS color is normalized here: 3/4-digit shorthand
  // expanded, rgb()/rgba() (comma or space syntax) converted, alpha kept as 8 digits.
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
  return '#1e1e1e';
}

// Canonical palettes for the theme property. The application tokens drive the
// editor when the requested base matches the active app theme; on a mismatch the
// fixed palette of that base is used, because reading the same tokens in both
// bases makes the theme attribute change nothing (the background stays identical).
const DARK_PALETTE = {
  bg: '#111827',
  fg: '#f8fafc',
  accent: '#6366f1',
  muted: '#64748b',
  subtle: '#334155',
  canvas: '#090d16',
  highlight: '#1a2438',
};

const LIGHT_PALETTE = {
  bg: '#ffffff',
  fg: '#0f172a',
  accent: '#6366f1',
  muted: '#64748b',
  subtle: '#e2e8f0',
  canvas: '#f8fafc',
  highlight: '#f1f5f9',
};

let themeSeq = 0;

function appThemeIsLight(): boolean {
  return document.documentElement.getAttribute('data-theme') === 'light';
}

// Each instance owns its theme name: monaco.editor.setTheme and defineTheme are
// global, so a shared name makes a theme change in one editor repaint every
// other editor on the page.
function defineAppTheme(monaco: typeof Monaco, host: HTMLElement, dark: boolean, name: string) {
  const useTokens = dark !== appThemeIsLight();
  const cs = getComputedStyle(host);
  const v = (token: string, fallback: string) => (cs.getPropertyValue(token).trim() || fallback);
  const p = useTokens
    ? {
        bg: hexOf(v('--bg-surface', DARK_PALETTE.bg)),
        fg: hexOf(v('--text-primary', DARK_PALETTE.fg)),
        accent: hexOf(v('--accent-primary', DARK_PALETTE.accent)),
        muted: hexOf(v('--text-muted', DARK_PALETTE.muted)),
        subtle: hexOf(v('--border-subtle', DARK_PALETTE.subtle)),
        canvas: hexOf(v('--bg-canvas', DARK_PALETTE.canvas)),
        highlight: hexOf(v('--bg-subtle', DARK_PALETTE.highlight)),
      }
    : dark
    ? DARK_PALETTE
    : LIGHT_PALETTE;

  monaco.editor.defineTheme(name, {
    base: dark ? 'vs-dark' : 'vs',
    inherit: true,
    rules: [],
    colors: {
      'editor.background': p.bg,
      'editor.foreground': p.fg,
      'editorLineNumber.foreground': p.muted,
      'editorLineNumber.activeForeground': p.fg,
      'editor.lineHighlightBackground': p.highlight,
      'editor.selectionBackground': p.subtle,
      'editor.selectionHighlightBackground': p.subtle + '60',
      'editorCursor.foreground': p.accent,
      'editorGutter.background': p.bg,
      'editorWidget.background': p.canvas,
      'editorWidget.foreground': p.fg,
      'editorWidget.border': p.subtle,
      'editorSuggestWidget.background': p.canvas,
      'editorSuggestWidget.foreground': p.fg,
      'editorSuggestWidget.border': p.subtle,
      'editorSuggestWidget.selectedBackground': p.highlight,
      'editorSuggestWidget.highlightForeground': p.accent,
      'editorBracketMatch.background': p.subtle,
      'editorBracketMatch.border': p.accent,
      'scrollbar.shadow': '#00000000',
      'scrollbarSlider.background': p.muted + '60',
      'scrollbarSlider.hoverBackground': p.muted + '90',
      'scrollbarSlider.activeBackground': p.muted + 'c0',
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
  private internalValueSet = false;
  private suppressScrollEvent = false;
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

    this.themeName = 'projectflow-' + ++themeSeq;
    defineAppTheme(monaco, this, this.theme === 'dark', this.themeName);

    const hostEl = root.querySelector('.editor-host') as HTMLElement;
    // Monaco renders its widgets (find-widget tooltips, suggest popups) inside the
    // shadow root, where they paint in the component's stacking context and get
    // covered by the modal surface. fixedOverflowWidgets makes them position:fixed;
    // overflowWidgetsDomNode moves them into the light-DOM layer anchored at the
    // editor host rect (styles copied there), and the context-view element is
    // relocated to the same anchor so hover tooltips escape the shadow tree.
    const widgetsLayer = syncWidgetsLayer(root, hostEl);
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

    // Monaco creates its context-view host lazily inside the shadow root; relocate
    // it (and any later instance) into the light-DOM layer so hover tooltips paint
    // above the modal surface instead of in the component's stacking context. The
    // theme variables (--vscode-editorHoverWidget-background and friends) live on
    // .monaco-component rules injected into the shadow root, so every shadow style
    // is mirrored into the layer as well — without them the moved widgets render
    // with transparent backgrounds. The find widget stays inside Monaco's container:
    // moving its DOM node out breaks Monaco's layout (the widget renders clipped on
    // first open). Clickability comes from the portal backdrop going click-through
    // when an editor is in the modal (see app-modal-portal).
    const mirrorStylesToLayer = () => {
      const mirrored = new Set(
        Array.from(widgetsLayer.querySelectorAll('style')).map((s) => s.textContent || '')
      );
      for (const st of Array.from(root.querySelectorAll('style'))) {
        const text = st.textContent || '';
        if (!mirrored.has(text)) {
          const clone = document.createElement('style');
          clone.textContent = text;
          widgetsLayer.appendChild(clone);
        }
      }
    };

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
    contextViewWatcher.observe(root, { childList: true, subtree: true });
    this.contextViewObserver = contextViewWatcher;

    const syncLayer = () => syncWidgetsLayer(root, hostEl);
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

    this.ready = true;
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
      void import('monaco-editor').then((monaco) => {
        defineAppTheme(monaco, this, this.theme === 'dark', this.themeName);
        // per-editor option, not the global monaco.editor.setTheme: a shared
        // global theme repaints every editor on the page from one attribute change
        this.editor?.updateOptions({ theme: this.themeName });
      });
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

  disconnectedCallback() {
    super.disconnectedCallback();
    editorShadowRoots.delete(this.shadowRoot!);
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
