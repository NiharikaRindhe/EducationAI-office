import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, StepperControl } from '../../Chapter01/sims/MathUI';

const SEED_PRESETS = [12, 17, 21, 22, 27, 100];
const COMPARE_PRESETS = [
  { label: 'None', val: null },
  { label: '16 (2⁴)', val: 16 },
  { label: '32 (2⁵)', val: 32 },
  { label: '64 (2⁶)', val: 64 },
  { label: '100', val: 100 },
];

function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}

function buildCollatz(start) {
  let n = Math.max(1, Math.min(200, Math.round(start)));
  const seq = [n];
  for (let i = 0; i < 160 && n !== 1; i += 1) {
    n = n % 2 === 0 ? n / 2 : 3 * n + 1;
    seq.push(n);
  }
  return seq;
}

export function S05CollatzLabSim() {
  const [seed, setSeed] = useState(17);
  const [compareSeed, setCompareSeed] = useState(16);
  const [stepLimit, setStepLimit] = useState(999);

  const fullSeq = useMemo(() => buildCollatz(seed), [seed]);
  const cmpSeq = useMemo(() => (compareSeed ? buildCollatz(compareSeed) : []), [compareSeed]);

  const shownCount = Math.min(fullSeq.length, stepLimit);
  const shownSeq = fullSeq.slice(0, shownCount);
  const finished = shownCount >= fullSeq.length;

  const peakVal = Math.max(...fullSeq);
  const firstPow2 = fullSeq.find((v) => v > 1 && isPowerOfTwo(v));

  const maxChartY = Math.max(...shownSeq, ...cmpSeq, 4);
  const maxChartX = Math.max(shownSeq.length, cmpSeq.length, 2);

  function coordX(i) {
    return 60 + (i / (maxChartX - 1)) * 586;
  }
  function coordY(v) {
    return 220 - (v / maxChartY) * 180;
  }

  function pickSeed(v) {
    setSeed(v);
    setStepLimit(999);
  }

  const currVal = shownSeq[shownSeq.length - 1];
  const nextRuleText =
    currVal % 2 === 0
      ? `even → ${currVal} ÷ 2 = ${currVal / 2}`
      : `odd → 3×${currVal} + 1 = ${3 * currVal + 1}`;
  const noteText = finished
    ? `Start ${seed}: peak = ${peakVal}, reaches 1 in ${fullSeq.length - 1} steps${firstPow2 ? ` (collapses smoothly once hitting power of 2: ${firstPow2})` : ''}. Note: proven for every 2^k, open conjecture in general!`
    : `Start ${seed} · Step ${shownCount - 1}: at ${currVal} (${nextRuleText}). Keep stepping or click Show All to reveal the full peak and step count.`;
  const densePlot = shownSeq.length > 40;
  const cmpDense = cmpSeq.length > 40;

  return (
    <LabShell
      question="Why do Collatz sequences climb unevenly yet collapse straight to 1 upon hitting a power of 2?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {SEED_PRESETS.map((p) => (
          <Pill key={p} active={seed === p} onClick={() => pickSeed(p)}>
            {p}
          </Pill>
        ))}
        <StepperControl label="Seed" value={seed} min={1} max={120} onChange={pickSeed} />
        <Pill
          active={false}
          disabled={shownCount <= 1}
          onClick={() => setStepLimit(1)}
        >
          Step-by-Step
        </Pill>
        {!finished && (
          <>
            <Pill active={false} onClick={() => setStepLimit((s) => s + 1)}>
              Next Step
            </Pill>
            <Pill active={false} onClick={() => setStepLimit(fullSeq.length)}>
              Show All
            </Pill>
          </>
        )}
        <label className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          <span>Compare:</span>
          <select
            aria-label="Compare overlay seed"
            value={compareSeed ?? ''}
            onChange={(e) => setCompareSeed(e.target.value ? Number(e.target.value) : null)}
            className="bg-transparent font-mono text-xs font-bold text-sky-700 outline-none"
          >
            {COMPARE_PRESETS.map((c) => (
              <option key={c.label} value={c.val ?? ''}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <Scene>
        <svg viewBox="0 0 680 278" className="mx-auto block h-auto max-h-[278px] w-full">
          <line x1={60} y1={220} x2={646} y2={220} stroke="#cbd5e1" strokeWidth={1.5} />
          <line x1={60} y1={40} x2={60} y2={220} stroke="#e2e8f0" strokeWidth={1.5} />
          <text x={50} y={44} textAnchor="end" className="fill-slate-400 font-mono text-[10px] font-bold">
            {maxChartY}
          </text>
          <text x={50} y={224} textAnchor="end" className="fill-slate-400 font-mono text-[10px] font-bold">
            0
          </text>
          <text x={60} y={235} textAnchor="middle" className="fill-slate-400 font-mono text-[10px] font-bold">
            0
          </text>
          <text x={353} y={235} textAnchor="middle" className="fill-slate-400 text-[10px] font-medium">
            Steps
          </text>
          <text x={646} y={235} textAnchor="end" className="fill-slate-400 font-mono text-[10px] font-bold">
            {maxChartX - 1}
          </text>

          {/* Optional Compare Overlay */}
          {cmpSeq.length > 1 && (
            <g>
              <polyline
                points={cmpSeq.map((v, i) => `${coordX(i).toFixed(1)},${coordY(v).toFixed(1)}`).join(' ')}
                fill="none"
                stroke="#0284c7"
                strokeDasharray="5 4"
                strokeWidth={2}
                strokeOpacity={0.75}
              />
              {cmpSeq.map((v, i) => (
                <circle key={`cmp-${i}`} cx={coordX(i)} cy={coordY(v)} r={cmpDense ? 2 : 3.5} fill="#0284c7" />
              ))}
            </g>
          )}

          {/* Primary Seed Trajectory */}
          {shownSeq.length > 1 && (
            <polyline
              points={shownSeq.map((v, i) => `${coordX(i).toFixed(1)},${coordY(v).toFixed(1)}`).join(' ')}
              fill="none"
              stroke="#0f766e"
              strokeWidth={densePlot ? 2 : 2.5}
              strokeLinejoin="round"
            />
          )}

          {shownSeq.map((v, i) => {
            const pow2 = isPowerOfTwo(v);
            const isOdd = v % 2 === 1 && v !== 1;
            const x = coordX(i);
            const y = coordY(v);
            const showLabel =
              shownSeq.length <= 20 || i === 0 || v === 1 || (finished && (v === peakVal || v === firstPow2));
            return (
              <g key={`p-${i}`}>
                <circle
                  cx={x}
                  cy={y}
                  r={pow2 ? (densePlot ? 4 : 6.5) : densePlot ? 2.5 : 5}
                  fill={pow2 ? '#10b981' : isOdd ? '#d97706' : '#0f766e'}
                  stroke="#ffffff"
                  strokeWidth={densePlot ? 1 : 1.6}
                />
                {showLabel && (
                  <text
                    x={x}
                    y={Math.max(14, y - 9)}
                    textAnchor={i === 0 ? 'start' : i === shownSeq.length - 1 ? 'end' : 'middle'}
                    className="fill-slate-700 font-mono text-[10px] font-bold"
                  >
                    {v}
                  </text>
                )}
              </g>
            );
          })}

          {/* Legend */}
          <circle cx={66} cy={258} r={4.5} fill="#d97706" />
          <text x={76} y={262} className="fill-slate-600 text-[11px] font-semibold">Odd (3n + 1)</text>
          <circle cx={176} cy={258} r={4.5} fill="#0f766e" />
          <text x={186} y={262} className="fill-slate-600 text-[11px] font-semibold">Even (n ÷ 2)</text>
          <circle cx={284} cy={258} r={5} fill="#10b981" />
          <text x={294} y={262} className="fill-slate-600 text-[11px] font-semibold">Power of 2 (direct collapse)</text>
          {compareSeed && (
            <>
              <line x1={476} y1={258} x2={498} y2={258} stroke="#0284c7" strokeDasharray="4 3" strokeWidth={2} />
              <text x={504} y={262} className="fill-sky-700 text-[11px] font-semibold">Compare ({compareSeed})</text>
            </>
          )}
        </svg>
      </Scene>

      <div className="flex max-h-24 flex-wrap items-center justify-center gap-1 overflow-y-auto border-t border-slate-100 pt-2.5 font-mono text-xs font-bold">
        {shownSeq.map((v, idx) => (
          <span key={idx} className="inline-flex items-center gap-1">
            <span
              className={`rounded px-1.5 py-0.5 ${
                isPowerOfTwo(v)
                  ? 'bg-emerald-100 text-emerald-900'
                  : v % 2 === 1
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-slate-100 text-slate-700'
              }`}
            >
              {v}
            </span>
            {idx < shownSeq.length - 1 && <span className="text-slate-400">→</span>}
          </span>
        ))}
      </div>
    </LabShell>
  );
}
