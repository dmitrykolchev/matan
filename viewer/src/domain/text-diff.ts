export interface DiffSpan {
  type: 'same' | 'removed' | 'added';
  text: string;
}

export interface DiffLine {
  type: 'equal' | 'remove' | 'add';
  text: string;
  oldLine: number | null;
  newLine: number | null;
  spans?: DiffSpan[];
}

export interface SideBySideCell {
  line: number | null;
  text: string;
  type: 'equal' | 'remove' | 'add' | 'empty';
  spans?: DiffSpan[];
}

export interface SideBySideRow {
  left: SideBySideCell;
  right: SideBySideCell;
}

export interface DiffStats {
  added: number;
  removed: number;
  unchanged: number;
  changed: boolean;
}

function normalizeNewlines(value: string): string {
  return String(value ?? '').replace(/\r\n/g, '\n');
}

function tokenizeInline(line: string): string[] {
  if (!line) return [];
  // Keep whitespace runs, LaTeX control words (\frac, \varepsilon), word runs, and individual symbols intact.
  const re = /(\s+|\\[a-zA-Z]+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_\\]|\\)/gu;
  const tokens: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = re.exec(line)) !== null) {
    tokens.push(match[0]);
  }
  return tokens;
}

function mergeSpans(spans: DiffSpan[]): DiffSpan[] {
  const out: DiffSpan[] = [];
  for (const span of spans) {
    if (!span.text) continue;
    const prev = out[out.length - 1];
    if (prev && prev.type === span.type) {
      prev.text += span.text;
    } else {
      out.push({ type: span.type, text: span.text });
    }
  }
  return out;
}

/**
 * Computes inline token spans between two single lines so modified words and LaTeX
 * tokens are highlighted inside changed diff rows.
 */
export function computeInlineSpans(
  oldLine: string,
  newLine: string
): { oldSpans: DiffSpan[]; newSpans: DiffSpan[] } {
  if (oldLine === newLine) {
    return {
      oldSpans: oldLine ? [{ type: 'same', text: oldLine }] : [],
      newSpans: newLine ? [{ type: 'same', text: newLine }] : [],
    };
  }
  if (!oldLine) {
    return {
      oldSpans: [],
      newSpans: [{ type: 'added', text: newLine }],
    };
  }
  if (!newLine) {
    return {
      oldSpans: [{ type: 'removed', text: oldLine }],
      newSpans: [],
    };
  }

  const a = tokenizeInline(oldLine);
  const b = tokenizeInline(newLine);

  let prefix = 0;
  const minLen = Math.min(a.length, b.length);
  while (prefix < minLen && a[prefix] === b[prefix]) {
    prefix++;
  }

  let suffix = 0;
  while (
    suffix < a.length - prefix &&
    suffix < b.length - prefix &&
    a[a.length - 1 - suffix] === b[b.length - 1 - suffix]
  ) {
    suffix++;
  }

  const aMid = a.slice(prefix, a.length - suffix);
  const bMid = b.slice(prefix, b.length - suffix);

  const prefixText = a.slice(0, prefix).join('');
  const suffixText = suffix > 0 ? a.slice(a.length - suffix).join('') : '';

  const m = aMid.length;
  const n = bMid.length;

  const oldMid: DiffSpan[] = [];
  const newMid: DiffSpan[] = [];

  if (m === 0 && n === 0) {
    // identical
  } else if (m === 0) {
    newMid.push({ type: 'added', text: bMid.join('') });
  } else if (n === 0) {
    oldMid.push({ type: 'removed', text: aMid.join('') });
  } else if (m * n > 40_000) {
    oldMid.push({ type: 'removed', text: aMid.join('') });
    newMid.push({ type: 'added', text: bMid.join('') });
  } else {
    const dp = new Int32Array((m + 1) * (n + 1));
    const cols = n + 1;
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (aMid[i] === bMid[j]) {
          dp[i * cols + j] = dp[(i + 1) * cols + (j + 1)] + 1;
        } else {
          const down = dp[(i + 1) * cols + j];
          const right = dp[i * cols + (j + 1)];
          dp[i * cols + j] = down >= right ? down : right;
        }
      }
    }

    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (aMid[i] === bMid[j]) {
        oldMid.push({ type: 'same', text: aMid[i] });
        newMid.push({ type: 'same', text: bMid[j] });
        i++;
        j++;
      } else if (dp[(i + 1) * cols + j] >= dp[i * cols + (j + 1)]) {
        oldMid.push({ type: 'removed', text: aMid[i] });
        i++;
      } else {
        newMid.push({ type: 'added', text: bMid[j] });
        j++;
      }
    }
    while (i < m) {
      oldMid.push({ type: 'removed', text: aMid[i++] });
    }
    while (j < n) {
      newMid.push({ type: 'added', text: bMid[j++] });
    }
  }

  return {
    oldSpans: mergeSpans([
      ...(prefixText ? [{ type: 'same' as const, text: prefixText }] : []),
      ...oldMid,
      ...(suffixText ? [{ type: 'same' as const, text: suffixText }] : []),
    ]),
    newSpans: mergeSpans([
      ...(prefixText ? [{ type: 'same' as const, text: prefixText }] : []),
      ...newMid,
      ...(suffixText ? [{ type: 'same' as const, text: suffixText }] : []),
    ]),
  };
}

/**
 * Computes a deterministic line-level LCS diff with inline token spans on paired
 * modified lines, starting from the given 1-based editor line number.
 */
export function computeLineDiff(
  original: string,
  proposed: string,
  startLine = 1
): DiffLine[] {
  const normOld = normalizeNewlines(original);
  const normNew = normalizeNewlines(proposed);

  if (!normOld && !normNew) return [];

  const a = normOld ? normOld.split('\n') : [];
  const b = normNew ? normNew.split('\n') : [];
  const baseLine = Math.max(1, Math.round(startLine));

  let prefix = 0;
  const minLen = Math.min(a.length, b.length);
  while (prefix < minLen && a[prefix] === b[prefix]) {
    prefix++;
  }

  let suffix = 0;
  while (
    suffix < a.length - prefix &&
    suffix < b.length - prefix &&
    a[a.length - 1 - suffix] === b[b.length - 1 - suffix]
  ) {
    suffix++;
  }

  const raw: DiffLine[] = [];

  for (let p = 0; p < prefix; p++) {
    raw.push({
      type: 'equal',
      text: a[p],
      oldLine: baseLine + p,
      newLine: baseLine + p,
    });
  }

  const aMid = a.slice(prefix, a.length - suffix);
  const bMid = b.slice(prefix, b.length - suffix);
  const m = aMid.length;
  const n = bMid.length;
  let oldNum = baseLine + prefix;
  let newNum = baseLine + prefix;

  if (m === 0) {
    for (const line of bMid) {
      raw.push({ type: 'add', text: line, oldLine: null, newLine: newNum++ });
    }
  } else if (n === 0) {
    for (const line of aMid) {
      raw.push({ type: 'remove', text: line, oldLine: oldNum++, newLine: null });
    }
  } else if (m * n > 120_000) {
    for (const line of aMid) {
      raw.push({ type: 'remove', text: line, oldLine: oldNum++, newLine: null });
    }
    for (const line of bMid) {
      raw.push({ type: 'add', text: line, oldLine: null, newLine: newNum++ });
    }
  } else {
    const dp = new Int32Array((m + 1) * (n + 1));
    const cols = n + 1;
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (aMid[i] === bMid[j]) {
          dp[i * cols + j] = dp[(i + 1) * cols + (j + 1)] + 1;
        } else {
          const down = dp[(i + 1) * cols + j];
          const right = dp[i * cols + (j + 1)];
          dp[i * cols + j] = down >= right ? down : right;
        }
      }
    }

    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (aMid[i] === bMid[j]) {
        raw.push({
          type: 'equal',
          text: aMid[i],
          oldLine: oldNum++,
          newLine: newNum++,
        });
        i++;
        j++;
      } else if (dp[(i + 1) * cols + j] >= dp[i * cols + (j + 1)]) {
        raw.push({ type: 'remove', text: aMid[i++], oldLine: oldNum++, newLine: null });
      } else {
        raw.push({ type: 'add', text: bMid[j++], oldLine: null, newLine: newNum++ });
      }
    }
    while (i < m) {
      raw.push({ type: 'remove', text: aMid[i++], oldLine: oldNum++, newLine: null });
    }
    while (j < n) {
      raw.push({ type: 'add', text: bMid[j++], oldLine: null, newLine: newNum++ });
    }
  }

  for (let s = 0; s < suffix; s++) {
    const idxA = a.length - suffix + s;
    const idxB = b.length - suffix + s;
    raw.push({
      type: 'equal',
      text: a[idxA],
      oldLine: baseLine + idxA,
      newLine: baseLine + idxB,
    });
  }

  // Attach inline word/LaTeX spans on contiguous remove+add pairs
  let idx = 0;
  while (idx < raw.length) {
    if (raw[idx].type !== 'remove') {
      idx++;
      continue;
    }
    const remStart = idx;
    while (idx < raw.length && raw[idx].type === 'remove') idx++;
    const remEnd = idx;
    const addStart = idx;
    while (idx < raw.length && raw[idx].type === 'add') idx++;
    const addEnd = idx;

    const pairs = Math.min(remEnd - remStart, addEnd - addStart);
    for (let k = 0; k < pairs; k++) {
      const remLine = raw[remStart + k];
      const addLine = raw[addStart + k];
      const { oldSpans, newSpans } = computeInlineSpans(remLine.text, addLine.text);
      remLine.spans = oldSpans;
      addLine.spans = newSpans;
    }
  }

  return raw;
}

/**
 * Aligns unified DiffLine entries into side-by-side rows for split before/after view.
 */
export function buildSideBySideRows(lines: readonly DiffLine[]): SideBySideRow[] {
  const rows: SideBySideRow[] = [];
  let i = 0;
  while (i < lines.length) {
    const cur = lines[i];
    if (cur.type === 'equal') {
      rows.push({
        left: { line: cur.oldLine, text: cur.text, type: 'equal' },
        right: { line: cur.newLine, text: cur.text, type: 'equal' },
      });
      i++;
      continue;
    }
    const removes: DiffLine[] = [];
    const adds: DiffLine[] = [];
    while (i < lines.length && lines[i].type === 'remove') {
      removes.push(lines[i++]);
    }
    while (i < lines.length && lines[i].type === 'add') {
      adds.push(lines[i++]);
    }
    const maxCount = Math.max(removes.length, adds.length);
    for (let k = 0; k < maxCount; k++) {
      const r = removes[k];
      const a = adds[k];
      rows.push({
        left: r
          ? { line: r.oldLine, text: r.text, type: 'remove', spans: r.spans }
          : { line: null, text: '', type: 'empty' },
        right: a
          ? { line: a.newLine, text: a.text, type: 'add', spans: a.spans }
          : { line: null, text: '', type: 'empty' },
      });
    }
  }
  return rows;
}

export function summarizeDiffStats(lines: readonly DiffLine[]): DiffStats {
  let added = 0;
  let removed = 0;
  let unchanged = 0;
  for (const line of lines) {
    if (line.type === 'add') added++;
    else if (line.type === 'remove') removed++;
    else unchanged++;
  }
  return {
    added,
    removed,
    unchanged,
    changed: added > 0 || removed > 0,
  };
}
