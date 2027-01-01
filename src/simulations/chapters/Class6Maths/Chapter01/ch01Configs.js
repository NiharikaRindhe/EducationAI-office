export const CH01_SIMS = [
  {
    id: 'CH01-S01',
    num: 1,
    title: 'Figurative Lattice Builder',
    pages: 'pp. 3–5, 9',
    badge: 'Table 2 · Lattices',
    guidingQuestion: 'Why do numbers form triangular, square, cubic, and hexagonal shapes?',
  },
  {
    id: 'CH01-S02',
    num: 2,
    title: 'Visual Sequence Identities Lab',
    pages: 'pp. 6–9',
    badge: 'Section 1.4 · Proofs',
    guidingQuestion: 'How can pictures prove why odd sums, twin triangles, pyramids, and hex shells form squares and cubes?',
  },
  {
    id: 'CH01-S03',
    num: 3,
    title: 'Sequence Growth & Powers Comparator',
    pages: 'pp. 3–6, 8',
    badge: 'Table 1 · Sequences',
    guidingQuestion: 'How fast do addition and doubling/tripling rules grow, and why does 1 + 2 + 4 + 8 + 1 = 16?',
  },
  {
    id: 'CH01-S04',
    num: 4,
    title: 'Complete Graph & Stacked-Tile Patterns',
    pages: 'pp. 9–12',
    badge: 'Table 3 · Networks',
    guidingQuestion: 'How do complete graphs, stacked triangles, and stacked squares generate triangular and square numbers?',
  },
  {
    id: 'CH01-S05',
    num: 5,
    title: 'Koch Snowflake Fractal Lab',
    pages: 'pp. 10–12',
    badge: 'Table 3 · Fractals',
    guidingQuestion: 'What happens to segment count and perimeter when every edge splits into four smaller segments?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
