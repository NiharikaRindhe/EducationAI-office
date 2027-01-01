import { useState } from 'react';
import frogLandImg from '../../../Class7Science/assets/frog.webp';
import frogWaterImg from '../assets/frog-pond.webp';
import duckFootImg from '../assets/muscovy-foot.webp';
import pigeonImg from '../assets/pigeon.webp';
import beeImg from '../../../Class7Science/assets/bee-nectar.webp';
import butterflyImg from '../assets/butterfly-photo.webp';
import parkPathImg from '../assets/park-path.webp';
import pondImg from '../assets/pond-lotus.webp';
import { useTick, useTween } from './labHooks';
import { Cutout, LabShell, Photo, Pill, Scene } from './LabUI';

export function InterdependenceSim() {
  const t = useTick(true);
  const [mode, setMode] = useState('frog');
  const [habitat, setHabitat] = useState('land');
  const [feet, setFeet] = useState('duck');
  const [link, setLink] = useState(false);
  const [seenLand, setSeenLand] = useState(true);
  const [seenWater, setSeenWater] = useState(false);
  const swim = useTween(habitat === 'water' ? 1 : 0, 700);
  const ripple = (t * 40) % 100;

  function showHabitat(next) {
    setHabitat(next);
    if (next === 'land') setSeenLand(true);
    if (next === 'water') setSeenWater(true);
  }

  const done = seenLand && seenWater && link;

  return (
    <LabShell
      question="Why do some animals use more than one habitat, and how do plants and animals depend on each other?"
      note={
        mode === 'frog'
          ? habitat === 'land'
            ? 'On land a frog sits on moist ground or leaves and can hop with long hind legs.'
            : 'In water a frog swims with webbed hind feet and can stay near the surface.'
          : mode === 'feet'
            ? feet === 'duck'
              ? 'Webbed feet push more water, so a duck can paddle and swim.'
              : 'Pigeon feet have separate toes for walking and gripping the ground.'
            : link
              ? 'A flower gives nectar. The bee or butterfly carries pollen, so the plant can make seeds.'
              : 'Reveal the link: plants and animals depend on each other for food, shelter or pollination.'
      }
      status={done ? 'Frog shown in both habitats, and one interdependence link revealed.' : 'Show the frog in both habitats and reveal one interdependence link.'}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={mode === 'frog'} onClick={() => setMode('frog')}>Frog habitats</Pill>
        <Pill active={mode === 'feet'} onClick={() => setMode('feet')}>Duck and pigeon feet</Pill>
        <Pill active={mode === 'link'} onClick={() => setMode('link')}>Flower and visitor</Pill>
      </div>

      {mode === 'frog' ? (
        <>
          <div className="flex justify-center gap-1.5">
            <Pill active={habitat === 'land'} onClick={() => showHabitat('land')}>Land</Pill>
            <Pill active={habitat === 'water'} onClick={() => showHabitat('water')}>Water</Pill>
          </div>
          <Scene>
            <div className="relative h-[320px] overflow-hidden sm:h-[380px]">
              <Photo src={parkPathImg} alt="Land habitat" className="absolute inset-0 h-full w-full object-cover" style={{ opacity: 1 - swim }} />
              <Photo src={pondImg} alt="Water habitat" className="absolute inset-0 h-full w-full object-cover" style={{ opacity: swim }} />
              {habitat === 'water' ? (
                <Photo src={frogWaterImg} alt="Frog in water" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-end justify-center bg-black/10 pb-4">
                  <Cutout src={frogLandImg} alt="Frog on land" className="h-[240px] w-auto" />
                </div>
              )}
            </div>
          </Scene>
        </>
      ) : null}

      {mode === 'feet' ? (
        <>
          <div className="flex justify-center gap-1.5">
            <Pill active={feet === 'duck'} onClick={() => setFeet('duck')}>Duck foot</Pill>
            <Pill active={feet === 'pigeon'} onClick={() => setFeet('pigeon')}>Pigeon feet</Pill>
          </div>
          <Scene>
            <div className="relative h-[320px] overflow-hidden bg-slate-100 sm:h-[380px]">
              {feet === 'duck' ? (
                <>
                  <Photo src={duckFootImg} alt="Webbed duck foot" className="h-full w-full object-cover" />
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-sky-500/25"
                    style={{ height: `${28 + Math.sin(t * 2) * 4}%` }}
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold">Webbed foot for swimming</div>
                </>
              ) : (
                <>
                  <Photo src={pigeonImg} alt="Pigeon walking on separate toes" className="h-full w-full object-cover" />
                  <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold">Separate toes for walking</div>
                </>
              )}
            </div>
          </Scene>
        </>
      ) : null}

      {mode === 'link' ? (
        <>
          <Scene>
            <div className="relative h-[320px] overflow-hidden sm:h-[380px]">
              <Photo src={beeImg} alt="Bee collecting nectar from a flower" className="absolute inset-0 h-full w-full object-contain bg-white" />
              {link ? (
                <Photo
                  src={butterflyImg}
                  alt="Butterfly visiting flowers"
                  className="absolute bottom-3 right-3 h-28 w-40 rounded-xl object-cover shadow-lg"
                  style={{ transform: `translateY(${Math.sin(t * 2) * 4}px)` }}
                />
              ) : null}
              {link ? (
                <div
                  className="absolute left-[42%] top-[38%] h-3 w-3 rounded-full bg-amber-300"
                  style={{ transform: `translate(${Math.sin(t) * 18}px, ${Math.cos(t * 1.3) * 10}px)` }}
                />
              ) : null}
            </div>
          </Scene>
          <div className="flex justify-center">
            <Pill active={link} onClick={() => setLink(true)}>Reveal dependence link</Pill>
          </div>
        </>
      ) : null}

      {mode === 'frog' && habitat === 'water' ? (
        <div className="h-1 overflow-hidden rounded-full bg-sky-100">
          <div className="h-full bg-sky-400" style={{ width: `${ripple}%` }} />
        </div>
      ) : null}
    </LabShell>
  );
}
