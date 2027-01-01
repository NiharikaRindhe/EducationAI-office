const EPS = 1e-9;

/*────────────────────────────────────────────────────────────────────────────
  Exact arithmetic helpers (fractions, radicals, degrees) used by every TG sim
  ───────────────────────────────────────────────────────────────────────────*/

export function cleanFloat(value) {
  if (!Number.isFinite(value)) return value;
  const rounded = Number(value.toFixed(10));
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function approxEq(a, b, tol = EPS) {
  return Math.abs(a - b) <= tol;
}

export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x || 1;
}

export function toExactIntegers(num, den = 1) {
  let n = Number(num);
  let d = Number(den);
  if (!Number.isFinite(n) || !Number.isFinite(d)) return null;
  for (let i = 0; i < 6; i += 1) {
    const rn = Number(n.toFixed(9));
    const rd = Number(d.toFixed(9));
    if (Number.isInteger(rn) && Number.isInteger(rd)) return [rn, rd];
    n *= 10;
    d *= 10;
  }
  return [Math.round(n), Math.round(d)];
}

export function makeFrac(num, den = 1) {
  const pair = toExactIntegers(num, den);
  if (!pair || pair[1] === 0) return null;
  let [n, d] = pair;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  if (n === 0) return { n: 0, d: 1 };
  const divisor = gcd(n, d);
  return { n: n / divisor, d: d / divisor };
}

export function formatFrac(frac) {
  if (!frac) return 'undefined';
  if (frac.d === 1) return formatNum(frac.n, 0);
  return `${frac.n < 0 ? '−' : ''}${Math.abs(frac.n)}/${frac.d}`;
}

export function formatNum(value, decimals = 2) {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || Math.abs(value) < 1e-10) return '0';
  const rounded = Number(value.toFixed(decimals));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return rounded < 0 ? `−${Math.abs(rounded)}` : String(rounded);
}

// n = outside² × inside, with inside square-free
export function sqrtParts(n) {
  const m = Math.trunc(Math.abs(n));
  let outside = 1;
  let inside = m;
  for (let k = Math.floor(Math.sqrt(m)); k >= 2; k -= 1) {
    const sq = k * k;
    if (inside % sq === 0) {
      outside *= k;
      inside /= sq;
      break;
    }
  }
  return { outside, inside };
}

export function deg2rad(d) {
  return d * Math.PI / 180;
}

export function rad2deg(r) {
  return r * 180 / Math.PI;
}

// ───── exact term: value = (num / den) × √rad, rad square-free, den > 0 ─────

export function termInt(n) {
  return { num: Math.trunc(n), den: 1, rad: 1 };
}

export function termSqrt(n) {
  const { outside, inside } = sqrtParts(n);
  return { num: outside, den: 1, rad: inside };
}

export function termFrac(n, d) {
  const f = makeFrac(n, d);
  return f ? { num: f.n, den: f.d, rad: 1 } : null;
}

// (num₁/den₁ × √rad₁) ÷ (num₂/den₂ × √rad₂)
export function termDiv(t1, t2) {
  const num0 = t1.num * t2.den;
  const den0 = t1.den * t2.num;
  const { outside, inside } = sqrtParts(t1.rad * t2.rad);
  let num = num0 * outside;
  let den = den0 * t2.rad;
  const g = gcd(num, den);
  return { num: num / g, den: den / g, rad: inside };
}

// (n₁/d₁ × √r₁) · (n₂/d₂ × √r₂)
export function termMul(t1, t2) {
  const { outside, inside } = sqrtParts(t1.rad * t2.rad);
  let num = t1.num * t2.num * outside;
  let den = t1.den * t2.den;
  const g = gcd(num, den);
  return { num: num / g, den: den / g, rad: inside };
}

// len × term  (len > 0)
export function termScale(t, len) {
  const f = makeFrac(t.num * len, t.den);
  return f ? { num: f.n, den: f.d, rad: t.rad } : null;
}

// t1 + t2 (only exact when radicands match)
export function termAdd(t1, t2) {
  if (t1.rad !== t2.rad) return null;
  const f = makeFrac(t1.num * t2.den + t2.num * t1.den, t1.den * t2.den);
  return f ? { num: f.n, den: f.d, rad: t1.rad } : null;
}

export function termValue(t) {
  return (t.num / t.den) * Math.sqrt(t.rad);
}

export function termText(t) {
  const neg = t.num < 0;
  const n = Math.abs(t.num);
  let body;
  if (t.rad === 1) {
    body = t.den === 1 ? String(n) : `${n}/${t.den}`;
  } else if (n === 1 && t.den === 1) {
    body = `√${t.rad}`;
  } else if (n === 1) {
    body = `1/√${t.rad}`;
  } else if (t.den === 1) {
    body = `${n}√${t.rad}`;
  } else {
    body = `${n}√${t.rad}/${t.den}`;
  }
  return (neg ? '−' : '') + body;
}

export function termsEqual(t1, t2) {
  return t1.rad === t2.rad && t1.num === t2.num && t1.den === t2.den;
}

// Parse student challenge answers: "4/5", "√2", "1/√2", "2/√3", "6√3", "5", "Undefined"
export function parseTerm(input) {
  if (input == null) return null;
  let s = String(input).trim().replace(/−/g, '-');
  const lower = s.toLowerCase();
  if (lower === 'undefined' || lower === 'not defined' || lower === 'na' || lower === 'n/a') {
    return { kind: 'undefined' };
  }
  let neg = false;
  if (s.startsWith('-')) {
    neg = true;
    s = s.slice(1);
  }
  if (!s) return null;
  const rootIdx = s.indexOf('√');
  if (rootIdx === -1) {
    const f = parseFracOrNumber(s);
    if (!f) return null;
    return { num: neg ? -f.n : f.n, den: f.d, rad: 1 };
  }
  const left = s.slice(0, rootIdx);
  const right = s.slice(rootIdx + 1);
  const radMatch = right.match(/^(\d+)/);
  if (!radMatch) return null;
  const rad = Number(radMatch[1]);
  if (!Number.isFinite(rad) || rad <= 0) return null;
  let coeff;
  if (left === '' || left === '1') {
    coeff = { n: 1, d: 1 };
  } else {
    const m = left.match(/^(\d+)\/?(\d*)$/);
    if (!m) return null;
    coeff = { n: Number(m[1]), d: m[2] ? Number(m[2]) : 1 };
    if (!coeff.d) return null;
  }
  const rest = right.slice(radMatch[0].length);
  let extraDen = 1;
  if (rest.startsWith('/')) {
    const d = Number(rest.slice(1));
    if (!Number.isFinite(d) || d <= 0) return null;
    extraDen = d;
  }
  const { outside, inside } = sqrtParts(rad);
  let num = coeff.n * outside;
  let den = coeff.d * extraDen;
  const g = gcd(num, den);
  return { num: neg ? -(num / g) : num / g, den: den / g, rad: inside };
}

function parseFracOrNumber(s) {
  const m = s.match(/^(\d+)\/?(\d*)$/);
  if (!m) return null;
  const n = Number(m[1]);
  const d = m[2] ? Number(m[2]) : 1;
  if (!d) return null;
  const f = makeFrac(n, d);
  return f || null;
}

// ────────────────────────────────────────────────────────────────────────────
// NCERT Table 8.1 exact standard-angle values (0°, 30°, 45°, 60°, 90°)
// ────────────────────────────────────────────────────────────────────────────

const I0 = termInt(0);
const I1 = termInt(1);
const I2 = termInt(2);
const F12 = termFrac(1, 2);
const R2 = termSqrt(2);
const R3 = termSqrt(3);
const R3d2 = termDiv(R3, I2);   // √3 / 2
const OneDivR2 = termDiv(I1, R2); // 1 / √2
const OneDivR3 = termDiv(I1, R3); // 1 / √3
const TwoDivR3 = termDiv(I2, R3); // 2 / √3

export const STANDARD_ANGLES = [0, 30, 45, 60, 90];

export function standardTable() {
  return [
    { angle: 0, sin: I0, cos: I1, tan: I0, cosec: null, sec: I1, cot: null },
    { angle: 30, sin: F12, cos: R3d2, tan: OneDivR3, cosec: I2, sec: TwoDivR3, cot: R3 },
    { angle: 45, sin: OneDivR2, cos: OneDivR2, tan: I1, cosec: R2, sec: R2, cot: I1 },
    { angle: 60, sin: R3d2, cos: F12, tan: R3, cosec: TwoDivR3, sec: I2, cot: OneDivR3 },
    { angle: 90, sin: I1, cos: I0, tan: null, cosec: I1, sec: null, cot: I0 },
  ];
}

export function standardEntry(angle) {
  return standardTable().find((row) => row.angle === angle);
}

export function ratioText(angle, name) {
  const entry = standardEntry(angle);
  if (!entry) return { text: '—', value: null, defined: false };
  const term = entry[name];
  if (!term) return { text: 'Undefined', value: null, defined: false };
  return { text: termText(term), value: termValue(term), defined: true };
}

// Valid domains for the three fundamental identities (NCERT §8.4)
export function identityDomains() {
  return {
    'sin²+cos²=1': { lo: 0, hi: 90, loInc: true, hiInc: true, text: '0° ≤ A ≤ 90°' },
    '1+tan²=sec²': { lo: 0, hi: 90, loInc: true, hiInc: false, text: '0° ≤ A < 90°' },
    '1+cot²=cosec²': { lo: 0, hi: 90, loInc: false, hiInc: true, text: '0° < A ≤ 90°' },
  };
}

export function identityValid(name, angle) {
  const d = identityDomains()[name];
  if (!d) return false;
  if (angle < d.lo || angle > d.hi) return false;
  if (angle === d.lo && !d.loInc) return false;
  if (angle === d.hi && !d.hiInc) return false;
  return true;
}

// ────────────────────────────────────────────────────────────────────────────
// Ratios from side lengths, and side reconstruction from one ratio
// ────────────────────────────────────────────────────────────────────────────

export function ratiosFromNumbers(O, J, H) {
  const frac = (num, den) => {
    const f = makeFrac(num, den);
    return f ? { text: formatFrac(f), value: cleanFloat(num / den), exact: f }
      : { text: '—', value: null, exact: null };
  };
  return {
    sin: frac(O, H),
    cos: frac(J, H),
    tan: frac(O, J),
    cosec: frac(H, O),
    sec: frac(H, J),
    cot: frac(J, O),
  };
}

export function sideLengthText(term) {
  const n = Math.abs(term.num);
  let body;
  if (term.rad === 1) {
    body = term.den === 1 ? String(n) : `${n}/${term.den}`;
  } else if (n === 1 && term.den === 1) {
    body = `√${term.rad}`;
  } else if (n === 1) {
    body = `√${term.rad}/${term.den}`;
  } else if (term.den === 1) {
    body = `${n}√${term.rad}`;
  } else {
    body = `${n}√${term.rad}/${term.den}`;
  }
  return (term.num < 0 ? '−' : '') + body;
}

// Scale-k side text: term × k  (e.g. 4k, k√2, 5/2 k)
export function scaledSideText(term) {
  const n = Math.abs(term.num);
  let body;
  if (term.rad === 1) {
    if (term.den === 1) body = n === 1 ? 'k' : `${n}k`;
    else body = n === 1 ? `k/${term.den}` : `${n}k/${term.den}`;
  } else if (n === 1 && term.den === 1) {
    body = `k√${term.rad}`;
  } else if (n === 1) {
    body = `k√${term.rad}/${term.den}`;
  } else if (term.den === 1) {
    body = `${n}k√${term.rad}`;
  } else {
    body = `${n}k√${term.rad}/${term.den}`;
  }
  return (term.num < 0 ? '−' : '') + body;
}

export function allRatiosFromTerms(O, J, H) {
  return {
    sin: termDiv(O, H),
    cos: termDiv(J, H),
    tan: termDiv(O, J),
    cosec: termDiv(H, O),
    sec: termDiv(H, J),
    cot: termDiv(J, O),
  };
}

// Recover O, J, H (in units of k) from one given acute-angle ratio.
// Domain rules: acute sin/cos ∈ (0,1); tan, cot > 0; sec, cosec > 1.
export function sidesFromRatio(ratioName, frac) {
  if (!frac || !Number.isFinite(frac.n) || !Number.isFinite(frac.d) || frac.d <= 0 || frac.n <= 0) {
    return { valid: false, reason: 'bad-input' };
  }
  const p = frac.n;
  const q = frac.d;
  let O, J, H;
  switch (ratioName) {
    case 'tan':
      O = termInt(p); J = termInt(q); H = termSqrt(p * p + q * q); break;
    case 'cot':
      O = termInt(q); J = termInt(p); H = termSqrt(p * p + q * q); break;
    case 'sin':
      if (!(p < q)) return { valid: false, reason: 'sin-range', p, q };
      O = termInt(p); H = termInt(q); J = termSqrt(q * q - p * p); break;
    case 'cos':
      if (!(p < q)) return { valid: false, reason: 'cos-range', p, q };
      J = termInt(p); H = termInt(q); O = termSqrt(q * q - p * p); break;
    case 'cosec':
      if (!(p > q)) return { valid: false, reason: 'cosec-range', p, q };
      H = termInt(p); O = termInt(q); J = termSqrt(p * p - q * q); break;
    case 'sec':
      if (!(p > q)) return { valid: false, reason: 'sec-range', p, q };
      H = termInt(p); J = termInt(q); O = termSqrt(p * p - q * q); break;
    default:
      return { valid: false, reason: 'unknown-ratio' };
  }
  return { valid: true, ratioName, O, J, H, p, q };
}

export function num(val, fallback) {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

export function fitRightTriangle(adjLen, oppLen, box = { x: 52, y: 62, w: 250, h: 195 }) {
  const safeAdj = Math.max(0.05, adjLen);
  const safeOpp = Math.max(0.05, oppLen);
  const scale = Math.min(box.w / safeAdj, box.h / safeOpp);
  const pxW = safeAdj * scale;
  const pxH = safeOpp * scale;
  const bx = box.x + (box.w - pxW) / 2 + pxW;
  const by = box.y + (box.h + pxH) / 2;
  const ax = bx - pxW;
  const ay = by;
  const cx = bx;
  const cy = by - pxH;
  return { A: { x: ax, y: ay }, B: { x: bx, y: by }, C: { x: cx, y: cy }, pxW, pxH };
}
