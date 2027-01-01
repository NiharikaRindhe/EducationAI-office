import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { COMPASS_8, compassAfter, fmtTurn } from './ch03Configs';
import {
  ActionBtn,
  Chip,
  HintCard,
  Pin,
  Ray,
  SweepWedge,
  TabRow,
} from './Ch03Art';
import { polarUpCW, useAnimatedNumber } from './ch03Geom';

const TABS = [
  { id: 'clock', label: 'Clock' },
  { id: 'lids', label: 'Lids & CW/ACW' },
  { id: 'compass', label: 'Compass' },
  { id: 'shops', label: "Padma's Shops" },
];

const MINUTES = [5, 10, 15, 20, 30, 45, 60];

function ClockMode() {
  const [startMin, setStartMin] = useState(0);
  const [mins, setMins] = useState(15);
  const shown = useAnimatedNumber(mins, 640);
  const startTurns = startMin / 60;
  const sweep = shown / 60;
  const hand = polarUpCW(230, 176, 100, startTurns + sweep);

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Clock minute-hand turn">
          <rect width="640" height="340" fill="#ecfeff" />
          <circle cx="230" cy="176" r="124" fill="#fff" stroke="#0f766e" strokeWidth="8" />
          {Array.from({ length: 12 }, (_, i) => {
            const p = polarUpCW(230, 176, 104, i / 12);
            const n = i === 0 ? 12 : i;
            return (
              <text key={i} x={p.x} y={p.y + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill="#134e4a">{n}</text>
            );
          })}
          <SweepWedge cx={230} cy={176} r={92} startTurns={0.25 - startTurns} sweepTurns={-sweep} fill="#f59e0b" opacity={0.35} />
          <line x1="230" y1="176" x2={hand.x} y2={hand.y} stroke="#be123c" strokeWidth="5" strokeLinecap="round" />
          <Pin cx={230} cy={176} fill="#be123c" />
          <text x="480" y="110" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f766e">Minute hand</text>
          <text x="480" y="150" textAnchor="middle" fontSize="28" fontWeight="900" fill="#be123c">{mins} min</text>
          <text x="480" y="182" textAnchor="middle" fontSize="16" fontWeight="800" fill="#b45309">{fmtTurn(mins, 60)} turn</text>
          <text x="480" y="214" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">60 min = 1 full turn</text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {MINUTES.map((m) => (
          <ActionBtn key={m} tone={mins === m ? 'teal' : 'white'} onClick={() => setMins(m)}>{m} min</ActionBtn>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone={startMin === 0 ? 'amber' : 'white'} onClick={() => setStartMin(0)}>Start at 12</ActionBtn>
        <ActionBtn tone={startMin === 10 ? 'amber' : 'white'} onClick={() => setStartMin(10)}>Start at 2</ActionBtn>
      </div>
      <HintCard>
        5 min = 1/12, 10 min = 1/6, 15 min = 1/4, 20 min = 4/12 = 1/3, 30 min = 1/2, 45 min = 3/4. The painted slice starts wherever the hand began.
      </HintCard>
    </div>
  );
}

function LidsMode() {
  const [dir, setDir] = useState('ACW');
  const [spun, setSpun] = useState(false);
  const [item, setItem] = useState('lid');
  const sweep = spun ? (dir === 'CW' ? -0.25 : 0.25) : 0;
  const shown = useAnimatedNumber(sweep, 520);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone={item === 'lid' ? 'teal' : 'white'} onClick={() => { setItem('lid'); setSpun(false); }}>Jar lid</ActionBtn>
        <ActionBtn tone={item === 'nut' ? 'teal' : 'white'} onClick={() => { setItem('nut'); setSpun(false); }}>Nut</ActionBtn>
        <ActionBtn tone={item === 'tap' ? 'teal' : 'white'} onClick={() => { setItem('tap'); setSpun(false); }}>Rotary tap</ActionBtn>
      </div>
      <Scene>
        <svg viewBox="0 0 640 320" className="h-auto w-full" role="img" aria-label="Top view of a lid, nut, or tap">
          <rect width="640" height="320" fill="#f8fafc" />
          <text x="320" y="32" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">Seen from straight overhead</text>
          <circle cx="230" cy="170" r="78" fill="#e2e8f0" stroke="#475569" strokeWidth="6" />
          <circle cx="230" cy="170" r="54" fill="#fff" stroke="#94a3b8" strokeWidth="3" />
          <SweepWedge cx={230} cy={170} r={70} startTurns={0.25} sweepTurns={shown} fill="#38bdf8" opacity={0.4} />
          <Ray cx={230} cy={170} turns={0.25 + shown} length={70} color="#0369a1" width={5} />
          <Pin cx={230} cy={170} />
          <text x="230" y="270" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
            {item === 'lid' ? 'Pickle-jar lid' : item === 'nut' ? 'Hex nut' : 'Rotary tap'}
          </text>
          <g transform="translate(470 160)">
            <circle cx="0" cy="0" r="54" fill="#fff" stroke="#cbd5e1" />
            <text x="0" y="-8" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">Clockwise</text>
            <text x="0" y="12" textAnchor="middle" fontSize="12" fontWeight="800" fill="#be123c">like clock hands</text>
            <text x="0" y="78" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">Anti-clockwise</text>
            <text x="0" y="96" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">the opposite way</text>
          </g>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone={dir === 'CW' ? 'amber' : 'white'} onClick={() => { setDir('CW'); setSpun(false); }}>Clockwise</ActionBtn>
        <ActionBtn tone={dir === 'ACW' ? 'amber' : 'white'} onClick={() => { setDir('ACW'); setSpun(false); }}>Anti-clockwise</ActionBtn>
        <ActionBtn onClick={() => setSpun(true)}>Spin!</ActionBtn>
      </div>
      <HintCard>
        A standard right-hand jar lid loosens anti-clockwise from above. Real taps can vary, so this picture is a top-view model.
        {item === 'lid' && dir === 'ACW' && spun ? ' The lid is turning the opening way.' : ''}
      </HintCard>
    </div>
  );
}

function CompassMode() {
  const [facing, setFacing] = useState('N');
  const [accEighths, setAccEighths] = useState(0);
  const [log, setLog] = useState('Stand facing North.');
  const shown = useAnimatedNumber(accEighths, 480);
  const idx = COMPASS_8.indexOf(facing);

  function turn(eighths, dir) {
    const signed = dir === 'CW' ? eighths : -eighths;
    setAccEighths((v) => v + signed);
    setFacing((f) => compassAfter(f, signed));
    const rights = eighths / 2;
    setLog(`${dir} ${eighths === 1 ? 'half right angle (1/8)' : `${rights} right angle(s)`}`);
  }

  function runFiveCW() {
    setFacing('E');
    setAccEighths(10);
    setLog('5 CW right angles from N = 5/4 turn, still facing E');
  }

  function runTrail() {
    setFacing('S');
    setAccEighths(8);
    setLog('From S: 3 CW right → E, then 2 half-right CW → S');
  }

  const needle = polarUpCW(230, 176, 88, idx / 8);

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Eight-point compass rose">
          <rect width="640" height="340" fill="#f0fdf4" />
          <circle cx="230" cy="176" r="118" fill="#fff" stroke="#166534" strokeWidth="4" />
          {COMPASS_8.map((d, i) => {
            const p = polarUpCW(230, 176, 100, i / 8);
            return (
              <text key={d} x={p.x} y={p.y + 4} textAnchor="middle" fontSize={d.length === 1 ? 14 : 11} fontWeight="900" fill={d === facing ? '#be123c' : '#166534'}>
                {d}
              </text>
            );
          })}
          <line x1="230" y1="176" x2={needle.x} y2={needle.y} stroke="#be123c" strokeWidth="5" strokeLinecap="round" />
          <Pin cx={230} cy={176} />
          <text x="480" y="100" textAnchor="middle" fontSize="13" fontWeight="800" fill="#166534">Final facing</text>
          <text x="480" y="138" textAnchor="middle" fontSize="32" fontWeight="900" fill="#be123c">{facing}</text>
          <text x="480" y="176" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f766e">Total turn {fmtTurn(Math.abs(Math.round(shown)), 8)}</text>
          <text x="480" y="204" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">{accEighths >= 0 ? 'clockwise so far' : 'anti-clockwise so far'}</text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn onClick={() => turn(2, 'CW')}>Right CW</ActionBtn>
        <ActionBtn onClick={() => turn(2, 'ACW')}>Right ACW</ActionBtn>
        <ActionBtn tone="white" onClick={() => turn(1, 'CW')}>Half-right CW</ActionBtn>
        <ActionBtn tone="amber" onClick={runFiveCW}>5 CW from N</ActionBtn>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone="white" onClick={runTrail}>Diagonal trail</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setFacing('N'); setAccEighths(0); setLog('Stand facing North.'); }}>Reset compass</ActionBtn>
      </div>
      <HintCard>{log}. Facing can repeat even when the total spin is more than one full turn.</HintCard>
    </div>
  );
}

const SHOPS = [
  { id: 'toy', name: 'Toy shop', dir: 'N' },
  { id: 'book', name: 'Book shop', dir: 'E' },
  { id: 'sweet', name: 'Sweet shop', dir: 'S' },
  { id: 'fruit', name: 'Fruit shop', dir: 'W' },
];

function ShopsMode() {
  const [face, setFace] = useState('N');
  const [path, setPath] = useState('Padma faces the toy shop.');
  const [trap, setTrap] = useState(false);

  const shop = SHOPS.find((s) => s.dir === face);

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Padma town square with four shops">
          <rect width="640" height="340" fill="#fff7ed" />
          <rect x="250" y="40" width="140" height="50" rx="10" fill="#fda4af" />
          <text x="320" y="70" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9f1239">Toy shop</text>
          <rect x="470" y="145" width="130" height="50" rx="10" fill="#93c5fd" />
          <text x="535" y="175" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">Book shop</text>
          <rect x="250" y="250" width="140" height="50" rx="10" fill="#fcd34d" />
          <text x="320" y="280" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">Sweet shop</text>
          <rect x="40" y="145" width="130" height="50" rx="10" fill="#86efac" />
          <text x="105" y="175" textAnchor="middle" fontSize="13" fontWeight="800" fill="#14532d">Fruit shop</text>
          <circle cx="320" cy="170" r="46" fill="#fff" stroke="#fb923c" strokeWidth="3" />
          <text x="320" y="166" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9a3412">Padma</text>
          <text x="320" y="184" textAnchor="middle" fontSize="12" fontWeight="800" fill="#be123c">{shop ? shop.name : face}</text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn onClick={() => { setFace('N'); turnFromN(0.5, 'CW', setFace, setPath); }}>1/2 CW</ActionBtn>
        <ActionBtn onClick={() => { setFace('N'); turnFromN(0.5, 'ACW', setFace, setPath); }}>1/2 ACW</ActionBtn>
        <ActionBtn tone="amber" onClick={() => { setFace('N'); turnFromN(0.25, 'CW', setFace, setPath); setTrap(true); }}>1/4 CW</ActionBtn>
        <ActionBtn tone="amber" onClick={() => { setFace('N'); turnFromN(0.75, 'ACW', setFace, setPath); setTrap(true); }}>3/4 ACW</ActionBtn>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone="white" onClick={() => { setFace('N'); setPath('Padma faces the toy shop.'); setTrap(false); }}>Face toy shop</ActionBtn>
        <Chip>{path}</Chip>
      </div>
      {trap ? (
        <HintCard tone="amber">Same shop, different spin! 1/4 CW is a short right turn. 3/4 ACW swings the long way left. Both can land on the book shop.</HintCard>
      ) : (
        <HintCard>A half turn clockwise or anti-clockwise both reach the shop opposite the toy shop. Ending place is not the same as the journey.</HintCard>
      )}
    </div>
  );
}

function turnFromN(amount, dir, setFace, setPath) {
  const eighths = Math.round(amount * 8) * (dir === 'CW' ? 1 : -1);
  const next = compassAfter('N', eighths);
  setFace(next);
  const shop = SHOPS.find((s) => s.dir === next);
  setPath(`${fmtTurn(Math.round(amount * 4), 4)} ${dir} from the toy shop → ${shop ? shop.name : next}`);
}

export default function S06ClockCompassQuestSim() {
  const [tab, setTab] = useState('clock');
  const question = useMemo(() => {
    if (tab === 'lids') return 'From straight overhead, does this lid turn clockwise or anti-clockwise?';
    if (tab === 'compass') return 'After these turns, which way are you facing — and how far did you actually spin?';
    if (tab === 'shops') return 'Can two different turns still leave Padma facing the same shop?';
    return 'What fraction of a full turn does the minute hand make in these minutes?';
  }, [tab]);

  return (
    <LabShell question={question} note="Clockwise follows clock hands. Anti-clockwise is the opposite. Same ending shop does not mean the same turn.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'clock' ? <ClockMode /> : null}
      {tab === 'lids' ? <LidsMode /> : null}
      {tab === 'compass' ? <CompassMode /> : null}
      {tab === 'shops' ? <ShopsMode /> : null}
    </LabShell>
  );
}
