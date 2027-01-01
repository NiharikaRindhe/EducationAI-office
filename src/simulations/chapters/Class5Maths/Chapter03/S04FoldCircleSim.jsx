import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { fmtTurn } from './ch03Configs';
import {
  ActionBtn,
  Chip,
  HintCard,
  Pin,
  Ray,
  SweepWedge,
  TabRow,
  TickRing,
} from './Ch03Art';
import { useAnimatedNumber } from './ch03Geom';

const TABS = [
  { id: 'eight', label: 'Fold 8ths' },
  { id: 'six', label: 'Fold 6ths' },
  { id: 'twelve', label: 'Halve to 12ths' },
  { id: 'rewind', label: 'Rewind Turn' },
];

function FoldEight() {
  const [folds, setFolds] = useState(0);
  const [open, setOpen] = useState(false);
  const [snap, setSnap] = useState(0);
  const parts = open ? 8 : 2 ** folds;
  const shownParts = useAnimatedNumber(open ? 8 : Math.max(1, parts), 400);

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Folding a circle into eighths">
          <rect width="640" height="340" fill="#eff6ff" />
          <circle cx="230" cy="176" r="120" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3" />
          {open
            ? Array.from({ length: 8 }, (_, i) => (
                <SweepWedge key={i} cx={230} cy={176} r={118} startTurns={i / 8} sweepTurns={1 / 8} fill={i % 2 ? '#93c5fd' : '#60a5fa'} opacity={0.85} />
              ))
            : (
              <SweepWedge cx={230} cy={176} r={118} startTurns={0} sweepTurns={1 / Math.max(1, 2 ** folds)} fill="#3b82f6" opacity={0.55} />
            )}
          {open ? <TickRing cx={230} cy={176} r={120} parts={8} color="#1e3a8a" /> : null}
          <Pin cx={230} cy={176} />
          <text x="230" y="36" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e3a8a">
            {open ? 'Unfolded: 8 equal slices' : `Folded packet: ${fmtTurn(1, Math.max(1, 2 ** folds))} of the circle`}
          </text>
          <g transform="translate(480 176)">
            <text x="0" y="-70" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e40af">Wedge tray</text>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${-40 + i * 18} ${-20 + i * 8})`}>
                <path d="M0 0 L70 0 A70 70 0 0 1 49.5 49.5 Z" fill={i < snap ? '#f59e0b' : '#fde68a'} stroke="#b45309" />
              </g>
            ))}
            <text x="0" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">
              {snap === 0 ? 'Snap 1/8 wedges' : snap === 1 ? 'One 1/8' : snap === 2 ? 'Two 1/8 = 2/8 = 1/4' : 'Three 1/8 = 3/8'}
            </text>
          </g>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn disabled={folds >= 3 || open} onClick={() => setFolds((f) => Math.min(3, f + 1))}>Fold</ActionBtn>
        <ActionBtn disabled={folds < 3} tone="amber" onClick={() => setOpen(true)}>Unfold</ActionBtn>
        <ActionBtn disabled={!open} onClick={() => setSnap((s) => Math.min(3, s + 1))}>Snap slice</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setFolds(0); setOpen(false); setSnap(0); }}>Reset</ActionBtn>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Chip>Folds: {folds} / 3</Chip>
        <Chip color="#1e40af" bg="#dbeafe">{open ? '2/8 = 1/4 · 4/8 = 1/2 · 6/8 = 3/4' : `Now ${Math.round(shownParts)} visible part(s)`}</Chip>
      </div>
      <HintCard>Three folds make 8 equal slices. Two 1/8 wedges match one 2/8 wedge, and three 1/8 wedges make 3/8.</HintCard>
    </div>
  );
}

function FoldSix() {
  const [step, setStep] = useState(0);
  const labels = ['Whole circle', 'Folded in half', 'Each half split into 3 → 6 slices'];
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Folding a circle into sixths">
          <rect width="640" height="340" fill="#ecfdf5" />
          <circle cx="320" cy="176" r="120" fill="#d1fae5" stroke="#047857" strokeWidth="3" />
          {step >= 2
            ? Array.from({ length: 6 }, (_, i) => (
                <SweepWedge key={i} cx={320} cy={176} r={118} startTurns={i / 6} sweepTurns={1 / 6} fill={i % 2 ? '#6ee7b7' : '#34d399'} opacity={0.9} />
              ))
            : step === 1
              ? <SweepWedge cx={320} cy={176} r={118} startTurns={0} sweepTurns={0.5} fill="#10b981" opacity={0.55} />
              : null}
          {step >= 2 ? <TickRing cx={320} cy={176} r={120} parts={6} color="#065f46" /> : null}
          <Pin cx={320} cy={176} />
          <text x="320" y="36" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065f46">{labels[step]}</text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn disabled={step >= 2} onClick={() => setStep((s) => s + 1)}>Fold / split</ActionBtn>
        <ActionBtn tone="white" onClick={() => setStep(0)}>Reset</ActionBtn>
      </div>
      <HintCard>Half the circle is 3/6. The whole circle is 6/6. Two slices make 2/6, and four slices make 4/6.</HintCard>
    </div>
  );
}

function TwelveMode() {
  const [halved, setHalved] = useState(false);
  const [fit, setFit] = useState(0);
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Halving a sixth to make twelfths">
          <rect width="640" height="340" fill="#fdf2f8" />
          <circle cx="220" cy="176" r="110" fill="#fce7f3" stroke="#be185d" strokeWidth="3" />
          <SweepWedge cx={220} cy={176} r={108} startTurns={0} sweepTurns={1 / 6} fill="#f472b6" opacity={0.8} />
          {halved ? <Ray cx={220} cy={176} turns={1 / 12} length={108} color="#9d174d" width={3} /> : null}
          <Pin cx={220} cy={176} />
          <text x="220" y="36" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9d174d">One 1/6 slice</text>
          <circle cx="460" cy="176" r="90" fill="#fff" stroke="#0f766e" strokeWidth="3" />
          <SweepWedge cx={460} cy={176} r={88} startTurns={0} sweepTurns={0.25} fill="#99f6e4" opacity={0.7} />
          {Array.from({ length: fit }, (_, i) => (
            <SweepWedge key={i} cx={460} cy={176} r={88} startTurns={i / 12} sweepTurns={1 / 12} fill="#db2777" opacity={0.55} />
          ))}
          <Pin cx={460} cy={176} />
          <text x="460" y="36" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f766e">Square 1/4 corner</text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn onClick={() => setHalved(true)}>Halve the 1/6 slice</ActionBtn>
        <ActionBtn disabled={!halved} tone="amber" onClick={() => setFit((n) => Math.min(3, n + 1))}>Fit a 1/12</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setHalved(false); setFit(0); }}>Reset</ActionBtn>
      </div>
      <HintCard>
        Half of 1/6 is 1/12. A 1/12 slice is smaller than 1/6, even though 12 is bigger than 6. Three 1/12 wedges fill a square 1/4.
      </HintCard>
    </div>
  );
}

function RewindMode() {
  const [preset, setPreset] = useState({ turn: 0.25, dir: 'CW', label: '1/4' });
  const [showDir, setShowDir] = useState(true);
  const [rewound, setRewound] = useState(false);
  const endTurns = 0.25;
  const signed = preset.dir === 'CW' ? -preset.turn : preset.turn;
  const startTurns = endTurns - signed;
  const shown = useAnimatedNumber(rewound ? startTurns : endTurns, 640);
  const ghostA = endTurns - (-preset.turn);
  const ghostB = endTurns - preset.turn;

  const presets = [
    { turn: 0.5, dir: 'CW', label: '1/2' },
    { turn: 0.125, dir: 'CW', label: '1/8 CW' },
    { turn: 0.125, dir: 'ACW', label: '1/8 ACW' },
    { turn: 0.25, dir: 'CW', label: '1/4 CW' },
    { turn: 0.25, dir: 'ACW', label: '1/4 ACW' },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setPreset(p); setRewound(false); setShowDir(true); }}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold ${
              preset.label === p.label ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-200 bg-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <Scene>
        <svg viewBox="0 0 640 340" className="h-auto w-full" role="img" aria-label="Rewind a turn to find the start arrow">
          <rect width="640" height="340" fill="#fff7ed" />
          <circle cx="320" cy="176" r="118" fill="#fff" stroke="#fdba74" strokeWidth="3" />
          <Ray cx={320} cy={176} turns={endTurns} length={120} color="#c2410c" width={5} label="Finish" />
          {!showDir && preset.turn !== 0.5 ? (
            <>
              <Ray cx={320} cy={176} turns={ghostA} length={100} color="#94a3b8" width={3} dashed label="?" />
              <Ray cx={320} cy={176} turns={ghostB} length={100} color="#94a3b8" width={3} dashed label="?" />
            </>
          ) : (
            <Ray cx={320} cy={176} turns={shown} length={120} color="#0f766e" width={5} label={rewound ? 'Start' : 'Now'} />
          )}
          <Pin cx={320} cy={176} />
          <text x="320" y="36" textAnchor="middle" fontSize="14" fontWeight="800" fill="#9a3412">
            Turn {preset.label.replace(' CW', '').replace(' ACW', '')} {showDir ? preset.dir : '· direction hidden'}
          </text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone="white" onClick={() => { setShowDir(false); setRewound(false); }}>Hide CW / ACW</ActionBtn>
        <ActionBtn onClick={() => { setShowDir(true); setRewound(true); }}>Rewind!</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setShowDir(true); setRewound(false); }}>Show finish only</ActionBtn>
      </div>
      {!showDir && preset.turn !== 0.5 ? (
        <HintCard tone="rose">Without CW or ACW, two ghost arrows sit on opposite sides of the finish ray. Direction is required.</HintCard>
      ) : rewound ? (
        <HintCard tone="teal">Rewound {preset.dir}: the teal arrow is the one true start. A half turn ends opposite the start either way.</HintCard>
      ) : (
        <HintCard>The finish arrow is known. Rewind by the same turn in the opposite direction to recover the start.</HintCard>
      )}
    </div>
  );
}

export default function S04FoldCircleSim() {
  const [tab, setTab] = useState('eight');
  const question = useMemo(() => {
    if (tab === 'six') return 'If you fold a circle in half and split each half into 3, how many equal slices appear?';
    if (tab === 'twelve') return 'Is a 1/12 slice bigger or smaller than a 1/6 slice?';
    if (tab === 'rewind') return 'Can you find the starting arrow if you know the finish, the turn size, and the direction?';
    return 'What happens when three folds turn one circle into eight equal measuring slices?';
  }, [tab]);

  return (
    <LabShell question={question} note="Equal folds keep the same centre and the same radius. To rewind a turn, you must know clockwise or anti-clockwise.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'eight' ? <FoldEight /> : null}
      {tab === 'six' ? <FoldSix /> : null}
      {tab === 'twelve' ? <TwelveMode /> : null}
      {tab === 'rewind' ? <RewindMode /> : null}
    </LabShell>
  );
}
