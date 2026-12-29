// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/common/app-markdown/app-markdown';
import type { AppMarkdown } from '../../src/components/common/app-markdown/app-markdown';
import '../../src/components/common/inline-block-editor/inline-block-editor';
import type { InlineBlockEditor } from '../../src/components/common/inline-block-editor/inline-block-editor';
import { STORYBOOK_ENTRIES } from '../../src/components/viewer/viewer-storybook-modal/viewer-storybook-modal';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<inline-block-editor>', () => {
  it('applies edits on Ctrl+Enter and cancels on Escape', async () => {
    const el = document.createElement('inline-block-editor') as InlineBlockEditor;
    el.lang = 'ru';
    el.kind = 'paragraph';
    el.startLine = 3;
    el.endLine = 4;
    el.initialValue = 'Исходный текст';
    el.autofocus = false;

    let applied = '';
    let canceled = false;
    el.addEventListener('inline-block-apply', (e: Event) => {
      applied = (e as CustomEvent<{ value: string }>).detail.value;
    });
    el.addEventListener('inline-block-cancel', () => {
      canceled = true;
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const applyBtn = el.shadowRoot!.querySelector<HTMLElement>('app-button[variant="primary"]')!;
    expect(applyBtn.hasAttribute('disabled')).toBe(true);

    const ta = el.shadowRoot!.querySelector<HTMLTextAreaElement>('.ibe-textarea')!;
    ta.value = 'Новый текст';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;

    expect(applyBtn.hasAttribute('disabled')).toBe(false);
    expect(el.shadowRoot!.querySelector('.ibe-dirty-dot')).toBeTruthy();

    ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, bubbles: true }));
    expect(applied).toBe('Новый текст');

    ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(canceled).toBe(true);
  });

  it('shows conflict error message and switch confirmation bar', async () => {
    const el = document.createElement('inline-block-editor') as InlineBlockEditor;
    el.lang = 'ru';
    el.initialValue = 'abc';
    el.errorMessage = 'Конфликт строк';
    el.confirmSwitch = true;
    el.autofocus = false;

    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.ibe-status.is-error')?.textContent?.trim()).toBe(
      'Конфликт строк',
    );
    expect(el.shadowRoot!.querySelector('.ibe-confirm-bar')).toBeTruthy();
  });

  it('is registered in the Storybook catalog', () => {
    expect(STORYBOOK_ENTRIES.some((e) => e.id === 'inline-block-editor')).toBe(true);
  });
});

describe('<app-markdown> inline block editing', () => {
  it('hides inline edit buttons when editable is false', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = 'Обычный абзац.';
    md.editable = false;
    document.body.appendChild(md);
    await md.updateComplete;

    expect(md.shadowRoot!.querySelector('.inline-edit-btn')).toBeNull();
  });

  it('opens inline editor via hover button and emits inline-block-edit with updated source', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = '# Заголовок\n\nПервый абзац.\n\nВторой абзац.';
    md.editable = true;

    let editedNext = '';
    md.addEventListener('inline-block-edit', (e: Event) => {
      editedNext = (e as CustomEvent<{ nextContent: string }>).detail.nextContent;
    });

    document.body.appendChild(md);
    await md.updateComplete;

    const editBtns = md.shadowRoot!.querySelectorAll<HTMLButtonElement>('.inline-edit-btn');
    expect(editBtns.length).toBe(3);

    editBtns[1].click();
    await md.updateComplete;

    const editor = md.shadowRoot!.querySelector<InlineBlockEditor>('inline-block-editor')!;
    expect(editor).toBeTruthy();
    expect(editor.initialValue).toBe('Первый абзац.');

    await editor.updateComplete;
    const ta = editor.shadowRoot!.querySelector<HTMLTextAreaElement>('.ibe-textarea')!;
    ta.value = 'Обновлённый абзац.';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    await editor.updateComplete;

    ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, bubbles: true }));
    await md.updateComplete;

    expect(editedNext).toBe('# Заголовок\n\nОбновлённый абзац.\n\nВторой абзац.');
    expect(md.shadowRoot!.querySelector('inline-block-editor')).toBeNull();
  });

  it('edits an entire callout (statement + list) as a single unit with no duplicate inner edit buttons', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = [
      '**Определение 1.1.** Свойство выполнено, если:',
      '- условие A,',
      '- условие B.',
      '',
      'Текст после.',
    ].join('\n');
    md.editable = true;
    document.body.appendChild(md);
    await md.updateComplete;

    const callout = md.shadowRoot!.querySelector<HTMLElement>('.prose-callout')!;
    expect(callout).toBeTruthy();
    // Only the outer callout button should exist inside the callout box
    expect(callout.querySelectorAll('.inline-edit-btn').length).toBe(1);

    callout.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    await md.updateComplete;

    const editor = md.shadowRoot!.querySelector<InlineBlockEditor>('inline-block-editor')!;
    expect(editor).toBeTruthy();
    expect(editor.kind).toBe('callout');
    expect(editor.startLine).toBe(1);
    expect(editor.endLine).toBe(3);
    expect(editor.initialValue).toContain('- условие B.');
  });

  it('ignores double-click on links inside editable blocks', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = 'Смотрите [документацию](https://example.com) для подробностей.';
    md.editable = true;
    document.body.appendChild(md);
    await md.updateComplete;

    const link = md.shadowRoot!.querySelector<HTMLAnchorElement>('a')!;
    expect(link).toBeTruthy();
    link.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    await md.updateComplete;

    expect(md.shadowRoot!.querySelector('inline-block-editor')).toBeNull();
  });

  it('edits plain fenced code blocks on double-click with full fences and ignores copy button double-click', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = '```js\nconst x = 1;\n```';
    md.editable = true;

    let editedNext = '';
    md.addEventListener('inline-block-edit', (e: Event) => {
      editedNext = (e as CustomEvent<{ nextContent: string }>).detail.nextContent;
    });

    document.body.appendChild(md);
    await md.updateComplete;

    // Double-clicking the copy button in the code header must not open the inline editor
    const copyBtn = md.shadowRoot!.querySelector<HTMLElement>('.code-block-head app-button')!;
    expect(copyBtn).toBeTruthy();
    copyBtn.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    await md.updateComplete;
    expect(md.shadowRoot!.querySelector('inline-block-editor')).toBeNull();

    // Double-clicking the code body opens the inline editor with full fenced block
    const pre = md.shadowRoot!.querySelector<HTMLElement>('.code-block-pre')!;
    pre.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    await md.updateComplete;

    const editor = md.shadowRoot!.querySelector<InlineBlockEditor>('inline-block-editor')!;
    expect(editor).toBeTruthy();
    expect(editor.kind).toBe('code');
    expect(editor.initialValue).toBe('```js\nconst x = 1;\n```');

    await editor.updateComplete;
    const ta = editor.shadowRoot!.querySelector<HTMLTextAreaElement>('.ibe-textarea')!;
    ta.value = '~~~ts\nconst x: number = 42;\n~~~';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    await editor.updateComplete;
    ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, bubbles: true }));
    await md.updateComplete;

    expect(editedNext).toBe('~~~ts\nconst x: number = 42;\n~~~');
  });

  it('supports hover edit button for mermaid and plot blocks while keeping canvas dblclick excluded', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = [
      '```mermaid',
      'graph LR',
      '  A --> B',
      '```',
      '',
      '```plot',
      'f(x) = x^2',
      '```',
    ].join('\n');
    md.editable = true;
    document.body.appendChild(md);
    await md.updateComplete;

    const mermaidWrap = md.shadowRoot!.querySelector<HTMLElement>('.mermaid-block-wrap')!;
    const plotWrap = md.shadowRoot!.querySelector<HTMLElement>('.plot-block-wrap')!;
    expect(mermaidWrap).toBeTruthy();
    expect(plotWrap).toBeTruthy();
    const plotEl = plotWrap.querySelector('app-plot') as (HTMLElement & { updateComplete?: Promise<boolean> }) | null;
    if (plotEl?.updateComplete) await plotEl.updateComplete;

    // Canvas double-click must not open the inline editor
    mermaidWrap.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    plotWrap.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    await md.updateComplete;
    expect(md.shadowRoot!.querySelector('inline-block-editor')).toBeNull();

    // Hover edit buttons must exist for both blocks
    const editBtns = md.shadowRoot!.querySelectorAll<HTMLButtonElement>('.inline-edit-btn');
    expect(editBtns.length).toBe(2);

    editBtns[0].click();
    await md.updateComplete;
    const editor = md.shadowRoot!.querySelector<InlineBlockEditor>('inline-block-editor')!;
    expect(editor).toBeTruthy();
    expect(editor.kind).toBe('code');
    expect(editor.initialValue).toContain('```mermaid');
  });

  it('keeps ```latex fences on the formula builder without an inline code edit button', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = '```latex\nE = mc^2\n```';
    md.editable = true;
    document.body.appendChild(md);
    await md.updateComplete;

    expect(md.shadowRoot!.querySelector('.inline-edit-btn')).toBeNull();
    expect(md.shadowRoot!.querySelector('.math-edit-btn')).toBeTruthy();
  });

  it('opens long, tilde, and indented code blocks with their complete raw source', async () => {
    const sources = [
      ['````js', 'const x = 1;', '````'].join('\n'),
      ['~~~py', 'print(1)', '~~~'].join('\n'),
      ['    indented();', '    indented2();'].join('\n'),
    ];

    for (const source of sources) {
      const md = document.createElement('app-markdown') as AppMarkdown;
      md.content = source;
      md.editable = true;
      document.body.appendChild(md);
      await md.updateComplete;

      const pre = md.shadowRoot!.querySelector<HTMLElement>('.code-block-pre')!;
      pre.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
      await md.updateComplete;

      const editor = md.shadowRoot!.querySelector<InlineBlockEditor>('inline-block-editor')!;
      expect(editor).toBeTruthy();
      expect(editor.kind).toBe('code');
      expect(editor.initialValue).toBe(source);
      md.remove();
    }
  });

  it('supports mmd and graph aliases in the inline editor', async () => {
    const cases = [
      {
        source: ['```mmd', 'graph LR', '  A --> B', '```'].join('\n'),
        wrap: '.mermaid-block-wrap',
      },
      {
        source: ['```graph', 'f(x) = x^2', '```'].join('\n'),
        wrap: '.plot-block-wrap',
      },
    ];

    for (const { source, wrap } of cases) {
      const md = document.createElement('app-markdown') as AppMarkdown;
      md.content = source;
      md.editable = true;
      document.body.appendChild(md);
      await md.updateComplete;

      expect(md.shadowRoot!.querySelector(wrap)).toBeTruthy();
      const editBtn = md.shadowRoot!.querySelector<HTMLButtonElement>('.inline-edit-btn')!;
      expect(editBtn).toBeTruthy();
      editBtn.click();
      await md.updateComplete;

      const editor = md.shadowRoot!.querySelector<InlineBlockEditor>('inline-block-editor')!;
      expect(editor).toBeTruthy();
      expect(editor.kind).toBe('code');
      expect(editor.initialValue).toBe(source);
      md.remove();
    }
  });

  it('hides edit buttons for code, mermaid, and plot in read-only mode', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = [
      '```js',
      'const x = 1;',
      '```',
      '',
      '```mermaid',
      'graph LR',
      '  A --> B',
      '```',
      '',
      '```plot',
      'f(x) = x^2',
      '```',
    ].join('\n');
    md.editable = false;
    document.body.appendChild(md);
    await md.updateComplete;

    expect(md.shadowRoot!.querySelectorAll('.inline-edit-btn')).toHaveLength(0);
  });

  it('keeps the code editor open with a conflict error after an external source change', async () => {
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = '```js\nconst x = 1;\n```';
    md.editable = true;
    document.body.appendChild(md);
    await md.updateComplete;

    const editBtn = md.shadowRoot!.querySelector<HTMLButtonElement>('.inline-edit-btn')!;
    editBtn.click();
    await md.updateComplete;

    const editor = md.shadowRoot!.querySelector<InlineBlockEditor>('inline-block-editor')!;
    await editor.updateComplete;
    const ta = editor.shadowRoot!.querySelector<HTMLTextAreaElement>('.ibe-textarea')!;
    ta.value = '```js\nconst x = 2;\n```';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    await editor.updateComplete;

    md.content = '```js\nconst x = 3;\n```';
    await md.updateComplete;
    const activeEditor = md.shadowRoot!.querySelector<InlineBlockEditor>('inline-block-editor')!;
    expect(activeEditor).toBeTruthy();
    await activeEditor.updateComplete;

    expect(activeEditor.shadowRoot!.querySelector('.ibe-status.is-error')).toBeTruthy();
  });

  it('does not jump scrollTop when typing or navigating inside <inline-block-editor> on a virtualized zoomed document', async () => {
    const scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    Object.defineProperty(scroller, 'clientHeight', { value: 600, configurable: true });
    Object.defineProperty(scroller, 'scrollHeight', { value: 20000, configurable: true });
    let scrollTopVal = 4000;
    Object.defineProperty(scroller, 'scrollTop', {
      get: () => scrollTopVal,
      set: (v: number) => { scrollTopVal = v; },
      configurable: true,
    });

    const parts: string[] = [];
    for (let i = 1; i <= 380; i++) {
      parts.push(`Абзац ${i}. Текст для проверки стабильной прокрутки при инлайн-редактировании.`);
    }
    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = parts.join('\n\n');
    md.editable = true;
    md.annotatable = true;
    md.scale = 1.25;
    scroller.appendChild(md);
    document.body.appendChild(scroller);
    await md.updateComplete;

    // Simulate a mounted chunk above the viewport whose measured height differs from estimate
    const chunks = md.shadowRoot!.querySelectorAll<HTMLElement>('.prose-chunk[data-chunk]');
    expect(chunks.length).toBeGreaterThan(2);
    chunks[0].getBoundingClientRect = () =>
      ({ top: -1500, bottom: -300, left: 0, right: 600, width: 600, height: 1200, x: 0, y: -1500, toJSON: () => ({}) }) as DOMRect;
    Object.defineProperty(chunks[0], 'offsetHeight', { value: 960, configurable: true });
    md.getBoundingClientRect = () =>
      ({ top: -scrollTopVal, bottom: 16000, left: 0, right: 600, width: 600, height: 20000, x: 0, y: -scrollTopVal, toJSON: () => ({}) }) as DOMRect;

    const editBtns = md.shadowRoot!.querySelectorAll<HTMLButtonElement>('.inline-edit-btn');
    const targetBtn = editBtns[Math.min(5, editBtns.length - 1)];
    targetBtn.click();
    await md.updateComplete;

    const editor = md.shadowRoot!.querySelector<InlineBlockEditor>('inline-block-editor')!;
    expect(editor).toBeTruthy();
    await editor.updateComplete;

    // Scroll must stay exactly where it was when opening, typing the first char, and navigating
    expect(scrollTopVal).toBe(4000);

    const ta = editor.shadowRoot!.querySelector<HTMLTextAreaElement>('.ibe-textarea')!;
    let mdUpdatesAfterInput = 0;
    const mdSpy = md as unknown as { performUpdate: () => void };
    const origUpdate = mdSpy.performUpdate.bind(md);
    mdSpy.performUpdate = () => {
      mdUpdatesAfterInput += 1;
      origUpdate();
    };

    ta.value = `${ta.value} X`;
    ta.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    ta.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowLeft', bubbles: true, composed: true }));
    await editor.updateComplete;
    await md.updateComplete;

    expect(mdUpdatesAfterInput).toBe(0);
    expect(scrollTopVal).toBe(4000);
    expect(md.hasDirtyInlineEdit()).toBe(true);
  });
});
