import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type * as Monaco from 'monaco-editor';
import {
  loadMonaco,
  defineAppTheme,
  configureWorkerEnv,
  injectMonacoStyles,
  registerShadowRoot,
  restoreEditorHoverDelegate,
} from '../app-code-editor/app-code-editor';
import styles from './app-monaco-diff.css';

let diffThemeSeq = 0;

/**
 * Read-only Monaco DiffEditor comparing two text fragments — the built-in
 * diff of the MIT-licensed monaco-editor package (same lazy chunk and theme
 * machinery as app-code-editor: live document tokens, worker env, shadow DOM
 * styles). `sideBySide` switches between the inline and split renderings;
 * `original`/`modified` update live (streaming rewrites), and the theme
 * follows the document like every other editor surface.
 */
@customElement('app-monaco-diff')
export class AppMonacoDiff extends LitElement {
  static styles = styles;

  @property() original = '';
  @property() modified = '';
  @property({ type: Boolean }) sideBySide = false;
  // word wrap follows the app editor's setting; both diff panes wrap alike
  @property({ type: String }) wordWrap: 'on' | 'off' = 'on';
  @property({ type: String, reflect: true }) theme: 'dark' | 'light' = 'dark';
  @property({ type: Number, attribute: 'font-size' }) fontSize = 13;

  private monaco: typeof Monaco | null = null;
  private diffEditor: Monaco.editor.IStandaloneDiffEditor | null = null;
  private themeName = '';
  private docThemeObserver: MutationObserver | null = null;
  private initPending = false;

  connectedCallback() {
    super.connectedCallback();
    void this.init();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.docThemeObserver?.disconnect();
    this.docThemeObserver = null;
    const model = this.diffEditor?.getModel();
    this.diffEditor?.dispose();
    this.diffEditor = null;
    this.monaco = null;
    model?.original.dispose();
    model?.modified.dispose();
  }

  protected firstUpdated() {
    void this.init();
  }

  protected updated(changed: Map<string, unknown>) {
    if (!this.diffEditor) return;
    if (changed.has('original') || changed.has('modified')) {
      this.syncModels();
    }
    if (changed.has('sideBySide')) {
      this.diffEditor.updateOptions({ renderSideBySide: this.sideBySide });
      this.forceSymmetricWordWrap();
    }
    if (changed.has('wordWrap')) {
      this.diffEditor.updateOptions({ wordWrap: this.wordWrap });
    }
    if (changed.has('theme')) {
      void this.refreshTheme();
    }
  }

  private async init() {
    if (this.diffEditor || this.initPending) return;
    this.initPending = true;
    const monaco = await loadMonaco();
    this.initPending = false;
    if (!this.isConnected) return;

    const root = this.shadowRoot!;
    injectMonacoStyles(root);
    registerShadowRoot(root);
    configureWorkerEnv();

    this.monaco = monaco;
    this.themeName = `matan-diff-${++diffThemeSeq}`;
    defineAppTheme(monaco, this, this.theme === 'dark', this.themeName);

    this.diffEditor = this.createEditor();
    this.forceSymmetricWordWrap();
    this.syncModels();
    // the diff editor stole the global hover-delegate factory; give it back
    void restoreEditorHoverDelegate();

    // follow the document theme like app-code-editor does (same attribute set)
    this.docThemeObserver = new MutationObserver(() => void this.refreshTheme());
    this.docThemeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-accent', 'data-bg', 'class', 'style'],
    });
  }

  private createEditor(): Monaco.editor.IStandaloneDiffEditor {
    const monaco = this.monaco!;
    const hostEl = this.shadowRoot!.querySelector('.diff-host') as HTMLElement;
    return monaco.editor.createDiffEditor(hostEl, {
      theme: this.themeName,
      readOnly: true,
      originalEditable: false,
      renderSideBySide: this.sideBySide,
      automaticLayout: true,
      fontSize: this.fontSize,
      fontFamily: "'JetBrains Mono', monospace",
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      wordWrap: this.wordWrap,
      padding: { top: 8, bottom: 8 },
      renderOverviewRuler: false,
      scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
      // a read-only comparison: no hover widgets, margin revert or gutter menu
      // (their deferred renders throw once the dialog disposes the editor)
      hover: { enabled: 'off' },
      renderMarginRevertIcon: false,
      renderGutterMenu: false,
    });
  }

  // Monaco leaves wordWrapOverride2 stale on the original side when the editor
  // was constructed in inline mode (override2='off' there) and switched to
  // side-by-side later, so the left pane would not wrap while the right one
  // does. Pin both sides alike: 'inherit' (wrap follows the editor setting) in
  // side-by-side mode. The unified view stays unwrapped on purpose — Monaco
  // disables wrapping on the collapsed original side there, and forcing wrap
  // desyncs the pane heights, which Monaco fills with diagonal-fill alignment
  // zones (huge blank gaps between lines).
  private forceSymmetricWordWrap() {
    if (!this.diffEditor) return;
    const value = this.sideBySide ? 'inherit' : 'off';
    const overrides: {
      wordWrapOverride1: 'inherit' | 'off';
      wordWrapOverride2: 'inherit' | 'off';
    } = { wordWrapOverride1: value, wordWrapOverride2: value };
    this.diffEditor.getOriginalEditor().updateOptions(overrides);
    this.diffEditor.getModifiedEditor().updateOptions(overrides);
  }

  private syncModels() {
    if (!this.monaco || !this.diffEditor) return;
    const model = this.diffEditor.getModel();
    if (model) {
      if (model.original.getValue() !== this.original) model.original.setValue(this.original);
      if (model.modified.getValue() !== this.modified) model.modified.setValue(this.modified);
      return;
    }
    this.diffEditor.setModel({
      original: this.monaco.editor.createModel(this.original, 'markdown'),
      modified: this.monaco.editor.createModel(this.modified, 'markdown'),
    });
  }

  // the diff editor reads its theme at construction time, so a theme change
  // rebuilds it around the current values (theme switches are rare)
  private async refreshTheme() {
    const monaco = this.monaco;
    if (!monaco || !this.diffEditor) return;
    defineAppTheme(monaco, this, this.theme === 'dark', this.themeName);
    const model = this.diffEditor.getModel();
    const original = model?.original.getValue() ?? this.original;
    const modified = model?.modified.getValue() ?? this.modified;
    this.diffEditor.dispose();
    model?.original.dispose();
    model?.modified.dispose();
    this.diffEditor = this.createEditor();
    this.forceSymmetricWordWrap();
    this.diffEditor.setModel({
      original: monaco.editor.createModel(original, 'markdown'),
      modified: monaco.editor.createModel(modified, 'markdown'),
    });
    void restoreEditorHoverDelegate();
  }

  render() {
    return html`<div class="diff-host"></div>`;
  }
}
