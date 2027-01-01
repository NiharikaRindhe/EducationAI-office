export const CH12_SIMS = [
  {
    id: 'CH12-S01',
    num: 1,
    title: 'Night Sky, Constellations & Pole Star',
    pages: 'pp. 231–236',
    badge: 'Sky Charts',
    guidingQuestion: 'How do star patterns like Orion and Saptarishi help us find Sirius and the Pole Star?',
  },
  {
    id: 'CH12-S02',
    num: 2,
    title: 'Stars vs Planets & Morning/Evening Venus',
    pages: 'pp. 236–238',
    badge: 'Observation',
    guidingQuestion: 'How can you tell a planet like Venus apart from twinkling stars in the night sky?',
  },
  {
    id: 'CH12-S03',
    num: 3,
    title: 'Interactive Solar System & Planet Explorer',
    pages: 'pp. 238–244',
    badge: 'Solar System',
    guidingQuestion: 'What orbits our Sun, and how do rocky inner planets differ from outer giants?',
  },
  {
    id: 'CH12-S04',
    num: 4,
    title: 'Sun–Earth Scale, Moon Orbit & Craters',
    pages: 'pp. 239–245',
    badge: 'Scale & Moon',
    guidingQuestion: 'How big is the Sun compared to Earth, and how did craters form on the Moon?',
  },
  {
    id: 'CH12-S05',
    num: 5,
    title: 'Asteroids, Comets & Meteoroids',
    pages: 'pp. 245–247',
    badge: 'Small Bodies',
    guidingQuestion: 'Where is the Asteroid Belt, and why does a comet tail always point away from the Sun?',
  },
  {
    id: 'CH12-S06',
    num: 6,
    title: 'Cosmic Zoom: Earth to Galaxies',
    pages: 'pp. 247–252',
    badge: 'Universe Scale',
    guidingQuestion: 'Where does Earth sit inside the Solar System, Milky Way galaxy, and the Universe?',
  },
];

export function getInitialSimState() {
  return { preset: null, values: {} };
}
