import { html, TemplateResult } from 'lit';
import type { AiServerStatus } from '../../../domain/ai';
import './viewer-rewrite-diff';

export interface ViewerRewriteDiffStoryMeta {
  title: string;
  component: string;
  render: () => TemplateResult;
}

const READY_SERVER_STATUS: AiServerStatus = {
  checked: true,
  proxyAvailable: true,
  hasServerKey: true,
  defaultBaseUrl: 'https://api.openai.com/v1',
  defaultModel: 'gpt-4o-mini',
};

const UNCONFIGURED_STATUS: AiServerStatus = {
  checked: true,
  proxyAvailable: true,
  hasServerKey: false,
  defaultBaseUrl: '',
  defaultModel: '',
};

const ORIG_PROOF = `**Теорема (о единственности предела).** Пусть последовательность $x_n$ сходится к $a$ и к $b$. Тогда $a = b$.

*Доказательство.* Допустим $a \\neq b$. Возьмем $\\varepsilon = |a-b|/2$. Тогда для больших $n$ имеем $|x_n - a| < \\varepsilon$ и $|x_n - b| < \\varepsilon$, откуда $|a-b| <= |a - x_n| + |x_n - b| < 2\\varepsilon = |a-b|$, противоречие. ∎`;

const REVISED_PROOF = `**Теорема (о единственности предела).** Если последовательность $(x_n)$ имеет пределы $a \\in \\mathbb{R}$ и $b \\in \\mathbb{R}$, то $a = b$.

*Доказательство.* Предположим от противного, что $a \\neq b$, и положим $\\varepsilon = \\frac{|a - b|}{2} > 0$. По определению предела найдутся номера $N_1, N_2 \\in \\mathbb{N}$ такие, что $|x_n - a| < \\varepsilon$ при $n > N_1$ и $|x_n - b| < \\varepsilon$ при $n > N_2$. Выбирая $n > \\max(N_1, N_2)$, по неравенству треугольника получаем
$$|a - b| \\le |a - x_n| + |x_n - b| < 2\\varepsilon = |a - b|,$$
что невозможно. Следовательно, $a = b$. ∎`;

export const meta: ViewerRewriteDiffStoryMeta = {
  title: 'Viewer/RewriteDiff',
  component: 'viewer-rewrite-diff',
  render: () => UnifiedDiffReady(),
};

export const UnifiedDiffReady = (): TemplateResult => html`
  <div style="height: 540px; width: 640px;">
    <viewer-rewrite-diff
      .open="${true}"
      lang="ru"
      .documentTitle="${'Глава 1. Предел последовательности'}"
      .originalText="${ORIG_PROOF}"
      .initialProposedText="${REVISED_PROOF}"
      .initialReasoning="${'1. Проверим использование неравенства треугольника: необходимо явно выбрать единый индекс n > max(N1, N2).\n2. Исправим ASCII <= на \\le и оформим выносную формулу.'}"
      .startLine="${18}"
      .endLine="${20}"
      .serverStatus="${READY_SERVER_STATUS}"
      goal="rigor"
    ></viewer-rewrite-diff>
  </div>
`;

export const StreamingState = (): TemplateResult => html`
  <div style="height: 460px; width: 620px;">
    <viewer-rewrite-diff
      .open="${true}"
      lang="ru"
      .documentTitle="${'Глава 2. Непрерывность'}"
      .originalText="${'Функция $f$ непрерывна в точке $x_0$, если предел $f(x)$ при $x->x_0$ равен $f(x_0)$.'}"
      .mockStreaming="${true}"
      .initialReasoning="${'Проверяем область определения: точка x_0 должна принадлежать D(f), а предельная точка — уточнить формулировку на языке окрестностей.'}"
      .startLine="${42}"
      .endLine="${42}"
      .serverStatus="${READY_SERVER_STATUS}"
      goal="latex"
    ></viewer-rewrite-diff>
  </div>
`;

export const UnconfiguredState = (): TemplateResult => html`
  <div style="height: 460px; width: 600px;">
    <viewer-rewrite-diff
      .open="${true}"
      lang="en"
      .documentTitle="${'Chapter 1. Limits'}"
      .originalText="${'A sequence converges if it approaches a unique limit.'}"
      .startLine="${12}"
      .endLine="${12}"
      .serverStatus="${UNCONFIGURED_STATUS}"
      goal="polish"
    ></viewer-rewrite-diff>
  </div>
`;
