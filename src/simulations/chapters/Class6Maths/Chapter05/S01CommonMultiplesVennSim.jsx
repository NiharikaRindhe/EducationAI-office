import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, StepperControl } from '../Chapter01/sims/MathUI';
import { CH05_S01_PRESETS, lcm } from './ch05Configs';

const LIMIT = 90;
const GRID_NUMS = Array.from({ length: LIMIT }, (_, i) => i + 1);

export default function S01CommonMultiplesVennSim() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(5);

  const period = useMemo(() => lcm(a, b), [a, b]);

  const stats = useMemo(() => {
    const onlyA = [];
    const onlyB = [];
    const both = [];
    let outsideCount = 0;

    for (let n = 1; n <= LIMIT; n += 1) {
      const ma = n % a === 0;
      const mb = n % b === 0;
      if (ma && mb) both.push(n);
      else if (ma) onlyA.push(n);
      else if (mb) onlyB.push(n);
      else outsideCount += 1;
    }
    return {
      onlyA,
      onlyB,
      both,
      outsideCount,
      totalA: onlyA.length + both.length,
      totalB: onlyB.length + both.length,
    };
  }, [a, b]);

  return (
    <LabShell
      question="Why do two periodic multiples intersect strictly at every multiple of their Least Common Multiple (LCM)?"
      note={`First common multiple: LCM(${a}, ${b}) = ${period}. Totals in 1–90: ×${a} = ${stats.totalA}, ×${b} = ${stats.totalB}, Both = ${stats.both.length}.`}
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {CH05_S01_PRESETS.map((p) => (
            <Pill
              key={p.id}
              active={a === p.a && b === p.b}
              onClick={() => {
                setA(p.a);
                setB(p.b);
              }}
            >
              {p.label}
            </Pill>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StepperControl label="Idli (a)" value={a} min={2} max={12} onChange={setA} />
          <StepperControl label="Vada (b)" value={b} min={2} max={12} onChange={setB} />
        </div>
      </div>

      {/* Synced 1–90 Grid + Venn Diagram */}
      <Scene>
        <div className="grid grid-cols-10 gap-1">
          {GRID_NUMS.map((n) => {
            const ma = n % a === 0;
            const mb = n % b === 0;
            let cls = 'bg-slate-100/70 text-slate-400';
            if (ma && mb) cls = 'bg-indigo-600 font-bold text-white';
            else if (ma) cls = 'bg-teal-50 font-semibold text-teal-800';
            else if (mb) cls = 'bg-amber-50 font-semibold text-amber-800';

            return (
              <div
                key={n}
                className={`flex h-7 items-center justify-center rounded-md font-mono text-[11px] transition ${cls}`}
              >
                {n}
              </div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <svg viewBox="0 0 420 176" className="h-auto w-full select-none">
            <rect x="6" y="4" width="408" height="168" rx="14" fill="#f8fafc" stroke="#cbd5e1" />
            <circle cx="168" cy="94" r="58" fill="#14b8a6" fillOpacity="0.18" stroke="#0d9488" strokeWidth="2" />
            <circle cx="252" cy="94" r="58" fill="#f59e0b" fillOpacity="0.18" stroke="#d97706" strokeWidth="2" />

            <text x="142" y="25" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
              ×{a} ({stats.totalA})
            </text>
            <text x="278" y="25" textAnchor="middle" className="fill-amber-800 text-[11px] font-bold">
              ×{b} ({stats.totalB})
            </text>

            <text x="146" y="96" textAnchor="middle" className="fill-teal-900 font-mono text-xl font-bold">
              {stats.onlyA.length}
            </text>
            <text x="146" y="112" textAnchor="middle" className="fill-teal-700 text-[10px]">
              Only ×{a}
            </text>

            <text x="210" y="92" textAnchor="middle" className="fill-indigo-700 font-mono text-xl font-bold">
              {stats.both.length}
            </text>
            <text x="210" y="109" textAnchor="middle" className="fill-indigo-700 text-[10px] font-bold">
              Both
            </text>

            <text x="274" y="96" textAnchor="middle" className="fill-amber-900 font-mono text-xl font-bold">
              {stats.onlyB.length}
            </text>
            <text x="274" y="112" textAnchor="middle" className="fill-amber-700 text-[10px]">
              Only ×{b}
            </text>

            <text x="398" y="160" textAnchor="end" className="fill-slate-500 font-mono text-[11px]">
              Outside: {stats.outsideCount}
            </text>
          </svg>

          <div className="space-y-1.5 py-2 text-xs">
            <div className="flex items-center justify-between font-semibold text-slate-800">
              <span>Common Multiples</span>
              <span className="font-mono text-indigo-700">LCM = {period}</span>
            </div>
            <div className="flex flex-wrap gap-1 font-mono">
              {stats.both.length > 0 ? (
                stats.both.map((n) => (
                  <span key={n} className="rounded bg-indigo-100 px-1.5 py-0.5 font-bold text-indigo-800">
                    {n}
                  </span>
                ))
              ) : (
                <span className="font-sans text-slate-500">None in 1–90 (first: {period})</span>
              )}
            </div>
          </div>
        </div>
      </Scene>
    </LabShell>
  );
}
