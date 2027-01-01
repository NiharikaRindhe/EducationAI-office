import { useState } from 'react';
import { CheckSquare, Minus, Ruler, Square } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch15Art';
import { CANTEEN_WASTE, FINGER_STRIPS, MODEL_CHILDREN_PER_KG } from './ch15Configs';

const MODES = [
  { id: 'strips', label: 'Finger Strips (cm)' },
  { id: 'canteen', label: 'Canteen Waste (kg)' },
];

const INITIAL_WASTE = Object.fromEntries(CANTEEN_WASTE.map((d) => [d.id, d.kg]));
const INITIAL_WEEK_KG = CANTEEN_WASTE.reduce((sum, d) => sum + d.kg, 0);
const INITIAL_PEAK_DAY = CANTEEN_WASTE.reduce((best, d) => (d.kg > best.kg ? d : best), CANTEEN_WASTE[0]);

const MAX_STRIP_CM = Math.max(...FINGER_STRIPS.map((s) => s.cm));
const MIN_STRIP_CM = Math.min(...FINGER_STRIPS.map((s) => s.cm));
const LONGEST_STRIPS = FINGER_STRIPS.filter((s) => s.cm === MAX_STRIP_CM);
const SHORTEST_STRIPS = FINGER_STRIPS.filter((s) => s.cm === MIN_STRIP_CM);
const STRIP_RANGE_CM = (MAX_STRIP_CM - MIN_STRIP_CM).toFixed(1);

export default function S04StripsCanteenSim() {
  const [mode, setMode] = useState('strips');

  // Mode 1: Finger Strips state
  const [selectedStripId, setSelectedStripId] = useState(FINGER_STRIPS[0].id);
  const [showRuler, setShowRuler] = useState(false);
  const [stripHighlight, setStripHighlight] = useState('none'); // 'none' | 'longest' | 'shortest'
  const [showRange, setShowRange] = useState(false);

  // Mode 2: Canteen Waste state
  const [wasteKg, setWasteKg] = useState(() => ({ ...INITIAL_WASTE }));
  const [selectedDays, setSelectedDays] = useState([]);
  const [activeDayId, setActiveDayId] = useState(INITIAL_PEAK_DAY.id);
  const [asChildren, setAsChildren] = useState(false);
  const [showPeakNote, setShowPeakNote] = useState(false);

  // Reserved feedback tip (null when idle)
  const [tip, setTip] = useState(null);

  const selectedStrip = FINGER_STRIPS.find((s) => s.id === selectedStripId) || FINGER_STRIPS[0];
  const weekTotalKg = CANTEEN_WASTE.reduce((sum, d) => sum + wasteKg[d.id], 0);
  const savedKg = INITIAL_WEEK_KG - weekTotalKg;
  const selectedSumKg = selectedDays.reduce((sum, id) => sum + wasteKg[id], 0);
  const activeDay = CANTEEN_WASTE.find((d) => d.id === activeDayId) || CANTEEN_WASTE[0];
  const mult = asChildren ? MODEL_CHILDREN_PER_KG : 1;

  function switchMode(nextMode) {
    setMode(nextMode);
    setTip(null);
  }

  function handleSelectStrip(strip) {
    setSelectedStripId(strip.id);
    setTip({
      tone: 'info',
      title: strip.label,
      text: `${strip.label}: ${strip.cm.toFixed(1)} cm (aligned at 0 cm).`,
    });
  }

  function toggleRuler() {
    const next = !showRuler;
    setShowRuler(next);
    if (next) {
      setTip({
        tone: 'info',
        title: 'Ruler',
        text: `Ruler at ${selectedStrip.label}: ${selectedStrip.cm.toFixed(1)} cm. Click any strip to slide it.`,
      });
    } else {
      setTip(null);
    }
  }

  function toggleHighlight(kind) {
    const next = stripHighlight === kind ? 'none' : kind;
    setStripHighlight(next);
    if (next === 'longest') {
      const names = LONGEST_STRIPS.map((s) => s.label).join(' & ');
      setTip({
        tone: 'aha',
        title: LONGEST_STRIPS.length > 1 ? 'Tie!' : 'Longest',
        text: `${names} ${LONGEST_STRIPS.length > 1 ? 'are both' : 'is'} ${MAX_STRIP_CM.toFixed(1)} cm (longest).`,
      });
    } else if (next === 'shortest') {
      const names = SHORTEST_STRIPS.map((s) => s.label).join(' & ');
      setTip({
        tone: 'aha',
        title: 'Shortest',
        text: `${names} ${SHORTEST_STRIPS.length > 1 ? 'are both' : 'is'} ${MIN_STRIP_CM.toFixed(1)} cm (shortest).`,
      });
    } else {
      setTip(null);
    }
  }

  function toggleRange() {
    const next = !showRange;
    setShowRange(next);
    if (next) {
      setTip({
        tone: 'aha',
        title: 'Range',
        text: `${MAX_STRIP_CM.toFixed(1)} cm − ${MIN_STRIP_CM.toFixed(1)} cm = ${STRIP_RANGE_CM} cm.`,
      });
    } else {
      setTip(null);
    }
  }

  function toggleDaySelection(dayId) {
    setActiveDayId(dayId);
    const day = CANTEEN_WASTE.find((d) => d.id === dayId);
    const exists = selectedDays.includes(dayId);
    const next = exists ? selectedDays.filter((id) => id !== dayId) : [...selectedDays, dayId];
    setSelectedDays(next);
    const nextSum = next.reduce((sum, id) => sum + wasteKg[id], 0);
    setShowPeakNote(false);
    setTip({
      tone: 'info',
      title: exists ? 'Removed' : 'Added',
      text: `${day.day} (${wasteKg[dayId] * mult} ${asChildren ? 'children' : 'kg'}) ${
        exists ? 'removed from' : 'added to'
      } sum · Selected: ${nextSum * mult} ${asChildren ? 'children' : 'kg'}.`,
    });
  }

  function selectAllDays() {
    setSelectedDays(CANTEEN_WASTE.map((d) => d.id));
    setShowPeakNote(false);
    setTip({
      tone: 'aha',
      title: 'All 5 days',
      text: `Selected sum = ${weekTotalKg * mult} ${asChildren ? 'children (model)' : 'kg'}.`,
    });
  }

  function clearDays() {
    setSelectedDays([]);
    setShowPeakNote(false);
    setTip(null);
  }

  function toggleChildrenModel() {
    const next = !asChildren;
    setAsChildren(next);
    setShowPeakNote(false);
    if (next) {
      setTip({
        tone: 'oops',
        title: 'Model only',
        text: `×${MODEL_CHILDREN_PER_KG} children is an arithmetic model only — not a safe-to-serve food claim.`,
      });
    } else {
      setTip({
        tone: 'info',
        title: 'Mass (kg)',
        text: `Showing exact food waste in kg. Week total: ${weekTotalKg} kg.`,
      });
    }
  }

  function reduceActiveDay() {
    const curr = wasteKg[activeDayId];
    setShowPeakNote(false);
    if (curr <= 0) {
      setTip({
        tone: 'oops',
        title: 'Min 0 kg',
        text: `${activeDay.day} (${activeDay.item}) is already at 0 kg — waste cannot be negative.`,
      });
      return;
    }
    const nextVal = Math.max(0, curr - 1);
    const nextMap = { ...wasteKg, [activeDayId]: nextVal };
    const nextSaved = INITIAL_WEEK_KG - CANTEEN_WASTE.reduce((sum, d) => sum + nextMap[d.id], 0);
    setWasteKg(nextMap);
    setTip({
      tone: 'aha',
      title: 'Reduced',
      text: `${activeDay.day} (${activeDay.item}): ${curr} kg → ${nextVal} kg · Saved: ${nextSaved} kg.`,
    });
  }

  function togglePeakNote() {
    const next = !showPeakNote;
    setShowPeakNote(next);
    if (next) {
      setTip({
        tone: 'info',
        title: 'Caution',
        text: `Past max (${INITIAL_PEAK_DAY.day}: ${INITIAL_PEAK_DAY.kg} kg) ≠ guaranteed next week.`,
      });
    } else {
      setTip(null);
    }
  }

  return (
    <LabShell>
      {/* Mode selector */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MODES.map((m) => (
          <Pill key={m.id} active={mode === m.id} onClick={() => switchMode(m.id)}>
            {m.label}
          </Pill>
        ))}
      </div>

      {/* Main fixed-viewBox visualization */}
      <Scene className="bg-white">
        {mode === 'strips' && (
          <svg
            viewBox="0 0 760 320"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Zero-baseline finger length strip graph in centimetres"
          >
            {/* Header strip */}
            <rect x="0" y="0" width="760" height="42" fill="#f8fafc" />
            <line x1="0" y1="42" x2="760" y2="42" stroke="#e2e8f0" strokeWidth="1" />
            <text x="26" y="26" className="fill-slate-800 text-[13px] font-bold">
              Finger Strips aligned at 0 cm (0–10 cm)
            </text>

            {/* Required tiny badge */}
            <rect x="564" y="10" width="174" height="22" rx="11" fill="#fef3c7" stroke="#fcd34d" />
            <text
              x="651"
              y="24.5"
              textAnchor="middle"
              className="fill-amber-900 text-[10.5px] font-bold"
            >
              Illustrative lengths (cm)
            </text>

            {(() => {
              const plotX = 68;
              const plotW = 558;
              const plotTop = 58;
              const plotBottom = 278;
              const plotH = plotBottom - plotTop; // 220 => 22 px per cm
              const maxCm = 10;
              const slotW = plotW / FINGER_STRIPS.length;
              const stripW = 54;
              const yForCm = (cm) => plotBottom - (cm / maxCm) * plotH;
              const ticks = Array.from({ length: 11 }, (_, i) => i);

              return (
                <g>
                  {/* Equal 1 cm gridlines & labels */}
                  {ticks.map((cm) => {
                    const y = yForCm(cm);
                    const isMajor = cm === 0 || cm === 5 || cm === 10;
                    return (
                      <g key={cm}>
                        <line
                          x1={plotX}
                          y1={y}
                          x2={plotX + plotW}
                          y2={y}
                          stroke={cm === 0 ? '#334155' : isMajor ? '#cbd5e1' : '#e2e8f0'}
                          strokeWidth={cm === 0 ? 2 : isMajor ? 1.2 : 0.9}
                        />
                        <text
                          x={plotX - 10}
                          y={y + 4}
                          textAnchor="end"
                          className={`font-mono text-[10.5px] ${
                            isMajor ? 'fill-slate-800 font-bold' : 'fill-slate-500 font-medium'
                          }`}
                        >
                          {cm} cm
                        </text>
                      </g>
                    );
                  })}

                  {/* Y-axis spine */}
                  <line
                    x1={plotX}
                    y1={plotTop}
                    x2={plotX}
                    y2={plotBottom}
                    stroke="#94a3b8"
                    strokeWidth="1.25"
                  />

                  {/* Paper strips */}
                  {FINGER_STRIPS.map((strip, idx) => {
                    const cx = plotX + slotW * idx + slotW / 2;
                    const sx = cx - stripW / 2;
                    const sy = yForCm(strip.cm);
                    const sh = plotBottom - sy;
                    const isSelected = selectedStripId === strip.id;
                    const isMax = strip.cm === MAX_STRIP_CM;
                    const isMin = strip.cm === MIN_STRIP_CM;
                    const matchesHighlight =
                      stripHighlight === 'none' ||
                      (stripHighlight === 'longest' && isMax) ||
                      (stripHighlight === 'shortest' && isMin);
                    const showOutline =
                      (stripHighlight === 'longest' && isMax) ||
                      (stripHighlight === 'shortest' && isMin) ||
                      (stripHighlight === 'none' && isSelected);

                    return (
                      <g
                        key={strip.id}
                        onClick={() => handleSelectStrip(strip)}
                        className="cursor-pointer"
                        opacity={matchesHighlight ? 1 : 0.28}
                      >
                        {/* Paper strip aligned strictly at 0 cm */}
                        <rect
                          x={sx}
                          y={sy}
                          width={stripW}
                          height={sh}
                          rx="2"
                          fill={strip.color}
                          stroke={showOutline ? '#0f172a' : 'none'}
                          strokeWidth={showOutline ? 2.5 : 0}
                        />
                        {/* Subtle 1 cm ruler tick marks along left edge of strip */}
                        {Array.from({ length: Math.floor(strip.cm) }).map((_, ti) => {
                          const ty = yForCm(ti + 1);
                          return (
                            <line
                              key={ti}
                              x1={sx + 1}
                              y1={ty}
                              x2={sx + 9}
                              y2={ty}
                              stroke="#ffffff"
                              strokeOpacity="0.65"
                              strokeWidth="1.25"
                            />
                          );
                        })}

                        {/* Value badge above strip */}
                        <rect
                          x={cx - 28}
                          y={sy - 24}
                          width="56"
                          height="18"
                          rx="9"
                          fill={showOutline ? '#0f172a' : '#f1f5f9'}
                        />
                        <text
                          x={cx}
                          y={sy - 11.5}
                          textAnchor="middle"
                          className={`font-mono text-[10.5px] font-bold ${
                            showOutline ? 'fill-white' : 'fill-slate-800'
                          }`}
                        >
                          {strip.cm.toFixed(1)} cm
                        </text>

                        {/* Tie / Shortest tiny tag inside strip when active */}
                        {stripHighlight === 'longest' && isMax && (
                          <g>
                            <rect
                              x={cx - 20}
                              y={sy + 8}
                              width="40"
                              height="16"
                              rx="8"
                              fill="#ffffff"
                              fillOpacity="0.92"
                            />
                            <text
                              x={cx}
                              y={sy + 19.5}
                              textAnchor="middle"
                              className="fill-emerald-900 text-[9px] font-bold"
                            >
                              TIE MAX
                            </text>
                          </g>
                        )}
                        {stripHighlight === 'shortest' && isMin && (
                          <g>
                            <rect
                              x={cx - 20}
                              y={sy + 8}
                              width="40"
                              height="16"
                              rx="8"
                              fill="#ffffff"
                              fillOpacity="0.92"
                            />
                            <text
                              x={cx}
                              y={sy + 19.5}
                              textAnchor="middle"
                              className="fill-amber-900 text-[9px] font-bold"
                            >
                              MIN
                            </text>
                          </g>
                        )}

                        {/* Label below 0 cm baseline */}
                        <text
                          x={cx}
                          y={plotBottom + 20}
                          textAnchor="middle"
                          className={`text-[11.5px] ${
                            showOutline ? 'fill-slate-900 font-bold' : 'fill-slate-600 font-semibold'
                          }`}
                        >
                          {strip.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Movable horizontal dashed Ruler overlay */}
                  {showRuler && (() => {
                    const ry = yForCm(selectedStrip.cm);
                    return (
                      <g pointerEvents="none">
                        <line
                          x1={plotX - 4}
                          y1={ry}
                          x2={plotX + plotW}
                          y2={ry}
                          stroke="#0f766e"
                          strokeWidth="2"
                          strokeDasharray="6 4"
                        />
                        <rect
                          x="4"
                          y={ry - 10}
                          width="58"
                          height="20"
                          rx="10"
                          fill="#0f766e"
                        />
                        <text
                          x="33"
                          y={ry + 3.5}
                          textAnchor="middle"
                          className="fill-white font-mono text-[10px] font-bold"
                        >
                          {selectedStrip.cm.toFixed(1)} cm
                        </text>
                      </g>
                    );
                  })()}

                  {/* Range bracket in right gutter */}
                  {showRange && (() => {
                    const yMax = yForCm(MAX_STRIP_CM);
                    const yMin = yForCm(MIN_STRIP_CM);
                    const bx = plotX + plotW + 18;
                    const yMid = (yMax + yMin) / 2;
                    return (
                      <g pointerEvents="none">
                        <line
                          x1={plotX}
                          y1={yMax}
                          x2={bx + 6}
                          y2={yMax}
                          stroke="#be123c"
                          strokeWidth="1.25"
                          strokeDasharray="4 3"
                        />
                        <line
                          x1={plotX}
                          y1={yMin}
                          x2={bx + 6}
                          y2={yMin}
                          stroke="#be123c"
                          strokeWidth="1.25"
                          strokeDasharray="4 3"
                        />
                        <line
                          x1={bx}
                          y1={yMax}
                          x2={bx}
                          y2={yMin}
                          stroke="#be123c"
                          strokeWidth="2.5"
                        />
                        <circle cx={bx} cy={yMax} r="3" fill="#be123c" />
                        <circle cx={bx} cy={yMin} r="3" fill="#be123c" />
                        <rect
                          x={bx + 9}
                          y={yMid - 18}
                          width="82"
                          height="36"
                          rx="8"
                          fill="#ffe4e6"
                          stroke="#fb7185"
                        />
                        <text
                          x={bx + 50}
                          y={yMid - 3}
                          textAnchor="middle"
                          className="fill-rose-900 font-mono text-[9.5px] font-semibold"
                        >
                          {MAX_STRIP_CM.toFixed(1)} − {MIN_STRIP_CM.toFixed(1)}
                        </text>
                        <text
                          x={bx + 50}
                          y={yMid + 11}
                          textAnchor="middle"
                          className="fill-rose-950 font-mono text-[11px] font-bold"
                        >
                          = {STRIP_RANGE_CM} cm
                        </text>
                      </g>
                    );
                  })()}
                </g>
              );
            })()}
          </svg>
        )}

        {mode === 'canteen' && (
          <svg
            viewBox="0 0 760 320"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Canteen food waste zero-baseline bar chart over 5 weekdays"
          >
            {/* Header strip with live chips */}
            <rect x="0" y="0" width="760" height="48" fill="#f8fafc" />
            <line x1="0" y1="48" x2="760" y2="48" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="14" y="11" width="236" height="26" rx="13" fill="#ccfbf1" stroke="#5eead4" />
            <text
              x="132"
              y="28"
              textAnchor="middle"
              className="fill-teal-950 font-mono text-[10.5px] font-bold"
            >
              Selected Sum: {selectedSumKg * mult} {asChildren ? 'children (model)' : 'kg'}
            </text>

            <rect x="258" y="11" width="142" height="26" rx="13" fill="#e0f2fe" stroke="#7dd3fc" />
            <text
              x="329"
              y="28"
              textAnchor="middle"
              className="fill-sky-950 font-mono text-[10.5px] font-bold"
            >
              Week Total: {weekTotalKg * mult} {asChildren ? 'ch' : 'kg'}
            </text>

            {savedKg > 0 && !asChildren && (
              <g>
                <rect x="408" y="11" width="110" height="26" rx="13" fill="#d1fae5" stroke="#34d399" />
                <text
                  x="463"
                  y="28"
                  textAnchor="middle"
                  className="fill-emerald-900 font-mono text-[10.5px] font-bold"
                >
                  Saved: {savedKg} kg
                </text>
              </g>
            )}

            {/* Required amber warning chip when arithmetic children model is active */}
            {asChildren && (
              <g>
                <rect x="408" y="11" width="338" height="26" rx="13" fill="#fef3c7" stroke="#f59e0b" />
                <text
                  x="577"
                  y="28"
                  textAnchor="middle"
                  className="fill-amber-950 text-[10.5px] font-bold"
                >
                  Arithmetic model only — not safe-to-serve claim
                </text>
              </g>
            )}

            {(() => {
              const plotX = 74;
              const plotW = 650;
              const plotTop = 70;
              const plotBottom = 264;
              const plotH = plotBottom - plotTop; // 194
              const maxKg = 10;
              const ticks = [0, 2, 4, 6, 8, 10];
              const slotW = plotW / CANTEEN_WASTE.length;
              const barW = 64;

              return (
                <g>
                  {/* Equal ticks gridlines */}
                  {ticks.map((t) => {
                    const y = plotBottom - (t / maxKg) * plotH;
                    return (
                      <g key={t}>
                        <line
                          x1={plotX}
                          y1={y}
                          x2={plotX + plotW}
                          y2={y}
                          stroke={t === 0 ? '#334155' : '#e2e8f0'}
                          strokeWidth={t === 0 ? 2 : 1}
                        />
                        <text
                          x={plotX - 10}
                          y={y + 4}
                          textAnchor="end"
                          className={`font-mono text-[10.5px] ${
                            t === 0 ? 'fill-slate-800 font-bold' : 'fill-slate-500 font-medium'
                          }`}
                        >
                          {t * mult} {asChildren ? 'ch' : 'kg'}
                        </text>
                      </g>
                    );
                  })}

                  <line
                    x1={plotX}
                    y1={plotTop}
                    x2={plotX}
                    y2={plotBottom}
                    stroke="#94a3b8"
                    strokeWidth="1.25"
                  />

                  {/* Bars */}
                  {CANTEEN_WASTE.map((d, idx) => {
                    const valKg = wasteKg[d.id];
                    const dispVal = valKg * mult;
                    const isChecked = selectedDays.includes(d.id);
                    const isActiveDay = activeDayId === d.id;
                    const cx = plotX + slotW * idx + slotW / 2;
                    const bx = cx - barW / 2;
                    const bh = (valKg / maxKg) * plotH;
                    const by = plotBottom - bh;

                    return (
                      <g
                        key={d.id}
                        onClick={() => toggleDaySelection(d.id)}
                        className="cursor-pointer"
                      >
                        {/* Active-day soft lane backdrop */}
                        {isActiveDay && (
                          <rect
                            x={plotX + slotW * idx + 12}
                            y={plotTop - 8}
                            width={slotW - 24}
                            height={plotH + 52}
                            rx="10"
                            fill="#f1f5f9"
                            stroke="#94a3b8"
                            strokeWidth="1"
                            strokeDasharray="4 3"
                          />
                        )}

                        {valKg > 0 && (
                          <rect
                            x={bx}
                            y={by}
                            width={barW}
                            height={bh}
                            rx="4"
                            fill={d.color}
                            fillOpacity={isChecked ? 1 : 0.72}
                            stroke={isChecked ? '#0f172a' : 'none'}
                            strokeWidth={isChecked ? 2.5 : 0}
                          />
                        )}

                        {/* Checkmark badge when selected in running sum */}
                        {isChecked && (
                          <g>
                            <circle
                              cx={bx + barW - 4}
                              cy={Math.min(by + 4, plotBottom - 10)}
                              r="9"
                              fill="#059669"
                              stroke="#ffffff"
                              strokeWidth="1.5"
                            />
                            <path
                              d={`M ${bx + barW - 8} ${Math.min(by + 4, plotBottom - 10)} l 3 3 l 5 -6`}
                              fill="none"
                              stroke="#ffffff"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                        )}

                        {/* Value label above bar */}
                        <text
                          x={cx}
                          y={by - 8}
                          textAnchor="middle"
                          className={`font-mono text-[11.5px] font-bold ${
                            isChecked || isActiveDay ? 'fill-slate-900' : 'fill-slate-700'
                          }`}
                        >
                          {dispVal} {asChildren ? 'ch' : 'kg'}
                        </text>

                        {/* Two-line X-axis label */}
                        <text
                          x={cx}
                          y={plotBottom + 19}
                          textAnchor="middle"
                          className={`text-[12px] ${
                            isActiveDay ? 'fill-slate-900 font-bold' : 'fill-slate-700 font-semibold'
                          }`}
                        >
                          {d.day}
                        </text>
                        <text
                          x={cx}
                          y={plotBottom + 34}
                          textAnchor="middle"
                          className="fill-slate-500 text-[10px] font-medium"
                        >
                          {d.item}
                        </text>
                      </g>
                    );
                  })}

                  <text
                    x={plotX + plotW / 2}
                    y="311"
                    textAnchor="middle"
                    className="fill-slate-400 text-[10px] font-semibold"
                  >
                    Tap bars to toggle running sum (no double-counting) · Active: {activeDay.day} ({activeDay.item})
                  </text>
                </g>
              );
            })()}
          </svg>
        )}
      </Scene>

      {/* Reserved feedback slot (zero layout shift) */}
      <div className="mt-2 flex min-h-[2.25rem] items-center justify-center">
        {tip && (
          <CoachTip tone={tip.tone} title={tip.title}>
            {tip.text}
          </CoachTip>
        )}
      </div>

      {/* Mode-specific compact controls */}
      {mode === 'strips' && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <Pill active={showRuler} onClick={toggleRuler} className="inline-flex items-center gap-1">
            <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
            Ruler
          </Pill>
          <Pill
            active={stripHighlight === 'longest'}
            onClick={() => toggleHighlight('longest')}
          >
            Longest
          </Pill>
          <Pill
            active={stripHighlight === 'shortest'}
            onClick={() => toggleHighlight('shortest')}
          >
            Shortest
          </Pill>
          <Pill active={showRange} onClick={toggleRange}>
            Range (max − min)
          </Pill>
        </div>
      )}

      {mode === 'canteen' && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <Pill
            active={selectedDays.length === CANTEEN_WASTE.length}
            onClick={selectAllDays}
            className="inline-flex items-center gap-1"
          >
            <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
            Select All
          </Pill>
          <Pill
            active={false}
            onClick={clearDays}
            disabled={selectedDays.length === 0}
            className="inline-flex items-center gap-1"
          >
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </Pill>
          <Pill active={asChildren} onClick={toggleChildrenModel}>
            kg → children (×{MODEL_CHILDREN_PER_KG})
          </Pill>
          <button
            type="button"
            onClick={reduceActiveDay}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            Reduce Selected (−1 kg)
          </button>
          <Pill active={showPeakNote} onClick={togglePeakNote}>
            Peak ≠ Next Week
          </Pill>
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-bold tabular-nums ${
              savedKg > 0
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            Saved: {savedKg} kg
          </span>
        </div>
      )}
    </LabShell>
  );
}
