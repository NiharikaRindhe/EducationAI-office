// Configuration and parameter definitions for Class 10 Science — Chapter 10:
// The Human Eye and the Colourful World (CH10-SIM-01 through CH10-SIM-20).

export const CH10_SIMS = [
  {
    id: 'CH10-SIM-01',
    num: 1,
    title: 'Eye Anatomy, Pupil Response & Retinal Image',
    equation: 'Cornea (Most Refraction) + Eye Lens (Fine Focus) → Real Inverted Image on Retina → Optic Nerve Signal',
    presets: [
      { id: 'anatomy', label: '7-Part Anatomy Explorer' },
      { id: 'pupil', label: 'Pupil Light Reflex' },
      { id: 'cornea_only', label: 'Cornea Refraction Only' },
      { id: 'cornea_lens', label: 'Cornea + Lens & Neural Path' },
    ],
    presetEquations: {
      anatomy: 'Inspect 7 Key Parts: Cornea, Iris, Pupil, Crystalline Lens, Ciliary Muscles, Retina & Optic Nerve',
      pupil: 'Iris Contracts/Relaxes to Regulate Pupil Opening: Smaller in Bright Light, Larger in Dim Light',
      cornea_only: 'Outer Corneal Surface Provides Most Refraction; Without Lens Fine-Tuning Rays Miss Retina',
      cornea_lens: 'Lens Fine-Tunes Real Inverted Image on Retina; Optic Nerve Carries Electrical Signals (Not Light)',
    },
    defaultPreset: 'anatomy',
    sliders: [
      { key: 'illumination', label: 'Light Intensity (Pupil Response)', min: 10, max: 100, step: 5, defaultValue: 55, unit: '%' },
    ],
  },
  {
    id: 'CH10-SIM-02',
    num: 2,
    title: 'Power of Accommodation & Ciliary Muscles',
    equation: 'Relaxed Ciliary Muscles → Thin Lens (Long f, Distant) | Contracted → Thick Lens (Short f, Near)',
    presets: [
      { id: 'sandbox', label: 'Accommodation Sandbox' },
      { id: 'distant', label: 'Distant Object (Relaxed)' },
      { id: 'near', label: 'Nearby Object (Contracted)' },
    ],
    presetEquations: {
      sandbox: 'Match Ciliary Muscle Contraction & Lens Thickness to Focus Object on Fixed Retina',
      distant: 'Distant Vision: Ciliary Muscles Relax → Eye Lens Becomes Thin → Focal Length Increases',
      near: 'Near Vision: Ciliary Muscles Contract → Eye Lens Becomes Thicker → Focal Length Decreases',
    },
    defaultPreset: 'sandbox',
    sliders: [
      { key: 'objDist', label: 'Object Distance', min: 25, max: 200, step: 5, defaultValue: 100, unit: ' cm' },
      { key: 'muscleTension', label: 'Ciliary Muscle Contraction', min: 0, max: 100, step: 5, defaultValue: 40, unit: '%' },
    ],
  },
  {
    id: 'CH10-SIM-03',
    num: 3,
    title: 'Near Point, Far Point & Accommodation Limits',
    equation: 'Normal Eye Range: Near Point ≈ 25 cm to Far Point = ∞ (Fixed Retina Distance)',
    presets: [
      { id: 'bench', label: 'Virtual Optical Bench' },
      { id: 'near_limit', label: 'Near Point (25 cm Limit)' },
      { id: 'too_close', label: 'Closer Than 25 cm (Blurred)' },
      { id: 'infinity', label: 'Far Point (Infinity)' },
    ],
    presetEquations: {
      bench: 'Slide Reading Card (10–120 cm): Retinal Image Distance Fixed as Lens Focal Length Adjusts',
      near_limit: 'Least Distance of Distinct Vision (Near Point): ≈ 25 cm for Typical Young Adult Eye',
      too_close: 'Below 25 cm: Lens Reaches Minimum Focal Length Limit → Rays Converge Behind Retina (Blur)',
      infinity: 'Far Point at Infinity: Parallel Rays Focus Sharply on Retina With Relaxed Ciliary Muscles',
    },
    defaultPreset: 'bench',
    sliders: [
      { key: 'cardDist', label: 'Reading Card Distance', min: 10, max: 120, step: 1, defaultValue: 45, unit: ' cm' },
    ],
  },
  {
    id: 'CH10-SIM-04',
    num: 4,
    title: 'Myopia: Ray Diagram & Far-Point Correction',
    equation: 'Myopia (Near-Sightedness): Distant Rays Focus Before Retina | Corrected by Concave Lens (P < 0)',
    presets: [
      { id: 'uncorrected_elongated', label: 'Uncorrected (Elongated Eyeball)' },
      { id: 'uncorrected_curved', label: 'Uncorrected (Excess Curvature)' },
      { id: 'corrected_sandbox', label: 'Concave Correction Sandbox' },
      { id: 'case_80cm', label: 'NCERT Ex 6: Far Point 80 cm' },
      { id: 'case_120cm', label: 'Case: Far Point 1.2 m' },
      { id: 'wrong_convex', label: 'Wrong Lens (Convex Test)' },
    ],
    presetEquations: {
      uncorrected_elongated: 'Cause 1 — Elongation of Eyeball: Distant Parallel Rays Focus in Front of Retina',
      uncorrected_curved: 'Cause 2 — Excessive Lens Curvature: Strong Convergence Places Focus Before Retina',
      corrected_sandbox: '1/f = 1/v − 1/u (u = −∞, v = −Far Point) → Diverging Concave Lens Restores Retinal Focus',
      case_80cm: 'NCERT Ex 6: Far Point = 80 cm (v = −0.80 m, u = −∞) → f = −0.80 m, P = −1.25 D (Concave)',
      case_120cm: 'Far Point = 1.2 m (v = −1.20 m, u = −∞) → f = −1.20 m, P ≈ −0.83 D (Concave)',
      wrong_convex: 'Incorrect Convex Lens Converges Rays Even Earlier — Worsens Myopic Blur',
    },
    defaultPreset: 'corrected_sandbox',
    sliders: [
      { key: 'farPointCm', label: 'Myopic Far Point', min: 40, max: 200, step: 10, defaultValue: 80, unit: ' cm' },
      { key: 'spectacleP', label: 'Spectacle Lens Power (P)', min: -3.0, max: 1.5, step: 0.05, defaultValue: -1.25, unit: ' D' },
    ],
  },
  {
    id: 'CH10-SIM-05',
    num: 5,
    title: 'Hypermetropia: Ray Diagram & Near-Point Correction',
    equation: 'Hypermetropia (Far-Sightedness): Near Rays Converge Behind Retina | Corrected by Convex Lens (P > 0)',
    presets: [
      { id: 'uncorrected_short', label: 'Uncorrected (Short Eyeball)' },
      { id: 'uncorrected_weak', label: 'Uncorrected (Long Focal Length)' },
      { id: 'corrected_sandbox', label: 'Convex Correction Sandbox' },
      { id: 'case_1m', label: 'NCERT Ex 7: Near Point 1.0 m' },
      { id: 'wrong_concave', label: 'Wrong Lens (Concave Test)' },
    ],
    presetEquations: {
      uncorrected_short: 'Cause 1 — Eyeball Too Small: Near Rays (25 cm) Would Converge Behind Retina (Dashed)',
      uncorrected_weak: 'Cause 2 — Focal Length Too Long: Insufficient Convergence Places Focus Behind Retina',
      corrected_sandbox: '1/f = 1/v − 1/u (u = −0.25 m, v = −Near Point) → Convex Lens Forms Virtual Image at Near Point',
      case_1m: 'NCERT Ex 7: Near Point = 1.0 m (u = −0.25 m, v = −1.00 m) → 1/f = 3 m⁻¹ → f = +1/3 m, P = +3.00 D',
      wrong_concave: 'Incorrect Concave Lens Diverges Near Rays Further Behind Retina — Worsens Blur',
    },
    defaultPreset: 'corrected_sandbox',
    sliders: [
      { key: 'nearPointCm', label: 'Receded Near Point', min: 50, max: 150, step: 5, defaultValue: 100, unit: ' cm' },
      { key: 'spectacleP', label: 'Spectacle Lens Power (P)', min: -2.0, max: 4.5, step: 0.25, defaultValue: 3.0, unit: ' D' },
    ],
  },
  {
    id: 'CH10-SIM-06',
    num: 6,
    title: 'Presbyopia & Bifocal Lens Explorer',
    equation: 'Presbyopia: Weakened Ciliary Muscles & Less Flexible Lens | Bifocal: Upper Concave, Lower Convex',
    presets: [
      { id: 'age_compare', label: 'Normal vs Presbyopic Eye' },
      { id: 'near_aid', label: 'Simple Presbyopia (+ Near Aid)' },
      { id: 'bifocal_far', label: 'Bifocal: Upper Concave (Far)' },
      { id: 'bifocal_near', label: 'Bifocal: Lower Convex (Near)' },
    ],
    presetEquations: {
      age_compare: 'Gradual Weakening of Ciliary Muscles & Lens Flexibility Causes Near Point to Recede',
      near_aid: 'Simple Presbyopia: Convex Reading Aid Restores Near Focus Without Altering Distant Vision',
      bifocal_far: 'Textbook Bifocal Example (Myopia + Presbyopia): Upper Concave Portion Aids Distant Vision',
      bifocal_near: 'Textbook Bifocal Example (Myopia + Presbyopia): Lower Convex Portion Aids Near Reading',
    },
    defaultPreset: 'age_compare',
    sliders: [
      { key: 'cardDist', label: 'Reading Card Distance', min: 20, max: 80, step: 5, defaultValue: 30, unit: ' cm' },
    ],
  },
  {
    id: 'CH10-SIM-08',
    num: 7,
    title: 'Four-Pin Prism Experiment & Geometry',
    equation: 'Activity 10.1 (Fig. 10.4): Inclined Faces Make Emergent Ray Bend Through Angle of Deviation D',
    presets: [
      { id: 'anatomy', label: '3D Prism & Angle A' },
      { id: 'place_pq', label: 'Step 1: Pins P & Q (Incident)' },
      { id: 'align_rs', label: 'Step 2: Align Pins R & S' },
      { id: 'measure', label: 'Step 3: Normals & Deviation D' },
    ],
    presetEquations: {
      anatomy: 'Triangular Glass Prism: Two Triangular Bases & Three Rectangular Lateral Faces (Angle A)',
      place_pq: 'Fix Incident Pins P & Q on Paper Facing First Inclined Refracting Face AB',
      align_rs: 'View Images of P & Q Through Exit Face AC; Align Pins R & S Collinearly With Emergent Ray',
      measure: 'Draw Normals at E & F: Ray Bends Toward Normal on Entry, Away on Exit (Deviation Angle D)',
    },
    defaultPreset: 'measure',
    sliders: [
      { key: 'angleI', label: 'Angle of Incidence (i)', min: 32, max: 65, step: 1, defaultValue: 45, unit: '°' },
    ],
  },
  {
    id: 'CH10-SIM-09',
    num: 8,
    title: 'Prism Angle of Deviation & Slab Comparison',
    equation: 'Snell’s Law: n₁ sin θ₁ = n₂ sin θ₂  |  Extension: D = i + e − A (Transmitted Prism Ray)',
    presets: [
      { id: 'prism', label: 'Prism Deviation Lab' },
      { id: 'compare_slab', label: 'Prism vs Parallel Glass Slab' },
      { id: 'tir_limit', label: 'TIR Guard (No Exit Transmission)' },
    ],
    presetEquations: {
      prism: 'Inclined Prism Faces Produce Net Angular Deviation D = i + e − A (Extension)',
      compare_slab: 'Parallel Slab: Emergent Ray Parallel to Incident (e = i, D = 0°, Lateral Shift Only) vs Prism D > 0°',
      tir_limit: 'Small Incidence / High n: Internal Angle Exceeds Critical Angle → Total Internal Reflection',
    },
    defaultPreset: 'prism',
    sliders: [
      { key: 'angleI', label: 'Angle of Incidence (i)', min: 15, max: 75, step: 1, defaultValue: 45, unit: '°' },
      { key: 'refIndex', label: 'Glass Refractive Index (n)', min: 1.33, max: 1.75, step: 0.01, defaultValue: 1.5, unit: '' },
      { key: 'prismA', label: 'Prism Angle (A)', min: 45, max: 70, step: 5, defaultValue: 60, unit: '°' },
    ],
  },
  {
    id: 'CH10-SIM-10',
    num: 9,
    title: 'White Light Dispersion & Spectrum Lab',
    equation: 'Activity 10.2 (Fig. 10.5): White Light → Continuous Spectrum (VIBGYOR: Red Least, Violet Most Deviated)',
    presets: [
      { id: 'white', label: 'White Light Spectrum (VIBGYOR)' },
      { id: 'red_vs_violet', label: 'Compare Red vs Violet Bending' },
      { id: 'green_only', label: 'Single Green Ray' },
    ],
    presetEquations: {
      white: 'Dispersion: Ordinary Glass Refracts Shorter-Wavelength Violet Most & Longer-Wavelength Red Least',
      red_vs_violet: 'Illustrative Glass Dispersion: n(Violet) > n(Red) ⇒ Deviation D(Violet) > D(Red)',
      green_only: 'Single Wavelength Green Ray Bends at Both Faces Without Splitting Into Other Colours',
    },
    defaultPreset: 'white',
    sliders: [
      { key: 'angleI', label: 'Prism Incidence Angle (i)', min: 36, max: 65, step: 1, defaultValue: 48, unit: '°' },
      { key: 'screenDist', label: 'Screen Distance', min: 20, max: 100, step: 5, defaultValue: 65, unit: '%' },
    ],
  },
  {
    id: 'CH10-SIM-11',
    num: 10,
    title: 'Newton’s Two-Prism Recombination & Monochromatic Test',
    equation: 'Fig. 10.6: Inverted Identical 2nd Prism Recombines Spectrum → White Light; Single Colour Does Not Split',
    presets: [
      { id: 'single_prism', label: '1st Prism Only (Dispersed)' },
      { id: 'recombine', label: 'Inverted 2nd Prism (White Out)' },
      { id: 'mono_red', label: 'Slit Filter: Red Ray Only' },
      { id: 'mono_blue', label: 'Slit Filter: Blue Ray Only' },
      { id: 'misaligned', label: 'Upright 2nd Prism (Wider Spread)' },
    ],
    presetEquations: {
      single_prism: 'First Prism Disperses White Sunlight Into Seven Conventional Spectral Bands (VIBGYOR)',
      recombine: 'Inverted Identical Second Prism Reverses Dispersion and Recombines Rays Into White Light',
      mono_red: 'Ideal Monochromatic Red Ray Through Second Prism: Bends Further Without Creating New Colours',
      mono_blue: 'Ideal Monochromatic Blue Ray Through Second Prism: Bends More Than Red, Still No New Spectrum',
      misaligned: 'Non-Inverted Second Prism Adds Further Angular Spread Instead of Recombining to White',
    },
    defaultPreset: 'recombine',
    sliders: [
      { key: 'prismGap', label: 'Prism Separation', min: 15, max: 85, step: 5, defaultValue: 45, unit: '%' },
    ],
  },
  {
    id: 'CH10-SIM-12',
    num: 11,
    title: 'Raindrop Ray Path',
    equation: 'Fig. 10.8: Raindrop Path = (1) Entry Refraction + Dispersion → (2) Internal Reflection → (3) Exit Refraction',
    presets: [
      { id: 'full_path', label: '3-Stage Dispersion Path' },
      { id: 'red_vs_violet', label: 'Red vs Violet Exit Geometry' },
      { id: 'transmitted_note', label: 'Reflected + Transmitted Branch' },
    ],
    presetEquations: {
      full_path: 'Sunlight Enters Droplet (Refracts & Disperses) → Reflects Internally at Back → Refracts Out',
      red_vs_violet: 'Exit Angle Separation (~42° Red vs ~40° Violet Relative to Incoming Sunlight)',
      transmitted_note: 'Partial Internal Reflection Forms Rainbow Branch While Transmitted Branch Also Exits Back',
    },
    defaultPreset: 'full_path',
    sliders: [
      { key: 'impactParam', label: 'Ray Entry Height (Impact)', min: 55, max: 92, step: 1, defaultValue: 84, unit: '%' },
    ],
  },
  {
    id: 'CH10-SIM-13',
    num: 12,
    title: 'Rainbow Formation & Observer Position',
    equation: 'Fig. 10.7: Primary Rainbow Visible Opposite the Sun (Sun Behind Observer + Suspended Water Droplets)',
    presets: [
      { id: 'rain_shower', label: 'Rain Shower (Sun Behind)' },
      { id: 'fountain_spray', label: 'Waterfall / Fountain Spray' },
      { id: 'facing_sun', label: 'Facing the Sun (No Bow)' },
      { id: 'no_droplets', label: 'Dry Clear Sky (No Droplets)' },
    ],
    presetEquations: {
      rain_shower: 'Sun Behind Observer + Rain Ahead: Primary Bow Shows Red on Outer Rim, Violet on Inner Rim',
      fountain_spray: 'Sunny Day Through Fountain/Waterfall Mist: Same Opposite-Sun Geometry Produces Rainbow',
      facing_sun: 'Observer Facing the Sun Cannot See Primary Rainbow (Back-Scattered Rays Travel Toward Sun)',
      no_droplets: 'Without Suspended Water Droplets There Is No Dispersion/Internal Reflection — No Rainbow',
    },
    defaultPreset: 'rain_shower',
    sliders: [
      { key: 'sunAlt', label: 'Sun Elevation Angle', min: 5, max: 50, step: 1, defaultValue: 22, unit: '°' },
    ],
  },
  {
    id: 'CH10-SIM-15',
    num: 13,
    title: 'Apparent Star Position',
    equation: 'Fig. 10.9: Refractive Index Increases Toward Earth → Starlight Bends Downward → Star Appears Higher',
    presets: [
      { id: 'no_atmo', label: 'Atmosphere Off (Straight Ray)' },
      { id: 'layered_atmo', label: 'Refractive Atmosphere On' },
      { id: 'backward_ext', label: 'Backward Ray Extension' },
    ],
    presetEquations: {
      no_atmo: 'Without Atmosphere: Light Travels Straight From Actual Star Position to Observer',
      layered_atmo: 'Increasing Atmospheric Refractive Index Toward Surface Curves Starlight Toward the Normal',
      backward_ext: 'Eye Infers Position Along Backward Tangent of Arriving Ray → Star Appears Slightly Higher',
    },
    defaultPreset: 'backward_ext',
    sliders: [
      { key: 'starAlt', label: 'Actual Star Altitude', min: 5, max: 60, step: 1, defaultValue: 18, unit: '°' },
    ],
  },
  {
    id: 'CH10-SIM-16',
    num: 14,
    title: 'Twinkling of Stars vs Planets',
    equation: 'Point-Like Star Fluctuates Strongly; Extended Planet Averages Many Point Sources Toward Steady Glow',
    presets: [
      { id: 'star_only', label: 'Point-Like Star (Twinkling)' },
      { id: 'side_by_side', label: 'Star vs Extended Planet' },
      { id: 'paused', label: 'Pause Snapshot & Compare' },
    ],
    presetEquations: {
      star_only: 'Distant Star ≈ Point Source: Changing Refraction Shifts Apparent Position & Brightness (Twinkling)',
      side_by_side: 'Closer Planet = Collection of Many Point Sources Whose Fluctuations Average Out Near Zero',
      paused: 'Paused Comparison: Individual Point Variations vs Averaged Extended-Disc Signal',
    },
    defaultPreset: 'side_by_side',
    sliders: [
      { key: 'turbulence', label: 'Atmospheric Fluctuation', min: 10, max: 100, step: 5, defaultValue: 65, unit: '%' },
      { key: 'planetPoints', label: 'Planet Apparent Disc Extent', min: 4, max: 24, step: 2, defaultValue: 16, unit: ' pts' },
    ],
  },
  {
    id: 'CH10-SIM-17',
    num: 15,
    title: 'Advanced Sunrise, Delayed Sunset & Flattened Sun',
    equation: 'Fig. 10.10: Atmospheric Refraction Gives ~2 min Early Sunrise, ~2 min Late Sunset & Flattened Disc',
    presets: [
      { id: 'sunrise', label: 'Advanced Sunrise (~2 min early)' },
      { id: 'sunset', label: 'Delayed Sunset (~2 min late)' },
      { id: 'no_atmo', label: 'No Atmosphere (Geometric)' },
      { id: 'flattened', label: 'Limb Rays & Flattened Disc' },
    ],
    presetEquations: {
      sunrise: 'Sun Slightly Below Geometric Horizon Appears Above Horizon (~2 min Approximate Early Sunrise)',
      sunset: 'After Sun Crosses Below Horizon, Refracted Rays Keep Apparent Disc Visible (~2 min Delay)',
      no_atmo: 'Without Atmospheric Refraction, Sun Is Hidden Whenever True Disc Lies Below Horizon',
      flattened: 'Lower Solar Limb Passes Through Denser Lower Air & Lifts More Than Upper Limb → Oval Flattening',
    },
    defaultPreset: 'sunrise',
    sliders: [
      { key: 'sunGeomAlt', label: 'Geometric Solar Elevation', min: -2.0, max: 15.0, step: 0.25, defaultValue: -0.5, unit: '°' },
    ],
  },
  {
    id: 'CH10-SIM-18',
    num: 16,
    title: 'Tyndall Effect Laboratory',
    equation: 'Tyndall Effect: Colloidal Particles, Smoke & Mist Droplets Scatter Light Beam Into Visible Path',
    presets: [
      { id: 'lab_compare', label: 'True Solution vs Colloid' },
      { id: 'smoke_room', label: 'Sunbeam in Smoke Room' },
      { id: 'mist_canopy', label: 'Misty Forest Canopy' },
      { id: 'clear_air', label: 'Clear Dust-Free Air (Control)' },
    ],
    presetEquations: {
      lab_compare: 'True Solution (Weak/Invisible Side Beam) vs Colloid (Visible Scattered Light Path)',
      smoke_room: 'Tiny Smoke Particles Inside Room Scatter Narrow Sunlight Beam Toward Observer',
      mist_canopy: 'Water Droplets in Mist Scatter Sunlight Passing Through Gaps in Forest Canopy',
      clear_air: 'Control — Without Suspended Particles or Droplets, Beam Path Is Not Visible From the Side',
    },
    defaultPreset: 'lab_compare',
    sliders: [],
  },
  {
    id: 'CH10-SIM-19',
    num: 17,
    title: 'Particle Size, Scattered Colour & Signal Visibility',
    equation: 'Fine Particles → Scatter Short Wavelengths (Blue); Large Particles → White; Fine Haze → Red Signals Scatter Less',
    presets: [
      { id: 'fine', label: 'Very Fine Particles (Blue)' },
      { id: 'medium', label: 'Medium Particles (Pale Cyan)' },
      { id: 'large', label: 'Large Droplets (White)' },
      { id: 'signal_fine', label: 'Danger Signals: Fine Haze' },
      { id: 'signal_fog', label: 'Limitation: Dense Fog Droplets' },
    ],
    presetEquations: {
      fine: 'Very Fine Particles Scatter Shorter-Wavelength Blue Light Much More Effectively',
      medium: 'Intermediate Particle Sizes Scatter Longer Wavelengths Too → Pale Blue-White Appearance',
      large: 'Sufficiently Large Particles Scatter All Visible Wavelengths Broadly → Scattered Light Appears White',
      signal_fine: 'Fine-Particle Regime: Red Scatters Least vs Blue → Transmitted Red Danger Signal Stays Clear',
      signal_fog: 'Model Limitation: Large Fog Droplets Scatter Broadly; Wavelength Advantage Weakens in Dense Fog',
    },
    defaultPreset: 'fine',
    sliders: [
      { key: 'particleSize', label: 'Relative Particle Size', min: 1, max: 100, step: 1, defaultValue: 18, unit: '%' },
    ],
  },
  {
    id: 'CH10-SIM-20',
    num: 18,
    title: 'Atmospheric Scattering: Blue Sky, Dark Space & Red Sun',
    equation: 'Blue Sky (Short-λ Molecular Scattering) | Dark Space (No Atmosphere) | Extension: Low Sun Reddening',
    presets: [
      { id: 'ground_sky', label: 'Ground Level (Blue Sky)' },
      { id: 'high_alt', label: 'High Altitude (Deeper Blue)' },
      { id: 'space', label: 'Space / Astronaut (Dark Sky)' },
      { id: 'sunset_ext', label: 'Extension: Horizon Reddening' },
    ],
    presetEquations: {
      ground_sky: 'Fine Air Molecules Scatter Shorter-Wavelength Blue Light Across Sky to Ground Observer',
      high_alt: 'At Higher Altitude Thinner Air Scatters Less Light → Darker Deep-Blue Sky Overhead',
      space: 'In Space With Negligible Atmosphere There Is Little Scattering → Sky Appears Dark to Astronauts',
      sunset_ext: 'Proposed Extension (Scattering, Not Refraction): Long Horizon Path Scatters Blue Out → Reddish Direct Sun',
    },
    defaultPreset: 'ground_sky',
    sliders: [
      { key: 'sunElev', label: 'Sun Elevation (Atmospheric Path)', min: 2, max: 90, step: 2, defaultValue: 12, unit: '°' },
    ],
  },
];

export function getInitialCh10State(sim) {
  const values = {};
  (sim.sliders || []).forEach((s) => {
    values[s.key] = s.defaultValue;
  });
  return {
    preset: sim.defaultPreset || sim.presets?.[0]?.id || 'default',
    values,
  };
}
