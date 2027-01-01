// Configuration and parameter definitions for Class 10 Science — Chapter 7:
// How do Organisms Reproduce? (CH07-SIM-01 through CH07-SIM-32).

export const CH07_SIMS = [
  {
    id: 'CH07-SIM-01',
    num: 1,
    title: 'DNA Blueprint, Copying and Cell Division',
    equation: 'DNA Information → Proteins → Body Design (+ Cellular Apparatus Copied)',
    presets: [
      { id: 'complete', label: 'Complete Division (DNA + Apparatus)' },
      { id: 'incomplete', label: 'DNA Only (Missing Apparatus)' },
      { id: 'protein', label: 'DNA → Protein → Body Design' },
    ],
    presetEquations: {
      complete: 'DNA Copy + Cellular Apparatus → Two Functional Daughter Cells',
      incomplete: 'DNA Copy Without Cellular Machinery → Cell Cannot Survive',
      protein: 'Symbolic DNA Info → Specific Proteins → Distinct Cell / Body Design',
    },
    defaultPreset: 'complete',
    sliders: [
      { key: 'stage', label: 'Division / Blueprint Stage', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH07-SIM-05',
    num: 2,
    title: 'Bread Mould and Spore Formation Lab',
    equation: 'Activity 7.2 / Fig. 7.6: Rhizopus Hyphae → Sporangia → Thick-Walled Spores',
    presets: [
      { id: 'moist', label: 'Moist Bread (Suitable)' },
      { id: 'dry', label: 'Dry Surface (Unsuitable)' },
      { id: 'yeast_cmp', label: 'Compare Mould vs Yeast' },
    ],
    presetEquations: {
      moist: 'Hyphae + Blob-on-a-Stick Sporangia Release Protected Spores → Some Germinate',
      dry: 'Thick-Walled Spores Remain Dormant Until Moist Conditions Return',
      yeast_cmp: 'Rhizopus (Multicellular Hyphae & Spores) vs Yeast (Unicellular Budding)',
    },
    defaultPreset: 'moist',
    sliders: [
      { key: 'days', label: 'Growth & Spore Dispersal', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH07-SIM-06',
    num: 3,
    title: 'Fission in Unicellular Organisms',
    equation: 'Activity 7.3 / Fig. 7.1–7.2: Amoeba (Any Plane) · Leishmania (Fixed) · Plasmodium (Multiple)',
    presets: [
      { id: 'amoeba', label: 'Amoeba (Any Plane)' },
      { id: 'leishmania', label: 'Leishmania (Longitudinal)' },
      { id: 'plasmodium', label: 'Plasmodium (Multiple Fission)' },
    ],
    presetEquations: {
      amoeba: 'Amoeba: Binary Fission — Splitting Can Occur in Any Plane',
      leishmania: 'Leishmania: Binary Fission in Definite Longitudinal Orientation (Flagellum)',
      plasmodium: 'Plasmodium: Multiple Fission — Nucleus Divides Repeatedly → Many Daughter Cells',
    },
    defaultPreset: 'amoeba',
    sliders: [
      { key: 'stage', label: 'Fission Division Stage', min: 0, max: 100, step: 1, defaultValue: 72, unit: '%' },
    ],
  },
  {
    id: 'CH07-SIM-07',
    num: 4,
    title: 'Spirogyra Fragmentation',
    equation: 'Activity 7.4: Mature Filament Breaks Into Fragments → Each Viable Piece Grows',
    presets: [
      { id: 'fragment', label: 'Mature Filament Fragments' },
      { id: 'damaged', label: 'Complex Organism Comparison' },
    ],
    presetEquations: {
      fragment: 'Simple Repeated Cells: Viable Spirogyra Fragments Grow Into New Filaments',
      damaged: 'Why Not Complex Animals? Specialised Organs Cannot Simply Regrow From Pieces',
    },
    defaultPreset: 'fragment',
    sliders: [
      { key: 'growth', label: 'Fragment Growth Progress', min: 0, max: 100, step: 1, defaultValue: 72, unit: '%' },
    ],
  },
  {
    id: 'CH07-SIM-08',
    num: 5,
    title: 'Planaria Regeneration',
    equation: 'Fig. 7.3: Specialised Cells Proliferate & Differentiate → Missing Body Parts Reform',
    presets: [
      { id: 'three_cut', label: 'Three Segments Regenerate' },
      { id: 'limit', label: 'Regeneration ≠ Routine Reproduction' },
    ],
    presetEquations: {
      three_cut: 'Specialised Cells Multiply & Differentiate Into Complete Individuals',
      limit: 'Organisms Do Not Depend on Being Cut to Reproduce; Limited to Certain Species',
    },
    defaultPreset: 'three_cut',
    sliders: [
      { key: 'stage', label: 'Regeneration Stage', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH07-SIM-09',
    num: 6,
    title: 'Hydra Budding',
    equation: 'Fig. 7.4: Regenerative Cell Division at One Site → Bud → Detaches as New Hydra',
    presets: [
      { id: 'bud', label: 'Hydra Bud Growth' },
      { id: 'compare_yeast', label: 'Compare Hydra vs Yeast' },
    ],
    presetEquations: {
      bud: 'Repeated Cell Division Forms Bud With Tentacles → Detaches When Mature',
      compare_yeast: 'Both Form Buds, But Hydra Is Multicellular While Yeast Is Unicellular',
    },
    defaultPreset: 'bud',
    sliders: [
      { key: 'stage', label: 'Bud Development Stage', min: 0, max: 100, step: 1, defaultValue: 72, unit: '%' },
    ],
  },
  {
    id: 'CH07-SIM-17',
    num: 7,
    title: 'Flower Anatomy and Classification',
    equation: 'Fig. 7.7: Sepals · Petals · Stamen (Anther + Filament) · Pistil (Stigma, Style, Ovary)',
    presets: [
      { id: 'anatomy', label: 'Fig. 7.7 Flower Cross-Section' },
      { id: 'dissect', label: 'Remove Sepals & Petals' },
      { id: 'classify', label: 'Unisexual vs Bisexual Flowers' },
    ],
    presetEquations: {
      anatomy: 'Stamen (Male: Anther + Filament) & Pistil (Female: Stigma, Style, Ovary)',
      dissect: 'Inner Reproductive Parts Revealed: Pollen in Anther; Ovules in Ovary',
      classify: 'Unisexual (Papaya, Watermelon) vs Bisexual (Hibiscus, Mustard)',
    },
    defaultPreset: 'anatomy',
    sliders: [],
  },
  {
    id: 'CH07-SIM-19',
    num: 8,
    title: 'Pollen Tube Growth and Fertilisation',
    equation: 'Fig. 7.8: Pollen Germinates → Pollen Tube Grows Down Style → Male + Female Gamete Fuse',
    presets: [
      { id: 'pathway', label: 'Fig. 7.8 Pollen Tube Route' },
      { id: 'ovule_zoom', label: 'Ovule Gamete Fusion Zoom' },
    ],
    presetEquations: {
      pathway: 'Pollen Grain Stays on Stigma; Pollen Tube Carries Male Germ-Cell Down Style',
      ovule_zoom: 'Male Germ-Cell Fuses With Female Germ-Cell in Ovule → Zygote',
    },
    defaultPreset: 'pathway',
    sliders: [
      { key: 'growth', label: 'Pollen Tube & Fusion Progress', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH07-SIM-21',
    num: 9,
    title: 'Bengal Gram Germination Lab',
    equation: 'Activity 7.7 / Fig. 7.9: Cotyledons (Stored Food) · Plumule (Future Shoot) · Radicle (Root)',
    presets: [
      { id: 'dissect', label: 'Fig. 7.9 Seed Dissection' },
      { id: 'moist_air', label: 'Moist + Air (Germinates)' },
      { id: 'dry_ctrl', label: 'Dry Control (No Water)' },
      { id: 'no_air', label: 'Submerged Control (Low O₂)' },
    ],
    presetEquations: {
      dissect: 'Seed Contains Cotyledons (Food Store) + Embryo (Plumule & Radicle)',
      moist_air: 'Suitable Moisture, Air & Warmth Support Germination Into Seedling',
      dry_ctrl: 'Dry Control: Without Moisture, Seed Remains Dormant',
      no_air: 'Submerged Control: Insufficient Oxygen Limits Germination',
    },
    defaultPreset: 'moist_air',
    sliders: [
      { key: 'days', label: 'Soaking & Germination Progress', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH07-SIM-25',
    num: 10,
    title: 'Ovulation, Fertilisation and Implantation',
    equation: 'Ovary Releases Egg → Oviduct Fertilisation (Zygote) → Dividing Embryo → Uterine Lining',
    presets: [
      { id: 'fertilised', label: 'Ovulation → Fertilisation → Implantation' },
      { id: 'unfertilised', label: 'Ovulation Without Fertilisation' },
    ],
    presetEquations: {
      fertilised: 'Zygote Divides Into Ball of Cells (Embryo) & Implants in Thickened Uterus',
      unfertilised: 'Egg Not Fertilised → No Zygote or Implantation Occurs',
    },
    defaultPreset: 'fertilised',
    sliders: [
      { key: 'progress', label: 'Pathway Progression', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
  {
    id: 'CH07-SIM-26',
    num: 11,
    title: 'Placenta Exchange Model',
    equation: 'Maternal Blood Space ↔ Placental Villi (Large Surface Area) ↔ Foetal Blood',
    presets: [
      { id: 'exchange', label: 'O₂, Glucose & Waste Exchange' },
      { id: 'barrier', label: 'Separate Bloodstreams (No Mixing)' },
    ],
    presetEquations: {
      exchange: 'Villi Transfer Glucose & O₂ to Embryo and Remove Wastes to Mother Blood',
      barrier: 'Maternal & Foetal Blood Vessels Stay Separate Across Exchange Surface',
    },
    defaultPreset: 'exchange',
    sliders: [
      { key: 'flow', label: 'Exchange Flow Activity', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH07-SIM-28',
    num: 12,
    title: 'Menstruation and Uterine Lining',
    equation: 'Lining Thickens for Potential Embryo → If Unfertilised, Lining Breaks Down & Sheds',
    presets: [
      { id: 'no_fert', label: 'No Fertilisation (Menstruation)' },
      { id: 'implanted', label: 'Implantation (Lining Retained)' },
    ],
    presetEquations: {
      no_fert: 'Egg Not Fertilised → Thickened Lining Slowly Breaks & Exits as Blood & Mucus',
      implanted: 'Embryo Implanted → Prepared Uterine Lining Supports Ongoing Pregnancy',
    },
    defaultPreset: 'no_fert',
    sliders: [
      { key: 'cycle', label: 'Illustrative Cycle Progress', min: 0, max: 100, step: 1, defaultValue: 75, unit: '%' },
    ],
  },
];

export function getInitialCh07State(sim) {
  const values = {};
  (sim.sliders || []).forEach((s) => {
    values[s.key] = s.defaultValue;
  });
  return {
    preset: sim.defaultPreset || sim.presets?.[0]?.id || 'default',
    values,
  };
}
