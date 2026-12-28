import type { ChemistryFormat } from '../../../domain/smiles';
import { DEMO_MOLFILE_LACTIC_ACID } from '../../common/app-smiles/app-smiles.story';

export type ChemistryCategoryId =
  | 'all'
  | 'hydrocarbons'
  | 'aromatics'
  | 'functional'
  | 'biomolecules'
  | 'drugs'
  | 'molfiles';

export interface ChemistryTemplateItem {
  id: string;
  category: Exclude<ChemistryCategoryId, 'all'>;
  format: ChemistryFormat;
  nameRu: string;
  nameEn: string;
  formula: string;
  spec: string;
  keywords: string[];
}

export interface ChemistryCategoryMeta {
  id: ChemistryCategoryId;
  labelRu: string;
  labelEn: string;
}

export const CHEMISTRY_CATEGORIES: readonly ChemistryCategoryMeta[] = [
  { id: 'all', labelRu: 'Все', labelEn: 'All' },
  { id: 'hydrocarbons', labelRu: 'Циклы и алканы', labelEn: 'Alkanes & rings' },
  { id: 'aromatics', labelRu: 'Ароматика', labelEn: 'Aromatics' },
  { id: 'functional', labelRu: 'Функц. группы', labelEn: 'Functional groups' },
  { id: 'biomolecules', labelRu: 'Биомолекулы', labelEn: 'Biomolecules' },
  { id: 'drugs', labelRu: 'Лекарства', labelEn: 'Drugs' },
  { id: 'molfiles', labelRu: 'Molfile / SDF', labelEn: 'Molfile / SDF' },
];

const MOLFILE_BENZENE = [
  'Benzene',
  '  MatanViewer',
  '',
  '  6  6  0  0  0  0  0  0  0  0999 V2000',
  '    0.0000    1.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
  '    0.8660    0.5000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
  '    0.8660   -0.5000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
  '    0.0000   -1.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
  '   -0.8660   -0.5000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
  '   -0.8660    0.5000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
  '  1  2  2  0  0  0  0',
  '  2  3  1  0  0  0  0',
  '  3  4  2  0  0  0  0',
  '  4  5  1  0  0  0  0',
  '  5  6  2  0  0  0  0',
  '  6  1  1  0  0  0  0',
  'M  END',
].join('\n');

const MOLFILE_ETHANOL = [
  'Ethanol',
  '  MatanViewer',
  '',
  '  3  2  0  0  0  0  0  0  0  0999 V2000',
  '   -0.8660    0.5000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
  '    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0',
  '    0.8660    0.5000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0',
  '  1  2  1  0  0  0  0',
  '  2  3  1  0  0  0  0',
  'M  END',
].join('\n');

export const CHEMISTRY_TEMPLATES: readonly ChemistryTemplateItem[] = [
  // Hydrocarbons & rings
  {
    id: 'methane',
    category: 'hydrocarbons',
    format: 'smiles',
    nameRu: 'Метан',
    nameEn: 'Methane',
    formula: 'CH4',
    spec: '# Метан\nC',
    keywords: ['alkane', 'gas', 'ch4', 'алкан'],
  },
  {
    id: 'propane',
    category: 'hydrocarbons',
    format: 'smiles',
    nameRu: 'Пропан',
    nameEn: 'Propane',
    formula: 'C3H8',
    spec: '# Пропан\nCCC',
    keywords: ['alkane', 'алкан'],
  },
  {
    id: 'cyclohexane',
    category: 'hydrocarbons',
    format: 'smiles',
    nameRu: 'Циклогексан',
    nameEn: 'Cyclohexane',
    formula: 'C6H12',
    spec: '# Циклогексан\nC1CCCCC1',
    keywords: ['ring', 'cycle', 'цикл'],
  },
  {
    id: 'cyclopentane',
    category: 'hydrocarbons',
    format: 'smiles',
    nameRu: 'Циклопентан',
    nameEn: 'Cyclopentane',
    formula: 'C5H10',
    spec: '# Циклопентан\nC1CCCC1',
    keywords: ['ring', 'cycle', 'цикл'],
  },
  {
    id: 'adamantane',
    category: 'hydrocarbons',
    format: 'smiles',
    nameRu: 'Адамантан',
    nameEn: 'Adamantane',
    formula: 'C10H16',
    spec: '# Адамантан\nC1C2CC3CC1CC(C2)C3',
    keywords: ['cage', 'diamond', 'каркас'],
  },
  {
    id: 'isoprene',
    category: 'hydrocarbons',
    format: 'smiles',
    nameRu: 'Изопрен',
    nameEn: 'Isoprene',
    formula: 'C5H8',
    spec: '# Изопрен\nCC(=C)C=C',
    keywords: ['diene', 'alkene', 'диен'],
  },

  // Aromatics & heterocycles
  {
    id: 'benzene',
    category: 'aromatics',
    format: 'smiles',
    nameRu: 'Бензол',
    nameEn: 'Benzene',
    formula: 'C6H6',
    spec: '# Бензол\nc1ccccc1',
    keywords: ['aromatic', 'ring', 'арен'],
  },
  {
    id: 'toluene',
    category: 'aromatics',
    format: 'smiles',
    nameRu: 'Толуол',
    nameEn: 'Toluene',
    formula: 'C7H8',
    spec: '# Толуол\nCc1ccccc1',
    keywords: ['aromatic', 'methylbenzene', 'арен'],
  },
  {
    id: 'naphthalene',
    category: 'aromatics',
    format: 'smiles',
    nameRu: 'Нафталин',
    nameEn: 'Naphthalene',
    formula: 'C10H8',
    spec: '# Нафталин\nc1ccc2ccccc2c1',
    keywords: ['aromatic', 'bicyclic', 'пау'],
  },
  {
    id: 'phenol',
    category: 'aromatics',
    format: 'smiles',
    nameRu: 'Фенол',
    nameEn: 'Phenol',
    formula: 'C6H6O',
    spec: '# Фенол\nOc1ccccc1',
    keywords: ['aromatic', 'alcohol', 'фенол'],
  },
  {
    id: 'aniline',
    category: 'aromatics',
    format: 'smiles',
    nameRu: 'Анилин',
    nameEn: 'Aniline',
    formula: 'C6H7N',
    spec: '# Анилин\nNc1ccccc1',
    keywords: ['aromatic', 'amine', 'амин'],
  },
  {
    id: 'pyridine',
    category: 'aromatics',
    format: 'smiles',
    nameRu: 'Пиридин',
    nameEn: 'Pyridine',
    formula: 'C5H5N',
    spec: '# Пиридин\nc1ccncc1',
    keywords: ['heterocycle', 'гетероцикл'],
  },
  {
    id: 'indole',
    category: 'aromatics',
    format: 'smiles',
    nameRu: 'Индол',
    nameEn: 'Indole',
    formula: 'C8H7N',
    spec: '# Индол\nc1ccc2[nH]ccc2c1',
    keywords: ['heterocycle', 'гетероцикл'],
  },
  {
    id: 'nitrobenzene',
    category: 'aromatics',
    format: 'smiles',
    nameRu: 'Нитробензол',
    nameEn: 'Nitrobenzene',
    formula: 'C6H5NO2',
    spec: '# Нитробензол\nO=[N+]([O-])c1ccccc1',
    keywords: ['nitro', 'нитро'],
  },

  // Functional groups
  {
    id: 'ethanol',
    category: 'functional',
    format: 'smiles',
    nameRu: 'Этанол',
    nameEn: 'Ethanol',
    formula: 'C2H6O',
    spec: '# Этанол\nCCO',
    keywords: ['alcohol', 'спирт'],
  },
  {
    id: 'acetone',
    category: 'functional',
    format: 'smiles',
    nameRu: 'Ацетон',
    nameEn: 'Acetone',
    formula: 'C3H6O',
    spec: '# Ацетон\nCC(=O)C',
    keywords: ['ketone', 'кетон'],
  },
  {
    id: 'acetic-acid',
    category: 'functional',
    format: 'smiles',
    nameRu: 'Уксусная кислота',
    nameEn: 'Acetic acid',
    formula: 'C2H4O2',
    spec: '# Уксусная кислота\nCC(=O)O',
    keywords: ['carboxylic', 'acid', 'кислота'],
  },
  {
    id: 'ethyl-acetate',
    category: 'functional',
    format: 'smiles',
    nameRu: 'Этилацетат',
    nameEn: 'Ethyl acetate',
    formula: 'C4H8O2',
    spec: '# Этилацетат\nCCOC(=O)C',
    keywords: ['ester', 'эфир'],
  },
  {
    id: 'dmso',
    category: 'functional',
    format: 'smiles',
    nameRu: 'ДМСО',
    nameEn: 'DMSO',
    formula: 'C2H6OS',
    spec: '# ДМСО\nCS(=O)C',
    keywords: ['sulfoxide', 'solvent', 'растворитель'],
  },
  {
    id: 'acetonitrile',
    category: 'functional',
    format: 'smiles',
    nameRu: 'Ацетонитрил',
    nameEn: 'Acetonitrile',
    formula: 'C2H3N',
    spec: '# Ацетонитрил\nCC#N',
    keywords: ['nitrile', 'solvent', 'нитрил'],
  },
  {
    id: 'benzoic-acid',
    category: 'functional',
    format: 'smiles',
    nameRu: 'Бензойная кислота',
    nameEn: 'Benzoic acid',
    formula: 'C7H6O2',
    spec: '# Бензойная кислота\nO=C(O)c1ccccc1',
    keywords: ['acid', 'aromatic', 'кислота'],
  },

  // Biomolecules
  {
    id: 'glycine',
    category: 'biomolecules',
    format: 'smiles',
    nameRu: 'Глицин',
    nameEn: 'Glycine',
    formula: 'C2H5NO2',
    spec: '# Глицин\nNCC(=O)O',
    keywords: ['amino acid', 'аминокислота'],
  },
  {
    id: 'l-alanine',
    category: 'biomolecules',
    format: 'smiles',
    nameRu: 'L-Аланин',
    nameEn: 'L-Alanine',
    formula: 'C3H7NO2',
    spec: '# L-Аланин\nC[C@H](N)C(=O)O',
    keywords: ['amino acid', 'chiral', 'аминокислота'],
  },
  {
    id: 'l-lactic-acid',
    category: 'biomolecules',
    format: 'smiles',
    nameRu: 'L-Молочная кислота',
    nameEn: 'L-Lactic acid',
    formula: 'C3H6O3',
    spec: '# L-Молочная кислота\nC[C@H](O)C(=O)O',
    keywords: ['chiral', 'hydroxy acid', 'стерео'],
  },
  {
    id: 'd-glucose',
    category: 'biomolecules',
    format: 'smiles',
    nameRu: 'D-Глюкоза',
    nameEn: 'D-Glucose',
    formula: 'C6H12O6',
    spec: '# D-Глюкоза\nOC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O',
    keywords: ['sugar', 'carbohydrate', 'сахар', 'углевод'],
  },
  {
    id: 'caffeine',
    category: 'biomolecules',
    format: 'smiles',
    nameRu: 'Кофеин',
    nameEn: 'Caffeine',
    formula: 'C8H10N4O2',
    spec: '# Кофеин\nCN1C=NC2=C1C(=O)N(C(=O)N2C)C',
    keywords: ['alkaloid', 'purine', 'алкалоид'],
  },

  // Drugs
  {
    id: 'aspirin',
    category: 'drugs',
    format: 'smiles',
    nameRu: 'Аспирин',
    nameEn: 'Aspirin',
    formula: 'C9H8O4',
    spec: '# Аспирин\nCC(=O)Oc1ccccc1C(=O)O',
    keywords: ['nsaid', 'salicylate', 'обезболивающее'],
  },
  {
    id: 'paracetamol',
    category: 'drugs',
    format: 'smiles',
    nameRu: 'Парацетамол',
    nameEn: 'Paracetamol',
    formula: 'C8H9NO2',
    spec: '# Парацетамол\nCC(=O)Nc1ccc(O)cc1',
    keywords: ['acetaminophen', 'analgesic', 'лекарство'],
  },
  {
    id: 'ibuprofen',
    category: 'drugs',
    format: 'smiles',
    nameRu: 'Ибупрофен',
    nameEn: 'Ibuprofen',
    formula: 'C13H18O2',
    spec: '# Ибупрофен\nCC(C)Cc1ccc(C(C)C(=O)O)cc1',
    keywords: ['nsaid', 'drug', 'лекарство'],
  },

  // Molfile / SDF
  {
    id: 'mol-lactic-acid',
    category: 'molfiles',
    format: 'molfile',
    nameRu: 'L-Молочная кислота (V2000)',
    nameEn: 'L-Lactic acid (V2000)',
    formula: 'C3H6O3',
    spec: DEMO_MOLFILE_LACTIC_ACID,
    keywords: ['molfile', 'v2000', 'stereo', 'chiral'],
  },
  {
    id: 'mol-benzene',
    category: 'molfiles',
    format: 'molfile',
    nameRu: 'Бензол (V2000)',
    nameEn: 'Benzene (V2000)',
    formula: 'C6H6',
    spec: MOLFILE_BENZENE,
    keywords: ['molfile', 'v2000', 'aromatic'],
  },
  {
    id: 'mol-ethanol-pair',
    category: 'molfiles',
    format: 'molfile',
    nameRu: 'Набор SDF (2 молекулы)',
    nameEn: 'SDF pair (2 molecules)',
    formula: 'SDF',
    spec: `${MOLFILE_ETHANOL}\n$$$$\n${MOLFILE_BENZENE}\n$$$$`,
    keywords: ['sdf', 'molfile', 'multi', 'v2000'],
  },
];

export function formatChemistryFence(spec: string, format: ChemistryFormat): string {
  const lang = format === 'molfile' ? 'molfile' : 'smiles';
  const trimmed = spec.trim();
  return `\n\`\`\`${lang}\n${trimmed}\n\`\`\`\n`;
}
