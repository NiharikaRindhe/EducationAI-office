// Exact Euclidean geometry engine for Class 7 Maths Part 2 — Chapter 6: Constructions and Tilings

export const EPS = 1e-6;

export function dist(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export function midpoint(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export function rotatePoint(p, origin, deg) {
  const rad = (deg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const dx = p.x - origin.x;
  const dy = p.y - origin.y;
  return { x: origin.x + dx * c - dy * s, y: origin.y + dx * s + dy * c };
}

// Intersections of circles (c1, r1) and (c2, r2)
export function circleIntersections(c1, r1, c2, r2) {
  const d = dist(c1, c2);
  if (d < EPS || d > r1 + r2 + EPS || d < Math.abs(r1 - r2) - EPS) return [];
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const h2 = Math.max(0, r1 * r1 - a * a);
  const h = Math.sqrt(h2);
  const mx = c1.x + (a * (c2.x - c1.x)) / d;
  const my = c1.y + (a * (c2.y - c1.y)) / d;
  const rx = (-(c2.y - c1.y) * h) / d;
  const ry = ((c2.x - c1.x) * h) / d;
  return [
    { x: mx + rx, y: my + ry },
    { x: mx - rx, y: my - ry },
  ];
}

export function angleDeg(a, vertex, b) {
  const v1x = a.x - vertex.x;
  const v1y = a.y - vertex.y;
  const v2x = b.x - vertex.x;
  const v2y = b.y - vertex.y;
  const m1 = Math.hypot(v1x, v1y);
  const m2 = Math.hypot(v2x, v2y);
  if (m1 < EPS || m2 < EPS) return 0;
  const cos = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (m1 * m2)));
  return (Math.acos(cos) * 180) / Math.PI;
}

export function regularPolygon(cx, cy, r, n, startDeg = -90) {
  return Array.from({ length: n }, (_, i) => {
    const rad = ((startDeg + (i * 360) / n) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  });
}

// Check if targetDeg is reachable by repeated binary halving of baseDeg: k * baseDeg / 2^n
export function isBinaryMultiple(targetDeg, baseDeg = 90, maxDepth = 8) {
  for (let n = 0; n <= maxDepth; n++) {
    const step = baseDeg / 2 ** n;
    const k = Math.round(targetDeg / step);
    if (Math.abs(k * step - targetDeg) < 1e-6) {
      return { ok: true, depth: n, k, step, expr: `${k} × ${baseDeg}° / 2^${n}` };
    }
  }
  const denom = 2 ** maxDepth;
  const step = baseDeg / denom;
  const lo = Math.floor(targetDeg / step) * step;
  return { ok: false, lo, hi: lo + step, depth: maxDepth };
}

export function regularInteriorAngle(n) {
  return ((n - 2) * 180) / n;
}

export function canRegularTessellate(n) {
  const ang = regularInteriorAngle(n);
  const count = 360 / ang;
  return { n, interior: ang, ok: Math.abs(count - Math.round(count)) < 1e-6, countAroundVertex: count };
}

// Bipartite colouring: (r+c)%2 === 0 -> 'W', === 1 -> 'B' (matches textbook p. 159: Fig 6.14 = 8W, 6B)
export function boardColorCounts(rows, cols, removed = []) {
  const rem = new Set(removed.map(([r, c]) => `${r},${c}`));
  let white = 0;
  let black = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (rem.has(`${r},${c}`)) continue;
      if ((r + c) % 2 === 0) white++;
      else black++;
    }
  }
  return { white, black, total: white + black, tileableByParity: white === black };
}
