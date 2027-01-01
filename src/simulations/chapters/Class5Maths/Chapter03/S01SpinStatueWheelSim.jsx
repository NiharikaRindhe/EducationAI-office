import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { classifyTurn, fmtTurn } from './ch03Configs';
import {
  ActionBtn,
  ArrowHead,
  Chip,
  HintCard,
  Pin,
  Ray,
  StatueKid,
  SweepWedge,
  TabRow,
  TickRing,
} from './Ch03Art';
import { polarMath, polarUpCW, useAnimatedNumber } from './ch03Geom';

const TABS = [
  { id: 'statue', label: 'Statue' },
  { id: 'foot', label: 'Foot Circle' },
  { id: 'wheel', label: 'Giant Wheel' },
  { id: 'toys', label: 'Everyday Toys' },
];

const TOYS = [
  { id: 'clip', name: 'Clothes clip', max: 0.16, note: 'A clip usually opens less than a quarter turn.' },
  { id: 'door', name: 'Door', max: 0.28, note: 'A hinged door often opens a little more than a quarter turn.' },
  { id: 'door2', name: 'Wide door', max: 0.48, note: 'Some doors swing nearly a half turn. Real doors vary.' },
  { id: 'tongs', name: 'Tongs', max: 0.18, note: 'Kitchen tongs usually open less than a quarter turn.' },
  { id: 'scissors', name: 'Scissors', max: 0.2, note: 'Scissors usually open less than a quarter turn.' },
  { id: 'file', name: 'File cover', max: 0.55, note: 'A file cover can open past a half turn. Limits are illustrative.' },
];

function facingLabel(turns) {
  const t = ((turns % 1) + 1) % 1;
  if (t < 0.01 || t > 0.99) return 'same as start';
  if (Math.abs(t - 0.25) < 0.02) return 'quarter turn from start';
  if (Math.abs(t - 0.5) < 0.02) return 'opposite the start';
  if (Math.abs(t - 0.75) < 0.02) return 'three-quarter from start';
  return 'between marks';
}

function StatueScene() {
  const [acc, setAcc] = useState(0);
  const [trap, setTrap] = useState(false);
  const shown = useAnimatedNumber(acc, 620);
  const facing = ((shown % 1) + 1) % 1;
  const kind = classifyTurn(Math.round(acc * 4), 4);

  function add(delta) {
    setTrap(false);
    setAcc((v) => Math.min(2, Number((v + delta).toFixed(4))));
  }

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Top-view statue turn game">
          <defs>
            <radialGradient id="s01-ground" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#ecfccb" />
              <stop offset="100%" stopColor="#d9f99d" />
            </radialGradient>
          </defs>
          <rect width="640" height="340" fill="url(#s01-ground)" />
          <circle cx="320" cy="176" r="118" fill="#fefce8" stroke="#84cc16" strokeWidth="3" />
          <TickRing cx={320} cy={176} r={118} parts={8} color="#a3e635" startTurns={0.25} />
          <SweepWedge cx={320} cy={176} r={108} startTurns={0.25} sweepTurns={-Math.min(shown, 1)} fill="#fb7185" opacity={0.28} />
          {shown > 1 ? (
            <SweepWedge cx={320} cy={176} r={92} startTurns={0.25} sweepTurns={-(shown - 1)} fill="#f97316" opacity={0.22} />
          ) : null}
          <Ray cx={320} cy={176} turns={0.25} length={128} color="#e11d48" width={3} dashed label="Start" />
          <g transform="translate(320 176)">
            <StatueKid facingTurns={facing} />
          </g>
          <Pin cx={320} cy={176} />
          {[0.25, 0.5, 0.75, 1].map((mark) => {
            if (shown + 0.001 < mark) return null;
            const p = polarUpCW(320, 176, 92, mark);
            return <ellipse key={mark} cx={p.x} cy={p.y} rx="7" ry="4" fill="#365314" opacity="0.45" />;
          })}
          <text x="320" y="28" textAnchor="middle" fontSize="15" fontWeight="800" fill="#365314">
            STATUE! Watch the chalk trail, not only the face.
          </text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn onClick={() => add(0.25)}>Turn 1/4</ActionBtn>
        <ActionBtn onClick={() => add(0.5)}>Turn 1/2</ActionBtn>
        <ActionBtn onClick={() => add(1)} tone="amber">Full turn</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setAcc(0); setTrap(false); }}>Reset statue</ActionBtn>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Chip>Turned: {fmtTurn(Math.round(acc * 4), 4)}</Chip>
        <Chip color="#9a3412" bg="#ffedd5">Facing: {facingLabel(acc)}</Chip>
        <Chip color="#5b21b6" bg="#ede9fe">{kind.short}</Chip>
      </div>
      {acc >= 1 && Math.abs((acc % 1)) < 0.01 ? (
        <HintCard tone="amber">
          The statue faces the start again — but the pink trail shows a whole journey. A full turn is 1, not 0.
          <button type="button" className="ml-2 cursor-pointer underline" onClick={() => setTrap(true)}>
            Why isn’t this zero?
          </button>
        </HintCard>
      ) : (
        <HintCard>Keep the start arrow in view. Each tap adds to the trail around the pin.</HintCard>
      )}
      {trap ? (
        <HintCard tone="rose">Same face, big journey! Zero turns leaves no trail. A full turn paints the whole ring.</HintCard>
      ) : null}
    </div>
  );
}

function FootScene() {
  const [turn, setTurn] = useState(0);
  const shown = useAnimatedNumber(turn, 640);
  const moving = polarMath(210, 190, 110, shown);
  const kind = classifyTurn(Math.round(turn * 4), 4);

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Foot pivot circle">
          <rect width="640" height="340" fill="#fff7ed" />
          <circle cx="210" cy="190" r="110" fill="none" stroke="#fdba74" strokeDasharray="6 6" strokeWidth="2" />
          <SweepWedge cx={210} cy={190} r={110} startTurns={0} sweepTurns={shown} fill="#fb923c" opacity={0.25} />
          <path
            d={`M 320 190 A 110 110 0 ${shown > 0.5 ? 1 : 0} 0 ${moving.x} ${moving.y}`}
            fill="none"
            stroke="#ea580c"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="210" cy="190" rx="16" ry="9" fill="#9a3412" />
          <text x="210" y="214" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9a3412">glued heel</text>
          <ellipse cx={moving.x} cy={moving.y} rx="16" ry="9" fill="#0f766e" />
          <Pin cx={210} cy={190} fill="#7c2d12" />
          <g transform="translate(470 170)">
            <rect x="-90" y="-70" width="180" height="150" rx="16" fill="#fff" stroke="#fed7aa" />
            <text x="0" y="-42" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9a3412">Chalk shoe</text>
            <text x="0" y="-16" textAnchor="middle" fontSize="22" fontWeight="900" fill="#c2410c">{fmtTurn(Math.round(turn * 4), 4)}</text>
            <text x="0" y="10" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7c2d12">{kind.label}</text>
            <text x="0" y="40" textAnchor="middle" fontSize="11" fontWeight="600" fill="#9a3412">Radius stays the same.</text>
            <text x="0" y="58" textAnchor="middle" fontSize="11" fontWeight="600" fill="#9a3412">The heel never slides.</text>
          </g>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn onClick={() => setTurn(0.25)}>Quarter circle</ActionBtn>
        <ActionBtn onClick={() => setTurn(0.5)}>Half circle</ActionBtn>
        <ActionBtn onClick={() => setTurn(1)} tone="amber">Full circle</ActionBtn>
        <ActionBtn tone="white" onClick={() => setTurn(0)}>Reset</ActionBtn>
      </div>
      <HintCard>One foot stays glued. The other foot draws a quarter circle, a half-moon, or a full ring.</HintCard>
    </div>
  );
}

function WheelScene() {
  const [quarters, setQuarters] = useState(0);
  const [replay, setReplay] = useState(0);
  const acc = quarters / 4;
  const shown = useAnimatedNumber(replay > 0 ? acc : acc, 700);
  const ride = shown;
  const trail = Math.min(ride, 1);

  function spinQuarter() {
    setReplay(0);
    setQuarters((q) => Math.min(8, q + 1));
  }

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Giant wheel seat E">
          <defs>
            <linearGradient id="s01-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#e0f2fe" />
            </linearGradient>
          </defs>
          <rect width="640" height="340" fill="url(#s01-sky)" />
          <ellipse cx="250" cy="318" rx="150" ry="14" fill="#0369a1" opacity="0.15" />
          <circle cx="250" cy="176" r="118" fill="#f8fafc" stroke="#0f766e" strokeWidth="8" />
          <circle cx="250" cy="176" r="18" fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
          {Array.from({ length: 8 }, (_, i) => {
            const p = polarUpCW(250, 176, 118, i / 8);
            return <line key={i} x1="250" y1="176" x2={p.x} y2={p.y} stroke="#99f6e4" strokeWidth="3" />;
          })}
          <SweepWedge cx={250} cy={176} r={108} startTurns={-0.25} sweepTurns={-trail} fill="#fb7185" opacity={0.3} />
          {Array.from({ length: 8 }, (_, i) => {
            const p = polarUpCW(250, 176, 118, 0.5 + ride + i / 8);
            const isE = i === 0;
            return (
              <g key={i}>
                <rect x={p.x - 11} y={p.y - 8} width="22" height="16" rx="4" fill={isE ? '#e11d48' : '#38bdf8'} stroke="#0f172a" strokeWidth="1" />
                {isE ? (
                  <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">E</text>
                ) : null}
              </g>
            );
          })}
          <polygon points="250,308 238,292 262,292" fill="#e11d48" />
          <text x="250" y="328" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9f1239">Start flag</text>
          <g transform="translate(500 170)">
            <rect x="-88" y="-78" width="176" height="156" rx="16" fill="#fff" stroke="#bae6fd" />
            <text x="0" y="-50" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">Seat E odometer</text>
            <text x="0" y="-16" textAnchor="middle" fontSize="26" fontWeight="900" fill="#be123c">{fmtTurn(quarters, 4)}</text>
            <text x="0" y="12" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
              {quarters === 0 ? 'Ready at the flag' : quarters === 4 ? '1 Full Turn (4/4)!' : quarters === 8 ? 'Two full turns' : `${quarters} quarter rides`}
            </text>
            <text x="0" y="40" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">Facing can match start</text>
            <text x="0" y="56" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">while the trail is long.</text>
          </g>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn onClick={spinQuarter}>Turn 1/4</ActionBtn>
        <ActionBtn onClick={() => { setReplay(0); setQuarters((q) => Math.min(8, q + 2)); }}>Turn 1/2</ActionBtn>
        <ActionBtn tone="amber" onClick={() => setReplay((n) => n + 1)}>Replay sweep</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setQuarters(0); setReplay(0); }}>Reset wheel</ActionBtn>
      </div>
      {quarters >= 4 && quarters % 4 === 0 ? (
        <HintCard tone="amber">
          Seat E is back at the flag, so it looks unmoved. Tap Replay sweep — the chalk trail zips all the way around. Same spot, full turn!
        </HintCard>
      ) : (
        <HintCard>Follow bright red seat E. Four quarter turns, or two half turns, bring it home after one full spin.</HintCard>
      )}
    </div>
  );
}

function ToysScene() {
  const [toyId, setToyId] = useState('clip');
  const [open, setOpen] = useState(0.08);
  const toy = TOYS.find((t) => t.id === toyId) || TOYS[0];
  const shown = useAnimatedNumber(open, 280);
  const vsQuarter = open < 0.24 ? 'less than 1/4' : open < 0.27 ? 'about 1/4' : 'more than 1/4';
  const moving = polarMath(250, 210, 120, shown);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TOYS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => { setToyId(t.id); setOpen(Math.min(0.08, t.max)); }}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold ${
              toyId === t.id ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>
      <Scene>
        <svg viewBox="0 0 640 320" className="h-auto w-full" role="img" aria-label={`${toy.name} opening compared with a quarter turn`}>
          <rect width="640" height="320" fill="#f8fafc" />
          <SweepWedge cx={250} cy={210} r={120} startTurns={0} sweepTurns={0.25} fill="#99f6e4" opacity={0.45} />
          <Ray cx={250} cy={210} turns={0} length={130} color="#64748b" width={4} label="closed" />
          <Ray cx={250} cy={210} turns={0.25} length={130} color="#0f766e" width={3} dashed label="1/4 guide" />
          <line x1="250" y1="210" x2={moving.x} y2={moving.y} stroke="#ea580c" strokeWidth="8" strokeLinecap="round" />
          <ArrowHead cx={250} cy={210} turns={shown} length={120} color="#ea580c" />
          <Pin cx={250} cy={210} />
          <text x="470" y="90" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a">{toy.name}</text>
          <text x="470" y="122" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f766e">{vsQuarter}</text>
          <text x="470" y="154" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">Opening is illustrative.</text>
          <text x="470" y="176" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">Real objects vary by design.</text>
        </svg>
      </Scene>
      <label className="mx-auto flex w-full max-w-lg items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700">
        Drag open
        <input
          type="range"
          min="0"
          max={toy.max}
          step="0.01"
          value={open}
          onChange={(e) => setOpen(Number(e.target.value))}
          className="w-full cursor-pointer accent-teal-700"
        />
      </label>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone="white" onClick={() => setOpen(0)}>Close</ActionBtn>
        <ActionBtn onClick={() => setOpen(toy.max)}>Open fully</ActionBtn>
        <ActionBtn tone="amber" onClick={() => setOpen(0.25 > toy.max ? toy.max : 0.25)}>Match 1/4 guide</ActionBtn>
      </div>
      <HintCard>{toy.note} Compare the orange arm with the dotted quarter-turn guide.</HintCard>
    </div>
  );
}

export default function S01SpinStatueWheelSim() {
  const [tab, setTab] = useState('wheel');
  const question = useMemo(() => {
    if (tab === 'statue') return 'How far did the statue spin around the pin — even if it faces the start again?';
    if (tab === 'foot') return 'If one heel stays glued, what shape does the other foot draw?';
    if (tab === 'toys') return 'Does this hinged toy open less than, about, or more than a quarter turn?';
    return 'When seat E comes back to the flag, was that a zero turn or a full turn?';
  }, [tab]);

  return (
    <LabShell question={question} note="A turn always spins around one fixed pin. Coming home after a full spin still counts as 1, not 0.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'statue' ? <StatueScene /> : null}
      {tab === 'foot' ? <FootScene /> : null}
      {tab === 'wheel' ? <WheelScene /> : null}
      {tab === 'toys' ? <ToysScene /> : null}
    </LabShell>
  );
}
