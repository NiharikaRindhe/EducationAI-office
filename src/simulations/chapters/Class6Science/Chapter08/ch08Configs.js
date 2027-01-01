export const CH08_SIMS = [
  {
    id: 'CH08-S01',
    num: 1,
    title: 'Three States of Water',
    pages: 'pp. 150–152',
    badge: 'Activity 8.5',
    guidingQuestion: 'How do ice, liquid water and water vapour differ?',
  },
  {
    id: 'CH08-S02',
    num: 2,
    title: 'Changes of State',
    pages: 'pp. 143–152',
    badge: 'Activity 8.6',
    guidingQuestion: 'How do heating and cooling change water from one state to another?',
  },
  {
    id: 'CH08-S03',
    num: 3,
    title: 'Evaporation and Condensation',
    pages: 'pp. 144–150',
    badge: 'Activities 8.2–8.3',
    guidingQuestion: 'Where does puddle water go, and why do droplets form on a cold glass?',
  },
  {
    id: 'CH08-S04',
    num: 4,
    title: 'Factors Affecting Evaporation',
    pages: 'pp. 153–156',
    badge: 'Activities 8.7–8.8',
    guidingQuestion: 'How do heat, wind, surface area and humidity change drying?',
  },
  {
    id: 'CH08-S05',
    num: 5,
    title: 'Evaporative Cooling',
    pages: 'pp. 156–157, 162',
    badge: 'Activity 8.9',
    guidingQuestion: 'Why does evaporating water cool a surface or a pot?',
  },
  {
    id: 'CH08-S06',
    num: 6,
    title: 'Clouds, Rain and the Water Cycle',
    pages: 'pp. 157–159, 162',
    badge: 'Activity 8.11',
    guidingQuestion: 'How does water travel from Earth to sky and back?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
