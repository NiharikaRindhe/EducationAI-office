export const CH07_SIMS = [
  {
    id: 'CH07-S01',
    title: 'Over-Under Paper Mat Loom',
    topic: 'pp. 92–93 · Weaving Patterns & Decode',
    bookPage: 1,
  },
  {
    id: 'CH07-S02',
    title: 'Corner-Gap Tiling Tester',
    topic: 'pp. 94–96 · 360° Fit, Gaps & Vertices',
    bookPage: 3,
  },
  {
    id: 'CH07-S03',
    title: 'Fold, Cut & Measure Shape Family Lab',
    topic: 'pp. 96–100 · Triangles, Kites & Parallelograms',
    bookPage: 5,
  },
  {
    id: 'CH07-S04',
    title: 'Rhombus-Piece, Tangram & "Who Am I?" Lab',
    topic: 'pp. 99–100 · Puzzles & 7 Shape Riddles',
    bookPage: 8,
  },
  {
    id: 'CH07-S05',
    title: '24-Peg Circle String Art',
    topic: 'p. 101 · Diameters & +10/−9 Thread Art',
    bookPage: 10,
  },
  {
    id: 'CH07-S06',
    title: '3D Fold-Up Solids, Painted Cube & Clue Lineup',
    topic: 'pp. 102–103 · Nets, Cubes & 7-Shape Puzzle',
    bookPage: 11,
  },
];

// CH07-S01: Weaving crossing patterns (true = OVER, false = UNDER)
// Exact textbook rules from pp. 92–93 across 8 vertical slits.
export function buildWeaveRow(recipeId, rowIndex, cols = 8) {
  const row = [];
  if (recipeId === 'alt') {
    // p. 92: Row 1 (index 0): 1 under, 1 over...; Row 2: 1 over, 1 under...
    const startOver = rowIndex % 2 === 1;
    for (let c = 0; c < cols; c++) row.push(c % 2 === 0 ? startOver : !startOver);
    return row;
  }
  if (recipeId === 'twoOne') {
    // p. 93: Row 1: 2 over, 1 under...; Row 2: 2 under, 1 over...
    const isEven = rowIndex % 2 === 0;
    for (let c = 0; c < cols; c++) {
      const m = c % 3;
      row.push(isEven ? m < 2 : m === 2);
    }
    return row;
  }
  // p. 93 exact 4-row weave
  const r4 = rowIndex % 4;
  if (r4 === 0) {
    // Row 1: 2 over, 1 under repeating
    for (let c = 0; c < cols; c++) row.push(c % 3 < 2);
  } else if (r4 === 1) {
    // Row 2: 1 under (starter), then 3 over, 3 under repeating
    for (let c = 0; c < cols; c++) {
      if (c === 0) row.push(false);
      else row.push((c - 1) % 6 < 3);
    }
  } else if (r4 === 2) {
    // Row 3: 2 under, 1 over repeating
    for (let c = 0; c < cols; c++) row.push(c % 3 === 2);
  } else {
    // Row 4: 1 over (starter), then 3 under, 3 over repeating
    for (let c = 0; c < cols; c++) {
      if (c === 0) row.push(true);
      else row.push((c - 1) % 6 >= 3);
    }
  }
  return row;
}

export const WEAVE_RECIPES = [
  {
    id: 'alt',
    label: '1 Over, 1 Under',
    pageNote: 'p. 92',
    summary: 'Row 1: under, over… · Row 2: over, under…',
  },
  {
    id: 'twoOne',
    label: '2 Over, 1 Under',
    pageNote: 'p. 93',
    summary: 'Row 1: 2 over, 1 under… · Row 2: 2 under, 1 over…',
  },
  {
    id: 'fourRow',
    label: '4-Row Pattern',
    pageNote: 'p. 93',
    summary: 'R1: 2O,1U · R2: 1U then 3O,3U · R3: 2U,1O · R4: 1O then 3U,3O',
  },
];

// CH07-S02: Regular polygons for Corner-Gap Tiling Tester (pp. 94–95)
export const TILING_POLYGONS = [
  { id: 'tri', name: 'Triangle', sides: 3, angle: 60, fitCount: 6, fill: '#fde68a', stroke: '#b45309' },
  { id: 'sq', name: 'Square', sides: 4, angle: 90, fitCount: 4, fill: '#bae6fd', stroke: '#0369a1' },
  { id: 'pent', name: 'Pentagon', sides: 5, angle: 108, fitCount: 3, fill: '#fecdd3', stroke: '#be123c' },
  { id: 'hex', name: 'Hexagon', sides: 6, angle: 120, fitCount: 3, fill: '#a7f3d0', stroke: '#047857' },
  { id: 'oct', name: 'Octagon', sides: 8, angle: 135, fitCount: 2, fill: '#ddd6fe', stroke: '#6d28d9' },
];

// CH07-S04: Verbatim 7 "Which Shape Am I?" riddles from NCERT p. 100
export const RIDDLE_SHAPES = [
  { id: 'square', label: 'Square' },
  { id: 'rectangle', label: 'Rectangle' },
  { id: 'rhombus', label: 'Rhombus' },
  { id: 'parallelogram', label: 'Parallelogram' },
];

export const P100_RIDDLES = [
  {
    id: 'r1',
    text: 'All my angles are right angles, but all my sides are not equal.',
    answers: ['rectangle'],
    hint: 'A square has all sides equal, so "not equal" leaves only rectangle!',
  },
  {
    id: 'r2',
    text: 'All my sides are equal, but all my angles are not.',
    answers: ['rhombus'],
    hint: 'A square has all angles equal (90°), so "not equal" leaves a slanted rhombus!',
  },
  {
    id: 'r3',
    text: 'My opposite angles are equal, but my sides do not make a right angle.',
    answers: ['rhombus', 'parallelogram'],
    hint: 'No right angles rules out squares and rectangles — both slanted shapes stay!',
  },
  {
    id: 'r4',
    text: 'Two pairs of sides are equal, but they do not make a right angle.',
    answers: ['rhombus', 'parallelogram'],
    hint: 'No right angles leaves rhombus and parallelogram (and kites if added to the gallery!).',
  },
  {
    id: 'r5',
    text: 'All my sides make right angles with each other and are equal.',
    answers: ['square'],
    hint: '4 right angles AND 4 equal sides — that describes a square!',
  },
  {
    id: 'r6',
    text: 'My opposite angles are equal and so are my sides.',
    answers: ['square', 'rectangle', 'rhombus', 'parallelogram'],
    hint: 'Inclusive club! Every one of the 4 shapes has equal opposite angles and equal opposite sides.',
  },
  {
    id: 'r7',
    text: 'My opposite angles are equal and my sides make right angles.',
    answers: ['square', 'rectangle'],
    hint: 'A square IS a special rectangle — both have 90° corners and equal opposite sides!',
  },
];

// CH07-S06: Missing cubes frames (verified visually from p. 102 image)
export const MISSING_CUBE_FRAMES = [
  { id: 'a', label: '(a) 3×3×3 Frame', n: 3, total: 27, kept: 20, removed: 7, note: '6 face centres + 1 hidden core = 7 removed' },
  { id: 'b', label: '(b) 4×4×4 Frame', n: 4, total: 64, kept: 32, removed: 32, note: '8 corners + 24 edge cubes kept = 32 removed' },
  { id: 'c', label: '(c) 5×5×5 Frame', n: 5, total: 125, kept: 44, removed: 81, note: '8 corners + 36 edge cubes kept = 81 removed' },
];

// CH07-S06: Tanu's 7-shape clue lineup (verbatim from p. 102)
export const LINEUP_PIECES = [
  { id: 'C', type: 'circle', label: 'Circle' },
  { id: 'S1', type: 'square', label: 'Square 1' },
  { id: 'S2', type: 'square', label: 'Square 2' },
  { id: 'R', type: 'rectangle', label: 'Rectangle' },
  { id: 'T1', type: 'triangle', label: 'Triangle 1' },
  { id: 'T2', type: 'triangle', label: 'Triangle 2' },
  { id: 'H', type: 'hexagon', label: 'Hexagon' },
];

export const LINEUP_SOLUTION_IDS = ['C', 'S1', 'R', 'T1', 'S2', 'T2', 'H'];

export function checkLineupClues(orderIds) {
  const types = orderIds.map((id) => LINEUP_PIECES.find((p) => p.id === id)?.type);
  const idxOf = (t) => types.reduce((acc, v, i) => (v === t ? [...acc, i] : acc), []);
  const s = idxOf('square');
  const t = idxOf('triangle');
  const c = types.indexOf('circle');
  const r = types.indexOf('rectangle');
  const h = types.indexOf('hexagon');

  const isImmBetween = (mid, a, b) =>
    (mid - 1 === a && mid + 1 === b) || (mid - 1 === b && mid + 1 === a);

  const clueA = s.some((si) => isImmBetween(si, c, r));
  const clueB = s.some((si) => t.some((ti) => isImmBetween(r, si, ti)));
  const clueC = s.some((si) => t.every((ti) => Math.abs(si - ti) === 1));
  const clueD = t.some((ti) => h > ti);
  const clueE = s.some((si) => c < si);

  return [
    { id: 'a', text: '(a) A square is immediately between the circle and the rectangle.', ok: clueA },
    { id: 'b', text: '(b) The rectangle is immediately between a square and a triangle.', ok: clueB },
    { id: 'c', text: '(c) The two triangles are next to a square.', ok: clueC },
    { id: 'd', text: '(d) The hexagon is to the right of a triangle.', ok: clueD },
    { id: 'e', text: '(e) The circle is to the left of a square.', ok: clueE },
  ];
}
