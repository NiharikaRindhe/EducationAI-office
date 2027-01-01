// Configuration and shared sample library for Class 7 Science — Chapter 3:
// Electricity: Circuits and their Components (CH03-S01 through CH03-S26).
// Qualitative NCERT Curiosity Grade 7 (pp. 23–40); zero Ohm's law or mains experiments.

export const MATERIAL_SAMPLES = [
  { id: 'metal_spoon', name: 'Metal Spoon', conducts: true, category: 'Conductor (Metal)', color: '#94a3b8' },
  { id: 'coin', name: 'Metal Coin', conducts: true, category: 'Conductor (Metal)', color: '#eab308' },
  { id: 'key', name: 'Steel Key', conducts: true, category: 'Conductor (Metal)', color: '#cbd5e1' },
  { id: 'foil', name: 'Aluminium Foil', conducts: true, category: 'Conductor (Metal)', color: '#e2e8f0' },
  { id: 'copper_wire', name: 'Copper Wire', conducts: true, category: 'Conductor (Metal)', color: '#ea580c' },
  { id: 'graphite', name: 'Pencil Lead (Graphite)*', conducts: true, category: 'Conductor (Non-metal)*', color: '#475569' },
  { id: 'wood', name: 'Dry Wood', conducts: false, category: 'Insulator', color: '#a16207' },
  { id: 'rubber', name: 'Rubber Eraser', conducts: false, category: 'Insulator', color: '#f472b6' },
  { id: 'plastic', name: 'Plastic Scale', conducts: false, category: 'Insulator', color: '#60a5fa' },
  { id: 'glass', name: 'Glass Strip', conducts: false, category: 'Insulator', color: '#bae6fd' },
  { id: 'paper', name: 'Dry Paper', conducts: false, category: 'Insulator', color: '#f8fafc' },
  { id: 'cotton', name: 'Dry Cotton Thread', conducts: false, category: 'Insulator', color: '#fef3c7' },
];

export const TABLE_3_1_CASES = [
  { id: 'a1', label: 'Arr. 1 (Complete)', wireTop: 'cap-base', wireBot: 'disc-side', glows: true, reason: 'Both terminals of the cell connect to separate terminals of the lamp!' },
  { id: 'a2', label: 'Arr. 2 (Open Top)', wireTop: 'open', wireBot: 'disc-side', glows: false, reason: 'Broken wire at top — circuit is open.' },
  { id: 'a3', label: 'Arr. 3 (Open Bottom)', wireTop: 'cap-base', wireBot: 'open', glows: false, reason: 'Broken wire at bottom — circuit is open.' },
  { id: 'a4', label: 'Arr. 4 (Both to −)', wireTop: 'disc-base', wireBot: 'disc-side', glows: false, reason: 'Both wires go to the negative terminal only — no complete loop across the cell.' },
  { id: 'a5', label: 'Arr. 5 (Both to +)', wireTop: 'cap-base', wireBot: 'cap-side', glows: false, reason: 'Both wires go to the positive terminal only — no complete loop across the cell.' },
  { id: 'a6', label: 'Arr. 6 (Swapped Ends)', wireTop: 'cap-side', wireBot: 'disc-base', glows: true, reason: 'Filament has no polarity — connecting cell +/− to lamp side/base still completes the loop!' },
];

export const CH03_SIMS = [
  { id: 'CH03-S02', num: 2, title: 'Explore a Torchlight', badge: 'Activity 3.1', question: 'What parts inside a torch help the lamp light up?', pages: 'p. 24', presets: [{ id: 'off', label: 'Switch OFF' }, { id: 'on', label: 'Switch ON' }, { id: 'xray', label: 'Inside Cutaway' }], defaultPreset: 'xray' },
  { id: 'CH03-S04', num: 4, title: 'Arrange Cells in a Battery', badge: 'Activity 3.3', question: 'How should two cells be placed inside a torch holder?', pages: 'pp. 25–26', presets: [{ id: 'correct', label: '+/− → +/− (Right)' }, { id: 'oppose_pp', label: '+/+ Facing' }, { id: 'oppose_mm', label: '−/− Facing' }], defaultPreset: 'correct' },
  { id: 'CH03-S06', num: 6, title: 'Inside an Incandescent Lamp', badge: 'Activity 3.4', question: 'What parts make up a small filament lamp?', pages: 'p. 26', presets: [{ id: 'normal', label: 'Outer View' }, { id: 'cutaway', label: 'Cutaway & Labels' }, { id: 'lit', label: 'Glowing Filament' }], defaultPreset: 'cutaway' },
  { id: 'CH03-S09', num: 9, title: 'Make the Lamp Glow', badge: 'Table 3.1', question: 'Which of the six textbook arrangements make the lamp glow?', pages: 'pp. 28–30', presets: TABLE_3_1_CASES.map((c) => ({ id: c.id, label: c.label })), defaultPreset: 'a1' },
  { id: 'CH03-S10', num: 10, title: 'Trace Electric Current', badge: 'Fig. 3.9', question: 'Which way does conventional current flow in a closed circuit?', pages: 'p. 30', presets: [{ id: 'normal', label: 'Cell + Left' }, { id: 'reversed', label: 'Cell Reversed' }, { id: 'open', label: 'Wire Open' }], defaultPreset: 'normal' },
  { id: 'CH03-S11', num: 11, title: 'Fused Lamp Explorer', badge: 'Broken Filament', question: 'Why does a fused lamp stay dark even in a closed circuit?', pages: 'p. 30', presets: [{ id: 'intact', label: 'Intact Filament' }, { id: 'fused', label: 'Broken Filament' }], defaultPreset: 'fused' },
  { id: 'CH03-S12', num: 12, title: 'Make an LED Glow', badge: 'Activity 3.7', question: 'Why does an LED glow in only one orientation?', pages: 'pp. 30–31', presets: [{ id: 'forward', label: 'Forward (+ to Long)' }, { id: 'reverse', label: 'Reversed (+ to Short)' }], defaultPreset: 'forward' },
  { id: 'CH03-S14', num: 14, title: 'Open and Closed Circuits', badge: 'Activity 3.9', question: 'Does a switch have to sit next to the lamp to stop current?', pages: 'p. 32', presets: [{ id: 'closed_right', label: 'Closed (Right)' }, { id: 'open_right', label: 'Open (Right)' }, { id: 'open_left', label: 'Open (Left)' }, { id: 'closed_left', label: 'Closed (Left)' }], defaultPreset: 'closed_right' },
  { id: 'CH03-S15', num: 15, title: 'Circuit Symbol Explorer', badge: 'Table 3.2', question: 'What standard symbols represent common circuit components?', pages: 'pp. 33–34', presets: [{ id: 'all', label: 'All Symbols' }, { id: 'cell', label: 'Cell / Battery' }, { id: 'lamp', label: 'Lamp & LED' }, { id: 'switch', label: 'Switch & Wire' }], defaultPreset: 'all' },
  { id: 'CH03-S16', num: 16, title: 'Build a Circuit Diagram', badge: 'Activity 3.10', question: 'How does a real component loop map to a symbol diagram?', pages: 'p. 34', presets: [{ id: 'lamp_on', label: 'Lamp (Closed)' }, { id: 'lamp_off', label: 'Lamp (Open)' }, { id: 'led_on', label: 'LED (Forward)' }], defaultPreset: 'lamp_on' },
  { id: 'CH03-S18', num: 18, title: 'Test Everyday Materials', badge: 'Table 3.3', question: 'Which dry materials conduct electricity and which insulate?', pages: 'pp. 35–36', presets: null },
  { id: 'CH03-S20', num: 20, title: 'Two Lamps in One Loop', badge: 'Fig. 3.17', question: 'What happens to both lamps when one filament breaks in series?', pages: 'p. 38', presets: [{ id: 'both_ok', label: 'Both Intact' }, { id: 'l1_broken', label: 'Lamp 1 Broken' }, { id: 'l2_broken', label: 'Lamp 2 Broken' }], defaultPreset: 'both_ok' },
  { id: 'CH03-S22', num: 22, title: 'Find the Circuit Fault', badge: 'Figs. 3.19–3.21', question: 'How can we inspect and repair a non-working circuit?', pages: 'pp. 38–39', presets: [{ id: 'loose_wire', label: 'Fault 1: Loose Wire' }, { id: 'fused_bulb', label: 'Fault 2: Fused Lamp' }, { id: 'bad_cell', label: 'Fault 3: Flipped Cell' }], defaultPreset: 'loose_wire' },
  { id: 'CH03-S24', num: 24, title: 'Solar-Powered Toy Fan', badge: 'Fig. 3.22', question: 'How does sunlight drive a simple solar-panel circuit?', pages: 'p. 40', presets: [{ id: 'sun', label: 'Bright Sunlight' }, { id: 'shade', label: 'In Shade' }, { id: 'disconnected', label: 'Wire Disconnected' }], defaultPreset: 'sun' },
];

export function getInitialSimState(sim) {
  return {
    preset: sim.defaultPreset ?? sim.presets?.[0]?.id ?? null,
    values: {},
  };
}
