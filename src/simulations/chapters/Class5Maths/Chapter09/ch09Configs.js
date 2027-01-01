export const CH09_SIMS = [
  {
    id: 'CH09-S01',
    title: 'Coconut Array & Fact-Family Triangle',
    topic: 'pp. 119–122 · Arrays, ÷10 Scaling & Puzzles',
    bookPage: 1,
  },
  {
    id: 'CH09-S02',
    title: 'Smart-Split Mental Division',
    topic: 'pp. 123–124, 132 · Split, Halve & Twin Bars',
    bookPage: 5,
  },
  {
    id: 'CH09-S03',
    title: 'Susie & Sunitha Chunk Divider + Extra Bus',
    topic: 'pp. 124–126 · Partial Quotients & Remainders',
    bookPage: 6,
  },
  {
    id: 'CH09-S04',
    title: 'Zero-in-the-Middle Block Divider',
    topic: 'pp. 128–131 · Regrouping & Internal Zeros',
    bookPage: 10,
  },
  {
    id: 'CH09-S05',
    title: 'Coconut Market, Trips & Missing-Clue Detective',
    topic: 'pp. 126–128, 132–134 · Stories & Ledgers',
    bookPage: 8,
  },
  {
    id: 'CH09-S06',
    title: 'See-Saw Equalities & True/Sometimes/Never Tester',
    topic: 'p. 135 · Balance, Parity & Counterexamples',
    bookPage: 17,
  },
];

export function fmtIN(n) {
  return Math.trunc(Number(n) || 0).toLocaleString('en-IN');
}

// CH09-S01: Fact family triangles (p. 120)
export const FACT_TRIANGLES = [
  { id: 't1', a: 30, b: 30, p: 900, equalFactors: true },
  { id: 't2', a: 15, b: 60, p: 900, equalFactors: false },
  { id: 't3', a: 400, b: 8, p: 3200, equalFactors: false },
  { id: 't4', a: 200, b: 16, p: 3200, equalFactors: false },
];

// CH09-S01: Factor puzzle targets (p. 120)
export const FACTOR_TARGETS = [72, 60, 48, 36, 24, 40];

// CH09-S05: Bookshelf workshop exact stock (NCERT p. 133)
export const BOOKSHELF_PARTS = [
  { id: 'long', name: 'Long Panels', stock: 264, perShelf: 4, maxShelves: 66, rem: 0 },
  { id: 'short', name: 'Short Panels', stock: 306, perShelf: 8, maxShelves: 38, rem: 2 },
  { id: 'sclip', name: 'Small Clips', stock: 2400, perShelf: 16, maxShelves: 150, rem: 0 },
  { id: 'lclip', name: 'Large Clips', stock: 120, perShelf: 4, maxShelves: 30, rem: 0 },
  { id: 'screw', name: 'Screws', stock: 2800, perShelf: 32, maxShelves: 87, rem: 16 },
];

// CH09-S05: Missing-clue detective cards verbatim (NCERT p. 133)
export const DETECTIVE_CARDS = [
  {
    id: 'm1',
    title: 'Mango Vendor',
    prompt: 'A fruit vendor sells 6 baskets of mangoes. Each basket contains 12 mangoes. How much did the vendor earn in total?',
    missing: true,
    answer: 'Missing Clue! We do NOT know the price of 1 mango or 1 basket.',
  },
  {
    id: 'm2',
    title: 'School Desks',
    prompt: 'A school has 8 classrooms, and each classroom has an equal number of desks. How many desks are there in each classroom?',
    missing: true,
    answer: 'Missing Clue! We do NOT know the total number of desks in the school.',
  },
  {
    id: 'm3',
    title: 'Cricket Bats',
    prompt: 'Rahul buys 5 cricket bats for his team. The total bill is ₹3,500. How much does one bat cost?',
    missing: false,
    answer: 'Solvable! ₹3,500 ÷ 5 = ₹700 per bat.',
  },
  {
    id: 'm4',
    title: 'Idli Plates',
    prompt: 'A restaurant serves 125 plates of idlis in a day. Total earnings are ₹6,250. How many idlis are there in each plate?',
    missing: true,
    answer: 'Missing Clue! Earnings only tell us ₹50 per plate — NOT how many idlis sit on a plate!',
  },
];

// CH09-S05: Munshi Lal's Vegetable Market ledger verbatim (NCERT p. 134)
export const MUNSHI_LEDGER = [
  { id: 'radish', name: 'Radish', rate: 26, qty: 78, total: 2028, blank: 'total' },
  { id: 'potato', name: 'Potato', rate: 20, qty: 112, total: 2240, blank: 'qty' },
  { id: 'cabbage', name: 'Cabbage', rate: 32, qty: 56, total: 1792, blank: 'total' },
  { id: 'peas', name: 'Green peas', rate: 25, qty: 125, total: 3125, blank: 'rate' },
];

// CH09-S06: True/False & Fill-in-blank equalities verbatim (NCERT p. 135)
export const SEESAW_TF = [
  { id: 'tf1', leftText: '8 × 9', leftVal: 72, rightText: '70 + 2', rightVal: 72, isTrue: true },
  { id: 'tf2', leftText: '20 − 6', leftVal: 14, rightText: '7 × 3', rightVal: 21, isTrue: false },
  { id: 'tf3', leftText: '48 ÷ 3', leftVal: 16, rightText: '4 × 4', rightVal: 16, isTrue: true },
  { id: 'tf4', leftText: '89 − 9', leftVal: 80, rightText: '90 + 0', rightVal: 90, isTrue: false },
  { id: 'tf5', leftText: '25 + 10', leftVal: 35, rightText: '45 − 10', rightVal: 35, isTrue: true },
];

export const SEESAW_BLANKS = [
  { id: 'b1', template: '7 × 6 = __ + 17', target: 42, blank: 25, trap: 59, trapNote: '59 + 17 = 76, not 42! We want the side to match 42.' },
  { id: 'b2', template: '87 + 6 = __ × 31', target: 93, blank: 3, trap: 93, trapNote: '93 × 31 is huge! We need 3 × 31 = 93.' },
  { id: 'b3', template: '63 + __ = 74 − 4', target: 70, blank: 7, trap: 137, trapNote: 'Oops! "=" is a balance, not "add 63 + 74". Both sides must equal 70!' },
  { id: 'b4', template: '__ ÷ 9 = 16 ÷ 2', target: 8, blank: 72, trap: 16, trapNote: '16 ÷ 9 is not 8. We need 72 ÷ 9 = 8!' },
];
