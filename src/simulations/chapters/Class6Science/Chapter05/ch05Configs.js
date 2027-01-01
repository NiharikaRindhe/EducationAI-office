export const CH05_SIMS = [
  {
    id: 'CH05-S01',
    num: 1,
    title: 'Why Standard Units',
    pages: 'pp. 79–83',
    badge: 'Section 5.1',
    guidingQuestion: 'Why do handspans give different lengths for the same table?',
  },
  {
    id: 'CH05-S02',
    num: 2,
    title: 'Measure with a Scale',
    pages: 'pp. 83–86, 97',
    badge: 'Section 5.3',
    guidingQuestion: 'How should a scale be placed and read?',
  },
  {
    id: 'CH05-S03',
    num: 3,
    title: 'Curved Length, Position and Longer Distances',
    pages: 'pp. 84, 87–89, 98',
    badge: 'Sections 5.4–5.5',
    guidingQuestion: 'How can we measure a curve, describe a position, or measure a long distance?',
  },
  {
    id: 'CH05-S04',
    num: 4,
    title: 'Length Conversion',
    pages: 'pp. 83, 97–99',
    badge: 'Units',
    guidingQuestion: 'How are millimetre, centimetre, metre and kilometre related?',
  },
  {
    id: 'CH05-S05',
    num: 5,
    title: 'Rest, Motion and Reference Point',
    pages: 'pp. 87–91',
    badge: 'Section 5.6',
    guidingQuestion: 'When is an object at rest or in motion?',
  },
  {
    id: 'CH05-S06',
    num: 6,
    title: 'Types of Motion',
    pages: 'pp. 91–95',
    badge: 'Section 5.7',
    guidingQuestion: 'How do linear, circular, oscillatory and periodic motion differ?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
