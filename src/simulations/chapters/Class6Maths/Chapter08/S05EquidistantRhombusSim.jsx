import { useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';
import { equidistantIntersectionHeight } from './ch08Configs';

function circularArcPath(cx, cy, r, centerRad, halfSpan = 0.34) {
  const a1 = centerRad - halfSpan;
  const a2 = centerRad + halfSpan;
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const x2 = cx + r * Math.cos(a2);
  const y2 = cy + r * Math.sin(a2);
  return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
}

export default function S05EquidistantRhombusSim() {
  const [mode, setMode] = useState('arcs'); // 'arcs' | 'rhombus'
  const [radius, setRadius] = useState(4);
  const [showCircles, setShowCircles] = useState(false);
  const [angleDeg, setAngleDeg] = useState(60);

  // Equidistant Arcs mode: fixed B and C separated by 5 cm
  const baseBC = 5;
  const halfBC = baseBC / 2; // 2.5
  const hY = equidistantIntersectionHeight(halfBC, radius);
  const hasTwoPts = hY !== null && hY > 0;
  const isTangent = hY === 0;
  const isEquilateral = Math.abs(radius - baseBC) < 0.05;

  // Deformable Rhombus mode: fixed side = 5 cm, interior apex angle theta = 35..90 deg
  const thetaRad = (angleDeg * Math.PI) / 180;
  const diagLong = 2 * 5 * Math.cos(thetaRad / 2);
  const diagShort = 2 * 5 * Math.sin(thetaRad / 2);
  const isSquare = angleDeg === 90;

  return (
    <LabShell
      question="How do equal-radius intersecting arcs locate equidistant points — and why aren't all 4-equal-side quadrilaterals squares?"
      note={
        mode === 'arcs'
          ? radius < halfBC
            ? `Radius ${radius.toFixed(1)} cm < BC/2 (2.5 cm): arcs NEVER meet!`
            : isTangent
              ? 'Radius = 2.5 cm: circles touch at the exact midpoint of BC.'
              : isEquilateral
                ? 'Radius r = BC = 5.0 cm creates an equilateral triangle (|AB| = |AC| = |BC| = 5.0 cm)!'
                : `Intersecting points A & D satisfy |AB| = |AC| = ${radius.toFixed(1)} cm regardless of circle vs small arc!`
          : isSquare
            ? 'θ = 90°: all 4 sides = 5 cm AND both diagonals = 7.07 cm → Square!'
            : `All 4 sides = 5 cm, yet θ = ${angleDeg}° ≠ 90° gives a Non-Square Rhombus (diagonals ${diagLong.toFixed(2)} cm vs ${diagShort.toFixed(2)} cm)!`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'arcs'} onClick={() => setMode('arcs')}>
            Equidistant Arcs (p. 213)
          </Pill>
          <Pill active={mode === 'rhombus'} onClick={() => setMode('rhombus')}>
            4-Equal-Side Rhombus (p. 216)
          </Pill>
        </div>

        {mode === 'arcs' && (
          <Pill active={showCircles} onClick={() => setShowCircles((v) => !v)}>
            {showCircles ? 'Full Circles' : 'Construction Arcs Only'}
          </Pill>
        )}
      </div>

      <div className="py-1">
        {mode === 'arcs' ? (
          <SliderControl
            label="Shared Radius (r)"
            value={radius}
            min={1.5}
            max={5.5}
            step={0.5}
            displayValue={`${radius.toFixed(1)} cm`}
            onChange={setRadius}
          />
        ) : (
          <SliderControl
            label="Corner Angle (θ)"
            value={angleDeg}
            min={35}
            max={90}
            step={5}
            displayValue={`${angleDeg}°`}
            onChange={setAngleDeg}
          />
        )}
      </div>

      <Scene>
        {mode === 'arcs' ? (
          <svg viewBox="0 0 420 310" className="mx-auto h-auto w-full max-w-[420px] select-none">
            {(() => {
              const sc = 17;
              const centerX = 210;
              const bx = centerX - halfBC * sc;
              const cx = centerX + halfBC * sc;
              const midY = 155;
              const rPx = radius * sc;
              const yPx = hasTwoPts ? hY * sc : 0;
              const angBA = hasTwoPts ? Math.atan2(-yPx, halfBC * sc) : 0;
              const angCA = hasTwoPts ? Math.atan2(-yPx, -halfBC * sc) : 0;

              return (
                <g>
                  {/* Full Circles or True Circular Construction Arcs centered at B and C */}
                  {showCircles ? (
                    <>
                      <circle cx={bx} cy={midY} r={rPx} fill="none" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="4,3" />
                      <circle cx={cx} cy={midY} r={rPx} fill="none" stroke="#0d9488" strokeWidth="1.4" strokeDasharray="4,3" />
                    </>
                  ) : hasTwoPts ? (
                    <>
                      {/* Genuine circular arcs centered at B and C sweeping through A */}
                      <path
                        d={circularArcPath(bx, midY, rPx, angBA, 0.36)}
                        fill="none"
                        stroke="#0284c7"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                      <path
                        d={circularArcPath(cx, midY, rPx, angCA, 0.36)}
                        fill="none"
                        stroke="#0d9488"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                    </>
                  ) : (
                    <>
                      <circle cx={bx} cy={midY} r={rPx} fill="none" stroke="#e11d48" strokeWidth="1.5" strokeDasharray="4,3" />
                      <circle cx={cx} cy={midY} r={rPx} fill="none" stroke="#e11d48" strokeWidth="1.5" strokeDasharray="4,3" />
                    </>
                  )}

                  {/* Segment BC */}
                  <line x1={bx} y1={midY} x2={cx} y2={midY} stroke="#0f172a" strokeWidth="2.8" />
                  <circle cx={bx} cy={midY} r="4.5" fill="#0f172a" />
                  <circle cx={cx} cy={midY} r="4.5" fill="#0f172a" />
                  <text x={bx - 10} y={midY + 4} textAnchor="end" className="fill-slate-900 font-mono text-xs font-bold">B</text>
                  <text x={cx + 10} y={midY + 4} textAnchor="start" className="fill-slate-900 font-mono text-xs font-bold">C</text>
                  {!isTangent && (
                    <text x={centerX} y={midY + 16} textAnchor="middle" className="fill-slate-600 font-mono text-[11px] font-bold">
                      5 cm
                    </text>
                  )}

                  {hasTwoPts && (
                    <>
                      <line x1={bx} y1={midY} x2={centerX} y2={midY - yPx} stroke="#d97706" strokeWidth="2" />
                      <line x1={cx} y1={midY} x2={centerX} y2={midY - yPx} stroke="#d97706" strokeWidth="2" />
                      <circle cx={centerX} cy={midY - yPx} r="5.5" fill="#d97706" stroke="#ffffff" strokeWidth="1.5" />
                      <text x={centerX} y={midY - yPx - 12} textAnchor="middle" className="fill-amber-900 font-mono text-xs font-bold">
                        A ({radius.toFixed(1)} cm)
                      </text>
                      {showCircles && (
                        <>
                          <circle cx={centerX} cy={midY + yPx} r="4.5" fill="#64748b" />
                          <text x={centerX} y={midY + yPx + 16} textAnchor="middle" className="fill-slate-600 font-mono text-xs font-bold">
                            D
                          </text>
                        </>
                      )}
                    </>
                  )}

                  {isTangent && (
                    <>
                      <circle cx={centerX} cy={midY} r="5" fill="#d97706" stroke="#ffffff" strokeWidth="1.4" />
                      <text x={centerX} y={midY + 20} textAnchor="middle" className="fill-amber-900 font-mono text-xs font-bold">
                        M (2.5 cm)
                      </text>
                    </>
                  )}
                </g>
              );
            })()}
          </svg>
        ) : (
          <svg viewBox="0 0 380 215" className="mx-auto h-auto w-full max-w-[380px] select-none">
            {(() => {
              const s = 92;
              const ax = 120;
              const ay = 165;
              const bx = ax + s;
              const by = ay;
              const dx = ax + s * Math.cos(thetaRad);
              const dy = ay - s * Math.sin(thetaRad);
              const cx = bx + s * Math.cos(thetaRad);
              const cy = dy;
              const angBC = Math.atan2(cy - by, cx - bx);
              const angDC = Math.atan2(cy - dy, cx - dx);
              const arcR = 26;

              return (
                <g>
                  {/* Two genuine short circular arcs of radius s centered at B and D intersecting at C */}
                  <path
                    d={circularArcPath(bx, by, s, angBC, 0.28)}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="1.7"
                    strokeDasharray="3,2"
                  />
                  <path
                    d={circularArcPath(dx, dy, s, angDC, 0.28)}
                    fill="none"
                    stroke="#0d9488"
                    strokeWidth="1.7"
                    strokeDasharray="3,2"
                  />

                  <polygon
                    points={`${ax},${ay} ${bx},${by} ${cx},${cy} ${dx},${dy}`}
                    fill={isSquare ? '#10b981' : '#f59e0b'}
                    fillOpacity="0.22"
                    stroke={isSquare ? '#059669' : '#d97706'}
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />

                  {/* θ angle arc at vertex A */}
                  <path
                    d={`M ${ax + arcR} ${ay} A ${arcR} ${arcR} 0 0 0 ${ax + arcR * Math.cos(thetaRad)} ${ay - arcR * Math.sin(thetaRad)}`}
                    fill="none"
                    stroke="#b45309"
                    strokeWidth="1.8"
                  />
                  <text
                    x={ax + 40 * Math.cos(thetaRad / 2)}
                    y={ay - 40 * Math.sin(thetaRad / 2)}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-amber-900 font-mono text-[11px] font-bold"
                  >
                    {angleDeg}°
                  </text>

                  {/* Diagonals */}
                  <line x1={ax} y1={ay} x2={cx} y2={cy} stroke="#0d9488" strokeWidth="1.4" strokeDasharray="3,3" />
                  <line x1={bx} y1={by} x2={dx} y2={dy} stroke="#0284c7" strokeWidth="1.4" strokeDasharray="3,3" />

                  <circle cx={cx} cy={cy} r="3.8" fill="#0f172a" />
                  <text x={ax - 12} y={ay + 12} className="fill-slate-900 font-mono text-xs font-bold">A</text>
                  <text x={bx + 6} y={by + 12} className="fill-slate-900 font-mono text-xs font-bold">B</text>
                  <text x={cx + 8} y={cy} className="fill-slate-900 font-mono text-xs font-bold">C</text>
                  <text x={dx - 14} y={dy} className="fill-slate-900 font-mono text-xs font-bold">D</text>

                  <text x="190" y="200" textAnchor="middle" className="fill-slate-800 font-mono text-xs font-bold">
                    Sides = 5, 5, 5, 5 cm · θ = {angleDeg}° · Diagonals: {diagLong.toFixed(1)} cm vs {diagShort.toFixed(1)} cm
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
