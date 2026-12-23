// Interactive matrix / cases environment generator for LaTeX Builder.

export type MatrixEnvId =
  | 'pmatrix'
  | 'bmatrix'
  | 'vmatrix'
  | 'Vmatrix'
  | 'Bmatrix'
  | 'matrix'
  | 'cases';

export interface MatrixEnvMeta {
  id: MatrixEnvId;
  label: string;
  preview: string;
}

export const MATRIX_ENVIRONMENTS: MatrixEnvMeta[] = [
  { id: 'pmatrix', label: '( ) pmatrix', preview: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}' },
  { id: 'bmatrix', label: '[ ] bmatrix', preview: '\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}' },
  { id: 'vmatrix', label: '| | vmatrix', preview: '\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}' },
  { id: 'Vmatrix', label: '‖ ‖ Vmatrix', preview: '\\begin{Vmatrix} a & b \\\\ c & d \\end{Vmatrix}' },
  { id: 'Bmatrix', label: '{ } Bmatrix', preview: '\\begin{Bmatrix} a & b \\\\ c & d \\end{Bmatrix}' },
  { id: 'matrix', label: 'matrix', preview: '\\begin{matrix} a & b \\\\ c & d \\end{matrix}' },
  { id: 'cases', label: '{ cases', preview: '\\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}' },
];

export function resizeMatrixCells(
  prev: string[][],
  rows: number,
  cols: number,
  env: MatrixEnvId,
): string[][] {
  const safeRows = Math.max(1, Math.min(8, Math.round(rows)));
  const safeCols = env === 'cases' ? 2 : Math.max(1, Math.min(8, Math.round(cols)));
  const out: string[][] = [];
  for (let r = 0; r < safeRows; r++) {
    const row: string[] = [];
    for (let c = 0; c < safeCols; c++) {
      const existing = prev[r]?.[c];
      if (existing !== undefined) {
        row.push(existing);
      } else if (env === 'cases') {
        row.push(c === 0 ? `f_${r + 1}(x)` : `x \\in D_${r + 1}`);
      } else {
        row.push(`a_{${r + 1}${c + 1}}`);
      }
    }
    out.push(row);
  }
  return out;
}

export function generateMatrixLatex(
  env: MatrixEnvId,
  rows: number,
  cols: number,
  cells: string[][],
): string {
  const safeRows = Math.max(1, Math.min(8, Math.round(rows)));
  const safeCols = env === 'cases' ? 2 : Math.max(1, Math.min(8, Math.round(cols)));
  const lines: string[] = [];
  for (let r = 0; r < safeRows; r++) {
    const rowParts: string[] = [];
    for (let c = 0; c < safeCols; c++) {
      const val = (cells[r]?.[c] ?? '').trim();
      rowParts.push(val || '{}');
    }
    lines.push('  ' + rowParts.join(' & '));
  }
  return `\\begin{${env}}\n${lines.join(' \\\\\n')}\n\\end{${env}}`;
}

export function fillIdentityMatrix(rows: number, cols: number): string[][] {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => (r === c ? '1' : '0')),
  );
}

export function fillZeroMatrix(rows: number, cols: number): string[][] {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => '0'));
}

export function fillIndexedMatrix(rows: number, cols: number): string[][] {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => `a_{${r + 1}${c + 1}}`),
  );
}

export function fillDiagonalMatrix(rows: number, cols: number): string[][] {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => (r === c ? `\\lambda_${r + 1}` : '0')),
  );
}
