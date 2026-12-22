import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { saveTextFile } from '../../../domain/api';
import { buildStudyNotesMarkdown, type BookBookmark } from '../../../domain/bookmarks';
import type { Toc } from '../../../domain/toc';
import type { FileViewKind } from '../../../domain/file-types';
import type { OpenDoc } from '../document-opener';

export interface PrintMarkdownElementLike {
  hasPendingRender(): boolean;
  ensureAllRendered(): Promise<unknown>;
  updateComplete: Promise<unknown>;
}

export interface PrintExportControllerHost {
  getCurrentLang(): SupportedLang;
  getScreen(): 'book' | 'start';
  getMode(): 'view' | 'split' | 'edit';
  getDoc(): OpenDoc | null;
  getBookKey(): string;
  getContentsFile(): string;
  getToc(): Toc | null;
  getBookMetaTitle(): string;
  getBookmarks(): BookBookmark[];
  getActiveFileKind(): FileViewKind;
  getEditorValue(): string;
  getPreviewContent(): string;
  getMarkdownEl(): PrintMarkdownElementLike | null | undefined;
  showNotice(text: string): void;
}

export class PrintExportController {
  constructor(private readonly host: PrintExportControllerHost) {}

  async printDocument(): Promise<void> {
    const doc = this.host.getDoc();
    if (this.host.getScreen() !== 'book' || !doc || this.host.getMode() === 'edit') return;

    const md = this.host.getMarkdownEl();
    if (md) {
      if (md.hasPendingRender()) {
        await md.ensureAllRendered();
      } else {
        await md.updateComplete;
      }
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
    }

    // running header/footer: Chromium 131+ renders the @page margin boxes
    // (index.css) — the header carries the chapter label through --print-header
    // and the footer the page counter; engines without margin-box support fall
    // back to the browser's own chrome, which draws its header from
    // document.title, so the label is swapped in for the duration of the job.
    // afterprint restores everything when the job ends or is cancelled;
    // blocking browsers (Chromium) also restore right after the dialog closes
    // (idempotent, so the two paths cannot clash)
    const prevTitle = document.title;
    const label = doc.label;
    if (label) {
      document.title = label;
      document.documentElement.style.setProperty('--print-header', JSON.stringify(label));
      const restore = () => {
        document.title = prevTitle;
        document.documentElement.style.removeProperty('--print-header');
      };
      window.addEventListener('afterprint', restore, { once: true });
      window.print();
      restore();
    } else {
      window.print();
    }
  }

  async copyMarkdown(): Promise<void> {
    const text =
      this.host.getActiveFileKind() === 'markdown'
        ? this.host.getEditorValue()
        : this.host.getPreviewContent();
    if (!text || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(text);
      this.host.showNotice(getTranslation(this.host.getCurrentLang()).viewer.copiedMarkdown);
    } catch {
      // clipboard unavailable (permissions) — stay silent
    }
  }

  async exportStudyNotes(): Promise<void> {
    const tr = getTranslation(this.host.getCurrentLang());
    const t = tr.viewer;
    const bookKey = this.host.getBookKey();
    if (!bookKey) return;

    const contentsFile = this.host.getContentsFile();
    const toc = this.host.getToc();
    const chapters: { file: string; label: string }[] = [
      { file: contentsFile, label: t.contentsDoc },
    ];
    const seen = new Set<string>([contentsFile]);
    for (const part of toc?.parts ?? []) {
      for (const ch of part.chapters) {
        if (!seen.has(ch.file)) {
          seen.add(ch.file);
          chapters.push({ file: ch.file, label: ch.label });
        }
      }
    }
    const bookmarks = this.host.getBookmarks();
    const md = buildStudyNotesMarkdown({
      bookTitle: toc?.title || this.host.getBookMetaTitle() || tr.library.title,
      bookKey,
      chapters,
      bookmarks,
      labels: {
        heading: t.annotationsTab,
        bookmarksSection: t.bookmarksTab,
        notesSection: t.annotationsTab,
        phraseLabel: t.annotationTargetPhrase,
        paragraphLabel: t.annotationTargetParagraph,
        linePrefix: t.lineShort,
        empty: t.exportNotesEmpty,
        categories: {
          note: tr.markdown.categoryNote,
          important: tr.markdown.categoryImportant,
          question: tr.markdown.categoryQuestion,
        },
      },
    });
    if (md.includes(t.exportNotesEmpty) && bookmarks.length === 0) {
      this.host.showNotice(t.exportNotesEmpty);
      return;
    }
    const safeTitle =
      (toc?.title || 'study')
        .replace(/[^a-zA-Zа-яА-ЯёЁ0-9_-]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'study';
    const ok = await saveTextFile(`${safeTitle}-notes.md`, md);
    if (ok) this.host.showNotice(t.exportNotesDone);
  }
}
