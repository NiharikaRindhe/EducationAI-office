// Pure geometric kernel for Class 7 Maths Part 2 — Chapter 1: Geometric Twins
// Keeps unrounded coordinates and exact analytical intersections decoupled from SVG rendering.

export const EPS = 1e-6;

export function dist(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

export function radToDeg(rad) {
  return (rad * 180) / Math.PI;
}

// Circle-circle intersection: returns 0, 1, or 2 points
export function circleCircleIntersections(c0, r0, c1, r1) {
  const d = dist(c0, c1);
  if (d < EPS || d > r0 + r1 + EPS || d < Math.abs(r0 - r1) - EPS) return [];
  const a = (r0 * r0 - r1 * r1 + d * d) / (2 * d);
  const hSq = Math.max(0, r0 * r0 - a * a);
  const h = Math.sqrt(hSq);
  const ux = (c1.x - c0.x) / d;
  const uy = (c1.y - c0.y) / d;
  const mx = c0.x + a * ux;
  const my = c0.y + a * uy;
  if (h < EPS) return [{ x: mx, y: my }];
  return [
    { x: mx - h * uy, y: my + h * ux },
    { x: mx + h * uy, y: my - h * ux },
  ];
}

// Circle centered at Q with radius r intersecting ray starting at P at angleDeg (counterclockwise from +x)
export function circleRayIntersections(P, angleDeg, Q, r) {
  const rad = degToRad(angleDeg);
  const dx = Math.cos(rad);
  const dy = -Math.sin(rad); // SVG y-down, so CCW angle up means -sin
  const fx = P.x - Q.x;
  const fy = P.y - Q.y;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - r * r;
  const disc = b * b - 4 * c;
  if (disc < -1e-4) return [];
  const pts = [];
  if (Math.abs(disc) <= 1e-4) {
    const t = -b / 2;
    if (t >= 0) pts.push({ x: P.x + t * dx, y: P.y + t * dy, t });
  } else {
    const s = Math.sqrt(Math.max(0, disc));
    const t1 = (-b - s) / 2;
    const t2 = (-b + s) / 2;
    if (t1 >= 0) pts.push({ x: P.x + t1 * dx, y: P.y + t1 * dy, t: t1 });
    if (t2 >= 0) pts.push({ x: P.x + t2 * dx, y: P.y + t2 * dy, t: t2 });
  }
  return pts;
}

// Triangle inequality check
export function isValidTriangle(a, b, c) {
  return a > EPS && b > EPS && c > EPS && a + b > c + EPS && a + c > b + EPS && b + c > a + EPS;
}

// Canonical polyomino key under all 8 symmetries of D4 (rotations + reflections)
export function canonicalPolyomino(cells) {
  const syms = [];
  for (const fx of [1, -1]) {
    for (let rot = 0; rot < 4; rot++) {
      let c = cells.map(([r, col]) => {
        let x = col * fx;
        let y = r;
        for (let k = 0; k < rot; k++) {
          const nx = -y;
          const ny = x;
          x = nx;
          y = ny;
        }
        return [y, x];
      });
      const minR = Math.min(...c.map((p) => p[0]));
      const minC = Math.min(...c.map((p) => p[1]));
      c = c
        .map(([r, col]) => [r - minR, col - minC])
        .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      syms.push(JSON.stringify(c));
    }
  }
  return syms.sort()[0];
}

// Check if a 5x5 grid minus center (2,2) holds 6 congruent 4-cell regions
export function checkPuzzleRegions(regions) {
  // regions: 2D 5x5 array of 0..5 (or -1 unassigned, 9 center green)
  const counts = {};
  const cellsById = {};
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if (r === 2 && c === 2) continue;
      const id = regions[r][c];
      if (id < 0 || id > 5) return { complete: false, congruent: false, message: 'Assign all 24 white squares into 6 regions.' };
      counts[id] = (counts[id] || 0) + 1;
      if (!cellsById[id]) cellsById[id] = [];
      cellsById[id].push([r, c]);
    }
  }
  const ids = Object.keys(cellsById);
  if (ids.length !== 6 || ids.some((id) => counts[id] !== 4)) {
    return { complete: true, congruent: false, message: 'Each of the 6 regions must have exactly 4 connected squares.' };
  }
  const shapes = ids.map((id) => canonicalPolyomino(cellsById[id]));
  const allMatch = shapes.every((s) => s === shapes[0]);
  return {
    complete: true,
    congruent: allMatch,
    message: allMatch
      ? 'Exact match! All 6 regions are congruent under rotation/flip!'
      : 'Sizes are 4 each, but shapes do not all match under rotation/flip.',
  };
}

// Verified L-tetromino solution for p.23 Expression Engineer (5x5 minus center 2,2)
export const VERIFIED_L_SOLUTION = [
  [0, 1, 1, 1, 2],
  [0, 1, 2, 2, 2],
  [0, 0, 9, 3, 3],
  [4, 4, 4, 5, 3],
  [4, 5, 5, 5, 3],
];
