export const CH05_SIMS = [
  {
    id: 'CH05-S01',
    title: 'Silly-Unit Checker & Metric Step Ladder',
    topic: 'pp. 57–58, 62–64 · Units & Conversions',
    bookPage: 1,
  },
  {
    id: 'CH05-S02',
    title: 'MM Magnifier & Ruler Practice',
    topic: 'pp. 61–62 · Centimetres & Millimetres',
    bookPage: 5,
  },
  {
    id: 'CH05-S03',
    title: 'Build a Kilometre & Race Track',
    topic: 'pp. 59–61 · 1 km, Race & Train',
    bookPage: 3,
  },
  {
    id: 'CH05-S04',
    title: 'Ribbon & Route Tape Lab (+ / −)',
    topic: 'pp. 64–66 · Adding & Subtracting Lengths',
    bookPage: 8,
  },
  {
    id: 'CH05-S05',
    title: 'Cloth Shop, Thread & Road Sharing',
    topic: 'pp. 66–67 · Multiply, Rate & Divide',
    bookPage: 10,
  },
  {
    id: 'CH05-S06',
    title: 'Height Estimator, Feet-Inches & Sign Grid',
    topic: 'pp. 68–69 · Estimates, ft/in & Puzzle',
    bookPage: 12,
  },
];

export function fmtIN(n) {
  return Math.trunc(Number(n) || 0).toLocaleString('en-IN');
}

export function fmtMixedLength(totalSmall, factor, bigUnit, smallUnit) {
  const safe = Math.max(0, Math.trunc(totalSmall));
  const big = Math.floor(safe / factor);
  const rem = safe % factor;
  if (big === 0) return `${rem} ${smallUnit}`;
  if (rem === 0) return `${fmtIN(big)} ${bigUnit}`;
  return `${fmtIN(big)} ${bigUnit} ${rem} ${smallUnit}`;
}

// CH05-S01: Silly Unit Checker (p. 57)
export const SILLY_UNIT_ITEMS = [
  {
    id: 'phone',
    name: 'Mobile Phone',
    good: { value: 13, unit: 'cm', label: '13 cm' },
    silly: { value: 13, unit: 'm', label: '13 m' },
    goodNote: 'Just right! A textbook phone example is about 13 cm (fits in your hand).',
    sillyNote: 'Oops! A 13 m phone would be taller than a 3-storey building!',
  },
  {
    id: 'hanky',
    name: 'Handkerchief',
    good: { value: 40, unit: 'cm', label: '40 cm' },
    silly: { value: 40, unit: 'm', label: '40 m' },
    goodNote: 'Right! About 40 cm fits nicely inside a school pocket.',
    sillyNote: 'Oops! A 40 m handkerchief could wrap around a whole playground!',
  },
  {
    id: 'well',
    name: 'Deep Well',
    good: { value: 50, unit: 'm', label: '50 m' },
    silly: { value: 50, unit: 'cm', label: '50 cm' },
    goodNote: 'Right! A deep village well goes many metres underground (50 m example).',
    sillyNote: 'Oops! A 50 cm well would barely reach your knees — more like a bucket!',
  },
];

// CH05-S01: Mixed Unit Trays (pp. 63–64)
export const MIXED_TRAY_PRESETS = [
  { id: 't1', total: 89, factor: 10, big: 'cm', small: 'mm', label: '89 mm' },
  { id: 't2', total: 5792, factor: 100, big: 'm', small: 'cm', label: '5,792 cm' },
  { id: 't3', total: 6870, factor: 1000, big: 'km', small: 'm', label: '6,870 m' },
  { id: 't4', total: 204, factor: 100, big: 'm', small: 'cm', label: '204 cm' },
  { id: 't5', total: 540, factor: 100, big: 'm', small: 'cm', label: '540 cm' },
];

// CH05-S02: 4-Day Sprout Growth (p. 62 — simulated classroom data)
export const SPROUT_DAYS = [
  { day: 1, mm: 8, straight: true, note: 'Day 1: Tiny straight shoot peeks out.' },
  { day: 2, mm: 15, straight: false, note: 'Day 2: Slightly curved — unroll the yarn to measure!' },
  { day: 3, mm: 23, straight: false, note: 'Day 3: Curving higher — thread follows every bend.' },
  { day: 4, mm: 32, straight: false, note: 'Day 4: Tall bendy sprout — real path is 32 mm!' },
];

// CH05-S03: Vivek Express exact stations (NCERT p. 60)
export const VIVEK_STATIONS = [
  { id: 'dib', no: 1, name: 'Dibrugarh', km: 0 },
  { id: 'dim', no: 9, name: 'Dimapur', km: 306 },
  { id: 'guw', no: 14, name: 'Guwahati', km: 556 },
  { id: 'jal', no: 22, name: 'Jalpaiguri Road', km: 983 },
  { id: 'bhu', no: 34, name: 'Bhubaneswar', km: 2007 },
  { id: 'vis', no: 40, name: 'Visakhapatnam', km: 2450 },
  { id: 'vij', no: 45, name: 'Vijayawada JN', km: 2800 },
  { id: 'coi', no: 55, name: 'Coimbatore JN', km: 3675 },
  { id: 'kan', no: 65, name: 'Kanniyakumari', km: 4187 },
];

// CH05-S04: Ribbon & Route Tape Lab stories (pp. 64–66)
export const TAPE_STORIES = [
  {
    id: 'walk',
    label: 'Walk (+)',
    op: '+',
    bigUnit: 'km',
    smallUnit: 'm',
    factor: 1000,
    aBig: 3,
    aSmall: 450,
    bBig: 4,
    bSmall: 650,
    story: 'Morning walk + Evening walk (Saji, p. 64)',
  },
  {
    id: 'cable',
    label: 'Cable (−)',
    op: '-',
    bigUnit: 'm',
    smallUnit: 'cm',
    factor: 100,
    aBig: 63,
    aSmall: 0,
    bBig: 16,
    bSmall: 75,
    story: 'Total cable reel − Used cable (p. 65)',
  },
  {
    id: 'ribbon',
    label: 'Ribbon (+)',
    op: '+',
    bigUnit: 'm',
    smallUnit: 'cm',
    factor: 100,
    aBig: 3,
    aSmall: 75,
    bBig: 2,
    bSmall: 25,
    story: 'Two ribbon rolls taped together (p. 66)',
  },
  {
    id: 'waterfall',
    label: 'Waterfall (−)',
    op: '-',
    bigUnit: 'km',
    smallUnit: 'm',
    factor: 1000,
    aBig: 48,
    aSmall: 700,
    bBig: 17,
    bSmall: 900,
    story: 'Bhopal to Sanchi − Distance to waterfall (p. 66)',
  },
  {
    id: 'gondola',
    label: 'Gondola (+)',
    op: '+',
    bigUnit: 'km',
    smallUnit: 'm',
    factor: 1000,
    aBig: 2,
    aSmall: 300,
    bBig: 2,
    bSmall: 650,
    story: 'Two slanted cable-car route legs (not height!)',
  },
  {
    id: 'diff_mm',
    label: '201 mm vs 20 cm',
    op: '-',
    bigUnit: 'cm',
    smallUnit: 'mm',
    factor: 10,
    aBig: 0,
    aSmall: 201,
    bBig: 20,
    bSmall: 0,
    story: 'Match units first: 20 cm = 200 mm!',
  },
  {
    id: 'diff_km',
    label: '6 km vs 5,678 m',
    op: '-',
    bigUnit: 'km',
    smallUnit: 'm',
    factor: 1000,
    aBig: 6,
    aSmall: 0,
    bBig: 0,
    bSmall: 5678,
    story: 'Match units first: 6 km = 6,000 m!',
  },
];

// CH05-S06: Fictional student heights (p. 69)
export const KID_HEIGHTS = [
  { id: 'k1', name: 'Asha', ft: 4, inch: 8, color: '#0f766e' },   // 56 in
  { id: 'k2', name: 'Kabir', ft: 4, inch: 2, color: '#d97706' },  // 50 in
  { id: 'k3', name: 'Meera', ft: 5, inch: 0, color: '#7c3aed' },  // 60 in
];

// CH05-S06: Solvable 4×4 Operation Sign Latin Square (inspired by p. 69)
// Fixed clues never conflict; each row & col contains +, −, ×, ÷ once!
export const SIGN_GRID_CLUES = [
  ['÷', null, null, '+'],
  [null, null, '×', null],
  [null, '+', null, null],
  [null, '−', null, null],
];

export const SIGN_GRID_SOLUTION = [
  ['÷', '×', '−', '+'],
  ['+', '÷', '×', '−'],
  ['−', '+', '÷', '×'],
  ['×', '−', '+', '÷'],
];
