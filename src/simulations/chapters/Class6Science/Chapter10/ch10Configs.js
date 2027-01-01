export const CH10_SIMS = [
  {
    id: 'CH10-S02',
    num: 2,
    title: 'Seed Germination Conditions',
    pages: 'pp. 188–191',
    badge: 'Activity 10.2',
    guidingQuestion: 'What does a seed need in order to germinate?',
  },
  {
    id: 'CH10-S03',
    num: 3,
    title: 'Plant Growth & Response',
    pages: 'pp. 191–194',
    badge: 'Activity 10.3',
    guidingQuestion: 'How do roots and shoots respond to gravity, water and directional light?',
  },
  {
    id: 'CH10-S04',
    num: 4,
    title: 'Bean Plant Life Cycle',
    pages: 'pp. 195–196',
    badge: 'Life Cycle',
    guidingQuestion: 'How does a single bean seed grow, flower, make pods, and restart the cycle?',
  },
  {
    id: 'CH10-S06',
    num: 6,
    title: 'Frog Life Cycle (Metamorphosis)',
    pages: 'pp. 199–203',
    badge: 'Metamorphosis',
    guidingQuestion: 'How does a water-breathing tadpole transform into a land-and-water frog?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
