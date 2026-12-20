import { describe, it, expect } from 'vitest';
import {
  buildBlockStyleCssVars,
  compileMarkdownBlocks,
  createCustomBlockRule,
  defaultMarkdownBlocksConfig,
  normalizeMarkdownBlocksConfig,
} from '../src/domain/markdown-blocks';

describe('markdown-blocks default callout parity', () => {
  const compiled = compileMarkdownBlocks();

  it('matches definitions with and without numbers', () => {
    const withNum = compiled.matchCallout('**Определение 1.2 (предел).** Текст');
    expect(withNum?.calloutClass).toBe('is-definition');
    expect(withNum?.ownRefKey).toBe('def:1.2');
    expect(withNum?.exerciseNum).toBeNull();

    const enNoNum = compiled.matchCallout('**Definition.** Something.');
    expect(enNoNum?.calloutClass).toBe('is-definition');
    expect(enNoNum?.ownRefKey).toBeNull();
  });

  it('matches theorem-family statements and ref prefixes', () => {
    expect(compiled.matchCallout('**Теорема 2.1.** ...')?.ownRefKey).toBe('thm:2.1');
    expect(compiled.matchCallout('**Лемма 3.4.** ...')?.ownRefKey).toBe('lem:3.4');
    expect(compiled.matchCallout('**Следствие 1.1.** ...')?.ownRefKey).toBe('cor:1.1');
    expect(compiled.matchCallout('**Утверждение A.2.** ...')?.ownRefKey).toBe('prop:A.2');

    const axiom = compiled.matchCallout('**Аксиома 1.1.** ...');
    expect(axiom?.calloutClass).toBe('is-theorem');
    expect(axiom?.ownRefKey).toBeNull();
  });

  it('matches examples and problems', () => {
    const ex = compiled.matchCallout('**Пример 1.1.** Вычислите.');
    expect(ex?.calloutClass).toBe('is-example');
    expect(ex?.ownRefKey).toBe('ex:1.1');

    const prob = compiled.matchCallout('**Задача 2.3.** Докажите.');
    expect(prob?.calloutClass).toBe('is-example');
    expect(prob?.ownRefKey).toBe('prob:2.3');
  });

  it('requires number for exercises and sets exerciseNum', () => {
    const exr = compiled.matchCallout('**Упр. 1.3.** Решите.');
    expect(exr?.calloutClass).toBe('is-exercise');
    expect(exr?.ownRefKey).toBe('exr:1.3');
    expect(exr?.exerciseNum).toBe('1.3');

    const exrEn = compiled.matchCallout('**Exercise 4.2.** Solve.');
    expect(exrEn?.ownRefKey).toBe('exr:4.2');
    expect(exrEn?.exerciseNum).toBe('4.2');

    expect(compiled.matchCallout('**Упр.** Без номера')).toBeNull();
  });

  it('enforces word boundaries so prefixes do not false-match', () => {
    expect(compiled.matchCallout('**Примерно.** Не пример.')).toBeNull();
    expect(compiled.matchCallout('**Определения.** Множественное число.')).toBeNull();
  });
});

describe('markdown-blocks default quote parity', () => {
  const compiled = compileMarkdownBlocks();

  it('matches warning, history, and remark quotes', () => {
    expect(compiled.matchQuote('**Типичная ошибка.** Нельзя делить на 0.')?.quoteClass).toBe('is-warning');
    expect(compiled.matchQuote('**Осторожно.** Проверяйте знак.')?.quoteClass).toBe('is-warning');
    expect(compiled.matchQuote('**Историческая справка.** Коши и Вейерштрасс.')?.quoteClass).toBe('is-history');
    expect(compiled.matchQuote('**Historical note.** Gauss.')?.quoteClass).toBe('is-history');

    const rem = compiled.matchQuote('**Замечание 1.2.** Важно.');
    expect(rem?.quoteClass).toBe('is-remark');
    expect(rem?.skipRefKey).toBe('rem:1.2');

    const remEn = compiled.matchQuote('**Remark 2.4.** Important.');
    expect(remEn?.quoteClass).toBe('is-remark');
    expect(remEn?.skipRefKey).toBe('rem:2.4');

    expect(compiled.matchQuote('**Зачем это нужно.** Мотивация.')?.quoteClass).toBe('is-remark');
    expect(compiled.matchQuote('**Геометрический смысл.** Касательная.')?.quoteClass).toBe('is-remark');
    expect(compiled.matchQuote('**Физический смысл.** Скорость.')?.quoteClass).toBe('is-remark');
    expect(compiled.matchQuote('**Интуиция.** Простой образ.')?.quoteClass).toBe('is-remark');
  });

  it('returns null for plain block quotes', () => {
    expect(compiled.matchQuote('Обычная цитата без жирного заголовка.')).toBeNull();
    expect(compiled.matchQuote('**Цитата дня.** Что-то ещё.')).toBeNull();
  });
});

describe('markdown-blocks customization, ordering, and sanitization', () => {
  it('supports custom rules, priority order, and disabled rules', () => {
    const cfg = defaultMarkdownBlocksConfig();
    const custom = createCustomBlockRule('callout', cfg.callouts.map((r) => r.id));
    custom.label = 'Алгоритм';
    custom.defaultRefPrefix = 'alg';
    custom.keywords = [{ keyword: 'Алгоритм' }, { keyword: 'Пример', refPrefix: 'alg' }];
    // Put custom rule first so it wins over built-in "Пример"
    cfg.callouts.unshift(custom);
    // Disable definition rule
    const defRule = cfg.callouts.find((r) => r.id === 'definition');
    if (defRule) defRule.enabled = false;

    const compiled = compileMarkdownBlocks(cfg);
    const algMatch = compiled.matchCallout('**Пример 1.2.** Шаг 1.');
    expect(algMatch?.rule.id).toBe(custom.id);
    expect(algMatch?.calloutClass).toBe(`is-custom-${custom.id}`);
    expect(algMatch?.ownRefKey).toBe('alg:1.2');

    expect(compiled.matchCallout('**Определение 1.1.** Скрыто.')).toBeNull();
  });

  it('normalizes out-of-range style values and invalid colors/prefixes', () => {
    const normalized = normalizeMarkdownBlocksConfig({
      callouts: [
        {
          id: 'bad id!',
          label: 'Test',
          defaultRefPrefix: 'bad prefix!',
          keywords: [
            { keyword: 'Alpha', refPrefix: 'ok_1' },
            { keyword: 'alpha', refPrefix: 'dup' },
            { keyword: '   ' },
          ],
          style: {
            colorSource: 'invalid',
            customColor: 'not-a-hex',
            bgOpacity: 99,
            leftBorderWidth: -5,
            borderWidth: 10,
            borderOpacity: 500,
            borderColorMode: 'other',
            borderRadiusLeft: -2,
            borderRadiusRight: 40,
          },
        },
      ],
      quotes: [],
    });

    const rule = normalized.callouts[0];
    expect(rule.id).toBe('badid');
    expect(rule.defaultRefPrefix).toBeUndefined();
    expect(rule.keywords).toEqual([{ keyword: 'Alpha', refPrefix: 'ok_1' }]);
    expect(rule.style).toEqual({
      colorSource: 'custom',
      customColor: '#6366f1',
      bgOpacity: 35,
      leftBorderWidth: 0,
      borderWidth: 3,
      borderOpacity: 100,
      borderColorMode: 'subtle',
      borderRadiusLeft: 0,
      borderRadiusRight: 16,
    });
  });

  it('builds safe CSS custom properties for callouts and quotes', () => {
    const cfg = defaultMarkdownBlocksConfig();
    const vars = buildBlockStyleCssVars(cfg.callouts[1].style, 'callout');
    expect(vars).toContain('--mb-color:#0ea5e9');
    expect(vars).toContain('--mb-left-w:3px');
    expect(vars).toContain('--mb-border-w:1px');
    expect(vars).toContain('--mb-radius:0px 8px 8px 0px');

    const quoteVars = buildBlockStyleCssVars(cfg.quotes[0].style, 'quote');
    expect(quoteVars).toContain('--mb-color:#f59e0b');
    expect(quoteVars).toContain('--mb-radius:8px 8px 8px 8px');
  });
});
