// Configuration for Class 7 Science — Chapter 5:
// Changes Around Us: Physical and Chemical (CH05-S01 through CH05-S37).
// Qualitative NCERT Curiosity Grade 7 (pp. 57–72); zero compulsory predictions or quizzes.

export const CH05_SIMS = [
  { id: 'CH05-S02', num: 2, title: 'Ice, Water and Steam', badge: 'State Change', question: 'How can water cycle between solid, liquid and vapour?', pages: 'pp. 58–59, 66', presets: [{ id: 'ice', label: 'Solid Ice' }, { id: 'water', label: 'Liquid Water' }, { id: 'steam', label: 'Water Vapour' }, { id: 'condense', label: 'Condensing' }], defaultPreset: 'water' },
  { id: 'CH05-S08', num: 8, title: 'Vinegar and Baking Soda', badge: 'Activity 5.4', question: 'What evidence shows a chemical change happens here?', pages: 'p. 61', presets: [{ id: 'separate', label: 'Vinegar Only' }, { id: 'fizz', label: '+ Baking Soda (Fizz)' }], defaultPreset: 'fizz' },
  { id: 'CH05-S09', num: 9, title: 'Test the Gas with Lime Water', badge: 'CO₂ Test', question: 'How do we confirm the fizzing gas is carbon dioxide?', pages: 'pp. 61, 71', presets: [{ id: 'ready', label: 'Ready' }, { id: 'pass', label: 'Pass Gas → Milky' }], defaultPreset: 'pass' },
  { id: 'CH05-S10', num: 10, title: 'Chemical Reaction Comparison Lab', badge: 'Mixtures', question: 'Which mixtures release CO₂ gas and turn lime water milky?', pages: 'pp. 61, 71', presets: [{ id: 'vin_soda', label: 'Vinegar + Soda' }, { id: 'lem_soda', label: 'Lemon + Soda' }, { id: 'lem_vin', label: 'Lemon + Vinegar' }, { id: 'vin_salt', label: 'Vinegar + Salt' }, { id: 'soda_h2o', label: 'Soda + Water' }], defaultPreset: 'vin_soda' },
  { id: 'CH05-S14', num: 14, title: 'Covered & Uncovered Candle', badge: 'Activity 5.5', question: 'Why does a covered candle flame go out?', pages: 'pp. 62–63', presets: [{ id: 'open', label: 'Both Uncovered' }, { id: 'covered', label: 'One Covered (Out)' }], defaultPreset: 'covered' },
  { id: 'CH05-S17', num: 17, title: 'Ignition Temperature Explorer', badge: 'Activity 5.6', question: 'Why must a fuel be warmed enough before it catches fire?', pages: 'pp. 63–64', presets: [{ id: 'cool', label: 'Cool Paper' }, { id: 'warming', label: 'Warming' }, { id: 'ignition', label: 'Threshold Reached' }], defaultPreset: 'ignition' },
  { id: 'CH05-S18', num: 18, title: 'Magnifying Glass and Sunlight', badge: 'Focused Light', question: 'How does focusing sunlight heat paper?', pages: 'p. 64', presets: [{ id: 'spread', label: 'Unfocused Light' }, { id: 'focused', label: 'Focused Spot' }], defaultPreset: 'focused' },
  { id: 'CH05-S19', num: 19, title: 'Interactive Fire Triangle', badge: 'Fig. 5.8', question: 'What three requirements sustain combustion together?', pages: 'p. 64', presets: null },
  { id: 'CH05-S20', num: 20, title: 'How Fire Extinguishing Works', badge: 'Interrupt Fire', question: 'Which factor can be removed to stop combustion?', pages: 'pp. 63–64', presets: [{ id: 'oxygen', label: 'Block Oxygen' }, { id: 'heat', label: 'Cool Down (Heat)' }, { id: 'fuel', label: 'Remove Fuel' }], defaultPreset: 'oxygen' },
  { id: 'CH05-S21', num: 21, title: 'Inside a Burning Candle', badge: 'Activity 5.7', question: 'Which parts of a burning candle are physical vs chemical?', pages: 'p. 65', presets: [{ id: 'overview', label: 'Full Anatomy' }, { id: 'melt', label: 'Melting Wax (Physical)' }, { id: 'burn', label: 'Burning Vapour (Chemical)' }], defaultPreset: 'overview' },
  { id: 'CH05-S24', num: 24, title: 'Milk to Curd', badge: 'Food Chemistry', question: 'Why is curd formation an irreversible chemical change?', pages: 'pp. 66, 70', presets: [{ id: 'milk', label: 'Milk + Starter' }, { id: 'curd', label: 'Set Curd' }], defaultPreset: 'curd' },
  { id: 'CH05-S28', num: 28, title: 'Physical Weathering of Rocks', badge: 'Section 5.7.1', question: 'How do roots, ice and temperature crack rocks?', pages: 'p. 67', presets: [{ id: 'roots', label: 'Growing Roots' }, { id: 'ice', label: 'Freeze–Thaw' }, { id: 'temp', label: 'Day/Night Heat' }], defaultPreset: 'roots' },
  { id: 'CH05-S29', num: 29, title: 'Chemical Weathering of Rocks', badge: 'Section 5.7.1', question: 'How does moist air slowly alter basalt rock surfaces?', pages: 'p. 67', presets: [{ id: 'fresh', label: 'Dark Basalt' }, { id: 'weathered', label: 'Red Oxide Layer' }], defaultPreset: 'weathered' },
  { id: 'CH05-S35', num: 35, title: 'Yeast and Balloon Experiment', badge: 'Extension', question: 'How does yeast fermentation inflate a balloon with CO₂?', pages: 'p. 72', presets: [{ id: 'start', label: '1. Sugar + Yeast' }, { id: 'inflated', label: '2. Balloon Inflates' }, { id: 'lime', label: '3. Lime Water Test' }], defaultPreset: 'inflated' },
  { id: 'CH05-S37', num: 37, title: 'Physical & Chemical Venn Diagram', badge: 'Exercise 9', question: 'Which processes combine physical AND chemical changes?', pages: 'pp. 70–71', presets: null },
];

export function getInitialSimState(sim) {
  return {
    preset: sim.defaultPreset ?? sim.presets?.[0]?.id ?? null,
    values: {},
  };
}
