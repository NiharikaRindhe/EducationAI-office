export function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

export function lcm(a, b) {
  const g = gcd(a, b);
  if (a === 0 || b === 0 || g === 0) return 0;
  return Math.abs((a * b) / g);
}

export function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

export function primeFactorsList(n) {
  const factors = [];
  let rem = Math.abs(Math.floor(n));
  if (rem < 2) return factors;
  let d = 2;
  while (d * d <= rem) {
    while (rem % d === 0) {
      factors.push(d);
      rem /= d;
    }
    d += d === 2 ? 1 : 2;
  }
  if (rem > 1) factors.push(rem);
  return factors;
}

export function getFactors(n) {
  const res = [];
  for (let i = 1; i * i <= n; i += 1) {
    if (n % i === 0) {
      res.push(i);
      if (i * i !== n) res.push(n / i);
    }
  }
  return res.sort((a, b) => a - b);
}

export const CH05_SIMS = [
  {
    id: 'CH05-S01',
    moduleId: 'CH05-L01',
    title: 'Common Multiples & Venn Periodicity Lab',
    shortTitle: 'Common Multiples',
    topic: 'Section 5.1 · Idli-Vada & Venn',
    bookPage: 1,
  },
  {
    id: 'CH05-S02',
    moduleId: 'CH05-L02',
    title: 'Factor-Jump & Prime-Rectangle Studio',
    shortTitle: 'Factors & Rectangles',
    topic: 'Sections 5.1–5.2 · Factors & Primes',
    bookPage: 3,
  },
  {
    id: 'CH05-S03',
    moduleId: 'CH05-L02',
    title: 'Interactive Sieve of Eratosthenes',
    shortTitle: 'Sieve of Primes',
    topic: 'Section 5.2 · Sieve ≤ 100',
    bookPage: 7,
  },
  {
    id: 'CH05-S04',
    moduleId: 'CH05-L03',
    title: 'Co-Prime Thread Art & LCM–Product Lab',
    shortTitle: 'Co-Prime Thread Art',
    topic: 'Section 5.3 · Co-prime Numbers',
    bookPage: 10,
  },
  {
    id: 'CH05-S05',
    moduleId: 'CH05-L04',
    title: 'Parallel Factor Trees & Prime-Power Divisibility',
    shortTitle: 'Factor Trees & Bags',
    topic: 'Section 5.4 · Prime Factorisation',
    bookPage: 12,
  },
  {
    id: 'CH05-S06',
    moduleId: 'CH05-L05',
    title: 'Place-Value Block Divisibility Lab (2, 5, 10, 4, 8)',
    shortTitle: 'Divisibility Blocks',
    topic: 'Section 5.5 · Divisibility Tests',
    bookPage: 17,
  },
  {
    id: 'CH05-S07',
    moduleId: 'CH05-L06',
    title: 'Prime-Factor Product Matrix Puzzle',
    shortTitle: 'Prime Product Matrix',
    topic: 'Section 5.6 · Prime Puzzle',
    bookPage: 21,
  },
];

export const CH05_S01_PRESETS = [
  { id: '3-5', label: '3 & 5', a: 3, b: 5 },
  { id: '4-6', label: '4 & 6', a: 4, b: 6 },
  { id: '3-7', label: '3 & 7', a: 3, b: 7 },
];

export const CH05_S02_JUMP_PRESETS = [
  { id: 'single24', label: '24', targets: [24], lineMax: 28, defaultStep: 4 },
  { id: '14-36', label: '14 & 36', targets: [14, 36], lineMax: 40, defaultStep: 7 },
  { id: '4-8-12', label: '4, 8 & 12', targets: [4, 8, 12], lineMax: 16, defaultStep: 4 },
];

export const CH05_S04_PRESETS = [
  { id: '12-4', label: '12 & 4', n: 12, k: 4 },
  { id: '13-3', label: '13 & 3', n: 13, k: 3 },
  { id: '4-9', label: '4 & 9', n: 4, k: 9 },
];

export const CH05_S05_BAG_PAIRS = [
  { id: '56-63', label: '56 & 63', a: 56, b: 63 },
  { id: '80-63', label: '80 & 63', a: 80, b: 63 },
  { id: '168-12', label: '168 ÷ 12', a: 168, b: 12 },
  { id: '42-12', label: '42 ÷ 12', a: 42, b: 12 },
];

export const CH05_S07_PUZZLES = [
  { id: 'p1', label: 'P1', rows: [75, 42, 102], cols: [170, 30, 63], primes: [2, 3, 5, 7, 17] },
  { id: 'p2', label: 'P2', rows: [105, 20, 30], cols: [28, 125, 18], primes: [2, 3, 5, 7] },
  { id: 'p3', label: 'P3', rows: [8, 105, 70], cols: [30, 70, 28], primes: [2, 3, 5, 7] },
  { id: 'p4', label: 'P4', rows: [63, 27, 190], cols: [45, 42, 171], primes: [2, 3, 5, 7, 19] },
  { id: 'p5', label: 'P5', rows: [343, 66, 44], cols: [28, 154, 231], primes: [2, 3, 7, 11] },
];
