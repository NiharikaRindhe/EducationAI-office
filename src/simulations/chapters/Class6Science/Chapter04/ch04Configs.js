export const CH04_SIMS = [
  {
    id: 'CH04-S01',
    num: 1,
    title: 'Magnetic Materials Test',
    pages: 'pp. 62–64',
    badge: 'Activity 4.1',
    guidingQuestion: 'Which materials are attracted by a magnet?',
  },
  {
    id: 'CH04-S02',
    num: 2,
    title: 'Poles and Iron Filings',
    pages: 'pp. 64–65, 78',
    badge: 'Activity 4.2',
    guidingQuestion: 'Where is a magnet strongest?',
  },
  {
    id: 'CH04-S03',
    num: 3,
    title: 'Attraction and Repulsion',
    pages: 'pp. 68–69',
    badge: 'Activity 4.5',
    guidingQuestion: 'When do two magnets attract or repel?',
  },
  {
    id: 'CH04-S04',
    num: 4,
    title: 'Freely Suspended Magnet and Compass',
    pages: 'pp. 61, 65–67, 69–70',
    badge: 'Activities 4.3 & 4.6',
    guidingQuestion: 'How does a magnet help us find directions?',
  },
  {
    id: 'CH04-S05',
    num: 5,
    title: 'Make a Simple Compass',
    pages: 'p. 67',
    badge: 'Activity 4.4',
    guidingQuestion: 'How can a needle become a magnet and point north–south?',
  },
  {
    id: 'CH04-S06',
    num: 6,
    title: 'Magnet or Iron?',
    pages: 'pp. 69, 75–76',
    badge: 'Repulsion Test',
    guidingQuestion: 'How can repulsion distinguish a magnet from a magnetic material?',
  },
  {
    id: 'CH04-S07',
    num: 7,
    title: 'Magnetic Effect Through Materials',
    pages: 'pp. 70–71',
    badge: 'Activity 4.7',
    guidingQuestion: 'Can a magnet act through paper, wood or cloth?',
  },
  {
    id: 'CH04-S08',
    num: 8,
    title: 'Magnets in Use and Safe Storage',
    pages: 'pp. 71–73, 76–77',
    badge: 'Use & Care',
    guidingQuestion: 'How are magnets used, and how should they be stored?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
