import { useMemo, useRef, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { addFrac, classifyTurn, fmtTurn, fmtTurnFrac } from './ch03Configs';
import {
  ActionBtn,
  Chip,
  HintCard,
  Pin,
  Ray,
  SweepWedge,
  TabRow,
} from './Ch03Art';
import { polarMath, turnsFromPointer, useAnimatedNumber } from './ch03Geom';

const TABS = [
  { id: 'straws', label: 'Straws' },
  { id: 'fan', label: 'Paper Fan' },
  { id: 'stack', label: 'Stack 2 Turns' },
  { id: 'beyond', label: 'Beyond 1/2' },
];

const STRAW_PRESETS = [
  { n: 1, d: 8, label: '1/8' },
  { n: 1, d: 4, label: '1/4' },
  { n: 3, d: 8, label: '3/8' },
  { n: 1, d: 2, label: '1/2' },
];

const STACKS = [
  { a: { n: 1, d: 12 }, b: { n: 1, d: 12 } },
  { a: { n: 1, d: 8 }, b: { n: 1, d: 8 } },
  { a: { n: 1, d: 6 }, b: { n: 1, d: 6 } },
  { a: { n: 1, d: 8 }, b: { n: 1, d: 12 } },
];

function kindChip(n, d) {
  const k = classifyTurn(n, d);
  return <Chip>{k.label}</Chip>;
}

function StrawsMode() {
  const svgRef = useRef(null);
  const [turn, setTurn] = useState(0);
  const shown = useAnimatedNumber(turn, 280);
  const cx = 250;
  const cy = 190;
  const yellow = polarMath(cx, cy, 140, shown);
  const kind = classifyTurn(Math.round(turn * 24), 24);

  function snapTo(n, d) {
    setTurn(n / d);
  }

  function onPointer(e) {
    const svg = svgRef.current;
    if (!svg) return;
    const t = turnsFromPointer(svg, e.clientX, e.clientY, cx, cy);
    setTurn(Math.max(0, Math.min(0.5, t)));
  }

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg
          ref={svgRef}
          viewBox="0 0 640 340"
          className="h-auto w-full touch-none"
          role="img"
          aria-label="Joined straws making an angle"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            onPointer(e);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) onPointer(e);
          }}
        >
          <rect width="640" height="340" fill="#fffbeb" />
          <SweepWedge cx={cx} cy={cy} r={128} startTurns={0} sweepTurns={shown} fill="#f59e0b" opacity={0.35} />
          <line x1={cx} y1={cy} x2={cx + 150} y2={cy} stroke="#2563eb" strokeWidth="12" strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={yellow.x} y2={yellow.y} stroke="#eab308" strokeWidth="12" strokeLinecap="round" />
          <circle cx={yellow.x} cy={yellow.y} r="12" fill="#facc15" stroke="#a16207" strokeWidth="2" />
          <Pin cx={cx} cy={cy} />
          <text x="470" y="80" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">Blue straw stays still</text>
          <text x="470" y="108" textAnchor="middle" fontSize="13" fontWeight="800" fill="#a16207">Drag the yellow straw</text>
          <text x="470" y="150" textAnchor="middle" fontSize="28" fontWeight="900" fill="#b45309">{fmtTurn(Math.round(turn * 24), 24)}</text>
          <text x="470" y="180" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f766e">{kind.label}</text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {STRAW_PRESETS.map((p) => (
          <ActionBtn key={p.label} tone={Math.abs(turn - p.n / p.d) < 0.01 ? 'teal' : 'white'} onClick={() => snapTo(p.n, p.d)}>
            {p.label}
          </ActionBtn>
        ))}
        <ActionBtn tone="white" onClick={() => setTurn(0)}>Reset</ActionBtn>
      </div>
      <HintCard>
        1/8 is acute (sharp). 1/4 snaps to a square right angle. 3/8 is obtuse (wide). 1/2 lies flat as a straight angle.
      </HintCard>
    </div>
  );
}

function FanMode() {
  const [open, setOpen] = useState(0.08);
  const shown = useAnimatedNumber(open, 320);
  const kind = classifyTurn(Math.round(open * 24), 24);
  const blades = 9;

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Paper fan opening">
          <rect width="640" height="340" fill="#fdf2f8" />
          {Array.from({ length: blades }, (_, i) => {
            const t = (shown * i) / (blades - 1);
            const tip = polarMath(250, 250, 150, t);
            const hue = 330 - i * 12;
            return (
              <polygon
                key={i}
                points={`250,250 ${tip.x},${tip.y} ${polarMath(250, 250, 150, t + shown / (blades - 1) / 2).x},${polarMath(250, 250, 150, t + shown / (blades - 1) / 2).y}`}
                fill={`hsl(${hue} 80% 72%)`}
                stroke="#9d174d"
                strokeWidth="1"
              />
            );
          })}
          <SweepWedge cx={250} cy={250} r={150} startTurns={0} sweepTurns={shown} fill="#fb7185" opacity={0.18} />
          <Ray cx={250} cy={250} turns={0} length={158} color="#9d174d" width={4} />
          <Ray cx={250} cy={250} turns={shown} length={158} color="#be185d" width={4} />
          <Pin cx={250} cy={250} fill="#9d174d" />
          <text x="480" y="120" textAnchor="middle" fontSize="14" fontWeight="800" fill="#9d174d">Paper fan</text>
          <text x="480" y="158" textAnchor="middle" fontSize="26" fontWeight="900" fill="#be185d">{fmtTurn(Math.round(open * 24), 24)}</text>
          <text x="480" y="188" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f766e">{kind.label}</text>
          <text x="480" y="220" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9d174d">Stops near a straight line.</text>
        </svg>
      </Scene>
      <label className="mx-auto flex w-full max-w-lg items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700">
        Open fan
        <input
          type="range"
          min="0.02"
          max="0.5"
          step="0.01"
          value={open}
          onChange={(e) => setOpen(Number(e.target.value))}
          className="w-full cursor-pointer accent-pink-600"
        />
      </label>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone="white" onClick={() => setOpen(0.12)}>Acute</ActionBtn>
        <ActionBtn onClick={() => setOpen(0.25)}>Right</ActionBtn>
        <ActionBtn tone="amber" onClick={() => setOpen(0.38)}>Obtuse</ActionBtn>
        <ActionBtn tone="white" onClick={() => setOpen(0.5)}>Straight</ActionBtn>
      </div>
      <HintCard>A real pleated fan opens from nearly closed up to about a straight turn. It does not wrap around a full circle.</HintCard>
    </div>
  );
}

function StackMode() {
  const [idx, setIdx] = useState(1);
  const [joined, setJoined] = useState(false);
  const pair = STACKS[idx];
  const sum = addFrac(pair.a, pair.b);
  const aTurn = pair.a.n / pair.a.d;
  const bTurn = pair.b.n / pair.b.d;
  const shownA = useAnimatedNumber(aTurn, 400);
  const shownSum = useAnimatedNumber(joined ? aTurn + bTurn : aTurn, 520);
  const kind = classifyTurn(sum.n, sum.d);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {STACKS.map((s, i) => (
          <button
            key={`${s.a.n}/${s.a.d}+${s.b.n}/${s.b.d}`}
            type="button"
            onClick={() => { setIdx(i); setJoined(false); }}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold ${
              idx === i ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-200 bg-white'
            }`}
          >
            {fmtTurnFrac(s.a)} + {fmtTurnFrac(s.b)}
          </button>
        ))}
      </div>
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Two same-way turns stacked">
          <rect width="640" height="340" fill="#f0fdfa" />
          <SweepWedge cx={250} cy={190} r={130} startTurns={0} sweepTurns={shownA} fill="#eab308" opacity={0.4} />
          {joined ? (
            <SweepWedge cx={250} cy={190} r={130} startTurns={shownA} sweepTurns={shownSum - shownA} fill="#14b8a6" opacity={0.4} />
          ) : (
            <SweepWedge cx={430} cy={190} r={70} startTurns={0} sweepTurns={bTurn} fill="#14b8a6" opacity={0.45} />
          )}
          <Ray cx={250} cy={190} turns={0} length={140} color="#2563eb" width={5} />
          <Ray cx={250} cy={190} turns={shownA} length={140} color="#ca8a04" width={5} />
          {joined ? <Ray cx={250} cy={190} turns={shownSum} length={140} color="#0f766e" width={5} /> : (
            <>
              <Ray cx={430} cy={190} turns={0} length={78} color="#2563eb" width={4} />
              <Ray cx={430} cy={190} turns={bTurn} length={78} color="#0f766e" width={4} />
              <Pin cx={430} cy={190} />
            </>
          )}
          <Pin cx={250} cy={190} />
          <text x="250" y="40" textAnchor="middle" fontSize="14" fontWeight="800" fill="#115e59">
            Both turns spin the same way, so they add.
          </text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn onClick={() => setJoined(true)}>Combine!</ActionBtn>
        <ActionBtn tone="white" onClick={() => setJoined(false)}>Split again</ActionBtn>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Chip color="#a16207" bg="#fef9c3">{fmtTurnFrac(pair.a)} yellow</Chip>
        <Chip color="#0f766e" bg="#ccfbf1">{fmtTurnFrac(pair.b)} teal</Chip>
        {joined ? <Chip>{fmtTurnFrac(pair.a)} + {fmtTurnFrac(pair.b)} = {fmtTurnFrac(sum)}</Chip> : null}
        {joined ? kindChip(sum.n, sum.d) : null}
      </div>
      <HintCard tone={joined && kind.key === 'obtuse' ? 'violet' : 'slate'}>
        {joined && pair.a.d === 6
          ? 'Two acute 1/6 turns make 1/3 — that is already obtuse! Two small turns do not have to stay acute.'
          : 'Watch the two painted slices click into one bigger turn. Same direction keeps the sum simple.'}
      </HintCard>
    </div>
  );
}

function BeyondMode() {
  const [turn, setTurn] = useState(0.75);
  const [trap, setTrap] = useState(false);
  const shown = useAnimatedNumber(turn, 640);
  const leftover = 1 - turn;

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Spinner arrow sweeping past a straight turn">
          <rect width="640" height="340" fill="#eef2ff" />
          <circle cx="250" cy="176" r="120" fill="#fff" stroke="#c7d2fe" strokeWidth="3" />
          <SweepWedge cx={250} cy={176} r={112} startTurns={0} sweepTurns={shown} fill="#f59e0b" opacity={0.4} />
          {trap && turn > 0.5 ? (
            <SweepWedge cx={250} cy={176} r={70} startTurns={shown} sweepTurns={leftover} fill="#94a3b8" opacity={0.35} />
          ) : null}
          <Ray cx={250} cy={176} turns={0} length={128} color="#4338ca" width={4} label="Start" />
          <Ray cx={250} cy={176} turns={shown} length={128} color="#c2410c" width={5} />
          <Pin cx={250} cy={176} />
          <text x="480" y="120" textAnchor="middle" fontSize="13" fontWeight="800" fill="#3730a3">Painted sweep</text>
          <text x="480" y="158" textAnchor="middle" fontSize="28" fontWeight="900" fill="#c2410c">{fmtTurn(Math.round(turn * 4), 4)}</text>
          <text x="480" y="190" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4338ca">Read the long rainbow path.</text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone="white" onClick={() => { setTurn(0.25); setTrap(false); }}>1/4</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setTurn(0.5); setTrap(false); }}>1/2</ActionBtn>
        <ActionBtn onClick={() => { setTurn(0.75); setTrap(false); }}>3/4</ActionBtn>
        <ActionBtn tone="amber" onClick={() => { setTurn(1); setTrap(false); }}>Full turn</ActionBtn>
      </div>
      {turn === 0.75 ? (
        <HintCard tone="amber">
          The leftover gap behind is only 1/4, but the arrow actually travelled 3/4.
          <button type="button" className="ml-2 cursor-pointer underline" onClick={() => setTrap(true)}>
            Show the leftover trap
          </button>
        </HintCard>
      ) : (
        <HintCard>The spinner arrow can go past a straight line. Always measure the painted sweep, not the unvisited shortcut.</HintCard>
      )}
      {trap ? (
        <HintCard tone="rose">The grey bite is the shortcut you did not travel. The gold ribbon is the real 3/4 turn.</HintCard>
      ) : null}
    </div>
  );
}

export default function S02StrawFanAnglesSim() {
  const [tab, setTab] = useState('straws');
  const question = useMemo(() => {
    if (tab === 'fan') return 'As the paper fan opens, when does the turn look acute, right, obtuse, or straight?';
    if (tab === 'stack') return 'Can two acute turns add up to a right angle — or even an obtuse angle?';
    if (tab === 'beyond') return 'If the arrow sweeps 3/4 of a circle, should we read the long path or the tiny leftover gap?';
    return 'How wide is the swept space between the still straw and the turning straw?';
  }, [tab]);

  return (
    <LabShell question={question} note="An angle is the swept turn from a start ray to a stop ray. Fractions of a full turn are enough — no degrees needed.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'straws' ? <StrawsMode /> : null}
      {tab === 'fan' ? <FanMode /> : null}
      {tab === 'stack' ? <StackMode /> : null}
      {tab === 'beyond' ? <BeyondMode /> : null}
    </LabShell>
  );
}
