export const CH10_SIMS = [
  {
    id: 'CH10-S01',
    moduleId: 'CH10-L01',
    title: 'Vertical Lift & Number-Line Displacement Lab',
    topic: 'Sections 10.1 & 10.3 · pp. 242–263',
    bookPage: 3,
  },
  {
    id: 'CH10-S02',
    moduleId: 'CH10-L02',
    title: 'Zero-Pair Token & Number-Line Algebra Lab',
    topic: 'Section 10.2 · pp. 256–259',
    bookPage: 15,
  },
  {
    id: 'CH10-S03',
    moduleId: 'CH10-L03',
    title: 'Border Sum & Amazing Invariant Grid Lab',
    topic: 'Section 10.4 · pp. 263–265',
    bookPage: 23,
  },
  {
    id: 'CH10-S04',
    moduleId: 'CH10-L04',
    title: 'Signed Dice Distribution & Card-Target Lab',
    topic: 'Section 10.4 · pp. 265–266',
    bookPage: 24,
  },
  {
    id: 'CH10-S05',
    moduleId: 'CH10-L05',
    title: 'Historical BCE / CE Timeline (No Year Zero)',
    topic: 'Section 10.4 · pp. 265–266',
    bookPage: 25,
  },
];

/**
 * Format integer with proper typographic minus sign (−) and optional leading +.
 * Keeps unary negative distinct from binary subtraction visually.
 */
export function fmtSigned(n, { showPlus = true, parenNegative = false } = {}) {
  const num = Number(n);
  if (num === 0) return '0';
  if (num > 0) {
    return showPlus ? `+${num}` : `${num}`;
  }
  const s = `−${Math.abs(num)}`;
  return parenNegative ? `(${s})` : s;
}

export function fmtParen(n) {
  const num = Number(n);
  if (num === 0) return '0';
  if (num > 0) return `(+${num})`;
  return `(−${Math.abs(num)})`;
}

// ── CH10-S03: Hollow Border Grid Presets ──────────────────────────────────────
// Ring cell indices (clockwise around 3×3 outer border):
//   0  1  2
//   7  ·  3
//   6  5  4
export const BORDER_SIDES = [
  { id: 'top', label: 'Top', cells: [0, 1, 2] },
  { id: 'right', label: 'Right', cells: [2, 3, 4] },
  { id: 'bottom', label: 'Bottom', cells: [4, 5, 6] },
  { id: 'left', label: 'Left', cells: [6, 7, 0] },
];

export const BORDER_CORNERS = new Set([0, 2, 4, 6]);

export const BORDER_PRESETS = [
  {
    id: 'sum_plus4',
    label: 'Border +4 (p. 264)',
    target: 4,
    // Fixed givens (null = editable)
    initial: [-10, null, null, -5, null, null, 9, null],
    fixed: [true, false, false, true, false, false, true, false],
    solutions: [
      [-10, 8, 6, -5, 3, -8, 9, 5],
      [-10, 10, 4, -5, 5, -10, 9, 5],
    ],
  },
  {
    id: 'sum_minus4',
    label: 'Border −4 (p. 264)',
    target: -4,
    initial: [7, null, null, -5, null, null, null, null],
    fixed: [true, false, false, true, false, false, false, false],
    solutions: [
      [7, -10, -1, -5, 2, -3, -3, -8],
      [7, -11, 0, -5, 1, -4, -1, -10],
    ],
  },
  {
    id: 'sum_zero',
    label: 'Border 0 (Classic)',
    target: 0,
    initial: [-3, null, 2, null, null, null, -1, null],
    fixed: [true, false, true, false, false, false, true, false],
    solutions: [
      [-3, 1, 2, -4, 2, -1, -1, 4],
      [-3, 1, 2, 0, -2, 3, -1, 4],
    ],
  },
  {
    id: 'sum_minus2',
    label: 'Border −2 (p. 264)',
    target: -2,
    initial: [6, 8, null, -5, null, -2, null, null],
    fixed: [true, true, false, true, false, true, false, false],
    solutions: [
      [6, 8, -16, -5, 19, -2, -19, 11],
    ],
  },
];

// ── CH10-S03: Amazing Grid Presets (NCERT pp. 264–265) ────────────────────────
export function buildAdditionGrid(rows, cols) {
  return rows.map((r) => cols.map((c) => r + c));
}

export const AMAZING_PRESETS = [
  {
    id: 'ncert_g1',
    label: 'NCERT Grid 1 (Sum = −1)',
    rows: [3, -2, 1, -7],
    cols: [0, 1, -3, 6],
  },
  {
    id: 'ncert_g2',
    label: 'NCERT Grid 2 (Sum = −8)',
    rows: [7, -2, -11, -20],
    cols: [0, 3, 6, 9],
  },
  {
    id: 'ncert_g3',
    label: 'NCERT Grid 3 (Sum = −14)',
    rows: [-11, -7, -3, 1],
    cols: [0, 1, 2, 3],
  },
];

// ── CH10-S04: Signed Dice (NCERT p. 265) ──────────────────────────────────────
export const SIGNED_DIE_FACES = [-1, 2, -3, 4, -5, 6];

export function buildSignedDiceMatrix() {
  const counts = {};
  for (let s = -10; s <= 12; s += 1) counts[s] = 0;

  const matrix = SIGNED_DIE_FACES.map((d1) =>
    SIGNED_DIE_FACES.map((d2) => {
      const sum = d1 + d2;
      counts[sum] += 1;
      return { d1, d2, sum };
    }),
  );

  const impossible = [];
  for (let s = -10; s <= 12; s += 1) {
    if (counts[s] === 0) impossible.push(s);
  }

  return { matrix, counts, impossible };
}

export const CARD_CHALLENGE_CARDS = [
  { id: 'c1', value: 1 },
  { id: 'c2', value: 7 },
  { id: 'c3', value: 18 },
  { id: 'c4', value: -5 },
  { id: 'c5', value: -2 },
  { id: 'c6', value: -9 },
];

// ── CH10-S05: BCE / CE Historical Calendar Arithmetic (NO YEAR ZERO) ──────────
// Map historical year <-> continuous historical index (where 1 BCE = 0, 2 BCE = -1, 1 CE = 1, 2 CE = 2)
export function histYearToIndex(year, era) {
  if (era === 'CE') return year;
  return 1 - year; // 1 BCE -> 0, 2 BCE -> -1, 680 BCE -> -679
}

export function indexToHistYear(idx) {
  if (idx >= 1) return { year: idx, era: 'CE' };
  return { year: 1 - idx, era: 'BCE' };
}

export function fmtHistYear(year, era) {
  return `${year} ${era}`;
}

export function stepHistoricalYear(startYear, startEra, deltaYears) {
  const startIdx = histYearToIndex(startYear, startEra);
  const endIdx = startIdx + deltaYears;
  const end = indexToHistYear(endIdx);
  // Compare with naive integer representation (which mistakenly includes Year 0)
  const naiveStartInt = startEra === 'CE' ? startYear : -startYear;
  const naiveEndInt = naiveStartInt + deltaYears;
  const crossedZero =
    (startIdx <= 0 && endIdx >= 1) || (startIdx >= 1 && endIdx <= 0);
  return {
    startIdx,
    endIdx,
    endYear: end.year,
    endEra: end.era,
    naiveStartInt,
    naiveEndInt,
    crossedZero,
  };
}

// ── CH10-S02: NCERT Q.8 Sign Guarantee Rules (p. 266) ─────────────────────────
export const SIGN_RULES = [
  { id: 'p-n', expr: '(positive) − (negative)', guaranteed: 'positive', note: 'Always positive! Subtracting a negative adds a positive.' },
  { id: 'p+n', expr: '(positive) + (negative)', guaranteed: 'varies', note: 'Depends on magnitude: e.g. +5 + (−3) = +2, +3 + (−5) = −2, +4 + (−4) = 0.' },
  { id: 'n+n', expr: '(negative) + (negative)', guaranteed: 'negative', note: 'Always negative! Combining negative tokens produces more negatives.' },
  { id: 'n-n', expr: '(negative) − (negative)', guaranteed: 'varies', note: 'Depends on magnitude: e.g. −2 − (−6) = +4, −6 − (−2) = −4, −4 − (−4) = 0.' },
  { id: 'n-p', expr: '(negative) − (positive)', guaranteed: 'negative', note: 'Always negative! Equals (negative) + (negative).' },
  { id: 'n+p', expr: '(negative) + (positive)', guaranteed: 'varies', note: 'Depends on magnitude: opposite signs can cancel to +, −, or 0.' },
];
