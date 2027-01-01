import { useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { CH07_S04_PRESETS, cmpFrac, lcm } from './ch07Configs';

function MiniStep({ value, min, max, onChange, label }) {
  return (
    <span className="inline-flex items-center gap-1 font-mono text-xs font-bold">
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="h-7 w-7 cursor-pointer rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-35"
      >
        −
      </button>
      <span className="min-w-[1.5rem] text-center">{value}</span>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="h-7 w-7 cursor-pointer rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-35"
      >
        +
      </button>
    </span>
  );
}

export default function S04FractionCompareGridSim() {
  const [fracA, setFracA] = useState({ n: 2, d: 3 });
  const [fracB, setFracB] = useState({ n: 3, d: 5 });
  const [showCommonGrid, setShowCommonGrid] = useState(false);

  const cmp = cmpFrac(fracA, fracB);
  const sign = cmp > 0 ? '>' : cmp < 0 ? '<' : '=';
  const commonD = lcm(fracA.d, fracB.d);
  const scaledA = fracA.n * (commonD / fracA.d);
  const scaledB = fracB.n * (commonD / fracB.d);

  const strategy =
    fracA.d === fracB.d
      ? `Same Denominator (/${fracA.d}): compare piece counts (${fracA.n} vs ${fracB.n}).`
      : fracA.n === fracB.n
        ? `Same Numerator (${fracA.n} pieces): smaller denominator makes larger pieces (${fracA.d} vs ${fracB.d}).`
        : showCommonGrid
          ? `Common Grid (LCM = ${commonD}): ${fracA.n}/${fracA.d} = ${scaledA}/${commonD} vs ${fracB.n}/${fracB.d} = ${scaledB}/${commonD}.`
          : `Unlike Units (/${fracA.d} vs /${fracB.d}): turn on Common Grid (/${commonD}) to compare equal pieces.`;

  return (
    <LabShell
      question="How do same-denominator, same-numerator, and LCM common-grid comparisons determine which fraction is larger?"
      note={`${fracA.n}/${fracA.d} ${sign} ${fracB.n}/${fracB.d} · ${strategy}`}
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {CH07_S04_PRESETS.map((p) => (
            <Pill
              key={p.label}
              active={fracA.n === p.a.n && fracA.d === p.a.d && fracB.n === p.b.n && fracB.d === p.b.d}
              onClick={() => {
                setFracA(p.a);
                setFracB(p.b);
              }}
            >
              {p.label}
            </Pill>
          ))}
        </div>
        <Pill active={showCommonGrid} onClick={() => setShowCommonGrid((v) => !v)}>
          Common Grid (/{commonD})
        </Pill>
      </div>

      <Scene className="space-y-4">
        {/* Equal-Width Comparison Bars */}
        {[
          { label: 'Fraction A', frac: fracA, setFrac: setFracA, color: '#0d9488', scaled: scaledA },
          { label: 'Fraction B', frac: fracB, setFrac: setFracB, color: '#d97706', scaled: scaledB },
        ].map(({ label, frac, setFrac, color, scaled }) => {
          const activeDen = showCommonGrid ? commonD : frac.d;
          const activeNum = showCommonGrid ? scaled : frac.n;
          const fillPct = (frac.n / frac.d) * 100;
          return (
            <div key={label} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3 font-semibold text-slate-800">
                  <span style={{ color }}>{label}:</span>
                  <span>
                    <MiniStep
                      label={`${label} numerator`}
                      value={frac.n}
                      min={1}
                      max={frac.d}
                      onChange={(n) => setFrac((prev) => ({ ...prev, n }))}
                    />
                    {' / '}
                    <MiniStep
                      label={`${label} denominator`}
                      value={frac.d}
                      min={2}
                      max={10}
                      onChange={(d) => setFrac((prev) => ({ n: Math.min(prev.n, d), d }))}
                    />
                  </span>
                </div>
                <span className="font-mono font-bold text-slate-700">
                  {showCommonGrid ? `${frac.n}/${frac.d} = ${scaled}/${commonD}` : `${frac.n}/${frac.d}`}
                  {showCommonGrid && activeDen > 36 ? ' (exact bar)' : ''}
                </span>
              </div>

              <div className="relative h-9 w-full overflow-hidden rounded-lg bg-slate-100">
                <div
                  className="h-full transition-all duration-200"
                  style={{ width: `${fillPct}%`, backgroundColor: color }}
                />
                {activeDen <= 36 && (
                  <svg
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {Array.from({ length: activeDen - 1 }, (_, i) => {
                      const pos = ((i + 1) / activeDen) * 100;
                      const insideFill = i + 1 < activeNum;
                      return (
                        <line
                          key={i}
                          x1={pos}
                          y1="0"
                          x2={pos}
                          y2="10"
                          stroke={insideFill ? '#ffffff' : '#94a3b8'}
                          strokeOpacity={insideFill ? 0.85 : 0.45}
                          strokeWidth="1.2"
                          vectorEffect="non-scaling-stroke"
                        />
                      );
                    })}
                  </svg>
                )}
              </div>
            </div>
          );
        })}

        {/* Ordered Synced Number Line [0 .. 1] */}
        <div className="border-t border-slate-100 pt-3">
          <svg viewBox="0 0 600 76" className="h-auto w-full select-none">
            <line x1="30" y1="34" x2="570" y2="34" stroke="#334155" strokeWidth="2" />
            <circle cx="30" cy="34" r="3.5" fill="#334155" />
            <text x="20" y="38" textAnchor="end" className="fill-slate-600 font-mono text-xs font-bold">0</text>
            <circle cx="570" cy="34" r="3.5" fill="#334155" />
            <text x="580" y="38" textAnchor="start" className="fill-slate-600 font-mono text-xs font-bold">1</text>

            {/* Position A & B cleanly */}
            {[
              { tag: 'A', frac: fracA, color: '#0d9488', yOff: 16 },
              { tag: 'B', frac: fracB, color: '#d97706', yOff: 62 },
            ].map(({ tag, frac, color, yOff }) => {
              const x = 30 + (frac.n / frac.d) * 540;
              const anchor = x > 535 ? 'end' : x < 65 ? 'start' : 'middle';
              return (
                <g key={tag}>
                  <circle cx={x} cy="34" r="6" fill={color} stroke="#ffffff" strokeWidth="1.5" />
                  <text x={x} y={yOff} textAnchor={anchor} className="font-mono text-[11px] font-bold" fill={color}>
                    {tag} ({frac.n}/{frac.d})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </Scene>
    </LabShell>
  );
}
