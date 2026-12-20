import { describe, expect, it } from 'vitest';
import {
  composeBookWritingContext,
  computeBookPlanStats,
  countDraftWords,
  emptyBookPlan,
  estimateReadingMinutes,
  mergeGeneratedOutline,
  normalizeBookPlan,
  parseBookPlanJson,
  parseChapterElaboration,
  parseGeneratedOutline,
  parseSummaryResponse,
  serializeBookPlan,
} from '../src/domain/book-plan';
import { emptyMeta } from '../src/domain/book-meta';
import type { Toc, TocPart } from '../src/domain/toc';

describe('book-plan serialization & normalization', () => {
  it('round-trips valid plans via serialize/parse', () => {
    const plan = emptyBookPlan();
    plan.concept.genre = 'lectures';
    plan.concept.audience = 'Students';
    plan.style.tone = 'Clear';
    plan.glossary.push({ id: 'g1', term: 'Limit', symbol: '\\lim', definition: 'Approaching value' });
    plan.entities.push({ id: 'e1', name: 'Alice', role: 'Lead', description: 'Curious engineer' });
    plan.chapters['chapter_01.md'] = {
      status: 'draft',
      targetWords: 2000,
      goal: 'Introduce limits',
      summary: 'Defined epsilon-delta.',
      summaryUpdatedAt: 123,
      sections: [{ key: '1-1', title: '1.1. Intro', bullets: ['Hook', 'Example'], status: 'plan' }],
    };

    const json = serializeBookPlan(plan);
    const parsed = parseBookPlanJson(json);

    expect(parsed.concept.genre).toBe('lectures');
    expect(parsed.glossary).toHaveLength(1);
    expect(parsed.entities).toHaveLength(1);
    expect(parsed.chapters['chapter_01.md'].targetWords).toBe(2000);
    expect(parsed.chapters['chapter_01.md'].sections[0].bullets).toEqual(['Hook', 'Example']);
  });

  it('falls back safely on invalid JSON and bad field values', () => {
    expect(parseBookPlanJson('{not json')).toEqual(emptyBookPlan());
    const norm = normalizeBookPlan({
      concept: { genre: 'unknown', targetTotalWords: -5 },
      contextPrefs: { prevSummariesLimit: 99 },
      chapters: {
        'c.md': { status: 'weird', targetWords: 'abc', sections: [{ title: '', bullets: [] }] },
      },
    });
    expect(norm.concept.genre).toBe('textbook');
    expect(norm.concept.targetTotalWords).toBe(0);
    expect(norm.contextPrefs.prevSummariesLimit).toBe(20);
    expect(norm.chapters['c.md'].status).toBe('idea');
    expect(norm.chapters['c.md'].targetWords).toBe(1500);
    expect(norm.chapters['c.md'].sections).toHaveLength(0);
  });
});

describe('parseGeneratedOutline', () => {
  it('parses fenced JSON outlines', () => {
    const raw = [
      'Here is your outline:',
      '```json',
      JSON.stringify({
        styleHint: 'Crisp and visual',
        parts: [
          {
            title: 'Part I',
            chapters: [
              {
                title: 'Chapter 1',
                file: 'chapter_01.md',
                goal: 'Set foundations',
                targetWords: 1600,
                sections: [{ title: '1.1. Basics', bullets: ['Define A', 'Show B'] }],
              },
            ],
          },
        ],
        glossary: [{ term: 'Vector', symbol: 'v', definition: 'Element of vector space' }],
      }),
      '```',
    ].join('\n');

    const outline = parseGeneratedOutline(raw);
    expect(outline).not.toBeNull();
    expect(outline?.styleHint).toBe('Crisp and visual');
    expect(outline?.parts).toHaveLength(1);
    expect(outline?.parts[0].chapters[0].file).toBe('chapter_01.md');
    expect(outline?.glossary[0].term).toBe('Vector');
  });

  it('parses bare JSON with surrounding prose and rejects garbage', () => {
    const bare = 'Result: {"parts":[{"title":"P1","chapters":[{"title":"Ch1","sections":[]}]}]} Done.';
    const outline = parseGeneratedOutline(bare);
    expect(outline?.parts[0].chapters[0].file).toBe('chapter_01.md');
    expect(parseGeneratedOutline('no json here')).toBeNull();
    expect(parseGeneratedOutline('{"parts":[]}')).toBeNull();
  });
});

describe('mergeGeneratedOutline', () => {
  const existingParts: TocPart[] = [
    {
      label: 'Existing Part',
      chapters: [
        { id: 'chapter_01', label: 'Keep Me', file: 'chapter_01.md', sections: [] },
        { id: 'chapter_02', label: 'Empty Placeholder', file: 'chapter_02.md', sections: [] },
      ],
    },
  ];

  it('appends new chapters with unique filenames and deduplicates glossary terms', () => {
    const basePlan = emptyBookPlan();
    basePlan.glossary.push({ id: 'g0', term: 'Vector', definition: 'Original definition' });

    const generated = parseGeneratedOutline(
      JSON.stringify({
        styleHint: 'Friendly tone',
        parts: [
          {
            title: 'New Part',
            chapters: [
              {
                title: 'Generated Ch 1',
                file: 'chapter_01.md',
                goal: 'Goal A',
                targetWords: 1700,
                sections: [{ title: '1.1. One', bullets: ['b1'] }],
              },
            ],
          },
        ],
        glossary: [
          { term: 'vector', definition: 'Duplicate should be skipped' },
          { term: 'Matrix', symbol: 'A', definition: 'Linear map table' },
        ],
      })
    )!;

    const merged = mergeGeneratedOutline(
      existingParts,
      basePlan,
      generated,
      'append',
      new Set(['chapter_01.md'])
    );

    expect(merged.parts).toHaveLength(2);
    expect(merged.parts[0].chapters).toHaveLength(2);
    expect(merged.parts[1].chapters[0].file).toBe('chapter_01_2.md');
    expect(merged.addedChapters).toBe(1);
    expect(merged.addedTerms).toBe(1);
    expect(merged.plan.glossary).toHaveLength(2);
    expect(merged.plan.style.tone).toBe('Friendly tone');
  });

  it('replace-empty keeps existing files on disk and drops uncreated chapters', () => {
    const generated = parseGeneratedOutline(
      JSON.stringify({
        parts: [
          {
            title: 'Fresh Part',
            chapters: [{ title: 'Ch New', file: 'chapter_02.md', goal: 'Fresh', targetWords: 1200, sections: [] }],
          },
        ],
        glossary: [],
      })
    )!;

    const merged = mergeGeneratedOutline(
      existingParts,
      emptyBookPlan(),
      generated,
      'replace-empty',
      new Set(['chapter_01.md'])
    );

    expect(merged.parts[0].chapters.map((c) => c.file)).toEqual(['chapter_01.md']);
    expect(merged.parts[1].chapters.map((c) => c.file)).toEqual(['chapter_02.md']);
  });
});

describe('composeBookWritingContext', () => {
  it('respects layer toggles, prevSummariesLimit, and truncates within budget', () => {
    const plan = emptyBookPlan();
    plan.style.tone = 'Concise';
    plan.glossary.push({ id: 'g1', term: 'Epsilon', symbol: '\\varepsilon', definition: 'Small positive' });
    plan.entities.push({ id: 'e1', name: 'Bob', role: 'Reviewer', description: 'Checks proofs' });
    const toc: Toc = {
      title: 'Calculus',
      parts: [
        {
          label: 'Part I',
          chapters: [
            { id: 'c1', label: 'Ch 1', file: 'chapter_01.md', sections: [] },
            { id: 'c2', label: 'Ch 2', file: 'chapter_02.md', sections: [] },
            { id: 'c3', label: 'Ch 3', file: 'chapter_03.md', sections: [] },
          ],
        },
      ],
    };
    plan.chapters['chapter_01.md'] = {
      status: 'done',
      targetWords: 1000,
      goal: '',
      summary: 'Summary ONE',
      summaryUpdatedAt: 1,
      sections: [],
    };
    plan.chapters['chapter_02.md'] = {
      status: 'done',
      targetWords: 1000,
      goal: '',
      summary: 'Summary TWO',
      summaryUpdatedAt: 2,
      sections: [],
    };

    const res = composeBookWritingContext({
      language: 'en',
      meta: { ...emptyMeta(), title: 'Calculus' },
      toc,
      plan,
      currentChapterFile: 'chapter_03.md',
      currentChapterTitle: 'Ch 3',
      currentChapterText: 'Draft '.repeat(1200),
      prefs: {
        includeEntities: false,
        includeTocMap: false,
        prevSummariesLimit: 1,
      },
      maxContextChars: 2400,
    });

    expect(res.includedLayers).toContain('style');
    expect(res.includedLayers).toContain('glossary');
    expect(res.includedLayers).toContain('prevSummaries');
    expect(res.includedLayers).not.toContain('entities');
    expect(res.includedLayers).not.toContain('tocMap');
    expect(res.text).toContain('Summary TWO');
    expect(res.text).not.toContain('Summary ONE');
    expect(res.truncated).toBe(true);
    expect(res.approxTokens).toBeGreaterThan(0);
  });
});

describe('elaboration, summary parsing & stats', () => {
  it('parses chapter elaboration JSON', () => {
    const res = parseChapterElaboration(
      '{"goal":"Prove uniqueness","targetWords":1800,"sections":[{"title":"1.1. Claim","bullets":["State","Prove"]}]}'
    );
    expect(res?.goal).toBe('Prove uniqueness');
    expect(res?.sections[0].bullets).toEqual(['State', 'Prove']);
    expect(parseChapterElaboration('invalid')).toBeNull();
  });

  it('parses summary JSON and falls back to plain text', () => {
    const jsonRes = parseSummaryResponse(
      '{"summary":"Main result.","suggestedTerms":[{"term":"Supremum","symbol":"sup","definition":"Least upper bound"}]}'
    );
    expect(jsonRes.summary).toBe('Main result.');
    expect(jsonRes.suggestedTerms).toHaveLength(1);

    const plainRes = parseSummaryResponse('Just a plain summary.');
    expect(plainRes.summary).toBe('Just a plain summary.');
    expect(plainRes.suggestedTerms).toEqual([]);
  });

  it('counts words, reading minutes, and book plan stats', () => {
    const words = countDraftWords('# Title\n\nSome **bold** text with $x^2 + 1$ and ```js\nconst a = 1;\n```.');
    expect(words).toBe(6);
    expect(estimateReadingMinutes(0)).toBe(0);
    expect(estimateReadingMinutes(6)).toBe(1);
    expect(estimateReadingMinutes(540)).toBe(3);

    const plan = emptyBookPlan();
    plan.glossary.push({ id: 'g1', term: 'A', definition: 'B' });
    plan.chapters['c1.md'] = {
      status: 'done',
      targetWords: 1200,
      goal: '',
      summary: 'Done.',
      summaryUpdatedAt: 1,
      sections: [],
    };
    const toc: Toc = {
      title: 'Test',
      parts: [
        {
          label: 'P',
          chapters: [
            { id: 'c1', label: 'One', file: 'c1.md', sections: [] },
            { id: 'c2', label: 'Two', file: 'c2.md', sections: [] },
          ],
        },
      ],
    };
    const stats = computeBookPlanStats(toc, plan);
    expect(stats.totalChapters).toBe(2);
    expect(stats.byStatus.done).toBe(1);
    expect(stats.byStatus.idea).toBe(1);
    expect(stats.summariesCount).toBe(1);
    expect(stats.glossaryCount).toBe(1);
    expect(stats.totalTargetWords).toBe(1200);
  });
});
