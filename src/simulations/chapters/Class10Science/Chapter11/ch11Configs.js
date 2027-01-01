export const CH11_SIMS = [
  {
    id: 'CH11-SIM-01',
    num: 1,
    title: 'Current and Closed Circuit',
    equation: 'Current flows only in a complete conducting loop with a source',
    presets: [
      { id: 'closed', label: 'Closed Switch' },
      { id: 'open', label: 'Open Switch' },
      { id: 'gap', label: 'Wire Removed' },
    ],
    presetEquations: {
      closed: 'Closed loop: cell → lamp → switch → cell. Charge keeps circulating.',
      open: 'Open switch breaks the path. Electrons stay in the metal; they do not vanish.',
      gap: 'A missing wire is a second open circuit. No current anywhere in the loop.',
    },
    defaultPreset: 'closed',
    sliders: [],
  },
  {
    id: 'CH11-SIM-02',
    num: 2,
    title: 'Electron Flow vs Conventional Current',
    equation: 'Conventional current leaves the positive terminal; electrons drift the other way',
    presets: [
      { id: 'both', label: 'Both Directions' },
      { id: 'electrons', label: 'Electron Drift' },
      { id: 'conventional', label: 'Conventional Current' },
      { id: 'reversed', label: 'Reversed Cell' },
    ],
    presetEquations: {
      both: 'External metal circuit: electron drift is opposite conventional current',
      electrons: 'Electrons drift from the negative terminal through the external circuit',
      conventional: 'Conventional current leaves the positive terminal of the cell',
      reversed: 'Reversing the cell reverses both arrows; they stay opposite each other',
    },
    defaultPreset: 'both',
    sliders: [],
  },
  {
    id: 'CH11-SIM-04',
    num: 3,
    title: 'Energy per Coulomb',
    equation: 'V = W / Q    W = V Q',
    presets: [
      { id: 'work', label: '12 V and 2 C' },
      { id: 'open', label: 'Open Switch' },
      { id: 'per_coulomb', label: 'Energy per Coulomb' },
    ],
    presetEquations: {
      work: 'W = 12 V × 2 C = 24 J',
      open: 'The cell still has a potential difference when the switch is open. Current needs a closed path.',
      per_coulomb: 'At 6 V, each coulomb transfers 6 J',
    },
    defaultPreset: 'work',
    sliderPresets: ['work'],
    sliders: [
      { key: 'voltage', label: 'Potential Difference V', min: 1, max: 24, step: 1, defaultValue: 12, unit: ' V' },
      { key: 'chargeC', label: 'Charge Q', min: 1, max: 8, step: 1, defaultValue: 2, unit: ' C' },
    ],
  },
  {
    id: 'CH11-SIM-05',
    num: 4,
    title: 'Ammeter and Voltmeter Placement',
    equation: 'Ammeter in series · Voltmeter in parallel',
    presets: [
      { id: 'ammeter_ok', label: 'Ammeter in Series' },
      { id: 'ammeter_short', label: 'Ammeter Across Cell' },
      { id: 'volt_supply', label: 'Voltmeter on Cell' },
      { id: 'volt_r', label: 'Voltmeter on Resistor' },
      { id: 'volt_series', label: 'Voltmeter in Series' },
    ],
    presetEquations: {
      ammeter_ok: 'Ideal ammeter (≈ 0 Ω) in series reads the loop current',
      ammeter_short: 'An ammeter across the cell is a virtual short — unsafe placement',
      volt_supply: 'Ideal voltmeter (very high R) in parallel reads the cell voltage',
      volt_r: 'Parallel voltmeter across one resistor reads that drop only',
      volt_series: 'A voltmeter in series blocks the current. That placement is invalid.',
    },
    defaultPreset: 'ammeter_ok',
    sliders: [],
  },
  {
    id: 'CH11-SIM-07',
    num: 5,
    title: "Ohm's Law Four-cell Experiment",
    equation: 'Model wire R = 6 Ω (labelled model, not an NCERT measurement)',
    presets: [
      { id: 'one', label: '1 Cell · 1.5 V' },
      { id: 'two', label: '2 Cells · 3 V' },
      { id: 'three', label: '3 Cells · 4.5 V' },
      { id: 'four', label: '4 Cells · 6 V' },
      { id: 'slopes', label: 'Compare Slopes' },
    ],
    presetEquations: {
      one: 'V/I = 1.5 V / 0.25 A = 6 Ω',
      two: 'V/I = 3 V / 0.5 A = 6 Ω',
      three: 'V/I = 4.5 V / 0.75 A = 6 Ω',
      four: 'V/I = 6 V / 1 A = 6 Ω. V–I slope is R.',
      slopes: 'Steeper V–I slope means larger resistance (2 Ω, 4 Ω, 8 Ω)',
    },
    defaultPreset: 'four',
    sliders: [],
  },
  {
    id: 'CH11-SIM-08',
    num: 6,
    title: 'Rheostat Current Control',
    equation: 'V = I R at fixed 6 V. No zero-ohm setting.',
    presets: [
      { id: 'sandbox', label: 'Rheostat' },
      { id: 'r2', label: '2 Ω → 3 A' },
      { id: 'r6', label: '6 Ω → 1 A' },
      { id: 'r12', label: '12 Ω → 0.5 A' },
      { id: 'target', label: '0.5 A at 3 V' },
    ],
    presetEquations: {
      sandbox: 'I = 6 V / R. Doubling R halves I.',
      r2: 'I = 6 / 2 = 3 A',
      r6: 'I = 6 / 6 = 1 A',
      r12: 'I = 6 / 12 = 0.5 A',
      target: 'R = V / I = 3 V / 0.5 A = 6 Ω',
    },
    defaultPreset: 'sandbox',
    sliderPresets: ['sandbox'],
    sliders: [
      { key: 'resistance', label: 'Rheostat Resistance', min: 2, max: 12, step: 0.5, defaultValue: 2, unit: ' Ω' },
    ],
  },
  {
    id: 'CH11-SIM-09',
    num: 7,
    title: 'Different Components Current Lab',
    equation: 'Same 6 V source. Current differs because resistance differs.',
    presets: [
      { id: 'nichrome', label: 'Nichrome Wire' },
      { id: 'torch', label: 'Torch Bulb' },
      { id: 'bulb10', label: '10 W Bulb' },
      { id: 'filament', label: 'Filament V–I' },
    ],
    presetEquations: {
      nichrome: 'Illustrative 6 Ω model wire: I = 1 A at 6 V',
      torch: 'Illustrative higher resistance: less current than the wire model',
      bulb10: 'Wattage is not the resistance at 6 V. This bulb model draws still less current.',
      filament: 'Qualitative filament: heating raises R, so the V–I graph curves',
    },
    defaultPreset: 'nichrome',
    sliders: [],
  },
  {
    id: 'CH11-SIM-10',
    num: 8,
    title: 'Resistance Factors Experiment',
    equation: 'R = ρ l / A. Illustrative wires, fixed 1.5 V.',
    presets: [
      { id: 'base', label: 'Nichrome l, A' },
      { id: 'long', label: 'Length 2l' },
      { id: 'thick', label: 'Thicker Wire' },
      { id: 'copper', label: 'Copper, same size' },
    ],
    presetEquations: {
      base: 'Baseline nichrome. Material, area, temperature and V stay fixed when length is tested.',
      long: 'Double length → double R → half the current',
      thick: 'Larger area → smaller R → larger current',
      copper: 'Table 11.2: copper resistivity is far below nichrome, so current is much larger',
    },
    defaultPreset: 'base',
    sliders: [],
  },
  {
    id: 'CH11-SIM-11',
    num: 9,
    title: 'Length and Cross-section Explorer',
    equation: 'R ∝ l    R ∝ 1/A    A = π d² / 4',
    presets: [
      { id: 'length', label: 'Change Length' },
      { id: 'area', label: 'Double Area' },
      { id: 'diameter', label: 'Double Diameter' },
    ],
    presetEquations: {
      length: '1 m model is 2 Ω, so 3 m is 6 Ω at the same area',
      area: 'Double the area → R becomes half',
      diameter: 'Double the diameter → area × 4 → R becomes one quarter',
    },
    defaultPreset: 'length',
    sliderPresets: ['length', 'diameter'],
    sliders: [
      { key: 'lengthM', label: 'Length', min: 1, max: 3, step: 0.5, defaultValue: 1, unit: ' m' },
      { key: 'diameterScale', label: 'Diameter Scale', min: 1, max: 2, step: 0.5, defaultValue: 1, unit: '×' },
    ],
  },
  {
    id: 'CH11-SIM-13',
    num: 10,
    title: 'Series Current Measurement',
    equation: '6 V · 1 Ω + 2 Ω + 3 Ω = 6 Ω · I = 1 A everywhere',
    presets: [
      { id: 'before', label: 'Before R1' },
      { id: 'between', label: 'Between Resistors' },
      { id: 'after', label: 'After R3' },
      { id: 'open', label: 'One Resistor Out' },
    ],
    presetEquations: {
      before: 'Series current is the same at every point in the single loop',
      between: 'Current does not get used up inside a resistor',
      after: 'Ammeter after the last resistor still reads 1 A',
      open: 'Removing any resistor opens the only path. Current is zero everywhere.',
    },
    defaultPreset: 'before',
    sliders: [],
  },
  {
    id: 'CH11-SIM-14',
    num: 11,
    title: 'Series Voltage Measurement',
    equation: 'V = I R. Drops add up to the supply.',
    presets: [
      { id: 'three', label: '1 Ω, 2 Ω, 3 Ω at 6 V' },
      { id: 'two', label: '2 Ω and 4 Ω at 12 V' },
      { id: 'swapped', label: 'Swap the Pair' },
    ],
    presetEquations: {
      three: 'Drops 1 V + 2 V + 3 V = 6 V. Larger R takes a larger drop.',
      two: 'I = 2 A. Drops are 4 V and 8 V.',
      swapped: 'Order does not change the drops. The larger resistor still has 8 V.',
    },
    defaultPreset: 'three',
    sliders: [],
  },
  {
    id: 'CH11-SIM-15',
    num: 12,
    title: 'Series Equivalent Resistance',
    equation: 'Rₛ = R₁ + R₂ + R₃. Same supply current.',
    presets: [
      { id: 'network', label: 'Three Resistors' },
      { id: 'equivalent', label: 'Replace with Rₛ' },
    ],
    presetEquations: {
      network: 'Add the resistances. Internal drops are not the same as one resistor.',
      equivalent: 'The single resistor draws the same current from the same supply',
    },
    defaultPreset: 'network',
    sliders: [
      { key: 'r1', label: 'R₁', min: 1, max: 10, step: 1, defaultValue: 2, unit: ' Ω' },
      { key: 'r2', label: 'R₂', min: 1, max: 10, step: 1, defaultValue: 4, unit: ' Ω' },
      { key: 'r3', label: 'R₃', min: 1, max: 10, step: 1, defaultValue: 6, unit: ' Ω' },
    ],
  },
  {
    id: 'CH11-SIM-16',
    num: 13,
    title: 'Parallel Current and Voltage',
    equation: '6 V across 3 Ω, 6 Ω and 12 Ω. Branch currents 2 A, 1 A, 0.5 A.',
    presets: [
      { id: 'all', label: 'All Branches' },
      { id: 'b3', label: 'Ammeter in 3 Ω' },
      { id: 'b6', label: 'Ammeter in 6 Ω' },
      { id: 'b12', label: 'Ammeter in 12 Ω' },
      { id: 'open', label: 'Open the 3 Ω Branch' },
    ],
    presetEquations: {
      all: 'Same 6 V on every branch. Total current 2 + 1 + 0.5 = 3.5 A',
      b3: 'Lowest resistance carries the largest current: 6 V / 3 Ω = 2 A',
      b6: '6 V / 6 Ω = 1 A',
      b12: '6 V / 12 Ω = 0.5 A',
      open: 'Opening one branch leaves the other two working',
    },
    defaultPreset: 'all',
    sliders: [],
  },
  {
    id: 'CH11-SIM-17',
    num: 14,
    title: 'Parallel Equivalent Resistance',
    equation: '1/Rₚ = 1/R₁ + 1/R₂ + …  Rₚ is smaller than the smallest branch.',
    presets: [
      { id: 'six_three', label: '6 Ω ∥ 3 Ω' },
      { id: 'equal', label: '4 Ω ∥ 4 Ω' },
      { id: 'three', label: 'Add a Third' },
    ],
    presetEquations: {
      six_three: '1/R = 1/6 + 1/3 = 1/2 → Rₚ = 2 Ω',
      equal: '4 Ω in parallel with 4 Ω is 2 Ω',
      three: 'A third positive branch lowers Rₚ further',
    },
    defaultPreset: 'six_three',
    sliderPresets: ['three'],
    sliders: [
      { key: 'r3', label: 'Third Branch', min: 1, max: 12, step: 1, defaultValue: 6, unit: ' Ω' },
    ],
  },
  {
    id: 'CH11-SIM-18',
    num: 15,
    title: 'Series versus Parallel',
    equation: 'Two 6 Ω resistors, 6 V supply',
    presets: [
      { id: 'compare', label: 'Both Circuits' },
      { id: 'open_series', label: 'Open One Series' },
      { id: 'open_parallel', label: 'Open One Parallel' },
    ],
    presetEquations: {
      compare: 'Series: 12 Ω, 0.5 A. Parallel: 3 Ω, 2 A.',
      open_series: 'One open series resistor stops the whole loop',
      open_parallel: 'One open parallel branch leaves the other 6 Ω branch working at 1 A',
    },
    defaultPreset: 'compare',
    sliders: [],
  },
  {
    id: 'CH11-SIM-19',
    num: 16,
    title: 'Mixed Resistor Network',
    equation: '6 Ω ∥ 3 Ω in series with 4 Ω, at 12 V',
    presets: [
      { id: 'group', label: 'Reduce Parallel Pair' },
      { id: 'total', label: 'Add the Series 4 Ω' },
      { id: 'branches', label: 'Branch Currents' },
    ],
    presetEquations: {
      group: '6 Ω ∥ 3 Ω = 2 Ω',
      total: '2 Ω + 4 Ω = 6 Ω. I = 12 V / 6 Ω = 2 A',
      branches: 'Parallel group 4 V, series resistor 8 V. Current in 6 Ω is 4/6 A.',
    },
    defaultPreset: 'total',
    sliders: [],
  },
  {
    id: 'CH11-SIM-20',
    num: 17,
    title: 'Home Appliance Switches',
    equation: 'Household loads are drawn in parallel. This is a diagram, not a wiring guide.',
    presets: [
      { id: 'all_on', label: 'Parallel, All On' },
      { id: 'one_off', label: 'One Switch Off' },
      { id: 'series_break', label: 'Series String Break' },
    ],
    presetEquations: {
      all_on: 'Each parallel load stays at the supply voltage. Total current is the sum.',
      one_off: 'Switching one branch off does not turn the others off',
      series_break: 'Opening any lamp in a series string stops every lamp',
    },
    defaultPreset: 'all_on',
    sliders: [],
  },
  {
    id: 'CH11-SIM-25',
    num: 18,
    title: 'Fuse Protection',
    equation: 'Virtual 1 kW iron at 220 V. Textbook 5 A fuse. Not an installation guide.',
    presets: [
      { id: 'normal', label: 'Normal Current' },
      { id: 'overload', label: 'Overload Opens Fuse' },
    ],
    presetEquations: {
      normal: 'I = 1000 W / 220 V ≈ 4.55 A, below the 5 A fuse',
      overload: 'A series fuse opens and stops current in the whole loop',
    },
    defaultPreset: 'normal',
    sliders: [],
  },
];

export function getInitialCh11State(sim) {
  const values = {};
  (sim.sliders || []).forEach((slider) => {
    values[slider.key] = slider.defaultValue;
  });
  return {
    preset: sim.defaultPreset || sim.presets?.[0]?.id || 'default',
    values,
  };
}

export function getVisibleCh11Sliders(sim, state) {
  if (!sim.sliders?.length) return [];
  if (sim.sliderPresets && !sim.sliderPresets.includes(state.preset)) return [];
  if (sim.id === 'CH11-SIM-11' && state.preset === 'length') {
    return sim.sliders.filter((slider) => slider.key === 'lengthM');
  }
  if (sim.id === 'CH11-SIM-11' && state.preset === 'diameter') {
    return sim.sliders.filter((slider) => slider.key === 'diameterScale');
  }
  return sim.sliders;
}
