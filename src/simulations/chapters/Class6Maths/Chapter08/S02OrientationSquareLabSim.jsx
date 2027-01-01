import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';
import { quadAnalysis } from './ch08Configs';

const GRID_PRESETS = {
  axisSq: { label: 'Axis Square (3×3)', pts: [[2, 1], [5, 1], [5, 4], [2, 4]] },
  diamond: { label: '45° Tilted Square', pts: [[3, 1], [5, 3], [3, 5], [1, 3]] },
  tiltedSq: { label: 'Rotated √5 Square', pts: [[2, 1], [4, 2], [3, 4], [1, 3]] },
  rect: { label: 'Rectangle (4×2)', pts: [[1, 2], [5, 2], [5, 4], [1, 4]] },
  rhombus: { label: 'Tilted Rhombus (Not 90°)', pts: [[1, 1], [4, 2], [5, 5], [2, 4]] },
};

export default function S02OrientationSquareLabSim() {
  const [mode, setMode] = useState('grid'); // 'grid' | 'locked90'
  const [presetKey, setPresetKey] = useState('tiltedSq');
  const [abLen, setAbLen] = useState(5);

  const pts = GRID_PRESETS[presetKey].pts;
  const info = useMemo(() => quadAnalysis(pts), [pts]);
  const heightLocked = 3.5;

  return (
    <LabShell
      question="Why does rotating a square keep it a square — and why can't a 4-right-angles figure have unequal opposite sides?"
      note={
        mode === 'grid'
          ? info.isSquare
            ? `True Square in tilted orientation! All sides = ${info.sides[0].toFixed(2)} units and all corners = 90.0°.`
            : info.isRectangle
              ? `Rectangle (not a square)! Adjacent side pairs = ${info.sides[0].toFixed(2)}, ${info.sides[1].toFixed(2)} units; all corners = 90.0°.`
              : info.allEqual
                ? `Rhombus (not a square)! All 4 sides = ${info.sides[0].toFixed(2)} units, but corners = ${info.angles.map((a) => `${a.toFixed(0)}°`).join(', ')} (not 90°).`
                : `Not a square! Adjacent side pairs = ${info.sides[0].toFixed(2)}, ${info.sides[1].toFixed(2)} units; corners = ${info.angles.map((a) => `${a.toFixed(0)}°`).join(', ')}.`
          : `All 4 angles locked at 90°: sliding B moves side AB to ${abLen.toFixed(1)} cm, which mechanically forces opposite side DC = ${abLen.toFixed(1)} cm too!`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'grid'} onClick={() => setMode('grid')}>
            Rotated Dot-Grid (p. 194)
          </Pill>
          <Pill active={mode === 'locked90'} onClick={() => setMode('locked90')}>
            90°-Locked Frame (p. 197)
          </Pill>
        </div>

        {mode === 'grid' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {Object.entries(GRID_PRESETS).map(([k, p]) => (
              <Pill key={k} active={presetKey === k} onClick={() => setPresetKey(k)}>
                {p.label}
              </Pill>
            ))}
          </div>
        )}
      </div>

      {mode === 'locked90' && (
        <div className="py-1">
          <SliderControl
            label="Side AB Length"
            value={abLen}
            min={2}
            max={8}
            step={0.5}
            displayValue={`${abLen.toFixed(1)} cm`}
            onChange={setAbLen}
          />
        </div>
      )}

      <Scene>
        {mode === 'grid' ? (
          <div className="grid gap-4 md:grid-cols-[240px_1fr] md:items-center">
            <svg viewBox="0 0 210 210" className="mx-auto h-auto w-full max-w-[220px] select-none">
              {/* 7x7 Dot Grid */}
              {Array.from({ length: 7 }, (_, r) =>
                Array.from({ length: 7 }, (_, c) => (
                  <circle key={`${r}-${c}`} cx={15 + c * 30} cy={15 + r * 30} r="2.2" fill="#cbd5e1" />
                ))
              )}

              <polygon
                points={pts.map(([x, y]) => `${15 + x * 30},${15 + y * 30}`).join(' ')}
                fill={info.isSquare ? '#10b981' : '#f59e0b'}
                fillOpacity="0.22"
                stroke={info.isSquare ? '#059669' : '#d97706'}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />

              {pts.map(([x, y], i) => (
                <g key={i}>
                  <circle cx={15 + x * 30} cy={15 + y * 30} r="4.5" fill="#0f172a" />
                  <text
                    x={15 + x * 30 + (x >= 3 ? 9 : -9)}
                    y={15 + y * 30 + (y >= 3 ? 13 : -9)}
                    textAnchor={x >= 3 ? 'start' : 'end'}
                    className="fill-slate-800 font-mono text-[10px] font-bold"
                  >
                    {info.angles[i].toFixed(0)}°
                  </text>
                </g>
              ))}
            </svg>

            <div className="divide-y divide-slate-100 text-xs">
              <div className="py-2">
                <div className="font-semibold text-slate-500">4 Euclidean Side Lengths</div>
                <div className="mt-1 font-mono text-sm font-bold text-slate-900">
                  {info.sides.map((s) => s.toFixed(2)).join(' · ')}
                </div>
              </div>
              <div className="py-2">
                <div className="font-semibold text-slate-500">4 Interior Corner Angles</div>
                <div className="mt-1 font-mono text-sm font-bold text-slate-900">
                  {info.angles.map((a) => `${a.toFixed(1)}°`).join(' · ')}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <svg viewBox="0 0 400 190" className="mx-auto h-auto w-full max-w-[400px] select-none">
            {(() => {
              const pxPerCm = 28;
              const pxW = abLen * pxPerCm;
              const pxH = heightLocked * pxPerCm;
              const left = 200 - pxW / 2;
              const top = 42;
              return (
                <g>
                  <rect x={left} y={top} width={pxW} height={pxH} fill="#0d9488" fillOpacity="0.16" stroke="#0d9488" strokeWidth="3" />
                  {/* Fixed 90-degree corner squares */}
                  <polyline points={`${left},${top + 12} ${left + 12},${top + 12} ${left + 12},${top}`} fill="none" stroke="#0f172a" strokeWidth="1.5" />
                  <polyline points={`${left + pxW - 12},${top} ${left + pxW - 12},${top + 12} ${left + pxW},${top + 12}`} fill="none" stroke="#0f172a" strokeWidth="1.5" />
                  <polyline points={`${left},${top + pxH - 12} ${left + 12},${top + pxH - 12} ${left + 12},${top + pxH}`} fill="none" stroke="#0f172a" strokeWidth="1.5" />
                  <polyline points={`${left + pxW - 12},${top + pxH} ${left + pxW - 12},${top + pxH - 12} ${left + pxW},${top + pxH - 12}`} fill="none" stroke="#0f172a" strokeWidth="1.5" />

                  {/* Corner labels A-D */}
                  <text x={left - 8} y={top - 6} textAnchor="end" className="fill-slate-900 font-mono text-xs font-bold">A</text>
                  <text x={left + pxW + 8} y={top - 6} textAnchor="start" className="fill-slate-900 font-mono text-xs font-bold">B</text>
                  <text x={left + pxW + 8} y={top + pxH + 14} textAnchor="start" className="fill-slate-900 font-mono text-xs font-bold">C</text>
                  <text x={left - 8} y={top + pxH + 14} textAnchor="end" className="fill-slate-900 font-mono text-xs font-bold">D</text>

                  <text x={left + pxW / 2} y={top - 12} textAnchor="middle" className="fill-teal-800 font-mono text-xs font-bold">
                    AB = {abLen.toFixed(1)} cm
                  </text>
                  <text x={left + pxW / 2} y={top + pxH + 22} textAnchor="middle" className="fill-amber-800 font-mono text-xs font-bold">
                    DC forced to {abLen.toFixed(1)} cm
                  </text>
                  <text x={left - 10} y={top + pxH / 2 + 4} textAnchor="end" className="fill-slate-700 font-mono text-xs font-bold">
                    {heightLocked} cm
                  </text>
                  <text x={left + pxW + 10} y={top + pxH / 2 + 4} textAnchor="start" className="fill-slate-700 font-mono text-xs font-bold">
                    {heightLocked} cm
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
