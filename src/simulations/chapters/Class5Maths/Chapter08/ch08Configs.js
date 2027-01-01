export const CH08_SIMS = [
  {
    id: 'CH08-S01',
    title: 'Silly-Label Checker & Zero-First Scale',
    topic: 'pp. 104, 113 · Units, Zero & Dial Scales',
    bookPage: 1,
  },
  {
    id: 'CH08-S02',
    title: 'The ×1,000 Twin Scale (kg/g/mg & l/ml)',
    topic: 'pp. 105–110, 113–115 · Conversions & Zero Traps',
    bookPage: 2,
  },
  {
    id: 'CH08-S03',
    title: 'Tilting Balance Compare & Picnic Sorter',
    topic: 'pp. 107, 109, 116, 118 · Compare & Rank',
    bookPage: 4,
  },
  {
    id: 'CH08-S04',
    title: 'Crack & Pour Regrouping Counter (+ / −)',
    topic: 'pp. 109–111, 116–117 · Add, Borrow & Trade',
    bookPage: 7,
  },
  {
    id: 'CH08-S05',
    title: 'Weight Multiply, Share & Scrap Shop',
    topic: 'pp. 112–113 · Sacks, Bills & Rate Lines',
    bookPage: 9,
  },
  {
    id: 'CH08-S06',
    title: 'Liquid Stories: Milk, Juice, Oil & Petrol',
    topic: 'pp. 114–116, 118 · Pouring & Ledgers',
    bookPage: 11,
  },
];

export function fmtIN(n) {
  return Math.trunc(Number(n) || 0).toLocaleString('en-IN');
}

export function fmtSplit1000(totalSmall, bigUnit, smallUnit) {
  const safe = Math.max(0, Math.trunc(totalSmall));
  const big = Math.floor(safe / 1000);
  const rem = safe % 1000;
  if (big === 0) return `${fmtIN(rem)} ${smallUnit}`;
  if (rem === 0) return `${fmtIN(big)} ${bigUnit}`;
  return `${fmtIN(big)} ${bigUnit} ${rem} ${smallUnit}`;
}

// CH08-S01: Anu's household items verbatim from NCERT p. 104 + p. 113 bucket
export const ANU_ITEMS = [
  { id: 'almirah', name: 'Iron Almirah', label: '40 g', sensible: false, fix: '40 kg', note: 'A heavy iron almirah weighs kilograms (kg), not 40 g (like a biscuit packet)!' },
  { id: 'bed', name: 'Bed', label: '60 kg', sensible: true, fix: '60 kg', note: 'Sensible! A wooden bed easily weighs tens of kilograms.' },
  { id: 'rice', name: 'Rice Bag', label: '5 kg', sensible: true, fix: '5 kg', note: 'Sensible! A family rice bag is commonly 5 kg.' },
  { id: 'sofa', name: 'Sofa', label: '30 g', sensible: false, fix: '30 kg', note: 'Oops! A 30 g sofa would be lighter than a single spoon!' },
  { id: 'bucket_w', name: 'Bucket (weight)', label: '1 kg 800 g', sensible: true, fix: '1 kg 800 g', note: 'Sensible! Around 1–2 kg is realistic for a sturdy bucket.' },
  { id: 'bottle', name: 'Water Bottle', label: '650 g', sensible: true, fix: '650 g', note: 'Sensible! A filled medium bottle is around 650 g.' },
  { id: 'fridge', name: 'Refrigerator', label: '50 g', sensible: false, fix: '50 kg', note: 'Oops! A 50 g fridge would float away — real fridges are measured in kg!' },
  { id: 'bucket_c', name: 'Bucket (capacity)', label: '20 ml', sensible: false, fix: '20 l', note: 'Oops! 20 ml is just 4 teaspoons — a bathroom bucket holds litres (l)!' },
];

// CH08-S01: 6 dial scale styles inspired by NCERT p. 104
export const DIAL_STYLES = [
  { id: 'a', label: 'Dial (a): 4 kg', max: 4000, major: 1000, minor: 100, unit: 'kg' },
  { id: 'b', label: 'Dial (b): 2 kg', max: 2000, major: 1000, minor: 100, unit: 'kg' },
  { id: 'c', label: 'Dial (c): 6 kg', max: 6000, major: 1000, minor: 200, unit: 'kg' },
  { id: 'd', label: 'Dial (d): 4 kg (200 g steps)', max: 4000, major: 1000, minor: 200, unit: 'kg' },
  { id: 'e', label: 'Dial (e): 1 kg (50 g steps)', max: 1000, major: 250, minor: 50, unit: 'g' },
  { id: 'f', label: 'Dial (f): 1 kg (100 g steps)', max: 1000, major: 250, minor: 50, unit: 'g' },
];

// CH08-S02: Weekly milk table verbatim from NCERT p. 114
export const MILK_FAMILIES = [
  { family: 'Arora’s', l: 8, ml: 8000, given: 'l' },
  { family: 'Nair’s', l: 14, ml: 14000, given: 'l' },
  { family: 'Shrivastava’s', l: 12, ml: 12000, given: 'ml' },
  { family: 'Das’s', l: 20, ml: 20000, given: 'ml' },
  { family: 'Rao’s', l: 25, ml: 25000, given: 'ml' },
];

// CH08-S03: Picnic fruits verbatim from NCERT p. 107
export const PICNIC_FRUITS = [
  { id: 'watermelon', name: 'Watermelon', g: 3000, label: '3 kg', fakeSize: 64, color: '#16a34a' },
  { id: 'mangoes', name: 'Mangoes', g: 2000, label: '2 kg', fakeSize: 54, color: '#f59e0b' },
  { id: 'pineapple', name: 'Pineapple', g: 1750, label: '1 kg 750 g', fakeSize: 80, color: '#eab308' },
  { id: 'apples', name: 'Apples', g: 1250, label: '1 kg 250 g', fakeSize: 88, color: '#ef4444' },
];

// CH08-S03: Exact comparison pairs from pp. 107, 109, 116
export const COMPARE_DECKS = {
  kg: {
    label: 'kg / g (p. 107)',
    smallUnit: 'g',
    pairs: [
      { id: 'k1', leftLabel: '1 kg 600 g', leftVal: 1600, rightLabel: '1,700 g', rightVal: 1700, sign: '<', fakeBig: 'left' },
      { id: 'k2', leftLabel: '1 kg 600 g', leftVal: 1600, rightLabel: '1 kg 60 g', rightVal: 1060, sign: '>', fakeBig: 'right' },
      { id: 'k3', leftLabel: '10 kg 35 g', leftVal: 10035, rightLabel: '10,035 g', rightVal: 10035, sign: '=', fakeBig: 'right' },
      { id: 'k4', leftLabel: '1 kg 600 g', leftVal: 1600, rightLabel: '2 kg 500 g', rightVal: 2500, sign: '<', fakeBig: 'left' },
      { id: 'k5', leftLabel: '5 kg 50 g', leftVal: 5050, rightLabel: '4 kg 500 g', rightVal: 4500, sign: '>', fakeBig: 'right' },
      { id: 'k6', leftLabel: '900 g + 7,000 g', leftVal: 7900, rightLabel: '7 kg + 900 g', rightVal: 7900, sign: '=', fakeBig: 'left' },
    ],
  },
  mg: {
    label: 'g / mg (p. 109)',
    smallUnit: 'mg',
    pairs: [
      { id: 'm1', leftLabel: '20 g', leftVal: 20000, rightLabel: '200 mg', rightVal: 200, sign: '>', fakeBig: 'right' },
      { id: 'm2', leftLabel: '16 g 50 mg', leftVal: 16050, rightLabel: '50 g 16 mg', rightVal: 50016, sign: '<', fakeBig: 'left' },
      { id: 'm3', leftLabel: '2,010 mg', leftVal: 2010, rightLabel: '2 g 100 mg', rightVal: 2100, sign: '<', fakeBig: 'left' },
      { id: 'm4', leftLabel: '9,000 mg', leftVal: 9000, rightLabel: '90 g', rightVal: 90000, sign: '<', fakeBig: 'left' },
      { id: 'm5', leftLabel: '5,000 g', leftVal: 5000000, rightLabel: '7,500 g', rightVal: 7500000, sign: '<', fakeBig: 'left' },
      { id: 'm6', leftLabel: '800 mg + 88 mg', leftVal: 888, rightLabel: '880 mg + 8 mg', rightVal: 888, sign: '=', fakeBig: 'right' },
    ],
  },
  ml: {
    label: 'l / ml (p. 116)',
    smallUnit: 'ml',
    pairs: [
      { id: 'l1', leftLabel: '5 l 600 ml', leftVal: 5600, rightLabel: '5,400 ml', rightVal: 5400, sign: '>', fakeBig: 'right' },
      { id: 'l2', leftLabel: '10 l 100 ml', leftVal: 10100, rightLabel: '1 l 600 ml', rightVal: 1600, sign: '>', fakeBig: 'right' },
      { id: 'l3', leftLabel: '190 ml + 800 ml', leftVal: 990, rightLabel: '800 ml + 109 ml', rightVal: 909, sign: '>', fakeBig: 'right' },
      { id: 'l4', leftLabel: '3 l 600 ml', leftVal: 3600, rightLabel: '3,600 ml', rightVal: 3600, sign: '=', fakeBig: 'right' },
      { id: 'l5', leftLabel: '4 l 50 ml', leftVal: 4050, rightLabel: '4 l 500 ml', rightVal: 4500, sign: '<', fakeBig: 'left' },
    ],
  },
};

// CH08-S04: Crack & Pour regrouping stories (pp. 110–111, 116–117)
export const REGROUP_STORIES = [
  { id: 'rice_add', label: 'Rathna Rice (+)', op: '+', big: 'kg', small: 'g', aBig: 2, aSmall: 500, bBig: 1, bSmall: 750, note: '2 kg 500 g + 1 kg 750 g = 4 kg 250 g (p. 110)' },
  { id: 'rice_sub', label: 'Rice Diff (−)', op: '-', big: 'kg', small: 'g', aBig: 2, aSmall: 500, bBig: 1, bSmall: 750, note: 'Crack 1 kg → 1,000 g so 1,500 − 750 = 750 g! (p. 110)' },
  { id: 'onions', label: 'Onions (3 bags +)', op: '+', big: 'kg', small: 'g', aBig: 14, aSmall: 100, bBig: 12, bSmall: 600, extra: '5 kg 200 g + 8 kg 900 g = 14 kg 100 g, then + 12 kg 600 g', note: 'Total onions: 26 kg 700 g (p. 111)' },
  { id: 'fruit', label: 'Fruit Stall (+)', op: '+', big: 'kg', small: 'g', aBig: 2, aSmall: 100, bBig: 3, bSmall: 950, note: '2 kg 100 g + 3 kg 950 g = 6 kg 50 g (zero holds hundreds!) (p. 111)' },
  { id: 'truck', label: 'Delivery Truck (+)', op: '+', big: 'kg', small: 'g', aBig: 17, aSmall: 900, bBig: 12, bSmall: 700, note: '17 kg 900 g + 12 kg 700 g = 30 kg 600 g (p. 111)' },
  { id: 'sand', label: 'Leftover Sand (−)', op: '-', big: 'kg', small: 'g', aBig: 10, aSmall: 0, bBig: 4, bSmall: 500, note: '10 kg − 4 kg 500 g = 5 kg 500 g (p. 111)' },
  { id: 'flour', label: 'Kitchen Flour (−)', op: '-', big: 'kg', small: 'g', aBig: 65, aSmall: 0, bBig: 42, bSmall: 275, note: '65 kg − 42 kg 275 g = 22 kg 725 g (p. 111)' },
  { id: 'sam_add', label: 'Sam Petrol (+)', op: '+', big: 'l', small: 'ml', aBig: 2, aSmall: 500, bBig: 2, bSmall: 800, note: 'Tina 2 l 500 ml + 2 l 800 ml extra = 5 l 300 ml (p. 116)' },
  { id: 'sam_sub', label: 'Sam Tank Left (−)', op: '-', big: 'l', small: 'ml', aBig: 9, aSmall: 0, bBig: 5, bSmall: 300, note: '9 l − 5 l 300 ml = 3 l 700 ml before refuel (p. 117)' },
];

// CH08-S05: Grocery bill exact textbook prices (p. 112)
export const GROCERY_ITEMS = [
  { id: 'rice', name: 'Rice', cost: 750 },
  { id: 'flour', name: 'Flour', cost: 290 },
  { id: 'sugar', name: 'Sugar', cost: 225 },
  { id: 'dal', name: 'Chana Dal', cost: 252 },
  { id: 'besan', name: 'Besan', cost: 240 },
  { id: 'jaggery', name: 'Jaggery', cost: 70 },
];

// CH08-S06: p. 114 container racks (verified visually from PDF p. 11!)
export const CONTAINER_RACKS = [
  { id: 'r1', label: 'Set 1', items: [1000, 500, 100], totalMl: 1600 },
  { id: 'r2', label: 'Set 2', items: [1000, 500], totalMl: 1500 },
  { id: 'r3', label: 'Set 3', items: [100, 100, 500], totalMl: 700 },
  { id: 'r4', label: 'Set 4', items: [1000, 1000, 100], totalMl: 2100 },
];

// CH08-S06: Petrol Pump Ledger exact table from NCERT p. 116
export const PETROL_LEDGER = [
  { id: 'truck', vehicle: 'Truck', count: 3, eachL: 500, totalL: 1500 },
  { id: 'bus', vehicle: 'Bus', count: 6, eachL: 300, totalL: 1800 },
  { id: 'car', vehicle: 'Car', count: 10, eachL: 50, totalL: 500 },
  { id: 'auto', vehicle: 'Auto Rickshaw', count: 12, eachL: 8, totalL: 96 },
  { id: 'bike', vehicle: 'Two-wheeler', count: 25, eachL: 5, totalL: 125 },
];
