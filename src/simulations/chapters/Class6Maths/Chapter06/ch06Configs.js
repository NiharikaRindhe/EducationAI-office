export const CH06_SIMS = [
  {
    id: 'CH06-S01',
    moduleId: 'CH06-L01',
    title: 'Perimeter–Area Independence Lab',
    topic: 'Sections 6.1–6.2',
    bookPage: 4,
  },
  {
    id: 'CH06-S02',
    moduleId: 'CH06-L02',
    title: 'Grid Geometry, Slant Distances & Unit Tiling',
    topic: 'Sections 6.1–6.2',
    bookPage: 7,
  },
  {
    id: 'CH06-S03',
    moduleId: 'CH06-L03',
    title: 'Polyomino & Add-One-Square Perimeter Calculus',
    topic: 'Sections 6.1 & 6.3',
    bookPage: 17,
  },
  {
    id: 'CH06-S04',
    moduleId: 'CH06-L03',
    title: 'Triangle Area Shearing & Rectangle Dissection',
    topic: 'Section 6.3',
    bookPage: 15,
  },
  {
    id: 'CH06-S05',
    moduleId: 'CH06-L03',
    title: 'Composite & Tangram Area Conservation Lab',
    topic: 'Sections 6.2–6.3',
    bookPage: 16,
  },
  {
    id: 'CH06-S06',
    moduleId: 'CH06-L03',
    title: 'Area Maze Deductive Puzzle',
    topic: 'Section 6.3 · p. 148',
    bookPage: 20,
  },
];

export function polyominoPerimeter(cells) {
  const keySet = new Set(cells.map(([x, y]) => `${x},${y}`));
  let p = 0;
  for (const [x, y] of cells) {
    if (!keySet.has(`${x + 1},${y}`)) p += 1;
    if (!keySet.has(`${x - 1},${y}`)) p += 1;
    if (!keySet.has(`${x},${y + 1}`)) p += 1;
    if (!keySet.has(`${x},${y - 1}`)) p += 1;
  }
  return p;
}

// 11-cell tree: perimeter = 24; includes k=3 U-pocket at (2,1), k=2 L-corners, and k=1 outer tips
export const BASE_P24_CELLS = [
  [1, 1],
  [1, 2],
  [2, 2],
  [3, 2],
  [3, 1],
  [0, 2],
  [4, 2],
  [2, 3],
  [2, 4],
  [1, 4],
  [3, 4],
];

export const CH06_S05_COMPOSITE_FIGS = [
  {
    id: 'a',
    label: 'Fig a (24)',
    area: 24,
    cols: 6,
    rows: 9,
    points: [[1, 1], [5, 2], [5, 8], [1, 7]],
    cuts: [
      { label: 'Top Δ = 2', area: 2, color: '#10b981', pts: [[1, 1], [5, 2], [1, 2]] },
      { label: 'Rect 4×5 = 20', area: 20, color: '#0ea5e9', pts: [[1, 2], [5, 2], [5, 7], [1, 7]] },
      { label: 'Bottom Δ = 2', area: 2, color: '#f59e0b', pts: [[1, 7], [5, 7], [5, 8]] },
    ],
    summary: '2 (Top Δ) + 20 (Center 4×5) + 2 (Bottom Δ) = 24 sq units',
  },
  {
    id: 'b',
    label: 'Fig b (30)',
    area: 30,
    cols: 6,
    rows: 11,
    points: [[1, 2], [5, 0], [5, 10], [1, 7]],
    cuts: [
      { label: 'Top Δ = 4', area: 4, color: '#10b981', pts: [[1, 2], [5, 0], [5, 2]] },
      { label: 'Rect 4×5 = 20', area: 20, color: '#0ea5e9', pts: [[1, 2], [5, 2], [5, 7], [1, 7]] },
      { label: 'Bottom Δ = 6', area: 6, color: '#f59e0b', pts: [[1, 7], [5, 7], [5, 10]] },
    ],
    summary: '4 (Top Δ) + 20 (Rect 4×5) + 6 (Bottom Δ) = 30 sq units',
  },
  {
    id: 'c',
    label: 'Fig c (48)',
    area: 48,
    cols: 8,
    rows: 14,
    points: [[1, 3], [4, 1], [7, 3], [4, 13], [1, 11]],
    cuts: [
      { label: 'Rect 3×8 = 24', area: 24, color: '#0ea5e9', pts: [[1, 3], [4, 3], [4, 11], [1, 11]] },
      { label: 'Top-Left Δ = 3', area: 3, color: '#10b981', pts: [[1, 3], [4, 1], [4, 3]] },
      { label: 'Bottom-Left Δ = 3', area: 3, color: '#10b981', pts: [[1, 11], [4, 11], [4, 13]] },
      { label: 'Right Δ = 18', area: 18, color: '#f59e0b', pts: [[4, 1], [7, 3], [4, 13]] },
    ],
    summary: '24 (Rect) + 3 + 3 (Left Δs) + 18 (Right Δ ½·12·3) = 48 sq units',
  },
  {
    id: 'd',
    label: 'Fig d (16)',
    area: 16,
    cols: 6,
    rows: 7,
    points: [[1, 1], [2, 3], [5, 1], [5, 6], [1, 6]],
    cuts: [
      { label: 'Rect 4×3 = 12', area: 12, color: '#0ea5e9', pts: [[1, 3], [5, 3], [5, 6], [1, 6]] },
      { label: 'Left Δ = 1', area: 1, color: '#10b981', pts: [[1, 1], [2, 3], [1, 3]] },
      { label: 'Right Δ = 3', area: 3, color: '#f59e0b', pts: [[2, 3], [5, 1], [5, 3]] },
    ],
    summary: '12 (Bottom Rect) + 1 (Left Δ) + 3 (Right Δ) = 16 sq units',
  },
  {
    id: 'e',
    label: 'Fig e (12)',
    area: 12,
    cols: 6,
    rows: 8,
    points: [[1, 3], [3, 1], [5, 3], [4, 7]],
    cuts: [
      { label: 'Top Δ = 4', area: 4, color: '#10b981', pts: [[1, 3], [3, 1], [5, 3]] },
      { label: 'Bottom Δ = 8', area: 8, color: '#f59e0b', pts: [[1, 3], [5, 3], [4, 7]] },
    ],
    summary: '4 (Top Δ ½·4·2) + 8 (Bottom Δ ½·4·4) = 12 sq units',
  },
];

export const CH06_S06_MAZES = [
  {
    id: 'a',
    label: 'Maze a',
    question: 'Find the missing bottom-right area.',
    options: [20, 28, 30, 32],
    answer: 30,
    unit: 'sq cm',
    stepHint: 'Top-right (26) = 2 × top-left (13), so right column width is double → 2 × 15 = 30 sq cm.',
  },
  {
    id: 'b',
    label: 'Maze b',
    question: 'Find the top-right shaded area.',
    options: [6, 8, 9, 12],
    answer: 9,
    unit: 'sq cm',
    stepHint: 'Bottom width = 10 ÷ 2 = 5 cm → middle strip width = 5 − 3 = 2 cm → middle height = 10 ÷ 2 = 5 cm. Right height = 5 − 2 = 3 cm → 3 × 3 = 9 sq cm.',
  },
  {
    id: 'c',
    label: 'Maze c',
    question: 'Find the top-left shaded area.',
    options: [12, 16, 18, 20],
    answer: 16,
    unit: 'sq cm',
    stepHint: 'Middle width = 42 ÷ 6 = 7 cm. Bottom width = 7 + 5 = 12 cm → bottom height = 60 ÷ 12 = 5 cm. Top is 4 × 4 = 16 sq cm.',
  },
  {
    id: 'd',
    label: 'Maze d',
    question: 'Find the unknown top width without fractions.',
    options: [4, 5, 6, 8],
    answer: 5,
    unit: 'cm',
    stepHint: 'Extend the right 5 cm block up by 4 cm: added ghost block = 4 × 5 = 20 sq cm. Combined right block has area 18 + 20 = 38 sq cm at the same height as left 38 sq cm → width = 5 cm!',
  },
];
