// Configuration and parameter definitions for Class 10 Science — Chapter 8:
// Heredity (CH08-SIM-01 through CH08-SIM-21).

export const CH08_SIMS = [
  {
    id: 'CH08-SIM-03',
    num: 1,
    title: 'Heat-resistant Bacteria and Environmental Advantage',
    equation: 'Pre-existing Variation → Differential Survival Under Environmental Change',
    presets: [
      { id: 'mixed', label: 'Mixed Variants (With Heat-Tolerant)' },
      { id: 'uniform', label: 'All Heat-Sensitive (No Variant)' },
      { id: 'cool_return', label: 'Why Advantage Depends on Conditions' },
    ],
    presetEquations: {
      mixed: 'Heat Selects Existing Heat-Tolerant Bacteria — Heat Does NOT Create the Trait',
      uniform: 'Without Pre-existing Variation, Population Struggles Under Heat Stress',
      cool_return: 'A Variant Helpful in Heat May Offer No Advantage (or Cost) in Normal Conditions',
    },
    defaultPreset: 'mixed',
    sliders: [
      { key: 'heat', label: 'Simulated Temperature Stress', min: 0, max: 100, step: 5, defaultValue: 75, unit: '%' },
      { key: 'gen', label: 'Post-Selection Generations', min: 0, max: 3, step: 1, defaultValue: 2, unit: ' Gen' },
    ],
  },
  {
    id: 'CH08-SIM-06',
    num: 2,
    title: 'Mendel’s Pea Garden',
    equation: 'Contrasting Traits + Controlled Crosses Across P → F1 → F2 Generations',
    presets: [
      { id: 'height', label: 'Tall (TT) × Short (tt)' },
      { id: 'seed', label: 'Round (RR) × Wrinkled (rr)' },
      { id: 'flower', label: 'Violet (VV) × White (vv)' },
    ],
    presetEquations: {
      height: 'Stem Height: P (TT × tt) → All Tall F1 (Tt) → F2 Reveals Short (tt) Again',
      seed: 'Seed Shape: P (RR × rr) → All Round F1 (Rr) → F2 Reveals Wrinkled (rr) Again',
      flower: 'Flower Colour: P (VV × vv) → All Violet F1 (Vv) → F2 Reveals White (vv) Again',
    },
    defaultPreset: 'height',
    sliders: [
      { key: 'gen', label: 'Generation (0=P, 1=F1, 2=F2)', min: 0, max: 2, step: 1, defaultValue: 2, unit: '' },
    ],
  },
  {
    id: 'CH08-SIM-07',
    num: 3,
    title: 'Gene Pair, Dominance and Trait Builder',
    equation: 'Genotype (TT, Tt, tt) vs Phenotype (Tall / Short) — Recessive Allele Remains Present',
    presets: [
      { id: 'builder', label: 'Allele Pair Builder' },
      { id: 'mystery', label: 'Hidden Genotype Challenge' },
      { id: 'compare', label: 'TT vs Tt Comparison' },
    ],
    presetEquations: {
      builder: 'Two Copies per Trait: TT & Tt Express Tall; tt Expresses Short',
      mystery: 'Tall Plants Can Be TT or Tt; Short Plants Are tt in This Textbook Model',
      compare: 'Homozygous (TT) & Heterozygous (Tt) Share Tall Phenotype; t Is Masked, Not Gone',
    },
    defaultPreset: 'builder',
    sliders: [],
  },
  {
    id: 'CH08-SIM-08',
    num: 4,
    title: 'Monohybrid Cross Lab: F1, F2 and Sandbox',
    equation: 'Activity 8.2 / Fig. 8.3: TT × tt → F1 (Tt) | Tt × Tt → 1:2:1 Genotype, 3:1 Phenotype',
    presets: [
      { id: 'f1', label: 'Guided F1 (TT × tt)' },
      { id: 'f2', label: 'Guided F2 (Tt × Tt)' },
      { id: 'sandbox', label: 'Free Cross Sandbox' },
    ],
    presetEquations: {
      f1: 'F1 Cross (TT × tt): Every Gamete Gets One Allele → 100% Tt (Tall)',
      f2: 'F2 Self-Pollination (Tt × Tt): Expected 1 TT : 2 Tt : 1 tt (3 Tall : 1 Short)',
      sandbox: 'Sandbox: Test Any Pair of TT, Tt, tt Parents & Build the 2×2 Punnett Square',
    },
    defaultPreset: 'f1',
    sliders: [],
  },
  {
    id: 'CH08-SIM-09',
    num: 5,
    title: 'Probability versus Observed Offspring',
    equation: 'Tt × Tt Expected 3:1 vs Independent Seed Sampling (N = 4, 20, 100, 1000)',
    presets: [
      { id: 'n4', label: 'N = 4 Seeds' },
      { id: 'n20', label: 'N = 20 Seeds' },
      { id: 'n100', label: 'N = 100 Seeds' },
      { id: 'n1000', label: 'N = 1000 Seeds' },
    ],
    presetEquations: {
      n4: 'N = 4: Small Samples Fluctuate Widely — 3:1 Is Not Guaranteed in 4 Seeds',
      n20: 'N = 20: Observed Tall:Short Ratio Still Varies Around Expected 3:1',
      n100: 'N = 100: Observed Proportion Tracks Closer to 75% Tall : 25% Short',
      n1000: 'N = 1000: Large Samples Approach Expected 3:1 With Smaller Relative Spread',
    },
    defaultPreset: 'n4',
    sliders: [
      { key: 'seed', label: 'Reproducible Trial Seed', min: 1, max: 20, step: 1, defaultValue: 1, unit: '' },
    ],
  },
  {
    id: 'CH08-SIM-10',
    num: 6,
    title: 'Confirm F2 Genotypes and Unknown Tall Parent',
    equation: 'F2 Selfing (1 TT : 2 Tt : 1 tt) & Unknown Tall × tt Test Cross',
    presets: [
      { id: 'f2_self', label: 'Self-Pollinate F2 Plants' },
      { id: 'test_cross', label: 'Unknown Tall × tt Test Cross' },
    ],
    presetEquations: {
      f2_self: 'Selfing F2 Reveals Two Kinds of Tall: TT Breeds True Tall, Tt Splits Tall & Short',
      test_cross: 'Tall × tt: Short Progeny Confirms Tt; All-Tall Finite Sample Cannot Prove TT',
    },
    defaultPreset: 'f2_self',
    sliders: [
      { key: 'sampleSize', label: 'Test-Cross Offspring Sample', min: 2, max: 16, step: 2, defaultValue: 8, unit: ' plants' },
    ],
  },
  {
    id: 'CH08-SIM-11',
    num: 7,
    title: 'Dihybrid Cross Lab: F1, Gametes and 4×4 Punnett Square',
    equation: 'Fig. 8.5: RRyy × rrYY → F1 RrYy → 4 Gametes (RY, Ry, rY, ry) → Expected 9:3:3:1',
    presets: [
      { id: 'fig85', label: 'Fig. 8.5 (RRyy × rrYY)' },
      { id: 'prose', label: 'Height & Shape (TTRR × ttrr)' },
    ],
    presetEquations: {
      fig85: 'Fig. 8.5: RRyy × rrYY → F1 RrYy → Expected 9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green',
      prose: 'TTRR × ttrr → F1 TtRr → Recombinant Tall Wrinkled & Short Round Appear in F2 (9:3:3:1)',
    },
    defaultPreset: 'fig85',
    sliders: [],
  },
  {
    id: 'CH08-SIM-13',
    num: 8,
    title: 'DNA, Genes, Proteins and Plant Height',
    equation: 'Chromosome → DNA → Gene → Enzyme Efficiency → Growth Hormone → Plant Height',
    presets: [
      { id: 'zoom', label: 'Cell → Nucleus → DNA → Gene' },
      { id: 'normal', label: 'Efficient Enzyme (Tall)' },
      { id: 'altered', label: 'Altered Enzyme (Short)' },
    ],
    presetEquations: {
      zoom: 'Genes Are Specific DNA Sections on Chromosomes Inside the Cell Nucleus',
      normal: 'Functional Gene → Efficient Enzyme → Abundant Growth Hormone → Tall Plant',
      altered: 'Altered Gene → Less Efficient Enzyme → Lower Hormone Output → Shorter Plant',
    },
    defaultPreset: 'zoom',
    sliders: [
      { key: 'zoomLevel', label: 'Microscopic Zoom Depth', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%' },
    ],
  },
  {
    id: 'CH08-SIM-15',
    num: 9,
    title: 'Independent Assortment Visualiser',
    equation: 'Two Unlinked Chromosome Pairs Assort Independently → RY, Ry, rY, ry (1/4 Each)',
    presets: [
      { id: 'align_a', label: 'Orientation A (R+Y | r+y)' },
      { id: 'align_b', label: 'Orientation B (R+y | r+Y)' },
      { id: 'compare', label: 'Both Orientations Combined' },
    ],
    presetEquations: {
      align_a: 'Orientation A Separates Homologs Into RY and ry Gametes',
      align_b: 'Orientation B Flips One Pair, Producing Recombinant Ry and rY Gametes',
      compare: 'Equally Likely Pair Alignments Explain Why R Need Not Always Travel With y',
    },
    defaultPreset: 'compare',
    sliders: [],
  },
  {
    id: 'CH08-SIM-16',
    num: 10,
    title: 'Human Chromosome Set Explorer',
    equation: 'Typical Human Karyotype: 22 Autosome Pairs (44) + 1 Sex Pair (XX or XY) = 46',
    presets: [
      { id: 'xx', label: '44 Autosomes + XX' },
      { id: 'xy', label: '44 Autosomes + XY' },
      { id: 'puzzle', label: 'Pair & Count Challenge' },
    ],
    presetEquations: {
      xx: '22 Matched Autosome Pairs (44) + Matched Sex Pair (XX) = 46 Chromosomes',
      xy: '22 Matched Autosome Pairs (44) + Mismatched Sex Pair (XY) = 46 Chromosomes',
      puzzle: 'Match Homologous Pairs, Add XX or XY, and Verify 44 Autosomes + 2 Sex = 46',
    },
    defaultPreset: 'xx',
    sliders: [],
  },
  {
    id: 'CH08-SIM-17',
    num: 11,
    title: 'Human Sex Determination and Probability',
    equation: 'Fig. 8.6: Egg (X) × Sperm (50% X, 50% Y) → Expected 1:1 XX : XY (Independent Draws)',
    presets: [
      { id: 'cross', label: 'Fig. 8.6 Cross (2×2 Grid)' },
      { id: 'families', label: 'Small Families vs Large Sample' },
    ],
    presetEquations: {
      cross: 'Egg Contributes X; Sperm Contributes X or Y → Equal 50% XX : 50% XY Probability',
      families: 'Each Draw Is Independent — Small Families Fluctuate; Past Outcomes Do Not Guarantee Next',
    },
    defaultPreset: 'cross',
    sliders: [
      { key: 'seed', label: 'Sampling Trial Seed', min: 1, max: 20, step: 1, defaultValue: 1, unit: '' },
      { key: 'familyCount', label: 'Number of Virtual Families', min: 1, max: 50, step: 1, defaultValue: 10, unit: '' },
    ],
  },
];

export function getInitialCh08State(sim) {
  const values = {};
  (sim.sliders || []).forEach((s) => {
    values[s.key] = s.defaultValue;
  });
  return {
    preset: sim.defaultPreset || sim.presets?.[0]?.id || 'default',
    values,
  };
}

