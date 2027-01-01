import { useState } from 'react';
import desertImg from '../assets/desert.webp';
import deodarSnowImg from '../assets/deodar-snow.webp';
import pondImg from '../assets/pond-lotus.webp';
import cactusImg from '../../../Class7Science/assets/cactus.webp';
import camelImg from '../../assets/camel.webp';
import rhododendronImg from '../assets/rhododendron-photo.webp';
import tahrImg from '../assets/mountain-goat.webp';
import fishImg from '../../assets/fish.webp';
import deodarTreeImg from '../assets/deodar-tree.webp';
import { useTick } from './labHooks';
import { Cutout, LabShell, Photo, Pill, Scene } from './LabUI';

const HABITATS = {
  desert: {
    label: 'Desert',
    scene: desertImg,
    condition: 'Dry heat and little water',
    organisms: [
      {
        id: 'cactus',
        name: 'Cactus',
        img: cactusImg,
        cutout: false,
        adaptation: 'A cactus stores water in a thick stem. Leaves are reduced to spines, which cuts water loss.',
      },
      {
        id: 'camel',
        name: 'Camel',
        img: camelImg,
        cutout: true,
        adaptation: 'A camel is suited to dry heat: long legs, padded feet, and a body that can go without water for days.',
      },
    ],
  },
  mountain: {
    label: 'Mountain',
    scene: deodarSnowImg,
    condition: 'Cold, snow and steep slopes',
    organisms: [
      {
        id: 'deodar',
        name: 'Deodar',
        img: deodarTreeImg,
        cutout: false,
        adaptation: 'Deodar has a conical shape and sloping branches, so snow slides off instead of breaking the tree.',
      },
      {
        id: 'rhododendron',
        name: 'Rhododendron',
        img: rhododendronImg,
        cutout: false,
        adaptation: 'Rhododendron is a mountain plant with leathery leaves that cope with cold and wind.',
      },
      {
        id: 'tahr',
        name: 'Mountain goat',
        img: tahrImg,
        cutout: false,
        adaptation: 'A mountain goat has strong hooves and a sure footing for steep rocky slopes. Plains goats are a different case.',
      },
    ],
  },
  water: {
    label: 'Water',
    scene: pondImg,
    condition: 'Life in and around water',
    organisms: [
      {
        id: 'fish',
        name: 'Fish',
        img: fishImg,
        cutout: true,
        adaptation: 'A fish has a streamlined body, fins and a tail for swimming, and gills for breathing in water.',
      },
    ],
  },
};

export function HabitatAdaptationSim() {
  const t = useTick(true);
  const [habitatId, setHabitatId] = useState('desert');
  const [orgId, setOrgId] = useState('cactus');
  const [revealed, setRevealed] = useState({});
  const habitat = HABITATS[habitatId];
  const organism = habitat.organisms.find((o) => o.id === orgId) || habitat.organisms[0];
  const snow = (t * 18) % 120;
  const matched = Object.keys(revealed).length;

  function chooseHabitat(id) {
    setHabitatId(id);
    setOrgId(HABITATS[id].organisms[0].id);
  }

  function reveal() {
    setRevealed((prev) => ({ ...prev, [organism.id]: true }));
  }

  return (
    <LabShell
      question="How do living things survive in desert, mountain and water?"
      note={revealed[organism.id] ? organism.adaptation : `Habitat condition: ${habitat.condition}. Inspect the organism, then reveal the adaptation.`}
      status={matched >= 3 ? 'Three organisms matched to a habitat condition and an adaptation.' : `${matched}/3 adaptations revealed.`}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.entries(HABITATS).map(([id, h]) => (
          <Pill key={id} active={habitatId === id} onClick={() => chooseHabitat(id)}>
            {h.label}
          </Pill>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        {habitat.organisms.map((o) => (
          <Pill key={o.id} active={organism.id === o.id} onClick={() => setOrgId(o.id)}>
            {o.name}
          </Pill>
        ))}
      </div>

      <Scene>
        <div className="relative h-[320px] overflow-hidden sm:h-[380px]">
          <Photo src={habitat.scene} alt={habitat.label} className="absolute inset-0 h-full w-full object-cover" />
          {habitatId === 'mountain' ? (
            <>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <span
                  key={i}
                  className="absolute h-1.5 w-1.5 rounded-full bg-white/80"
                  style={{ left: `${8 + i * 12}%`, top: `${((snow + i * 14) % 110) - 8}%` }}
                />
              ))}
            </>
          ) : null}
          {habitatId === 'water' ? <div className="absolute inset-0 bg-sky-800/20" /> : null}
          <div className="absolute inset-x-0 bottom-0 flex justify-center pb-3">
            {organism.cutout ? (
              <Cutout src={organism.img} alt={organism.name} className="h-[210px] w-auto max-w-[70%] object-contain" />
            ) : (
              <Photo src={organism.img} alt={organism.name} className="h-[210px] w-auto max-w-[78%] rounded-xl object-cover shadow-lg" />
            )}
          </div>
          <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-800">
            {habitat.label} · {organism.name}
          </div>
        </div>
      </Scene>

      <div className="flex justify-center">
        <Pill active={Boolean(revealed[organism.id])} onClick={reveal}>
          Reveal adaptation
        </Pill>
      </div>
    </LabShell>
  );
}
