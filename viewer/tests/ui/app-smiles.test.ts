// @vitest-environment happy-dom
import { describe, expect, it, afterEach, vi, beforeEach } from 'vitest';

const parseCalls: string[] = [];
const svgOptionCalls: Array<Record<string, unknown>> = [];
let shouldFailLoad = false;

vi.mock('openchemlib', () => {
  const makeMol = (formula: string) => ({
    getMolecularFormula() {
      return { formula };
    },
    toSVG(_width: number, _height: number, id = 'm', opts: Record<string, unknown> = {}) {
      svgOptionCalls.push({ ...opts });
      const parts = [
        `<svg id="${id}" xmlns="http://www.w3.org/2000/svg" width="180px" height="120px" viewBox="0 0 180 120">`,
        `<style> #${id} text {font-family: sans-serif;} </style>`,
        `<line x1="10" y1="20" x2="60" y2="20" stroke="${opts.drawBondsInGray ? 'rgb(128,128,128)' : 'rgb(0,0,0)'}" stroke-width="1.44" />`,
        `<text x="65" y="24" fill="${opts.noImplicitAtomLabelColors ? 'rgb(0,0,0)' : 'rgb(255,13,13)'}">O</text>`,
      ];
      if (opts.showAtomNumber) {
        parts.push(`<text x="12" y="16" fill="rgb(160,0,0)">1</text>`);
      }
      parts.push(
        `<line id="${id}:Bond:0" class="event" x1="10" y1="20" x2="60" y2="20" opacity="0" />`,
        `<circle id="${id}:Atom:0" class="event" cx="10" cy="20" r="8" opacity="0" />`,
        `</svg>`,
      );
      return parts.join('\n');
    },
  });

  const mockModule = {
    Molecule: {
      fromSmiles(smiles: string) {
        parseCalls.push(`smiles:${smiles}`);
        if (smiles.includes('invalid')) {
          throw new Error('Syntax error in SMILES');
        }
        return makeMol(smiles === 'CCO' ? 'C2H6O' : 'H2O');
      },
      fromMolfile(molfile: string) {
        parseCalls.push(`molfile:${molfile.slice(0, 12)}`);
        if (!molfile.includes('V2000') && !molfile.includes('V3000')) {
          throw new Error('Invalid molfile');
        }
        return makeMol('C3H6O3');
      },
    },
  };

  return new Proxy(mockModule, {
    get(target, prop) {
      if (shouldFailLoad && prop === 'Molecule') return undefined;
      return (target as Record<PropertyKey, unknown>)[prop];
    },
  });
});

import '../../src/components/common/app-smiles/app-smiles';
import type { AppSmiles } from '../../src/components/common/app-smiles/app-smiles';
import '../../src/components/common/app-markdown/app-markdown';
import type { AppMarkdown } from '../../src/components/common/app-markdown/app-markdown';
import '../../src/components/viewer/viewer-chemistry-settings/viewer-chemistry-settings';
import type { ViewerChemistrySettings } from '../../src/components/viewer/viewer-chemistry-settings/viewer-chemistry-settings';
import '../../src/components/viewer/viewer-chemistry-builder/viewer-chemistry-builder';
import type {
  ChemistryInsertDetail,
  ViewerChemistryBuilder,
} from '../../src/components/viewer/viewer-chemistry-builder/viewer-chemistry-builder';
import { resetOpenChemLibLoader } from '../../src/domain/smiles';
import { store } from '../../src/state/store';
import { STORYBOOK_ENTRIES } from '../../src/components/viewer/viewer-storybook-modal/viewer-storybook-modal';

async function flush() {
  await Promise.resolve();
  await Promise.resolve();
  await new Promise((r) => setTimeout(r, 0));
}

beforeEach(() => {
  parseCalls.length = 0;
  svgOptionCalls.length = 0;
  shouldFailLoad = false;
  resetOpenChemLibLoader();
  store.resetChemistryDrawOptions();
});

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<app-smiles> (OpenChemLib)', () => {
  it('lazily loads openchemlib, renders multiple molecules, strips event targets, and preserves valid siblings on error', async () => {
    const el = document.createElement('app-smiles') as AppSmiles;
    el.spec = '# Ethanol\nCCO\n# Bad\nC1((invalid\n# Water\nO';
    document.body.appendChild(el);
    await el.updateComplete;
    await flush();
    await el.updateComplete;

    const sr = el.shadowRoot!;
    expect(sr.querySelectorAll('.smiles-mol-tile')).toHaveLength(2);
    expect(sr.querySelectorAll('.smiles-mol-error')).toHaveLength(1);
    expect(sr.querySelector('.smiles-errors')).toBeTruthy();
    expect(sr.textContent).toContain('Ethanol');
    expect(sr.textContent).toContain('C2H6O');
    expect(sr.querySelectorAll('.event')).toHaveLength(0);
  });

  it('redraws with updated theme colors on theme switch without re-parsing SMILES', async () => {
    const origTheme = store.customization.theme;
    try {
      store.setTheme('light');
      const el = document.createElement('app-smiles') as AppSmiles;
      el.spec = 'CCO Ethanol';
      document.body.appendChild(el);
      await el.updateComplete;
      await flush();
      await el.updateComplete;

      expect(parseCalls).toHaveLength(1);
      const htmlLight = el.shadowRoot!.querySelector('.smiles-mol-svg-wrap')?.innerHTML ?? '';
      expect(htmlLight).toContain('O');
      const lightOxygen = htmlLight.match(/fill="([^"]+)"[^>]*>O</i)?.[1] ?? '';
      expect(lightOxygen).toBeTruthy();

      store.setTheme('dark');
      await el.updateComplete;
      await flush();
      await el.updateComplete;

      const htmlDark = el.shadowRoot!.querySelector('.smiles-mol-svg-wrap')?.innerHTML ?? '';
      const darkOxygen = htmlDark.match(/fill="([^"]+)"[^>]*>O</i)?.[1] ?? '';
      expect(darkOxygen).toBeTruthy();
      expect(darkOxygen).not.toBe(lightOxygen);
      expect(parseCalls).toHaveLength(1);
    } finally {
      store.setTheme(origTheme);
    }
  });

  it('switches to the light palette for printing and restores the theme palette after', async () => {
    const origTheme = store.customization.theme;
    try {
      store.setTheme('dark');
      const el = document.createElement('app-smiles') as AppSmiles;
      el.spec = 'CCO';
      document.body.appendChild(el);
      await el.updateComplete;
      await flush();
      await el.updateComplete;

      const wrapHtml = () => el.shadowRoot!.querySelector('.smiles-mol-svg-wrap')?.innerHTML ?? '';
      const bondStroke = (html: string) => html.match(/stroke="([^"]+)"/i)?.[1] ?? '';

      // dark theme: the carbon bond uses the dark textPrimary
      expect(bondStroke(wrapHtml())).toBe('#f8fafc');

      window.dispatchEvent(new Event('beforeprint'));
      await el.updateComplete;
      await flush();
      await el.updateComplete;
      // print palette: the light theme's dark carbon skeleton on white paper
      expect(bondStroke(wrapHtml())).toBe('#0f172a');

      window.dispatchEvent(new Event('afterprint'));
      await el.updateComplete;
      await flush();
      await el.updateComplete;
      expect(bondStroke(wrapHtml())).toBe('#f8fafc');
      expect(parseCalls).toHaveLength(1); // redraws reuse the molecule cache
    } finally {
      store.setTheme(origTheme);
    }
  });

  it('toggles source view and dispatches smiles-expand event', async () => {
    const el = document.createElement('app-smiles') as AppSmiles;
    el.spec = '# Water\nO';
    let expandedTitle = '';
    el.addEventListener('smiles-expand', (e: Event) => {
      expandedTitle = (e as CustomEvent<{ title: string }>).detail.title;
    });
    document.body.appendChild(el);
    await el.updateComplete;
    await flush();
    await el.updateComplete;

    const sr = el.shadowRoot!;
    (sr.querySelector('.smiles-expand-btn') as HTMLButtonElement).click();
    expect(expandedTitle).toBe('Water');

    const toggleBtn = sr.querySelectorAll<HTMLButtonElement>('.smiles-tool-btn');
    const sourceBtn = Array.from(toggleBtn).find(
      (b) => b.getAttribute('aria-label')?.toLowerCase().includes('source') || b.getAttribute('title')?.includes('SMILES'),
    );
    sourceBtn!.click();
    await el.updateComplete;
    expect(sr.querySelector('.smiles-source-pre')?.textContent).toContain('# Water');
  });

  it('shows retry UI on dynamic load failure and recovers on retry', async () => {
    shouldFailLoad = true;
    const el = document.createElement('app-smiles') as AppSmiles;
    el.spec = 'CCO';
    document.body.appendChild(el);
    await el.updateComplete;
    await flush();
    await el.updateComplete;

    const sr = el.shadowRoot!;
    const retryBtn = sr.querySelector('.smiles-retry-btn') as HTMLButtonElement | null;
    expect(retryBtn).toBeTruthy();

    shouldFailLoad = false;
    retryBtn!.click();
    await el.updateComplete;
    await flush();
    await el.updateComplete;

    expect(sr.querySelectorAll('.smiles-mol-tile')).toHaveLength(1);
  });

  it('renders molfile blocks with Molfile badge and routes molfile/mol/sdf fences', async () => {
    const sampleMol = [
      'Lactic Acid',
      '  OpenChemLib',
      '',
      '  1  0  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      'M  END',
    ].join('\n');

    const el = document.createElement('app-smiles') as AppSmiles;
    el.format = 'molfile';
    el.spec = sampleMol;
    document.body.appendChild(el);
    await el.updateComplete;
    await flush();
    await el.updateComplete;

    const sr = el.shadowRoot!;
    expect(parseCalls).toHaveLength(1);
    expect(parseCalls[0].startsWith('molfile:')).toBe(true);
    expect(sr.textContent).toContain('Molfile');
    expect(sr.textContent).toContain('Lactic Acid');
    expect(sr.textContent).toContain('C3H6O3');

    const md = document.createElement('app-markdown') as AppMarkdown;
    md.content = [
      '```smiles\nCCO\n```',
      '```smi\nO\n```',
      `\`\`\`molfile\n${sampleMol}\n\`\`\``,
      `\`\`\`mol\n${sampleMol}\n\`\`\``,
      `\`\`\`sdf\n${sampleMol}\n$$$$\n\`\`\``,
    ].join('\n\n');
    document.body.appendChild(md);
    await md.updateComplete;

    const nodes = md.shadowRoot!.querySelectorAll('app-smiles');
    expect(nodes).toHaveLength(5);
    expect((nodes[2] as AppSmiles).format).toBe('molfile');
    expect((nodes[3] as AppSmiles).format).toBe('molfile');
    expect((nodes[4] as AppSmiles).format).toBe('molfile');
  });

  it('opens drawing options popover, live-redraws without re-parsing, hides formula, and resets', async () => {
    const el = document.createElement('app-smiles') as AppSmiles;
    el.spec = 'CCO Ethanol';
    document.body.appendChild(el);
    await el.updateComplete;
    await flush();
    await el.updateComplete;

    const sr = el.shadowRoot!;
    expect(parseCalls).toHaveLength(1);
    expect(sr.querySelector('.smiles-mol-formula')?.textContent).toContain('C2H6O');

    const optBtn = sr.querySelector('.smiles-options-btn') as HTMLButtonElement;
    optBtn.click();
    await el.updateComplete;
    expect(sr.querySelector('.smiles-options-popover')).toBeTruthy();
    expect(sr.querySelectorAll('.smiles-options-popover input[type="checkbox"]')).toHaveLength(25);

    const highRes = sr.querySelector('input[data-opt="inflateToHighResAVBL"]') as HTMLInputElement;
    highRes.checked = true;
    highRes.dispatchEvent(new Event('change'));
    await el.updateComplete;
    const maxAvbl = sr.querySelector('input[data-opt="inflateToMaxAVBL"]') as HTMLInputElement;
    expect(maxAvbl.checked).toBe(false);

    const atomNum = sr.querySelector('input[data-opt="showAtomNumber"]') as HTMLInputElement;
    atomNum.checked = true;
    atomNum.dispatchEvent(new Event('change'));

    const grayBonds = sr.querySelector('input[data-opt="drawBondsInGray"]') as HTMLInputElement;
    grayBonds.checked = true;
    grayBonds.dispatchEvent(new Event('change'));

    const showFormula = sr.querySelector('input[data-opt="showFormula"]') as HTMLInputElement;
    showFormula.checked = false;
    showFormula.dispatchEvent(new Event('change'));

    await el.updateComplete;
    await flush();
    await el.updateComplete;

    // Must not re-parse cached molecule on option changes
    expect(parseCalls).toHaveLength(1);
    const lastOpts = svgOptionCalls[svgOptionCalls.length - 1];
    expect(lastOpts.inflateToHighResAVBL).toBe(true);
    expect(lastOpts.inflateToMaxAVBL).toBe(false);
    expect(lastOpts.showAtomNumber).toBe(true);
    expect(lastOpts.drawBondsInGray).toBe(true);
    expect(sr.querySelector('.smiles-mol-formula')).toBeNull();
    expect(optBtn.classList.contains('has-custom-opts')).toBe(true);

    const resetBtn = sr.querySelector('.smiles-options-reset') as HTMLButtonElement;
    expect(resetBtn).toBeTruthy();
    resetBtn.click();
    await el.updateComplete;
    await flush();
    await el.updateComplete;

    expect(parseCalls).toHaveLength(1);
    expect(sr.querySelector('.smiles-mol-formula')?.textContent).toContain('C2H6O');
    expect(optBtn.classList.contains('has-custom-opts')).toBe(false);
  });

  it('reflects options-open attribute and flips popover upward when near viewport bottom', async () => {
    const el = document.createElement('app-smiles') as AppSmiles;
    el.spec = 'CCO Ethanol';
    document.body.appendChild(el);
    await el.updateComplete;
    await flush();
    await el.updateComplete;

    const sr = el.shadowRoot!;
    const optBtn = sr.querySelector('.smiles-options-btn') as HTMLButtonElement;
    const origRect = optBtn.getBoundingClientRect.bind(optBtn);
    const vh = window.innerHeight || 768;

    try {
      // Simulate a chemistry card at the very bottom of the viewport
      optBtn.getBoundingClientRect = () =>
        ({ top: vh - 40, bottom: vh - 12, left: 600, right: 628, width: 28, height: 28, x: 600, y: vh - 40, toJSON: () => ({}) }) as DOMRect;

      optBtn.click();
      await el.updateComplete;

      expect(el.hasAttribute('options-open')).toBe(true);
      const popover = sr.querySelector('.smiles-options-popover') as HTMLElement;
      expect(popover).toBeTruthy();
      expect(popover.dataset.placement).toBe('top');
      expect(popover.style.top).toBe('auto');
      expect(popover.style.bottom).toBeTruthy();

      // Close and reopen near the top of the viewport
      optBtn.click();
      await el.updateComplete;
      expect(el.hasAttribute('options-open')).toBe(false);

      optBtn.getBoundingClientRect = () =>
        ({ top: 40, bottom: 68, left: 600, right: 628, width: 28, height: 28, x: 600, y: 40, toJSON: () => ({}) }) as DOMRect;

      optBtn.click();
      await el.updateComplete;

      const popover2 = sr.querySelector('.smiles-options-popover') as HTMLElement;
      expect(popover2.dataset.placement).toBe('bottom');
      expect(popover2.style.bottom).toBe('auto');
      expect(popover2.style.top).toBeTruthy();
    } finally {
      optBtn.getBoundingClientRect = origRect;
    }
  });

  it('is routed by <app-markdown> in bare display-math mode and registered in Storybook', async () => {
    expect(STORYBOOK_ENTRIES.some((e) => e.id === 'smiles')).toBe(true);
    expect(STORYBOOK_ENTRIES.some((e) => e.id === 'chemistry-builder')).toBe(true);
    expect(STORYBOOK_ENTRIES.some((e) => e.id === 'chemistry-settings')).toBe(true);

    const md = document.createElement('app-markdown') as AppMarkdown;
    md.editable = true;
    md.annotatable = true;
    md.content = '```smiles\nCCO\n```\n\n```smi\nO\n```';
    document.body.appendChild(md);
    await md.updateComplete;
    await flush();

    const nodes = md.shadowRoot!.querySelectorAll('app-smiles');
    expect(nodes).toHaveLength(2);
    expect((nodes[0] as AppSmiles).bare).toBe(true);
    expect(nodes[0].shadowRoot!.querySelector('.smiles-bare')).toBeTruthy();
    expect(nodes[0].shadowRoot!.querySelector('.smiles-card')).toBeNull();

    const block = nodes[0].closest('.prose-block');
    expect(block?.classList.contains('is-smiles-block')).toBe(true);
    expect(block?.classList.contains('is-plot-block')).toBe(false);
  });

  it('syncs global default options from <viewer-chemistry-settings> to live <app-smiles> instances', async () => {
    const viewer = document.createElement('app-smiles') as AppSmiles;
    viewer.bare = true;
    viewer.spec = 'CCO Ethanol';
    document.body.appendChild(viewer);

    const settings = document.createElement('viewer-chemistry-settings') as ViewerChemistrySettings;
    document.body.appendChild(settings);

    await viewer.updateComplete;
    await settings.updateComplete;
    await flush();
    await viewer.updateComplete;

    const parseCountBefore = parseCalls.length;
    expect(parseCountBefore).toBe(2); // viewer + settings preview
    const bondNumCb = settings.shadowRoot!.querySelector('input[data-chem-opt="showBondNumber"]') as HTMLInputElement;
    expect(bondNumCb).toBeTruthy();
    bondNumCb.checked = true;
    bondNumCb.dispatchEvent(new Event('change'));

    await viewer.updateComplete;
    await flush();
    await viewer.updateComplete;

    expect(store.getChemistryDrawOptions().showBondNumber).toBe(true);
    expect(svgOptionCalls[svgOptionCalls.length - 1].showBondNumber).toBe(true);
    expect(parseCalls).toHaveLength(parseCountBefore);
  });

  it('filters templates and emits fenced markdown from <viewer-chemistry-builder>', async () => {
    const builder = document.createElement('viewer-chemistry-builder') as ViewerChemistryBuilder;
    builder.lang = 'ru';
    builder.open = true;
    document.body.appendChild(builder);
    await builder.updateComplete;
    await flush();
    await builder.updateComplete;

    // app-modal portals itself into app-modal-portal's nested .portal-shadow-host shadowRoot
    const portal = document.querySelector('app-modal-portal') as (HTMLElement & { updateComplete?: Promise<boolean> }) | null;
    if (portal?.updateComplete) await portal.updateComplete;
    const hosts = Array.from(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? []);
    const modal = hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-modal') ?? null;
    const root: ParentNode = modal ?? builder.shadowRoot!;
    const search = root.querySelector('.cb-search') as HTMLInputElement;
    expect(search).toBeTruthy();
    search.value = 'Кофеин';
    search.dispatchEvent(new Event('input'));
    await builder.updateComplete;

    const cards = root.querySelectorAll('.cb-tpl-card');
    expect(cards.length).toBeGreaterThanOrEqual(1);
    (cards[0] as HTMLButtonElement).click();
    await builder.updateComplete;

    let inserted: ChemistryInsertDetail | null = null;
    builder.addEventListener('chemistry-insert', (e: Event) => {
      inserted = (e as CustomEvent<ChemistryInsertDetail>).detail;
    });

    const insertBtn = root.querySelector('app-button[variant="primary"]') as HTMLElement;
    expect(insertBtn).toBeTruthy();
    insertBtn.click();

    expect(inserted).toBeTruthy();
    expect(inserted!.format).toBe('smiles');
    expect(inserted!.fencedMarkdown).toContain('```smiles');
    expect(inserted!.fencedMarkdown).toContain('CN1C=NC2=C1');
  });
});
