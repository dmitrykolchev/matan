import { readFile, writeFile } from './api';
import type { BookMeta } from './book-meta';
import type { Toc, TocChapter, TocPart, TocSection } from './toc';
import { headingSlug } from './toc';
import { chapterIdFromFile, sectionNumberFromLabel } from './toc-yaml';
import { sanitizeChapterPath } from './book-authoring';
import { truncateContextText } from './ai';
import type { SupportedLang } from '../types';

export const BOOK_PLAN_FILE = 'book-plan.json';
const STORAGE_PREFIX_BOOK_PLAN = 'matanviewer_book_plan_v1:';

export type ChapterWritingStatus = 'idea' | 'plan' | 'draft' | 'revision' | 'done';
export type BookGenre = 'textbook' | 'lectures' | 'nonfiction' | 'reference' | 'fiction' | 'other';
export type WritingBlockKind = 'explain' | 'proof' | 'example' | 'exercise' | 'intro' | 'scene' | 'free';
export type WritingLength = 'short' | 'medium' | 'detailed';
export type OutlineFocus = 'balanced' | 'theory' | 'practice' | 'narrative';

export interface BookGlossaryEntry {
  id: string;
  term: string;
  symbol?: string;
  definition: string;
  notes?: string;
}

export interface BookEntityEntry {
  id: string;
  name: string;
  role: string;
  description: string;
  notes?: string;
}

export interface BookSectionPlan {
  key: string;
  title: string;
  bullets: string[];
  status: ChapterWritingStatus;
}

export interface BookChapterPlan {
  status: ChapterWritingStatus;
  targetWords: number;
  goal: string;
  summary: string;
  summaryUpdatedAt: number;
  sections: BookSectionPlan[];
}

export interface BookContextPrefs {
  includeStyle: boolean;
  includeGlossary: boolean;
  includeEntities: boolean;
  includeTocMap: boolean;
  includePrevSummaries: boolean;
  includeCurrentPlan: boolean;
  includeCurrentText: boolean;
  prevSummariesLimit: number;
}

export interface BookPlan {
  version: 1;
  concept: {
    genre: BookGenre;
    audience: string;
    goal: string;
    targetTotalWords: number;
  };
  style: {
    tone: string;
    rules: string;
    avoid: string;
    sample: string;
  };
  glossary: BookGlossaryEntry[];
  entities: BookEntityEntry[];
  chapters: Record<string, BookChapterPlan>;
  contextPrefs: BookContextPrefs;
  updatedAt: number;
}

export const CHAPTER_STATUS_ORDER: readonly ChapterWritingStatus[] = [
  'idea',
  'plan',
  'draft',
  'revision',
  'done',
];

export function makePlanId(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function defaultContextPrefs(): BookContextPrefs {
  return {
    includeStyle: true,
    includeGlossary: true,
    includeEntities: true,
    includeTocMap: true,
    includePrevSummaries: true,
    includeCurrentPlan: true,
    includeCurrentText: true,
    prevSummariesLimit: 4,
  };
}

export function emptyChapterPlan(): BookChapterPlan {
  return {
    status: 'idea',
    targetWords: 1500,
    goal: '',
    summary: '',
    summaryUpdatedAt: 0,
    sections: [],
  };
}

export function emptyBookPlan(): BookPlan {
  return {
    version: 1,
    concept: {
      genre: 'textbook',
      audience: '',
      goal: '',
      targetTotalWords: 0,
    },
    style: {
      tone: '',
      rules: '',
      avoid: '',
      sample: '',
    },
    glossary: [],
    entities: [],
    chapters: {},
    contextPrefs: defaultContextPrefs(),
    updatedAt: 0,
  };
}

function normalizeStatus(raw: unknown): ChapterWritingStatus {
  if (raw === 'idea' || raw === 'plan' || raw === 'draft' || raw === 'revision' || raw === 'done') {
    return raw;
  }
  return 'idea';
}

function normalizeGenre(raw: unknown): BookGenre {
  if (
    raw === 'textbook' ||
    raw === 'lectures' ||
    raw === 'nonfiction' ||
    raw === 'reference' ||
    raw === 'fiction' ||
    raw === 'other'
  ) {
    return raw;
  }
  return 'textbook';
}

function str(val: unknown): string {
  return typeof val === 'string' ? val : '';
}

function posInt(val: unknown, fallback = 0): number {
  const n = Number(val);
  if (!Number.isFinite(n) || n < 0) return fallback;
  return Math.round(n);
}

export function normalizeBookPlan(raw: unknown): BookPlan {
  const base = emptyBookPlan();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;

  if (obj.concept && typeof obj.concept === 'object') {
    const c = obj.concept as Record<string, unknown>;
    base.concept = {
      genre: normalizeGenre(c.genre),
      audience: str(c.audience),
      goal: str(c.goal),
      targetTotalWords: posInt(c.targetTotalWords, 0),
    };
  }

  if (obj.style && typeof obj.style === 'object') {
    const s = obj.style as Record<string, unknown>;
    base.style = {
      tone: str(s.tone),
      rules: str(s.rules),
      avoid: str(s.avoid),
      sample: str(s.sample),
    };
  }

  if (Array.isArray(obj.glossary)) {
    base.glossary = obj.glossary
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({
        id: str(item.id) || makePlanId('term'),
        term: str(item.term).trim(),
        ...(str(item.symbol).trim() ? { symbol: str(item.symbol).trim() } : {}),
        definition: str(item.definition).trim(),
        ...(str(item.notes).trim() ? { notes: str(item.notes).trim() } : {}),
      }))
      .filter((item) => item.term.length > 0 || item.definition.length > 0);
  }

  if (Array.isArray(obj.entities)) {
    base.entities = obj.entities
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({
        id: str(item.id) || makePlanId('ent'),
        name: str(item.name).trim(),
        role: str(item.role).trim(),
        description: str(item.description).trim(),
        ...(str(item.notes).trim() ? { notes: str(item.notes).trim() } : {}),
      }))
      .filter((item) => item.name.length > 0 || item.description.length > 0);
  }

  if (obj.chapters && typeof obj.chapters === 'object') {
    const chMap = obj.chapters as Record<string, unknown>;
    for (const [key, val] of Object.entries(chMap)) {
      if (!val || typeof val !== 'object') continue;
      const rec = val as Record<string, unknown>;
      const sections: BookSectionPlan[] = Array.isArray(rec.sections)
        ? rec.sections
            .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
            .map((s) => ({
              key: str(s.key) || headingSlug(str(s.title)) || makePlanId('sec'),
              title: str(s.title).trim(),
              bullets: Array.isArray(s.bullets)
                ? s.bullets.map((b) => str(b).trim()).filter(Boolean)
                : [],
              status: normalizeStatus(s.status),
            }))
            .filter((s) => s.title.length > 0 || s.bullets.length > 0)
        : [];
      base.chapters[key] = {
        status: normalizeStatus(rec.status),
        targetWords: posInt(rec.targetWords, 1500),
        goal: str(rec.goal),
        summary: str(rec.summary),
        summaryUpdatedAt: posInt(rec.summaryUpdatedAt, 0),
        sections,
      };
    }
  }

  if (obj.contextPrefs && typeof obj.contextPrefs === 'object') {
    const p = obj.contextPrefs as Record<string, unknown>;
    const def = defaultContextPrefs();
    base.contextPrefs = {
      includeStyle: typeof p.includeStyle === 'boolean' ? p.includeStyle : def.includeStyle,
      includeGlossary: typeof p.includeGlossary === 'boolean' ? p.includeGlossary : def.includeGlossary,
      includeEntities: typeof p.includeEntities === 'boolean' ? p.includeEntities : def.includeEntities,
      includeTocMap: typeof p.includeTocMap === 'boolean' ? p.includeTocMap : def.includeTocMap,
      includePrevSummaries:
        typeof p.includePrevSummaries === 'boolean' ? p.includePrevSummaries : def.includePrevSummaries,
      includeCurrentPlan:
        typeof p.includeCurrentPlan === 'boolean' ? p.includeCurrentPlan : def.includeCurrentPlan,
      includeCurrentText:
        typeof p.includeCurrentText === 'boolean' ? p.includeCurrentText : def.includeCurrentText,
      prevSummariesLimit: Math.max(1, Math.min(20, posInt(p.prevSummariesLimit, def.prevSummariesLimit))),
    };
  }

  base.updatedAt = posInt(obj.updatedAt, 0);
  return base;
}

export function cloneBookPlan(plan: BookPlan): BookPlan {
  return normalizeBookPlan(JSON.parse(JSON.stringify(plan)));
}

export function parseBookPlanJson(text: string): BookPlan {
  if (!text || !text.trim()) return emptyBookPlan();
  try {
    return normalizeBookPlan(JSON.parse(text));
  } catch {
    return emptyBookPlan();
  }
}

export function serializeBookPlan(plan: BookPlan): string {
  const next: BookPlan = {
    ...plan,
    version: 1,
    updatedAt: plan.updatedAt || Date.now(),
  };
  return `${JSON.stringify(next, null, 2)}\n`;
}

function readLocalPlan(bookKey: string): BookPlan | null {
  if (typeof localStorage === 'undefined' || !bookKey) return null;
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX_BOOK_PLAN + bookKey);
    if (!raw) return null;
    return parseBookPlanJson(raw);
  } catch {
    return null;
  }
}

function writeLocalPlan(bookKey: string, plan: BookPlan): void {
  if (typeof localStorage === 'undefined' || !bookKey) return;
  try {
    localStorage.setItem(STORAGE_PREFIX_BOOK_PLAN + bookKey, serializeBookPlan(plan));
  } catch {
    // ignore quota errors
  }
}

export async function loadBookPlan(bookKey: string, webLibrary: boolean): Promise<BookPlan> {
  if (!webLibrary) {
    try {
      const res = await readFile(BOOK_PLAN_FILE);
      if (res.ok && res.content) {
        return parseBookPlanJson(res.content);
      }
    } catch {
      // fall through to localStorage
    }
  }
  return readLocalPlan(bookKey) ?? emptyBookPlan();
}

export async function saveBookPlan(
  bookKey: string,
  plan: BookPlan,
  webLibrary: boolean
): Promise<{ ok: boolean; persistedToFile: boolean }> {
  const stamped: BookPlan = { ...plan, version: 1, updatedAt: Date.now() };
  if (webLibrary) {
    writeLocalPlan(bookKey, stamped);
    return { ok: true, persistedToFile: false };
  }
  try {
    const res = await writeFile(BOOK_PLAN_FILE, serializeBookPlan(stamped));
    if (res.ok) {
      return { ok: true, persistedToFile: true };
    }
  } catch {
    // fallback below
  }
  writeLocalPlan(bookKey, stamped);
  return { ok: true, persistedToFile: false };
}

export function migrateBookPlanStorage(oldKey: string, newKey: string): void {
  if (!oldKey || !newKey || oldKey === newKey || typeof localStorage === 'undefined') return;
  try {
    const oldVal = localStorage.getItem(STORAGE_PREFIX_BOOK_PLAN + oldKey);
    if (oldVal && !localStorage.getItem(STORAGE_PREFIX_BOOK_PLAN + newKey)) {
      localStorage.setItem(STORAGE_PREFIX_BOOK_PLAN + newKey, oldVal);
      localStorage.removeItem(STORAGE_PREFIX_BOOK_PLAN + oldKey);
    }
  } catch {
    // ignore
  }
}

export function getChapterPlan(plan: BookPlan | null | undefined, file: string): BookChapterPlan {
  if (!plan || !file) return emptyChapterPlan();
  return plan.chapters[file] ?? emptyChapterPlan();
}

export function setChapterPlan(
  plan: BookPlan,
  file: string,
  patch: Partial<BookChapterPlan>
): BookPlan {
  const current = getChapterPlan(plan, file);
  return {
    ...plan,
    chapters: {
      ...plan.chapters,
      [file]: {
        ...current,
        ...patch,
      },
    },
    updatedAt: Date.now(),
  };
}

export function countDraftWords(markdown: string): number {
  const stripped = String(markdown || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]+\$/g, ' ')
    .replace(/[#>*_~\[\]()|`—–-]/g, ' ')
    .trim();
  if (!stripped) return 0;
  return stripped.split(/\s+/).filter((tok) => /[\p{L}\p{N}]/u.test(tok)).length;
}

export function estimateReadingMinutes(words: number): number {
  if (words <= 0) return 0;
  return Math.max(1, Math.round(words / 180));
}

export interface BookPlanStats {
  totalChapters: number;
  byStatus: Record<ChapterWritingStatus, number>;
  totalTargetWords: number;
  summariesCount: number;
  glossaryCount: number;
  entitiesCount: number;
}

export function computeBookPlanStats(toc: Toc | null, plan: BookPlan): BookPlanStats {
  const byStatus: Record<ChapterWritingStatus, number> = {
    idea: 0,
    plan: 0,
    draft: 0,
    revision: 0,
    done: 0,
  };
  const chapters = toc?.parts.flatMap((p) => p.chapters) ?? [];
  let totalTargetWords = 0;
  let summariesCount = 0;

  for (const ch of chapters) {
    const cp = plan.chapters[ch.file];
    const st = cp?.status ?? 'idea';
    byStatus[st] += 1;
    totalTargetWords += cp?.targetWords ?? 0;
    if (cp?.summary?.trim()) summariesCount += 1;
  }

  return {
    totalChapters: chapters.length,
    byStatus,
    totalTargetWords: totalTargetWords || plan.concept.targetTotalWords,
    summariesCount,
    glossaryCount: plan.glossary.length,
    entitiesCount: plan.entities.length,
  };
}

// ---------------------------------------------------------------------------
// JSON Extraction & Outline Parsing
// ---------------------------------------------------------------------------

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;
  const fenced = /```(?:json)?\s*\r?\n([\s\S]*?)\r?\n```/i.exec(trimmed);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    const parsed = JSON.parse(candidate);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    // try slicing outermost braces
  }
  const start = candidate.indexOf('{');
  const end = candidate.lastIndexOf('}');
  if (start >= 0 && end > start) {
    try {
      const parsed = JSON.parse(candidate.slice(start, end + 1));
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return null;
    }
  }
  return null;
}

export interface GeneratedSectionDraft {
  include: boolean;
  title: string;
  bullets: string[];
}

export interface GeneratedChapterDraft {
  include: boolean;
  title: string;
  file: string;
  goal: string;
  targetWords: number;
  sections: GeneratedSectionDraft[];
}

export interface GeneratedPartDraft {
  include: boolean;
  title: string;
  chapters: GeneratedChapterDraft[];
}

export interface GeneratedOutline {
  parts: GeneratedPartDraft[];
  glossary: Array<{ include: boolean; term: string; symbol?: string; definition: string }>;
  styleHint?: string;
}

export function parseGeneratedOutline(raw: string): GeneratedOutline | null {
  const obj = extractJsonObject(raw);
  if (!obj) return null;
  const rawParts = Array.isArray(obj.parts) ? obj.parts : [];
  if (rawParts.length === 0) return null;

  let chSeq = 1;
  const parts: GeneratedPartDraft[] = rawParts
    .filter((p): p is Record<string, unknown> => Boolean(p && typeof p === 'object'))
    .map((p, pIdx) => {
      const rawChapters = Array.isArray(p.chapters) ? p.chapters : [];
      const chapters: GeneratedChapterDraft[] = rawChapters
        .filter((c): c is Record<string, unknown> => Boolean(c && typeof c === 'object'))
        .map((c) => {
          const suggestedFile = sanitizeChapterPath(
            str(c.file) || `chapter_${String(chSeq).padStart(2, '0')}.md`
          );
          chSeq += 1;
          const rawSections = Array.isArray(c.sections) ? c.sections : [];
          const sections: GeneratedSectionDraft[] = rawSections
            .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
            .map((s) => ({
              include: true,
              title: str(s.title).trim(),
              bullets: Array.isArray(s.bullets)
                ? s.bullets.map((b) => str(b).trim()).filter(Boolean)
                : [],
            }))
            .filter((s) => s.title.length > 0);
          return {
            include: true,
            title: str(c.title).trim() || suggestedFile,
            file: suggestedFile,
            goal: str(c.goal).trim(),
            targetWords: Math.max(300, posInt(c.targetWords, 1500)),
            sections,
          };
        })
        .filter((c) => c.title.length > 0);
      return {
        include: true,
        title: str(p.title).trim() || `Part ${pIdx + 1}`,
        chapters,
      };
    })
    .filter((p) => p.chapters.length > 0);

  if (parts.length === 0) return null;

  const glossary = Array.isArray(obj.glossary)
    ? obj.glossary
        .filter((g): g is Record<string, unknown> => Boolean(g && typeof g === 'object'))
        .map((g) => ({
          include: true,
          term: str(g.term).trim(),
          ...(str(g.symbol).trim() ? { symbol: str(g.symbol).trim() } : {}),
          definition: str(g.definition).trim(),
        }))
        .filter((g) => g.term.length > 0 && g.definition.length > 0)
    : [];

  const styleHint = str(obj.styleHint).trim() || undefined;
  return { parts, glossary, styleHint };
}

function uniqueChapterFile(requested: string, used: Set<string>): string {
  const clean = sanitizeChapterPath(requested) || 'chapter_01.md';
  if (!used.has(clean)) {
    used.add(clean);
    return clean;
  }
  const stem = clean.replace(/\.(md|markdown)$/i, '');
  let idx = 2;
  while (idx < 999) {
    const candidate = `${stem}_${idx}.md`;
    if (!used.has(candidate)) {
      used.add(candidate);
      return candidate;
    }
    idx += 1;
  }
  const fallback = `chapter_${Date.now()}.md`;
  used.add(fallback);
  return fallback;
}

export function mergeGeneratedOutline(
  existingParts: TocPart[],
  existingPlan: BookPlan,
  generated: GeneratedOutline,
  mode: 'append' | 'replace-empty',
  existingFiles: Set<string> = new Set()
): { parts: TocPart[]; plan: BookPlan; addedChapters: number; addedTerms: number } {
  const keepExistingParts: TocPart[] =
    mode === 'replace-empty'
      ? existingParts
          .map((p) => ({
            label: p.label,
            chapters: p.chapters.filter((ch) => existingFiles.has(sanitizeChapterPath(ch.file))),
          }))
          .filter((p) => p.chapters.length > 0)
      : existingParts.map((p) => ({
          label: p.label,
          chapters: p.chapters.map((ch) => ({
            ...ch,
            sections: ch.sections.map((s) => ({ ...s })),
          })),
        }));

  const usedFiles = new Set<string>();
  for (const p of keepExistingParts) {
    for (const ch of p.chapters) {
      usedFiles.add(sanitizeChapterPath(ch.file));
    }
  }

  const nextPlan = cloneBookPlan(existingPlan);
  let addedChapters = 0;

  for (const gp of generated.parts) {
    if (!gp.include) continue;
    const selectedChapters = gp.chapters.filter((gc) => gc.include);
    if (selectedChapters.length === 0) continue;

    const newTocChapters: TocChapter[] = [];
    for (const gc of selectedChapters) {
      const file = uniqueChapterFile(gc.file, usedFiles);
      const includedSections = gc.sections.filter((s) => s.include && s.title.trim());
      const tocSections: TocSection[] = includedSections.map((s) => {
        const label = s.title.trim();
        const number = sectionNumberFromLabel(label);
        return {
          number,
          title: number === null ? label : null,
          label,
          anchor: headingSlug(label) || null,
        };
      });
      newTocChapters.push({
        id: chapterIdFromFile(file),
        label: gc.title.trim(),
        file,
        sections: tocSections,
      });

      const prevCh = nextPlan.chapters[file];
      nextPlan.chapters[file] = {
        status: prevCh?.status ?? 'plan',
        targetWords: gc.targetWords || prevCh?.targetWords || 1500,
        goal: gc.goal || prevCh?.goal || '',
        summary: prevCh?.summary ?? '',
        summaryUpdatedAt: prevCh?.summaryUpdatedAt ?? 0,
        sections: includedSections.map((s) => ({
          key: headingSlug(s.title) || makePlanId('sec'),
          title: s.title.trim(),
          bullets: [...s.bullets],
          status: 'plan' as const,
        })),
      };
      addedChapters += 1;
    }

    keepExistingParts.push({
      label: gp.title.trim(),
      chapters: newTocChapters,
    });
  }

  const existingTerms = new Set(nextPlan.glossary.map((g) => g.term.trim().toLowerCase()));
  let addedTerms = 0;
  for (const gg of generated.glossary) {
    if (!gg.include) continue;
    const norm = gg.term.trim().toLowerCase();
    if (!norm || existingTerms.has(norm)) continue;
    existingTerms.add(norm);
    nextPlan.glossary.push({
      id: makePlanId('term'),
      term: gg.term.trim(),
      ...(gg.symbol ? { symbol: gg.symbol } : {}),
      definition: gg.definition.trim(),
    });
    addedTerms += 1;
  }

  if (generated.styleHint && !nextPlan.style.tone.trim()) {
    nextPlan.style.tone = generated.styleHint;
  }

  nextPlan.updatedAt = Date.now();
  return { parts: keepExistingParts, plan: nextPlan, addedChapters, addedTerms };
}

export interface ChapterElaborationResult {
  goal: string;
  targetWords: number;
  sections: Array<{ title: string; bullets: string[] }>;
}

export function parseChapterElaboration(raw: string): ChapterElaborationResult | null {
  const obj = extractJsonObject(raw);
  if (!obj) return null;
  const rawSections = Array.isArray(obj.sections) ? obj.sections : [];
  const sections = rawSections
    .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
    .map((s) => ({
      title: str(s.title).trim(),
      bullets: Array.isArray(s.bullets)
        ? s.bullets.map((b) => str(b).trim()).filter(Boolean)
        : [],
    }))
    .filter((s) => s.title.length > 0);
  if (sections.length === 0 && !str(obj.goal).trim()) return null;
  return {
    goal: str(obj.goal).trim(),
    targetWords: Math.max(300, posInt(obj.targetWords, 1500)),
    sections,
  };
}

export interface ParsedSummaryResult {
  summary: string;
  suggestedTerms: Array<{ term: string; symbol?: string; definition: string }>;
}

export function parseSummaryResponse(raw: string): ParsedSummaryResult {
  const obj = extractJsonObject(raw);
  if (obj && str(obj.summary).trim()) {
    const suggestedTerms = Array.isArray(obj.suggestedTerms)
      ? obj.suggestedTerms
          .filter((t): t is Record<string, unknown> => Boolean(t && typeof t === 'object'))
          .map((t) => ({
            term: str(t.term).trim(),
            ...(str(t.symbol).trim() ? { symbol: str(t.symbol).trim() } : {}),
            definition: str(t.definition).trim(),
          }))
          .filter((t) => t.term.length > 0 && t.definition.length > 0)
      : [];
    return {
      summary: str(obj.summary).trim(),
      suggestedTerms,
    };
  }
  return {
    summary: String(raw || '').trim(),
    suggestedTerms: [],
  };
}

// ---------------------------------------------------------------------------
// Context Composer (token-budget aware)
// ---------------------------------------------------------------------------

export interface ComposedWritingContext {
  text: string;
  includedLayers: string[];
  approxTokens: number;
  truncated: boolean;
}

export function composeBookWritingContext(opts: {
  language: SupportedLang;
  meta: BookMeta;
  toc: Toc | null;
  plan: BookPlan;
  currentChapterFile: string;
  currentChapterTitle: string;
  currentChapterText: string;
  prefs?: Partial<BookContextPrefs>;
  maxContextChars: number;
}): ComposedWritingContext {
  const isRu = opts.language !== 'en';
  const prefs: BookContextPrefs = {
    ...opts.plan.contextPrefs,
    ...(opts.prefs ?? {}),
  };

  const blocks: string[] = [];
  const includedLayers: string[] = [];
  const budget = Math.max(2000, opts.maxContextChars);
  let usedChars = 0;
  let truncated = false;

  const pushBlock = (layerId: string, heading: string, body: string, maxShareChars?: number) => {
    const clean = body.trim();
    if (!clean) return;
    const remaining = budget - usedChars;
    if (remaining <= 160) {
      truncated = true;
      return;
    }
    const cap = maxShareChars ? Math.min(remaining, maxShareChars) : remaining;
    const clipped = truncateContextText(clean, cap);
    if (clipped.truncated) truncated = true;
    const chunk = `### ${heading}\n${clipped.text}`;
    blocks.push(chunk);
    usedChars += chunk.length + 2;
    includedLayers.push(layerId);
  };

  // 1. Book concept & style
  if (prefs.includeStyle) {
    const lines: string[] = [];
    if (opts.meta.title.trim()) lines.push(`${isRu ? 'Книга' : 'Book'}: ${opts.meta.title.trim()}`);
    lines.push(`${isRu ? 'Жанр' : 'Genre'}: ${opts.plan.concept.genre}`);
    if (opts.plan.concept.audience.trim()) {
      lines.push(`${isRu ? 'Аудитория' : 'Audience'}: ${opts.plan.concept.audience.trim()}`);
    }
    if (opts.plan.concept.goal.trim()) {
      lines.push(`${isRu ? 'Цель книги' : 'Book goal'}: ${opts.plan.concept.goal.trim()}`);
    }
    if (opts.plan.style.tone.trim()) {
      lines.push(`${isRu ? 'Тон и стиль' : 'Tone & style'}: ${opts.plan.style.tone.trim()}`);
    }
    if (opts.plan.style.rules.trim()) {
      lines.push(`${isRu ? 'Правила изложения' : 'Style rules'}: ${opts.plan.style.rules.trim()}`);
    }
    if (opts.plan.style.avoid.trim()) {
      lines.push(`${isRu ? 'Чего избегать' : 'Avoid'}: ${opts.plan.style.avoid.trim()}`);
    }
    if (opts.plan.style.sample.trim()) {
      lines.push(`${isRu ? 'Образец стиля' : 'Style sample'}:\n${opts.plan.style.sample.trim()}`);
    }
    if (lines.length > 1) {
      pushBlock('style', isRu ? 'Карточка книги и стиль' : 'Book brief & style', lines.join('\n'), 3200);
    }
  }

  // 2. Current chapter plan (high priority)
  const currentChPlan = getChapterPlan(opts.plan, opts.currentChapterFile);
  if (prefs.includeCurrentPlan) {
    const lines: string[] = [];
    if (opts.currentChapterTitle.trim()) {
      lines.push(`${isRu ? 'Глава' : 'Chapter'}: ${opts.currentChapterTitle.trim()} (${opts.currentChapterFile})`);
    }
    if (currentChPlan.goal.trim()) {
      lines.push(`${isRu ? 'Цель главы' : 'Chapter goal'}: ${currentChPlan.goal.trim()}`);
    }
    if (currentChPlan.targetWords > 0) {
      lines.push(`${isRu ? 'Целевой объём' : 'Target length'}: ~${currentChPlan.targetWords} ${isRu ? 'слов' : 'words'}`);
    }
    if (currentChPlan.sections.length > 0) {
      lines.push(isRu ? 'План разделов:' : 'Section plan:');
      for (const sec of currentChPlan.sections) {
        lines.push(`- ${sec.title}`);
        for (const b of sec.bullets) {
          lines.push(`  * ${b}`);
        }
      }
    }
    if (lines.length > 0) {
      pushBlock('currentPlan', isRu ? 'План текущей главы' : 'Current chapter plan', lines.join('\n'), 3600);
    }
  }

  // 3. Glossary
  if (prefs.includeGlossary && opts.plan.glossary.length > 0) {
    const lines = opts.plan.glossary.map((g) => {
      const sym = g.symbol ? ` (${g.symbol})` : '';
      const note = g.notes ? ` — ${g.notes}` : '';
      return `- **${g.term}**${sym}: ${g.definition}${note}`;
    });
    pushBlock('glossary', isRu ? 'Глоссарий и обозначения' : 'Glossary & notation', lines.join('\n'), 3200);
  }

  // 4. Entities / Characters
  if (prefs.includeEntities && opts.plan.entities.length > 0) {
    const lines = opts.plan.entities.map((e) => {
      const role = e.role ? ` [${e.role}]` : '';
      const note = e.notes ? ` (${e.notes})` : '';
      return `- **${e.name}**${role}: ${e.description}${note}`;
    });
    pushBlock(
      'entities',
      isRu ? 'Персонажи и сквозные сущности' : 'Characters & key entities',
      lines.join('\n'),
      2600
    );
  }

  // 5. Previous chapter summaries
  const flatChapters = opts.toc?.parts.flatMap((p) => p.chapters) ?? [];
  const currentIdx = flatChapters.findIndex((c) => c.file === opts.currentChapterFile);
  if (prefs.includePrevSummaries && flatChapters.length > 0) {
    const earlier = currentIdx >= 0 ? flatChapters.slice(0, currentIdx) : flatChapters;
    const withSummary = earlier
      .map((ch) => ({ ch, summary: (opts.plan.chapters[ch.file]?.summary ?? '').trim() }))
      .filter((item) => item.summary.length > 0);
    const picked = withSummary.slice(-Math.max(1, prefs.prevSummariesLimit));
    if (picked.length > 0) {
      const lines = picked.map((p) => `- **${p.ch.label}**: ${p.summary}`);
      pushBlock(
        'prevSummaries',
        isRu ? 'Резюме предыдущих глав' : 'Previous chapter summaries',
        lines.join('\n'),
        4200
      );
    }
  }

  // 6. Compact TOC map
  if (prefs.includeTocMap && opts.toc && opts.toc.parts.length > 0) {
    const lines: string[] = [];
    for (const part of opts.toc.parts) {
      lines.push(`**${part.label}**`);
      for (const ch of part.chapters) {
        const mark = ch.file === opts.currentChapterFile ? (isRu ? ' ← текущая' : ' ← current') : '';
        lines.push(`- ${ch.label}${mark}`);
      }
    }
    pushBlock('tocMap', isRu ? 'Карта оглавления книги' : 'Book outline map', lines.join('\n'), 2200);
  }

  // 7. Current chapter draft text (uses remaining budget)
  if (prefs.includeCurrentText && opts.currentChapterText.trim()) {
    pushBlock(
      'currentText',
      isRu ? 'Текущий текст главы' : 'Current chapter draft',
      opts.currentChapterText
    );
  }

  const text = blocks.join('\n\n');
  return {
    text,
    includedLayers,
    approxTokens: text ? Math.max(1, Math.round(text.length / 3.5)) : 0,
    truncated,
  };
}

// ---------------------------------------------------------------------------
// Prompt Builders
// ---------------------------------------------------------------------------

export function buildOutlineAiPrompts(opts: {
  language: SupportedLang;
  title: string;
  idea: string;
  partsCount: number;
  chaptersCount: number;
  focus: OutlineFocus;
  includeGlossary: boolean;
  existingPlan: BookPlan;
}): { system: string; user: string } {
  const isRu = opts.language !== 'en';
  const focusRu: Record<OutlineFocus, string> = {
    balanced: 'баланс теории, пояснений и примеров',
    theory: 'акцент на строгую теорию, определения и доказательства',
    practice: 'акцент на практику, разбор задач и упражнения',
    narrative: 'акцент на драматургию, развитие событий и сцены',
  };
  const focusEn: Record<OutlineFocus, string> = {
    balanced: 'balanced theory, explanations, and examples',
    theory: 'strong focus on theory, definitions, and proofs',
    practice: 'strong focus on worked examples, practice, and exercises',
    narrative: 'strong focus on narrative arc, progression, and scenes',
  };

  const system = isRu
    ? [
        'Ты — опытный редактор и архитектор книг и учебников в Matan Viewer.',
        'Задача: по замыслу автора составить продуманный план многоглавной книги.',
        'Ответь СТРОГО одним валидным JSON-объектом без пояснений до или после него.',
        'Схема JSON:',
        '{',
        '  "styleHint": "краткая рекомендация по стилю (1 предложение)",',
        '  "parts": [',
        '    {',
        '      "title": "Часть I. Название",',
        '      "chapters": [',
        '        {',
        '          "title": "Глава 1. Название",',
        '          "file": "chapter_01.md",',
        '          "goal": "цель главы в 1–2 предложениях",',
        '          "targetWords": 1800,',
        '          "sections": [',
        '            { "title": "1.1. Название раздела", "bullets": ["тезис 1", "тезис 2"] }',
        '          ]',
        '        }',
        '      ]',
        '    }',
        '  ],',
        '  "glossary": [',
        '    { "term": "Термин", "symbol": "x", "definition": "краткое определение" }',
        '  ]',
        '}',
        'Правила: имена файлов в формате chapter_01.md, chapter_02.md…; все заголовки и тезисы на русском языке; разделы логически ведут читателя от простого к сложному.',
      ].join('\n')
    : [
        'You are an experienced book architect and developmental editor in Matan Viewer.',
        'Task: build a well-structured multi-chapter outline from the author’s premise.',
        'Respond strictly with a single valid JSON object and no extra commentary.',
        'JSON schema:',
        '{',
        '  "styleHint": "brief style recommendation (1 sentence)",',
        '  "parts": [',
        '    {',
        '      "title": "Part I. Title",',
        '      "chapters": [',
        '        {',
        '          "title": "Chapter 1. Title",',
        '          "file": "chapter_01.md",',
        '          "goal": "1-2 sentence chapter goal",',
        '          "targetWords": 1800,',
        '          "sections": [',
        '            { "title": "1.1. Section title", "bullets": ["bullet 1", "bullet 2"] }',
        '          ]',
        '        }',
        '      ]',
        '    }',
        '  ],',
        '  "glossary": [',
        '    { "term": "Term", "symbol": "x", "definition": "concise definition" }',
        '  ]',
        '}',
        'Rules: use sequential filenames chapter_01.md, chapter_02.md…; keep progression logical from foundations to mastery.',
      ].join('\n');

  const details = isRu
    ? [
        opts.title.trim() ? `Название книги: «${opts.title.trim()}»` : '',
        `Жанр / формат: ${opts.existingPlan.concept.genre}`,
        opts.existingPlan.concept.audience.trim()
          ? `Целевая аудитория: ${opts.existingPlan.concept.audience.trim()}`
          : '',
        `Желаемый масштаб: примерно ${opts.partsCount} ч., всего ~${opts.chaptersCount} глав.`,
        `Фокус: ${focusRu[opts.focus]}.`,
        opts.includeGlossary
          ? 'Включи 5–10 ключевых терминов/обозначений в массив glossary.'
          : 'Массив glossary можно оставить пустым [].',
        `Замысел автора:\n${opts.idea.trim()}`,
      ]
        .filter(Boolean)
        .join('\n')
    : [
        opts.title.trim() ? `Book title: "${opts.title.trim()}"` : '',
        `Genre / format: ${opts.existingPlan.concept.genre}`,
        opts.existingPlan.concept.audience.trim()
          ? `Target audience: ${opts.existingPlan.concept.audience.trim()}`
          : '',
        `Target scale: about ${opts.partsCount} parts, ~${opts.chaptersCount} chapters total.`,
        `Focus: ${focusEn[opts.focus]}.`,
        opts.includeGlossary
          ? 'Include 5–10 core terms/notation entries in the glossary array.'
          : 'Leave glossary as [].',
        `Author premise:\n${opts.idea.trim()}`,
      ]
        .filter(Boolean)
        .join('\n');

  return { system, user: details };
}

export function buildChapterElaborationPrompts(opts: {
  language: SupportedLang;
  bookTitle: string;
  chapterTitle: string;
  chapterGoal: string;
  existingSections: Array<{ title: string; bullets: string[] }>;
  plan: BookPlan;
  toc: Toc | null;
}): { system: string; user: string } {
  const isRu = opts.language !== 'en';
  const system = isRu
    ? [
        'Ты — опытный редактор книг и учебников.',
        'Проработай структуру одной главы: уточни её цель, оптимальный объём и предложи логичный список разделов с конкретными тезисами (что определить, доказать, показать или разобрать).',
        'Верни СТРОГО валидный JSON:',
        '{ "goal": "...", "targetWords": 1800, "sections": [ { "title": "...", "bullets": ["...", "..."] } ] }',
      ].join('\n')
    : [
        'You are an experienced book editor.',
        'Elaborate a single chapter outline: refine its goal, target word count, and logical sections with concrete bullets.',
        'Return strictly valid JSON:',
        '{ "goal": "...", "targetWords": 1800, "sections": [ { "title": "...", "bullets": ["...", "..."] } ] }',
      ].join('\n');

  const tocHint =
    opts.toc?.parts
      .flatMap((p) => p.chapters)
      .map((c) => c.label)
      .slice(0, 20)
      .join('; ') || '';

  const user = isRu
    ? [
        opts.bookTitle ? `Книга: «${opts.bookTitle}»` : '',
        `Жанр: ${opts.plan.concept.genre}`,
        opts.plan.concept.audience ? `Аудитория: ${opts.plan.concept.audience}` : '',
        tocHint ? `Остальные главы книги: ${tocHint}` : '',
        `Глава для проработки: «${opts.chapterTitle}»`,
        opts.chapterGoal ? `Текущая цель: ${opts.chapterGoal}` : '',
        opts.existingSections.length
          ? `Текущие разделы:\n${opts.existingSections.map((s) => `- ${s.title}`).join('\n')}`
          : '',
      ]
        .filter(Boolean)
        .join('\n')
    : [
        opts.bookTitle ? `Book: "${opts.bookTitle}"` : '',
        `Genre: ${opts.plan.concept.genre}`,
        opts.plan.concept.audience ? `Audience: ${opts.plan.concept.audience}` : '',
        tocHint ? `Book chapters: ${tocHint}` : '',
        `Chapter to elaborate: "${opts.chapterTitle}"`,
        opts.chapterGoal ? `Current goal: ${opts.chapterGoal}` : '',
        opts.existingSections.length
          ? `Existing sections:\n${opts.existingSections.map((s) => `- ${s.title}`).join('\n')}`
          : '',
      ]
        .filter(Boolean)
        .join('\n');

  return { system, user };
}

export function buildSectionDraftPrompts(opts: {
  language: SupportedLang;
  context: ComposedWritingContext;
  sectionTitle: string;
  bullets: string[];
  blockKind: WritingBlockKind;
  length: WritingLength;
  extraNotes: string;
}): { system: string; user: string } {
  const isRu = opts.language !== 'en';
  const kindRu: Record<WritingBlockKind, string> = {
    explain: 'подробное и ясное объяснение концепции с плавным переходом от интуиции к сути',
    proof: 'строгое пошаговое доказательство или разбор с явной проверкой условий',
    example: 'разобранный пример с условием, ходом решения и выводом',
    exercise: 'набор упражнений/вопросов разной сложности с краткими подсказками или ответами',
    intro: 'ёмкое введение или итоговое резюме раздела/главы',
    scene: 'выразительная сцена/фрагмент повествования с живыми деталями и диалогом',
    free: 'готовый связный фрагмент в соответствии с тезисами автора',
  };
  const kindEn: Record<WritingBlockKind, string> = {
    explain: 'a clear, thorough explanation moving from intuition to core insight',
    proof: 'a rigorous step-by-step proof or derivation with explicit hypotheses',
    example: 'a worked example with problem statement, step-by-step solution, and takeaway',
    exercise: 'graded exercises or self-check questions with brief hints or answers',
    intro: 'a concise introduction or takeaway summary',
    scene: 'a vivid narrative scene with grounded details and natural dialogue',
    free: 'a cohesive Markdown section following the author’s bullets',
  };
  const lenRu: Record<WritingLength, string> = {
    short: 'коротко (200–350 слов)',
    medium: 'умеренно подробно (450–700 слов)',
    detailed: 'подробно и обстоятельно (800–1300 слов)',
  };
  const lenEn: Record<WritingLength, string> = {
    short: 'concise (200–350 words)',
    medium: 'balanced (450–700 words)',
    detailed: 'thorough (800–1300 words)',
  };

  const system = isRu
    ? [
        'Ты — внимательный соавтор книг и учебников в Matan Viewer.',
        'Напиши готовый к вставке Markdown-раздел (с формулами в LaTeX: $...$ и $$...$$ при необходимости).',
        'Строго придерживайся стиля, глоссария, обозначений, персонажей и контекста предыдущих глав из блока ниже.',
        'Не добавляй мета-комментариев в начале или конце («Вот черновик:», «Если хотите…») — верни только текст раздела.',
        opts.context.text ? `\n${opts.context.text}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : [
        'You are a careful co-author for books and textbooks in Matan Viewer.',
        'Write a ready-to-insert Markdown section (with LaTeX math $...$ and $$...$$ where appropriate).',
        'Strictly honor the style guide, glossary, notation, entities, and previous chapter summaries below.',
        'Output only the section text with no conversational preamble or outro.',
        opts.context.text ? `\n${opts.context.text}` : '',
      ]
        .filter(Boolean)
        .join('\n');

  const user = isRu
    ? [
        opts.sectionTitle.trim() ? `Заголовок раздела: ## ${opts.sectionTitle.trim()}` : 'Напиши следующий раздел главы.',
        `Формат фрагмента: ${kindRu[opts.blockKind]}.`,
        `Желаемый объём: ${lenRu[opts.length]}.`,
        opts.bullets.length > 0
          ? `Обязательно раскрой тезисы:\n${opts.bullets.map((b) => `- ${b}`).join('\n')}`
          : '',
        opts.extraNotes.trim() ? `Дополнительное пожелание: ${opts.extraNotes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n\n')
    : [
        opts.sectionTitle.trim() ? `Section heading: ## ${opts.sectionTitle.trim()}` : 'Write the next section of this chapter.',
        `Block format: ${kindEn[opts.blockKind]}.`,
        `Target length: ${lenEn[opts.length]}.`,
        opts.bullets.length > 0
          ? `Cover these bullets:\n${opts.bullets.map((b) => `- ${b}`).join('\n')}`
          : '',
        opts.extraNotes.trim() ? `Additional guidance: ${opts.extraNotes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');

  return { system, user };
}

export function buildFullChapterDraftPrompts(opts: {
  language: SupportedLang;
  context: ComposedWritingContext;
  chapterTitle: string;
  goal: string;
  targetWords: number;
  sections: Array<{ title: string; bullets: string[] }>;
  extraNotes: string;
}): { system: string; user: string } {
  const isRu = opts.language !== 'en';
  const system = isRu
    ? [
        'Ты — опытный автор и соавтор книг и учебников в Matan Viewer.',
        'Напиши полноценный связный черновик главы в чистом Markdown + LaTeX ($...$ и $$...$$).',
        'Начни с заголовка `# Название главы`, добавь краткое вступление, раскрой каждый раздел `## ...` по тезисам и заверши коротким итогом или вопросами для размышления.',
        'Строго соблюдай стиль, терминологию, обозначения, персонажей и логическую связь с предыдущими главами.',
        'Верни ТОЛЬКО текст главы без вводных и заключительных комментариев от себя.',
        opts.context.text ? `\n${opts.context.text}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : [
        'You are an experienced co-author for books and textbooks in Matan Viewer.',
        'Write a complete, cohesive chapter draft in clean Markdown + LaTeX ($...$ and $$...$$).',
        'Start with `# Chapter Title`, write a brief introduction, cover every `## ...` section following its bullets, and end with a concise wrap-up or review questions.',
        'Strictly honor the style guide, terminology, notation, entities, and continuity with previous chapters.',
        'Return ONLY the chapter Markdown without meta commentary.',
        opts.context.text ? `\n${opts.context.text}` : '',
      ]
        .filter(Boolean)
        .join('\n');

  const sectionList = opts.sections.length
    ? opts.sections
        .map((s) => {
          const b = s.bullets.length ? s.bullets.map((line) => `  - ${line}`).join('\n') : '';
          return `- ${s.title}${b ? `\n${b}` : ''}`;
        })
        .join('\n')
    : isRu
      ? '(структура разделов не задана — предложи логичную разбивку на 3–5 разделов)'
      : '(no sections specified — organize into 3–5 logical sections)';

  const user = isRu
    ? [
        `Глава: «${opts.chapterTitle}»`,
        opts.goal.trim() ? `Цель главы: ${opts.goal.trim()}` : '',
        `Ориентировочный объём: ~${opts.targetWords || 1500} слов.`,
        `План разделов:\n${sectionList}`,
        opts.extraNotes.trim() ? `Особые указания: ${opts.extraNotes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n\n')
    : [
        `Chapter: "${opts.chapterTitle}"`,
        opts.goal.trim() ? `Chapter goal: ${opts.goal.trim()}` : '',
        `Target length: ~${opts.targetWords || 1500} words.`,
        `Section plan:\n${sectionList}`,
        opts.extraNotes.trim() ? `Special instructions: ${opts.extraNotes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');

  return { system, user };
}

export function buildChapterSummaryPrompts(opts: {
  language: SupportedLang;
  chapterTitle: string;
  chapterText: string;
  existingGlossary: BookGlossaryEntry[];
  maxContextChars: number;
}): { system: string; user: string } {
  const isRu = opts.language !== 'en';
  const clipped = truncateContextText(opts.chapterText, Math.min(opts.maxContextChars, 24000));
  const existingTerms = opts.existingGlossary
    .map((g) => g.term)
    .filter(Boolean)
    .slice(0, 60)
    .join(', ');

  const system = isRu
    ? [
        'Ты — редактор, ведущий память многоглавной книги.',
        'Составь ёмкое резюме главы (5–7 предложений): главные тезисы, ключевые результаты/события, введённые обозначения и связь со следующими главами.',
        'Дополнительно выдели до 5 новых важных терминов/обозначений, которых ещё нет в существующем глоссарии.',
        'Ответь СТРОГО валидным JSON:',
        '{ "summary": "...", "suggestedTerms": [ { "term": "...", "symbol": "", "definition": "..." } ] }',
      ].join('\n')
    : [
        'You are an editor maintaining continuity memory for a multi-chapter book.',
        'Write a crisp 5-7 sentence chapter summary: key ideas/events, core results, introduced notation, and continuity hooks.',
        'Also propose up to 5 important new terms/symbols not yet in the existing glossary.',
        'Respond strictly with valid JSON:',
        '{ "summary": "...", "suggestedTerms": [ { "term": "...", "symbol": "", "definition": "..." } ] }',
      ].join('\n');

  const user = isRu
    ? [
        `Глава: «${opts.chapterTitle}»`,
        existingTerms ? `Уже в глоссарии (не дублируй): ${existingTerms}` : '',
        `Текст главы:\n\`\`\`markdown\n${clipped.text}\n\`\`\``,
      ]
        .filter(Boolean)
        .join('\n\n')
    : [
        `Chapter: "${opts.chapterTitle}"`,
        existingTerms ? `Already in glossary (skip duplicates): ${existingTerms}` : '',
        `Chapter text:\n\`\`\`markdown\n${clipped.text}\n\`\`\``,
      ]
        .filter(Boolean)
        .join('\n\n');

  return { system, user };
}
