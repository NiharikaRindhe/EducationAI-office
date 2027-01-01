import { useState } from 'react';
import goatImg from '../../assets/goat.webp';
import frogImg from '../../../Class7Science/assets/frog.webp';
import snailImg from '../../../Class7Science/assets/snail.webp';
import eagleImg from '../../../Class7Science/assets/gliding-bird.webp';
import fishImg from '../../assets/fish.webp';
import grasshopperImg from '../assets/grasshopper.webp';
import parkPathImg from '../assets/park-path.webp';
import pondImg from '../assets/pond-lotus.webp';
import { useTick } from './labHooks';
import { Cutout, LabShell, Photo, Pill, Scene } from './LabUI';

const ANIMALS = [
  {
    id: 'goat',
    name: 'Goat',
    move: 'walk',
    part: 'Legs',
    img: goatImg,
    scene: parkPathImg,
    cutout: true,
    explain: 'A goat walks on four legs. Each step lifts, swings forward and plants the hoof.',
  },
  {
    id: 'frog',
    name: 'Frog',
    move: 'hop',
    part: 'Hind legs',
    img: frogImg,
    scene: parkPathImg,
    cutout: true,
    explain: 'A frog hops. Long hind legs push the body forward in an arc.',
  },
  {
    id: 'snail',
    name: 'Snail',
    move: 'crawl',
    part: 'Muscular foot',
    img: snailImg,
    scene: parkPathImg,
    cutout: true,
    explain: 'A snail crawls on a broad muscular foot and leaves a moist trail.',
  },
  {
    id: 'eagle',
    name: 'Bird',
    move: 'fly',
    part: 'Wings',
    img: eagleImg,
    scene: parkPathImg,
    cutout: true,
    explain: 'A bird flies by flapping wings. The body is lifted and driven forward.',
  },
  {
    id: 'grasshopper',
    name: 'Grasshopper',
    move: 'hop',
    part: 'Hind legs',
    img: grasshopperImg,
    scene: parkPathImg,
    cutout: false,
    explain: 'A grasshopper hops with enlarged hind legs.',
  },
  {
    id: 'fish',
    name: 'Fish',
    move: 'swim',
    part: 'Fins and tail',
    img: fishImg,
    scene: pondImg,
    cutout: true,
    explain: 'A fish swims with a streamlined body. The tail pushes water back; fins steer and balance.',
  },
];

export function AnimalMovementSim() {
  const t = useTick(true);
  const [animalId, setAnimalId] = useState('fish');
  const [playing, setPlaying] = useState(true);
  const [highlight, setHighlight] = useState(false);
  const [seen, setSeen] = useState({ fish: true });
  const animal = ANIMALS.find((a) => a.id === animalId);
  const clock = playing ? t : 0;

  const walkX = 18 + ((clock * 18) % 62);
  const hopPhase = (clock * 1.15) % 1;
  const hopX = 16 + ((clock * 22) % 60);
  const hopY = Math.sin(hopPhase * Math.PI) * 46;
  const crawlX = 14 + ((clock * 7) % 64);
  const flyX = 12 + ((clock * 26) % 66);
  const flyY = 28 + Math.sin(clock * 1.6) * 10;
  const flap = 1 - Math.abs(Math.sin(clock * 8)) * 0.12;
  const swimX = 10 + ((clock * 20) % 62);
  const wag = Math.sin(clock * 7) * 6;
  const explained = Object.keys(seen).length;

  function choose(id) {
    setAnimalId(id);
    setHighlight(false);
    setPlaying(true);
    setSeen((prev) => ({ ...prev, [id]: true }));
  }

  let x = walkX;
  let y = 58;
  let rot = 0;
  let scaleY = 1;
  if (animal.move === 'hop') {
    x = hopX;
    y = 62 - hopY * 0.35;
  } else if (animal.move === 'crawl') {
    x = crawlX;
    y = 70;
  } else if (animal.move === 'fly') {
    x = flyX;
    y = flyY;
    scaleY = flap;
  } else if (animal.move === 'swim') {
    x = swimX;
    y = 48 + Math.sin(clock * 2.2) * 4;
    rot = wag;
  } else if (animal.move === 'walk') {
    y = 60 + Math.sin(clock * 8) * 1.4;
  }

  return (
    <LabShell
      question="How do body parts help animals move?"
      note={animal.explain}
      status={explained >= 3 && seen.fish ? 'Movement explained for three animals, including a fish.' : 'Play movement for three animals, including a fish.'}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {ANIMALS.map((a) => (
          <Pill key={a.id} active={animalId === a.id} onClick={() => choose(a.id)}>
            {a.name}
          </Pill>
        ))}
      </div>

      <Scene>
        <div className="relative h-[320px] overflow-hidden sm:h-[380px]">
          <Photo src={animal.scene} alt="" className="absolute inset-0 h-full w-full object-cover" />
          {animal.id === 'fish' ? (
            <>
              <div className="absolute inset-0 bg-sky-700/35" />
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="absolute h-[2px] rounded-full bg-white/50"
                  style={{
                    top: `${28 + i * 10}%`,
                    left: `${((clock * 28 + i * 18) % 120) - 20}%`,
                    width: '18%',
                  }}
                />
              ))}
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          )}

          {animal.cutout ? (
            <Cutout
              src={animal.img}
              alt={animal.name}
              className="absolute w-[34%] max-w-[240px]"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: `translate(-50%, -50%) rotate(${rot}deg) scaleY(${scaleY})`,
                filter: highlight ? 'drop-shadow(0 0 0 3px #0f766e)' : 'none',
              }}
            />
          ) : (
            <Photo
              src={animal.img}
              alt={animal.name}
              className="absolute h-[42%] w-auto rounded-xl object-cover shadow-lg"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            />
          )}

          {highlight ? (
            <div className="absolute left-3 top-3 rounded-full bg-teal-700 px-2.5 py-1 text-xs font-bold text-white">
              {animal.part}
            </div>
          ) : null}
        </div>
      </Scene>

      <div className="flex flex-wrap justify-center gap-2">
        <Pill active={playing} onClick={() => setPlaying((v) => !v)}>
          {playing ? 'Pause movement' : 'Play movement'}
        </Pill>
        <Pill active={highlight} onClick={() => setHighlight((v) => !v)}>
          Highlight body part
        </Pill>
      </div>
    </LabShell>
  );
}
