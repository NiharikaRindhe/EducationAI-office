const STORY = {
  fair: ['akhila20', 'budget30', 'try24'],
  plot: ['ex1', 'ex2', 'vert', 'horiz'],
  meet: ['worked', 'sumdiff', 'slopes'],
  kind: ['coincident', 'parallel', 'intersect', 'axesPar', 'axesCoin', 'axesInt'],
  match: ['coincident', 'parallel', 'intersect'],
  shop: ['stationery', 'bank2000', 'bank750'],
  ages: ['aftab', 'nuri'],
  tariff: ['taxi', 'library'],
  shape: ['garden36', 'garden30', 'angles'],
};

function lesson(id, num, title, equation, idea, presets, presetEquations, extra = {}) {
  return {
    id,
    num,
    title,
    equation,
    idea,
    presets,
    presetEquations,
    defaultPreset: presets[0].id,
    sliders: extra.sliders || [],
    presetValues: extra.presetValues || {},
    story: extra.story || [],
    shortcuts: extra.shortcuts || [],
  };
}

function step(id, label, at, hint, presets) {
  return { id, label, at, hint, presets };
}

function tune(key, label, help, min, max, stepSize, defaultValue, choices, presets, unit = '') {
  return {
    key,
    label,
    help,
    min,
    max,
    step: stepSize,
    defaultValue,
    unit,
    ui: 'stepper',
    choices,
    presets,
  };
}

const chip = (value, label = String(value)) => ({ value, label });

export const LE_SIMS = [
  lesson(
    'LE-01',
    1,
    'Fairground Budget Builder',
    'y = x/2 and 3x + 4y = 20',
    'Two rules must both be true: games are half the rides, and the money matches the budget.',
    [
      { id: 'akhila20', label: '₹20 fair' },
      { id: 'budget30', label: '₹30 fair' },
      { id: 'try24', label: 'Test (2, 4)' },
      { id: 'explore', label: 'Pick counts' },
    ],
    {
      akhila20: 'y = x/2    and    3x + 4y = 20',
      budget30: 'y = x/2    and    3x + 4y = 30',
      try24: 'Does x = 2 and y = 4 fit both rules?',
      explore: 'Budget ₹20. Change rides (x) and games (y).',
    },
    {
      story: [
        step('empty', '1. Empty stall', 0, 'Nothing is bought yet. Both rules are still open.', STORY.fair),
        step('count', '2. Count up', 42, 'Rides and games fill in. Watch the cost grow.', STORY.fair),
        step('check', '3. Check both', 100, 'A pair works only when the ratio and the budget are both exact.', STORY.fair),
      ],
      sliders: [
        tune('x', 'Rides (x)', 'Each ride costs ₹3.', 0, 10, 1, 4, [0, 2, 4, 6, 8, 10].map((n) => chip(n)), ['explore']),
        tune('y', 'Games (y)', 'Each game costs ₹4. This should be half the rides.', 0, 8, 1, 2, [0, 1, 2, 3, 4, 6, 8].map((n) => chip(n)), ['explore']),
      ],
      shortcuts: [
        { id: 'fit', label: '4 rides, 2 games', presets: ['explore'], values: { x: 4, y: 2 } },
        { id: 'six', label: '6 rides, 3 games', presets: ['explore'], values: { x: 6, y: 3 } },
        { id: 'fail', label: 'Try (2, 4)', presets: ['explore'], values: { x: 2, y: 4 } },
        { id: 'zero', label: 'Clear', presets: ['explore'], values: { x: 0, y: 0 } },
      ],
      presetValues: { explore: { x: 4, y: 2 } },
    },
  ),
  lesson(
    'LE-02',
    2,
    'Equation-to-Line Plotting Lab',
    'Every point on the line fits the equation',
    'Every point on the straight line is a solution of the equation.',
    [
      { id: 'ex1', label: 'x + 3y = 6' },
      { id: 'ex2', label: '2x + y = 4' },
      { id: 'vert', label: 'Vertical x = 3' },
      { id: 'horiz', label: 'Horizontal y = 2' },
      { id: 'probe', label: 'Move a point' },
    ],
    {
      ex1: 'x + 3y = 6',
      ex2: '2x + y = 4',
      vert: 'x = 3',
      horiz: 'y = 2',
      probe: 'x + 3y = 6',
    },
    {
      story: [
        step('one', '1. First point', 0, 'One point is not enough to draw the line.', STORY.plot),
        step('two', '2. Second point', 30, 'A second, different point fixes the direction.', STORY.plot),
        step('line', '3. Draw the line', 80, 'Join the two points with a straight line.', STORY.plot),
        step('third', '4. Check another', 100, 'A third point on the line also fits the equation.', STORY.plot),
      ],
      sliders: [
        tune(
          'px',
          'x value',
          'y is worked out so the point stays on x + 3y = 6.',
          -3,
          6,
          1,
          3,
          [-2, 0, 2, 3, 4, 6].map((n) => chip(n)),
          ['probe'],
        ),
      ],
      presetValues: { probe: { px: 3 } },
    },
  ),
  lesson(
    'LE-03',
    3,
    'Intersection Finder',
    'The shared point makes both equations true',
    'The solution is the single point that lies on both lines.',
    [
      { id: 'worked', label: 'x + 3y = 6' },
      { id: 'sumdiff', label: 'x + y = 5' },
      { id: 'slopes', label: 'Two slopes' },
      { id: 'probe', label: 'Move the dot' },
    ],
    {
      worked: 'x + 3y = 6    and    2x − 3y = 12',
      sumdiff: 'x + y = 5    and    x − y = 1',
      slopes: 'y = 2x − 2    and    y = 4x − 4',
      probe: 'x + y = 5    and    x − y = 1',
    },
    {
      story: [
        step('l1', '1. First line', 16, 'Only the first line is drawn.', STORY.meet),
        step('l2', '2. Second line', 48, 'Now both lines are on the grid.', STORY.meet),
        step('hit', '3. Where they meet', 100, 'The dot sits on both lines. That point is the solution.', STORY.meet),
      ],
      sliders: [
        tune('px', 'x', 'Move across.', 0, 6, 1, 2, [0, 1, 2, 3, 5, 6].map((n) => chip(n)), ['probe']),
        tune('py', 'y', 'Move up. Both bars read 0 only at the solution.', 0, 5, 1, 3, [0, 1, 2, 3, 4, 5].map((n) => chip(n)), ['probe']),
      ],
      shortcuts: [
        { id: 'on1', label: '(0, 5)', presets: ['probe'], values: { px: 0, py: 5 } },
        { id: 'on2', label: '(2, 1)', presets: ['probe'], values: { px: 2, py: 1 } },
        { id: 'off', label: '(2, 3)', presets: ['probe'], values: { px: 2, py: 3 } },
        { id: 'ans', label: '(3, 2)', presets: ['probe'], values: { px: 3, py: 2 } },
      ],
      presetValues: { probe: { px: 2, py: 3 } },
    },
  ),
  lesson(
    'LE-04',
    4,
    'Intersecting, Parallel or Coincident?',
    'Compare the two lines',
    'Two lines either cross once, never meet, or are the same line.',
    [
      { id: 'coincident', label: 'Same line' },
      { id: 'parallel', label: 'Parallel' },
      { id: 'intersect', label: 'Crossing' },
      { id: 'axesPar', label: 'x = 2 and x = 3' },
      { id: 'axesCoin', label: 'x = 2 twice' },
      { id: 'axesInt', label: 'x = 2 and y = 3' },
      { id: 'explore', label: 'Change line 2' },
    ],
    {
      coincident: 'x + 2y = 4    and    2x + 4y = 8',
      parallel: 'x + 2y = 4    and    2x + 4y = 12',
      intersect: 'x + 2y = 4    and    x − y = 1',
      axesPar: 'x = 2    and    x = 3',
      axesCoin: 'x = 2    and    2x = 4',
      axesInt: 'x = 2    and    y = 3',
      explore: 'Line 1 is x + 2y = 4. Change line 2.',
    },
    {
      story: [
        step('one', '1. Line 1', 12, 'Start with the first line.', STORY.kind),
        step('two', '2. Line 2', 50, 'The second line is drawn on top.', STORY.kind),
        step('name', '3. Name it', 100, 'Crossing means one solution. Parallel means none. The same line means infinitely many.', STORY.kind),
      ],
      sliders: [
        tune('a2', 'x part (a₂)', 'How many x are in line 2.', -4, 4, 1, 2, [-2, -1, 0, 1, 2, 4].map((n) => chip(n)), ['explore']),
        tune('b2', 'y part (b₂)', 'How many y are in line 2.', -4, 6, 1, 4, [-2, 0, 1, 2, 4].map((n) => chip(n)), ['explore']),
        tune('c2', 'Total (c₂)', 'The number on the right of line 2.', -8, 14, 1, 8, [0, 4, 8, 12].map((n) => chip(n)), ['explore']),
      ],
      shortcuts: [
        { id: 'same', label: 'Same line', presets: ['explore'], values: { a2: 2, b2: 4, c2: 8 } },
        { id: 'parallel', label: 'Parallel', presets: ['explore'], values: { a2: 2, b2: 4, c2: 12 } },
        { id: 'cross', label: 'Crossing', presets: ['explore'], values: { a2: 1, b2: -1, c2: 1 } },
        { id: 'vertical', label: 'Vertical', presets: ['explore'], values: { a2: 1, b2: 0, c2: 3 } },
      ],
      presetValues: { explore: { a2: 2, b2: 4, c2: 8 } },
    },
  ),
  lesson(
    'LE-06',
    5,
    'Build a Matching Line',
    'Build a second line for a chosen relationship',
    'A second line can copy the first, stay parallel, or cross it.',
    [
      { id: 'coincident', label: 'Same line' },
      { id: 'parallel', label: 'Parallel' },
      { id: 'intersect', label: 'Crossing' },
      { id: 'practice', label: 'Practice' },
      { id: 'build', label: 'Build your own' },
    ],
    {
      coincident: '2x + 3y = 8    and    4x + 6y = 16',
      parallel: '2x + 3y = 8    and    4x + 6y = 12',
      intersect: '2x + 3y = 8    and    x + y = 3',
      practice: 'Given x − y = 2',
      build: 'Line 1 is 2x + 3y = 8. Build line 2.',
    },
    {
      story: [
        step('given', '1. Given line', 8, 'The teal line stays fixed.', STORY.match),
        step('second', '2. Second line', 55, 'The amber line is the one you compare.', STORY.match),
        step('result', '3. Result', 100, 'Same multiples make one line. A different total makes a parallel line.', STORY.match),
        step('same', '1. Same line', 10, '3x − 3y = 6 is just 3 times x − y = 2.', ['practice']),
        step('para', '2. Parallel', 50, 'x − y = 5 has the same x and y parts, but a new total.', ['practice']),
        step('cross', '3. Crossing', 90, 'x + y = 4 uses a different mix, so the lines meet.', ['practice']),
      ],
      sliders: [
        tune('a2', 'x part (a₂)', 'How many x are in your line.', -4, 6, 1, 4, [-2, 0, 1, 2, 4, 6].map((n) => chip(n)), ['build']),
        tune('b2', 'y part (b₂)', 'How many y are in your line.', -4, 6, 1, 6, [-3, -1, 0, 1, 3, 6].map((n) => chip(n)), ['build']),
        tune('c2', 'Total (c₂)', 'The number on the right. Change only this to slide a parallel line.', -6, 18, 1, 16, [6, 8, 12, 16].map((n) => chip(n)), ['build']),
      ],
      shortcuts: [
        { id: 'same', label: 'Same line', presets: ['build'], values: { a2: 4, b2: 6, c2: 16 } },
        { id: 'parallel', label: 'Parallel', presets: ['build'], values: { a2: 4, b2: 6, c2: 12 } },
        { id: 'cross', label: 'Crossing', presets: ['build'], values: { a2: 1, b2: 1, c2: 3 } },
      ],
      presetValues: { build: { a2: 4, b2: 6, c2: 16 } },
    },
  ),
  lesson(
    'LE-07',
    6,
    'Graph Triangle Constructor',
    'A triangle made by two lines and the x-axis',
    'The triangle corners are the two x-intercepts and the point where the lines cross.',
    [
      { id: 'ncert', label: 'Textbook' },
      { id: 'symmetric', label: 'Symmetric' },
      { id: 'nobound', label: 'No triangle' },
    ],
    {
      ncert: 'x − y + 1 = 0    and    3x + 2y − 12 = 0',
      symmetric: 'y = x + 2    and    y = −x + 4',
      nobound: 'x − y = −2    and    x − y = 2',
    },
    {
      story: [
        step('lines', '1. Two lines', 22, 'Draw both lines first.', ['ncert', 'symmetric', 'nobound']),
        step('corners', '2. Corners', 62, 'Look for the x-intercepts and the crossing.', ['ncert', 'symmetric', 'nobound']),
        step('shade', '3. The region', 100, 'Shade the triangle. Parallel lines never close one.', ['ncert', 'symmetric', 'nobound']),
      ],
    },
  ),
  lesson(
    'LE-11',
    7,
    'Three Methods, One Answer',
    'Graph, substitution, and elimination agree',
    'Graph, substitution, and elimination all find the same solution.',
    [
      { id: 'integer', label: 'Whole numbers' },
      { id: 'fraction', label: 'Fraction answer' },
      { id: 'subView', label: 'Substitution' },
      { id: 'elimView', label: 'Elimination' },
    ],
    {
      integer: '3x + 4y = 10    and    2x − 2y = 2',
      fraction: 'x + y = 5    and    2x − 3y = 4',
      subView: 'y = 5 − x goes into 2x − 3y = 4',
      elimView: 'Add the equations so y cancels',
    },
    {
      story: [
        step('graph', '1. The graph', 18, 'The crossing is the solution. A fraction can sit between grid lines.', ['integer', 'fraction', 'subView', 'elimView']),
        step('work', '2. The algebra', 58, 'Substitution replaces one letter. Elimination cancels one letter.', ['integer', 'fraction', 'subView', 'elimView']),
        step('exact', '3. Same answer', 100, 'All three methods agree. The graph reading can be slightly off.', ['integer', 'fraction', 'subView', 'elimView']),
      ],
    },
  ),
  lesson(
    'LE-12',
    8,
    'Smart Shop and Bank Counter',
    'Two totals find both unknowns',
    'Two different totals are enough to find both unknown numbers.',
    [
      { id: 'stationery', label: 'Pencils and pens' },
      { id: 'bank2000', label: '₹2000 in notes' },
      { id: 'bank750', label: '₹750 in notes' },
      { id: 'cashier', label: 'You count' },
    ],
    {
      stationery: '5x + 7y = 50    and    7x + 5y = 46',
      bank2000: 'x + y = 25    and    50x + 100y = 2000',
      bank750: 'x + y = 10    and    50x + 100y = 750',
      cashier: '25 notes. ₹50 notes are x. The rest are ₹100.',
    },
    {
      story: [
        step('clues', '1. Read the clues', 8, 'Each receipt, or each rule, is one equation.', STORY.shop),
        step('fill', '2. Fill them in', 48, 'The amounts start to appear.', STORY.shop),
        step('answer', '3. Both numbers', 100, 'Check the pair in both equations.', STORY.shop),
      ],
      sliders: [
        tune(
          'notes50',
          '₹50 notes',
          'The other notes are ₹100. There are 25 notes in all.',
          0,
          25,
          1,
          10,
          [0, 5, 10, 15, 20, 25].map((n) => chip(n)),
          ['cashier'],
        ),
      ],
      shortcuts: [
        { id: 'none', label: 'No ₹50 notes', presets: ['cashier'], values: { notes50: 0 } },
        { id: 'ten', label: '10 × ₹50', presets: ['cashier'], values: { notes50: 10 } },
        { id: 'all', label: 'All ₹50 notes', presets: ['cashier'], values: { notes50: 25 } },
      ],
      presetValues: { cashier: { notes50: 10 } },
    },
  ),
  lesson(
    'LE-13',
    9,
    'Time Travel Age Simulator',
    'Both ages change by the same number of years',
    'Both ages change by the same number of years, so the gap between them stays the same.',
    [
      { id: 'aftab', label: 'Aftab and daughter' },
      { id: 'nuri', label: 'Nuri and son' },
      { id: 'timeline', label: 'Move the year' },
    ],
    {
      aftab: 'Aftab and his daughter',
      nuri: 'Nuri and her son',
      timeline: 'Move the year',
    },
    {
      story: [
        step('past', '1. Years ago', 0, 'Go to the past clue and compare the ages.', STORY.ages),
        step('now', '2. Today', 55, 'Today is t = 0. The age gap is already fixed.', STORY.ages),
        step('later', '3. Years later', 100, 'The future clue uses the same two people, both older by the same amount.', STORY.ages),
      ],
      sliders: [
        tune(
          'offset',
          'Year shift',
          'Negative is the past. Zero is today. Positive is the future.',
          -7,
          10,
          1,
          0,
          [chip(-7, '−7'), chip(-3, '−3'), chip(0, '0'), chip(3, '+3'), chip(10, '+10')],
          ['timeline'],
          ' yr',
        ),
      ],
      shortcuts: [
        { id: 'ago', label: '7 years ago', presets: ['timeline'], values: { offset: -7 } },
        { id: 'today', label: 'Today', presets: ['timeline'], values: { offset: 0 } },
        { id: 'soon', label: '3 years later', presets: ['timeline'], values: { offset: 3 } },
        { id: 'later', label: '10 years later', presets: ['timeline'], values: { offset: 10 } },
      ],
      presetValues: { timeline: { offset: 0 } },
    },
  ),
  lesson(
    'LE-14',
    10,
    'Taxi and Library Tariff Lab',
    'Bill = fixed charge + rate × use',
    'The bill is a fixed charge plus a rate times how much you use.',
    [
      { id: 'taxi', label: 'Taxi fare' },
      { id: 'library', label: 'Library fine' },
      { id: 'taxiTrip', label: 'Choose the km' },
      { id: 'libTrip', label: 'Choose the days' },
    ],
    {
      taxi: '10 km costs ₹105. 15 km costs ₹155.',
      library: '7 days cost ₹27. 5 days cost ₹21.',
      taxiTrip: 'Opening fee ₹5, then ₹10 per km.',
      libTrip: '₹15 covers the first 3 days, then ₹3 each extra day.',
    },
    {
      story: [
        step('short', '1. Set off', 0, 'The fixed charge is paid once, before the distance or the extra days.', STORY.tariff),
        step('both', '2. Compare trips', 100, 'The gap between two bills is the rate times the extra use.', STORY.tariff),
      ],
      sliders: [
        tune(
          'distance',
          'Distance',
          'Total = ₹5 + ₹10 × km.',
          1,
          30,
          1,
          10,
          [5, 10, 15, 20, 25, 30].map((n) => chip(n, `${n} km`)),
          ['taxiTrip'],
          ' km',
        ),
        tune(
          'days',
          'Days kept',
          'The first 3 days are inside the ₹15. Only days after that add ₹3.',
          3,
          12,
          1,
          7,
          [3, 5, 7, 9, 12].map((n) => chip(n, `${n} d`)),
          ['libTrip'],
          ' d',
        ),
      ],
      shortcuts: [
        { id: 'ten', label: '10 km', presets: ['taxiTrip'], values: { distance: 10 } },
        { id: 'fifteen', label: '15 km', presets: ['taxiTrip'], values: { distance: 15 } },
        { id: 'long', label: '25 km', presets: ['taxiTrip'], values: { distance: 25 } },
        { id: 'three', label: '3 days', presets: ['libTrip'], values: { days: 3 } },
        { id: 'seven', label: '7 days', presets: ['libTrip'], values: { days: 7 } },
        { id: 'tenDays', label: '10 days', presets: ['libTrip'], values: { days: 10 } },
      ],
      presetValues: {
        taxiTrip: { distance: 10 },
        libTrip: { days: 7 },
      },
    },
  ),
  lesson(
    'LE-16',
    11,
    'Geometry and Mixed Problem Mission',
    'One clue is the total. The other is the gap.',
    'One clue is the total. The other is the difference. Together they fix both numbers.',
    [
      { id: 'garden36', label: 'Garden 36 m' },
      { id: 'garden30', label: 'Garden 30 m' },
      { id: 'angles', label: 'Two angles' },
      { id: 'explore', label: 'Change the gap' },
    ],
    {
      garden36: 'L + W = 36 m    and    L − W = 4 m',
      garden30: 'L + W = 30 m    and    L − W = 6 m',
      angles: 'A + B = 180°    and    A − B = 18°',
      explore: 'L + W = 36 m. Change L − W.',
    },
    {
      story: [
        step('shape', '1. The picture', 15, 'Look at the shape the two clues describe.', STORY.shape),
        step('solve', '2. Both clues', 100, 'Add the clues to find the larger number. Subtract them to find the smaller one.', STORY.shape),
      ],
      sliders: [
        tune(
          'diff',
          'Length − width',
          'The sum stays 36 m. A bigger gap makes a longer, narrower garden.',
          0,
          20,
          2,
          4,
          [0, 4, 6, 10, 16, 20].map((n) => chip(n, `${n} m`)),
          ['explore'],
          ' m',
        ),
      ],
      shortcuts: [
        { id: 'square', label: 'Square', presets: ['explore'], values: { diff: 0 } },
        { id: 'book', label: 'Gap 4 m', presets: ['explore'], values: { diff: 4 } },
        { id: 'long', label: 'Gap 16 m', presets: ['explore'], values: { diff: 16 } },
      ],
      presetValues: { explore: { diff: 4 } },
    },
  ),
];

function visibleForPreset(items, preset) {
  return (items || []).filter((item) => !item.presets || item.presets.includes(preset));
}

export function getVisibleLeSliders(sim, state) {
  return visibleForPreset(sim.sliders, state?.preset);
}

export function getVisibleLeStory(sim, state) {
  return visibleForPreset(sim.story, state?.preset);
}

export function getVisibleLeShortcuts(sim, state) {
  return visibleForPreset(sim.shortcuts, state?.preset);
}

export function clampLeValue(control, raw) {
  if (!control || control.min == null || control.max == null) return raw;
  const stepSize = control.step || 1;
  const steps = Math.round((Number(raw) - control.min) / stepSize);
  const snapped = control.min + steps * stepSize;
  const decimals = (String(stepSize).split('.')[1] || '').length;
  return Number(Math.min(control.max, Math.max(control.min, snapped)).toFixed(decimals));
}

function withStoryProgress(sim, preset, values) {
  const story = getVisibleLeStory(sim, { preset });
  if (story.length) values.progress = story[story.length - 1].at;
  return values;
}

export function getInitialLeState(sim) {
  const values = {};
  (sim.sliders || []).forEach((slider) => {
    values[slider.key] = slider.defaultValue;
  });
  const preset = sim.defaultPreset;
  Object.assign(values, sim.presetValues?.[preset] || {});
  return { preset, values: withStoryProgress(sim, preset, values) };
}

export function applyLePreset(sim, prev, presetId) {
  const values = { ...prev.values, ...(sim.presetValues?.[presetId] || {}) };
  return { preset: presetId, values: withStoryProgress(sim, presetId, values) };
}
