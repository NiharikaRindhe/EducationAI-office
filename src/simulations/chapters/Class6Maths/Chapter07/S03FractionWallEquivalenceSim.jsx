import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';
import { CH07_S03_SIMPLIFY_PRESETS, gcd, getDivisors, reduceFrac } from './ch07Configs';

const WALL_ROWS = [2, 3, 4, 6, 8, 12];

export default function S03FractionWallEquivalenceSim() {
  const [mode, setMode] = useState('wall'); // 'wall' | 'scale'
  const [laserRatio, setLaserRatio] = useState({ n: 1, d: 2 });

  const [baseNum, setBaseNum] = useState(12);
  const [baseDen, setBaseDen] = useState(18);
  const [scaleK, setScaleK] = useState(1);

  const laserPct = (laserRatio.n / laserRatio.d) * 100;

  const equivalentMatches = useMemo(() => {
    const red = reduceFrac(laserRatio.n, laserRatio.d);
    return WALL_ROWS.filter((den) => (den * red.n) % red.d === 0).map((den) => ({
      n: (den * red.n) / red.d,
      d: den,
    }));
  }, [laserRatio]);

  const activeNum = baseNum * scaleK;
  const activeDen = baseDen * scaleK;
  const commonGcd = gcd(activeNum, activeDen);
  const commonDivs = useMemo(() => getDivisors(commonGcd), [commonGcd]);

  const handleSelectSimplifyPreset = (p) => {
    setBaseNum(p.n);
    setBaseDen(p.d);
    setScaleK(1);
  };

  const applyDivideBy = (g) => {
    setBaseNum(activeNum / g);
    setBaseDen(activeDen / g);
    setScaleK(1);
  };

  return (
    <LabShell
      question="Why does multiplying or dividing both numerator and denominator by the same whole number preserve total covered length?"
      note={
        mode === 'wall'
          ? `Aligned fractions along the red laser: ${equivalentMatches.map((m) => `${m.n}/${m.d}`).join(' = ')}.`
          : commonGcd === 1
            ? `${activeNum}/${activeDen} is in Lowest Terms (gcd(${activeNum}, ${activeDen}) = 1 — cannot group further!).`
            : `${activeNum}/${activeDen} shares common factor(s) [${commonDivs.join(', ')}] — tap a divisor button to group cells toward lowest terms.`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'wall'} onClick={() => setMode('wall')}>
            Fraction Wall (p. 164)
          </Pill>
          <Pill active={mode === 'scale'} onClick={() => setMode('scale')}>
            Subdivide &amp; Lowest Terms (p. 172)
          </Pill>
        </div>

        {mode === 'wall' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: '1/2', n: 1, d: 2 },
              { label: '1/3', n: 1, d: 3 },
              { label: '2/3', n: 2, d: 3 },
              { label: '3/4', n: 3, d: 4 },
            ].map((b) => (
              <Pill
                key={b.label}
                active={laserRatio.n * b.d === b.n * laserRatio.d}
                onClick={() => setLaserRatio({ n: b.n, d: b.d })}
              >
                {b.label}
              </Pill>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            {CH07_S03_SIMPLIFY_PRESETS.map((p) => (
              <Pill
                key={p.label}
                active={baseNum === p.n && baseDen === p.d && scaleK === 1}
                onClick={() => handleSelectSimplifyPreset(p)}
              >
                {p.label}
              </Pill>
            ))}
          </div>
        )}
      </div>

      <Scene>
        {mode === 'wall' ? (
          <div className="relative space-y-1.5">
            {/* Vertical Alignment Laser Line */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 z-10 w-0 -translate-x-[1px] border-l-2 border-dashed border-rose-500 transition-all duration-300"
              style={{ left: `${laserPct}%` }}
            />

            {WALL_ROWS.map((den) => {
              const shadedCount = Math.round((laserRatio.n / laserRatio.d) * den);
              const exactMatch = (den * laserRatio.n) % laserRatio.d === 0;
              return (
                <div key={den} className="flex h-8 w-full overflow-hidden rounded-lg bg-slate-100/70">
                  {Array.from({ length: den }, (_, c) => {
                    const shaded = exactMatch ? c < shadedCount : (c + 1) * laserRatio.d <= laserRatio.n * den;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setLaserRatio({ n: c + 1, d: den })}
                        className={`flex flex-1 cursor-pointer items-center justify-center border-r border-white font-mono text-[10px] font-bold last:border-r-0 transition ${
                          shaded
                            ? exactMatch
                              ? 'bg-emerald-500 text-white'
                              : 'bg-sky-200 text-sky-900'
                            : 'bg-slate-100/70 text-slate-500 hover:bg-slate-200/70'
                        }`}
                      >
                        1/{den}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4">
            {/* True Proportional Bar with optional cell dividers (suppressed > 60 parts) */}
            <div className="space-y-2 py-1">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>
                  Current fraction: <span className="font-mono text-base font-bold text-teal-800">{activeNum}/{activeDen}</span>
                </span>
                <span className="font-mono text-slate-500">
                  {commonGcd === 1 ? 'Lowest Terms ✓' : `GCD = ${commonGcd}`}
                  {activeDen > 60 ? ' · dividers hidden > 60' : ''}
                </span>
              </div>

              <div className="relative h-10 w-full overflow-hidden rounded-lg bg-slate-100">
                <div
                  className="h-full bg-teal-500 transition-all duration-200"
                  style={{ width: `${(activeNum / activeDen) * 100}%` }}
                />
                {activeDen <= 60 && (
                  <div className="pointer-events-none absolute inset-0 flex">
                    {Array.from({ length: activeDen }, (_, i) => (
                      <div key={i} className="flex-1 border-r border-white/75 last:border-r-0" />
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex-1 min-w-[200px]">
                <SliderControl
                  label="Subdivide (×k)"
                  value={scaleK}
                  min={1}
                  max={baseDen <= 20 ? 3 : 2}
                  step={1}
                  displayValue={`×${scaleK}`}
                  onChange={setScaleK}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {commonDivs.length > 0 && (
                  <span className="text-xs font-semibold text-slate-500">Simplify:</span>
                )}
                {commonDivs.map((g) => (
                  <Pill key={g} active={false} onClick={() => applyDivideBy(g)}>
                    ÷ {g}{g === commonGcd ? ' (GCD)' : ''}
                  </Pill>
                ))}
              </div>
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
