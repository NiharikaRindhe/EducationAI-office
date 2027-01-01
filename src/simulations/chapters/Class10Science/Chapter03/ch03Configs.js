// Configuration and parameter definitions for Class 10 Science — Chapter 3:
// Metals and Non-metals (CH03-SIM-01 through CH03-SIM-27).

export const CH03_SIMS = [
  {
    id: 'CH03-SIM-01',
    num: 1,
    title: 'Physical Properties of Metals',
    equation: 'Lustre · Hardness · Malleability · Ductility · Sonority',
    presets: [
      { id: 'lustre', label: 'Lustre (Sandpaper)' },
      { id: 'hardness', label: 'Hardness (Fe vs Na)' },
      { id: 'malleability', label: 'Malleability (Anvil)' },
      { id: 'ductility', label: 'Ductility (Wire)' },
      { id: 'sonority', label: 'Sonority (Bell)' },
    ],
    defaultPreset: 'lustre',
    sliders: [
      { key: 'action', label: 'Action / Test Drive', min: 0, max: 100, step: 1, defaultValue: 60, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-02',
    num: 2,
    title: 'Thermal Conductivity Lab',
    equation: 'Conduction Through Metal Wire (Activity 3.5)',
    presetEquations: {
      copper: 'Cu: Fast Thermal Conduction → Wax Melts Early',
      aluminium: 'Al: Good Thermal Conduction → Pin Drops',
      glass: 'Glass Rod (Control): Poor Conduction → Wax Solid',
    },
    presets: [
      { id: 'copper', label: 'Copper Wire' },
      { id: 'aluminium', label: 'Aluminium Wire' },
      { id: 'glass', label: 'Glass Control' },
    ],
    defaultPreset: 'copper',
    sliders: [
      { key: 'heatTime', label: 'Virtual Heating Progress', min: 0, max: 100, step: 1, defaultValue: 55, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-03',
    num: 3,
    title: 'Electrical Conductivity Tester',
    equation: 'Low-Voltage Circuit Test (Activity 3.6)',
    presets: [
      { id: 'copper', label: 'Copper (Metal)' },
      { id: 'aluminium', label: 'Aluminium (Metal)' },
      { id: 'graphite', label: 'Graphite (C)' },
      { id: 'sulphur', label: 'Sulphur (S)' },
      { id: 'plastic', label: 'PVC Insulation' },
    ],
    defaultPreset: 'copper',
    sliders: [
      { key: 'switchOn', label: 'Switch & Circuit Drive', min: 0, max: 100, step: 1, defaultValue: 80, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-05',
    num: 4,
    title: 'Oxides in Water & Litmus',
    equation: 'Basic Metal Oxides vs Acidic Non-metal Oxides',
    presetEquations: {
      mgo: 'MgO(s) + H₂O(l) ⇌ Mg(OH)₂ (Sparingly Soluble · Basic)',
      so2: 'SO₂(g) + H₂O(l) → H₂SO₃(aq) (Acidic)',
      na2o: 'Na₂O(s) + H₂O(l) → 2NaOH(aq) (Soluble Alkali)',
      cuo: 'CuO(s) + H₂O(l) → Insoluble Solid',
    },
    presets: [
      { id: 'mgo', label: 'MgO (Sparingly Soluble)' },
      { id: 'so2', label: 'SO₂ (Non-metal Oxide)' },
      { id: 'na2o', label: 'Na₂O (Alkali Oxide)' },
      { id: 'cuo', label: 'CuO (Insoluble Control)' },
    ],
    defaultPreset: 'mgo',
    sliders: [
      { key: 'mix', label: 'Mix in Water & Dip Litmus', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-06',
    num: 5,
    title: 'Metals with Oxygen & Anodising',
    equation: 'Metal + O₂ → Metal Oxide (Activity 3.9)',
    presetEquations: {
      mg: '2Mg(s) + O₂(g) → 2MgO(s) (Bright Flame)',
      cu: '2Cu(s) + O₂(g) → 2CuO(s) (Black Coating)',
      al_pass: '4Al(s) + 3O₂(g) → 2Al₂O₃(s) (Passivation Film)',
      anodising: 'Anodising: Thick Protective Al₂O₃ Layer on Al',
      au: 'Au(s) + O₂(g) → No Oxidation',
    },
    presets: [
      { id: 'mg', label: 'Magnesium (Burns)' },
      { id: 'cu', label: 'Copper (Black CuO)' },
      { id: 'al_pass', label: 'Al Passivation' },
      { id: 'anodising', label: 'Al Anodising Cell' },
      { id: 'au', label: 'Gold (Unreactive)' },
    ],
    defaultPreset: 'cu',
    sliders: [
      { key: 'progress', label: 'Heating / Layer Growth', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-07',
    num: 6,
    title: 'Amphoteric Oxide Lab',
    equation: 'Al₂O₃ reacts with BOTH HCl and NaOH',
    presetEquations: {
      al2o3_hcl: 'Al₂O₃(s) + 6HCl(aq) → 2AlCl₃(aq) + 3H₂O(l)',
      al2o3_naoh: 'Al₂O₃(s) + 2NaOH(aq) → 2NaAlO₂(aq) + H₂O(l)',
      zno_both: 'ZnO reacts with both HCl and NaOH (Amphoteric)',
      cuo_naoh: 'CuO(s) + NaOH(aq) → No Dissolution (Basic Only)',
    },
    presets: [
      { id: 'al2o3_hcl', label: 'Al₂O₃ + HCl' },
      { id: 'al2o3_naoh', label: 'Al₂O₃ + NaOH' },
      { id: 'zno_both', label: 'ZnO (Acid & Base)' },
      { id: 'cuo_naoh', label: 'CuO + NaOH (Control)' },
    ],
    defaultPreset: 'al2o3_hcl',
    sliders: [
      { key: 'reaction', label: 'Reagent & Mixing Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-08',
    num: 7,
    title: 'Metals with Water & Steam',
    equation: 'Cold Water · Hot Water · Steam (Activity 3.10)',
    presetEquations: {
      na_cold: '2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)↑ + Heat',
      ca_cold: 'Ca(s) + 2H₂O(l) → Ca(OH)₂(aq) + H₂(g)↑ (Floats)',
      mg_hot: 'Mg(s) + 2H₂O(hot) → Mg(OH)₂(aq) + H₂(g)↑',
      fe_steam: '3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g)↑',
      cu_none: 'Cu(s) + H₂O / Steam → No Reaction',
    },
    presets: [
      { id: 'na_cold', label: 'Na (Cold Water)' },
      { id: 'ca_cold', label: 'Ca (Cold · Floats)' },
      { id: 'mg_hot', label: 'Mg (Hot Water)' },
      { id: 'fe_steam', label: 'Fe (Steam · Fig. 3.3)' },
      { id: 'cu_none', label: 'Cu (No Reaction)' },
    ],
    defaultPreset: 'ca_cold',
    sliders: [
      { key: 'drive', label: 'Reaction / Steam Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-09',
    num: 8,
    title: 'Metals with Acids & Exceptions',
    equation: 'Mg > Al > Zn > Fe > Cu (No H₂ with Dil. HCl)',
    presetEquations: {
      hcl_compare: 'M + 2HCl → MCl₂ + H₂(g)↑  (Rate: Mg > Al > Zn > Fe)',
      hno3_exc: 'Metals + HNO₃ → Salt + H₂O + NOₓ (H₂ Oxidised)',
      hno3_mg_mn: 'Mg / Mn + Very Dil. HNO₃ → Salt + H₂(g)↑ (Exception)',
      aqua_regia: 'Aqua Regia (3 HCl : 1 HNO₃) Dissolves Au (Conceptual)',
    },
    presets: [
      { id: 'hcl_compare', label: 'Dil. HCl Comparison' },
      { id: 'hno3_exc', label: 'HNO₃ Exception' },
      { id: 'hno3_mg_mn', label: 'Mg/Mn + Very Dil. HNO₃' },
      { id: 'aqua_regia', label: 'Aqua Regia (Au)' },
    ],
    defaultPreset: 'hcl_compare',
    sliders: [
      { key: 'progress', label: 'Observation Time', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-10',
    num: 9,
    title: 'Metal Displacement Lab',
    equation: 'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)',
    presetEquations: {
      fe_cuso4: 'Fe(s) + CuSO₄(aq Blue) → FeSO₄(aq Green) + Cu(s Red-Brown)',
      cu_feso4: 'Cu(s) + FeSO₄(aq) → No Displacement',
      zn_cuso4: 'Zn(s) + CuSO₄(aq Blue) → ZnSO₄(aq Colourless) + Cu(s)',
      cu_znso4: 'Cu(s) + ZnSO₄(aq) → No Displacement',
    },
    presets: [
      { id: 'fe_cuso4', label: 'Fe in CuSO₄' },
      { id: 'cu_feso4', label: 'Cu in FeSO₄' },
      { id: 'zn_cuso4', label: 'Zn in CuSO₄' },
      { id: 'cu_znso4', label: 'Cu in ZnSO₄' },
    ],
    defaultPreset: 'fe_cuso4',
    sliders: [
      { key: 'time', label: 'Immersion Time (Accelerated)', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-11',
    num: 10,
    title: 'Reactivity Series Explorer',
    equation: 'K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au',
    presets: [
      { id: 'above_h', label: 'Compare Above [H]' },
      { id: 'below_h', label: 'Compare Below [H]' },
      { id: 'displacement', label: 'Pairwise Displacement Check' },
    ],
    defaultPreset: 'above_h',
    sliders: [
      { key: 'rankIndex', label: 'Select Metal Position (High → Low)', min: 0, max: 11, step: 1, defaultValue: 5, unit: '' },
    ],
  },
  {
    id: 'CH03-SIM-12',
    num: 11,
    title: 'Electronic Configuration Explorer',
    equation: 'K, L, M Shell Octet & Ion Tendency (Table 3.3)',
    presets: [
      { id: 'na', label: 'Na (2,8,1)' },
      { id: 'mg', label: 'Mg (2,8,2)' },
      { id: 'cl', label: 'Cl (2,8,7)' },
      { id: 'o', label: 'O (2,6)' },
      { id: 'ne', label: 'Ne (2,8 Noble)' },
      { id: 'he', label: 'He (2 Duplet)' },
    ],
    defaultPreset: 'na',
    sliders: [
      { key: 'ionise', label: 'Show Ion / Noble Shell State', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-13',
    num: 12,
    title: 'Ionic Bond & Electron-Dot Builder',
    equation: 'Electron Transfer · Ion Charges · Neutral Lattice',
    presetEquations: {
      nacl: 'Na (2,8,1) + Cl (2,8,7) → Na⁺ [Cl]⁻ (1:1)',
      mgcl2: 'Mg (2,8,2) + 2Cl (2,8,7) → Mg²⁺ 2[Cl]⁻ (1:2)',
      na2o: '2Na (2,8,1) + O (2,6) → 2Na⁺ [O]²⁻ (2:1)',
      mgo: 'Mg (2,8,2) + O (2,6) → Mg²⁺ [O]²⁻ (1:1)',
    },
    presets: [
      { id: 'nacl', label: 'NaCl (1:1)' },
      { id: 'mgcl2', label: 'MgCl₂ (1:2)' },
      { id: 'na2o', label: 'Na₂O (2:1)' },
      { id: 'mgo', label: 'MgO (1:1)' },
    ],
    defaultPreset: 'nacl',
    sliders: [
      { key: 'transfer', label: 'Electron Transfer Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-14',
    num: 13,
    title: 'Ionic Crystal Structure & Brittleness',
    equation: 'Alternating Lattice Shear → Like-Charge Repulsion',
    sliders: [
      { key: 'shear', label: 'Apply Shear Stress (Plane Shift)', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-15',
    num: 14,
    title: 'Ionic Melting Point & Solubility',
    equation: 'Strong Electrostatic Lattice · Water vs Kerosene',
    presets: [
      { id: 'melting', label: 'Heating vs Table 3.4 m.p.' },
      { id: 'water', label: 'NaCl in Water (Dissolves)' },
      { id: 'kerosene', label: 'NaCl in Kerosene (Insoluble)' },
    ],
    defaultPreset: 'water',
    sliders: [
      { key: 'drive', label: 'Heating / Dissolution Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-16',
    num: 15,
    title: 'Solid, Aqueous & Molten Conductivity',
    equation: 'Fixed Ions (Solid Off) vs Mobile Ions (Aq/Molten On)',
    presets: [
      { id: 'solid', label: 'Solid NaCl(s)' },
      { id: 'aqueous', label: 'Dissolved NaCl(aq)' },
      { id: 'molten', label: 'Molten NaCl(l) (Virtual)' },
    ],
    defaultPreset: 'aqueous',
    sliders: [
      { key: 'voltage', label: 'Circuit Switch & Voltage', min: 0, max: 100, step: 1, defaultValue: 80, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-18',
    num: 16,
    title: 'Metal Extraction Route Explorer',
    equation: 'Reactivity Tier → Electrolytic / Carbon Reduction / Heating',
    presetEquations: {
      high: 'K, Na, Ca, Mg, Al → Electrolysis of Molten Ore',
      middle: 'Zn, Fe, Pb → Roasting / Calcination → Carbon Reduction',
      low: 'Cu, Hg, Ag, Au → Roasting / Heating Alone or Native',
    },
    presets: [
      { id: 'high', label: 'High Reactivity (Na, Al)' },
      { id: 'middle', label: 'Middle Reactivity (Zn, Fe)' },
      { id: 'low', label: 'Low Reactivity (Hg, Cu)' },
    ],
    defaultPreset: 'middle',
    sliders: [
      { key: 'stage', label: 'Process Pipeline Step', min: 1, max: 4, step: 1, defaultValue: 3, unit: '' },
    ],
  },
  {
    id: 'CH03-SIM-19',
    num: 17,
    title: 'Low-Reactivity Metal Extraction',
    equation: 'Cinnabar (HgS) & Copper Glance (Cu₂S)',
    presetEquations: {
      hgs: '2HgS + 3O₂ → 2HgO + 2SO₂  |  2HgO → 2Hg + O₂',
      cu2s: '2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂  |  2Cu₂O + Cu₂S → 6Cu + SO₂',
    },
    presets: [
      { id: 'hgs', label: 'Cinnabar (HgS)' },
      { id: 'cu2s', label: 'Copper Glance (Cu₂S)' },
    ],
    defaultPreset: 'cu2s',
    sliders: [
      { key: 'stage', label: 'Stage 1 (Oxide) → Stage 2 (Metal)', min: 0, max: 100, step: 1, defaultValue: 55, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-20',
    num: 18,
    title: 'Roasting, Calcination & Thermit',
    equation: 'Oxide Conversion · Carbon Reduction · Thermit Welding',
    presetEquations: {
      roasting: '2ZnS + 3O₂ → 2ZnO + 2SO₂(g)↑  (Excess Air)',
      calcination: 'ZnCO₃ → ZnO + CO₂(g)↑  (Limited Air)',
      carbon: 'ZnO + C → Zn + CO(g)↑  (ZnO Reduced, C Oxidised)',
      thermit: 'Fe₂O₃ + 2Al → 2Fe(l) + Al₂O₃ + Heat  (Al > Fe)',
    },
    presets: [
      { id: 'roasting', label: 'Roasting (ZnS)' },
      { id: 'calcination', label: 'Calcination (ZnCO₃)' },
      { id: 'carbon', label: 'Carbon Reduction (ZnO)' },
      { id: 'thermit', label: 'Thermit (Fe₂O₃ + Al)' },
    ],
    defaultPreset: 'roasting',
    sliders: [
      { key: 'progress', label: 'Reaction Stage', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-21',
    num: 19,
    title: 'Electrolytic Reduction of Molten NaCl',
    equation: 'Cathode: Na⁺ + e⁻ → Na  |  Anode: 2Cl⁻ → Cl₂ + 2e⁻',
    presets: [
      { id: 'molten', label: 'Molten NaCl(l) Cell' },
      { id: 'compare_c', label: 'Why Carbon Fails for Na₂O' },
    ],
    defaultPreset: 'molten',
    sliders: [
      { key: 'current', label: 'Electrolytic Current Drive', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-22',
    num: 20,
    title: 'Electrolytic Refining of Copper',
    equation: 'Anode: Cu → Cu²⁺ + 2e⁻  |  Cathode: Cu²⁺ + 2e⁻ → Cu',
    sliders: [
      { key: 'progress', label: 'Refining Current Time', min: 0, max: 100, step: 1, defaultValue: 60, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-24',
    num: 21,
    title: 'Conditions Required for Rusting',
    equation: 'Both Air (O₂) and Moisture (H₂O) Needed (Activity 3.14)',
    sliders: [
      { key: 'days', label: 'Virtual Time (Accelerated)', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-25',
    num: 22,
    title: 'Corrosion Prevention & Galvanising',
    equation: 'Barrier Coat vs Sacrificial Zinc Scratch Protection',
    presets: [
      { id: 'painted_scratch', label: 'Painted Steel (Scratched)' },
      { id: 'galv_scratch', label: 'Galvanised Zn (Scratched)' },
      { id: 'barrier', label: 'Intact Paint / Oil / Chrome' },
    ],
    defaultPreset: 'galv_scratch',
    sliders: [
      { key: 'time', label: 'Scratch Exposure Time', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH03-SIM-26',
    num: 23,
    title: 'Alloys, Composition & Gold Carat',
    equation: 'Steel · Brass · Bronze · Solder · 22K Gold (91.7%)',
    presets: [
      { id: 'steel', label: 'Stainless Steel' },
      { id: 'brass', label: 'Brass (Cu + Zn)' },
      { id: 'bronze', label: 'Bronze (Cu + Sn)' },
      { id: 'solder', label: 'Solder (Pb + Sn)' },
      { id: 'gold_carat', label: 'Gold Carat Bar (24K)' },
    ],
    defaultPreset: 'gold_carat',
    sliders: [
      { key: 'carat', label: 'Gold Purity (Carat)', min: 14, max: 24, step: 1, defaultValue: 22, unit: 'K' },
    ],
  },
];

export function getInitialCh03State(sim) {
  const values = {};
  for (const s of sim.sliders) {
    values[s.key] = s.defaultValue;
  }
  return {
    preset: sim.defaultPreset || null,
    values,
  };
}
