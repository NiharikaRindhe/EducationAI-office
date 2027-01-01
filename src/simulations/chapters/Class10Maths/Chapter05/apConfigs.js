function lesson(id, num, title, equation, presets, presetEquations, extra = {}) {
  return {
    id,
    num,
    title,
    equation,
    presets,
    presetEquations,
    defaultPreset: presets[0].id,
    sliders: extra.sliders || [],
    presetValues: extra.presetValues || {},
    story: extra.story || [],
  };
}

function step(id, label, at, presets) {
  return { id, label, at, presets };
}

function slider(key, label, min, max, stepSize, defaultValue, presets, unit = '') {
  return {
    key,
    label,
    min,
    max,
    step: stepSize,
    defaultValue,
    unit,
    presets,
  };
}

const DETECTIVE_STORY = ['salary', 'squares', 'doubles', 'step6'];
const LINE_STORY = ['dec', 'const', 'half'];
const NTH_STORY = ['inc', 'dec', 'first'];
const RECON_STORY = ['worked', 'ex31', 'sameIdx'];
const RACE_STORY = ['meet13', 'sameD', 'nonInt'];
const TIMELINE_STORY = ['salary25', 'salary11', 'siVsCi'];
const SUM_STORY = ['negSum', 'evenDown', 'zeroCross'];
const TARGET_STORY = ['twoRoots', 'unknownD', 'constD0'];
const SAVINGS_STORY = ['birthday', 'prizes', 'negative'];
const STACK_STORY = ['logs200', 'roses'];
const POTATO_STORY = ['ncert10', 'race6'];
const SPIRAL_STORY = ['ncert13', 'fiveArcs'];
const OPTIONAL_STORY = ['ladder', 'houses', 'terrace'];

export const AP_SIMS = [
  lesson(
    'AP-01',
    1,
    'Pattern Detective',
    'Is d = aₖ₊₁ − aₖ constant?',
    [
      { id: 'salary', label: 'Salary +500' },
      { id: 'squares', label: 'Squares 1, 4, 9, 16' },
      { id: 'doubles', label: 'Doubles 2, 4, 8, 16' },
      { id: 'step6', label: '4, 10, 16, 22' },
    ],
    {
      salary: '8000, 8500, 9000, 9500  (AP, d = 500)',
      squares: '1, 4, 9, 16  (gaps 3, 5, 7 — not AP)',
      doubles: '2, 4, 8, 16  (gaps 2, 4, 8 — not AP)',
      step6: '4, 10, 16, 22  (AP, d = 6, next 28)',
    },
    {
      story: [
        step('cards', '1. See terms', 0, DETECTIVE_STORY),
        step('diffs', '2. Test gaps', 50, DETECTIVE_STORY),
        step('verdict', '3. Classify', 100, DETECTIVE_STORY),
      ],
    },
  ),
  lesson(
    'AP-02',
    2,
    'AP Number Line Builder',
    'a, a + d, a + 2d, a + 3d, ...',
    [
      { id: 'dec', label: '6, 3, 0, −3' },
      { id: 'const', label: '2, 2, 2, 2' },
      { id: 'half', label: '−1, −1/2, 0, 1/2' },
      { id: 'explore', label: 'Build your AP' },
    ],
    {
      dec: 'a = 6, d = −3  (decreasing AP)',
      const: 'a = 2, d = 0  (constant AP)',
      half: 'a = −1, d = 1/2  (fractional AP)',
      explore: 'a, a + d, a + 2d, ...  (choose a, d, n)',
    },
    {
      story: [
        step('start', '1. Start at a', 0, LINE_STORY),
        step('jump', '2. Jump by d', 55, LINE_STORY),
        step('terms', '3. Read terms', 100, LINE_STORY),
      ],
      sliders: [
        slider('a', 'First term (a)', -6, 8, 0.5, 2, ['explore']),
        slider('d', 'Common diff (d)', -4, 4, 0.5, 1.5, ['explore']),
        slider('count', 'Terms (n)', 2, 6, 1, 4, ['explore']),
      ],
      presetValues: {
        dec: { a: 6, d: -3, count: 4 },
        const: { a: 2, d: 0, count: 4 },
        half: { a: -1, d: 0.5, count: 4 },
        explore: { a: 2, d: 1.5, count: 4 },
      },
    },
  ),
  lesson(
    'AP-04',
    3,
    'Nth-Term Jump Machine',
    'aₙ = a + (n − 1)d',
    [
      { id: 'inc', label: '2, 7, 12, ... (a₁₀)' },
      { id: 'dec', label: '10, 7, 4, ... (a₃₀)' },
      { id: 'first', label: 'n = 1 (0 jumps)' },
      { id: 'explore', label: 'Choose a, d, n' },
    ],
    {
      inc: 'a₁₀ = 2 + (10 − 1)(5) = 47',
      dec: 'a₃₀ = 10 + (30 − 1)(−3) = −77',
      first: 'a₁ = 4 + (1 − 1)(3) = 4  (zero jumps)',
      explore: 'aₙ = a + (n − 1)d',
    },
    {
      story: [
        step('base', '1. Start at a', 0, NTH_STORY),
        step('hops', '2. Count n − 1 jumps', 55, NTH_STORY),
        step('land', '3. Land on aₙ', 100, NTH_STORY),
      ],
      sliders: [
        slider('a', 'First term (a)', -10, 15, 1, 2, ['explore']),
        slider('d', 'Common diff (d)', -5, 6, 1, 5, ['explore']),
        slider('n', 'Index (n)', 1, 15, 1, 6, ['explore']),
      ],
      presetValues: {
        inc: { a: 2, d: 5, n: 10 },
        dec: { a: 10, d: -3, n: 30 },
        first: { a: 4, d: 3, n: 1 },
        explore: { a: 2, d: 5, n: 6 },
      },
    },
  ),
  lesson(
    'AP-06',
    4,
    'Reconstruct the AP',
    'd = (aⱼ − aᵢ) / (j − i)',
    [
      { id: 'worked', label: 'a₃ = 5, a₇ = 9' },
      { id: 'ex31', label: 'a₁₁ = 38, a₁₆ = 73' },
      { id: 'sameIdx', label: 'Same index (i = j)' },
      { id: 'explore', label: 'Pick clues' },
    ],
    {
      worked: 'a₃ = 5, a₇ = 9  →  d = 1, a = 3',
      ex31: 'a₁₁ = 38, a₁₆ = 73  →  d = 7, a = −32, a₃₁ = 178',
      sameIdx: 'Duplicate index does not fix a unique AP',
      explore: 'Move index i, aᵢ, and a₇ (j = 7)',
    },
    {
      story: [
        step('clues', '1. Plot clues', 0, RECON_STORY),
        step('diff', '2. Find d', 50, RECON_STORY),
        step('first', '3. Find a', 100, RECON_STORY),
      ],
      sliders: [
        slider('i', 'Index i', 1, 7, 1, 3, ['explore']),
        slider('ai', 'Value aᵢ', -10, 30, 1, 5, ['explore']),
        slider('aj', 'Value a₇', -10, 40, 1, 13, ['explore']),
      ],
      presetValues: {
        worked: { i: 3, j: 7, ai: 5, aj: 9 },
        ex31: { i: 11, j: 16, ai: 38, aj: 73 },
        sameIdx: { i: 4, j: 4, ai: 7, aj: 12 },
        explore: { i: 3, j: 7, ai: 5, aj: 13 },
      },
    },
  ),
  lesson(
    'AP-09',
    5,
    'Two Progressions Race',
    'a₁ + (n − 1)d₁ = a₂ + (n − 1)d₂',
    [
      { id: 'meet13', label: 'Meet at n = 13' },
      { id: 'sameD', label: 'Same diff (gap 100)' },
      { id: 'nonInt', label: 'Non-integer cross' },
      { id: 'explore', label: 'Race two APs' },
    ],
    {
      meet13: '63, 65, 67, ...  meets  3, 10, 17, ...  at n = 13 (87)',
      sameD: 'Same d keeps gap = 100 at n = 100 and n = 1000',
      nonInt: '10, 12, ... and 3, 8, ... cross between integers (no match)',
      explore: 'AP₁ starts at 20; adjust d₁, a₂, d₂',
    },
    {
      story: [
        step('start', '1. Start gap', 0, RACE_STORY),
        step('race', '2. Advance n', 52, RACE_STORY),
        step('match', '3. Compare terms', 100, RACE_STORY),
      ],
      sliders: [
        slider('d1', 'Diff 1 (d₁)', 1, 6, 1, 2, ['explore']),
        slider('a2', 'Start 2 (a₂)', 0, 30, 2, 4, ['explore']),
        slider('d2', 'Diff 2 (d₂)', 1, 8, 1, 4, ['explore']),
      ],
      presetValues: {
        meet13: { a1: 63, d1: 2, a2: 3, d2: 7, nMax: 16 },
        sameD: { a1: 120, d1: 5, a2: 20, d2: 5, nMax: 14 },
        nonInt: { a1: 10, d1: 2, a2: 3, d2: 5, nMax: 10 },
        explore: { a1: 20, d1: 2, a2: 4, d2: 4, nMax: 14 },
      },
    },
  ),
  lesson(
    'AP-10',
    6,
    'Salary and Simple Interest Timeline',
    'Salary = a + (n − 1)d   vs   CI = P(1 + r/100)ⁿ',
    [
      { id: 'salary25', label: 'Salary ₹8000 + ₹500' },
      { id: 'salary11', label: 'Salary ₹5000 + ₹200' },
      { id: 'siVsCi', label: 'SI vs CI (8%)' },
      { id: 'explore', label: 'Explore SI vs CI' },
    ],
    {
      salary25: '₹8000 + ₹500/yr  →  Year 25 monthly salary = ₹20000',
      salary11: '₹5000 + ₹200/yr  →  Year 11 monthly salary = ₹7000',
      siVsCi: '₹1000 at 8%: SI adds ₹80/yr (AP), CI compounds (not AP)',
      explore: 'Compare Simple Interest (AP) vs Compound Balance',
    },
    {
      story: [
        step('y1', '1. Year 1', 0, TIMELINE_STORY),
        step('grow', '2. Step by year', 52, TIMELINE_STORY),
        step('compare', '3. Read year n', 100, TIMELINE_STORY),
      ],
      sliders: [
        slider('P', 'Principal (₹)', 1000, 5000, 500, 1000, ['explore']),
        slider('r', 'Rate (%)', 4, 15, 1, 8, ['explore'], '%'),
        slider('years', 'Years (n)', 5, 30, 1, 15, ['explore'], ' yr'),
      ],
      presetValues: {
        salary25: { a: 8000, d: 500, years: 25, P: 1000, r: 8 },
        salary11: { a: 5000, d: 200, years: 11, P: 1000, r: 8 },
        siVsCi: { a: 1000, d: 80, years: 30, P: 1000, r: 8 },
        explore: { a: 1000, d: 80, years: 15, P: 1000, r: 8 },
      },
    },
  ),
  lesson(
    'AP-12',
    7,
    'AP Sum and Running Total Lab',
    'Sₙ = n/2 [2a + (n − 1)d] = n(a + aₙ)/2',
    [
      { id: 'negSum', label: '8, 3, −2, ... (S₂₂)' },
      { id: 'evenDown', label: '34 + 32 + ... + 10' },
      { id: 'zeroCross', label: '12, 8, 4, 0, −4, ...' },
      { id: 'explore', label: 'Change a, d, n' },
    ],
    {
      negSum: '8, 3, −2, ... to 22 terms  →  S₂₂ = −979',
      evenDown: '34 + 32 + ... + 10  →  n = 13, S₁₃ = 286',
      zeroCross: 'Negative terms pull the running sum Sₙ back down',
      explore: 'Compare term aₙ and running sum Sₙ',
    },
    {
      story: [
        step('terms', '1. Terms aₙ', 0, SUM_STORY),
        step('accum', '2. Running Sₙ', 55, SUM_STORY),
        step('formula', '3. Check formula', 100, SUM_STORY),
      ],
      sliders: [
        slider('a', 'First term (a)', -10, 20, 2, 8, ['explore']),
        slider('d', 'Common diff (d)', -6, 6, 1, -3, ['explore']),
        slider('n', 'Terms (n)', 1, 15, 1, 8, ['explore']),
      ],
      presetValues: {
        negSum: { a: 8, d: -5, n: 22 },
        evenDown: { a: 34, d: -2, n: 13 },
        zeroCross: { a: 12, d: -4, n: 10 },
        explore: { a: 8, d: -3, n: 8 },
      },
    },
  ),
  lesson(
    'AP-14',
    8,
    'Target Sum and Unknown Parameters',
    'd n² + (2a − d)n − 2S = 0',
    [
      { id: 'twoRoots', label: 'Sum 78 (n = 4, 13)' },
      { id: 'unknownD', label: 'a = 5, l = 45, S = 400' },
      { id: 'constD0', label: 'd = 0 (6n = 30)' },
      { id: 'explore', label: 'Hit target S' },
    ],
    {
      twoRoots: '24, 21, 18, ...  reaches S = 78 at n = 4 and n = 13',
      unknownD: 'a = 5, l = 45, S = 400  →  n = 16, d = 8/3',
      constD0: 'd = 0, a = 6, S = 30  →  6n = 30  →  n = 5',
      explore: 'a = 24; adjust target sum S and step d',
    },
    {
      story: [
        step('eq', '1. Form equation', 0, TARGET_STORY),
        step('solve', '2. Solve roots', 55, TARGET_STORY),
        step('check', '3. Filter n ∈ ℕ', 100, TARGET_STORY),
      ],
      sliders: [
        slider('S', 'Target sum (S)', 24, 120, 3, 78, ['explore']),
        slider('d', 'Common diff (d)', -4, 4, 1, -3, ['explore']),
      ],
      presetValues: {
        twoRoots: { a: 24, d: -3, S: 78 },
        unknownD: { a: 5, l: 45, S: 400, d: 8 / 3, n: 16 },
        constD0: { a: 6, d: 0, S: 30 },
        explore: { a: 24, d: -3, S: 78 },
      },
    },
  ),
  lesson(
    'AP-15',
    9,
    'Savings Box and Cash Prizes',
    'aₙ = a + (n − 1)d   and   Sₙ = n/2 [2a + (n − 1)d]',
    [
      { id: 'birthday', label: 'Birthday savings' },
      { id: 'prizes', label: '7 cash prizes' },
      { id: 'negative', label: 'Negative check' },
      { id: 'explore', label: 'Design plan' },
    ],
    {
      birthday: '₹100 first, +₹50/yr  →  21 birthdays = ₹12600',
      prizes: '7 prizes, −₹20 step, total ₹700  →  ₹160 down to ₹40',
      negative: 'Too small a makes late prizes negative (invalid)',
      explore: 'Choose first amount a, step d, and count n',
    },
    {
      story: [
        step('first', '1. First payment', 0, SAVINGS_STORY),
        step('step', '2. Each step', 50, SAVINGS_STORY),
        step('total', '3. Total Sₙ', 100, SAVINGS_STORY),
      ],
      sliders: [
        slider('a', 'First (₹)', 50, 250, 10, 100, ['explore']),
        slider('d', 'Step (₹)', -30, 50, 10, 50, ['explore']),
        slider('n', 'Count (n)', 3, 12, 1, 7, ['explore']),
      ],
      presetValues: {
        birthday: { a: 100, d: 50, n: 21 },
        prizes: { a: 160, d: -20, n: 7 },
        negative: { a: 80, d: -20, n: 7 },
        explore: { a: 100, d: 50, n: 7 },
      },
    },
  ),
  lesson(
    'AP-16',
    10,
    'Log Stack and Flower Bed Designer',
    'Row k = a + (k − 1)d   (all row counts > 0)',
    [
      { id: 'logs200', label: '200 logs stack' },
      { id: 'roses', label: 'Rose bed (23 to 5)' },
      { id: 'explore', label: 'Build log stack' },
    ],
    {
      logs200: '200 logs, bottom 20, d = −1  →  16 rows, top 5 (n = 25 invalid)',
      roses: '23, 21, ..., 5 roses  →  10 rows, 140 plants',
      explore: 'Adjust bottom row a and rows n (d = −1)',
    },
    {
      story: [
        step('bottom', '1. Bottom row', 0, STACK_STORY),
        step('stack', '2. Stack rows', 55, STACK_STORY),
        step('reject', '3. Physical check', 100, STACK_STORY),
      ],
      sliders: [
        slider('a', 'Bottom row (a)', 10, 24, 1, 20, ['explore']),
        slider('n', 'Rows (n)', 1, 22, 1, 16, ['explore']),
      ],
      presetValues: {
        logs200: { a: 20, d: -1, n: 16, target: 200 },
        roses: { a: 23, d: -2, n: 10, target: 140 },
        explore: { a: 20, d: -1, n: 16, target: 200 },
      },
    },
  ),
  lesson(
    'AP-17',
    11,
    'Potato Race Distance Simulator',
    'Total distance = 2 Sₙ = n [2a + (n − 1)d]',
    [
      { id: 'ncert10', label: '10 potatoes (370 m)' },
      { id: 'race6', label: '6 potatoes (108 m)' },
      { id: 'explore', label: 'Set up race' },
    ],
    {
      ncert10: '10 potatoes at 5, 8, ..., 32 m  →  Total = 2 × 185 = 370 m',
      race6: '6 potatoes at 4, 6, ..., 14 m  →  Total = 2 × 54 = 108 m',
      explore: 'Adjust first distance a, spacing d, and count n',
    },
    {
      story: [
        step('place', '1. Place potatoes', 0, POTATO_STORY),
        step('run', '2. Out and back', 55, POTATO_STORY),
        step('sum', '3. 2 × Sₙ total', 100, POTATO_STORY),
      ],
      sliders: [
        slider('a', 'First (a)', 2, 8, 1, 5, ['explore'], ' m'),
        slider('d', 'Spacing (d)', 1, 5, 1, 3, ['explore'], ' m'),
        slider('n', 'Potatoes (n)', 2, 10, 1, 6, ['explore']),
      ],
      presetValues: {
        ncert10: { a: 5, d: 3, n: 10 },
        race6: { a: 4, d: 2, n: 6 },
        explore: { a: 5, d: 3, n: 6 },
      },
    },
  ),
  lesson(
    'AP-18',
    12,
    'Semicircle Spiral Builder',
    'Arc total = π(r₁ + r₂ + ... + rₙ) = π Sₙ',
    [
      { id: 'ncert13', label: '13 arcs (143 cm)' },
      { id: 'fiveArcs', label: '5 arcs (15π cm)' },
      { id: 'explore', label: 'Build spiral' },
    ],
    {
      ncert13: '13 arcs, r₁ = 0.5, d = 0.5  →  45.5π = 143 cm (π = 22/7)',
      fiveArcs: '5 arcs, radii 1..5 cm  →  15π cm',
      explore: 'Change first radius r₁, step d, and arc count n',
    },
    {
      story: [
        step('radii', '1. Radii AP', 0, SPIRAL_STORY),
        step('arcs', '2. Alternate centres', 55, SPIRAL_STORY),
        step('total', '3. Sum curved arcs', 100, SPIRAL_STORY),
      ],
      sliders: [
        slider('r0', 'First radius (r₁)', 0.5, 2, 0.5, 0.5, ['explore'], ' cm'),
        slider('d', 'Step (d)', 0.5, 2, 0.5, 0.5, ['explore'], ' cm'),
        slider('n', 'Arcs (n)', 2, 13, 1, 8, ['explore']),
      ],
      presetValues: {
        ncert13: { r0: 0.5, d: 0.5, n: 13 },
        fiveArcs: { r0: 1, d: 1, n: 5 },
        explore: { r0: 0.5, d: 0.5, n: 8 },
      },
    },
  ),
  lesson(
    'AP-19',
    13,
    'Optional AP Engineering and Balance Challenges',
    'Optional Ex. 5.4: Ladder, Houses, Terrace',
    [
      { id: 'ladder', label: 'Ladder rungs' },
      { id: 'houses', label: 'Houses 1–49' },
      { id: 'terrace', label: 'Terrace volume' },
      { id: 'explore', label: 'Test house x' },
    ],
    {
      ladder: '250 cm span / 25 cm + 1 = 11 rungs  →  385 cm wood',
      houses: 'Houses 1–49 balance at x = 35  (S₃₄ = S₄₉ − S₃₅ = 595)',
      terrace: '15 steps, rise 1/4 m, tread 1/2 m, width 50 m  →  750 m³',
      explore: 'Move house x (1–49) to balance left and right sums',
    },
    {
      story: [
        step('setup', '1. Geometry', 0, OPTIONAL_STORY),
        step('ap', '2. AP sum', 55, OPTIONAL_STORY),
        step('verify', '3. Check answer', 100, OPTIONAL_STORY),
      ],
      sliders: [
        slider('x', 'House x', 2, 48, 1, 35, ['explore']),
      ],
      presetValues: {
        ladder: { spanCm: 250, spacingCm: 25, bottomCm: 45, topCm: 25 },
        houses: { totalHouses: 49, x: 35 },
        terrace: { steps: 15, rise: 0.25, tread: 0.5, width: 50 },
        explore: { totalHouses: 49, x: 35 },
      },
    },
  ),
];

function visibleForPreset(items, preset) {
  return (items || []).filter((item) => !item.presets || item.presets.includes(preset));
}

export function getVisibleApSliders(sim, state) {
  return visibleForPreset(sim.sliders, state?.preset);
}

export function getVisibleApStory(sim, state) {
  return visibleForPreset(sim.story, state?.preset);
}

export function clampApValue(control, raw) {
  if (!control || control.min == null || control.max == null) return raw;
  const stepSize = control.step || 1;
  const steps = Math.round((Number(raw) - control.min) / stepSize);
  const snapped = control.min + steps * stepSize;
  const decimals = (String(stepSize).split('.')[1] || '').length;
  return Number(Math.min(control.max, Math.max(control.min, snapped)).toFixed(decimals));
}

function withStoryProgress(sim, preset, values) {
  const story = getVisibleApStory(sim, { preset });
  if (story.length) values.progress = story[story.length - 1].at;
  else delete values.progress;
  return values;
}

export function getInitialApState(sim) {
  const values = {};
  (sim.sliders || []).forEach((item) => {
    values[item.key] = item.defaultValue;
  });
  const preset = sim.defaultPreset;
  Object.assign(values, sim.presetValues?.[preset] || {});
  return { preset, values: withStoryProgress(sim, preset, values) };
}

export function applyApPreset(sim, prev, presetId) {
  const values = { ...prev.values, ...(sim.presetValues?.[presetId] || {}) };
  return { preset: presetId, values: withStoryProgress(sim, presetId, values) };
}
