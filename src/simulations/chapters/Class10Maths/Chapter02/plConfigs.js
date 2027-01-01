const watch = { key: 'progress', label: 'Watch', min: 0, max: 100, step: 1, defaultValue: 0, unit: '' };
const pill = (id, label) => ({ id, label });

function lesson(id, num, title, equation, presets, equations, extra = {}) {
  return {
    id,
    num,
    title,
    equation,
    presets,
    presetEquations: equations,
    defaultPreset: presets[0].id,
    sliders: extra.sliders || [watch],
    presetValues: extra.presetValues || {},
  };
}

export const PL_SIMS = [
  lesson('PL-03', 1, 'Zero Finder', 'A zero is an input whose output is 0', [pill('main', 'x² − 3x − 4'), pill('nine', 'x² − 9'), pill('line', 'x − 2')], {
    main: 'Zeroes −1 and 4. (0, −4) is only the y-intercept.',
    nine: 'Zeroes −3 and 3',
    line: 'Zero at 2',
  }),
  lesson('PL-04', 2, 'Linear Graph', 'The zero of ax + b is −b/a', [pill('two', '2x + 3'), pill('shift', '2x − 4'), pill('three', '3x − 6'), pill('neg', '−2x + 4'), pill('five', '5x')], {
    two: 'Zero −3/2',
    shift: 'Zero 2',
    three: 'Zero 2',
    neg: 'Zero 2',
    five: 'Zero 0',
  }, {
    sliders: [
      watch,
      { key: 'lead', label: 'a', min: -4, max: 4, step: 1, defaultValue: 2, unit: '' },
      { key: 'shift', label: 'b', min: -6, max: 6, step: 1, defaultValue: 3, unit: '' },
    ],
    presetValues: {
      two: { lead: 2, shift: 3 },
      shift: { lead: 2, shift: -4 },
      three: { lead: 3, shift: -6 },
      neg: { lead: -2, shift: 4 },
      five: { lead: 5, shift: 0 },
    },
  }),
  lesson('PL-05', 3, 'Parabola Shape', 'The sign of a sets the opening. p(0) = c.', [pill('plain', 'x²'), pill('up', 'x² − 4'), pill('down', '−x² − 4'), pill('narrow', '2x² − 4'), pill('intercept', 'x² + 2x − 5')], {
    plain: 'Opens upward',
    up: 'Opens upward. y-intercept −4.',
    down: 'Opens downward',
    narrow: 'A larger |a| makes a narrower curve',
    intercept: 'y-intercept −5',
  }, {
    sliders: [
      watch,
      { key: 'lead', label: 'a', min: -3, max: 3, step: 1, defaultValue: 1, unit: '' },
      { key: 'constant', label: 'c', min: -6, max: 6, step: 1, defaultValue: 0, unit: '' },
    ],
    presetValues: {
      plain: { lead: 1, constant: 0 },
      up: { lead: 1, constant: -4 },
      down: { lead: -1, constant: -4 },
      narrow: { lead: 2, constant: -4 },
      intercept: { lead: 1, constant: -5 },
    },
  }),
  lesson('PL-06', 4, 'Two, One or No Zeroes', 'A quadratic has 2, 1, or 0 distinct real zeroes', [pill('rise', 'Lift x²'), pill('fall', 'Lower −x²'), pill('minus4', 'x² − 4'), pill('touch', 'x²'), pill('plus4', 'x² + 4'), pill('square', '(x − 3)²'), pill('down9', '−x² + 9'), pill('down1', '−x² − 1')], {
    rise: 'Watch two crossings become a touch, then none',
    fall: 'A downward curve does the same',
    minus4: '2 zeroes',
    touch: '1 zero',
    plus4: 'No real zero',
    square: 'A repeated zero is one touch',
    down9: '2 zeroes',
    down1: 'No real zero',
  }),
  lesson('PL-07', 5, 'Cubic Curves', 'A cubic has at most 3 distinct zeroes', [pill('three', 'x³ − 4x'), pill('cube', 'x³'), pill('touch', 'x³ − x²'), pill('one', 'x³ + x')], {
    three: 'Zeroes −2, 0, 2',
    cube: 'Only 0, and the curve still crosses',
    touch: '0 touches. 1 crosses.',
    one: 'Only one real zero',
  }),
  lesson('PL-08', 6, 'Graph Zeroes Detective', 'Count contacts with the x-axis', [pill('two', 'Two contacts'), pill('four', 'Four contacts'), pill('none', 'No contact'), pill('triple', 'Three contacts'), pill('once', 'One touch')], {
    two: '(x − 1)²(x + 2) has 2 distinct zeroes',
    four: '(x² − 1)(x² − 4) has 4',
    none: 'x² + 1 has none',
    triple: 'x³ − x has 3',
    once: '(x − 2)² has 1',
  }),
  lesson('PL-11', 7, 'Special Zeroes', 'Missing terms are zero coefficients', [pill('square', 'x² − 3'), pill('fifteen', 't² − 15'), pill('common', '4u² + 8u'), pill('repeat', '4s² − 4s + 1')], {
    square: '±√3, sum 0, product −3',
    fifteen: '±√15',
    common: '0 and −2',
    repeat: '1/2 repeated',
  }),
  lesson('PL-12', 8, 'Build from Sum and Product', 'x² − (sum)x + product', [pill('book', 'Sum −3, product 2'), pill('four', 'Sum 4, product 1'), pill('none', 'Sum 0, product 5')], {
    book: 'x² + 3x + 2',
    four: 'x² − 4x + 1',
    none: 'x² + 5 has no real zero',
  }, {
    sliders: [watch, { key: 'scale', label: 'Scale a', min: 1, max: 3, step: 1, defaultValue: 1, unit: '' }],
  }),
  lesson('PL-14', 9, 'From Graph to Equation', 'Roots and a scale build the polynomial', [pill('graph', 'Roots −2, 4'), pill('scale', 'Scale 2'), pill('equation', '3x² − x − 4')], {
    graph: 'x² − 2x − 8',
    scale: '2x² − 4x − 6',
    equation: 'Zeroes −1 and 4/3',
  }),
];

export function getInitialPlState(sim) {
  const values = {};
  (sim.sliders || []).forEach((slider) => {
    values[slider.key] = slider.defaultValue;
  });
  return { preset: sim.defaultPreset, values };
}

export function getVisiblePlSliders(sim, state) {
  return (sim.sliders || []).filter((slider) => !slider.presets || slider.presets.includes(state?.preset));
}
