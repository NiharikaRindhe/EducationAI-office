// Configuration and parameter definitions for Class 7 Science — Chapter 1:
// The Ever-Evolving World of Science (CH01-S01 through CH01-S22).
// Every simulation follows NCERT Curiosity Grade 7 (pp. 1–6) qualitatively,
// with minimal controls and zero compulsory predictions or quizzes.

export const CH01_SIMS = [
  {
    id: 'CH01-S02',
    num: 2,
    title: 'Paper Plane Flight Explorer',
    badge: 'Flight Comparison',
    question: 'How can experiments help us improve a paper plane?',
    lesson: 'CH01-L02',
    pages: 'p. 1',
    presets: [
      { id: 'both', label: 'Compare Both' },
      { id: 'dart', label: 'Classic Dart' },
      { id: 'glider', label: 'Wide Glider' },
    ],
    defaultPreset: 'both',
    sliders: [
      { key: 'progress', label: 'Flight Progress', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-S05',
    num: 5,
    title: 'Change One Thing at a Time',
    badge: 'Fair Comparison',
    question: 'Why should experiments compare similar conditions?',
    lesson: 'CH01-L03',
    pages: 'pp. 1–2, 5',
    presets: [
      { id: 'same', label: 'Same Conditions' },
      { id: 'angle', label: 'Change Angle' },
      { id: 'force', label: 'Change Force' },
      { id: 'nose', label: 'Change Nose Fold' },
    ],
    defaultPreset: 'angle',
    sliders: [
      { key: 'progress', label: 'Launch Progress', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
  {
    id: 'CH01-S16',
    num: 16,
    title: 'Measuring Time with Shadows',
    badge: 'Sundial Explorer',
    question: 'How can shadows help us tell time?',
    lesson: 'CH01-L10',
    pages: 'p. 4',
    presets: [
      { id: 'morning', label: 'Morning' },
      { id: 'noon', label: 'Noon' },
      { id: 'afternoon', label: 'Afternoon' },
    ],
    defaultPreset: 'morning',
    sliders: [
      { key: 'timeOfDay', label: 'Representative Day', min: 0, max: 100, step: 1, defaultValue: 18, unit: '%' },
    ],
  },
  {
    id: 'CH01-S17',
    num: 17,
    title: 'Light and Shadow Playground',
    badge: 'Ray & Shadow',
    question: 'How does blocking light create a shadow?',
    lesson: 'CH01-L10',
    pages: 'pp. 4–5',
    presets: [
      { id: 'on', label: 'Lamp On' },
      { id: 'off', label: 'Lamp Off' },
      { id: 'raised', label: 'Lift Object Clear' },
    ],
    defaultPreset: 'on',
    sliders: [
      { key: 'objectPos', label: 'Object Distance from Lamp', min: 15, max: 80, step: 1, defaultValue: 45, unit: '%' },
    ],
  },
  {
    id: 'CH01-S19',
    num: 19,
    title: 'Sun, Earth and Moon Explorer',
    badge: 'Orbits & Eclipses',
    question: 'How do celestial movements and shadows produce eclipses?',
    lesson: 'CH01-L11',
    pages: 'p. 5',
    presets: [
      { id: 'orbit', label: 'Orbit Mode' },
      { id: 'solar', label: 'Solar Eclipse' },
      { id: 'lunar', label: 'Lunar Eclipse' },
    ],
    defaultPreset: 'orbit',
    sliders: [
      { key: 'phase', label: 'Moon Position', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
  },
];

export function getInitialSimState(sim) {
  const values = {};
  (sim.sliders || []).forEach((s) => {
    values[s.key] = s.defaultValue;
  });
  return {
    preset: sim.defaultPreset ?? sim.presets?.[0]?.id ?? null,
    values,
  };
}
