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
  /** every math delimiter / brace balance issue found, in document order. */
  issues: MathDiagnostic[];
}

export type RefKind = 'def' | 'thm' | 'lem' | 'cor' | 'prop' | 'rem' | 'ex' | 'prob' | 'exr' | 'ans';

export type CatalogDifficulty = 'basic' | 'medium' | 'hard';
export type CatalogKind = Exclude<RefKind, 'ans'>;

export interface BookCatalogEntry {
  id: string;
  key: string; // e.g. 'thm:1.2', 'exr:1.7'
  kind: CatalogKind;
  number: string;
  title: string; // e.g. 'Теорема 1.2'
  subtitle: string; // e.g. 'кантора о мощности булеана'
  difficulty: CatalogDifficulty | null;
  file: string;
  chapterLabel: string;
  sectionLabel: string;
  headingSlug: string;
  line: number; // 1-based
  markdown: string;
  excerpt: string;
  searchText: string;
  answerEntry?: BookRefEntry;
}

// The keywords are Cyrillic: a leading `\b` never matches, because `\b` is built
// from ASCII word characters (a Cyrillic letter is not a word character). A
// lookbehind for "not a letter/digit" is the boundary that works. The number
// accepts any depth («1.2», «1.2.3») and letter-prefixed appendix numbers
// («Б.1», «B.2»), in Russian and English books.
const NUM = String.raw`(?:\d+(?:\.\d+)+|[A-Za-zА-Яа-я]\.\d+(?:\.\d+)*)`;
const INLINE_REF_PATTERNS: { kind: Exclude<RefKind, 'ans'>; re: RegExp }[] = [
  { kind: 'def', re: new RegExp(String.raw`(?<![\wа-яё])(?:определени[еяию]|опр\.|definitions?)\s+(${NUM})\b`, 'giu') },
  { kind: 'thm', re: new RegExp(String.raw`(?<![\wа-яё])(?:теорем[аеуы]|теор\.|theorems?)\s+(${NUM})\b`, 'giu') },
  { kind: 'lem', re: new RegExp(String.raw`(?<![\wа-яё])(?:лемм[аеуы]|lemmas?)\s+(${NUM})\b`, 'giu') },
  { kind: 'cor', re: new RegExp(String.raw`(?<![\wа-яё])(?:следстви[еяию]|corollar(?:y|ies))\s+(${NUM})\b`, 'giu') },
  { kind: 'prop', re: new RegExp(String.raw`(?<![\wа-яё])(?:утверждени[еяию]|propositions?)\s+(${NUM})\b`, 'giu') },
  { kind: 'rem', re: new RegExp(String.raw`(?<![\wа-яё])(?:замечани[еяию]|зам\.|remarks?)\s+(${NUM})\b`, 'giu') },
  { kind: 'ex', re: new RegExp(String.raw`(?<![\wа-яё])(?:пример[аеу]?|examples?)\s+(${NUM})\b`, 'giu') },
  { kind: 'prob', re: new RegExp(String.raw`(?<![\wа-яё])(?:задач[аеиу]|problems?)\s+(${NUM})\b`, 'giu') },
  { kind: 'exr', re: new RegExp(String.raw`(?<![\wа-яё])(?:упражнени[еяию]|упр\.|exercises?)\s+(${NUM})\b`, 'giu') },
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

const DEF_START_PATTERNS: { kind: CatalogKind; re: RegExp }[] = [
  { kind: 'def', re: new RegExp(String.raw`^\*\*(Определение|Definition)\s+(${NUM})`) },
  { kind: 'thm', re: new RegExp(String.raw`^\*\*(Теорема|Theorem)\s+(${NUM})`) },
  { kind: 'lem', re: new RegExp(String.raw`^\*\*(Лемма|Lemma)\s+(${NUM})`) },
  { kind: 'cor', re: new RegExp(String.raw`^\*\*(Следствие|Corollary)\s+(${NUM})`) },
  { kind: 'prop', re: new RegExp(String.raw`^\*\*(Утверждение|Proposition)\s+(${NUM})`) },
  { kind: 'ex', re: new RegExp(String.raw`^\*\*(Пример|Example)\s+(${NUM})`) },
  { kind: 'prob', re: new RegExp(String.raw`^\*\*(Задача|Problem)\s+(${NUM})`) },
  { kind: 'exr', re: new RegExp(String.raw`^(?:\*\*)?(Упр\.|Ex\.|Exercise)\s+(${NUM})(?=\s*(?:\*\*|\(|\.|—|:|$))`) },
  { kind: 'rem', re: new RegExp(String.raw`^>\s*\*\*(Замечание|Remark)\s+(${NUM})`) },
];

const STATEMENT_BOUNDARY_RE = new RegExp(
  String.raw`^(?:#{1,6}\s|---|___|\*\*\*|\*\*(?:Определение|Definition|Теорема|Theorem|Лемма|Lemma|Следствие|Corollary|Утверждение|Proposition|Пример|Example|Задача|Problem|Литература|References|Уровень|Level)(?=[\s.,:*]|$)|(?:\*\*)?(?:Упр\.|Ex\.|Exercise)\s+${NUM}(?:\s*(?:\([^)]*\))?(?:\*\*|\.))|\*(?:Доказательство|Proof|Решение|Solution)\.|>\s*\*\*(?:Замечание|Remark)(?=[\s.,:*]|$))`
);

const LEVEL_LINE_RE = /^\*\*(?:Уровень|Level)(?=[\s:*])[^*]*?(●|◐|★)[^*]*\*\*\s*$/i;

function symbolToDifficulty(symbol: string | undefined): CatalogDifficulty | null {
  if (!symbol) return null;
  if (symbol.includes('★')) return 'hard';
  if (symbol.includes('◐')) return 'medium';
  if (symbol.includes('●')) return 'basic';
  return null;
}

function parseStatementHeaderMeta(afterMatch: string): {
  difficulty: CatalogDifficulty | null;
  subtitle: string;
  bodyRest: string;
} {
  const parenMatch = /^\s*\(([^)\n]+)\)\s*\.?\s*(?:\*\*)?\s*/.exec(afterMatch);
  if (parenMatch) {
    const rawParen = parenMatch[1];
    const difficulty = symbolToDifficulty(rawParen);
    const stripped = rawParen
      .replace(/[●◐★]/g, '')
      .replace(/^\s*[,;—–-]+\s*/, '')
      .replace(/\s*[,;—–-]+\s*$/, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
    const subtitle = plainHeadingText(stripped);
    return {
      difficulty,
      subtitle,
      bodyRest: afterMatch.slice(parenMatch[0].length),
    };
  }
  const prefixMatch = /^\s*\.?\s*(?:\*\*)?\s*/.exec(afterMatch);
  return {
    difficulty: null,
    subtitle: '',
    bodyRest: prefixMatch ? afterMatch.slice(prefixMatch[0].length) : afterMatch,
  };
}

function extractStatementSnippet(lines: string[], startIndex: number, isQuote: boolean): string {
  const snippetLines: string[] = [lines[startIndex]];
  let j = startIndex + 1;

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

  return snippetLines.join('\n').trim();
}

function buildCatalogExcerpt(markdown: string, firstLineBody: string, isQuote: boolean): string {
  const lines = markdown.split(/\r?\n/);
  const parts: string[] = [];
  if (firstLineBody.trim()) parts.push(firstLineBody.trim());
  for (let i = 1; i < lines.length; i++) {
    const raw = isQuote ? lines[i].replace(/^\s*>\s?/, '') : lines[i];
    const t = raw.trim();
    if (!t) continue;
    parts.push(t);
  }
  const clean = parts
    .join(' ')
    .replace(/\*\*/g, '')
    .replace(/(^|\s)\*([^*\n]+)\*/g, '$1$2')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  return clean.length > 220 ? `${clean.slice(0, 217).trimEnd()}…` : clean;
}

/** Build an index of textbook definitions, theorems, remarks, examples, exercises, and Appendix B answers.
 * Every occurrence is kept: when numbering restarts between parts, a key maps to
 * all its statements, and the caller picks the one in the current document first. */
export function buildBookRefIndex(files: BookFileContent[]): Map<string, BookRefEntry[]> {
  const index = new Map<string, BookRefEntry[]>();

  for (const fileObj of files) {
    const isAppendixB = /(^|\/)appendix_B\.md$/i.test(fileObj.file);
    const lines = fileObj.content.split(/\r?\n/);
    let lastSlug = '';
    let inFence = false;

    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (trimmed.startsWith('```')) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;

      const heading = /^(#{1,6})\s+(.+)$/.exec(trimmed);
      if (heading) {
        lastSlug = headingSlug(heading[2]);
        continue;
      }

      for (const pat of DEF_START_PATTERNS) {
        const m = pat.re.exec(trimmed);
        if (!m) continue;

        const kind: RefKind = isAppendixB && pat.kind === 'exr' ? 'ans' : pat.kind;
        const label = m[1];
        const num = m[2];
        const key = `${kind}:${num}`;
        const markdown = extractStatementSnippet(lines, i, pat.kind === 'rem');

        const list = index.get(key) ?? [];
        list.push({
          key,
          title: `${label} ${num}`,
          file: fileObj.file,
          chapterLabel: fileObj.label,
          line: i + 1,
          headingSlug: lastSlug,
          markdown,
        });
        index.set(key, list);
        break;
      }
    }
  }

  return index;
}

/** Build a flat ordered catalog of all definitions, theorems, lemmas, corollaries,
 * propositions, remarks, examples, problems, and exercises across the book. */
export function buildBookCatalog(files: BookFileContent[]): BookCatalogEntry[] {
  const refIndex = buildBookRefIndex(files);
  const answerByNumber = new Map<string, BookRefEntry>();
  for (const [key, entries] of refIndex.entries()) {
    if (key.startsWith('ans:') && entries.length > 0) {
      answerByNumber.set(key.slice(4), entries[0]);
    }
  }

  const catalog: BookCatalogEntry[] = [];

  for (const fileObj of files) {
    if (/(^|\/)(?:appendix_B|contents)\.md$/i.test(fileObj.file)) continue;

    const lines = fileObj.content.split(/\r?\n/);
    let lastSlug = '';
    let sectionLabel = fileObj.label;
    let sectionDifficulty: CatalogDifficulty | null = null;
    let inFence = false;

    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (trimmed.startsWith('```')) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;

      const heading = /^(#{1,6})\s+(.+)$/.exec(trimmed);
      if (heading) {
        lastSlug = headingSlug(heading[2]);
        sectionLabel = plainHeadingText(heading[2]);
        const headingLevel = /^(?:Уровень|Level)\b/i.test(sectionLabel)
          ? symbolToDifficulty(heading[2])
          : null;
        sectionDifficulty = headingLevel;
        continue;
      }

      const levelLine = LEVEL_LINE_RE.exec(trimmed);
      if (levelLine) {
        sectionDifficulty = symbolToDifficulty(levelLine[1]);
        continue;
      }

      for (const pat of DEF_START_PATTERNS) {
        const m = pat.re.exec(trimmed);
        if (!m) continue;

        const kind = pat.kind;
        const label = m[1];
        const num = m[2];
        const title = `${label} ${num}`;
        const key = `${kind}:${num}`;
        const headerMeta = parseStatementHeaderMeta(trimmed.slice(m[0].length));
        const inlineStartDiff =
          headerMeta.difficulty ?? symbolToDifficulty(/^\s*([●◐★])\s+/.exec(headerMeta.bodyRest)?.[1]);
        const difficulty = inlineStartDiff ?? sectionDifficulty;
        const markdown = extractStatementSnippet(lines, i, kind === 'rem');
        const excerpt = buildCatalogExcerpt(markdown, headerMeta.bodyRest, kind === 'rem');
        const answerEntry = kind === 'exr' ? answerByNumber.get(num) : undefined;
        const searchText = [
          title,
          headerMeta.subtitle,
          fileObj.label,
          sectionLabel,
          excerpt,
          num,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        catalog.push({
          id: `${fileObj.file}:${i + 1}`,
          key,
          kind,
          number: num,
          title,
          subtitle: headerMeta.subtitle,
          difficulty,
          file: fileObj.file,
          chapterLabel: fileObj.label,
          sectionLabel,
          headingSlug: lastSlug,
          line: i + 1,
          markdown,
          excerpt,
          searchText,
          ...(answerEntry ? { answerEntry } : {}),
        });
        break;
      }
    }
  }

  return catalog;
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

/** Compute word count, reading time, formula count, and every math delimiter / brace balance issue. */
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
  const diagnostics: MathDiagnostic[] = [];

  let formulas = 0;
  let wordCount = 0;

  const setDiag = (line: number, kind: MathDiagnostic['kind']) => {
    const prev = diagnostics[diagnostics.length - 1];
    if (prev && prev.line === line && prev.kind === kind) return;
    diagnostics.push({ line, kind });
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
    issues: diagnostics,
  };
}

export interface BookRefBacklink {
  file: string;
  chapterLabel: string;
  line: number; // 1-based
  headingSlug: string;
  matchText: string;
  excerpt: string;
}

/**
 * Find every prose reference across `files` pointing to `key` (e.g. 'thm:1.2'),
 * skipping fenced code blocks, inline code spans, and the target statement's
 * own definition line.
 */
export function buildRefBacklinks(
  files: BookFileContent[],
  key: string,
  target?: Pick<BookRefEntry, 'file' | 'line'> | null,
  maxResults = 50,
): BookRefBacklink[] {
  if (!key || !Array.isArray(files) || files.length === 0) return [];
  const results: BookRefBacklink[] = [];

  for (const file of files) {
    if (results.length >= maxResults) break;
    const lines = file.content.replace(/\r\n/g, '\n').split('\n');
    let inFence = false;
    let fenceMarker = '';
    let currentSlug = '';

    for (let idx = 0; idx < lines.length; idx++) {
      if (results.length >= maxResults) break;
      const raw = lines[idx];
      const trimmed = raw.trim();
      const fenceMatch = /^(`{3,}|~{3,})/.exec(trimmed);
      if (fenceMatch) {
        if (!inFence) {
          inFence = true;
          fenceMarker = fenceMatch[1];
        } else if (trimmed.startsWith(fenceMarker)) {
          inFence = false;
          fenceMarker = '';
        }
        continue;
      }
      if (inFence) continue;

      const heading = /^#{1,6}\s+(.+)$/.exec(trimmed);
      if (heading) {
        currentSlug = headingSlug(plainHeadingText(heading[1]));
      }

      const lineNo = idx + 1;
      if (target && target.file === file.file && target.line === lineNo) continue;

      // Blank out inline code spans so references inside `...` are ignored without shifting indices.
      const prose = raw.replace(/`[^`]*`/g, (m) => ' '.repeat(m.length));
      const hits = findInlineRefs(prose).filter((h) => h.key === key);
      if (hits.length === 0) continue;

      const first = hits[0];
      const excerptStart = Math.max(0, first.start - 40);
      const excerptEnd = Math.min(raw.length, first.end + 60);
      const prefix = excerptStart > 0 ? '…' : '';
      const suffix = excerptEnd < raw.length ? '…' : '';
      results.push({
        file: file.file,
        chapterLabel: file.label,
        line: lineNo,
        headingSlug: currentSlug,
        matchText: first.text,
        excerpt: `${prefix}${raw.slice(excerptStart, excerptEnd).trim()}${suffix}`,
      });
    }
  }

  return results;
}

