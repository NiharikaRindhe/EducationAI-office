const none = [];

function lesson(id, num, title, equation, presets, equations) {
  return {
    id,
    num,
    title,
    equation,
    presets,
    presetEquations: equations,
    defaultPreset: presets[0].id,
    sliders: none,
  };
}

const pill = (id, label) => ({ id, label });

export const RN_SIMS = [
  lesson('RN-01', 1, 'Prime Number Detective', 'A prime has exactly two positive divisors', [pill('twelve', '12'), pill('thirteen', '13'), pill('one', '1'), pill('sieve', 'Sieve of 2')], {
    twelve: '12 = 1×12 = 2×6 = 3×4',
    thirteen: '13 = 1×13 only',
    one: '1 is neither prime nor composite',
    sieve: '2 stays. Multiples from 4 are crossed out.',
  }),
  lesson('RN-02', 2, 'Prime Factor Tree', '60 = 2² × 3 × 5', [pill('sixty', 'Tree for 60'), pill('powers', 'As Powers')], {
    sixty: '60 = 6×10 = 2×3×2×5',
    powers: 'The same primes, grouped',
  }),
  lesson('RN-03', 3, 'One Number, Different Trees', 'Order can change. The prime factors do not.', [pill('both', 'Two Trees for 72'), pill('five', 'Can 5 Appear?')], {
    both: '72 = 2³ × 3² on both trees',
    five: '5 is not a prime factor of 72',
  }),
  lesson('RN-07', 4, 'HCF × LCM Balance', 'For two numbers, HCF × LCM = the product', [pill('two', '12 and 18'), pill('three', '6, 72, 120'), pill('missing', 'Find b')], {
    two: '6 × 36 = 12 × 18 = 216',
    three: '2160 ≠ 51840',
    missing: '4 × 60 = 12 × b, so b = 20',
  }),
  lesson('RN-08', 5, 'Circular Track', 'The first shared return is the LCM of the lap times', [pill('start', 'Start'), pill('a', '12 min'), pill('b', '18 min'), pill('both', '36 min')], {
    start: 'Time 0 is the start, not the next meeting',
    a: 'A has finished 1 lap. B has not.',
    b: 'B has finished 1 lap. A is halfway through the next.',
    both: 'A has run 3 laps and B has run 2',
  }),
];

export function getInitialRnState(sim) {
  const values = {};
  (sim.sliders || []).forEach((slider) => {
    values[slider.key] = slider.defaultValue;
  });
  return { preset: sim.defaultPreset, values };
}

export function getVisibleRnSliders(sim) {
  return sim.sliders || [];
}
