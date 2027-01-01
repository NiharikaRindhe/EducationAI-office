export const CH01_SIMS = [
  {
    id: 'CH01-S01',
    title: '10-Snap Place-Value Machine',
    topic: 'pp. 1–4, 6, 14–15 · Place Value & Cash',
    bookPage: 2,
  },
  {
    id: 'CH01-S02',
    title: 'Number Train & Zoomed Line',
    topic: 'pp. 5–7, 13–14 · Patterns & Order',
    bookPage: 5,
  },
  {
    id: 'CH01-S03',
    title: 'Digit-Tower Battle & Tile Swapper',
    topic: 'pp. 7, 13–14 · Compare & Swap',
    bookPage: 7,
  },
  {
    id: 'CH01-S04',
    title: 'Hungry Rabbit Rounding',
    topic: 'pp. 7–9 · Nearest 10, 100 & 1,000',
    bookPage: 8,
  },
  {
    id: 'CH01-S05',
    title: 'Travel Race & Trip Bus Packer',
    topic: 'pp. 1, 9–11 · Trips & Groups',
    bookPage: 10,
  },
  {
    id: 'CH01-S06',
    title: 'Clever Puzzle Corner',
    topic: 'pp. 11–13, 15–16 · Puzzles & Logic',
    bookPage: 11,
  },
];

// Indian comma format (e.g., 45867 -> "45,867", 100000 -> "1,00,000")
export function fmtIndian(n) {
  const num = Math.trunc(Number(n) || 0);
  return num.toLocaleString('en-IN');
}

const ONES_WORDS = [
  '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen',
];
const TENS_WORDS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

function twoDigitWords(n) {
  if (n < 20) return ONES_WORDS[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o ? `${TENS_WORDS[t]}-${ONES_WORDS[o]}` : TENS_WORDS[t];
}

function threeDigitWords(n) {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  const parts = [];
  if (h > 0) parts.push(`${ONES_WORDS[h]} hundred`);
  if (rem > 0) parts.push(twoDigitWords(rem));
  return parts.join(' ');
}

// Spoken English name for 0..9,99,999 — NEVER speaks placeholder zeros!
export function numberToWordsIndian(num) {
  const n = Math.trunc(Math.abs(Number(num) || 0));
  if (n === 0) return 'Zero';
  const parts = [];
  const lakh = Math.floor(n / 100000);
  const remAfterLakh = n % 100000;
  const th = Math.floor(remAfterLakh / 1000);
  const rest = remAfterLakh % 1000;
  if (lakh > 0) parts.push(`${twoDigitWords(lakh)} lakh`);
  if (th > 0) parts.push(`${twoDigitWords(th)} thousand`);
  if (rest > 0) parts.push(threeDigitWords(rest));
  const joined = parts.join(' ');
  return joined.charAt(0).toUpperCase() + joined.slice(1);
}

export function getDigits5(n) {
  const val = Math.max(0, Math.min(99999, Math.trunc(n)));
  return [
    Math.floor(val / 10000) % 10, // TTh
    Math.floor(val / 1000) % 10,  // Th
    Math.floor(val / 100) % 10,   // H
    Math.floor(val / 10) % 10,    // T
    val % 10,                     // O
  ];
}

export const PLACE_META = [
  { key: 'TTh', label: 'TTh', name: 'Ten Thousand', value: 10000, color: '#7c3aed', bg: '#f5f3ff' },
  { key: 'Th', label: 'Th', name: 'Thousand', value: 1000, color: '#0284c7', bg: '#f0f9ff' },
  { key: 'H', label: 'H', name: 'Hundred', value: 100, color: '#0f766e', bg: '#f0fdfa' },
  { key: 'T', label: 'T', name: 'Ten', value: 10, color: '#d97706', bg: '#fffbeb' },
  { key: 'O', label: 'O', name: 'One', value: 1, color: '#e11d48', bg: '#fff1f2' },
];

// CH01-S02: Train patterns (p. 5)
export const TRAIN_PATTERNS = [
  { id: 'p111', label: '+111 Jump', start: 456, step: 111, count: 6, min: 0, max: 2000 },
  { id: 'p100', label: '+100 Jump', start: 10100, step: 100, count: 6, min: 9000, max: 12000 },
  { id: 'm1001', label: '−1,001 Back', start: 73005, step: -1001, count: 6, min: 65000, max: 75000 },
  { id: 'p2', label: '+2 Rollover', start: 10794, step: 2, count: 6, min: 10790, max: 10820 },
];

// CH01-S02: p. 6 ordering cards
export const ORDER_PUZZLES = [
  {
    id: 'close4',
    label: 'Look-Alike 4 (p. 6)',
    cards: [34407, 40473, 34740, 40347],
    min: 33000,
    max: 42000,
  },
  {
    id: 'all8',
    label: 'All 8 Cards (p. 6)',
    cards: [40347, 73404, 34407, 74430, 40473, 47340, 34740, 18926],
    min: 15000,
    max: 80000,
  },
];

// CH01-S02: Strict Between Gates (pp. 13–14)
export const BETWEEN_GATES = [
  { id: 'g1', label: 'Between 23,568 & 24,234', low: 23568, high: 24234, step: 100, zeroTail: false, sample: [23568, 23600, 23900, 24000, 24200, 24234] },
  { id: 'g2', label: '1,000s in 42,750–53,500', low: 42750, high: 53500, step: 1000, zeroTail: true, sample: [42750, 43000, 45000, 48000, 52000, 53000, 53500] },
  { id: 'g3', label: 'Between 38,125 & 38,600', low: 38125, high: 38600, step: 50, zeroTail: false, sample: [38125, 38150, 38200, 38350, 38550, 38600] },
];

// CH01-S03: Real-world sorting decks (pp. 13–14)
export const BIKE_PRICES = [
  { id: 'b1', name: 'Volt Lite', value: 90000 },
  { id: 'b2', name: 'Spark X', value: 89999 },
  { id: 'b3', name: 'Turbo E', value: 94983 },
  { id: 'b4', name: 'City Zip', value: 49900 },
  { id: 'b5', name: 'Eco Max', value: 93743 },
  { id: 'b6', name: 'Mini Ride', value: 39999 },
];

export const TOWN_POPS = [
  { id: 't1', name: 'Town 1', value: 65232 },
  { id: 't2', name: 'Town 2', value: 53231 },
  { id: 't3', name: 'Town 3', value: 56380 },
  { id: 't4', name: 'Town 4', value: 51336 },
  { id: 't5', name: 'Town 5', value: 45858 },
  { id: 't6', name: 'Town 6', value: 66540 },
];

// CH01-S05: Transport 1-hour ranges (p. 10)
export const TRANSPORTS = [
  { id: 'foot', name: 'On Foot', min: 3, max: 5, terrain: 'Village path', era: 'Always' },
  { id: 'horse', name: 'Horseback', min: 10, max: 15, terrain: 'Plains & hills', era: 'Old & now' },
  { id: 'cycle', name: 'Bicycle', min: 12, max: 20, terrain: 'Town roads', era: 'Modern' },
  { id: 'ship', name: 'Ship', min: 25, max: 45, terrain: 'Sea & river', era: 'Old & now' },
  { id: 'bike', name: 'Motorbike', min: 40, max: 60, terrain: 'Highways', era: 'Modern' },
  { id: 'train', name: 'Train', min: 40, max: 160, terrain: 'Rail tracks', era: 'Modern' },
  { id: 'plane', name: 'Aircraft', min: 750, max: 920, terrain: 'Sky', era: 'Modern' },
  { id: 'space', name: 'Spacecraft', min: 28000, max: 28000, terrain: 'Space', era: 'Modern', atLeast: true },
];

export const TRIP_VEHICLES = [
  { id: 'bicycle', name: 'Bicycle', cap: 2 },
  { id: 'auto', name: 'Auto', cap: 3 },
  { id: 'car', name: 'Car', cap: 4 },
  { id: 'bigcar', name: 'Big Car', cap: 6 },
  { id: 'tempo', name: 'Tempo', cap: 10 },
  { id: 'boat', name: 'Boat', cap: 20 },
  { id: 'minibus', name: 'Minibus', cap: 25 },
  { id: 'plane', name: 'Plane', cap: 180 },
];

// CH01-S06: Reverse-to-9 chain helper
export function buildReverseChain(d1, d2) {
  const hi = Math.max(d1, d2);
  const lo = Math.min(d1, d2);
  if (hi === lo) return [];
  const steps = [];
  let a = hi;
  let b = lo;
  for (let i = 0; i < 8; i += 1) {
    const big = a * 10 + b;
    const small = b * 10 + a;
    const diff = big - small;
    steps.push({ big, small, diff, dBig: a, dSmall: b });
    if (diff < 10) break;
    const t = Math.floor(diff / 10);
    const o = diff % 10;
    a = Math.max(t, o);
    b = Math.min(t, o);
  }
  return steps;
}

export function speakEnglishNumber(text) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.88;
    utter.lang = 'en-IN';
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}
