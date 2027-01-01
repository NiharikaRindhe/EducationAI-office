export const CH11_SIMS = [
  {
    id: 'CH11-S01',
    title: 'Quilt Lace Border Wrapper',
    topic: 'pp. 142, 151 · Perimeter, Two-Colour Lace & Equal Sides',
    bookPage: 1,
  },
  {
    id: 'CH11-S02',
    title: 'Gap-Free Tiling & Fast Quilt Counter',
    topic: 'pp. 143–145, 150–151 · Area, Units & 6×4 Array',
    bookPage: 2,
  },
  {
    id: 'CH11-S03',
    title: 'Palm & Leaf Area Estimator',
    topic: 'pp. 146, 152 · Full/Partial Bounds & 5 Grid Shapes',
    bookPage: 5,
  },
  {
    id: 'CH11-S04',
    title: 'Trisha’s Myth-Buster (Area vs Perimeter)',
    topic: 'pp. 147–150 · Same Area, Same Fence & Counterexamples',
    bookPage: 6,
  },
  {
    id: 'CH11-S05',
    title: 'Real-Life Field, Classroom & Cut-Up Shapes',
    topic: 'pp. 151, 153 · Room, 42×34 Field, 64÷16 & L/T Cuts',
    bookPage: 10,
  },
  {
    id: 'CH11-S06',
    title: 'Race-to-24 Tile Game & Hidden-Edge Glow',
    topic: 'p. 154 · P = 4n − 2e & 2-Player Die Game',
    bookPage: 13,
  },
];

export function fmtIN(n) {
  return Math.trunc(Number(n) || 0).toLocaleString('en-IN');
}

// Shared grid unit-tile geometry helper (computes exact area, perimeter, shared interior edges)
// Key format: "r,c"
export function computeTileStats(cellKeys) {
  const set = new Set(cellKeys);
  const n = set.size;
  let sharedEdges = 0;
  let exposedEdges = 0;
  const exposedList = [];
  const sharedList = [];

  for (const key of set) {
    const [r, c] = key.split(',').map(Number);
    // top
    if (set.has(`${r - 1},${c}`)) {
      sharedEdges += 1;
      sharedList.push({ x1: c, y1: r, x2: c + 1, y2: r });
    } else {
      exposedEdges += 1;
      exposedList.push({ x1: c, y1: r, x2: c + 1, y2: r });
    }
    // bottom
    if (set.has(`${r + 1},${c}`)) {
      sharedEdges += 1;
    } else {
      exposedEdges += 1;
      exposedList.push({ x1: c, y1: r + 1, x2: c + 1, y2: r + 1 });
    }
    // left
    if (set.has(`${r},${c - 1}`)) {
      sharedEdges += 1;
      sharedList.push({ x1: c, y1: r, x2: c, y2: r + 1 });
    } else {
      exposedEdges += 1;
      exposedList.push({ x1: c, y1: r, x2: c, y2: r + 1 });
    }
    // right
    if (set.has(`${r},${c + 1}`)) {
      sharedEdges += 1;
    } else {
      exposedEdges += 1;
      exposedList.push({ x1: c + 1, y1: r, x2: c + 1, y2: r + 1 });
    }
  }
  const e = sharedEdges / 2;
  return { n, e, perimeter: exposedEdges, exposedList, sharedList };
}

// CH11-S03: Verified 5 orange grid rectangles from NCERT p. 152 (PDF p. 11)
export const P152_FIGURES = [
  { id: 'a', label: '(a) 6 × 6', w: 6, h: 6, area: 36, perim: 24 },
  { id: 'b', label: '(b) 4 × 7', w: 4, h: 7, area: 28, perim: 22 },
  { id: 'c', label: '(c) 12 × 4', w: 12, h: 4, area: 48, perim: 32 },
  { id: 'd', label: '(d) 3 × 4', w: 3, h: 4, area: 12, perim: 14 },
  { id: 'e', label: '(e) 6 × 5', w: 6, h: 5, area: 30, perim: 22 },
];

// CH11-S05: Everyday measurement presets (illustrative consistent scale, p. 153)
export const EVERYDAY_ITEMS = [
  { id: 'notebook', name: 'Notebook Cover', l: 24, b: 18, unit: 'cm', note: 'Illustrative school notebook size' },
  { id: 'newspaper', name: 'Newspaper Page', l: 55, b: 35, unit: 'cm', note: 'Illustrative folded newspaper size' },
  { id: 'blackboard', name: 'Blackboard', l: 240, b: 120, unit: 'cm', note: 'Illustrative classroom board size' },
  { id: 'ludo', name: 'Ludo Board', l: 36, b: 36, unit: 'cm', note: 'Illustrative square board size' },
];
