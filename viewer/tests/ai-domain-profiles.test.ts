// @vitest-environment happy-dom
import { describe, expect, it, beforeEach } from 'vitest';
import {
  CHAPTER_SUMMARY_JSON_SCHEMA,
  DEFAULT_DOMAIN_PROFILE_ID,
  applyPromptPlaceholders,
  buildActionPromptFromProfile,
  cloneDomainProfileAsCustom,
  createBlankCustomDomainProfile,
  getBuiltInDomainProfile,
  getBuiltInDomainProfiles,
  getEnabledRewriteGoals,
  getVisibleQuickActions,
  moveItemInArray,
  normalizeDomainProfile,
  normalizeDomainProfilesState,
  resolveActiveDomainProfile,
  validateDomainProfile,
} from '../src/domain/ai-domain-profiles';
import {
  buildAiQuickActionPrompt,
  buildAiSystemPrompt,
  buildRewriteDiffSystemPrompt,
} from '../src/domain/ai';
import {
  buildChapterSummaryPrompts,
  buildFullChapterDraftPrompts,
  buildSectionDraftPrompts,
} from '../src/domain/book-plan';
import { store } from '../src/state/store';

describe('ai-domain-profiles', () => {
  beforeEach(() => {
    store.resetAiDomainProfiles();
    store.setLanguage('ru');
  });

  it('provides four built-in presets in both RU and EN with unique IDs and actions', () => {
    const ru = getBuiltInDomainProfiles('ru');
    const en = getBuiltInDomainProfiles('en');
    expect(ru.map((p) => p.id)).toEqual(['math', 'physics', 'chemistry', 'it']);
    expect(en.map((p) => p.id)).toEqual(['math', 'physics', 'chemistry', 'it']);

    for (const preset of [...ru, ...en]) {
      expect(preset.builtIn).toBe(true);
      expect(preset.quickActions.length).toBeGreaterThanOrEqual(8);
      expect(preset.rewriteGoals.length).toBeGreaterThanOrEqual(4);
      expect(preset.systemPrompts.readerWithDoc.length).toBeGreaterThan(20);
      expect(preset.systemPrompts.editorWithDoc.length).toBeGreaterThan(20);
      expect(preset.writingPrompts.sectionRole.length).toBeGreaterThan(20);
      expect(preset.writingPrompts.chapterRole.length).toBeGreaterThan(20);
      expect(preset.writingPrompts.summaryGuidance.length).toBeGreaterThan(20);
    }
  });

  it('normalizes invalid state safely and prevents overriding built-in preset IDs', () => {
    expect(normalizeDomainProfile({ id: 'math', name: 'Hack' })).toBeNull();
    expect(normalizeDomainProfile({ id: 'chemistry', name: 'Hack' })).toBeNull();
    expect(normalizeDomainProfilesState({ activeId: 'missing', customProfiles: [] })).toEqual({
      activeId: DEFAULT_DOMAIN_PROFILE_ID,
      customProfiles: [],
    });

    const normalized = normalizeDomainProfile({
      id: 'custom-1',
      name: 'Bioinformatics',
      icon: 'unknown-icon',
      quickActions: [
        { id: 'a1', label: 'BLAST', promptTemplate: 'Run {target}', placement: 'invalid' },
        { id: 'a1', label: 'Duplicate ID should skip', promptTemplate: 'x' },
      ],
      rewriteGoals: [{ id: 'g1', label: 'Clarity', instruction: 'Clarify.' }],
    });
    expect(normalized).not.toBeNull();
    expect(normalized?.builtIn).toBe(false);
    expect(normalized?.icon).toBe('custom');
    expect(normalized?.quickActions).toHaveLength(1);
    expect(normalized?.quickActions[0].placement).toBe('analyze');
  });

  it('expands placeholders and respects tab placement and enable flags', () => {
    const out = applyPromptPlaceholders('Doc "{documentTitle}" ({language}): {target} / {scope}', {
      documentTitle: 'Lab 1',
      language: 'en',
      target: 'selected excerpt',
      scope: 'selection',
    });
    expect(out).toBe('Doc "Lab 1" (English): selected excerpt / selection');

    const chem = getBuiltInDomainProfile('chemistry', 'ru');
    const custom = cloneDomainProfileAsCustom(chem, { name: 'Organic Chem' });
    custom.quickActions[0].enabled = false;
    const analyzeVisible = getVisibleQuickActions(custom, 'analyze');
    expect(analyzeVisible.some((a) => a.id === custom.quickActions[0].id)).toBe(false);
    expect(analyzeVisible.some((a) => a.placement === 'both')).toBe(true);

    const writeVisible = getVisibleQuickActions(custom, 'write');
    expect(writeVisible.some((a) => a.placement === 'write' || a.placement === 'both')).toBe(true);

    const prompt = buildActionPromptFromProfile(custom.quickActions[1], {
      language: 'ru',
      scope: 'selection',
    });
    expect(prompt).toContain('выделенного фрагмента');
  });

  it('reorders items cleanly without mutating the source array', () => {
    const src = ['a', 'b', 'c'];
    expect(moveItemInArray(src, 0, -1)).toEqual(['a', 'b', 'c']);
    expect(moveItemInArray(src, 2, 1)).toEqual(['a', 'b', 'c']);
    expect(moveItemInArray(src, 1, -1)).toEqual(['b', 'a', 'c']);
    expect(moveItemInArray(src, 1, 1)).toEqual(['a', 'c', 'b']);
    expect(src).toEqual(['a', 'b', 'c']);
  });

  it('validates empty profile names, action labels, prompts, and rewrite goals', () => {
    const blank = createBlankCustomDomainProfile('ru', '');
    expect(blank.name.length).toBeGreaterThan(0);
    blank.name = '   ';
    expect(validateDomainProfile(blank, 'ru').valid).toBe(false);

    const good = createBlankCustomDomainProfile('en', 'Legal');
    expect(validateDomainProfile(good, 'en').valid).toBe(true);

    good.quickActions[0].label = '  ';
    expect(validateDomainProfile(good, 'en').valid).toBe(false);

    good.quickActions[0].label = 'Check';
    good.quickActions[0].promptTemplate = '';
    expect(validateDomainProfile(good, 'en').valid).toBe(false);

    good.quickActions[0].promptTemplate = 'Check {target}';
    good.rewriteGoals[0].instruction = '   ';
    expect(validateDomainProfile(good, 'en').valid).toBe(false);
  });

  it('adapts chat, quick action, rewrite diff, and Writing Studio prompts while keeping JSON schema', () => {
    const itPreset = getBuiltInDomainProfile('it', 'en');
    const sys = buildAiSystemPrompt({
      language: 'en',
      scope: 'document',
      contextText: 'function sort() {}',
      maxContextChars: 4000,
      editing: true,
      domainProfile: itPreset,
    });
    expect(sys).toContain('mermaid');
    expect(sys).toContain('software');

    const actionPrompt = buildAiQuickActionPrompt('verify', {
      language: 'en',
      scope: 'selection',
      domainProfile: itPreset,
    });
    expect(actionPrompt).toContain('race conditions');

    const rewriteSys = buildRewriteDiffSystemPrompt({
      language: 'en',
      goal: 'rigor',
      maxContextChars: 4000,
      domainProfile: itPreset,
    });
    expect(rewriteSys).toContain('security risks');

    // Translate mode remains preserved even under IT profile.
    const translateSys = buildRewriteDiffSystemPrompt({
      language: 'en',
      goal: 'polish',
      maxContextChars: 4000,
      translateTo: 'ru',
      domainProfile: itPreset,
    });
    expect(translateSys).toContain('Русский');

    const chem = getBuiltInDomainProfile('chemistry', 'ru');
    const secPrompts = buildSectionDraftPrompts({
      language: 'ru',
      context: { text: '', approxTokens: 0, truncated: false, includedLayers: [] },
      sectionTitle: 'Эстерификация',
      bullets: ['условия'],
      blockKind: 'proof',
      length: 'short',
      extraNotes: '',
      domainProfile: chem,
    });
    expect(secPrompts.system).toContain('smiles');
    expect(secPrompts.user).toContain('механизма реакции');

    const chapPrompts = buildFullChapterDraftPrompts({
      language: 'ru',
      context: { text: '', approxTokens: 0, truncated: false, includedLayers: [] },
      chapterTitle: 'Алкены',
      goal: '',
      targetWords: 1200,
      sections: [],
      extraNotes: '',
      domainProfile: chem,
    });
    expect(chapPrompts.system).toContain('химии');

    const custom = cloneDomainProfileAsCustom(chem, { name: 'Custom Chem' });
    custom.writingPrompts.summaryGuidance = 'Only write a strict lab summary.';
    const summaryPrompts = buildChapterSummaryPrompts({
      language: 'en',
      chapterTitle: 'Acids',
      chapterText: 'HCl reacts with NaOH.',
      existingGlossary: [],
      maxContextChars: 4000,
      domainProfile: custom,
    });
    expect(summaryPrompts.system).toContain('Only write a strict lab summary.');
    expect(summaryPrompts.system).toContain(CHAPTER_SUMMARY_JSON_SCHEMA);
  });

  it('persists CRUD operations in store and falls back to math when active custom profile is deleted', () => {
    const dup = store.duplicateAiDomainProfile('physics', 'Квантовая физика');
    store.setActiveAiDomainProfile(dup.id);
    expect(store.getActiveAiDomainProfile('ru').name).toBe('Квантовая физика');

    dup.rewriteGoals = dup.rewriteGoals.filter((_, i) => i === 0);
    store.upsertCustomAiDomainProfile(dup);
    const loaded = resolveActiveDomainProfile(store.getAiDomainProfilesState(), 'ru');
    expect(getEnabledRewriteGoals(loaded)).toHaveLength(1);

    store.deleteCustomAiDomainProfile(dup.id);
    expect(store.getActiveAiDomainProfile('ru').id).toBe('math');
  });
});
