import { useRef, useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../../Chapter01/sims/MathUI';
import { clamp, classifyAngle, describeArcMath, describeSectorMath, normalizeDeg, polarMath, toSvgPoint } from './geomUtils';

const WHEEL_PRESETS = [
  { label: '0°', deg: 0 },
  { label: '90°', deg: 90 },
  { label: '180°', deg: 180 },
  { label: '260°', deg: 260 },
  { label: '360°', deg: 360 },
];

export function S04AngleTypesSandboxSim() {
  const svgRef = useRef(null);
  const [mode, setMode] = useState('wheel'); // 'wheel' | 'line'
  const [wheelDeg, setWheelDeg] = useState(130);
  const [lineDeg, setLineDeg] = useState(80); // textbook p. 53 ∠TER = 80°
  const [dragging, setDragging] = useState(false);

  const cx = mode === 'wheel' ? 225 : 235;
  const cy = mode === 'wheel' ? 150 : 210;
  const R = mode === 'wheel' ? 112 : 148;

  const activeDeg = mode === 'wheel' ? wheelDeg : lineDeg;
  const cat = classifyAngle(activeDeg);

  function handlePointerMove(e) {
    if (!dragging) return;
    const p = toSvgPoint(svgRef.current, e.clientX, e.clientY);
    const raw = normalizeDeg((Math.atan2(cy - p.y, p.x - cx) * 180) / Math.PI);
    if (mode === 'wheel') {
      setWheelDeg(Math.round(raw));
    } else {
      const clamped = raw > 270 ? 5 : clamp(Math.round(raw), 5, 175);
      setLineDeg(clamped);
    }
  }

  const gapToRight = Math.abs(90 - lineDeg);
  const suppPart = 180 - lineDeg;

  const noteText =
    mode === 'wheel'
      ? activeDeg === 0
        ? 'Zero angle (0°): zero turn (no opening) — drag the ray around the circle or jump to key boundary angles.'
        : activeDeg > 180 && activeDeg < 360
          ? `Reflex angle (${activeDeg}°): lies between 180° and 360°. Smaller inner angle = ${360 - activeDeg}° (360° − ${360 - activeDeg}° = ${activeDeg}°).`
          : `${cat.label} angle (${activeDeg}°): drag the ray around the circle or jump to key boundary angles.`
      : `Straight angle ∠REB = 180°. Here ∠TER = ${lineDeg}°, so ∠BET = 180° − ${lineDeg}° = ${suppPart}°, and vertical offset ∠SET = |90° − ${lineDeg}°| = ${gapToRight}°.`;

  return (
    <LabShell
      question="How do acute, right, obtuse, straight, and reflex angles relate around a line or full turn?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'wheel'} onClick={() => setMode('wheel')}>
          Full 360° Wheel
        </Pill>
        <Pill active={mode === 'line'} onClick={() => setMode('line')}>
          Straight Line Partition (p. 53)
        </Pill>
      </div>

      {mode === 'wheel' ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {WHEEL_PRESETS.map((p) => (
              <Pill key={p.label} active={wheelDeg === p.deg} onClick={() => setWheelDeg(p.deg)}>
                {p.label}
              </Pill>
            ))}
          </div>
          <SliderControl
            label="Sweep Angle"
            value={wheelDeg}
            min={0}
            max={360}
            onChange={setWheelDeg}
            displayValue={`${wheelDeg}°`}
          />
        </div>
      ) : (
        <SliderControl
          label="Angle ∠TER"
          value={lineDeg}
          min={5}
          max={175}
          onChange={setLineDeg}
          displayValue={`${lineDeg}°`}
        />
      )}

      <Scene>
        <svg
          ref={svgRef}
          viewBox="0 0 680 295"
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          className="mx-auto block h-auto max-h-[295px] w-full touch-none"
        >
          {mode === 'wheel' ? (
            <g>
              {/* Faint reference circle & quadrant axes */}
              <circle cx={cx} cy={cy} r={R} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.5} />
              <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1={cx} y1={cy - R} x2={cx} y2={cy + R} stroke="#e2e8f0" strokeDasharray="4 4" />

              {/* Swept Sector */}
              {wheelDeg > 0 && (
                <path
                  d={describeSectorMath(cx, cy, R * 0.62, 0, wheelDeg)}
                  fill={cat.bg}
                  fillOpacity={0.8}
                />
              )}

              {/* Reflex inner gap indicator */}
              {wheelDeg > 180 && wheelDeg < 360 && (
                <path
                  d={describeArcMath(cx, cy, 42, wheelDeg, 360)}
                  fill="none"
                  stroke="#94a3b8"
                  strokeDasharray="4 3"
                  strokeWidth={2}
                />
              )}

              {/* Right-angle corner square or swept arc */}
              {wheelDeg === 90 ? (
                <rect x={cx} y={cy - 22} width={22} height={22} fill="none" stroke={cat.color} strokeWidth={2.5} />
              ) : wheelDeg > 0 && wheelDeg < 360 ? (
                <path d={describeArcMath(cx, cy, 44, 0, wheelDeg)} fill="none" stroke={cat.color} strokeWidth={2.6} />
              ) : null}

              {/* Base ray 0° */}
              <line x1={cx} y1={cy} x2={cx + R + 12} y2={cy} stroke="#0f172a" strokeWidth={3} strokeLinecap="round" />

              {/* Movable terminal ray */}
              {(() => {
                const tip = polarMath(cx, cy, R, wheelDeg);
                return (
                  <g>
                    <line x1={cx} y1={cy} x2={tip.x} y2={tip.y} stroke={cat.color} strokeWidth={3.5} strokeLinecap="round" />
                    <g
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture?.(e.pointerId);
                        setDragging(true);
                      }}
                      className="cursor-grab active:cursor-grabbing"
                    >
                      <circle cx={tip.x} cy={tip.y} r={14} fill={cat.bg} fillOpacity={0.85} />
                      <circle cx={tip.x} cy={tip.y} r={8} fill={cat.color} stroke="#ffffff" strokeWidth={2} />
                    </g>
                  </g>
                );
              })()}
              <circle cx={cx} cy={cy} r={5} fill="#0f172a" stroke="#ffffff" strokeWidth={1.5} />

              {/* Classification Panel */}
              <g transform="translate(430, 52)">
                <rect x={0} y={0} width={224} height={190} rx={16} fill="#ffffff" stroke="#e2e8f0" />
                <text x={20} y={32} className="fill-slate-400 text-[11px] font-bold uppercase tracking-wider">
                  Angle Classification
                </text>
                <text x={20} y={84} style={{ fill: cat.color }} className="font-mono text-[44px] font-extrabold">
                  {wheelDeg}°
                </text>
                <rect x={20} y={102} width={114} height={28} rx={14} fill={cat.bg} />
                <text x={77} y={120} textAnchor="middle" style={{ fill: cat.color }} className="text-[13px] font-bold">
                  {cat.label}
                </text>
                <text x={20} y={158} className="fill-slate-500 text-[12px] font-medium">
                  {wheelDeg === 0
                    ? 'Zero turn (no opening)'
                    : wheelDeg > 180 && wheelDeg < 360
                      ? `Inner gap: ${360 - wheelDeg}°`
                      : wheelDeg < 180
                        ? `Supplement: ${180 - wheelDeg}°`
                        : wheelDeg === 180
                          ? 'Two right angles (2 × 90°)'
                          : 'Four right angles (4 × 90°)'}
                </text>
              </g>
            </g>
          ) : (
            <g>
              {/* Straight Line B - E - R */}
              <path d={describeSectorMath(cx, cy, 88, 0, lineDeg)} fill="rgba(15, 118, 110, 0.16)" />
              <path d={describeSectorMath(cx, cy, 88, lineDeg, 180)} fill="rgba(217, 119, 6, 0.15)" />
              <path
                d={describeSectorMath(cx, cy, 56, Math.min(90, lineDeg), Math.max(90, lineDeg))}
                fill="rgba(2, 132, 199, 0.22)"
              />

              {/* Straight baseline and vertical reference ES */}
              <line x1={cx - R - 16} y1={cy} x2={cx + R + 16} y2={cy} stroke="#0f172a" strokeWidth={3} strokeLinecap="round" />
              <line x1={cx} y1={cy} x2={cx} y2={cy - R - 10} stroke="#0284c7" strokeDasharray="5 4" strokeWidth={2} />
              <rect x={cx} y={cy - 18} width={18} height={18} fill="none" stroke="#0284c7" strokeWidth={1.6} />

              {/* Interior Ray ET */}
              {(() => {
                const tip = polarMath(cx, cy, R, lineDeg);
                const nearVertical = lineDeg >= 82 && lineDeg <= 98;
                const tX = nearVertical ? (lineDeg <= 90 ? tip.x + 18 : tip.x - 18) : tip.x + 12;
                const tY = nearVertical ? tip.y + 4 : tip.y - 6;
                const tAnchor = nearVertical ? (lineDeg <= 90 ? 'start' : 'end') : 'start';
                return (
                  <g>
                    <line x1={cx} y1={cy} x2={tip.x} y2={tip.y} stroke="#0f766e" strokeWidth={3.5} strokeLinecap="round" />
                    <g
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture?.(e.pointerId);
                        setDragging(true);
                      }}
                      className="cursor-grab active:cursor-grabbing"
                    >
                      <circle cx={tip.x} cy={tip.y} r={14} fill="#ccfbf1" fillOpacity={0.8} />
                      <circle cx={tip.x} cy={tip.y} r={8} fill="#0f766e" stroke="#ffffff" strokeWidth={2} />
                    </g>
                    <text x={tX} y={tY} textAnchor={tAnchor} className="fill-teal-800 font-mono text-[13px] font-bold">
                      T
                    </text>
                  </g>
                );
              })()}

              <circle cx={cx} cy={cy} r={5} fill="#0f172a" stroke="#ffffff" strokeWidth={1.5} />
              <text x={cx - R - 12} y={cy + 20} className="fill-slate-700 font-mono text-[13px] font-bold">B</text>
              <text x={cx} y={cy + 22} textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-bold">E</text>
              <text x={cx + R + 10} y={cy + 20} className="fill-slate-700 font-mono text-[13px] font-bold">R</text>
              <text
                x={cx}
                y={lineDeg >= 82 && lineDeg <= 98 ? cy - R - 26 : cy - R - 18}
                textAnchor="middle"
                className="fill-sky-700 font-mono text-[13px] font-bold"
              >
                S (90°)
              </text>

              {/* Breakdown Card */}
              <g transform="translate(442, 48)">
                <rect x={0} y={0} width={214} height={200} rx={16} fill="#ffffff" stroke="#e2e8f0" />
                <text x={18} y={32} className="fill-slate-400 text-[11px] font-bold uppercase tracking-wider">
                  Straight Angle Parts
                </text>
                <text x={18} y={70} className="fill-teal-800 font-mono text-[18px] font-extrabold">
                  ∠TER = {lineDeg}°
                </text>
                <text x={18} y={104} className="fill-amber-700 font-mono text-[18px] font-extrabold">
                  ∠BET = {suppPart}°
                </text>
                <text x={18} y={138} className="fill-sky-700 font-mono text-[18px] font-extrabold">
                  ∠SET = {gapToRight}°
                </text>
                <line x1={18} y1={156} x2={196} y2={156} stroke="#e2e8f0" />
                <text x={18} y={180} className="fill-slate-600 font-mono text-[12px] font-bold">
                  {lineDeg}° + {suppPart}° = 180°
                </text>
              </g>
            </g>
          )}
        </svg>
      </Scene>
    </LabShell>
  );
}
