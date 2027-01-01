// Single source of truth for Class 7 Science — Chapter 2:
// Exploring Substances: Acidic, Basic, and Neutral (CH02-S01 through CH02-S24).
// All outcomes are qualitative NCERT Curiosity Grade 7 (pp. 7–22) teaching presets.

export const SAMPLES_DB = {
  lemon: { id: 'lemon', name: 'Lemon Juice', short: 'Lemon', nature: 'acidic', acidName: 'Citric acid', liquid: '#fef08a' },
  vinegar: { id: 'vinegar', name: 'Vinegar', short: 'Vinegar', nature: 'acidic', acidName: 'Acetic acid', liquid: '#fde68a' },
  amla: { id: 'amla', name: 'Amla Juice', short: 'Amla', nature: 'acidic', acidName: 'Ascorbic acid and citric acid', liquid: '#d9f99d' },
  tamarind: { id: 'tamarind', name: 'Tamarind Water', short: 'Tamarind', nature: 'acidic', acidName: 'Tartaric acid', liquid: '#fcd34d' },
  curd: { id: 'curd', name: 'Curd (Whey)', short: 'Curd', nature: 'acidic', acidName: 'Lactic acid', liquid: '#f8fafc' },
  soap: { id: 'soap', name: 'Soap Solution', short: 'Soap', nature: 'basic', acidName: 'Basic cleaning solution', liquid: '#e2e8f0' },
  baking_soda: { id: 'baking_soda', name: 'Baking Soda Soln', short: 'Baking Soda', nature: 'basic', acidName: 'Mild base preset', liquid: '#f1f5f9', weakTurmeric: true },
  lime_water: { id: 'lime_water', name: 'Lime Water', short: 'Lime Water', nature: 'basic', acidName: 'Calcium hydroxide (basic)', liquid: '#e0f2fe' },
  washing_powder: { id: 'washing_powder', name: 'Washing Powder', short: 'Washing Pwd', nature: 'basic', acidName: 'Basic detergent preset', liquid: '#dbeafe' },
  tap_water: { id: 'tap_water', name: 'Tap Water (Rep.)', short: 'Tap Water', nature: 'neutral', acidName: 'Neutral preset', liquid: '#e0f2fe' },
  sugar: { id: 'sugar', name: 'Sugar Solution', short: 'Sugar', nature: 'neutral', acidName: 'Neutral preset', liquid: '#fef9c3' },
  salt: { id: 'salt', name: 'Salt Solution', short: 'Salt', nature: 'neutral', acidName: 'Neutral preset', liquid: '#f0f9ff' },
};

// Baseline response matrix matching Section 6.2 of lesson plan
export function getIndicatorResponse(nature, indicator, opts = {}) {
  if (indicator === 'blue_litmus') {
    if (nature === 'acidic') return { color: '#ef4444', label: 'Turns Red', changed: true };
    return { color: '#3b82f6', label: 'Stays Blue (Unchanged)', changed: false };
  }
  if (indicator === 'red_litmus') {
    if (nature === 'basic') return { color: '#3b82f6', label: 'Turns Blue', changed: true };
    return { color: '#ef4444', label: 'Stays Red (Unchanged)', changed: false };
  }
  if (indicator === 'rose') {
    if (nature === 'acidic') return { color: '#e11d48', label: 'Red Shade', changed: true };
    if (nature === 'basic') return { color: '#16a34a', label: 'Green Shade', changed: true };
    return { color: '#db2777', label: 'Original Rose (Unchanged)', changed: false };
  }
  if (indicator === 'turmeric') {
    if (nature === 'basic') {
      return opts.weakTurmeric
        ? { color: '#c2410c', label: 'Reddish-Brown (if strong enough)', changed: true }
        : { color: '#991b1b', label: 'Reddish-Brown', changed: true };
    }
    return { color: '#facc15', label: 'Yellow (Unchanged)', changed: false };
  }
  if (indicator === 'onion') {
    if (nature === 'basic') return { color: '#cbd5e1', label: 'Odour Reduced', changed: true };
    return { color: '#a855f7', label: 'Onion Odour Retained', changed: false };
  }
  return { color: '#cbd5e1', label: 'Untested', changed: false };
}

export const CH02_SIMS = [
  {
    id: 'CH02-S02',
    num: 2,
    title: 'Blue and Red Litmus Testing Lab',
    badge: 'Activity 2.1',
    question: 'How do two litmus colours help identify a substance?',
    pages: 'pp. 8–10',
    presets: null,
    sliders: [],
  },
  {
    id: 'CH02-S07',
    num: 7,
    title: 'Red Rose Colour Change Lab',
    badge: 'Activity 2.4',
    question: 'Why does rose extract turn different colours?',
    pages: 'pp. 12–13',
    presets: [
      { id: 'compare', label: 'Lemon vs Soap' },
      { id: 'lemon', label: 'Lemon (Acid)' },
      { id: 'vinegar', label: 'Vinegar (Acid)' },
      { id: 'soap', label: 'Soap (Base)' },
      { id: 'lime_water', label: 'Lime Water (Base)' },
      { id: 'sugar', label: 'Sugar (Neutral)' },
    ],
    defaultPreset: 'compare',
    sliders: [],
  },
  {
    id: 'CH02-S08',
    num: 8,
    title: 'Natural Indicator Comparison Station',
    badge: 'Extension',
    question: 'Can different natural materials reveal the same property?',
    pages: 'pp. 13–15, 19',
    presets: [
      { id: 'grid', label: 'Full Matrix' },
      { id: 'acidic', label: 'Focus: Acidic' },
      { id: 'basic', label: 'Focus: Basic' },
      { id: 'neutral', label: 'Focus: Neutral' },
    ],
    defaultPreset: 'grid',
    sliders: [],
  },
  {
    id: 'CH02-S11',
    num: 11,
    title: 'Why Turmeric Alone Is Not Enough',
    badge: 'Q10 Evidence',
    question: 'Can turmeric distinguish vinegar from sugar solution?',
    pages: 'pp. 15, 21',
    presets: null,
    sliders: [],
  },
  {
    id: 'CH02-S14',
    num: 14,
    title: 'Onion as an Olfactory Indicator',
    badge: 'Activity 2.6',
    question: 'Can an indicator work without colour?',
    pages: 'p. 16',
    presets: [
      { id: 'prep', label: '1. Seal Overnight' },
      { id: 'test', label: '2. Compare Acid vs Base' },
    ],
    defaultPreset: 'test',
    sliders: [],
  },
  {
    id: 'CH02-S15',
    num: 15,
    title: 'Multi-Indicator Mystery Lab',
    badge: 'Q2–5, Q7, Q11',
    question: 'How can several indicators reveal an unknown sample?',
    pages: 'pp. 20–21',
    presets: null,
    sliders: [],
  },
  {
    id: 'CH02-S16',
    num: 16,
    title: 'Neutralisation: Lemon & Lime Water',
    badge: 'Activity 2.7',
    question: 'What happens when acidic and basic liquids are mixed?',
    pages: 'pp. 17–18',
    presets: null,
    sliders: [],
  },
  {
    id: 'CH02-S17',
    num: 17,
    title: 'Acid + Base: Products and Heat',
    badge: 'Word Equation',
    question: 'What forms when an acid and a base neutralise each other?',
    pages: 'p. 18',
    presets: [
      { id: 'unmixed', label: 'Unmixed Start' },
      { id: 'mixed', label: 'Neutralised Mix' },
      { id: 'particles', label: 'Particle View' },
    ],
    defaultPreset: 'mixed',
    sliders: [],
  },
  {
    id: 'CH02-S20',
    num: 20,
    title: 'Test and Improve Garden Soil',
    badge: 'Situation 2',
    question: 'How might unsuitable soil acidity affect plants?',
    pages: 'pp. 18–19, 21–22',
    presets: [
      { id: 'acidic', label: 'Acidic Soil (+ Lime)' },
      { id: 'basic', label: 'Basic Soil (+ Organic)' },
      { id: 'neutral_low', label: 'Neutral (Low Nutrient)' },
    ],
    defaultPreset: 'acidic',
    sliders: [],
  },
  {
    id: 'CH02-S21',
    num: 21,
    title: 'Industrial Waste and Lake Life',
    badge: 'Situation 3',
    question: 'Why should acidic industrial waste be treated before entering a lake?',
    pages: 'p. 19',
    presets: [
      { id: 'untreated', label: 'Untreated Discharge' },
      { id: 'treated', label: 'Neutralised + Checked' },
    ],
    defaultPreset: 'untreated',
    sliders: [],
  },
  {
    id: 'CH02-S23',
    num: 23,
    title: 'Vinegar on Eggshell or Marble',
    badge: 'Dive Deeper',
    question: 'Why do bubbles appear with vinegar but not with soap in this example?',
    pages: 'p. 22',
    presets: [
      { id: 'eggshell', label: 'Eggshell' },
      { id: 'marble', label: 'Marble Chip' },
    ],
    defaultPreset: 'eggshell',
    sliders: [],
  },
];

export function natureTone(nature) {
  if (nature === 'acidic') return 'rose';
  if (nature === 'basic') return 'sky';
  if (nature === 'neutral') return 'emerald';
  return 'slate';
}

export function getInitialSimState(sim) {
  const values = {};
  (sim.sliders || []).forEach((s) => {
    values[s.key] = s.defaultValue;
  });
  return {
    preset: sim.defaultPreset ?? sim.presets?.[0]?.id ?? null,
    values,
  };
}
