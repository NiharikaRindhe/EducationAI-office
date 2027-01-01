// Configuration for Class 7 Science — Chapter 4:
// The World of Metals and Non-metals (CH04-S01 through CH04-S29).
// Qualitative NCERT Curiosity Grade 7 (pp. 41–56) — zero invented rates, forces, or temperatures.

export const CH04_MATERIALS = {
  copper: { id: 'copper', name: 'Copper', color: '#ea580c', lustre: 'Lustrous (shiny)', hardness: 'Hard solid', malleable: true, conducts: true, kind: 'Typical Metal', note: 'Typical metal — shiny reddish-brown solid' },
  aluminium: { id: 'aluminium', name: 'Aluminium', color: '#cbd5e1', lustre: 'Lustrous (shiny)', hardness: 'Hard solid', malleable: true, conducts: true, kind: 'Typical Metal', note: 'Lightweight malleable metal' },
  iron: { id: 'iron', name: 'Iron', color: '#64748b', lustre: 'Lustrous when polished', hardness: 'Very hard solid', malleable: true, conducts: true, kind: 'Typical Metal', note: 'Strong metal used in tools & bridges' },
  coal: { id: 'coal', name: 'Coal*', color: '#1e293b', lustre: 'Dull (non-lustrous)', hardness: 'Brittle solid', malleable: false, conducts: false, kind: 'Other Material', note: '*Not an element (mixture rich in carbon); conductivity varies' },
  sulfur: { id: 'sulfur', name: 'Sulfur', color: '#facc15', lustre: 'Dull yellow', hardness: 'Brittle solid', malleable: false, conducts: false, kind: 'Non-metal', note: 'Non-metal element — breaks into powder' },
  wood: { id: 'wood', name: 'Dry Wood*', color: '#a16207', lustre: 'Dull (non-lustrous)', hardness: 'Moderate / fibrous', malleable: false, conducts: false, kind: 'Other Material', note: '*Organic material, not an element' },
  stone: { id: 'stone', name: 'Stone*', color: '#78716c', lustre: 'Dull', hardness: 'Hard / brittle', malleable: false, conducts: false, note: '*Mineral mixture, not an element' },
  rubber: { id: 'rubber', name: 'Rubber*', color: '#f472b6', lustre: 'Dull', hardness: 'Soft / elastic', malleable: false, conducts: false, note: '*Insulating polymer, not an element' },
  nylon: { id: 'nylon', name: 'Nylon*', color: '#93c5fd', lustre: 'Slightly glossy', hardness: 'Flexible fibre', malleable: false, conducts: false, note: '*Synthetic polymer, not an element' },
};

export const CH04_SIMS = [
  { id: 'CH04-S03', num: 3, title: 'Hammer and Flatten Materials', badge: 'Activity 4.1', question: 'Which materials flatten into sheets and which crumble?', pages: 'pp. 42–44', presets: ['iron', 'copper', 'aluminium', 'coal', 'sulfur', 'wood'].map((id) => ({ id, label: CH04_MATERIALS[id].name.replace('*', '') })), defaultPreset: 'iron' },
  { id: 'CH04-S05', num: 5, title: 'Metal Property Exceptions', badge: 'Exceptions', question: 'Are all metals hard solids at room temperature?', pages: 'p. 43', presets: [{ id: 'iron', label: 'Iron (Typical)' }, { id: 'sodium', label: 'Sodium (Soft)' }, { id: 'potassium', label: 'Potassium (Soft)' }, { id: 'mercury', label: 'Mercury (Liquid)' }], defaultPreset: 'mercury' },
  { id: 'CH04-S08', num: 8, title: 'Drop and Listen', badge: 'Activity 4.2', question: 'Which objects produce a ringing (sonorous) sound?', pages: 'pp. 45–46', presets: [{ id: 'spoon', label: 'Metal Spoon' }, { id: 'coin', label: 'Metal Coin' }, { id: 'coal', label: 'Coal Lump' }, { id: 'wood', label: 'Wood Piece' }], defaultPreset: 'spoon' },
  { id: 'CH04-S09', num: 9, title: 'Metal & Wooden Spoon Experiment', badge: 'Activity 4.3', question: 'Which spoon warms up faster in hot water?', pages: 'pp. 46–47', presets: [{ id: 'start', label: 'Start' }, { id: 'later', label: 'After Few Min' }], defaultPreset: 'later' },
  { id: 'CH04-S11', num: 11, title: 'Electrical Conductivity Testing Lab', badge: 'Activity 4.4', question: 'Which samples conduct electricity in this tester?', pages: 'pp. 47–48', presets: null },
  { id: 'CH04-S13', num: 13, title: 'Three-Bottle Rusting Experiment', badge: 'Activity 4.5', question: 'What two conditions are needed for iron to rust?', pages: 'pp. 48–50', presets: [{ id: 'day1', label: 'Day 1 (Setup)' }, { id: 'day10', label: 'Day 8–10 (Result)' }], defaultPreset: 'day10' },
  { id: 'CH04-S15', num: 15, title: 'Protect Iron from Rusting', badge: 'Coatings', question: 'How do coatings slow down rusting on iron?', pages: 'pp. 50, 56', presets: [{ id: 'bare', label: 'Bare Iron' }, { id: 'paint', label: 'Painted' }, { id: 'oil', label: 'Oiled / Greased' }, { id: 'zinc', label: 'Galvanised (Zinc)' }], defaultPreset: 'zinc' },
  { id: 'CH04-S17', num: 17, title: 'Burning Magnesium Ribbon', badge: 'Activity 4.6', question: 'What forms when magnesium burns in air?', pages: 'p. 51', presets: [{ id: 'before', label: '1. Before' }, { id: 'burning', label: '2. Burning (Schematic)' }, { id: 'ash', label: '3. White Powder (MgO)' }], defaultPreset: 'burning' },
  { id: 'CH04-S18', num: 18, title: 'Test Magnesium Oxide', badge: 'Basic Oxide', question: 'Is magnesium oxide mixed with water acidic or basic?', pages: 'p. 51', presets: [{ id: 'mix', label: '1. Add Water' }, { id: 'test', label: '2. Test Litmus' }], defaultPreset: 'test' },
  { id: 'CH04-S19', num: 19, title: 'Why Sodium Is Stored in Kerosene', badge: 'Reactivity', question: 'Why must sodium be kept away from air and water?', pages: 'p. 52', presets: [{ id: 'stored', label: 'Under Kerosene (Safe)' }, { id: 'exposed', label: 'Exposed to Air/Water' }], defaultPreset: 'stored' },
  { id: 'CH04-S20', num: 20, title: 'Virtual Sulfur Burning Experiment', badge: 'Activity 4.7', question: 'What gas forms when sulfur burns in oxygen?', pages: 'pp. 52–53', presets: [{ id: 'before', label: '1. Yellow Sulfur' }, { id: 'burning', label: '2. Oxidation (Virtual)' }, { id: 'gas', label: '3. SO₂ Gas Collected' }], defaultPreset: 'gas' },
  { id: 'CH04-S21', num: 21, title: 'Test Sulfur Oxide in Water', badge: 'Acidic Oxide', question: 'What happens when sulfur dioxide dissolves in water?', pages: 'pp. 52–53', presets: [{ id: 'dissolve', label: '1. Dissolve SO₂' }, { id: 'test', label: '2. Test Litmus' }], defaultPreset: 'test' },
  { id: 'CH04-S23', num: 23, title: 'Compare Metal & Non-metal Oxides', badge: 'Comparison', question: 'How do MgO and SO₂ solutions differ on litmus?', pages: 'pp. 51–53', presets: [{ id: 'both', label: 'Side-by-Side' }, { id: 'summary', label: 'Summary Rule' }], defaultPreset: 'both' },
];

export function getInitialSimState(sim) {
  return {
    preset: sim.defaultPreset ?? sim.presets?.[0]?.id ?? null,
    values: {},
  };
}
