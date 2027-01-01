import { useState } from 'react';
import taprootImg from '../assets/taproot.webp';
import fibrousImg from '../assets/switchgrass-roots.webp';
import reticulateImg from '../../../Class7Science/assets/green-leaf.webp';
import parallelImg from '../assets/corn-leaf.webp';
import chickpeaImg from '../assets/chana-dal.webp';
import maizeImg from '../assets/maize-kernel.webp';
import { useTween } from './labHooks';
import { LabShell, Photo, Pill, Scene } from './LabUI';

const PLANTS = {
  dicot: {
    name: 'Mustard / chickpea',
    kind: 'Dicot',
    rootImg: taprootImg,
    rootAlt: 'Mustard-family plant pulled up to show a taproot',
    rootNote: 'One main taproot grows down, with thinner side roots.',
    leafImg: reticulateImg,
    leafNote: 'Reticulate venation: veins form a branching network.',
    seedImg: chickpeaImg,
    seedNote: 'A soaked chickpea splits into two cotyledons.',
  },
  monocot: {
    name: 'Grass / maize',
    kind: 'Monocot',
    rootImg: fibrousImg,
    rootAlt: 'Grass fibrous root system',
    rootNote: 'Many similar fibrous roots arise together. No single main root.',
    leafImg: parallelImg,
    leafNote: 'Parallel venation: veins run side by side along the leaf.',
    seedImg: maizeImg,
    seedNote: 'A maize grain has one cotyledon.',
  },
};

export function RootsLeavesSeedsSim() {
  const [plantId, setPlantId] = useState('dicot');
  const [view, setView] = useState('root');
  const [revealed, setRevealed] = useState({ dicot: {}, monocot: {} });
  const plant = PLANTS[plantId];
  const open = Boolean(revealed[plantId][view]);
  const lift = useTween(open && view === 'root' ? 1 : 0, 800);
  const split = useTween(open && view === 'seed' ? 1 : 0, 800);
  const matched =
    revealed.dicot.root && revealed.dicot.leaf && revealed.dicot.seed &&
    revealed.monocot.root && revealed.monocot.leaf && revealed.monocot.seed;

  function reveal() {
    setRevealed((prev) => ({ ...prev, [plantId]: { ...prev[plantId], [view]: true } }));
  }

  const img = view === 'root' ? plant.rootImg : view === 'leaf' ? plant.leafImg : plant.seedImg;
  const note = !open
    ? 'Choose a plant, then reveal the root, leaf or seed. Observe the structure before naming the type.'
    : view === 'root'
      ? plant.rootNote
      : view === 'leaf'
        ? plant.leafNote
        : plant.seedNote;

  return (
    <LabShell
      question="How do roots, venation and seeds differ among plants?"
      note={note}
      status={matched ? 'Dicot and monocot are matched across root, leaf and seed.' : 'Match one dicot and one monocot across root, leaf and seed.'}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={plantId === 'dicot'} onClick={() => { setPlantId('dicot'); setView('root'); }}>
          Mustard / chickpea
        </Pill>
        <Pill active={plantId === 'monocot'} onClick={() => { setPlantId('monocot'); setView('root'); }}>
          Grass / maize
        </Pill>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        {['root', 'leaf', 'seed'].map((v) => (
          <Pill key={v} active={view === v} onClick={() => setView(v)}>
            {v === 'root' ? 'Root' : v === 'leaf' ? 'Leaf' : 'Seed'}
          </Pill>
        ))}
      </div>

      <Scene>
        <div className="relative h-[320px] overflow-hidden bg-stone-100 sm:h-[380px]">
          {view === 'root' ? (
            <div className="absolute inset-0">
              <div className="absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-sky-200 to-emerald-100" />
              <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-b from-amber-800 to-amber-950" />
              <Photo
                src={img}
                alt={plant.rootAlt}
                className="absolute left-1/2 h-[78%] w-auto max-w-[86%] -translate-x-1/2 object-contain"
                style={{ top: `${18 - lift * 16}%`, transition: 'top 80ms linear' }}
              />
            </div>
          ) : view === 'leaf' ? (
            <Photo src={img} alt={`${plant.name} leaf`} className="h-full w-full object-contain bg-white p-4" />
          ) : (
            <div className="relative h-full">
              <Photo src={img} alt={`${plant.name} seed`} className="h-full w-full object-cover" />
              {plantId === 'dicot' ? (
                <div
                  className="absolute inset-y-8 left-1/2 w-[2px] bg-amber-100/80"
                  style={{ transform: `translateX(-50%) scaleY(${split})`, opacity: split }}
                />
              ) : null}
              <div
                className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-2 py-1 text-xs font-bold text-slate-800"
                style={{ opacity: 0.4 + split * 0.6 }}
              >
                {plantId === 'dicot' ? 'Two cotyledons' : 'One cotyledon'}
              </div>
            </div>
          )}
          <div className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-800">
            {plant.kind} · {plant.name}
          </div>
        </div>
      </Scene>

      <div className="flex justify-center">
        <Pill active={open} onClick={reveal}>
          {view === 'root' ? 'Pull up and reveal root' : view === 'leaf' ? 'Reveal leaf venation' : 'Open soaked seed'}
        </Pill>
      </div>
    </LabShell>
  );
}
