import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { ActionBtn, Chip, HintCard, TabRow } from '../Chapter03/Ch03Art';
import {
  CLOSEST_CARDS,
  CLOSEST_TARGETS,
  COMPARE_ROUTES,
  NS_ROUTE,
  ROAD_TRIP,
  closestPairs,
  fmtIndian,
} from './ch04Configs';

const TABS = [
  { id: 'ns', label: 'North–South' },
  { id: 'trip', label: '4-Stop Road Trip' },
  { id: 'compare', label: 'Compare Bars' },
  { id: 'close', label: 'Closest Sum' },
];

function NsTab() {
  const [added, setAdded] = useState(false);
  const [oops, setOops] = useState('');
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className="flex flex-col gap-3 p-4">
          <p className="text-center text-sm font-bold">Srinagar → a stop → Kanniyakumari</p>
          <div className="flex h-10 overflow-hidden rounded-xl">
            <div className="flex items-center justify-center bg-teal-600 text-xs font-bold text-white" style={{ width: '50%' }}>{fmtIndian(NS_ROUTE.fromSrinagar)} km</div>
            <div className="flex items-center justify-center bg-amber-500 text-xs font-bold text-white" style={{ width: '50%' }}>{fmtIndian(NS_ROUTE.fromKanyakumari)} km</div>
          </div>
          <p className="text-center text-xs font-semibold text-slate-600">Schematic textbook route — not live GPS.</p>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => { setAdded(true); setOops(''); }}>Add the two legs</ActionBtn>
        <ActionBtn tone="white" onClick={() => setOops('Oops, Look! The map prints 1,885 km, but the written sentence uses 1,855 km so the total matches 3,717 km.')}>Use the map label 1,885</ActionBtn>
      </div>
      {added ? <Chip>{fmtIndian(NS_ROUTE.fromSrinagar)} + {fmtIndian(NS_ROUTE.fromKanyakumari)} = {fmtIndian(NS_ROUTE.total)} km</Chip> : null}
      <HintCard tone={oops ? 'amber' : 'slate'}>
        {oops || 'Textbook map label prints 1,885 km; we use the written value 1,855 km to match p. 47’s 3,717 km.'}
      </HintCard>
    </div>
  );
}

function TripTab() {
  const [leg, setLeg] = useState(0);
  const travelled = ROAD_TRIP.slice(0, leg).reduce((s, x) => s + x.km, 0);
  const stops = ['Delhi', 'Mumbai', 'Goa', 'Hyderabad', 'Puri'];
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className="flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between px-2">
            {stops.map((s, i) => (
              <div key={s} className={`rounded-full px-2 py-1 text-[11px] font-bold ${i <= leg ? 'bg-teal-700 text-white' : 'bg-slate-200 text-slate-600'}`}>{s}</div>
            ))}
          </div>
          <div className="h-4 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full bg-orange-500" style={{ width: `${(travelled / 3915) * 100}%` }} />
          </div>
          <p className="text-center text-xs font-bold text-slate-500">Schematic textbook route — not live GPS.</p>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn disabled={leg >= 4} onClick={() => setLeg((n) => n + 1)}>Next Stop</ActionBtn>
        <ActionBtn tone="white" onClick={() => setLeg(0)}>Replay</ActionBtn>
      </div>
      <Chip>Odometer: {fmtIndian(travelled)} km</Chip>
      {leg > 0 ? <HintCard>Just finished {ROAD_TRIP[leg - 1].from} → {ROAD_TRIP[leg - 1].to} ({fmtIndian(ROAD_TRIP[leg - 1].km)} km). Do not add old totals twice.</HintCard> : <HintCard>Tap Next Stop to roll Delhi → Mumbai → Goa → Hyderabad → Puri.</HintCard>}
    </div>
  );
}

function CompareTab() {
  const [pid, setPid] = useState('talon');
  const [shown, setShown] = useState(false);
  const route = COMPARE_ROUTES.find((r) => r.id === pid) || COMPARE_ROUTES[0];
  const max = route.long;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {COMPARE_ROUTES.map((r) => (
          <ActionBtn key={r.id} tone={pid === r.id ? 'teal' : 'white'} onClick={() => { setPid(r.id); setShown(false); }}>{fmtIndian(r.long)} vs {fmtIndian(r.short)}</ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="flex flex-col gap-3 p-4">
          <div>
            <p className="text-xs font-bold">{route.longName}</p>
            <div className="h-8 rounded bg-teal-600" style={{ width: '100%' }} />
          </div>
          <div>
            <p className="text-xs font-bold">{route.shortName}</p>
            <div className="flex h-8">
              <div className="rounded-l bg-amber-500" style={{ width: `${(route.short / max) * 100}%` }} />
              {shown ? <div className="rounded-r bg-rose-400" style={{ width: `${(route.diff / max) * 100}%` }} /> : null}
            </div>
          </div>
        </div>
      </Scene>
      <ActionBtn onClick={() => setShown(true)}>Compare</ActionBtn>
      {shown ? <Chip>Overhang = {fmtIndian(route.long)} − {fmtIndian(route.short)} = {fmtIndian(route.diff)} km</Chip> : null}
      <HintCard>Both bars start at 0 on the same scale. The leftover stripe is the difference.</HintCard>
    </div>
  );
}

function CloseTab() {
  const [target, setTarget] = useState(10000);
  const [picked, setPicked] = useState([]);
  const [oops, setOops] = useState('');
  const best = closestPairs(target)[0];
  const sum = picked.length === 2 ? picked[0] + picked[1] : null;
  const gap = sum == null ? null : Math.abs(sum - target);

  function tap(card) {
    setOops('');
    setPicked((prev) => {
      if (prev.includes(card)) return prev.filter((c) => c !== card);
      if (prev.length >= 2) return [card];
      return [...prev, card];
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {CLOSEST_TARGETS.map((t) => (
          <ActionBtn key={t} tone={target === t ? 'teal' : 'white'} onClick={() => { setTarget(t); setPicked([]); setOops(''); }}>
            Target {fmtIndian(t)}
          </ActionBtn>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {CLOSEST_CARDS.map((c) => (
          <ActionBtn key={c} tone={picked.includes(c) ? 'amber' : 'white'} onClick={() => tap(c)}>{fmtIndian(c)}</ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="p-4 text-center">
          <p className="text-sm font-bold">Pick any two cards. Closest means smallest gap, even if the sum is a little over.</p>
          {sum != null ? <p className="mt-2 font-mono text-2xl font-black">{fmtIndian(sum)} · gap {fmtIndian(gap)}</p> : null}
        </div>
      </Scene>
      <ActionBtn tone="white" onClick={() => setOops('Oops, Look! Going 45 past 10,000 is closer than stopping 1,060 short. Closest is about the gap, not “must stay under”.')}>Must the sum stay under the target?</ActionBtn>
      {gap != null && gap === best.gap ? <Chip>Closest pair for {fmtIndian(target)}</Chip> : null}
      <HintCard tone={oops ? 'rose' : 'slate'}>
        {oops || (gap != null && gap === best.gap
          ? `Yes — that pair is closest. Gap ${fmtIndian(gap)}.`
          : 'Pick two cards and compare the gap. Closest can sit a little over the target.')}
      </HintCard>
    </div>
  );
}

export default function S04RoadTripSim() {
  const [tab, setTab] = useState('trip');
  const question = useMemo(() => {
    if (tab === 'ns') return 'How long was the 2019 North–South Corridor if one stop was 1,855 km from Srinagar and 1,862 km from Kanniyakumari?';
    if (tab === 'compare') return 'If two route bars start at 0, what does the leftover stripe show?';
    if (tab === 'close') return 'Which two textbook cards make a sum closest to the target?';
    return 'What is the odometer after Delhi → Mumbai → Goa → Hyderabad → Puri?';
  }, [tab]);

  return (
    <LabShell question={question} note="Add legs end-to-end. Compare routes side-by-side. Closest means the smallest gap on either side of the target.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'ns' ? <NsTab /> : null}
      {tab === 'trip' ? <TripTab /> : null}
      {tab === 'compare' ? <CompareTab /> : null}
      {tab === 'close' ? <CloseTab /> : null}
    </LabShell>
  );
}
