export const CH11_SIMS = [
  {
    id: 'CH11-S01',
    num: 1,
    title: 'Air Composition & Wind Turbine Lab',
    pages: 'pp. 207–212',
    badge: 'Section 11.1',
    guidingQuestion: 'What is air made of, and how can moving air (wind) do useful work?',
  },
  {
    id: 'CH11-S02',
    num: 2,
    title: 'Water Distribution & Rainwater Harvesting',
    pages: 'pp. 212–217',
    badge: 'Section 11.2',
    guidingQuestion: 'How much freshwater is available on Earth, and how can we harvest rainwater?',
  },
  {
    id: 'CH11-S03',
    num: 3,
    title: 'Solar Energy: Cooker, Heater & Panel',
    pages: 'pp. 217–220',
    badge: 'Section 11.3',
    guidingQuestion: 'How do solar cookers, water heaters and solar panels capture sunlight?',
  },
  {
    id: 'CH11-S04',
    num: 4,
    title: 'Forests, Soil & Erosion Lab',
    pages: 'pp. 220–224',
    badge: 'Sections 11.4–11.5',
    guidingQuestion: 'How do forest roots protect soil, and what layers settle in a soil-water jar?',
  },
  {
    id: 'CH11-S05',
    num: 5,
    title: 'Rocks, Minerals & Fossil Fuel Stock',
    pages: 'pp. 224–227',
    badge: 'Sections 11.6–11.7',
    guidingQuestion: 'How are rocks and minerals used, and why are fossil fuels limited?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
