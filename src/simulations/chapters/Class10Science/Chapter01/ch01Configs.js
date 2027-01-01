// Configuration and parameter definitions for Class 10 Science — Chapter 1:
// Chemical Reactions and Equations (CH01-SIM-01 through CH01-SIM-18).

export const CH01_SIMS = [
  {
    id: 'CH01-SIM-01',
    num: 1,
    title: 'Physical vs Chemical Change',
    equation: 'State / Composition Inspector',
    presets: [
      { id: 'ice', label: 'Ice Melting' },
      { id: 'sugar', label: 'Sugar + Water' },
      { id: 'boil', label: 'Boiling Water' },
      { id: 'rust', label: 'Iron Rusting' },
      { id: 'burn', label: 'Burning Paper' },
      { id: 'milk', label: 'Milk Souring' },
    ],
    defaultPreset: 'ice',
    sliders: [
      { key: 'progress', label: 'Progress / Time', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-02',
    num: 2,
    title: 'Burning of Magnesium Ribbon',
    equation: '2Mg(s) + O₂(g) → 2MgO(s)',
    sliders: [
      { key: 'clean', label: 'Sandpaper Clean', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
      { key: 'heat', label: 'Burner Heat', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-03',
    num: 3,
    title: 'Yellow Precipitate (PbI₂)',
    equation: 'Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq)',
    sliders: [
      { key: 'kiAdded', label: 'KI Added', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
      { key: 'settle', label: 'Settling Time', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-04',
    num: 4,
    title: 'Zinc & Acid Reaction',
    equation: 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)↑',
    presets: [
      { id: 'hcl', label: 'Dil. HCl' },
      { id: 'h2so4', label: 'Dil. H₂SO₄' },
    ],
    defaultPreset: 'hcl',
    sliders: [
      { key: 'acid', label: 'Acid Amount', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-06',
    num: 5,
    title: 'Atom Counting & Balancing',
    equation: 'aR₁ + bR₂ → cP₁ (+ dP₂)',
    presets: [
      { id: 'mg_o2', label: 'Mg + O₂ → MgO' },
      { id: 'h2_o2', label: 'H₂ + O₂ → H₂O' },
      { id: 'fe_h2o', label: 'Fe + H₂O → Fe₃O₄ + H₂' },
      { id: 'ch4_o2', label: 'CH₄ + O₂ → CO₂ + H₂O' },
    ],
    defaultPreset: 'mg_o2',
    sliders: [
      { key: 'c1', label: 'Coeff 1', min: 1, max: 6, step: 1, defaultValue: 1, unit: '' },
      { key: 'c2', label: 'Coeff 2', min: 1, max: 6, step: 1, defaultValue: 1, unit: '' },
      { key: 'c3', label: 'Coeff 3', min: 1, max: 6, step: 1, defaultValue: 1, unit: '' },
      { key: 'c4', label: 'Coeff 4', min: 1, max: 6, step: 1, defaultValue: 1, unit: '' },
    ],
  },
  {
    id: 'CH01-SIM-07',
    num: 6,
    title: 'Conservation of Mass',
    equation: 'Zn + 2HCl → ZnCl₂ + H₂(g)',
    presets: [
      { id: 'closed', label: 'Closed Vessel' },
      { id: 'open', label: 'Open Vessel' },
    ],
    defaultPreset: 'closed',
    sliders: [
      { key: 'progress', label: 'Reaction Progress', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-08',
    num: 7,
    title: 'Quicklime & Whitewashing',
    equation: 'CaO + H₂O → Ca(OH)₂ + Heat',
    presets: [
      { id: 'hydration', label: 'Hydration (Beaker)' },
      { id: 'whitewash', label: 'Whitewashing (Wall)' },
    ],
    defaultPreset: 'hydration',
    sliders: [
      { key: 'progress', label: 'Water / Days Elapsed', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-09',
    num: 8,
    title: 'Exothermic vs Endothermic',
    equation: 'Energy Flow Model',
    presets: [
      { id: 'cao', label: 'Quicklime (Exo)' },
      { id: 'resp', label: 'Respiration (Exo)' },
      { id: 'caco3', label: 'Limestone Δ (Endo)' },
    ],
    defaultPreset: 'cao',
    sliders: [
      { key: 'energy', label: 'Reaction / Heat Drive', min: 0, max: 100, step: 1, defaultValue: 35, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-10',
    num: 9,
    title: 'Heating Ferrous Sulphate',
    equation: '2FeSO₄·7H₂O → Fe₂O₃ + SO₂ + SO₃ + 14H₂O',
    sliders: [
      { key: 'heat', label: 'Burner Heat', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-11',
    num: 10,
    title: 'Heating Lead Nitrate',
    equation: '2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g)',
    sliders: [
      { key: 'heat', label: 'Burner Heat', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-12',
    num: 11,
    title: 'Electrolysis of Water',
    equation: '2H₂O(l) → 2H₂(g) + O₂(g)  [2 : 1]',
    presets: [
      { id: 'normal', label: 'Normal Polarity' },
      { id: 'reversed', label: 'Reversed Polarity' },
    ],
    defaultPreset: 'normal',
    sliders: [
      { key: 'voltage', label: 'Battery Voltage', min: 0, max: 12, step: 1, defaultValue: 6, unit: 'V' },
      { key: 'time', label: 'Elapsed Time', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-13',
    num: 12,
    title: 'Sunlight Decomposition (AgCl)',
    equation: '2AgCl(s) → 2Ag(s) + Cl₂(g)',
    presets: [
      { id: 'agcl', label: 'AgCl (White → Grey)' },
      { id: 'agbr', label: 'AgBr (Pale Yellow → Grey)' },
    ],
    defaultPreset: 'agcl',
    sliders: [
      { key: 'sunlight', label: 'Sunlight Intensity', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
      { key: 'time', label: 'Exposure Time', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-14',
    num: 13,
    title: 'Displacement Reaction Lab',
    equation: 'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)',
    presets: [
      { id: 'fe_cuso4', label: 'Fe + CuSO₄' },
      { id: 'zn_cuso4', label: 'Zn + CuSO₄' },
      { id: 'pb_cucl2', label: 'Pb + CuCl₂' },
      { id: 'cu_feso4', label: 'Cu + FeSO₄' },
    ],
    defaultPreset: 'fe_cuso4',
    sliders: [
      { key: 'time', label: 'Immersion Time', min: 0, max: 20, step: 0.5, defaultValue: 0, unit: ' min' },
    ],
  },
  {
    id: 'CH01-SIM-15',
    num: 14,
    title: 'Barium Sulphate Precipitation',
    equation: 'Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq)',
    sliders: [
      { key: 'bacl2', label: 'BaCl₂ Added', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
      { key: 'filter', label: 'Filtration', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-SIM-16',
    num: 15,
    title: 'Copper Oxidation & Reduction',
    equation: '2Cu + O₂ → 2CuO  |  CuO + H₂ → Cu + H₂O',
    presets: [
      { id: 'ox', label: 'Heat in Air (Oxidation)' },
      { id: 'red', label: 'H₂ Stream (Reduction)' },
      { id: 'zno', label: 'ZnO + C (Redox)' },
    ],
    defaultPreset: 'ox',
    sliders: [
      { key: 'drive', label: 'Heat / Gas Flow', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
];

export function getInitialSimState(sim) {
  const values = {};
  for (const s of sim.sliders) {
    values[s.key] = s.defaultValue;
  }
  return {
    preset: sim.defaultPreset || null,
    values,
  };
}
