import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { addFrac, classifyTurn, fmtTurnFrac } from './ch03Configs';
import {
  ActionBtn,
  Chip,
  HintCard,
  Pin,
  Ray,
  SweepWedge,
  TabRow,
} from './Ch03Art';
import { polarMath, useAnimatedNumber } from './ch03Geom';

const TABS = [
  { id: 'measure', label: 'Measure Wedge' },
  { id: 'shapes', label: 'Shape Corners' },
  { id: 'draw', label: 'Draw Turn' },
  { id: 'add', label: 'Add Turns' },
];

const MYSTERY = [
  { id: 'm38', n: 3, d: 8, title: 'Mystery obtuse', hint: 'Try 1/4, then add 1/8.' },
  { id: 'm16', n: 1, d: 6, title: 'Mystery 1/6', hint: 'A 1/6 wedge should sit flush.' },
  { id: 'm58', n: 5, d: 8, title: 'Moving arrow 5/8', hint: 'Follow the curved arrow past 1/2.', directed: true },
];

const WEDGES = [
  { n: 1, d: 4, label: '1/4', color: '#d97706' },
  { n: 1, d: 6, label: '1/6', color: '#059669' },
  { n: 1, d: 8, label: '1/8', color: '#2563eb' },
  { n: 1, d: 12, label: '1/12', color: '#db2777' },
];

function MeasureMode() {
  const [mid, setMid] = useState('m38');
  const [placed, setPlaced] = useState([]);
  const [shortTrap, setShortTrap] = useState(false);
  const mystery = MYSTERY.find((m) => m.id === mid) || MYSTERY[0];
  const sum = placed.reduce((acc, w) => addFrac(acc, w), { n: 0, d: 1 });
  const target = mystery.n / mystery.d;
  const filled = placed.reduce((acc, w) => acc + w.n / w.d, 0);
  const match = Math.abs(filled - target) < 0.001;
  const shown = useAnimatedNumber(shortTrap ? 3 / 8 : target, 400);

  const placedStarts = placed.reduce((acc, w) => {
    const prev = acc.length ? acc[acc.length - 1] : { start: 0, size: 0 };
    acc.push({ start: prev.start + prev.size, size: w.n / w.d, w });
    return acc;
  }, []);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MYSTERY.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => { setMid(m.id); setPlaced([]); setShortTrap(false); }}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold ${
              mid === m.id ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-200 bg-white'
            }`}
          >
            {m.title}
          </button>
        ))}
      </div>
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Measuring a mystery angle with wedges">
          <rect width="640" height="340" fill="#fffbeb" />
          <SweepWedge cx={230} cy={190} r={120} startTurns={0} sweepTurns={shown} fill="#fdba74" opacity={0.35} />
          {placedStarts.map((item, i) => (
            <SweepWedge key={`${item.w.label}-${i}`} cx={230} cy={190} r={108} startTurns={item.start} sweepTurns={item.size} fill={item.w.color} opacity={0.55} />
          ))}
          <Ray cx={230} cy={190} turns={0} length={130} color="#92400e" width={4} />
          <Ray cx={230} cy={190} turns={shown} length={130} color="#c2410c" width={5} />
          {mystery.directed ? (
            <path d={`M ${polarMath(230, 190, 70, 0.04).x} ${polarMath(230, 190, 70, 0.04).y} A 70 70 0 ${target > 0.5 ? 1 : 0} 1 ${polarMath(230, 190, 70, shown - 0.04).x} ${polarMath(230, 190, 70, shown - 0.04).y}`} fill="none" stroke="#be123c" strokeWidth="3" />
          ) : null}
          <Pin cx={230} cy={190} />
          <text x="470" y="90" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">Glass wedges</text>
          {WEDGES.map((w, i) => (
            <g key={w.label} transform={`translate(430 ${120 + i * 42})`}>
              <path d={`M0 24 L36 24 A36 36 0 0 1 ${36 * Math.cos((w.n / w.d) * Math.PI * 2)} ${24 - 36 * Math.sin((w.n / w.d) * Math.PI * 2)} Z`} fill={w.color} opacity="0.8" />
              <text x="70" y="22" fontSize="13" fontWeight="800" fill="#334155">{w.label}</text>
            </g>
          ))}
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {WEDGES.map((w) => (
          <ActionBtn key={w.label} tone="white" onClick={() => setPlaced((p) => [...p, w])}>Drop {w.label}</ActionBtn>
        ))}
        <ActionBtn tone="white" onClick={() => setPlaced([])}>Clear wedges</ActionBtn>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Chip>Filled: {fmtTurnFrac(sum)}</Chip>
        {match ? <Chip color="#115e59" bg="#ccfbf1">Flush! {fmtTurnFrac({ n: mystery.n, d: mystery.d })} · {classifyTurn(mystery.n, mystery.d).short}</Chip> : null}
      </div>
      {mystery.directed ? (
        <button type="button" className="cursor-pointer text-center text-xs font-bold text-rose-700 underline" onClick={() => setShortTrap(true)}>
          Measure the short side instead?
        </button>
      ) : null}
      {shortTrap ? (
        <HintCard tone="rose">Follow the curved arrow. That spin went past halfway: 1/2 + 1/8 = 5/8, not the leftover 3/8.</HintCard>
      ) : (
        <HintCard>{mystery.hint} Wedges must sit edge to edge with no gap.</HintCard>
      )}
    </div>
  );
}

function ShapesMode() {
  const [shape, setShape] = useState('square');
  const info = {
    square: { title: 'Square', turn: '1/4', kind: 'Right', pts: '180,80 380,80 380,250 180,250' },
    rect: { title: 'Rectangle', turn: '1/4', kind: 'Right', pts: '150,100 430,100 430,240 150,240' },
    tri: { title: 'Equilateral triangle', turn: '1/6', kind: 'Acute', pts: '290,70 430,250 150,250' },
  }[shape];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone={shape === 'square' ? 'teal' : 'white'} onClick={() => setShape('square')}>Square</ActionBtn>
        <ActionBtn tone={shape === 'rect' ? 'teal' : 'white'} onClick={() => setShape('rect')}>Rectangle</ActionBtn>
        <ActionBtn tone={shape === 'tri' ? 'teal' : 'white'} onClick={() => setShape('tri')}>Triangle</ActionBtn>
      </div>
      <Scene>
        <svg viewBox="0 0 640 320" className="h-auto w-full" role="img" aria-label={`${info.title} corner measure`}>
          <rect width="640" height="320" fill="#f8fafc" />
          <polygon points={info.pts} fill="#fde68a" stroke="#b45309" strokeWidth="4" />
          <text x="320" y="40" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a">{info.title}</text>
          <text x="320" y="300" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f766e">
            Each marked corner is a {info.turn} turn · {info.kind}
          </text>
        </svg>
      </Scene>
      <HintCard>A square or rectangle corner is a quarter turn. An equilateral triangle corner is one-sixth of a turn.</HintCard>
    </div>
  );
}

function DrawMode() {
  const [start, setStart] = useState(0.08);
  const [frac, setFrac] = useState({ n: 1, d: 6 });
  const [drawn, setDrawn] = useState(false);
  const sweep = frac.n / frac.d;
  const shown = useAnimatedNumber(drawn ? sweep : 0, 560);
  const options = [
    { n: 1, d: 2 },
    { n: 1, d: 4 },
    { n: 1, d: 8 },
    { n: 1, d: 12 },
    { n: 1, d: 6 },
  ];

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Drawing a turn from a tilted start ray">
          <rect width="640" height="340" fill="#eef2ff" />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={40 + i * 50} y1="20" x2={40 + i * 50} y2="320" stroke="#e0e7ff" />
          ))}
          <SweepWedge cx={250} cy={190} r={120} startTurns={start} sweepTurns={shown} fill="#818cf8" opacity={0.35} />
          <Ray cx={250} cy={190} turns={start} length={140} color="#4338ca" width={5} label="Start" />
          {drawn ? <Ray cx={250} cy={190} turns={start + shown} length={140} color="#c2410c" width={5} label="Drawn" /> : null}
          <Pin cx={250} cy={190} />
        </svg>
      </Scene>
      <label className="mx-auto flex w-full max-w-lg items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700">
        Tilt start ray
        <input type="range" min="0" max="0.9" step="0.02" value={start} onChange={(e) => { setStart(Number(e.target.value)); setDrawn(false); }} className="w-full cursor-pointer accent-indigo-600" />
      </label>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {options.map((f) => (
          <ActionBtn key={`${f.n}/${f.d}`} tone={frac.d === f.d && frac.n === f.n ? 'teal' : 'white'} onClick={() => { setFrac(f); setDrawn(false); }}>
            {fmtTurnFrac(f)}
          </ActionBtn>
        ))}
        <ActionBtn tone="amber" onClick={() => setDrawn(true)}>Draw!</ActionBtn>
      </div>
      <HintCard>The first ray does not have to lie flat. Tilt it, pick a fraction, and the pencil arm still turns by that exact amount.</HintCard>
    </div>
  );
}

function AddMode() {
  const presets = [
    { a: { n: 1, d: 2 }, b: { n: 1, d: 4 } },
    { a: { n: 1, d: 8 }, b: { n: 1, d: 6 } },
    { a: { n: 4, d: 6 }, b: { n: 0, d: 1 } },
  ];
  const [idx, setIdx] = useState(1);
  const pair = presets[idx];
  const sum = addFrac(pair.a, pair.b);
  const aT = pair.a.n / pair.a.d;
  const bT = pair.b.n / pair.b.d;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {presets.map((p, i) => (
          <ActionBtn key={i} tone={idx === i ? 'teal' : 'white'} onClick={() => setIdx(i)}>
            {p.a.n}/{p.a.d}{p.b.n ? ` + ${p.b.n}/${p.b.d}` : ''}
          </ActionBtn>
        ))}
      </div>
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Adding fractional turns on a 24-slice ring">
          <rect width="640" height="340" fill="#f5f3ff" />
          <circle cx="320" cy="176" r="120" fill="#fff" stroke="#c4b5fd" strokeWidth="3" />
          {Array.from({ length: 24 }, (_, i) => {
            const a = polarMath(320, 176, 108, i / 24);
            const b = polarMath(320, 176, 120, i / 24);
            return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#ddd6fe" />;
          })}
          <SweepWedge cx={320} cy={176} r={108} startTurns={0} sweepTurns={aT} fill="#f59e0b" opacity={0.45} />
          {pair.b.n ? <SweepWedge cx={320} cy={176} r={108} startTurns={aT} sweepTurns={bT} fill="#14b8a6" opacity={0.45} /> : null}
          <Pin cx={320} cy={176} />
          <text x="320" y="36" textAnchor="middle" fontSize="16" fontWeight="900" fill="#5b21b6">
            {pair.a.n}/{pair.a.d}{pair.b.n ? ` + ${pair.b.n}/${pair.b.d}` : ''} = {fmtTurnFrac(sum)}
          </text>
        </svg>
      </Scene>
      <HintCard>
        {sum.d === 24
          ? '1/8 is 3/24 and 1/6 is 4/24, so the sum is exactly 7/24. No rounding, no degrees.'
          : `The exact sum is ${fmtTurnFrac(sum)}.`}
      </HintCard>
    </div>
  );
}

export default function S05WedgeWorkshopSim() {
  const [tab, setTab] = useState('measure');
  const question = useMemo(() => {
    if (tab === 'shapes') return 'What fraction of a turn sits inside a square, a rectangle, and an equilateral triangle?';
    if (tab === 'draw') return 'Can you draw a 1/6 turn even when the start ray is tilted?';
    if (tab === 'add') return 'What exact fraction do you get when you add 1/8 and 1/6?';
    return 'Which glass wedges fill this mystery corner with no gap?';
  }, [tab]);

  return (
    <LabShell question={question} note="Measure and draw with fractions of a full turn. Keep every sum exact.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'measure' ? <MeasureMode /> : null}
      {tab === 'shapes' ? <ShapesMode /> : null}
      {tab === 'draw' ? <DrawMode /> : null}
      {tab === 'add' ? <AddMode /> : null}
    </LabShell>
  );
}
