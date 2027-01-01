import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, StepperControl } from '../Chapter01/sims/MathUI';
import { CH05_S04_PRESETS, gcd, getFactors, lcm } from './ch05Configs';

export default function S04CoprimeThreadArtSim() {
  const [pegs, setPegs] = useState(12);
  const [gap, setGap] = useState(4);

  const g = gcd(pegs, gap);
  const pairLcm = lcm(pegs, gap);
  const product = pegs * gap;
  const isCoprime = g === 1;
  const isZeroMod = gap % pegs === 0;
  const wrapText = gap > pegs ? ` (${gap} mod ${pegs} = ${gap % pegs})` : '';

  const cycleEdges = useMemo(() => {
    const edges = [];
    let cur = 0;
    const maxLen = Math.round(pegs / g);
    for (let i = 0; i < maxLen; i += 1) {
      const next = (cur + gap) % pegs;
      edges.push({ from: cur, to: next, idx: i });
      cur = next;
      if (cur === 0) break;
    }
    return edges;
  }, [pegs, gap, g]);

  const visitedPegs = useMemo(() => {
    const set = new Set([0]);
    cycleEdges.forEach((e) => set.add(e.to));
    return set;
  }, [cycleEdges]);

  const pegCoords = useMemo(() => {
    const r = 104;
    const cx = 140;
    const cy = 140;
    return Array.from({ length: pegs }, (_, i) => {
      const angle = (i / pegs) * Math.PI * 2 - Math.PI / 2;
      return {
        idx: i,
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
        lx: cx + (r + 18) * Math.cos(angle),
        ly: cy + (r + 18) * Math.sin(angle),
      };
    });
  }, [pegs]);

  const commonFactors = useMemo(() => {
    const fn = getFactors(pegs);
    const fk = getFactors(gap);
    return fn.filter((f) => fk.includes(f));
  }, [pegs, gap]);

  return (
    <LabShell
      question="Why does thread wrapping visit every single peg and give LCM(N, k) = N × k iff gcd(N, k) = 1?"
      note={
        isCoprime
          ? `Co-prime (${pegs}, ${gap})${wrapText}: gcd = 1 → touches all ${pegs} pegs, and LCM = ${pairLcm} = ${pegs} × ${gap}.`
          : isZeroMod
            ? `Self-loop 0 → 0${wrapText}: ${gap} is a multiple of ${pegs}, so gcd(${pegs}, ${gap}) = ${g} and LCM = ${pairLcm}.`
            : `Not co-prime${wrapText}: gcd(${pegs}, ${gap}) = ${g} → closes after ${cycleEdges.length}/${pegs} pegs, and LCM = ${pairLcm} < ${product}.`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {CH05_S04_PRESETS.map((p) => (
            <Pill
              key={p.id}
              active={pegs === p.n && gap === p.k}
              onClick={() => {
                setPegs(p.n);
                setGap(p.k);
              }}
            >
              {p.label}
            </Pill>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StepperControl label="Pegs (N)" value={pegs} min={4} max={24} onChange={setPegs} />
          <StepperControl label="Gap (k)" value={gap} min={1} max={35} onChange={setGap} />
        </div>
      </div>

      <Scene>
        <div className="grid gap-4 md:grid-cols-[280px_1fr] md:items-center">
          <svg viewBox="0 0 280 280" className="mx-auto h-auto w-full max-w-[260px] select-none">
            <circle cx="140" cy="140" r="104" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

            {isZeroMod ? (
              <g>
                <circle cx="140" cy="50" r="13" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                <rect x="108" y="128" width="64" height="24" rx="12" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="140" y="144" textAnchor="middle" className="fill-amber-800 font-mono text-[11px] font-bold">
                  0 → 0
                </text>
              </g>
            ) : (
              cycleEdges.map((edge, i) => {
                if (edge.from === edge.to) return null;
                const p1 = pegCoords[edge.from];
                const p2 = pegCoords[edge.to];
                return (
                  <line
                    key={`${edge.from}-${edge.to}-${i}`}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isCoprime ? '#0d9488' : '#f59e0b'}
                    strokeWidth="2.2"
                    strokeOpacity="0.85"
                  />
                );
              })
            )}

            {pegCoords.map((p) => {
              const touched = visitedPegs.has(p.idx);
              return (
                <g key={p.idx}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={p.idx === 0 ? 6 : 4.5}
                    fill={p.idx === 0 ? '#4f46e5' : touched ? (isCoprime ? '#0d9488' : '#d97706') : '#cbd5e1'}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <text
                    x={p.lx}
                    y={p.ly + 3.5}
                    textAnchor="middle"
                    className={`font-mono text-[10px] ${touched ? 'fill-slate-800 font-bold' : 'fill-slate-400'}`}
                  >
                    {p.idx}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="space-y-2 text-xs">
            <div className="grid grid-cols-3 gap-2 border-b border-slate-100 pb-3 text-center">
              <div className="py-1.5">
                <div className="text-[11px] font-medium text-slate-500">Pegs Touched</div>
                <div className="font-mono text-base font-bold text-slate-900">
                  {cycleEdges.length} / {pegs}
                </div>
              </div>
              <div className="py-1.5">
                <div className="text-[11px] font-medium text-slate-500">LCM({pegs}, {gap})</div>
                <div className={`font-mono text-base font-bold ${isCoprime ? 'text-teal-700' : 'text-amber-700'}`}>
                  {pairLcm}
                </div>
              </div>
              <div className="py-1.5">
                <div className="text-[11px] font-medium text-slate-500">Product</div>
                <div className="font-mono text-base font-bold text-slate-900">{product}</div>
              </div>
            </div>

            <div className="py-1">
              <span className="font-semibold text-slate-600">Common factors: </span>
              <span className="font-mono font-bold text-slate-800">{commonFactors.join(', ')}</span>
              <span className={`ml-2 font-bold ${isCoprime ? 'text-teal-700' : 'text-amber-700'}`}>
                {isCoprime ? '(Co-prime)' : `(gcd = ${g})`}
              </span>
            </div>
          </div>
        </div>
      </Scene>
    </LabShell>
  );
}
