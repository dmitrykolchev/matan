import type { LatexInsertDetail } from '../viewer-latex-builder/viewer-latex-builder';
import { stripMathDelimiters } from '../viewer-latex-builder/latex-catalog';

export interface LatexEditorPosition {
  lineNumber: number;
  column: number;
}

export interface LatexEditorSelection {
  startLineNumber: number;
  startColumn: number;
  endLineNumber: number;
  endColumn: number;
}

export interface LatexEditorModelLike {
  getValueInRange(sel: LatexEditorSelection): string;
  getOffsetAt(pos: LatexEditorPosition): number;
  getPositionAt(offset: number): LatexEditorPosition;
  getValueLength(): number;
}

export interface LatexEditorLike {
  getModel(): LatexEditorModelLike | null;
  getSelection(): LatexEditorSelection | null;
  executeEdits(
    source: string,
    edits: Array<{ range: LatexEditorSelection; text: string; forceMoveMarkers?: boolean }>,
  ): boolean | void;
  setSelection(selection: LatexEditorSelection): void;
  focus(): void;
}

export interface LatexBlockEditTarget {
  latex: string;
  startLine?: number;
  endLine?: number;
}

export interface LatexControllerHost {
  getEditor(): LatexEditorLike | null | undefined;
  getSourceText?(): string;
  replaceSourceText?(next: string): void;
  setBuilderState(state: { open: boolean; initialLatex: string; displayMode: boolean }): void;
}

/**
 * Replaces a display math block (`$$ ... $$`) in markdown source by 1-based line range
 * or by matching its trimmed inner LaTeX content.
 */
export function replaceDisplayMathInSource(
  source: string,
  target: LatexBlockEditTarget,
  nextLatex: string,
  nextDisplayMode: boolean,
): string | null {
  const eol = source.includes('\r\n') ? '\r\n' : '\n';
  const lines = source.split(/\r?\n/);
  const replacement = nextDisplayMode
    ? ['$$', nextLatex.trim(), '$$'].join(eol)
    : `$${nextLatex.trim()}$`;

  if (typeof target.startLine === 'number' && target.startLine >= 1 && target.startLine <= lines.length) {
    const startIdx = target.startLine - 1;
    // Scan from startIdx to locate the enclosing $$ ... $$ block
    const lineTrim = lines[startIdx].trim();
    if (lineTrim.startsWith('$$') && lineTrim.endsWith('$$') && lineTrim.length > 4) {
      const before = lines.slice(0, startIdx);
      const after = lines.slice(startIdx + 1);
      return [...before, replacement, ...after].join(eol);
    }
    if (lineTrim === '$$' || lineTrim.startsWith('$$')) {
      let endIdx = -1;
      for (let i = startIdx + 1; i < lines.length; i++) {
        if (lines[i].trim().endsWith('$$')) {
          endIdx = i;
          break;
        }
      }
      if (endIdx !== -1) {
        const before = lines.slice(0, startIdx);
        const after = lines.slice(endIdx + 1);
        return [...before, replacement, ...after].join(eol);
      }
    }
  }

  // Fallback: match the first $$ ... $$ block with identical trimmed content
  const targetTrim = target.latex.trim();
  const blockRe = /\$\$([\s\S]*?)\$\$/g;
  let match: RegExpExecArray | null;
  while ((match = blockRe.exec(source)) !== null) {
    if (match[1].trim() === targetTrim) {
      return source.slice(0, match.index) + replacement + source.slice(match.index + match[0].length);
    }
  }
  return null;
}

export class LatexController {
  private pendingTarget: LatexBlockEditTarget | null = null;

  constructor(private readonly host: LatexControllerHost) {}

  openBuilder(): void {
    this.pendingTarget = null;
    const monaco = this.host.getEditor();
    const model = monaco?.getModel();
    const sel = monaco?.getSelection();
    const selectedText = model && sel ? model.getValueInRange(sel) : '';
    const stripped = stripMathDelimiters(selectedText);
    this.host.setBuilderState({
      open: true,
      initialLatex: stripped.latex,
      displayMode: stripped.displayMode ?? true,
    });
  }

  openForBlockEdit(target: LatexBlockEditTarget): void {
    this.pendingTarget = target;
    this.host.setBuilderState({
      open: true,
      initialLatex: target.latex,
      displayMode: true,
    });
  }

  clearPendingTarget(): void {
    this.pendingTarget = null;
  }

  applyResult(detail: LatexInsertDetail): void {
    const target = this.pendingTarget;
    this.pendingTarget = null;

    if (target && this.host.getSourceText && this.host.replaceSourceText) {
      const current = this.host.getSourceText();
      const updated = replaceDisplayMathInSource(current, target, detail.latex, detail.displayMode);
      if (updated !== null) {
        this.host.replaceSourceText(updated);
        return;
      }
    }

    const monaco = this.host.getEditor();
    const model = monaco?.getModel();
    if (!monaco || !model) return;
    const sel = monaco.getSelection();
    const start = sel
      ? model.getOffsetAt({ lineNumber: sel.startLineNumber, column: sel.startColumn })
      : model.getValueLength();
    const end = sel
      ? model.getOffsetAt({ lineNumber: sel.endLineNumber, column: sel.endColumn })
      : model.getValueLength();
    const pos = model.getPositionAt(end);
    const wrapped = detail.displayMode ? `\n$$\n${detail.latex}\n$$\n` : `$${detail.latex}$`;
    monaco.executeEdits('latex-builder', [
      {
        range: {
          startLineNumber: sel ? sel.startLineNumber : pos.lineNumber,
          startColumn: sel ? sel.startColumn : pos.column,
          endLineNumber: sel ? sel.endLineNumber : pos.lineNumber,
          endColumn: sel ? sel.endColumn : pos.column,
        },
        text: wrapped,
        forceMoveMarkers: true,
      },
    ]);
    const endPos = model.getPositionAt(start + wrapped.length);
    monaco.setSelection({
      startLineNumber: endPos.lineNumber,
      startColumn: endPos.column,
      endLineNumber: endPos.lineNumber,
      endColumn: endPos.column,
    });
    monaco.focus();
  }
}
