import { makeBlockSnippet, stripBlockMarkdownForSnippet } from './annotations';
import { parseMarkdownBlocks, type MarkdownBlock } from '../components/common/markdown';
import {
  buildMatanScratchpadKey,
  getMatanScratchpad,
  matanDocContext,
  matanStateAvailable,
  parseMatanScratchpadKey,
  setMatanScratchpad,
} from './matan-state';

export type ScratchpadTargetKind = 'exercise' | 'theorem' | 'definition' | 'example' | 'heading' | 'block';

export interface ScratchpadTarget {
  blockLine: number;
  kind: ScratchpadTargetKind;
  label: string;
  snippet: string;
}

const TARGET_DEF_RE = /^\*{0,2}(Определение|Definition)(?=[\s.:(0-9]|$)/i;
const TARGET_THM_RE = /^\*{0,2}(Теорема|Лемма|Следствие|Предложение|Утверждение|Аксиома|Theorem|Lemma|Corollary|Proposition|Claim|Axiom)(?=[\s.:(0-9]|$)/i;
const TARGET_EX_RE = /^\*{0,2}(Пример|Example|Задача|Problem)(?=[\s.:(0-9]|$)/i;
const TARGET_EXR_RE = /^\*{0,2}(Упражнение|Упр\.|Exercise)(?=[\s.:(0-9]|$)/i;

function firstBlockText(block: MarkdownBlock): string {
  if (block.text) return block.text.trim();
  if (block.blocks?.length) return firstBlockText(block.blocks[0]);
  if (block.items?.length) return block.items[0].text.trim();
  return '';
}

function classifyTargetKind(block: MarkdownBlock, rawText: string): ScratchpadTargetKind {
  if (block.type.startsWith('h') && block.type.length === 2) return 'heading';
  const clean = rawText.replace(/^\s*>\s*/, '').trim();
  if (TARGET_EXR_RE.test(clean)) return 'exercise';
  if (TARGET_DEF_RE.test(clean)) return 'definition';
  if (TARGET_THM_RE.test(clean)) return 'theorem';
  if (TARGET_EX_RE.test(clean)) return 'example';
  return 'block';
}

function formatTargetLabel(kind: ScratchpadTargetKind, snippet: string, line: number): string {
  const clean = snippet.replace(/\s+/g, ' ').trim();
  const short = clean.length > 64 ? `${clean.slice(0, 61)}…` : clean;
  if (short) return short;
  return `${kind} · ${line}`;
}

export function extractDocumentTargets(markdown: string): ScratchpadTarget[] {
  if (!markdown.trim()) return [];
  const blocks = parseMarkdownBlocks(markdown);
  const targets: ScratchpadTarget[] = [];
  const seenLines = new Set<number>();

  for (const block of blocks) {
    const line = block.startLine;
    if (!line || seenLines.has(line)) continue;
    if (block.type === 'hr' || (block.type === 'p' && !block.text)) continue;

    const raw = firstBlockText(block);
    const snippet = stripBlockMarkdownForSnippet(block) || makeBlockSnippet(raw);
    if (!snippet && block.type !== 'math') continue;

    const kind = classifyTargetKind(block, raw);
    const label =
      block.type === 'math' && !snippet
        ? `$$ … $$ · L${line}`
        : formatTargetLabel(kind, snippet, line);

    seenLines.add(line);
    targets.push({
      blockLine: line,
      kind,
      label,
      snippet: snippet || (block.text ?? '').slice(0, 90),
    });
  }

  return targets;
}

export function pickNearestTargetLine(
  targets: readonly ScratchpadTarget[],
  visibleLine: number | null
): number | null {
  if (targets.length === 0) return null;
  if (!visibleLine || visibleLine <= 0) {
    const firstPreferred = targets.find((t) => t.kind === 'exercise' || t.kind === 'theorem' || t.kind === 'definition');
    return (firstPreferred ?? targets[0]).blockLine;
  }

  let best = targets[0].blockLine;
  for (const t of targets) {
    if (t.blockLine <= visibleLine) {
      best = t.blockLine;
    } else {
      break;
    }
  }
  return best;
}

const SCRATCHPAD_DRAFT_PREFIX = 'matanviewer_scratchpad:';

export interface ScratchpadDraft {
  text: string;
  updatedAt: number;
}

export function buildScratchpadDraftKey(
  bookKey: string,
  doc: { file: string; external?: boolean } | null | undefined
): string | null {
  if (!doc?.file) return null;
  if (doc.external) return `${SCRATCHPAD_DRAFT_PREFIX}ext:${doc.file}`;
  // desktop shell: a library file keeps its draft in the library's .matan
  // folder, not in localStorage
  const lib = matanDocContext(doc.file);
  if (lib && matanStateAvailable()) return buildMatanScratchpadKey(lib.libraryId, lib.relPath);
  return `${SCRATCHPAD_DRAFT_PREFIX}${bookKey}:${doc.file}`;
}

export function loadScratchpadDraft(key: string | null): string {
  if (!key) return '';
  const matan = parseMatanScratchpadKey(key);
  if (matan) return getMatanScratchpad(matan.libraryId, matan.relPath);
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return '';
    const parsed = JSON.parse(raw) as Partial<ScratchpadDraft>;
    return typeof parsed.text === 'string' ? parsed.text : '';
  } catch {
    return '';
  }
}

export function saveScratchpadDraft(key: string | null, text: string): void {
  if (!key) return;
  const matan = parseMatanScratchpadKey(key);
  if (matan) {
    setMatanScratchpad(matan.libraryId, matan.relPath, text);
    return;
  }
  try {
    if (!text.trim()) {
      localStorage.removeItem(key);
    } else {
      const payload: ScratchpadDraft = { text, updatedAt: Date.now() };
      localStorage.setItem(key, JSON.stringify(payload));
    }
  } catch {
    // ignore storage errors
  }
}
