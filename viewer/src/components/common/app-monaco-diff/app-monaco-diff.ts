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
  @property({ type: String }) originalLanguage = 'markdown';
  @property({ type: String }) modifiedLanguage = 'markdown';
  @property({ type: Boolean }) sideBySide = false;
  @property({ type: Boolean }) ignoreTrimWhitespace = false;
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
    if (
      changed.has('original') ||
      changed.has('modified') ||
      changed.has('originalLanguage') ||
      changed.has('modifiedLanguage')
    ) {
      this.syncModels();
    }
    if (changed.has('sideBySide')) {
      this.diffEditor.updateOptions({ renderSideBySide: this.sideBySide });
      this.forceSymmetricWordWrap();
    }
    if (changed.has('ignoreTrimWhitespace')) {
      this.diffEditor.updateOptions({ ignoreTrimWhitespace: this.ignoreTrimWhitespace });
    }
    if (changed.has('wordWrap')) {
      this.diffEditor.updateOptions({
        wordWrap: this.wordWrap,
        diffWordWrap: this.wordWrap,
      });
      this.forceSymmetricWordWrap();
    }
    if (changed.has('theme')) {
      void this.refreshTheme();
    }
  }

  /** Jump to the next diff hunk in the modified pane (wrapping around). */
  public nextChange(): boolean {
    return this.navigateChange(1);
  }

  /** Jump to the previous diff hunk in the modified pane (wrapping around). */
  public prevChange(): boolean {
    return this.navigateChange(-1);
  }

  private navigateChange(dir: 1 | -1): boolean {
    if (!this.diffEditor) return false;
    const changes = this.diffEditor.getLineChanges();
    if (!changes || changes.length === 0) return false;
    const modEditor = this.diffEditor.getModifiedEditor();
    const curLine = modEditor.getPosition()?.lineNumber ?? 1;
    const starts = changes.map((c) => Math.max(1, c.modifiedStartLineNumber || c.modifiedEndLineNumber || 1));

    let targetIdx = 0;
    if (dir === 1) {
      const next = starts.findIndex((line) => line > curLine);
      targetIdx = next >= 0 ? next : 0;
    } else {
      let prev = -1;
      for (let i = starts.length - 1; i >= 0; i -= 1) {
        if (starts[i] < curLine) {
          prev = i;
          break;
        }
      }
      targetIdx = prev >= 0 ? prev : starts.length - 1;
    }

    const targetLine = starts[targetIdx];
    modEditor.setPosition({ lineNumber: targetLine, column: 1 });
    modEditor.revealLineInCenter(targetLine);
    return true;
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
      // Do not silently switch a requested side-by-side view to inline on a
      // narrow pane. Monaco's automatic fallback creates large diagonal-fill
      // alignment zones; the explicit Diff mode remains available below.
      useInlineViewWhenSpaceIsLimited: false,
      ignoreTrimWhitespace: this.ignoreTrimWhitespace,
      automaticLayout: true,
      fontSize: this.fontSize,
      fontFamily: "'JetBrains Mono', monospace",
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      wordWrap: this.wordWrap,
      // the unified view wraps its diff lines through this option, not wordWrap
      diffWordWrap: this.wordWrap,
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
  // was constructed in inline mode and switched to side-by-side later, so the
  // left pane would not wrap while the right one does. Pin both sides alike
  // ('inherit': wrap follows the editor setting) in side-by-side mode; the
  // unified view gets its wrapping from the diffWordWrap option instead.
  private forceSymmetricWordWrap() {
    if (!this.diffEditor || !this.sideBySide) return;
    const overrides: {
      wordWrapOverride1: 'inherit';
      wordWrapOverride2: 'inherit';
    } = { wordWrapOverride1: 'inherit', wordWrapOverride2: 'inherit' };
    this.diffEditor.getOriginalEditor().updateOptions(overrides);
    this.diffEditor.getModifiedEditor().updateOptions(overrides);
  }

  private syncModels() {
    if (!this.monaco || !this.diffEditor) return;
    const origLang = this.originalLanguage || 'markdown';
    const modLang = this.modifiedLanguage || 'markdown';
    const model = this.diffEditor.getModel();
    if (model) {
      if (model.original.getValue() !== this.original) model.original.setValue(this.original);
      if (model.modified.getValue() !== this.modified) model.modified.setValue(this.modified);
      if (model.original.getLanguageId?.() !== origLang) {
        this.monaco.editor.setModelLanguage(model.original, origLang);
      }
      if (model.modified.getLanguageId?.() !== modLang) {
        this.monaco.editor.setModelLanguage(model.modified, modLang);
      }
      return;
    }
    this.diffEditor.setModel({
      original: this.monaco.editor.createModel(this.original, origLang),
      modified: this.monaco.editor.createModel(this.modified, modLang),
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
      original: monaco.editor.createModel(original, this.originalLanguage || 'markdown'),
      modified: monaco.editor.createModel(modified, this.modifiedLanguage || 'markdown'),
    });
    void restoreEditorHoverDelegate();
  }

  render() {
    return html`<div class="diff-host"></div>`;
  }
}
