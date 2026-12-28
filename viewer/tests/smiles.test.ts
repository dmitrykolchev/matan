import { describe, expect, it } from 'vitest';
import {
  DEFAULT_SMILES_DRAW_OPTIONS,
  applySmilesThemeToSvg,
  buildSmilesExportFilename,
  buildSmilesThemePalette,
  composeSmilesExportSvg,
  parseMolfileBlock,
  parseSmilesBlock,
  toOpenChemLibSvgOptions,
} from '../src/domain/smiles.ts';

describe('SMILES domain helpers', () => {
  it('parses single, multiple, inline-titled, and comment-titled SMILES entries', () => {
    const spec = [
      '# Caffeine',
      'CN1C=NC2=C1C(=O)N(C(=O)N2C)C',
      '',
      'CCO Ethanol',
      '# Ignored after blank line',
      '',
      'c1ccccc1',
    ].join('\n');

    expect(parseSmilesBlock(spec)).toEqual([
      { smiles: 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C', title: 'Caffeine', line: 2, format: 'smiles' },
      { smiles: 'CCO', title: 'Ethanol', line: 4, format: 'smiles' },
      { smiles: 'c1ccccc1', title: '', line: 7, format: 'smiles' },
    ]);
  });

  it('builds distinct contrast-adapted palettes for light and dark theme families', () => {
    const lightBase = { bgCanvas: '#ffffff', textPrimary: '#111827', textSecondary: '#4b5563', textMuted: '#6b7280' };
    const darkBase = { bgCanvas: '#0f172a', textPrimary: '#f8fafc', textSecondary: '#cbd5e1', textMuted: '#94a3b8' };

    const light = buildSmilesThemePalette(lightBase, false, true);
    const dark = buildSmilesThemePalette(darkBase, true, true);
    const lightOpaque = buildSmilesThemePalette(lightBase, false, false);

    expect(light.BACKGROUND).toBe('transparent');
    expect(lightOpaque.BACKGROUND).toBe('#ffffff');
    expect(light.C).toBe('#111827');
    expect(dark.C).toBe('#f8fafc');
    expect(light.O).not.toBe(dark.O);
    expect(light.N).not.toBe(dark.N);
    expect(light.S).not.toBe(dark.S);
  });

  it('generates safe export filenames from the first titled molecule', () => {
    expect(buildSmilesExportFilename([{ smiles: 'CCO', title: 'Этанол (95%)', line: 1 }])).toBe(
      'этанол-95.svg',
    );
    expect(buildSmilesExportFilename([{ smiles: 'CCO', title: '', line: 1 }])).toBe('molecule.svg');
  });

  it('composes standalone SVG exports for single and multiple molecules', () => {
    const molA = '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"><line x1="1" y1="2" x2="10" y2="20" stroke="currentColor"/></svg>';
    const molB = '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="140" viewBox="0 0 180 140"><circle cx="90" cy="70" r="10"/></svg>';

    const single = composeSmilesExportSvg(
      [{ svg: molA, width: 200, height: 150, title: 'Water', formula: 'H2O' }],
      { bgColor: '#0f172a', fgColor: '#f8fafc', mutedColor: '#94a3b8' },
    );
    expect(single).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(single).toContain('fill="#0f172a"');
    expect(single).toContain('Water · H2O');
    // standalone exports resolve currentColor to the foreground (no stylesheet)
    expect(single).toContain('stroke="#f8fafc"');
    expect(single).not.toContain('currentColor');

    const multi = composeSmilesExportSvg(
      [
        { svg: molA, width: 200, height: 150, title: 'A <test>' },
        { svg: molB, width: 180, height: 140, title: 'B' },
      ],
      { bgColor: '#ffffff', fgColor: '#111827', mutedColor: '#475569' },
    );
    expect(multi).toContain('A &lt;test&gt;');
    expect(multi).toContain('<circle cx="90" cy="70" r="10"/>');
    expect(multi).toContain('fill="#ffffff"');
    expect(multi).toContain('stroke="#111827"');
    expect(multi).not.toContain('currentColor');
  });

  it('recolors OpenChemLib SVG heteroatoms and bonds and strips invisible event targets', () => {
    const raw = [
      '<svg id="sm-1" width="129px" height="140px" viewBox="99 53 129 140">',
      '<style> #sm-1 text {font-family: sans-serif;} </style>',
      '<text x="1" y="2" fill="rgb(255,13,13)">O</text>',
      '<text x="3" y="4" fill="rgb(48,80,248)">N</text>',
      '<line x1="1" y1="2" x2="3" y2="4" stroke="rgb(0,0,0)" />',
      '<polygon points="0,0 1,1 2,2" fill="rgb(0,0,0)" />',
      '<line id="sm-1:Bond:0" class="event" x1="1" y1="2" x2="3" y2="4" opacity="0" />',
      '<circle id="sm-1:Atom:0" class="event" cx="1" cy="2" r="8" opacity="0" />',
      '</svg>',
    ].join('\n');

    const dark = buildSmilesThemePalette(
      { bgCanvas: '#0f172a', textPrimary: '#f8fafc', textSecondary: '#cbd5e1', textMuted: '#94a3b8' },
      true,
      true,
    );
    const result = applySmilesThemeToSvg(raw, dark);

    expect(result.width).toBe(129);
    expect(result.height).toBe(140);
    expect(result.svg).toContain(`fill="${dark.O}"`);
    expect(result.svg).toContain(`fill="${dark.N}"`);
    // carbon bonds/labels inherit the text color: print stylesheets override
    // it to a dark value, so dark-theme prints keep visible skeletons
    expect(result.svg).toContain('stroke="currentColor"');
    expect(result.svg).toContain('fill="currentColor"');
    expect(result.svg).not.toContain(`stroke="${dark.C}"`);
    expect(result.svg).not.toContain('class="event"');
    expect(result.svg).not.toContain('rgb(255,13,13)');
  });

  it('recolors OpenChemLib annotation colors (meta, gray bonds, bond numbers)', () => {
    const raw = [
      '<svg id="sm-2" width="120px" height="80px" viewBox="0 0 120 80">',
      '<text x="1" y="10" fill="rgb(160,0,0)">S</text>',
      '<line x1="1" y1="2" x2="10" y2="2" stroke="rgb(128,128,128)" />',
      '<text x="5" y="15" fill="rgb(0,128,0)">0</text>',
      '</svg>',
    ].join('\n');

    const dark = buildSmilesThemePalette(
      { bgCanvas: '#0f172a', textPrimary: '#f8fafc', textSecondary: '#cbd5e1', textMuted: '#94a3b8' },
      true,
      true,
    );
    const result = applySmilesThemeToSvg(raw, dark);
    expect(result.svg).toContain(`fill="${dark.META}"`);
    expect(result.svg).toContain(`stroke="${dark.GRAY}"`);
    expect(result.svg).toContain(`fill="${dark.BOND_NUM}"`);
    expect(result.svg).not.toContain('rgb(160,0,0)');
    expect(result.svg).not.toContain('rgb(128,128,128)');
    expect(result.svg).not.toContain('rgb(0,128,0)');
  });

  it('parses single V2000 molfile and multi-record SDF blocks separated by $$$$', () => {
    const ethanol = [
      'Ethanol',
      '  OpenChemLib',
      '',
      '  3  2  0  0  0  0  0  0  0  0999 V2000',
      '   -0.8660    0.5000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
      '    0.8660    0.5000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      '  1  2  1  0  0  0  0',
      '  2  3  1  0  0  0  0',
      'M  END',
    ].join('\n');
    const water = [
      'Water',
      '  OpenChemLib',
      '',
      '  1  0  0  0  0  0  0  0  0  0999 V2000',
      '    0.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
      'M  END',
    ].join('\n');

    const single = parseMolfileBlock(ethanol);
    expect(single).toHaveLength(1);
    expect(single[0].title).toBe('Ethanol');
    expect(single[0].smiles).toContain('V2000');
    expect(single[0].smiles).toContain('M  END');

    const sdf = `${ethanol}\n>  <ID>\n1\n\n$$$$\n${water}\n$$$$\n`;
    const multi = parseMolfileBlock(sdf);
    expect(multi).toHaveLength(2);
    expect(multi[0].title).toBe('Ethanol');
    expect(multi[1].title).toBe('Water');
    expect(multi[1].smiles).toContain('V2000');
  });

  it('maps all 24 UI drawing options to OpenChemLib toSVG options', () => {
    const def = toOpenChemLibSvgOptions(DEFAULT_SMILES_DRAW_OPTIONS);
    expect(def.autoCrop).toBe(true);
    expect(def.inflateToMaxAVBL).toBe(true);
    expect(def.inflateToHighResAVBL).toBe(false);
    expect(def.chiralTextBelowMolecule).toBe(true);
    expect(def.chiralTextAboveMolecule).toBe(false);
    expect(def.chiralTextOnFrameTop).toBe(false);
    expect(def.chiralTextOnFrameBottom).toBe(false);
    expect(def.noTabus).toBe(false);
    expect(def.showAtomNumber).toBe(false);
    expect(def.showBondNumber).toBe(false);
    expect(def.highlightQueryFeatures).toBe(false);
    expect(def.showMapping).toBe(false);
    expect(def.suppressChiralText).toBe(true);
    expect(def.suppressCIPParity).toBe(false);
    expect(def.suppressESR).toBe(true);
    expect(def.showSymmetryAny).toBe(false);
    expect(def.showSymmetrySimple).toBe(false);
    expect(def.showSymmetryStereoHeterotopicity).toBe(false);
    expect(def.noStereoProblem).toBe(true);
    expect(def.noImplicitAtomLabelColors).toBe(false);
    expect(def.noColorOnESRAndCIP).toBe(false);
    expect(def.noImplicitHydrogen).toBe(false);
    expect(def.drawBondsInGray).toBe(false);
    expect(def.noCarbonLabelWithCustomLabel).toBe(true);
    expect(def.noAtomCustomLabels).toBe(true);

    const custom = toOpenChemLibSvgOptions({
      ...DEFAULT_SMILES_DRAW_OPTIONS,
      inflateToMaxAVBL: false,
      inflateToHighResAVBL: true,
      chiralTextBelowMolecule: false,
      chiralTextAboveMolecule: true,
      chiralTextOnFrameTop: true,
      chiralTextOnFrameBottom: true,
      noTabus: true,
      showAtomNumber: true,
      showBondNumber: true,
      highlightQueryFeatures: true,
      showMapping: true,
      suppressChiralText: false,
      suppressCIPParity: true,
      suppressESR: false,
      showSymmetryAny: true,
      showSymmetrySimple: true,
      showSymmetryStereoHeterotopicity: true,
      noStereoProblem: false,
      noImplicitAtomLabelColors: true,
      noColorOnESRAndCIP: true,
      noImplicitHydrogen: true,
      drawBondsInGray: true,
      noCarbonLabelWithCustomLabel: false,
      noAtomCustomLabels: false,
      textScale: 1.25,
    });
    expect(custom.inflateToMaxAVBL).toBe(false);
    expect(custom.inflateToHighResAVBL).toBe(true);
    expect(custom.chiralTextBelowMolecule).toBe(false);
    expect(custom.chiralTextAboveMolecule).toBe(true);
    expect(custom.chiralTextOnFrameTop).toBe(true);
    expect(custom.chiralTextOnFrameBottom).toBe(true);
    expect(custom.noTabus).toBe(true);
    expect(custom.showAtomNumber).toBe(true);
    expect(custom.showBondNumber).toBe(true);
    expect(custom.highlightQueryFeatures).toBe(true);
    expect(custom.showMapping).toBe(true);
    expect(custom.suppressChiralText).toBe(false);
    expect(custom.suppressCIPParity).toBe(true);
    expect(custom.suppressESR).toBe(false);
    expect(custom.showSymmetryAny).toBe(true);
    expect(custom.showSymmetrySimple).toBe(true);
    expect(custom.showSymmetryStereoHeterotopicity).toBe(true);
    expect(custom.noStereoProblem).toBe(false);
    expect(custom.noImplicitAtomLabelColors).toBe(true);
    expect(custom.noColorOnESRAndCIP).toBe(true);
    expect(custom.noImplicitHydrogen).toBe(true);
    expect(custom.drawBondsInGray).toBe(true);
    expect(custom.noCarbonLabelWithCustomLabel).toBe(false);
    expect(custom.noAtomCustomLabels).toBe(false);
    expect(custom.factorTextSize).toBe(1.25);
  });
});
