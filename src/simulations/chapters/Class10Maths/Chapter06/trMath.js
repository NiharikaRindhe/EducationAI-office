function cleanFloat(value) {
  if (!Number.isFinite(value)) return value;
  const rounded = Number(value.toFixed(10));
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function clamp01(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function span(progress, start, end) {
  if (end === start) return progress >= end ? 1 : 0;
  return clamp01((progress - start) / (end - start));
}

export function lerp(from, to, t) {
  return from + (to - from) * clamp01(t);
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

function toExactIntegers(num, den) {
  let n = Number(num);
  let d = Number(den);
  if (!Number.isFinite(n) || !Number.isFinite(d)) return null;
  for (let i = 0; i < 6; i += 1) {
    const rn = Number(n.toFixed(9));
    const rd = Number(d.toFixed(9));
    if (Number.isInteger(rn) && Number.isInteger(rd)) {
      return [rn, rd];
    }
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

export function fracToNumber(frac) {
  if (!frac) return null;
  return frac.n / frac.d;
}

export function formatNum(value, decimals = 2) {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || Math.abs(value) < 1e-10) return '0';
  const rounded = Number(value.toFixed(decimals));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return rounded < 0 ? `−${Math.abs(rounded)}` : String(rounded);
}

export function formatFrac(frac) {
  if (!frac) return 'undefined';
  if (frac.d === 1) return formatNum(frac.n, 0);
  return `${frac.n < 0 ? '−' : ''}${Math.abs(frac.n)}/${frac.d}`;
}

export function formatRatio(num, den = 1) {
  return formatFrac(makeFrac(num, den));
}

export function dist(p, q) {
  if (!p || !q) return 0;
  return cleanFloat(Math.hypot(q.x - p.x, q.y - p.y));
}

export function lerpPt(p, q, t) {
  if (!p || !q) return { x: 0, y: 0 };
  return {
    x: cleanFloat(p.x + (q.x - p.x) * t),
    y: cleanFloat(p.y + (q.y - p.y) * t),
  };
}

export function midpoint(p, q) {
  return lerpPt(p, q, 0.5);
}

export function rotatePt(pt, center, deg) {
  if (!pt || !center) return { x: 0, y: 0 };
  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const dx = pt.x - center.x;
  const dy = pt.y - center.y;
  return {
    x: cleanFloat(center.x + dx * cos - dy * sin),
    y: cleanFloat(center.y + dx * sin + dy * cos),
  };
}

export function triangleArea2D(A, B, C) {
  if (!A || !B || !C) return 0;
  const cross = (B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y);
  return cleanFloat(0.5 * Math.abs(cross));
}

export function angleDegAt(vertex, p1, p2) {
  if (!vertex || !p1 || !p2) return 0;
  const v1x = p1.x - vertex.x;
  const v1y = p1.y - vertex.y;
  const v2x = p2.x - vertex.x;
  const v2y = p2.y - vertex.y;
  const len1 = Math.hypot(v1x, v1y);
  const len2 = Math.hypot(v2x, v2y);
  if (len1 < 1e-12 || len2 < 1e-12) return 0;
  const cosVal = Math.min(1, Math.max(-1, (v1x * v2x + v1y * v2y) / (len1 * len2)));
  return cleanFloat((Math.acos(cosVal) * 180) / Math.PI);
}

export function isTriangleValid(a, b, c) {
  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c)) return false;
  if (a <= 0 || b <= 0 || c <= 0) return false;
  return a + b > c + 1e-9 && b + c > a + 1e-9 && c + a > b + 1e-9;
}

export function solveSSS(a, b, c, origin = { x: 0, y: 0 }, baseAngleDeg = 0) {
  if (!isTriangleValid(a, b, c) || !origin || !Number.isFinite(baseAngleDeg)) {
    return { valid: false, A: null, B: null, C: null, angles: null };
  }
  const cosA = Math.min(1, Math.max(-1, (b * b + c * c - a * a) / (2 * b * c)));
  const radA = Math.acos(cosA);
  const sinA = Math.sin(radA);
  const cosB = Math.min(1, Math.max(-1, (a * a + c * c - b * b) / (2 * a * c)));
  const degA = cleanFloat((radA * 180) / Math.PI);
  const degB = cleanFloat((Math.acos(cosB) * 180) / Math.PI);
  const degC = cleanFloat(180 - degA - degB);

  const baseRad = (baseAngleDeg * Math.PI) / 180;
  const ux = Math.cos(baseRad);
  const uy = -Math.sin(baseRad);
  const nx = -Math.sin(baseRad);
  const ny = -Math.cos(baseRad);

  const A = { x: cleanFloat(origin.x), y: cleanFloat(origin.y) };
  const B = { x: cleanFloat(origin.x + c * ux), y: cleanFloat(origin.y + c * uy) };
  const C = {
    x: cleanFloat(origin.x + b * cosA * ux + b * sinA * nx),
    y: cleanFloat(origin.y + b * cosA * uy + b * sinA * ny),
  };

  return {
    valid: true,
    A,
    B,
    C,
    angles: { A: degA, B: degB, C: degC },
  };
}

export function solveSAS(side1, angleDeg, side2, origin = { x: 0, y: 0 }) {
  if (
    !Number.isFinite(side1)
    || !Number.isFinite(side2)
    || !Number.isFinite(angleDeg)
    || !origin
    || side1 <= 0
    || side2 <= 0
    || angleDeg <= 0
    || angleDeg >= 180
  ) {
    return { valid: false, A: null, B: null, C: null, thirdSide: null, angles: null };
  }
  const radA = (angleDeg * Math.PI) / 180;
  const thirdSq = side1 * side1 + side2 * side2 - 2 * side1 * side2 * Math.cos(radA);
  const thirdSide = Math.sqrt(Math.max(0, thirdSq));
  if (thirdSide <= 1e-9) {
    return { valid: false, A: null, B: null, C: null, thirdSide: null, angles: null };
  }

  const cosB = Math.min(1, Math.max(-1, (side1 * side1 + thirdSide * thirdSide - side2 * side2) / (2 * side1 * thirdSide)));
  const degA = cleanFloat(angleDeg);
  const degB = cleanFloat((Math.acos(cosB) * 180) / Math.PI);
  const degC = cleanFloat(180 - degA - degB);

  const A = { x: cleanFloat(origin.x), y: cleanFloat(origin.y) };
  const B = { x: cleanFloat(origin.x + side1), y: cleanFloat(origin.y) };
  const C = {
    x: cleanFloat(origin.x + side2 * Math.cos(radA)),
    y: cleanFloat(origin.y - side2 * Math.sin(radA)),
  };

  return {
    valid: true,
    A,
    B,
    C,
    thirdSide: cleanFloat(thirdSide),
    angles: { A: degA, B: degB, C: degC },
  };
}

export function solveAAS(baseLen, degA, degB, origin = { x: 0, y: 0 }) {
  if (
    !Number.isFinite(baseLen)
    || !Number.isFinite(degA)
    || !Number.isFinite(degB)
    || !origin
    || baseLen <= 0
    || degA <= 0
    || degB <= 0
    || degA + degB <= 0
    || degA + degB >= 180
  ) {
    return { valid: false, A: null, B: null, C: null, sides: null, degC: null };
  }

  const degC = cleanFloat(180 - degA - degB);
  const radA = (degA * Math.PI) / 180;
  const radB = (degB * Math.PI) / 180;
  const radC = (degC * Math.PI) / 180;
  const sinC = Math.sin(radC);

  const a = (baseLen * Math.sin(radA)) / sinC;
  const b = (baseLen * Math.sin(radB)) / sinC;
  const c = baseLen;

  const A = { x: cleanFloat(origin.x), y: cleanFloat(origin.y) };
  const B = { x: cleanFloat(origin.x + baseLen), y: cleanFloat(origin.y) };
  const C = {
    x: cleanFloat(origin.x + b * Math.cos(radA)),
    y: cleanFloat(origin.y - b * Math.sin(radA)),
  };

  return {
    valid: true,
    A,
    B,
    C,
    sides: {
      a: cleanFloat(a),
      b: cleanFloat(b),
      c: cleanFloat(c),
      AB: cleanFloat(c),
      BC: cleanFloat(a),
      CA: cleanFloat(b),
    },
    degC,
  };
}

export function altitudeFoot(P, A, B) {
  if (!P || !A || !B) return { x: 0, y: 0 };
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-12) return { x: cleanFloat(A.x), y: cleanFloat(A.y) };
  const t = ((P.x - A.x) * dx + (P.y - A.y) * dy) / lenSq;
  return {
    x: cleanFloat(A.x + t * dx),
    y: cleanFloat(A.y + t * dy),
  };
}

export function angleBisectorFoot(C, A, B) {
  if (!C || !A || !B) return { x: 0, y: 0 };
  const lenBC = Math.hypot(B.x - C.x, B.y - C.y);
  const lenAC = Math.hypot(A.x - C.x, A.y - C.y);
  const sum = lenAC + lenBC;
  if (sum < 1e-12) return lerpPt(A, B, 0.5);
  return lerpPt(A, B, lenAC / sum);
}

export function lineIntersect(p1, p2, p3, p4) {
  if (!p1 || !p2 || !p3 || !p4) return null;
  const dx1 = p2.x - p1.x;
  const dy1 = p2.y - p1.y;
  const dx2 = p4.x - p3.x;
  const dy2 = p4.y - p3.y;
  const denom = dx1 * dy2 - dy1 * dx2;
  if (Math.abs(denom) < 1e-9) return null;
  const t = ((p3.x - p1.x) * dy2 - (p3.y - p1.y) * dx2) / denom;
  return {
    x: cleanFloat(p1.x + t * dx1),
    y: cleanFloat(p1.y + t * dy1),
  };
}

export function lampShadow(H, h, v, t) {
  if (
    !Number.isFinite(H)
    || !Number.isFinite(h)
    || !Number.isFinite(v)
    || !Number.isFinite(t)
    || h <= 0
    || H <= h
    || v < 0
    || t < 0
  ) {
    return { valid: false, L: null, s: null, tipX: null, sFrac: null };
  }
  const L = cleanFloat(v * t);
  const s = cleanFloat((h * L) / (H - h));
  const tipX = cleanFloat(L + s);
  const sFrac = makeFrac(h * L, H - h);
  return { valid: true, L, s, tipX, sFrac };
}

export function towerHeight(hPole, sPole, sTower) {
  if (
    !Number.isFinite(hPole)
    || !Number.isFinite(sPole)
    || !Number.isFinite(sTower)
    || hPole <= 0
    || sPole <= 0
    || sTower <= 0
  ) {
    return { valid: false, H: null, scale: null, HFrac: null };
  }
  const H = cleanFloat((hPole * sTower) / sPole);
  const scale = cleanFloat(sTower / sPole);
  const HFrac = makeFrac(hPole * sTower, sPole);
  return { valid: true, H, scale, HFrac };
}
