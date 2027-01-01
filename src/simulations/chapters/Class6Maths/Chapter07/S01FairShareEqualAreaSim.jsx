import { useState } from 'react';
import { LabShell, Pill, Scene, StepperControl } from '../Chapter01/sims/MathUI';

function rotiSectorPath(cx, cy, r, idx, n) {
  const startA = (idx / n) * Math.PI * 2 - Math.PI / 2;
  const endA = ((idx + 1) / n) * Math.PI * 2 - Math.PI / 2;
  const x1 = cx + r * Math.cos(startA);
  const y1 = cy + r * Math.sin(startA);
  const x2 = cx + r * Math.cos(endA);
  const y2 = cy + r * Math.sin(endA);
  const large = endA - startA > Math.PI ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
}

export default function S01FairShareEqualAreaSim() {
  const [mode, setMode] = useState('share'); // 'share' | 'area'
  const [rotis, setRotis] = useState(3);
  const [children, setChildren] = useState(4);

  const wholePart = Math.floor(rotis / children);
  const remPart = rotis % children;
  const mixedText =
    wholePart > 0
      ? remPart === 0
        ? `${wholePart}`
        : `${wholePart} ${remPart}/${children}`
      : `${rotis}/${children}`;

  return (
    <LabShell
      question="Why does sharing m wholes equally among n people give m/n each—and why can different shapes cover the exact same fractional area?"
      note={
        mode === 'share'
          ? `${rotis} ÷ ${children} = ${rotis}/${children}${wholePart > 0 ? ` (= ${mixedText})` : ''}: slicing each roti into ${children} equal pieces gives Child #1 one 1/${children} slice from each of the ${rotis} rotis.`
          : 'A 1 × 6 tall strip and a 3 × 2 rectangular block look completely different, yet 6 identical copies of EITHER piece cover the exact same 6 × 6 chikki → both equal 1/6!'
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'share'} onClick={() => setMode('share')}>
            Equal Sharing (Rotis)
          </Pill>
          <Pill active={mode === 'area'} onClick={() => setMode('area')}>
            Shape vs Equal Area (1/6 Chikki)
          </Pill>
        </div>

        {mode === 'share' && (
          <div className="flex flex-wrap items-center gap-2">
            <StepperControl label="Rotis (m)" value={rotis} min={1} max={5} onChange={setRotis} />
            <StepperControl label="Children (n)" value={children} min={2} max={8} onChange={setChildren} />
          </div>
        )}
      </div>

      <Scene>
        {mode === 'share' ? (
          <div className="space-y-4">
            {/* Rotis cut into n equal sectors */}
            <svg viewBox="0 0 560 120" className="mx-auto h-auto w-full max-w-[540px] select-none">
              {Array.from({ length: rotis }, (_, rIdx) => {
                const spacing = 560 / Math.max(rotis, 1);
                const cx = spacing * rIdx + spacing / 2;
                const cy = 60;
                const radius = 44;
                return (
                  <g key={rIdx}>
                    {Array.from({ length: children }, (_, sIdx) => (
                      <path
                        key={sIdx}
                        d={rotiSectorPath(cx, cy, radius, sIdx, children)}
                        fill={sIdx === 0 ? '#0d9488' : '#e2e8f0'}
                        fillOpacity={sIdx === 0 ? 0.88 : 0.78}
                        stroke="#ffffff"
                        strokeWidth="1.8"
                      />
                    ))}
                    <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#334155" strokeWidth="1.4" />
                  </g>
                );
              })}
            </svg>

            {/* Child #1's Share & Facts */}
            <div className="grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2 sm:items-center sm:gap-6">
              <div className="py-1.5 text-center">
                <div className="text-xs font-semibold text-teal-800">Each Child&apos;s Equal Share (Child #1 highlighted)</div>
                <div className="mt-1 font-mono text-2xl font-bold text-teal-900">
                  {rotis}/{children} {wholePart > 0 ? `(${mixedText})` : ''}
                </div>
              </div>
              <div className="space-y-1 border-t border-slate-100 pt-2.5 font-mono text-xs text-slate-700 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                <div>Division: {rotis} ÷ {children} = {rotis}/{children}</div>
                <div>Repeated unit: {rotis} × (1/{children}) = {rotis}/{children}</div>
                <div>Sum of all shares: {children} × ({rotis}/{children}) = {rotis}</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 md:gap-0 md:divide-x md:divide-slate-200">
            {/* Chikki A: 1x6 Strips */}
            <div className="py-1 text-center md:pr-4">
              <div className="mb-2 text-xs font-bold text-slate-800">Partition A: Six 1 × 6 Strips</div>
              <svg viewBox="0 0 200 200" className="mx-auto h-auto w-full max-w-[180px] select-none">
                {Array.from({ length: 6 }, (_, i) => (
                  <rect
                    key={i}
                    x={10 + i * 30}
                    y="10"
                    width="30"
                    height="180"
                    fill={i === 0 ? '#0d9488' : '#e2e8f0'}
                    fillOpacity={i === 0 ? 0.8 : 0.65}
                  />
                ))}
                {/* Subtle 6×6 unit gridlines (30×30 squares) */}
                {Array.from({ length: 5 }, (_, i) => (
                  <g key={`grid-a-${i}`} stroke="#0f172a" strokeOpacity="0.18" strokeWidth="0.9" strokeDasharray="2,2">
                    <line x1={10 + (i + 1) * 30} y1="10" x2={10 + (i + 1) * 30} y2="190" />
                    <line x1="10" y1={10 + (i + 1) * 30} x2="190" y2={10 + (i + 1) * 30} />
                  </g>
                ))}
                {Array.from({ length: 6 }, (_, i) => (
                  <rect
                    key={`outline-a-${i}`}
                    x={10 + i * 30}
                    y="10"
                    width="30"
                    height="180"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.2"
                  />
                ))}
                <rect x="10" y="10" width="180" height="180" fill="none" stroke="#475569" strokeWidth="1.2" />
                <text x="25" y="104" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">1/6</text>
              </svg>
              <div className="mt-2 font-mono text-xs font-semibold text-teal-800">Area = 6 unit squares (1/6 of 36)</div>
            </div>

            {/* Chikki B: 3x2 Grid Blocks */}
            <div className="py-1 text-center md:pl-4">
              <div className="mb-2 text-xs font-bold text-slate-800">Partition B: Six 3 × 2 Blocks</div>
              <svg viewBox="0 0 200 200" className="mx-auto h-auto w-full max-w-[180px] select-none">
                {Array.from({ length: 3 }, (_, r) =>
                  Array.from({ length: 2 }, (_, c) => {
                    const isFirst = r === 0 && c === 0;
                    return (
                      <rect
                        key={`${r}-${c}`}
                        x={10 + c * 90}
                        y={10 + r * 60}
                        width="90"
                        height="60"
                        fill={isFirst ? '#d97706' : '#e2e8f0'}
                        fillOpacity={isFirst ? 0.82 : 0.65}
                      />
                    );
                  })
                )}
                {/* Subtle 6×6 unit gridlines (30×30 squares) */}
                {Array.from({ length: 5 }, (_, i) => (
                  <g key={`grid-b-${i}`} stroke="#0f172a" strokeOpacity="0.18" strokeWidth="0.9" strokeDasharray="2,2">
                    <line x1={10 + (i + 1) * 30} y1="10" x2={10 + (i + 1) * 30} y2="190" />
                    <line x1="10" y1={10 + (i + 1) * 30} x2="190" y2={10 + (i + 1) * 30} />
                  </g>
                ))}
                {Array.from({ length: 3 }, (_, r) =>
                  Array.from({ length: 2 }, (_, c) => (
                    <rect
                      key={`outline-b-${r}-${c}`}
                      x={10 + c * 90}
                      y={10 + r * 60}
                      width="90"
                      height="60"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="2.2"
                    />
                  ))
                )}
                <rect x="10" y="10" width="180" height="180" fill="none" stroke="#475569" strokeWidth="1.2" />
                <text x="55" y="45" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">1/6</text>
              </svg>
              <div className="mt-2 font-mono text-xs font-semibold text-amber-800">Area = 6 unit squares (1/6 of 36)</div>
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
