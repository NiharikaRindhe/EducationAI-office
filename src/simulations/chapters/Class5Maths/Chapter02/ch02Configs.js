export const CH02_SIMS = [
  {
    id: 'CH02-S01',
    title: 'Same-Size Whole & Chocolate Trap',
    topic: 'p. 17 · Reference Whole & Trays',
    bookPage: 1,
  },
  {
    id: 'CH02-S02',
    title: 'Magic Cut Fraction Kit',
    topic: 'pp. 18–20 · Equal Parts & Wholes',
    bookPage: 2,
  },
  {
    id: 'CH02-S03',
    title: 'Equal-or-Different Strip Matcher',
    topic: 'pp. 20–22 · Equivalent Fractions',
    bookPage: 4,
  },
  {
    id: 'CH02-S04',
    title: 'Chikki & Paratha Fair-Share Battle',
    topic: 'pp. 22–23 · Like Fractions',
    bookPage: 7,
  },
  {
    id: 'CH02-S05',
    title: 'Paratha Plates, Sharing & Hopper',
    topic: 'pp. 24–28 · Beyond One Whole',
    bookPage: 8,
  },
  {
    id: 'CH02-S06',
    title: 'One & Half Gatekeeper + Ant Parade',
    topic: 'pp. 28–31 · Benchmarks & Measure',
    bookPage: 13,
  },
];

// ── Exact Rational Maths (no floating-point drift!) ───────────────────────────
export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function reduceFrac(n, d) {
  const den = Math.trunc(d);
  if (den <= 0) return { n: 0, d: 1 };
  const num = Math.trunc(n);
  if (num === 0) return { n: 0, d: 1 };
  const g = gcd(num, den);
  return { n: num / g, d: den / g };
}

export function compareFrac(a, b) {
  const lhs = a.n * b.d;
  const rhs = b.n * a.d;
  if (lhs < rhs) return -1;
  if (lhs > rhs) return 1;
  return 0;
}

export function addFrac(a, b) {
  return reduceFrac(a.n * b.d + b.n * a.d, a.d * b.d);
}

export function sumUnitPieces(dens) {
  return dens.reduce((acc, d) => addFrac(acc, { n: 1, d }), { n: 0, d: 1 });
}

// Formats improper fractions cleanly — NEVER emits "2 0/4"!
export function fmtMixedParts(n, d) {
  const num = Math.trunc(n);
  const den = Math.trunc(d);
  const whole = Math.floor(num / den);
  const rem = num % den;
  return { whole, rem, den };
}

export function fmtMixedText(n, d) {
  const { whole, rem, den } = fmtMixedParts(n, d);
  if (rem === 0) return `${whole}`;
  if (whole === 0) return `${rem}/${den}`;
  return `${whole} ${rem}/${den}`;
}

// Consistent warm colour palette per fraction kit denominator
export const KIT_COLORS = {
  1: { fill: '#0f766e', light: '#ccfbf1', text: '#ffffff', stroke: '#115e59' },
  2: { fill: '#0284c7', light: '#e0f2fe', text: '#ffffff', stroke: '#075985' },
  3: { fill: '#7c3aed', light: '#ede9fe', text: '#ffffff', stroke: '#5b21b6' },
  4: { fill: '#d97706', light: '#fef3c7', text: '#ffffff', stroke: '#92400e' },
  5: { fill: '#e11d48', light: '#ffe4e6', text: '#ffffff', stroke: '#9f1239' },
  6: { fill: '#059669', light: '#d1fae5', text: '#ffffff', stroke: '#065f46' },
  7: { fill: '#ea580c', light: '#ffedd5', text: '#ffffff', stroke: '#9a3412' },
  8: { fill: '#2563eb', light: '#dbeafe', text: '#ffffff', stroke: '#1e40af' },
  12: { fill: '#db2777', light: '#fce7f3', text: '#ffffff', stroke: '#9d174d' },
};

// CH02-S03: Strip overlay pairs & ladders (pp. 20–22)
export const OVERLAY_PAIRS = [
  { id: 'p1', a: { n: 3, d: 5 }, b: { n: 6, d: 10 }, label: '3/5 vs 6/10' },
  { id: 'p2', a: { n: 2, d: 3 }, b: { n: 3, d: 4 }, label: '2/3 vs 3/4' },
  { id: 'p3', a: { n: 4, d: 12 }, b: { n: 2, d: 6 }, label: '4/12 vs 2/6' },
  { id: 'p4', a: { n: 6, d: 9 }, b: { n: 1, d: 3 }, label: '6/9 vs 1/3' },
];

export const TWIN_ARROW_PRESETS = [
  { id: 't1', a: { n: 2, d: 5 }, k: 2, blank: 'n', label: '2/5 = ?/10' },
  { id: 't2', a: { n: 3, d: 4 }, k: 4, blank: 'n', label: '3/4 = ?/16' },
  { id: 't3', a: { n: 4, d: 7 }, k: 2, blank: 'd', label: '4/7 = 8/?' },
  { id: 't4', a: { n: 5, d: 9 }, k: 5, blank: 'd', label: '5/9 = 25/?' },
  { id: 't5', a: { n: 2, d: 5 }, k: 10, blank: 'n', label: '2/5 = ?/50' },
  { id: 't6', a: { n: 2, d: 5 }, k: 20, blank: 'n', label: '2/5 = ?/100' },
];

// CH02-S04: Chikki & Paratha comparisons (pp. 22–23)
export const CHIKKI_PAIRS = [
  { id: 'c1', a: { n: 2, d: 3 }, b: { n: 1, d: 3 } },
  { id: 'c2', a: { n: 1, d: 4 }, b: { n: 3, d: 4 } },
  { id: 'c3', a: { n: 7, d: 8 }, b: { n: 3, d: 8 } },
  { id: 'c4', a: { n: 5, d: 10 }, b: { n: 6, d: 10 } },
];

export const PARATHA_PAIRS = [
  { id: 'pa1', a: { n: 4, d: 6 }, b: { n: 4, d: 5 } },
  { id: 'pa2', a: { n: 3, d: 8 }, b: { n: 3, d: 7 } },
  { id: 'pa3', a: { n: 2, d: 7 }, b: { n: 2, d: 5 } },
];

// CH02-S05: Exact NCERT family paratha shares (pp. 24–27)
export const FAMILY_HALVES_DAY = [
  { name: 'Maa', pieces: 5 },
  { name: 'Radhika', pieces: 6 },
  { name: 'Dadiji', pieces: 7 },
  { name: 'Raman', pieces: 6 },
  { name: 'Dadaji', pieces: 7 },
  { name: 'Baba', pieces: 5 },
]; // Sum = 36/2 = 18 parathas

export const FAMILY_QUARTERS_DAY = [
  { name: 'Dadaji', pieces: 9 },
  { name: 'Raman', pieces: 7 },
  { name: 'Radhika', pieces: 6 },
  { name: 'Maa', pieces: 8 },
  { name: 'Dadiji', pieces: 10 },
  { name: 'Baba', pieces: 12 },
]; // Sum = 52/4 = 13 parathas

export const TWO_NAME_PRESETS = [
  { n: 2, d: 3 },
  { n: 5, d: 3 },
  { n: 3, d: 4 },
  { n: 5, d: 4 },
  { n: 4, d: 8 },
  { n: 9, d: 8 },
  { n: 8, d: 4 },
];

// CH02-S06: One & Half Door benchmarks (pp. 28–31)
export const ONE_DOOR_CARDS = [
  { n: 7, d: 8 },
  { n: 6, d: 6 },
  { n: 8, d: 6 },
  { n: 9, d: 4 },
  { n: 3, d: 9 },
];

export const ONE_DOOR_PAIRS = [
  { id: 'o1', a: { n: 7, d: 8 }, b: { n: 8, d: 6 } },
  { id: 'o2', a: { n: 8, d: 7 }, b: { n: 9, d: 15 } },
  { id: 'o3', a: { n: 6, d: 6 }, b: { n: 19, d: 12 } },
  { id: 'o4', a: { n: 12, d: 10 }, b: { n: 15, d: 12 }, sameSide: true },
];

export const HALF_DOOR_EXACT = [
  { n: 4, d: 8 },
  { n: 3, d: 6 },
  { n: 5, d: 10 },
  { n: 8, d: 16 },
  { n: 7, d: 14 },
];

export const HALF_DOOR_CARDS = [
  { n: 1, d: 3 },
  { n: 4, d: 8 },
  { n: 11, d: 12 },
  { n: 15, d: 31 },
  { n: 3, d: 6 },
];

export const HALF_DOOR_PAIRS = [
  { id: 'h1', a: { n: 5, d: 8 }, b: { n: 3, d: 6 } },
  { id: 'h2', a: { n: 2, d: 9 }, b: { n: 4, d: 7 } },
  { id: 'h3', a: { n: 11, d: 14 }, b: { n: 7, d: 20 } },
  { id: 'h4', a: { n: 7, d: 12 }, b: { n: 3, d: 11 } },
  { id: 'h5', a: { n: 5, d: 8 }, b: { n: 7, d: 10 }, sameSide: true },
];
