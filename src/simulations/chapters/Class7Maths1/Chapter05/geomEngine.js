// Pure 2D vector geometry helpers for Class 7 Maths Part 1 — Chapter 5: Parallel and Intersecting Lines

export const EPS = 1e-6;

export const degToRad = (deg) => (deg * Math.PI) / 180;
export const radToDeg = (rad) => (rad * 180) / Math.PI;

export function polarPt(cx, cy, r, deg) {
  const rad = degToRad(deg);
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export function dot(u, v) {
  return u.x * v.x + u.y * v.y;
}

export function cross(u, v) {
  return u.x * v.y - u.y * v.x;
}

export function normDeg(deg) {
  return ((deg % 360) + 360) % 360;
}

export function lineRelation(p1, d1, p2, d2) {
  const c = cross(d1, d2);
  if (Math.abs(c) < EPS) {
    const diff = { x: p2.x - p1.x, y: p2.y - p1.y };
    return Math.abs(cross(diff, d1)) < EPS ? 'coincident' : 'parallel';
  }
  return 'intersecting';
}

export function lineIntersect(p1, d1, p2, d2) {
  const c = cross(d1, d2);
  if (Math.abs(c) < EPS) return null;
  const diff = { x: p2.x - p1.x, y: p2.y - p1.y };
  const t = cross(diff, d2) / c;
  return { x: p1.x + t * d1.x, y: p1.y + t * d1.y };
}

export function isPerpendicularVec(u, v) {
  const lenU = Math.hypot(u.x, u.y);
  const lenV = Math.hypot(v.x, v.y);
  if (lenU < EPS || lenV < EPS) return false;
  return Math.abs(dot(u, v)) < EPS;
}

export function isParallelVec(u, v) {
  const lenU = Math.hypot(u.x, u.y);
  const lenV = Math.hypot(v.x, v.y);
  if (lenU < EPS || lenV < EPS) return false;
  return Math.abs(cross(u, v)) < EPS;
}

export function acuteAngleBetweenLines(d1, d2) {
  const deg = Math.abs(radToDeg(Math.atan2(cross(d1, d2), dot(d1, d2))));
  const mod180 = deg % 180;
  return mod180 > 90 ? 180 - mod180 : mod180;
}

export function perpDistanceToLine(pt, linePt, lineDir) {
  const len = Math.hypot(lineDir.x, lineDir.y);
  if (len < EPS) return 0;
  return Math.abs(cross({ x: pt.x - linePt.x, y: pt.y - linePt.y }, lineDir)) / len;
}

// Activity 2: n successive half-folds on a sheet of paper
export function foldTotalLines(n) {
  return 2 ** n + 1; // includes the 2 parallel outer edges
}

export function foldInteriorCreases(n) {
  return 2 ** n - 1;
}

export function describeArcPath(cx, cy, r, startDeg, endDeg) {
  const s = polarPt(cx, cy, r, startDeg);
  const e = polarPt(cx, cy, r, endDeg);
  const span = normDeg(endDeg - startDeg);
  const large = span > 180 ? 1 : 0;
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
}

export function describeSectorPath(cx, cy, r, startDeg, endDeg) {
  const s = polarPt(cx, cy, r, startDeg);
  const e = polarPt(cx, cy, r, endDeg);
  const span = normDeg(endDeg - startDeg);
  const large = span > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)} Z`;
}
