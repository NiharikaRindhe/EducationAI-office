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

const STORY_INTRO = [
  step('pick', '1. Pick reference angle', 0, ['w345', 'p247']),
  step('roles', '2. Label Opp / Adj / Hyp', 55, ['w345', 'p247']),
  step('compare', '3. Swap angle → roles swap', 100, ['w345', 'p247']),
];

const STORY_RATIOS = [
  step('label', '1. Identify O, J, H', 0, ['worked', 'practice']),
  step('assemble', '2. Form 6 ratios', 55, ['worked', 'practice']),
  step('reciprocals', '3. Pair reciprocals', 100, ['worked', 'practice']),
];

const STORY_SCALE = [
  step('fix', '1. Fix angle', 0, ['fixed', 'k2', 'practice']),
  step('scale', '2. Scale sides ×k', 55, ['fixed', 'k2', 'practice']),
  step('compare', '3. Compare ratios', 100, ['fixed', 'k2', 'practice']),
];

const STORY_STD = [
  step('build', '1. Build triangle', 0, ['leg5', 'h8r2']),
  step('compute', '2. Evaluate sides', 55, ['leg5', 'h8r2']),
  step('record', '3. Exact ratios', 100, ['leg5', 'h8r2']),
];

export const TG_SIMS = [
  lesson(
    'TG-01',
    1,
    'Right Triangle Explorer',
    'Right ΔABC (∠B = 90°)  |  Hypotenuse AC is opposite ∠B; Opp & Adj swap with ∠A ↔ ∠C',
    [
      { id: 'w345', label: 'Worked: AB=3, BC=4, AC=5' },
      { id: 'p247', label: 'Practice: AB=24, BC=7, AC=25' },
      { id: 'explore', label: 'Explore: legs & angle' },
    ],
    {
      w345: 'AB = 3, BC = 4, AC = 5  |  ∠A ≈ 53.13°, ∠C ≈ 36.87°',
      p247: 'AB = 24, BC = 7, AC = 25  |  relative to ∠C: Opp = 24, Adj = 7, Hyp = 25',
      explore: 'H = √(AB² + BC²)  |  flip ∠A ↔ ∠C to watch Opposite and Adjacent swap',
    },
    {
      story: STORY_INTRO,
      sliders: [
        slider('refIdx', 'Reference corner (0 = ∠A, 1 = ∠C)', 0, 1, 1, 0, ['w345', 'p247', 'explore']),
        slider('hLen', 'Horizontal leg AB', 1, 30, 1, 6, ['explore'], 'u'),
        slider('vLen', 'Vertical leg BC', 1, 30, 1, 8, ['explore'], 'u'),
      ],
      presetValues: {
        w345: { hLen: 3, vLen: 4, refIdx: 0 },
        p247: { hLen: 24, vLen: 7, refIdx: 1 },
        explore: { hLen: 6, vLen: 8, refIdx: 0 },
      },
    },
  ),
  lesson(
    'TG-02',
    2,
    'Six Trigonometric Ratios Lab',
    'sin = O/H, cos = J/H, tan = O/J  |  cosec = H/O, sec = H/J, cot = J/O',
    [
      { id: 'worked', label: 'Worked: O=4, J=3, H=5' },
      { id: 'practice', label: 'Practice: O=7, J=24, H=25' },
      { id: 'explore', label: 'Explore: adjust legs' },
    ],
    {
      worked: 'O=4, J=3, H=5 → sin=4/5, cos=3/5, tan=4/3, cosec=5/4, sec=5/3, cot=3/4',
      practice: 'O=7, J=24, H=25 → all six ratios + reciprocal pairs',
      explore: 'H = √(O² + J²)  |  sin ↔ cosec, cos ↔ sec, tan ↔ cot',
    },
    {
      story: STORY_RATIOS,
      sliders: [
        slider('O', 'Opposite O', 1, 24, 1, 4, ['explore'], 'u'),
        slider('J', 'Adjacent J', 1, 24, 1, 3, ['explore'], 'u'),
      ],
      presetValues: {
        worked: { O: 4, J: 3 },
        practice: { O: 7, J: 24 },
        explore: { O: 4, J: 3 },
      },
    },
  ),
  lesson(
    'TG-03',
    3,
    'Triangle Scaling Experiment',
    'Sides ×k  ⇒  k cancels in every ratio  ⇒  ratio depends only on the angle',
    [
      { id: 'fixed', label: 'Base (×1)' },
      { id: 'k2', label: 'Scaled ×2' },
      { id: 'practice', label: 'Practice: 5-12-13 (×3)' },
      { id: 'explore', label: 'Explore: angle & scale' },
    ],
    {
      fixed: 'Angle 53.1° (3-4-5): sin = 4/5, cos = 3/5, tan = 4/3',
      k2: 'Sides 6-8-10: sin = 8/10 = 4/5, cos = 6/10 = 3/5 — identical!',
      practice: 'Sides 15-36-39: sin = 15/39 = 5/13 — scale factor k = 3 cancels',
      explore: 'AA similarity preserves all trigonometric ratios',
    },
    {
      story: STORY_SCALE,
      sliders: [
        slider('angle', 'Acute angle A', 10, 80, 1, 50, ['explore'], '°'),
        slider('k', 'Scale factor k', 0.5, 3.0, 0.1, 1.5, ['explore'], '×'),
      ],
      presetValues: {
        fixed: { angle: 53.13, k: 1, O: 4, J: 3 },
        k2: { angle: 53.13, k: 2, O: 4, J: 3 },
        practice: { angle: 22.62, k: 3, O: 5, J: 12 },
        explore: { angle: 50, k: 1.5 },
      },
    },
  ),
  lesson(
    'TG-05',
    4,
    'Find All Ratios from One Ratio',
    'One known ratio + Pythagoras (H² = O² + J²)  ⇒  all six ratios',
    [
      { id: 'tan43', label: 'Worked: tan A = 4/3' },
      { id: 'sec1312', label: 'Practice: sec A = 13/12' },
      { id: 'explore', label: 'Explore: any ratio' },
    ],
    {
      tan43: 'tan A = 4/3 → O=4k, J=3k, H=5k → sin=4/5, cos=3/5, sec=5/3',
      sec1312: 'sec A = 13/12 → H=13k, J=12k, O=5k → sin=5/13, cos=12/13, tan=5/12',
      explore: 'Valid acute range: sin, cos < 1; tan, cot > 0; sec, cosec > 1',
    },
    {
      story: [
        step('pick', '1. Pick ratio', 0, ['tan43', 'sec1312']),
        step('sides', '2. Two k-sides', 50, ['tan43', 'sec1312']),
        step('third', '3. Third side', 80, ['tan43', 'sec1312']),
        step('ratios', '4. All 6 ratios', 100, ['tan43', 'sec1312']),
      ],
      sliders: [
        slider('ratioIdx', 'Ratio (1=sin 2=cos 3=tan 4=cosec 5=sec 6=cot)', 1, 6, 1, 1, ['explore']),
        slider('n', 'Numerator', 1, 15, 1, 3, ['explore']),
        slider('d', 'Denominator', 1, 15, 1, 5, ['explore']),
      ],
      presetValues: {
        tan43: { ratioIdx: 3, n: 4, d: 3 },
        sec1312: { ratioIdx: 5, n: 13, d: 12 },
        explore: { ratioIdx: 1, n: 3, d: 5 },
      },
    },
  ),
  lesson(
    'TG-06',
    5,
    'Angle and Ratio Matching Lab',
    'Equal sine (or cosine) for acute angles  ⇒  equal angles (SSS similarity)',
    [
      { id: 'worked', label: 'Worked: 3/5 vs 6/10' },
      { id: 'practice', label: 'Practice: cos = 12/13' },
      { id: 'explore', label: 'Explore: two triangles' },
    ],
    {
      worked: 'sin A = 3/5 and sin B = 6/10 → normalized sides match → ∠A = ∠B',
      practice: 'cos A = cos B = 12/13 → opposite sides 5 and 10 → ∠A = ∠B',
      explore: 'Compare both triangles side-by-side — equal ratios lock angles together',
    },
    {
      story: [
        step('size', '1. Two triangles', 0, ['worked', 'practice']),
        step('match', '2. Compare ratios', 50, ['worked', 'practice']),
        step('sss', '3. Equal angle conclusion', 100, ['worked', 'practice']),
      ],
      sliders: [
        slider('t1O', 'Δ1 Opposite', 1, 24, 1, 3, ['explore'], 'u'),
        slider('t1J', 'Δ1 Adjacent', 1, 24, 1, 4, ['explore'], 'u'),
        slider('t2O', 'Δ2 Opposite', 1, 24, 1, 6, ['explore'], 'u'),
        slider('t2J', 'Δ2 Adjacent', 1, 24, 1, 8, ['explore'], 'u'),
      ],
      presetValues: {
        worked: { t1O: 3, t1J: 4, t2O: 6, t2J: 8 },
        practice: { t1O: 5, t1J: 12, t2O: 10, t2J: 24 },
        explore: { t1O: 3, t1J: 4, t2O: 6, t2J: 8 },
      },
    },
  ),
  lesson(
    'TG-07',
    6,
    '45° Triangle Constructor',
    'Isosceles right Δ: O = J = k, H = k√2  →  sin45° = cos45° = 1/√2, tan45° = 1',
    [
      { id: 'leg5', label: 'Worked: legs 5' },
      { id: 'h8r2', label: 'Practice: H = 8√2' },
      { id: 'explore', label: 'Explore: scale k' },
    ],
    {
      leg5: 'Legs = 5 → H = 5√2 → sin 45° = 5 / (5√2) = 1/√2',
      h8r2: 'H = 8√2 → legs = 8 → sec 45° = √2, cot 45° = 1',
      explore: 'Equal legs force both acute angles to be 45° regardless of k',
    },
    {
      story: STORY_STD,
      sliders: [
        slider('k', 'Leg length k', 1, 20, 1, 5, ['explore'], 'u'),
      ],
      presetValues: {
        leg5: { k: 5 },
        h8r2: { k: 8 },
        explore: { k: 5 },
      },
    },
  ),
  lesson(
    'TG-08',
    7,
    '30° and 60° Triangle Constructor',
    'Equilateral side 2k: half-base k, altitude k√3  →  30° / 60° exact values',
    [
      { id: 'side10', label: 'Worked: side 10' },
      { id: 'side12', label: 'Practice: side 12' },
      { id: 'explore', label: 'Explore: side & angle' },
    ],
    {
      side10: 'Side 10 → legs 5, 5√3, Hyp 10 → sin 30° = 1/2, cos 30° = √3/2',
      side12: 'Side 12 → altitude 6√3 → cosec 30° = 2, sec 60° = 2, tan 60° = √3',
      explore: 'Dropping altitude bisects equilateral 60° top into two 30°-60°-90° halves',
    },
    {
      story: [
        step('alt', '1. Drop altitude', 0, ['side10', 'side12']),
        step('halves', '2. Half-base = k', 55, ['side10', 'side12']),
        step('table', '3. 30° / 60° ratios', 100, ['side10', 'side12']),
      ],
      sliders: [
        slider('refAngle', 'Reference angle (30° or 60°)', 30, 60, 30, 30, ['side10', 'side12', 'explore'], '°'),
        slider('k', 'Half-side k (side = 2k)', 1, 20, 1, 5, ['explore'], 'u'),
      ],
      presetValues: {
        side10: { k: 5, refAngle: 30 },
        side12: { k: 6, refAngle: 60 },
        explore: { k: 5, refAngle: 30 },
      },
    },
  ),
  lesson(
    'TG-09',
    8,
    'Journey from 0° to 90°',
    'O = H sin A, J = H cos A  |  0° & 90° are limiting endpoints (undefined where denom = 0)',
    [
      { id: 'a0', label: '0°' },
      { id: 'a30', label: '30°' },
      { id: 'a45', label: '45°' },
      { id: 'a60', label: '60°' },
      { id: 'a90', label: '90°' },
      { id: 'explore', label: 'Sweep 0° → 90°' },
    ],
    {
      a0: '0°: sin=0, cos=1, tan=0, sec=1; cosec & cot undefined (÷0)',
      a30: '30°: sin=1/2, cos=√3/2, tan=1/√3',
      a45: '45°: sin=cos=1/√2, tan=cot=1',
      a60: '60°: sin=√3/2, cos=1/2, tan=√3',
      a90: '90°: sin=1, cos=0, cosec=1, cot=0; tan & sec undefined (÷0)',
      explore: 'As A goes 0° → 90°, sin A climbs 0 → 1 while cos A falls 1 → 0',
    },
    {
      story: [
        step('zero', '1. Collapse toward 0°', 0, ['a0', 'a30', 'a45', 'a60', 'a90']),
        step('end0', '2. Mid standard angles', 50, ['a0', 'a30', 'a45', 'a60', 'a90']),
        step('end90', '3. Collapse toward 90°', 100, ['a0', 'a30', 'a45', 'a60', 'a90']),
      ],
      sliders: [
        slider('angle', 'Angle A', 0, 90, 1, 45, ['explore'], '°'),
      ],
      presetValues: {
        a0: { angle: 0 },
        a30: { angle: 30 },
        a45: { angle: 45 },
        a60: { angle: 60 },
        a90: { angle: 90 },
        explore: { angle: 45 },
      },
    },
  ),
  lesson(
    'TG-11',
    9,
    'Missing Side Calculator',
    'Match known side + unknown side to sin/cos/tan  →  solve remaining sides',
    [
      { id: 'worked', label: 'Worked: 30°, Opp = 5' },
      { id: 'practice', label: 'Practice: 60°, Adj = 4' },
      { id: 'explore', label: 'Explore: angle & side' },
    ],
    {
      worked: '∠ = 30°, Opp = 5 → tan 30° = 5/Adj ⇒ Adj = 5√3; sin 30° = 5/Hyp ⇒ Hyp = 10',
      practice: '∠ = 60°, Adj = 4 → tan 60° = Opp/4 ⇒ Opp = 4√3; cos 60° = 4/Hyp ⇒ Hyp = 8',
      explore: 'One acute angle (30°, 45°, 60°) + one side locks the entire triangle',
    },
    {
      story: [
        step('mark', '1. Mark known side', 0, ['worked', 'practice']),
        step('ratio', '2. Pick matching ratio', 50, ['worked', 'practice']),
        step('verify', '3. Solve & verify Pythagoras', 100, ['worked', 'practice']),
      ],
      sliders: [
        slider('angle', 'Standard angle (30°, 45°, 60°)', 30, 60, 15, 45, ['explore'], '°'),
        slider('knownIdx', 'Known side (1=Opp, 2=Adj, 3=Hyp)', 1, 3, 1, 3, ['explore']),
        slider('len', 'Known length', 1, 20, 1, 10, ['explore'], 'u'),
      ],
      presetValues: {
        worked: { angle: 30, knownIdx: 1, len: 5 },
        practice: { angle: 60, knownIdx: 2, len: 4 },
        explore: { angle: 45, knownIdx: 3, len: 10 },
      },
    },
  ),
  lesson(
    'TG-14',
    10,
    'Pythagorean Identity Visual Proof',
    'O² + J² = H²   ÷ H²   →   sin²A + cos²A = 1',
    [
      { id: 'three45', label: 'Worked: 3-4-5' },
      { id: 'five13', label: 'Practice: 5-12-13' },
      { id: 'explore', label: 'Explore: O & J' },
    ],
    {
      three45: '(3/5)² + (4/5)² = 9/25 + 16/25 = 1',
      five13: '(5/13)² + (12/13)² = 25/169 + 144/169 = 1',
      explore: 'Area of sin²A bar + cos²A bar always equals 1 unit bar',
    },
    {
      story: [
        step('areas', '1. Squares O² + J² = H²', 0, ['three45', 'five13']),
        step('divide', '2. Divide by H²', 55, ['three45', 'five13']),
        step('sub', '3. sin²A + cos²A = 1', 100, ['three45', 'five13']),
      ],
      sliders: [
        slider('O', 'Opposite leg O', 1, 20, 1, 3, ['explore'], 'u'),
        slider('J', 'Adjacent leg J', 1, 20, 1, 4, ['explore'], 'u'),
      ],
      presetValues: {
        three45: { O: 3, J: 4 },
        five13: { O: 5, J: 12 },
        explore: { O: 3, J: 4 },
      },
    },
  ),
  lesson(
    'TG-15',
    11,
    'Three Trigonometric Identities Lab',
    'Divide O² + J² = H² by H², J², or O²  →  all three Pythagorean identities',
    [
      { id: 'three45', label: 'Worked: 3-4-5' },
      { id: 'rthree', label: 'Practice: tan A = √3' },
      { id: 'explore', label: 'Explore: sides & divisor' },
    ],
    {
      three45: '÷H² → sin²+cos²=1  |  ÷J² → 1+tan²=sec²  |  ÷O² → 1+cot²=cosec²',
      rthree: 'tan A = √3 (O=√3, J=1, H=2) → 1 + (√3)² = 4 = sec²A',
      explore: 'Notice domain exclusions: tan/sec fail at 90° (J=0); cot/cosec fail at 0° (O=0)',
    },
    {
      story: [
        step('pick', '1. Pick divisor (H², J², O²)', 0, ['three45', 'rthree']),
        step('divide', '2. Divide O² + J² = H²', 55, ['three45', 'rthree']),
        step('domain', '3. Check endpoint domains', 100, ['three45', 'rthree']),
      ],
      sliders: [
        slider('divIdx', 'Divisor (1=÷H², 2=÷J², 3=÷O²)', 1, 3, 1, 1, ['three45', 'rthree', 'explore']),
        slider('O', 'Opposite leg O', 1, 20, 1, 3, ['explore'], 'u'),
        slider('J', 'Adjacent leg J', 1, 20, 1, 4, ['explore'], 'u'),
      ],
      presetValues: {
        three45: { O: 3, J: 4, divIdx: 1, useRoot: 0 },
        rthree: { O: 1, J: 1, divIdx: 2, useRoot: 1 },
        explore: { O: 3, J: 4, divIdx: 1, useRoot: 0 },
      },
    },
  ),
  lesson(
    'TG-18',
    12,
    'Trigonometry Myth Buster & Mission',
    'Test common misconceptions with geometric counterexamples & identity shortcuts',
    [
      { id: 'myth1', label: 'Myth: tan A < 1' },
      { id: 'myth2', label: 'Myth: sin A = 4/3' },
      { id: 'myth3', label: 'Myth: sin(A+B) split' },
      { id: 'truth', label: 'Truth: sin A = cos A' },
      { id: 'final', label: 'Mission: 9sec² − 9tan²' },
      { id: 'explore', label: 'Test A & B' },
    ],
    {
      myth1: 'False: at 60°, O = √3 > J = 1 ⇒ tan 60° = √3 ≈ 1.732 > 1',
      myth2: 'False: Opp leg can never exceed Hyp ⇒ sin A ≤ 1 always',
      myth3: 'False: sin(30°+30°) = sin 60° = √3/2 ≈ 0.866 ≠ 1 = sin 30° + sin 30°',
      truth: 'True in [0°, 90°]: sin A = cos A intersects uniquely at A = 45° (both = 1/√2)',
      final: '9sec²A − 9tan²A = 9(sec²A − tan²A) = 9 × 1 = 9',
      explore: 'Slide A and B to compare sin(A+B) vs sin A + sin B and sin A vs cos A',
    },
    {
      story: [
        step('predict', '1. Claim check', 0, ['myth1', 'myth2', 'myth3', 'truth', 'final']),
        step('counter', '2. Visual counterexample', 55, ['myth1', 'myth2', 'myth3', 'truth', 'final']),
        step('final', '3. Proof summary', 100, ['myth1', 'myth2', 'myth3', 'truth', 'final']),
      ],
      sliders: [
        slider('angleA', 'Angle A', 5, 85, 5, 30, ['explore'], '°'),
        slider('angleB', 'Angle B', 5, 85, 5, 30, ['explore'], '°'),
      ],
      presetValues: {
        myth1: { angleA: 60, angleB: 30 },
        myth2: { angleA: 45, angleB: 30 },
        myth3: { angleA: 30, angleB: 30 },
        truth: { angleA: 45, angleB: 45 },
        final: { angleA: 45, angleB: 45 },
        explore: { angleA: 30, angleB: 30 },
      },
    },
  ),
];

export function clampTgValue(control, raw) {
  if (!control || control.min == null || control.max == null) return raw;
  const stepSize = control.step || 1;
  const steps = Math.round((Number(raw) - control.min) / stepSize);
  const snapped = control.min + steps * stepSize;
  const decimals = (String(stepSize).split('.')[1] || '').length;
  return Number(Math.min(control.max, Math.max(control.min, snapped)).toFixed(decimals));
}

export function getInitialTgState(sim) {
  const values = {};
  (sim.sliders || []).forEach((item) => {
    values[item.key] = item.defaultValue;
  });
  const preset = sim.defaultPreset;
  Object.assign(values, sim.presetValues?.[preset] || {});
  const story = getVisibleTgStory(sim, { preset });
  if (story.length) values.progress = story[story.length - 1].at;
  else delete values.progress;
  return { preset, values };
}

export function applyTgPreset(sim, prev, presetId) {
  const values = { ...(prev?.values || {}), ...(sim.presetValues?.[presetId] || {}) };
  const story = getVisibleTgStory(sim, { preset: presetId });
  if (story.length) values.progress = story[story.length - 1].at;
  else delete values.progress;
  return { preset: presetId, values };
}

export function getVisibleTgSliders(sim, state) {
  return (sim.sliders || []).filter((item) => !item.presets || item.presets.includes(state?.preset));
}

export function getVisibleTgStory(sim, state) {
  return (sim.story || []).filter((item) => !item.presets || item.presets.includes(state?.preset));
}
