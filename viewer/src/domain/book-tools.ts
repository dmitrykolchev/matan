import { headingSlug, plainHeadingText } from './toc';

export interface BookFileContent {
  file: string;
  label: string;
  content: string;
}

export interface BookSearchMatch {
  file: string;
  chapterLabel: string;
  line: number; // 1-based
  headingLabel: string;
  headingSlug: string;
  excerpt: string;
}

export interface BookRefEntry {
  key: string; // e.g. 'thm:1.2', 'def:1.15', 'ans:1.7'
  title: string;
  file: string;
  chapterLabel: string;
  line: number; // 1-based
  headingSlug: string;
  markdown: string;
}

export interface MathDiagnostic {
  line: number; // 1-based
  kind: 'dollar' | 'block' | 'brace';
}

export interface DocumentStats {
  words: number;
  readingMinutes: number;
  formulas: number;
  issue: MathDiagnostic | null;
}

export type RefKind = 'def' | 'thm' | 'lem' | 'cor' | 'prop' | 'rem' | 'ex' | 'prob' | 'exr' | 'ans';

// The keywords are Cyrillic: a leading `\b` never matches, because `\b` is built
// from ASCII word characters (a Cyrillic letter is not a word character). A
// lookbehind for "not a letter/digit" is the boundary that works.
const INLINE_REF_PATTERNS: { kind: Exclude<RefKind, 'ans'>; re: RegExp }[] = [
  { kind: 'def', re: /(?<![\wа-яё])(?:определени[еяию]|опр\.)\s+(\d+\.\d+)\b/giu },
  { kind: 'thm', re: /(?<![\wа-яё])(?:теорем[аеуы]|теор\.)\s+(\d+\.\d+)\b/giu },
  { kind: 'lem', re: /(?<![\wа-яё])(?:лемм[аеуы])\s+(\d+\.\d+)\b/giu },
  { kind: 'cor', re: /(?<![\wа-яё])(?:следстви[еяию])\s+(\d+\.\d+)\b/giu },
  { kind: 'prop', re: /(?<![\wа-яё])(?:утверждени[еяию])\s+(\d+\.\d+)\b/giu },
  { kind: 'rem', re: /(?<![\wа-яё])(?:замечани[еяию]|зам\.)\s+(\d+\.\d+)\b/giu },
  { kind: 'ex', re: /(?<![\wа-яё])(?:пример[аеу]?)\s+(\d+\.\d+)\b/giu },
  { kind: 'prob', re: /(?<![\wа-яё])(?:задач[аеиу])\s+(\d+\.\d+)\b/giu },
  { kind: 'exr', re: /(?<![\wа-яё])(?:упражнени[еяию]|упр\.)\s+(\d+\.\d+)\b/giu },
];

export interface InlineRefHit {
  start: number;
  end: number;
  text: string;
  key: string;
}

/** Find textbook cross-references (e.g. "теореме 1.2", "опр. 1.15", "упр. 1.7") in plain prose text. */
export function findInlineRefs(text: string): InlineRefHit[] {
  const hits: InlineRefHit[] = [];
  for (const { kind, re } of INLINE_REF_PATTERNS) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      hits.push({
        start: m.index,
        end: m.index + m[0].length,
        text: m[0],
        key: `${kind}:${m[1]}`,
      });
    }
  }
  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  const deduped: InlineRefHit[] = [];
  let cursor = 0;
  for (const h of hits) {
    if (h.start < cursor) continue;
    deduped.push(h);
    cursor = h.end;
  }
  return deduped;
}

const DEF_START_PATTERNS: { kind: RefKind; label: string; re: RegExp }[] = [
  { kind: 'def', label: 'Определение', re: /^\*\*Определение\s+(\d+\.\d+)/ },
  { kind: 'thm', label: 'Теорема', re: /^\*\*Теорема\s+(\d+\.\d+)/ },
  { kind: 'lem', label: 'Лемма', re: /^\*\*Лемма\s+(\d+\.\d+)/ },
  { kind: 'cor', label: 'Следствие', re: /^\*\*Следствие\s+(\d+\.\d+)/ },
  { kind: 'prop', label: 'Утверждение', re: /^\*\*Утверждение\s+(\d+\.\d+)/ },
  { kind: 'ex', label: 'Пример', re: /^\*\*Пример\s+(\d+\.\d+)/ },
  { kind: 'prob', label: 'Задача', re: /^\*\*Задача\s+(\d+\.\d+)/ },
  { kind: 'exr', label: 'Упражнение', re: /^\*\*Упр\.\s+(\d+\.\d+)/ },
  { kind: 'rem', label: 'Замечание', re: /^>\s*\*\*Замечание\s+(\d+\.\d+)/ },
];

const STATEMENT_BOUNDARY_RE =
  /^(?:#{1,6}\s|---|___|\*\*\*|\*\*(?:Определение|Теорема|Лемма|Следствие|Утверждение|Пример|Задача|Упр\.|Литература)\b|\*(?:Доказательство|Решение)\.|>\s*\*\*Замечание\b)/;

/** Build an index of textbook definitions, theorems, remarks, examples, exercises, and Appendix B answers. */
export function buildBookRefIndex(files: BookFileContent[]): Map<string, BookRefEntry> {
  const index = new Map<string, BookRefEntry>();

  for (const fileObj of files) {
    const isAppendixB = /(^|\/)appendix_B\.md$/i.test(fileObj.file);
    const lines = fileObj.content.split(/\r?\n/);
    let lastSlug = '';

    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      const heading = /^(#{1,6})\s+(.+)$/.exec(trimmed);
      if (heading) {
        lastSlug = headingSlug(heading[2]);
        continue;
      }

      for (const pat of DEF_START_PATTERNS) {
        const m = pat.re.exec(trimmed);
        if (!m) continue;

        const kind: RefKind = isAppendixB && pat.kind === 'exr' ? 'ans' : pat.kind;
        const num = m[1];
        const key = `${kind}:${num}`;

        const snippetLines: string[] = [lines[i]];
        const isQuote = pat.kind === 'rem';
        let j = i + 1;

        while (j < lines.length && snippetLines.length < 18) {
          const nextTrimmed = lines[j].trim();
          if (isQuote) {
            if (!nextTrimmed.startsWith('>')) break;
            snippetLines.push(lines[j]);
            j += 1;
            continue;
          }
          if (!nextTrimmed) {
            // Stop at blank line unless the very next line is a display formula or list continuation
            const afterBlank = j + 1 < lines.length ? lines[j + 1].trim() : '';
            if (afterBlank.startsWith('$$') || afterBlank.startsWith('\\[')) {
              snippetLines.push(lines[j]);
              j += 1;
              continue;
            }
            break;
          }
          if (STATEMENT_BOUNDARY_RE.test(nextTrimmed)) break;
          snippetLines.push(lines[j]);
          j += 1;
        }

        if (!index.has(key)) {
          index.set(key, {
            key,
            title: `${pat.label} ${num}`,
            file: fileObj.file,
            chapterLabel: fileObj.label,
            line: i + 1,
            headingSlug: lastSlug,
            markdown: snippetLines.join('\n').trim(),
          });
        }
        break;
      }
    }
  }

  return index;
}

/** Search across all textbook files and return matched snippets with heading & line info. */
export function searchBookFiles(files: BookFileContent[], rawQuery: string, limit = 120): BookSearchMatch[] {
  const query = rawQuery.trim().toLowerCase();
  if (query.length < 2) return [];

  const tokens = query.split(/\s+/).filter(Boolean);
  const matches: BookSearchMatch[] = [];

  for (const fileObj of files) {
    const lines = fileObj.content.split(/\r?\n/);
    let headingLabel = fileObj.label;
    let currentSlug = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      const heading = /^(#{1,6})\s+(.+)$/.exec(trimmed);
      if (heading) {
        headingLabel = plainHeadingText(heading[2]);
        currentSlug = headingSlug(heading[2]);
      }

      if (!trimmed) continue;
      const lower = trimmed.toLowerCase();
      if (!tokens.every((tok) => lower.includes(tok))) continue;

      const clean = trimmed
        .replace(/^#+\s+/, '')
        .replace(/^>\s*/, '')
        .slice(0, 180);

      matches.push({
        file: fileObj.file,
        chapterLabel: fileObj.label,
        line: i + 1,
        headingLabel,
        headingSlug: currentSlug,
        excerpt: clean,
      });

      if (matches.length >= limit) return matches;
    }
  }

  return matches;
}

/** Compute word count, reading time, formula count, and first math delimiter / brace balance error. */
export function analyzeMarkdownDocument(source: string): DocumentStats {
  const lines = (source || '').split(/\r?\n/);
  let inCodeFence = false;
  let inDisplayFence = false;
  let displayFenceStart = 1;
  let displayFenceToken: '$$' | '\\[' = '$$';

  let inInlineMath = false;
  let inlineMathStart = 1;
  let braceDepth = 0;
  let firstBraceIssueLine: number | null = null;
  let firstDiagnostic: MathDiagnostic | null = null;

  let formulas = 0;
  let wordCount = 0;

  const setDiag = (line: number, kind: MathDiagnostic['kind']) => {
    if (!firstDiagnostic) firstDiagnostic = { line, kind };
  };

  for (let idx = 0; idx < lines.length; idx++) {
    const lineNum = idx + 1;
    const raw = lines[idx];
    const trimmed = raw.trim();

    if (trimmed.startsWith('```')) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    if (!trimmed) {
      if (inInlineMath) {
        setDiag(inlineMathStart, 'dollar');
        inInlineMath = false;
        braceDepth = 0;
      }
      continue;
    }

    // Check inline/display delimiters character by character outside inline code
    let i = 0;
    let inBacktick = false;
    let proseBuffer = '';

    while (i < raw.length) {
      const ch = raw[i];

      if (!inDisplayFence && !inInlineMath && ch === '`') {
        inBacktick = !inBacktick;
        i += 1;
        continue;
      }
      if (inBacktick) {
        i += 1;
        continue;
      }

      if (ch === '\\') {
        const next = raw[i + 1];
        if (!inDisplayFence && !inInlineMath && next === '[') {
          inDisplayFence = true;
          displayFenceToken = '\\[';
          displayFenceStart = lineNum;
          braceDepth = 0;
          formulas += 1;
          i += 2;
          continue;
        }
        if (inDisplayFence && displayFenceToken === '\\[' && next === ']') {
          if (braceDepth !== 0) setDiag(firstBraceIssueLine ?? lineNum, 'brace');
          inDisplayFence = false;
          braceDepth = 0;
          firstBraceIssueLine = null;
          i += 2;
          continue;
        }
        // Skip escaped characters like \$, \{, \}
        i += 2;
        continue;
      }

      if (ch === '$' && raw[i + 1] === '$') {
        if (inDisplayFence && displayFenceToken === '$$') {
          if (braceDepth !== 0) setDiag(firstBraceIssueLine ?? lineNum, 'brace');
          inDisplayFence = false;
          braceDepth = 0;
          firstBraceIssueLine = null;
        } else if (!inDisplayFence) {
          if (inInlineMath) {
            setDiag(inlineMathStart, 'dollar');
            inInlineMath = false;
          }
          inDisplayFence = true;
          displayFenceToken = '$$';
          displayFenceStart = lineNum;
          braceDepth = 0;
          firstBraceIssueLine = null;
          formulas += 1;
        }
        i += 2;
        continue;
      }

      if (!inDisplayFence && ch === '$') {
        if (inInlineMath) {
          if (braceDepth !== 0) setDiag(firstBraceIssueLine ?? lineNum, 'brace');
          inInlineMath = false;
          braceDepth = 0;
          firstBraceIssueLine = null;
        } else {
          inInlineMath = true;
          inlineMathStart = lineNum;
          braceDepth = 0;
          firstBraceIssueLine = null;
          formulas += 1;
        }
        i += 1;
        continue;
      }

      if (inDisplayFence || inInlineMath) {
        if (ch === '{') {
          if (braceDepth === 0) firstBraceIssueLine = lineNum;
          braceDepth += 1;
        } else if (ch === '}') {
          braceDepth -= 1;
          if (braceDepth < 0) {
            setDiag(lineNum, 'brace');
            braceDepth = 0;
          }
        }
      } else {
        proseBuffer += ch;
      }

      i += 1;
    }

    if (proseBuffer.trim()) {
      const cleaned = proseBuffer
        .replace(/[#>*_`[\]()|—–.,:;!?/\\+-]+/g, ' ')
        .trim();
      if (cleaned) {
        wordCount += cleaned.split(/\s+/).filter(Boolean).length;
      }
    }
  }

  if (inDisplayFence) setDiag(displayFenceStart, 'block');
  else if (inInlineMath) setDiag(inlineMathStart, 'dollar');

  return {
    words: wordCount,
    readingMinutes: wordCount > 0 ? Math.max(1, Math.round(wordCount / 180)) : 0,
    formulas,
    issue: firstDiagnostic,
  };
}
