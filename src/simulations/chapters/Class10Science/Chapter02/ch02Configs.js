// Configuration and parameter definitions for Class 10 Science — Chapter 2:
// Acids, Bases and Salts (CH02-SIM-01 through CH02-SIM-22).
import { lerpColor } from '../Chapter01/sims/labMath';

export const CH02_SIMS = [
  {
    id: 'CH02-SIM-02',
    num: 1,
    title: 'Indicator Colour Laboratory',
    equation: 'Litmus · Phenolphthalein · Methyl Orange',
    presets: [
      { id: 'hcl', label: 'Dil. HCl' },
      { id: 'naoh', label: 'Dil. NaOH' },
      { id: 'water', label: 'Distilled H₂O' },
      { id: 'mystery', label: 'Mystery 3-Tube' },
    ],
    defaultPreset: 'hcl',
    sliders: [
      { key: 'drops', label: 'Test Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-04',
    num: 2,
    title: 'Zinc with Acids & Bases',
    equation: 'Zn + 2HCl → ZnCl₂ + H₂(g)',
    presetEquations: {
      hcl: 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)↑',
      h2so4: 'Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)↑',
      naoh: 'Zn(s) + 2NaOH(aq) → Na₂ZnO₂(aq) + H₂(g)↑',
    },
    presets: [
      { id: 'hcl', label: 'Dil. HCl' },
      { id: 'h2so4', label: 'Dil. H₂SO₄' },
      { id: 'naoh', label: 'NaOH(aq)' },
    ],
    defaultPreset: 'hcl',
    sliders: [
      { key: 'reaction', label: 'Reagent / Reaction Drive', min: 0, max: 100, step: 1, defaultValue: 45, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-05',
    num: 3,
    title: 'Carbonate, Acid & Limewater',
    equation: 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂',
    presetEquations: {
      na2co3: 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂(g)↑',
      nahco3: 'NaHCO₃ + HCl → NaCl + H₂O + CO₂(g)↑',
    },
    presets: [
      { id: 'na2co3', label: 'Na₂CO₃(s)' },
      { id: 'nahco3', label: 'NaHCO₃(s)' },
    ],
    defaultPreset: 'na2co3',
    sliders: [
      { key: 'co2', label: 'CO₂ Passed Through Limewater', min: 0, max: 100, step: 1, defaultValue: 35, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-06',
    num: 4,
    title: 'Neutralisation Colour Change',
    equation: 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)',
    sliders: [
      { key: 'acidAdded', label: 'Dil. HCl Added', min: 0, max: 100, step: 1, defaultValue: 20, unit: '%' },
      { key: 'baseAdded', label: 'Extra NaOH Added', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-07',
    num: 5,
    title: 'Metallic Oxide & Acid',
    equation: 'CuO(s) + 2HCl(aq) → CuCl₂(aq) + H₂O(l)',
    sliders: [
      { key: 'acid', label: 'Dil. HCl & Stirring', min: 0, max: 100, step: 1, defaultValue: 40, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-08',
    num: 6,
    title: 'Electrical Conductivity',
    equation: 'Mobile Ions Carry Current',
    presets: [
      { id: 'hcl', label: 'HCl(aq)' },
      { id: 'h2so4', label: 'H₂SO₄(aq)' },
      { id: 'naoh', label: 'NaOH(aq)' },
      { id: 'glucose', label: 'Glucose(aq)' },
      { id: 'alcohol', label: 'Alcohol(aq)' },
    ],
    defaultPreset: 'hcl',
    sliders: [
      { key: 'voltage', label: 'Battery Drive', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-09',
    num: 7,
    title: 'Dry vs Moist Litmus',
    equation: 'HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq)',
    presets: [
      { id: 'dry', label: 'Dry Litmus Strip' },
      { id: 'moist', label: 'Moist Litmus Strip' },
    ],
    defaultPreset: 'dry',
    sliders: [
      { key: 'exposure', label: 'HCl(g) Exposure', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-10',
    num: 8,
    title: 'Hydronium, Hydroxide & Ions',
    equation: 'H₃O⁺(aq) + OH⁻(aq) → 2H₂O(l)',
    presetEquations: {
      hcl: 'HCl + H₂O → H₃O⁺(aq) + Cl⁻(aq)',
      naoh: 'NaOH(s) → Na⁺(aq) + OH⁻(aq)  [Alkali]',
      mgoh2: 'Mg(OH)₂(s) ⇌ Mg²⁺ + 2OH⁻  [Sparingly Soluble]',
      neutralise: 'H₃O⁺ + OH⁻ + Na⁺ + Cl⁻ → 2H₂O + Na⁺ + Cl⁻',
    },
    presets: [
      { id: 'hcl', label: 'HCl in Water' },
      { id: 'naoh', label: 'NaOH Alkali' },
      { id: 'mgoh2', label: 'Mg(OH)₂ Base' },
      { id: 'neutralise', label: 'Ion Neutralisation' },
    ],
    defaultPreset: 'hcl',
    sliders: [
      { key: 'amount', label: 'Acid / Ion Mix Progress', min: 0, max: 100, step: 1, defaultValue: 55, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-11',
    num: 9,
    title: 'Dilution Heat & Concentration',
    equation: 'Add Acid Slowly to Water (Exothermic)',
    presets: [
      { id: 'acid_to_water', label: 'Acid → Water (Safe)' },
      { id: 'water_to_acid', label: 'Water → Acid (Blocked)' },
      { id: 'naoh_water', label: 'NaOH + Water' },
    ],
    defaultPreset: 'acid_to_water',
    sliders: [
      { key: 'waterVol', label: 'Water Dilution Volume', min: 0, max: 100, step: 1, defaultValue: 25, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-12',
    num: 10,
    title: 'pH Scale & Universal Indicator',
    equation: 'pH 0 (Acidic) · 7 (Neutral) · 14 (Basic)',
    presets: [
      { id: 'custom', label: 'pH Slider' },
      { id: 'hcl1m', label: '1M HCl' },
      { id: 'lemon', label: 'Lemon Juice' },
      { id: 'coffee', label: 'Coffee' },
      { id: 'tap', label: 'Tap Water' },
      { id: 'naoh1m', label: '1M NaOH' },
    ],
    defaultPreset: 'custom',
    sliders: [
      { key: 'ph', label: 'Solution pH', min: 0, max: 14, step: 0.5, defaultValue: 7, unit: '' },
    ],
  },
  {
    id: 'CH02-SIM-13',
    num: 11,
    title: 'Strong vs Weak Acids/Bases',
    equation: 'Ionisation Degree vs Concentration',
    presets: [
      { id: 'acids', label: 'HCl vs CH₃COOH' },
      { id: 'bases', label: 'NaOH vs NH₃(aq)' },
    ],
    defaultPreset: 'acids',
    sliders: [
      { key: 'dilution', label: 'Water Dilution', min: 0, max: 100, step: 1, defaultValue: 15, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-15',
    num: 12,
    title: 'Soil pH & Amendment',
    equation: 'Acidic Soil + Lime/Chalk → Suitable Range',
    presets: [
      { id: 'acidic', label: 'Acidic Soil (pH 4.8)' },
      { id: 'ideal', label: 'Loam Soil (pH 6.8)' },
      { id: 'alkaline', label: 'Alkaline Soil (pH 8.4)' },
    ],
    defaultPreset: 'acidic',
    sliders: [
      { key: 'lime', label: 'Basic Amendment (CaO / Ca(OH)₂)', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-16',
    num: 13,
    title: 'Salt Formula & Family Builder',
    equation: 'Neutral Charge Balance (Cation + Anion)',
    presets: [
      { id: 'nacl', label: 'Chloride Family' },
      { id: 'na2so4', label: 'Sulphate Family' },
      { id: 'mgcl2', label: 'Magnesium Salts' },
      { id: 'alcl3', label: 'Trivalent (Al³⁺)' },
    ],
    defaultPreset: 'nacl',
    sliders: [
      { key: 'cationCount', label: 'Cation Units', min: 1, max: 3, step: 1, defaultValue: 1, unit: '' },
      { key: 'anionCount', label: 'Anion Units', min: 1, max: 3, step: 1, defaultValue: 1, unit: '' },
    ],
  },
  {
    id: 'CH02-SIM-17',
    num: 14,
    title: 'pH of Salt Solutions',
    equation: 'Strong/Weak Parent Acid & Base',
    presets: [
      { id: 'nacl', label: 'NaCl (~7 Neutral)' },
      { id: 'kno3', label: 'KNO₃ (~7 Neutral)' },
      { id: 'cuso4', label: 'CuSO₄ (<7 Acidic)' },
      { id: 'alcl3', label: 'AlCl₃ (<7 Acidic)' },
      { id: 'na2co3', label: 'Na₂CO₃ (>7 Basic)' },
      { id: 'ch3coona', label: 'CH₃COONa (>7 Basic)' },
    ],
    defaultPreset: 'nacl',
    sliders: [
      { key: 'dissolve', label: 'Dissolve & Dip pH Strip', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-18',
    num: 15,
    title: 'Chlor-Alkali Process',
    equation: '2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + Cl₂(g) + H₂(g)',
    presets: [
      { id: 'seawater', label: 'Seawater Brine' },
      { id: 'rocksalt', label: 'Rock Salt Brine' },
    ],
    defaultPreset: 'seawater',
    sliders: [
      { key: 'current', label: 'Cell Current Drive', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-19',
    num: 16,
    title: 'Chemicals from Common Salt',
    equation: 'Bleaching Powder · Baking Soda · Washing Soda',
    presetEquations: {
      bleach: '2Ca(OH)₂ + 2Cl₂ → Ca(ClO)₂ + CaCl₂ + 2H₂O',
      baking: 'NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃',
      washing: 'Na₂CO₃ + 10H₂O → Na₂CO₃·10H₂O',
    },
    presets: [
      { id: 'bleach', label: 'Bleaching Powder' },
      { id: 'baking', label: 'Baking Soda' },
      { id: 'washing', label: 'Washing Soda' },
    ],
    defaultPreset: 'bleach',
    sliders: [
      { key: 'stage', label: 'Process Stage', min: 0, max: 100, step: 1, defaultValue: 55, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-21',
    num: 17,
    title: 'Water of Crystallisation',
    equation: 'CuSO₄·5H₂O (Blue) ⇌ CuSO₄ (White) + 5H₂O',
    presets: [
      { id: 'cuso4', label: 'CuSO₄·5H₂O' },
      { id: 'na2co3', label: 'Na₂CO₃·10H₂O Formula' },
    ],
    defaultPreset: 'cuso4',
    sliders: [
      { key: 'heat', label: 'Burner Heat', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
      { key: 'water', label: 'Rehydrate Water Drops', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH02-SIM-22',
    num: 18,
    title: 'Gypsum & Plaster of Paris',
    equation: '2(CaSO₄·2H₂O) ⇌ 2(CaSO₄·½H₂O) + 3H₂O',
    presets: [
      { id: 'heat_373', label: 'Heat Gypsum (373 K)' },
      { id: 'set_pop', label: 'Add Water to Set POP' },
    ],
    defaultPreset: 'heat_373',
    sliders: [
      { key: 'progress', label: 'Conversion / Setting Progress', min: 0, max: 100, step: 1, defaultValue: 45, unit: '%' },
    ],
  },
];

export function getInitialCh02State(sim) {
  const values = {};
  for (const s of sim.sliders) {
    values[s.key] = s.defaultValue;
  }
  return {
    preset: sim.defaultPreset || null,
    values,
  };
}

const SUBSCRIPT = { 1: '', 2: '₂', 3: '₃' };

export function formatSaltFormula(cBase, catN, aBase, anN) {
  const cPart = `${cBase}${SUBSCRIPT[catN] || catN}`;
  const isPoly = aBase.includes('SO₄');
  const aUnit = anN > 1 && isPoly ? `(${aBase})` : aBase;
  const aPart = `${aUnit}${SUBSCRIPT[anN] || anN}`;
  return `${cPart}${aPart}`;
}

export function phToColor(ph) {
  const stops = [
    [0, '#dc2626'],
    [2, '#f97316'],
    [4, '#f59e0b'],
    [6, '#eab308'],
    [7, '#22c55e'],
    [9, '#14b8a6'],
    [11, '#2563eb'],
    [14, '#7c3aed'],
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const [p0, c0] = stops[i];
    const [p1, c1] = stops[i + 1];
    if (ph >= p0 && ph <= p1) {
      return lerpColor(c0, c1, (ph - p0) / (p1 - p0));
    }
  }
  return '#22c55e';
}
