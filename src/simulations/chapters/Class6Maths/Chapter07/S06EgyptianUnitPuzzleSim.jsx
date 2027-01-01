import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { CH07_S06_TARGETS, EGYPTIAN_UNITS, addFrac, cmpFrac, subFrac } from './ch07Configs';

const UNIT_COLOR_BY_DEN = {
  2: '#0d9488',
  3: '#d97706',
  4: '#2563eb',
  6: '#db2777',
  8: '#7c3aed',
  12: '#059669',
  24: '#ea580c',
};

function initialPlacedFor(id) {
  if (id === '1') return [2, 3];
  if (id === '19-24') return [2, 6];
  return [];
}

export default function S06EgyptianUnitPuzzleSim() {
  const [targetId, setTargetId] = useState('1');
  const [placedDens, setPlacedDens] = useState(() => initialPlacedFor('1'));

  const target = useMemo(
    () => CH07_S06_TARGETS.find((t) => t.id === targetId) || CH07_S06_TARGETS[0],
    [targetId]
  );

  const placedSum = useMemo(
    () => placedDens.reduce((acc, d) => addFrac(acc, { n: 1, d }), { n: 0, d: 1 }),
    [placedDens]
  );

  const remaining = useMemo(() => subFrac(target, placedSum), [target, placedSum]);

  const solved = remaining.n === 0;

  const handleSelectTarget = (id) => {
    setTargetId(id);
    setPlacedDens(initialPlacedFor(id));
  };

  const handleAddUnit = (d) => {
    if (placedDens.includes(d)) return;
    const nextSum = addFrac(placedSum, { n: 1, d });
    if (cmpFrac(nextSum, target) > 0) return;
    setPlacedDens((prev) => [...prev, d]);
  };

  const handleRemoveUnit = (d) => {
    setPlacedDens((prev) => prev.filter((x) => x !== d));
  };

  const targetPct = (target.n / target.d) * 100;

  return (
    <LabShell
      question="Can you compose the target fraction using ONLY distinct unit fractions (no repeated denominators)?"
      note={
        solved
          ? `Exact Egyptian representation! ${placedDens.map((d) => `1/${d}`).join(' + ')} = ${target.d === 1 ? target.n : `${target.n}/${target.d}`}.`
          : `Placed: ${placedDens.length ? placedDens.map((d) => `1/${d}`).join(' + ') : '0'}. Remaining exact gap = ${remaining.n}/${remaining.d} — tap another unused piece to fill it.`
      }
    >
      {/* Target Preset Strip */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CH07_S06_TARGETS.map((t) => (
          <Pill key={t.id} active={targetId === t.id} onClick={() => handleSelectTarget(t.id)}>
            Target: {t.label}
          </Pill>
        ))}
      </div>

      <Scene className="space-y-4">
        {/* Proportional Target Frame Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span>Target Frame = {target.d === 1 ? target.n : `${target.n}/${target.d}`} (tap any placed strip to remove)</span>
            <span className={`font-mono font-bold ${solved ? 'text-emerald-700' : 'text-amber-700'}`}>
              {solved ? 'Gap: 0 ✓' : `Gap left: ${remaining.n}/${remaining.d}`}
            </span>
          </div>

          <div className="relative h-12 w-full rounded-xl bg-slate-100/70">
            {target.n < target.d && (
              <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 font-mono text-[10px] font-semibold text-slate-400">
                1 whole
              </span>
            )}
            <div
              className="flex h-full overflow-hidden rounded-xl bg-slate-200/70 ring-1 ring-slate-400/70"
              style={{ width: `${Math.min(100, targetPct)}%` }}
            >
              {placedDens.map((d) => {
                const relWidthPct = ((1 / d) / (target.n / target.d)) * 100;
                const showLabel = d <= 12;
                return (
                  <button
                    key={d}
                    type="button"
                    title={`1/${d} — tap to remove`}
                    aria-label={`Remove 1/${d}`}
                    onClick={() => handleRemoveUnit(d)}
                    style={{ width: `${relWidthPct}%`, backgroundColor: UNIT_COLOR_BY_DEN[d] || '#0284c7' }}
                    className={`flex h-full items-center justify-center overflow-hidden whitespace-nowrap border-r border-white font-mono font-bold text-white transition hover:opacity-85 last:border-r-0 ${
                      d >= 12 ? 'text-[10px]' : 'text-xs'
                    }`}
                  >
                    {showLabel ? `1/${d}` : ''}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Distinct Unit-Fraction Palette */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-3">
          {EGYPTIAN_UNITS.map((d) => {
            const alreadyUsed = placedDens.includes(d);
            const wouldOvershoot = cmpFrac(addFrac(placedSum, { n: 1, d }), target) > 0;
            const disabled = alreadyUsed || wouldOvershoot;
            return (
              <button
                key={d}
                type="button"
                disabled={disabled}
                onClick={() => handleAddUnit(d)}
                className={`rounded-xl px-3 py-2 font-mono text-sm font-bold transition ${
                  alreadyUsed
                    ? 'bg-emerald-50 text-emerald-700 opacity-55 cursor-not-allowed'
                    : wouldOvershoot
                      ? 'bg-slate-100/60 text-slate-300 cursor-not-allowed'
                      : 'cursor-pointer bg-slate-100 text-slate-800 hover:bg-teal-50 hover:text-teal-800'
                }`}
              >
                + 1/{d}
              </button>
            );
          })}
        </div>
      </Scene>
    </LabShell>
  );
}
