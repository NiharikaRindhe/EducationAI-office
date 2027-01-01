import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bike,
  CheckCircle2,
  Droplets,
  IceCreamCone,
  IndianRupee,
  Package,
  Sparkles,
  Store,
  Ticket,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch09Art';
import { fmtIN, BOOKSHELF_PARTS, DETECTIVE_CARDS, MUNSHI_LEDGER } from './ch09Configs';

const TABS = [
  { id: 'farm', label: 'Farm & Money' },
  { id: 'trips', label: 'Trips & Workshop' },
  { id: 'detective', label: 'Missing Clue & Ledger' },
  { id: 'practice', label: 'Quick Practice' },
];

const FARM_STORIES = [
  { id: 'sofia', label: 'Sofia ₹520' },
  { id: 'picnic', label: 'Picnic Share' },
  { id: 'oil', label: 'Oil Factory' },
  { id: 'coir', label: 'Coir Sales' },
  { id: 'ibrahim', label: 'Ibrahim Stall' },
];

const TRIP_STORIES = [
  { id: 'puppet', label: 'Puppet Shows' },
  { id: 'icecream', label: 'Ice Cream' },
  { id: 'biscuits', label: 'Trip Biscuits' },
  { id: 'rally', label: 'Cycle Rally' },
  { id: 'shelf', label: 'Bookshelf Workshop' },
];

const SOFIA_A_OPTIONS = [0, 2, 4, 6, 8, 10];

const QUICK_PROBLEMS = [
  {
    id: 'q1',
    label: '506 ÷ 5',
    n: 506,
    d: 5,
    q: 101,
    r: 1,
    hasInternalZero: true,
    steps: [
      { label: 'Hundreds', expr: '5 hundreds ÷ 5 = 1 hundred', chunk: '500', left: 6, qPart: '100' },
      { label: 'Tens (0!)', expr: '0 tens ÷ 5 = 0 tens — keep the zero!', chunk: '0', left: 6, qPart: '00', zero: true },
      { label: 'Ones', expr: '6 ones ÷ 5 = 1 one, 1 left over', chunk: '5', left: 1, qPart: '1' },
    ],
    tip: 'Don’t drop the middle 0! 5 × 11 = 55, but 5 × 101 = 505 (+ 1 = 506).',
  },
  {
    id: 'q2',
    label: '8,704 ÷ 32',
    n: 8704,
    d: 32,
    q: 272,
    r: 0,
    hasInternalZero: false,
    steps: [
      { label: '200s chunk', expr: '32 × 200 = 6,400', chunk: '6,400', left: 2304, qPart: '200' },
      { label: '70s chunk', expr: '32 × 70 = 2,240', chunk: '2,240', left: 64, qPart: '70' },
      { label: '2s chunk', expr: '32 × 2 = 64 — exact fit!', chunk: '64', left: 0, qPart: '2' },
    ],
    tip: 'Exact division means R = 0. Check: 32 × 272 = 8,704.',
  },
  {
    id: 'q3',
    label: '5,074 ÷ 21',
    n: 5074,
    d: 21,
    q: 241,
    r: 13,
    hasInternalZero: false,
    steps: [
      { label: '200s chunk', expr: '21 × 200 = 4,200', chunk: '4,200', left: 874, qPart: '200' },
      { label: '40s chunk', expr: '21 × 40 = 840', chunk: '840', left: 34, qPart: '40' },
      { label: '1s chunk', expr: '21 × 1 = 21, leaving 13', chunk: '21', left: 13, qPart: '1' },
    ],
    tip: 'Remainder 13 is less than divisor 21 (0 ≤ 13 < 21), so we stop!',
  },
];

const LEDGER_GRAND_TOTAL = 9185;

// --- Tab 1: Farm & Money ---

function SofiaNotesView() {
  const [n50, setN50] = useState(4);
  const [found, setFound] = useState([4]);

  const rem = 520 - 50 * n50;
  const n20 = rem / 20;
  const totalNotes = n50 + n20;
  const isFewest = n50 === 10;

  function pick(count) {
    setN50(count);
    setFound((prev) => (prev.includes(count) ? prev : [...prev, count].sort((x, y) => x - y)));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-bold text-slate-600">₹50 notes:</span>
        {SOFIA_A_OPTIONS.map((opt) => (
          <Pill key={opt} active={n50 === opt} onClick={() => pick(opt)}>
            {opt} {opt === 10 ? '★' : found.includes(opt) ? '✓' : ''}
          </Pill>
        ))}
      </div>

      <Scene className="p-3 sm:p-4">
        <svg
          viewBox="0 0 640 205"
          className="mx-auto h-auto w-full max-w-[640px]"
          role="img"
          aria-label={`${n50} fifty-rupee notes and ${n20} twenty-rupee notes totaling 520 rupees`}
        >
          {/* Left bank: ₹50 notes */}
          <rect x="20" y="16" width="275" height="140" rx="14" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1.5" />
          <text x="157" y="39" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f766e">
            ₹50 notes: {n50} × ₹50 = ₹{fmtIN(50 * n50)}
          </text>
          {n50 === 0 ? (
            <text x="157" y="100" textAnchor="middle" fontSize="13" fontWeight="600" fill="#64748b">
              0 notes of ₹50 (still valid!)
            </text>
          ) : (
            Array.from({ length: n50 }).map((_, i) => {
              const col = i % 5;
              const row = Math.floor(i / 5);
              const x = 36 + col * 49;
              const y = 55 + row * 44;
              return (
                <g key={i}>
                  <rect x={x} y={y} width="43" height="30" rx="5" fill="#0d9488" stroke="#115e59" strokeWidth="1.3" />
                  <text x={x + 21.5} y={y + 19} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                    ₹50
                  </text>
                </g>
              );
            })
          )}

          {/* Plus sign */}
          <text x="320" y="93" textAnchor="middle" fontSize="22" fontWeight="800" fill="#475569">
            +
          </text>

          {/* Right bank: ₹20 notes */}
          <rect x="345" y="16" width="275" height="140" rx="14" fill="#fffbeb" stroke="#fde68a" strokeWidth="1.5" />
          <text x="482" y="39" textAnchor="middle" fontSize="13" fontWeight="700" fill="#92400e">
            ₹20 notes: {n20} × ₹20 = ₹{fmtIN(20 * n20)}
          </text>
          {Array.from({ length: n20 }).map((_, i) => {
            const col = i % 7;
            const row = Math.floor(i / 7);
            const x = 359 + col * 35.5;
            const y = 52 + row * 25;
            return (
              <g key={i}>
                <rect x={x} y={y} width="32" height="20" rx="4" fill="#f59e0b" stroke="#92400e" strokeWidth="1.1" />
                <text x={x + 16} y={y + 13.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#451a03">
                  20
                </text>
              </g>
            );
          })}

          {/* Total bar */}
          <rect x="20" y="166" width="600" height="30" rx="10" fill={isFewest ? '#ecfdf5' : '#f1f5f9'} stroke={isFewest ? '#10b981' : '#cbd5e1'} strokeWidth="1.4" />
          <text x="320" y="185" textAnchor="middle" fontSize="13" fontWeight="700" fill={isFewest ? '#065f46' : '#0f172a'}>
            ₹{fmtIN(50 * n50)} + ₹{fmtIN(20 * n20)} = ₹520   ·   Total notes = {totalNotes}
            {isFewest ? '  (Fewest notes!)' : ''}
          </text>
        </svg>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
          <span className="text-[11px] font-bold text-slate-500">
            Combos found ({found.length}/6):
          </span>
          {SOFIA_A_OPTIONS.map((a) => {
            const b = (520 - 50 * a) / 20;
            const unlocked = found.includes(a);
            const best = a === 10;
            return (
              <button
                key={a}
                type="button"
                onClick={() => pick(a)}
                className={`cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-semibold tabular-nums transition-colors ${
                  a === n50
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : best && unlocked
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                    : unlocked
                    ? 'border-slate-300 bg-white text-slate-700'
                    : 'border-dashed border-slate-200 bg-slate-50 text-slate-400 hover:border-slate-300'
                }`}
              >
                {unlocked ? `${a}×50 + ${b}×20 (${a + b})` : `Try ${a}×50`}
              </button>
            );
          })}
        </div>
      </Scene>

      {(isFewest || found.length === 6) && (
        <CoachTip tone="aha">
          {isFewest
            ? 'Fewest: 10×₹50 + 1×₹20 = 11 notes.'
            : 'All 6 combos found (0×₹50 works too).'}
        </CoachTip>
      )}
    </div>
  );
}

function PicnicShareView() {
  const [step, setStep] = useState(0);
  const friends = [
    { name: 'Friend 1', paid: 157, diff: 18, color: '#0d9488' },
    { name: 'Friend 2', paid: 124, diff: -15, color: '#f59e0b' },
    { name: 'Friend 3', paid: 136, diff: -3, color: '#6366f1' },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={step === 0} onClick={() => setStep(0)}>1. Pool Spending</Pill>
        <Pill active={step === 1} onClick={() => setStep(1)}>2. Share Equally (÷ 3)</Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <svg viewBox="0 0 640 190" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="Picnic spending pooled to 417 rupees and divided by 3 equals 139 rupees each">
          {friends.map((f, idx) => {
            const cx = 110 + idx * 210;
            return (
              <g key={f.name}>
                <rect x={cx - 82} y="16" width="164" height="62" rx="12" fill="#f8fafc" stroke={f.color} strokeWidth="2" />
                <text x={cx} y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
                  {f.name}
                </text>
                <text x={cx} y="63" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0f172a">
                  {step === 0 ? `₹${f.paid}` : '₹139 each'}
                </text>
                {step === 1 && (
                  <text
                    x={cx}
                    y="168"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill={f.diff > 0 ? '#047857' : '#b45309'}
                  >
                    {f.diff > 0 ? `Gets back ₹${f.diff}` : `Pays ₹${Math.abs(f.diff)} more`}
                  </text>
                )}
              </g>
            );
          })}

          {/* Total pot */}
          <rect x="145" y="98" width="350" height="46" rx="14" fill={step === 0 ? '#ecfdf5' : '#f0fdfa'} stroke="#0d9488" strokeWidth="2" />
          <text x="320" y="126" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f766e">
            {step === 0
              ? '₹157 + ₹124 + ₹136 = ₹417 total'
              : '₹417 ÷ 3 friends = ₹139 each'}
          </text>
        </svg>
      </Scene>

      {step === 1 && (
        <CoachTip tone="aha">
          Settle-up: ₹15 + ₹3 = ₹18 back to Friend 1.
        </CoachTip>
      )}
    </div>
  );
}

function OilFactoryView() {
  const [stage, setStage] = useState(3);
  const chunks = [
    { c: 4000, l: 500, color: '#0d9488' },
    { c: 320, l: 40, color: '#14b8a6' },
    { c: 56, l: 7, color: '#5eead4' },
  ];
  const shown = chunks.slice(0, stage);
  const totalL = shown.reduce((s, x) => s + x.l, 0);
  const totalC = shown.reduce((s, x) => s + x.c, 0);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={stage === 1} onClick={() => setStage(1)}>Step 1: 4,000</Pill>
        <Pill active={stage === 2} onClick={() => setStage(2)}>Step 2: +320</Pill>
        <Pill active={stage === 3} onClick={() => setStage(3)}>Step 3: Show All</Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-700">
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-amber-900">
            8 coconuts
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="inline-flex items-center gap-1 rounded-full border border-teal-300 bg-teal-50 px-2.5 py-1 text-teal-900">
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
            1 L oil
          </span>
        </div>

        <svg viewBox="0 0 640 135" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="4,376 coconuts divided by 8 equals 547 litres of oil">
          {/* Proportional chunk bar */}
          <rect x="24" y="20" width="592" height="50" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
          {stage >= 1 && (
            <g>
              <rect x="24" y="20" width="440" height="50" rx="10" fill="#0d9488" />
              <text x="244" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
                4,000 coconuts ÷ 8
              </text>
              <text x="244" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ccfbf1">
                = 500 L
              </text>
            </g>
          )}
          {stage >= 2 && (
            <g>
              <rect x="464" y="20" width="96" height="50" fill="#f59e0b" />
              <text x="512" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#451a03">
                320 ÷ 8
              </text>
              <text x="512" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#451a03">
                = 40 L
              </text>
            </g>
          )}
          {stage >= 3 && (
            <g>
              <rect x="560" y="20" width="56" height="50" rx="6" fill="#0284c7" />
              <text x="588" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                56 ÷ 8
              </text>
              <text x="588" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e0f2fe">
                = 7 L
              </text>
            </g>
          )}

          {/* Running total */}
          <rect x="24" y="84" width="592" height="36" rx="10" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1.5" />
          <text x="320" y="107" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f766e">
            {fmtIN(totalC)} coconuts ÷ 8 = {fmtIN(totalL)} L oil
            {stage < 3 ? `   (${fmtIN(4376 - totalC)} coconuts still to press)` : '   (Exact! 0 left over)'}
          </text>
        </svg>
      </Scene>

      {stage === 3 && (
        <CoachTip tone="aha">
          4,376 ÷ 8 = 547 L (547 × 8 = 4,376).
        </CoachTip>
      )}
    </div>
  );
}

function CoirSalesView() {
  const [stage, setStage] = useState(3);
  const parts = [
    { kg: 400, rs: 9200, bg: 'bg-teal-50 border-teal-300 text-teal-950' },
    { kg: 30, rs: 690, bg: 'bg-amber-50 border-amber-300 text-amber-950' },
    { kg: 1, rs: 23, bg: 'bg-sky-50 border-sky-300 text-sky-950' },
  ];
  const shown = parts.slice(0, stage);
  const totalKg = shown.reduce((s, p) => s + p.kg, 0);
  const totalRs = shown.reduce((s, p) => s + p.rs, 0);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={stage === 1} onClick={() => setStage(1)}>400 kg</Pill>
        <Pill active={stage === 2} onClick={() => setStage(2)}>+ 30 kg</Pill>
        <Pill active={stage === 3} onClick={() => setStage(3)}>+ 1 kg (All)</Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-900">
            <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" /> Money (₹)
          </span>
          <span className="text-slate-400">vs</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-amber-900">
            <Package className="h-3.5 w-3.5" aria-hidden="true" /> Weight (kg)
          </span>
          <span className="text-slate-500">· Rate: ₹23 per 1 kg</span>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          {parts.map((p, idx) => {
            const active = idx < stage;
            return (
              <div
                key={p.kg}
                className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-center transition-opacity ${
                  active ? p.bg : 'border-dashed border-slate-200 bg-slate-50 opacity-40'
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-wide opacity-75">
                  Chunk {idx + 1}
                </span>
                <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-mono text-sm font-extrabold text-emerald-900">
                  ₹{fmtIN(p.rs)}
                </span>
                <span className="text-[11px] font-semibold opacity-75">÷ ₹23/kg =</span>
                <span className="rounded-md bg-amber-100 px-2 py-0.5 font-mono text-base font-extrabold text-amber-900">
                  {p.kg} kg
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 rounded-xl border border-teal-200 bg-teal-50/80 px-3 py-2 text-center text-sm font-extrabold text-teal-900">
          ₹{fmtIN(totalRs)} ÷ ₹23/kg = {fmtIN(totalKg)} kg coir
          {stage < 3 ? ` · ₹${fmtIN(9913 - totalRs)} left` : ' (400 + 30 + 1)'}
        </div>
      </Scene>

      {stage === 3 && (
        <CoachTip tone="aha">
          ₹9,913 ÷ ₹23/kg = 431 kg.
        </CoachTip>
      )}
    </div>
  );
}

function IbrahimStallView() {
  const [step, setStep] = useState(3);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={step === 1} onClick={() => setStep(1)}>1. Find Count</Pill>
        <Pill active={step === 2} onClick={() => setStep(2)}>2. Purchase Cost</Pill>
        <Pill active={step === 3} onClick={() => setStep(3)}>3. Extra Earned</Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <div className="grid gap-2.5 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-1 rounded-xl border-2 border-teal-400 bg-teal-50 p-3 text-center">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-teal-800">
              <Store className="h-3.5 w-3.5" aria-hidden="true" /> Step 1 · Count
            </span>
            <span className="font-mono text-xs font-semibold text-slate-600">₹8,890 ÷ ₹35</span>
            <span className="font-mono text-2xl font-extrabold text-teal-900">254</span>
            <span className="text-xs font-semibold text-teal-800">coconuts sold</span>
          </div>

          <div
            className={`flex flex-col items-center gap-1 rounded-xl border-2 p-3 text-center transition-opacity ${
              step >= 2
                ? 'border-amber-400 bg-amber-50'
                : 'border-dashed border-slate-200 bg-slate-50 opacity-45'
            }`}
          >
            <span className="text-[11px] font-bold uppercase text-amber-800">
              Step 2 · Buy Cost
            </span>
            <span className="font-mono text-xs font-semibold text-slate-600">254 × ₹20</span>
            <span className="font-mono text-2xl font-extrabold text-amber-900">
              {step >= 2 ? '₹5,080' : '?'}
            </span>
            <span className="text-xs font-semibold text-amber-800">paid to farm</span>
          </div>

          <div
            className={`flex flex-col items-center gap-1 rounded-xl border-2 p-3 text-center transition-opacity ${
              step >= 3
                ? 'border-emerald-500 bg-emerald-50'
                : 'border-dashed border-slate-200 bg-slate-50 opacity-45'
            }`}
          >
            <span className="text-[11px] font-bold uppercase text-emerald-800">
              Step 3 · Extra
            </span>
            <span className="font-mono text-xs font-semibold text-slate-600">₹8,890 − ₹5,080</span>
            <span className="font-mono text-2xl font-extrabold text-emerald-900">
              {step >= 3 ? '₹3,810' : '?'}
            </span>
            <span className="text-[11px] font-bold text-rose-700">
              Extra above cost ≠ net profit
            </span>
          </div>
        </div>
      </Scene>

      <CoachTip tone="oops" title="Note">
        Extra above cost ≠ net profit (rent/transport/spoilage unknown).
      </CoachTip>
    </div>
  );
}

// --- Tab 2: Trips & Workshop ---

function PuppetShowsView() {
  const [stage, setStage] = useState('both');

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={stage === 'shows'} onClick={() => setStage('shows')}>Stage 1: Shows</Pill>
        <Pill active={stage === 'days'} onClick={() => setStage('days')}>Stage 2: Days</Pill>
        <Pill active={stage === 'both'} onClick={() => setStage('both')}>Both Stages</Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <svg viewBox="0 0 640 205" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="475 children at 45 per show needs 11 shows, and at 2 shows per day needs 6 days">
          {/* Stage 1 */}
          <g opacity={stage === 'days' ? 0.35 : 1}>
            <text x="20" y="24" fontSize="12.5" fontWeight="700" fill="#0f766e">
              Stage 1: 475 children ÷ 45 per show → 10 full + 25 left → Round UP to 11 shows!
            </text>
            {Array.from({ length: 10 }).map((_, i) => (
              <g key={i}>
                <rect x={20 + i * 51} y="36" width="45" height="40" rx="8" fill="#0d9488" />
                <text x={42.5 + i * 51} y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ccfbf1">
                  #{i + 1}
                </text>
                <text x={42.5 + i * 51} y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
                  45
                </text>
              </g>
            ))}
            <rect x="530" y="34" width="90" height="44" rx="8" fill="#f59e0b" stroke="#b45309" strokeWidth="2.2" />
            <text x="575" y="53" textAnchor="middle" fontSize="10" fontWeight="800" fill="#451a03">
              +1 EXTRA
            </text>
            <text x="575" y="69" textAnchor="middle" fontSize="11" fontWeight="800" fill="#451a03">
              25 kids!
            </text>
          </g>

          {/* Divider */}
          <line x1="20" y1="96" x2="620" y2="96" stroke="#e2e8f0" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Stage 2 */}
          <g opacity={stage === 'shows' ? 0.35 : 1}>
            <text x="20" y="120" fontSize="12.5" fontWeight="700" fill="#92400e">
              Stage 2: 11 shows ÷ 2 per day → 5 full days + 1 show left → Round UP to 6 days!
            </text>
            {Array.from({ length: 5 }).map((_, i) => (
              <g key={i}>
                <rect x={20 + i * 95} y="132" width="86" height="46" rx="10" fill="#0284c7" />
                <text x={63 + i * 95} y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#e0f2fe">
                  Day {i + 1}
                </text>
                <text x={63 + i * 95} y="169" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
                  2 shows
                </text>
              </g>
            ))}
            <rect x="495" y="130" width="125" height="50" rx="10" fill="#f59e0b" stroke="#b45309" strokeWidth="2.2" />
            <text x="557" y="151" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#451a03">
              Day 6 (+1 EXTRA)
            </text>
            <text x="557" y="169" textAnchor="middle" fontSize="12" fontWeight="800" fill="#451a03">
              1 show left!
            </text>
          </g>
        </svg>
      </Scene>

      <CoachTip tone="aha">
        <Ticket className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
        Round up both stages: 11 shows → 6 days.
      </CoachTip>
    </div>
  );
}

function IceCreamView() {
  const [step, setStep] = useState(2);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={step === 0} onClick={() => setStep(0)}>1. Convert kg → g</Pill>
        <Pill active={step === 1} onClick={() => setStep(1)}>2. Subtract 400 g</Pill>
        <Pill active={step === 2} onClick={() => setStep(2)}>3. Share ÷ 23</Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <div className="grid gap-2.5 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-1 rounded-xl border-2 border-sky-300 bg-sky-50 p-3 text-center">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-sky-800">
              <IceCreamCone className="h-3.5 w-3.5" aria-hidden="true" /> Full Tub
            </span>
            <span className="font-mono text-2xl font-extrabold text-sky-900">5 kg</span>
            <span className="font-mono text-xs font-bold text-sky-700">= 5,000 g</span>
          </div>

          <div
            className={`flex flex-col items-center gap-1 rounded-xl border-2 p-3 text-center transition-opacity ${
              step >= 1 ? 'border-amber-300 bg-amber-50' : 'border-dashed border-slate-200 bg-slate-50 opacity-45'
            }`}
          >
            <span className="text-[11px] font-bold uppercase text-amber-800">After −400 g</span>
            <span className="font-mono text-2xl font-extrabold text-amber-900">
              {step >= 1 ? '4,600 g' : '?'}
            </span>
            <span className="text-xs font-semibold text-amber-800">5,000 − 400</span>
          </div>

          <div
            className={`flex flex-col items-center gap-1 rounded-xl border-2 p-3 text-center transition-opacity ${
              step >= 2 ? 'border-emerald-400 bg-emerald-50' : 'border-dashed border-slate-200 bg-slate-50 opacity-45'
            }`}
          >
            <span className="text-[11px] font-bold uppercase text-emerald-800">23 Cups</span>
            <span className="font-mono text-2xl font-extrabold text-emerald-900">
              {step >= 2 ? '200 g' : '?'}
            </span>
            <span className="text-xs font-semibold text-emerald-800">each cup (4,600 ÷ 23)</span>
          </div>
        </div>
      </Scene>

      {step === 2 && (
        <CoachTip tone="aha">
          5 kg = 5,000 g → −400 g = 4,600 g → ÷23 = 200 g.
        </CoachTip>
      )}
    </div>
  );
}

function TripBiscuitsView() {
  const [showGrid, setShowGrid] = useState(true);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={!showGrid} onClick={() => setShowGrid(false)}>Count Biscuits</Pill>
        <Pill active={showGrid} onClick={() => setShowGrid(true)}>Share 6 × 4 Grid</Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900">
            15 packets × 8 = 120 biscuits
          </span>
          <span className="text-slate-400">÷</span>
          <span className="rounded-full bg-teal-100 px-3 py-1 text-teal-900">
            6 people × 4 days = 24 shares
          </span>
          <span className="text-slate-400">=</span>
          <span className="rounded-full bg-emerald-600 px-3 py-1 text-white">
            5 each/day!
          </span>
        </div>

        {showGrid && (
          <div className="overflow-x-auto">
            <table className="mx-auto border-separate border-spacing-1 text-center text-xs font-bold">
              <thead>
                <tr>
                  <th className="px-2 py-1 text-slate-500">Person</th>
                  {[1, 2, 3, 4].map((d) => (
                    <th key={d} className="rounded-md bg-slate-100 px-3 py-1 text-slate-600">
                      Day {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5, 6].map((p) => (
                  <tr key={p}>
                    <td className="px-2 py-1 text-slate-600">P{p}</td>
                    {[1, 2, 3, 4].map((d) => (
                      <td key={d} className="rounded-md border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-teal-900">
                        5
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Scene>

      <CoachTip tone="aha">
        120 ÷ 24 = 5 biscuits/person/day.
      </CoachTip>
    </div>
  );
}

function CycleRallyView() {
  const [leg, setLeg] = useState('full');

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={leg === 'full'} onClick={() => setLeg('full')}>
          Mumbai → Panjim (576 km · 12 days)
        </Pill>
        <Pill active={leg === 'last'} onClick={() => setLeg('last')}>
          Ratnagiri → Goa (232 km · 4 days)
        </Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <svg viewBox="0 0 640 165" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="Cycle rally coastal route: Mumbai to Ratnagiri is 344 km, Ratnagiri to Panjim Goa is 232 km, total 576 km">
          {/* Base route */}
          <line x1="70" y1="78" x2="570" y2="78" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />

          {/* Mumbai -> Ratnagiri (344 / 576 = 59.7% -> width ~298.6 -> x=369) */}
          <line
            x1="70"
            y1="78"
            x2="369"
            y2="78"
            stroke={leg === 'full' ? '#0d9488' : '#94a3b8'}
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Ratnagiri -> Goa (232 km) */}
          <line
            x1="369"
            y1="78"
            x2="570"
            y2="78"
            stroke={leg === 'last' ? '#f59e0b' : '#0d9488'}
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Distance pills above route */}
          <rect x="155" y="28" width="130" height="28" rx="10" fill={leg === 'full' ? '#f0fdfa' : '#f1f5f9'} stroke={leg === 'full' ? '#14b8a6' : '#cbd5e1'} strokeWidth="1.5" />
          <text x="220" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill={leg === 'full' ? '#0f766e' : '#64748b'}>
            344 km
          </text>

          <rect x="405" y="28" width="130" height="28" rx="10" fill={leg === 'last' ? '#fffbeb' : '#f0fdfa'} stroke={leg === 'last' ? '#f59e0b' : '#14b8a6'} strokeWidth="1.5" />
          <text x="470" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill={leg === 'last' ? '#92400e' : '#0f766e'}>
            232 km
          </text>

          {/* City nodes */}
          {[
            { x: 70, label: 'Mumbai', sub: '0 km' },
            { x: 369, label: 'Ratnagiri', sub: '344 km' },
            { x: 570, label: 'Goa (Panjim)', sub: '576 km' },
          ].map((c) => (
            <g key={c.label}>
              <circle cx={c.x} cy="78" r="10" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
              <text x={c.x} y="108" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
                {c.label}
              </text>
              <text x={c.x} y="123" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
                {c.sub}
              </text>
            </g>
          ))}

          {/* Pace summary banner */}
          <rect x="115" y="133" width="410" height="26" rx="8" fill={leg === 'last' ? '#fffbeb' : '#ecfdf5'} stroke={leg === 'last' ? '#f59e0b' : '#10b981'} strokeWidth="1.3" />
          <text x="320" y="150" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={leg === 'last' ? '#92400e' : '#065f46'}>
            {leg === 'full'
              ? 'Full Rally: 576 km ÷ 12 days = 48 km/day'
              : 'Last Leg: 232 km ÷ 4 days = 58 km/day  (faster pace!)'}
          </text>
        </svg>
      </Scene>

      <CoachTip tone="aha">
        <Bike className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
        344 + 232 = 576 km · Last leg faster (+10 km/day).
      </CoachTip>
    </div>
  );
}

function BookshelfWorkshopView() {
  const [selectedId, setSelectedId] = useState('lclip');
  const [avgTrap, setAvgTrap] = useState(false);

  const selected = BOOKSHELF_PARTS.find((p) => p.id === selectedId) || BOOKSHELF_PARTS[3];
  const barMax = 150;
  const chartX = 135;
  const chartW = 420;
  const bottleneckX = chartX + (30 / barMax) * chartW;
  const avgX = chartX + (74 / barMax) * chartW;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={!avgTrap} onClick={() => setAvgTrap(false)}>
          Show Bottleneck (30)
        </Pill>
        <Pill active={avgTrap} onClick={() => setAvgTrap(true)}>
          Use the average (~74)?
        </Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <svg viewBox="0 0 640 225" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="Bookshelf workshop stock bars showing 66, 38, 150, 30, and 87 shelves possible, limited to 30 complete shelves by Large Clips">
          {BOOKSHELF_PARTS.map((part, i) => {
            const y = 20 + i * 36;
            const w = (part.maxShelves / barMax) * chartW;
            const isBot = part.id === 'lclip';
            const isSel = part.id === selectedId;
            return (
              <g
                key={part.id}
                onClick={() => setSelectedId(part.id)}
                style={{ cursor: 'pointer' }}
              >
                <text
                  x={chartX - 10}
                  y={y + 18}
                  textAnchor="end"
                  fontSize="12"
                  fontWeight={isBot || isSel ? '800' : '600'}
                  fill={isBot ? '#b45309' : '#334155'}
                >
                  {part.name}
                </text>
                <rect x={chartX} y={y + 2} width={chartW} height="22" rx="6" fill="#f1f5f9" />
                <rect
                  x={chartX}
                  y={y + 2}
                  width={w}
                  height="22"
                  rx="6"
                  fill={isBot ? '#f59e0b' : isSel ? '#0d9488' : '#14b8a6'}
                  stroke={isSel ? '#0f172a' : 'none'}
                  strokeWidth={isSel ? 1.8 : 0}
                />
                <text
                  x={chartX + w + 8}
                  y={y + 18}
                  fontSize="12"
                  fontWeight="800"
                  fill={isBot ? '#92400e' : '#0f766e'}
                >
                  {part.maxShelves}
                  {isBot ? ' ★ min' : ''}
                </text>
              </g>
            );
          })}

          {/* Bottleneck line at 30 */}
          <line x1={bottleneckX} y1="10" x2={bottleneckX} y2="202" stroke="#b45309" strokeWidth="2.2" strokeDasharray="5 4" />
          <text x={bottleneckX} y="217" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">
            Limit = 30 shelves
          </text>

          {/* Optional average trap line */}
          {avgTrap && (
            <g>
              <line x1={avgX} y1="10" x2={avgX} y2="202" stroke="#e11d48" strokeWidth="2.2" strokeDasharray="3 3" />
              <text x={avgX} y="217" textAnchor="middle" fontSize="11" fontWeight="800" fill="#be123c">
                Avg ≈ 74 (not enough clips!)
              </text>
            </g>
          )}
        </svg>

        <p className="mt-2 text-center text-xs font-semibold text-slate-600">
          Selected: <strong className="text-slate-900">{selected.name}</strong> — {fmtIN(selected.stock)} in stock ÷ {selected.perShelf} per shelf ={' '}
          <strong className="text-teal-800">{selected.maxShelves} shelves</strong>
          {selected.rem > 0 ? ` (${selected.rem} pieces left over)` : ' (0 left over)'}
        </p>
      </Scene>

      {avgTrap ? (
        <CoachTip tone="oops" title="Bottleneck = 30">
          74 needs 296 clips (only 120 stocked). Max = <strong>30</strong>.
        </CoachTip>
      ) : (
        <CoachTip tone="aha" title="Bottleneck = 30">
          Large Clips (120 ÷ 4 = 30) limit complete shelves to <strong>30</strong>.
        </CoachTip>
      )}
    </div>
  );
}

// --- Tab 3: Missing Clue & Ledger ---

function MissingClueDetectiveView() {
  const [cardIdx, setCardIdx] = useState(0);
  const [stamps, setStamps] = useState({});

  const card = DETECTIVE_CARDS[cardIdx];
  const choice = stamps[card.id] ?? null; // 'missing' | 'solvable' | null
  const isCorrect =
    choice !== null &&
    ((choice === 'missing' && card.missing) || (choice === 'solvable' && !card.missing));

  function stamp(verdict) {
    setStamps((prev) => ({ ...prev, [card.id]: verdict }));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {DETECTIVE_CARDS.map((c, idx) => (
          <Pill key={c.id} active={cardIdx === idx} onClick={() => setCardIdx(idx)}>
            {idx + 1}. {c.title} {stamps[c.id] ? '•' : ''}
          </Pill>
        ))}
      </div>

      <Scene className="p-4 sm:p-5">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-600">
            Case File #{cardIdx + 1} · {card.title}
          </span>
          <p className="text-sm font-semibold leading-relaxed text-slate-800 sm:text-base">
            “{card.prompt}”
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => stamp('missing')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-xs font-extrabold transition-all sm:text-sm ${
                choice === 'missing'
                  ? 'border-amber-600 bg-amber-100 text-amber-950 shadow-xs'
                  : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
              }`}
            >
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              WAIT — Missing Clue!
            </button>
            <button
              type="button"
              onClick={() => stamp('solvable')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-xs font-extrabold transition-all sm:text-sm ${
                choice === 'solvable'
                  ? 'border-emerald-600 bg-emerald-100 text-emerald-950 shadow-xs'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Solvable!
            </button>
          </div>
        </div>
      </Scene>

      {choice !== null && (
        <CoachTip tone={isCorrect ? 'aha' : 'oops'} title={isCorrect ? 'Right' : 'Check'}>
          {card.answer}
        </CoachTip>
      )}
    </div>
  );
}

function MunshiLedgerView() {
  const [revealed, setRevealed] = useState({});
  const allRevealed = MUNSHI_LEDGER.every((row) => revealed[row.id]);

  function toggleRow(id) {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function revealAll() {
    if (allRevealed) {
      setRevealed({});
    } else {
      const next = {};
      MUNSHI_LEDGER.forEach((r) => {
        next[r.id] = true;
      });
      setRevealed(next);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-center">
        <Pill active={allRevealed} onClick={revealAll}>
          {allRevealed ? 'Hide Answers Again' : 'Reveal All Missing Cells'}
        </Pill>
      </div>

      <Scene className="overflow-x-auto p-3 sm:p-4">
        <table className="mx-auto w-full max-w-2xl border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b-2 border-slate-200 text-slate-600">
              <th className="px-2 py-2 font-bold">Vegetable</th>
              <th className="px-2 py-2 text-right font-bold">Rate (₹/kg)</th>
              <th className="px-2 py-2 text-right font-bold">Qty (kg)</th>
              <th className="px-2 py-2 text-right font-bold">Total (₹)</th>
            </tr>
          </thead>
          <tbody>
            {MUNSHI_LEDGER.map((row) => {
              const open = Boolean(revealed[row.id]);
              return (
                <tr key={row.id} className="border-b border-slate-100">
                  <td className="px-2 py-2.5 font-bold text-slate-800">{row.name}</td>

                  <td className="px-2 py-2.5 text-right font-mono font-bold tabular-nums">
                    {row.blank === 'rate' && !open ? (
                      <button
                        type="button"
                        onClick={() => toggleRow(row.id)}
                        className="cursor-pointer rounded-lg border border-dashed border-teal-400 bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800 hover:bg-teal-100"
                      >
                        Reveal?
                      </button>
                    ) : (
                      <span className={row.blank === 'rate' ? 'rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-900' : 'text-slate-700'}>
                        ₹{fmtIN(row.rate)}
                      </span>
                    )}
                  </td>

                  <td className="px-2 py-2.5 text-right font-mono font-bold tabular-nums">
                    {row.blank === 'qty' && !open ? (
                      <button
                        type="button"
                        onClick={() => toggleRow(row.id)}
                        className="cursor-pointer rounded-lg border border-dashed border-teal-400 bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800 hover:bg-teal-100"
                      >
                        Reveal?
                      </button>
                    ) : (
                      <span className={row.blank === 'qty' ? 'rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-900' : 'text-slate-700'}>
                        {fmtIN(row.qty)} kg
                      </span>
                    )}
                  </td>

                  <td className="px-2 py-2.5 text-right font-mono font-bold tabular-nums">
                    {row.blank === 'total' && !open ? (
                      <button
                        type="button"
                        onClick={() => toggleRow(row.id)}
                        className="cursor-pointer rounded-lg border border-dashed border-teal-400 bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800 hover:bg-teal-100"
                      >
                        Reveal?
                      </button>
                    ) : (
                      <span className={row.blank === 'total' ? 'rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-900' : 'text-slate-700'}>
                        ₹{fmtIN(row.total)}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-teal-300 bg-teal-50/70">
              <td colSpan={3} className="px-2 py-2.5 text-right font-extrabold text-teal-950">
                Grand Total
              </td>
              <td className="px-2 py-2.5 text-right font-mono text-base font-extrabold tabular-nums text-teal-900">
                ₹{fmtIN(LEDGER_GRAND_TOTAL)}
              </td>
            </tr>
          </tfoot>
        </table>
      </Scene>
    </div>
  );
}

// --- Tab 4: Quick Practice ---

function QuickPracticeView() {
  const [probId, setProbId] = useState('q1');
  const [stepCount, setStepCount] = useState(3);

  const prob = QUICK_PROBLEMS.find((p) => p.id === probId) || QUICK_PROBLEMS[0];
  const shownSteps = prob.steps.slice(0, stepCount);
  const checkProd = prob.d * prob.q;

  function chooseProblem(id) {
    setProbId(id);
    setStepCount(1);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {QUICK_PROBLEMS.map((p) => (
          <Pill key={p.id} active={probId === p.id} onClick={() => chooseProblem(p.id)}>
            {p.label}
          </Pill>
        ))}
      </div>

      <Scene className="p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
          <Pill active={stepCount === 1} onClick={() => setStepCount(1)}>Step 1</Pill>
          <Pill active={stepCount === 2} onClick={() => setStepCount(2)}>Step 2</Pill>
          <Pill active={stepCount === 3} onClick={() => setStepCount(3)}>Show All</Pill>
        </div>

        <div className="flex flex-col gap-2">
          {shownSteps.map((s, idx) => (
            <div
              key={s.label}
              className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-semibold sm:text-sm ${
                s.zero
                  ? 'border-amber-400 bg-amber-50 text-amber-950'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              <span className="font-bold">{idx + 1}. {s.label}</span>
              <span className="font-mono">{s.expr}</span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-700">
                left: {fmtIN(s.left)}
              </span>
            </div>
          ))}
        </div>

        {stepCount === 3 && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2.5 text-center text-sm font-extrabold text-emerald-950">
            <span>{fmtIN(prob.n)} ÷ {prob.d} =</span>
            <span className="rounded-lg bg-white px-2 py-0.5 font-mono text-base text-teal-800 shadow-2xs">
              {prob.hasInternalZero ? (
                <>
                  1<span className="rounded bg-amber-200 px-0.5 text-amber-950">0</span>1
                </>
              ) : (
                fmtIN(prob.q)
              )}{' '}
              R{prob.r}
            </span>
            <span className="text-xs font-bold text-emerald-800">
              · Check: {prob.d} × {fmtIN(prob.q)} + {prob.r} = {fmtIN(checkProd)} + {prob.r} = {fmtIN(prob.n)} (0 ≤ {prob.r} &lt; {prob.d}) ✓
            </span>
          </div>
        )}
      </Scene>

      {stepCount === 3 && (
        <CoachTip tone="aha">
          <Sparkles className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
          {prob.tip}
        </CoachTip>
      )}
    </div>
  );
}

// --- Main Component ---

export default function S05MarketDetectiveSim() {
  const [tab, setTab] = useState('farm');
  const [farmStory, setFarmStory] = useState('sofia');
  const [tripStory, setTripStory] = useState('puppet');
  const [detectiveMode, setDetectiveMode] = useState('cards');

  return (
    <LabShell>
      {/* Main 4 tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'farm' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {FARM_STORIES.map((s) => (
              <Pill key={s.id} active={farmStory === s.id} onClick={() => setFarmStory(s.id)}>
                {s.label}
              </Pill>
            ))}
          </div>
          {farmStory === 'sofia' && <SofiaNotesView />}
          {farmStory === 'picnic' && <PicnicShareView />}
          {farmStory === 'oil' && <OilFactoryView />}
          {farmStory === 'coir' && <CoirSalesView />}
          {farmStory === 'ibrahim' && <IbrahimStallView />}
        </div>
      )}

      {tab === 'trips' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {TRIP_STORIES.map((s) => (
              <Pill key={s.id} active={tripStory === s.id} onClick={() => setTripStory(s.id)}>
                {s.label}
              </Pill>
            ))}
          </div>
          {tripStory === 'puppet' && <PuppetShowsView />}
          {tripStory === 'icecream' && <IceCreamView />}
          {tripStory === 'biscuits' && <TripBiscuitsView />}
          {tripStory === 'rally' && <CycleRallyView />}
          {tripStory === 'shelf' && <BookshelfWorkshopView />}
        </div>
      )}

      {tab === 'detective' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={detectiveMode === 'cards'} onClick={() => setDetectiveMode('cards')}>
              Missing-Clue Detective (4)
            </Pill>
            <Pill active={detectiveMode === 'ledger'} onClick={() => setDetectiveMode('ledger')}>
              Munshi Lal’s Ledger
            </Pill>
          </div>
          {detectiveMode === 'cards' ? <MissingClueDetectiveView /> : <MunshiLedgerView />}
        </div>
      )}

      {tab === 'practice' && <QuickPracticeView />}
    </LabShell>
  );
}
