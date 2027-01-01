import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  LockOpen,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch09Art';
import { fmtIN } from './ch09Configs';

// ── Tab 1 presets: Place-Value Blocks (pp. 128–129) ──────────────────────────
const BLOCK_PRESETS = [
  {
    id: '62_5',
    label: '62 ÷ 5 = 12 R2',
    n: 62,
    d: 5,
    q: 12,
    r: 2,
    places: ['T', 'O'],
    zeroBeacon: false,
    trap18: false,
    steps: [
      {
        title: 'Start: 6T 2O',
        desc: '62 blocks to share equally among 5 groups.',
        pool: { h: 0, t: 6, o: 2 },
        shared: { h: 0, t: 0, o: 0 },
        qShown: { T: '?', O: '?' },
        crackNote: '',
      },
      {
        title: 'Step 1: Share Tens',
        desc: 'Share 5 tens → each group gets 1 ten. 1 ten and 2 ones stay in the pool.',
        pool: { h: 0, t: 1, o: 2 },
        shared: { h: 0, t: 1, o: 0 },
        qShown: { T: '1', O: '?' },
        crackNote: '',
      },
      {
        title: 'Step 2: Crack 1T → 10O',
        desc: '1 ten cannot split among 5, so crack it into 10 ones! Pool now has 12 ones.',
        pool: { h: 0, t: 0, o: 12 },
        shared: { h: 0, t: 1, o: 0 },
        qShown: { T: '1', O: '?' },
        crackNote: '1T → 10O (2 + 10 = 12O)',
      },
      {
        title: 'Step 3: Share Ones',
        desc: 'Share 10 ones → each group gets 2 ones! 2 ones remain (R2).',
        pool: { h: 0, t: 0, o: 2 },
        shared: { h: 0, t: 1, o: 2 },
        qShown: { T: '1', O: '2' },
        crackNote: 'Answer: 12 R2 · Check: 5 × 12 + 2 = 62',
      },
    ],
  },
  {
    id: '75_8',
    label: '75 ÷ 8 = 9 R3',
    n: 75,
    d: 8,
    q: 9,
    r: 3,
    places: ['T', 'O'],
    zeroBeacon: false,
    trap18: false,
    steps: [
      {
        title: 'Start: 7T 5O',
        desc: '75 blocks to share equally among 8 groups.',
        pool: { h: 0, t: 7, o: 5 },
        shared: { h: 0, t: 0, o: 0 },
        qShown: { T: '?', O: '?' },
        crackNote: '',
      },
      {
        title: 'Step 1: Check Tens',
        desc: 'Only 7 tens for 8 groups → 0 full tens each (leading 0 is optional!).',
        pool: { h: 0, t: 7, o: 5 },
        shared: { h: 0, t: 0, o: 0 },
        qShown: { T: '0', O: '?' },
        crackNote: 'Leading 0 in [T] is optional',
      },
      {
        title: 'Step 2: Crack 7T → 70O',
        desc: 'Crack all 7 tens into 70 ones! Pool now holds 75 ones (value conserved!).',
        pool: { h: 0, t: 0, o: 75 },
        shared: { h: 0, t: 0, o: 0 },
        qShown: { T: '0', O: '?' },
        crackNote: '7T → 70O (5 + 70 = 75O)',
      },
      {
        title: 'Step 3: Share Ones',
        desc: 'Share 72 ones → each group gets 9 ones! 3 ones remain (R3).',
        pool: { h: 0, t: 0, o: 3 },
        shared: { h: 0, t: 0, o: 9 },
        qShown: { T: '0', O: '9' },
        crackNote: 'Answer: 9 R3 · Check: 8 × 9 + 3 = 75',
      },
    ],
  },
  {
    id: '324_3',
    label: '324 ÷ 3 = 108',
    n: 324,
    d: 3,
    q: 108,
    r: 0,
    places: ['H', 'T', 'O'],
    zeroBeacon: true,
    trap18: true,
    steps: [
      {
        title: 'Start: 3H 2T 4O',
        desc: '324 blocks to share equally among 3 groups.',
        pool: { h: 3, t: 2, o: 4 },
        shared: { h: 0, t: 0, o: 0 },
        qShown: { H: '?', T: '?', O: '?' },
        crackNote: '',
      },
      {
        title: 'Step 1: Share Hundreds',
        desc: 'Share 3 hundreds → each group gets 1 hundred. Left: 2 tens and 4 ones.',
        pool: { h: 0, t: 2, o: 4 },
        shared: { h: 1, t: 0, o: 0 },
        qShown: { H: '1', T: '?', O: '?' },
        crackNote: '',
      },
      {
        title: 'Step 2: Write 0 & Crack 2T → 20O',
        desc: 'Only 2 tens for 3 groups → write 0 in [T]! Never skip the middle seat. Crack 2T into 20O → 24 ones.',
        pool: { h: 0, t: 0, o: 24 },
        shared: { h: 1, t: 0, o: 0 },
        qShown: { H: '1', T: '0', O: '?' },
        crackNote: '2T → 20O (4 + 20 = 24O)',
      },
      {
        title: 'Step 3: Share Ones',
        desc: 'Share 24 ones → each group gets 8 ones! Final share is 108 with 0 left.',
        pool: { h: 0, t: 0, o: 0 },
        shared: { h: 1, t: 0, o: 8 },
        qShown: { H: '1', T: '0', O: '8' },
        crackNote: 'Answer: 108 · Check: 3 × 108 + 0 = 324',
      },
    ],
  },
  {
    id: '306_3',
    label: '306 ÷ 3 = 102',
    n: 306,
    d: 3,
    q: 102,
    r: 0,
    places: ['H', 'T', 'O'],
    zeroBeacon: true,
    trap18: false,
    steps: [
      {
        title: 'Start: 3H 0T 6O',
        desc: '306 blocks to share equally among 3 groups.',
        pool: { h: 3, t: 0, o: 6 },
        shared: { h: 0, t: 0, o: 0 },
        qShown: { H: '?', T: '?', O: '?' },
        crackNote: '',
      },
      {
        title: 'Step 1: Share Hundreds',
        desc: 'Share 3 hundreds → each group gets 1 hundred. Left: 0 tens and 6 ones.',
        pool: { h: 0, t: 0, o: 6 },
        shared: { h: 1, t: 0, o: 0 },
        qShown: { H: '1', T: '?', O: '?' },
        crackNote: '',
      },
      {
        title: 'Step 2: Write 0 in Tens!',
        desc: 'There are 0 tens to share! Keep the placeholder 0 in the [T] box.',
        pool: { h: 0, t: 0, o: 6 },
        shared: { h: 1, t: 0, o: 0 },
        qShown: { H: '1', T: '0', O: '?' },
        crackNote: '0 tens → 0 placeholder stays!',
      },
      {
        title: 'Step 3: Share Ones',
        desc: 'Share 6 ones → each group gets 2 ones! Final share is 102 with 0 left.',
        pool: { h: 0, t: 0, o: 0 },
        shared: { h: 1, t: 0, o: 2 },
        qShown: { H: '1', T: '0', O: '2' },
        crackNote: 'Answer: 102 · Check: 3 × 102 + 0 = 306',
      },
    ],
  },
  {
    id: '136_6',
    label: '136 ÷ 6 = 22 R4',
    n: 136,
    d: 6,
    q: 22,
    r: 4,
    places: ['H', 'T', 'O'],
    zeroBeacon: false,
    trap18: false,
    steps: [
      {
        title: 'Start: 1H 3T 6O',
        desc: '136 blocks to share equally among 6 groups.',
        pool: { h: 1, t: 3, o: 6 },
        shared: { h: 0, t: 0, o: 0 },
        qShown: { H: '?', T: '?', O: '?' },
        crackNote: '',
      },
      {
        title: 'Step 1: Crack 1H → 10T & Share',
        desc: '1 hundred < 6 groups, so crack 1H → 10T (now 13 tens!). Share 12 tens → 2T each.',
        pool: { h: 0, t: 1, o: 6 },
        shared: { h: 0, t: 2, o: 0 },
        qShown: { H: '0', T: '2', O: '?' },
        crackNote: '1H → 10T (3 + 10 = 13T), then share 12T',
      },
      {
        title: 'Step 2: Crack 1T → 10O',
        desc: 'Crack the leftover 1 ten into 10 ones → pool now has 16 ones.',
        pool: { h: 0, t: 0, o: 16 },
        shared: { h: 0, t: 2, o: 0 },
        qShown: { H: '0', T: '2', O: '?' },
        crackNote: '1T → 10O (6 + 10 = 16O)',
      },
      {
        title: 'Step 3: Share Ones',
        desc: 'Share 12 ones → each group gets 2 ones! Final share is 22 with 4 left (R4).',
        pool: { h: 0, t: 0, o: 4 },
        shared: { h: 0, t: 2, o: 2 },
        qShown: { H: '0', T: '2', O: '2' },
        crackNote: 'Answer: 22 R4 · Check: 6 × 22 + 4 = 136',
      },
    ],
  },
];

// ── Tab 2 presets: Two Methods Side-by-Side (pp. 130–131) ────────────────────
const METHOD_PRESETS = [
  {
    id: 'm1',
    label: '7,032 ÷ 6',
    n: 7032,
    d: 6,
    q: 1172,
    r: 0,
    digits: ['1', '1', '7', '2'],
    zeroIdx: -1,
    rows: [
      { chunk: '1,000 × 6 = 6,000', remAfter: '1,032', longHead: '7 Th ÷ 6 = 1', longSub: '−6 → rem 1', isZero: false },
      { chunk: '100 × 6 = 600', remAfter: '432', longHead: '10 H ÷ 6 = 1', longSub: '−6 → rem 4', isZero: false },
      { chunk: '70 × 6 = 420', remAfter: '12', longHead: '43 T ÷ 6 = 7', longSub: '−42 → rem 1', isZero: false },
      { chunk: '2 × 6 = 12', remAfter: '0', longHead: '12 O ÷ 6 = 2', longSub: '−12 → rem 0', isZero: false },
    ],
  },
  {
    id: 'm2',
    label: '3,005 ÷ 5',
    n: 3005,
    d: 5,
    q: 601,
    r: 0,
    digits: ['', '6', '0', '1'],
    zeroIdx: 2,
    rows: [
      { chunk: '600 × 5 = 3,000', remAfter: '5', longHead: '30 H ÷ 5 = 6', longSub: '−30 → rem 0', isZero: false },
      { chunk: '0 × 5 = 0 (skip? NO!)', remAfter: '5', longHead: '0 T ÷ 5 = 0', longSub: '−0 → write 0!', isZero: true },
      { chunk: '1 × 5 = 5', remAfter: '0', longHead: '5 O ÷ 5 = 1', longSub: '−5 → rem 0', isZero: false },
    ],
  },
  {
    id: 'm3',
    label: '2,874 ÷ 14',
    n: 2874,
    d: 14,
    q: 205,
    r: 4,
    digits: ['', '2', '0', '5'],
    zeroIdx: 2,
    rows: [
      { chunk: '200 × 14 = 2,800', remAfter: '74', longHead: '28 H ÷ 14 = 2', longSub: '−28 → rem 0', isZero: false },
      { chunk: '0 × 14 = 0 (keep 0!)', remAfter: '74', longHead: '7 T < 14 → 0', longSub: '−0 → write 0!', isZero: true },
      { chunk: '5 × 14 = 70', remAfter: '4', longHead: '74 O ÷ 14 = 5', longSub: '−70 → rem 4', isZero: false },
    ],
  },
  {
    id: 'm4',
    label: '9,805 ÷ 32',
    n: 9805,
    d: 32,
    q: 306,
    r: 13,
    digits: ['', '3', '0', '6'],
    zeroIdx: 2,
    rows: [
      { chunk: '300 × 32 = 9,600', remAfter: '205', longHead: '98 H ÷ 32 = 3', longSub: '−96 → rem 2', isZero: false },
      { chunk: '0 × 32 = 0 (keep 0!)', remAfter: '205', longHead: '20 T < 32 → 0', longSub: '−0 → write 0!', isZero: true },
      { chunk: '6 × 32 = 192', remAfter: '13', longHead: '205 O ÷ 32 = 6', longSub: '−192 → rem 13', isZero: false },
    ],
  },
];

// ── Tab 3 presets: Missing-Digit Exact Divisions (p. 131-inspired) ───────────
const MISSING_PUZZLES = [
  {
    id: 'p1',
    label: '4_0 ÷ 4 = 1_0',
    classicText: '480 ÷ 4 = 120',
    hasSecondDigit: true,
    divisor: 4,
    makeDividend: (a) => 400 + a * 10,
    makeQuotient: (_a, b) => 100 + b * 10,
    classicA: 8,
    classicB: 2,
    patternA: ['4', 'A', '0'],
    patternB: ['1', 'B', '0'],
  },
  {
    id: 'p2',
    label: '9_6 ÷ 3 = 3_2',
    classicText: '906 ÷ 3 = 302',
    hasSecondDigit: true,
    divisor: 3,
    makeDividend: (a) => 900 + a * 10 + 6,
    makeQuotient: (_a, b) => 300 + b * 10 + 2,
    classicA: 0,
    classicB: 0,
    patternA: ['9', 'A', '6'],
    patternB: ['3', 'B', '2'],
  },
  {
    id: 'p3',
    label: '40_ ÷ 20 = 20',
    classicText: '400 ÷ 20 = 20',
    hasSecondDigit: false,
    divisor: 20,
    makeDividend: (a) => 400 + a,
    makeQuotient: () => 20,
    classicA: 0,
    classicB: 0,
    patternA: ['4', '0', 'A'],
    patternB: ['2', '0'],
  },
  {
    id: 'p4',
    label: '100_ ÷ 50 = 20',
    classicText: '1,000 ÷ 50 = 20',
    hasSecondDigit: false,
    divisor: 50,
    makeDividend: (a) => 1000 + a,
    makeQuotient: () => 20,
    classicA: 0,
    classicB: 0,
    patternA: ['1', '0', '0', 'A'],
    patternB: ['2', '0'],
  },
];

function BlockCluster({ h, t, o }) {
  // Show compact visual flats/rods/ones with exact counts (never clip large counts!)
  const tensBundles = o >= 20 ? Math.floor(o / 10) : 0;
  const looseOnes = o >= 20 ? o % 10 : o;

  return (
    <div className="flex flex-wrap items-end justify-center gap-3 py-1">
      {/* Hundreds flats */}
      {h > 0 ? (
        <div className="flex flex-col items-center gap-1">
          <div className="flex flex-wrap justify-center gap-1.5">
            {Array.from({ length: h }, (_, i) => (
              <div
                key={i}
                className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-teal-700 bg-teal-500/90 font-mono text-[11px] font-extrabold text-white shadow-2xs"
              >
                100
              </div>
            ))}
          </div>
          <span className="text-[11px] font-bold text-teal-800">{h}H ({h * 100})</span>
        </div>
      ) : null}

      {/* Tens rods */}
      {t > 0 ? (
        <div className="flex flex-col items-center gap-1">
          <div className="flex flex-wrap justify-center gap-1">
            {Array.from({ length: t }, (_, i) => (
              <div
                key={i}
                className="flex h-12 w-4 items-center justify-center rounded-md border border-amber-700 bg-amber-400 text-[9px] font-extrabold text-amber-950 shadow-2xs"
                title="10"
              >
                10
              </div>
            ))}
          </div>
          <span className="text-[11px] font-bold text-amber-900">{t}T ({t * 10})</span>
        </div>
      ) : null}

      {/* Ones cubes (or neat 10-packs when >= 20) */}
      {o > 0 ? (
        <div className="flex flex-col items-center gap-1">
          <div className="flex max-w-[260px] flex-wrap items-end justify-center gap-1">
            {Array.from({ length: tensBundles }, (_, i) => (
              <div
                key={`b-${i}`}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-sky-700 bg-sky-200 font-mono text-[10px] font-extrabold text-sky-950"
                title="10 ones"
              >
                10o
              </div>
            ))}
            {Array.from({ length: looseOnes }, (_, i) => (
              <div
                key={`o-${i}`}
                className="h-4.5 w-4.5 rounded-sm border border-sky-700 bg-sky-400 shadow-2xs"
                title="1"
              />
            ))}
          </div>
          <span className="text-[11px] font-bold text-sky-900">{o}O ({o})</span>
        </div>
      ) : null}

      {h === 0 && t === 0 && o === 0 ? (
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
          Empty — 0 blocks left!
        </span>
      ) : null}
    </div>
  );
}

function PlaceValueBlocksTab() {
  const [presetId, setPresetId] = useState('324_3');
  const [stepIdx, setStepIdx] = useState(0);
  const [trapClicked, setTrapClicked] = useState(false);

  const preset = BLOCK_PRESETS.find((p) => p.id === presetId) || BLOCK_PRESETS[0];
  const step = preset.steps[stepIdx];

  const poolValue = step.pool.h * 100 + step.pool.t * 10 + step.pool.o;
  const perGroup = step.shared.h * 100 + step.shared.t * 10 + step.shared.o;
  const sharedValue = perGroup * preset.d;
  const totalConserved = poolValue + sharedValue;

  function choosePreset(id) {
    setPresetId(id);
    setStepIdx(0);
    setTrapClicked(false);
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Presets */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {BLOCK_PRESETS.map((p) => (
          <Pill key={p.id} active={presetId === p.id} onClick={() => choosePreset(p.id)}>
            {p.label}
          </Pill>
        ))}
      </div>

      {/* Main visual scene */}
      <Scene className="p-3.5 sm:p-4">
        {/* Top row: Quotient Place-Value Boxes + step badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              {step.title}
            </div>
            <p className="mt-0.5 text-xs font-semibold text-slate-800 sm:text-sm">
              {step.desc}
            </p>
          </div>

          {/* [H][T][O] boxes */}
          <div className="flex items-end gap-1.5">
            <span className="pb-2 font-mono text-xs font-bold text-slate-500">
              {preset.n} ÷ {preset.d} =
            </span>
            {preset.places.map((pl) => {
              const digit = step.qShown[pl];
              const isZeroBeacon =
                preset.zeroBeacon && pl === 'T' && (digit === '0' || trapClicked);
              return (
                <div key={pl} className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-extrabold text-slate-500">[{pl}]</span>
                  <div
                    className={`flex h-11 min-w-[2.75rem] items-center justify-center rounded-xl border-2 px-2 font-mono text-xl font-extrabold transition-all ${
                      isZeroBeacon
                        ? 'animate-pulse border-amber-500 bg-amber-100 text-amber-950 ring-2 ring-amber-300'
                        : digit === '?'
                        ? 'border-dashed border-slate-300 bg-slate-50 text-slate-400'
                        : 'border-teal-700 bg-teal-50 text-teal-900'
                    }`}
                  >
                    {digit}
                  </div>
                </div>
              );
            })}
            {preset.r > 0 && stepIdx === 3 ? (
              <div className="flex flex-col items-center gap-1 pl-1">
                <span className="text-[10px] font-extrabold text-amber-700">Rem</span>
                <div className="flex h-11 items-center justify-center rounded-xl border-2 border-amber-500 bg-amber-100 px-2.5 font-mono text-sm font-extrabold text-amber-950">
                  R{preset.r}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Zero-in-the-middle pulsing beacon banner */}
        {preset.zeroBeacon && (stepIdx >= 2 || trapClicked) ? (
          <div className="mt-2.5 flex justify-center">
            <span className="inline-flex animate-pulse items-center gap-1.5 rounded-full border-2 border-amber-400 bg-amber-100 px-3.5 py-1 text-xs font-extrabold text-amber-950 shadow-2xs sm:text-sm">
              <AlertTriangle className="h-4 w-4 text-amber-700" aria-hidden="true" />
              Write 0 in tens
            </span>
          </div>
        ) : null}

        {/* Pool + Each Group visual */}
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Unshared Pool</span>
              <span className="font-mono text-slate-900">Value = {poolValue}</span>
            </div>
            <div className="mt-2 flex min-h-[76px] items-center justify-center">
              <BlockCluster h={step.pool.h} t={step.pool.t} o={step.pool.o} />
            </div>
            {step.crackNote ? (
              <div className="mt-2 text-center">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 border border-amber-200">
                  {step.crackNote}
                </span>
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-3">
            <div className="flex items-center justify-between text-xs font-bold text-teal-900">
              <span>Each of the {preset.d} Groups Gets</span>
              <span className="font-mono text-teal-900">
                {preset.d} × {perGroup} = {sharedValue}
              </span>
            </div>
            <div className="mt-2 flex min-h-[76px] items-center justify-center">
              {perGroup === 0 ? (
                <span className="text-xs font-medium text-slate-500">
                  Nothing shared yet — tap Step 1!
                </span>
              ) : (
                <BlockCluster h={step.shared.h} t={step.shared.t} o={step.shared.o} />
              )}
            </div>
          </div>
        </div>

        {/* Total value conservation strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 font-mono text-xs font-bold text-emerald-950">
          <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <span>Blocks conserved:</span>
          <span>
            {sharedValue} (shared) + {poolValue} (pool) = {totalConserved}
          </span>
          <span className="rounded-full bg-emerald-200 px-2 py-0.5 text-[11px]">
            = {preset.n} ✓
          </span>
        </div>
      </Scene>

      {/* Step controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            setStepIdx(0);
            setTrapClicked(false);
          }}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
        {[1, 2, 3].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setStepIdx(idx);
              setTrapClicked(false);
            }}
            className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1 rounded-xl border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
              stepIdx === idx
                ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                : 'border-teal-700/25 bg-white text-teal-800 hover:bg-teal-50'
            }`}
          >
            Step {idx}
            {idx < 3 ? <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /> : null}
          </button>
        ))}
        {preset.trap18 ? (
          <button
            type="button"
            onClick={() => setTrapClicked(true)}
            className="min-h-[42px] cursor-pointer rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 sm:text-sm"
          >
            Write 18?
          </button>
        ) : null}
      </div>

      {trapClicked ? (
        <CoachTip tone="oops" title="Write 0 in tens">
          3 × 18 = 54 ≠ 324. Keep <strong>0</strong> in [T] → <strong>108</strong>.
        </CoachTip>
      ) : null}
    </div>
  );
}

function TwoMethodsTab() {
  const [presetId, setPresetId] = useState('m2');
  const [activeRow, setActiveRow] = useState(null);

  const preset = METHOD_PRESETS.find((p) => p.id === presetId) || METHOD_PRESETS[0];

  function selectPreset(id) {
    setPresetId(id);
    setActiveRow(null);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {METHOD_PRESETS.map((p) => (
          <Pill key={p.id} active={presetId === p.id} onClick={() => selectPreset(p.id)}>
            {p.label}
          </Pill>
        ))}
      </div>

      {/* Synced panels */}
      <div className="grid gap-3 md:grid-cols-2">
        {/* Left: Chunk / Partial Quotients */}
        <Scene className="p-3.5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900">Chunk / Partial Quotients</h3>
            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-900">
              Big Jumps
            </span>
          </div>
          <div className="mt-2.5 flex flex-col gap-2">
            {preset.rows.map((row, idx) => {
              const selected = activeRow === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveRow(selected ? null : idx)}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-left font-mono text-xs font-bold transition-all sm:text-[13px] ${
                    selected
                      ? 'border-teal-600 bg-teal-50 ring-2 ring-teal-200'
                      : row.isZero
                      ? 'border-amber-300 bg-amber-50/90 hover:bg-amber-100/70'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className={row.isZero ? 'text-amber-950' : 'text-slate-900'}>
                    {row.chunk}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
                    rem {row.remAfter}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-2.5 rounded-xl bg-slate-50 px-3 py-2 text-center font-mono text-xs font-extrabold text-teal-900">
            Sum = {fmtIN(preset.q)}
            {preset.r > 0 ? ` · R${preset.r}` : ' · R0'}
          </div>
        </Scene>

        {/* Right: Place-Value Long Division [Th][H][T][O] */}
        <Scene className="p-3.5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900">Place-Value Long Division</h3>
            <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-900">
              {fmtIN(preset.n)} ÷ {preset.d}
            </span>
          </div>

          {/* [Th][H][T][O] Header */}
          <div className="mt-2.5 flex justify-center gap-1.5">
            {['Th', 'H', 'T', 'O'].map((col, idx) => {
              const dig = preset.digits[idx];
              const isZero = idx === preset.zeroIdx;
              return (
                <div key={col} className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-extrabold text-slate-500">[{col}]</span>
                  <div
                    className={`flex h-10 w-11 items-center justify-center rounded-xl border-2 font-mono text-lg font-extrabold ${
                      isZero
                        ? 'border-amber-500 bg-amber-100 text-amber-950 ring-2 ring-amber-200'
                        : dig === ''
                        ? 'border-dashed border-slate-200 bg-slate-50 text-slate-300'
                        : 'border-teal-700 bg-teal-50 text-teal-900'
                    }`}
                  >
                    {dig || '·'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Synced step rows */}
          <div className="mt-2.5 flex flex-col gap-2">
            {preset.rows.map((row, idx) => {
              const selected = activeRow === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveRow(selected ? null : idx)}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-left font-mono text-xs font-bold transition-all sm:text-[13px] ${
                    selected
                      ? 'border-teal-600 bg-teal-50 ring-2 ring-teal-200'
                      : row.isZero
                      ? 'border-amber-300 bg-amber-50/90 hover:bg-amber-100/70'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className={row.isZero ? 'text-amber-950' : 'text-slate-900'}>
                    {row.longHead}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] ${
                      row.isZero
                        ? 'bg-amber-200 text-amber-950'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {row.longSub}
                  </span>
                </button>
              );
            })}
          </div>
        </Scene>
      </div>

      {/* Verification strip */}
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 font-mono text-xs font-bold tabular-nums text-emerald-950 sm:text-sm">
        <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
        <span>Verify:</span>
        <span>
          {preset.d} × {fmtIN(preset.q)} + {preset.r} = {fmtIN(preset.d * preset.q + preset.r)}
        </span>
        <span className="rounded-full bg-emerald-200 px-2 py-0.5 text-[11px]">
          = {fmtIN(preset.n)} ✓
        </span>
      </div>
    </div>
  );
}

function MissingAndLockTab() {
  const [puzzleId, setPuzzleId] = useState('p1');
  const [digitA, setDigitA] = useState(8);
  const [digitB, setDigitB] = useState(2);
  const [lockN, setLockN] = useState(200);

  const puzzle = MISSING_PUZZLES.find((p) => p.id === puzzleId) || MISSING_PUZZLES[0];
  const dividend = puzzle.makeDividend(digitA);
  const quotient = puzzle.makeQuotient(digitA, digitB);
  const product = puzzle.divisor * quotient;
  const isExact = dividend === product;
  const remIfTrueDiv = dividend % puzzle.divisor;

  const clue1Ok = lockN % 5 === 0 && lockN / 5 === 42;
  const clue2Ok = lockN * 2 === 420;
  const unlocked = clue1Ok && clue2Ok;

  function choosePuzzle(id) {
    const next = MISSING_PUZZLES.find((p) => p.id === id) || MISSING_PUZZLES[0];
    setPuzzleId(id);
    setDigitA(next.classicA);
    setDigitB(next.classicB);
  }

  return (
    <div className="grid gap-3.5 md:grid-cols-2">
      {/* Card 1: Missing-Digit Exact Divisions */}
      <Scene className="flex flex-col gap-3 p-3.5 sm:p-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Missing Digits (R = 0)
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {MISSING_PUZZLES.map((p) => (
            <Pill key={p.id} active={puzzleId === p.id} onClick={() => choosePuzzle(p.id)}>
              {p.label}
            </Pill>
          ))}
        </div>

        {/* Equation display */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-3 font-mono text-lg font-extrabold text-slate-900">
          {puzzle.patternA.map((ch, idx) =>
            ch === 'A' ? (
              <span
                key={`a-${idx}`}
                className="inline-flex h-10 w-9 items-center justify-center rounded-lg border-2 border-teal-600 bg-teal-50 text-teal-900"
              >
                {digitA}
              </span>
            ) : (
              <span key={`a-${idx}`}>{ch}</span>
            ),
          )}
          <span className="px-1 text-slate-500">÷</span>
          <span>{puzzle.divisor}</span>
          <span className="px-1 text-slate-500">=</span>
          {puzzle.patternB.map((ch, idx) =>
            ch === 'B' ? (
              <span
                key={`b-${idx}`}
                className="inline-flex h-10 w-9 items-center justify-center rounded-lg border-2 border-amber-500 bg-amber-50 text-amber-950"
              >
                {digitB}
              </span>
            ) : (
              <span key={`b-${idx}`}>{ch}</span>
            ),
          )}
        </div>

        {/* Digit pickers */}
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1">
            <span className="mr-1 text-xs font-bold text-teal-800">Pick A:</span>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDigitA(d)}
                className={`h-8 w-8 cursor-pointer rounded-lg border font-mono text-xs font-bold ${
                  digitA === d
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {puzzle.hasSecondDigit ? (
            <div className="flex flex-wrap items-center justify-center gap-1">
              <span className="mr-1 text-xs font-bold text-amber-800">Pick B:</span>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDigitB(d)}
                  className={`h-8 w-8 cursor-pointer rounded-lg border font-mono text-xs font-bold ${
                    digitB === d
                      ? 'border-amber-600 bg-amber-500 text-amber-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Live exactness check */}
        <div
          className={`flex flex-wrap items-center justify-center gap-2 rounded-xl border px-3 py-2 font-mono text-xs font-bold ${
            isExact
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-amber-300 bg-amber-50 text-amber-950'
          }`}
        >
          <span>
            {puzzle.divisor} × {quotient} = {fmtIN(product)}
          </span>
          {isExact ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-200 px-2 py-0.5 text-[11px]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Exact! R = 0
            </span>
          ) : (
            <span className="rounded-full bg-amber-200 px-2 py-0.5 text-[11px]">
              Needs {fmtIN(dividend)} (R = {remIfTrueDiv})
            </span>
          )}
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setDigitA(puzzle.classicA);
              setDigitB(puzzle.classicB);
            }}
            className="cursor-pointer rounded-full border border-slate-300 bg-white px-3 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-50"
          >
            Show classic: {puzzle.classicText}
          </button>
        </div>
      </Scene>

      {/* Card 2: Mystery 3-Digit Lock (210) */}
      <Scene className="flex flex-col gap-3 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900">Mystery 3-Digit Lock</h3>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              unlocked
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {unlocked ? (
              <>
                <LockOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Unlocked!
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Locked
              </>
            )}
          </span>
        </div>

        {/* Dial display */}
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white py-3">
          <button
            type="button"
            onClick={() => setLockN((v) => Math.max(100, v - 10))}
            className="h-10 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            −10
          </button>
          <button
            type="button"
            onClick={() => setLockN((v) => Math.max(100, v - 1))}
            className="h-10 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            −1
          </button>
          <div
            className={`flex h-14 min-w-[5.5rem] items-center justify-center rounded-2xl border-2 font-mono text-2xl font-extrabold tabular-nums transition-all ${
              unlocked
                ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200'
                : 'border-slate-300 bg-slate-50 text-slate-900'
            }`}
          >
            {lockN}
          </div>
          <button
            type="button"
            onClick={() => setLockN((v) => Math.min(500, v + 1))}
            className="h-10 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            +1
          </button>
          <button
            type="button"
            onClick={() => setLockN((v) => Math.min(500, v + 10))}
            className="h-10 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            +10
          </button>
        </div>

        {/* Quick chips */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {[105, 200, 210, 420].map((val) => (
            <Pill key={val} active={lockN === val} onClick={() => setLockN(val)}>
              {val}
            </Pill>
          ))}
        </div>

        {/* Clue checks */}
        <div className="flex flex-col gap-2">
          <div
            className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold ${
              clue1Ok
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            <span className="font-mono">Clue 1: N ÷ 5 = 42</span>
            <span className="font-mono">
              {lockN} ÷ 5 = {Math.floor(lockN / 5)}
              {lockN % 5 > 0 ? ` R${lockN % 5}` : ''} {clue1Ok ? '✓' : '✗'}
            </span>
          </div>
          <div
            className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold ${
              clue2Ok
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            <span className="font-mono">Clue 2: N × 2 = 420</span>
            <span className="font-mono">
              {lockN} × 2 = {lockN * 2} {clue2Ok ? '✓' : '✗'}
            </span>
          </div>
        </div>

        {unlocked ? (
          <CoachTip tone="aha" title="Unlocked">
            210 ÷ 5 = 42 · 210 × 2 = 420.
          </CoachTip>
        ) : null}
      </Scene>
    </div>
  );
}

export default function S04ZeroMiddleDividerSim() {
  const [tab, setTab] = useState('blocks');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'blocks'} onClick={() => setTab('blocks')}>
          Place-Value Blocks
        </Pill>
        <Pill active={tab === 'methods'} onClick={() => setTab('methods')}>
          Two Methods Side-by-Side
        </Pill>
        <Pill active={tab === 'missing'} onClick={() => setTab('missing')}>
          Missing Digits &amp; 210 Lock
        </Pill>
      </div>

      {tab === 'blocks' ? (
        <PlaceValueBlocksTab />
      ) : tab === 'methods' ? (
        <TwoMethodsTab />
      ) : (
        <MissingAndLockTab />
      )}
    </LabShell>
  );
}
