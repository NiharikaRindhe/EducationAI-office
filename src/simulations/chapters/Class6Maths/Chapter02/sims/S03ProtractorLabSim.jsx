import { useMemo, useRef, useState } from 'react';
import { LabShell, Pill, Scene, SliderControl, StepperControl } from '../../Chapter01/sims/MathUI';
import { clamp, describeArcMath, describeSectorMath, normalizeDeg, polarMath, toSvgPoint } from './geomUtils';

const TARGET_PRESETS = [
  { id: '35', label: '35°', base: 0, target: 35 },
  { id: '65', label: '65°', base: 0, target: 65 },
  { id: '125', label: '125° (Left 0°)', base: 180, target: 125 },
  { id: 'rot40', label: '55° Tilted', base: 25, target: 55 },
];

export function S03ProtractorLabSim() {
  const svgRef = useRef(null);
  const [mode, setMode] = useState('dual'); // 'fold' | 'dual' | 'draw'
  const [foldStep, setFoldStep] = useState(3); // 0: 360, 1: 180, 2: 90, 3: 45, 4: 22.5

  // Target angle in Dual-Scale & Construct modes
  const [baseDeg, setBaseDeg] = useState(0);
  const [angleMeasure, setAngleMeasure] = useState(65);

  // Draggable & rotatable protractor
  const [protCenter, setProtCenter] = useState({ x: 340, y: 228 });
  const [protRot, setProtRot] = useState(0);
  const [dragMode, setDragMode] = useState(null); // 'prot' | 'protRot' | 'ray'

  // Construct target mode
  const [goalDeg, setGoalDeg] = useState(40);
  const [tickDeg, setTickDeg] = useState(90);
  const [drawn, setDrawn] = useState(false);

  const vertex = { x: 340, y: 228 };
  const rayArmDeg = baseDeg === 180 ? 180 - angleMeasure : baseDeg + angleMeasure;

  // Check protractor alignment accuracy using oriented semicircle [protRot, protRot + 180]
  const distToVertex = Math.hypot(protCenter.x - vertex.x, protCenter.y - vertex.y);
  const isCentered = distToVertex <= 8;
  const nearDeg = (a, b, tol = 2) => {
    const diff = normalizeDeg(a - b);
    return diff <= tol || diff >= 360 - tol;
  };
  const inUpperSemicircle = (ang, tol = 2) => {
    const rel = normalizeDeg(ang - protRot);
    return rel <= 180 + tol || rel >= 360 - tol;
  };

  const baseOnRight0 = nearDeg(baseDeg, protRot);
  const baseOnLeft0 = nearDeg(baseDeg, protRot + 180);
  const rayOnRight0 = nearDeg(rayArmDeg, protRot);
  const rayOnLeft0 = nearDeg(rayArmDeg, protRot + 180);
  const bothInSemi = inUpperSemicircle(baseDeg) && inUpperSemicircle(rayArmDeg);
  const isBaselineAligned =
    bothInSemi && (baseOnRight0 || baseOnLeft0 || rayOnRight0 || rayOnLeft0);
  const isAligned = isCentered && isBaselineAligned;
  const activeScale =
    baseOnRight0 || rayOnRight0 ? 'inner' : baseOnLeft0 || rayOnLeft0 ? 'outer' : 'inner';
  const drawDiff = Math.abs(tickDeg - goalDeg);

  function snapProtractor() {
    setProtCenter({ ...vertex });
    setProtRot(baseDeg === 180 ? 0 : baseDeg);
  }

  function applyPreset(p) {
    setBaseDeg(p.base);
    setAngleMeasure(p.target);
    setProtCenter({ ...vertex });
    setProtRot(p.base === 180 ? 0 : p.base);
  }

  function handlePointerMove(e) {
    if (!dragMode) return;
    const p = toSvgPoint(svgRef.current, e.clientX, e.clientY);
    if (dragMode === 'prot') {
      setProtCenter({ x: clamp(p.x, 120, 560), y: clamp(p.y, 100, 265) });
    } else if (dragMode === 'protRot') {
      const ang = (Math.atan2(protCenter.y - p.y, p.x - protCenter.x) * 180) / Math.PI;
      setProtRot(Math.round(normalizeDeg(ang)));
    } else if (dragMode === 'ray') {
      const ang = normalizeDeg((Math.atan2(vertex.y - p.y, p.x - vertex.x) * 180) / Math.PI);
      let next;
      if (baseDeg === 180) {
        next = ang > 270 ? 10 : clamp(180 - ang, 10, 170);
      } else {
        const delta = normalizeDeg(ang - baseDeg);
        next = delta > 260 ? 10 : clamp(delta, 10, 170);
      }
      setAngleMeasure(Math.round(next));
    }
  }

  const foldInfo = useMemo(() => {
    const labels = [
      { title: 'Full Circle', deg: 360, parts: 1, marks: '0° / 360°' },
      { title: '1st Fold (Half Turn)', deg: 180, parts: 2, marks: '0°, 180°' },
      { title: '2nd Fold (Quarter)', deg: 90, parts: 4, marks: '0°, 90°, 180°' },
      { title: '3rd Fold (Eighth)', deg: 45, parts: 8, marks: '0°, 45°, 90°, 135°, 180°' },
      { title: '4th Fold (Sixteenth)', deg: 22.5, parts: 16, marks: 'steps of 22.5°' },
    ];
    return labels[foldStep];
  }, [foldStep]);

  const noteText =
    mode === 'fold'
      ? `Fold ${foldStep}: 1/${foldInfo.parts} of a full turn = ${foldInfo.deg}°. Unfolding reveals equal bisector creases (${foldInfo.marks}).`
      : mode === 'dual'
        ? isAligned
          ? `Aligned! Read from the 0° mark resting on the baseline arm (${activeScale === 'inner' ? 'Right-to-Left' : 'Left-to-Right'} scale): measure = ${angleMeasure}° (opposite scale shows supplementary ${180 - angleMeasure}°).`
          : `Misaligned (${!isCentered ? 'centre off vertex' : !bothInSemi ? 'flip protractor over the angle' : '0° baseline off arm'}) — drag protractor or click Snap Protractor to measure accurately.`
        : drawn
          ? drawDiff === 0
            ? `Match! Constructed ∠TIN = ${tickDeg}° hits target ${goalDeg}° exactly.`
            : `Off by ${drawDiff}° — adjust the tick mark T (drawn ${tickDeg}°, target ${goalDeg}°).`
          : `Target: Draw ∠TIN = ${goalDeg}°. Pick tick mark ${goalDeg}° along the aligned protractor and click Join Ray IT.`;

  return (
    <LabShell
      question="How does repeated halving create degree ticks, and how do we align and read both protractor scales?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'fold'} onClick={() => setMode('fold')}>
          Fold Protractor
        </Pill>
        <Pill active={mode === 'dual'} onClick={() => setMode('dual')}>
          Dual-Scale Protractor
        </Pill>
        <Pill active={mode === 'draw'} onClick={() => { setMode('draw'); setDrawn(false); }}>
          Construct Target
        </Pill>
      </div>

      {mode === 'fold' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <StepperControl label="Fold Steps" value={foldStep} min={0} max={4} onChange={setFoldStep} />
        </div>
      )}

      {mode === 'dual' && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {TARGET_PRESETS.map((p) => (
            <Pill
              key={p.id}
              active={baseDeg === p.base && angleMeasure === p.target}
              onClick={() => applyPreset(p)}
            >
              {p.label}
            </Pill>
          ))}
          <Pill active={isAligned} onClick={snapProtractor}>
            Snap Protractor
          </Pill>
        </div>
      )}

      {mode === 'draw' && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:items-center">
          <SliderControl
            label="Target Angle"
            value={goalDeg}
            min={15}
            max={165}
            step={5}
            onChange={(v) => { setGoalDeg(v); setDrawn(false); }}
            displayValue={`${goalDeg}°`}
          />
          <SliderControl
            label="Tick Mark T"
            value={tickDeg}
            min={10}
            max={170}
            step={5}
            onChange={(v) => { setTickDeg(v); setDrawn(false); }}
            displayValue={`${tickDeg}°`}
          />
          <div className="flex flex-wrap items-center justify-center gap-2 sm:col-span-2">
            <Pill active={drawn} onClick={() => setDrawn((v) => !v)}>
              {drawn ? 'Clear Drawn Ray' : `Mark Tick & Join Ray (${tickDeg}°)`}
            </Pill>
            {drawn && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  drawDiff === 0
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                {drawDiff === 0 ? '✓ Exact Match!' : `Off by ${drawDiff}° — adjust the tick`}
              </span>
            )}
          </div>
        </div>
      )}

      <Scene>
        <svg
          ref={svgRef}
          viewBox="0 0 680 285"
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDragMode(null)}
          onPointerCancel={() => setDragMode(null)}
          className="mx-auto block h-auto max-h-[285px] w-full touch-none"
        >
          {mode === 'fold' && (
            <g>
              {foldStep === 0 ? (
                <g>
                  <circle cx={340} cy={145} r={105} fill="#ccfbf1" stroke="#0f766e" strokeWidth={2.5} />
                  <circle cx={340} cy={145} r={4} fill="#0f766e" />
                  <text x={340} y={270} textAnchor="middle" className="fill-teal-800 font-mono text-[13px] font-bold">
                    Full Circular Turn = 360°
                  </text>
                </g>
              ) : (
                <g>
                  {/* Semicircle sheet centered at (340, 224), radius 155 */}
                  <path
                    d="M 185 224 A 155 155 0 0 1 495 224 Z"
                    fill="#f0fdfa"
                    stroke="#0f766e"
                    strokeWidth={2.5}
                  />
                  {(() => {
                    const stepDeg = foldStep === 1 ? 180 : foldStep === 2 ? 90 : foldStep === 3 ? 45 : 22.5;
                    const count = Math.round(180 / stepDeg);
                    const lines = [];
                    for (let k = 0; k <= count; k += 1) {
                      const d = k * stepDeg;
                      const pt = polarMath(340, 224, 155, d);
                      const lblPt = polarMath(340, 224, 174, d);
                      const isMajor = d % 45 === 0;
                      lines.push(
                        <g key={d}>
                          <line
                            x1={340}
                            y1={224}
                            x2={pt.x}
                            y2={pt.y}
                            stroke={isMajor ? '#0f766e' : '#f59e0b'}
                            strokeDasharray={k > 0 && k < count ? '5 3' : undefined}
                            strokeWidth={isMajor ? 2 : 1.4}
                          />
                          <text
                            x={lblPt.x}
                            y={lblPt.y + 4}
                            textAnchor="middle"
                            className={`font-mono text-[11px] font-bold ${isMajor ? 'fill-teal-800' : 'fill-amber-700'}`}
                          >
                            {d}°
                          </text>
                        </g>
                      );
                    }
                    return lines;
                  })()}
                  {/* Shaded unit folded wedge */}
                  <path
                    d={describeSectorMath(340, 224, 155, 0, foldInfo.deg)}
                    fill="rgba(245, 158, 11, 0.22)"
                    stroke="#d97706"
                    strokeWidth={2}
                  />
                  <circle cx={340} cy={224} r={5} fill="#0f172a" />
                </g>
              )}
            </g>
          )}

          {(mode === 'dual' || mode === 'draw') && (
            <g>
              {/* Fixed Target or Construction Base Ray */}
              {(() => {
                const effBase = mode === 'draw' ? 0 : baseDeg;
                const effRay = mode === 'draw' ? tickDeg : rayArmDeg;
                const effMeasure = mode === 'draw' ? tickDeg : angleMeasure;
                const pBase = polarMath(vertex.x, vertex.y, 195, effBase);
                const pRay = polarMath(vertex.x, vertex.y, 195, effRay);
                const arcLow = Math.min(effBase, effRay);
                const arcHigh = Math.max(effBase, effRay);

                return (
                  <g>
                    <path
                      d={describeSectorMath(vertex.x, vertex.y, 44, arcLow, arcHigh)}
                      fill="rgba(15, 118, 110, 0.14)"
                    />
                    <path
                      d={describeArcMath(vertex.x, vertex.y, 44, arcLow, arcHigh)}
                      fill="none"
                      stroke="#0f766e"
                      strokeWidth={2}
                    />
                    <line
                      x1={vertex.x}
                      y1={vertex.y}
                      x2={pBase.x}
                      y2={pBase.y}
                      stroke="#0f172a"
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                    {(mode === 'dual' || drawn) && (
                      <line
                        x1={vertex.x}
                        y1={vertex.y}
                        x2={pRay.x}
                        y2={pRay.y}
                        stroke={mode === 'draw' ? (drawDiff === 0 ? '#059669' : '#e11d48') : '#0f766e'}
                        strokeWidth={3.2}
                        strokeLinecap="round"
                      />
                    )}
                    {mode === 'draw' && (
                      <g>
                        {(() => {
                          const markPt = polarMath(vertex.x, vertex.y, 152, tickDeg);
                          const lblPt = polarMath(vertex.x, vertex.y, 174, tickDeg);
                          const anchor = tickDeg < 65 ? 'start' : tickDeg > 115 ? 'end' : 'middle';
                          const rectX =
                            anchor === 'start'
                              ? lblPt.x - 4
                              : anchor === 'end'
                                ? lblPt.x - 54
                                : lblPt.x - 29;
                          return (
                            <g>
                              <circle cx={markPt.x} cy={markPt.y} r={6} fill="#d97706" stroke="#ffffff" strokeWidth={2} />
                              <rect
                                x={rectX}
                                y={lblPt.y - 10}
                                width={58}
                                height={18}
                                rx={6}
                                fill="#ffffff"
                                fillOpacity={0.92}
                              />
                              <text
                                x={lblPt.x}
                                y={lblPt.y + 3}
                                textAnchor={anchor}
                                className="fill-amber-700 font-mono text-[11px] font-bold"
                              >
                                T ({tickDeg}°)
                              </text>
                            </g>
                          );
                        })()}
                      </g>
                    )}

                    {/* Draggable Angle Ray Handle in Dual Mode */}
                    {mode === 'dual' && (
                      <g
                        onPointerDown={(e) => {
                          e.currentTarget.setPointerCapture?.(e.pointerId);
                          setDragMode('ray');
                        }}
                        className="cursor-grab active:cursor-grabbing"
                      >
                        <circle cx={pRay.x} cy={pRay.y} r={13} fill="#ccfbf1" fillOpacity={0.8} />
                        <circle cx={pRay.x} cy={pRay.y} r={7.5} fill="#0f766e" stroke="#ffffff" strokeWidth={2} />
                      </g>
                    )}

                    <circle cx={vertex.x} cy={vertex.y} r={5} fill="#0f172a" stroke="#ffffff" strokeWidth={1.5} />
                    <text x={vertex.x} y={vertex.y + 22} textAnchor="middle" className="fill-slate-700 font-mono text-[12px] font-bold">
                      {mode === 'draw' ? 'I' : isAligned ? `O (${effMeasure}°)` : 'O'}
                    </text>
                    {mode === 'draw' && (
                      <text x={pBase.x - 6} y={pBase.y + 18} className="fill-slate-700 font-mono text-[12px] font-bold">
                        N
                      </text>
                    )}
                  </g>
                );
              })()}

              {/* Translucent Interactive Dual-Scale Protractor */}
              {(() => {
                const pc = mode === 'draw' ? vertex : protCenter;
                const pr = mode === 'draw' ? 0 : protRot;
                const R = 148;
                const rotateHandle = { x: R + 16, y: 0 };

                return (
                  <g transform={`translate(${pc.x}, ${pc.y}) rotate(${-pr})`}>
                    <path
                      d={`M ${-R} 0 A ${R} ${R} 0 0 1 ${R} 0 Z`}
                      fill="rgba(255, 255, 255, 0.72)"
                      stroke="#475569"
                      strokeWidth={1.6}
                      onPointerDown={
                        mode === 'dual'
                          ? (e) => {
                              e.currentTarget.setPointerCapture?.(e.pointerId);
                              setDragMode('prot');
                            }
                          : undefined
                      }
                      className={mode === 'dual' ? 'cursor-move' : ''}
                    />
                    <line x1={-R} y1={0} x2={R} y2={0} stroke="#475569" strokeWidth={1.5} />
                    <circle cx={0} cy={0} r={4} fill="none" stroke="#e11d48" strokeWidth={1.8} />

                    {/* Degree ticks (every 1°, 5°, and 10°) */}
                    {Array.from({ length: 181 }, (_, d) => {
                      const rad = (d * Math.PI) / 180;
                      const isMajor = d % 10 === 0;
                      const isFive = d % 5 === 0;
                      const innerR = isMajor ? R - 13 : isFive ? R - 8 : R - 4.5;
                      const xOut = R * Math.cos(rad);
                      const yOut = -R * Math.sin(rad);
                      const xIn = innerR * Math.cos(rad);
                      const yIn = -innerR * Math.sin(rad);
                      const txOut = (R - 22) * Math.cos(rad);
                      const tyOut = -(R - 22) * Math.sin(rad);
                      const txIn = (R - 41) * Math.cos(rad);
                      const tyIn = -(R - 41) * Math.sin(rad);

                      return (
                        <g key={d} className="pointer-events-none">
                          <line
                            x1={xIn}
                            y1={yIn}
                            x2={xOut}
                            y2={yOut}
                            stroke={isMajor ? '#0f172a' : isFive ? '#475569' : '#94a3b8'}
                            strokeWidth={isMajor ? 1.2 : isFive ? 0.9 : 0.5}
                          />
                          {d % 20 === 0 && (
                            <>
                              {/* Outer scale: 0° at LEFT (180 - d) */}
                              <text
                                x={txOut}
                                y={d === 0 || d === 180 ? tyOut - 5 : tyOut + 3}
                                textAnchor="middle"
                                className={`font-mono text-[9px] font-bold ${
                                  mode === 'dual' && activeScale === 'outer' && isAligned
                                    ? 'fill-amber-700'
                                    : 'fill-slate-500'
                                }`}
                              >
                                {180 - d}
                              </text>
                              {/* Inner scale: 0° at RIGHT (d) */}
                              <text
                                x={txIn}
                                y={d === 0 || d === 180 ? tyIn - 5 : tyIn + 3}
                                textAnchor="middle"
                                className={`font-mono text-[8px] font-bold ${
                                  mode === 'draw' || (activeScale === 'inner' && isAligned)
                                    ? 'fill-teal-800'
                                    : 'fill-slate-400'
                                }`}
                              >
                                {d}
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}

                    {/* Rotation Grip Handle in Dual Mode */}
                    {mode === 'dual' && (
                      <g
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          e.currentTarget.setPointerCapture?.(e.pointerId);
                          setDragMode('protRot');
                        }}
                        className="cursor-grab active:cursor-grabbing"
                      >
                        <circle cx={rotateHandle.x} cy={rotateHandle.y} r={9} fill="#fef3c7" stroke="#d97706" strokeWidth={1.8} />
                        <text x={rotateHandle.x + 14} y={4} className="fill-amber-700 text-[10px] font-bold">
                          ↻
                        </text>
                      </g>
                    )}
                  </g>
                );
              })()}
            </g>
          )}
        </svg>
      </Scene>
    </LabShell>
  );
}
