import type { Extension as FromMarkdownExtension, Token } from 'mdast-util-from-markdown';
import type { Code, Construct, Extension as MicromarkExtension, State, TokenizeContext } from 'micromark-util-types';
import type { Literal } from 'mdast';

// Private Use Area sentinel used during GFM table parsing to protect `|`
// characters inside balanced inline code spans and inline LaTeX math spans.
// Always 1 UTF-16 code unit — exact same length as `|` — so every AST
// `position.start.offset` / `position.end.offset` still matches the original
// normalized source 1-for-1.
export const TABLE_PIPE_SENTINEL = '\uE000';

const CODE_DOLLAR = 36; // $
const CODE_BACKSLASH = 92; // \
const CODE_LBRACKET = 91; // [
const CODE_RBRACKET = 93; // ]
const CODE_LPAREN = 40; // (
const CODE_RPAREN = 41; // )
const CODE_SPACE = 32; // ' '
const CODE_TAB = 9; // '\t'
const CODE_CR = -5;
const CODE_LF = -4;
const CODE_CRLF = -3;
const CODE_VIRTUAL_SPACE = -1;
const CODE_HARD_SPACE = -2;

function isLineEnding(code: Code): boolean {
  return code === CODE_CRLF || code === CODE_LF || code === CODE_CR;
}

function isSpaceOrTab(code: Code): boolean {
  return code === CODE_SPACE || code === CODE_TAB || code === CODE_VIRTUAL_SPACE || code === CODE_HARD_SPACE;
}

function isFenceOpen(line: string): { char: string; count: number } | null {
  let i = 0;
  while (i < line.length && line[i] === ' ' && i < 3) i += 1;
  const ch = line[i];
  if (ch !== '`' && ch !== '~') return null;
  let j = i;
  while (j < line.length && line[j] === ch) j += 1;
  if (j - i < 3) return null;
  return { char: ch, count: j - i };
}

function isFenceClose(line: string, fence: { char: string; count: number }): boolean {
  let i = 0;
  while (i < line.length && line[i] === ' ' && i < 3) i += 1;
  let j = i;
  while (j < line.length && line[j] === fence.char) j += 1;
  if (j - i < fence.count) return false;
  while (j < line.length && (line[j] === ' ' || line[j] === '\t')) j += 1;
  return j === line.length;
}

function isGfmSeparatorLine(line: string): boolean {
  // Strip optional blockquote prefix(es) when checking table lines inside quotes
  let s = line;
  while (/^\s{0,3}>\s?/.test(s)) s = s.replace(/^\s{0,3}>\s?/, '');
  const trimmed = s.trim();
  if (!trimmed || !trimmed.includes('-')) return false;
  if (!trimmed.includes('|') && !/^:?-+:?$/.test(trimmed)) return false;
  let body = trimmed;
  if (body.startsWith('|')) body = body.slice(1);
  if (body.endsWith('|')) body = body.slice(0, -1);
  const cells = body.split('|');
  return cells.length > 0 && cells.every((c) => /^\s*:?-+:?\s*$/.test(c));
}

function countLeadingBackslashes(line: string, index: number): number {
  let count = 0;
  let i = index - 1;
  while (i >= 0 && line[i] === '\\') {
    count += 1;
    i -= 1;
  }
  return count;
}

/**
 * Protect raw `|` inside inline code spans (`` `a|b` ``) and balanced inline
 * math (`$|x|$`, `\( |x| \)`, `$$|x|$$`) on GFM table rows. Also protects `\|`
 * inside math as `\` + sentinel so GFM doesn't eat the LaTeX norm backslash.
 * Every replacement preserves exact UTF-16 length (1 char -> 1 char).
 */
function maskPipesInTableRow(line: string): { masked: string; changed: boolean } {
  let out = '';
  let changed = false;
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Escaped character outside math/code: keep verbatim (handles \| outside math, \`, \$)
    if (ch === '\\') {
      const next = line[i + 1];
      // Inline LaTeX math \( ... \)
      if (next === '(' && countLeadingBackslashes(line, i) % 2 === 0) {
        let j = i + 2;
        let closeAt = -1;
        while (j < line.length - 1) {
          if (line[j] === '\\' && line[j + 1] === ')' && countLeadingBackslashes(line, j) % 2 === 0) {
            closeAt = j + 2;
            break;
          }
          j += 1;
        }
        if (closeAt !== -1) {
          let seg = line.slice(i, closeAt);
          if (seg.includes('|')) {
            seg = seg.replace(/\|/g, TABLE_PIPE_SENTINEL);
            changed = true;
          }
          out += seg;
          i = closeAt;
          continue;
        }
      }
      out += ch;
      if (next !== undefined) {
        out += next;
        i += 2;
      } else {
        i += 1;
      }
      continue;
    }

    // Inline code span (matching N backticks)
    if (ch === '`') {
      let openEnd = i;
      while (openEnd < line.length && line[openEnd] === '`') openEnd += 1;
      const tickLen = openEnd - i;
      let j = openEnd;
      let closeAt = -1;
      while (j < line.length) {
        if (line[j] === '`') {
          let runEnd = j;
          while (runEnd < line.length && line[runEnd] === '`') runEnd += 1;
          if (runEnd - j === tickLen) {
            closeAt = runEnd;
            break;
          }
          j = runEnd;
          continue;
        }
        j += 1;
      }
      if (closeAt !== -1) {
        let seg = line.slice(i, closeAt);
        if (seg.includes('|')) {
          seg = seg.replace(/\|/g, TABLE_PIPE_SENTINEL);
          changed = true;
        }
        out += seg;
        i = closeAt;
        continue;
      }
      out += line.slice(i, openEnd);
      i = openEnd;
      continue;
    }

    // Inline math $...$ or $$...$$
    if (ch === '$') {
      const isDouble = line[i + 1] === '$';
      const delimLen = isDouble ? 2 : 1;
      let j = i + delimLen;
      let closeAt = -1;
      while (j < line.length) {
        if (isDouble) {
          if (line[j] === '$' && line[j + 1] === '$' && countLeadingBackslashes(line, j) % 2 === 0) {
            closeAt = j + 2;
            break;
          }
        } else {
          if (
            line[j] === '$' &&
            line[j + 1] !== '$' &&
            line[j - 1] !== '$' &&
            countLeadingBackslashes(line, j) % 2 === 0
          ) {
            closeAt = j + 1;
            break;
          }
        }
        j += 1;
      }
      if (closeAt !== -1 && closeAt > i + delimLen * 2) {
        let seg = line.slice(i, closeAt);
        if (seg.includes('|')) {
          seg = seg.replace(/\|/g, TABLE_PIPE_SENTINEL);
          changed = true;
        }
        out += seg;
        i = closeAt;
        continue;
      }
      out += line.slice(i, i + delimLen);
      i += delimLen;
      continue;
    }

    out += ch;
    i += 1;
  }

  return { masked: changed ? out : line, changed };
}

/**
 * Deterministic pre-pass over normalized (LF) Markdown lines that masks `|`
 * inside balanced math and code spans strictly on table rows (header + body).
 * Preserves exact line count and UTF-16 character offsets.
 */
export function preprocessTablePipes(normalizedSource: string): { text: string; hasPlaceholders: boolean } {
  if (!normalizedSource.includes('|')) {
    return { text: normalizedSource, hasPlaceholders: false };
  }
  const lines = normalizedSource.split('\n');
  let fence: { char: string; count: number } | null = null;
  let inTable = false;
  let hasPlaceholders = false;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];

    if (fence) {
      if (isFenceClose(line, fence)) fence = null;
      continue;
    }
    const opened = isFenceOpen(line);
    if (opened) {
      fence = opened;
      inTable = false;
      continue;
    }

    if (inTable) {
      const stripped = line.replace(/^(\s{0,3}>\s?)+/, '').trim();
      if (!stripped || !stripped.includes('|')) {
        inTable = false;
      } else {
        const res = maskPipesInTableRow(line);
        if (res.changed) {
          lines[i] = res.masked;
          hasPlaceholders = true;
        }
        continue;
      }
    }

    if (i + 1 < lines.length && line.includes('|') && isGfmSeparatorLine(lines[i + 1])) {
      const res = maskPipesInTableRow(line);
      if (res.changed) {
        lines[i] = res.masked;
        hasPlaceholders = true;
      }
      inTable = true;
      i += 1; // skip separator row itself
    }
  }

  return hasPlaceholders ? { text: lines.join('\n'), hasPlaceholders: true } : { text: normalizedSource, hasPlaceholders: false };
}

export function restoreTablePipes(text: string): string {
  if (!text || !text.includes(TABLE_PIPE_SENTINEL)) return text;
  return text.replaceAll(TABLE_PIPE_SENTINEL, '|');
}

// ---------------------------------------------------------------------------
// Custom mdast node types for LaTeX math
// ---------------------------------------------------------------------------

export interface MathFlowNode extends Literal {
  type: 'math';
  value: string;
}

export interface InlineMathNode extends Literal {
  type: 'inlineMath';
  value: string;
  /** True for inline `$$ ... $$` pairs (rendered in KaTeX display mode). */
  display?: boolean;
}

declare module 'micromark-util-types' {
  interface TokenTypeMap {
    mathFlow: 'mathFlow';
    mathFlowFence: 'mathFlowFence';
    mathFlowContent: 'mathFlowContent';
    mathText: 'mathText';
    mathTextDisplay: 'mathTextDisplay';
    mathTextSequence: 'mathTextSequence';
    mathTextData: 'mathTextData';
  }
}

declare module 'mdast' {
  interface RootContentMap {
    math: MathFlowNode;
    inlineMath: InlineMathNode;
  }
  interface BlockContentMap {
    math: MathFlowNode;
  }
  interface PhrasingContentMap {
    inlineMath: InlineMathNode;
  }
}

// Non-lazy continuation check matching micromark-core-commonmark's codeFenced behavior.
const nonLazyContinuation: Construct = {
  partial: true,
  tokenize(this: TokenizeContext, effects, ok, nok) {
    const self = this;
    return function start(code: Code): State | undefined {
      if (code === null) return nok(code);
      effects.enter('lineEnding');
      effects.consume(code);
      effects.exit('lineEnding');
      return function lineStart(next: Code): State | undefined {
        return self.parser.lazy[self.now().line] ? nok(next) : ok(next);
      };
    };
  },
};

function tokenizeMathFlow(
  this: TokenizeContext,
  effects: Parameters<Construct['tokenize']>[0],
  ok: State,
  nok: State
): State {
  const self = this;
  let closeCode1 = CODE_DOLLAR;
  let closeCode2 = CODE_DOLLAR;
  let contentStarted = false;

  const closingLineConstruct: Construct = {
    partial: true,
    tokenize(eff, cOk, cNok) {
      function afterBreak(code: Code): State | undefined {
        if (code === null) return cNok(code);
        eff.enter('lineEnding');
        eff.consume(code);
        eff.exit('lineEnding');
        return afterLineStart;
      }
      // micromark's dev assert requires an open token for every consume: the
      // fence token wraps the leading whitespace, the sequence and the
      // trailing whitespace — one enter here, one exit in trailingWs; failed
      // attempts have their events discarded by effects.attempt
      function afterLineStart(code: Code): State | undefined {
        if (self.parser.lazy[self.now().line]) return cNok(code);
        if (isSpaceOrTab(code)) {
          eff.enter('mathFlowFence');
          return afterSpace(code);
        }
        if (code === closeCode1) {
          eff.enter('mathFlowFence');
          eff.consume(code);
          return expectClose2;
        }
        return cNok(code);
      }
      function afterSpace(code: Code): State | undefined {
        if (isSpaceOrTab(code)) {
          eff.consume(code);
          return afterSpace;
        }
        if (code === closeCode1) {
          eff.consume(code);
          return expectClose2;
        }
        return cNok(code);
      }
      function expectClose2(code: Code): State | undefined {
        if (code === closeCode2) {
          eff.consume(code);
          return trailingWs;
        }
        return cNok(code);
      }
      function trailingWs(code: Code): State | undefined {
        if (code === null || isLineEnding(code)) {
          eff.exit('mathFlowFence');
          return cOk(code);
        }
        if (isSpaceOrTab(code)) {
          eff.consume(code);
          return trailingWs;
        }
        return cNok(code);
      }
      return afterBreak;
    },
  };

  function start(code: Code): State | undefined {
    if (code === CODE_DOLLAR) {
      closeCode1 = CODE_DOLLAR;
      closeCode2 = CODE_DOLLAR;
      effects.enter('mathFlow');
      effects.enter('mathFlowFence');
      effects.consume(code);
      return openDollarSecond;
    }
    if (code === CODE_BACKSLASH) {
      effects.enter('mathFlow');
      effects.enter('mathFlowFence');
      effects.consume(code);
      return openBackslashSecond;
    }
    return nok(code);
  }

  function openDollarSecond(code: Code): State | undefined {
    if (code !== CODE_DOLLAR) return nok(code);
    effects.consume(code);
    effects.exit('mathFlowFence');
    return afterOpenOnFirstLine;
  }

  function openBackslashSecond(code: Code): State | undefined {
    if (code === CODE_LBRACKET) {
      closeCode1 = CODE_BACKSLASH;
      closeCode2 = CODE_RBRACKET;
      effects.consume(code);
      effects.exit('mathFlowFence');
      return afterOpenOnFirstLine;
    }
    if (code === CODE_LPAREN) {
      closeCode1 = CODE_BACKSLASH;
      closeCode2 = CODE_RPAREN;
      effects.consume(code);
      effects.exit('mathFlowFence');
      return afterOpenOnFirstLine;
    }
    return nok(code);
  }

  function afterOpenOnFirstLine(code: Code): State | undefined {
    if (code === null || isLineEnding(code)) {
      if (self.interrupt) return ok(code);
      return handleLineBreak(code);
    }
    if (isSpaceOrTab(code)) {
      effects.consume(code);
      return afterOpenOnFirstLine;
    }
    effects.enter('mathFlowContent');
    contentStarted = true;
    return firstLineScan(code);
  }

  function firstLineScan(code: Code): State | undefined {
    if (code === null || isLineEnding(code)) {
      if (contentStarted) {
        effects.exit('mathFlowContent');
        contentStarted = false;
      }
      if (self.interrupt) return ok(code);
      return handleLineBreak(code);
    }
    if (code === closeCode1) {
      effects.consume(code);
      return firstLineMaybeClose2;
    }
    if (code === CODE_BACKSLASH && closeCode1 === CODE_DOLLAR) {
      effects.consume(code);
      return firstLineEscaped;
    }
    effects.consume(code);
    return firstLineScan;
  }

  function firstLineEscaped(code: Code): State | undefined {
    if (code === null || isLineEnding(code)) return firstLineScan(code);
    effects.consume(code);
    return firstLineScan;
  }

  function firstLineMaybeClose2(code: Code): State | undefined {
    if (code !== closeCode2) {
      return firstLineScan(code);
    }
    effects.consume(code);
    return firstLineAfterCloseTrailing;
  }

  function firstLineAfterCloseTrailing(code: Code): State | undefined {
    if (code === null || isLineEnding(code)) {
      if (contentStarted) {
        effects.exit('mathFlowContent');
        contentStarted = false;
      }
      effects.exit('mathFlow');
      return ok(code);
    }
    if (isSpaceOrTab(code)) {
      effects.consume(code);
      return firstLineAfterCloseTrailing;
    }
    // Non-whitespace text after closing delimiter on line 1 (e.g. `\(x\) is positive`
    // or `$$a$$ + $$b$$`): reject flow math so paragraph + inline math parses normally!
    return nok(code);
  }

  function handleLineBreak(code: Code): State | undefined {
    if (code === null) {
      effects.exit('mathFlow');
      return ok(code);
    }
    return effects.attempt(
      closingLineConstruct,
      (afterCloseCode: Code) => {
        effects.exit('mathFlow');
        return ok(afterCloseCode);
      },
      (notCloseCode: Code) =>
        effects.check(
          nonLazyContinuation,
          (contCode: Code) => {
            effects.enter('lineEnding');
            effects.consume(contCode);
            effects.exit('lineEnding');
            return contentLineStart;
          },
          (endCode: Code) => {
            effects.exit('mathFlow');
            return ok(endCode);
          }
        )(notCloseCode)
    )(code);
  }

  function contentLineStart(code: Code): State | undefined {
    if (code === null) {
      effects.exit('mathFlow');
      return ok(code);
    }
    if (isLineEnding(code)) {
      return handleLineBreak(code);
    }
    effects.enter('mathFlowContent');
    contentStarted = true;
    return contentLineScan(code);
  }

  function contentLineScan(code: Code): State | undefined {
    if (code === null || isLineEnding(code)) {
      if (contentStarted) {
        effects.exit('mathFlowContent');
        contentStarted = false;
      }
      if (code === null) {
        effects.exit('mathFlow');
        return ok(code);
      }
      const events = self.events;
      for (let idx = events.length - 1; idx >= 0; idx -= 1) {
        if (events[idx][0] === 'exit' && events[idx][1].type === 'mathFlowContent') {
          const rawLine = self.sliceSerialize(events[idx][1]).trimEnd();
          const c1 = String.fromCharCode(closeCode1);
          const c2 = String.fromCharCode(closeCode2);
          if (rawLine.endsWith(c1 + c2)) {
            effects.exit('mathFlow');
            return ok(code);
          }
          break;
        }
      }
      return handleLineBreak(code);
    }
    effects.consume(code);
    return contentLineScan;
  }

  return start;
}

function tokenizeMathText(
  this: TokenizeContext,
  effects: Parameters<Construct['tokenize']>[0],
  ok: State,
  nok: State
): State {
  const self = this;
  let mode: 'single' | 'double' | 'paren' = 'single';
  let sawNonEmpty = false;
  let sawLineEnding = false;
  let backslashes = 0;

  function start(code: Code): State | undefined {
    if (code === CODE_DOLLAR) {
      if (self.previous === CODE_DOLLAR) return nok(code);
      effects.enter('mathText');
      effects.enter('mathTextSequence');
      effects.consume(code);
      return afterFirstDollar;
    }
    if (code === CODE_BACKSLASH) {
      effects.enter('mathText');
      effects.enter('mathTextSequence');
      effects.consume(code);
      return afterBackslash;
    }
    return nok(code);
  }

  function afterFirstDollar(code: Code): State | undefined {
    if (code === CODE_DOLLAR) {
      mode = 'double';
      effects.consume(code);
      effects.exit('mathTextSequence');
      return beforeData;
    }
    if (code === null || isLineEnding(code)) return nok(code);
    mode = 'single';
    effects.exit('mathTextSequence');
    return beforeData(code);
  }

  function afterBackslash(code: Code): State | undefined {
    if (code !== CODE_LPAREN) return nok(code);
    mode = 'paren';
    effects.consume(code);
    effects.exit('mathTextSequence');
    return beforeData;
  }

  function beforeData(code: Code): State | undefined {
    if (code === null) return nok(code);
    effects.enter('mathTextData');
    return data(code);
  }

  function data(code: Code): State | undefined {
    if (code === null) return nok(code);

    if (isLineEnding(code)) {
      if (sawLineEnding) return nok(code);
      sawLineEnding = true;
      backslashes = 0;
      effects.consume(code);
      return afterLineEnding;
    }

    sawLineEnding = false;

    if (code === CODE_BACKSLASH) {
      if (mode === 'paren' && backslashes % 2 === 0 && sawNonEmpty) {
        return effects.attempt(
          {
            partial: true,
            tokenize(eff, cOk, cNok) {
              return function startClose(c: Code): State | undefined {
                if (c !== CODE_BACKSLASH) return cNok(c);
                eff.exit('mathTextData');
                eff.enter('mathTextSequence');
                eff.consume(c);
                return function expectParen(next: Code): State | undefined {
                  if (next !== CODE_RPAREN) return cNok(next);
                  eff.consume(next);
                  eff.exit('mathTextSequence');
                  eff.exit('mathText');
                  return cOk;
                };
              };
            },
          },
          ok,
          () => {
            backslashes += 1;
            sawNonEmpty = true;
            effects.consume(code);
            return data;
          }
        )(code);
      }
      backslashes += 1;
      sawNonEmpty = true;
      effects.consume(code);
      return data;
    }

    if (code === CODE_DOLLAR && mode !== 'paren') {
      const escaped = backslashes % 2 === 1;
      backslashes = 0;
      if (escaped) {
        sawNonEmpty = true;
        effects.consume(code);
        return data;
      }
      if (mode === 'double') {
        if (!sawNonEmpty) return nok(code);
        return effects.attempt(
          {
            partial: true,
            tokenize(eff, cOk, cNok) {
              return function startDoubleClose(c: Code): State | undefined {
                if (c !== CODE_DOLLAR) return cNok(c);
                eff.exit('mathTextData');
                eff.enter('mathTextSequence');
                eff.consume(c);
                return function expectSecond(next: Code): State | undefined {
                  if (next !== CODE_DOLLAR) return cNok(next);
                  eff.consume(next);
                  eff.exit('mathTextSequence');
                  eff.exit('mathText');
                  return cOk;
                };
              };
            },
          },
          ok,
          () => {
            sawNonEmpty = true;
            effects.consume(code);
            return data;
          }
        )(code);
      }
      // Single `$` closing delimiter: reject if immediately followed by `$`
      if (!sawNonEmpty) return nok(code);
      effects.exit('mathTextData');
      effects.enter('mathTextSequence');
      effects.consume(code);
      return afterSingleClose;
    }

    backslashes = 0;
    sawNonEmpty = true;
    effects.consume(code);
    return data;
  }

  function afterSingleClose(code: Code): State | undefined {
    if (code === CODE_DOLLAR) return nok(code);
    effects.exit('mathTextSequence');
    effects.exit('mathText');
    return ok(code);
  }

  function afterLineEnding(code: Code): State | undefined {
    if (code === null || isLineEnding(code)) return nok(code);
    if (isSpaceOrTab(code)) {
      effects.consume(code);
      return afterLineEnding;
    }
    return data(code);
  }

  return start;
}

const mathFlowConstruct: Construct = {
  name: 'mathFlow',
  concrete: true,
  tokenize: tokenizeMathFlow,
};

const mathTextConstruct: Construct = {
  name: 'mathText',
  tokenize: tokenizeMathText,
};

/**
 * Micromark syntax extension supporting:
 * - Display blocks: `$$ ... $$`, `\[ ... \]`, standalone `\( ... \)`
 * - Inline math: `$ ... $`, `$$ ... $$` (display mode inline), `\( ... \)`
 */
export function latexMath(): MicromarkExtension {
  return {
    flow: {
      [CODE_DOLLAR]: mathFlowConstruct,
      [CODE_BACKSLASH]: mathFlowConstruct,
    },
    text: {
      [CODE_DOLLAR]: mathTextConstruct,
      [CODE_BACKSLASH]: mathTextConstruct,
    },
  };
}

function stripOuterMathDelimiters(raw: string): { latex: string; display: boolean } {
  const trimmed = raw.trim();
  if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length >= 4) {
    return { latex: trimmed.slice(2, -2), display: true };
  }
  if (trimmed.startsWith('$$')) {
    return { latex: trimmed.slice(2), display: true };
  }
  if (trimmed.startsWith('\\[') && trimmed.endsWith('\\]') && trimmed.length >= 4) {
    return { latex: trimmed.slice(2, -2), display: true };
  }
  if (trimmed.startsWith('\\[')) {
    return { latex: trimmed.slice(2), display: true };
  }
  if (trimmed.startsWith('\\(') && trimmed.endsWith('\\)') && trimmed.length >= 4) {
    return { latex: trimmed.slice(2, -2), display: false };
  }
  if (trimmed.startsWith('\\(')) {
    return { latex: trimmed.slice(2), display: false };
  }
  if (trimmed.startsWith('$') && trimmed.endsWith('$') && trimmed.length >= 2) {
    return { latex: trimmed.slice(1, -1), display: false };
  }
  return { latex: trimmed, display: false };
}

/**
 * `mdast-util-from-markdown` extension paired with `latexMath()`.
 */
export function latexMathFromMarkdown(): FromMarkdownExtension {
  return {
    enter: {
      mathFlow(token: Token) {
        this.enter({ type: 'math', value: '' }, token);
      },
      mathText(token: Token) {
        this.enter({ type: 'inlineMath', value: '', display: false }, token);
      },
    },
    exit: {
      mathFlow(token: Token) {
        const node = this.stack[this.stack.length - 1] as unknown as MathFlowNode;
        const raw = this.sliceSerialize(token);
        const lines = raw.split(/\r\n|\r|\n/);
        // Strip opening & closing fence markers while preserving inner indentation/newlines
        if (lines.length === 1) {
          const single = stripOuterMathDelimiters(lines[0]);
          node.value = restoreTablePipes(single.latex);
        } else {
          const first = lines[0].replace(/^\s{0,3}/, '');
          const openLen = first.startsWith('$$') || first.startsWith('\\[') || first.startsWith('\\(') ? 2 : 0;
          const closeStr = first.startsWith('\\[') ? '\\]' : first.startsWith('\\(') ? '\\)' : '$$';
          const firstRest = first.slice(openLen);
          const bodyLines: string[] = [];
          if (firstRest.trim().length > 0) bodyLines.push(firstRest);
          for (let i = 1; i < lines.length; i += 1) {
            bodyLines.push(lines[i]);
          }
          if (bodyLines.length > 0) {
            const last = bodyLines[bodyLines.length - 1];
            const lastTrimmed = last.trimEnd();
            if (lastTrimmed.endsWith(closeStr)) {
              const stripped = lastTrimmed.slice(0, -closeStr.length);
              if (stripped.trim().length === 0) bodyLines.pop();
              else bodyLines[bodyLines.length - 1] = stripped;
            }
          }
          node.value = restoreTablePipes(bodyLines.join('\n'));
        }
        this.exit(token);
      },
      mathText(token: Token) {
        const node = this.stack[this.stack.length - 1] as unknown as InlineMathNode;
        const raw = this.sliceSerialize(token);
        const parsed = stripOuterMathDelimiters(raw);
        node.value = restoreTablePipes(parsed.latex);
        node.display = parsed.display;
        this.exit(token);
      },
    },
  };
}
