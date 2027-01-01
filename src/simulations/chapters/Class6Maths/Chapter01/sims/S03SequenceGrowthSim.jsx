import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, StepperControl } from './MathUI';

const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const sup = (k) => String(k).split('').map((d) => SUP_DIGITS[Number(d)]).join('');

const RULES = [
  {
    id: 'counting',
    label: 'Counting (+1)',
    shortLabel: 'Counting',
    ruleText: 'Add 1 each step',
    color: '#64748b',
    terms: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    id: 'virahanka',
    label: 'Virahānka (prev + prev)',
    shortLabel: 'Virahānka',
    ruleText: 'Sum previous 2 terms',
    color: '#0f766e',
    terms: [1, 2, 3, 5, 8, 13, 21],
  },
  {
    id: 'pow2',
    label: 'Powers of 2 (×2)',
    shortLabel: 'Powers of 2',
    ruleText: 'Double at each step',
    color: '#0284c7',
    terms: [1, 2, 4, 8, 16, 32, 64],
  },
  {
    id: 'pow3',
    label: 'Powers of 3 (×3)',
    shortLabel: 'Powers of 3',
    ruleText: 'Triple at each step',
    color: '#d97706',
    terms: [1, 3, 9, 27, 81, 243, 729],
  },
];

export function S03SequenceGrowthSim() {
  const [mode, setMode] = useState('compare'); // 'compare' | 'pow2proof'
  const [ruleA, setRuleA] = useState('virahanka');
  const [ruleB, setRuleB] = useState('pow2');
  const [step, setStep] = useState(5);
  const [kPow, setKPow] = useState(4);
  const [addOne, setAddOne] = useState(false);

  const seqA = RULES.find((r) => r.id === ruleA);
  const seqB = RULES.find((r) => r.id === ruleB);

  const visibleA = seqA.terms.slice(0, step);
  const visibleB = seqB.terms.slice(0, step);
  const maxBar = Math.max(...visibleA, ...visibleB, 1);

  const powTerms = useMemo(
    () => Array.from({ length: kPow }, (_, i) => 2 ** i),
    [kPow]
  );
  const partialSum = 2 ** kPow - 1;
  const totalWithOne = partialSum + (addOne ? 1 : 0);

  const noteText =
    mode === 'compare'
      ? `At step ${step}: ${seqA.label} reaches ${visibleA[step - 1]} (${seqA.ruleText}), while ${seqB.label} reaches ${visibleB[step - 1]} (${seqB.ruleText}).`
      : addOne
        ? `${powTerms.join(' + ')} + 1 = ${totalWithOne} = 2${sup(kPow)}. Adding +1 fills the final unit gap to complete the next power of 2!`
        : `${powTerms.join(' + ')} = ${partialSum} — always 1 less than 2${sup(kPow)} (${2 ** kPow}). Click "+1 Unit Tile" to trigger the cascade!`;

  return (
    <LabShell
      question="How fast do addition and doubling/tripling rules grow, and why does 1 + 2 + 4 + 8 + 1 = 16?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'compare'} onClick={() => setMode('compare')}>
          Compare Growth Rules
        </Pill>
        <Pill active={mode === 'pow2proof'} onClick={() => setMode('pow2proof')}>
          +1 Powers of 2 Proof
        </Pill>
        {mode === 'compare' ? (
          <StepperControl label="Steps" value={step} min={2} max={7} onChange={setStep} />
        ) : (
          <>
            <StepperControl label="Terms" value={kPow} min={2} max={5} onChange={setKPow} />
            <Pill active={addOne} onClick={() => setAddOne((v) => !v)}>
              {addOne ? '✓ Added +1' : '+1 Unit Tile'}
            </Pill>
          </>
        )}
      </div>

      {mode === 'compare' && (
        <div className="grid grid-cols-1 gap-2 py-1 sm:grid-cols-2">
          <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600">
            <span className="shrink-0 text-[11px] font-bold uppercase tracking-wide text-slate-400">
              Track A
            </span>
            <select
              value={ruleA}
              onChange={(e) => setRuleA(e.target.value)}
              className="w-full max-w-[200px] cursor-pointer rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200/70 focus:ring-2 focus:ring-teal-600/30 focus:outline-none"
            >
              {RULES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600">
            <span className="shrink-0 text-[11px] font-bold uppercase tracking-wide text-slate-400">
              Track B
            </span>
            <select
              value={ruleB}
              onChange={(e) => setRuleB(e.target.value)}
              className="w-full max-w-[200px] cursor-pointer rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200/70 focus:ring-2 focus:ring-teal-600/30 focus:outline-none"
            >
              {RULES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      <Scene>
        {mode === 'compare' ? (
          <svg viewBox="0 0 680 285" className="mx-auto block h-auto max-h-[285px] w-full">
            <text x={32} y={28} className="fill-slate-400 text-[11px] font-bold uppercase tracking-wider">
              Side-by-side Proportional Growth (Step 1 to {step})
            </text>
            <text x={648} y={28} textAnchor="end" className="fill-slate-400 text-[11px] font-semibold">
              Linear scale
            </text>

            {Array.from({ length: step }, (_, idx) => {
              const xCenter = 74 + idx * 86;
              const valA = visibleA[idx];
              const valB = visibleB[idx];
              const hA = Math.max(6, (valA / maxBar) * 168);
              const hB = Math.max(6, (valB / maxBar) * 168);

              return (
                <g key={idx}>
                  <rect
                    x={xCenter - 26}
                    y={230 - hA}
                    width={24}
                    height={hA}
                    rx={5}
                    fill={seqA.color}
                  />
                  <text
                    x={xCenter - 14}
                    y={224 - hA}
                    textAnchor="middle"
                    className="fill-slate-700 font-mono text-[11px] font-bold"
                  >
                    {valA}
                  </text>

                  <rect
                    x={xCenter + 2}
                    y={230 - hB}
                    width={24}
                    height={hB}
                    rx={5}
                    fill={seqB.color}
                  />
                  <text
                    x={xCenter + 14}
                    y={224 - hB}
                    textAnchor="middle"
                    className="fill-slate-700 font-mono text-[11px] font-bold"
                  >
                    {valB}
                  </text>

                  <text
                    x={xCenter}
                    y={252}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[11px] font-semibold"
                  >
                    n={idx + 1}
                  </text>
                </g>
              );
            })}

            <line x1={32} y1={231} x2={650} y2={231} stroke="#cbd5e1" strokeWidth={1.5} />

            {/* Legend */}
            <rect x={32} y={264} width={12} height={12} rx={3} fill={seqA.color} />
            <text x={50} y={274} className="fill-slate-700 text-[12px] font-semibold">
              {seqA.label}
            </text>
            <rect x={280} y={264} width={12} height={12} rx={3} fill={seqB.color} />
            <text x={298} y={274} className="fill-slate-700 text-[12px] font-semibold">
              {seqB.label}
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 680 260" className="mx-auto block h-auto max-h-[260px] w-full">
            {(() => {
              const target = 2 ** kPow;
              const barLeft = 40;
              const barMaxW = 600;
              const unitW = barMaxW / target;
              const colors = ['#0ea5e9', '#14b8a6', '#6366f1', '#f59e0b', '#ec4899'];

              let cursor = barLeft;
              const blocks = powTerms.map((term, idx) => {
                const w = term * unitW;
                const x = cursor;
                cursor += w;
                return (
                  <g key={term}>
                    <rect
                      x={x + 1}
                      y={68}
                      width={Math.max(4, w - 2)}
                      height={54}
                      rx={8}
                      fill={colors[idx % colors.length]}
                    />
                    <text
                      x={x + w / 2}
                      y={100}
                      textAnchor="middle"
                      className={`fill-white font-mono font-bold ${kPow === 5 && term === 1 ? 'text-[11px]' : 'text-[14px]'}`}
                    >
                      {term}
                    </text>
                  </g>
                );
              });

              const gapX = cursor;
              const gapW = unitW;

              return (
                <g>
                  <text x={40} y={44} className="fill-slate-500 text-[12px] font-bold uppercase tracking-wider">
                    Cumulative Powers of 2 (1 + 2 + ... + {2 ** (kPow - 1)})
                  </text>
                  {blocks}

                  {/* Missing +1 Unit Gap vs Filled Tile */}
                  {addOne ? (
                    <rect
                      x={gapX + 1}
                      y={68}
                      width={Math.max(6, gapW - 2)}
                      height={54}
                      rx={8}
                      fill="#10b981"
                      stroke="#047857"
                      strokeWidth={2}
                    />
                  ) : (
                    <rect
                      x={gapX + 1}
                      y={68}
                      width={Math.max(6, gapW - 2)}
                      height={54}
                      rx={8}
                      fill="#f1f5f9"
                      stroke="#94a3b8"
                      strokeDasharray="4 3"
                      strokeWidth={1.5}
                    />
                  )}
                  <text
                    x={gapX + gapW / 2}
                    y={99}
                    textAnchor="middle"
                    className={`font-mono font-bold ${kPow === 5 ? 'text-[10px]' : 'text-[12px]'} ${addOne ? 'fill-white' : 'fill-slate-500'}`}
                  >
                    +1
                  </text>

                  {/* Comparison Solid Target Bar 2^k below */}
                  <text x={40} y={162} className="fill-slate-500 text-[12px] font-bold uppercase tracking-wider">
                    Next Power of 2 Reference Bar (2{sup(kPow)} = {target})
                  </text>
                  <rect
                    x={barLeft}
                    y={176}
                    width={barMaxW}
                    height={46}
                    rx={10}
                    fill={addOne ? '#0f766e' : '#e2e8f0'}
                  />
                  <text
                    x={barLeft + barMaxW / 2}
                    y={204}
                    textAnchor="middle"
                    className={`font-mono text-[16px] font-extrabold ${
                      addOne ? 'fill-white' : 'fill-slate-600'
                    }`}
                  >
                    {addOne ? `${totalWithOne} = 2${sup(kPow)} (Exact Match!)` : `2${sup(kPow)} = ${target} (1 short)`}
                  </text>
                </g>
              );
            })()}
          </svg>
        )}
      </Scene>
    </LabShell>
  );
}
