// Configuration registry for Class 7 Science — Chapter 9: Life Processes in Animals (39 sims)

export const CH09_SIMS = [
  {
    id: 'CH09-S02',
    num: 2,
    title: 'Human Digestive System Explorer',
    badge: 'Fig. 9.1 Alimentary Canal',
    pages: 'pp. 122, 135–136',
    question: 'Which organs form the food pathway and which glands help digestion?',
    presets: [
      { id: 'all', label: 'Full System' },
      { id: 'mouth', label: 'Mouth & Oesophagus' },
      { id: 'stomach', label: 'Stomach' },
      { id: 'glands', label: 'Liver & Pancreas' },
      { id: 'intestines', label: 'Intestines & Anus' },
    ],
  },
  {
    id: 'CH09-S05',
    num: 5,
    title: 'Rice and Iodine Investigation',
    badge: 'Activity 9.1',
    pages: 'pp. 123–124',
    question: 'Why do boiled rice and chewed rice give different colours with iodine?',
    presets: [
      { id: 'before', label: 'Before Iodine' },
      { id: 'after', label: 'After Iodine' },
    ],
  },
  {
    id: 'CH09-S07',
    num: 7,
    title: 'Food Pipe Wave Motion',
    badge: 'Oesophagus · Peristalsis',
    pages: 'p. 124',
    question: 'How does the food pipe push food down to the stomach?',
    presets: [
      { id: 'top', label: 'Swallowed' },
      { id: 'mid', label: 'Mid Wave' },
      { id: 'bot', label: 'Enters Stomach' },
    ],
  },
  {
    id: 'CH09-S11',
    num: 11,
    title: 'Pancreatic and Intestinal Juices',
    badge: 'Completing Digestion',
    pages: 'pp. 125–126',
    question: 'What simpler components are formed from carbs, proteins, and fats?',
    presets: [
      { id: 'before', label: 'Complex Food' },
      { id: 'after', label: 'After Juices Act' },
    ],
  },
  {
    id: 'CH09-S12',
    num: 12,
    title: 'Finger-like Projections and Absorption',
    badge: 'Small Intestine Lining',
    pages: 'p. 126',
    question: 'Why does the inner wall of the small intestine have folded projections?',
    presets: [
      { id: 'flat', label: 'Flat Wall' },
      { id: 'folded', label: 'Folded Projections' },
    ],
  },
  {
    id: 'CH09-S17',
    num: 17,
    title: 'Cow Rumination Explorer',
    badge: 'Ruminants',
    pages: 'pp. 127–128',
    question: 'Why do cows swallow grass quickly and chew cud later?',
    presets: [
      { id: 'graze', label: '1. Graze' },
      { id: 'swallow', label: '2. Swallow' },
      { id: 'return', label: '3. Return Cud' },
      { id: 'chew', label: '4. Chew Again' },
    ],
  },
  {
    id: 'CH09-S22',
    num: 22,
    title: 'Build a Bottle Lung Model',
    badge: 'Activity 9.2',
    pages: 'pp. 130–131',
    question: 'What happens to the balloons when you pull and release the rubber sheet?',
    presets: [
      { id: 'rest', label: 'Neutral Sheet' },
      { id: 'pull', label: 'Pull Down (Inhale)' },
      { id: 'push', label: 'Release Sheet Up (Exhale)' },
    ],
  },
  {
    id: 'CH09-S24',
    num: 24,
    title: 'Inhaled vs Exhaled Air Lime Water Test',
    badge: 'Activity 9.3 · CO₂',
    pages: 'pp. 131, 136',
    question: 'Which turns lime water milky faster: ambient air or exhaled air?',
    presets: [
      { id: 'before', label: 'Before Bubbling' },
      { id: 'after', label: 'After Bubbling' },
    ],
  },
  {
    id: 'CH09-S25',
    num: 25,
    title: 'Gas Exchange in Alveoli',
    badge: 'Fig. 9.12 Diffusion',
    pages: 'p. 132',
    question: 'Which way do oxygen and carbon dioxide move across thin alveolar walls?',
    presets: [
      { id: 'both', label: 'Gas Exchange' },
      { id: 'o2', label: 'Oxygen Into Blood' },
      { id: 'co2', label: 'CO₂ Into Air Sac' },
    ],
  },
  {
    id: 'CH09-S29',
    num: 29,
    title: 'Heart and Blood Transport',
    badge: 'Circulatory System',
    pages: 'pp. 133–134',
    question: 'How does blood connect the lungs, digestive system, and body cells?',
    presets: [
      { id: 'all', label: 'Full Loop' },
      { id: 'o2', label: 'Deliver O₂ & Nutrients' },
      { id: 'co2', label: 'Carry CO₂ & Wastes' },
    ],
  },
  {
    id: 'CH09-S36',
    num: 36,
    title: 'Animal Breathing Comparison',
    badge: 'Lungs, Gills & Skin',
    pages: 'pp. 133–134, 136',
    question: 'Which breathing organs do mammals, birds, fish, frogs, and worms use?',
    presets: [
      { id: 'mammal', label: 'Mammal' },
      { id: 'bird', label: 'Bird' },
      { id: 'fish', label: 'Fish' },
      { id: 'frog', label: 'Frog' },
      { id: 'worm', label: 'Earthworm' },
    ],
  },
];

export function getInitialSimState(sim) {
  return {
    preset: sim?.defaultPreset ?? sim?.presets?.[0]?.id ?? '',
  };
}
