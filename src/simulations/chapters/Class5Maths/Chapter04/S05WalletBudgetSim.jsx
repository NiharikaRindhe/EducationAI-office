import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { ActionBtn, Chip, HintCard, TabRow } from '../Chapter03/Ch03Art';
import {
  CERT_DISTRICTS,
  CRICKET,
  FACTORY,
  FARM,
  MARY_EVENTS,
  SCHOOL_BUDGET,
  SCHOOL_ITEMS,
  TRUCK,
  fmtIndian,
  roundThousand,
} from './ch04Configs';

const TABS = [
  { id: 'mary', label: 'Mary' },
  { id: 'school', label: 'School' },
  { id: 'truck', label: 'Truck' },
  { id: 'cert', label: 'Certificates' },
  { id: 'farm', label: 'Farm' },
  { id: 'factory', label: 'Factory' },
  { id: 'cricket', label: 'Cricket' },
];

function Bar({ value, max, color = '#0f766e' }) {
  return (
    <div className="h-5 overflow-hidden rounded-full bg-slate-200">
      <div className="h-full" style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%`, background: color }} />
    </div>
  );
}

function MaryTab() {
  const [step, setStep] = useState(0);
  const balance = MARY_EVENTS.slice(0, step + 1).reduce((s, e, i) => (i === 0 ? e.delta : s + e.delta), 0);
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className="flex flex-col gap-2 p-4">
          {MARY_EVENTS.map((e, i) => (
            <div key={e.label} className={`rounded-lg px-3 py-2 text-sm font-semibold ${i <= step ? 'bg-teal-50 text-teal-900' : 'bg-slate-100 text-slate-400'}`}>
              {e.label}: {e.kind === 'start' ? `₹${fmtIndian(e.delta)}` : `${e.delta > 0 ? '+' : '−'} ₹${fmtIndian(Math.abs(e.delta))}`}
            </div>
          ))}
          <Bar value={balance} max={15000} />
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn disabled={step >= MARY_EVENTS.length - 1} onClick={() => setStep((s) => s + 1)}>Next Event</ActionBtn>
        <ActionBtn tone="white" onClick={() => setStep(0)}>Replay</ActionBtn>
      </div>
      <Chip>Wallet: ₹{fmtIndian(balance)}</Chip>
      <HintCard>A gift adds money. Spending takes money away. Mary finishes with ₹10,245.</HintCard>
    </div>
  );
}

function SchoolTab() {
  const [mode, setMode] = useState('exact');
  const spent = SCHOOL_ITEMS.reduce((s, it) => s + (mode === 'exact' ? it.exact : roundThousand(it.exact)), 0);
  const left = SCHOOL_BUDGET - spent;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn tone={mode === 'estimate' ? 'amber' : 'white'} onClick={() => setMode('estimate')}>Estimate</ActionBtn>
        <ActionBtn tone={mode === 'exact' ? 'teal' : 'white'} onClick={() => setMode('exact')}>Exact</ActionBtn>
      </div>
      <Scene>
        <div className="flex flex-col gap-2 p-4">
          {SCHOOL_ITEMS.map((it) => (
            <div key={it.id} className="flex justify-between text-sm font-semibold">
              <span>{it.name}</span>
              <span>₹{fmtIndian(mode === 'exact' ? it.exact : roundThousand(it.exact))}</span>
            </div>
          ))}
          <Bar value={spent} max={SCHOOL_BUDGET} color={mode === 'exact' ? '#0f766e' : '#d97706'} />
        </div>
      </Scene>
      <Chip>Raised ₹{fmtIndian(SCHOOL_BUDGET)}</Chip>
      <Chip>{mode === 'estimate' ? 'Estimate' : 'Exact'} spent ₹{fmtIndian(spent)} · left ₹{fmtIndian(left)}</Chip>
      <HintCard>Estimate uses nearest thousand. Exact bill is ₹68,878 spent and ₹1,622 left. An estimate is a check, not the final bill.</HintCard>
    </div>
  );
}

function TruckTab() {
  const [loaded, setLoaded] = useState({ cement: false, steel: false });
  const [oops, setOops] = useState('');
  const weight = (loaded.cement ? TRUCK.cement : 0) + (loaded.steel ? TRUCK.steel : 0);
  function load(key) {
    if (loaded[key]) {
      setOops('Already loaded — no double loading!');
      return;
    }
    setOops('');
    setLoaded((p) => ({ ...p, [key]: true }));
  }
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className="p-4">
          <p className="mb-2 text-center text-sm font-bold">Capacity {fmtIndian(TRUCK.capacity)} kg</p>
          <Bar value={weight} max={TRUCK.capacity} color="#0369a1" />
          <p className="mt-2 text-center text-xs font-bold">Loaded {fmtIndian(weight)} kg · empty {fmtIndian(TRUCK.capacity - weight)} kg</p>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => load('cement')}>Load cement 3,675 kg</ActionBtn>
        <ActionBtn onClick={() => load('steel')}>Load steel 2,850 kg</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setLoaded({ cement: false, steel: false }); setOops(''); }}>Replay</ActionBtn>
      </div>
      <HintCard tone={oops ? 'rose' : 'slate'}>{oops || '3,675 + 2,850 = 6,525 kg. The truck can still take 1,725 kg.'}</HintCard>
    </div>
  );
}

function CertTab() {
  const [id, setId] = useState('jaunpur');
  const [oops, setOops] = useState('');
  const d = CERT_DISTRICTS.find((x) => x.id === id) || CERT_DISTRICTS[0];
  const diff = d.printed - d.attended;
  const kind = diff > 0 ? 'excess (+)' : 'shortage (−)';
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {CERT_DISTRICTS.map((x) => (
          <ActionBtn key={x.id} tone={id === x.id ? 'teal' : 'white'} onClick={() => { setId(x.id); setOops(''); }}>{x.name}</ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="grid gap-3 p-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-bold">Printed {fmtIndian(d.printed)}</p>
            <Bar value={d.printed} max={22000} />
          </div>
          <div>
            <p className="text-xs font-bold">Attended {fmtIndian(d.attended)}</p>
            <Bar value={d.attended} max={22000} color="#d97706" />
          </div>
        </div>
      </Scene>
      <Chip>{kind} {fmtIndian(Math.abs(diff))} certificates</Chip>
      <ActionBtn tone="white" onClick={() => setOops(d.id === 'jaunpur' ? 'Oops, Look! Jaunpur ran short by 222 certificates, so attended is bigger than printed.' : 'Compare printed with attended. Extra printed is excess. Extra students is shortage.')}>Check the words</ActionBtn>
      <HintCard tone={oops ? 'rose' : 'slate'}>{oops || `${d.name}: ${kind} ${fmtIndian(Math.abs(diff))}.`}</HintCard>
    </div>
  );
}

function FarmTab() {
  const [bought, setBought] = useState([]);
  const [oops, setOops] = useState('');
  const spent = FARM.items.filter((it) => bought.includes(it.id)).reduce((s, it) => s + it.cost, 0);
  function buy(id) {
    if (bought.includes(id)) {
      setOops('Already paid for that item — no double charging!');
      return;
    }
    setOops('');
    setBought((b) => [...b, id]);
  }
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className="p-4">
          <p className="text-center text-sm font-bold">Saved ₹{fmtIndian(FARM.saved)}</p>
          <Bar value={FARM.saved - spent} max={FARM.saved} />
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        {FARM.items.map((it) => (
          <ActionBtn key={it.id} onClick={() => buy(it.id)}>{it.name} ₹{fmtIndian(it.cost)}</ActionBtn>
        ))}
        <ActionBtn tone="white" onClick={() => { setBought([]); setOops(''); }}>Replay</ActionBtn>
      </div>
      <Chip>Left: ₹{fmtIndian(FARM.saved - spent)}</Chip>
      <HintCard tone={oops ? 'rose' : 'slate'}>{oops || 'After cow, goat, and milking machine, ₹29,502 remains.'}</HintCard>
    </div>
  );
}

function FactoryTab() {
  const left = FACTORY.ordered - FACTORY.produced;
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className="p-4">
          <p className="text-center text-sm font-bold">Order {fmtIndian(FACTORY.ordered)} · produced {fmtIndian(FACTORY.produced)}</p>
          <Bar value={FACTORY.produced} max={FACTORY.ordered} />
        </div>
      </Scene>
      <Chip>{fmtIndian(left)} items still needed</Chip>
      <HintCard>85,300 − 54,000 = 31,300 nuts and bolts still to make.</HintCard>
    </div>
  );
}

function CricketTab() {
  const [mode, setMode] = useState('add');
  const sachin = CRICKET.kohli + CRICKET.lessThanSachin;
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className="p-4 text-center">
          <p className="text-sm font-bold">Textbook example, not live stats.</p>
          <p className="mt-2 font-mono text-xl font-black">
            {mode === 'add' ? `${fmtIndian(CRICKET.kohli)} + ${fmtIndian(CRICKET.lessThanSachin)} = ${fmtIndian(sachin)}` : `${fmtIndian(CRICKET.kohli)} − ${fmtIndian(CRICKET.lessThanSachin)} = ${fmtIndian(CRICKET.kohli - CRICKET.lessThanSachin)}`}
          </p>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => setMode('add')}>Kohli has 6,758 less, so add</ActionBtn>
        <ActionBtn tone="white" onClick={() => setMode('sub')}>Subtract by habit</ActionBtn>
      </div>
      <HintCard tone={mode === 'sub' ? 'rose' : 'teal'}>
        {mode === 'sub'
          ? 'Oops, Look! “Less than Sachin” means Sachin has more runs. Add 6,758.'
          : `Sachin Tendulkar scored ${fmtIndian(sachin)} runs in this textbook example.`}
      </HintCard>
    </div>
  );
}

export default function S05WalletBudgetSim() {
  const [tab, setTab] = useState('mary');
  const question = useMemo(() => {
    const map = {
      mary: 'How does Mary’s wallet change after each spend and the gift?',
      school: 'Does the school estimate fit, and what is the exact leftover?',
      truck: 'After cement and steel, how much more can the truck carry?',
      cert: 'Did each district print extra certificates, or run short?',
      farm: 'After the cow, goat, and machine, how much money is left?',
      factory: 'How many more items must the factory make to fill 85,300?',
      cricket: 'If Kohli has 6,758 runs less than Sachin, do we add or subtract?',
    };
    return map[tab];
  }, [tab]);

  return (
    <LabShell question={question} note="Every story is the same bar: start, in, out, and left. Keep the units on the numbers.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'mary' ? <MaryTab /> : null}
      {tab === 'school' ? <SchoolTab /> : null}
      {tab === 'truck' ? <TruckTab /> : null}
      {tab === 'cert' ? <CertTab /> : null}
      {tab === 'farm' ? <FarmTab /> : null}
      {tab === 'factory' ? <FactoryTab /> : null}
      {tab === 'cricket' ? <CricketTab /> : null}
    </LabShell>
  );
}
