export const CH02_SIMS = [
  {
    id: 'CH02-S02',
    num: 2,
    title: 'Grouping Plants',
    pages: 'pp. 14–17',
    badge: 'Habit',
    guidingQuestion: 'How can stem and habit help us group plants?',
  },
  {
    id: 'CH02-S03',
    num: 3,
    title: 'Roots, Leaves and Seeds',
    pages: 'pp. 17–20',
    badge: 'Activity 2.7',
    guidingQuestion: 'How do roots, venation and seeds differ among plants?',
  },
  {
    id: 'CH02-S04',
    num: 4,
    title: 'Animal Movement Lab',
    pages: 'pp. 21–26',
    badge: 'Movement',
    guidingQuestion: 'How do body parts help animals move?',
  },
  {
    id: 'CH02-S05',
    num: 5,
    title: 'Habitat Adaptation Lab',
    pages: 'pp. 24–28',
    badge: 'Adaptation',
    guidingQuestion: 'How do living things survive in desert, mountain and water?',
  },
  {
    id: 'CH02-S06',
    num: 6,
    title: 'Habitats and Interdependence',
    pages: 'pp. 14, 27–28, 33',
    badge: 'Links',
    guidingQuestion: 'Why do some animals use more than one habitat, and how do plants and animals depend on each other?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
