import type { ThemeBaseColors } from '../types';

export type ChemistryFormat = 'smiles' | 'molfile';

export interface SmilesEntry {
  /** Raw SMILES string or MDL Molfile text. */
  smiles: string;
  title: string;
  /** 1-based line number inside the fenced block. */
  line: number;
  format?: ChemistryFormat;
}

export interface SmilesDrawOptions {
  /** Scale bonds up to max average bond length (mutually exclusive with high-res mode). */
  inflateToMaxAVBL: boolean;
  /** Scale bonds up to max average bond length in high resolution (mutually exclusive). */
  inflateToHighResAVBL: boolean;
  /** Put chiral descriptor text just below the molecule. */
  chiralTextBelowMolecule: boolean;
  /** Put chiral descriptor text just above the molecule. */
  chiralTextAboveMolecule: boolean;
  /** Put chiral descriptor text at the top of the frame. */
  chiralTextOnFrameTop: boolean;
  /** Put chiral descriptor text at the bottom of the frame. */
  chiralTextOnFrameBottom: boolean;
  /** Allow overlapping labels/bonds (disable tabu avoidance). */
  noTabus: boolean;
  /** Show 0-based atom index numbers. */
  showAtomNumber: boolean;
  /** Show 0-based bond index numbers. */
  showBondNumber: boolean;
  /** Highlight query features (fragment only). */
  highlightQueryFeatures: boolean;
  /** Show atom-to-atom reaction mapping numbers. */
  showMapping: boolean;
  /** Show molecular formula under the structure. */
  showFormula: boolean;
  /** Hide chiral descriptor text. */
  suppressChiralText: boolean;
  /** Hide CIP stereochemistry parity labels (R/S, E/Z). */
  suppressCIPParity: boolean;
  /** Hide ESR annotations (abs, or, &). */
  suppressESR: boolean;
  /** Show all symmetry ranks. */
  showSymmetryAny: boolean;
  /** Show simple symmetry ranks. */
  showSymmetrySimple: boolean;
  /** Show stereo-heterotopicity symmetry ranks. */
  showSymmetryStereoHeterotopicity: boolean;
  /** Disable stereochemistry ambiguity/problem warnings. */
  noStereoProblem: boolean;
  /** Disable implicit heteroatom label coloring (render monochrome). */
  noImplicitAtomLabelColors: boolean;
  /** Disable coloring of ESR and CIP annotations. */
  noColorOnESRAndCIP: boolean;
  /** Do not draw implicit hydrogens. */
  noImplicitHydrogen: boolean;
  /** Render C-C bonds in muted gray to highlight heteroatoms. */
  drawBondsInGray: boolean;
  /** Do not draw carbon symbol with superscript custom labels. */
  noCarbonLabelWithCustomLabel: boolean;
  /** Do not draw atom custom labels. */
  noAtomCustomLabels: boolean;
  /** Multiplier for atom label font size. */
  textScale: number;
}

export const DEFAULT_SMILES_DRAW_OPTIONS: SmilesDrawOptions = {
  inflateToMaxAVBL: true,
  inflateToHighResAVBL: false,
  chiralTextBelowMolecule: true,
  chiralTextAboveMolecule: false,
  chiralTextOnFrameTop: false,
  chiralTextOnFrameBottom: false,
  noTabus: false,
  showAtomNumber: false,
  showBondNumber: false,
  highlightQueryFeatures: false,
  showMapping: false,
  showFormula: true,
  suppressChiralText: true,
  suppressCIPParity: false,
  suppressESR: true,
  showSymmetryAny: false,
  showSymmetrySimple: false,
  showSymmetryStereoHeterotopicity: false,
  noStereoProblem: true,
  noImplicitAtomLabelColors: false,
  noColorOnESRAndCIP: false,
  noImplicitHydrogen: false,
  drawBondsInGray: false,
  noCarbonLabelWithCustomLabel: true,
  noAtomCustomLabels: true,
  textScale: 1.05,
};

export function normalizeChemistryDrawOptions(
  raw?: Partial<SmilesDrawOptions> | null,
): SmilesDrawOptions {
  const merged: SmilesDrawOptions = { ...DEFAULT_SMILES_DRAW_OPTIONS };
  if (!raw || typeof raw !== 'object') return merged;

  for (const key of Object.keys(DEFAULT_SMILES_DRAW_OPTIONS) as Array<keyof SmilesDrawOptions>) {
    if (key === 'textScale') {
      const num = Number(raw.textScale);
      merged.textScale = Number.isFinite(num)
        ? Math.min(1.5, Math.max(0.75, Math.round(num * 100) / 100))
        : DEFAULT_SMILES_DRAW_OPTIONS.textScale;
    } else if (typeof raw[key] === 'boolean') {
      merged[key] = raw[key];
    }
  }
  if (merged.inflateToHighResAVBL && merged.inflateToMaxAVBL) {
    merged.inflateToMaxAVBL = false;
  }
  return merged;
}

export interface SmilesThemePalette {
  FOREGROUND: string;
  BACKGROUND: string;
  C: string;
  O: string;
  N: string;
  F: string;
  CL: string;
  BR: string;
  I: string;
  P: string;
  S: string;
  B: string;
  SI: string;
  H: string;
  META: string;
  GRAY: string;
  BOND_NUM: string;
}

export interface SmilesSvgCardItem {
  svg: string;
  width: number;
  height: number;
  title: string;
  formula?: string;
}

export interface OclMolecule {
  toSVG(
    width: number,
    height: number,
    id?: string,
    options?: Record<string, unknown>,
  ): string;
  getMolecularFormula(): { formula: string };
}

/**
 * Minimal structural typing over the dynamically imported `openchemlib` module
 * so consumers never import `openchemlib` statically.
 */
export interface OpenChemLibModule {
  Molecule: {
    fromSmiles(smiles: string): OclMolecule;
    fromMolfile(molfile: string): OclMolecule;
  };
}

let cachedModulePromise: Promise<OpenChemLibModule> | null = null;

/**
 * Dynamically imports `openchemlib` once per session on first demand.
 * On failure the cached promise is cleared so retrying actually re-attempts loading.
 */
export function loadOpenChemLib(): Promise<OpenChemLibModule> {
  if (!cachedModulePromise) {
    cachedModulePromise = import('openchemlib')
      .then((mod) => {
        const raw = mod as unknown as {
          default?: OpenChemLibModule;
          Molecule?: OpenChemLibModule['Molecule'];
        };
        const resolved = raw.Molecule ? (raw as OpenChemLibModule) : raw.default;
        if (
          !resolved?.Molecule ||
          typeof resolved.Molecule.fromSmiles !== 'function' ||
          typeof resolved.Molecule.fromMolfile !== 'function'
        ) {
          throw new Error('Invalid openchemlib module exports');
        }
        return resolved;
      })
      .catch((err) => {
        cachedModulePromise = null;
        throw err;
      });
  }
  return cachedModulePromise;
}

export function resetOpenChemLibLoader(): void {
  cachedModulePromise = null;
}

/**
 * Maps UI drawing options to OpenChemLib `Molecule.toSVG` options.
 */
export function toOpenChemLibSvgOptions(opts: SmilesDrawOptions): Record<string, unknown> {
  return {
    autoCrop: true,
    autoCropMargin: 14,
    inflateToMaxAVBL: opts.inflateToMaxAVBL,
    inflateToHighResAVBL: opts.inflateToHighResAVBL,
    chiralTextBelowMolecule: opts.chiralTextBelowMolecule,
    chiralTextAboveMolecule: opts.chiralTextAboveMolecule,
    chiralTextOnFrameTop: opts.chiralTextOnFrameTop,
    chiralTextOnFrameBottom: opts.chiralTextOnFrameBottom,
    noTabus: opts.noTabus,
    showAtomNumber: opts.showAtomNumber,
    showBondNumber: opts.showBondNumber,
    highlightQueryFeatures: opts.highlightQueryFeatures,
    showMapping: opts.showMapping,
    suppressChiralText: opts.suppressChiralText,
    suppressCIPParity: opts.suppressCIPParity,
    suppressESR: opts.suppressESR,
    showSymmetryAny: opts.showSymmetryAny,
    showSymmetrySimple: opts.showSymmetrySimple,
    showSymmetryStereoHeterotopicity: opts.showSymmetryStereoHeterotopicity,
    noStereoProblem: opts.noStereoProblem,
    noImplicitAtomLabelColors: opts.noImplicitAtomLabelColors,
    noColorOnESRAndCIP: opts.noColorOnESRAndCIP,
    noImplicitHydrogen: opts.noImplicitHydrogen,
    drawBondsInGray: opts.drawBondsInGray,
    noCarbonLabelWithCustomLabel: opts.noCarbonLabelWithCustomLabel,
    noAtomCustomLabels: opts.noAtomCustomLabels,
    factorTextSize: Number.isFinite(opts.textScale)
      ? Math.min(1.6, Math.max(0.7, opts.textScale))
      : 1.05,
  };
}

/**
 * Parses a fenced `smiles` code block into molecule entries.
 * Supports:
 *   - single SMILES line
 *   - multiple molecules, one per line
 *   - inline title separated by whitespace (`CCO Ethanol`)
 *   - comment title line immediately above a molecule (`# Caffeine\nCN1C=NC2=C1C(=O)N(C(=O)N2C)C`)
 */
export function parseSmilesBlock(spec: string): SmilesEntry[] {
  const lines = (spec || '').replace(/\r\n?/g, '\n').split('\n');
  const entries: SmilesEntry[] = [];
  let pendingTitle = '';

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      pendingTitle = '';
      continue;
    }
    if (trimmed.startsWith('#')) {
      pendingTitle = trimmed.slice(1).trim();
      continue;
    }

    const match = trimmed.match(/^(\S+)(?:\s+(.*))?$/);
    if (!match) continue;
    const smiles = match[1];
    const inlineTitle = (match[2] ?? '').trim();
    entries.push({
      smiles,
      title: inlineTitle || pendingTitle,
      line: i + 1,
      format: 'smiles',
    });
    pendingTitle = '';
  }

  return entries;
}

/**
 * Parses a fenced `molfile` / `mol` / `sdf` code block into molecule entries.
 * Supports single MDL V2000/V3000 molfiles and multi-record SDF blocks separated by `$$$$`.
 */
export function parseMolfileBlock(spec: string): SmilesEntry[] {
  const normalized = (spec || '').replace(/\r\n?/g, '\n');
  if (!normalized.trim()) return [];

  const entries: SmilesEntry[] = [];
  const rawLines = normalized.split('\n');
  let blockStart = 0;

  const pushRecord = (startIdx: number, endIdx: number) => {
    const slice = rawLines.slice(startIdx, endIdx);
    // Trim leading/trailing completely empty separator lines while preserving line-1 header inside the record
    let firstNonBlank = 0;
    while (firstNonBlank < slice.length && slice[firstNonBlank].trim() === '') {
      firstNonBlank++;
    }
    if (firstNonBlank >= slice.length) return;
    // Keep up to 1 leading empty line if it acts as the blank MDL title line before header/counts
    let recordStart = firstNonBlank;
    const countsLineIdx = slice.findIndex((l) => /\bV2000\b|\bV3000\b/.test(l));
    if (countsLineIdx >= 3) {
      recordStart = countsLineIdx - 3;
    }
    let lastNonBlank = slice.length - 1;
    while (lastNonBlank > recordStart && slice[lastNonBlank].trim() === '') {
      lastNonBlank--;
    }
    const recordLines = slice.slice(recordStart, lastNonBlank + 1);
    const body = recordLines.join('\n');
    if (!body.trim()) return;
    const title = (recordLines[0] ?? '').trim();
    entries.push({
      smiles: body,
      title,
      line: startIdx + recordStart + 1,
      format: 'molfile',
    });
  };

  for (let i = 0; i < rawLines.length; i++) {
    if (rawLines[i].trim() === '$$$$') {
      pushRecord(blockStart, i);
      blockStart = i + 1;
    }
  }
  pushRecord(blockStart, rawLines.length);

  return entries;
}

export function parseChemistryBlock(spec: string, format: ChemistryFormat): SmilesEntry[] {
  return format === 'molfile' ? parseMolfileBlock(spec) : parseSmilesBlock(spec);
}

/**
 * Builds a contrast-adapted CPK palette matching the active application theme
 * (light vs dark family).
 */
export function buildSmilesThemePalette(
  base: Pick<ThemeBaseColors, 'bgCanvas' | 'textPrimary' | 'textSecondary' | 'textMuted'>,
  isDark: boolean,
  transparent = true,
): SmilesThemePalette {
  const bg = transparent ? 'transparent' : base.bgCanvas;
  if (isDark) {
    return {
      FOREGROUND: base.textPrimary,
      BACKGROUND: bg,
      C: base.textPrimary,
      O: '#f87171',
      N: '#60a5fa',
      F: '#2dd4bf',
      CL: '#4ade80',
      BR: '#fb923c',
      I: '#c084fc',
      P: '#fdba74',
      S: '#facc15',
      B: '#fbbf24',
      SI: '#fbbf24',
      H: base.textSecondary,
      META: '#fb7185',
      GRAY: base.textMuted || '#94a3b8',
      BOND_NUM: '#34d399',
    };
  }
  return {
    FOREGROUND: base.textPrimary,
    BACKGROUND: bg,
    C: base.textPrimary,
    O: '#c82333',
    N: '#1d4ed8',
    F: '#0f766e',
    CL: '#047857',
    BR: '#9a3412',
    I: '#6d28d9',
    P: '#c2410c',
    S: '#a16207',
    B: '#b45309',
    SI: '#b45309',
    H: base.textSecondary,
    META: '#991b1b',
    GRAY: base.textMuted || '#64748b',
    BOND_NUM: '#15803d',
  };
}

/**
 * Default OpenChemLib `rgb(r,g,b)` atom/bond/annotation colors mapped to palette keys.
 */
const OCL_RGB_TO_KEY: Record<string, keyof SmilesThemePalette> = {
  '0,0,0': 'C',
  '255,13,13': 'O',
  '48,80,248': 'N',
  '144,224,80': 'F',
  '31,240,31': 'CL',
  '166,41,41': 'BR',
  '148,0,148': 'I',
  '255,128,0': 'P',
  '205,205,38': 'S',
  '223,186,149': 'SI',
  '224,159,159': 'B',
  '160,0,0': 'META',
  '128,128,128': 'GRAY',
  '0,128,0': 'BOND_NUM',
};

/**
 * Recolors an OpenChemLib SVG string to match the active theme palette and strips
 * invisible `.event` hit-target primitives and embedded `<style>` tags.
 *
 * Carbon bonds/labels become `currentColor` instead of a baked hex: the color
 * inherits from the card text, which the theme drives on screen and the print
 * stylesheet overrides (`--text-primary: #0f172a`) on paper — so a dark-theme
 * print no longer produces invisible near-white skeletons.
 */
export function applySmilesThemeToSvg(
  svgMarkup: string,
  palette: SmilesThemePalette,
): { svg: string; width: number; height: number } {
  let svg = svgMarkup
    // Drop invisible interactive hit-target lines/circles emitted by OpenChemLib
    .replace(/<(?:line|circle)[^>]*class="event"[^>]*\/>/gi, '')
    // Replace embedded <style> block with inherited root SVG attributes (smaller, avoids scoped style quirks)
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(
      /<svg\b([^>]*)>/i,
      '<svg$1 font-family="system-ui, -apple-system, BlinkMacSystemFont, sans-serif" stroke-linecap="round" stroke-linejoin="round">',
    )
    // Replace OCL rgb(...) bond, wedge, heteroatom, and annotation colors with theme palette hues
    .replace(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/gi, (full, r, g, b) => {
      const key = OCL_RGB_TO_KEY[`${r},${g},${b}`];
      if (!key) return full;
      return key === 'C' ? 'currentColor' : palette[key];
    })
    // Normalize any bare black stroke/fill
    .replace(/\b(stroke|fill)="#(?:000|000000)"/gi, `$1="currentColor"`);

  const vbMatch = svg.match(/viewBox="([^"]+)"/i);
  const wMatch = svg.match(/\bwidth="([0-9.]+)(?:px)?"/i);
  const hMatch = svg.match(/\bheight="([0-9.]+)(?:px)?"/i);
  const vbParts = vbMatch ? vbMatch[1].trim().split(/[\s,]+/).map(Number) : [];
  const width =
    vbParts.length === 4 && Number.isFinite(vbParts[2]) && vbParts[2] > 0
      ? Math.round(vbParts[2])
      : wMatch
        ? Math.round(Number(wMatch[1]) || 240)
        : 240;
  const height =
    vbParts.length === 4 && Number.isFinite(vbParts[3]) && vbParts[3] > 0
      ? Math.round(vbParts[3])
      : hMatch
        ? Math.round(Number(hMatch[1]) || 180)
        : 180;

  return { svg, width, height };
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function extractSvgInner(svgMarkup: string): { viewBox: string; inner: string; width: number; height: number } {
  const vbMatch = svgMarkup.match(/viewBox="([^"]+)"/i);
  const wMatch = svgMarkup.match(/\bwidth="([0-9.]+)(?:px)?"/i);
  const hMatch = svgMarkup.match(/\bheight="([0-9.]+)(?:px)?"/i);
  const vbParts = vbMatch ? vbMatch[1].trim().split(/[\s,]+/).map(Number) : [];
  const width = vbParts.length === 4 && Number.isFinite(vbParts[2]) && vbParts[2] > 0
    ? vbParts[2]
    : wMatch ? Number(wMatch[1]) || 300 : 300;
  const height = vbParts.length === 4 && Number.isFinite(vbParts[3]) && vbParts[3] > 0
    ? vbParts[3]
    : hMatch ? Number(hMatch[1]) || 240 : 240;
  const viewBox = vbMatch ? vbMatch[1] : `0 0 ${width} ${height}`;
  const inner = svgMarkup
    .replace(/^[\s\S]*?<svg[^>]*>/i, '')
    .replace(/<\/svg>\s*$/i, '');
  return { viewBox, inner, width, height };
}

/**
 * Generates a safe filename stem from the first molecule title (or fallback).
 */
export function buildSmilesExportFilename(entries: readonly SmilesEntry[], fallback = 'molecule'): string {
  const raw = (entries.find((e) => e.title)?.title || fallback)
    .toLowerCase()
    .replace(/[^a-zа-яё0-9_-]+/gi, '-')
    .replace(/^-+|-+$/g, '');
  return `${raw || fallback}.svg`;
}

/**
 * Composes one or more rendered molecule SVGs into a single standalone SVG document
 * with the active theme background and optional titles/formulas.
 */
export function composeSmilesExportSvg(
  items: readonly SmilesSvgCardItem[],
  opts: { bgColor: string; fgColor: string; mutedColor: string },
): string {
  if (items.length === 0) return '';
  const pad = 20;
  const captionH = 26;

  // standalone files have no app stylesheet: resolve currentColor to the
  // export foreground so bonds stay visible on the baked background
  const innerOf = (svgMarkup: string) => extractSvgInner(svgMarkup).inner.replaceAll('currentColor', opts.fgColor);

  if (items.length === 1) {
    const item = items[0];
    const extracted = extractSvgInner(item.svg);
    const hasCaption = Boolean(item.title || item.formula);
    const totalW = Math.round(extracted.width + pad * 2);
    const totalH = Math.round(extracted.height + pad * 2 + (hasCaption ? captionH : 0));
    const captionText = [item.title, item.formula].filter(Boolean).join(' · ');
    return [
      '<?xml version="1.0" encoding="UTF-8"?>',
      `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}">`,
      `<rect width="${totalW}" height="${totalH}" fill="${escapeXml(opts.bgColor)}"/>`,
      `<svg x="${pad}" y="${pad}" width="${extracted.width}" height="${extracted.height}" viewBox="${escapeXml(extracted.viewBox)}">${innerOf(item.svg)}</svg>`,
      hasCaption
        ? `<text x="${totalW / 2}" y="${totalH - 12}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="${escapeXml(opts.fgColor)}">${escapeXml(captionText)}</text>`
        : '',
      '</svg>',
    ].filter(Boolean).join('\n');
  }

  const cols = Math.min(3, items.length);
  const rows = Math.ceil(items.length / cols);
  const cellW = Math.max(...items.map((it) => Math.max(240, extractSvgInner(it.svg).width))) + pad * 2;
  const cellH = Math.max(...items.map((it) => Math.max(180, extractSvgInner(it.svg).height))) + pad * 2 + captionH;
  const totalW = Math.round(cols * cellW);
  const totalH = Math.round(rows * cellH);

  const cells = items.map((item, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const ox = col * cellW;
    const oy = row * cellH;
    const extracted = extractSvgInner(item.svg);
    const sx = ox + (cellW - extracted.width) / 2;
    const sy = oy + pad;
    const label = [item.title, item.formula].filter(Boolean).join(' · ');
    return [
      `<g>`,
      `<svg x="${Math.round(sx)}" y="${Math.round(sy)}" width="${extracted.width}" height="${extracted.height}" viewBox="${escapeXml(extracted.viewBox)}">${innerOf(item.svg)}</svg>`,
      label
        ? `<text x="${Math.round(ox + cellW / 2)}" y="${Math.round(oy + cellH - 12)}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="600" fill="${escapeXml(opts.mutedColor)}">${escapeXml(label)}</text>`
        : '',
      `</g>`,
    ].filter(Boolean).join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}">`,
    `<rect width="${totalW}" height="${totalH}" fill="${escapeXml(opts.bgColor)}"/>`,
    ...cells,
    '</svg>',
  ].join('\n');
}
