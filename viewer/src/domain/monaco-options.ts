// Advanced Monaco editor options for the app-code-editor: a single JSON-with-
// comments config the advanced user edits in the built-in editor (the options
// modal). The file is seeded with every option and a comment explaining it, so
// nothing has to be looked up externally. Only the whitelisted keys below are
// accepted; keys the app manages itself (theme, value, language, readOnly, the
// shadow-DOM widget layer options) are rejected, never merged.

export interface MonacoOptionDescriptor {
  // the key as it is written in the JSON file (dotted for nested options)
  key: string;
  type: 'boolean' | 'string' | 'integer' | 'number' | 'enum';
  // for enums: the accepted values
  values?: readonly string[];
  // bounds for integer/number
  min?: number;
  max?: number;
  default: unknown;
  ru: string;
  en: string;
}

export const MONACO_OPTION_DESCRIPTORS: readonly MonacoOptionDescriptor[] = [
  {
    key: 'unicodeHighlight.ambiguousCharacters',
    type: 'boolean',
    default: false,
    ru: 'Подсвечивать рамками символы, похожие на символы другого алфавита (латинская «a» и кириллическая «а»). Выключено — иначе рамками обрамляются обычные русские буквы.',
    en: 'Frame visually ambiguous characters from different alphabets (Latin "a" vs Cyrillic "а"). Off — otherwise ordinary Cyrillic letters get framed.',
  },
  {
    key: 'unicodeHighlight.nonBasicASCII',
    type: 'boolean',
    default: false,
    ru: 'Подсвечивать любые символы вне базовой латиницы (актуально для Markdown и русских текстов). Выключено.',
    en: 'Highlight any character outside basic Latin (relevant for Markdown and Russian text). Off.',
  },
  {
    key: 'unicodeHighlight.invisibleCharacters',
    type: 'boolean',
    default: true,
    ru: 'Подсвечивать невидимые символы (нулевые пробелы, BOM, управляющие символы).',
    en: 'Highlight invisible characters (zero-width spaces, BOM, control characters).',
  },
  {
    key: 'renderWhitespace',
    type: 'enum',
    values: ['none', 'all', 'boundary', 'trailing', 'selection', 'above'],
    default: 'selection',
    ru: 'Отображение пробелов: none — нет, all — все, boundary — на границах слов, trailing — в конце строк, selection — только в выделении, above — строки с пробелами в конце.',
    en: 'Whitespace rendering: none, all, boundary, trailing, selection only, or above lines with trailing whitespace.',
  },
  {
    key: 'cursorStyle',
    type: 'enum',
    values: ['line', 'block', 'underline', 'line-thin', 'block-outline', 'underline-thin'],
    default: 'line',
    ru: 'Стиль курсора: линия, блок, подчёркивание (и тонкие варианты).',
    en: 'Cursor style: line, block, underline (and thin variants).',
  },
  {
    key: 'renderLineHighlight',
    type: 'enum',
    values: ['none', 'gutter', 'line', 'all'],
    default: 'all',
    ru: 'Подсветка текущей строки: none, только в гаттере, вся строка или и гаттер, и строка.',
    en: 'Current-line highlight: none, gutter only, whole line, or gutter plus line.',
  },
  {
    key: 'scrollBeyondLastLine',
    type: 'boolean',
    default: false,
    ru: 'Разрешить прокрутку за последнюю строку (пустое место снизу).',
    en: 'Allow scrolling past the last line (empty space below).',
  },
  {
    key: 'stickyScroll.enabled',
    type: 'boolean',
    default: false,
    ru: '«Липкая» прокрутка: верхние строки блока (например, заголовок) закрепляются при прокрутке.',
    en: 'Sticky scrolling: top lines of a block (e.g. a heading) stay pinned while scrolling.',
  },
  {
    key: 'tabSize',
    type: 'integer',
    min: 1,
    max: 16,
    default: 4,
    ru: 'Ширина таба (в пробелах).',
    en: 'Tab width (in spaces).',
  },
  {
    key: 'insertSpaces',
    type: 'boolean',
    default: true,
    ru: 'Вставлять пробелы вместо таба при нажатии Tab.',
    en: 'Insert spaces instead of a tab when Tab is pressed.',
  },
  {
    key: 'fontFamily',
    type: 'string',
    default: "'JetBrains Mono', monospace",
    ru: 'Шрифт редактора (CSS-стек).',
    en: 'Editor font (a CSS font stack).',
  },
  {
    key: 'fontSize',
    type: 'integer',
    min: 8,
    max: 32,
    default: 14,
    ru: 'Размер шрифта редактора в пунктах.',
    en: 'Editor font size in points.',
  },
  {
    key: 'lineDecorationsWidth',
    type: 'number',
    min: 0,
    max: 200,
    default: 10,
    ru: 'Ширина области Decoration-иконок слева от текста.',
    en: 'Width of the decoration icon area left of the text.',
  },
  {
    key: 'bracketPairColorization.enabled',
    type: 'boolean',
    default: true,
    ru: 'Цвета парных скобок.',
    en: 'Colored bracket pairs.',
  },
];

// keys the app manages itself or that break the shadow-DOM widget layer; they
// are rejected explicitly even though the whitelist already excludes them
const FORBIDDEN_KEYS: readonly string[] = [
  'theme',
  'value',
  'model',
  'language',
  'readOnly',
  'overflowWidgetsDomNode',
  'fixedOverflowWidgets',
  'automaticLayout',
  'domNode',
  'lineNumbers',
  'wordWrap',
  'folding',
];

export interface MonacoOptionsSanitizeResult {
  options: Record<string, unknown>;
  errors: string[];
}

function checkValue(desc: MonacoOptionDescriptor, value: unknown, lang: 'ru' | 'en'): string | null {
  switch (desc.type) {
    case 'boolean':
      return typeof value === 'boolean' ? null : lang === 'ru' ? 'нужно true/false' : 'expected true/false';
    case 'string':
      return typeof value === 'string' && value.trim().length > 0 && value.length <= 200
        ? null
        : lang === 'ru'
          ? 'нужна непустая строка'
          : 'expected a non-empty string';
    case 'integer': {
      if (typeof value !== 'number' || !Number.isInteger(value)) {
        return lang === 'ru' ? 'нужно целое число' : 'expected an integer';
      }
      if (desc.min !== undefined && value < desc.min) return lang === 'ru' ? `минимум ${desc.min}` : `minimum ${desc.min}`;
      if (desc.max !== undefined && value > desc.max) return lang === 'ru' ? `максимум ${desc.max}` : `maximum ${desc.max}`;
      return null;
    }
    case 'number':
      if (typeof value !== 'number' || !Number.isFinite(value)) {
        return lang === 'ru' ? 'нужно число' : 'expected a number';
      }
      if (desc.min !== undefined && value < desc.min) return lang === 'ru' ? `минимум ${desc.min}` : `minimum ${desc.min}`;
      if (desc.max !== undefined && value > desc.max) return lang === 'ru' ? `максимум ${desc.max}` : `maximum ${desc.max}`;
      return null;
    case 'enum':
      return desc.values && desc.values.includes(String(value))
        ? null
        : lang === 'ru'
          ? `одно из: ${desc.values!.join(', ')}`
          : `one of: ${desc.values!.join(', ')}`;
  }
}

// keep only whitelisted keys with valid values; everything else is reported
export function sanitizeEditorOptions(raw: unknown, lang: 'ru' | 'en' = 'ru'): MonacoOptionsSanitizeResult {
  const options: Record<string, unknown> = {};
  const errors: string[] = [];
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return { options, errors: [lang === 'ru' ? 'Ожидается объект с опциями' : 'Expected an object of options'] };
  }
  const byKey = new Map(MONACO_OPTION_DESCRIPTORS.map((d) => [d.key, d]));
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (FORBIDDEN_KEYS.includes(key)) {
      errors.push(lang === 'ru' ? `Опция «${key}» управляется приложением и не настраивается` : `Option «${key}» is managed by the app`);
      continue;
    }
    const desc = byKey.get(key);
    if (!desc) {
      errors.push(lang === 'ru' ? `Неизвестная опция: «${key}»` : `Unknown option: «${key}»`);
      continue;
    }
    const problem = checkValue(desc, value, lang);
    if (problem) {
      errors.push(lang === 'ru' ? `Опция «${key}»: ${problem}` : `Option «${key}»: ${problem}`);
      continue;
    }
    options[key] = value;
  }
  return { options, errors };
}

// turn flat dotted keys into the nested object Monaco expects
export function expandDottedOptions(flat: Record<string, unknown>): Record<string, unknown> {
  const nested: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(flat)) {
    const parts = key.split('.');
    let cursor = nested;
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      if (typeof cursor[part] !== 'object' || cursor[part] === null) cursor[part] = {};
      cursor = cursor[part] as Record<string, unknown>;
    }
    cursor[parts[parts.length - 1]] = value;
  }
  return nested;
}

// strip // and /* */ comments outside strings so JSONC parses as JSON
export function stripJsonComments(text: string): string {
  let out = '';
  let i = 0;
  let inString = false;
  while (i < text.length) {
    const ch = text[i];
    if (inString) {
      out += ch;
      if (ch === '\\') {
        if (i + 1 < text.length) {
          out += text[i + 1];
          i += 2;
          continue;
        }
      } else if (ch === '"') {
        inString = false;
      }
      i++;
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      i++;
      continue;
    }
    if (ch === '/' && text[i + 1] === '/') {
      while (i < text.length && text[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && text[i + 1] === '*') {
      i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i++;
      i += 2;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

export function parseEditorOptionsText(text: string, lang: 'ru' | 'en' = 'ru'): MonacoOptionsSanitizeResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(stripJsonComments(text));
  } catch {
    return { options: {}, errors: [lang === 'ru' ? 'Не удалось разобрать JSON' : 'Failed to parse JSON'] };
  }
  return sanitizeEditorOptions(parsed, lang);
}

// the seeded file: every option with its default and an explaining comment
export function editorOptionsTemplate(lang: 'ru' | 'en' = 'ru'): string {
  const header =
    lang === 'ru'
      ? '// Опции Monaco для редактора Matan Viewer (JSON с комментариями).\n// Правка применяется кнопкой «Сохранить»; неизвестные ключи отклоняются.\n// Подсказки по опциям доступны прямо в редакторе (автодополнение и описание).'
      : '// Monaco editor options for Matan Viewer (JSON with comments).\n// Changes apply on «Save»; unknown keys are rejected.\n// Option hints live in the editor itself (autocomplete and hover docs).';
  const lines = MONACO_OPTION_DESCRIPTORS.map((d) => {
    const value = JSON.stringify(d.default);
    return `  // ${lang === 'ru' ? d.ru : d.en}\n  ${JSON.stringify(d.key)}: ${value}`;
  });
  return `${header}\n{\n${lines.join(',\n')}\n}\n`;
}

// a JSON schema for Monaco's diagnostics and completion inside the options
// modal: dotted keys with descriptions, unknown keys flagged
export function monacoOptionsSchema(lang: 'ru' | 'en' = 'ru') {
  const properties: Record<string, unknown> = {};
  for (const d of MONACO_OPTION_DESCRIPTORS) {
    const base =
      d.type === 'boolean'
        ? { type: 'boolean' }
        : d.type === 'integer'
          ? { type: 'integer', minimum: d.min, maximum: d.max }
          : d.type === 'number'
            ? { type: 'number', minimum: d.min, maximum: d.max }
            : d.type === 'enum'
              ? { type: 'string', enum: [...d.values!] }
              : { type: 'string' };
    properties[d.key] = { ...base, description: lang === 'ru' ? d.ru : d.en, default: d.default };
  }
  return {
    $schema: 'http://json-schema.org/draft-07/schema#',
    title: lang === 'ru' ? 'Опции Monaco' : 'Monaco options',
    type: 'object',
    properties,
    additionalProperties: false,
  };
}