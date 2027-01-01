// Verified textbook data & helpers for Class 5 Maths · Chapter 15 (Data Through Pictures)
// Source: Chapter 15 - Data Through Pictures.pdf (printed pp. 179–187, PDF pp. 1–9).

export const CH15_SIMS = [
  { id: 'CH15-S01', title: 'Survey Cards → Table' },
  { id: 'CH15-S02', title: 'Pictograph Scale Switcher' },
  { id: 'CH15-S03', title: 'Pictures ↔ Bars & 24-h Day' },
  { id: 'CH15-S04', title: 'Strip Graph & Canteen Waste' },
  { id: 'CH15-S05', title: 'Attribute Filter & Logic' },
];

// --- CH15-S01: Child TV Reporter (p. 179, exact counts verified from 35 speech bubbles) ---
export const TV_CATEGORIES = [
  { id: '0.5', label: '½ hr', minutes: 30, count: 9, color: '#0ea5e9', tint: '#e0f2fe', isOpen: false },
  { id: '1', label: '1 hr', minutes: 60, count: 13, color: '#14b8a6', tint: '#ccfbf1', isOpen: false },
  { id: '1.5', label: '1½ hr', minutes: 90, count: 7, color: '#f59e0b', tint: '#fef3c7', isOpen: false },
  { id: '2', label: '2 hr', minutes: 120, count: 3, color: '#f97316', tint: '#ffedd5', isOpen: false },
  { id: '2.5', label: '2½ hr', minutes: 150, count: 3, color: '#8b5cf6', tint: '#ede9fe', isOpen: true },
];

// Deterministic anonymous card order (35 cards = 9 + 13 + 7 + 3 + 3) matching p. 179 totals
export const TV_CARDS = [
  { id: 'C01', cat: '1' }, { id: 'C02', cat: '1.5' }, { id: 'C03', cat: '1' }, { id: 'C04', cat: '2' }, { id: 'C05', cat: '0.5' },
  { id: 'C06', cat: '2.5' }, { id: 'C07', cat: '1.5' }, { id: 'C08', cat: '1' }, { id: 'C09', cat: '0.5' }, { id: 'C10', cat: '1' },
  { id: 'C11', cat: '0.5' }, { id: 'C12', cat: '2' }, { id: 'C13', cat: '0.5' }, { id: 'C14', cat: '1' }, { id: 'C15', cat: '1.5' },
  { id: 'C16', cat: '1.5' }, { id: 'C17', cat: '0.5' }, { id: 'C18', cat: '1' }, { id: 'C19', cat: '0.5' }, { id: 'C20', cat: '1' },
  { id: 'C21', cat: '1.5' }, { id: 'C22', cat: '1' }, { id: 'C23', cat: '1' }, { id: 'C24', cat: '1' }, { id: 'C25', cat: '2.5' },
  { id: 'C26', cat: '1' }, { id: 'C27', cat: '1' }, { id: 'C28', cat: '2' }, { id: 'C29', cat: '2.5' }, { id: 'C30', cat: '1.5' },
  { id: 'C31', cat: '1' }, { id: 'C32', cat: '0.5' }, { id: 'C33', cat: '1.5' }, { id: 'C34', cat: '0.5' }, { id: 'C35', cat: '0.5' },
];

export const TV_QUERIES = [
  { id: 'gt_half', label: '> ½ hr', matchIds: ['1', '1.5', '2', '2.5'], boundary: '0.5', note: 'Strict > ½ hr excludes the 9 cards at ½ hr: 13 + 7 + 3 + 3 = 26.' },
  { id: 'lt_two', label: '< 2 hr', matchIds: ['0.5', '1', '1.5'], boundary: '2', note: 'Strict < 2 hr excludes 2 hr (3) & 2½ hr (3): 9 + 13 + 7 = 29.' },
  { id: 'cmp_2_half', label: '2 hr vs ½ hr', matchIds: ['2', '0.5'], boundary: null, note: 'Compare frequencies, not hours: ½ hr (9) is 6 more than 2 hr (3).' },
  { id: 'gte_2', label: '≥ 2 hr', matchIds: ['2', '2.5'], boundary: null, note: 'Includes 2 hr (3) + 2½ hr (3) = 6 friends. Label "2½ hr" stays distinct.' },
];

// --- CH15-S02: Pictograph Scale Switcher (pp. 181–182, exact PDF counts) ---
export const SHOP_DATA = {
  id: 'shop',
  label: 'Toy Shop',
  unit: 'items',
  defaultScale: 5,
  scales: [1, 2, 5, 10],
  rows: [
    { id: 'toys', label: 'Toys', value: 40, icon: 'train', color: '#0284c7', tint: '#e0f2fe' },
    { id: 'games', label: 'Board games', value: 50, icon: 'board', color: '#059669', tint: '#d1fae5' },
    { id: 'sports', label: 'Sports items', value: 60, icon: 'racket', color: '#d97706', tint: '#fef3c7' },
  ],
};

export const TRAFFIC_DATA = {
  id: 'traffic',
  label: 'Traffic (1-h)',
  unit: 'vehicles',
  defaultScale: 3,
  scales: [1, 2, 3, 4, 6],
  rows: [
    { id: 'mon', label: 'Monday', value: 24, icon: 'scooter', color: '#0d9488', tint: '#ccfbf1' },
    { id: 'wed', label: 'Wednesday', value: 12, icon: 'scooter', color: '#6366f1', tint: '#e0e7ff' },
    { id: 'fri', label: 'Friday', value: 36, icon: 'scooter', color: '#e11d48', tint: '#ffe4e6' },
  ],
};

// --- CH15-S03: Pictures ↔ Bars & 24-Hour Day (pp. 182–183, exact PDF values) ---
export const DAY_ACTIVITIES = [
  { id: 'sleep', label: 'Sleeping', short: 'Sleep', color: '#4f46e5', tint: '#e0e7ff', ramanH: 9, sheelaH: 8 },
  { id: 'school', label: 'School', short: 'School', color: '#0284c7', tint: '#e0f2fe', ramanH: 6, sheelaH: 7 },
  { id: 'study', label: 'Studying', short: 'Study', color: '#0d9488', tint: '#ccfbf1', ramanH: 2, sheelaH: 4 },
  { id: 'eatplay', label: 'Eat & play', short: 'Play', color: '#d97706', tint: '#fef3c7', ramanH: 6, sheelaH: 3 },
  { id: 'other', label: 'Other', short: 'Other', color: '#64748b', tint: '#f1f5f9', ramanH: 1, sheelaH: 2 },
];

export const MINUTES_PER_DAY = 1440; // 24 h × 60 min

export function formatMinutes(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (m === 0) return `${h} h`;
  if (h === 0) return `${m} min`;
  return `${h}½ h`;
}

// --- CH15-S04: Strip Graph (illustrative, p. 185) & Canteen Waste (p. 186 exact PDF values) ---
export const FINGER_STRIPS = [
  { id: 'f1', label: 'Mine', cm: 6.5, color: '#0ea5e9' },
  { id: 'f2', label: 'Friend A', cm: 7.5, color: '#10b981' },
  { id: 'f3', label: 'Friend B', cm: 5.5, color: '#f59e0b' },
  { id: 'f4', label: 'Friend C', cm: 7.5, color: '#8b5cf6' },
  { id: 'f5', label: 'Friend D', cm: 6.0, color: '#ec4899' },
];

export const CANTEEN_WASTE = [
  { id: 'mon', day: 'Mon', short: 'Mon', item: 'Sandwich', kg: 5, color: '#0284c7' },
  { id: 'tue', day: 'Tue', short: 'Tue', item: 'Paratha', kg: 6, color: '#0d9488' },
  { id: 'wed', day: 'Wed', short: 'Wed', item: 'Khichdi', kg: 8, color: '#e11d48' },
  { id: 'thu', day: 'Thu', short: 'Thu', item: 'Puri-Sabzi', kg: 7, color: '#d97706' },
  { id: 'fri', day: 'Fri', short: 'Fri', item: 'Idli-Sambar', kg: 4, color: '#6366f1' },
];

export const MODEL_CHILDREN_PER_KG = 3; // Textbook arithmetic model only (p. 186)

// --- CH15-S05: True or False Attribute Grid (p. 187, verified from printed artwork) ---
export const P187_CHILDREN = [
  // Back row (left → right)
  { id: 'B1', row: 'Back', group: 'G', cap: true, glasses: false, book: true, backpack: true },
  { id: 'B2', row: 'Back', group: 'B', cap: false, glasses: false, book: true, backpack: false },
  { id: 'B3', row: 'Back', group: 'B', cap: true, glasses: true, book: true, backpack: false },
  { id: 'B4', row: 'Back', group: 'G', cap: true, glasses: false, book: true, backpack: false },
  { id: 'B5', row: 'Back', group: 'B', cap: false, glasses: false, book: true, backpack: false },
  { id: 'B6', row: 'Back', group: 'G', cap: true, glasses: true, book: true, backpack: false },
  { id: 'B7', row: 'Back', group: 'B', cap: false, glasses: true, book: true, backpack: false },
  { id: 'B8', row: 'Back', group: 'B', cap: true, glasses: true, book: true, backpack: false },
  { id: 'B9', row: 'Back', group: 'B', cap: false, glasses: false, book: true, backpack: false },
  // Front row (left → right)
  { id: 'F1', row: 'Front', group: 'G', cap: true, glasses: true, book: false, backpack: true },
  { id: 'F2', row: 'Front', group: 'G', cap: true, glasses: true, book: true, backpack: false },
  { id: 'F3', row: 'Front', group: 'G', cap: true, glasses: false, book: true, backpack: false },
  { id: 'F4', row: 'Front', group: 'B', cap: true, glasses: true, book: false, backpack: true },
  { id: 'F5', row: 'Front', group: 'G', cap: false, glasses: false, book: true, backpack: false },
  { id: 'F6', row: 'Front', group: 'G', cap: true, glasses: false, book: true, backpack: false },
  { id: 'F7', row: 'Front', group: 'B', cap: false, glasses: false, book: true, backpack: false },
  { id: 'F8', row: 'Front', group: 'B', cap: false, glasses: false, book: false, backpack: true },
];

export const P187_STATEMENTS = [
  {
    id: 's1',
    text: 'All girls are wearing glasses.',
    evaluate: (list) => {
      const girls = list.filter((c) => c.group === 'G');
      const matched = girls.filter((c) => c.glasses);
      return { answer: matched.length === girls.length, highlightIds: matched.map((c) => c.id), proof: `${matched.length} of ${girls.length} girls wear glasses.` };
    },
  },
  {
    id: 's2',
    text: '10 children are wearing caps on their heads.',
    evaluate: (list) => {
      const matched = list.filter((c) => c.cap);
      return { answer: matched.length === 10, highlightIds: matched.map((c) => c.id), proof: `${matched.length} children wear caps.` };
    },
  },
  {
    id: 's3',
    text: 'More boys are holding books than girls.',
    evaluate: (list) => {
      const boys = list.filter((c) => c.group === 'B' && c.book);
      const girls = list.filter((c) => c.group === 'G' && c.book);
      return { answer: boys.length > girls.length, highlightIds: [...boys, ...girls].map((c) => c.id), proof: `Boys with books: ${boys.length} · Girls with books: ${girls.length}.` };
    },
  },
  {
    id: 's4',
    text: 'More than half of the children are wearing glasses.',
    evaluate: (list) => {
      const matched = list.filter((c) => c.glasses);
      const total = list.length;
      return {
        answer: 2 * matched.length > total,
        highlightIds: matched.map((c) => c.id),
        proof: `2 × ${matched.length} = ${2 * matched.length} vs ${total} (${matched.length} of ${total}).`,
      };
    },
  },
  {
    id: 's5',
    text: 'The number of children holding books is greater than the number of children wearing caps.',
    evaluate: (list) => {
      const books = list.filter((c) => c.book);
      const caps = list.filter((c) => c.cap);
      return { answer: books.length > caps.length, highlightIds: books.map((c) => c.id), proof: `Books: ${books.length} · Caps: ${caps.length}.` };
    },
  },
  {
    id: 's6',
    text: 'The number of boys wearing glasses is greater than the number of girls wearing glasses.',
    evaluate: (list) => {
      const boys = list.filter((c) => c.group === 'B' && c.glasses);
      const girls = list.filter((c) => c.group === 'G' && c.glasses);
      return { answer: boys.length > girls.length, highlightIds: [...boys, ...girls].map((c) => c.id), proof: `Boys: ${boys.length} · Girls: ${girls.length}.` };
    },
  },
  {
    id: 's7',
    text: 'Some children are wearing both glasses and caps.',
    evaluate: (list) => {
      const matched = list.filter((c) => c.glasses && c.cap);
      return { answer: matched.length >= 1, highlightIds: matched.map((c) => c.id), proof: `${matched.length} children wear both glasses AND caps.` };
    },
  },
  {
    id: 's8',
    text: 'There is no child who has all three items — a cap, a book and a backpack.',
    evaluate: (list) => {
      const matched = list.filter((c) => c.cap && c.book && c.backpack);
      return {
        answer: matched.length === 0,
        highlightIds: matched.map((c) => c.id),
        proof: matched.length === 0 ? 'None have all three.' : `${matched.map((c) => c.id).join(', ')} has cap + book + backpack.`,
      };
    },
  },
];
