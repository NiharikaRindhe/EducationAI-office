import { useState } from 'react';
import { LabShell, Pill, Scene, StepperControl } from '../Chapter01/sims/MathUI';

const MAX_WHOLES = 3;

export default function S02FractionNumberLineSim() {
  const [den, setDen] = useState(4);
  const [count, setCount] = useState(11);
  const [packed, setPacked] = useState(false);

  const clampedCount = Math.min(count, MAX_WHOLES * den);
  const wholePart = Math.floor(clampedCount / den);
  const remPart = clampedCount % den;

  const mixedLabel =
    remPart === 0 ? `${wholePart}` : wholePart > 0 ? `${wholePart} ${remPart}/${den}` : `${clampedCount}/${den}`;

  const handleDenChange = (nextD) => {
    setDen(nextD);
    setCount((c) => Math.min(c, MAX_WHOLES * nextD));
  };

  // SVG number line coords [0, 3] mapped to [30 .. 610]
  const lineStart = 30;
  const lineLen = 580;
  const totalTicks = MAX_WHOLES * den;
  const markerX = lineStart + (clampedCount / totalTicks) * lineLen;

  return (
    <LabShell
      question="How do repeated 1/d length strips align with points beyond 1 on a number line — and regroup into mixed numbers?"
      note={
        packed
          ? `Packed wholes: ${clampedCount} × (1/${den}) = ${wholePart} whole(s)${remPart > 0 ? ` + ${remPart}/${den}` : ''} = ${mixedLabel}.`
          : `Measuring from 0 in 1/${den} intervals: ${clampedCount} steps land at ${clampedCount}/${den} (= ${mixedLabel}).`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <StepperControl label="Parts per Whole (d)" value={den} min={2} max={8} onChange={handleDenChange} />
          <StepperControl label="Steps (n)" value={clampedCount} min={0} max={totalTicks} onChange={setCount} />
        </div>
        <Pill active={packed} onClick={() => setPacked((p) => !p)}>
          {packed ? 'Packed into Wholes' : 'Pack Wholes'}
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 205" className="h-auto w-full select-none">
          {/* Top Measurement Strips (either Individual 1/d bricks OR Packed Whole Bars + Remainder) */}
          {packed ? (
            <>
              {Array.from({ length: wholePart }, (_, w) => {
                const wx = lineStart + ((w * den) / totalTicks) * lineLen;
                const ww = (den / totalTicks) * lineLen;
                return (
                  <g key={`whole-${w}`}>
                    <rect x={wx} y="24" width={ww - 2} height="34" rx="6" fill="#0d9488" />
                    <text x={wx + ww / 2} y="45" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                      1 Whole ({den}/{den})
                    </text>
                  </g>
                );
              })}
              {Array.from({ length: remPart }, (_, r) => {
                const bx = lineStart + ((wholePart * den + r) / totalTicks) * lineLen;
                const bw = lineLen / totalTicks;
                return (
                  <g key={`rem-${r}`}>
                    <rect x={bx} y="24" width={Math.max(4, bw - 2)} height="34" rx="5" fill="#f59e0b" />
                    {bw >= 22 && (
                      <text
                        x={bx + bw / 2}
                        y="44"
                        textAnchor="middle"
                        className={`fill-white font-mono font-bold ${bw < 30 ? 'text-[9px]' : 'text-[10px]'}`}
                      >
                        1/{den}
                      </text>
                    )}
                  </g>
                );
              })}
            </>
          ) : (
            Array.from({ length: clampedCount }, (_, i) => {
              const bx = lineStart + (i / totalTicks) * lineLen;
              const bw = lineLen / totalTicks;
              return (
                <g key={`unit-${i}`}>
                  <rect
                    x={bx}
                    y="24"
                    width={Math.max(4, bw - 2)}
                    height="34"
                    rx="4"
                    fill={i < wholePart * den ? '#14b8a6' : '#f59e0b'}
                  />
                  {bw >= 22 && (
                    <text
                      x={bx + bw / 2}
                      y="44"
                      textAnchor="middle"
                      className={`fill-white font-mono font-bold ${bw < 30 ? 'text-[9px]' : 'text-[10px]'}`}
                    >
                      1/{den}
                    </text>
                  )}
                </g>
              );
            })
          )}

          {/* Number Line */}
          <line x1={lineStart} y1="126" x2={lineStart + lineLen} y2="126" stroke="#334155" strokeWidth="2" />

          {/* Continuous highlighted length bar flush along number line */}
          {clampedCount > 0 && (
            <line x1={lineStart} y1="126" x2={markerX} y2="126" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
          )}

          {/* Sub-interval ticks & major whole labels */}
          {Array.from({ length: totalTicks + 1 }, (_, t) => {
            const x = lineStart + (t / totalTicks) * lineLen;
            const isWhole = t % den === 0;
            return (
              <g key={t}>
                <line
                  x1={x}
                  y1={isWhole ? 115 : 120}
                  x2={x}
                  y2={isWhole ? 138 : 132}
                  stroke={isWhole ? '#0f172a' : '#64748b'}
                  strokeWidth={isWhole ? '2.2' : '1.2'}
                />
                {isWhole && (
                  <text x={x} y="156" textAnchor="middle" className="fill-slate-900 font-mono text-sm font-bold">
                    {t / den}
                  </text>
                )}
              </g>
            );
          })}

          {/* Active Point Marker + Synced Label */}
          <line x1={markerX} y1="62" x2={markerX} y2="118" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3,3" />
          <circle cx={markerX} cy="126" r="7" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
          <text
            x={markerX}
            y="186"
            textAnchor={markerX > 560 ? 'end' : markerX < 80 ? 'start' : 'middle'}
            className="fill-sky-800 font-mono text-sm font-bold"
          >
            {clampedCount}/{den} {remPart === 0 || wholePart > 0 ? `= ${mixedLabel}` : ''}
          </text>
        </svg>
      </Scene>
    </LabShell>
  );
}
