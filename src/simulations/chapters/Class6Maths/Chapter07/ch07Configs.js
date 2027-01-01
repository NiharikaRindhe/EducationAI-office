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

export function lcm(a, b) {
  if (!a || !b) return 1;
  return Math.abs(Math.trunc((a * b) / gcd(a, b)));
}

export function reduceFrac(n, d) {
  if (d === 0) throw new Error('Zero denominator');
  const sign = d < 0 ? -1 : 1;
  const g = gcd(n, d);
  return { n: ((sign * n) / g) || 0, d: Math.abs(d) / g };
}

export function addFrac(a, b) {
  return reduceFrac(a.n * b.d + b.n * a.d, a.d * b.d);
}

export function subFrac(a, b) {
  return reduceFrac(a.n * b.d - b.n * a.d, a.d * b.d);
}

export function cmpFrac(a, b) {
  const diff = a.n * b.d - b.n * a.d;
  if (diff < 0) return -1;
  if (diff > 0) return 1;
  return 0;
}

export function getDivisors(n) {
  const g = Math.abs(Math.trunc(n));
  const list = [];
  for (let i = 2; i <= g; i += 1) {
    if (g % i === 0) list.push(i);
  }
  return list;
}

export const CH07_SIMS = [
  {
    id: 'CH07-S01',
    moduleId: 'CH07-L01',
    title: 'Fair-Sharing & Equal-Area Partition Lab',
    topic: 'Sections 7.1–7.2',
    bookPage: 1,
  },
  {
    id: 'CH07-S02',
    moduleId: 'CH07-L02',
    title: 'Fraction Number Line & Mixed–Improper Regrouper',
    topic: 'Sections 7.3–7.5',
    bookPage: 9,
  },
  {
    id: 'CH07-S03',
    moduleId: 'CH07-L03',
    title: 'Fraction Wall, Scaling & Simplification Workbench',
    topic: 'Section 7.6',
    bookPage: 14,
  },
  {
    id: 'CH07-S04',
    moduleId: 'CH07-L04',
    title: 'Fraction Comparison & Common-Grid Lab',
    topic: 'Section 7.7',
    bookPage: 23,
  },
  {
    id: 'CH07-S05',
    moduleId: 'CH07-L05',
    title: 'Common-Unit Addition & Subtraction Studio',
    topic: 'Section 7.8',
    bookPage: 25,
  },
  {
    id: 'CH07-S06',
    moduleId: 'CH07-L06',
    title: 'Egyptian Distinct Unit-Fraction Puzzle',
    topic: 'Section 7.9 · p. 184',
    bookPage: 34,
  },
];

export const CH07_S03_SIMPLIFY_PRESETS = [
  { label: '12/18', n: 12, d: 18 },
  { label: '16/20', n: 16, d: 20 },
  { label: '36/60', n: 36, d: 60 },
  { label: '5/7', n: 5, d: 7 },
];

export const CH07_S04_PRESETS = [
  { label: '1/5 vs 1/9', a: { n: 1, d: 5 }, b: { n: 1, d: 9 } },
  { label: '3/4 vs 3/8', a: { n: 3, d: 4 }, b: { n: 3, d: 8 } },
  { label: '2/3 vs 3/5', a: { n: 2, d: 3 }, b: { n: 3, d: 5 } },
  { label: '4/5 vs 7/9', a: { n: 4, d: 5 }, b: { n: 7, d: 9 } },
];

export const CH07_S05_PRESETS = [
  { label: '1/2 + 1/3', op: '+', a: { n: 1, d: 2 }, b: { n: 1, d: 3 } },
  { label: '3/4 + 2/3', op: '+', a: { n: 3, d: 4 }, b: { n: 2, d: 3 } },
  { label: '3/4 − 2/3', op: '-', a: { n: 3, d: 4 }, b: { n: 2, d: 3 } },
  { label: '5/6 − 4/9', op: '-', a: { n: 5, d: 6 }, b: { n: 4, d: 9 } },
];

export const CH07_S06_TARGETS = [
  { id: '1', label: '1 (Whole)', n: 1, d: 1 },
  { id: '19-24', label: '19/24 (p. 183)', n: 19, d: 24 },
  { id: '5-6', label: '5/6', n: 5, d: 6 },
  { id: '7-12', label: '7/12', n: 7, d: 12 },
];

export const EGYPTIAN_UNITS = [2, 3, 4, 6, 8, 12, 24];
