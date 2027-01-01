import { useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';
import { circleLineY } from './ch08Configs';

export default function S04RectangleDiagonalsSim() {
  const [mode, setMode] = useState('circleLine'); // 'diagonals' | 'angle' | 'circleLine'
  const [rectW, setRectW] = useState(6);
  const [splitAngle, setSplitAngle] = useState(60);
  const [diagLen, setDiagLen] = useState(7);

  // Diagonal Splits mode (fixed height = 4 cm)
  const rectH = 4;
  const diagVal = Math.hypot(rectW, rectH);
  const angA = (Math.atan2(rectH, rectW) * 180) / Math.PI;
  const angB = 90 - angA;

  // Circle-Line mode (base CD = 5 cm)
  const baseCD = 5;
  const intersectHeight = circleLineY(baseCD, diagLen);
  const canConstruct = intersectHeight !== null && intersectHeight > 0;

  return (
    <LabShell
      question="Why do diagonals equal each other — and when does a compass arc intersect the corner perpendicular to build a rectangle?"
      note={
        mode === 'diagonals'
          ? `PR = QS = ${diagVal.toFixed(2)} cm always! Corner split = ${angA.toFixed(0)}° + ${angB.toFixed(0)}° = 90° (both equal 45° iff width = height).`
          : mode === 'angle'
            ? `Diagonal splits corner into ${splitAngle}° + ${90 - splitAngle}° = 90°; extending ray to corner perpendicular fixes vertex C uniquely.`
            : diagLen < baseCD
              ? `Compass radius d = ${diagLen.toFixed(1)} cm < side CD (5 cm): circle NEVER reaches perpendicular line l — impossible!`
              : diagLen === baseCD
                ? 'd = 5.0 cm touches at C itself (0 height — degenerate line, not a rectangle!).'
                : `d = ${diagLen.toFixed(1)} cm > 5 cm cuts perpendicular line l cleanly at B (BC = ${intersectHeight.toFixed(2)} cm)!`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Pill active={mode === 'circleLine'} onClick={() => setMode('circleLine')}>
          Circle–Perpendicular (p. 208)
        </Pill>
        <Pill active={mode === 'angle'} onClick={() => setMode('angle')}>
          Via Diagonal Angle (p. 205)
        </Pill>
        <Pill active={mode === 'diagonals'} onClick={() => setMode('diagonals')}>
          Diagonal Angle Splits (p. 203)
        </Pill>
      </div>

      <div className="py-1">
        {mode === 'circleLine' && (
          <SliderControl
            label="Diagonal (d)"
            value={diagLen}
            min={3}
            max={9}
            step={0.5}
            displayValue={`${diagLen.toFixed(1)} cm`}
            onChange={setDiagLen}
          />
        )}
        {mode === 'angle' && (
          <SliderControl
            label="Diagonal Angle"
            value={splitAngle}
            min={25}
            max={65}
            step={5}
            displayValue={`${splitAngle}° / ${90 - splitAngle}°`}
            onChange={setSplitAngle}
          />
        )}
        {mode === 'diagonals' && (
          <SliderControl
            label="Width (cm)"
            value={rectW}
            min={2}
            max={8}
            step={0.5}
            displayValue={`${rectW} × ${rectH}`}
            onChange={setRectW}
          />
        )}
      </div>

      <Scene>
        {mode === 'circleLine' && (
          <svg viewBox="0 0 420 220" className="mx-auto h-auto w-full max-w-[420px] select-none">
            {(() => {
              const scale = 16;
              const dx = 165;
              const dy = 180;
              const cx = dx + baseCD * scale;
              const cy = dy;
              const rPx = diagLen * scale;
              const bhPx = canConstruct ? intersectHeight * scale : 0;
              const diagMidX = (dx + cx) / 2;
              const diagMidY = dy - bhPx / 2;
              const diagLenPx = Math.hypot(baseCD * scale, bhPx) || 1;
              const dLabelX = diagMidX - (bhPx / diagLenPx) * 14;
              const dLabelY = diagMidY - ((baseCD * scale) / diagLenPx) * 14;

              return (
                <g>
                  {/* Perpendicular line l through C */}
                  <line x1={cx} y1={dy} x2={cx} y2="18" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,3" />
                  <text x={cx + 8} y="26" className="fill-slate-500 font-mono text-[11px] font-bold">line l</text>

                  {/* Right-angle mark at C */}
                  <polyline
                    points={`${cx - 10},${cy} ${cx - 10},${cy - 10} ${cx},${cy - 10}`}
                    fill="none"
                    stroke="#475569"
                    strokeWidth="1.5"
                  />

                  {/* Completed Rectangle ABCD if valid */}
                  {canConstruct && (
                    <rect
                      x={dx}
                      y={dy - bhPx}
                      width={baseCD * scale}
                      height={bhPx}
                      fill="#10b981"
                      fillOpacity="0.18"
                      stroke="#059669"
                      strokeWidth="2.5"
                    />
                  )}

                  {/* Compass Upper Semicircle Arc centered at D (unclipped for all d <= 9 cm) */}
                  <path
                    d={`M ${dx - rPx} ${dy} A ${rPx} ${rPx} 0 0 1 ${dx + rPx} ${dy}`}
                    fill="none"
                    stroke={canConstruct ? '#0284c7' : '#e11d48'}
                    strokeWidth="1.8"
                    strokeDasharray="4,3"
                  />

                  {/* Base CD */}
                  <line x1={dx} y1={dy} x2={cx} y2={cy} stroke="#0f172a" strokeWidth="3" />
                  {canConstruct && (
                    <>
                      <line x1={dx} y1={dy} x2={cx} y2={dy - bhPx} stroke="#d97706" strokeWidth="2.5" />
                      <circle cx={cx} cy={dy - bhPx} r="5" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx={dx} cy={dy - bhPx} r="4" fill="#059669" stroke="#ffffff" strokeWidth="1.2" />
                      <text x={dx - 10} y={dy - bhPx - 4} textAnchor="end" className="fill-emerald-800 font-mono text-xs font-bold">A</text>
                      <text x={cx + 9} y={dy - bhPx + 4} className="fill-emerald-800 font-mono text-xs font-bold">B</text>
                      <text x={cx + 10} y={dy - bhPx / 2 + 4} className="fill-emerald-800 font-mono text-[11px] font-bold">
                        BC = {intersectHeight.toFixed(2)} cm
                      </text>
                      <text x={dLabelX} y={dLabelY} textAnchor="middle" dominantBaseline="middle" className="fill-amber-800 font-mono text-[11px] font-bold">
                        d = {diagLen.toFixed(1)} cm
                      </text>
                    </>
                  )}
                  <circle cx={dx} cy={dy} r="4" fill="#0f172a" />
                  <circle cx={cx} cy={cy} r="4" fill="#0f172a" />
                  <text x={dx - 8} y={dy + 16} textAnchor="end" className="fill-slate-900 font-mono text-xs font-bold">D</text>
                  <text x={cx + 6} y={cy + 16} className="fill-slate-900 font-mono text-xs font-bold">C</text>
                  <text x={(dx + cx) / 2} y={dy + 18} textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
                    5 cm
                  </text>
                  {!canConstruct && (
                    <text x={dx} y={dy - rPx - 8} textAnchor="middle" className="fill-rose-700 font-mono text-[11px] font-bold">
                      d = {diagLen.toFixed(1)} cm
                    </text>
                  )}
                </g>
              );
            })()}
          </svg>
        )}

        {mode === 'angle' && (
          <svg viewBox="0 0 380 220" className="mx-auto h-auto w-full max-w-[380px] select-none">
            {(() => {
              const rad = (splitAngle * Math.PI) / 180;
              const diag = 165;
              const w = diag * Math.cos(rad);
              const h = diag * Math.sin(rad);
              const ax = 190 - w / 2;
              const ay = 186;
              const r1 = 34;
              const r2 = 25;
              const compRad = (rad + Math.PI / 2) / 2;
              return (
                <g>
                  <rect x={ax} y={ay - h} width={w} height={h} fill="#0ea5e9" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.6" />
                  {/* Angle arc wedges at corner A */}
                  <path
                    d={`M ${ax} ${ay} L ${ax + r1} ${ay} A ${r1} ${r1} 0 0 0 ${ax + r1 * Math.cos(rad)} ${ay - r1 * Math.sin(rad)} Z`}
                    fill="#f59e0b"
                    fillOpacity="0.28"
                    stroke="#d97706"
                    strokeWidth="1.4"
                  />
                  <path
                    d={`M ${ax} ${ay} L ${ax + r2 * Math.cos(rad)} ${ay - r2 * Math.sin(rad)} A ${r2} ${r2} 0 0 0 ${ax} ${ay - r2} Z`}
                    fill="#0284c7"
                    fillOpacity="0.18"
                    stroke="#0284c7"
                    strokeWidth="1.2"
                  />
                  <line x1={ax} y1={ay} x2={ax + w} y2={ay - h} stroke="#d97706" strokeWidth="2.5" />
                  <text
                    x={ax + 50 * Math.cos(rad / 2)}
                    y={ay - 50 * Math.sin(rad / 2)}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-amber-800 font-mono text-xs font-bold"
                  >
                    {splitAngle}°
                  </text>
                  <text
                    x={ax + 42 * Math.cos(compRad)}
                    y={ay - 42 * Math.sin(compRad)}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-sky-800 font-mono text-xs font-bold"
                  >
                    {90 - splitAngle}°
                  </text>
                  <text x={ax - 12} y={ay + 12} className="fill-slate-900 font-mono text-xs font-bold">A</text>
                  <text x={ax + w + 6} y={ay + 12} className="fill-slate-900 font-mono text-xs font-bold">B</text>
                  <text x={ax + w + 6} y={ay - h} className="fill-slate-900 font-mono text-xs font-bold">C</text>
                  <text x={ax - 12} y={ay - h} className="fill-slate-900 font-mono text-xs font-bold">D</text>
                </g>
              );
            })()}
          </svg>
        )}

        {mode === 'diagonals' && (
          <svg viewBox="0 0 380 215" className="mx-auto h-auto w-full max-w-[380px] select-none">
            {(() => {
              const pxPerCm = 26;
              const pxW = rectW * pxPerCm;
              const pxH = rectH * pxPerCm;
              const left = 190 - pxW / 2;
              const top = 96 - pxH / 2;
              return (
                <g>
                  <rect x={left} y={top} width={pxW} height={pxH} fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
                  <line x1={left} y1={top} x2={left + pxW} y2={top + pxH} stroke="#0d9488" strokeWidth="2.4" />
                  <line x1={left + pxW} y1={top} x2={left} y2={top + pxH} stroke="#d97706" strokeWidth="2.4" />

                  {/* Vertices P, Q, R, S */}
                  <text x={left - 8} y={top - 6} textAnchor="end" className="fill-slate-900 font-mono text-xs font-bold">P</text>
                  <text x={left + pxW + 8} y={top - 6} textAnchor="start" className="fill-slate-900 font-mono text-xs font-bold">Q</text>
                  <text x={left + pxW + 8} y={top + pxH + 14} textAnchor="start" className="fill-slate-900 font-mono text-xs font-bold">R</text>
                  <text x={left - 8} y={top + pxH + 14} textAnchor="end" className="fill-slate-900 font-mono text-xs font-bold">S</text>

                  {/* Side lengths */}
                  <text x="190" y={top - 8} textAnchor="middle" className="fill-slate-600 font-mono text-[11px] font-bold">
                    {rectW} cm
                  </text>
                  <text x={left - 10} y={top + pxH / 2 + 4} textAnchor="end" className="fill-slate-600 font-mono text-[11px] font-bold">
                    {rectH} cm
                  </text>

                  {/* Corner split angle labels at P */}
                  <text x={left + 26} y={top + 14} className="fill-teal-800 font-mono text-[10px] font-bold">
                    {angA.toFixed(0)}°
                  </text>
                  <text x={left + 6} y={top + 30} className="fill-teal-800 font-mono text-[10px] font-bold">
                    {angB.toFixed(0)}°
                  </text>

                  <text x="190" y="196" textAnchor="middle" className="fill-slate-800 font-mono text-xs font-bold">
                    PR = QS = {diagVal.toFixed(2)} cm · Split = {angA.toFixed(0)}° + {angB.toFixed(0)}°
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
