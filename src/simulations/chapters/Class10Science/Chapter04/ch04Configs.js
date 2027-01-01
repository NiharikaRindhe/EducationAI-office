// Configuration and parameter definitions for Class 10 Science — Chapter 4:
// Carbon and its Compounds (CH04-SIM-01 through CH04-SIM-27).

export const CH04_SIMS = [
  {
    id: 'CH04-SIM-02',
    num: 1,
    title: 'Carbon Tetravalency & Methane',
    equation: 'C (2,4) Shares 4 e⁻ Pairs → CH₄ (Covalent)',
    presets: [
      { id: 'shells', label: 'C Shells & Ion Cost' },
      { id: 'methane', label: 'Methane (CH₄) Sharing' },
    ],
    defaultPreset: 'methane',
    sliders: [
      { key: 'share', label: 'Electron Sharing Progress', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-03',
    num: 2,
    title: 'Covalent Bond & Electron-Dot',
    equation: 'Shared Electron Pairs: Single · Double · Triple',
    presetEquations: {
      h2: 'H• + •H → H : H  (H—H Single Bond)',
      cl2: 'Cl₂: 1 Shared Pair + 6 Lone Pairs',
      o2: 'O₂: 2 Shared Pairs (O=O Double Bond)',
      n2: 'N₂: 3 Shared Pairs (N≡N Triple Bond)',
      h2o: 'H₂O: 2 O—H Single Bonds + 2 Lone Pairs on O',
      nh3: 'NH₃: 3 N—H Single Bonds + 1 Lone Pair on N',
    },
    presets: [
      { id: 'h2', label: 'H₂ (Single)' },
      { id: 'cl2', label: 'Cl₂ (Single)' },
      { id: 'o2', label: 'O₂ (Double)' },
      { id: 'n2', label: 'N₂ (Triple)' },
      { id: 'h2o', label: 'H₂O' },
      { id: 'nh3', label: 'NH₃' },
    ],
    defaultPreset: 'o2',
    sliders: [],
  },
  {
    id: 'CH04-SIM-05',
    num: 3,
    title: 'Allotropes of Carbon',
    equation: 'Diamond (4 Bonds) · Graphite (3 + e⁻) · C₆₀ Cage',
    presets: [
      { id: 'diamond', label: 'Diamond (Rigid 3D)' },
      { id: 'graphite', label: 'Graphite (Layered + e⁻)' },
      { id: 'fullerene', label: 'C₆₀ Fullerene Cage' },
    ],
    defaultPreset: 'graphite',
    sliders: [
      { key: 'slide', label: 'Highlight / Layer Slide', min: 0, max: 100, step: 1, defaultValue: 50, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-06',
    num: 4,
    title: 'Catenation & Bond Order',
    equation: 'Saturated (Alkanes) vs Unsaturated (C=C / C≡C)',
    presetEquations: {
      ethane: 'Ethane (C₂H₆) — Saturated Single C—C Bond',
      propane: 'Propane (C₃H₈) — Saturated 3-Carbon Chain',
      ethene: 'Ethene (C₂H₄) — Unsaturated Double Bond (C=C)',
      ethyne: 'Ethyne (C₂H₂) — Unsaturated Triple Bond (C≡C)',
    },
    presets: [
      { id: 'ethane', label: 'Ethane (C₂H₆)' },
      { id: 'propane', label: 'Propane (C₃H₈)' },
      { id: 'ethene', label: 'Ethene (C₂H₄)' },
      { id: 'ethyne', label: 'Ethyne (C₂H₂)' },
    ],
    defaultPreset: 'ethane',
    sliders: [],
  },
  {
    id: 'CH04-SIM-07',
    num: 5,
    title: 'Structural Isomers (C₄H₁₀)',
    equation: 'Same Formula C₄H₁₀ · Different Carbon Skeleton',
    presets: [
      { id: 'compare', label: 'Butane vs 2-Methylpropane' },
      { id: 'rotated', label: 'Rotated Drawing Check' },
    ],
    defaultPreset: 'compare',
    sliders: [
      { key: 'angle', label: 'Rotate / Inspect Connectivity', min: 0, max: 100, step: 1, defaultValue: 40, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-08',
    num: 6,
    title: 'Cyclic Rings & Benzene',
    equation: 'Hexane (C₆H₁₄) · Cyclohexane (C₆H₁₂) · Benzene (C₆H₆)',
    presets: [
      { id: 'hexane', label: 'Hexane (Open Chain)' },
      { id: 'cyclohexane', label: 'Cyclohexane (Saturated Ring)' },
      { id: 'benzene', label: 'Benzene (C₆H₆ Ring)' },
    ],
    defaultPreset: 'cyclohexane',
    sliders: [],
  },
  {
    id: 'CH04-SIM-10',
    num: 7,
    title: 'Functional Group Lab (Table 4.3)',
    equation: 'Heteroatom Group Confers Characteristic Properties',
    presets: [
      { id: 'halo', label: 'Halo (—Cl)' },
      { id: 'alcohol', label: 'Alcohol (—OH)' },
      { id: 'aldehyde', label: 'Aldehyde (—CHO)' },
      { id: 'ketone', label: 'Ketone (>C=O)' },
      { id: 'acid', label: 'Carboxylic Acid (—COOH)' },
    ],
    defaultPreset: 'alcohol',
    sliders: [],
  },
  {
    id: 'CH04-SIM-11',
    num: 8,
    title: 'Homologous Series Trends',
    equation: 'Successive Members Differ by —CH₂— (14 u)',
    presets: [
      { id: 'alcohols', label: 'Alcohols (—OH)' },
      { id: 'acids', label: 'Carboxylic Acids (—COOH)' },
      { id: 'ketones', label: 'Ketones (Starts C₃!)' },
    ],
    defaultPreset: 'alcohols',
    sliders: [
      { key: 'step', label: 'Chain Length Member', min: 1, max: 4, step: 1, defaultValue: 2, unit: '' },
    ],
  },
  {
    id: 'CH04-SIM-12',
    num: 9,
    title: 'IUPAC Naming Workshop (Table 4.4)',
    equation: 'Root Prefix + Bond Infix + Functional Suffix',
    presets: [
      { id: 'chloropropane', label: 'Chloropropane' },
      { id: 'ethanol', label: 'Ethanol' },
      { id: 'propanal', label: 'Propanal' },
      { id: 'propanone', label: 'Propanone' },
      { id: 'propanoic', label: 'Propanoic Acid' },
      { id: 'propene', label: 'Propene' },
    ],
    defaultPreset: 'propanal',
    sliders: [],
  },
  {
    id: 'CH04-SIM-13',
    num: 10,
    title: 'Complete Combustion & Energy',
    equation: 'CH₄ + 2O₂ → CO₂ + 2H₂O + Heat & Light',
    presetEquations: {
      carbon: 'C(s) + O₂(g) → CO₂(g) + Heat & Light',
      methane: 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g) + Heat',
      ethanol: 'C₂H₅OH(l) + 3O₂(g) → 2CO₂(g) + 3H₂O(g) + Heat',
    },
    presets: [
      { id: 'carbon', label: 'Carbon (C)' },
      { id: 'methane', label: 'Methane (CH₄)' },
      { id: 'ethanol', label: 'Ethanol (C₂H₅OH)' },
    ],
    defaultPreset: 'methane',
    sliders: [
      { key: 'burn', label: 'Combustion Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-14',
    num: 11,
    title: 'Fuel Flame & Soot Comparison',
    equation: 'Flame Colour & Soot Deposit Plate (Activity 4.3)',
    presets: [
      { id: 'alcohol', label: 'Alcohol (Clean Blue)' },
      { id: 'camphor', label: 'Camphor (Yellow Soot)' },
      { id: 'naphthalene', label: 'Naphthalene (Heavy Soot)' },
    ],
    defaultPreset: 'naphthalene',
    sliders: [
      { key: 'exposure', label: 'Plate Exposure Time', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-15',
    num: 12,
    title: 'Bunsen Air Supply & Pollutants',
    equation: 'Adequate O₂ (Blue Clean) vs Limited Air (Yellow Soot/CO)',
    presets: [
      { id: 'burner', label: 'Air-Hole Control (Act. 4.4)' },
      { id: 'pollutants', label: 'S / N Fuel Impurities' },
    ],
    defaultPreset: 'burner',
    sliders: [
      { key: 'air', label: 'Air-Hole Opening (O₂ Supply)', min: 0, max: 100, step: 1, defaultValue: 80, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-16',
    num: 13,
    title: 'Ethanol Oxidation (Activity 4.5)',
    equation: 'CH₃CH₂OH + 2[O] → CH₃COOH + H₂O (Alk. KMnO₄)',
    sliders: [
      { key: 'kmnO4', label: 'KMnO₄ Added (Drops)', min: 0, max: 100, step: 1, defaultValue: 45, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-17',
    num: 14,
    title: 'Addition & Hydrogenation',
    equation: 'C₂H₄ + H₂ —(Ni Catalyst)→ C₂H₆',
    presets: [
      { id: 'ethene', label: 'Ethene + H₂ → Ethane' },
      { id: 'oil', label: 'Vegetable Oil Hydrogenation' },
    ],
    defaultPreset: 'ethene',
    sliders: [
      { key: 'progress', label: 'Hydrogen Addition Progress', min: 0, max: 100, step: 1, defaultValue: 60, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-18',
    num: 15,
    title: 'Substitution Reaction Explorer',
    equation: 'CH₄ + Cl₂ —(Sunlight)→ CH₃Cl + HCl',
    sliders: [
      { key: 'sunlight', label: 'Sunlight Substitution Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-19',
    num: 16,
    title: 'Ethanol & Reaction with Sodium',
    equation: '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂(g)↑',
    presets: [
      { id: 'sodium', label: 'Na + Ethanol (Act. 4.6)' },
      { id: 'props', label: 'Properties & Methanol Warning' },
    ],
    defaultPreset: 'sodium',
    sliders: [
      { key: 'progress', label: 'Reaction / Property View', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-20',
    num: 17,
    title: 'Dehydration of Ethanol',
    equation: 'CH₃CH₂OH —(Hot Conc. H₂SO₄)→ CH₂=CH₂ + H₂O',
    sliders: [
      { key: 'dehydrate', label: 'Water Removal Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-21',
    num: 18,
    title: 'Ethanoic Acid & Strength Lab',
    equation: 'Glacial CH₃COOH (290 K) · Weak Partial Ionisation',
    presets: [
      { id: 'strength', label: 'HCl vs CH₃COOH (Act. 4.7)' },
      { id: 'glacial', label: 'Vinegar vs Glacial (290 K)' },
    ],
    defaultPreset: 'strength',
    sliders: [
      { key: 'level', label: 'Dip pH Strip / Cool Near 290 K', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-22',
    num: 19,
    title: 'Esterification & Saponification',
    equation: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O',
    presetEquations: {
      ester: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ (Sweet Ester) + H₂O',
      saponify: 'CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH',
    },
    presets: [
      { id: 'ester', label: 'Esterification (Act. 4.8)' },
      { id: 'saponify', label: 'Saponification (+ NaOH)' },
    ],
    defaultPreset: 'ester',
    sliders: [
      { key: 'progress', label: 'Reaction Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-23',
    num: 20,
    title: 'Ethanoic Acid Reactions & ID',
    equation: '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑',
    presetEquations: {
      base: 'CH₃COOH + NaOH → CH₃COONa + H₂O',
      carbonate: 'CH₃COOH + Na₂CO₃ / NaHCO₃ → CO₂↑ (Limewater Milky)',
      mystery: 'Unknown Test: Carbonate Fizz = Ethanoic Acid',
    },
    presets: [
      { id: 'carbonate', label: 'Carbonates & Limewater (Act. 4.9)' },
      { id: 'base', label: 'With NaOH(aq)' },
      { id: 'mystery', label: 'Ethanol vs Ethanoic ID' },
    ],
    defaultPreset: 'carbonate',
    sliders: [
      { key: 'progress', label: 'Reaction / Test Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-25',
    num: 21,
    title: 'Soap Micelle & Cleaning Action',
    equation: 'Hydrophobic Tails Inward · Hydrophilic Heads Outward',
    presets: [
      { id: 'water_micelle', label: 'Micelle in Water (Figs. 4.12–13)' },
      { id: 'nonpolar_rev', label: 'Non-polar Solvent (Reversed)' },
    ],
    defaultPreset: 'water_micelle',
    sliders: [
      { key: 'clean', label: 'Micelle Lift & Rinse Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH04-SIM-26',
    num: 22,
    title: 'Soap vs Detergent in Hard Water',
    equation: '2RCOO⁻ + Ca²⁺ → (RCOO)₂Ca(s Scum) vs Clean Detergent',
    presets: [
      { id: 'soft_vs_hard', label: 'Soap: Soft vs Hard Water' },
      { id: 'soap_vs_detergent', label: 'Hard Water: Soap vs Detergent' },
    ],
    defaultPreset: 'soap_vs_detergent',
    sliders: [
      { key: 'shake', label: 'Equal Shaking Progress', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
];

export function getInitialCh04State(sim) {
  const values = {};
  for (const s of sim.sliders) {
    values[s.key] = s.defaultValue;
  }
  return {
    preset: sim.defaultPreset || null,
    values,
  };
}
