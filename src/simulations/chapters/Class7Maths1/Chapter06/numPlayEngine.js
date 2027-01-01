// Pure integer math helpers for Class 7 Maths Part 1 — Chapter 6: Number Play

export const LO_SHU = [
  [2, 7, 6],
  [9, 5, 1],
  [4, 3, 8],
];

export const KUBERA = [
  [27, 20, 25],
  [22, 24, 26],
  [23, 28, 21],
];

export const CHAUTISA = [
  [7, 12, 1, 14],
  [2, 13, 8, 11],
  [16, 3, 10, 5],
  [9, 6, 15, 4],
];

export function parity(n) {
  return ((n % 2) + 2) % 2; // 0 = Even, 1 = Odd
}

export function parityLabel(n) {
  return parity(n) === 0 ? 'Even' : 'Odd';
}

export function tallerAheadCounts(heights) {
  return heights.map((h, i) => {
    let count = 0;
    for (let j = 0; j < i; j++) if (heights[j] > h) count++;
    return count;
  });
}

// Reconstruct exact height permutation (1..n) from valid taller-ahead count array
export function permutationFromCounts(counts) {
  const n = counts.length;
  const available = Array.from({ length: n }, (_, i) => i + 1); // ascending
  const out = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const idx = available.length - 1 - counts[i];
    out[i] = available.splice(Math.max(0, Math.min(available.length - 1, idx)), 1)[0];
  }
  return out;
}

export function checkMagicSquare(grid) {
  const n = grid.length;
  const rows = grid.map((r) => r.reduce((a, b) => a + b, 0));
  const cols = Array.from({ length: n }, (_, c) => grid.reduce((a, r) => a + r[c], 0));
  const d1 = grid.reduce((a, r, i) => a + r[i], 0);
  const d2 = grid.reduce((a, r, i) => a + r[n - 1 - i], 0);
  const all = [...rows, ...cols, d1, d2];
  const magic = all.every((s) => s === all[0]);
  return { rows, cols, d1, d2, target: all[0], magic };
}

export function rotateCW(grid) {
  const n = grid.length;
  return Array.from({ length: n }, (_, r) =>
    Array.from({ length: n }, (__, c) => grid[n - 1 - c][r])
  );
}

export function reflectH(grid) {
  return grid.map((row) => [...row].reverse());
}

export function generalisedMagic(m, scale = 1) {
  return LO_SHU.map((row) => row.map((v) => m + scale * (v - 5)));
}

// Textbook Virahāṅka sequence: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89...
export function virahanka(count = 10) {
  const seq = [1, 2];
  while (seq.length < count) {
    seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
  }
  return seq.slice(0, count);
}

export function enumerateRhythms(n) {
  if (n === 0) return [[]];
  if (n === 1) return [[1]];
  const res = [];
  for (const tail of enumerateRhythms(n - 1)) res.push([1, ...tail]);
  for (const tail of enumerateRhythms(n - 2)) res.push([2, ...tail]);
  return res;
}

export const CRYPT_GALLERY = [
  { id: 'yy', title: 'YY + Z = ZOO', eq: '99 + 1 = 100', map: 'Y=9, Z=1, O=0', lines: ['  YY', '+  Z', '----', ' ZOO'], nums: ['  99', '+  1', '----', ' 100'] },
  { id: 'b5', title: 'B5 + 3D = ED5', eq: '75 + 30 = 105', map: 'B=7, D=0, E=1', lines: ['  B5', '+ 3D', '----', ' ED5'], nums: ['  75', '+ 30', '----', ' 105'] },
  { id: 'kp', title: 'KP + KP = PRR', eq: '61 + 61 = 122', map: 'K=6, P=1, R=2', lines: ['  KP', '+ KP', '----', ' PRR'], nums: ['  61', '+ 61', '----', ' 122'] },
  { id: 'c1', title: 'C1 + C = 1FF', eq: '91 + 9 = 100', map: 'C=9, F=0', lines: ['  C1', '+  C', '----', ' 1FF'], nums: ['  91', '+  9', '----', ' 100'] },
  { id: 'ut', title: 'UT + TA = TAT', eq: '91 + 10 = 101', map: 'U=9, T=1, A=0', lines: ['  UT', '+ TA', '----', ' TAT'], nums: ['  91', '+ 10', '----', ' 101'] },
];
