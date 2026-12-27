// Book & document linting engine:
// - Broken chapter links and theorem/definition/remark cross-references
// - KaTeX formula syntax errors (with user macros)
// - Interactive plot specification errors
// - Mermaid diagram basic syntax checks
// - Missing/skipped or duplicate statement numbering within a chapter
// - Unused images inside images/

import katex from 'katex';
import { parsePlotSpec } from './plot-math.ts';

export type BookLintSeverity = 'error' | 'warning' | 'info';
export type BookLintKind = 'broken-ref' | 'katex' | 'mermaid' | 'plot' | 'numbering' | 'unused-image';

export interface BookLintIssue {
  id: string;
  severity: BookLintSeverity;
  kind: BookLintKind;
  file: string;
  line: number;
  message: string;
}

export interface BookLintInputFile {
  path: string;
  content: string;
}

export interface BookLintOptions {
  files: BookLintInputFile[];
  imagePaths?: string[];
  macros?: Record<string, string>;
}

const STATEMENT_LABEL_RE =
  /\*\*(Определение|Теорема|Лемма|Следствие|Замечание|Предложение|Утверждение|Пример|Упражнение|Definition|Theorem|Lemma|Corollary|Remark|Proposition|Example)\s+(\d+)\.(\d+)/gi;

const STATEMENT_REF_RE =
  /(?<![*A-Za-zА-Яа-яЁё])(теорема|теоремы|теореме|теорему|теоремой|определение|определения|определению|лемма|леммы|лемме|лемму|замечание|замечания|замечанию|следствие|следствия|предложение|утверждение|theorem|definition|lemma|remark|corollary)\s+(\d+)\.(\d+)/gi;

const MERMAID_HEADER_RE =
  /^(?:graph|flowchart|sequenceDiagram|classDiagram|stateDiagram|stateDiagram-v2|erDiagram|journey|gantt|pie|gitGraph|mindmap|timeline|quadrantChart|requirementDiagram|C4Context|C4Container|C4Component|block-beta)\b/i;

function normalizeRefKind(raw: string): string {
  const s = raw.toLowerCase();
  if (s.startsWith('теорем') || s === 'theorem') return 'theorem';
  if (s.startsWith('определен') || s === 'definition') return 'definition';
  if (s.startsWith('лемм') || s === 'lemma') return 'lemma';
  if (s.startsWith('замечан') || s === 'remark') return 'remark';
  if (s.startsWith('следств') || s === 'corollary') return 'corollary';
  if (s.startsWith('предложен') || s === 'proposition') return 'proposition';
  if (s.startsWith('утвержден')) return 'assertion';
  if (s.startsWith('пример') || s === 'example') return 'example';
  if (s.startsWith('упражнен')) return 'exercise';
  return s;
}

function headingSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function normalizePathKey(p: string): string {
  return p.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/+/, '');
}

export function lintBookDocuments(options: BookLintOptions): BookLintIssue[] {
  const issues: BookLintIssue[] = [];
  let seq = 0;
  const push = (
    severity: BookLintSeverity,
    kind: BookLintKind,
    file: string,
    line: number,
    message: string,
  ) => {
    seq++;
    issues.push({ id: `lint-${seq}`, severity, kind, file, line, message });
  };

  const mdFiles = options.files.filter((f) => /\.(md|markdown)$/i.test(f.path));
  const knownFiles = new Set(options.files.map((f) => normalizePathKey(f.path)));
  const fileBasenames = new Set(
    options.files.map((f) => normalizePathKey(f.path).split('/').pop() || f.path),
  );
  const declaredLabels = new Set<string>();
  const anchorsByFile = new Map<string, Set<string>>();
  const referencedImages = new Set<string>();

  // Pass 1: collect headings, declared statement labels, and image references
  for (const file of mdFiles) {
    const key = normalizePathKey(file.path);
    const anchors = new Set<string>();
    anchorsByFile.set(key, anchors);
    const lines = file.content.replace(/\r\n/g, '\n').split('\n');
    let inFence = false;
    let fenceMarker = '';

    for (let idx = 0; idx < lines.length; idx++) {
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
        anchors.add(headingSlug(heading[1]));
      }

      STATEMENT_LABEL_RE.lastIndex = 0;
      let sm: RegExpExecArray | null;
      while ((sm = STATEMENT_LABEL_RE.exec(raw)) !== null) {
        declaredLabels.add(`${normalizeRefKind(sm[1])}:${sm[2]}.${sm[3]}`);
      }

      const imgRe = /!\[[^\]]*\]\(([^)\s]+)/g;
      let im: RegExpExecArray | null;
      while ((im = imgRe.exec(raw)) !== null) {
        const clean = im[1].split('#')[0].split('?')[0];
        if (!/^https?:|^data:/i.test(clean)) {
          const norm = normalizePathKey(clean);
          referencedImages.add(norm);
          const base = norm.split('/').pop();
          if (base) referencedImages.add(base);
        }
      }
    }
  }

  // Pass 2: validate formulas, plots, mermaid, numbering, and links/refs
  for (const file of mdFiles) {
    const key = normalizePathKey(file.path);
    const lines = file.content.replace(/\r\n/g, '\n').split('\n');
    const numberingByGroup = new Map<string, Array<{ num: number; line: number; label: string }>>();

    let i = 0;
    while (i < lines.length) {
      const lineNo = i + 1;
      const raw = lines[i];
      const trimmed = raw.trim();

      // Fenced code blocks
      const fenceMatch = /^(`{3,}|~{3,})\s*([^\s]*)/.exec(trimmed);
      if (fenceMatch) {
        const marker = fenceMatch[1];
        const lang = (fenceMatch[2] || '').toLowerCase();
        const blockLines: string[] = [];
        const startLine = lineNo;
        i++;
        while (i < lines.length && !lines[i].trim().startsWith(marker)) {
          blockLines.push(lines[i]);
          i++;
        }
        i++; // closing fence
        const body = blockLines.join('\n');

        if (lang === 'plot') {
          try {
            const spec = parsePlotSpec(body);
            for (const err of spec.errors) {
              push('error', 'plot', file.path, startLine, `Plot: ${err}`);
            }
          } catch (err) {
            push('error', 'plot', file.path, startLine, `Plot error: ${err instanceof Error ? err.message : String(err)}`);
          }
        } else if (lang === 'mermaid') {
          const firstNonEmpty = blockLines.map((l) => l.trim()).find((l) => l && !l.startsWith('%%'));
          if (!firstNonEmpty) {
            push('warning', 'mermaid', file.path, startLine, 'Пустой блок Mermaid');
          } else if (!MERMAID_HEADER_RE.test(firstNonEmpty)) {
            push('error', 'mermaid', file.path, startLine, `Неизвестный тип диаграммы Mermaid: «${firstNonEmpty.slice(0, 40)}»`);
          }
        }
        continue;
      }

      // Display math $$...$$
      if (trimmed.startsWith('$$')) {
        const startLine = lineNo;
        let tex = '';
        if (trimmed.endsWith('$$') && trimmed.length > 4) {
          tex = trimmed.slice(2, -2).trim();
          i++;
        } else {
          const mathLines: string[] = [];
          if (trimmed.slice(2).trim()) mathLines.push(trimmed.slice(2).trim());
          i++;
          let closed = false;
          while (i < lines.length) {
            if (lines[i].trim().endsWith('$$')) {
              const last = lines[i].trim().slice(0, -2).trim();
              if (last) mathLines.push(last);
              closed = true;
              i++;
              break;
            }
            mathLines.push(lines[i]);
            i++;
          }
          if (!closed) {
            push('error', 'katex', file.path, startLine, 'Незакрытый блок формулы $$');
            continue;
          }
          tex = mathLines.join('\n').trim();
        }
        if (tex) {
          try {
            katex.renderToString(tex, {
              displayMode: true,
              throwOnError: true,
              strict: 'ignore',
              macros: options.macros ? { ...options.macros } : undefined,
            });
          } catch (err) {
            const msg = err instanceof Error ? err.message.replace(/^KaTeX parse error:\s*/i, '') : String(err);
            push('error', 'katex', file.path, startLine, `Ошибка KaTeX: ${msg}`);
          }
        }
        continue;
      }

      // Inline math $...$ (skip code spans)
      const withoutCode = raw.replace(/`[^`]*`/g, '');
      const inlineMathRe = /(?<!\\)\$([^$\n]+?)\$/g;
      let mm: RegExpExecArray | null;
      while ((mm = inlineMathRe.exec(withoutCode)) !== null) {
        const tex = mm[1].trim();
        if (!tex) continue;
        try {
          katex.renderToString(tex, {
            displayMode: false,
            throwOnError: true,
            strict: 'ignore',
            macros: options.macros ? { ...options.macros } : undefined,
          });
        } catch (err) {
          const msg = err instanceof Error ? err.message.replace(/^KaTeX parse error:\s*/i, '') : String(err);
          push('error', 'katex', file.path, lineNo, `Ошибка формулы: ${msg}`);
        }
      }

      // Statement numbering tracking
      STATEMENT_LABEL_RE.lastIndex = 0;
      let sm: RegExpExecArray | null;
      while ((sm = STATEMENT_LABEL_RE.exec(raw)) !== null) {
        const kindNorm = normalizeRefKind(sm[1]);
        const major = sm[2];
        const minor = Number(sm[3]);
        const groupKey = `${kindNorm}:${major}`;
        const list = numberingByGroup.get(groupKey) ?? [];
        list.push({ num: minor, line: lineNo, label: `${sm[1]} ${major}.${minor}` });
        numberingByGroup.set(groupKey, list);
      }

      // Cross-reference check (theorem 1.2, замечание 1.3, ...)
      if (declaredLabels.size > 0) {
        STATEMENT_REF_RE.lastIndex = 0;
        let rm: RegExpExecArray | null;
        while ((rm = STATEMENT_REF_RE.exec(withoutCode)) !== null) {
          const refKey = `${normalizeRefKind(rm[1])}:${rm[2]}.${rm[3]}`;
          if (!declaredLabels.has(refKey)) {
            push('warning', 'broken-ref', file.path, lineNo, `Не найдена метка: «${rm[1]} ${rm[2]}.${rm[3]}»`);
          }
        }
      }

      // Markdown chapter / anchor links
      const linkRe = /(?<!!)\[[^\]]+\]\(([^)\s]+)\)/g;
      let lm: RegExpExecArray | null;
      while ((lm = linkRe.exec(withoutCode)) !== null) {
        const href = lm[1];
        if (/^(?:https?:|mailto:|tel:|data:)/i.test(href)) continue;
        const [targetFile, targetAnchor] = href.split('#');
        const cleanTarget = targetFile ? normalizePathKey(targetFile) : key;
        if (targetFile) {
          const targetBase = cleanTarget.split('/').pop() || cleanTarget;
          if (!knownFiles.has(cleanTarget) && !fileBasenames.has(targetBase)) {
            push('error', 'broken-ref', file.path, lineNo, `Битая ссылка на файл: ${targetFile}`);
            continue;
          }
        }
        if (targetAnchor) {
          const anchorSet = anchorsByFile.get(cleanTarget);
          if (anchorSet && !anchorSet.has(targetAnchor.toLowerCase())) {
            push('warning', 'broken-ref', file.path, lineNo, `Не найден якорь: #${targetAnchor}`);
          }
        }
      }

      i++;
    }

    // Check numbering gaps & duplicates per section group in this chapter
    for (const [, entries] of numberingByGroup.entries()) {
      const seen = new Set<number>();
      let prev = 0;
      for (const e of entries) {
        if (seen.has(e.num)) {
          push('warning', 'numbering', file.path, e.line, `Повторяющийся номер утверждения: ${e.label}`);
        } else if (prev > 0 && e.num > prev + 1) {
          push('warning', 'numbering', file.path, e.line, `Пропуск нумерации перед «${e.label}» (предыдущий: ${prev})`);
        }
        seen.add(e.num);
        if (e.num > prev) prev = e.num;
      }
    }
  }

  // Pass 3: unused images inside images/
  for (const imgPath of options.imagePaths ?? []) {
    const norm = normalizePathKey(imgPath);
    const base = norm.split('/').pop() || norm;
    if (!referencedImages.has(norm) && !referencedImages.has(base)) {
      push('info', 'unused-image', imgPath, 1, `Неиспользуемое изображение: ${base}`);
    }
  }

  return issues;
}

export interface ChapterRenumberingResult {
  content: string;
  changed: boolean;
  replacements: Array<{ from: string; to: string }>;
}

/**
 * Sequentially renumbers statement declarations (`**Теорема 1.3**`,
 * `**Определение 1.5**`, ...) per `(kind, major)` group inside a single
 * chapter, and updates matching prose cross-references in the same file while
 * leaving fenced code blocks and inline code spans untouched.
 */
export function applyChapterRenumbering(content: string): ChapterRenumberingResult {
  const eol = content.includes('\r\n') ? '\r\n' : '\n';
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const counters = new Map<string, number>();
  // Map of `${kindNorm}:${major}.${oldMinor}` -> newMinor (first occurrence wins for duplicates)
  const remap = new Map<string, string>();
  const replacements: Array<{ from: string; to: string }> = [];

  // Pass 1: rewrite declaration labels and record old->new numbers
  let inFence = false;
  let fenceMarker = '';
  const pass1 = lines.map((raw) => {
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
      return raw;
    }
    if (inFence) return raw;

    STATEMENT_LABEL_RE.lastIndex = 0;
    return raw.replace(STATEMENT_LABEL_RE, (full, word: string, major: string, minor: string) => {
      const kindNorm = normalizeRefKind(word);
      const groupKey = `${kindNorm}:${major}`;
      const nextNum = (counters.get(groupKey) ?? 0) + 1;
      counters.set(groupKey, nextNum);
      const nextStr = String(nextNum);
      if (minor !== nextStr) {
        const oldKey = `${groupKey}.${minor}`;
        if (!remap.has(oldKey)) remap.set(oldKey, nextStr);
        replacements.push({ from: `${word} ${major}.${minor}`, to: `${word} ${major}.${nextStr}` });
      }
      return `**${word} ${major}.${nextStr}`;
    });
  });

  if (replacements.length === 0) {
    return { content, changed: false, replacements: [] };
  }

  // Pass 2: update matching prose cross-references outside code fences/inline code
  inFence = false;
  fenceMarker = '';
  const pass2 = pass1.map((raw) => {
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
      return raw;
    }
    if (inFence) return raw;

    // Split around inline code spans so we never alter code
    const parts = raw.split(/(`[^`]*`)/g);
    return parts
      .map((part, idx) => {
        if (idx % 2 === 1) return part; // inline code span
        STATEMENT_REF_RE.lastIndex = 0;
        return part.replace(STATEMENT_REF_RE, (match, word: string, major: string, minor: string) => {
          const oldKey = `${normalizeRefKind(word)}:${major}.${minor}`;
          const mapped = remap.get(oldKey);
          if (!mapped || mapped === minor) return match;
          return `${word} ${major}.${mapped}`;
        });
      })
      .join('');
  });

  return {
    content: pass2.join(eol),
    changed: true,
    replacements,
  };
}

