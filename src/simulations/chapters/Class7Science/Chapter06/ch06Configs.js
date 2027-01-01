// Configuration for Class 7 Science — Chapter 6:
// Adolescence: A Stage of Growth and Change (CH06-S01 through CH06-S34).
// Age-appropriate, respectful, qualitative NCERT Curiosity Grade 7 (pp. 73–88).

export const CH06_SIMS = [
  { id: 'CH06-S04', num: 4, title: 'Height Growth Explorer', badge: 'Normal Variation', question: 'Does everyone have a growth spurt at the exact same age?', pages: 'pp. 75–76', presets: [{ id: 'both', label: 'Compare Both' }, { id: 'early', label: 'Earlier Spurt' }, { id: 'later', label: 'Later Spurt' }], defaultPreset: 'both' },
  { id: 'CH06-S11', num: 11, title: 'Menstrual Cycle Calendar', badge: 'Fictional Examples', question: 'What is the difference between bleeding days and cycle length?', pages: 'p. 77', presets: [{ id: 'd28', label: 'Example: 28 Days' }, { id: 'd30', label: 'Example: 30 Days' }, { id: 'd24', label: 'Example: 24 Days' }], defaultPreset: 'd28' },
  { id: 'CH06-S29', num: 29, title: 'Healthy Lungs vs Smoke Exposure', badge: 'Fig. 6.5', question: 'How can tobacco smoke affect lung health over time?', pages: 'pp. 83–84', presets: [{ id: 'compare', label: 'Side-by-Side' }, { id: 'labels', label: 'Qualitative Notes' }], defaultPreset: 'compare' },
  { id: 'CH06-S31', num: 31, title: 'Hormones: The Body’s Messengers', badge: 'Chemical Signals', question: 'How do hormones guide growth and body changes?', pages: 'pp. 84–85', presets: [{ id: 'signal', label: '1. Brain Signals' }, { id: 'travel', label: '2. Via Bloodstream' }, { id: 'target', label: '3. Target Tissues' }], defaultPreset: 'travel' },
  { id: 'CH06-S32', num: 32, title: 'Voice Box and Thyroid Explorer', badge: 'Neck Anatomy', question: 'Are the larynx and thyroid gland the same structure?', pages: 'p. 87', presets: [{ id: 'both', label: 'Both Structures' }, { id: 'larynx', label: 'Larynx (Voice Box)' }, { id: 'thyroid', label: 'Thyroid Gland' }], defaultPreset: 'both' },
];

export function getInitialSimState(sim) {
  return {
    preset: sim.defaultPreset ?? sim.presets?.[0]?.id ?? null,
    values: {},
  };
}
