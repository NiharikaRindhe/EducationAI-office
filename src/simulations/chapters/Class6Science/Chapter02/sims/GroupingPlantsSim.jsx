import { useState } from 'react';
import plantHealthyImg from '../../../Class7Science/assets/plant-healthy.webp';
import hydrangeaImg from '../../../Class7Science/assets/hydrangea.webp';
import banyanImg from '../assets/banyan.webp';
import moneyPlantImg from '../assets/money-plant.webp';
import pumpkinImg from '../assets/pumpkin-vine.webp';
import { LabShell, Photo, Pill, Scene } from './LabUI';

const PLANTS = [
  {
    id: 'herb',
    name: 'Potted herb',
    group: 'Herb',
    img: plantHealthyImg,
    inspect: 'Soft green stem, short height, easy to bend. Textbook herbs include tomato and wheat as cases.',
  },
  {
    id: 'shrub',
    name: 'Hydrangea bush',
    group: 'Shrub',
    img: hydrangeaImg,
    inspect: 'Hard stems branch near the ground. The plant is bushy and shorter than a tree.',
  },
  {
    id: 'tree',
    name: 'Banyan',
    group: 'Tree',
    img: banyanImg,
    inspect: 'A hard thick trunk rises well above the ground before the crown spreads.',
  },
  {
    id: 'climber',
    name: 'Money plant',
    group: 'Climber',
    img: moneyPlantImg,
    inspect: 'The stem is weak and needs a support to climb upward.',
  },
  {
    id: 'creeper',
    name: 'Pumpkin vine',
    group: 'Creeper',
    img: pumpkinImg,
    inspect: 'The weak stem spreads along the ground instead of standing upright.',
  },
];

const GROUPS = ['Herb', 'Shrub', 'Tree', 'Climber', 'Creeper'];

export function GroupingPlantsSim() {
  const [plantId, setPlantId] = useState('herb');
  const [inspected, setInspected] = useState({});
  const [placed, setPlaced] = useState({});
  const [compareId, setCompareId] = useState(null);
  const plant = PLANTS.find((p) => p.id === plantId);
  const compare = PLANTS.find((p) => p.id === compareId);
  const correct = PLANTS.filter((p) => placed[p.id] === p.group).length;

  function inspect() {
    setInspected((prev) => ({ ...prev, [plant.id]: true }));
  }

  function place(group) {
    if (!inspected[plant.id]) return;
    setPlaced((prev) => ({ ...prev, [plant.id]: group }));
  }

  return (
    <LabShell
      question="How can stem and habit help us group plants?"
      note={
        inspected[plant.id]
          ? plant.inspect
          : 'Inspect the stem and height first. Then place the plant in a group.'
      }
      status={correct === 5 ? 'All five example plants are grouped correctly.' : `${correct}/5 plants grouped correctly.`}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {PLANTS.map((p) => (
          <Pill key={p.id} active={plantId === p.id} onClick={() => setPlantId(p.id)}>
            {p.name}
          </Pill>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <Scene className="rounded-xl">
          <Photo src={plant.img} alt={plant.name} className="h-[280px] w-full rounded-xl object-cover sm:h-[320px]" />
          <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-800">
            {plant.name}
          </div>
        </Scene>
        <Scene className="rounded-xl">
          {compare ? (
            <>
              <Photo src={compare.img} alt={compare.name} className="h-[280px] w-full rounded-xl object-cover sm:h-[320px]" />
              <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-800">
                Compare: {compare.name}
              </div>
            </>
          ) : (
            <div className="flex h-[280px] items-center justify-center rounded-xl bg-slate-100/70 px-6 text-center text-sm text-slate-500 sm:h-[320px]">
              Choose a second plant to compare stem and habit.
            </div>
          )}
        </Scene>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        <Pill active={false} onClick={inspect}>
          Inspect stem and height
        </Pill>
        <Pill active={Boolean(compareId)} onClick={() => setCompareId(compareId ? null : PLANTS.find((p) => p.id !== plantId)?.id)}>
          Compare two plants
        </Pill>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5">
        {GROUPS.map((g) => (
          <Pill key={g} active={placed[plant.id] === g} onClick={() => place(g)} disabled={!inspected[plant.id]}>
            {g}
          </Pill>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {GROUPS.map((g) => (
          <div key={g} className="rounded-xl bg-slate-100/75 px-2.5 py-2">
            <p className="text-[11px] font-bold text-teal-800">{g}</p>
            <p className="text-[11px] text-slate-600">
              {PLANTS.filter((p) => placed[p.id] === g).map((p) => p.name).join(', ') || '—'}
            </p>
          </div>
        ))}
      </div>
    </LabShell>
  );
}
