// Pure exact number-theory kernel for Class 7 Maths Part 2 — Chapter 3: Finding Common Ground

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
  if (a === 0 || b === 0) return 0;
  return Math.abs(Math.trunc(a) * (Math.trunc(b) / gcd(a, b)));
}

export function primeFactorsList(n) {
  let x = Math.abs(Math.trunc(n));
  const out = [];
  let d = 2;
  while (d * d <= x) {
    while (x % d === 0) {
      out.push(d);
      x /= d;
    }
    d = d === 2 ? 3 : d + 2;
  }
  if (x > 1) out.push(x);
  return out;
}

export function primeFactorMap(n) {
  const map = new Map();
  for (const p of primeFactorsList(n)) {
    map.set(p, (map.get(p) || 0) + 1);
  }
  return map;
}

export function formatPrimePower(n) {
  if (n <= 1) return String(n);
  const map = primeFactorMap(n);
  return [...map.entries()]
    .map(([p, e]) => (e === 1 ? `${p}` : `${p}^${e}`))
    .join(' × ');
}

export function allDivisors(n) {
  const x = Math.abs(Math.trunc(n));
  const low = [];
  const high = [];
  for (let i = 1; i * i <= x; i++) {
    if (x % i === 0) {
      low.push(i);
      if (i * i !== x) high.push(x / i);
    }
  }
  return [...low, ...high.reverse()];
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

// Exact p. 66 Mystery Colours mapping
export function primeColor(p) {
  if (p === 2) return '#4ade80'; // green
  if (p === 3) return '#c026d3'; // purple/magenta
  if (p === 5) return '#facc15'; // yellow
  if (p === 7) return '#3b82f6'; // blue
  return '#ef4444'; // red for primes >= 11
}

// Verified Mahaviracharya sum (p. 64 Q13)
export const MAHAVIRA_TERMS = [
  { num: 8, den: 15, scaled: 672 },
  { num: 1, den: 20, scaled: 63 },
  { num: 7, den: 36, scaled: 245 },
  { num: 11, den: 63, scaled: 220 },
  { num: 1, den: 21, scaled: 60 },
];
export const MAHAVIRA_LCM = 1260;
