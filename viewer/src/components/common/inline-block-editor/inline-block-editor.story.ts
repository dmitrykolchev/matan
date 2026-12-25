import { html } from 'lit';
import './inline-block-editor';

export default {
  title: 'Common/InlineBlockEditor',
  component: 'inline-block-editor',
};

const SAMPLE_CALLOUT = `**Определение 1.1 (Предел последовательности).** Число $a \\in \\mathbb{R}$ называется пределом последовательности $(x_n)$, если:
- для любого $\\varepsilon > 0$ существует номер $N \\in \\mathbb{N}$,
- для всех $n > N$ выполняется $|x_n - a| < \\varepsilon$.`;

export const Paragraph = () => html`
  <inline-block-editor
    lang="ru"
    kind="paragraph"
    .startLine="${12}"
    .endLine="${13}"
    .initialValue="${'Пусть $(x_n)$ — сходящаяся последовательность действительных чисел.'}"
    .autofocus="${false}"
  ></inline-block-editor>
`;

export const Callout = () => html`
  <inline-block-editor
    lang="ru"
    kind="callout"
    .startLine="${24}"
    .endLine="${26}"
    .initialValue="${SAMPLE_CALLOUT}"
    .autofocus="${false}"
  ></inline-block-editor>
`;

export const ConflictError = () => html`
  <inline-block-editor
    lang="ru"
    kind="quote"
    .startLine="${40}"
    .endLine="${42}"
    .initialValue="${'> Замечание. Данный блок был изменён в соседней панели.'}"
    .errorMessage="${'Исходный текст блока изменился — закройте и откройте редактор заново.'}"
    .autofocus="${false}"
  ></inline-block-editor>
`;

export const ConfirmSwitch = () => html`
  <inline-block-editor
    lang="ru"
    kind="list"
    .startLine="${55}"
    .endLine="${58}"
    .initialValue="${'- Первый пункт\n- Второй пункт\n- Третий пункт'}"
    .confirmSwitch="${true}"
    .autofocus="${false}"
  ></inline-block-editor>
`;

export const CodeBlock = () => html`
  <inline-block-editor
    lang="ru"
    kind="code"
    .startLine="${68}"
    .endLine="${72}"
    .initialValue="${'```ts\nfunction greet(name: string) {\n  return `Hello, ${name}!`;\n}\n```'}"
    .autofocus="${false}"
  ></inline-block-editor>
`;
