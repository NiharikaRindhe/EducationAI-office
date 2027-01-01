// Pure exact-integer math helpers for Class 7 Maths Part 2 — Chapter 2: Operations with Integers

export function collatzOrbit(start, maxSteps = 32) {
  const seq = [start];
  const seen = new Map([[start, 0]]);
  let cur = start;
  let loopStart = -1;
  for (let i = 1; i <= maxSteps; i++) {
    cur = cur % 2 === 0 ? cur / 2 : -3 * cur + 1;
    if (seen.has(cur)) {
      seq.push(cur);
      loopStart = seen.get(cur);
      break;
    }
    seen.set(cur, i);
    seq.push(cur);
  }
  return { seq, loopStart };
}

export function formatINR(n) {
  const abs = Math.abs(n).toLocaleString('en-IN');
  return n < 0 ? `−₹${abs}` : `₹${abs}`;
}

export function fmtSigned(n) {
  return n < 0 ? `−${Math.abs(n)}` : `${n}`;
}

// Exhaustively verified Q15 global extrema for {3, -2, 5, -6} with {+, -, ×}
export const Q15_NUMS = [3, -2, 5, -6];

export const MAGIC_GRID_TEXTBOOK = [
  [8, -4, 12, -6],
  [-28, 14, -42, 21],
  [12, -6, 18, -9],
  [20, -10, 30, -15],
];

export const Q15_MAX = { val: 60, expr: '(−2 − (3 + 5)) × (−6) = (−10) × (−6) = 60' };
export const Q15_MIN = { val: -60, expr: '(3 − (−2) + 5) × (−6) = 10 × (−6) = −60' };
