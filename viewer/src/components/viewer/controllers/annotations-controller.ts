import {
  buildAnnotationDocKey,
  countChapterAnnotations,
  createAnnotationId,
  legacyAnnotationDocKey,
  loadAnnotations,
  normalizeAnnotationCategory,
  saveAnnotations,
  type AnnotationAnchorRequest,
  type TextAnnotation,
} from '../../../domain/annotations';
import {
  getMatanAnnotations,
  matanDocContext,
  matanStateAvailable,
  setMatanAnnotations,
} from '../../../domain/matan-state';
import type { Toc } from '../../../domain/toc';
import type { AnnotationModalState } from '../viewer-annotation-modal';

export interface AnnotationsDocRef {
  file: string;
  label: string;
  external?: boolean;
}

export interface AnnotationsControllerHost {
  getToc(): Toc | null;
  getBookKey(): string;
  getRootPath(): string;
  getActiveDoc(): AnnotationsDocRef | null;
  getDocAnnotations(): TextAnnotation[];
  setDocAnnotations(next: TextAnnotation[]): void;
  getChapterAnnCounts(): Record<string, number>;
  setChapterAnnCounts(counts: Record<string, number>): void;
  getModal(): AnnotationModalState | null;
  setModal(modal: AnnotationModalState | null): void;
  waitUpdate(): Promise<unknown>;
  focusComposer(moveToEnd?: boolean): void;
  insertComposerSnippetInView(prefix: string, suffix: string, placeholder: string): boolean;
  expandAnnotationInView(id: string): void;
  expandAllAnnotationsInView(): void;
  collapseAllAnnotationsInView(): void;
}

/**
 * Manages document annotations persistence (localStorage + desktop .matan state),
 * legacy key migration, per-chapter counters, and composer modal lifecycle.
 */
export class AnnotationsController {
  private readonly host: AnnotationsControllerHost;

  constructor(host: AnnotationsControllerHost) {
    this.host = host;
  }

  refreshChapterCounts(): void {
    const toc = this.host.getToc();
    const bookKey = this.host.getBookKey();
    if (!toc || !bookKey) {
      this.host.setChapterAnnCounts({});
      return;
    }
    const rootPath = this.host.getRootPath();
    const counts: Record<string, number> = {};
    for (const part of toc.parts) {
      for (const ch of part.chapters) {
        if (counts[ch.file] !== undefined) continue;
        counts[ch.file] = countChapterAnnotations(bookKey, rootPath, ch.file);
      }
    }
    this.host.setChapterAnnCounts(counts);
  }

  loadDoc(doc: AnnotationsDocRef | null = this.host.getActiveDoc()): void {
    const libCtx =
      doc && !doc.external && matanStateAvailable() ? matanDocContext(doc.file) : null;
    if (libCtx) {
      this.host.setDocAnnotations(getMatanAnnotations(libCtx.libraryId, libCtx.relPath));
      return;
    }
    const bookKey = this.host.getBookKey();
    const key = buildAnnotationDocKey(bookKey, doc);
    if (key && !doc?.external) {
      const legacy = legacyAnnotationDocKey(this.host.getRootPath(), doc);
      if (legacy && localStorage.getItem(key) === null && localStorage.getItem(legacy) !== null) {
        try {
          localStorage.setItem(key, localStorage.getItem(legacy) ?? '');
        } catch {
          // ignore storage errors
        }
      }
    }
    const loaded = loadAnnotations(key);
    this.host.setDocAnnotations(loaded);
    if (doc?.file && !doc.external) {
      this.host.setChapterAnnCounts({ ...this.host.getChapterAnnCounts(), [doc.file]: loaded.length });
    }
  }

  persistDoc(next: TextAnnotation[]): void {
    this.host.setDocAnnotations(next);
    const doc = this.host.getActiveDoc();
    const libCtx =
      doc && !doc.external && matanStateAvailable() ? matanDocContext(doc.file) : null;
    if (libCtx) {
      setMatanAnnotations(libCtx.libraryId, libCtx.relPath, next);
      return;
    }
    saveAnnotations(buildAnnotationDocKey(this.host.getBookKey(), doc), next);
    if (doc?.file && !doc.external) {
      this.host.setChapterAnnCounts({ ...this.host.getChapterAnnCounts(), [doc.file]: next.length });
    }
  }

  async openComposer(anchor: AnnotationAnchorRequest): Promise<void> {
    this.host.setModal({
      editingId: null,
      anchor,
      category: anchor.category ?? 'note',
      markdown: '',
      tab: 'write',
    });
    await this.host.waitUpdate();
    this.host.focusComposer(false);
  }

  async openEditor(ann: TextAnnotation): Promise<void> {
    this.host.setModal({
      editingId: ann.id,
      anchor: {
        targetType: ann.targetType,
        category: normalizeAnnotationCategory(ann.category),
        blockLine: ann.blockLine,
        blockSnippet: ann.blockSnippet,
        phrase: ann.phrase,
        phrasePrefix: ann.phrasePrefix,
        phraseSuffix: ann.phraseSuffix,
      },
      category: normalizeAnnotationCategory(ann.category),
      markdown: ann.markdown,
      tab: 'write',
    });
    await this.host.waitUpdate();
    this.host.focusComposer(true);
  }

  async saveModal(): Promise<void> {
    const modal = this.host.getModal();
    if (!modal) return;
    const body = modal.markdown.trim();
    if (!body) return;

    const now = Date.now();
    let targetId = modal.editingId;
    const current = this.host.getDocAnnotations();
    if (targetId) {
      const next = current.map((a) =>
        a.id === targetId ? { ...a, category: modal.category, markdown: body, updatedAt: now } : a,
      );
      this.persistDoc(next);
    } else {
      targetId = createAnnotationId();
      const created: TextAnnotation = {
        id: targetId,
        targetType: modal.anchor.targetType,
        category: modal.category,
        blockLine: modal.anchor.blockLine,
        blockSnippet: modal.anchor.blockSnippet,
        phrase: modal.anchor.phrase,
        phrasePrefix: modal.anchor.phrasePrefix,
        phraseSuffix: modal.anchor.phraseSuffix,
        markdown: body,
        createdAt: now,
        updatedAt: now,
      };
      this.persistDoc([...current, created]);
    }

    this.host.setModal(null);
    await this.host.waitUpdate();
    if (targetId) {
      this.host.expandAnnotationInView(targetId);
    }
  }

  delete(id: string): void {
    this.persistDoc(this.host.getDocAnnotations().filter((a) => a.id !== id));
    if (this.host.getModal()?.editingId === id) {
      this.host.setModal(null);
    }
  }

  insertComposerSnippet(prefix: string, suffix = '', placeholder = ''): void {
    const modal = this.host.getModal();
    if (!modal) return;
    if (this.host.insertComposerSnippetInView(prefix, suffix, placeholder)) return;
    this.host.setModal({ ...modal, markdown: `${modal.markdown}${prefix}${placeholder}${suffix}` });
  }

  expandAll(): void {
    void this.host.waitUpdate().then(() => this.host.expandAllAnnotationsInView());
  }

  collapseAll(): void {
    this.host.collapseAllAnnotationsInView();
  }
}
