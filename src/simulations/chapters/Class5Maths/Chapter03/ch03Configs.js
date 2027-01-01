export const CH03_SIMS = [
  {
    id: 'CH03-S01',
    title: 'Spin the Statue & Giant Wheel',
    topic: 'pp. 32–33 · Turns Around a Pin',
    bookPage: 1,
  },
  {
    id: 'CH03-S02',
    title: 'Magic Straw & Paper Fan Angles',
    topic: 'pp. 33–35 · Swept Turns & Angle Names',
    bookPage: 2,
  },
  {
    id: 'CH03-S03',
    title: 'L-Card Corner Detective',
    topic: 'pp. 35–36 · Acute, Right & Obtuse',
    bookPage: 4,
  },
  {
    id: 'CH03-S04',
    title: 'Fold-a-Circle Angle Maker',
    topic: 'pp. 36–37 · 1/8, 1/6 & 1/12 Slices',
    bookPage: 5,
  },
  {
    id: 'CH03-S05',
    title: 'Wedge-Fit Measure & Draw Workshop',
    topic: 'pp. 38–39 · Measure, Draw & Add Turns',
    bookPage: 7,
  },
  {
    id: 'CH03-S06',
    title: 'Clock Hands, Jar Lids & Compass Quest',
    topic: 'pp. 39–41 · Minutes, CW/ACW & Shops',
    bookPage: 8,
  },
];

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
  if (den === 0) return { n: 0, d: 1 };
  const num = Math.trunc(n);
  if (num === 0) return { n: 0, d: 1 };
  const g = gcd(num, den);
  const sign = den < 0 ? -1 : 1;
  return { n: (sign * num) / g, d: (sign * den) / g };
}

export function addFrac(a, b) {
  return reduceFrac(a.n * b.d + b.n * a.d, a.d * b.d);
}

export function compareFrac(a, b) {
  const lhs = a.n * b.d;
  const rhs = b.n * a.d;
  if (lhs < rhs) return -1;
  if (lhs > rhs) return 1;
  return 0;
}

export function fracValue(f) {
  return f.n / f.d;
}

export function fmtTurn(n, d) {
  const f = reduceFrac(n, d);
  if (f.n === 0) return '0';
  if (f.d === 1) return `${f.n}`;
  return `${f.n}/${f.d}`;
}

export function fmtTurnFrac(f) {
  return fmtTurn(f.n, f.d);
}

export function classifyTurn(n, d) {
  const f = reduceFrac(n, d);
  if (f.n === 0) return { key: 'zero', label: 'No turn', short: '0' };
  const q = compareFrac(f, { n: 1, d: 4 });
  const h = compareFrac(f, { n: 1, d: 2 });
  const full = compareFrac(f, { n: 1, d: 1 });
  if (q < 0) return { key: 'acute', label: 'Acute (sharp!)', short: 'Acute' };
  if (q === 0) return { key: 'right', label: 'Right angle (square!)', short: 'Right' };
  if (h < 0) return { key: 'obtuse', label: 'Obtuse (wide!)', short: 'Obtuse' };
  if (h === 0) return { key: 'straight', label: 'Straight angle', short: 'Straight' };
  if (full < 0) return { key: 'beyond', label: 'More than a straight turn', short: 'Beyond 1/2' };
  if (full === 0) return { key: 'full', label: 'Full turn', short: 'Full' };
  return { key: 'more', label: 'More than a full turn', short: 'Over 1' };
}

export function classifyInteriorDeg(deg) {
  if (Math.abs(deg - 90) < 0.8) return { key: 'right', label: 'Right', short: 'Right' };
  if (Math.abs(deg - 180) < 0.8) return { key: 'straight', label: 'Straight', short: 'Straight' };
  if (deg < 90) return { key: 'acute', label: 'Acute', short: 'Acute' };
  return { key: 'obtuse', label: 'Obtuse', short: 'Obtuse' };
}

export const KIND_STYLE = {
  zero: { fill: '#94a3b8', light: '#f1f5f9', text: '#334155' },
  acute: { fill: '#ea580c', light: '#ffedd5', text: '#9a3412' },
  right: { fill: '#0f766e', light: '#ccfbf1', text: '#115e59' },
  obtuse: { fill: '#7c3aed', light: '#ede9fe', text: '#5b21b6' },
  straight: { fill: '#2563eb', light: '#dbeafe', text: '#1e40af' },
  beyond: { fill: '#db2777', light: '#fce7f3', text: '#9d174d' },
  full: { fill: '#d97706', light: '#fef3c7', text: '#92400e' },
  more: { fill: '#be123c', light: '#ffe4e6', text: '#9f1239' },
};

export const SLICE_COLORS = {
  4: '#d97706',
  6: '#059669',
  8: '#2563eb',
  12: '#db2777',
  24: '#7c3aed',
};

export const COMPASS_8 = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

export function compassAfter(start, eighthsCW) {
  const i = COMPASS_8.indexOf(start);
  const next = ((i + eighthsCW) % 8 + 8) % 8;
  return COMPASS_8[next];
}

export const PENTAGON_BASE = [
  { x: 0, y: 0 },
  { x: 4, y: 0 },
  { x: 4, y: 3 },
  { x: 2, y: 6 },
  { x: 0, y: 3 },
];
