// Exact rational linear-algebra engine for Class 7 Maths Part 2 — Chapter 7: Finding the Unknown

export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyFrac(num, den = 1) {
  if (den === 0) return { num: 0, den: 0, ok: false };
  const sign = den < 0 ? -1 : 1;
  const n = num * sign;
  const d = den * sign;
  const g = gcd(n, d);
  return { num: n / g, den: d / g, ok: true };
}

export function fmtFrac(num, den = 1) {
  const f = simplifyFrac(num, den);
  if (!f.ok) return 'undefined';
  if (f.den === 1) return String(f.num);
  return `${f.num}/${f.den}`;
}

// Solves Ax + B = Cx + D using Brahmagupta's direct formula x = (D - B) / (A - C)
export function solveAxB_CxD(A, B, C, D) {
  const denom = A - C;
  const numer = D - B;
  if (denom === 0) {
    if (numer === 0) return { status: 'infinite', label: 'Infinite solutions (identity)', value: null };
    return { status: 'none', label: 'No solution (contradiction)', value: null };
  }
  const f = simplifyFrac(numer, denom);
  return {
    status: 'unique',
    label: `x = ${fmtFrac(f.num, f.den)}`,
    num: f.num,
    den: f.den,
    value: f.num / f.den,
  };
}
