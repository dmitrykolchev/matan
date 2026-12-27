// The shell bindings: the listener wiring (window key/mouse/scroll/resize,
// popstate, host drag-and-drop), the store subscription, the OS event
// subscriptions (native menu shortcuts, dropped paths, opened markdown files,
// the close request) and the shortcut de-duplicator. A Lit ReactiveController:
// hostConnected/hostDisconnected keep the add/remove symmetry, so a listener
// can never be wired on one side and missed on the other. The handlers that
// reach deep into the shell state stay in the shell and arrive as context
// callbacks; the shell writes the dragOver/dirty state through the accessors.
import { ReactiveController } from 'lit';
import { isTauri, onAppShortcut, onDropPaths, onCloseRequested, onOpenMdFile } from '../../domain/api';
import { isBookArchiveName } from '../../domain/book-zip';
import { decodeWebNavHash } from '../../domain/web-nav';
import { store } from '../../state/store';

export interface ShellBindingsContext {
  onKey(e: KeyboardEvent): void;
  onMouseNav(e: MouseEvent): void;
  onWindowScroll(): void;
  onWindowResize(): void;
  onPopState(e: PopStateEvent): void;
  onShortcut(name: string): void;
  onDroppedPaths(paths: string[]): void;
  onOpenMdFile(path: string): void;
  onCloseRequested(): void;
  onStoreChange(): void;
  recordOpenMdListenerReady(p: Promise<void>): void;
  markWebNavReady(): void;
  isDirty(): boolean;
  saveScrollPos(): void;
  getDragOver(): boolean;
  setDragOver(value: boolean): void;
  openBrowserMdFiles(files: File[]): void;
  handleBrowserDropFile(file: File): void;
}

export class ShellBindings implements ReactiveController {
  host: HTMLElement | null = null;

  private unsubscribe: (() => void) | null = null;
  private shortcutTimestamps = new Map<string, number>();

  constructor(private readonly ctx: ShellBindingsContext) {}

  hostConnected(): void {
    window.addEventListener('keydown', this.ctx.onKey, true);
    window.addEventListener('mouseup', this.ctx.onMouseNav, true);
    window.addEventListener('beforeunload', this.handleBeforeUnload);
    window.addEventListener('scroll', this.ctx.onWindowScroll, { passive: true });
    window.addEventListener('resize', this.ctx.onWindowResize, { passive: true });
    if (!isTauri()) {
      // the web build records the navigation history in the browser history:
      // back and forward move the reader, the URL keeps the current place
      window.addEventListener('popstate', this.ctx.onPopState);
      history.scrollRestoration = 'manual';
      this.ctx.markWebNavReady();
      // a hash the app did not write (an old section anchor, a stray fragment)
      // is dropped so the URL never claims a place the app is not at
      if (location.hash && !decodeWebNavHash(location.hash)) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    }
    this.host?.addEventListener('dragover', this.handleDragOver);
    this.host?.addEventListener('dragleave', this.handleDragLeave);
    this.host?.addEventListener('drop', this.handleDrop);
    // OS drag-and-drop and external shortcut events if emitted
    onAppShortcut((name) => this.ctx.onShortcut(name));
    // OS drag-and-drop onto the Tauri window
    onDropPaths((paths) => void this.ctx.onDroppedPaths(paths));
    // macOS sends a double-clicked markdown file to the running app as an event:
    // a file from the shell opens in focus mode, the same as at startup
    this.ctx.recordOpenMdListenerReady(onOpenMdFile((path) => this.ctx.onOpenMdFile(path)));
    // Tauri close guard prompts when there are unsaved edits
    onCloseRequested(() => this.ctx.onCloseRequested());
    this.unsubscribe = store.subscribe(() => this.ctx.onStoreChange());
  }

  hostDisconnected(): void {
    this.unsubscribe?.();
    this.unsubscribe = null;
    window.removeEventListener('keydown', this.ctx.onKey, true);
    window.removeEventListener('mouseup', this.ctx.onMouseNav, true);
    window.removeEventListener('beforeunload', this.handleBeforeUnload);
    window.removeEventListener('scroll', this.ctx.onWindowScroll);
    window.removeEventListener('resize', this.ctx.onWindowResize);
    window.removeEventListener('popstate', this.ctx.onPopState);
    this.host?.removeEventListener('dragover', this.handleDragOver);
    this.host?.removeEventListener('dragleave', this.handleDragLeave);
    this.host?.removeEventListener('drop', this.handleDrop);
  }

  /** the native menu fires some items twice in a row; drop the repeat */
  dedupeShortcut(name: string): boolean {
    const now = Date.now();
    const prev = this.shortcutTimestamps.get(name) ?? 0;
    if (now - prev < 180) return true;
    this.shortcutTimestamps.set(name, now);
    return false;
  }

  private handleBeforeUnload = (e: BeforeUnloadEvent) => {
    this.ctx.saveScrollPos();
    if (this.ctx.isDirty()) {
      e.preventDefault();
      e.returnValue = '';
    }
  };

  private handleDragOver = (e: DragEvent) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault();
    if (!this.ctx.getDragOver()) this.ctx.setDragOver(true);
  };

  private handleDragLeave = (e: DragEvent) => {
    const host = this.host;
    if (e.relatedTarget === null || !host?.contains(e.relatedTarget as Node)) {
      this.ctx.setDragOver(false);
    }
  };

  private handleDrop = (e: DragEvent) => {
    this.ctx.setDragOver(false);
    const files = e.dataTransfer?.files;
    if (!files || files.length === 0) return;
    e.preventDefault();
    if (isTauri()) return;
    const list = Array.from(files);
    if (list.length === 1 && isBookArchiveName(list[0].name)) {
      void this.ctx.handleBrowserDropFile(list[0]);
      return;
    }
    const nonZip = list.filter((f) => !isBookArchiveName(f.name));
    if (nonZip.length > 0) {
      void this.ctx.openBrowserMdFiles(nonZip);
      return;
    }
    void this.ctx.handleBrowserDropFile(list[0]);
  };
}