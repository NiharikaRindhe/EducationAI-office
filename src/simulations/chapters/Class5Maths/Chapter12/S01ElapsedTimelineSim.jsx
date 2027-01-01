import { useState } from 'react';
import { ArrowRight, RotateCcw, Undo2 } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, AnalogueClock } from './Ch12Art';
import { ELAPSED_PRESETS, PAINTING_TIMES, fmt12, fmtDurHM } from './ch12Configs';

const YOGA_START = 5 * 60 + 35;
const INITIAL_ORDER = ['rani', 'raghav', 'ritu'];
const SORTED_IDS = [...PAINTING_TIMES].sort((a, b) => a.mins - b.mins).map((p) => p.id);
const BAR_GAP =
  Math.max(...PAINTING_TIMES.map((p) => p.mins)) -
  Math.min(...PAINTING_TIMES.map((p) => p.mins));

const HOP_STEPS = [
  { label: '+1 h', mins: 60 },
  { label: '+15 m', mins: 15 },
  { label: '+5 m', mins: 5 },
  { label: '+1 m', mins: 1 },
];

export default function S01ElapsedTimelineSim() {
  const [mode, setMode] = useState('yoga');

  // Mode 1: Yoga
  const [yogaElapsed, setYogaElapsed] = useState(20);
  const [yogaTouched, setYogaTouched] = useState(false);

  // Mode 2: Hop Line
  const [presetId, setPresetId] = useState(ELAPSED_PRESETS[0].id);
  const [hops, setHops] = useState([]);
  const [hopTip, setHopTip] = useState(null);

  // Mode 3: Compare Bars
  const [barUnit, setBarUnit] = useState('hm');
  const [barOrder, setBarOrder] = useState(INITIAL_ORDER);
  const [selectedBar, setSelectedBar] = useState(null);
  const [barTip, setBarTip] = useState(null);

  const preset = ELAPSED_PRESETS.find((p) => p.id === presetId) || ELAPSED_PRESETS[0];
  const targetDiff = preset.endMin - preset.startMin;
  const jumped = hops.reduce((sum, h) => sum + h, 0);
  const hopCurMin = preset.startMin + jumped;

  // Yoga derived
  const yogaEnd = YOGA_START + yogaElapsed;
  const yogaArcStart = (YOGA_START % 60) * 6;
  const yogaArcSweep = Math.min(360, yogaElapsed * 6);

  function stepYoga(delta) {
    setYogaElapsed((prev) => Math.max(5, Math.min(60, prev + delta)));
    setYogaTouched(true);
  }

  function choosePreset(id) {
    setPresetId(id);
    setHops([]);
    setHopTip(null);
  }

  function addHop(mins) {
    if (jumped >= targetDiff) return;
    if (jumped + mins > targetDiff) {
      setHopTip({ tone: 'oops', text: `Past ${fmt12(preset.endMin)} · try smaller hop` });
      return;
    }
    const nextHops = [...hops, mins];
    const nextTotal = jumped + mins;
    setHops(nextHops);
    if (nextTotal === targetDiff) {
      const expr = nextHops.join(' + ');
      const suffix = targetDiff >= 60 ? ` (${fmtDurHM(targetDiff)})` : '';
      setHopTip({ tone: 'aha', text: `${expr} = ${targetDiff} min${suffix}` });
    } else {
      setHopTip(null);
    }
  }

  function undoHop() {
    if (hops.length === 0) return;
    setHops((prev) => prev.slice(0, -1));
    setHopTip(null);
  }

  function clearHops() {
    setHops([]);
    setHopTip(null);
  }

  function handleBarClick(id) {
    if (selectedBar === null) {
      setSelectedBar(id);
      return;
    }
    if (selectedBar === id) {
      setSelectedBar(null);
      return;
    }
    const next = [...barOrder];
    const i = next.indexOf(selectedBar);
    const j = next.indexOf(id);
    [next[i], next[j]] = [next[j], next[i]];
    setBarOrder(next);
    setSelectedBar(null);
    const isSorted = next.every((pid, idx) => pid === SORTED_IDS[idx]);
    if (isSorted) {
      setBarTip({
        tone: 'aha',
        text: `80 < 95 < 130 · gap ${BAR_GAP} min`,
      });
    } else {
      setBarTip(null);
    }
  }

  // Hop Line geometry
  const trackX1 = 68;
  const trackX2 = 572;
  const trackY = 114;
  const span = Math.max(1, targetDiff);
  const toX = (offsetMin) => trackX1 + (offsetMin / span) * (trackX2 - trackX1);

  const hourMarks = [];
  const firstHour = Math.ceil((preset.startMin + 1) / 60) * 60;
  for (let m = firstHour; m < preset.endMin; m += 60) {
    hourMarks.push(m);
  }

  const hopArcs = [];
  let cursor = 0;
  for (let i = 0; i < hops.length; i += 1) {
    const h = hops[i];
    hopArcs.push({ key: i, from: cursor, to: cursor + h, mins: h });
    cursor += h;
  }

  const orderedPaintings = barOrder.map((id) => PAINTING_TIMES.find((p) => p.id === id));
  const barLeft = 104;
  const barMaxW = 390;
  const maxMins = 150;
  const scaleTicks = [0, 30, 60, 90, 120, 150];

  return (
    <LabShell>
      {/* Mode bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'yoga'} onClick={() => setMode('yoga')}>
          Yoga
        </Pill>
        <Pill active={mode === 'hop'} onClick={() => setMode('hop')}>
          Hop Line
        </Pill>
        <Pill active={mode === 'bars'} onClick={() => setMode('bars')}>
          Compare Bars
        </Pill>
      </div>

      {/* YOGA MODE */}
      {mode === 'yoga' && (
        <>
          <Scene className="p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
              <div className="flex flex-col items-center gap-1.5">
                <AnalogueClock
                  hours={Math.floor(YOGA_START / 60)}
                  minutes={YOGA_START % 60}
                  size={152}
                />
                <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-sm font-bold tabular-nums text-slate-800">
                  {fmt12(YOGA_START)}
                </span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 px-3 py-1 font-mono text-xs font-bold tabular-nums text-white shadow-xs">
                  +{fmtDurHM(yogaElapsed)}
                </span>
                <ArrowRight className="h-5 w-5 text-teal-700" aria-hidden="true" />
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <AnalogueClock
                  hours={Math.floor(yogaEnd / 60)}
                  minutes={yogaEnd % 60}
                  size={152}
                  arcStartDeg={yogaArcStart}
                  arcSweepDeg={yogaArcSweep}
                  arcColor="#14b8a6"
                />
                <span className="rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1 font-mono text-sm font-bold tabular-nums text-teal-900">
                  {fmt12(yogaEnd)}
                </span>
              </div>
            </div>
          </Scene>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill disabled={yogaElapsed <= 5} onClick={() => stepYoga(-5)}>
              −5 min
            </Pill>
            <Pill disabled={yogaElapsed >= 60} onClick={() => stepYoga(5)}>
              +5 min
            </Pill>
            <Pill
              onClick={() => {
                setYogaElapsed(20);
                setYogaTouched(false);
              }}
            >
              <span className="inline-flex items-center gap-1">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </span>
            </Pill>
          </div>

          {yogaTouched && (
            <CoachTip tone="aha">
              {fmt12(YOGA_START)} → {fmt12(yogaEnd)} = {fmtDurHM(yogaElapsed)}
            </CoachTip>
          )}
        </>
      )}

      {/* HOP LINE MODE */}
      {mode === 'hop' && (
        <>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {ELAPSED_PRESETS.map((p) => (
              <Pill key={p.id} active={p.id === presetId} onClick={() => choosePreset(p.id)}>
                {p.label.replace(' a.m.', '').replace(' p.m.', '')}
              </Pill>
            ))}
          </div>

          <Scene className="px-3 py-4 sm:px-5">
            <svg viewBox="0 0 640 162" className="w-full" aria-label="Elapsed time hop line">
              {/* Base track */}
              <line
                x1={trackX1}
                y1={trackY}
                x2={trackX2}
                y2={trackY}
                stroke="#cbd5e1"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Progress fill */}
              {jumped > 0 && (
                <line
                  x1={trackX1}
                  y1={trackY}
                  x2={toX(jumped)}
                  y2={trackY}
                  stroke="#0d9488"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              )}

              {/* Hour anchor ticks */}
              {hourMarks.map((hm) => {
                const x = toX(hm - preset.startMin);
                return (
                  <g key={hm}>
                    <line
                      x1={x}
                      y1={trackY - 8}
                      x2={x}
                      y2={trackY + 8}
                      stroke="#64748b"
                      strokeWidth="1.5"
                      strokeDasharray="2 2"
                    />
                    <text
                      x={x}
                      y={trackY + 23}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill="#64748b"
                    >
                      {fmt12(hm).replace(' a.m.', '').replace(' p.m.', '')}
                    </text>
                  </g>
                );
              })}

              {/* Hop arcs */}
              {hopArcs.map((arc) => {
                const x1 = toX(arc.from);
                const x2 = toX(arc.to);
                const midX = (x1 + x2) / 2;
                const h = Math.min(58, Math.max(24, (x2 - x1) * 0.42));
                const d = `M ${x1} ${trackY} Q ${midX} ${trackY - h * 2} ${x2} ${trackY}`;
                return (
                  <g key={arc.key}>
                    <path
                      d={d}
                      fill="none"
                      stroke="#0f766e"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <text
                      x={midX}
                      y={trackY - h - 5}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#0f766e"
                    >
                      +{arc.mins === 60 ? '1 h' : `${arc.mins} m`}
                    </text>
                    <circle cx={x2} cy={trackY} r="4" fill="#0f766e" />
                  </g>
                );
              })}

              {/* Start flag */}
              <line x1={trackX1} y1={trackY - 26} x2={trackX1} y2={trackY + 6} stroke="#334155" strokeWidth="2.2" />
              <polygon
                points={`${trackX1},${trackY - 26} ${trackX1 + 16},${trackY - 20} ${trackX1},${trackY - 14}`}
                fill="#334155"
              />
              <circle cx={trackX1} cy={trackY} r="5.5" fill="#0f172a" />
              <text x={trackX1} y={trackY + 38} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e293b">
                {fmt12(preset.startMin)}
              </text>

              {/* Target flag */}
              <line x1={trackX2} y1={trackY - 26} x2={trackX2} y2={trackY + 6} stroke="#d97706" strokeWidth="2.2" />
              <polygon
                points={`${trackX2},${trackY - 26} ${trackX2 - 16},${trackY - 20} ${trackX2},${trackY - 14}`}
                fill="#d97706"
              />
              <circle
                cx={trackX2}
                cy={trackY}
                r="5.5"
                fill={jumped === targetDiff ? '#059669' : '#f59e0b'}
              />
              <text x={trackX2} y={trackY + 38} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400e">
                {fmt12(preset.endMin)}
              </text>

              {/* Current dot & chip */}
              <circle cx={toX(jumped)} cy={trackY} r="7" fill="#0d9488" stroke="#fff" strokeWidth="2.5" />
              <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
                {fmt12(hopCurMin)} · {fmtDurHM(jumped)}
              </text>
            </svg>
          </Scene>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {HOP_STEPS.map((step) => (
              <Pill
                key={step.mins}
                disabled={jumped >= targetDiff}
                onClick={() => addHop(step.mins)}
              >
                {step.label}
              </Pill>
            ))}
            <Pill disabled={hops.length === 0} onClick={undoHop}>
              <span className="inline-flex items-center gap-1">
                <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                Undo
              </span>
            </Pill>
            <Pill disabled={hops.length === 0} onClick={clearHops}>
              Clear
            </Pill>
          </div>

          {hopTip && <CoachTip tone={hopTip.tone}>{hopTip.text}</CoachTip>}
        </>
      )}

      {/* COMPARE BARS MODE */}
      {mode === 'bars' && (
        <>
          <Scene className="px-3 py-4 sm:px-5">
            <svg viewBox="0 0 600 186" className="w-full" aria-label="Painting duration comparison bars">
              {/* Zero-aligned vertical grid */}
              {scaleTicks.map((t) => {
                const x = barLeft + (t / maxMins) * barMaxW;
                return (
                  <g key={t}>
                    <line
                      x1={x}
                      y1={18}
                      x2={x}
                      y2={148}
                      stroke={t === 0 ? '#334155' : '#e2e8f0'}
                      strokeWidth={t === 0 ? 2 : 1}
                    />
                    <text
                      x={x}
                      y={166}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight={t === 0 ? '700' : '600'}
                      fill="#64748b"
                    >
                      {barUnit === 'hm'
                        ? t === 0
                          ? '0'
                          : fmtDurHM(t).replace(' min', 'm').replace(' h', 'h')
                        : `${t}m`}
                    </text>
                  </g>
                );
              })}

              {/* Interactive bars */}
              {orderedPaintings.map((item, idx) => {
                const y = 26 + idx * 42;
                const w = (item.mins / maxMins) * barMaxW;
                const isSelected = selectedBar === item.id;
                const valLabel = barUnit === 'hm' ? item.label : `${item.mins} min`;
                return (
                  <g
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${item.name} ${valLabel}`}
                    className="cursor-pointer outline-none"
                    onClick={() => handleBarClick(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleBarClick(item.id);
                      }
                    }}
                  >
                    <rect
                      x={12}
                      y={y - 5}
                      width={576}
                      height={36}
                      rx={10}
                      fill={isSelected ? '#f0fdfa' : 'transparent'}
                      stroke={isSelected ? '#0d9488' : 'transparent'}
                      strokeWidth="2"
                    />
                    <text
                      x={barLeft - 12}
                      y={y + 18}
                      textAnchor="end"
                      fontSize="13"
                      fontWeight="700"
                      fill="#1e293b"
                    >
                      {item.name}
                    </text>
                    <rect
                      x={barLeft}
                      y={y}
                      width={w}
                      height={26}
                      rx={6}
                      fill={item.color}
                      opacity={isSelected ? 1 : 0.9}
                    />
                    <text
                      x={barLeft + w + 9}
                      y={y + 17.5}
                      fontSize="12"
                      fontWeight="700"
                      fill="#0f172a"
                    >
                      {valLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </Scene>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={barUnit === 'hm'} onClick={() => setBarUnit('hm')}>
              h &amp; min
            </Pill>
            <Pill active={barUnit === 'min'} onClick={() => setBarUnit('min')}>
              Total min
            </Pill>
            <Pill
              onClick={() => {
                setBarOrder(INITIAL_ORDER);
                setSelectedBar(null);
                setBarTip(null);
              }}
            >
              <span className="inline-flex items-center gap-1">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </span>
            </Pill>
          </div>

          {barTip && <CoachTip tone={barTip.tone}>{barTip.text}</CoachTip>}
        </>
      )}
    </LabShell>
  );
}
