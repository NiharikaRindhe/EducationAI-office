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

const SIM_CONG_STORY = ['circles24', 'squares33', 'triEq'];
const RESIZE_STORY = ['uniform15', 'shrink05', 'distort'];
const PROJ_STORY = ['ex13', 'ex25'];
const POLY_STORY = ['sqVsRect', 'sqVsRhomb', 'rectSim'];
const CORR_STORY = ['abcDef', 'abcRqp'];
const BPT_STORY = ['ratio32', 'ex3264', 'mid'];
const PROOF_STORY = ['standard', 'obtuse', 'ratio12_8'];
const CONV_STORY = ['parallel46', 'skew39'];
const MID_STORY = ['forward', 'converse'];
const AA_STORY = ['ang60_40', 'ang35_75', 'mismatch'];
const SSS_STORY = ['sim368', 'sim456', 'degen'];
const SAS_STORY = ['sas2450', 'sas3540', 'mismatch60'];
const CRIT_STORY = ['caseAA', 'caseSSS', 'caseSAS', 'caseInsuff'];
const FIND_STORY = ['ex48', 'ex515'];
const TRAP_STORY = ['ex69', 'ex3648'];
const MED_STORY = ['median', 'altitude', 'bisector'];
const LAMP_STORY = ['ncert', 'practice'];
const TOWER_STORY = ['ex15', 'tree'];

export const TR_SIMS = [
  lesson(
    'TR-01',
    1,
    'Similar or Congruent?',
    'Similar: same shape (k > 0)   |   Congruent: same shape & size (k = 1)',
    [
      { id: 'circles24', label: 'Circles r = 2, 4' },
      { id: 'squares33', label: 'Squares 3 × 3' },
      { id: 'triEq', label: 'Equilateral Δ 3, 5' },
      { id: 'explore', label: 'Scale & rotate' },
    ],
    {
      circles24: 'Circles r = 2 cm & 4 cm  →  Similar (k = 2), NOT congruent',
      squares33: 'Squares 3 cm & 3 cm  →  Similar AND congruent (k = 1)',
      triEq: 'All equilateral triangles are similar  (k = 5/3, not congruent)',
      explore: 'Adjust shape, scale k, and rotation to test overlay',
    },
    {
      story: [
        step('pair', '1. Compare shapes', 0, SIM_CONG_STORY),
        step('overlay', '2. Overlay & rotate', 50, SIM_CONG_STORY),
        step('classify', '3. Classify k', 100, SIM_CONG_STORY),
      ],
      sliders: [
        slider('shapeIdx', 'Shape (1:○ 2:□ 3:△)', 1, 3, 1, 2, ['explore']),
        slider('k', 'Scale (k)', 0.5, 2.5, 0.25, 1.5, ['explore'], '×'),
        slider('rot', 'Rotate (°)', 0, 180, 15, 30, ['explore'], '°'),
      ],
      presetValues: {
        circles24: { shapeIdx: 1, base: 2, k: 2, rot: 0 },
        squares33: { shapeIdx: 2, base: 3, k: 1, rot: 0 },
        triEq: { shapeIdx: 3, base: 3, k: 5 / 3, rot: 25 },
        explore: { shapeIdx: 2, base: 3, k: 1.5, rot: 30 },
      },
    },
  ),
  lesson(
    'TR-02',
    2,
    'Shape Scaling and Photo Resizing',
    'Uniform scale: W′/W = H′/H = k  (angles stay 90°)',
    [
      { id: 'uniform15', label: '4×6 scaled ×1.5' },
      { id: 'shrink05', label: '8×12 scaled ×0.5' },
      { id: 'distort', label: '4×8 vs 8×12 (skew)' },
      { id: 'explore', label: 'Resize frame' },
    ],
    {
      uniform15: '4 × 6 scaled by 1.5  →  6 × 9  (W′/W = H′/H = 3/2, similar)',
      shrink05: '8 × 12 scaled by 0.5  →  4 × 6  (W′/W = H′/H = 1/2, similar)',
      distort: '4 × 8 vs 8 × 12  →  ratios 1/2 ≠ 2/3  (stretched, NOT similar)',
      explore: 'Compare kW and kH to keep or break aspect ratio',
    },
    {
      story: [
        step('orig', '1. Original frame', 0, RESIZE_STORY),
        step('resize', '2. Scale W′ and H′', 55, RESIZE_STORY),
        step('check', '3. Compare ratios', 100, RESIZE_STORY),
      ],
      sliders: [
        slider('kw', 'Width scale (kW)', 0.5, 2, 0.25, 1.5, ['explore'], '×'),
        slider('kh', 'Height scale (kH)', 0.5, 2, 0.25, 1.5, ['explore'], '×'),
      ],
      presetValues: {
        uniform15: { w: 4, h: 6, kw: 1.5, kh: 1.5 },
        shrink05: { w: 8, h: 12, kw: 0.5, kh: 0.5 },
        distort: { w: 8, h: 12, kw: 0.5, kh: 2 / 3 },
        explore: { w: 4, h: 6, kw: 1.5, kh: 1.5 },
      },
    },
  ),
  lesson(
    'TR-03',
    3,
    'Light and Shadow Projection Lab',
    'Shadow scale k = d_table / d_card  (0 < d_card < d_table)',
    [
      { id: 'ex13', label: 'd₁ = 1 m, d₂ = 3 m' },
      { id: 'ex25', label: 'd₁ = 2 m, d₂ = 5 m' },
      { id: 'explore', label: 'Move cardboard' },
    ],
    {
      ex13: 'Distances 1 m & 3 m  →  k = 3  (2 cm edge → 6 cm shadow)',
      ex25: 'Distances 2 m & 5 m  →  k = 2.5  (4 cm edge → 10 cm shadow)',
      explore: 'Move card & table distances (parallel planes)',
    },
    {
      story: [
        step('setup', '1. Point light & card', 0, PROJ_STORY),
        step('rays', '2. Trace light rays', 55, PROJ_STORY),
        step('shadow', '3. Measure shadow k', 100, PROJ_STORY),
      ],
      sliders: [
        slider('dCard', 'Card dist (d₁)', 0.5, 2.5, 0.5, 1, ['explore'], ' m'),
        slider('dTable', 'Table dist (d₂)', 3, 6, 0.5, 3, ['explore'], ' m'),
        slider('edge', 'Card edge', 1, 5, 1, 2, ['explore'], ' cm'),
      ],
      presetValues: {
        ex13: { dCard: 1, dTable: 3, edge: 2 },
        ex25: { dCard: 2, dTable: 5, edge: 4 },
        explore: { dCard: 1, dTable: 3, edge: 2 },
      },
    },
  ),
  lesson(
    'TR-04',
    4,
    'Polygon Similarity Detective',
    'Polygons ~ iff BOTH equal angles AND proportional sides',
    [
      { id: 'sqVsRect', label: 'Square vs Rectangle' },
      { id: 'sqVsRhomb', label: 'Square vs Rhombus' },
      { id: 'rectSim', label: 'Rectangles 2×3 & 6×9' },
      { id: 'explore', label: 'Test side & angle' },
    ],
    {
      sqVsRect: '4×4 square vs 4×6 rectangle: angles 90° equal, ratios 1 ≠ 2/3',
      sqVsRhomb: '3×3 square vs 60° rhombus: ratios equal, angles 90° ≠ 60°',
      rectSim: '2×3 vs 6×9 rectangles: angles 90° & ratios 1/3 → SIMILAR',
      explore: 'Change sides and corner angle to test both conditions',
    },
    {
      story: [
        step('angles', '1. Check angles', 0, POLY_STORY),
        step('ratios', '2. Check side ratios', 55, POLY_STORY),
        step('verdict', '3. Similarity verdict', 100, POLY_STORY),
      ],
      sliders: [
        slider('w2', 'Width 2', 2, 8, 1, 4, ['explore']),
        slider('h2', 'Side 2', 2, 8, 1, 4, ['explore']),
        slider('angle2', 'Corner angle', 45, 90, 15, 60, ['explore'], '°'),
      ],
      presetValues: {
        sqVsRect: { w1: 4, h1: 4, angle1: 90, w2: 4, h2: 6, angle2: 90 },
        sqVsRhomb: { w1: 3, h1: 3, angle1: 90, w2: 3, h2: 3, angle2: 60 },
        rectSim: { w1: 2, h1: 3, angle1: 90, w2: 6, h2: 9, angle2: 90 },
        explore: { w1: 4, h1: 4, angle1: 90, w2: 4, h2: 4, angle2: 60 },
      },
    },
  ),
  lesson(
    'TR-05',
    5,
    'Triangle Correspondence Explorer',
    'ΔABC ~ ΔDEF  ⇒  A↔D, B↔E, C↔F  &  AB/DE = BC/EF = CA/FD',
    [
      { id: 'abcDef', label: 'ΔABC ~ ΔDEF (×2)' },
      { id: 'abcRqp', label: 'ΔABC ~ ΔRQP (flip)' },
      { id: 'explore', label: 'Rotate & flip' },
    ],
    {
      abcDef: 'Sides 3, 4, 5 & 6, 8, 10  →  ΔABC ~ ΔDEF (k = 2)',
      abcRqp: 'A↔R, B↔Q, C↔P  →  ΔABC ~ ΔRQP  (AB ↔ RQ)',
      explore: 'Rotate, scale, or reflect Δ₂; vertex order stays invariant',
    },
    {
      story: [
        step('angles', '1. Match angles', 0, CORR_STORY),
        step('sides', '2. Match opposite sides', 55, CORR_STORY),
        step('order', '3. Order Δ notation', 100, CORR_STORY),
      ],
      sliders: [
        slider('rot', 'Rotate Δ₂', 0, 180, 15, 45, ['explore'], '°'),
        slider('k', 'Scale (k)', 1, 2.5, 0.5, 2, ['explore'], '×'),
        slider('flip', 'Reflect (0/1)', 0, 1, 1, 0, ['explore']),
      ],
      presetValues: {
        abcDef: { rot: 0, k: 2, flip: 0, mode: 'def' },
        abcRqp: { rot: 20, k: 1.5, flip: 1, mode: 'rqp' },
        explore: { rot: 45, k: 2, flip: 0, mode: 'def' },
      },
    },
  ),
  lesson(
    'TR-06',
    6,
    'Basic Proportionality Theorem Playground',
    'DE ∥ BC  ⇒  AD / DB = AE / EC',
    [
      { id: 'ratio32', label: 'AD=6, DB=4, AC=15' },
      { id: 'ex3264', label: 'AD=3, DB=2, AE=6' },
      { id: 'mid', label: 'Midpoint (1:1)' },
      { id: 'explore', label: 'Slide DE ∥ BC' },
    ],
    {
      ratio32: 'DE ∥ BC, AD=6, DB=4, AC=15  →  AE=9, EC=6  (ratio 3/2)',
      ex3264: 'DE ∥ BC, AD=3, DB=2, AE=6  →  EC=4  (ratio 3/2)',
      mid: 't = 0.5  →  AD/DB = AE/EC = 1  (DE bisects both sides)',
      explore: 'Slide D along AB (0 < t < 1) and shift apex A',
    },
    {
      story: [
        step('parallel', '1. Draw DE ∥ BC', 0, BPT_STORY),
        step('measure', '2. Measure segments', 55, BPT_STORY),
        step('ratios', '3. Equal ratios', 100, BPT_STORY),
      ],
      sliders: [
        slider('t', 'Split ratio (t)', 0.2, 0.8, 0.05, 0.6, ['explore']),
        slider('apexShift', 'Shift apex A', -60, 60, 10, 0, ['explore']),
      ],
      presetValues: {
        ratio32: { t: 0.6, apexShift: -20, ab: 10, ac: 15 },
        ex3264: { t: 0.6, apexShift: 15, ab: 5, ac: 10 },
        mid: { t: 0.5, apexShift: 0, ab: 10, ac: 12 },
        explore: { t: 0.6, apexShift: 0, ab: 10, ac: 15 },
      },
    },
  ),
  lesson(
    'TR-07',
    7,
    'BPT Visual Proof Lab',
    'ar(ADE)/ar(BDE) = AD/DB  &  ar(BDE) = ar(DEC)  ⇒  AD/DB = AE/EC',
    [
      { id: 'standard', label: 'Acute Δ proof' },
      { id: 'obtuse', label: 'Obtuse Δ altitude' },
      { id: 'ratio12_8', label: 'Areas 12 & 8 (3:2)' },
      { id: 'explore', label: 'Slide DE & tilt A' },
    ],
    {
      standard: 'Common altitudes EN ⊥ AB and DM ⊥ AC link areas to bases',
      obtuse: 'Obtuse Δ: altitude foot falls on extended line AB',
      ratio12_8: 'ar(ADE)=12, ar(BDE)=ar(DEC)=8  →  AD/DB = AE/EC = 3/2',
      explore: 'Move DE and tilt apex A to inspect areas and altitudes',
    },
    {
      story: [
        step('aux', '1. Join BE, CD & altitudes', 0, PROOF_STORY),
        step('left', '2. ar(ADE)/ar(BDE) = AD/DB', 35, PROOF_STORY),
        step('right', '3. ar(ADE)/ar(DEC) = AE/EC', 70, PROOF_STORY),
        step('sameBase', '4. ar(BDE) = ar(DEC)', 100, PROOF_STORY),
      ],
      sliders: [
        slider('t', 'Position DE (t)', 0.25, 0.75, 0.05, 0.6, ['explore']),
        slider('apexShift', 'Apex tilt', -90, 90, 15, 0, ['explore']),
      ],
      presetValues: {
        standard: { t: 0.6, apexShift: -15, areaADE: 12, areaSide: 8 },
        obtuse: { t: 0.55, apexShift: -85, areaADE: 15, areaSide: 10 },
        ratio12_8: { t: 0.6, apexShift: 0, areaADE: 12, areaSide: 8 },
        explore: { t: 0.6, apexShift: 0, areaADE: 12, areaSide: 8 },
      },
    },
  ),
  lesson(
    'TR-08',
    8,
    'Converse of BPT Simulator',
    'AD / DB = AE / EC  ⇔  DE ∥ BC',
    [
      { id: 'parallel46', label: '4/6 = 8/12 (∥)' },
      { id: 'skew39', label: '3.9/3 ≠ 3.6/2.4' },
      { id: 'explore', label: 'Move D & E' },
    ],
    {
      parallel46: 'AD/DB = 4/6 = 2/3 and AE/EC = 8/12 = 2/3  →  DE ∥ BC',
      skew39: '3.9/3 = 1.3 ≠ 3.6/2.4 = 1.5  →  DE is NOT parallel to BC',
      explore: 'Move D and E independently to align E with parallel E′',
    },
    {
      story: [
        step('ratios', '1. Compare AD/DB & AE/EC', 0, CONV_STORY),
        step('ref', '2. Draw DE′ ∥ BC', 55, CONV_STORY),
        step('conclude', '3. E coincides with E′?', 100, CONV_STORY),
      ],
      sliders: [
        slider('tD', 'D along AB', 0.2, 0.8, 0.05, 0.4, ['explore']),
        slider('tE', 'E along AC', 0.2, 0.8, 0.05, 0.6, ['explore']),
      ],
      presetValues: {
        parallel46: { tD: 0.4, tE: 0.4, ad: 4, db: 6, ae: 8, ec: 12 },
        skew39: { tD: 3.9 / 6.9, tE: 3.6 / 6, ad: 3.9, db: 3, ae: 3.6, ec: 2.4 },
        explore: { tD: 0.4, tE: 0.6, ad: 4, db: 6, ae: 6, ec: 4 },
      },
    },
  ),
  lesson(
    'TR-09',
    9,
    'Midpoint Theorem Explorer',
    'AD = DB & DE ∥ BC ⇒ AE = EC   |   AD = DB & AE = EC ⇒ DE ∥ BC',
    [
      { id: 'forward', label: 'D midpoint + DE ∥ BC' },
      { id: 'converse', label: 'Both midpoints D, E' },
      { id: 'explore', label: 'Move D & E' },
    ],
    {
      forward: 'AB=10, AC=14, AD=DB=5 & DE ∥ BC  ⇒  AE=EC=7 (Ex. 6.2 Q7)',
      converse: 'AB=12, AC=18, D & E midpoints  ⇒  AD/DB = AE/EC = 1  ⇒  DE ∥ BC',
      explore: 'Place D and E at 0.5 to compare forward & converse theorems',
    },
    {
      story: [
        step('given', '1. Given facts', 0, MID_STORY),
        step('theorem', '2. Apply BPT / Converse', 55, MID_STORY),
        step('result', '3. Midpoint & DE = ½BC', 100, MID_STORY),
      ],
      sliders: [
        slider('tD', 'D along AB', 0.2, 0.8, 0.1, 0.5, ['explore']),
        slider('tE', 'E along AC', 0.2, 0.8, 0.1, 0.5, ['explore']),
      ],
      presetValues: {
        forward: { tD: 0.5, tE: 0.5, ab: 10, ac: 14, mode: 'forward' },
        converse: { tD: 0.5, tE: 0.5, ab: 12, ac: 18, mode: 'converse' },
        explore: { tD: 0.5, tE: 0.5, ab: 10, ac: 14, mode: 'explore' },
      },
    },
  ),
  lesson(
    'TR-10',
    10,
    'AA and AAA Similarity Lab',
    '∠A = ∠D, ∠B = ∠E  ⇒  ∠C = ∠F = 180° − ∠A − ∠B  ⇒  ΔABC ~ ΔDEF',
    [
      { id: 'ang60_40', label: '60°, 40° (bases 3 & 5)' },
      { id: 'ang35_75', label: '35°, 75° (bases 4 & 10)' },
      { id: 'mismatch', label: 'Mismatch ∠E ≠ ∠B' },
      { id: 'explore', label: 'Set ∠A, ∠B, base DE' },
    ],
    {
      ang60_40: '∠A=60°, ∠B=40°  →  ∠C=80°, bases 3 & 5 give ratio 3/5',
      ang35_75: '∠A=35°, ∠B=75°  →  ∠C=70°, bases 4 & 10 give ratio 2/5',
      mismatch: '∠B = 40° vs ∠E = 55°  →  third angles differ, NOT similar',
      explore: 'Change ∠A, ∠B, and base DE (requires ∠A + ∠B < 180°)',
    },
    {
      story: [
        step('twoAng', '1. Match ∠A and ∠B', 0, AA_STORY),
        step('thirdAng', '2. Third angle 180°−A−B', 55, AA_STORY),
        step('ratios', '3. Check side ratios', 100, AA_STORY),
      ],
      sliders: [
        slider('degA', 'Angle A', 25, 110, 5, 60, ['explore'], '°'),
        slider('degB', 'Angle B', 25, 110, 5, 40, ['explore'], '°'),
        slider('base2', 'Base DE', 2, 8, 1, 5, ['explore']),
      ],
      presetValues: {
        ang60_40: { base1: 3, base2: 5, degA: 60, degB: 40, degE: 40 },
        ang35_75: { base1: 4, base2: 10, degA: 35, degB: 75, degE: 75 },
        mismatch: { base1: 3, base2: 5, degA: 60, degB: 40, degE: 55 },
        explore: { base1: 3, base2: 5, degA: 60, degB: 40, degE: 40 },
      },
    },
  ),
  lesson(
    'TR-11',
    11,
    'SSS Similarity Constructor',
    'AB/DE = BC/EF = CA/FD  ⇒  ∠A=∠D, ∠B=∠E, ∠C=∠F  ⇒  ΔABC ~ ΔDEF',
    [
      { id: 'sim368', label: '3,6,8 & 4.5,9,12' },
      { id: 'sim456', label: '4,5,6 & 8,10,12' },
      { id: 'degen', label: '2,3,5 (degenerate)' },
      { id: 'explore', label: 'Scale & alter side' },
    ],
    {
      sim368: '3, 6, 8 & 4.5, 9, 12  →  all ratios 2/3, angles equal (SSS)',
      sim456: '4, 5, 6 & 8, 10, 12  →  all ratios 1/2, similar by SSS',
      degen: '2 + 3 = 5 fails triangle inequality (2 + 3 ≯ 5) — rejected',
      explore: 'Scale triangle (4, 5, 6) by k or break DE proportionality',
    },
    {
      story: [
        step('ineq', '1. Check a + b > c', 0, SSS_STORY),
        step('ratios', '2. Check 3 side ratios', 55, SSS_STORY),
        step('angles', '3. Compare angles', 100, SSS_STORY),
      ],
      sliders: [
        slider('k', 'Scale (k)', 1, 2.5, 0.5, 1.5, ['explore'], '×'),
        slider('c2Override', 'Side DE', 4, 14, 0.5, 9, ['explore']),
      ],
      presetValues: {
        sim368: { a1: 3, b1: 6, c1: 8, a2: 4.5, b2: 9, c2: 12, k: 1.5, c2Override: 12 },
        sim456: { a1: 4, b1: 5, c1: 6, a2: 8, b2: 10, c2: 12, k: 2, c2Override: 12 },
        degen: { a1: 2, b1: 3, c1: 5, a2: 4, b2: 6, c2: 10, k: 2, c2Override: 10 },
        explore: { a1: 4, b1: 5, c1: 6, k: 1.5, c2Override: 9 },
      },
    },
  ),
  lesson(
    'TR-12',
    12,
    'SAS Similarity Constructor',
    'AB/DE = AC/DF  &  included ∠A = ∠D  ⇒  ΔABC ~ ΔDEF',
    [
      { id: 'sas2450', label: '2, 4 & 3, 6 (∠50°)' },
      { id: 'sas3540', label: '3, 5 & 6, 10 (∠40°)' },
      { id: 'mismatch60', label: '∠A=40° vs ∠D=60°' },
      { id: 'explore', label: 'Hinge arms & angle' },
    ],
    {
      sas2450: 'AB/DE = 2/3 = AC/DF = 4/6 & included ∠A = ∠D = 50°  →  SAS',
      sas3540: 'AB/DE = 3/6 = AC/DF = 5/10 & included ∠A = ∠D = 40°  →  SAS',
      mismatch60: 'Arm ratios match (1/2) but included ∠40° ≠ ∠60°  →  NOT similar',
      explore: 'Adjust scale k and included angles ∠A, ∠D',
    },
    {
      story: [
        step('arms', '1. Check arm ratios', 0, SAS_STORY),
        step('included', '2. Check included angle', 55, SAS_STORY),
        step('close', '3. Close BC & EF', 100, SAS_STORY),
      ],
      sliders: [
        slider('k', 'Arm scale (k)', 1, 2.5, 0.5, 1.5, ['explore'], '×'),
        slider('degA', 'Included ∠A', 25, 120, 5, 50, ['explore'], '°'),
        slider('degD', 'Included ∠D', 25, 120, 5, 50, ['explore'], '°'),
      ],
      presetValues: {
        sas2450: { ab: 2, ac: 4, de: 3, df: 6, degA: 50, degD: 50, k: 1.5 },
        sas3540: { ab: 3, ac: 5, de: 6, df: 10, degA: 40, degD: 40, k: 2 },
        mismatch60: { ab: 3, ac: 5, de: 6, df: 10, degA: 40, degD: 60, k: 2 },
        explore: { ab: 2, ac: 4, degA: 50, degD: 50, k: 1.5 },
      },
    },
  ),
  lesson(
    'TR-13',
    13,
    'Similarity Criteria Challenge',
    'Match evidence: AA (2 angles)  |  SSS (3 side ratios)  |  SAS (2 ratios + included ∠)',
    [
      { id: 'caseAA', label: 'Case 1: 40°, 70°' },
      { id: 'caseSSS', label: 'Case 2: 3,4,5 & 6,8,10' },
      { id: 'caseSAS', label: 'Case 3: 2.5, 5 & ∠70°' },
      { id: 'caseInsuff', label: 'Case 4: Non-included ∠' },
    ],
    {
      caseAA: 'Two pairs of equal angles (40°, 70°)  →  Similar by AA',
      caseSSS: 'Three proportional side pairs (3,4,5 & 6,8,10)  →  Similar by SSS',
      caseSAS: 'Two proportional arms & included 70° angle  →  Similar by SAS',
      caseInsuff: 'Non-included angle or missing side  →  Insufficient / Not similar',
    },
    {
      story: [
        step('clues', '1. Given marks only', 0, CRIT_STORY),
        step('test', '2. Test AA / SSS / SAS', 55, CRIT_STORY),
        step('reveal', '3. Reveal remaining parts', 100, CRIT_STORY),
      ],
      presetValues: {
        caseAA: { caseId: 'AA' },
        caseSSS: { caseId: 'SSS' },
        caseSAS: { caseId: 'SAS' },
        caseInsuff: { caseId: 'INSUFF' },
      },
    },
  ),
  lesson(
    'TR-14',
    14,
    'Unknown Side and Angle Finder',
    'ΔABC ~ ΔPQR  ⇒  AB/PQ = BC/QR = AC/PR  &  ∠A=∠P, ∠B=∠Q, ∠C=∠R',
    [
      { id: 'ex48', label: 'AB=4, DE=6, BC=8' },
      { id: 'ex515', label: 'AB=5, PQ=15, AC=7' },
      { id: 'explore', label: 'Choose k & angles' },
    ],
    {
      ex48: 'AB/DE = 4/6 = 8/EF  →  EF = 12;  ∠A=80°, ∠B=60°  →  ∠C = 40°',
      ex515: 'AB/PQ = 5/15 = 7/PR  →  PR = 21;  ∠A=50°, ∠B=60°  →  ∠R = 70°',
      explore: 'Scale triangle & solve unknown side and third angle',
    },
    {
      story: [
        step('map', '1. Match vertices', 0, FIND_STORY),
        step('ratio', '2. Build ratio equation', 55, FIND_STORY),
        step('solve', '3. Solve side & angle', 100, FIND_STORY),
      ],
      sliders: [
        slider('k', 'Scale (k)', 1, 4, 0.5, 2, ['explore'], '×'),
        slider('degA', 'Angle A', 30, 90, 10, 50, ['explore'], '°'),
        slider('degB', 'Angle B', 30, 80, 10, 60, ['explore'], '°'),
      ],
      presetValues: {
        ex48: { ab: 4, bc: 8, ac: 7, k: 1.5, degA: 80, degB: 60 },
        ex515: { ab: 5, bc: 8, ac: 7, k: 3, degA: 50, degB: 60 },
        explore: { ab: 5, bc: 8, ac: 7, k: 2, degA: 50, degB: 60 },
      },
    },
  ),
  lesson(
    'TR-15',
    15,
    'Trapezium and Diagonal Explorer',
    'AB ∥ DC  ⇒  ΔAOB ~ ΔCOD (AA)  ⇒  OA/OC = OB/OD  &  AE/ED = BF/FC',
    [
      { id: 'ex69', label: 'AB=6, DC=9 (OA=4, OC=6)' },
      { id: 'ex3648', label: 'OA=3, OC=6, OB=4 → OD=8' },
      { id: 'explore', label: 'Resize AB, DC & EF' },
    ],
    {
      ex69: 'AB=6, DC=9  →  OA/OC = OB/OD = 2/3  (OA=4, OC=6; OB=2, OD=3)',
      ex3648: 'OA=3, OC=6, OB=4  →  3/6 = 4/OD  →  OD = 8',
      explore: 'Adjust parallel bases AB, DC and transversal EF',
    },
    {
      story: [
        step('trap', '1. Trapezium AB ∥ EF ∥ DC', 0, TRAP_STORY),
        step('diags', '2. Diagonals AC, BD at O', 55, TRAP_STORY),
        step('sim', '3. ΔAOB ~ ΔCOD (AA)', 100, TRAP_STORY),
      ],
      sliders: [
        slider('ab', 'Top base AB', 4, 10, 1, 6, ['explore']),
        slider('dc', 'Bottom base DC', 6, 14, 1, 9, ['explore']),
        slider('tEF', 'EF level (t)', 0.2, 0.8, 0.1, 0.5, ['explore']),
      ],
      presetValues: {
        ex69: { ab: 6, dc: 9, tEF: 0.5, oa: 4, oc: 6, ob: 2, od: 3 },
        ex3648: { ab: 5, dc: 10, tEF: 0.4, oa: 3, oc: 6, ob: 4, od: 8 },
        explore: { ab: 6, dc: 9, tEF: 0.5 },
      },
    },
  ),
  lesson(
    'TR-16',
    16,
    'Medians, Altitudes and Angle Bisectors Lab',
    'ΔABC ~ ΔPQR  ⇒  median / altitude / angle bisector scales by same k',
    [
      { id: 'median', label: 'Medians (CM=4, RN=6)' },
      { id: 'altitude', label: 'Altitudes (×2 scale)' },
      { id: 'bisector', label: 'Angle Bisectors' },
      { id: 'explore', label: 'Switch & scale' },
    ],
    {
      median: 'AB/PQ = 2/3, median CM = 4  →  RN = 6  (ΔAMC ~ ΔPNR by SAS)',
      altitude: 'Scale k = 2, altitude h₁ = 3  →  h₂ = 6  (ΔAMC ~ ΔPNR by AA)',
      bisector: 'Bisector ratio = side ratio k  (ΔACD ~ ΔPRS by AA)',
      explore: 'Switch Median / Altitude / Bisector and tilt apex C',
    },
    {
      story: [
        step('construct', '1. Construct segment', 0, MED_STORY),
        step('subtri', '2. Similar sub-triangles', 55, MED_STORY),
        step('ratio', '3. Verify ratio = k', 100, MED_STORY),
      ],
      sliders: [
        slider('kindIdx', '1:Med 2:Alt 3:Bis', 1, 3, 1, 1, ['explore']),
        slider('k', 'Scale (k)', 1, 2.5, 0.5, 1.5, ['explore'], '×'),
        slider('apexShift', 'Apex tilt', -70, 70, 10, -15, ['explore']),
      ],
      presetValues: {
        median: { kindIdx: 1, k: 1.5, apexShift: -15, baseLen: 6, seg1: 4 },
        altitude: { kindIdx: 2, k: 2, apexShift: -20, baseLen: 5, seg1: 3 },
        bisector: { kindIdx: 3, k: 1.5, apexShift: -15, baseLen: 6, seg1: 4 },
        explore: { kindIdx: 1, k: 1.5, apexShift: -15, baseLen: 6, seg1: 4 },
      },
    },
  ),
  lesson(
    'TR-17',
    17,
    'Moving Person and Lamp-Post Shadow',
    'ΔABE ~ ΔCDE (AA)  ⇒  (L + s) / s = H / h  ⇒  s = h·v·t / (H − h)',
    [
      { id: 'ncert', label: 'Ex. 7: H=3.6 m, t=4 s' },
      { id: 'practice', label: 'H=4 m, h=1 m, t=6 s' },
      { id: 'move', label: 'Walk from lamp' },
    ],
    {
      ncert: 'H = 3.6 m, h = 0.9 m, v = 1.2 m/s, t = 4 s  →  L = 4.8 m, s = 1.6 m',
      practice: 'H = 4 m, h = 1 m, v = 1.5 m/s, t = 6 s  →  L = 9 m, s = 3 m',
      move: 'Walk at speed v for time t; nested right Δs stay similar by AA',
    },
    {
      story: [
        step('setup', '1. Lamp H & person h', 0, LAMP_STORY),
        step('walk', '2. Walk L = v·t', 55, LAMP_STORY),
        step('aa', '3. Nested right Δs → s', 100, LAMP_STORY),
      ],
      sliders: [
        slider('t', 'Time (t)', 0, 8, 0.5, 4, ['move'], ' s'),
        slider('H', 'Lamp H', 2.5, 5, 0.5, 3.6, ['move'], ' m'),
        slider('v', 'Speed (v)', 0.5, 2, 0.1, 1.2, ['move'], ' m/s'),
      ],
      presetValues: {
        ncert: { H: 3.6, h: 0.9, v: 1.2, t: 4 },
        practice: { H: 4, h: 1, v: 1.5, t: 6 },
        move: { H: 3.6, h: 0.9, v: 1.2, t: 4 },
      },
    },
  ),
  lesson(
    'TR-18',
    18,
    'Tower Height Measurement Mission',
    'Same sun angle (AA)  ⇒  H_tower / h_pole = s_tower / s_pole',
    [
      { id: 'ex15', label: 'Pole 6 m (4 m vs 28 m)' },
      { id: 'tree', label: 'Pole 2 m (1.5 m vs 9 m)' },
      { id: 'explore', label: 'Measure shadows' },
    ],
    {
      ex15: 'Pole 6 m casts 4 m shadow; tower casts 28 m  →  Tower H = 42 m',
      tree: 'Pole 2 m casts 1.5 m shadow; tree casts 9 m  →  Tree H = 12 m',
      explore: 'Adjust pole height and simultaneous shadows on level ground',
    },
    {
      story: [
        step('pole', '1. Measure pole & shadow', 0, TOWER_STORY),
        step('rays', '2. Parallel sun rays (AA)', 55, TOWER_STORY),
        step('solve', '3. Solve tower height H', 100, TOWER_STORY),
      ],
      sliders: [
        slider('hPole', 'Pole (h)', 2, 8, 1, 6, ['explore'], ' m'),
        slider('sPole', 'Pole shadow', 1.5, 6, 0.5, 4, ['explore'], ' m'),
        slider('sTower', 'Tower shadow', 8, 32, 2, 28, ['explore'], ' m'),
      ],
      presetValues: {
        ex15: { hPole: 6, sPole: 4, sTower: 28 },
        tree: { hPole: 2, sPole: 1.5, sTower: 9 },
        explore: { hPole: 6, sPole: 4, sTower: 28 },
      },
    },
  ),
];

function visibleForPreset(items, preset) {
  return (items || []).filter((item) => !item.presets || item.presets.includes(preset));
}

export function getVisibleTrSliders(sim, state) {
  return visibleForPreset(sim.sliders, state?.preset);
}

export function getVisibleTrStory(sim, state) {
  return visibleForPreset(sim.story, state?.preset);
}

export function clampTrValue(control, raw) {
  if (!control || control.min == null || control.max == null) return raw;
  const stepSize = control.step || 1;
  const steps = Math.round((Number(raw) - control.min) / stepSize);
  const snapped = control.min + steps * stepSize;
  const decimals = (String(stepSize).split('.')[1] || '').length;
  return Number(Math.min(control.max, Math.max(control.min, snapped)).toFixed(decimals));
}

function withStoryProgress(sim, preset, values) {
  const story = getVisibleTrStory(sim, { preset });
  if (story.length) values.progress = story[story.length - 1].at;
  else delete values.progress;
  return values;
}

export function getInitialTrState(sim) {
  const values = {};
  (sim.sliders || []).forEach((item) => {
    values[item.key] = item.defaultValue;
  });
  const preset = sim.defaultPreset;
  Object.assign(values, sim.presetValues?.[preset] || {});
  return { preset, values: withStoryProgress(sim, preset, values) };
}

export function applyTrPreset(sim, prev, presetId) {
  const values = { ...(prev?.values || {}), ...(sim.presetValues?.[presetId] || {}) };
  return { preset: presetId, values: withStoryProgress(sim, presetId, values) };
}
