import type { SupportedLang } from '../../../types';

export type LatexPaletteTabId =
  | 'templates'
  | 'structures'
  | 'calculus'
  | 'matrices'
  | 'greek'
  | 'relations'
  | 'arrows';

export interface LatexSymbolItem {
  /** LaTeX snippet inserted into the editor. Optional `$0` marks cursor position; `$sel` wraps selection. */
  snippet: string;
  /** LaTeX rendered on the palette button via KaTeX. */
  preview: string;
  /** Bilingual display name / tooltip. */
  ru: string;
  en: string;
  /** Extra search terms. */
  keywords?: string;
}

export interface LatexSymbolGroup {
  id: string;
  ru: string;
  en: string;
  items: LatexSymbolItem[];
}

export interface LatexTemplateItem {
  id: string;
  category: 'calculus' | 'algebra' | 'matrices' | 'logic' | 'stats';
  ru: string;
  en: string;
  latex: string;
  /** Shorter formula rendered on the card; defaults to `latex` when absent. */
  preview?: string;
  keywords?: string;
}

export const LATEX_TEMPLATE_CATEGORIES: Array<{ id: LatexTemplateItem['category']; ru: string; en: string }> = [
  { id: 'calculus', ru: 'Анализ', en: 'Calculus' },
  { id: 'algebra', ru: 'Алгебра', en: 'Algebra' },
  { id: 'matrices', ru: 'Матрицы и системы', en: 'Matrices & systems' },
  { id: 'logic', ru: 'Логика и множества', en: 'Logic & sets' },
  { id: 'stats', ru: 'Физика и теор. вер.', en: 'Physics & probability' },
];

export const LATEX_TEMPLATES: LatexTemplateItem[] = [
  // Calculus
  {
    id: 'limit-def',
    category: 'calculus',
    ru: 'Предел функции',
    en: 'Limit of a function',
    latex: '\\lim_{x \\to x_0} f(x) = L',
    keywords: 'limit lim предел',
  },
  {
    id: 'derivative',
    category: 'calculus',
    ru: 'Производная по определению',
    en: 'Derivative definition',
    latex: "f'(x) = \\lim_{\\Delta x \\to 0} \\frac{f(x + \\Delta x) - f(x)}{\\Delta x}",
    keywords: 'derivative производная',
  },
  {
    id: 'partial-deriv',
    category: 'calculus',
    ru: 'Частная производная и градиент',
    en: 'Partial derivative & gradient',
    latex: '\\nabla f = \\left( \\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}, \\frac{\\partial f}{\\partial z} \\right)',
    keywords: 'partial gradient nabla градиент частная',
  },
  {
    id: 'def-integral',
    category: 'calculus',
    ru: 'Определённый интеграл (Ньютон–Лейбниц)',
    en: 'Definite integral (FTC)',
    latex: '\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)',
    keywords: 'integral интеграл newton leibniz',
  },
  {
    id: 'double-integral',
    category: 'calculus',
    ru: 'Двойной интеграл в полярных',
    en: 'Double integral (polar)',
    latex: '\\iint_{D} f(x, y)\\,dx\\,dy = \\int_{\\alpha}^{\\beta} d\\varphi \\int_{r_1}^{r_2} f(r\\cos\\varphi, r\\sin\\varphi)\\,r\\,dr',
    // the full polar-transform identity is too wide for the card: show the
    // left-hand side only (the complete formula stays in the card tooltip)
    preview: '\\iint_{D} f(x,y)\\,dx\\,dy',
    keywords: 'double integral polar двойной',
  },
  {
    id: 'contour-integral',
    category: 'calculus',
    ru: 'Криволинейный интеграл (Грин)',
    en: 'Contour integral (Green)',
    latex: '\\oint_{\\partial D} (P\\,dx + Q\\,dy) = \\iint_{D} \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dx\\,dy',
    keywords: 'contour green integral контурный грин',
  },
  {
    id: 'taylor-series',
    category: 'calculus',
    ru: 'Ряд Тейлора',
    en: 'Taylor series',
    latex: 'f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(x_0)}{n!}(x - x_0)^n',
    keywords: 'taylor series sum ряд тейлор',
  },
  {
    id: 'fourier',
    category: 'calculus',
    ru: 'Преобразование Фурье',
    en: 'Fourier transform',
    latex: '\\widehat{f}(\\xi) = \\int_{-\\infty}^{+\\infty} f(x)\\,e^{-2\\pi i x \\xi}\\,dx',
    keywords: 'fourier transform фурье',
  },
  {
    id: 'laplace',
    category: 'calculus',
    ru: 'Преобразование Лапласа',
    en: 'Laplace transform',
    latex: '\\mathcal{L}\\{f(t)\\}(s) = \\int_{0}^{\\infty} e^{-st} f(t)\\,dt',
    keywords: 'laplace transform лаплас',
  },
  {
    id: 'integration-parts',
    category: 'calculus',
    ru: 'Интегрирование по частям',
    en: 'Integration by parts',
    latex: '\\int_{a}^{b} u\\,dv = \\left. u v \\right|_{a}^{b} - \\int_{a}^{b} v\\,du',
    keywords: 'parts integral по частям',
  },
  {
    id: 'stokes',
    category: 'calculus',
    ru: 'Формула Стокса',
    en: "Stokes' theorem",
    latex: '\\iint_{\\Sigma} (\\nabla \\times \\mathbf{F}) \\cdot d\\mathbf{S} = \\oint_{\\partial \\Sigma} \\mathbf{F} \\cdot d\\mathbf{r}',
    keywords: 'stokes curl стокс ротор',
  },
  // Algebra
  {
    id: 'quadratic',
    category: 'algebra',
    ru: 'Корни квадратного уравнения',
    en: 'Quadratic formula',
    latex: 'x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
    keywords: 'quadratic roots квадратное корни',
  },
  {
    id: 'binomial',
    category: 'algebra',
    ru: 'Бином Ньютона',
    en: 'Binomial theorem',
    latex: '(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k',
    keywords: 'binomial binom бином ньютон',
  },
  {
    id: 'euler',
    category: 'algebra',
    ru: 'Формула Эйлера',
    en: "Euler's formula",
    latex: 'e^{i\\varphi} = \\cos\\varphi + i\\sin\\varphi',
    keywords: 'euler complex эйлер комплекс',
  },
  {
    id: 'cfrac',
    category: 'algebra',
    ru: 'Цепная дробь',
    en: 'Continued fraction',
    latex: 'a_0 + \\cfrac{1}{a_1 + \\cfrac{1}{a_2 + \\cfrac{1}{a_3 + \\ddots}}}',
    keywords: 'continued fraction cfrac цепная дробь',
  },
  {
    id: 'geom-series',
    category: 'algebra',
    ru: 'Геометрическая прогрессия',
    en: 'Geometric series',
    latex: '\\sum_{k=0}^{n-1} q^k = \\frac{1 - q^n}{1 - q}, \\quad q \\neq 1',
    keywords: 'geometric progression series прогрессия',
  },
  {
    id: 'product-gamma',
    category: 'algebra',
    ru: 'Гамма-функция',
    en: 'Gamma function',
    latex: '\\Gamma(z) = \\int_{0}^{\\infty} t^{z-1} e^{-t}\\,dt, \\quad \\operatorname{Re}(z) > 0',
    keywords: 'gamma function гамма',
  },
  // Matrices & systems
  {
    id: 'matrix-2x2',
    category: 'matrices',
    ru: 'Матрица 2×2',
    en: '2×2 matrix',
    latex: 'A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}',
    keywords: 'matrix pmatrix матрица',
  },
  {
    id: 'matrix-3x3',
    category: 'matrices',
    ru: 'Матрица 3×3',
    en: '3×3 matrix',
    latex: 'A = \\begin{bmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{bmatrix}',
    keywords: 'matrix bmatrix 3x3 матрица',
  },
  {
    id: 'determinant',
    category: 'matrices',
    ru: 'Определитель 3×3',
    en: '3×3 determinant',
    latex: '\\det(A) = \\begin{vmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{vmatrix}',
    keywords: 'determinant vmatrix определитель',
  },
  {
    id: 'cases-piecewise',
    category: 'matrices',
    ru: 'Кусочно-заданная функция',
    en: 'Piecewise function',
    latex: 'f(x) = \\begin{cases} x^2, & x \\ge 0, \\\\ -x, & x < 0. \\end{cases}',
    keywords: 'cases piecewise кусочная система',
  },
  {
    id: 'linear-system',
    category: 'matrices',
    ru: 'Система уравнений',
    en: 'System of equations',
    latex: '\\begin{cases} a_1 x + b_1 y = c_1, \\\\ a_2 x + b_2 y = c_2. \\end{cases}',
    keywords: 'system equations система',
  },
  {
    id: 'aligned-derivation',
    category: 'matrices',
    ru: 'Цепочка равенств (aligned)',
    en: 'Aligned derivation',
    latex: '\\begin{aligned} I &= \\int_{0}^{1} x e^x\\,dx \\\\ &= \\left. x e^x \\right|_{0}^{1} - \\int_{0}^{1} e^x\\,dx \\\\ &= e - (e - 1) = 1. \\end{aligned}',
    keywords: 'aligned derivation цепочка выравнивание',
  },
  {
    id: 'eigenvalue',
    category: 'matrices',
    ru: 'Задача на собственные значения',
    en: 'Eigenvalue problem',
    latex: 'A\\mathbf{v} = \\lambda \\mathbf{v}, \\quad \\det(A - \\lambda I) = 0',
    keywords: 'eigenvalue lambda собственные',
  },
  // Logic & sets
  {
    id: 'eps-delta',
    category: 'logic',
    ru: 'Определение предела по Коши (ε–δ)',
    en: 'ε–δ definition of limit',
    latex: '\\forall \\varepsilon > 0 \\; \\exists \\delta > 0 : \\; 0 < |x - x_0| < \\delta \\Rightarrow |f(x) - L| < \\varepsilon',
    keywords: 'epsilon delta cauchy limit коши кванторы',
  },
  {
    id: 'cauchy-seq',
    category: 'logic',
    ru: 'Критерий Коши для последовательности',
    en: 'Cauchy sequence criterion',
    latex: '\\forall \\varepsilon > 0 \\; \\exists N \\in \\mathbb{N} : \\; \\forall m, n \\ge N \\; |x_m - x_n| < \\varepsilon',
    keywords: 'cauchy sequence последовательность',
  },
  {
    id: 'set-builder',
    category: 'logic',
    ru: 'Описание множества',
    en: 'Set-builder notation',
    latex: 'S = \\{ x \\in \\mathbb{R} \\mid a \\le x \\le b \\}',
    keywords: 'set builder множество',
  },
  {
    id: 'de-morgan',
    category: 'logic',
    ru: 'Законы де Моргана',
    en: "De Morgan's laws",
    latex: '\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}, \\quad \\neg(p \\wedge q) \\Leftrightarrow (\\neg p \\vee \\neg q)',
    keywords: 'de morgan logic sets морган',
  },
  // Physics & probability
  {
    id: 'normal-dist',
    category: 'stats',
    ru: 'Нормальное распределение',
    en: 'Normal distribution PDF',
    latex: 'p(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\!\\left( -\\frac{(x - \\mu)^2}{2\\sigma^2} \\right)',
    keywords: 'normal gaussian distribution нормальное гаусс',
  },
  {
    id: 'bayes',
    category: 'stats',
    ru: 'Теорема Байеса',
    en: "Bayes' theorem",
    latex: 'P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}',
    keywords: 'bayes probability байес вероятность',
  },
  {
    id: 'variance',
    category: 'stats',
    ru: 'Дисперсия и мат. ожидание',
    en: 'Variance & expectation',
    latex: '\\operatorname{Var}(X) = \\mathbb{E}\\!\\left[(X - \\mu)^2\\right] = \\mathbb{E}[X^2] - (\\mathbb{E}[X])^2',
    keywords: 'variance expectation дисперсия ожидание',
  },
  {
    id: 'schrodinger',
    category: 'stats',
    ru: 'Уравнение Шрёдингера',
    en: 'Schrödinger equation',
    latex: 'i\\hbar \\frac{\\partial \\psi}{\\partial t} = -\\frac{\\hbar^2}{2m} \\nabla^2 \\psi + V(\\mathbf{r})\\psi',
    keywords: 'schrodinger quantum physics шредингер',
  },
  {
    id: 'maxwell',
    category: 'stats',
    ru: 'Уравнения Максвелла',
    en: "Maxwell's equations",
    latex: '\\begin{aligned} \\nabla \\cdot \\mathbf{E} &= \\frac{\\rho}{\\varepsilon_0}, & \\nabla \\times \\mathbf{E} &= -\\frac{\\partial \\mathbf{B}}{\\partial t}, \\\\ \\nabla \\cdot \\mathbf{B} &= 0, & \\nabla \\times \\mathbf{B} &= \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t}. \\end{aligned}',
    keywords: 'maxwell physics максвелл',
  },
  {
    id: 'wave-eq',
    category: 'stats',
    ru: 'Волновое уравнение',
    en: 'Wave equation',
    latex: '\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\Delta u',
    keywords: 'wave pde волновое',
  },
];

export const LATEX_SYMBOL_GROUPS: Record<Exclude<LatexPaletteTabId, 'templates'>, LatexSymbolGroup[]> = {
  structures: [
    {
      id: 'frac-root',
      ru: 'Дроби, корни, степени',
      en: 'Fractions, roots & scripts',
      items: [
        { snippet: '\\frac{$sel$0}{}', preview: '\\frac{a}{b}', ru: 'Дробь', en: 'Fraction', keywords: 'frac' },
        { snippet: '\\dfrac{$sel$0}{}', preview: '\\dfrac{a}{b}', ru: 'Крупная дробь', en: 'Display fraction', keywords: 'dfrac' },
        { snippet: '\\tfrac{$sel$0}{}', preview: '\\tfrac{a}{b}', ru: 'Мелкая дробь', en: 'Text fraction', keywords: 'tfrac' },
        { snippet: '\\cfrac{$sel$0}{1 + \\cfrac{1}{}}', preview: '\\cfrac{a}{b+\\cfrac{c}{d}}', ru: 'Цепная дробь', en: 'Continued fraction', keywords: 'cfrac' },
        { snippet: '\\sqrt{$sel$0}', preview: '\\sqrt{x}', ru: 'Квадратный корень', en: 'Square root', keywords: 'sqrt root' },
        { snippet: '\\sqrt[$0]{$sel}', preview: '\\sqrt[n]{x}', ru: 'Корень n-й степени', en: 'nth root', keywords: 'sqrt root n' },
        { snippet: '{$sel}^{$0}', preview: 'x^{n}', ru: 'Верхний индекс / степень', en: 'Superscript / power', keywords: 'power sup' },
        { snippet: '{$sel}_{$0}', preview: 'x_{k}', ru: 'Нижний индекс', en: 'Subscript', keywords: 'sub index' },
        { snippet: '{$sel}_{$0}^{}', preview: 'x_{i}^{n}', ru: 'Нижний и верхний индексы', en: 'Sub & superscript', keywords: 'sub sup' },
        { snippet: '\\binom{$sel$0}{}', preview: '\\binom{n}{k}', ru: 'Биномиальный коэффициент', en: 'Binomial coefficient', keywords: 'binom choose' },
        { snippet: '\\dbinom{$sel$0}{}', preview: '\\dbinom{n}{k}', ru: 'Крупный бином. коэф.', en: 'Display binomial', keywords: 'dbinom' },
        { snippet: '\\frac{a}{b}', preview: 'a/b', ru: 'Косая дробь (a/b)', en: 'Inline fraction', keywords: 'slash' },
      ],
    },
    {
      id: 'delimiters',
      ru: 'Скобки и ограничители',
      en: 'Delimiters & brackets',
      items: [
        { snippet: '\\left( $sel$0 \\right)', preview: '\\left(x\\right)', ru: 'Круглые скобки', en: 'Parentheses', keywords: 'paren' },
        { snippet: '\\left[ $sel$0 \\right]', preview: '\\left[x\\right]', ru: 'Квадратные скобки', en: 'Brackets', keywords: 'bracket' },
        { snippet: '\\left\\{ $sel$0 \\right\\}', preview: '\\left\\{x\\right\\}', ru: 'Фигурные скобки', en: 'Braces', keywords: 'brace set' },
        { snippet: '\\left| $sel$0 \\right|', preview: '\\left|x\\right|', ru: 'Модуль', en: 'Absolute value', keywords: 'abs module' },
        { snippet: '\\left\\| $sel$0 \\right\\|', preview: '\\left\\|x\\right\\|', ru: 'Норма', en: 'Norm', keywords: 'norm' },
        { snippet: '\\left\\langle $sel$0 \\right\\rangle', preview: '\\left\\langle x, y \\right\\rangle', ru: 'Скалярное произведение', en: 'Angle brackets / inner product', keywords: 'langle rangle inner' },
        { snippet: '\\left\\lfloor $sel$0 \\right\\rfloor', preview: '\\left\\lfloor x \\right\\rfloor', ru: 'Пол (округление вниз)', en: 'Floor', keywords: 'floor' },
        { snippet: '\\left\\lceil $sel$0 \\right\\rceil', preview: '\\left\\lceil x \\right\\rceil', ru: 'Потолок (округление вверх)', en: 'Ceiling', keywords: 'ceil' },
        { snippet: '\\left. $sel$0 \\right|_{a}^{b}', preview: '\\left. F \\right|_{a}^{b}', ru: 'Подстановка пределов', en: 'Evaluation bar', keywords: 'eval bar' },
        { snippet: '\\llbracket $sel$0 \\rrbracket', preview: '\\llbracket x \\rrbracket', ru: 'Двойные квадратные скобки', en: 'Double brackets', keywords: 'llbracket iverson' },
      ],
    },
    {
      id: 'decorations',
      ru: 'Надписи, рамки и шрифты',
      en: 'Labels, boxes & styles',
      items: [
        { snippet: '\\text{$sel$0}', preview: '\\text{текст}', ru: 'Обычный текст', en: 'Plain text', keywords: 'text' },
        { snippet: '\\mathrm{$sel$0}', preview: '\\mathrm{dx}', ru: 'Прямой шрифт', en: 'Roman upright', keywords: 'mathrm' },
        { snippet: '\\mathbf{$sel$0}', preview: '\\mathbf{v}', ru: 'Жирный вектор', en: 'Bold upright', keywords: 'mathbf vector' },
        { snippet: '\\boldsymbol{$sel$0}', preview: '\\boldsymbol{\\alpha}', ru: 'Жирный курсив', en: 'Bold symbol', keywords: 'boldsymbol' },
        { snippet: '\\boxed{$sel$0}', preview: '\\boxed{x}', ru: 'В рамке', en: 'Boxed', keywords: 'box frame' },
        { snippet: '\\cancel{$sel$0}', preview: '\\cancel{x}', ru: 'Зачеркнуто (сокращение)', en: 'Cancel slash', keywords: 'cancel strike' },
        { snippet: '\\bcancel{$sel$0}', preview: '\\bcancel{x}', ru: 'Обратное зачёркивание', en: 'Back cancel', keywords: 'bcancel' },
        { snippet: '\\xcancel{$sel$0}', preview: '\\xcancel{x}', ru: 'Крест-накрест', en: 'X cancel', keywords: 'xcancel' },
        { snippet: '\\overset{$0}{$sel}', preview: '\\overset{\\text{def}}{=}', ru: 'Подпись сверху', en: 'Overset', keywords: 'overset' },
        { snippet: '\\underset{$0}{$sel}', preview: '\\underset{n}{\\longrightarrow}', ru: 'Подпись снизу', en: 'underset', keywords: 'underset' },
        { snippet: '\\stackrel{$0}{$sel}', preview: '\\stackrel{?}{=}', ru: 'Над отношением', en: 'Stackrel', keywords: 'stackrel' },
        { snippet: '\\overbrace{$sel$0}^{}', preview: '\\overbrace{a+b}^{n}', ru: 'Фигурная скобка сверху', en: 'Overbrace', keywords: 'overbrace' },
        { snippet: '\\underbrace{$sel$0}_{}', preview: '\\underbrace{a+b}_{n}', ru: 'Фигурная скобка снизу', en: 'Underbrace', keywords: 'underbrace' },
        { snippet: '\\color{red}{$sel$0}', preview: '\\color{#f87171}{x}', ru: 'Цветной фрагмент', en: 'Colored text', keywords: 'color' },
        { snippet: '\\operatorname{$sel$0}', preview: '\\operatorname{sgn}', ru: 'Свой оператор', en: 'Custom operator', keywords: 'operator' },
        { snippet: '\\substack{$0 \\\\ }', preview: '\\substack{i<j \\\\ i,j\\le n}', ru: 'Многострочный индекс', en: 'Substack', keywords: 'substack' },
        { snippet: '\\phantom{$0}', preview: '\\boxed{\\phantom{x}}', ru: 'Невидимый отступ (phantom)', en: 'Phantom spacer', keywords: 'phantom space' },
        { snippet: '\\tag{$0}', preview: '(1)', ru: 'Номер формулы', en: 'Equation tag', keywords: 'tag number' },
      ],
    },
  ],
  calculus: [
    {
      id: 'big-ops',
      ru: 'Суммы, произведения, пределы',
      en: 'Sums, products & limits',
      items: [
        { snippet: '\\lim_{$0 \\to }', preview: '\\lim_{x \\to 0}', ru: 'Предел', en: 'Limit', keywords: 'lim' },
        { snippet: '\\limsup_{$0 \\to \\infty}', preview: '\\limsup_{n \\to \\infty}', ru: 'Верхний предел', en: 'Limit superior', keywords: 'limsup' },
        { snippet: '\\liminf_{$0 \\to \\infty}', preview: '\\liminf_{n \\to \\infty}', ru: 'Нижний предел', en: 'Limit inferior', keywords: 'liminf' },
        { snippet: '\\sum_{$0}^{}', preview: '\\sum_{i=1}^{n}', ru: 'Сумма', en: 'Summation', keywords: 'sum sigma' },
        { snippet: '\\prod_{$0}^{}', preview: '\\prod_{i=1}^{n}', ru: 'Произведение', en: 'Product', keywords: 'prod' },
        { snippet: '\\coprod_{$0}^{}', preview: '\\coprod_{i}', ru: 'Копроизведение', en: 'Coproduct', keywords: 'coprod' },
        { snippet: '\\bigcup_{$0}^{}', preview: '\\bigcup_{i=1}^{n}', ru: 'Объединение семейства', en: 'Big union', keywords: 'bigcup' },
        { snippet: '\\bigcap_{$0}^{}', preview: '\\bigcap_{i=1}^{n}', ru: 'Пересечение семейства', en: 'Big intersection', keywords: 'bigcap' },
        { snippet: '\\bigsqcup_{$0}^{}', preview: '\\bigsqcup_{i}', ru: 'Дизъюнктное объединение', en: 'Disjoint union', keywords: 'bigsqcup' },
        { snippet: '\\bigoplus_{$0}^{}', preview: '\\bigoplus_{i=1}^{n}', ru: 'Прямая сумма', en: 'Big direct sum', keywords: 'bigoplus' },
        { snippet: '\\bigotimes_{$0}^{}', preview: '\\bigotimes_{i=1}^{n}', ru: 'Тензорное произведение', en: 'Big tensor product', keywords: 'bigotimes' },
        { snippet: '\\bigwedge_{$0}^{}', preview: '\\bigwedge_{i}', ru: 'Большая конъюнкция / внешняя степень', en: 'Big wedge', keywords: 'bigwedge' },
        { snippet: '\\bigvee_{$0}^{}', preview: '\\bigvee_{i}', ru: 'Большая дизъюнкция', en: 'Big vee', keywords: 'bigvee' },
        { snippet: '\\sup_{$0}', preview: '\\sup_{x \\in A}', ru: 'Супремум', en: 'Supremum', keywords: 'sup' },
        { snippet: '\\inf_{$0}', preview: '\\inf_{x \\in A}', ru: 'Инфимум', en: 'Infimum', keywords: 'inf' },
        { snippet: '\\arg\\max_{$0}', preview: '\\arg\\max_{x}', ru: 'Аргумент максимума', en: 'Argmax', keywords: 'argmax' },
        { snippet: '\\arg\\min_{$0}', preview: '\\arg\\min_{x}', ru: 'Аргумент минимума', en: 'Argmin', keywords: 'argmin' },
      ],
    },
    {
      id: 'integrals-derivs',
      ru: 'Интегралы и дифференциалы',
      en: 'Integrals & derivatives',
      items: [
        { snippet: '\\int $0\\,dx', preview: '\\int f\\,dx', ru: 'Неопределённый интеграл', en: 'Indefinite integral', keywords: 'int' },
        { snippet: '\\int_{$0}^{} f(x)\\,dx', preview: '\\int_{a}^{b}', ru: 'Определённый интеграл', en: 'Definite integral', keywords: 'int' },
        { snippet: '\\iint_{$0}', preview: '\\iint_{D}', ru: 'Двойной интеграл', en: 'Double integral', keywords: 'iint' },
        { snippet: '\\iiint_{$0}', preview: '\\iiint_{V}', ru: 'Тройной интеграл', en: 'Triple integral', keywords: 'iiint' },
        { snippet: '\\oint_{$0}', preview: '\\oint_{\\gamma}', ru: 'Контурный интеграл', en: 'Contour integral', keywords: 'oint' },
        { snippet: '\\partial', preview: '\\partial', ru: 'Частная производная', en: 'Partial', keywords: 'partial' },
        { snippet: '\\nabla', preview: '\\nabla', ru: 'Набла / градиент', en: 'Nabla / del', keywords: 'nabla del' },
        { snippet: '\\frac{d$0}{dx}', preview: '\\frac{df}{dx}', ru: 'Производная d/dx', en: 'Derivative d/dx', keywords: 'deriv' },
        { snippet: '\\frac{\\partial $0}{\\partial x}', preview: '\\frac{\\partial f}{\\partial x}', ru: 'Частная ∂/∂x', en: 'Partial ∂/∂x', keywords: 'partial' },
        { snippet: '\\frac{\\partial^2 $0}{\\partial x^2}', preview: '\\frac{\\partial^2 f}{\\partial x^2}', ru: 'Вторая частная', en: 'Second partial', keywords: 'partial2' },
        { snippet: '\\Delta', preview: '\\Delta', ru: 'Лапласиан / приращение', en: 'Laplacian / Delta', keywords: 'delta laplacian' },
        { snippet: '\\mathrm{d}x', preview: '\\mathrm{d}x', ru: 'Дифференциал dx', en: 'Differential dx', keywords: 'dx' },
      ],
    },
    {
      id: 'accents',
      ru: 'Акценты и векторы',
      en: 'Accents & vectors',
      items: [
        { snippet: '\\hat{$sel$0}', preview: '\\hat{x}', ru: 'Шляпка (оценка / орт)', en: 'Hat', keywords: 'hat' },
        { snippet: '\\widehat{$sel$0}', preview: '\\widehat{ABC}', ru: 'Широкая шляпка', en: 'Wide hat', keywords: 'widehat' },
        { snippet: '\\bar{$sel$0}', preview: '\\bar{x}', ru: 'Черта сверху (среднее / сопряжение)', en: 'Bar', keywords: 'bar mean' },
        { snippet: '\\overline{$sel$0}', preview: '\\overline{AB}', ru: 'Длинная черта сверху', en: 'Overline', keywords: 'overline closure' },
        { snippet: '\\underline{$sel$0}', preview: '\\underline{x}', ru: 'Подчёркивание', en: 'Underline', keywords: 'underline' },
        { snippet: '\\tilde{$sel$0}', preview: '\\tilde{x}', ru: 'Тильда', en: 'Tilde', keywords: 'tilde' },
        { snippet: '\\widetilde{$sel$0}', preview: '\\widetilde{ab}', ru: 'Широкая тильда', en: 'Wide tilde', keywords: 'widetilde' },
        { snippet: '\\vec{$sel$0}', preview: '\\vec{v}', ru: 'Вектор', en: 'Vector arrow', keywords: 'vec' },
        { snippet: '\\overrightarrow{$sel$0}', preview: '\\overrightarrow{AB}', ru: 'Длинная стрелка вектора', en: 'Long vector arrow', keywords: 'overrightarrow' },
        { snippet: '\\dot{$sel$0}', preview: '\\dot{x}', ru: 'Точка (производная по времени)', en: 'Dot', keywords: 'dot' },
        { snippet: '\\ddot{$sel$0}', preview: '\\ddot{x}', ru: 'Две точки', en: 'Double dot', keywords: 'ddot' },
        { snippet: '\\breve{$sel$0}', preview: '\\breve{x}', ru: 'Бреве (кратка)', en: 'Breve', keywords: 'breve' },
        { snippet: '\\check{$sel$0}', preview: '\\check{x}', ru: 'Гачек', en: 'Check / caron', keywords: 'check' },
        { snippet: '\\acute{$sel$0}', preview: '\\acute{x}', ru: 'Акут', en: 'Acute', keywords: 'acute' },
        { snippet: '\\grave{$sel$0}', preview: '\\grave{x}', ru: 'Гравис', en: 'Grave', keywords: 'grave' },
        { snippet: '\\mathring{$sel$0}', preview: '\\mathring{A}', ru: 'Кружок (внутренность)', en: 'Ring (interior)', keywords: 'ring interior' },
      ],
    },
  ],
  matrices: [
    {
      id: 'environments',
      ru: 'Окружения и матрицы',
      en: 'Environments & matrices',
      items: [
        { snippet: '\\begin{pmatrix}\n  $0 &  \\\\\n   & \n\\end{pmatrix}', preview: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}', ru: 'Матрица в круглых скобках', en: 'Parentheses matrix', keywords: 'pmatrix' },
        { snippet: '\\begin{bmatrix}\n  $0 &  \\\\\n   & \n\\end{bmatrix}', preview: '\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}', ru: 'Матрица в квадратных скобках', en: 'Bracket matrix', keywords: 'bmatrix' },
        { snippet: '\\begin{Bmatrix}\n  $0 &  \\\\\n   & \n\\end{Bmatrix}', preview: '\\begin{Bmatrix} a & b \\\\ c & d \\end{Bmatrix}', ru: 'Матрица в фигурных скобках', en: 'Brace matrix', keywords: 'Bmatrix' },
        { snippet: '\\begin{vmatrix}\n  $0 &  \\\\\n   & \n\\end{vmatrix}', preview: '\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}', ru: 'Определитель', en: 'Determinant', keywords: 'vmatrix det' },
        { snippet: '\\begin{Vmatrix}\n  $0 &  \\\\\n   & \n\\end{Vmatrix}', preview: '\\begin{Vmatrix} a & b \\\\ c & d \\end{Vmatrix}', ru: 'Двойная норма матрицы', en: 'Double-bar matrix', keywords: 'Vmatrix' },
        { snippet: '\\begin{smallmatrix} $0 & b \\\\ c & d \\end{smallmatrix}', preview: '\\bigl(\\begin{smallmatrix} a & b \\\\ c & d \\end{smallmatrix}\\bigr)', ru: 'Компактная строчная матрица', en: 'Small inline matrix', keywords: 'smallmatrix' },
        { snippet: '\\begin{cases}\n  $0, &  \\\\\n  , & \n\\end{cases}', preview: '\\begin{cases} a, & x\\ge 0 \\\\ b, & x<0 \\end{cases}', ru: 'Система / ветвление', en: 'Cases / piecewise', keywords: 'cases' },
        { snippet: '\\begin{aligned}\n  $0 &=  \\\\\n     &= \n\\end{aligned}', preview: '\\begin{aligned} a &= b \\\\ &= c \\end{aligned}', ru: 'Выровненные строки', en: 'Aligned lines', keywords: 'aligned' },
        { snippet: '\\begin{gathered}\n  $0 \\\\\n  \n\\end{gathered}', preview: '\\begin{gathered} a = b \\\\ c = d \\end{gathered}', ru: 'Несколько строк по центру', en: 'Gathered lines', keywords: 'gathered' },
        { snippet: '\\begin{array}{cc|c}\n  $0 &  &  \\\\\n   &  & \n\\end{array}', preview: '\\begin{array}{cc|c} 1 & 0 & 2 \\\\ 0 & 1 & 3 \\end{array}', ru: 'Расширенная матрица (array)', en: 'Augmented matrix', keywords: 'array augmented' },
      ],
    },
    {
      id: 'matrix-helpers',
      ru: 'Многоточия, пробелы, операторы',
      en: 'Dots, spacing & linear operators',
      items: [
        { snippet: '\\ldots', preview: '\\ldots', ru: 'Многоточие внизу', en: 'Lower dots', keywords: 'ldots' },
        { snippet: '\\cdots', preview: '\\cdots', ru: 'Многоточие по центру', en: 'Centered dots', keywords: 'cdots' },
        { snippet: '\\vdots', preview: '\\vdots', ru: 'Вертикальное многоточие', en: 'Vertical dots', keywords: 'vdots' },
        { snippet: '\\ddots', preview: '\\ddots', ru: 'Диагональное многоточие', en: 'Diagonal dots', keywords: 'ddots' },
        { snippet: '\\quad', preview: 'a\\quad b', ru: 'Пробел quad', en: 'Quad space', keywords: 'quad space' },
        { snippet: '\\qquad', preview: 'a\\qquad b', ru: 'Двойной пробел qquad', en: 'Double quad space', keywords: 'qquad space' },
        { snippet: '\\,', preview: 'a\\,b', ru: 'Тонкий пробел \\,', en: 'Thin space', keywords: 'thin space' },
        { snippet: '\\!', preview: 'a\\!b', ru: 'Отрицательный пробел \\!', en: 'Negative thin space', keywords: 'neg space' },
        { snippet: '\\det', preview: '\\det', ru: 'Определитель', en: 'det', keywords: 'det' },
        { snippet: '\\operatorname{tr}', preview: '\\operatorname{tr}', ru: 'След матрицы', en: 'Trace', keywords: 'tr trace' },
        { snippet: '\\operatorname{rk}', preview: '\\operatorname{rk}', ru: 'Ранг матрицы', en: 'Rank', keywords: 'rk rank' },
        { snippet: '\\operatorname{diag}', preview: '\\operatorname{diag}', ru: 'Диагональ', en: 'Diagonal', keywords: 'diag' },
        { snippet: '\\operatorname{span}', preview: '\\operatorname{span}', ru: 'Линейная оболочка', en: 'Span', keywords: 'span' },
        { snippet: '\\operatorname{ker}', preview: '\\operatorname{ker}', ru: 'Ядро', en: 'Kernel', keywords: 'ker' },
        { snippet: '\\operatorname{im}', preview: '\\operatorname{im}', ru: 'Образ', en: 'Image', keywords: 'im' },
        { snippet: '\\oplus', preview: '\\oplus', ru: 'Прямая сумма', en: 'Direct sum', keywords: 'oplus' },
        { snippet: '\\otimes', preview: '\\otimes', ru: 'Тензорное произведение', en: 'Tensor product', keywords: 'otimes' },
        { snippet: '\\odot', preview: '\\odot', ru: 'Произведение Адамара', en: 'Hadamard product', keywords: 'odot' },
        { snippet: '\\top', preview: 'A^{\\top}', ru: 'Транспонирование', en: 'Transpose', keywords: 'transpose' },
        { snippet: '\\dagger', preview: 'A^{\\dagger}', ru: 'Эрмитово сопряжение', en: 'Hermitian conjugate', keywords: 'dagger adjoint' },
      ],
    },
  ],
  greek: [
    {
      id: 'greek-lower',
      ru: 'Строчные греческие и варианты',
      en: 'Lowercase Greek & variants',
      items: [
        { snippet: '\\alpha', preview: '\\alpha', ru: 'Альфа', en: 'alpha' },
        { snippet: '\\beta', preview: '\\beta', ru: 'Бета', en: 'beta' },
        { snippet: '\\gamma', preview: '\\gamma', ru: 'Гамма', en: 'gamma' },
        { snippet: '\\delta', preview: '\\delta', ru: 'Дельта', en: 'delta' },
        { snippet: '\\epsilon', preview: '\\epsilon', ru: 'Эпсилон (прямой)', en: 'epsilon' },
        { snippet: '\\varepsilon', preview: '\\varepsilon', ru: 'Эпсилон (курсивный)', en: 'varepsilon' },
        { snippet: '\\zeta', preview: '\\zeta', ru: 'Дзета', en: 'zeta' },
        { snippet: '\\eta', preview: '\\eta', ru: 'Эта', en: 'eta' },
        { snippet: '\\theta', preview: '\\theta', ru: 'Тета', en: 'theta' },
        { snippet: '\\vartheta', preview: '\\vartheta', ru: 'Тета (вариант)', en: 'vartheta' },
        { snippet: '\\iota', preview: '\\iota', ru: 'Йота', en: 'iota' },
        { snippet: '\\kappa', preview: '\\kappa', ru: 'Каппа', en: 'kappa' },
        { snippet: '\\varkappa', preview: '\\varkappa', ru: 'Каппа (вариант)', en: 'varkappa' },
        { snippet: '\\lambda', preview: '\\lambda', ru: 'Лямбда', en: 'lambda' },
        { snippet: '\\mu', preview: '\\mu', ru: 'Мю', en: 'mu' },
        { snippet: '\\nu', preview: '\\nu', ru: 'Ню', en: 'nu' },
        { snippet: '\\xi', preview: '\\xi', ru: 'Кси', en: 'xi' },
        { snippet: '\\pi', preview: '\\pi', ru: 'Пи', en: 'pi' },
        { snippet: '\\varpi', preview: '\\varpi', ru: 'Пи (вариант)', en: 'varpi' },
        { snippet: '\\rho', preview: '\\rho', ru: 'Ро', en: 'rho' },
        { snippet: '\\varrho', preview: '\\varrho', ru: 'Ро (вариант)', en: 'varrho' },
        { snippet: '\\sigma', preview: '\\sigma', ru: 'Сигма', en: 'sigma' },
        { snippet: '\\varsigma', preview: '\\varsigma', ru: 'Сигма (конечная)', en: 'varsigma' },
        { snippet: '\\tau', preview: '\\tau', ru: 'Тау', en: 'tau' },
        { snippet: '\\upsilon', preview: '\\upsilon', ru: 'Ипсилон', en: 'upsilon' },
        { snippet: '\\phi', preview: '\\phi', ru: 'Фи (прямой)', en: 'phi' },
        { snippet: '\\varphi', preview: '\\varphi', ru: 'Фи (курсивный)', en: 'varphi' },
        { snippet: '\\chi', preview: '\\chi', ru: 'Хи', en: 'chi' },
        { snippet: '\\psi', preview: '\\psi', ru: 'Пси', en: 'psi' },
        { snippet: '\\omega', preview: '\\omega', ru: 'Омега', en: 'omega' },
      ],
    },
    {
      id: 'greek-upper',
      ru: 'Прописные греческие',
      en: 'Uppercase Greek',
      items: [
        { snippet: '\\Gamma', preview: '\\Gamma', ru: 'Гамма', en: 'Gamma' },
        { snippet: '\\Delta', preview: '\\Delta', ru: 'Дельта', en: 'Delta' },
        { snippet: '\\Theta', preview: '\\Theta', ru: 'Тета', en: 'Theta' },
        { snippet: '\\Lambda', preview: '\\Lambda', ru: 'Лямбда', en: 'Lambda' },
        { snippet: '\\Xi', preview: '\\Xi', ru: 'Кси', en: 'Xi' },
        { snippet: '\\Pi', preview: '\\Pi', ru: 'Пи', en: 'Pi' },
        { snippet: '\\Sigma', preview: '\\Sigma', ru: 'Сигма', en: 'Sigma' },
        { snippet: '\\Upsilon', preview: '\\Upsilon', ru: 'Ипсилон', en: 'Upsilon' },
        { snippet: '\\Phi', preview: '\\Phi', ru: 'Фи', en: 'Phi' },
        { snippet: '\\Psi', preview: '\\Psi', ru: 'Пси', en: 'Psi' },
        { snippet: '\\Omega', preview: '\\Omega', ru: 'Омега', en: 'Omega' },
        { snippet: '\\digamma', preview: '\\digamma', ru: 'Дигамма', en: 'digamma' },
      ],
    },
    {
      id: 'sets-fonts',
      ru: 'Числовые множества, шрифты и особые буквы',
      en: 'Number sets, fonts & rare letters',
      items: [
        { snippet: '\\mathbb{N}', preview: '\\mathbb{N}', ru: 'Натуральные числа', en: 'Naturals' },
        { snippet: '\\mathbb{Z}', preview: '\\mathbb{Z}', ru: 'Целые числа', en: 'Integers' },
        { snippet: '\\mathbb{Q}', preview: '\\mathbb{Q}', ru: 'Рациональные числа', en: 'Rationals' },
        { snippet: '\\mathbb{R}', preview: '\\mathbb{R}', ru: 'Действительные числа', en: 'Reals' },
        { snippet: '\\mathbb{C}', preview: '\\mathbb{C}', ru: 'Комплексные числа', en: 'Complex' },
        { snippet: '\\mathbb{F}', preview: '\\mathbb{F}', ru: 'Поле F', en: 'Field F' },
        { snippet: '\\mathbb{P}', preview: '\\mathbb{P}', ru: 'Вероятность / проективное', en: 'Probability P' },
        { snippet: '\\mathbb{E}', preview: '\\mathbb{E}', ru: 'Мат. ожидание E', en: 'Expectation E' },
        { snippet: '\\mathbb{1}', preview: '\\mathbb{1}', ru: 'Индикатор', en: 'Indicator 1' },
        { snippet: '\\mathcal{L}', preview: '\\mathcal{L}', ru: 'Лагранжиан / Лаплас', en: 'Calligraphic L' },
        { snippet: '\\mathcal{F}', preview: '\\mathcal{F}', ru: 'Сигма-алгебра / Фурье', en: 'Calligraphic F' },
        { snippet: '\\mathcal{O}', preview: '\\mathcal{O}', ru: 'Большое O', en: 'Big O' },
        { snippet: '\\mathcal{H}', preview: '\\mathcal{H}', ru: 'Гильбертово пространство', en: 'Calligraphic H' },
        { snippet: '\\mathfrak{g}', preview: '\\mathfrak{g}', ru: 'Алгебра Ли g (Fraktur)', en: 'Fraktur g' },
        { snippet: '\\mathfrak{S}', preview: '\\mathfrak{S}', ru: 'Группа перестановок (Fraktur)', en: 'Fraktur S' },
        { snippet: '\\mathscr{B}', preview: '\\mathscr{B}', ru: 'Борелевская алгебра (Script)', en: 'Script B' },
        { snippet: '\\aleph', preview: '\\aleph', ru: 'Алеф', en: 'Aleph' },
        { snippet: '\\beth', preview: '\\beth', ru: 'Бет', en: 'Beth' },
        { snippet: '\\gimel', preview: '\\gimel', ru: 'Гимель', en: 'Gimel' },
        { snippet: '\\daleth', preview: '\\daleth', ru: 'Далет', en: 'Daleth' },
        { snippet: '\\hbar', preview: '\\hbar', ru: 'Приведённая постоянная Планка', en: 'hbar' },
        { snippet: '\\ell', preview: '\\ell', ru: 'Рукописная l', en: 'Script ell' },
        { snippet: '\\wp', preview: '\\wp', ru: 'Функция Вейерштрасса', en: 'Weierstrass p' },
        { snippet: '\\Re', preview: '\\Re', ru: 'Действительная часть', en: 'Real part' },
        { snippet: '\\Im', preview: '\\Im', ru: 'Мнимая часть', en: 'Imaginary part' },
        { snippet: '\\infty', preview: '\\infty', ru: 'Бесконечность', en: 'Infinity' },
        { snippet: '\\varnothing', preview: '\\varnothing', ru: 'Пустое множество', en: 'Empty set' },
        { snippet: '\\imath', preview: '\\imath', ru: 'i без точки', en: 'Dotless i' },
        { snippet: '\\jmath', preview: '\\jmath', ru: 'j без точки', en: 'Dotless j' },
        { snippet: '\\mathbb{$sel$0}', preview: '\\mathbb{K}', ru: 'Шаблон mathbb', en: 'Blackboard bold template' },
        { snippet: '\\mathcal{$sel$0}', preview: '\\mathcal{A}', ru: 'Шаблон mathcal', en: 'Calligraphic template' },
        { snippet: '\\mathfrak{$sel$0}', preview: '\\mathfrak{p}', ru: 'Шаблон mathfrak', en: 'Fraktur template' },
      ],
    },
  ],
  relations: [
    {
      id: 'compare',
      ru: 'Сравнения и эквивалентность',
      en: 'Comparisons & equivalence',
      items: [
        { snippet: '=', preview: '=', ru: 'Равно', en: 'Equal' },
        { snippet: '\\neq', preview: '\\neq', ru: 'Не равно', en: 'Not equal' },
        { snippet: '\\approx', preview: '\\approx', ru: 'Приближённо равно', en: 'Approx' },
        { snippet: '\\equiv', preview: '\\equiv', ru: 'Тождественно / сравнимо по модулю', en: 'Equivalent / congruent' },
        { snippet: '\\cong', preview: '\\cong', ru: 'Конгруэнтно / изоморфно', en: 'Congruent / isomorphic' },
        { snippet: '\\sim', preview: '\\sim', ru: 'Асимптотически / эквивалентно', en: 'Similar / tilde' },
        { snippet: '\\simeq', preview: '\\simeq', ru: 'Асимптотически равно', en: 'Asymptotically equal' },
        { snippet: '\\propto', preview: '\\propto', ru: 'Пропорционально', en: 'Proportional' },
        { snippet: '\\asymp', preview: '\\asymp', ru: 'Асимптотическое равенство', en: 'Asymp' },
        { snippet: '\\doteq', preview: '\\doteq', ru: 'Приближённое равенство', en: 'Dot equal' },
        { snippet: '\\triangleq', preview: '\\triangleq', ru: 'Равно по определению', en: 'Defined as' },
        { snippet: '\\le', preview: '\\le', ru: 'Меньше или равно', en: 'Less or equal' },
        { snippet: '\\ge', preview: '\\ge', ru: 'Больше или равно', en: 'Greater or equal' },
        { snippet: '\\ll', preview: '\\ll', ru: 'Много меньше', en: 'Much less' },
        { snippet: '\\gg', preview: '\\gg', ru: 'Много больше', en: 'Much greater' },
        { snippet: '\\prec', preview: '\\prec', ru: 'Предшествует', en: 'Precedes' },
        { snippet: '\\succ', preview: '\\succ', ru: 'Следует', en: 'Succeeds' },
        { snippet: '\\preceq', preview: '\\preceq', ru: 'Предшествует или равно', en: 'Precedes or equal' },
        { snippet: '\\succeq', preview: '\\succeq', ru: 'Следует или равно', en: 'Succeeds or equal' },
      ],
    },
    {
      id: 'sets-logic',
      ru: 'Множества, кванторы и логика',
      en: 'Sets, quantifiers & logic',
      items: [
        { snippet: '\\in', preview: '\\in', ru: 'Принадлежит', en: 'Element of' },
        { snippet: '\\notin', preview: '\\notin', ru: 'Не принадлежит', en: 'Not element of' },
        { snippet: '\\ni', preview: '\\ni', ru: 'Содержит элемент', en: 'Contains as member' },
        { snippet: '\\subset', preview: '\\subset', ru: 'Подмножество', en: 'Subset' },
        { snippet: '\\supset', preview: '\\supset', ru: 'Надмножество', en: 'Superset' },
        { snippet: '\\subseteq', preview: '\\subseteq', ru: 'Подмножество (нестрогое)', en: 'Subset or equal' },
        { snippet: '\\supseteq', preview: '\\supseteq', ru: 'Надмножество (нестрогое)', en: 'Superset or equal' },
        { snippet: '\\subsetneq', preview: '\\subsetneq', ru: 'Собственное подмножество', en: 'Proper subset' },
        { snippet: '\\cup', preview: '\\cup', ru: 'Объединение', en: 'Union' },
        { snippet: '\\cap', preview: '\\cap', ru: 'Пересечение', en: 'Intersection' },
        { snippet: '\\setminus', preview: '\\setminus', ru: 'Разность множеств', en: 'Set difference' },
        { snippet: '\\triangle', preview: '\\triangle', ru: 'Симметрическая разность', en: 'Symmetric difference' },
        { snippet: '\\forall', preview: '\\forall', ru: 'Для любого', en: 'For all' },
        { snippet: '\\exists', preview: '\\exists', ru: 'Существует', en: 'Exists' },
        { snippet: '\\nexists', preview: '\\nexists', ru: 'Не существует', en: 'Does not exist' },
        { snippet: '\\neg', preview: '\\neg', ru: 'Отрицание', en: 'Logical NOT' },
        { snippet: '\\wedge', preview: '\\wedge', ru: 'Конъюнкция (И)', en: 'Logical AND' },
        { snippet: '\\vee', preview: '\\vee', ru: 'Дизъюнкция (ИЛИ)', en: 'Logical OR' },
        { snippet: '\\veebar', preview: '\\veebar', ru: 'Исключающее ИЛИ (XOR)', en: 'XOR' },
        { snippet: '\\bot', preview: '\\bot', ru: 'Ложь / перпендикуляр', en: 'Bottom / false' },
        { snippet: '\\models', preview: '\\models', ru: 'Модель / следует семантически', en: 'Models' },
        { snippet: '\\vdash', preview: '\\vdash', ru: 'Выводимо синтаксически', en: 'Turnstile' },
        { snippet: '\\dashv', preview: '\\dashv', ru: 'Обратный турникет', en: 'Reverse turnstile' },
        { snippet: '\\perp', preview: '\\perp', ru: 'Перпендикулярно / независимо', en: 'Perpendicular' },
        { snippet: '\\parallel', preview: '\\parallel', ru: 'Параллельно', en: 'Parallel' },
        { snippet: '\\mid', preview: '\\mid', ru: 'Делит / при условии', en: 'Divides / such that' },
        { snippet: '\\nmid', preview: '\\nmid', ru: 'Не делит', en: 'Does not divide' },
        { snippet: '\\pm', preview: '\\pm', ru: 'Плюс-минус', en: 'Plus-minus' },
        { snippet: '\\mp', preview: '\\mp', ru: 'Минус-плюс', en: 'Minus-plus' },
        { snippet: '\\times', preview: '\\times', ru: 'Умножение / векторное', en: 'Times / cross' },
        { snippet: '\\cdot', preview: '\\cdot', ru: 'Точка / скалярное', en: 'Center dot' },
        { snippet: '\\div', preview: '\\div', ru: 'Деление', en: 'Division' },
        { snippet: '\\circ', preview: '\\circ', ru: 'Композиция', en: 'Composition' },
        { snippet: '\\bullet', preview: '\\bullet', ru: 'Жирная точка', en: 'Bullet' },
        { snippet: '\\star', preview: '\\star', ru: 'Звезда', en: 'Star' },
        { snippet: '\\ast', preview: '\\ast', ru: 'Свёртка / звёздочка', en: 'Asterisk / convolution' },
      ],
    },
  ],
  arrows: [
    {
      id: 'arrows-main',
      ru: 'Стрелки и отображения',
      en: 'Arrows & mappings',
      items: [
        { snippet: '\\to', preview: '\\to', ru: 'Стрелка вправо', en: 'Right arrow' },
        { snippet: '\\gets', preview: '\\gets', ru: 'Стрелка влево', en: 'Left arrow' },
        { snippet: '\\leftrightarrow', preview: '\\leftrightarrow', ru: 'Двусторонняя стрелка', en: 'Left-right arrow' },
        { snippet: '\\Rightarrow', preview: '\\Rightarrow', ru: 'Следовательно (⇒)', en: 'Implies' },
        { snippet: '\\Leftarrow', preview: '\\Leftarrow', ru: 'Обратно (⇐)', en: 'Implied by' },
        { snippet: '\\Leftrightarrow', preview: '\\Leftrightarrow', ru: 'Тогда и только тогда (⇔)', en: 'Iff' },
        { snippet: '\\mapsto', preview: '\\mapsto', ru: 'Отображает элемент', en: 'Maps to' },
        { snippet: '\\longmapsto', preview: '\\longmapsto', ru: 'Длинное отображение', en: 'Long maps to' },
        { snippet: '\\hookrightarrow', preview: '\\hookrightarrow', ru: 'Вложение (инъекция)', en: 'Hook right (injection)' },
        { snippet: '\\hookleftarrow', preview: '\\hookleftarrow', ru: 'Обратное вложение', en: 'Hook left' },
        { snippet: '\\twoheadrightarrow', preview: '\\twoheadrightarrow', ru: 'Сюръекция', en: 'Two-head right (surjection)' },
        { snippet: '\\rightharpoonup', preview: '\\rightharpoonup', ru: 'Слабая сходимость (гарпун)', en: 'Right harpoon up' },
        { snippet: '\\rightharpoondown', preview: '\\rightharpoondown', ru: 'Нижний гарпун', en: 'Right harpoon down' },
        { snippet: '\\rightleftharpoons', preview: '\\rightleftharpoons', ru: 'Обратимая реакция', en: 'Equilibrium' },
        { snippet: '\\xrightarrow{$0}', preview: '\\xrightarrow{n\\to\\infty}', ru: 'Стрелка с подписью', en: 'Labeled right arrow' },
        { snippet: '\\xleftarrow{$0}', preview: '\\xleftarrow{f}', ru: 'Стрелка влево с подписью', en: 'Labeled left arrow' },
        { snippet: '\\uparrow', preview: '\\uparrow', ru: 'Стрелка вверх (монотонно ↑)', en: 'Up arrow' },
        { snippet: '\\downarrow', preview: '\\downarrow', ru: 'Стрелка вниз (монотонно ↓)', en: 'Down arrow' },
        { snippet: '\\updownarrow', preview: '\\updownarrow', ru: 'Вверх-вниз', en: 'Up-down arrow' },
        { snippet: '\\nearrow', preview: '\\nearrow', ru: 'Вверх-вправо', en: 'NE arrow' },
        { snippet: '\\searrow', preview: '\\searrow', ru: 'Вниз-вправо', en: 'SE arrow' },
        { snippet: '\\swarrow', preview: '\\swarrow', ru: 'Вниз-влево', en: 'SW arrow' },
        { snippet: '\\nwarrow', preview: '\\nwarrow', ru: 'Вверх-влево', en: 'NW arrow' },
        { snippet: '\\rightrightarrows', preview: '\\rightrightarrows', ru: 'Равномерная сходимость (⇉)', en: 'Right-right arrows' },
        { snippet: '\\leadsto', preview: '\\leadsto', ru: 'Волнистая стрелка', en: 'Leads to' },
        { snippet: '\\circlearrowleft', preview: '\\circlearrowleft', ru: 'Против часовой', en: 'Counterclockwise' },
        { snippet: '\\circlearrowright', preview: '\\circlearrowright', ru: 'По часовой', en: 'Clockwise' },
      ],
    },
    {
      id: 'rare-symbols',
      ru: 'Геометрия, редкие и спецсимволы',
      en: 'Geometry & rare symbols',
      items: [
        { snippet: '\\angle', preview: '\\angle', ru: 'Угол', en: 'Angle' },
        { snippet: '\\measuredangle', preview: '\\measuredangle', ru: 'Измеренный угол', en: 'Measured angle' },
        { snippet: '\\sphericalangle', preview: '\\sphericalangle', ru: 'Сферический угол', en: 'Spherical angle' },
        { snippet: '\\triangleleft', preview: '\\triangleleft', ru: 'Нормальная подгруппа ◁', en: 'Normal subgroup' },
        { snippet: '\\triangleright', preview: '\\triangleright', ru: 'Треугольник вправо', en: 'Triangle right' },
        { snippet: '\\ltimes', preview: '\\ltimes', ru: 'Полупрямое произведение ⋉', en: 'Semidirect product (left)' },
        { snippet: '\\rtimes', preview: '\\rtimes', ru: 'Полупрямое произведение ⋊', en: 'Semidirect product (right)' },
        { snippet: '\\bowtie', preview: '\\bowtie', ru: 'Естественное соединение ⋈', en: 'Bowtie / join' },
        { snippet: '\\wr', preview: '\\wr', ru: 'Сплетение групп ≀', en: 'Wreath product' },
        { snippet: '\\uplus', preview: '\\uplus', ru: 'Объединение мультимножеств', en: 'Multiset union' },
        { snippet: '\\sqcap', preview: '\\sqcap', ru: 'Нижняя грань в решётке', en: 'Square cap' },
        { snippet: '\\sqcup', preview: '\\sqcup', ru: 'Верхняя грань в решётке', en: 'Square cup' },
        { snippet: '\\diamond', preview: '\\diamond', ru: 'Ромб', en: 'Diamond' },
        { snippet: '\\lozenge', preview: '\\lozenge', ru: 'Модальный ромб (возможно)', en: 'Lozenge' },
        { snippet: '\\square', preview: '\\square', ru: 'Квадрат (необходимо / ЧТД)', en: 'Square / QED' },
        { snippet: '\\blacksquare', preview: '\\blacksquare', ru: 'Чёрный квадрат (∎)', en: 'Black square' },
        { snippet: '\\therefore', preview: '\\therefore', ru: 'Следовательно (∴)', en: 'Therefore' },
        { snippet: '\\because', preview: '\\because', ru: 'Потому что (∵)', en: 'Because' },
        { snippet: '\\ddagger', preview: '\\ddagger', ru: 'Двойной крест', en: 'Double dagger' },
        { snippet: '\\prime', preview: '\\prime', ru: 'Штрих', en: 'Prime' },
        { snippet: '\\backprime', preview: '\\backprime', ru: 'Обратный штрих', en: 'Backprime' },
        { snippet: '\\S', preview: '\\S', ru: 'Знак параграфа §', en: 'Section sign' },
        { snippet: '\\P', preview: '\\P', ru: 'Знак абзаца ¶', en: 'Pilcrow' },
        { snippet: '\\flat', preview: '\\flat', ru: 'Бемоль ♭', en: 'Flat' },
        { snippet: '\\natural', preview: '\\natural', ru: 'Бекар ♮', en: 'Natural' },
        { snippet: '\\sharp', preview: '\\sharp', ru: 'Диез ♯', en: 'Sharp' },
        { snippet: '\\bigstar', preview: '\\bigstar', ru: 'Большая звезда', en: 'Big star' },
        { snippet: '\\checkmark', preview: '\\checkmark', ru: 'Галочка', en: 'Checkmark' },
      ],
    },
  ],
};

export interface SnippetInsertResult {
  value: string;
  selectionStart: number;
  selectionEnd: number;
}

/**
 * Insert a LaTeX snippet replacing [selStart, selEnd].
 * Supports `$sel` (wraps the selected text) and `$0` (cursor landing position).
 */
export function insertLatexSnippet(
  currentValue: string,
  selStart: number,
  selEnd: number,
  snippet: string,
): SnippetInsertResult {
  const start = Math.max(0, Math.min(selStart, currentValue.length));
  const end = Math.max(start, Math.min(selEnd, currentValue.length));
  const selected = currentValue.slice(start, end);

  let expanded = snippet.replace(/\$sel/g, selected);
  const cursorIdx = expanded.indexOf('$0');
  if (cursorIdx !== -1) {
    expanded = expanded.slice(0, cursorIdx) + expanded.slice(cursorIdx + 2);
  }
  const nextCursor = cursorIdx !== -1 ? start + cursorIdx : start + expanded.length;
  const nextValue = currentValue.slice(0, start) + expanded + currentValue.slice(end);
  return {
    value: nextValue,
    selectionStart: nextCursor,
    selectionEnd: nextCursor,
  };
}

/**
 * Find the next empty `{}` placeholder after `fromIndex` (wrapping around).
 * Returns the offset between `{` and `}`, or null if none exist.
 */
export function findNextBracePlaceholder(value: string, fromIndex: number): number | null {
  const forward = value.indexOf('{}', fromIndex);
  if (forward !== -1) return forward + 1;
  const wrapped = value.indexOf('{}', 0);
  if (wrapped !== -1 && wrapped + 1 !== fromIndex) return wrapped + 1;
  return null;
}

/**
 * Strip surrounding `$$...$$` or `$...$` delimiters from a Monaco selection.
 */
export function stripMathDelimiters(raw: string): { latex: string; displayMode: boolean | null } {
  const trimmed = raw.trim();
  if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length >= 4) {
    return { latex: trimmed.slice(2, -2).trim(), displayMode: true };
  }
  if (trimmed.startsWith('$') && trimmed.endsWith('$') && trimmed.length >= 2 && !trimmed.startsWith('$$')) {
    return { latex: trimmed.slice(1, -1).trim(), displayMode: false };
  }
  return { latex: raw, displayMode: null };
}

export function localizedLabel(item: { ru: string; en: string }, lang: SupportedLang): string {
  return lang === 'en' ? item.en : item.ru;
}
