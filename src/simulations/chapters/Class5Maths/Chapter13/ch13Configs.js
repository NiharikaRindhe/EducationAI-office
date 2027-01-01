export const CH13_SIMS = [
  {
    id: 'CH13-S01',
    title: 'Factor Arrays & Primes',
    topic: 'pp. 164–165 · Arrays, Primes & Machine',
    bookPage: 1,
  },
  {
    id: 'CH13-S02',
    title: 'Jump Tracks & Common Multiples',
    topic: 'pp. 165–167 · Lanes, Tables & Food Race',
    bookPage: 2,
  },
  {
    id: 'CH13-S03',
    title: 'Forest Trail & Common Factors',
    topic: 'pp. 167–169 · Trail Jumps & Factor Pairs',
    bookPage: 4,
  },
  {
    id: 'CH13-S04',
    title: 'Schedules & Trail Constraints',
    topic: 'p. 169 · Calendar & Hit/Avoid Jumps',
    bookPage: 6,
  },
  {
    id: 'CH13-S05',
    title: 'Statements & Divisibility Bins',
    topic: 'pp. 169–170 · Claims (a–f) & 2/5/10 Bins',
    bookPage: 6,
  },
];

export function getFactors(n) {
  const safe = Math.max(0, Math.trunc(n));
  if (safe <= 0) return [];
  const res = [];
  for (let d = 1; d * d <= safe; d += 1) {
    if (safe % d === 0) {
      res.push(d);
      if (d !== safe / d) res.push(safe / d);
    }
  }
  return res.sort((a, b) => a - b);
}

export function getCommonFactors(a, b) {
  const setB = new Set(getFactors(b));
  return getFactors(a).filter((d) => setB.has(d));
}

export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

export function lcm(a, b) {
  const x = Math.abs(Math.trunc(a));
  const y = Math.abs(Math.trunc(b));
  if (x === 0 || y === 0) return 0;
  return (x / gcd(x, y)) * y;
}

export function firstNCommonMultiples(a, b, count = 5) {
  const step = lcm(a, b);
  if (step === 0) return [];
  return Array.from({ length: count }, (_, i) => step * (i + 1));
}

// CH13-S01: Array builder totals (pp. 164–165) + 1 (neither prime nor composite)
export const ARRAY_TOTALS = [1, 10, 12, 13, 14, 15, 20, 25, 32, 37, 46, 54];

// CH13-S01: Factor machine outputs (p. 164)
export const MACHINE_OUTPUTS = [28, 36, 48, 72];

// CH13-S02: All 9 textbook common-multiple pairs (p. 166)
export const CM_PAIRS = [
  [2, 3],
  [5, 8],
  [2, 4],
  [3, 9],
  [5, 10],
  [9, 12],
  [8, 12],
  [6, 8],
  [6, 9],
];

// CH13-S03: All textbook common-factor pairs (pp. 168–169)
export const CF_PAIRS = [
  [24, 36],
  [12, 13],
  [12, 16],
  [8, 12],
  [4, 16],
  [2, 9],
  [3, 5],
  [12, 15],
  [20, 5],
  [9, 21],
  [6, 27],
];

// CH13-S05: Statements (a–f) verbatim from NCERT p. 169
export const P169_STATEMENTS = [
  { id: 'a', text: 'Factors of even numbers must be even.', answer: false, proof: '3 divides 6 (odd factor of even number).' },
  { id: 'b', text: 'Multiples of odd numbers cannot be even.', answer: false, proof: '3 × 2 = 6 (even multiple of odd number).' },
  { id: 'c', text: 'Factors of odd numbers cannot be even.', answer: true, proof: 'Even × any integer is always even, never odd.' },
  { id: 'd', text: 'One common multiple of two consecutive numbers is their product.', answer: true, proof: 'n × (n + 1) is divisible by both n and n + 1.' },
  { id: 'e', text: 'The only common factor of any two consecutive numbers is 1.', answer: true, proof: 'Any common factor divides their gap (n+1) − n = 1.' },
  { id: 'f', text: '0 cannot be a factor of any number.', answer: true, proof: 'Division by 0 is undefined (0 × k = 0 only).' },
];

// CH13-S05: All 15 sorting cards verbatim from NCERT p. 170
export const SORTING_CARDS_P170 = [90, 45, 84, 22, 66, 56, 38, 78, 25, 30, 62, 95, 75, 40, 55];

export function correctBinFor(n) {
  const d2 = n % 2 === 0;
  const d5 = n % 5 === 0;
  const d10 = n % 10 === 0;
  if (d2 && d5 && d10) return 'all';
  if (d2 && !d5) return 'only2';
  if (d5 && !d2) return 'only5';
  if (d10) return 'only10';
  return 'none';
}
