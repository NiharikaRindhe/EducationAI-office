export const CH06_SIMS = [
  {
    id: 'CH06-S01',
    title: 'Flip, Slice & Pack the Dairy Array',
    topic: 'pp. 70–72, 74–77, 86–87 · Arrays & Shortcuts',
    bookPage: 1,
  },
  {
    id: 'CH06-S02',
    title: 'Place-Value Zero-Shift Slider',
    topic: 'pp. 72–74, 89 · ×10, ×100 & Factor Scaling',
    bookPage: 3,
  },
  {
    id: 'CH06-S03',
    title: 'Box-Cut Area Grid & 3 Friends’ Methods',
    topic: 'pp. 77–83 · Partial Products & Real Life',
    bookPage: 8,
  },
  {
    id: 'CH06-S04',
    title: 'Zero-Trap & Mistake Detective',
    topic: 'pp. 84–85, 87–88 · Carries, Errors & Estimates',
    bookPage: 15,
  },
  {
    id: 'CH06-S05',
    title: 'King’s Exploding Coins & Pattern Magic',
    topic: 'pp. 88–91 · Doubling, Patterns & Shortcuts',
    bookPage: 19,
  },
  {
    id: 'CH06-S06',
    title: 'Cooperative, Budget & Republic Day Grid',
    topic: 'pp. 81, 91 · Word Problems & Seating',
    bookPage: 12,
  },
];

export function fmtIN(n) {
  return Math.trunc(Number(n) || 0).toLocaleString('en-IN');
}

// CH06-S01: 0–99 Clue Filter verbatim from NCERT p. 71
export const P71_CLUES = [
  { id: 'a', label: '(a) Greater than 8', test: (n) => n > 8 },
  { id: 'b', label: '(b) Not a multiple of 4', test: (n) => n % 4 !== 0 },
  { id: 'c', label: '(c) Multiple of 9', test: (n) => n % 9 === 0 },
  { id: 'd', label: '(d) Odd number', test: (n) => n % 2 === 1 },
  { id: 'e', label: '(e) Not a multiple of 11', test: (n) => n % 11 !== 0 },
  { id: 'f', label: '(f) Less than 50', test: (n) => n < 50 },
  { id: 'h', label: '(h) Tens digit is odd', test: (n) => Math.floor(n / 10) % 2 === 1 },
  { id: 'g', label: '(g) Ones digit is even', test: (n) => (n % 10) % 2 === 0, conflict: true },
];

// CH06-S01: Five ways to make 18 × 5 = 90 (p. 74)
export const FIVE_WAYS_90 = [
  { id: 'w1', expr: '45 + 45 = 90', note: 'Split 18 into 9 + 9 → 9×5 + 9×5', left: 45, right: 45, op: '+' },
  { id: 'w2', expr: '72 + 18 = 90', note: 'Split 5 into 4 + 1 → 18×4 + 18×1', left: 72, right: 18, op: '+' },
  { id: 'w3', expr: '40 + 50 = 90', note: 'Split 18 into 8 + 10 → 8×5 + 10×5', left: 40, right: 50, op: '+' },
  { id: 'w4', expr: '9 × 10 = 90', note: 'Halve 18 → 9, double 5 → 10!', left: 9, right: 10, op: '×' },
  { id: 'w5', expr: '100 − 10 = 90', note: 'Start at 20×5 = 100, remove 2×5 = 10', left: 100, right: 10, op: '−' },
];

// CH06-S01: Farm & School presets (p. 77)
export const FARM_PRESETS = [
  {
    id: 'milk',
    title: 'Daily Milk',
    a: 29,
    b: 5,
    unit: 'L',
    hint: '(30 × 5) − (1 × 5) = 150 − 5',
    total: 145,
    story: '29 cows × 5 L each day (textbook example)',
  },
  {
    id: 'seats',
    title: 'Auditorium',
    a: 35,
    b: 42,
    unit: 'seats',
    hint: 'Double & halve: 70 × 21 = 1,470',
    total: 1470,
    story: '35 rows × 42 seats per row',
  },
  {
    id: 'books',
    title: 'Book Boxes',
    a: 297,
    b: 18,
    unit: 'kg',
    hint: '(300 × 18) − (3 × 18) = 5,400 − 54',
    total: 5346,
    story: '297 boxes × 18 kg each',
  },
];

// CH06-S03: Real-life presets (p. 80)
export const SHOP_LIBRARY_DATA = {
  cinema: { rows: 8, cols: 12, fullStart: 4, extraRows: 3 },
  cricket: { fours: 24, sixes: 18, running: 234, extras: 23 },
  shop: { bulbs: 15, bulbPrice: 25, tubes: 12, tubePrice: 34 },
  library: { shelves: 86, perShelf: 162 },
};

// CH06-S04: Verbatim student solutions from NCERT p. 85 ("Check, Check!")
export const BROKEN_HOMEWORK = [
  {
    id: 'asma',
    name: 'Asma',
    a: 46,
    b: 59,
    correct: true,
    rows: [
      { label: '40 × 50', shown: '2,000', expected: '2,000', ok: true },
      { label: '6 × 50', shown: '300', expected: '300', ok: true },
      { label: '40 × 9', shown: '360', expected: '360', ok: true },
      { label: '6 × 9', shown: '54', expected: '54', ok: true },
    ],
    shownTotal: '2,714',
    exactTotal: '2,714',
    why: 'Every box part (2,000 + 300 + 360 + 54) is exact and lined up cleanly!',
  },
  {
    id: 'pankaj',
    name: 'Pankaj',
    a: 203,
    b: 54,
    correct: false,
    rows: [
      { label: '4 × 203', shown: '80 + 12 = 92', expected: '800 + 12 = 812', ok: false },
      { label: '50 × 203', shown: '100 + 15 = 115', expected: '10,000 + 150 = 10,150', ok: false },
    ],
    shownTotal: '135',
    exactTotal: '10,962',
    why: 'Oops! Pankaj shrunk 200 → 20 and 50 → 5, AND added 92 + 115 wrongly as 135!',
  },
  {
    id: 'lado',
    name: 'Lado',
    a: 38,
    b: 150,
    correct: true,
    rows: [
      { label: '50 × 38', shown: '1,500 + 400 = 1,900', expected: '1,900', ok: true },
      { label: '100 × 38', shown: '3,000 + 800 = 3,800', expected: '3,800', ok: true },
    ],
    shownTotal: '5,700',
    exactTotal: '5,700',
    why: '1,900 + 3,800 = 5,700 — clever splitting of 150 into 100 + 50!',
  },
  {
    id: 'kira',
    name: 'Kira',
    a: 193,
    b: 272,
    correct: false,
    rows: [
      { label: '2 × 193', shown: '200 + 180 + 6 = 386', expected: '386', ok: true },
      { label: '70 × 193', shown: '700 + 630 + 21 = 1,351', expected: '7,000 + 6,300 + 210 = 13,510', ok: false },
      { label: '200 × 193', shown: '20,000 + 18,000 + 600 = 38,600', expected: '38,600', ok: true },
    ],
    shownTotal: '40,337',
    exactTotal: '52,496',
    why: 'Oops! Kira multiplied by 7 instead of 70 (tens!) — missing one zero turns 13,510 into 1,351!',
  },
  {
    id: 'asher',
    name: 'Asher',
    a: 626,
    b: 323,
    correct: false,
    rows: [
      { label: '3 × 626', shown: '1,878', expected: '1,878', ok: true },
      { label: '20 × 626', shown: '1,252', expected: '12,520', ok: false },
      { label: '300 × 626', shown: '1,878', expected: '187,800', ok: false },
    ],
    shownTotal: '5,018',
    exactTotal: '202,198',
    why: 'Oops! Asher forgot the 0 shift in the tens row (12,520) and 00 shift in the hundreds row (187,800)!',
  },
];

// CH06-S04: Estimate vs Exact pairs (p. 88)
export const ESTIMATE_PAIRS = [
  { id: 'e1', expr: '25 × 31', rounded: '25 × 30', estimate: 750, exact: 775 },
  { id: 'e2', expr: '132 × 19', rounded: '130 × 20', estimate: 2600, exact: 2508 },
  { id: 'e3', expr: '101 × 11', rounded: '100 × 10', estimate: 1000, exact: 1111 },
  { id: 'e4', expr: '248 × 49', rounded: '250 × 50', estimate: 12500, exact: 12152 },
  { id: 'e5', expr: '12 × 25', rounded: '12 × 25', estimate: 300, exact: 300 },
];

// CH06-S05: Exact 3×3 adjacent pair grid from NCERT p. 90
export const P90_GRID = [
  [8, 35, 75],
  [32, 62, 13],
  [66, 11, 14],
];

// CH06-S06: Republic Day seating verbatim from NCERT p. 91
export const ANANYA_SEATING = {
  front: 12,
  behind: 17,
  left: 22,
  right: 18,
  totalRows: 30, // 12 + 1 + 17
  totalCols: 41, // 22 + 1 + 18
  totalStudents: 1230, // 30 * 41
};
