import { LitElement, html, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { store } from '../../state/store';
import { getTranslation } from '../../i18n';
import { parseContents, plainHeadingText, Toc, TocChapter, TocSection } from '../../domain/toc';
import { parseMarkdownBlocks, MarkdownBlock } from '../common/markdown';
import { chooseBookRoot, fetchConfig, isTauri, onAppShortcut, readFile, writeFile } from '../../domain/api';
import { iconChevronDown, iconChevronRight, iconEdit, iconEye, iconFolder, iconList, iconSave, iconSettings, iconZoomIn, iconZoomOut } from '../common/icons';
import '../common/app-markdown/app-markdown';
import '../common/app-code-editor/app-code-editor';
import type { AppCodeEditor } from '../common/app-code-editor/app-code-editor';
import '../common/app-button/app-button';
import '../common/app-toolbar/app-toolbar';
import '../common/app-toolbar-button/app-toolbar-button';
import '../common/app-menu/app-menu';
import '../common/app-menu-header/app-menu-header';
import '../common/app-menu-item/app-menu-item';
import '../common/app-modal/app-modal';
import './viewer-settings-panel';
import './viewer-unsaved-dialog';
import baseStyles from '../../styles/base.css';
import styles from './app-viewer.css';

// text-zoom set and step are the canonical reader values from BusinessUI app-blog:
// Zoom In / Out step by 5% between the preset bounds, the menu lists the fixed
// preset factors as checkable items
const ZOOM_SCALES = [90, 100, 110, 125, 150, 175, 200];
const ZOOM_STEP = 5;

const ZOOM_KEY = 'matanviewer_zoom';
const LASTFILE_KEY = 'matanviewer_lastfile';

interface OpenDoc {
  id: string;
  label: string;
  file: string;
}

// section scroll target: heading number ('1.0', 'A.1') or exact heading title
type ScrollTarget = { kind: 'number'; num: string } | { kind: 'title'; title: string };

// topic outline entry: a heading block in document order
interface OutlineItem {
  level: number;
  label: string;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Viewer shell: sidebar with the parsed book TOC (parts, chapters, sections),
 * preview rendered by app-markdown, editing through app-code-editor (Monaco,
 * markdown), zoom controls identical to the BusinessUI blog reader, and the
 * full BusinessUI theme system (all six themes, accents, presets, density).
 */
@customElement('app-viewer')
export class AppViewer extends LitElement {
  @state() private toc: Toc | null = null;
  @state() private doc: OpenDoc | null = null;
  @state() private previewContent = '';
  @state() private editorValue = '';
  @state() private dirty = false;
  @state() private missing = false;
  // view and edit are the two topbar icon buttons; the split (side-by-side)
  // mode is not offered in this viewer
  @state() private mode: 'view' | 'edit' = 'view';
  @state() private readerScale = 100;
  @state() private settingsOpen = false;
  @state() private confirmOpen = false;
  @state() private activeChapterId: string | null = null;
  @state() private activeSectionKey: string | null = null;
  @state() private activeHeadingIndex = 0;
  @state() private rootFound = true;
  @state() private rootPath = '';

  private currentLang = store.customization.language;
  private contentsFile = 'book/contents.md';
  private openPending: { chapter: TocChapter | null; section: TocSection | null } | null = null;
  private pendingTarget: ScrollTarget | null = null;
  private previewTimer: number | null = null;
  private unsubscribe?: () => void;
  // the preview pane is the outline scroll-spy scroller
  private previewPane: HTMLElement | null = null;

  static styles = [baseStyles, styles];

  protected updated(changed: Map<string, unknown>) {
    // the pane is re-created when the display mode changes; keep the scroll
    // listener on the element that actually scrolls
    const root = this.shadowRoot as ShadowRoot | null;
    const pane = (root?.querySelector('.preview-pane') as HTMLElement | null) ?? null;
    if (pane !== this.previewPane) {
      this.previewPane?.removeEventListener('scroll', this.handleOutlineScroll);
      this.previewPane = pane;
      if (pane) pane.addEventListener('scroll', this.handleOutlineScroll, { passive: true });
    }
  }

  connectedCallback() {
    super.connectedCallback();
    const storedZoom = Number(localStorage.getItem(ZOOM_KEY));
    if (ZOOM_SCALES.includes(storedZoom)) this.readerScale = storedZoom;
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
      this.requestUpdate();
    });
    window.addEventListener('keydown', this.handleKey);
    // in the Tauri shell, native menu items emit "shortcut" events
    onAppShortcut((name) => this.handleShortcut(name));
    void this.init();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
    window.removeEventListener('keydown', this.handleKey);
    if (this.previewTimer !== null) window.clearTimeout(this.previewTimer);
  }

  // native menu items: save, contents, zoom, settings, folder picker
  private handleShortcut = (name: string) => {
    if (name === 'save') void this.save();
    else if (name === 'zoom-in') this.zoomStep(1);
    else if (name === 'zoom-out') this.zoomStep(-1);
    else if (name === 'zoom-reset') this.zoomTo(100);
    else if (name === 'contents') this.openContents();
    else if (name === 'settings') this.settingsOpen = true;
    else if (name === 'choose-root') void this.chooseRoot();
    else if (name === 'undo') this.editorCommand('undo');
    else if (name === 'redo') this.editorCommand('redo');
  };

  // the native Правка menu routes undo/redo to the Monaco instance
  private editorCommand(command: 'undo' | 'redo') {
    const editor = this.shadowRoot?.querySelector('app-code-editor') as AppCodeEditor | null;
    const monaco = editor?.getEditor();
    if (!monaco) return;
    monaco.getAction(command)?.run();
  }

  // the root was repointed by the folder picker: rebuild the TOC, reopen contents
  private async reloadRoot() {
    this.toc = null;
    this.doc = null;
    this.editorValue = '';
    this.previewContent = '';
    this.dirty = false;
    this.missing = false;
    this.activeChapterId = null;
    this.activeSectionKey = null;
    this.activeHeadingIndex = 0;
    this.pendingTarget = null;
    await this.init();
    this.openContents();
  }

  private handleKey = (e: KeyboardEvent) => {
    if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 's') {
      e.preventDefault();
      void this.save();
    } else if (k === '=' || k === '+') {
      e.preventDefault();
      this.zoomStep(1);
    } else if (k === '-') {
      e.preventDefault();
      this.zoomStep(-1);
    } else if (k === '0') {
      e.preventDefault();
      this.zoomTo(100);
    }
  };

  private zoomStep(delta: number) {
    // Zoom In / Out move by ZOOM_STEP percent, clamped at the preset bounds;
    // the dropdown menu items stay the fixed preset set (app-blog behavior)
    const min = ZOOM_SCALES[0];
    const max = ZOOM_SCALES[ZOOM_SCALES.length - 1];
    const next = Math.max(min, Math.min(max, this.readerScale + delta * ZOOM_STEP));
    if (next === this.readerScale) return;
    this.readerScale = next;
    localStorage.setItem(ZOOM_KEY, String(next));
  }

  private zoomTo(pct: number) {
    if (!ZOOM_SCALES.includes(pct)) return;
    this.readerScale = pct;
    localStorage.setItem(ZOOM_KEY, String(pct));
  }

  private async init() {
    try {
      const cfg = await fetchConfig();
      this.contentsFile = cfg.contents;
      this.rootPath = cfg.root;
      const res = await readFile(cfg.contents);
      this.rootFound = res.ok;
      this.toc = parseContents(res.content ?? '');
      const last = localStorage.getItem(LASTFILE_KEY);
      if (last && this.toc) {
        const chapter = this.toc.parts.flatMap((p) => p.chapters).find((c) => c.file === last);
        if (chapter) void this.doOpen(chapter, null);
      }
    } catch {
      // server unavailable: the sidebar stays empty
    }
  }

  // the folder picker is only available in the Tauri shell
  private get canChooseRoot(): boolean {
    return isTauri();
  }

  // the Rust side shows a native folder picker, stores the choice and returns
  // the new root; reload the TOC from it
  private async chooseRoot() {
    const root = await chooseBookRoot();
    if (root) void this.reloadRoot();
  }

  private secKey(section: TocSection): string {
    return section.number ? `sec:${section.number}` : `title:${section.title ?? ''}`;
  }

  // topic outline entries: heading blocks in document order, label stripped of
  // inline markdown markup (the same order as the heading elements app-markdown
  // renders in its shadow tree, as in the BusinessUI blog reader rail)
  private outlineItems(source: string): OutlineItem[] {
    const items: OutlineItem[] = [];
    const walk = (blocks: MarkdownBlock[]) => {
      for (const block of blocks) {
        if (/^h[1-6]$/.test(block.type)) {
          items.push({ level: Number(block.type.slice(1)), label: plainHeadingText(block.text || '') });
        } else if (block.type === 'quote' && block.blocks) {
          // headings nested inside quotes are real heading elements in the shadow
          // tree, so the outline must keep them in the same order
          walk(block.blocks);
        }
      }
    };
    walk(parseMarkdownBlocks(source));
    return items;
  }

  private articleHeadings(): NodeListOf<HTMLHeadingElement> | null {
    const root = this.shadowRoot as ShadowRoot | null;
    const md = root?.querySelector('app-markdown') ?? null;
    return md?.shadowRoot?.querySelectorAll('h1,h2,h3,h4,h5,h6') ?? null;
  }

  // the preview pane is the scroller; scroll events do not cross the shadow
  // boundary, so the scroll-spy listener goes on the pane element itself
  private handleOutlineScroll = () => {
    const heads = this.articleHeadings();
    if (!heads || heads.length === 0 || !this.previewPane) return;
    const top = this.previewPane.getBoundingClientRect().top;
    let idx = 0;
    heads.forEach((head, i) => {
      if (head.getBoundingClientRect().top - top <= 96) idx = i;
    });
    if (idx !== this.activeHeadingIndex) this.activeHeadingIndex = idx;
  };

  private scrollToHeading(index: number) {
    const target = this.articleHeadings()?.[index];
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.activeHeadingIndex = index;
  }

  private openContents() {
    if (this.doc?.id === 'contents') {
      // contents is already open: opening it again scrolls the reader back to
      // the top of the book, so the menu item and sidebar button always have a
      // visible effect
      this.previewPane?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (this.dirty) {
      // contents.md is a book file too: confirm before leaving an unsaved document
      this.openPending = { chapter: null, section: null };
      this.confirmOpen = true;
      return;
    }
    this.doc = { id: 'contents', label: getTranslation(this.currentLang).viewer.contentsDoc, file: this.contentsFile };
    this.activeChapterId = 'contents';
    this.activeSectionKey = null;
    this.pendingTarget = null;
    void (async () => {
      const res = await readFile(this.contentsFile);
      this.fileContentAndPreview(res.content ?? '', !res.ok);
    })();
  }

  private fileContentAndPreview(content: string, missing: boolean) {
    this.editorValue = content;
    this.previewContent = content;
    this.missing = missing;
    this.dirty = false;
  }

  private openDoc(chapter: TocChapter, section: TocSection | null) {
    if (this.doc && this.doc.file === chapter.file && !this.dirty) {
      // same file: the sidebar entry may have moved out of the visible preview,
      // open it again and re-scroll
    }
    if (this.dirty) {
      this.openPending = { chapter, section };
      this.confirmOpen = true;
      return;
    }
    void this.doOpen(chapter, section);
  }

  private async doOpen(chapter: TocChapter, section: TocSection | null) {
    const res = await readFile(chapter.file);
    this.doc = { id: chapter.id, label: chapter.label, file: chapter.file };
    this.fileContentAndPreview(res.content ?? '', !res.ok);
    this.activeChapterId = chapter.id;
    localStorage.setItem(LASTFILE_KEY, chapter.file);
    if (section) {
      this.activeSectionKey = this.secKey(section);
      this.pendingTarget = section.number
        ? { kind: 'number', num: section.number }
        : { kind: 'title', title: section.title ?? '' };
    } else {
      this.activeSectionKey = null;
      this.pendingTarget = null;
    }
    this.activeHeadingIndex = 0;
    requestAnimationFrame(() => this.tryScroll(0));
  }

  /** preview heading + editor line for the TOC section; retried while Monaco loads */
  private tryScroll(attempt: number) {
    if (!this.pendingTarget) return;
    const target = this.pendingTarget;
    const root = this.shadowRoot as ShadowRoot | null;
    if (!root) return;

    const md = root.querySelector('app-markdown');
    let previewFound = this.mode === 'edit';
    if (md) {
      const heading = this.findHeading(md.shadowRoot, target);
      if (heading) {
        heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
        previewFound = true;
      }
    }

    let editorFound = this.mode === 'view';
    const editorEl = root.querySelector('app-code-editor') as AppCodeEditor | null;
    if (this.mode !== 'view' && editorEl) {
      const monaco = editorEl.getEditor();
      if (monaco) {
        const line = this.findLine(this.editorValue, target);
        if (line >= 0) monaco.revealLineInCenter(line);
        editorFound = true;
      }
    }

    if (previewFound && editorFound) {
      this.pendingTarget = null;
      return;
    }
    if (attempt < 240) requestAnimationFrame(() => this.tryScroll(attempt + 1));
    else this.pendingTarget = null;
  }

  private findHeading(shadow: ShadowRoot | null, target: ScrollTarget): HTMLElement | null {
    if (!shadow) return null;
    for (const h of Array.from(shadow.querySelectorAll('h1,h2,h3,h4,h5,h6'))) {
      const text = (h.textContent || '').trim().replace(/\u00a0/g, ' ');
      if (target.kind === 'number') {
        if (text.startsWith(`${target.num}.`) || text.startsWith(`${target.num} `)) return h as HTMLElement;
      } else if (text === target.title) {
        return h as HTMLElement;
      }
    }
    return null;
  }

  private findLine(value: string, target: ScrollTarget): number {
    const lines = value.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      if (target.kind === 'number') {
        if (new RegExp(`^#{1,6}\\s+${escapeRegExp(target.num)}\\.`).test(l)) return i;
      } else {
        if (new RegExp(`^#{1,3}\\s+${escapeRegExp(target.title)}\\s*$`).test(l)) return i;
      }
    }
    return -1;
  }

  private schedulePreview() {
    if (this.previewTimer !== null) window.clearTimeout(this.previewTimer);
    // live preview re-parses markdown 250ms after the last keystroke: a 100 KB
    // chapter re-rendered on every char would drop frames
    this.previewTimer = window.setTimeout(() => {
      this.previewContent = this.editorValue;
    }, 250);
  }

  private async save() {
    if (!this.doc || !this.dirty) return;
    const res = await writeFile(this.doc.file, this.editorValue);
    if (res.ok) {
      this.fileContentAndPreview(this.editorValue, false);
      this.requestUpdate();
    }
  }

  private handleConfirm(action: 'save' | 'discard' | 'cancel') {
    this.confirmOpen = false;
    if (action === 'cancel') {
      this.openPending = null;
      return;
    }
    const pending = this.openPending;
    this.openPending = null;
    if (action === 'save') void this.save();
    // «Отменить изменения» returns the file content from disk
    if (!pending) return;
    if (pending.chapter) void this.doOpen(pending.chapter, pending.section);
    else void this.openContents();
  }

  render() {
    const t = getTranslation(this.currentLang);
    const outline = this.mode === 'edit' ? [] : this.outlineItems(this.previewContent);

    return html`
      <header class="topbar">
        <div class="brand">
          <span class="brand-name">Матан</span>
          <span class="book-title">${this.toc ? this.toc.title : ''}</span>
        </div>
        ${this.doc
          ? html`
              <div class="doc-info">
                <span class="doc-title" title="${this.doc.label}">${this.doc.label}</span>
                <span class="file-path mono">${this.doc.file}</span>
                <span
                  class="status-chip ${this.dirty ? 'is-dirty' : ''} ${this.missing ? 'is-missing' : ''}"
                >
                  ${this.missing ? t.viewer.fileMissing : this.dirty ? t.viewer.notSaved : t.viewer.saved}
                </span>
              </div>
            `
          : html`<div class="doc-info"><span class="doc-placeholder">${t.viewer.noDocument}</span></div>`}
        <div class="actions">
          <div class="mode-switch">
            <!-- icon-only mode buttons: tooltips and aria-labels carry the labels -->
            <button
              type="button"
              class="mode-btn ${this.mode === 'view' ? 'is-active' : ''}"
              aria-label="${t.viewer.viewMode}"
              title="${t.viewer.viewMode}"
              @click="${() => (this.mode = 'view')}"
            >
              ${iconEye(16)}
            </button>
            <button
              type="button"
              class="mode-btn ${this.mode === 'edit' ? 'is-active' : ''}"
              aria-label="${t.viewer.editMode}"
              title="${t.viewer.editMode}"
              @click="${() => (this.mode = 'edit')}"
            >
              ${iconEdit(16)}
            </button>
          </div>
          <app-button
            size="sm"
            variant="primary"
            aria-label="${t.viewer.save}"
            title="${t.viewer.save}"
            ?disabled="${!this.dirty}"
            @click="${() => void this.save()}"
          >
            <span slot="start">${iconSave(15)}</span>
          </app-button>
          <!-- text zoom for the prose only: icon-only step buttons moving the
               scale by 5% plus a menu of the fixed preset factors, as in the
               BusinessUI blog reader -->
          <app-toolbar size="sm" appearance="bare" class="reader-zoom">
            <app-toolbar-button
              aria-label="${t.viewer.zoomOut}"
              title="${t.viewer.zoomOut}"
              ?disabled="${this.readerScale <= ZOOM_SCALES[0]}"
              @click="${() => this.zoomStep(-1)}"
            >
              <span slot="start">${iconZoomOut(15)}</span>
            </app-toolbar-button>
            <app-toolbar-button
              aria-label="${t.viewer.textSize}"
              title="${t.viewer.textSize}"
              @select="${(e: CustomEvent<{ value: string }>) => {
                const pct = Number(e.detail.value);
                if (ZOOM_SCALES.includes(pct)) this.zoomTo(pct);
              }}"
            >
              <span>${this.readerScale}%</span>
              <app-menu-header label="${t.viewer.textSize}"></app-menu-header>
              ${ZOOM_SCALES.map(
                (pct) => html`
                  <app-menu-item
                    value="${pct}"
                    checkable
                    .checked="${this.readerScale === pct}"
                    label="${pct}%"
                  ></app-menu-item>
                `
              )}
            </app-toolbar-button>
            <app-toolbar-button
              aria-label="${t.viewer.zoomIn}"
              title="${t.viewer.zoomIn}"
              ?disabled="${this.readerScale >= ZOOM_SCALES[ZOOM_SCALES.length - 1]}"
              @click="${() => this.zoomStep(1)}"
            >
              <span slot="start">${iconZoomIn(15)}</span>
            </app-toolbar-button>
          </app-toolbar>
          <!-- book folder picker, icon-only; the native dialog exists only in the Tauri shell.
               app-button is the canonical control: a light-DOM icon with no text makes it square -->
          ${this.canChooseRoot
            ? html`
                <app-button
                  size="sm"
                  variant="icon"
                  aria-label="${t.viewer.chooseRoot}"
                  title="${t.viewer.chooseRoot}"
                  @click="${() => void this.chooseRoot()}"
                >
                  <span slot="start">${iconFolder(15)}</span>
                </app-button>
              `
            : ''}
          <app-button
            size="sm"
            variant="icon"
            aria-label="${t.viewer.settings}"
            title="${t.viewer.settings}"
            @click="${() => (this.settingsOpen = true)}"
          >
            <span slot="start">${iconSettings(15)}</span>
          </app-button>
        </div>
      </header>

      <div class="body">
        <aside class="sidebar">
          <button
            type="button"
            class="toc-contents ${this.activeChapterId === 'contents' ? 'is-active' : ''}"
            @click="${() => this.openContents()}"
          >
            ${t.viewer.tocTitle}
          </button>
          ${this.toc
            ? html`
                ${this.toc.parts.map(
                  (part) => html`
                    <div class="toc-part">${part.label}</div>
                    ${part.chapters.map((ch) => this.renderChapter(ch))}
                  `
                )}
              `
            : this.rootFound
              ? html`<div class="sidebar-loading">…</div>`
              : html`
                  <div class="sidebar-root-missing">
                    <span class="root-prompt">
                      ${this.rootPath
                        ? t.viewer.rootPrompt.replace('{root}', this.rootPath)
                        : t.viewer.rootNotSet}
                    </span>
                    ${this.canChooseRoot
                      ? html`
                          <button
                            type="button"
                            class="root-choose"
                            @click="${() => this.chooseRoot()}"
                          >
                            ${t.viewer.chooseRoot}
                          </button>
                        `
                      : ''}
                  </div>
                `}
        </aside>

        <main class="content">
          ${this.mode === 'view'
            ? html`<div class="preview-pane"><app-markdown .content="${this.previewContent}" .scale="${this.readerScale / 100}"></app-markdown></div>`
            : html`<div class="editor-pane">${this.renderEditor()}</div>`}
          ${outline.length > 0
            ? html`
                <aside class="reader-outline" aria-label="${t.viewer.outlineTitle}">
                  <div class="outline-title">${iconList(14)}<span>${t.viewer.outlineTitle}</span></div>
                  <nav class="outline-list">
                    ${outline.map(
                      (item, idx) => html`
                        <button
                          type="button"
                          class="outline-item lvl-${item.level} ${idx === this.activeHeadingIndex ? 'is-active' : ''}"
                          title="${item.label}"
                          @click="${() => this.scrollToHeading(idx)}"
                        >
                          <span>${item.label}</span>
                        </button>
                      `
                    )}
                  </nav>
                </aside>
              `
            : ''}
        </main>
      </div>

      <app-modal
        .open="${this.settingsOpen}"
        .caption="${t.settings.title}"
        size="lg"
        @close="${() => (this.settingsOpen = false)}"
      >
        <viewer-settings-panel></viewer-settings-panel>
        <!-- modal footer lives in app-modal's footer slot: the app-button is a
             self-styled component, it keeps its look after the modal is moved
             into the document portal -->
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          @click="${() => (this.settingsOpen = false)}"
        >
          ${t.common.close}
        </app-button>
      </app-modal>

      <app-modal
        .open="${this.confirmOpen}"
        .caption="${t.viewer.unsavedTitle}"
        size="sm"
        hideclose
      >
        <viewer-unsaved-dialog></viewer-unsaved-dialog>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.handleConfirm('cancel')}">
          ${t.viewer.cancel}
        </app-button>
        <app-button slot="footer" size="sm" variant="danger" @click="${() => this.handleConfirm('discard')}">
          ${t.viewer.discard}
        </app-button>
        <app-button slot="footer" size="sm" variant="primary" @click="${() => this.handleConfirm('save')}">
          ${t.viewer.saveAndOpen}
        </app-button>
      </app-modal>
    `;
  }

  private renderChapter(ch: TocChapter) {
    // a chapter stays expanded only while it is the highlighted one; clicking
    // the highlighted row again collapses it (single-expanded accordion)
    const expanded = this.activeChapterId === ch.id;
    return html`
      <div class="toc-chapter ${expanded ? 'is-active' : ''}">
        <button
          type="button"
          class="toc-chapter-row"
          title="${ch.file}"
          @click="${() => {
            if (this.activeChapterId === ch.id) {
              // clicking the highlighted chapter row collapses its section list
              this.activeChapterId = null;
              this.activeSectionKey = null;
              return;
            }
            this.activeSectionKey = null;
            this.openDoc(ch, null);
          }}"
        >
          <span class="chevron">${expanded ? iconChevronDown(13) : iconChevronRight(13)}</span>
          <span class="toc-label">${ch.label}</span>
        </button>
        ${expanded
          ? html`<div class="toc-sections">
              ${ch.sections.map(
                (sec) => html`
                  <button
                    type="button"
                    class="toc-section ${this.activeSectionKey === this.secKey(sec) ? 'is-active' : ''}"
                    @click="${() => this.openDoc(ch, sec)}"
                  >
                    ${sec.label}
                  </button>
                `
              )}
            </div>`
          : ''}
      </div>
    `;
  }

  private renderEditor() {
    const t = getTranslation(this.currentLang);
    const dark = store.isDarkFamily();
    return html`
      <app-code-editor
        .value="${this.editorValue}"
        language="markdown"
        theme="${dark ? 'dark' : 'light'}"
        line-numbers="off"
        word-wrap="on"
        folding="off"
        font-size="${Math.round(14 * (this.readerScale / 100))}"
        title="${t.viewer.findInText}"
        @change="${(e: CustomEvent<{ value: string }>) => {
          this.editorValue = e.detail.value;
          this.dirty = true;
          this.schedulePreview();
        }}"
      ></app-code-editor>
      ${this.missing
        ? html`<div class="missing-note mono">${getTranslation(this.currentLang).viewer.createFileHint}</div>`
        : nothing}
    `;
  }
}
