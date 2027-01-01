export const CH09_SIMS = [
  {
    id: 'CH09-S01',
    num: 1,
    title: 'Handpicking Lab',
    pages: 'pp. 163–164',
    badge: 'Section 9.1',
    guidingQuestion: 'When can we separate a mixture by hand?',
  },
  {
    id: 'CH09-S02',
    num: 2,
    title: 'Threshing and Winnowing',
    pages: 'pp. 164–166',
    badge: 'Activity 9.1',
    guidingQuestion: 'How do beating and wind separate grain from stalks and husk?',
  },
  {
    id: 'CH09-S03',
    num: 3,
    title: 'Sieving Lab',
    pages: 'pp. 166–167',
    badge: 'Sieving',
    guidingQuestion: 'How does hole size decide what passes through a sieve?',
  },
  {
    id: 'CH09-S04',
    num: 4,
    title: 'Evaporation Lab',
    pages: 'pp. 167–169',
    badge: 'Activities 9.2–9.3',
    guidingQuestion: 'How can we recover salt, and how can we recover water too?',
  },
  {
    id: 'CH09-S05',
    num: 5,
    title: 'Settling, Decanting and Filtering',
    pages: 'pp. 170–173',
    badge: 'Activity 9.4',
    guidingQuestion: 'How do we separate insoluble solids from a liquid?',
  },
  {
    id: 'CH09-S06',
    num: 6,
    title: 'Churning and Magnetic Separation',
    pages: 'pp. 173–175',
    badge: 'Churn & Magnet',
    guidingQuestion: 'How do churning and a magnet separate mixtures?',
  },
  {
    id: 'CH09-S07',
    num: 7,
    title: 'Choose a Separation Method',
    pages: 'pp. 175–181',
    badge: 'Activity 9.6',
    guidingQuestion: 'Which method fits a given mixture, and when do we need more than one step?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
