// Pure Euclidean geometry helpers for Class 7 Maths Part 1 — Chapter 7: A Tale of Three Intersecting Lines

export const EPS = 1e-6;
export const degToRad = (d) => (d * Math.PI) / 180;
export const radToDeg = (r) => (r * 180) / Math.PI;

export function polarPt(cx, cy, r, deg) {
  const rad = degToRad(deg);
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export function isValidTriangleSides(a, b, c) {
  if (a <= 0 || b <= 0 || c <= 0) return false;
  const s = [a, b, c].sort((x, y) => x - y);
  return s[0] + s[1] > s[2] + EPS;
}

export function isDegenerateTriangleSides(a, b, c) {
  if (a <= 0 || b <= 0 || c <= 0) return false;
  const s = [a, b, c].sort((x, y) => x - y);
  return Math.abs(s[0] + s[1] - s[2]) <= EPS;
}

// Base AB of length d along x-axis: A=(0,0), B=(d,0), circle(A,r) and circle(B,s)
export function circleIntersect(d, r, s) {
  if (d <= 0 || r <= 0 || s <= 0) return { status: 'invalid' };
  if (r + s < d - EPS) return { status: 'separate', gap: d - (r + s) };
  if (Math.abs(r - s) > d + EPS) return { status: 'contained', gap: Math.abs(r - s) - d };
  const x = (d * d + r * r - s * s) / (2 * d);
  const disc = r * r - x * x;
  if (Math.abs(disc) <= EPS) return { status: 'tangent', x, y: 0 };
  if (disc < 0) return { status: 'separate', gap: 0 };
  return { status: 'two', x, y: Math.sqrt(disc) };
}

export function triangleAnglesFromSides(a, b, c) {
  if (!isValidTriangleSides(a, b, c)) return null;
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  const A = radToDeg(Math.acos(clamp((b * b + c * c - a * a) / (2 * b * c))));
  const B = radToDeg(Math.acos(clamp((a * a + c * c - b * b) / (2 * a * c))));
  const C = 180 - A - B;
  return { A, B, C };
}

export function sasTriangle(b, c, angADeg) {
  if (b <= 0 || c <= 0 || angADeg <= 0 || angADeg >= 180) return { valid: false };
  const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(degToRad(angADeg)));
  return { valid: true, a, Cx: b * Math.cos(degToRad(angADeg)), Cy: b * Math.sin(degToRad(angADeg)) };
}

export function asaCheck(angADeg, angBDeg) {
  if (angADeg <= 0 || angBDeg <= 0) return { valid: false, reason: 'Angles must be positive' };
  const sum = angADeg + angBDeg;
  if (Math.abs(sum - 180) <= EPS) return { valid: false, reason: 'Sum = 180° ⇒ parallel rays (never meet!)' };
  if (sum > 180) return { valid: false, reason: `Sum = ${sum}° > 180° ⇒ rays diverge!` };
  return { valid: true, C: 180 - sum };
}

export function altitudeFoot(P, U, V) {
  const vx = V.x - U.x;
  const vy = V.y - U.y;
  const len2 = vx * vx + vy * vy;
  if (len2 < EPS) return { foot: U, t: 0, outside: false };
  const t = ((P.x - U.x) * vx + (P.y - U.y) * vy) / len2;
  return {
    foot: { x: U.x + t * vx, y: U.y + t * vy },
    t,
    outside: t < -EPS || t > 1 + EPS,
  };
}

export function classifySides(a, b, c) {
  const eqAB = Math.abs(a - b) < 1e-3;
  const eqBC = Math.abs(b - c) < 1e-3;
  const eqCA = Math.abs(c - a) < 1e-3;
  if (eqAB && eqBC) return 'Equilateral';
  if (eqAB || eqBC || eqCA) return 'Isosceles';
  return 'Scalene';
}

export function classifyAngles(A, B, C) {
  const max = Math.max(A, B, C);
  if (Math.abs(max - 90) < 0.05) return 'Right-angled';
  if (max > 90) return 'Obtuse-angled';
  return 'Acute-angled';
}

export function thirdSideRange(a, b) {
  return { min: Math.abs(a - b), max: a + b };
}

export function boxSurfacePaths(l, w, h) {
  const p1 = { name: '(l + w, h)', len: Math.hypot(l + w, h) };
  const p2 = { name: '(l + h, w)', len: Math.hypot(l + h, w) };
  const p3 = { name: '(w + h, l)', len: Math.hypot(w + h, l) };
  const list = [p1, p2, p3];
  const minLen = Math.min(...list.map((p) => p.len));
  return list.map((p) => ({ ...p, shortest: Math.abs(p.len - minLen) < EPS }));
}
