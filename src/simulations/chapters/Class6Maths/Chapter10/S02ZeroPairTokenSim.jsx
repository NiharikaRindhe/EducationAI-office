import { useState } from 'react';
import { Minus, Plus, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { SIGN_RULES, fmtParen, fmtSigned } from './ch10Configs';

const PRESETS = [
  { id: 'p1', label: '+3 − (−4)', op: '-', a: 3, b: -4 },
  { id: 'p2', label: '−2 − (−6)', op: '-', a: -2, b: -6 },
  { id: 'p3', label: '+5 − (+6)', op: '-', a: 5, b: 6 },
  { id: 'p4', label: '+5 + (−8)', op: '+', a: 5, b: -8 },
  { id: 'p5', label: '−3 + (−2)', op: '+', a: -3, b: -2 },
];

const NL_MIN = -12;
const NL_MAX = 12;

export default function S02ZeroPairTokenSim() {
  const [tab, setTab] = useState('lab'); // 'lab' | 'laws'
  const [op, setOp] = useState('-');
  const [a, setA] = useState(3);
  const [b, setB] = useState(-4);
  const [extraPairs, setExtraPairs] = useState(0);
  const [applied, setApplied] = useState(false);
  const [cancelled, setCancelled] = useState(false);

  const result = op === '+' ? a + b : a - b;

  // Base +1 and -1 tokens in the tray
  const startPos = Math.max(0, a) + extraPairs;
  const startNeg = Math.max(0, -a) + extraPairs;

  // For subtraction, check if tray has enough tokens of the removed sign
  const needSign = b >= 0 ? 'pos' : 'neg';
  const needCount = Math.abs(b);
  const available = needSign === 'pos' ? startPos : startNeg;
  const deficit = op === '-' ? Math.max(0, needCount - available) : 0;

  let posCount = startPos;
  let negCount = startNeg;

  if (applied) {
    if (op === '+') {
      posCount += Math.max(0, b);
      negCount += Math.max(0, -b);
    } else if (needSign === 'pos') {
      posCount -= needCount;
    } else {
      negCount -= needCount;
    }
  }

  if (cancelled) {
    const pairs = Math.min(posCount, negCount);
    posCount -= pairs;
    negCount -= pairs;
  }

  const netValue = posCount - negCount;
  const cancelablePairs = Math.min(posCount, negCount);
  const leftoverPos = posCount - cancelablePairs;
  const leftoverNeg = negCount - cancelablePairs;

  function loadPreset(p) {
    setTab('lab');
    setOp(p.op);
    setA(p.a);
    setB(p.b);
    setExtraPairs(0);
    setApplied(false);
    setCancelled(false);
  }

  function resetTray() {
    setExtraPairs(0);
    setApplied(false);
    setCancelled(false);
  }

  function handleApply() {
    if (op === '-' && deficit > 0) return;
    setApplied(true);
    setCancelled(false);
  }

  const mapX = (v) =>
    44 + ((Math.max(NL_MIN, Math.min(NL_MAX, v)) - NL_MIN) / (NL_MAX - NL_MIN)) * 552;

  // Priority-based tick labels so adjacent bold labels never collide
  const labeledTicks = new Set();
  const placedXs = [];
  const candidates = [
    netValue,
    a,
    0,
    -12,
    -6,
    6,
    12,
  ];
  candidates.forEach((v) => {
    if (v < NL_MIN || v > NL_MAX || labeledTicks.has(v)) return;
    const x = mapX(v);
    if (placedXs.every((px) => Math.abs(px - x) >= 34)) {
      labeledTicks.add(v);
      placedXs.push(x);
    }
  });

  return (
    <LabShell
      question="Why does subtracting a negative increase the value (+3 − (−4) = +7)? Pair opposites (+1, −1) to make zero without changing net value!"
      note={
        tab === 'laws'
          ? 'NCERT p. 266 Sign Laws: Only (pos − neg), (neg + neg), and (neg − pos) always guarantee a fixed sign.'
          : applied
            ? `Result = ${fmtSigned(netValue)} (${posCount} positive, ${negCount} negative). ${cancelablePairs > 0 ? `Tap "Cancel Pairs (${cancelablePairs})" to remove the glowing zero pairs!` : 'Cleanly simplified!'}`
            : op === '-' && deficit > 0
              ? `Need ${needCount} ${needSign === 'pos' ? '+1' : '−1'} token${needCount > 1 ? 's' : ''} to remove, only ${available} in tray. Insert ${deficit} more Zero Pair${deficit > 1 ? 's' : ''}!`
              : `Tray net value = ${fmtSigned(netValue)}. Tap "${op === '+' ? `Add ${fmtParen(b)}` : `Remove ${fmtParen(b)}`}" to evaluate.`
      }
    >
      {/* Streamlined Top Bar: Mode Tabs + Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('lab')}
            className={`cursor-pointer rounded-full px-3 py-1 transition ${
              tab === 'lab' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Token Lab
          </button>
          <button
            type="button"
            onClick={() => setTab('laws')}
            className={`cursor-pointer rounded-full px-3 py-1 transition ${
              tab === 'laws' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sign Laws (Q.8)
          </button>
        </div>

        {tab === 'lab' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {PRESETS.map((p) => (
              <Pill
                key={p.id}
                active={op === p.op && a === p.a && b === p.b}
                onClick={() => loadPreset(p)}
                className="px-2.5 py-1 text-xs"
              >
                {p.label}
              </Pill>
            ))}
          </div>
        )}
      </div>

      {tab === 'laws' ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {SIGN_RULES.map((rule) => (
            <div
              key={rule.id}
              className="flex flex-col gap-1 border-b border-slate-100 py-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-slate-800">{rule.expr}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                    rule.guaranteed === 'positive'
                      ? 'bg-emerald-100 text-emerald-800'
                      : rule.guaranteed === 'negative'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {rule.guaranteed === 'varies' ? 'Can vary' : `Always ${rule.guaranteed}`}
                </span>
              </div>
              <p className="text-xs text-slate-600">{rule.note}</p>
            </div>
          ))}
        </div>
      ) : (
        <Scene>
          {/* Clean Operand Stepper & Equation */}
          <div className="mb-3 flex flex-wrap items-center justify-center gap-2 border-b border-slate-100 pb-3 text-xs font-semibold">
            <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 p-1">
              <button
                type="button"
                aria-label="Decrease A"
                disabled={a <= -6}
                onClick={() => { setA((v) => v - 1); resetTray(); }}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white text-slate-700 hover:bg-slate-200 disabled:opacity-40"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-[2.6rem] text-center font-mono text-sm font-bold text-slate-900">
                {fmtParen(a)}
              </span>
              <button
                type="button"
                aria-label="Increase A"
                disabled={a >= 6}
                onClick={() => { setA((v) => v + 1); resetTray(); }}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white text-slate-700 hover:bg-slate-200 disabled:opacity-40"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>

            <div className="inline-flex rounded-full bg-slate-100 p-0.5">
              <button
                type="button"
                onClick={() => { setOp('+'); resetTray(); }}
                className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-sm font-extrabold ${
                  op === '+' ? 'bg-teal-700 text-white' : 'text-slate-600'
                }`}
              >
                +
              </button>
              <button
                type="button"
                onClick={() => { setOp('-'); resetTray(); }}
                className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-sm font-extrabold ${
                  op === '-' ? 'bg-teal-700 text-white' : 'text-slate-600'
                }`}
              >
                −
              </button>
            </div>

            <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 p-1">
              <button
                type="button"
                aria-label="Decrease B"
                disabled={b <= -6}
                onClick={() => { setB((v) => v - 1); resetTray(); }}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white text-slate-700 hover:bg-slate-200 disabled:opacity-40"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-[2.6rem] text-center font-mono text-sm font-bold text-slate-900">
                {fmtParen(b)}
              </span>
              <button
                type="button"
                aria-label="Increase B"
                disabled={b >= 6}
                onClick={() => { setB((v) => v + 1); resetTray(); }}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white text-slate-700 hover:bg-slate-200 disabled:opacity-40"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>

            <span className="ml-1 px-1.5 font-mono text-sm font-extrabold text-teal-800">
              = {fmtSigned(result)}
            </span>
          </div>

          {/* Action Row + Net Pill */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-600">
              <span className="rounded-full bg-teal-700 px-2.5 py-0.5 font-mono text-white">
                Net = {fmtSigned(netValue)}
              </span>
              {extraPairs > 0 && (
                <span className="text-[11px] font-semibold text-amber-700">
                  +{extraPairs} zero pair{extraPairs > 1 ? 's' : ''} added
                </span>
              )}
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={applied || extraPairs >= 6}
                onClick={() => setExtraPairs((v) => v + 1)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                  op === '-' && deficit > 0 && !applied
                    ? 'border-amber-500 bg-amber-50 text-amber-900 ring-2 ring-amber-200'
                    : 'border-transparent bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" /> + Zero Pair
              </button>
              <button
                type="button"
                disabled={applied || (op === '-' && deficit > 0)}
                onClick={handleApply}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-3 py-1 text-xs font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {op === '+' ? `Add ${fmtParen(b)}` : `Remove ${fmtParen(b)}`}
              </button>
              <button
                type="button"
                disabled={cancelablePairs === 0}
                onClick={() => setCancelled(true)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Cancel Pairs ({cancelablePairs})
              </button>
            </div>
          </div>

          {/* Unified Magical Paired-Token Stage */}
          <div className="flex min-h-[82px] flex-wrap items-center justify-center gap-2 border-b border-slate-100 py-3">
            {cancelablePairs === 0 && leftoverPos === 0 && leftoverNeg === 0 ? (
              <span className="text-xs italic text-slate-400">Zero tokens left (Net = 0)</span>
            ) : (
              <>
                {/* Cancelable (+1, −1) Zero Pairs inside soft amber pills */}
                {Array.from({ length: cancelablePairs }, (_, i) => (
                  <span
                    key={`zp-${i}`}
                    title="Zero pair (+1 and −1 cancel to 0)"
                    className="inline-flex items-center gap-1 rounded-full bg-amber-100/80 px-1.5 py-1"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-emerald-700 bg-emerald-500 font-mono text-[11px] font-extrabold text-white">
                      +1
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-rose-700 bg-rose-500 font-mono text-[11px] font-extrabold text-white">
                      −1
                    </span>
                  </span>
                ))}

                {/* Unpaired leftover positive tokens */}
                {Array.from({ length: leftoverPos }, (_, i) => (
                  <span
                    key={`lp-${i}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-emerald-700 bg-emerald-500 font-mono text-xs font-extrabold text-white"
                  >
                    +1
                  </span>
                ))}

                {/* Unpaired leftover negative tokens */}
                {Array.from({ length: leftoverNeg }, (_, i) => (
                  <span
                    key={`ln-${i}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-rose-700 bg-rose-500 font-mono text-xs font-extrabold text-white"
                  >
                    −1
                  </span>
                ))}
              </>
            )}
          </div>

          {/* Always-Synced Compact Number Line (−12..+12) */}
          <div className="mt-2 py-1">
            <svg viewBox="0 0 640 82" className="h-auto w-full" aria-label="Synchronized number line from −12 to +12">
              <defs>
                <marker id="ch10-s2-arr" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                  <path d="M0,1 L6,3.5 L0,6 Z" fill={netValue >= a ? '#059669' : '#e11d48'} />
                </marker>
              </defs>
              <line x1="32" x2="608" y1="50" y2="50" stroke="#334155" strokeWidth="2" />
              {Array.from({ length: NL_MAX - NL_MIN + 1 }, (_, idx) => NL_MIN + idx).map((v) => {
                const x = mapX(v);
                const showLabel = labeledTicks.has(v);
                const major = showLabel || v % 6 === 0 || v === 0;
                return (
                  <g key={v}>
                    <line
                      x1={x}
                      x2={x}
                      y1={major ? 43 : 46}
                      y2={major ? 57 : 54}
                      stroke={v === 0 ? '#0f766e' : '#64748b'}
                      strokeWidth={v === 0 ? 2 : 1.2}
                    />
                    {showLabel && (
                      <text
                        x={x}
                        y="72"
                        textAnchor="middle"
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight={v === 0 || v === netValue || v === a ? '700' : '500'}
                        fill={v === 0 ? '#0f766e' : v === netValue ? '#0f766e' : v === a ? '#0369a1' : '#475569'}
                      >
                        {fmtSigned(v, { showPlus: v !== 0 })}
                      </text>
                    )}
                  </g>
                );
              })}
              {applied && netValue !== a && (
                <path
                  d={`M ${mapX(a)} 44 Q ${(mapX(a) + mapX(netValue)) / 2} 12 ${mapX(netValue)} 42`}
                  fill="none"
                  stroke={netValue >= a ? '#059669' : '#e11d48'}
                  strokeWidth="2.5"
                  markerEnd="url(#ch10-s2-arr)"
                />
              )}
              {netValue === a && (
                <circle cx={mapX(a)} cy="50" r="9" fill="none" stroke="#0284c7" strokeWidth="2" />
              )}
              <circle cx={mapX(a)} cy="50" r="4.5" fill="#0284c7" stroke="#fff" strokeWidth="1.5" />
              <circle cx={mapX(netValue)} cy="50" r="5.5" fill="#0f766e" stroke="#fff" strokeWidth="1.8" />
            </svg>
          </div>
        </Scene>
      )}
    </LabShell>
  );
}
