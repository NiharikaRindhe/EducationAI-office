export const CH02_SIMS = [
  {
    id: 'CH02-S01',
    num: 1,
    title: 'Segment, Ray, Line & Shortest-Path Explorer',
    pages: 'pp. 14–17',
    badge: 'Sections 2.2–2.4',
    guidingQuestion: 'Why is a line segment the shortest route between two points, and how do rays and lines differ?',
  },
  {
    id: 'CH02-S02',
    num: 2,
    title: 'Angle Invariance & Comparison Workbench',
    pages: 'pp. 17–27',
    badge: 'Sections 2.5–2.7',
    guidingQuestion: 'Does arm length change angle size, and how do overlay and equal-radius circles compare openings?',
  },
  {
    id: 'CH02-S03',
    num: 3,
    title: 'Paper-Folding Bisector & Protractor Lab',
    pages: 'pp. 28–49',
    badge: 'Sections 2.8–2.10',
    guidingQuestion: 'How does repeated halving create degree ticks, and how do we align and read both protractor scales?',
  },
  {
    id: 'CH02-S04',
    num: 4,
    title: 'Straight-Line, Right & Reflex Angle Sandbox',
    pages: 'pp. 27–28, 50–53',
    badge: 'Section 2.11 · Explore',
    guidingQuestion: 'How do acute, right, obtuse, straight, and reflex angles relate around a line or full turn?',
  },
  {
    id: 'CH02-S05',
    num: 5,
    title: 'Angle Multiplication & Threshold Explorer',
    pages: 'pp. 45, 54',
    badge: 'Puzzle & Clocks',
    guidingQuestion: 'Which acute angles stay acute up to 4× yet cross 90° into obtuse at 5×?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
