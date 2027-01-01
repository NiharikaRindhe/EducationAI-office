// Configuration and parameter definitions for Class 10 Science — Chapter 9:
// Light — Reflection and Refraction (CH09-SIM-01 through CH09-SIM-27).

export const CH09_SIMS = [
  {
    id: 'CH09-SIM-01',
    num: 1,
    title: 'Law of Reflection',
    equation: '∠i = ∠r (Measured From Normal; Incident Ray, Normal & Reflected Ray Lie in Same Plane)',
    presets: [
      { id: 'lab', label: 'Angle Protractor Lab' },
      { id: 'normal_inc', label: 'Normal Incidence (i = 0°)' },
      { id: 'check35', label: 'Check Case: i = 35°' },
    ],
    presetEquations: {
      lab: 'Rotate Incident Ray: ∠i (From Normal) = ∠r (From Normal)',
      normal_inc: 'Normal Incidence (i = 0°): Ray Strikes Along Normal & Retraces Path (r = 0°)',
      check35: 'If ∠i = 35° From Normal, Then ∠r = 35° (Not 55° From Mirror Surface)',
    },
    defaultPreset: 'lab',
    sliders: [
      { key: 'angleI', label: 'Angle of Incidence (i)', min: 0, max: 75, step: 1, defaultValue: 35, unit: '°' },
    ],
  },
  {
    id: 'CH09-SIM-02',
    num: 2,
    title: 'Plane Mirror Image & Lateral Inversion',
    equation: 'Plane Mirror: Virtual, Erect, Same Size (h′ = h), |v| = |u|, Lateral Inversion',
    presets: [
      { id: 'ray_dist', label: 'Ray & Distance Trace' },
      { id: 'text_card', label: 'Asymmetric Text Card' },
    ],
    presetEquations: {
      ray_dist: 'Reflected Rays Extended Backward (Dashed) Locate Virtual Erect Image at |v| = |u|',
      text_card: 'Lateral Inversion: Apparent Left–Right Reversal Under Geometric Reflection',
    },
    defaultPreset: 'ray_dist',
    sliders: [
      { key: 'objDist', label: 'Object Distance |u|', min: 2, max: 8, step: 0.5, defaultValue: 4.5, unit: ' cm' },
      { key: 'objHeight', label: 'Object Height (h)', min: 1.5, max: 4.5, step: 0.5, defaultValue: 3.0, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-04',
    num: 3,
    title: 'Mirror Anatomy Builder',
    equation: 'Fig. 9.1–9.2: Pole (P), Centre of Curvature (C), Focus (F), Aperture & R = 2f',
    presets: [
      { id: 'concave', label: 'Concave Mirror (Inward)' },
      { id: 'convex', label: 'Convex Mirror (Outward)' },
    ],
    presetEquations: {
      concave: 'Concave Mirror: Reflecting Face Curves Inward; C & F Lie in Front of Mirror',
      convex: 'Convex Mirror: Reflecting Face Bulges Outward; C & F Lie Behind Mirror',
    },
    defaultPreset: 'concave',
    sliders: [
      { key: 'radius', label: 'Radius of Curvature |R|', min: 10, max: 28, step: 2, defaultValue: 20, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-05',
    num: 4,
    title: 'Spherical Mirror Focus Lab',
    equation: 'Activity 9.2: Concave Real Focus F (Screen Spot) vs Convex Virtual Focus F (Dashed)',
    presets: [
      { id: 'concave', label: 'Concave Mirror (Real Focus)' },
      { id: 'convex', label: 'Convex Mirror (Virtual Focus)' },
    ],
    presetEquations: {
      concave: 'Parallel Rays Converge at Real Focus F in Front; Pole-to-Sharp-Spot Distance PF ≈ f',
      convex: 'Parallel Rays Diverge; Dashed Backward Extensions Meet at Virtual Focus F Behind Mirror',
    },
    defaultPreset: 'concave',
    sliders: [
      { key: 'focalMag', label: 'Focal Length |f|', min: 8, max: 20, step: 1, defaultValue: 12, unit: ' cm' },
      { key: 'screenPos', label: 'Screen / Probe Distance', min: 4, max: 24, step: 0.5, defaultValue: 16, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-06',
    num: 5,
    title: 'Principal Ray Rules for Mirrors',
    equation: 'Figs. 9.3–9.6: Four Standard Paraxial Ray Rules for Spherical Mirrors',
    presets: [
      { id: 'concave', label: 'Concave Mirror' },
      { id: 'convex', label: 'Convex Mirror' },
    ],
    presetEquations: {
      concave: 'Concave Rules: Parallel ↔ F, Through C → Retraces, At Pole P → ∠i = ∠r',
      convex: 'Convex Rules: Parallel ↔ Virtual F, Toward C → Retraces, At Pole P → ∠i = ∠r',
    },
    defaultPreset: 'concave',
    sliders: [
      { key: 'rayOffset', label: 'Incident Ray Height (h)', min: 20, max: 70, step: 5, defaultValue: 45, unit: ' px' },
    ],
  },
  {
    id: 'CH09-SIM-07',
    num: 6,
    title: 'Concave Mirror Image Position Lab',
    equation: 'Activity 9.3 / Table 9.1: Six Image Cases for a Concave Mirror (f = 10 cm)',
    presets: [
      { id: 'bench', label: 'Free Optical Bench' },
      { id: 'at_inf', label: '1. At Infinity' },
      { id: 'beyond_c', label: '2. Beyond C' },
      { id: 'at_c', label: '3. At C' },
      { id: 'between_cf', label: '4. Between C & F' },
      { id: 'at_f', label: '5. At F' },
      { id: 'inside_f', label: '6. Between F & P' },
    ],
    presetEquations: {
      bench: 'Move Candle & Screen (f = 10 cm, C = 20 cm): Compare Real Screen Images vs Virtual View',
      at_inf: 'Table 9.1 (1): Object at Infinity → Image at F, Real, Inverted, Point-Sized',
      beyond_c: 'Table 9.1 (2): Object Beyond C → Image Between F & C, Real, Inverted, Diminished',
      at_c: 'Table 9.1 (3): Object At C → Image At C, Real, Inverted, Same Size',
      between_cf: 'Table 9.1 (4): Object Between C & F → Image Beyond C, Real, Inverted, Enlarged',
      at_f: 'Table 9.1 (5): Object At F → Reflected Rays Parallel, Image at Infinity (No Screen Image)',
      inside_f: 'Table 9.1 (6): Object Between F & P → Virtual, Erect, Enlarged Behind Mirror (No Screen)',
    },
    defaultPreset: 'bench',
    sliders: [
      { key: 'objDist', label: 'Object Distance |u| (f = 10 cm)', min: 4, max: 32, step: 0.5, defaultValue: 26, unit: ' cm' },
      { key: 'screenPos', label: 'Sliding Screen Distance', min: 6, max: 40, step: 0.5, defaultValue: 16.5, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-08',
    num: 7,
    title: 'Concave Mirror Ray Diagram Challenge',
    equation: 'Activity 9.4 / Fig. 9.7: Construct Any Two Principal Rays to Locate Image',
    presets: [
      { id: 'beyond_c', label: 'Case: Beyond C' },
      { id: 'at_c', label: 'Case: At C' },
      { id: 'between_cf', label: 'Case: Between C & F' },
      { id: 'inside_f', label: 'Case: Between F & P' },
    ],
    presetEquations: {
      beyond_c: 'Construct 2 Rays (Beyond C): Solid Intersection Locates Real Inverted Diminished Image',
      at_c: 'Construct 2 Rays (At C): Intersection at C Locates Same-Size Inverted Real Image',
      between_cf: 'Construct 2 Rays (Between C & F): Intersection Beyond C Locates Enlarged Real Image',
      inside_f: 'Construct 2 Rays (Inside F): Extend Reflected Rays Backward (Dashed) to Virtual Image',
    },
    defaultPreset: 'beyond_c',
    sliders: [],
  },
  {
    id: 'CH09-SIM-09',
    num: 8,
    title: 'Convex Mirror Pencil Lab',
    equation: 'Activity 9.5 / Fig. 9.8 / Table 9.2: Convex Mirror Always Forms Virtual, Erect, Diminished Image',
    presets: [
      { id: 'bench', label: 'Movable Pencil Lab' },
      { id: 'at_inf', label: 'Object at Infinity' },
      { id: 'compare_plane', label: 'Compare vs Plane Mirror' },
    ],
    presetEquations: {
      bench: 'Table 9.2: Finite Object → Virtual, Erect, Diminished Image Between P & F',
      at_inf: 'Table 9.2: Object at Infinity → Virtual, Erect, Point-Sized Image at F Behind Mirror',
      compare_plane: 'Convex Mirror Forms Diminished Image Closer to P Than Plane Mirror (h′ < h)',
    },
    defaultPreset: 'bench',
    sliders: [
      { key: 'objDist', label: 'Pencil Distance |u| (f = +12 cm)', min: 3, max: 30, step: 1, defaultValue: 12, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-10',
    num: 9,
    title: 'Rear-view Mirror Field of View',
    equation: 'Activity 9.6: Convex Rear-View Mirror Gives Erect Image & Wider Field of View',
    presets: [
      { id: 'convex', label: 'Convex Mirror' },
      { id: 'plane', label: 'Plane Mirror' },
      { id: 'concave', label: 'Concave Mirror' },
    ],
    presetEquations: {
      convex: 'Convex Rear-View: Outward Curve Captures Wide Field + Always Erect Diminished Image',
      plane: 'Plane Rear-View: Erect Same-Size Image Over Narrower Angular Field for Same Aperture',
      concave: 'Concave Mirror: Narrow Field & Inverted Image for Distant Objects — Unsuitable Rear-View',
    },
    defaultPreset: 'convex',
    sliders: [
      { key: 'aperture', label: 'Mirror Width (Aperture)', min: 30, max: 80, step: 5, defaultValue: 50, unit: ' mm' },
    ],
  },
  {
    id: 'CH09-SIM-12',
    num: 10,
    title: 'Mirror Formula & Magnification Lab',
    equation: '1/f = 1/v + 1/u  |  m = h′/h = −v/u  (Light Left → Right, Origin at Pole P)',
    presets: [
      { id: 'explore', label: 'Explore Sign & Ray Lab' },
      { id: 'ex91', label: 'Example 9.1 (Convex, u = −5 m)' },
      { id: 'ex92', label: 'Example 9.2 (Concave, u = −25 cm)' },
      { id: 'challenge', label: 'Challenge Mode' },
    ],
    presetEquations: {
      explore: 'New Cartesian: Left of P Negative, Right Positive | 1/f = 1/v + 1/u | m = −v/u',
      ex91: 'NCERT Ex 9.1: Convex R = +3.00 m (f = +1.50 m), u = −5.00 m → v = +1.15 m, m = +0.23',
      ex92: 'NCERT Ex 9.2: Concave f = −15.0 cm, u = −25.0 cm, h = +4.0 cm → v = −37.5 cm, h′ = −6.0 cm',
      challenge: 'Challenge: Assign Signs, Compute v & m = −v/u, Verify With Ray Diagram',
    },
    defaultPreset: 'explore',
    sliders: [
      { key: 'uMag', label: 'Object Distance |u| (u < 0)', min: 5, max: 35, step: 1, defaultValue: 25, unit: ' cm' },
      { key: 'fMag', label: 'Focal Length |f|', min: 8, max: 20, step: 1, defaultValue: 15, unit: ' cm' },
      { key: 'objH', label: 'Object Height (h)', min: 2, max: 6, step: 0.5, defaultValue: 4, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-13',
    num: 11,
    title: 'Apparent Depth: Coin & Pencil in Water',
    equation: 'Activity 9.7: Water-to-Air Refraction Raises Apparent Coin & Appears to Bend Pencil',
    presets: [
      { id: 'coin', label: 'Coin in Bucket (Aim vs Ray)' },
      { id: 'pencil', label: 'Straight Pencil in Water' },
    ],
    presetEquations: {
      coin: 'Activity 9.7: Rays Refract Away From Normal Into Air; Backward Extensions Give Raised Coin',
      pencil: 'Refraction at Water Surface Makes Submerged Part Appear Raised (Pencil Remains Straight)',
    },
    defaultPreset: 'coin',
    sliders: [
      { key: 'waterDepth', label: 'Water Depth', min: 0, max: 100, step: 5, defaultValue: 80, unit: '%' },
      { key: 'viewAngle', label: 'Observer Viewing Angle', min: 10, max: 55, step: 5, defaultValue: 30, unit: '°' },
    ],
  },
  {
    id: 'CH09-SIM-14',
    num: 12,
    title: 'Disappearing Coin Reappears',
    equation: 'Activity 9.8: Adding Water Bends Ray Over Opaque Bowl Rim Into Observer’s Eye',
    presets: [
      { id: 'experiment', label: 'Bowl Rim Occlusion Lab' },
      { id: 'ray_compare', label: 'Empty vs Water Ray Compare' },
    ],
    presetEquations: {
      experiment: 'Move Eye Past Rim Occlusion, Then Pour Water: Coin Stays Put, Refracted Ray Reaches Eye',
      ray_compare: 'Empty Bowl Blocks Straight Ray; Adding Water Bends Light Over Rim Into View',
    },
    defaultPreset: 'experiment',
    sliders: [
      { key: 'waterLevel', label: 'Water Level in Bowl', min: 0, max: 100, step: 5, defaultValue: 0, unit: '%' },
      { key: 'eyeShift', label: 'Observer Eye Position', min: 0, max: 100, step: 5, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH09-SIM-16',
    num: 13,
    title: 'Four-pin Glass Slab & Lateral Shift Lab',
    equation: 'Activity 9.10 / Fig. 9.10: Emergent Ray Parallel (∠e = ∠i) With Lateral Shift d',
    presets: [
      { id: 'pins', label: 'Four-Pin Tracing (Activity 9.10)' },
      { id: 'shift', label: 'Thickness & Lateral Shift Lab' },
    ],
    presetEquations: {
      pins: 'Align Pins E, F (Incident) & G, H (Emergent): Trace Normals & Verify ∠e = ∠i',
      shift: 'Lateral Shift d = t·sin(i − r)/cos r Increases With Thickness t & Drops to 0 at i = 0°',
    },
    defaultPreset: 'pins',
    sliders: [
      { key: 'angleI', label: 'Angle of Incidence (i)', min: 0, max: 65, step: 5, defaultValue: 40, unit: '°' },
      { key: 'thickness', label: 'Slab Thickness (t)', min: 2, max: 8, step: 0.5, defaultValue: 4.5, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-17',
    num: 14,
    title: 'Refraction Laws & Snell’s Law',
    equation: 'Snell’s Law: n₁ sin i = n₂ sin r  (sin i / sin r = constant = n₂₁)',
    presets: [
      { id: 'air_glass', label: 'Air → Crown Glass (1.0003 → 1.52)' },
      { id: 'air_water', label: 'Air → Water (1.0003 → 1.33)' },
      { id: 'glass_air', label: 'Glass → Air (1.52 → 1.0003)' },
    ],
    presetEquations: {
      air_glass: 'Rarer to Denser (Air → Glass): Bends Toward Normal (r < i); sin i / sin r ≈ 1.52',
      air_water: 'Rarer to Denser (Air → Water): Bends Toward Normal (r < i); sin i / sin r ≈ 1.33',
      glass_air: 'Denser to Rarer (Glass → Air): Bends Away From Normal (r > i); Beyond Critical → No Transmitted Ray',
    },
    defaultPreset: 'air_glass',
    sliders: [
      { key: 'angleI', label: 'Angle of Incidence (i)', min: 0, max: 75, step: 1, defaultValue: 35, unit: '°' },
    ],
  },
  {
    id: 'CH09-SIM-18',
    num: 15,
    title: 'Refractive Index, Light Speed & Optical Density',
    equation: 'Table 9.3: n = c / v  |  n₂₁ = v₁ / v₂ = n₂ / n₁  |  Optical Density ≠ Mass Density',
    presets: [
      { id: 'table93', label: 'Table 9.3 Speed & Index Explorer' },
      { id: 'kerosene_water', label: 'Kerosene vs Water Density Check' },
    ],
    presetEquations: {
      table93: 'Larger n Means Slower Light Speed v = c / n (Air 1.0003, Water 1.33, Glass 1.52, Diamond 2.42)',
      kerosene_water: 'Kerosene (n = 1.44) Is Optically Denser Than Water (n = 1.33) Despite Lower Mass Density',
    },
    defaultPreset: 'table93',
    sliders: [],
  },
  {
    id: 'CH09-SIM-19',
    num: 16,
    title: 'Convex and Concave Lens Anatomy',
    equation: 'Fig. 9.12: Optical Centre (O), Principal Axis, Centres C₁/C₂ & Principal Foci F₁/F₂',
    presets: [
      { id: 'convex', label: 'Double Convex Lens' },
      { id: 'concave', label: 'Double Concave Lens' },
      { id: 'compare', label: 'Compare Profiles' },
    ],
    presetEquations: {
      convex: 'Convex Lens: Thicker at Middle, Converging in Air; Two Foci F₁ & F₂ Equidistant From O',
      concave: 'Concave Lens: Thinner at Middle, Diverging in Air; Two Foci F₁ & F₂ Equidistant From O',
      compare: 'Thin-Lens Profile Comparison: Central Thickness & Converging vs Diverging Action',
    },
    defaultPreset: 'convex',
    sliders: [],
  },
  {
    id: 'CH09-SIM-20',
    num: 17,
    title: 'Spherical Lens Focus Lab',
    equation: 'Activity 9.11 / Fig. 9.12: Convex Real Focus F₂ vs Concave Virtual Focus F₁',
    presets: [
      { id: 'convex', label: 'Convex Lens (Real Focus)' },
      { id: 'concave', label: 'Concave Lens (Virtual Focus)' },
    ],
    presetEquations: {
      convex: 'Parallel Rays Converge at Real Focus F₂ on Far Side; Sharp Spot on Screen at OF₂ = f',
      concave: 'Parallel Rays Diverge; Dashed Backward Extensions Meet at Virtual Focus F₁ (No Screen Capture)',
    },
    defaultPreset: 'convex',
    sliders: [
      { key: 'focalMag', label: 'Focal Length |f|', min: 8, max: 20, step: 1, defaultValue: 12, unit: ' cm' },
      { key: 'screenPos', label: 'Sliding Screen Distance (+x)', min: 4, max: 24, step: 0.5, defaultValue: 16, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-21',
    num: 18,
    title: 'Principal Ray Rules for Lenses',
    equation: 'Figs. 9.13–9.15: Parallel ↔ Focus & Undeviated Optical Centre (O) Thin-Lens Rules',
    presets: [
      { id: 'convex', label: 'Convex Lens Rules' },
      { id: 'concave', label: 'Concave Lens Rules' },
    ],
    presetEquations: {
      convex: 'Convex: Parallel → F₂, Through F₁ → Parallel, Through O → Undeviated',
      concave: 'Concave: Parallel → Appears From F₁, Toward F₂ → Parallel, Through O → Undeviated',
    },
    defaultPreset: 'convex',
    sliders: [
      { key: 'rayOffset', label: 'Incident Ray Height (h)', min: 20, max: 70, step: 5, defaultValue: 45, unit: ' px' },
    ],
  },
  {
    id: 'CH09-SIM-22',
    num: 19,
    title: 'Convex Lens Image Position Lab',
    equation: 'Activity 9.12 / Table 9.4: Six Image Cases for a Convex Lens (f = +10 cm)',
    presets: [
      { id: 'bench', label: 'Free Optical Bench' },
      { id: 'at_inf', label: '1. At Infinity' },
      { id: 'beyond_2f', label: '2. Beyond 2F₁' },
      { id: 'at_2f', label: '3. At 2F₁' },
      { id: 'between_f_2f', label: '4. Between F₁ & 2F₁' },
      { id: 'at_f', label: '5. At F₁' },
      { id: 'inside_f', label: '6. Inside F₁ (Magnifier)' },
    ],
    presetEquations: {
      bench: 'Move Candle & Screen (f = +10 cm, 2F = 20 cm): Real Inverted Images vs Magnifying View',
      at_inf: 'Table 9.4 (1): Object at Infinity → Real, Inverted, Point-Sized Image at F₂',
      beyond_2f: 'Table 9.4 (2): Object Beyond 2F₁ → Real, Inverted, Diminished Image Between F₂ & 2F₂',
      at_2f: 'Table 9.4 (3): Object At 2F₁ → Real, Inverted, Same-Size Image at 2F₂',
      between_f_2f: 'Table 9.4 (4): Object Between F₁ & 2F₁ → Real, Inverted, Enlarged Image Beyond 2F₂',
      at_f: 'Table 9.4 (5): Object At F₁ → Emergent Rays Parallel, Image at Infinity (No Screen Image)',
      inside_f: 'Table 9.4 (6) / Magnifying Glass: Object Inside F₁ → Virtual, Erect, Enlarged on Same Side',
    },
    defaultPreset: 'bench',
    sliders: [
      { key: 'objDist', label: 'Object Distance |u| (f = 10 cm)', min: 4, max: 32, step: 0.5, defaultValue: 25, unit: ' cm' },
      { key: 'screenPos', label: 'Sliding Screen Distance (+x)', min: 6, max: 40, step: 0.5, defaultValue: 16.5, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-23',
    num: 20,
    title: 'Concave Lens Candle Lab',
    equation: 'Activity 9.13 / Table 9.5: Concave Lens Always Forms Virtual, Erect, Diminished Image',
    presets: [
      { id: 'bench', label: 'Movable Candle Lab' },
      { id: 'at_inf', label: 'Object at Infinity' },
    ],
    presetEquations: {
      bench: 'Table 9.5: Finite Object → Virtual, Erect, Diminished Image Between O & F₁ (Not on Screen)',
      at_inf: 'Table 9.5: Object at Infinity → Virtual, Erect, Point-Sized Image at F₁',
    },
    defaultPreset: 'bench',
    sliders: [
      { key: 'objDist', label: 'Candle Distance |u| (f = −12 cm)', min: 4, max: 30, step: 1, defaultValue: 18, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-24',
    num: 21,
    title: 'Lens Ray Diagram Challenge',
    equation: 'Figs. 9.16–9.17: Construct Two Valid Thin-Lens Principal Rays to Locate Image',
    presets: [
      { id: 'convex_beyond_2f', label: 'Convex: Beyond 2F₁' },
      { id: 'convex_between_f_2f', label: 'Convex: Between F₁ & 2F₁' },
      { id: 'convex_inside_f', label: 'Convex: Inside F₁' },
      { id: 'concave_finite', label: 'Concave: Finite Object' },
    ],
    presetEquations: {
      convex_beyond_2f: 'Draw 2 Rays (Convex, Beyond 2F₁): Locate Real Inverted Diminished Image',
      convex_between_f_2f: 'Draw 2 Rays (Convex, Between F₁ & 2F₁): Locate Real Inverted Enlarged Image',
      convex_inside_f: 'Draw 2 Rays (Convex, Inside F₁): Extend Emergent Rays Backward (Dashed) to Virtual Image',
      concave_finite: 'Draw 2 Rays (Concave Lens): Dashed Extensions Locate Virtual Erect Diminished Image',
    },
    defaultPreset: 'convex_beyond_2f',
    sliders: [],
  },
  {
    id: 'CH09-SIM-25',
    num: 22,
    title: 'Half-covered Convex Lens',
    equation: 'Exercise 9: Covering Half of a Convex Lens Still Forms the Complete Image (Dimmer)',
    presets: [
      { id: 'uncovered', label: 'Full Lens (Uncovered)' },
      { id: 'top_half', label: 'Upper Half Covered' },
      { id: 'bottom_half', label: 'Lower Half Covered' },
    ],
    presetEquations: {
      uncovered: 'All Refracted Rays From Object Tip Converge at Image Tip — Full Brightness',
      top_half: 'Upper Half Blocked: Lower Unobstructed Half Still Refracts Rays to Complete Image (Dimmer)',
      bottom_half: 'Lower Half Blocked: Upper Unobstructed Half Still Refracts Rays to Complete Image (Dimmer)',
    },
    defaultPreset: 'top_half',
    sliders: [
      { key: 'maskPct', label: 'Opaque Mask Coverage', min: 0, max: 75, step: 5, defaultValue: 50, unit: '%' },
    ],
  },
  {
    id: 'CH09-SIM-26',
    num: 23,
    title: 'Lens Formula & Magnification Lab',
    equation: '1/f = 1/v − 1/u  |  m = h′/h = +v/u  (Convex f > 0, Concave f < 0, Real Object u < 0)',
    presets: [
      { id: 'explore', label: 'Explore Sign & Ray Lab' },
      { id: 'ex93', label: 'Example 9.3 (Concave, f = −15 cm)' },
      { id: 'ex94', label: 'Example 9.4 (Convex, f = +10 cm)' },
      { id: 'challenge', label: 'Challenge Mode' },
    ],
    presetEquations: {
      explore: 'Lens Formula: 1/f = 1/v − 1/u | Magnification m = +v/u (Negative m = Inverted)',
      ex93: 'NCERT Ex 9.3: Concave f = −15 cm, v = −10 cm → u = −30 cm, m = +1/3 (Virtual, Erect)',
      ex94: 'NCERT Ex 9.4: Convex f = +10 cm, u = −15 cm, h = +2.0 cm → v = +30 cm, h′ = −4.0 cm',
      challenge: 'Challenge: Assign Signs, Solve 1/f = 1/v − 1/u & m = +v/u, Verify With Rays',
    },
    defaultPreset: 'explore',
    sliders: [
      { key: 'uMag', label: 'Object Distance |u| (u < 0)', min: 5, max: 35, step: 1, defaultValue: 15, unit: ' cm' },
      { key: 'fMag', label: 'Focal Length |f|', min: 8, max: 20, step: 1, defaultValue: 10, unit: ' cm' },
      { key: 'objH', label: 'Object Height (h)', min: 1, max: 5, step: 0.5, defaultValue: 2, unit: ' cm' },
    ],
  },
  {
    id: 'CH09-SIM-27',
    num: 24,
    title: 'Lens Power and Dioptre',
    equation: 'P = 1 / f (in metres)  |  1 Dioptre (1 D) = 1 m⁻¹  |  Convex P > 0, Concave P < 0',
    presets: [
      { id: 'convex', label: 'Convex Lens (P > 0)' },
      { id: 'concave', label: 'Concave Lens (P < 0)' },
      { id: 'case_15d', label: 'Case: P = +1.5 D' },
      { id: 'case_m2d', label: 'Case: P = −2.0 D' },
    ],
    presetEquations: {
      convex: 'Converging Convex Lens: Positive Focal Length f → Positive Power P = +1 / f(m)',
      concave: 'Diverging Concave Lens: Negative Focal Length f → Negative Power P = −1 / |f(m)|',
      case_15d: 'Power P = +1.5 D ⇒ f = +1 / 1.5 ≈ +0.667 m (+66.7 cm), Converging',
      case_m2d: 'Power P = −2.0 D ⇒ f = −1 / 2.0 = −0.50 m (−50 cm), Diverging',
    },
    defaultPreset: 'convex',
    sliders: [
      { key: 'focalCm', label: 'Focal Length Magnitude |f|', min: 10, max: 100, step: 5, defaultValue: 50, unit: ' cm' },
    ],
  },
];

export function getInitialCh09State(sim) {
  const values = {};
  (sim.sliders || []).forEach((s) => {
    values[s.key] = s.defaultValue;
  });
  return {
    preset: sim.defaultPreset || sim.presets?.[0]?.id || 'default',
    values,
  };
}
