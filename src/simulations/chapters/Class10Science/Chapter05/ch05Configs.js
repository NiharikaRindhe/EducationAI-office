// Configuration and parameter definitions for Class 10 Science — Chapter 5:
// Life Processes (CH05-SIM-01 through CH05-SIM-36).

export const CH05_SIMS = [
  {
    id: 'CH05-SIM-04',
    num: 1,
    title: 'Photosynthesis Factory & Leaf Microscope',
    equation: '6CO₂ + 6H₂O —(Light, Chlorophyll)→ C₆H₁₂O₆ + 6O₂',
    presets: [
      { id: 'factory', label: 'Inputs & Outputs Factory' },
      { id: 'leaf_micro', label: 'Leaf Section (Fig. 5.1)' },
    ],
    defaultPreset: 'factory',
    sliders: [
      { key: 'light', label: 'Sunlight Intensity', min: 0, max: 100, step: 1, defaultValue: 80, unit: '%' },
      { key: 'co2', label: 'CO₂ + Water Supply', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-05',
    num: 2,
    title: 'Chlorophyll & Starch Test (Act. 5.1)',
    equation: 'Green Regions (Chlorophyll) → Blue-Black with Iodine',
    sliders: [
      { key: 'stage', label: 'Light → Alcohol Bath → Iodine Test', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-07',
    num: 3,
    title: 'Stomatal Pore & Guard Cells',
    equation: 'Turgid Guard Cells (Open Pore) vs Flaccid (Closed Pore)',
    sliders: [
      { key: 'water', label: 'Guard Cell Water / Turgor', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-09',
    num: 4,
    title: 'Alimentary Canal & Peristalsis',
    equation: 'Mouth → Oesophagus (Peristalsis) → Stomach → Intestines',
    presets: [
      { id: 'journey', label: 'Full Tract Journey (Fig. 5.6)' },
      { id: 'peristalsis', label: 'Peristalsis (Zero-Gravity Check)' },
    ],
    defaultPreset: 'journey',
    sliders: [
      { key: 'pos', label: 'Bolus Travel Along Canal', min: 0, max: 100, step: 1, defaultValue: 45, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-11',
    num: 5,
    title: 'Stomach Digestion Lab',
    equation: 'HCl (Acidic pH) + Pepsin (Proteins) + Mucus (Lining Protection)',
    presets: [
      { id: 'normal', label: 'Normal (HCl + Pepsin + Mucus)' },
      { id: 'no_acid', label: 'No HCl (Pepsin Inactive)' },
      { id: 'no_mucus', label: 'Thin Mucus (Acid Irritation)' },
    ],
    defaultPreset: 'normal',
    sliders: [
      { key: 'digest', label: 'Protein Digestion Progress', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-12',
    num: 6,
    title: 'Small Intestine: Bile & Enzymes',
    equation: 'Bile Emulsifies Fats (Non-Enzymatic) · Trypsin/Amylase/Lipase',
    presets: [
      { id: 'bile', label: 'Bile Emulsification + Alkaline pH' },
      { id: 'enzymes', label: 'Enzyme → End Products' },
    ],
    defaultPreset: 'bile',
    sliders: [
      { key: 'emulsify', label: 'Add Bile Salts', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-17',
    num: 7,
    title: 'Glucose Breakdown & ATP (Fig. 5.8)',
    equation: 'Glucose (6C) → Pyruvate (3C) → CO₂+H₂O / Ethanol / Lactate',
    presets: [
      { id: 'aerobic', label: 'Aerobic (Mitochondria)' },
      { id: 'yeast', label: 'Yeast (Ethanol + CO₂)' },
      { id: 'muscle', label: 'Muscle (Rest vs Intense Effort)' },
    ],
    defaultPreset: 'muscle',
    sliders: [
      { key: 'oxygen', label: 'Muscle Oxygen Supply', min: 0, max: 100, step: 1, defaultValue: 35, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-20',
    num: 8,
    title: 'Human Respiratory Tract & Breathing',
    equation: 'Diaphragm Flattens + Ribs Lift → Thoracic Volume ↑ → Air Enters',
    presets: [
      { id: 'breathe', label: 'Inhalation / Exhalation Mechanics' },
      { id: 'tract', label: 'Tract Anatomy (Fig. 5.9)' },
    ],
    defaultPreset: 'breathe',
    sliders: [
      { key: 'breath', label: 'Exhale ← → Inhale', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-21',
    num: 9,
    title: 'Alveolar Exchange & Haemoglobin',
    equation: 'O₂ Bound to RBC Haemoglobin · CO₂ Mostly Dissolved in Plasma',
    presets: [
      { id: 'lungs', label: 'Alveolus ↔ Capillary' },
      { id: 'tissues', label: 'Capillary ↔ Body Tissue' },
    ],
    defaultPreset: 'lungs',
    sliders: [
      { key: 'flow', label: 'Gas Diffusion Flow', min: 0, max: 100, step: 1, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-24',
    num: 10,
    title: 'Heart Cycle & Blood Pressure',
    equation: 'Left Ventricle → Aorta (Systolic) · Relaxation (Diastolic)',
    presets: [
      { id: 'cycle', label: 'Heart Chambers & Valves (Fig. 5.10)' },
      { id: 'pressure', label: 'Systolic vs Diastolic Trace' },
    ],
    defaultPreset: 'cycle',
    sliders: [
      { key: 'phase', label: 'Cardiac Cycle Stage', min: 0, max: 100, step: 1, defaultValue: 55, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-25',
    num: 11,
    title: 'Double Circulation & Vertebrate Hearts',
    equation: 'Human 4-Chamber Separation vs 3-Chamber & Fish 2-Chamber',
    presets: [
      { id: 'double', label: 'Human Double Circulation' },
      { id: 'amphibian', label: 'Amphibian (3-Chamber Mixing)' },
      { id: 'fish', label: 'Fish (2-Chamber Single Circuit)' },
    ],
    defaultPreset: 'double',
    sliders: [
      { key: 'flow', label: 'Circuit Step', min: 0, max: 100, step: 1, defaultValue: 60, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-30',
    num: 12,
    title: 'Transpiration Pull & Root Pressure',
    equation: 'Daytime Transpiration Pull ↑ vs Nighttime Root Pressure',
    presets: [
      { id: 'day', label: 'Day (Stomata Open)' },
      { id: 'night', label: 'Night (Low Evaporation)' },
      { id: 'drought', label: 'Water Shortage' },
    ],
    defaultPreset: 'day',
    sliders: [
      { key: 'evap', label: 'Leaf Evaporation Pull', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-31',
    num: 13,
    title: 'Phloem Source-to-Sink Transport',
    equation: 'ATP Sucrose Loading → Osmotic Pressure → Translocation',
    presets: [
      { id: 'leaf_to_root', label: 'Leaf (Source) → Root (Sink)' },
      { id: 'root_to_bud', label: 'Spring Root → Growing Bud' },
    ],
    defaultPreset: 'leaf_to_root',
    sliders: [
      { key: 'load', label: 'ATP Loading & Flow', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH05-SIM-33',
    num: 14,
    title: 'Nephron Filtration & Water Balance',
    equation: 'Filtration (Bowman’s) → Selective Reabsorption → Urine Volume',
    presets: [
      { id: 'filtration', label: 'Nephron Steps (Fig. 5.14)' },
      { id: 'water_balance', label: 'Body Water Availability' },
    ],
    defaultPreset: 'filtration',
    sliders: [
      { key: 'water', label: 'Body Water Level', min: 0, max: 100, step: 1, defaultValue: 55, unit: '%' },
    ],
  },
];

export function getInitialCh05State(sim) {
  const values = {};
  for (const s of sim.sliders) {
    values[s.key] = s.defaultValue;
  }
  return {
    preset: sim.defaultPreset || null,
    values,
  };
}
