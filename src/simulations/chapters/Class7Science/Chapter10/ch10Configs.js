// Configuration registry for Class 7 Science — Chapter 10: Life Processes in Plants (40 sims)

export const CH10_SIMS = [
  {
    id: 'CH10-S02',
    num: 2,
    title: 'Three-Pot Plant Growth Experiment',
    badge: 'Activity 10.1 · Table 10.1',
    pages: 'pp. 138–139',
    question: 'How do sunlight and water together affect plant growth over two weeks?',
    presets: [
      { id: 'all', label: 'Compare A, B, C' },
      { id: 'a', label: 'Pot A (Sun + Water)' },
      { id: 'b', label: 'Pot B (Sun, No Water)' },
      { id: 'c', label: 'Pot C (Dark + Water)' },
    ],
  },
  {
    id: 'CH10-S06',
    num: 6,
    title: 'Leaf Starch Testing Laboratory',
    badge: 'Activity 10.2 · Virtual',
    pages: 'pp. 140–141',
    question: 'What are the virtual steps to test a leaf for starch using iodine?',
    presets: [
      { id: 'boil', label: '1. Hot Water' },
      { id: 'decolour', label: '2. Alcohol Bath' },
      { id: 'iodine', label: '3. Add Iodine' },
    ],
  },
  {
    id: 'CH10-S08',
    num: 8,
    title: 'Green and Non-green Leaf Patches',
    badge: 'Activity 10.3 · Variegated',
    pages: 'pp. 141–143',
    question: 'Which patches of a variegated leaf show starch after sunlight exposure?',
    presets: [
      { id: 'before', label: 'Before Iodine' },
      { id: 'after', label: 'After Iodine' },
    ],
  },
  {
    id: 'CH10-S12',
    num: 12,
    title: 'Half-Leaf Bottle Experiment',
    badge: 'Activity 10.4 · CO₂',
    pages: 'pp. 143–144',
    question: 'What happens to the leaf half inside a bottle without carbon dioxide?',
    presets: [
      { id: 'setup', label: 'Setup in Sun' },
      { id: 'iodine', label: 'Iodine Test Result' },
    ],
  },
  {
    id: 'CH10-S14',
    num: 14,
    title: 'Aquatic Plant Bubble Experiment',
    badge: 'Activity 10.5 · O₂',
    pages: 'p. 145',
    question: 'What happens when an aquatic plant sits under a funnel in light vs dark?',
    presets: [
      { id: 'dark', label: 'In Dark' },
      { id: 'light', label: 'In Sunlight' },
    ],
  },
  {
    id: 'CH10-S16',
    num: 16,
    title: 'Interactive Photosynthesis Simulator',
    badge: 'Word Equation',
    pages: 'pp. 144–146',
    question: 'Which inputs and chlorophyll are needed to make glucose and oxygen?',
    presets: [
      { id: 'all', label: 'All Present' },
      { id: 'nosun', label: 'No Sunlight' },
      { id: 'nowater', label: 'No Water' },
      { id: 'noco2', label: 'No CO₂' },
    ],
  },
  {
    id: 'CH10-S21',
    num: 21,
    title: 'Stomata Under the Microscope',
    badge: 'Leaf Pores',
    pages: 'p. 147',
    question: 'What do tiny pores (stomata) on the leaf surface look like?',
    presets: [
      { id: 'open', label: 'Open Stomata' },
      { id: 'closed', label: 'Closed Stomata' },
    ],
  },
  {
    id: 'CH10-S23',
    num: 23,
    title: 'Roots Absorb Water and Minerals',
    badge: 'Soil Uptake',
    pages: 'p. 147',
    question: 'How do roots take in water and dissolved minerals from soil?',
    presets: [
      { id: 'dry', label: 'Dry Soil' },
      { id: 'wet', label: 'Watered Soil' },
    ],
  },
  {
    id: 'CH10-S29',
    num: 29,
    title: 'Xylem vs Phloem',
    badge: 'Transport Comparison',
    pages: 'p. 148',
    question: 'How do xylem and phloem differ in what and where they carry?',
    presets: [
      { id: 'both', label: 'Both Pathways' },
      { id: 'xylem', label: 'Xylem Only' },
      { id: 'phloem', label: 'Phloem Only' },
    ],
  },
  {
    id: 'CH10-S31',
    num: 31,
    title: 'Germinating Seeds Respiration Experiment',
    badge: 'Activity 10.8 · CO₂',
    pages: 'p. 149',
    question: 'Why does lime water turn milky when connected to germinating seeds?',
    presets: [
      { id: 'control', label: 'Control (No Seeds)' },
      { id: 'seeds', label: 'Germinating Seeds' },
    ],
  },
  {
    id: 'CH10-S35',
    num: 35,
    title: 'Photosynthesis vs Respiration',
    badge: 'Key Comparison',
    pages: 'p. 150',
    question: 'How do the inputs, products, and timing of both processes compare?',
    presets: [
      { id: 'both', label: 'Side by Side' },
      { id: 'photo', label: 'Photosynthesis' },
      { id: 'resp', label: 'Respiration' },
    ],
  },
];

export function getInitialSimState(sim) {
  return {
    preset: sim?.defaultPreset ?? sim?.presets?.[0]?.id ?? '',
  };
}
