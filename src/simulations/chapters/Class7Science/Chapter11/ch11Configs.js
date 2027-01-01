// Configuration registry for Class 7 Science — Chapter 11: Light: Shadows and Reflections (41 sims)

export const CH11_SIMS = [
  {
    id: 'CH11-S03',
    num: 3,
    title: 'Luminous and Non-luminous Objects',
    badge: 'Emission vs Reflection',
    pages: 'p. 154',
    question: 'How do we see objects that do not make their own light?',
    presets: [
      { id: 'on', label: 'Room Lamp ON' },
      { id: 'off', label: 'Room Lamp OFF' },
      { id: 'rays', label: 'Show Light Paths' },
    ],
  },
  {
    id: 'CH11-S07',
    num: 7,
    title: 'Three Matchbox Light Experiment',
    badge: 'Activity 11.1',
    pages: 'p. 155',
    question: 'When does light pass through all three holes to reach the screen?',
    presets: [
      { id: 'aligned', label: 'All Aligned' },
      { id: 'up', label: 'Middle Raised' },
      { id: 'down', label: 'Middle Lowered' },
    ],
    sliders: [
      { key: 'offset', label: 'Middle Box Vertical Shift', min: -46, max: 46, step: 2, defaultValue: 0, unit: ' mm' },
    ],
  },
  {
    id: 'CH11-S10',
    num: 10,
    title: 'Light Through Different Materials',
    badge: 'Activity 11.3',
    pages: 'pp. 156–157',
    question: 'Which materials let light pass clearly, partially, or not at all?',
    presets: [
      { id: 'glass', label: 'Clear Glass' },
      { id: 'tracing', label: 'Tracing Paper' },
      { id: 'cardboard', label: 'Cardboard' },
      { id: 'paper', label: 'White Paper' },
      { id: 'cloth', label: 'Thick Cloth' },
    ],
  },
  {
    id: 'CH11-S11',
    num: 11,
    title: 'Shadow Formation Explorer',
    badge: 'Activity 11.4',
    pages: 'pp. 157–159',
    question: 'What three things are needed to form a clear shadow on a screen?',
    presets: [
      { id: 'all', label: 'All Present' },
      { id: 'noTorch', label: 'Torch OFF' },
      { id: 'noObject', label: 'No Object' },
      { id: 'noScreen', label: 'No Screen' },
    ],
  },
  {
    id: 'CH11-S13',
    num: 13,
    title: 'Change the Shadow Size',
    badge: 'Object Position',
    pages: 'pp. 158–159, 166',
    question: 'How does moving the object between the torch and screen change its shadow?',
    presets: [
      { id: 'nearTorch', label: 'Near Torch (Big)' },
      { id: 'middle', label: 'In the Middle' },
      { id: 'nearScreen', label: 'Near Screen (Small)' },
    ],
    sliders: [
      { key: 'objX', label: 'Ball Distance from Torch', min: 150, max: 430, step: 5, defaultValue: 260, unit: ' px' },
    ],
  },
  {
    id: 'CH11-S15',
    num: 15,
    title: 'Rotate the Object',
    badge: 'Shadow Shape',
    pages: 'pp. 158–159',
    question: 'How can the same 3D object cast different shadow shapes?',
    presets: [
      { id: 'upright', label: 'Cylinder Side (Rect)' },
      { id: 'tilted', label: 'Tilted 45°' },
      { id: 'end', label: 'End-On (Circle)' },
    ],
    sliders: [
      { key: 'angle', label: 'Object Rotation Angle', min: 0, max: 90, step: 3, defaultValue: 0, unit: '°' },
    ],
  },
  {
    id: 'CH11-S18',
    num: 18,
    title: 'Two Torches Two Shadows',
    badge: 'Multiple Sources',
    pages: 'p. 166',
    question: 'What happens when two separate torches shine on the same opaque ball?',
    presets: [
      { id: 'both', label: 'Both Torches ON' },
      { id: 'top', label: 'Top Torch Only' },
      { id: 'bottom', label: 'Bottom Torch Only' },
    ],
  },
  {
    id: 'CH11-S19',
    num: 19,
    title: 'Shadow Sharpness Explorer',
    badge: 'Extended Light Source',
    pages: 'pp. 159, 167',
    question: 'Why do some shadows have crisp edges while others are soft and fuzzy?',
    presets: [
      { id: 'point', label: 'Tiny Point Source' },
      { id: 'extended', label: 'Wide Extended Lamp' },
      { id: 'close', label: 'Near Screen' },
    ],
    sliders: [
      { key: 'sourceSize', label: 'Light Source Width', min: 4, max: 52, step: 2, defaultValue: 32, unit: ' mm' },
      { key: 'objX', label: 'Object Position', min: 190, max: 430, step: 5, defaultValue: 300, unit: ' px' },
    ],
  },
  {
    id: 'CH11-S24',
    num: 24,
    title: 'Thin Beam Reflection Lab',
    badge: 'Activity 11.6',
    pages: 'p. 160',
    question: 'How does a flat mirror change the direction of a thin straight ray of light?',
    presets: [
      { id: 'withMirror', label: 'Mirror in Beam' },
      { id: 'noMirror', label: 'No Mirror' },
      { id: 'normal', label: 'Show Normal & Angles' },
    ],
    sliders: [
      { key: 'angle', label: 'Incoming Angle', min: 15, max: 70, step: 1, defaultValue: 40, unit: '°' },
    ],
  },
  {
    id: 'CH11-S27',
    num: 27,
    title: 'Object and Image Distance',
    badge: 'Activity 11.8',
    pages: 'pp. 161–162',
    question: 'How does the image distance behind the mirror compare to object distance in front?',
    presets: [
      { id: 'near', label: '4 cm in Front' },
      { id: 'mid', label: '8 cm in Front' },
      { id: 'far', label: '12 cm in Front' },
    ],
    sliders: [
      { key: 'cm', label: 'Object Distance', min: 2, max: 14, step: 1, defaultValue: 8, unit: ' cm' },
    ],
  },
  {
    id: 'CH11-S29',
    num: 29,
    title: 'Mirror Writing Studio',
    badge: 'Lateral Inversion',
    pages: 'pp. 162, 167',
    question: 'Which letters look unchanged in a mirror, and why is AMBULANCE painted reversed?',
    presets: [
      { id: 'ambulance', label: 'AMBULANCE' },
      { id: 'symmetric', label: 'T  O  M  A  H' },
      { id: 'asymmetric', label: 'B  P  R  L  E' },
      { id: 'light', label: 'LIGHT' },
    ],
  },
  {
    id: 'CH11-S31',
    num: 31,
    title: 'Candle Pinhole Experiment',
    badge: 'Activity 11.9',
    pages: 'p. 163',
    question: 'Why does a tiny pinhole form an upside-down candle flame on the screen?',
    presets: [
      { id: 'withRays', label: 'Show Straight Rays' },
      { id: 'noRays', label: 'Hide Rays' },
      { id: 'wideHole', label: 'Too-Wide Hole' },
    ],
  },
  {
    id: 'CH11-S33',
    num: 33,
    title: 'Pinhole Image Size Explorer',
    badge: 'Camera Geometry',
    pages: 'p. 163',
    question: 'What happens to image size and brightness when you slide the screen farther back?',
    presets: [
      { id: 'close', label: 'Screen Close' },
      { id: 'mid', label: 'Medium Box' },
      { id: 'far', label: 'Screen Far' },
    ],
    sliders: [
      { key: 'screenDist', label: 'Pinhole to Screen Distance', min: 65, max: 185, step: 5, defaultValue: 120, unit: ' px' },
    ],
  },
  {
    id: 'CH11-S35',
    num: 35,
    title: 'Build a Periscope',
    badge: 'Two Reflections',
    pages: 'pp. 164, 167',
    question: 'How do two 45° plane mirrors let you see cleanly over a tall wall?',
    presets: [
      { id: 'built', label: 'Both Mirrors (45°)' },
      { id: 'oneMirror', label: 'Top Mirror Only' },
      { id: 'wrongAngle', label: 'Misaligned Mirror' },
    ],
  },
  {
    id: 'CH11-S39',
    num: 39,
    title: 'Two-Mirror Image Explorer',
    badge: 'Exploratory Project',
    pages: 'p. 168',
    question: 'How does the angle between two flat mirrors change the number of images you see?',
    presets: [
      { id: 'a90', label: '90° (3 Images)' },
      { id: 'a60', label: '60° (5 Images)' },
      { id: 'a45', label: '45° (7 Images)' },
      { id: 'parallel', label: 'Parallel (Many)' },
    ],
    sliders: [
      { key: 'angle', label: 'Angle Between Mirrors', min: 30, max: 120, step: 5, defaultValue: 90, unit: '°' },
    ],
  },
];

export function getInitialSimState(sim) {
  const values = {};
  for (const s of sim.sliders || []) {
    values[s.key] = s.defaultValue;
  }
  return {
    preset: sim.presets?.[0]?.id ?? null,
    values,
  };
}
