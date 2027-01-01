export const CH09_SIMS = [
  {
    id: 'CH09-S01',
    moduleId: 'CH09-L01',
    title: 'Fold-Overlap Axis & Vertex-Mapping Tester',
    topic: 'Section 9.1 · Fold & Overlap',
    bookPage: 3,
  },
  {
    id: 'CH09-S02',
    moduleId: 'CH09-L01',
    title: 'Mirror Grid & Fold-Punch Unfolding Lab',
    topic: 'Sections 9.1–9.2 · Mirrors & Punches',
    bookPage: 7,
  },
  {
    id: 'CH09-S03',
    moduleId: 'CH09-L02',
    title: 'Parametric Radial-Arm Rotation Engine',
    topic: 'Section 9.2 · Rotational Angles',
    bookPage: 16,
  },
  {
    id: 'CH09-S04',
    moduleId: 'CH09-L02',
    title: 'Symmetry Classification & 12-Sector Colouring',
    topic: 'Section 9.2 · p. 238',
    bookPage: 22,
  },
  {
    id: 'CH09-S05',
    moduleId: 'CH09-L03',
    title: '6×6 Point-Symmetric Winning Strategy Game',
    topic: 'Section 9.2 Activity · p. 241',
    bookPage: 25,
  },
];

export function reflectPointAcrossLine([px, py], [x1, y1], [x2, y2]) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return [px, py];
  const t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  return [2 * projX - px, 2 * projY - py];
}

export function gcdInt(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function formatAngleFraction(k, n) {
  const num = 360 * k;
  const g = gcdInt(num, n);
  const rn = num / g;
  const rd = n / g;
  if (rd === 1) return `${rn}°`;
  const whole = Math.floor(rn / rd);
  const rem = rn % rd;
  return `${whole} ${rem}/${rd}°`;
}

/**
 * Rotational order of a cyclic sector colouring.
 * When every sector shares the same colour, returns Infinity to match S04's
 * Solid (∞) wheel (where internal dividers are hidden so the wheel is a solid
 * circle of infinite rotational symmetry). Otherwise returns a divisor of total.
 */
export function sectorRotationalOrder(sectors) {
  const total = sectors.length;
  const allEqual = sectors.every((c) => c === sectors[0]);
  if (allEqual) return Infinity;
  let count = 0;
  for (let shift = 1; shift <= total; shift += 1) {
    let match = true;
    for (let i = 0; i < total; i += 1) {
      if (sectors[i] !== sectors[(i + shift) % total]) {
        match = false;
        break;
      }
    }
    if (match) count += 1;
  }
  return count;
}
