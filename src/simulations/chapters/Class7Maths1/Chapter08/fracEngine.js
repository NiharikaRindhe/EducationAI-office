// Exact rational arithmetic engine for Class 7 Maths Part 1 — Chapter 8: Working with Fractions

export function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function reduceFrac(n, d) {
  if (d === 0) throw new Error('Denominator cannot be zero');
  const sign = d < 0 ? -1 : 1;
  const g = gcd(n, d);
  return { n: (sign * n) / g, d: (sign * d) / g };
}

export const addFrac = (a, b) => reduceFrac(a.n * b.d + b.n * a.d, a.d * b.d);
export const subFrac = (a, b) => reduceFrac(a.n * b.d - b.n * a.d, a.d * b.d);
export const mulFrac = (a, b) => reduceFrac(a.n * b.n, a.d * b.d);
export function divFrac(a, b) {
  if (b.n === 0) throw new Error('Cannot divide by zero');
  return reduceFrac(a.n * b.d, a.d * b.n);
}

export function fmtFrac(f) {
  if (f.d === 1) return String(f.n);
  return `${f.n}/${f.d}`;
}

export function toMixedString(f) {
  const r = reduceFrac(f.n, f.d);
  if (r.d === 1) return String(r.n);
  const absN = Math.abs(r.n);
  if (absN < r.d) return `${r.n}/${r.d}`;
  const whole = Math.floor(absN / r.d);
  const rem = absN % r.d;
  const sign = r.n < 0 ? '−' : '';
  return rem === 0 ? `${sign}${whole}` : `${sign}${whole} ${rem}/${r.d}`;
}

// All 10 printed Figure it Out Q1 division exercises (p. 196)
export const Q1_DIV_PRACTICE = [
  { expr: '3 ÷ 7/9', ans: '27/7' },
  { expr: '14/4 ÷ 2', ans: '7/4' },
  { expr: '2/3 ÷ 2/3', ans: '1' },
  { expr: '14/6 ÷ 7/3', ans: '1' },
  { expr: '4/3 ÷ 3/4', ans: '16/9' },
  { expr: '7/4 ÷ 1/7', ans: '49/4' },
  { expr: '8/2 ÷ 4/15', ans: '15' },
  { expr: '1/5 ÷ 1/9', ans: '9/5' },
  { expr: '1/6 ÷ 11/12', ans: '2/11' },
  { expr: '3 2/3 ÷ 1 3/8', ans: '8/3 = 2 2/3' },
];

export function hasQueenConflict(queens) {
  for (let i = 0; i < queens.length; i++) {
    for (let j = i + 1; j < queens.length; j++) {
      const [r1, c1] = queens[i];
      const [r2, c2] = queens[j];
      if (r1 === r2 || c1 === c2 || Math.abs(r1 - r2) === Math.abs(c1 - c2)) return true;
    }
  }
  return false;
}

export const QUEENS_4 = [[0, 1], [1, 3], [2, 0], [3, 2]];
export const QUEENS_4_BAD = [[1, 3], [3, 1]]; // p. 199 diagonal conflict example
export const QUEENS_8 = [[0, 0], [1, 4], [2, 7], [3, 5], [4, 2], [5, 6], [6, 1], [7, 3]];

export function telescopingProduct(n) {
  let acc = { n: 1, d: 1 };
  for (let k = 2; k <= n; k++) acc = mulFrac(acc, { n: k - 1, d: k });
  return acc;
}
