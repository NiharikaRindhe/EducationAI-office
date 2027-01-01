export const CH10_SIMS = [
  {
    id: 'CH10-S01',
    title: 'Fold, Snip & Unfold Paper Cutouts',
    topic: 'p. 136 · Mirror Folds & Letter Trays',
    bookPage: 1,
  },
  {
    id: 'CH10-S02',
    title: 'Spin the Firki, Letters & Numbers',
    topic: 'pp. 137–138 · ¼ / ½ / ¾ Turns & Whole Numbers',
    bookPage: 2,
  },
  {
    id: 'CH10-S03',
    title: 'Fix the Broken Spin Design',
    topic: 'p. 139 · Half/Quarter Repair & Snap Count',
    bookPage: 4,
  },
  {
    id: 'CH10-S04',
    title: 'Pattern Studio & Symmetry Sorting Trays',
    topic: 'pp. 139–141 · Mandalas, Borders & 4 Trays',
    bookPage: 5,
  },
  {
    id: 'CH10-S05',
    title: 'Rajasthan Block & Vegetable Print Studio',
    topic: 'pp. 140–141 · Flip-Stamps, Designs A/B & Cloth',
    bookPage: 5,
  },
];

// CH10-S01: Block-font letter symmetry cards (p. 136)
// folds: 1 (one fold line), 2 (two perpendicular folds), 0 (no fold line)
export const LETTER_CARDS = [
  { id: 'E', folds: 1, axis: 'horizontal', note: 'Block E folds neatly across the middle (horizontal)!' },
  { id: 'N', folds: 0, axis: 'none', spins: true, note: 'Oops! N flips backwards on every fold — even though it spins ½ turn nicely!' },
  { id: 'X', folds: 2, axis: 'both', spins: true, note: 'Block X folds BOTH vertically and horizontally (and matches at ½ turn)!' },
  { id: 'T', folds: 1, axis: 'vertical', note: 'Block T folds straight down the middle (vertical)!' },
  { id: 'K', folds: 1, axis: 'horizontal', note: 'Symmetric block K folds across the middle (horizontal) — font dependent!' },
  { id: 'V', folds: 1, axis: 'vertical', note: 'Block V folds straight down the middle (vertical)!' },
  { id: 'O', folds: 2, axis: 'both', spins: true, note: 'Block O folds both ways (and stays matching as you spin it)!' },
];

// CH10-S02: Digits 0–9 symmetry data for crisp symmetric geometric block glyphs (p. 138)
// Explicitly note font dependence! Includes two styles of '1'.
export const DIGIT_ITEMS = [
  { id: '0', label: '0', fold: true, spinHalf: true, note: 'Symmetric oval 0 folds vertically & horizontally AND matches at ½ turn.' },
  { id: '1_plain', label: '1 (stick)', glyph: 'I', fold: true, spinHalf: true, note: 'Plain stick 1 folds both ways AND matches at ½ turn!' },
  { id: '1_hook', label: '1 (hook)', glyph: '1', fold: false, spinHalf: false, note: 'Hook-and-foot 1 has NO fold and NO ½-turn match — font changes symmetry!' },
  { id: '2', label: '2', fold: false, spinHalf: false, note: '2 has no fold match and no ½-turn match.' },
  { id: '3', label: '3', fold: true, spinHalf: false, note: 'Symmetric block 3 folds horizontally, but does NOT match at ½ turn!' },
  { id: '4', label: '4', fold: false, spinHalf: false, note: '4 has no fold match and no ½-turn match.' },
  { id: '5', label: '5', fold: false, spinHalf: false, note: '5 has no fold match and no ½-turn match.' },
  { id: '6', label: '6', fold: false, spinHalf: false, lookAlike: '9', note: 'Spinning 6 by ½ turn turns it into 9 — looking like a different digit is NOT matching itself!' },
  { id: '7', label: '7', fold: false, spinHalf: false, note: '7 has no fold match and no ½-turn match.' },
  { id: '8', label: '8', fold: true, spinHalf: true, note: 'Symmetric double-loop 8 folds both ways AND matches at ½ turn!' },
  { id: '9', label: '9', fold: false, spinHalf: false, lookAlike: '6', note: 'Spinning 9 by ½ turn turns it into 6 — a look-alike pair, NOT self-symmetry!' },
];

// CH10-S04: Symmetry Sorting Categories (pp. 140–141)
// Disclose "Neither" is an added teaching aid beyond the 3 textbook trays.
export const SYMMETRY_TRAYS = [
  { id: 'spin', label: 'Spin Only', badge: '★ only' },
  { id: 'fold', label: 'Fold Only', badge: '✓ only' },
  { id: 'both', label: 'Both', badge: '✓ + ★' },
  { id: 'neither', label: 'Neither (teaching aid)', badge: 'no ✓ / no ★' },
];

// CH10-S05: Visually verified Rajasthan block matching pairs from NCERT p. 140
export const BLOCK_PAIRS = [
  { blockId: 'i', blockName: 'Paisley (i)', printId: 'c', printName: 'Print (c) — Scalloped paisley' },
  { blockId: 'ii', blockName: 'Lotus (ii)', printId: 'd', printName: 'Print (d) — Yellow lotus' },
  { blockId: 'iii', blockName: 'Rosette (iii)', printId: 'a', printName: 'Print (a) — Blue rosette' },
  { blockId: 'iv', blockName: 'Fan Arch (iv)', printId: 'e', printName: 'Print (e) — Red fan arch (example)' },
  { blockId: 'v', blockName: 'Leafy Vine (v)', printId: 'b', printName: 'Print (b) — Green leafy vine' },
];
