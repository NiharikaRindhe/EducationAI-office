const none = [];

function lesson(id, num, title, equation, presets, equations, extra = {}) {
  return {
    id,
    num,
    title,
    equation,
    presets,
    presetEquations: equations,
    defaultPreset: presets[0].id,
    sliders: extra.sliders || none,
    ...extra,
  };
}

const pill = (id, label) => ({ id, label });

export const CH12_SIMS = [
  lesson('CH12-SIM-01', 1, "Oersted's Compass Experiment", 'A current-carrying wire deflects a compass', [pill('open', 'Switch Open'), pill('closed', 'Switch Closed')], {
    open: 'Open switch: the needle stays on the north baseline',
    closed: 'Closed switch: the wire field deflects the needle',
  }),
  lesson('CH12-SIM-02', 2, 'Bar Magnet Poles and Compass', 'Like poles repel. Unlike poles attract.', [pill('unlike', 'N and S'), pill('like', 'N and N'), pill('earth', 'Earth Only'), pill('around', 'Compass Around')], {
    unlike: 'Unlike poles attract',
    like: 'Like poles repel',
    earth: 'With no nearby magnet the north-seeking end points north',
    around: 'The north-seeking end aligns with the local field',
  }),
  lesson('CH12-SIM-04', 3, 'Trace a Magnetic Field Line', 'Outside the magnet the line runs from N to S', [pill('trace', 'Traced Line')], {
    trace: 'Small compass steps follow the local field',
  }),
  lesson('CH12-SIM-05', 4, 'Magnetic Field Line Properties', 'Field lines are closed and do not cross', [pill('closed', 'Closed Loops'), pill('uniform', 'Uniform Field'), pill('crossing', 'Invalid Crossing')], {
    closed: 'N to S outside the magnet. S to N inside.',
    uniform: 'Parallel, equally spaced lines are a uniform field',
    crossing: 'A real field has one direction at a nonzero point',
  }),
  lesson('CH12-SIM-06', 5, 'Reverse Current and Compass', 'Reversing the current reverses the deflection', [pill('south', 'North to South'), pill('north', 'South to North'), pill('open', 'Key Open')], {
    south: 'Current north to south: needle east',
    north: 'Reversed current: needle west',
    open: 'No current: needle returns north',
  }),
  lesson('CH12-SIM-07', 6, 'Straight Wire Iron Filings', 'Concentric circles around the wire', [pill('out', 'Current Out'), pill('in', 'Current In')], {
    out: 'Current out of the page: anticlockwise',
    in: 'Reversed current reverses the compass',
  }),
  lesson('CH12-SIM-08', 7, 'Straight Wire Field Strength', 'Relative field follows I / r', [pill('i1', '1 A'), pill('i2', '2 A'), pill('i3', '3 A'), pill('r1', '1 cm'), pill('r2', '2 cm'), pill('r4', '4 cm')], {
    i1: 'At 1 cm, 1 A is the reference',
    i2: 'Double current, same distance: field doubles',
    i3: 'Triple current: field triples',
    r1: '2 A at 1 cm',
    r2: 'Double the distance: field halves',
    r4: 'Four times the distance: field is one quarter',
  }),
  lesson('CH12-SIM-09', 8, 'Right-hand Thumb Rule', 'Thumb along current. Fingers curl with the field.', [pill('out', 'Out of Page'), pill('in', 'Into Page'), pill('line', 'East to West')], {
    out: 'Current out of the page: anticlockwise as you face the page',
    in: 'Current into the page: clockwise',
    line: 'East-to-west current: north above the wire, south below',
  }),
  lesson('CH12-SIM-10', 9, 'Circular Loop and Turns', 'Coincident turns give centre-field ratios 1 : 2 : 4', [pill('clock', 'Clockwise'), pill('anti', 'Anticlockwise'), pill('t2', '2 Turns'), pill('t4', '4 Turns')], {
    clock: 'Clockwise from above: field into the page inside the loop',
    anti: 'Reverse the current and the arrows reverse',
    t2: 'Same radius and current: 2 turns give twice the centre field',
    t4: '4 turns give four times the centre field',
  }),
  lesson('CH12-SIM-12', 10, 'Solenoid Field and Polarity', 'Anticlockwise end is a north pole', [pill('on', 'Current On'), pill('reversed', 'Reverse Current'), pill('off', 'Current Off'), pill('compare', 'With a Bar Magnet')], {
    on: 'Interior lines are parallel. The anticlockwise end is N.',
    reversed: 'Reversing the current exchanges the poles',
    off: 'An air-core solenoid field disappears when current stops',
    compare: 'The outside pattern resembles a bar magnet',
  }),
  lesson('CH12-SIM-13', 11, 'Build an Electromagnet', 'Soft iron magnetises while current flows', [pill('air', 'Air Core'), pill('core', 'Soft Iron On'), pill('off', 'Current Off')], {
    air: 'Air core produces a weaker field',
    core: 'Soft iron picks up the test pieces',
    off: 'The pieces drop when the current stops',
  }),
  lesson('CH12-SIM-14', 12, 'Force on an Aluminium Rod', 'Force is perpendicular to current and field', [pill('base', 'B to A'), pill('current', 'Reverse Current'), pill('field', 'Reverse Field'), pill('both', 'Reverse Both')], {
    base: 'This geometry displaces the rod to the left',
    current: 'Reversing only the current flips the force',
    field: 'Reversing only the field flips the force',
    both: 'Reversing both restores the original force',
  }),
  lesson('CH12-SIM-15', 13, 'Magnetic Force Factors', 'Relative force uses I · B · L · sin θ', [pill('i1', 'Low Current'), pill('i3', 'Triple Current'), pill('strong', 'Stronger Field'), pill('long', 'Longer Overlap'), pill('parallel', '0°'), pill('anti', '180°')], {
    i1: 'Perpendicular reference force',
    i3: 'Triple current triples the force',
    strong: 'Double the field doubles the force',
    long: 'Only the length inside the field counts',
    parallel: 'Current parallel to the field: force is zero',
    anti: 'Antiparallel current: force is still zero',
  }),
  lesson('CH12-SIM-16', 14, "Fleming's Left-hand Rule", 'Forefinger field, middle finger current, thumb force', [pill('base', 'Baseline'), pill('current', 'Reverse Current'), pill('field', 'Reverse Field'), pill('both', 'Reverse Both')], {
    base: 'Left hand only. Do not swap in the right-hand thumb rule.',
    current: 'Middle finger reverses, so the thumb reverses',
    field: 'Forefinger reverses, so the thumb reverses',
    both: 'Both inputs reversed: the force direction returns',
  }),
  lesson('CH12-SIM-17', 15, 'Electron and Positive Charge', 'Magnetic force is q(v × B). Speed stays constant.', [pill('electron', 'Electron'), pill('proton', 'Positive Charge')], {
    electron: 'An electron deflects opposite a positive charge of the same velocity',
    proton: 'Direction and momentum change. Speed and mass do not.',
  }),
  lesson('CH12-SIM-18', 16, 'AC versus DC', '50 Hz means a 0.02 s period', [pill('ac', 'Alternating'), pill('dc', 'Direct')], {
    ac: 'Five cycles in 0.1 s. 220 V is RMS. Peak is about 311 V.',
    dc: 'Direct current does not reverse polarity',
  }),
  lesson('CH12-SIM-19', 17, 'Domestic Supply Diagram', 'Virtual diagram. Live, neutral and earth are labelled, not identified by colour.', [pill('all', 'All Branches'), pill('lamp_off', 'Lamp Off'), pill('main_off', 'Main Switch Off')], {
    all: 'Parallel branches share the supply voltage',
    lamp_off: 'One branch can be off while the others stay on',
    main_off: 'The main switch disconnects the modeled supply',
  }),
  lesson('CH12-SIM-20', 18, 'Branch Ratings and Overload', '220 V ideal resistive loads. 5 A and 15 A are textbook ratings.', [pill('ok', '880 W on 5 A'), pill('overload', 'Two Heaters on 5 A'), pill('branch15', 'Two Heaters on 15 A'), pill('oven', '2 kW Oven')], {
    ok: '880 W / 220 V = 4 A, under 5 A',
    overload: 'Two 880 W heaters draw 8 A and overload a 5 A branch',
    branch15: 'The same 8 A is within a 15 A branch',
    oven: '2000 / 220 ≈ 9.09 A, above a 5 A rating',
  }),
  lesson('CH12-SIM-21', 19, 'Protective Earthing', 'Earth is a fault path. It does not guarantee zero risk.', [pill('normal', 'Insulation Intact'), pill('earthed', 'Fault, Earthed'), pill('unearthed', 'Fault, Unearthed')], {
    normal: 'The case stays isolated from the live conductor',
    earthed: 'Fault current can return through the protective earth',
    unearthed: 'The metal case can become live',
  }),
  lesson('CH12-SIM-22', 20, 'Short Circuit and Fuse', 'A short is a low-resistance fault. The fuse opens by heating.', [pill('normal', 'Normal Load'), pill('short', 'Live–Neutral Fault'), pill('overload', 'Overload')], {
    normal: 'Steady load current. The fuse stays intact.',
    short: 'The fault current is high and finite. The fuse opens.',
    overload: 'Too much load also heats the fuse',
  }),
];

export function getInitialCh12State(sim) {
  const values = {};
  (sim.sliders || []).forEach((slider) => {
    values[slider.key] = slider.defaultValue;
  });
  return { preset: sim.defaultPreset, values };
}

export function getVisibleCh12Sliders(sim, state) {
  if (!sim.sliders?.length) return [];
  if (sim.sliderPresets && !sim.sliderPresets.includes(state.preset)) return [];
  return sim.sliders;
}
