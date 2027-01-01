export const CH07_SIMS = [
  {
    id: 'CH07-S01',
    num: 1,
    title: 'Touch Is Not Reliable',
    pages: 'pp. 123–125',
    badge: 'Activity 7.1',
    guidingQuestion: 'Can our sense of touch tell the true temperature?',
  },
  {
    id: 'CH07-S02',
    num: 2,
    title: 'Choose and Use a Thermometer',
    pages: 'pp. 125–130',
    badge: 'Sections 7.2–7.3',
    guidingQuestion: 'Which thermometer is used for the body, air or a liquid?',
  },
  {
    id: 'CH07-S03',
    num: 3,
    title: 'Read Temperature Correctly',
    pages: 'pp. 130–132, 138–140',
    badge: 'Activities 7.4–7.5',
    guidingQuestion: 'How do placement, eye level and scale affect a reading?',
  },
  {
    id: 'CH07-S04',
    num: 4,
    title: 'Melting Ice and Boiling Water',
    pages: 'pp. 133–134',
    badge: 'Activity 7.6',
    guidingQuestion: 'What temperatures mark melting ice and boiling water?',
  },
  {
    id: 'CH07-S05',
    num: 5,
    title: 'Air Temperature Records',
    pages: 'pp. 134–135, 139–141',
    badge: 'Activity 7.7',
    guidingQuestion: 'How do we record and compare daily air temperature?',
  },
  {
    id: 'CH07-S06',
    num: 6,
    title: 'Celsius Scale and Range',
    pages: 'pp. 128–131, 140–141',
    badge: 'Scales & Range',
    guidingQuestion: 'What do the Celsius marks mean, and what range can a thermometer measure?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
