import { LitElement, html, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { store } from '../../state/store';
import { getTranslation } from '../../i18n';
import type { TranslationType } from '../../i18n';
import { bookTitle, parseContents, plainHeadingText, Toc, TocChapter } from '../../domain/toc';
import { tocFromYaml } from '../../domain/toc-yaml';
import { parseMarkdownBlocks, MarkdownBlock } from '../common/markdown';
import {
  changeOpenFile,
  chooseBookRoot,
  chooseBooksDir,
  chooseMdFile,
  fetchBooks,
  fetchConfig,
  fetchOpenFiles,
  isTauri,
  onAppShortcut,
  onOpenMdFile,
  readAny,
  readBookFile,
  readBookMeta,
  readFile,
  removeBook,
  setBookRoot,
  setBooksDir,
  startupFile,
  writeAny,
  writeFile,
} from '../../domain/api';
import type { BookEntry, OpenFile } from '../../domain/api';
import { coverUrl, resolveImages } from '../../domain/book-images';
import { emptyMeta, parseBookMeta } from '../../domain/book-meta';
import type { BookMeta } from '../../domain/book-meta';
import type { BookImportDetail, BookOpenDetail } from './viewer-open-book-dialog';
import {
  iconCode,
  iconColumns,
  iconEdit,
  iconEye,
  iconFileText,
  iconFolder,
  iconLink,
  iconList,
  iconLogOut,
  iconPlus,
  iconSave,
  iconSearch,
  iconSettings,
  iconX,
  iconZoomIn,
  iconZoomOut,
} from '../common/icons';
import '../common/app-markdown/app-markdown';
import '../common/app-code-editor/app-code-editor';
import type { AppCodeEditor } from '../common/app-code-editor/app-code-editor';
import '../common/app-button/app-button';
import '../common/app-toolbar/app-toolbar';
import '../common/app-toolbar-button/app-toolbar-button';
import '../common/app-toolbar-separator/app-toolbar-separator';
import type { MenuItemSelectDetail } from '../common/app-menu-item/app-menu-item';
import type { SelectChangeDetail } from '../common/app-select/app-select';
import '../common/app-menu/app-menu';
import '../common/app-menu-header/app-menu-header';
import '../common/app-menu-item/app-menu-item';
import '../common/app-modal/app-modal';
import '../common/app-select/app-select';
import '../common/app-input/app-input';
import type { InputChangeDetail } from '../common/app-input/app-input';
import './viewer-settings-panel';
import './viewer-open-book-dialog';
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
// editor view options (line numbers / word wrap) toggle from the editor toolbar
// settings menu; they persist like the reader zoom
const MDOPTS_KEY = 'matanviewer_mdopts';

// the opened document: a book file (path relative to the book root) or a file the
// reader picked outside the book (external, an absolute path)
interface OpenDoc {
  id: string;
  label: string;
  file: string;
  external?: boolean;
}

// topic outline entry: a heading block in document order
interface OutlineItem {
  level: number;
  label: string;
}

// one start-screen tile: a book of the library with what the tile shows — the
// cover read through the file API (a data: URL), the title and the authors of the
// metadata, the number of chapters, and whether the app is pointed at this book
interface BookTile {
  name: string;
  root: string;
  current: boolean;
  cover: string;
  title: string;
  authors: string;
  chapters: number;
}

/**
 * Viewer shell: sidebar with the parsed book TOC (part labels and chapter
 * links — headings below chapter level belong to the document outline rail),
 * preview rendered by app-markdown, editing through app-code-editor (Monaco,
 * markdown) with the canonical BusinessUI markdown toolbar, zoom controls
 * identical to the BusinessUI blog reader, and the full BusinessUI theme system
 * (all six themes, accents, presets, density).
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
  // editor view options, toggled from the editor toolbar settings menu
  @state() private mdLineNumbers: 'on' | 'off' = 'off';
  @state() private mdWordWrap: 'on' | 'off' = 'on';
  @state() private activeHeadingIndex = 0;
  @state() private rootFound = true;
  @state() private rootPath = '';
  // the books library: the folder the library lives in and the books in it,
  // plus the GitHub import dialog
  @state() private booksDir = '';
  @state() private books: BookEntry[] = [];
  // the metadata of the open book (book.yaml of its folder), for the topbar title
  @state() private bookMeta: BookMeta = emptyMeta();
  // the app is on the start screen (the library tiles) or reading a book
  @state() private screen: 'start' | 'book' = 'start';
  // the tiles of the start screen: the library books with the cover, the title and
  // the chapter count read from the book folder
  @state() private tiles: BookTile[] = [];
  // the last book switch result, shown under the switcher for a few seconds
  @state() private bookStatus = '';
  @state() private bookStatusKind: 'ok' | 'error' = 'ok';
  // the «Открыть книгу» dialog (GitHub URL or a book folder path)
  @state() private bookOpen = false;
  // the files the reader opened with the dialog (absolute paths), kept by the shell
  @state() private openFiles: OpenFile[] = [];
  // the path dialog of the browser dev mode: there is no system file picker
  @state() private pathOpen = false;
  @state() private pathValue = '';
  private statusTimer?: number;

  private currentLang = store.customization.language;
  private contentsFile = 'contents.md';
  private tocFile = 'toc.yaml';
  // the pending switch behind the unsaved-changes dialog: a chapter, contents
  // (chapter: null), a book from the library (bookRoot), a picked file (mdPath),
  // or closing the book (close)
  private openPending: {
    chapter: TocChapter | null;
    bookRoot?: string;
    mdPath?: string;
    close?: boolean;
    // taking the current book out of the list behind the unsaved-changes dialog
    removeRoot?: string;
  } | null = null;
  // the content currently on disk: the editor buffer is dirty when it differs,
  // so a programmatic setValue (open, save, discard) never marks the document
  // unsaved — Monaco fires change on the load of a missing file too
  private savedContent = '';
  private previewTimer: number | null = null;
  private unsubscribe?: () => void;
  // the preview pane is the outline scroll-spy scroller
  private previewPane: HTMLElement | null = null;

  static styles = [baseStyles, styles];

  protected updated(changed: Map<string, unknown>) {
    // the pane is re-created when the display mode changes (view ⇄ edit), and
    // app-markdown replaces its heading elements when the content changes; the
    // scroll-spy observer is rebuilt in both cases, never on a scroll event
    const root = this.shadowRoot as ShadowRoot | null;
    const pane = (root?.querySelector('.preview-pane') as HTMLElement | null) ?? null;
    const paneChanged = pane !== this.previewPane;
    this.previewPane = pane;
    if (paneChanged || changed.has('previewContent')) void this.watchHeadings();
  }

  connectedCallback() {
    super.connectedCallback();
    const storedZoom = Number(localStorage.getItem(ZOOM_KEY));
    if (ZOOM_SCALES.includes(storedZoom)) this.readerScale = storedZoom;
    // the persisted editor options win over the defaults, same as the zoom
    try {
      const stored = JSON.parse(localStorage.getItem(MDOPTS_KEY) ?? '{}') as {
        lineNumbers?: string;
        wordWrap?: string;
      };
      if (stored.lineNumbers === 'on' || stored.lineNumbers === 'off') {
        this.mdLineNumbers = stored.lineNumbers;
      }
      if (stored.wordWrap === 'on' || stored.wordWrap === 'off') {
        this.mdWordWrap = stored.wordWrap;
      }
    } catch {
      // a corrupt localStorage entry keeps the defaults
    }
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
      this.requestUpdate();
    });
    window.addEventListener('keydown', this.handleKey);
    // in the Tauri shell, native menu items emit "shortcut" events
    onAppShortcut((name) => this.handleShortcut(name));
    // macOS sends a double-clicked markdown file to the running app as an event
    onOpenMdFile((path) => this.openMdFile(path));
    void this.init();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
    window.removeEventListener('keydown', this.handleKey);
    if (this.previewTimer !== null) window.clearTimeout(this.previewTimer);
    if (this.statusTimer !== undefined) window.clearTimeout(this.statusTimer);
    this.headingObserver?.disconnect();
    this.headingObserver = null;
  }

  // native menu items: save, contents, zoom, settings, folder picker
  private handleShortcut = (name: string) => {
    if (name === 'save') void this.save();
    else if (name === 'zoom-in') this.zoomStep(1);
    else if (name === 'zoom-out') this.zoomStep(-1);
    else if (name === 'zoom-reset') this.zoomTo(100);
    else if (name === 'contents') this.openContents();
    else if (name === 'open-file') void this.pickMdFile();
    else if (name === 'close-book') this.closeBook();
    else if (name === 'settings') this.settingsOpen = true;
    // the folder picker of the book is inside the «Открыть книгу» dialog, so the
    // menu has one entry for opening a book from a repository or from a folder
    else if (name === 'open-book') this.bookOpen = true;
    else if (name === 'choose-books-dir') void this.pickBooksDir();
    else if (name === 'undo') this.editorCommand('undo');
    else if (name === 'redo') this.editorCommand('redo');
  };

  // the native Правка menu routes undo/redo to the Monaco instance
  private editorCommand(command: 'undo' | 'redo') {
    const monaco = this.editorEl()?.getEditor();
    if (!monaco) return;
    monaco.getAction(command)?.run();
  }

  // the mounted editor component (null while Monaco is lazily loading)
  private editorEl(): AppCodeEditor | null {
    return (this.shadowRoot?.querySelector('app-code-editor') as AppCodeEditor | null) ?? null;
  }

  private handleKey = (e: KeyboardEvent) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = e.key.toLowerCase();
    // Ctrl+Shift+O opens a markdown file, Ctrl+Shift+G opens the «Открыть книгу»
    // dialog, Ctrl+W / Ctrl+Shift+W close the book (the menu items do the same).
    // Shift is allowed only for these three; WebView2 takes Ctrl+W before the native
    // menu, so the page route is what fires in the packaged app, and the shifted
    // shortcuts reach the menu on every platform
    if ((k === 'o' && e.shiftKey) || (k === 'g' && e.shiftKey) || k === 'w') {
      e.preventDefault();
      if (k === 'o') {
        void this.pickMdFile();
        return;
      }
      if (k === 'g') {
        this.bookOpen = true;
        return;
      }
      this.closeBook();
      return;
    }
    if (e.shiftKey) return;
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

  // the last opened chapter is remembered per book (the key carries the book root):
  // switching books opens the chapter the reader left in that book, and a key of
  // one book can never open a file of another book
  private lastKey(): string {
    return `${LASTFILE_KEY}:${this.rootPath}`;
  }

  // the app opens on the start screen: the config gives the books folder and the
  // book the reader was last at, the tiles list the library
  private async init() {
    try {
      const cfg = await fetchConfig();
      this.contentsFile = cfg.contents;
      this.tocFile = cfg.toc;
      this.rootPath = cfg.root;
      this.booksDir = cfg.booksDir ?? '';
    } catch {
      // server unavailable: the start screen stays empty
    }
    void this.refreshBooks();
    this.openFiles = await fetchOpenFiles();
    // the .md file association: the file the operating system started the app with
    // opens as a document, the same route as a file picked with the dialog
    const start = await startupFile();
    if (start) void this.openMdFile(start);
  }

  // the metadata and the TOC of the book the app is pointed at (toc.yaml when the
  // book folder has one, DocFX-style parts → chapters → sections; contents.md is the
  // fallback and the marker). Reading the outline is kept apart from opening a
  // document, so a file opened from the OS shows the book outline without stealing
  // the document the reader is looking at
  private async buildToc() {
    try {
      const tocRes = await readFile(this.tocFile);
      const contentsRes = await readFile(this.contentsFile);
      const metaRes = await readFile('book.yaml');
      this.bookMeta = metaRes.ok ? parseBookMeta(metaRes.content ?? '') : emptyMeta();
      this.rootFound = tocRes.ok || contentsRes.ok;
      if (tocRes.ok) {
        this.toc = tocFromYaml(tocRes.content ?? '');
        this.toc.title = this.bookMeta.title || bookTitle(contentsRes.content ?? '');
      } else {
        this.toc = parseContents(contentsRes.content ?? '');
        this.toc.title = this.bookMeta.title || this.toc.title;
      }
    } catch {
      // the book folder is not readable: the sidebar shows the folder prompt
    }
  }

  // the book the app is pointed at: rebuild the outline and open the chapter the
  // reader left in this book, or its contents
  private async loadBook() {
    this.toc = null;
    this.doc = null;
    this.editorValue = '';
    this.previewContent = '';
    this.dirty = false;
    this.missing = false;
    this.activeChapterId = null;
    this.activeHeadingIndex = 0;
    this.bookMeta = emptyMeta();
    // the editor is cleared along with the document, so its change event must not
    // read the previous file as an unsaved edit against the old savedContent
    this.savedContent = '';
    await this.buildToc();
    // this.toc is narrowed to null by the reset above, so the outline is read through
    // a typed local after buildToc has filled it
    const toc = this.toc as Toc | null;
    const last = localStorage.getItem(this.lastKey());
    const chapter = last && toc ? toc.parts.flatMap((p) => p.chapters).find((c) => c.file === last) : undefined;
    if (chapter) void this.doOpen(chapter);
    else this.openContents();
    this.screen = 'book';
  }

  // the folder picker is only available in the Tauri shell
  private get canChooseRoot(): boolean {
    return isTauri();
  }

  // the Rust side shows a native folder picker, stores the choice and returns
  // the new root; open the book it points at
  private async chooseRoot() {
    const root = await chooseBookRoot();
    if (!root) return;
    this.rootPath = root;
    void this.loadBook();
    void this.refreshBooks();
  }

  // the library list is scanned on the app side (subfolders of the books folder
  // with the book marker), the current book is kept in the list when it lives
  // outside the library; the metadata (book.yaml), the title of contents.md and the
  // chapter count are read per book, so the tiles and the settings list show them
  private async refreshBooks() {
    const entries = await fetchBooks();
    const tiles: BookTile[] = [];
    const withMeta: BookEntry[] = [];
    for (const entry of entries) {
      const [contents, toc, meta] = await Promise.all([
        readBookFile(entry.root, 'contents.md'),
        readBookFile(entry.root, 'toc.yaml'),
        readBookMeta(entry.root),
      ]);
      const source = toc.ok ? toc.content ?? '' : contents.content ?? '';
      const chapters = (toc.ok ? tocFromYaml(source) : parseContents(source)).parts
        .flatMap((part) => part.chapters)
        .length;
      // the metadata wins over the name of the folder and the heading of contents.md;
      // the cover the metadata names wins over the cover.* file found in the folder
      const title = meta.title || bookTitle(contents.content ?? '');
      const cover = meta.cover || entry.cover;
      withMeta.push({ ...entry, meta, cover });
      tiles.push({
        name: entry.name,
        root: entry.root,
        current: entry.current,
        cover: cover ? await coverUrl(entry.root, cover) : '',
        title,
        authors: meta.authors.join(', '),
        chapters,
      });
    }
    this.books = withMeta;
    this.tiles = tiles;
  }

  // the books folder is picked in the app and typed in the browser dev mode;
  // both persist it, and the library is re-scanned
  private async saveBooksDir(path: string) {
    const res = await setBooksDir(path);
    if (res.ok && res.root) this.booksDir = res.root;
    void this.refreshBooks();
  }

  private async pickBooksDir() {
    const dir = await chooseBooksDir();
    if (!dir) return;
    this.booksDir = dir;
    void this.refreshBooks();
  }

  // a book the dialog produced: a downloaded bundle (the library folder it was
  // written into) or a folder the reader pointed at. The dialog closes, the switch
  // goes through the unsaved-changes dialog like any other book switch
  private openFromDialog(root: string) {
    this.bookOpen = false;
    if (root) this.openBook(root);
  }

  // switch the app to a book of the library; unsaved changes are confirmed the
  // same way as a chapter switch
  private openBook(root: string) {
    if (this.dirty) {
      this.openPending = { chapter: null, bookRoot: root };
      this.confirmOpen = true;
      return;
    }
    void this.doOpenBook(root);
  }

  // the switch result is shown under the switcher and fades out: switching books
  // has no other visible feedback when the sidebar is scrolled to a chapter
  private showBookStatus(text: string, kind: 'ok' | 'error') {
    this.bookStatus = text;
    this.bookStatusKind = kind;
    if (this.statusTimer !== undefined) window.clearTimeout(this.statusTimer);
    this.statusTimer = window.setTimeout(() => {
      this.bookStatus = '';
    }, 6000);
  }

  private async doOpenBook(root: string) {
    const t = getTranslation(this.currentLang).viewer;
    const res = await setBookRoot(root);
    if (!res.ok) {
      this.showBookStatus(t.bookSwitchFailed.replace('{error}', res.message ?? ''), 'error');
      return;
    }
    this.rootPath = res.root ?? root;
    await this.loadBook();
    void this.refreshBooks();
    const name = (res.root ?? root).split(/[\\/]/).filter(Boolean).pop() ?? '';
    this.showBookStatus(t.bookOpened.replace('{name}', name), 'ok');
  }

  // closing a book returns to the start screen; the book folder stays the app root,
  // so the tile list marks the book the reader left and the switcher keeps it
  private closeBook() {
    if (this.screen === 'start') return;
    if (this.dirty) {
      this.openPending = { chapter: null, close: true };
      this.confirmOpen = true;
      return;
    }
    this.screen = 'start';
    void this.refreshBooks();
  }

  // taking a book out of the library list: the files on disk stay, the shell drops
  // the entry. The current book closes first, and closing it with unsaved changes
  // goes through the same dialog as «Закрыть книгу»
  private removeTile(tile: BookTile) {
    if (tile.current) {
      if (this.dirty) {
        this.openPending = { chapter: null, close: true, removeRoot: tile.root };
        this.confirmOpen = true;
        return;
      }
      this.screen = 'start';
    }
    void removeBook(tile.root).then(() => this.refreshBooks());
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

  // scroll-spy without a scroll listener: a scroll event listener on the pane
  // makes the pane a main-thread scroller, so every wheel movement after the
  // renderer goes idle has to wake the main thread — the freeze on the first
  // scroll move. IntersectionObserver keeps the pane composited: the compositor
  // scrolls alone, and the spy runs only when a heading crosses the spy line
  private headingObserver: IntersectionObserver | null = null;
  private headingEls: HTMLHeadingElement[] = [];

  private spyHeadings(): void {
    const pane = this.previewPane;
    if (!pane || this.headingEls.length === 0) return;
    const top = pane.getBoundingClientRect().top;
    let idx = 0;
    for (let i = 0; i < this.headingEls.length; i++) {
      if (this.headingEls[i].getBoundingClientRect().top - top <= 96) idx = i;
    }
    if (idx !== this.activeHeadingIndex) this.activeHeadingIndex = idx;
  }

  private observeHeadings(): void {
    const pane = this.previewPane;
    const heads = this.articleHeadings();
    this.headingObserver?.disconnect();
    this.headingObserver = null;
    this.headingEls = heads ? Array.from(heads) : [];
    if (!pane || this.headingEls.length === 0) return;
    // the observer root is the viewport (null): the headings live in the
    // app-markdown shadow tree, and IntersectionObserver ignores a root from a
    // different tree, so a pane-rooted observer never fires. The viewport band is
    // shrunk to the spy line — pane top + 96px, the old scroll threshold — so a
    // crossing fires the spy, which reads the exact positions
    const spyLine = Math.round(pane.getBoundingClientRect().top) + 96;
    const observer = new IntersectionObserver(() => this.spyHeadings(), {
      root: null,
      rootMargin: `-${spyLine}px 0px 0px 0px`,
      threshold: 0,
    });
    for (const head of this.headingEls) observer.observe(head);
    this.headingObserver = observer;
    this.spyHeadings();
  }

  // the markdown component re-renders on content change, and the heading
  // elements exist only after its update, so the observer is rebuilt on that
  // update (content, language, zoom, pane re-created by the mode switch)
  private async watchHeadings(): Promise<void> {
    const md = this.shadowRoot?.querySelector('app-markdown') as
      | (HTMLElement & { updateComplete?: Promise<unknown> })
      | null;
    await (md?.updateComplete ?? Promise.resolve());
    this.observeHeadings();
  }

  private scrollToHeading(index: number) {
    const target = this.articleHeadings()?.[index];
    if (!target) return;
    this.activeHeadingIndex = index;
    this.alignToTop(target);
  }

  // content-visibility skips off-screen blocks, so a block that is about to be
  // reached is measured by its intrinsic size until it renders: scrolling to a
  // heading lands imprecisely on the first visit and the layout grows under the
  // scroll. Re-align on the following frames until the heading sits at the top.
  private alignToTop(target: Element, frames = 10): void {
    const pane = this.previewPane;
    if (!pane) return;
    const delta = target.getBoundingClientRect().top - pane.getBoundingClientRect().top;
    if (delta > 1 || delta < -1) pane.scrollTop += delta;
    if (frames > 1) requestAnimationFrame(() => this.alignToTop(target, frames - 1));
  }

  // programmatic scrolls (outline click, open chapter, scroll to top) move the
  // pane in one step, and IntersectionObserver sees one big intersection change
  // for it: sample the spy for a few frames after such a jump so the rail ends
  // on the heading the reader actually landed at
  private settleSpy(frames = 12): void {
    requestAnimationFrame(() => {
      this.spyHeadings();
      if (frames > 1) this.settleSpy(frames - 1);
    });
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
      this.openPending = { chapter: null };
      this.confirmOpen = true;
      return;
    }
    this.doc = { id: 'contents', label: getTranslation(this.currentLang).viewer.contentsDoc, file: this.contentsFile };
    this.activeChapterId = 'contents';
    void (async () => {
      const res = await readFile(this.contentsFile);
      this.fileContentAndPreview(res.content ?? '', !res.ok);
    })();
  }

  private fileContentAndPreview(content: string, missing: boolean) {
    this.savedContent = content;
    this.editorValue = content;
    this.missing = missing;
    this.dirty = false;
    // the editor keeps the raw markdown, the preview gets the pictures: a
    // relative image path is read through the file API as a data: URL
    void this.setPreview(content);
  }

  // the preview content is the markdown with every book image resolved; the read
  // is cached per file, so re-opening a chapter costs nothing. A slower image read
  // must not overwrite a preview the reader has already moved to
  private async setPreview(content: string) {
    const resolved = await resolveImages(content, this.rootPath);
    if (this.editorValue === content) this.previewContent = resolved;
  }

  // a TOC chapter link: open the chapter file the link points to
  private openDoc(chapter: TocChapter) {
    if (this.dirty) {
      this.openPending = { chapter };
      this.confirmOpen = true;
      return;
    }
    void this.doOpen(chapter);
  }

  private async doOpen(chapter: TocChapter) {
    const res = await readFile(chapter.file);
    this.doc = { id: chapter.id, label: chapter.label, file: chapter.file };
    this.fileContentAndPreview(res.content ?? '', !res.ok);
    this.activeChapterId = chapter.id;
    localStorage.setItem(this.lastKey(), chapter.file);
    this.activeHeadingIndex = 0;
    requestAnimationFrame(() => {
      this.previewPane?.scrollTo({ top: 0 });
      this.settleSpy();
    });
  }

  // «Открыть файл…»: in the Tauri shell the system dialog picks a markdown file
  // (the picked file joins the list), in the browser dev mode the path dialog of the
  // app takes it (there is no native dialog in a page)
  private async pickMdFile() {
    if (!this.canChooseRoot) {
      this.pathOpen = true;
      return;
    }
    const path = await chooseMdFile();
    if (path) void this.openMdFile(path);
  }

  // a file the reader picked: open it as a document. The file lives outside the
  // book, so the read goes through the absolute-path API, and the file joins the
  // list of opened files
  private openMdFile(path: string) {
    if (this.dirty) {
      this.openPending = { chapter: null, mdPath: path };
      this.confirmOpen = true;
      return;
    }
    void this.doOpenMd(path);
  }

  private async doOpenMd(path: string) {
    const t = getTranslation(this.currentLang).viewer;
    const res = await readAny(path);
    if (!res.ok) {
      this.showBookStatus(t.fileMissing, 'error');
      return;
    }
    this.screen = 'book';
    this.doc = {
      id: `md:${path}`,
      label: path.split(/[\\/]/).filter(Boolean).pop() ?? path,
      file: path,
      external: true,
    };
    this.fileContentAndPreview(res.content ?? '', false);
    this.activeChapterId = this.doc.id;
    this.activeHeadingIndex = 0;
    // the app may start on a file from the OS with no book loaded: build the book
    // outline for the sidebar, the file stays the open document
    if (!this.toc && this.rootPath) void this.buildToc();
    this.openFiles = await changeOpenFile(path, 'add');
    requestAnimationFrame(() => {
      this.previewPane?.scrollTo({ top: 0 });
      this.settleSpy();
    });
  }

  // a row of the opened-files list: open the file again, drop it from the list
  private async removeOpenFile(path: string) {
    this.openFiles = await changeOpenFile(path, 'remove');
    if (this.doc?.file === path) {
      this.doc = null;
      this.activeChapterId = null;
      this.fileContentAndPreview('', true);
    }
  }

  // markdown toolbar action, canonical BusinessUI app-blog semantics: replace the
  // current selection with prefix+body+suffix (body = the selected text, or the
  // placeholder when nothing is selected), then re-select the inserted body so
  // typing replaces the placeholder. Monaco's executeEdits fires the change event,
  // so the live preview and the dirty flag update through the normal channel.
  private applyToolbarSnippet(prefix: string, suffix = '', placeholder = '') {
    const monaco = this.editorEl()?.getEditor();
    const model = monaco?.getModel();
    if (!monaco || !model) return;
    const sel = monaco.getSelection();
    const start = sel
      ? model.getOffsetAt({ lineNumber: sel.startLineNumber, column: sel.startColumn })
      : model.getValueLength();
    const end = sel
      ? model.getOffsetAt({ lineNumber: sel.endLineNumber, column: sel.endColumn })
      : model.getValueLength();
    const selected = model.getValue().substring(start, end) || placeholder;
    const inserted = `${prefix}${selected}${suffix}`;
    const pos = model.getPositionAt(end);
    monaco.executeEdits('toolbar', [
      {
        range: {
          startLineNumber: sel ? sel.startLineNumber : pos.lineNumber,
          startColumn: sel ? sel.startColumn : pos.column,
          endLineNumber: sel ? sel.endLineNumber : pos.lineNumber,
          endColumn: sel ? sel.endColumn : pos.column,
        },
        text: inserted,
        forceMoveMarkers: true,
      },
    ]);
    if (selected.length > 0) {
      const bodyStart = model.getPositionAt(start + prefix.length);
      const bodyEnd = model.getPositionAt(start + prefix.length + selected.length);
      monaco.setSelection({
        startLineNumber: bodyStart.lineNumber,
        startColumn: bodyStart.column,
        endLineNumber: bodyEnd.lineNumber,
        endColumn: bodyEnd.column,
      });
    }
    monaco.focus();
  }

  // find in the markdown text: Monaco's built-in find widget, opened through the
  // component API (Ctrl+F in the focused editor does the same)
  private openEditorFind() {
    this.editorEl()?.openFind();
  }

  // the editor settings menu toggles the code editor hooks and persists the choice
  private handleEditorSettings(e: CustomEvent<MenuItemSelectDetail>) {
    const value = e.detail.value;
    if (value === 'line-numbers') {
      this.mdLineNumbers = this.mdLineNumbers === 'on' ? 'off' : 'on';
    } else if (value === 'word-wrap') {
      this.mdWordWrap = this.mdWordWrap === 'on' ? 'off' : 'on';
    }
    localStorage.setItem(
      MDOPTS_KEY,
      JSON.stringify({ lineNumbers: this.mdLineNumbers, wordWrap: this.mdWordWrap })
    );
  }

  private schedulePreview() {
    if (this.previewTimer !== null) window.clearTimeout(this.previewTimer);
    // live preview re-parses markdown 250ms after the last keystroke: a 100 KB
    // chapter re-rendered on every char would drop frames
    this.previewTimer = window.setTimeout(() => {
      void this.setPreview(this.editorValue);
    }, 250);
  }

  private async save() {
    if (!this.doc || !this.dirty) return;
    // a book file is written through the root-restricted API, a picked file is
    // written by its absolute path
    const res = this.doc.external
      ? await writeAny(this.doc.file, this.editorValue)
      : await writeFile(this.doc.file, this.editorValue);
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
    if (pending.close) {
      this.screen = 'start';
      // taking the book out of the list after the dialog: the shell drops the
      // entry, the files on disk stay, and the tiles are rebuilt from the list
      if (pending.removeRoot) {
        void removeBook(pending.removeRoot).then(() => this.refreshBooks());
      } else {
        void this.refreshBooks();
      }
    } else if (pending.mdPath) void this.doOpenMd(pending.mdPath);
    else if (pending.bookRoot) void this.doOpenBook(pending.bookRoot);
    else if (pending.chapter) void this.doOpen(pending.chapter);
    else void this.openContents();
  }

  render() {
    const t = getTranslation(this.currentLang);
    const outline = this.mode === 'edit' ? [] : this.outlineItems(this.previewContent);
    // the brand subtitle is the book being read, the library on the start screen
    const brandSub = this.screen === 'book' ? (this.toc ? this.toc.title : '') : t.library.title;

    return html`
      <header class="topbar">
        <div class="brand">
          <span class="brand-name">Матан</span>
          <span class="book-title">${brandSub}</span>
        </div>
        <!-- the start screen has no document: its info line is the books folder -->
        ${this.screen === 'book'
          ? this.doc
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
            : html`<div class="doc-info"><span class="doc-placeholder">${t.viewer.noDocument}</span></div>`
          : html`
              <div class="doc-info">
                <span class="file-path mono" title="${this.booksDir}">${this.booksDir}</span>
              </div>
            `}
        <div class="actions">
          <!-- the reading controls belong to the book screen: the start screen has
               no document, no mode, no zoom and no chapter to save -->
          ${this.screen === 'book'
            ? html`
          <div class="mode-switch">
            <!-- icon-only mode buttons in the canonical icon-button style, the same
                 geometry as the settings control; the active mode is marked through
                 the canonical --icon-btn-* custom properties -->
            <app-button
              class="mode-btn ${this.mode === 'view' ? 'is-active' : ''}"
              size="sm"
              variant="icon"
              aria-label="${t.viewer.viewMode}"
              title="${t.viewer.viewMode}"
              @click="${() => (this.mode = 'view')}"
            >
              <span slot="start">${iconEye(15)}</span>
            </app-button>
            <app-button
              class="mode-btn ${this.mode === 'edit' ? 'is-active' : ''}"
              size="sm"
              variant="icon"
              aria-label="${t.viewer.editMode}"
              title="${t.viewer.editMode}"
              @click="${() => (this.mode = 'edit')}"
            >
              <span slot="start">${iconEdit(15)}</span>
            </app-button>
          </div>
          <app-button
            size="sm"
            variant="icon"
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
          `
            : ''}
          <!-- opening a book is the entry the start screen uses (its action tile) and
               the entry the reader uses from the book screen, so the icon-only button
               is on the topbar of both screens. The dialog takes a repository URL or
               a book folder path, and the folder picker lives inside it -->
          <app-button
            size="sm"
            variant="icon"
            aria-label="${t.library.open}"
            title="${t.library.open}"
            @click="${() => (this.bookOpen = true)}"
          >
            <span slot="start">${iconFolder(15)}</span>
          </app-button>
          <!-- closing the book returns to the start screen (the menu item and
               Ctrl+W do the same), so it lives only on the book screen -->
          ${this.screen === 'book'
            ? html`
                <app-button
                  size="sm"
                  variant="icon"
                  aria-label="${t.viewer.closeBook}"
                  title="${t.viewer.closeBook}"
                  @click="${() => this.closeBook()}"
                >
                  <span slot="start">${iconLogOut(15)}</span>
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
        <!-- the book screen is sidebar + reader; the start screen replaces the
             whole body with the library tiles -->
        ${this.screen === 'book'
          ? html`
        <aside class="sidebar">
          <!-- book switcher: canonical app-select of the library books, the value
               is the folder the app is pointed at; a book switch goes through the
               unsaved-changes dialog like a chapter switch -->
          ${this.books.length
            ? html`
                <app-select
                  class="book-switch"
                  size="sm"
                  label="${t.viewer.bookSwitch}"
                  .options="${this.books.map((book) => ({ value: book.root, label: book.name }))}"
                  .value="${this.rootPath}"
                  @change="${(e: CustomEvent<SelectChangeDetail>) => this.openBook(e.detail.value)}"
                ></app-select>
              `
            : ''}
          ${this.bookStatus
            ? html`<div class="book-status is-${this.bookStatusKind}">${this.bookStatus}</div>`
            : ''}
          <!-- opened files: the files the reader picked outside the book (the list
               is kept by the shell side, so it survives restarts). The head carries
               the «open a file» button, a row opens the file, the button drops the
               row from the list -->
          <div class="files-head">
            <span class="files-title">${iconFileText(14)}<span>${t.viewer.openFiles}</span></span>
            <app-button
              size="sm"
              variant="icon"
              aria-label="${t.viewer.openFile}"
              title="${t.viewer.openFile}"
              @click="${() => void this.pickMdFile()}"
            >
              <span slot="start">${iconPlus(15)}</span>
            </app-button>
          </div>
          ${this.openFiles.length
            ? this.openFiles.map(
                (file) => html`
                  <div class="file-row ${this.doc?.file === file.path ? 'is-active' : ''}">
                    <a
                      class="file-link ${file.missing ? 'is-missing' : ''}"
                      href="${file.path}"
                      title="${file.path}"
                      @click="${(e: MouseEvent) => {
                        e.preventDefault();
                        if (!file.missing) this.openMdFile(file.path);
                      }}"
                      >${file.name}</a
                    >
                    <!-- the row drops the file from the list: a borderless ghost
                         control, smaller than the row controls of the head -->
                    <app-button
                      size="xs"
                      variant="ghost"
                      aria-label="${t.viewer.removeFile}"
                      title="${t.viewer.removeFile}"
                      @click="${() => void this.removeOpenFile(file.path)}"
                    >
                      <span slot="start">${iconX(14)}</span>
                    </app-button>
                  </div>
                `
              )
            : html`<div class="files-empty">${t.viewer.noOpenFiles}</div>`}
          <!-- real links: every TOC row points at the book file it opens, so the
               sidebar is inspectable and the row carries its target. Clicks are
               intercepted (preventDefault) because the webview serves the app,
               not the book files; the link target is the chapter path -->
          <a
            class="toc-contents ${this.activeChapterId === 'contents' ? 'is-active' : ''}"
            href="${this.contentsFile}"
            title="${this.contentsFile}"
            @click="${(e: MouseEvent) => {
              e.preventDefault();
              this.openContents();
            }}"
          >
            ${t.viewer.tocTitle}
          </a>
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
        `
          : html`
              <!-- start screen: a tile per book of the library (the cover the book
                   ships, the title of contents.md, the chapter count) and one action
                   tile: open a book, from a GitHub repository or from a folder -->
              <div class="start-screen">
                <div class="tiles">
                  ${this.tiles.map(
                    (tile) => html`
                      <!-- the tile is the catalog card: one button carries the cover,
                           the title, the authors and the chapter count; the reader takes
                           the book out of the library list with the round control in the
                           top-right corner of the card -->
                      <div class="tile" title="${tile.name}">
                        <button
                          type="button"
                          class="tile-open"
                          @click="${() => this.openBook(tile.root)}"
                        >
                          <span
                            class="tile-cover ${tile.cover ? 'has-image' : ''}"
                            style="${tile.cover ? `background-image: url(${tile.cover})` : ''}"
                            >${tile.cover ? '' : tile.name.slice(0, 1).toUpperCase()}</span
                          >
                          <span class="tile-title">${tile.title || tile.name}</span>
                          ${tile.authors ? html`<span class="tile-authors">${tile.authors}</span>` : ''}
                          <span class="tile-meta">
                            ${t.library.chapters.replace('{n}', String(tile.chapters))}
                          </span>
                          ${tile.current ? html`<span class="tile-current">${t.library.current}</span>` : ''}
                        </button>
                        <app-button
                          class="tile-remove"
                          size="xs"
                          variant="ghost"
                          aria-label="${t.library.remove}"
                          title="${t.library.remove}"
                          @click="${() => this.removeTile(tile)}"
                        >
                          <span slot="start">${iconX(14)}</span>
                        </app-button>
                      </div>
                    `
                  )}
                  <button
                    type="button"
                    class="tile tile-action"
                    @click="${() => (this.bookOpen = true)}"
                  >
                    <span class="tile-cover">${iconFolder(28)}</span>
                    <span class="tile-title">${t.library.open}</span>
                    <span class="tile-meta">${t.library.openHint}</span>
                  </button>
                </div>
                ${this.tiles.length
                  ? ''
                  : html`<div class="start-empty">${t.library.noBooks}</div>`}
              </div>
            `}
      </div>

      <app-modal
        .open="${this.settingsOpen}"
        .caption="${t.settings.title}"
        size="lg"
        @close="${() => (this.settingsOpen = false)}"
      >
        <viewer-settings-panel
          .booksDir="${this.booksDir}"
          @save-books-dir="${(e: CustomEvent<{ value: string }>) => void this.saveBooksDir(e.detail.value)}"
          @choose-books-dir="${() => void this.pickBooksDir()}"
        ></viewer-settings-panel>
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
        .open="${this.bookOpen}"
        .caption="${t.library.openTitle}"
        size="md"
        @close="${() => (this.bookOpen = false)}"
      >
        <!-- one dialog for both sources of a book: a GitHub repository (the dialog
             reads the repository and writes the files through the app file API) and
             a book folder on the computer (the host reads the folder and remembers
             it). The host owns the library state, the book switch and closing; the
             books folder is the settings panel's control, the dialog writes into it -->
        <viewer-open-book-dialog
          .booksDir="${this.booksDir}"
          .books="${this.books}"
          @book-imported="${(e: CustomEvent<BookImportDetail>) => this.openFromDialog(e.detail.root)}"
          @book-opened="${(e: CustomEvent<BookOpenDetail>) => this.openFromDialog(e.detail.root)}"
        ></viewer-open-book-dialog>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          @click="${() => (this.bookOpen = false)}"
        >
          ${t.common.close}
        </app-button>
      </app-modal>

      <app-modal
        .open="${this.pathOpen}"
        .caption="${t.viewer.openFile}"
        size="sm"
        @close="${() => (this.pathOpen = false)}"
      >
        <!-- the browser has no system file dialog: the path of the markdown file is
             typed here, the app opens it and adds it to the list of opened files -->
        <app-input
          label="${t.viewer.filePath}"
          .value="${this.pathValue}"
          placeholder="${t.viewer.pathPlaceholder}"
          @change="${(e: CustomEvent<InputChangeDetail>) => (this.pathValue = e.detail.value)}"
        ></app-input>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => (this.pathOpen = false)}"
        >
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${!this.pathValue.trim()}"
          @click="${() => {
            const path = this.pathValue.trim();
            this.pathOpen = false;
            this.openMdFile(path);
          }}"
        >
          ${t.viewer.openFile}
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

  // one TOC row = one chapter link. Headings below chapter level are not listed
  // here: the document structure lives in the reader's outline rail
  private renderChapter(ch: TocChapter) {
    const active = this.activeChapterId === ch.id;
    return html`
      <a
        class="toc-chapter ${active ? 'is-active' : ''}"
        href="${ch.file}"
        title="${ch.file}"
        aria-current="${active ? 'true' : 'false'}"
        @click="${(e: MouseEvent) => {
          e.preventDefault();
          if (active) {
            // re-clicking the active link scrolls the reader back to the top
            this.previewPane?.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          this.openDoc(ch);
        }}"
      >
        <span class="toc-label">${ch.label}</span>
      </a>
    `;
  }

  // the canonical BusinessUI blog-editor markdown toolbar: one app-toolbar row at
  // size sm with app-toolbar-button and app-toolbar-separator children, the same
  // heading / text / code / quote / list / link / table / divider / find / settings
  // groups as the blog editor, plus the KaTeX formula group the book needs
  private renderMarkdownToolbar(v: TranslationType['viewer']) {
    const b = v.editorToolbar;
    const tips = b.tips;
    // the table snippet headers follow the interface language
    const table = `\n| ${b.tableColumn} 1 | ${b.tableColumn} 2 |\n| :--- | ---: |\n| A | 100 |\n`;
    return html`
      <app-toolbar class="editor-toolbar" size="sm">
        <app-toolbar-button
          aria-label="${tips.h2}"
          @click="${() => this.applyToolbarSnippet('\n## ', '\n', b.h2)}"
        >${b.h2}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.h3}"
          @click="${() => this.applyToolbarSnippet('\n### ', '\n', b.h3)}"
        >${b.h3}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.h4}"
          @click="${() => this.applyToolbarSnippet('\n#### ', '\n', b.h4)}"
        >${b.h4}</app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.bold}"
          @click="${() => this.applyToolbarSnippet('**', '**', b.bold)}"
        >${b.bold}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.italic}"
          @click="${() => this.applyToolbarSnippet('*', '*', b.italic)}"
        ><em>${b.italic}</em></app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.code}"
          @click="${() => this.applyToolbarSnippet('`', '`', 'code')}"
        >
          <span slot="start">${iconCode(13)}</span>
          <span>${b.code}</span>
        </app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.codeBlock}"
          @click="${() => this.applyToolbarSnippet('\n```\n', '\n```\n', 'code')}"
        >
          <span>${b.codeBlock}</span>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.formula}"
          @click="${() => this.applyToolbarSnippet('$', '$', 'x^2')}"
        >${b.formula}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.formulaBlock}"
          @click="${() => this.applyToolbarSnippet('\n$$\n', '\n$$\n', 'a^2 + b^2 = c^2')}"
        >${b.formulaBlock}</app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.quote}"
          @click="${() => this.applyToolbarSnippet('\n> ', '\n', b.quote)}"
        >
          <span>${b.quote}</span>
        </app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.list}"
          @click="${() => this.applyToolbarSnippet('\n- ', '\n', b.list)}"
        >
          <span slot="start">${iconList(13)}</span>
          <span>${b.list}</span>
        </app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.checklist}"
          @click="${() => this.applyToolbarSnippet('\n- [ ] ', '\n', b.checklist)}"
        >
          <span>${b.checklist}</span>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.link}"
          @click="${() => this.applyToolbarSnippet('[', '](https://example.com)', b.link)}"
        >
          <span slot="start">${iconLink(13)}</span>
        </app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.table}"
          @click="${() => this.applyToolbarSnippet(table, '', '')}"
        >
          <span slot="start">${iconColumns(13)}</span>
          <span>${b.table}</span>
        </app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.hr}"
          @click="${() => this.applyToolbarSnippet('\n---\n', '', '')}"
        >
          <span>${b.hr}</span>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.search}"
          @click="${() => this.openEditorFind()}"
        >
          <span slot="start">${iconSearch(13)}</span>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <!-- editor view settings: checkable menu items toggle the code editor hooks -->
        <app-toolbar-button
          aria-label="${tips.settings}"
          @select="${(e: CustomEvent<MenuItemSelectDetail>) => this.handleEditorSettings(e)}"
        >
          <span slot="start">${iconSettings(13)}</span>
          <span>${b.settings}</span>
          <app-menu-item
            value="line-numbers"
            checkable
            .checked="${this.mdLineNumbers === 'on'}"
            label="${b.lineNumbers}"
          ></app-menu-item>
          <app-menu-item
            value="word-wrap"
            checkable
            .checked="${this.mdWordWrap === 'on'}"
            label="${b.wordWrap}"
          ></app-menu-item>
        </app-toolbar-button>
      </app-toolbar>
    `;
  }

  private renderEditor() {
    const t = getTranslation(this.currentLang);
    const dark = store.isDarkFamily();
    return html`
      ${this.renderMarkdownToolbar(t.viewer)}
      <app-code-editor
        .value="${this.editorValue}"
        language="markdown"
        theme="${dark ? 'dark' : 'light'}"
        line-numbers="${this.mdLineNumbers}"
        word-wrap="${this.mdWordWrap}"
        folding="off"
        font-size="${Math.round(14 * (this.readerScale / 100))}"
        title="${t.viewer.findInText}"
        @change="${(e: CustomEvent<{ value: string }>) => {
          this.editorValue = e.detail.value;
          this.dirty = e.detail.value !== this.savedContent;
          this.schedulePreview();
        }}"
      ></app-code-editor>
      ${this.missing
        ? html`<div class="missing-note mono">${getTranslation(this.currentLang).viewer.createFileHint}</div>`
        : nothing}
    `;
  }
}
