import {
  readStoredTranslateLang,
  type AiRewriteGoal,
} from '../../../domain/ai';
import { createAnnotationId, type TextAnnotation } from '../../../domain/annotations';
import type { CodeEditorRewriteTarget } from '../../common/app-code-editor/app-code-editor';
import type {
  AiSaveToNotesDetail,
  AiTextTransferDetail,
} from '../viewer-ai-drawer/viewer-ai-drawer';
import type { RewriteDiffAcceptDetail } from '../viewer-rewrite-diff/viewer-rewrite-diff';
import type { SupportedLang } from '../../../types';
import { getTranslation } from '../../../i18n';

export interface RewriteDiffState {
  target: CodeEditorRewriteTarget;
  goal: AiRewriteGoal;
  nonce: number;
  initialProposedText?: string;
  translateTo?: string;
}

export interface AiWorkflowEditorHandle {
  insertTextAtCursor(text: string): void;
  replaceSelectionOrInsert(text: string): boolean;
  replaceRange(range: RewriteDiffAcceptDetail['range'], text: string): boolean;
  getRewriteTarget(): CodeEditorRewriteTarget | null;
  relayout(): void;
  focusEditor(): void;
}

export interface AiWorkflowControllerHost {
  canEditDoc(): boolean;
  hasOpenDoc(): boolean;
  isMissing(): boolean;
  getDocLabel(): string;
  getMode(): 'view' | 'edit' | 'split';
  setMode(mode: 'view' | 'edit' | 'split'): void;
  getCurrentLang(): SupportedLang;
  getEditorValue(): string;
  applyEditorContent(next: string, opts?: { syncMeta?: boolean }): void;
  getEditor(): AiWorkflowEditorHandle | null;
  getSelectedExcerpt(): string;
  getSuggestedLine(): number | null;
  getFirstScratchpadLine(): number | null;
  persistAddedAnnotation(created: TextAnnotation): void;
  expandAnnotation(id: string): void;
  openScratchpadAndAppend(text: string): Promise<void>;
  refreshAiStatus(): void;
  setRewriteDiff(state: RewriteDiffState | null): void;
  showNotice(text: string): void;
  waitUpdate(): Promise<unknown>;
  nextFrame(): Promise<void>;
}

/**
 * Pure helper: locate the first occurrence of `excerpt` inside `docText` and
 * return a 1-based Monaco-style line/column rewrite target range.
 */
export function findExcerptRange(
  docText: string,
  excerpt: string,
): CodeEditorRewriteTarget | null {
  const needle = excerpt.replace(/\r\n/g, '\n').trim();
  if (!needle) return null;
  const normDoc = docText.replace(/\r\n/g, '\n');
  const idx = normDoc.indexOf(needle);
  if (idx < 0) return null;
  const beforeLines = normDoc.slice(0, idx).split('\n');
  const spanLines = normDoc.slice(0, idx + needle.length).split('\n');
  return {
    text: needle,
    startLine: beforeLines.length,
    startColumn: beforeLines[beforeLines.length - 1].length + 1,
    endLine: spanLines.length,
    endColumn: spanLines[spanLines.length - 1].length + 1,
    isParagraphFallback: false,
  };
}

/**
 * Handles AI drawer / Writing Studio transfers into the active document,
 * annotations, scratchpad, and rewrite/translate diff dialogs.
 */
export class AiWorkflowController {
  private readonly host: AiWorkflowControllerHost;
  private rewriteNonceSeq = 0;

  constructor(host: AiWorkflowControllerHost) {
    this.host = host;
  }

  private async ensureSplitEditorReady(): Promise<void> {
    if (this.host.getMode() === 'view') {
      this.host.setMode('split');
      await this.host.waitUpdate();
      await this.host.nextFrame();
    }
  }

  async saveToNotes(detail: AiSaveToNotesDetail): Promise<void> {
    if (!this.host.hasOpenDoc() || this.host.isMissing()) return;
    const tr = getTranslation(this.host.getCurrentLang());
    const targetLine =
      (detail.targetLine && detail.targetLine > 0 ? detail.targetLine : null) ??
      this.host.getSuggestedLine() ??
      this.host.getFirstScratchpadLine() ??
      1;
    const now = Date.now();
    const id = createAnnotationId();
    const created: TextAnnotation = {
      id,
      targetType: 'paragraph',
      category: 'note',
      blockLine: targetLine,
      blockSnippet: detail.snippet || this.host.getDocLabel(),
      markdown: detail.markdown,
      createdAt: now,
      updatedAt: now,
    };
    this.host.persistAddedAnnotation(created);
    await this.host.waitUpdate();
    this.host.expandAnnotation(id);
    this.host.showNotice(tr.ai.savedToNotes);
  }

  async sendToScratchpad(detail: AiTextTransferDetail): Promise<void> {
    if (!this.host.hasOpenDoc() || this.host.isMissing()) return;
    const text = String(detail.markdown || '').trim();
    if (!text) return;
    await this.host.openScratchpadAndAppend(text);
  }

  async insertIntoDoc(detail: AiTextTransferDetail): Promise<void> {
    if (!this.host.canEditDoc() || !this.host.hasOpenDoc() || this.host.isMissing()) return;
    const text = String(detail.markdown || '').trim();
    if (!text) return;
    const tr = getTranslation(this.host.getCurrentLang());
    await this.ensureSplitEditorReady();
    const ed = this.host.getEditor();
    if (ed) {
      ed.insertTextAtCursor(`\n\n${text}\n`);
      ed.focusEditor();
    } else {
      const next = `${this.host.getEditorValue().trimEnd()}\n\n${text}\n`;
      this.host.applyEditorContent(next);
    }
    this.host.showNotice(tr.ai.insertedIntoDoc);
  }

  async replaceSelectionInDoc(detail: AiTextTransferDetail): Promise<void> {
    if (!this.host.canEditDoc() || !this.host.hasOpenDoc() || this.host.isMissing()) return;
    const text = String(detail.markdown || '').trim();
    if (!text) return;
    const tr = getTranslation(this.host.getCurrentLang());
    await this.ensureSplitEditorReady();
    const ed = this.host.getEditor();
    if (ed) {
      const replaced = ed.replaceSelectionOrInsert(text);
      ed.focusEditor();
      this.host.showNotice(replaced ? tr.ai.replacedSelection : tr.ai.insertedIntoDoc);
    } else {
      const next = `${this.host.getEditorValue().trimEnd()}\n\n${text}\n`;
      this.host.applyEditorContent(next);
      this.host.showNotice(tr.ai.insertedIntoDoc);
    }
  }

  async appendToDoc(detail: AiTextTransferDetail): Promise<void> {
    if (!this.host.canEditDoc() || !this.host.hasOpenDoc() || this.host.isMissing()) return;
    const text = String(detail.markdown || '').trim();
    if (!text) return;
    const tr = getTranslation(this.host.getCurrentLang());
    await this.ensureSplitEditorReady();
    const base = this.host.getEditorValue().trimEnd();
    const next = base ? `${base}\n\n${text}\n` : `${text}\n`;
    this.host.applyEditorContent(next);
    this.host.getEditor()?.focusEditor();
    this.host.showNotice(tr.studio.appendedToDoc);
  }

  async fillEmptyDoc(detail: AiTextTransferDetail): Promise<void> {
    if (!this.host.canEditDoc() || !this.host.hasOpenDoc() || this.host.isMissing()) return;
    const text = String(detail.markdown || '').trim();
    if (!text) return;
    const tr = getTranslation(this.host.getCurrentLang());
    await this.ensureSplitEditorReady();
    this.host.applyEditorContent(`${text}\n`);
    this.host.getEditor()?.focusEditor();
    this.host.showNotice(tr.studio.filledEmptyDoc);
  }

  private resolveTarget(explicitTarget?: CodeEditorRewriteTarget | null): CodeEditorRewriteTarget | null {
    if (explicitTarget !== undefined) return explicitTarget;
    const target = this.host.getEditor()?.getRewriteTarget() ?? null;
    if (target) return target;
    const excerpt = this.host.getSelectedExcerpt();
    return excerpt.trim() ? findExcerptRange(this.host.getEditorValue(), excerpt) : null;
  }

  async launchRewriteDiff(opts?: {
    goal?: AiRewriteGoal;
    initialProposedText?: string;
    explicitTarget?: CodeEditorRewriteTarget | null;
    excerpt?: string;
  }): Promise<void> {
    if (!this.host.canEditDoc() || !this.host.hasOpenDoc() || this.host.isMissing()) return;
    const tr = getTranslation(this.host.getCurrentLang());
    await this.ensureSplitEditorReady();

    const target =
      opts && typeof opts.excerpt === 'string'
        ? findExcerptRange(this.host.getEditorValue(), opts.excerpt)
        : this.resolveTarget(
            opts && 'explicitTarget' in opts ? (opts.explicitTarget ?? null) : undefined,
          );
    if (!target || !target.text.trim()) {
      this.host.showNotice(tr.ai.rewriteNoTarget);
      return;
    }

    this.host.refreshAiStatus();
    this.rewriteNonceSeq += 1;
    this.host.setRewriteDiff({
      target,
      goal: opts?.goal ?? 'polish',
      nonce: this.rewriteNonceSeq,
      initialProposedText: opts?.initialProposedText,
    });
  }

  async launchTranslateDiff(opts?: {
    explicitTarget?: CodeEditorRewriteTarget | null;
  }): Promise<void> {
    if (!this.host.canEditDoc() || !this.host.hasOpenDoc() || this.host.isMissing()) return;
    const tr = getTranslation(this.host.getCurrentLang());
    await this.ensureSplitEditorReady();

    const target = this.resolveTarget(
      opts && 'explicitTarget' in opts ? (opts.explicitTarget ?? null) : undefined,
    );
    if (!target || !target.text.trim()) {
      this.host.showNotice(tr.ai.rewriteNoTarget);
      return;
    }

    const fallback = this.host.getCurrentLang() === 'ru' ? 'en' : 'ru';
    this.host.refreshAiStatus();
    this.rewriteNonceSeq += 1;
    this.host.setRewriteDiff({
      target,
      goal: 'polish',
      nonce: this.rewriteNonceSeq,
      translateTo: readStoredTranslateLang(fallback),
    });
  }

  async compareInDoc(detail: AiTextTransferDetail): Promise<void> {
    const text = String(detail.markdown || '').trim();
    if (!text) return;
    await this.launchRewriteDiff({ initialProposedText: text });
  }

  async compareFullDoc(detail: AiTextTransferDetail): Promise<void> {
    const text = String(detail.markdown || '').trim();
    if (!text) return;
    const docValue = this.host.getEditorValue();
    if (!docValue.trim()) {
      await this.fillEmptyDoc(detail);
      return;
    }
    const lines = docValue.replace(/\r\n/g, '\n').split('\n');
    const explicitTarget: CodeEditorRewriteTarget = {
      text: docValue,
      startLine: 1,
      startColumn: 1,
      endLine: lines.length,
      endColumn: (lines[lines.length - 1]?.length ?? 0) + 1,
      isParagraphFallback: false,
    };
    await this.launchRewriteDiff({
      goal: 'polish',
      initialProposedText: text,
      explicitTarget,
    });
  }

  async acceptRewriteDiff(detail: RewriteDiffAcceptDetail): Promise<void> {
    const tr = getTranslation(this.host.getCurrentLang());
    const ed = this.host.getEditor();
    this.host.setRewriteDiff(null);
    await this.host.waitUpdate();
    if (ed && ed.replaceRange(detail.range, detail.text)) {
      ed.relayout();
    } else {
      const current = this.host.getEditorValue();
      const lineSep = current.includes('\r\n') ? '\r\n' : '\n';
      const lines = current.split(/\r?\n/);
      const sLine = Math.max(0, detail.range.startLine - 1);
      const eLine = Math.max(sLine, Math.min(lines.length - 1, detail.range.endLine - 1));
      const prefix = (lines[sLine] ?? '').slice(0, Math.max(0, detail.range.startColumn - 1));
      const suffix = (lines[eLine] ?? '').slice(Math.max(0, detail.range.endColumn - 1));
      const replacement = `${prefix}${detail.text}${suffix}`;
      lines.splice(sLine, eLine - sLine + 1, ...replacement.split(/\r?\n/));
      const next = lines.join(lineSep);
      this.host.applyEditorContent(next, { syncMeta: true });
      ed?.relayout();
      ed?.focusEditor();
    }
    this.host.showNotice(tr.ai.rewriteAppliedNotice);
  }

  rejectRewriteDiff(): void {
    this.host.setRewriteDiff(null);
    void this.host.waitUpdate().then(() => {
      const ed = this.host.getEditor();
      ed?.relayout();
      ed?.focusEditor();
    });
  }
}
