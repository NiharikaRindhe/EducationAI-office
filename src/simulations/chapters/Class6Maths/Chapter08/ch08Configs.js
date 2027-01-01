export const CH08_SIMS = [
  {
    id: 'CH08-S01',
    moduleId: 'CH08-L01',
    title: 'Circle Locus & Compass Length Transfer',
    topic: 'Section 8.1 · Compass Radius',
    bookPage: 2,
  },
  {
    id: 'CH08-S02',
    moduleId: 'CH08-L02',
    title: 'Orientation-Invariant Square & Rectangle Lab',
    topic: 'Sections 8.2–8.3',
    bookPage: 8,
  },
  {
    id: 'CH08-S03',
    moduleId: 'CH08-L03',
    title: 'Opposite-Side Distance (XY) Optimization',
    topic: 'Section 8.4 · pp. 197–199',
    bookPage: 11,
  },
  {
    id: 'CH08-S04',
    moduleId: 'CH08-L04',
    title: 'Rectangle Diagonals & Circle–Line Construction',
    topic: 'Section 8.5 · pp. 203–211',
    bookPage: 17,
  },
  {
    id: 'CH08-S05',
    moduleId: 'CH08-L05',
    title: 'Equidistant Compass Arcs & Non-Square Rhombus',
    topic: 'Section 8.6 · pp. 211–216',
    bookPage: 26,
  },
];

export function quadAnalysis(pts) {
  if (!pts || pts.length !== 4) return null;
  const sides = [0, 1, 2, 3].map((i) => {
    const a = pts[i];
    const b = pts[(i + 1) % 4];
    return Math.hypot(b[0] - a[0], b[1] - a[1]);
  });

  const angles = [0, 1, 2, 3].map((i) => {
    const prev = pts[(i + 3) % 4];
    const curr = pts[i];
    const next = pts[(i + 1) % 4];
    const v1 = [prev[0] - curr[0], prev[1] - curr[1]];
    const v2 = [next[0] - curr[0], next[1] - curr[1]];
    const m1 = Math.hypot(v1[0], v1[1]);
    const m2 = Math.hypot(v2[0], v2[1]);
    if (m1 === 0 || m2 === 0) return 0;
    const cos = Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / (m1 * m2)));
    return (Math.acos(cos) * 180) / Math.PI;
  });

  const allRight = angles.every((ang) => Math.abs(ang - 90) < 0.1);
  const oppEqual =
    Math.abs(sides[0] - sides[2]) < 1e-6 && Math.abs(sides[1] - sides[3]) < 1e-6;
  const allEqual = sides.every((s) => s > 0 && Math.abs(s - sides[0]) < 1e-6);

  return {
    sides,
    angles,
    allRight,
    oppEqual,
    allEqual,
    isSquare: allRight && allEqual,
    isRectangle: allRight && oppEqual && !allEqual,
  };
}

export function circleLineY(dx, radius) {
  if (radius < dx) return null;
  if (radius === dx) return 0;
  return Math.sqrt(radius * radius - dx * dx);
}

export function equidistantIntersectionHeight(baseHalf, r) {
  if (r < baseHalf) return null;
  if (r === baseHalf) return 0;
  return Math.sqrt(r * r - baseHalf * baseHalf);
}
