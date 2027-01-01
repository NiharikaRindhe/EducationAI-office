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

const PLANE_STORY = ['q2', 'q4', 'axisY', 'origin'];
const PIC_STORY = ['cat', 'rect'];
const HV_STORY = ['horiz', 'vert', 'crossX', 'crossY'];
const DIST_STORY = ['ex2341', 'pq170', 'towns'];
const ORIG_STORY = ['p34', 'p86'];
const TRI_STORY = ['rightScal', 'isosceles', 'degen'];
const QUAD_STORY = ['exSquare', 'champa', 'rhombus', 'crossed'];
const COL_STORY = ['seating', 'nonCol'];
const EQUID_STORY = ['ex4', 'ex5', 'exQ10'];
const MISS_STORY = ['q8', 'twoSol', 'noSol'];
const SEC_STORY = ['exQ1', 'prac31', 'towns'];
const MID_STORY = ['sports', 'prac'];
const RATIO_STORY = ['ex7', 'q4', 'offLine'];
const PART_STORY = ['trisect', 'quadrisect', 'yAxis', 'xAxis'];
const CONSTR_STORY = ['pgram', 'q6', 'circle'];
const RHOMB_STORY = ['q10', 'axesRh', 'nonRh'];

export const CG_SIMS = [
  lesson(
    'CG-01',
    1,
    'Coordinate Plane Explorer',
    'P(x, y): abscissa x, ordinate y  |  dist to y-axis = |x|, x-axis = |y|',
    [
      { id: 'q2', label: 'P(−3, 4) — Quad II' },
      { id: 'q4', label: 'Q(2, −5) — Quad IV' },
      { id: 'axisY', label: 'R(0, −3) — −y-axis' },
      { id: 'origin', label: 'O(0, 0) — Origin' },
      { id: 'explore', label: 'Move point P' },
    ],
    {
      q2: 'P(−3, 4) → Quadrant II  |  dist to y-axis = 3, x-axis = 4',
      q4: 'Q(2, −5) → Quadrant IV  |  dist to y-axis = 2, x-axis = 5',
      axisY: 'R(0, −3) → Negative y-axis  (belongs to NO quadrant)',
      origin: 'O(0, 0) → Origin  (zero distance to both axes)',
      explore: 'Move x and y across axes and all four quadrants',
    },
    {
      story: [
        step('plot', '1. Plot P(x, y)', 0, PLANE_STORY),
        step('proj', '2. Axis projections', 55, PLANE_STORY),
        step('classify', '3. Quadrant / axis', 100, PLANE_STORY),
      ],
      sliders: [
        slider('x', 'x (abscissa)', -6, 6, 1, -3, ['explore']),
        slider('y', 'y (ordinate)', -6, 6, 1, 4, ['explore']),
      ],
      presetValues: {
        q2: { x: -3, y: 4 },
        q4: { x: 2, y: -5 },
        axisY: { x: 0, y: -3 },
        origin: { x: 0, y: 0 },
        explore: { x: -3, y: 4 },
      },
    },
  ),
  lesson(
    'CG-02',
    2,
    'Coordinate Picture Builder',
    'Plot (x, y) in sequence and connect specified paths (half-unit precision)',
    [
      { id: 'cat', label: 'Textbook figure' },
      { id: 'rect', label: 'Rectangle (0,0)–(4,3)' },
      { id: 'explore', label: 'Step through vertices' },
    ],
    {
      cat: 'Outline A(4,8)..L(5,8)..A + triangles & whiskers at half-unit points',
      rect: 'Connect (0,0) → (4,0) → (4,3) → (0,3) → (0,0)  ⇒  4 × 3 rectangle',
      explore: 'Step through vertices and inspect half-unit coordinates',
    },
    {
      story: [
        step('vertices', '1. Plot vertices', 0, PIC_STORY),
        step('outline', '2. Connect outline', 55, PIC_STORY),
        step('features', '3. Complete figure', 100, PIC_STORY),
      ],
      sliders: [
        slider('stepCount', 'Vertices plotted', 1, 25, 1, 12, ['explore']),
        slider('halfX', 'Inspect x', 0, 9, 0.5, 3.5, ['explore']),
        slider('halfY', 'Inspect y', 3, 9, 0.5, 7, ['explore']),
      ],
      presetValues: {
        cat: { shape: 'cat', stepCount: 25, halfX: 3.5, halfY: 7 },
        rect: { shape: 'rect', stepCount: 4, halfX: 4, halfY: 3 },
        explore: { shape: 'cat', stepCount: 12, halfX: 3.5, halfY: 7 },
      },
    },
  ),
  lesson(
    'CG-03',
    3,
    'Horizontal and Vertical Distance Lab',
    'Same y: d = |x₂ − x₁|   |   Same x: d = |y₂ − y₁|   (always ≥ 0)',
    [
      { id: 'horiz', label: 'A(4,0), B(6,0) → 2' },
      { id: 'vert', label: 'C(0,3), D(0,8) → 5' },
      { id: 'crossX', label: '(−4,2) to (3,2) → 7' },
      { id: 'crossY', label: '(2,−5) to (2,1) → 6' },
      { id: 'explore', label: 'Slide endpoints' },
    ],
    {
      horiz: 'A(4, 0), B(6, 0): Δx = +2  ⇒  AB = |6 − 4| = 2 units',
      vert: 'C(0, 3), D(0, 8): Δy = +5  ⇒  CD = |8 − 3| = 5 units',
      crossX: '(−4, 2) to (3, 2): crosses y-axis  ⇒  |3 − (−4)| = 7 units',
      crossY: '(2, −5) to (2, 1): crosses x-axis  ⇒  |1 − (−5)| = 6 units',
      explore: 'Switch horizontal/vertical lock and slide endpoints across axes',
    },
    {
      story: [
        step('points', '1. Align endpoints', 0, HV_STORY),
        step('diff', '2. Signed Δ vs |Δ|', 55, HV_STORY),
        step('dist', '3. Nonnegative d', 100, HV_STORY),
      ],
      sliders: [
        slider('axis', 'Mode (1:Horiz 2:Vert)', 1, 2, 1, 1, ['explore']),
        slider('p1', 'Start coord', -6, 6, 1, -4, ['explore']),
        slider('p2', 'End coord', -6, 8, 1, 3, ['explore']),
      ],
      presetValues: {
        horiz: { axis: 1, fixed: 0, p1: 4, p2: 6 },
        vert: { axis: 2, fixed: 0, p1: 3, p2: 8 },
        crossX: { axis: 1, fixed: 2, p1: -4, p2: 3 },
        crossY: { axis: 2, fixed: 2, p1: -5, p2: 1 },
        explore: { axis: 1, fixed: 2, p1: -4, p2: 3 },
      },
    },
  ),
  lesson(
    'CG-04',
    4,
    'Distance Formula Playground',
    'PQ = √((x₂ − x₁)² + (y₂ − y₁)²)  ≥  0',
    [
      { id: 'ex2341', label: '(2,3) to (4,1) → 2√2' },
      { id: 'pq170', label: 'P(6,4), Q(−5,−3) → √170' },
      { id: 'towns', label: 'Towns (0,0) to (36,15)' },
      { id: 'explore', label: 'Move P & Q' },
    ],
    {
      ex2341: '(2,3) to (4,1): √((4−2)² + (1−3)²) = √(4 + 4) = √8 = 2√2',
      pq170: 'P(6,4), Q(−5,−3): √((−11)² + (−7)²) = √(121 + 49) = √170',
      towns: 'Town A(0,0) to B(36,15): √(36² + 15²) = √1521 = 39 km',
      explore: 'Adjust P and Q to inspect right-triangle legs and exact radical',
    },
    {
      story: [
        step('legs', '1. Right triangle legs', 0, DIST_STORY),
        step('squares', '2. Square & add Δx², Δy²', 55, DIST_STORY),
        step('root', '3. Exact √d²', 100, DIST_STORY),
      ],
      sliders: [
        slider('x2', 'Q x-coord', -6, 6, 1, 4, ['explore']),
        slider('y2', 'Q y-coord', -5, 6, 1, 3, ['explore']),
        slider('x1', 'P x-coord', -6, 6, 1, -2, ['explore']),
      ],
      presetValues: {
        ex2341: { x1: 2, y1: 3, x2: 4, y2: 1, scaleMode: 'unit' },
        pq170: { x1: 6, y1: 4, x2: -5, y2: -3, scaleMode: 'unit' },
        towns: { x1: 0, y1: 0, x2: 36, y2: 15, scaleMode: 'km' },
        explore: { x1: -2, y1: -1, x2: 4, y2: 3, scaleMode: 'unit' },
      },
    },
  ),
  lesson(
    'CG-05',
    5,
    'Distance from Origin Explorer',
    'OP = √(x² + y²)   (special case from O(0, 0); reflections keep OP equal)',
    [
      { id: 'p34', label: 'P(−3, 4) → OP = 5' },
      { id: 'p86', label: 'P(8, −6) → OP = 10' },
      { id: 'explore', label: 'Move P(x, y)' },
    ],
    {
      p34: 'P(−3, 4): OP = √((−3)² + 4²) = √(9 + 16) = 5',
      p86: 'P(8, −6): OP = √(8² + (−6)²) = 10  (same for (−8, 6), (8, 6), (−8, −6))',
      explore: 'Move P and toggle reflections to verify equal distance from origin',
    },
    {
      story: [
        step('radial', '1. Draw OP from (0,0)', 0, ORIG_STORY),
        step('legs', '2. Right Δ legs |x|, |y|', 55, ORIG_STORY),
        step('circle', '3. Equal-radius circle', 100, ORIG_STORY),
      ],
      sliders: [
        slider('x', 'x-coord', -8, 8, 1, -3, ['explore']),
        slider('y', 'y-coord', -8, 8, 1, 4, ['explore']),
        slider('reflect', 'Reflections (0/1)', 0, 1, 1, 1, ['explore']),
      ],
      presetValues: {
        p34: { x: -3, y: 4, reflect: 0 },
        p86: { x: 8, y: -6, reflect: 1 },
        explore: { x: -3, y: 4, reflect: 1 },
      },
    },
  ),
  lesson(
    'CG-06',
    6,
    'Triangle Classification Lab',
    'Check collinearity first  →  compare AB², BC², CA² for side type & right angle',
    [
      { id: 'rightScal', label: 'Ex. 1: (3,2),(−2,−3),(2,3)' },
      { id: 'isosceles', label: 'Q4: (5,−2),(6,4),(7,−2)' },
      { id: 'degen', label: 'Collinear (rejected)' },
      { id: 'explore', label: 'Move vertex C' },
    ],
    {
      rightScal: 'PQ²=50, QR²=52, PR²=2  ⇒  50 + 2 = 52  →  Right Scalene (at P)',
      isosceles: 'Sides √37, √37, 2  →  Isosceles triangle (two equal sides)',
      degen: 'Collinear points (−2,−1), (0,1), (2,3)  →  NOT a triangle',
      explore: 'Move vertex C and B to test equilateral, isosceles, right, or collinear',
    },
    {
      story: [
        step('plot', '1. Plot A, B, C', 0, TRI_STORY),
        step('sides', '2. Compare AB², BC², CA²', 55, TRI_STORY),
        step('classify', '3. Side & right-angle test', 100, TRI_STORY),
      ],
      sliders: [
        slider('cx', 'Vertex C x', -4, 6, 1, 2, ['explore']),
        slider('cy', 'Vertex C y', -4, 6, 1, 3, ['explore']),
        slider('bx', 'Vertex B x', 1, 6, 1, 4, ['explore']),
      ],
      presetValues: {
        rightScal: { ax: 3, ay: 2, bx: -2, by: -3, cx: 2, cy: 3 },
        isosceles: { ax: 5, ay: -2, bx: 6, by: 4, cx: 7, cy: -2 },
        degen: { ax: -2, ay: -1, bx: 0, by: 1, cx: 2, cy: 3 },
        explore: { ax: 0, ay: 0, bx: 4, by: 0, cx: 2, cy: 3 },
      },
    },
  ),
  lesson(
    'CG-07',
    7,
    'Quadrilateral Shape Detective',
    '4 equal sides → Rhombus  |  + equal diagonals AC = BD → Square',
    [
      { id: 'exSquare', label: 'Ex. 2: Square (√34)' },
      { id: 'champa', label: 'Q5: (−1,−2)..(−3,0)' },
      { id: 'rhombus', label: 'Rhombus (AC ≠ BD)' },
      { id: 'crossed', label: 'Crossed order (invalid)' },
      { id: 'explore', label: 'Move vertices C & D' },
    ],
    {
      exSquare: 'A(1,7),B(4,2),C(−1,−1),D(−4,4): sides √34, diagonals √68  →  Square',
      champa: '(−1,−2),(1,0),(−1,2),(−3,0): sides 2√2, diagonals 4  →  Square',
      rhombus: 'Sides 5, 5, 5, 5 but diagonals 8 ≠ 6  →  Rhombus (not a square)',
      crossed: 'Self-intersecting vertex order  →  Invalid polygon (not simple)',
      explore: 'Move C and D to test square, rhombus, rectangle, or crossed order',
    },
    {
      story: [
        step('order', '1. Check simple order', 0, QUAD_STORY),
        step('sides', '2. Measure 4 sides', 55, QUAD_STORY),
        step('diags', '3. Compare diagonals', 100, QUAD_STORY),
      ],
      sliders: [
        slider('dx', 'D x-coord', -4, 4, 1, -2, ['explore']),
        slider('dy', 'D y-coord', -2, 5, 1, 2, ['explore']),
        slider('cx', 'C x-coord', -1, 5, 1, 2, ['explore']),
      ],
      presetValues: {
        exSquare: { ax: 1, ay: 7, bx: 4, by: 2, cx: -1, cy: -1, dx: -4, dy: 4 },
        champa: { ax: -1, ay: -2, bx: 1, by: 0, cx: -1, cy: 2, dx: -3, dy: 0 },
        rhombus: { ax: 0, ay: 4, bx: 3, by: 0, cx: 0, cy: -4, dx: -3, dy: 0 },
        crossed: { ax: -2, ay: -2, bx: 2, by: 2, cx: 2, cy: -2, dx: -2, dy: 2 },
        explore: { ax: -2, ay: -2, bx: 2, by: -2, cx: 2, cy: 2, dx: -2, dy: 2 },
      },
    },
  ),
  lesson(
    'CG-08',
    8,
    'Collinearity and Classroom Seating',
    'Three distinct points are collinear  ⇔  longest segment = sum of other two',
    [
      { id: 'seating', label: 'Ex. 3: (3,1),(6,4),(8,6)' },
      { id: 'nonCol', label: 'Q3: (1,5),(2,3),(−2,−11)' },
      { id: 'explore', label: 'Move desk B' },
    ],
    {
      seating: 'AB = 3√2, BC = 2√2, AC = 5√2  ⇒  AB + BC = AC  →  Collinear!',
      nonCol: 'AB = √5, BC = √212, AC = √265  ⇒  √5 + √212 ≠ √265  →  Not collinear',
      explore: 'Move desk B on and off the line joining A and C',
    },
    {
      story: [
        step('desks', '1. Plot 3 desks', 0, COL_STORY),
        step('lengths', '2. Compute AB, BC, AC', 55, COL_STORY),
        step('sumCheck', '3. Longest = sum of two?', 100, COL_STORY),
      ],
      sliders: [
        slider('bx', 'Desk B x', 1, 7, 1, 4, ['explore']),
        slider('by', 'Desk B y', 1, 8, 1, 4, ['explore']),
      ],
      presetValues: {
        seating: { ax: 3, ay: 1, bx: 6, by: 4, cx: 8, cy: 6 },
        nonCol: { ax: 1, ay: 5, bx: 2, by: 3, cx: -2, cy: -11 },
        explore: { ax: 1, ay: 1, bx: 4, by: 4, cx: 7, cy: 7 },
      },
    },
  ),
  lesson(
    'CG-09',
    9,
    'Equidistant Point Explorer',
    'PA = PB  ⇔  PA² = PB²  (locus is the perpendicular bisector of AB)',
    [
      { id: 'ex4', label: 'Ex. 4: (7,1) & (3,5)' },
      { id: 'ex5', label: 'Ex. 5: y-axis (6,5),(−4,3)' },
      { id: 'exQ10', label: 'Q10: (3,6) & (−3,4)' },
      { id: 'explore', label: 'Move test point P' },
    ],
    {
      ex4: 'Equidistant from A(7,1), B(3,5)  ⇒  x − y = 2  (perp. bisector)',
      ex5: 'Equidistant from A(6,5), B(−4,3) on y-axis (x = 0)  ⇒  P(0, 9)',
      exQ10: 'Equidistant from (3,6), (−3,4)  ⇒  3x + y = 5',
      explore: 'Move P or lock to an axis to match PA² and PB²',
    },
    {
      story: [
        step('anchors', '1. Anchors A, B & P', 0, EQUID_STORY),
        step('equate', '2. Equate PA² = PB²', 55, EQUID_STORY),
        step('locus', '3. Perpendicular bisector', 100, EQUID_STORY),
      ],
      sliders: [
        slider('px', 'Test P x', -2, 8, 1, 3, ['explore']),
        slider('py', 'Test P y', -2, 8, 1, 3, ['explore']),
        slider('lockMode', 'Lock (0:Free 1:x-ax 2:y-ax)', 0, 2, 1, 0, ['explore']),
      ],
      presetValues: {
        ex4: { ax: 7, ay: 1, bx: 3, by: 5, px: 4, py: 2, lockMode: 0 },
        ex5: { ax: 6, ay: 5, bx: -4, by: 3, px: 0, py: 9, lockMode: 2 },
        exQ10: { ax: 3, ay: 6, bx: -3, by: 4, px: 1, py: 2, lockMode: 0 },
        explore: { ax: 6, ay: 2, bx: 2, by: 6, px: 3, py: 3, lockMode: 0 },
      },
    },
  ),
  lesson(
    'CG-10',
    10,
    'Missing Coordinate Challenge',
    '(y − y₁)² = r² − (x₂ − x₁)²  →  2 roots (RHS > 0), 1 (RHS = 0), 0 (RHS < 0)',
    [
      { id: 'q8', label: 'Q8: P(2,−3), Q(10,y), d=10' },
      { id: 'twoSol', label: 'P(0,0), Q(3,y), d=5 → ±4' },
      { id: 'noSol', label: 'P(0,0), Q(3,y), d=2 → none' },
      { id: 'explore', label: 'Adjust radius r & y' },
    ],
    {
      q8: '(y + 3)² = 10² − 8² = 36  ⇒  y + 3 = ±6  ⇒  y = 3 or y = −9',
      twoSol: 'y² = 5² − 3² = 16  ⇒  y = 4 or y = −4  (two circle intersections)',
      noSol: 'y² = 2² − 3² = −5 < 0  ⇒  no real solution (circle misses line)',
      explore: 'Change target radius r and line x to see 2, 1, or 0 solutions',
    },
    {
      story: [
        step('circle', '1. Circle of radius r', 0, MISS_STORY),
        step('eqn', '2. Solve (y − y₁)² = RHS', 55, MISS_STORY),
        step('roots', '3. Count 2, 1, or 0 roots', 100, MISS_STORY),
      ],
      sliders: [
        slider('r', 'Target distance (r)', 1, 7, 1, 5, ['explore']),
        slider('fixedVal', 'Line x =', 0, 5, 1, 3, ['explore']),
        slider('testY', 'Slide Q y', -6, 6, 1, 2, ['explore']),
      ],
      presetValues: {
        q8: { px: 2, py: -3, fixedVal: 10, r: 10, testY: 3 },
        twoSol: { px: 0, py: 0, fixedVal: 3, r: 5, testY: 4 },
        noSol: { px: 0, py: 0, fixedVal: 3, r: 2, testY: 0 },
        explore: { px: 0, py: 0, fixedVal: 3, r: 5, testY: 2 },
      },
    },
  ),
  lesson(
    'CG-11',
    11,
    'Section Formula Playground',
    'P(x, y) = ( (mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n) )   for AP : PB = m : n',
    [
      { id: 'exQ1', label: 'Q1: (−1,7) & (4,−3), 2:3' },
      { id: 'prac31', label: '(4,−3) & (8,5), 3:1 → (7,3)' },
      { id: 'towns', label: 'Ex. 6: (0,0) & (36,15), 1:2' },
      { id: 'explore', label: 'Adjust ratio m : n' },
    ],
    {
      exQ1: 'A(−1,7), B(4,−3) in ratio 2 : 3  ⇒  P(1, 3)',
      prac31: 'A(4,−3), B(8,5) in ratio 3 : 1  ⇒  P(7, 3)',
      towns: 'A(0,0), B(36,15) in ratio 1 : 2  ⇒  P(12, 5), AP=13 km, PB=26 km',
      explore: 'Adjust weights m, n (m, n > 0) and see opposite endpoint weighting',
    },
    {
      story: [
        step('segment', '1. Segment AB & ratio m:n', 0, SEC_STORY),
        step('simTri', '2. AA-similar right Δs', 55, SEC_STORY),
        step('coords', '3. Weighted coords P(x,y)', 100, SEC_STORY),
      ],
      sliders: [
        slider('m', 'Weight m (AP)', 1, 5, 1, 2, ['explore']),
        slider('n', 'Weight n (PB)', 1, 5, 1, 3, ['explore']),
        slider('bx', 'B x-coord', 2, 8, 1, 6, ['explore']),
      ],
      presetValues: {
        exQ1: { ax: -1, ay: 7, bx: 4, by: -3, m: 2, n: 3, unitLabel: 'units' },
        prac31: { ax: 4, ay: -3, bx: 8, by: 5, m: 3, n: 1, unitLabel: 'units' },
        towns: { ax: 0, ay: 0, bx: 36, by: 15, m: 1, n: 2, unitLabel: 'km' },
        explore: { ax: -2, ay: -2, bx: 6, by: 6, m: 2, n: 3, unitLabel: 'units' },
      },
    },
  ),
  lesson(
    'CG-12',
    12,
    'Midpoint and Sports Ground Simulator',
    'M = ( (x₁ + x₂)/2, (y₁ + y₂)/2 )   ⇒   AM = MB = AB/2  on segment AB',
    [
      { id: 'sports', label: 'Sports ground: (2,25) & (8,20)' },
      { id: 'prac', label: 'A(−6,−1), B(6,7) → (0,3)' },
      { id: 'explore', label: 'Slide blue flag' },
    ],
    {
      sports: 'Green (2, 25), Red (8, 20): dist √61 m  ⇒  Blue midpoint (5, 22.5)',
      prac: 'A(−6, −1), B(6, 7)  ⇒  M = (0, 3)  with AM = MB = √52',
      explore: 'Move the blue flag along AB and check off-segment equidistant points',
    },
    {
      story: [
        step('flags', '1. Place green & red flags', 0, MID_STORY),
        step('avg', '2. Average x and y', 55, MID_STORY),
        step('verify', '3. Verify AM = MB = ½AB', 100, MID_STORY),
      ],
      sliders: [
        slider('t', 'Flag position (t)', 0.1, 0.9, 0.1, 0.5, ['explore']),
        slider('offPerp', 'Off-segment shift', -2, 2, 0.5, 0, ['explore']),
      ],
      presetValues: {
        sports: { ax: 2, ay: 25, bx: 8, by: 20, t: 0.5, offPerp: 0, groundMode: 1 },
        prac: { ax: -6, ay: -1, bx: 6, by: 7, t: 0.5, offPerp: 0, groundMode: 0 },
        explore: { ax: -4, ay: -2, bx: 4, by: 6, t: 0.5, offPerp: 0, groundMode: 0 },
      },
    },
  ),
  lesson(
    'CG-13',
    13,
    'Find the Division Ratio',
    't = (Px − Ax)/(Bx − Ax) = (Py − Ay)/(By − Ay),  0 < t < 1  ⇒  AP : PB = t : (1 − t)',
    [
      { id: 'ex7', label: 'Ex. 7: (−6,10),(3,−8), P(−4,6)' },
      { id: 'q4', label: 'Q4: (−3,10),(6,−8), P(−1,6)' },
      { id: 'offLine', label: 'Off-line P(0, 6) rejected' },
      { id: 'explore', label: 'Move P along/off AB' },
    ],
    {
      ex7: 'A(−6,10), B(3,−8), P(−4,6): t = 2/9 on both axes  ⇒  ratio 2 : 7',
      q4: 'A(−3,10), B(6,−8), P(−1,6): t = 2/9 on both axes  ⇒  ratio 2 : 7',
      offLine: 'P(0, 6) gives tx = 1/3 ≠ ty = 2/9  ⇒  P is NOT collinear with AB',
      explore: 'Move P to test collinearity, internal 0 < t < 1, and ratio reduction',
    },
    {
      story: [
        step('plot', '1. Check P lies on AB', 0, RATIO_STORY),
        step('solveT', '2. Solve t from x & y', 55, RATIO_STORY),
        step('ratio', '3. Simplify m : n', 100, RATIO_STORY),
      ],
      sliders: [
        slider('px', 'P x-coord', -5, 5, 1, -2, ['explore']),
        slider('py', 'P y-coord', -5, 9, 1, 5, ['explore']),
      ],
      presetValues: {
        ex7: { ax: -6, ay: 10, bx: 3, by: -8, px: -4, py: 6 },
        q4: { ax: -3, ay: 10, bx: 6, by: -8, px: -1, py: 6 },
        offLine: { ax: -3, ay: 10, bx: 6, by: -8, px: 0, py: 6 },
        explore: { ax: -4, ay: 8, bx: 4, by: -4, px: -2, py: 5 },
      },
    },
  ),
  lesson(
    'CG-14',
    14,
    'Equal Segment Division and Axis Intersection',
    'k equal pieces → P_j = A + (j/k)(B − A)   |   x-axis: y = 0,  y-axis: x = 0',
    [
      { id: 'trisect', label: 'Ex. 8: Trisect (2,−2),(−7,4)' },
      { id: 'quadrisect', label: 'Q9: 4 parts (−2,2),(2,8)' },
      { id: 'yAxis', label: 'Ex. 9: y-axis (5,−6),(−1,−4)' },
      { id: 'xAxis', label: 'Q5: x-axis (1,−5),(−4,5)' },
      { id: 'explore', label: 'Switch k & axis' },
    ],
    {
      trisect: 'Trisect A(2,−2), B(−7,4): ratios 1:2 & 2:1  ⇒  (−1, 0), (−4, 2)',
      quadrisect: '4 equal parts A(−2,2), B(2,8)  ⇒  (−1, 7/2), (0, 5), (1, 13/2)',
      yAxis: 'A(5,−6), B(−1,−4) crosses y-axis (x = 0) in 5 : 1 at (0, −13/3)',
      xAxis: 'A(1,−5), B(−4,5) crosses x-axis (y = 0) in 1 : 1 at (−3/2, 0)',
      explore: 'Switch between equal partitions (k = 2..5) and axis intersection',
    },
    {
      story: [
        step('setup', '1. Segment AB', 0, PART_STORY),
        step('split', '2. Ratios j:(k−j) / set 0', 55, PART_STORY),
        step('coords', '3. Exact points', 100, PART_STORY),
      ],
      sliders: [
        slider('modeIdx', '1:Equal parts  2:Axis cross', 1, 2, 1, 1, ['explore']),
        slider('k', 'Equal pieces (k)', 2, 5, 1, 3, ['explore']),
        slider('axisIdx', 'Axis (1:x-axis 2:y-axis)', 1, 2, 1, 1, ['explore']),
      ],
      presetValues: {
        trisect: { modeIdx: 1, ax: 2, ay: -2, bx: -7, by: 4, k: 3, axisIdx: 2 },
        quadrisect: { modeIdx: 1, ax: -2, ay: 2, bx: 2, by: 8, k: 4, axisIdx: 1 },
        yAxis: { modeIdx: 2, ax: 5, ay: -6, bx: -1, by: -4, k: 3, axisIdx: 2 },
        xAxis: { modeIdx: 2, ax: 1, ay: -5, bx: -4, by: 5, k: 2, axisIdx: 1 },
        explore: { modeIdx: 1, ax: -4, ay: -2, bx: 4, by: 6, k: 3, axisIdx: 1 },
      },
    },
  ),
  lesson(
    'CG-15',
    15,
    'Parallelogram and Circle Constructor',
    'Parallelogram: midpoint(AC) = midpoint(BD) ⇒ D = A + C − B  |  Diameter: A = 2O − B',
    [
      { id: 'pgram', label: 'Ex. 10: (6,1),(8,2),(9,4)' },
      { id: 'q6', label: 'Q6: (1,2),(4,y),(x,6),(3,5)' },
      { id: 'circle', label: 'Q7: Circle O(2,−3), B(1,4)' },
      { id: 'explore', label: 'Move C or B' },
    ],
    {
      pgram: 'A(6,1), B(8,2), C(9,4): mid(AC) = mid(BD)  ⇒  D(7, 3)',
      q6: 'A(1,2), B(4,y), C(x,6), D(3,5)  ⇒  x = 6, y = 3  (midpoints match)',
      circle: 'Center O(2, −3), endpoint B(1, 4)  ⇒  other end A = 2O − B = (3, −10)',
      explore: 'Switch Parallelogram / Circle mode and move C or B',
    },
    {
      story: [
        step('known', '1. Plot known points', 0, CONSTR_STORY),
        step('midEq', '2. Equal midpoint O', 55, CONSTR_STORY),
        step('solve', '3. Recover missing coords', 100, CONSTR_STORY),
      ],
      sliders: [
        slider('modeIdx', '1:Parallelogram  2:Circle', 1, 2, 1, 1, ['explore']),
        slider('cx', 'Point x', -2, 7, 1, 5, ['explore']),
        slider('cy', 'Point y', -2, 6, 1, 4, ['explore']),
      ],
      presetValues: {
        pgram: { modeIdx: 1, ax: 6, ay: 1, bx: 8, by: 2, cx: 9, cy: 4, dx: 7, dy: 3, ox: 7.5, oy: 2.5 },
        q6: { modeIdx: 1, ax: 1, ay: 2, bx: 4, by: 3, cx: 6, cy: 6, dx: 3, dy: 5, ox: 3.5, oy: 4 },
        circle: { modeIdx: 2, ax: 3, ay: -10, bx: 1, by: 4, cx: 1, cy: 4, dx: 3, dy: -10, ox: 2, oy: -3 },
        explore: { modeIdx: 1, ax: 0, ay: 0, bx: 4, by: 1, cx: 5, cy: 4, dx: 1, dy: 3, ox: 1, oy: -1 },
      },
    },
  ),
  lesson(
    'CG-16',
    16,
    'Rhombus Area and Geometry Mission',
    'Valid rhombus (4 equal sides)  ⇒  Area = ½ · AC · BD  sq. units',
    [
      { id: 'q10', label: 'Q10: (3,0),(4,5),(−1,4),(−2,−1)' },
      { id: 'axesRh', label: '(0,3),(4,0),(0,−3),(−4,0) → 24' },
      { id: 'nonRh', label: 'Rectangle 5×3 (formula invalid)' },
      { id: 'explore', label: 'Resize diagonals d₁, d₂' },
    ],
    {
      q10: 'Sides √26; AC = √32 = 4√2, BD = √72 = 6√2  ⇒  Area = ½(4√2)(6√2) = 24 sq. units',
      axesRh: 'Sides 5; AC = 6, BD = 8  ⇒  Area = ½ × 6 × 8 = 24 sq. units',
      nonRh: 'Rectangle 5 × 3 has unequal sides (5 ≠ 3)  ⇒  ½·AC·BD does NOT apply!',
      explore: 'Resize perpendicular diagonals d₁ and d₂ to inspect area = ½·d₁·d₂',
    },
    {
      story: [
        step('verify', '1. Verify 4 equal sides', 0, RHOMB_STORY),
        step('diags', '2. Diagonals & 4 right Δs', 55, RHOMB_STORY),
        step('area', '3. Area = ½ · AC · BD', 100, RHOMB_STORY),
      ],
      sliders: [
        slider('d1', 'Diagonal AC (d₁)', 2, 10, 2, 6, ['explore']),
        slider('d2', 'Diagonal BD (d₂)', 2, 10, 2, 8, ['explore']),
      ],
      presetValues: {
        q10: { ax: 3, ay: 0, bx: 4, by: 5, cx: -1, cy: 4, dx: -2, dy: -1, d1: 4, d2: 6 },
        axesRh: { ax: 0, ay: 3, bx: 4, by: 0, cx: 0, cy: -3, dx: -4, dy: 0, d1: 6, d2: 8 },
        nonRh: { ax: -2, ay: -1, bx: 3, by: -1, cx: 3, cy: 2, dx: -2, dy: 2, d1: 5, d2: 3 },
        explore: { ax: 0, ay: 3, bx: 4, by: 0, cx: 0, cy: -3, dx: -4, dy: 0, d1: 6, d2: 8 },
      },
    },
  ),
];

function visibleForPreset(items, preset) {
  return (items || []).filter((item) => !item.presets || item.presets.includes(preset));
}

export function getVisibleCgSliders(sim, state) {
  return visibleForPreset(sim.sliders, state?.preset);
}

export function getVisibleCgStory(sim, state) {
  return visibleForPreset(sim.story, state?.preset);
}

export function clampCgValue(control, raw) {
  if (!control || control.min == null || control.max == null) return raw;
  const stepSize = control.step || 1;
  const steps = Math.round((Number(raw) - control.min) / stepSize);
  const snapped = control.min + steps * stepSize;
  const decimals = (String(stepSize).split('.')[1] || '').length;
  return Number(Math.min(control.max, Math.max(control.min, snapped)).toFixed(decimals));
}

function withStoryProgress(sim, preset, values) {
  const story = getVisibleCgStory(sim, { preset });
  if (story.length) values.progress = story[story.length - 1].at;
  else delete values.progress;
  return values;
}

export function getInitialCgState(sim) {
  const values = {};
  (sim.sliders || []).forEach((item) => {
    values[item.key] = item.defaultValue;
  });
  const preset = sim.defaultPreset;
  Object.assign(values, sim.presetValues?.[preset] || {});
  return { preset, values: withStoryProgress(sim, preset, values) };
}

export function applyCgPreset(sim, prev, presetId) {
  const values = { ...(prev?.values || {}), ...(sim.presetValues?.[presetId] || {}) };
  return { preset: presetId, values: withStoryProgress(sim, presetId, values) };
}
