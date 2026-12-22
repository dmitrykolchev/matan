import { html } from 'lit';
import './viewer-latex-builder';

export default {
  title: 'Viewer/LatexBuilder',
  component: 'viewer-latex-builder',
};

export const EmptyDisplay = () => html`
  <viewer-latex-builder lang="ru" .open="${true}" initialDisplayMode></viewer-latex-builder>
`;

export const PrefilledFormula = () => html`
  <viewer-latex-builder
    lang="ru"
    .open="${true}"
    initialLatex="\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)"
    .initialDisplayMode="${true}"
  ></viewer-latex-builder>
`;

export const InlineMode = () => html`
  <viewer-latex-builder
    lang="en"
    .open="${true}"
    initialLatex="\\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}"
    .initialDisplayMode="${false}"
  ></viewer-latex-builder>
`;
