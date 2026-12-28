export const DEMO_SMILES_SINGLE = `# Кофеин
CN1C=NC2=C1C(=O)N(C(=O)N2C)C`;

export const DEMO_SMILES_MULTI = `# Этанол
CCO
# Аспирин
CC(=O)OC1=CC=CC=C1C(=O)O
# Бензол
c1ccccc1`;

export const DEMO_SMILES_WITH_ERROR = `# Глюкоза
OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O
# Некорректная строка
C1CC((invalid
# Вода
O`;

export const DEMO_MOLFILE_LACTIC_ACID = `Молочная кислота
  OCL MolfileCreator  2D

  6  5  0  0  1  0  0  0  0  0999 V2000
    2.5981    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.7321   -0.5000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.7321   -1.5000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.8660    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8660    1.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -0.5000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0  0  0  0
  2  3  1  6  0  0  0
  2  4  1  0  0  0  0
  4  5  2  0  0  0  0
  4  6  1  0  0  0  0
M  END`;
