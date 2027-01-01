export const CH04_SIMS = [
  { id: 'CH04-S01', title: 'Ten-Block Carry & Borrow Workshop', topic: 'pp. 43–45, 47–49 · Carry, Borrow & Columns', bookPage: 2 },
  { id: 'CH04-S02', title: 'Balance Swap & Shortcut Jumps', topic: 'pp. 42–43, 51–52 · Equal Sums & Round Numbers', bookPage: 1 },
  { id: 'CH04-S03', title: 'Consecutive Train & Pairing Magic', topic: 'pp. 45–46 · Neighbour Numbers', bookPage: 4 },
  { id: 'CH04-S04', title: 'Road Trips & Route Bars', topic: 'pp. 46–48, 50 · Distances & Closest Sums', bookPage: 5 },
  { id: 'CH04-S05', title: 'Wallet, Budget & Truck Loader', topic: 'pp. 51, 56 · Money, Weight & Stories', bookPage: 10 },
  { id: 'CH04-S06', title: 'Even/Odd Buddy Pairs & Light Switch', topic: 'pp. 54–55 · Pairing, Torch & Coins', bookPage: 13 },
  { id: 'CH04-S07', title: 'Mirror Numbers, 3×3 Order Grid & Peak Bars', topic: 'pp. 53, 55 · Palindromes, Grids & Peaks', bookPage: 12 },
];

export function fmtIndian(n) {
  return Math.trunc(Number(n) || 0).toLocaleString('en-IN');
}

export function digitsRight(n, width) {
  const s = String(Math.trunc(Math.abs(n))).padStart(width, '0');
  return s.split('').map(Number);
}

export const PLACE_NAMES = ['O', 'T', 'H', 'Th', 'TTh'];

export const CARRY_PRESETS = [
  { id: 'c49', a: 49, b: 89, label: '49 + 89', story: 'Add 49 and 89.' },
  { id: 'c76', a: 76, b: 28, label: '76 + 28', story: 'Add 76 and 28.' },
  { id: 'fuel', a: 28, b: 75, label: '28 L + 75 L', story: 'Lorry starts with 28 L, then 75 L is filled.', unit: 'L', tankMax: 120 },
];

export const BORROW_PRESETS = [
  { id: 'b82', a: 82, b: 37, label: '82 − 37', story: 'Find the difference between 82 and 37.' },
  { id: 'b70', a: 70, b: 43, label: '70 − 43', story: 'Subtract 43 from 70.' },
  { id: 'mini', a: 65, b: 18, label: '65 L − 18 L', story: 'Minibus had 18 L, then the meter shows 65 L. How much was filled?', unit: 'L', tankMax: 80 },
  { id: 'ship', a: 2700, b: 1083, label: '2,700 − 1,083', story: 'Ship sails 1,083 km of a 2,700 km route. How much remains?', unit: 'km' },
];

export const BIG_PRESETS = [
  { id: 'ns', a: 21880, b: 38900, label: '21,880 + 38,900', story: 'Fuel and toll ₹21,880 plus other expenses ₹38,900.' },
  { id: 'align', a: 1234, b: 12345, label: '1,234 + 12,345', story: 'Line up the Ones towers on the right.' },
];

export const FACT_TRIANGLES = [
  { parts: [46, 21], whole: 67 },
  { parts: [189, 98], whole: 287 },
  { parts: [18, 47], whole: 65 },
];

export const SWAP_PRESETS = [
  { id: 'a', label: 'Groups 19 and 21', left: [1, 2, 7, 9], right: [3, 4, 5, 9], hint: 'The book asks: what if we swap 2 and 5? Try other pairs until both sums match.' },
  { id: 'b', label: 'Groups 39 and 47', left: [5, 7, 12, 15], right: [9, 11, 13, 14], hint: 'Find one swap that makes both groups add to 43.' },
  { id: 'c', label: 'Groups 68 and 76', left: [11, 15, 19, 23], right: [13, 17, 21, 25], hint: 'These two groups may need more than one swap.' },
  { id: 'd', label: 'Groups 314 and 330', left: [77, 78, 79, 80], right: [81, 82, 83, 84], hint: 'Keep the combined total the same while the two sums meet.' },
];

export const JUMP_PRESETS = [
  { id: 'j4699', start: 46, op: '+', near: 99, jump: 100, fix: -1, answer: 145, label: '46 + 99' },
  { id: 'j589', start: 5, op: '+', near: 89, jump: 90, fix: -1, answer: 94, label: '5 + 89' },
  { id: 'j187', start: 187, op: '-', near: 99, jump: 100, fix: 1, answer: 88, label: '187 − 99' },
  { id: 'j679', start: 67, op: '-', near: 9, jump: 10, fix: 1, answer: 58, label: '67 − 9' },
];

export const ROUND_PRESETS = [
  { id: 'r32', a: 32, b: 67, need: 1, round: 100, label: '32 + 67 → 100' },
  { id: 'r180', a: 180, b: 820, need: 0, round: 1000, label: '180 + 820 = 1,000' },
];

export const SPLIT_PRESETS = [
  { id: 'sp877', whole: 877, part: 99, missing: 778 },
  { id: 'sp32', whole: 32, part: 9, missing: 23 },
];

export const LEVEL_PRESETS = [
  { id: 'lv67', nums: [67, 68, 69] },
  { id: 'lv48', nums: [48, 49, 50, 51, 52] },
];

export const PAIR_PRESETS = [
  { id: 'p24', nums: [24, 25, 26, 27] },
  { id: 'p237', nums: [237, 238, 239, 240, 241, 242] },
];

export const NS_ROUTE = { fromSrinagar: 1855, fromKanyakumari: 1862, total: 3717, mapPrint: 1885 };

export const ROAD_TRIP = [
  { from: 'Delhi', to: 'Mumbai', km: 1600 },
  { from: 'Mumbai', to: 'Goa', km: 590 },
  { from: 'Goa', to: 'Hyderabad', km: 670 },
  { from: 'Hyderabad', to: 'Puri', km: 1055 },
];

export const COMPARE_ROUTES = [
  { id: 'talon', long: 15150, short: 10228, diff: 4922, longName: 'Talon–Sagres', shortName: 'Cairo–Cape Town' },
  { id: 'b', long: 15324, short: 11780, diff: 3544, longName: '15,324 km route', shortName: '11,780 km route' },
];

export const CLOSEST_CARDS = [5205, 6220, 7095, 8455, 4840];
export const CLOSEST_TARGETS = [10000, 15000, 13000, 16000];

export function closestPairs(target) {
  const pairs = [];
  for (let i = 0; i < CLOSEST_CARDS.length; i += 1) {
    for (let j = i + 1; j < CLOSEST_CARDS.length; j += 1) {
      const sum = CLOSEST_CARDS[i] + CLOSEST_CARDS[j];
      pairs.push({ a: CLOSEST_CARDS[i], b: CLOSEST_CARDS[j], sum, gap: Math.abs(sum - target) });
    }
  }
  pairs.sort((x, y) => x.gap - y.gap || x.sum - y.sum);
  return pairs;
}

export const MARY_EVENTS = [
  { label: 'Start in Kolkata', delta: 12540, kind: 'start' },
  { label: 'Food & expenses to Varanasi', delta: -3275, kind: 'out' },
  { label: 'Uncle’s gift in Varanasi', delta: 4900, kind: 'in' },
  { label: 'Train ticket to Delhi', delta: -2645, kind: 'out' },
  { label: 'Souvenirs in Delhi', delta: -1275, kind: 'out' },
];

export const SCHOOL_BUDGET = 70500;
export const SCHOOL_ITEMS = [
  { id: 'lab', name: 'Maths Lab games & models', exact: 39785 },
  { id: 'books', name: 'Library books', exact: 9545 },
  { id: 'sports', name: 'Sports equipment', exact: 19548 },
];

export function roundThousand(n) {
  return Math.round(n / 1000) * 1000;
}

export const TRUCK = { capacity: 8250, cement: 3675, steel: 2850 };

export const CERT_DISTRICTS = [
  { id: 'chittoor', name: 'Chittoor, A.P.', printed: 18225, attended: 18104 },
  { id: 'jaunpur', name: 'Jaunpur, U.P.', printed: 19043, attended: 19265 },
  { id: 'raigad', name: 'Raigad, Maharashtra', printed: 20863, attended: 19974 },
];

export const FARM = { saved: 92375, items: [
  { id: 'cow', name: 'Cow', cost: 26000 },
  { id: 'goat', name: 'Goat', cost: 17000 },
  { id: 'milk', name: 'Milking machine', cost: 19873 },
] };

export const FACTORY = { ordered: 85300, produced: 54000 };
export const CRICKET = { kohli: 27599, lessThanSachin: 6758 };

export const PEAKS = [
  { name: 'Everest', height: 8848, year: 2013 },
  { name: 'Kanchenjunga', height: 8586, year: 2022 },
  { name: 'Lhotse', height: 8516, year: 2018 },
  { name: 'Makalu', height: 8485, year: 2019 },
  { name: 'Annapurna I', height: 8091, year: 2021 },
  { name: 'Kilimanjaro', height: 5895, year: 2016 },
  { name: 'Elbrus', height: 5642, year: 2017 },
];

export const PALINDROMES_100_200 = [101, 111, 121, 131, 141, 151, 161, 171, 181, 191];

export const GRID_PRESETS = [
  {
    id: 'inc',
    label: 'All increasing',
    h: [['inc', 'inc'], ['inc', 'inc'], ['inc', 'inc']],
    v: [['inc', 'inc', 'inc'], ['inc', 'inc', 'inc']],
    solution: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
  },
  {
    id: 'dec',
    label: 'All decreasing',
    h: [['dec', 'dec'], ['dec', 'dec'], ['dec', 'dec']],
    v: [['dec', 'dec', 'dec'], ['dec', 'dec', 'dec']],
    solution: [[9, 8, 7], [6, 5, 4], [3, 2, 1]],
  },
  {
    id: 'mix',
    label: 'Rows up, columns down',
    h: [['inc', 'inc'], ['inc', 'inc'], ['inc', 'inc']],
    v: [['dec', 'dec', 'dec'], ['dec', 'dec', 'dec']],
    solution: [[3, 6, 9], [2, 5, 8], [1, 4, 7]],
  },
  {
    id: 'mix2',
    label: 'Last row up',
    h: [['dec', 'dec'], ['dec', 'dec'], ['inc', 'inc']],
    v: [['dec', 'dec', 'inc'], ['dec', 'dec', 'inc']],
    solution: [[8, 6, 1], [7, 5, 2], [3, 4, 9]],
  },
  {
    id: 'mix3',
    label: 'Last row down',
    h: [['inc', 'inc'], ['inc', 'inc'], ['dec', 'dec']],
    v: [['inc', 'dec', 'dec'], ['inc', 'dec', 'dec']],
    solution: [[1, 6, 8], [2, 5, 7], [9, 4, 3]],
  },
];

export function isPalindromeNumber(raw) {
  const s = String(raw).trim();
  if (!/^[1-9]\d*$/.test(s) && s !== '0') return { ok: false, reason: 'Ordinary whole numbers do not start with 0.' };
  const rev = s.split('').reverse().join('');
  return { ok: s === rev, reason: s === rev ? 'Reads the same both ways.' : 'Left and right do not match.' };
}

export function coinValue(c1, c2, c5) {
  return c1 * 1 + c2 * 2 + c5 * 5;
}
