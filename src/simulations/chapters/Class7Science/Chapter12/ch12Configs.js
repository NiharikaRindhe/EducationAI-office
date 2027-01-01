// Configuration registry for Class 7 Science — Chapter 12: Earth, Moon, and the Sun (43 sims)

export const CH12_SIMS = [
  {
    id: 'CH12-S06',
    num: 6,
    title: 'Globe and Torch Experiment',
    badge: 'Day and Night',
    pages: 'p. 172',
    question: 'Why does half of Earth always have day while the opposite half has night?',
    presets: [
      { id: 'day', label: 'India in Day' },
      { id: 'night', label: 'India in Night' },
      { id: 'torchOff', label: 'Torch OFF' },
    ],
  },
  {
    id: 'CH12-S10',
    num: 10,
    title: 'Foucault Pendulum Explorer',
    badge: 'Evidence of Rotation',
    pages: 'p. 173',
    question: 'How does a giant swinging pendulum prove Earth is rotating underneath it?',
    presets: [
      { id: 'h0', label: '0 Hours' },
      { id: 'h6', label: '6 Hours Later' },
      { id: 'h12', label: '12 Hours Later' },
    ],
    sliders: [
      { key: 'hours', label: 'Hours Elapsed (Polar Model)', min: 0, max: 24, step: 1, defaultValue: 6, unit: ' h' },
    ],
  },
  {
    id: 'CH12-S11',
    num: 11,
    title: 'Big Dipper Night Watch',
    badge: 'Activity 12.3',
    pages: 'p. 174',
    question: 'How does the Big Dipper appear to circle the Pole Star through the night?',
    presets: [
      { id: 'h0', label: '8:00 PM' },
      { id: 'h2', label: '10:00 PM' },
      { id: 'h4', label: '12:00 AM' },
      { id: 'h6', label: '2:00 AM' },
    ],
    sliders: [
      { key: 'step', label: 'Hours After 8 PM', min: 0, max: 8, step: 1, defaultValue: 0, unit: ' h' },
    ],
  },
  {
    id: 'CH12-S16',
    num: 16,
    title: 'Rotation vs Revolution',
    badge: 'Two Earth Motions',
    pages: 'pp. 175–176',
    question: 'How is spinning on an axis different from orbiting around the Sun?',
    presets: [
      { id: 'both', label: 'Both Motions' },
      { id: 'rotate', label: 'Rotation Only (24 h)' },
      { id: 'revolve', label: 'Revolution Only (1 yr)' },
    ],
  },
  {
    id: 'CH12-S21',
    num: 21,
    title: 'Earth Axial Tilt',
    badge: 'Fixed 23.4° Tilt',
    pages: 'p. 177',
    question: 'Does Earth’s tilted axis flip around, or stay pointed the same way all year?',
    presets: [
      { id: 'all', label: '4 Positions Together' },
      { id: 'jun', label: 'June (North Tilted In)' },
      { id: 'dec', label: 'December (North Away)' },
    ],
  },
  {
    id: 'CH12-S22',
    num: 22,
    title: 'Sunlight Spread Experiment',
    badge: 'Intensity & Angle',
    pages: 'pp. 177–178',
    question: 'Why is straight overhead sunlight warmer than slanted low sunlight?',
    presets: [
      { id: 'direct', label: 'Direct (90°)' },
      { id: 'slanted', label: 'Slanted (45°)' },
      { id: 'grazing', label: 'Very Slanted (25°)' },
    ],
    sliders: [
      { key: 'angle', label: 'Sunlight Angle', min: 20, max: 90, step: 5, defaultValue: 90, unit: '°' },
    ],
  },
  {
    id: 'CH12-S24',
    num: 24,
    title: 'Day Length Explorer',
    badge: 'Latitude & Season',
    pages: 'pp. 178–179',
    question: 'How does daylight duration change with latitude in June, March, and December?',
    presets: [
      { id: 'equator', label: 'Equator (0°)' },
      { id: 'india', label: 'Mid-North (23°N)' },
      { id: 'arctic', label: 'North Pole (90°N)' },
    ],
    sliders: [
      { key: 'month', label: 'Month (1=Jan, 6=Jun, 12=Dec)', min: 1, max: 12, step: 1, defaultValue: 6, unit: '' },
    ],
  },
  {
    id: 'CH12-S26',
    num: 26,
    title: 'Solstice and Equinox Explorer',
    badge: 'Annual Milestones',
    pages: 'p. 179',
    question: 'When are days longest, shortest, and nearly equal to nights in the year?',
    presets: [
      { id: 'mar', label: 'Mar Equinox' },
      { id: 'jun', label: 'Jun Solstice' },
      { id: 'sep', label: 'Sep Equinox' },
      { id: 'dec', label: 'Dec Solstice' },
    ],
  },
  {
    id: 'CH12-S29',
    num: 29,
    title: 'Distance Is Not the Cause of Seasons',
    badge: 'Misconception Bust',
    pages: 'pp. 178, 186',
    question: 'Why is January winter in India even though Earth is slightly CLOSER to the Sun?',
    presets: [
      { id: 'jan', label: 'January (147M km)' },
      { id: 'jul', label: 'July (152M km)' },
      { id: 'both', label: 'Compare Both' },
    ],
  },
  {
    id: 'CH12-S33',
    num: 33,
    title: 'Apparent Size of Sun and Moon',
    badge: 'Angular Size',
    pages: 'p. 180',
    question: 'The Sun is ~400× wider than the Moon — why do they look almost the same size in our sky?',
    presets: [
      { id: 'space', label: 'True Size Ratio (Space)' },
      { id: 'earth', label: 'Seen From Earth' },
    ],
  },
  {
    id: 'CH12-S35',
    num: 35,
    title: 'Solar Eclipse Alignment',
    badge: 'Sun–Moon–Earth',
    pages: 'pp. 180–181',
    question: 'How do the Sun, Moon, and Earth line up during a solar eclipse?',
    presets: [
      { id: 'aligned', label: 'Aligned (Eclipse!)' },
      { id: 'tilted', label: 'Most Months (Orbit Tilted)' },
    ],
    sliders: [
      { key: 'moonY', label: 'Moon Vertical Offset', min: -42, max: 42, step: 2, defaultValue: 0, unit: ' px' },
    ],
  },
  {
    id: 'CH12-S36',
    num: 36,
    title: 'Total vs Partial Solar Eclipse',
    badge: 'Shadow Regions',
    pages: 'p. 181',
    question: 'Why do people inside the dark umbra see a total eclipse while nearby regions see a partial one?',
    presets: [
      { id: 'total', label: 'Inside Umbra (Total)' },
      { id: 'partial', label: 'Inside Penumbra (Partial)' },
      { id: 'outside', label: 'Outside Shadow' },
    ],
  },
  {
    id: 'CH12-S40',
    num: 40,
    title: 'Lunar Eclipse Alignment',
    badge: 'Sun–Earth–Moon',
    pages: 'pp. 182–183',
    question: 'How does Earth block sunlight from reaching the full Moon during a lunar eclipse?',
    presets: [
      { id: 'aligned', label: 'Inside Earth’s Shadow' },
      { id: 'above', label: 'Above Shadow (Normal Full Moon)' },
    ],
    sliders: [
      { key: 'moonY', label: 'Moon Position', min: -46, max: 46, step: 2, defaultValue: 0, unit: ' px' },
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
