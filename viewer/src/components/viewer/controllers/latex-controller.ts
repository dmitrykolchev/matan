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

export interface LatexControllerHost {
  getEditor(): LatexEditorLike | null | undefined;
  setBuilderState(state: { open: boolean; initialLatex: string; displayMode: boolean }): void;
}

export class LatexController {
  constructor(private readonly host: LatexControllerHost) {}

  openBuilder(): void {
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

  applyResult(detail: LatexInsertDetail): void {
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
