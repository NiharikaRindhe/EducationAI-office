export const CH06_SIMS = [
  {
    id: 'CH06-S01',
    num: 1,
    title: 'Objects and Materials',
    pages: 'pp. 101–106',
    badge: 'Sections 6.1–6.2',
    guidingQuestion: 'What materials make an object, and why is that material chosen?',
  },
  {
    id: 'CH06-S02',
    num: 2,
    title: 'Appearance, Hardness and Transparency',
    pages: 'pp. 106–110',
    badge: 'Section 6.3',
    guidingQuestion: 'How can we group materials by what we see and test?',
  },
  {
    id: 'CH06-S03',
    num: 3,
    title: 'Solubility Lab',
    pages: 'pp. 110–112',
    badge: 'Activity 6.7',
    guidingQuestion: 'Which substances dissolve in water?',
  },
  {
    id: 'CH06-S04',
    num: 4,
    title: 'Mass and Volume',
    pages: 'pp. 112–115',
    badge: 'Activity 6.8',
    guidingQuestion: 'How do we compare mass, and how does an object occupy space?',
  },
  {
    id: 'CH06-S05',
    num: 5,
    title: 'Air Is Matter',
    pages: 'pp. 115–116',
    badge: 'Section 6.4',
    guidingQuestion: 'Does air occupy space and have mass?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
