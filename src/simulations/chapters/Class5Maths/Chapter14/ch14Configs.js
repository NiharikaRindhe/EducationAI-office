export const CH14_SIMS = [
  {
    id: 'CH14-S01',
    title: 'Compass & Relative Directions',
    topic: 'p. 171 · Sunrise, Turns & Chick Grid',
    bookPage: 1,
  },
  {
    id: 'CH14-S02',
    title: 'Reference Map & Key Builder',
    topic: 'pp. 172–173, 176 · Camp, Room & School Map',
    bookPage: 2,
  },
  {
    id: 'CH14-S03',
    title: 'Street & Metro Route Graph',
    topic: 'pp. 173–176 · Bus Route & Delhi Metro',
    bookPage: 4,
  },
  {
    id: 'CH14-S04',
    title: 'Directed Ant Grid',
    topic: 'p. 177 · Arrows, 1 cm Steps & Shortest Path',
    bookPage: 7,
  },
  {
    id: 'CH14-S05',
    title: 'Zoo Coordinates (x, y)',
    topic: 'p. 178 · Intersections, Animals & Plot Dots',
    bookPage: 8,
  },
];

// CH14-S01: Headings clockwise from North
export const HEADINGS = ['N', 'E', 'S', 'W'];
export const HEADING_NAMES = { N: 'North', E: 'East', S: 'South', W: 'West' };

// CH14-S02: Verified camp tents from NCERT p. 172
export const CAMP_TENTS = [
  { id: 't_west', x: 78, y: 120, color: 'blue', clue: 'West of road' },
  { id: 't_lake', x: 256, y: 162, color: 'green', clue: 'Closest to lake' },
  { id: 't_north', x: 236, y: 78, color: 'purple', clue: 'North of green tent' },
  { id: 't_south', x: 214, y: 248, color: 'yellow', clue: 'South of lake' },
];

export const TENT_CLUES = [
  { id: 'blue', label: 'West of road → Blue', target: 't_west', color: 'blue' },
  { id: 'green', label: 'Closest to lake → Green', target: 't_lake', color: 'green' },
  { id: 'purple', label: 'North of green → Purple', target: 't_north', color: 'purple' },
  { id: 'yellow', label: 'South of lake → Yellow', target: 't_south', color: 'yellow' },
];

// CH14-S02: Verified room objects relative to girl (p. 172)
export const ROOM_ITEMS = [
  { id: 'window', label: 'Window', x: 290, y: 74, dirFromCenter: 'N' },
  { id: 'cupboard', label: 'Cupboard', x: 112, y: 145, dirFromCenter: 'W' },
  { id: 'bed', label: 'Bed', x: 425, y: 190, dirFromCenter: 'E' },
  { id: 'table', label: 'Bedside Table', x: 432, y: 258, dirFromCenter: 'SE' },
];

// CH14-S03: Verified Delhi Metro subgraph from NCERT p. 175 schematic
export const METRO_NODES = [
  { id: 'qutb', label: 'Qutb Minar', x: 120, y: 248, lines: ['yellow'] },
  { id: 'saket', label: 'Saket', x: 170, y: 222, lines: ['yellow'] },
  { id: 'hk', label: 'Hauz Khas', x: 220, y: 190, lines: ['yellow', 'magenta'], interchange: true },
  { id: 'ina', label: 'INA', x: 220, y: 146, lines: ['yellow', 'pink'], interchange: true },
  { id: 'cs', label: 'Central Sec.', x: 220, y: 102, lines: ['yellow', 'violet'], interchange: true },
  { id: 'rc', label: 'Rajiv Chowk', x: 256, y: 60, lines: ['yellow', 'blue'], interchange: true },
  { id: 'sc', label: 'Supreme Court', x: 326, y: 60, lines: ['blue'] },
  { id: 'yb', label: 'Yamuna Bank', x: 396, y: 72, lines: ['blue'] },
  { id: 'mv', label: 'Mayur Vihar', x: 446, y: 122, lines: ['blue', 'pink'], interchange: true },
  { id: 'bg', label: 'Botanical Garden', x: 518, y: 162, lines: ['blue', 'magenta'], interchange: true },
  { id: 'km', label: 'Kalkaji Mandir', x: 382, y: 190, lines: ['magenta', 'violet'], interchange: true },
  { id: 'mp', label: 'Moolchand', x: 302, y: 190, lines: ['violet'], note: 'via Kalkaji' },
];

export const METRO_EDGES = [
  { a: 'qutb', b: 'saket', line: 'yellow' },
  { a: 'saket', b: 'hk', line: 'yellow' },
  { a: 'hk', b: 'ina', line: 'yellow' },
  { a: 'ina', b: 'cs', line: 'yellow' },
  { a: 'cs', b: 'rc', line: 'yellow' },
  { a: 'rc', b: 'sc', line: 'blue' },
  { a: 'sc', b: 'yb', line: 'blue' },
  { a: 'yb', b: 'mv', line: 'blue' },
  { a: 'mv', b: 'bg', line: 'blue' },
  { a: 'hk', b: 'km', line: 'magenta' },
  { a: 'km', b: 'bg', line: 'magenta' },
  { a: 'ina', b: 'mv', line: 'pink' },
  { a: 'cs', b: 'km', line: 'violet' },
];

export const METRO_LINE_STYLES = {
  yellow: { name: 'Yellow Line', stroke: '#ca8a04', bg: 'bg-yellow-100 text-yellow-900 border-yellow-400' },
  blue: { name: 'Blue Line', stroke: '#2563eb', bg: 'bg-blue-100 text-blue-900 border-blue-400' },
  magenta: { name: 'Magenta Line', stroke: '#c026d3', bg: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-400' },
  pink: { name: 'Pink Line', stroke: '#e11d48', bg: 'bg-rose-100 text-rose-900 border-rose-400' },
  violet: { name: 'Violet Line', stroke: '#7c3aed', bg: 'bg-violet-100 text-violet-900 border-violet-400' },
};

// CH14-S04: Verified Ant Grid from NCERT p. 177 (origin 0,0 = Ant)
export const ANT_FOODS = [
  { id: 'laddoo', label: 'Laddoos', x: 2, y: 0, steps: '2 cm E', dist: 2 },
  { id: 'sugar', label: 'Sugar', x: 0, y: 3, steps: '3 cm N', dist: 3 },
  { id: 'bread', label: 'Bread', x: -3, y: -2, steps: '3 cm W → 2 cm S', dist: 5 },
  { id: 'apple', label: 'Apple', x: 2, y: -2, steps: '4 cm S → 2 cm E → 2 cm N', dist: 8 },
];

// CH14-S05: Visually verified Zoo animals from NCERT p. 178 (high-res check!)
export const ZOO_ANIMALS = [
  { id: 'panda', name: 'Panda', x: 1, y: 1, short: 'Pa', color: '#0f172a', q: 'anchor' },
  { id: 'tortoise', name: 'Tortoise', x: 4, y: 1, short: 'To', color: '#65a30d', q: 'write' },
  { id: 'snake', name: 'Snake', x: 1, y: 4, short: 'Sn', color: '#15803d', q: 'swap' },
  { id: 'lion', name: 'Lion', x: 3, y: 3, short: 'Li', color: '#d97706', q: 'write' },
  { id: 'elephant', name: 'Elephant', x: 6, y: 4, short: 'El', color: '#475569', q: 'find' },
  { id: 'crocodile', name: 'Crocodile', x: 10, y: 1, short: 'Cr', color: '#166534', q: 'write' },
  { id: 'deer', name: 'Deer', x: 10, y: 6, short: 'De', color: '#b45309', q: 'write' },
  { id: 'monkey', name: 'Monkey', x: 11, y: 3, short: 'Mo', color: '#78350f', q: 'find' },
  { id: 'tiger', name: 'Tiger', x: 2, y: 6, short: 'Ti', color: '#ea580c', q: 'find' },
  { id: 'flamingo', name: 'Flamingo', x: 3, y: 10, short: 'Fl', color: '#ec4899', q: 'find' },
  { id: 'zebra', name: 'Zebra', x: 10, y: 9, short: 'Ze', color: '#334155', q: 'find' },
  { id: 'toucan', name: 'Toucan', x: 11, y: 11, short: 'Tc', color: '#0284c7', q: 'find' },
  { id: 'parrot', name: 'Parrot', x: 1, y: 11, short: 'Pr', color: '#16a34a', q: 'extra' },
  { id: 'hippo', name: 'Hippo', x: 6, y: 8, short: 'Hi', color: '#64748b', q: 'extra' },
  { id: 'giraffe', name: 'Giraffe', x: 8, y: 9, short: 'Gi', color: '#ca8a04', q: 'extra' },
  { id: 'cheetah', name: 'Cheetah', x: 8, y: 7, short: 'Ch', color: '#d97706', q: 'extra' },
];

// CH14-S05: Q1 lookup coordinates verbatim from p. 178
export const ZOO_LOOKUP_COORDS = [
  [11, 11],
  [2, 6],
  [6, 4],
  [3, 10],
  [11, 3],
  [10, 9],
];

// CH14-S05: Q3 coloured dots verbatim from p. 178 (orange missing ')' fixed!)
export const ZOO_COLOR_DOTS = [
  { id: 'red', name: 'Red', x: 8, y: 3, hex: '#dc2626' },
  { id: 'green', name: 'Green', x: 2, y: 9, hex: '#16a34a' },
  { id: 'blue', name: 'Blue', x: 7, y: 3, hex: '#2563eb' },
  { id: 'orange', name: 'Orange', x: 3, y: 8, hex: '#ea580c' },
  { id: 'black', name: 'Black', x: 8, y: 6, hex: '#0f172a' },
  { id: 'pink', name: 'Pink', x: 6, y: 6, hex: '#db2777' },
];
