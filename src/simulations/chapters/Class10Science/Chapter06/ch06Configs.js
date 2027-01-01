// Configuration and parameter definitions for Class 10 Science — Chapter 6:
// Control and Coordination (CH06-SIM-01 through CH06-SIM-31).

export const CH06_SIMS = [
  {
    id: 'CH06-SIM-04',
    num: 1,
    title: 'Neuron Structure & Electrical Impulse (Fig. 6.1a)',
    equation: 'Dendrite → Cell Body (Cyton) → Axon → Nerve Ending',
    presets: [
      { id: 'trace', label: 'Electrical Impulse Trace' },
      { id: 'parts', label: 'Fig. 6.1(a) Anatomy Parts' },
    ],
    defaultPreset: 'trace',
    sliders: [
      { key: 'impulse', label: 'Impulse Position Along Neuron', min: 0, max: 100, step: 1, defaultValue: 55, unit: '%' },
    ],
  },
  {
    id: 'CH06-SIM-05',
    num: 2,
    title: 'Synapse Crossing: Electrical → Chemical → Electrical',
    equation: 'Axon Terminal (Electrical) → Chemical Signal Across Gap → Next Dendrite',
    sliders: [
      { key: 'step', label: 'Synaptic Transmission Step', min: 0, max: 100, step: 1, defaultValue: 60, unit: '%' },
    ],
  },
  {
    id: 'CH06-SIM-07',
    num: 3,
    title: 'Reflex Arc Explorer & Builder (Fig. 6.2)',
    equation: 'Heat Receptor → Sensory Neuron → Spinal Relay → Motor Neuron → Muscle (+ Info to Brain)',
    presets: [
      { id: 'intact', label: 'Withdrawal Reflex + Brain Alert' },
      { id: 'broken', label: 'Broken / Reversed Link Fault' },
    ],
    presetEquations: {
      intact: 'Rapid Spinal Loop Moves Hand First While Brain Also Receives Alert',
      broken: 'Reversed or Broken Neural Link Blocks Motor Withdrawal Signal',
    },
    defaultPreset: 'intact',
    sliders: [
      { key: 'progress', label: 'Reflex Arc Impulse Progress', min: 0, max: 100, step: 1, defaultValue: 72, unit: '%' },
    ],
  },
  {
    id: 'CH06-SIM-10',
    num: 4,
    title: 'Human Brain Anatomy Explorer (Fig. 6.3)',
    equation: 'Brain = Fore-brain (Thinking) + Mid-brain + Hind-brain (Pons, Medulla, Cerebellum)',
    presets: [
      { id: 'fore', label: 'Fore-brain (Cerebrum)' },
      { id: 'mid', label: 'Mid-brain & Pituitary' },
      { id: 'hind', label: 'Hind-brain (Medulla/Cerebellum)' },
    ],
    presetEquations: {
      fore: 'Fore-brain: Main Thinking Part, Sensory Centres, Memory & Hunger Centre',
      mid: 'Mid-brain & Hypothalamus: Relays Signals + Controls Some Involuntary Reflexes',
      hind: 'Hind-brain: Pons, Medulla (BP, Salivation, Vomiting) & Cerebellum (Balance)',
    },
    defaultPreset: 'fore',
    sliders: [],
  },
  {
    id: 'CH06-SIM-15',
    num: 5,
    title: 'Touch-me-not (Mimosa) Turgor Movement (Fig. 6.4)',
    equation: 'Touch → Electrical-Chemical Cell Signal → H₂O Out of Joint Cells → Leaflets Fold',
    presets: [
      { id: 'plant', label: 'Mimosa Leaf Touch Response' },
      { id: 'cells', label: 'Joint Cells H₂O Zoom' },
    ],
    defaultPreset: 'plant',
    sliders: [
      { key: 'fold', label: 'Touch Signal / Water Outflow', min: 0, max: 100, step: 1, defaultValue: 80, unit: '%' },
    ],
  },
  {
    id: 'CH06-SIM-17',
    num: 6,
    title: 'Bean Seed Phototropism Lab (Act. 6.2 Fig. 6.5)',
    equation: 'Shoot Tips Bend Toward Light (+ Phototropic) | Old Growth Stays Curved When Turned',
    presets: [
      { id: 'toward', label: 'Box Open Right (Days 1–3)' },
      { id: 'rotated', label: 'Flask Rotated 180° (New Growth)' },
    ],
    presetEquations: {
      toward: 'Activity 6.2: Shoots Bend Toward Window Light; Roots Grow Away',
      rotated: 'After Turning Flask: Old Stem Keeps Curve; New Tip Bends Back Toward Light!',
    },
    defaultPreset: 'toward',
    sliders: [
      { key: 'days', label: 'Growth Progression (Days)', min: 0, max: 100, step: 1, defaultValue: 80, unit: '%' },
    ],
  },
  {
    id: 'CH06-SIM-18',
    num: 7,
    title: 'Auxin & Shoot Bending Mechanism',
    equation: 'Light Side → Auxin Diffuses to Shaded Side → Shaded Cells Elongate More → Bend',
    presets: [
      { id: 'even', label: 'Uniform Top Light (Straight)' },
      { id: 'side', label: 'One-Sided Light (Auxin Shift)' },
    ],
    defaultPreset: 'side',
    sliders: [
      { key: 'growth', label: 'Cell Elongation Progress', min: 0, max: 100, step: 1, defaultValue: 78, unit: '%' },
    ],
  },
  {
    id: 'CH06-SIM-19',
    num: 8,
    title: 'Geotropism Explorer (Fig. 6.6)',
    equation: 'Gravity Fixed Downward → Roots Grow Toward Gravity (+); Shoots Grow Away (−)',
    sliders: [
      { key: 'tilt', label: 'Pot Tilt / Rotation Angle', min: 0, max: 90, step: 1, defaultValue: 90, unit: '°' },
      { key: 'days', label: 'New Root & Shoot Growth', min: 0, max: 100, step: 1, defaultValue: 78, unit: '%' },
    ],
  },
  {
    id: 'CH06-SIM-25',
    num: 9,
    title: 'Adrenaline: Fight-or-Flight Response (6.3)',
    equation: 'Stress → Adrenal Gland → Adrenaline → Heart Rate ↑ · Breathing ↑ · Muscle Blood Flow ↑',
    sliders: [
      { key: 'adrenaline', label: 'Adrenaline Surge Level', min: 0, max: 100, step: 1, defaultValue: 80, unit: '%' },
    ],
  },
  {
    id: 'CH06-SIM-26',
    num: 10,
    title: 'Thyroxin & Iodised Salt (Neck Thyroid)',
    equation: 'Dietary Iodine + Thyroid Gland → Thyroxin (Metabolism) | Deficiency → Goitre Risk',
    presets: [
      { id: 'sufficient', label: 'Iodised Salt (Sufficient Iodine)' },
      { id: 'deficient', label: 'Iodine Deficiency (Goitre Risk)' },
    ],
    presetEquations: {
      sufficient: 'Sufficient Iodine → Normal Thyroxin → Balanced Carb, Protein & Fat Metabolism',
      deficient: 'Iodine Deficiency → Low Thyroxin Synthesis → Swollen Neck (Goitre)',
    },
    defaultPreset: 'sufficient',
    sliders: [],
  },
  {
    id: 'CH06-SIM-27',
    num: 11,
    title: 'Hypothalamus, Pituitary & Growth Hormone',
    equation: 'Hypothalamus (Releasing Hormones) → Pituitary (Growth Hormone) → Growth & Development',
    presets: [
      { id: 'normal', label: 'Typical Growth Hormone' },
      { id: 'deficient', label: 'Childhood Deficiency (Dwarfism)' },
    ],
    defaultPreset: 'normal',
    sliders: [
      { key: 'age', label: 'Childhood Developmental Timeline', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH06-SIM-29',
    num: 12,
    title: 'Insulin & Blood Sugar Feedback (6.3)',
    equation: 'Blood Sugar ↑ → Pancreas ↑ Insulin → Sugar Falls → Feedback Reduces Insulin',
    sliders: [
      { key: 'sugar', label: 'Blood Glucose Rise (Meal → Recovery)', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
];

export function getInitialCh06State(sim) {
  const values = {};
  (sim.sliders || []).forEach((s) => {
    values[s.key] = s.defaultValue;
  });
  return {
    preset: sim.defaultPreset || sim.presets?.[0]?.id || 'default',
    values,
  };
}
