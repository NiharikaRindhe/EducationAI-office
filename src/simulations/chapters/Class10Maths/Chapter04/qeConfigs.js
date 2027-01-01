const STORY = {
  roots: ['halves', 'tens'],
  product: ['split', 'thirds', 'axis'],
  repeat: ['apart', 'half', 'tenth', 'radical'],
  hall: ['hall300', 'hall528', 'grove'],
  marble: ['prod124', 'prod150'],
  train: ['diff3', 'diff2'],
  possible: ['area400', 'area399', 'area401', 'age48', 'age36'],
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

function tune(key, label, help, min, max, stepSize, defaultValue, choices, presets) {
  const chips = (choices || []).map((value) => ({ value, label: String(value) }));
  return {
    key,
    label,
    help,
    min,
    max,
    step: stepSize,
    defaultValue,
    unit: '',
    ui: 'stepper',
    choices: chips,
    presets,
  };
}

function visibleForPreset(items, preset) {
  return (items || []).filter((item) => !item.presets || item.presets.includes(preset));
}

export const QE_SIMS = [
  lesson(
    'QE-01',
    1,
    'Quadratic Equation Builder',
    'ax² + bx + c = 0, a ≠ 0',
    'Line the terms up by degree, then read a, b and c. If a is 0, the equation is not quadratic.',
    [
      { id: 'mixed', label: '4x − 3x² + 2' },
      { id: 'missing', label: '5 − 2x²' },
      { id: 'linear', label: 'a = 0' },
      { id: 'explore', label: 'Change a, b, c' },
    ],
    {
      mixed: '−3x² + 4x + 2 = 0',
      missing: '−2x² + 5 = 0',
      linear: '2x − 6 = 0 is linear',
      explore: 'ax² + bx + c = 0',
    },
    {
      story: [
        step('given', '1. As written', 0, 'The terms can arrive in any order.', ['mixed', 'missing']),
        step('order', '2. Highest power first', 42, 'x², then x, then the number.', ['mixed', 'missing']),
        step('name', '3. Name a, b, c', 72, 'A missing term still has coefficient 0.', ['mixed', 'missing']),
        step('curve', '4. Draw it', 100, 'The x² term is what bends the graph.', ['mixed', 'missing']),
        step('line', '1. Read a', 0, 'There is no x² term, so a = 0.', ['linear']),
        step('root', '2. It is a line', 100, '2x − 6 = 0 meets the axis at x = 3.', ['linear']),
      ],
      sliders: [
        tune('a', 'a', 'Leading coefficient. 0 is not quadratic.', -3, 3, 1, -3, [-3, -2, -1, 0, 1, 2, 3], ['explore']),
        tune('b', 'b', 'Coefficient of x.', -6, 6, 1, 4, [-6, -3, 0, 2, 4, 6], ['explore']),
        tune('c', 'c', 'Constant term.', -6, 6, 1, 2, [-6, -2, 0, 2, 5, 6], ['explore']),
      ],
      presetValues: { explore: { a: -3, b: 4, c: 2 } },
    },
  ),
  lesson(
    'QE-03',
    2,
    'Root Finder and Verification',
    'A root makes the value exactly 0',
    'Substitute the number. The graph meets the x-axis only when the terms add to exactly 0.',
    [
      { id: 'halves', label: '2x² − 3x + 1' },
      { id: 'tens', label: 'x² − 3x − 10' },
      { id: 'try', label: 'Try a number' },
    ],
    {
      halves: '2x² − 3x + 1 = 0',
      tens: 'x² − 3x − 10 = 0',
      try: 'x² − 3x − 10 = 0',
    },
    {
      story: [
        step('first', '1. First test', 0, 'Put the number into every term.', STORY.roots),
        step('second', '2. Second test', 50, 'A second root is a different place on the axis.', STORY.roots),
        step('both', '3. Both roots', 100, '1 and 1/2 both leave a residual of 0.', ['halves']),
        step('miss', '3. 2 is not a root', 100, '2 leaves −12, so the point stays off the axis.', ['tens']),
      ],
      sliders: [
        tune('probe', 'Test x', 'Watch the terms and the point on the curve.', -3, 6, 0.5, 2, [-2, 0, 2, 5], ['try']),
      ],
      shortcuts: [
        { id: 'five', label: 'Try 5', presets: ['try'], values: { probe: 5 } },
        { id: 'neg', label: 'Try −2', presets: ['try'], values: { probe: -2 } },
        { id: 'miss', label: 'Try 2', presets: ['try'], values: { probe: 2 } },
      ],
      presetValues: { try: { probe: 2 } },
    },
  ),
  lesson(
    'QE-05',
    3,
    'Zero Product Simulator',
    'UV = 0 means U = 0 or V = 0',
    'The product is zero as soon as either factor is zero. Solve both factors.',
    [
      { id: 'split', label: '(2x − 3)(x − 1)' },
      { id: 'thirds', label: '(3x − 2)(2x + 1)' },
      { id: 'axis', label: 'x(x − 4)' },
    ],
    {
      split: '(2x − 3)(x − 1) = 0',
      thirds: '(3x − 2)(2x + 1) = 0',
      axis: 'x(x − 4) = 0',
    },
    {
      story: [
        step('slide', '1. Move x', 0, 'Both factors are still away from zero.', STORY.product),
        step('one', '2. First factor hits 0', 46, 'One factor is enough to make the product 0.', STORY.product),
        step('both', '3. Both roots', 100, 'Each factor gives its own root. Do not drop x = 0.', STORY.product),
      ],
    },
  ),
  lesson(
    'QE-06',
    4,
    'Repeated Roots Explorer',
    'One touch can still be two equal roots',
    'Separate roots cross the axis twice. When the roots meet, the curve touches once and the root is counted twice.',
    [
      { id: 'apart', label: 'Roots apart' },
      { id: 'half', label: 'Root 1/2' },
      { id: 'tenth', label: 'Root 1/10' },
      { id: 'radical', label: 'Root √(2/3)' },
    ],
    {
      apart: '(x − 1)(x − 3) = 0',
      half: '4x² − 4x + 1 = 0',
      tenth: '100x² − 20x + 1 = 0',
      radical: '3x² − 2√6 x + 2 = 0',
    },
    {
      story: [
        step('apart', '1. Two crossings', 0, 'Two different roots, two crossings.', STORY.repeat),
        step('close', '2. Move them together', 55, 'The crossings slide toward each other.', STORY.repeat),
        step('touch', '3. They meet', 100, 'One touch on the graph, the same root twice in the factors.', STORY.repeat),
      ],
    },
  ),
  lesson(
    'QE-08',
    5,
    'Discriminant Playground',
    'D = b² − 4ac',
    'D > 0 crosses twice, D = 0 touches once, D < 0 misses the x-axis.',
    [
      { id: 'lift', label: 'x² + c' },
      { id: 'down', label: 'Opens down' },
      { id: 'neg8', label: 'D = −8' },
      { id: 'third', label: 'D = 0' },
      { id: 'setc', label: 'Set c' },
    ],
    {
      lift: 'x² + c = 0',
      down: '−x² + c = 0',
      neg8: '2x² − 4x + 3 = 0',
      third: '3x² − 2x + 1/3 = 0',
      setc: 'x² + c = 0',
    },
    {
      story: [
        step('two', '1. Two crossings', 0, 'The curve meets the axis in two places.', ['lift', 'down']),
        step('touch', '2. One touch', 50, 'D = 0. The two roots are the same.', ['lift', 'down']),
        step('none', '3. No crossing', 100, 'D < 0. The curve misses the axis completely.', ['lift', 'down']),
        step('miss', '1. Above the axis', 0, '2x² − 4x + 3 stays positive.', ['neg8']),
        step('sign', '2. D = −8', 100, 'A negative discriminant means no real root.', ['neg8']),
        step('sit', '1. The curve', 0, '3x² − 2x + 1/3.', ['third']),
        step('equal', '2. It touches', 100, 'D = 0 and the root is 1/3.', ['third']),
      ],
      sliders: [
        tune('c', 'c', 'Lift or drop x² + c.', -6, 6, 1, 4, [-4, -1, 0, 1, 4], ['setc']),
      ],
      presetValues: { setc: { c: -4 } },
    },
  ),
  lesson(
    'QE-10',
    6,
    'Hall and Garden Designer',
    'Keep the positive length',
    'Area gives a quadratic. A negative length is a root of the equation and still cannot be a room.',
    [
      { id: 'hall300', label: 'Hall 300 m²' },
      { id: 'hall528', label: 'Hall 528 m²' },
      { id: 'grove', label: 'Grove 800 m²' },
      { id: 'resize', label: 'Resize the hall' },
    ],
    {
      hall300: '2x² + x − 300 = 0',
      hall528: '2x² + x − 528 = 0',
      grove: '2x² − 800 = 0',
      resize: 'Area = x(2x + 1)',
    },
    {
      story: [
        step('target', '1. Target area', 0, 'The ground is empty. The area is fixed.', STORY.hall),
        step('both', '2. Both roots', 48, 'The equation has a negative root as well.', STORY.hall),
        step('keep', '3. Keep the positive', 100, 'Check breadth × length against the area.', STORY.hall),
      ],
      sliders: [
        tune('breadth', 'Breadth x (m)', 'Length is 2x + 1. Area target is 300 m².', 0, 20, 1, 12, [0, 8, 12, 16, 20], ['resize']),
      ],
      presetValues: { resize: { breadth: 12 } },
    },
  ),
  lesson(
    'QE-11',
    7,
    'Marble Distribution',
    '(x − 5)(40 − x) = product',
    '45 marbles, then 5 leave each tray. Both ways of sharing are answers.',
    [
      { id: 'prod124', label: 'Product 124' },
      { id: 'prod150', label: 'Product 150' },
    ],
    {
      prod124: 'x² − 45x + 324 = 0',
      prod150: 'x² − 45x + 350 = 0',
    },
    {
      story: [
        step('share', '1. Share 45', 0, 'John and Jivanti start with the two roots.', STORY.marble),
        step('lose', '2. Each loses 5', 48, 'Five marbles leave each tray.', STORY.marble),
        step('both', '3. Both answers', 100, 'Swap the trays. The product is the same.', STORY.marble),
      ],
    },
  ),
  lesson(
    'QE-12',
    8,
    'Toy and Pottery Factory',
    'Total = count × unit cost',
    'The unit cost changes with the count. Only a positive whole number of items is kept.',
    [
      { id: 'toys', label: 'Toys ₹750' },
      { id: 'pottery', label: 'Pottery ₹90' },
    ],
    {
      toys: 'x² − 55x + 750 = 0',
      pottery: '2x² + 3x − 90 = 0',
    },
    {
      story: [
        step('one', '1. First count', 0, 'Build the first quantity and read its unit cost.', ['toys']),
        step('two', '2. Second count', 55, '30 toys at ₹25 also totals ₹750.', ['toys']),
        step('both', '3. Both work', 100, '25 × 30 and 30 × 25 are the same total.', ['toys']),
        step('pot', '1. Six articles', 0, 'Unit cost is 2x + 3.', ['pottery']),
        step('reject', '2. Reject −7.5', 100, 'A negative count cannot be a number of articles.', ['pottery']),
      ],
    },
  ),
  lesson(
    'QE-13',
    9,
    'Train Speed and Journey',
    '480/(x − 8) − 480/x = difference',
    'The slower train is still moving when the faster one arrives. A negative speed is not a journey.',
    [
      { id: 'diff3', label: '3 hours more' },
      { id: 'diff2', label: '2 hours more' },
      { id: 'try', label: 'Set the speed' },
    ],
    {
      diff3: 'x² − 8x − 1280 = 0',
      diff2: 'Speed 48 km/h',
      try: '480 km, 8 km/h slower',
    },
    {
      story: [
        step('start', '1. Start together', 0, 'Same 480 km. The lower train is 8 km/h slower.', STORY.train),
        step('arrive', '2. Faster arrives', 62, 'The clock keeps running for the slower train.', STORY.train),
        step('done', '3. Check the root', 100, 'Keep the positive speed. Reject the negative root.', STORY.train),
      ],
      sliders: [
        tune('speed', 'Speed x (km/h)', 'The other train runs at x − 8. x must stay above 8.', 16, 64, 1, 40, [32, 40, 48, 60], ['try']),
      ],
      presetValues: { try: { speed: 40 } },
    },
  ),
  lesson(
    'QE-15',
    10,
    'Circular Park and Pole',
    'AP² + BP² = AB²',
    'AB is a diameter, so the angle at P on the circle is a right angle. Distances must stay positive.',
    [
      { id: 'pole', label: 'Park 13 m' },
      { id: 'triangle', label: 'Triangle 5-12-13' },
      { id: 'none', label: 'Difference 14 m' },
    ],
    {
      pole: 'x² + 7x − 60 = 0',
      triangle: 'Base 12 cm, altitude 5 cm',
      none: 'x² + (x + 14)² = 13²',
    },
    {
      story: [
        step('diameter', '1. Diameter', 0, 'Gates A and B are the ends of a diameter.', ['pole']),
        step('place', '2. Place the pole', 55, 'The angle in a semicircle is a right angle.', ['pole']),
        step('check', '3. Lengths 5 m and 12 m', 100, '5² + 12² = 13². The negative root is not a length.', ['pole']),
        step('legs', '1. The legs', 0, 'Altitude is 7 cm less than the base.', ['triangle']),
        step('fit', '2. 5-12-13', 100, '5² + 12² = 13².', ['triangle']),
        step('ask', '1. Ask for 14 m', 0, 'The gates are only 13 m apart.', ['none']),
        step('fail', '2. No place', 100, 'On this diameter the two distances differ by at most 13 m.', ['none']),
      ],
    },
  ),
  lesson(
    'QE-16',
    11,
    'Possible or Impossible?',
    'A real root still has to fit the story',
    'No real roots is one stop. A real root that breaks the lengths or the ages is a different stop.',
    [
      { id: 'area400', label: 'Area 400' },
      { id: 'area399', label: 'Area 399' },
      { id: 'area401', label: 'Area 401' },
      { id: 'age48', label: 'Ages product 48' },
      { id: 'age36', label: 'Ages product 36' },
    ],
    {
      area400: 'x² − 40x + 400 = 0',
      area399: 'x² − 40x + 399 = 0',
      area401: 'x² − 40x + 401 = 0',
      age48: 'x² − 20x + 112 = 0',
      age36: 'x² − 20x + 100 = 0',
    },
    {
      story: [
        step('guess', '1. Set the target', 0, 'Perimeter 80 m, or ages that add to 20.', STORY.possible),
        step('grow', '2. Grow toward it', 50, 'A rectangle of perimeter 80 is largest when it is a square.', STORY.possible),
        step('verdict', '3. Verdict', 100, 'D < 0 means no real sides. A real root can still be the wrong age.', STORY.possible),
      ],
    },
  ),
];

function withStoryProgress(sim, preset, values) {
  const story = visibleForPreset(sim.story, preset);
  if (story.length) values.progress = story[story.length - 1].at;
  return values;
}

export function getVisibleQeSliders(sim, state) {
  return visibleForPreset(sim.sliders, state?.preset);
}

export function getVisibleQeStory(sim, state) {
  return visibleForPreset(sim.story, state?.preset);
}

export function getVisibleQeShortcuts(sim, state) {
  return visibleForPreset(sim.shortcuts, state?.preset);
}

export function clampQeValue(control, raw) {
  if (!control || control.min == null || control.max == null) return raw;
  const stepSize = control.step || 1;
  const steps = Math.round((Number(raw) - control.min) / stepSize);
  const snapped = control.min + steps * stepSize;
  const decimals = (String(stepSize).split('.')[1] || '').length;
  return Number(Math.min(control.max, Math.max(control.min, snapped)).toFixed(decimals));
}

export function getInitialQeState(sim) {
  const values = {};
  (sim.sliders || []).forEach((slider) => {
    values[slider.key] = slider.defaultValue;
  });
  const preset = sim.defaultPreset;
  Object.assign(values, sim.presetValues?.[preset] || {});
  return { preset, values: withStoryProgress(sim, preset, values) };
}

export function applyQePreset(sim, prev, presetId) {
  const values = { ...prev.values, ...(sim.presetValues?.[presetId] || {}) };
  return { preset: presetId, values: withStoryProgress(sim, presetId, values) };
}
