import { useState } from 'react';
import { LabShell, Pill, Scene, SliderControl, StepperControl } from '../../Chapter01/sims/MathUI';
import { classifyAngle, describeArcMath, describeSectorMath, polarMath } from './geomUtils';

const MULTIPLES_PRESETS = [18, 20, 22.5, 25];
const WEDGE_COLORS = [
  'rgba(15, 118, 110, 0.22)',
  'rgba(2, 132, 199, 0.22)',
  'rgba(99, 102, 241, 0.22)',
  'rgba(16, 185, 129, 0.24)',
  'rgba(245, 158, 11, 0.28)',
];
const STROKE_COLORS = ['#0f766e', '#0284c7', '#4f46e5', '#059669', '#d97706'];

export function S05AngleMultiplesSim() {
  const [mode, setMode] = useState('puzzle'); // 'puzzle' | 'clock'
  const [baseAngle, setBaseAngle] = useState(20);
  const [hour, setHour] = useState(3);

  const multiples = [1, 2, 3, 4, 5].map((k) => {
    const val = Number((k * baseAngle).toFixed(1));
    return { k, val, info: classifyAngle(val) };
  });

  const isPuzzleSolution =
    multiples[3].val < 90 && multiples[4].val > 90 && multiples[4].val < 180;

  // Clock angle at exact hour `hour` (minute hand at 12 = 0°, hour hand at 30 * hour)
  const rawClock = (hour % 12) * 30;
  const minorSectors = Math.min(hour % 12, 12 - (hour % 12));
  const minorClock = minorSectors * 30;
  const reflexClock = minorClock === 0 ? 360 : 360 - minorClock;
  const clockCat = classifyAngle(minorClock);

  const noteText =
    mode === 'puzzle'
      ? isPuzzleSolution
        ? `Condition met! 4 × ${baseAngle}° = ${multiples[3].val}° (< 90° Acute) and 5 × ${baseAngle}° = ${multiples[4].val}° (Obtuse). Works for any angle strictly between 18° and 22.5°!`
        : multiples[4].val <= 90
          ? `At ${baseAngle}°, 5× is only ${multiples[4].val}° (still ${multiples[4].info.label}, not Obtuse). Increase above 18°!`
          : `At ${baseAngle}°, 4× is already ${multiples[3].val}° (${multiples[3].info.label}, not Acute). Stay strictly below 22.5°!`
      : `At ${hour}:00, hands are ${minorSectors} ${minorSectors === 1 ? 'sector' : 'sectors'} apart (short way) × 30° = ${minorClock}° (${clockCat.label})${minorClock > 0 && minorClock < 180 ? `, reflex angle = ${reflexClock}°` : ''}.`;

  return (
    <LabShell
      question="Which acute angles stay acute up to 4× yet cross 90° into obtuse at 5×?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'puzzle'} onClick={() => setMode('puzzle')}>
          Multiples 1θ..5θ (p. 54)
        </Pill>
        <Pill active={mode === 'clock'} onClick={() => setMode('clock')}>
          Clock Sectors (p. 45)
        </Pill>
        {mode === 'clock' && (
          <StepperControl label="Hour" value={hour} min={1} max={12} onChange={setHour} />
        )}
      </div>

      {mode === 'puzzle' && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {MULTIPLES_PRESETS.map((v) => (
              <Pill key={v} active={baseAngle === v} onClick={() => setBaseAngle(v)}>
                {v}°
              </Pill>
            ))}
          </div>
          <SliderControl
            label="Base Angle θ"
            value={baseAngle}
            min={10}
            max={30}
            step={0.5}
            onChange={setBaseAngle}
            displayValue={`${baseAngle}°`}
          />
        </div>
      )}

      <Scene>
        <svg viewBox="0 0 680 290" className="mx-auto block h-auto max-h-[290px] w-full">
          {mode === 'puzzle' ? (
            <g>
              {/* Protractor semicircle frame centered at (215, 224), R=165 */}
              <path
                d="M 50 224 A 165 165 0 0 1 380 224 Z"
                fill="#ffffff"
                stroke="#cbd5e1"
                strokeWidth={1.5}
              />

              {/* Stacked consecutive sectors 1θ .. 5θ */}
              {[0, 1, 2, 3, 4].map((idx) => {
                const start = idx * baseAngle;
                const end = (idx + 1) * baseAngle;
                const tip = polarMath(215, 224, 165, end);
                const midDeg = (start + end) / 2;
                const lbl = polarMath(215, 224, 134, midDeg);
                return (
                  <g key={idx}>
                    <path
                      d={describeSectorMath(215, 224, 165, start, end)}
                      fill={WEDGE_COLORS[idx]}
                    />
                    <line
                      x1={215}
                      y1={224}
                      x2={tip.x}
                      y2={tip.y}
                      stroke={STROKE_COLORS[idx]}
                      strokeWidth={idx === 4 ? 2.5 : 1.8}
                    />
                    <rect
                      x={lbl.x - 11}
                      y={lbl.y - 8}
                      width={22}
                      height={15}
                      rx={5}
                      fill="#ffffff"
                      fillOpacity={0.86}
                    />
                    <text
                      x={lbl.x}
                      y={lbl.y + 3.5}
                      textAnchor="middle"
                      style={{ fill: STROKE_COLORS[idx] }}
                      className="font-mono text-[11px] font-bold"
                    >
                      {idx + 1}θ
                    </text>
                  </g>
                );
              })}

              {/* 90° Right-Angle Threshold & Base Line */}
              <line x1={215} y1={224} x2={380} y2={224} stroke="#0f172a" strokeWidth={2.5} />
              <line x1={215} y1={224} x2={215} y2={48} stroke="#e11d48" strokeDasharray="5 4" strokeWidth={2} />
              <text x={215} y={38} textAnchor="middle" className="fill-rose-600 font-mono text-[11px] font-bold">
                90° Boundary
              </text>
              <circle cx={215} cy={224} r={5} fill="#0f172a" />

              {/* Multiples Table Card */}
              <g transform="translate(418, 22)">
                <rect
                  x={0}
                  y={0}
                  width={242}
                  height={244}
                  rx={16}
                  fill="#ffffff"
                  stroke={isPuzzleSolution ? '#10b981' : '#e2e8f0'}
                  strokeWidth={isPuzzleSolution ? 2 : 1}
                />
                <text x={16} y={28} className="fill-slate-400 text-[11px] font-bold uppercase tracking-wider">
                  Multiples of θ = {baseAngle}°
                </text>

                {multiples.map((m, i) => (
                  <g key={m.k} transform={`translate(16, ${46 + i * 33})`}>
                    <text x={0} y={16} className="fill-slate-700 font-mono text-[13px] font-bold">
                      {m.k}θ = {m.val}°
                    </text>
                    <rect x={122} y={0} width={86} height={22} rx={11} fill={m.info.bg} />
                    <text
                      x={165}
                      y={15}
                      textAnchor="middle"
                      style={{ fill: m.info.color }}
                      className="text-[11px] font-bold"
                    >
                      {m.info.label}
                    </text>
                  </g>
                ))}

                <text
                  x={121}
                  y={228}
                  textAnchor="middle"
                  className={`text-[12px] font-bold ${isPuzzleSolution ? 'fill-emerald-700' : 'fill-slate-400'}`}
                >
                  {isPuzzleSolution ? '✓ 4θ < 90° and 5θ is Obtuse!' : 'Range: 18° < θ < 22.5°'}
                </text>
              </g>
            </g>
          ) : (
            <g>
              {/* Clock Dial centered at (220, 145), r=112 */}
              <circle cx={220} cy={145} r={114} fill="#ffffff" stroke="#cbd5e1" strokeWidth={2} />
              {Array.from({ length: 12 }, (_, idx) => {
                const h = idx === 0 ? 12 : idx;
                const degCCW = 90 - idx * 30;
                const pTick = polarMath(220, 145, 94, degCCW);
                const selected = hour === h;
                return (
                  <g key={h} onClick={() => setHour(h)} className="cursor-pointer">
                    <circle
                      cx={pTick.x}
                      cy={pTick.y}
                      r={selected ? 13 : 11}
                      fill={selected ? '#0f766e' : '#f1f5f9'}
                    />
                    <text
                      x={pTick.x}
                      y={pTick.y + 4}
                      textAnchor="middle"
                      className={`font-mono text-[11px] font-bold ${selected ? 'fill-white' : 'fill-slate-700'}`}
                    >
                      {h}
                    </text>
                  </g>
                );
              })}

              {/* Sector between 12 o'clock (90° CCW) and hour hand (90 - 30*h) */}
              {(() => {
                const hourCCW = 90 - (hour % 12) * 30;
                const startA = rawClock <= 180 ? hourCCW : 90;
                const endA = rawClock <= 180 ? 90 : hourCCW + 360;
                const handPt = polarMath(220, 145, 68, hourCCW);
                return (
                  <g>
                    {minorClock === 90 ? (
                      <>
                        <path
                          d={describeSectorMath(220, 145, 58, startA, endA)}
                          fill={clockCat.bg}
                          fillOpacity={0.85}
                        />
                        <rect
                          x={hour === 9 ? 202 : 220}
                          y={127}
                          width={18}
                          height={18}
                          fill="none"
                          stroke={clockCat.color}
                          strokeWidth={2.2}
                        />
                      </>
                    ) : minorClock > 0 ? (
                      <>
                        <path
                          d={describeSectorMath(220, 145, 58, startA, endA)}
                          fill={clockCat.bg}
                          fillOpacity={0.85}
                        />
                        <path
                          d={describeArcMath(220, 145, 58, startA, endA)}
                          fill="none"
                          stroke={clockCat.color}
                          strokeWidth={2.5}
                        />
                      </>
                    ) : null}
                    {/* Minute hand at 12 */}
                    <line x1={220} y1={145} x2={220} y2={62} stroke="#0f172a" strokeWidth={3} strokeLinecap="round" />
                    {/* Hour hand */}
                    <line x1={220} y1={145} x2={handPt.x} y2={handPt.y} stroke={clockCat.color} strokeWidth={4} strokeLinecap="round" />
                    <circle cx={220} cy={145} r={5} fill="#0f172a" />
                  </g>
                );
              })()}

              {/* Clock Metrics Card */}
              <g transform="translate(418, 48)">
                <rect x={0} y={0} width={224} height={192} rx={16} fill="#ffffff" stroke="#e2e8f0" />
                <text x={20} y={32} className="fill-slate-400 text-[11px] font-bold uppercase tracking-wider">
                  {hour}:00 Clock Hands
                </text>
                <text x={20} y={84} style={{ fill: clockCat.color }} className="font-mono text-[44px] font-extrabold">
                  {minorClock}°
                </text>
                <rect x={20} y={102} width={114} height={26} rx={13} fill={clockCat.bg} />
                <text x={77} y={119} textAnchor="middle" style={{ fill: clockCat.color }} className="text-[12px] font-bold">
                  {clockCat.label}
                </text>
                <text x={20} y={154} className="fill-slate-600 font-mono text-[12px] font-bold">
                  {minorSectors} × 30° = {minorClock}° (short way)
                </text>
                <text x={20} y={176} className="fill-slate-500 text-[12px] font-medium">
                  {minorClock > 0 && minorClock < 180
                    ? `Reflex outer sweep: ${reflexClock}°`
                    : minorClock === 180
                      ? 'Both ways: 180° (Straight)'
                      : 'Full turn: 360° (12 × 30°)'}
                </text>
              </g>
            </g>
          )}
        </svg>
      </Scene>
    </LabShell>
  );
}
