import { useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';
import {
  fmtHistYear,
  fmtSigned,
  stepHistoricalYear,
} from './ch10Configs';

const PRESETS = [
  { id: 'p1', label: '680 BCE + 320 yrs (p. 266)', startYear: 680, startEra: 'BCE', delta: 320 },
  { id: 'p2', label: '10 BCE + 15 yrs (Crosses 0!)', startYear: 10, startEra: 'BCE', delta: 15 },
  { id: 'p3', label: '1 BCE → 1 CE (1 step!)', startYear: 1, startEra: 'BCE', delta: 1 },
  { id: 'p4', label: '200 CE − 350 yrs', startYear: 200, startEra: 'CE', delta: -350 },
];

export default function S05BceCeTimelineSim() {
  const [startYear, setStartYear] = useState(10);
  const [startYearDraft, setStartYearDraft] = useState('10');
  const [startEra, setStartEra] = useState('BCE');
  const [delta, setDelta] = useState(15);
  const [showIntegerLine, setShowIntegerLine] = useState(true);

  const info = stepHistoricalYear(startYear, startEra, delta);

  // Include both historical indices and naive integer positions (0 placed right at boundary idx = 0.5)
  const naiveStartXIdx = info.naiveStartInt + 0.5;
  const naiveEndXIdx = info.naiveEndInt + 0.5;
  const minIdx = Math.min(info.startIdx, info.endIdx, naiveStartXIdx, naiveEndXIdx);
  const maxIdx = Math.max(info.startIdx, info.endIdx, naiveStartXIdx, naiveEndXIdx);
  const span = Math.max(12, maxIdx - minIdx);
  const pad = Math.ceil(span * 0.2);
  const viewMin = minIdx - pad;
  const viewMax = maxIdx + pad;

  const mapX = (idx) => 56 + ((idx - viewMin) / (viewMax - viewMin)) * 528;
  const mapNaiveX = (intVal) => mapX(intVal + 0.5);

  const boundaryVisible = viewMin <= 0 && viewMax >= 1;
  const boundaryX = (mapX(0) + mapX(1)) / 2;
  const unitPx = mapX(1) - mapX(0);
  const zoomedOutBoundary = boundaryVisible && unitPx < 44;

  // Evenly spaced ticks for historical axis
  const tickCount = 6;
  const stepSize = Math.max(1, Math.round((viewMax - viewMin) / tickCount));
  const rawTicks = [];
  for (let i = Math.ceil(viewMin); i <= Math.floor(viewMax); i += stepSize) rawTicks.push(i);
  if (boundaryVisible && !zoomedOutBoundary) {
    if (!rawTicks.includes(0)) rawTicks.push(0);
    if (!rawTicks.includes(1)) rawTicks.push(1);
  }
  const histTicks = rawTicks
    .filter((idx) => {
      if (!boundaryVisible) return true;
      if (zoomedOutBoundary) return Math.abs(mapX(idx) - boundaryX) >= 44;
      if (idx === 0 || idx === 1) return true;
      return Math.abs(mapX(idx) - mapX(0)) >= 36 && Math.abs(mapX(idx) - mapX(1)) >= 36;
    })
    .sort((a, b) => a - b);

  // Evenly spaced ticks for naive integer axis (with 0 squarely at boundaryX)
  const naiveMinInt = Math.ceil(viewMin - 0.5);
  const naiveMaxInt = Math.floor(viewMax - 0.5);
  const naiveTickSet = new Set();
  for (let n = naiveMinInt; n <= naiveMaxInt; n += stepSize) {
    naiveTickSet.add(n);
  }
  if (boundaryVisible) naiveTickSet.add(0);
  const naiveTicks = [...naiveTickSet]
    .filter((n) => {
      if (n === 0) return true;
      if (boundaryVisible && Math.abs(mapNaiveX(n) - boundaryX) < 38) return false;
      return true;
    })
    .sort((a, b) => a - b);

  const startLabel = fmtHistYear(startYear, startEra);
  const endLabel = fmtHistYear(info.endYear, info.endEra);

  const naiveEndLabel =
    info.naiveEndInt === 0
      ? 'Year 0 (DOES NOT EXIST!)'
      : info.naiveEndInt > 0
        ? `${info.naiveEndInt} CE`
        : `${Math.abs(info.naiveEndInt)} BCE`;

  function loadPreset(p) {
    setStartYear(p.startYear);
    setStartYearDraft(String(p.startYear));
    setStartEra(p.startEra);
    setDelta(p.delta);
  }

  function handleYearChange(raw) {
    setStartYearDraft(raw);
    if (raw.trim() === '') return;
    const parsed = parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      setStartYear(Math.max(1, Math.min(800, parsed)));
    }
  }

  function handleYearBlur() {
    const parsed = parseInt(startYearDraft, 10);
    const clamped = Number.isNaN(parsed) ? startYear : Math.max(1, Math.min(800, parsed));
    setStartYear(clamped);
    setStartYearDraft(String(clamped));
  }

  return (
    <LabShell
      question="Why is 1 BCE to 1 CE only 1 year — NOT 2 years? Explore the missing Year Zero on the historical timeline!"
      note={
        info.crossedZero
          ? `Boundary Crossed! Skipping Year 0 shifts the real date by 1 year compared to plain integers (${naiveEndLabel} vs true ${endLabel}).`
          : `Same Era (${startEra}): No Year 0 crossed, so historical counting matches ordinary integer addition exactly!`
      }
    >
      {/* Top Presets & Overlay Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((p) => (
            <Pill
              key={p.id}
              active={startYear === p.startYear && startEra === p.startEra && delta === p.delta}
              onClick={() => loadPreset(p)}
            >
              {p.label}
            </Pill>
          ))}
        </div>
        <Pill active={showIntegerLine} onClick={() => setShowIntegerLine((v) => !v)}>
          Compare Integer Line (with 0)
        </Pill>
      </div>

      {/* Side-by-Side Comparison Banner */}
      <div className="grid grid-cols-1 gap-2 border-b border-slate-100 pb-2.5 sm:grid-cols-2 sm:divide-x sm:divide-slate-200">
        <div className="flex flex-col items-center justify-center px-2 py-1 text-center">
          <span className="text-[10px] font-bold uppercase tracking-wide text-teal-700">
            Historical Calendar (No Year 0)
          </span>
          <span className="font-mono text-sm font-extrabold text-teal-950">
            {startLabel} {delta >= 0 ? `+ ${delta}` : `− ${Math.abs(delta)}`} yrs → {endLabel}
          </span>
        </div>
        <div className="flex flex-col items-center justify-center px-2 py-1 text-center">
          <span className={`text-[10px] font-bold uppercase tracking-wide ${info.crossedZero ? 'text-amber-700' : 'text-slate-500'}`}>
            Naive Integer Arithmetic (With 0)
          </span>
          <span className="font-mono text-sm font-extrabold text-slate-900">
            ({fmtSigned(info.naiveStartInt)}) {delta >= 0 ? `+ ${delta}` : `− ${Math.abs(delta)}`} ={' '}
            {fmtSigned(info.naiveEndInt)}{' '}
            {info.crossedZero && (
              <span className="ml-1 rounded bg-amber-200 px-1.5 py-0.5 text-[10px] font-bold text-amber-950">
                Off by 1!
              </span>
            )}
          </span>
        </div>
      </div>

      {/* Dual Timeline SVG */}
      <Scene>
        <svg viewBox="0 0 640 264" className="h-auto w-full" aria-label="Historical BCE to CE timeline">
          <defs>
            <marker id="ch10-s5-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill={delta >= 0 ? '#059669' : '#e11d48'} />
            </marker>
          </defs>

          {/* Background era shading if boundary visible */}
          {boundaryVisible && (
            <>
              <rect
                x="44"
                y="26"
                width={Math.max(0, boundaryX - 44)}
                height="214"
                fill="#fef3c7"
                opacity="0.32"
                rx="8"
              />
              <rect
                x={boundaryX}
                y="26"
                width={Math.max(0, 596 - boundaryX)}
                height="214"
                fill="#e0f2fe"
                opacity="0.32"
                rx="8"
              />
              <line
                x1={boundaryX}
                x2={boundaryX}
                y1="26"
                y2="242"
                stroke="#d97706"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <rect
                x={boundaryX - 46}
                y="8"
                width="92"
                height="18"
                rx="9"
                fill="#fef3c7"
                stroke="#d97706"
              />
              <text
                x={boundaryX}
                y="20.5"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="#92400e"
              >
                NO YEAR 0!
              </text>
            </>
          )}

          {/* Top Axis: Historical Calendar (No Year Zero) */}
          <text x="56" y="42" fontSize="11" fontWeight="700" fill="#0f766e">
            Historical Timeline (1 BCE → 1 CE is 1 year)
          </text>
          <line x1="44" x2="596" y1="118" y2="118" stroke="#0f766e" strokeWidth="2.5" />

          {/* Historical Ticks */}
          {histTicks.map((idx) => {
            const x = mapX(idx);
            const hLabel = idx >= 1 ? `${idx} CE` : `${1 - idx} BCE`;
            return (
              <g key={`h-${idx}`}>
                <line x1={x} x2={x} y1="112" y2="124" stroke="#0f766e" strokeWidth="1.5" />
                <text x={x} y="139" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="600" fill="#334155">
                  {hLabel}
                </text>
              </g>
            );
          })}

          {/* Offset 1 BCE / 1 CE labels cleanly on zoomed-out windows */}
          {zoomedOutBoundary && (
            <g>
              <line x1={mapX(0)} x2={mapX(0)} y1="112" y2="124" stroke="#0f766e" strokeWidth="1.5" />
              <text x={boundaryX - 6} y="139" textAnchor="end" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#92400e">
                1 BCE
              </text>
              <line x1={mapX(1)} x2={mapX(1)} y1="112" y2="124" stroke="#0f766e" strokeWidth="1.5" />
              <text x={boundaryX + 6} y="139" textAnchor="start" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#0369a1">
                1 CE
              </text>
            </g>
          )}

          {/* Jump Arc (pill sits cleanly below y=42 heading) */}
          {delta !== 0 && (() => {
            const sx = mapX(info.startIdx);
            const ex = mapX(info.endIdx);
            const midX = (sx + ex) / 2;
            const arcY = 78;
            return (
              <g>
                <path
                  d={`M ${sx} 112 Q ${midX} ${arcY} ${ex} 110`}
                  fill="none"
                  stroke={delta >= 0 ? '#059669' : '#e11d48'}
                  strokeWidth="3"
                  markerEnd="url(#ch10-s5-arr)"
                />
                <rect
                  x={midX - 42}
                  y={arcY - 10}
                  width="84"
                  height="20"
                  rx="10"
                  fill={delta >= 0 ? '#ecfdf5' : '#fff1f2'}
                  stroke={delta >= 0 ? '#059669' : '#e11d48'}
                />
                <text
                  x={midX}
                  y={arcY + 3.5}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="monospace"
                  fill={delta >= 0 ? '#065f46' : '#9f1239'}
                >
                  {delta >= 0 ? `+${delta} yrs` : `−${Math.abs(delta)} yrs`}
                </text>
              </g>
            );
          })()}

          {/* Start & End Markers on Historical Line */}
          <circle cx={mapX(info.startIdx)} cy="118" r="7" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
          <circle cx={mapX(info.endIdx)} cy="118" r="7" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />

          {/* Bottom Axis: Naive Integer Line (0 right at the dashed Year 0 gap!) */}
          {showIntegerLine && (
            <g>
              <text x="56" y="170" fontSize="11" fontWeight="700" fill="#475569">
                Naive Integer Line (0 sits at the Year 0 gap)
              </text>
              <line x1="44" x2="596" y1="198" y2="198" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
              {naiveTicks.map((intVal) => {
                const x = mapNaiveX(intVal);
                return (
                  <g key={`i-${intVal}`}>
                    <line
                      x1={x}
                      x2={x}
                      y1="193"
                      y2="203"
                      stroke={intVal === 0 ? '#d97706' : '#64748b'}
                      strokeWidth={intVal === 0 ? 2.5 : 1.5}
                    />
                    <text
                      x={x}
                      y="218"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight={intVal === 0 ? '800' : '500'}
                      fill={intVal === 0 ? '#b45309' : '#64748b'}
                    >
                      {fmtSigned(intVal, { showPlus: intVal > 0 })}
                    </text>
                  </g>
                );
              })}

              {/* Naive Start & End Span Segment */}
              {delta !== 0 && (
                <line
                  x1={mapNaiveX(info.naiveStartInt)}
                  x2={mapNaiveX(info.naiveEndInt)}
                  y1="198"
                  y2="198"
                  stroke={info.crossedZero ? '#d97706' : '#64748b'}
                  strokeWidth="4"
                  opacity="0.5"
                />
              )}

              {/* Accurate Naive Start & End Dots + Labels */}
              <circle
                cx={mapNaiveX(info.naiveStartInt)}
                cy="198"
                r="5.5"
                fill="#0284c7"
                stroke="#ffffff"
                strokeWidth="1.8"
              />
              <text
                x={mapNaiveX(info.naiveStartInt)}
                y="236"
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="monospace"
                fontWeight="700"
                fill="#0369a1"
              >
                {fmtSigned(info.naiveStartInt)}
              </text>

              <circle
                cx={mapNaiveX(info.naiveEndInt)}
                cy="198"
                r="5.5"
                fill={info.crossedZero ? '#d97706' : '#475569'}
                stroke="#ffffff"
                strokeWidth="1.8"
              />
              <text
                x={mapNaiveX(info.naiveEndInt)}
                y={Math.abs(mapNaiveX(info.naiveEndInt) - mapNaiveX(info.naiveStartInt)) < 40 ? 250 : 236}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="monospace"
                fontWeight="700"
                fill={info.crossedZero ? '#b45309' : '#475569'}
              >
                {fmtSigned(info.naiveEndInt)}
              </text>
            </g>
          )}
        </svg>
      </Scene>

      {/* Controls */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="flex items-center gap-2 py-1 text-xs font-semibold text-slate-700">
          <span className="shrink-0">Start:</span>
          <input
            type="number"
            min="1"
            max="800"
            value={startYearDraft}
            onChange={(e) => handleYearChange(e.target.value)}
            onBlur={handleYearBlur}
            className="w-20 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-center font-mono text-sm font-bold text-slate-900"
          />
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
            {['BCE', 'CE'].map((era) => (
              <button
                key={era}
                type="button"
                onClick={() => setStartEra(era)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-bold ${
                  startEra === era ? 'bg-teal-700 text-white' : 'text-slate-600'
                }`}
              >
                {era}
              </button>
            ))}
          </div>
        </div>

        <SliderControl
          label="Elapsed Years"
          value={delta}
          min={-400}
          max={400}
          step={1}
          onChange={setDelta}
          displayValue={`${fmtSigned(delta)} yrs`}
        />
      </div>
    </LabShell>
  );
}
