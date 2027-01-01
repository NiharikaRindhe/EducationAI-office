import { useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch15Art';
import { DAY_ACTIVITIES, MINUTES_PER_DAY, formatMinutes } from './ch15Configs';

const MODES = [
  { id: 'link', label: 'Pictures ↔ Bars' },
  { id: 'compare', label: 'Raman vs Sheela' },
  { id: 'myday', label: 'My 24-h Day' },
];

const DEFAULT_RAMAN = Object.fromEntries(DAY_ACTIVITIES.map((a) => [a.id, a.ramanH]));
const DEFAULT_MY_MINS = {
  sleep: 480,
  school: 360,
  study: 180,
  eatplay: 240,
  other: 180,
};

const MAX_BAR_H = 12;
const MAX_BAR_MINS = MAX_BAR_H * 60;

export default function S03PicturesBarsDaySim() {
  const [mode, setMode] = useState('link');

  // Mode 1: Pictures ↔ Bars state (hours, integer 0..12)
  const [hoursMap, setHoursMap] = useState(() => ({ ...DEFAULT_RAMAN }));
  const [selectedActId, setSelectedActId] = useState('study');
  const [hoveredActId, setHoveredActId] = useState(null);

  // Mode 2: Raman vs Sheela filter state
  const [compareFilter, setCompareFilter] = useState('all');

  // Mode 3: My 24-h Day state (integer minutes)
  const [minsMap, setMinsMap] = useState(() => ({ ...DEFAULT_MY_MINS }));
  const [myActId, setMyActId] = useState('study');

  // Triggered feedback slot (null when idle)
  const [tip, setTip] = useState(null);

  const totalHours = DAY_ACTIVITIES.reduce((sum, a) => sum + hoursMap[a.id], 0);
  const totalMins = DAY_ACTIVITIES.reduce((sum, a) => sum + minsMap[a.id], 0);
  const remainingMins = MINUTES_PER_DAY - totalMins;

  function switchMode(nextMode) {
    setMode(nextMode);
    setHoveredActId(null);
    setTip(null);
  }

  function focusLinkActivity(id) {
    setSelectedActId(id);
    const act = DAY_ACTIVITIES.find((a) => a.id === id);
    const val = hoursMap[id];
    const sqWord = val === 1 ? 'square' : 'squares';
    if (totalHours !== 24) {
      const diff = 24 - totalHours;
      setTip({
        tone: 'oops',
        title: diff > 0 ? 'Short of 24 h' : 'Over 24 h',
        text: `${act.short}: ${val} ${sqWord} = ${val} h bar. Total is ${totalHours} h (${Math.abs(diff)} h ${diff > 0 ? 'short' : 'over'}).`,
      });
    } else {
      setTip({
        tone: 'aha',
        title: 'Linked',
        text: `${act.short}: ${val} ${sqWord} = ${val} h bar (same data!).`,
      });
    }
  }

  function adjustHours(delta) {
    const act = DAY_ACTIVITIES.find((a) => a.id === selectedActId);
    const curr = hoursMap[selectedActId];
    const next = Math.max(0, Math.min(MAX_BAR_H, curr + delta));
    if (next === curr) {
      setTip({
        tone: 'oops',
        title: 'Limit',
        text: `${act.short} stays within 0–${MAX_BAR_H} h on this chart.`,
      });
      return;
    }
    const nextMap = { ...hoursMap, [selectedActId]: next };
    const nextTotal = DAY_ACTIVITIES.reduce((sum, a) => sum + nextMap[a.id], 0);
    setHoursMap(nextMap);
    const sqWord = next === 1 ? 'square' : 'squares';
    if (nextTotal !== 24) {
      const diff = 24 - nextTotal;
      setTip({
        tone: 'oops',
        title: diff > 0 ? 'Total ≠ 24 h' : 'Over 24 h',
        text: `Total: ${nextTotal} h (${Math.abs(diff)} h ${diff > 0 ? 'below' : 'above'} 24 h). ${act.short}: ${next} ${sqWord} = ${next} h.`,
      });
    } else {
      setTip({
        tone: 'aha',
        title: 'Balanced 24 h',
        text: `${act.short}: ${next} ${sqWord} = ${next} h bar (same data!).`,
      });
    }
  }

  function resetRaman() {
    setHoursMap({ ...DEFAULT_RAMAN });
    setSelectedActId('study');
    setTip({
      tone: 'info',
      title: 'Raman',
      text: 'Reset to Raman: 9 + 6 + 2 + 6 + 1 = 24 h.',
    });
  }

  function selectCompareFilter(id) {
    setCompareFilter(id);
    if (id === 'all') {
      setTip(null);
      return;
    }
    const act = DAY_ACTIVITIES.find((a) => a.id === id);
    const diff = act.sheelaH - act.ramanH;
    if (diff === 0) {
      setTip({
        tone: 'info',
        title: act.short,
        text: `${act.label}: Raman ${act.ramanH} h = Sheela ${act.sheelaH} h. Both days sum to 24 h.`,
      });
    } else {
      const higher = diff > 0 ? 'Sheela' : 'Raman';
      const lower = diff > 0 ? 'Raman' : 'Sheela';
      const hiVal = Math.max(act.sheelaH, act.ramanH);
      const loVal = Math.min(act.sheelaH, act.ramanH);
      setTip({
        tone: 'aha',
        title: act.short,
        text: `${act.label}: ${higher} ${hiVal} h − ${lower} ${loVal} h = ${Math.abs(diff)} h more. Both days sum to 24 h.`,
      });
    }
  }

  function adjustMins(delta) {
    const act = DAY_ACTIVITIES.find((a) => a.id === myActId);
    const curr = minsMap[myActId];
    const next = curr + delta;

    if (next < 0) {
      setTip({
        tone: 'oops',
        title: 'Min 0 min',
        text: `${act.short} cannot go below 0 min.`,
      });
      return;
    }
    if (next > MAX_BAR_MINS) {
      setTip({
        tone: 'oops',
        title: 'Max 12 h',
        text: `${act.short} cannot exceed 12 h (720 min) on this chart scale.`,
      });
      return;
    }
    if (totalMins + delta > MINUTES_PER_DAY) {
      setTip({
        tone: 'oops',
        title: 'Day Full',
        text: 'Cannot exceed 24 h (1,440 min). Reduce another activity first.',
      });
      return;
    }

    const nextMap = { ...minsMap, [myActId]: next };
    const nextTotal = DAY_ACTIVITIES.reduce((sum, a) => sum + nextMap[a.id], 0);
    const nextRem = MINUTES_PER_DAY - nextTotal;
    setMinsMap(nextMap);
    setTip({
      tone: nextRem === 0 ? 'aha' : 'info',
      title: act.short,
      text: `${act.short}: ${formatMinutes(next)} (${next} min) · Remaining: ${nextRem} min.`,
    });
  }

  function resetMyDay() {
    setMinsMap({ ...DEFAULT_MY_MINS });
    setMyActId('study');
    setTip({
      tone: 'info',
      title: 'Default',
      text: 'Default 24-h plan restored: 1,440 min total (0 min remaining).',
    });
  }

  const activeLinkId = hoveredActId ?? selectedActId;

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
        {mode === 'link' && (
          <svg
            viewBox="0 0 760 320"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Linked picture table and zero-baseline bar graph for daily hours"
          >
            {/* Header strip */}
            <rect x="0" y="0" width="760" height="40" fill="#f8fafc" />
            <line x1="0" y1="40" x2="760" y2="40" stroke="#e2e8f0" strokeWidth="1" />
            <text
              x="188"
              y="25"
              textAnchor="middle"
              className="fill-slate-800 text-[13px] font-bold"
            >
              Picture Table (1 square = 1 h)
            </text>
            <text
              x="570"
              y="25"
              textAnchor="middle"
              className="fill-slate-800 text-[13px] font-bold"
            >
              Bar Graph (0–12 h, equal ticks)
            </text>

            {/* Center divider */}
            <line
              x1="378"
              y1="14"
              x2="378"
              y2="306"
              stroke="#e2e8f0"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* LEFT HALF: Horizontal Picture Table */}
            {DAY_ACTIVITIES.map((act, idx) => {
              const val = hoursMap[act.id];
              const isActive = activeLinkId === act.id;
              const rowY = 56 + idx * 44;
              const rowCenterY = rowY + 18;
              const sqSize = 16;
              const sqGap = 3;

              return (
                <g
                  key={act.id}
                  onMouseEnter={() => setHoveredActId(act.id)}
                  onMouseLeave={() => setHoveredActId(null)}
                  onClick={() => focusLinkActivity(act.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x="12"
                    y={rowY}
                    width="354"
                    height="36"
                    rx="8"
                    fill={isActive ? act.tint : '#ffffff'}
                    stroke={isActive ? act.color : '#f1f5f9'}
                    strokeWidth={isActive ? 2 : 1}
                  />
                  <text
                    x="66"
                    y={rowCenterY + 4}
                    textAnchor="end"
                    className={`text-[12px] ${
                      isActive ? 'fill-slate-900 font-bold' : 'fill-slate-600 font-semibold'
                    }`}
                  >
                    {act.short}
                  </text>
                  {val === 0 ? (
                    <text
                      x="78"
                      y={rowCenterY + 4}
                      className="fill-slate-400 text-[11px] font-medium"
                    >
                      0 squares
                    </text>
                  ) : (
                    Array.from({ length: val }).map((_, sqIdx) => (
                      <rect
                        key={sqIdx}
                        x={76 + sqIdx * (sqSize + sqGap)}
                        y={rowY + 10}
                        width={sqSize}
                        height={sqSize}
                        rx="3.5"
                        fill={act.color}
                        fillOpacity={isActive ? 1 : 0.78}
                        stroke="#ffffff"
                        strokeWidth="0.75"
                      />
                    ))
                  )}
                  <text
                    x="358"
                    y={rowCenterY + 4}
                    textAnchor="end"
                    className={`font-mono text-[11px] font-bold ${
                      isActive ? 'fill-slate-900' : 'fill-slate-500'
                    }`}
                  >
                    {val} h
                  </text>
                </g>
              );
            })}

            {/* Left legend & live total chip */}
            <rect x="20" y="284" width="14" height="14" rx="3" fill="#64748b" />
            <text x="40" y="295" className="fill-slate-600 text-[11px] font-semibold">
              = 1 h
            </text>
            <rect
              x="252"
              y="280"
              width="112"
              height="24"
              rx="12"
              fill={totalHours === 24 ? '#d1fae5' : '#fef3c7'}
              stroke={totalHours === 24 ? '#34d399' : '#f59e0b'}
              strokeWidth="1"
            />
            <text
              x="308"
              y="296"
              textAnchor="middle"
              className={`font-mono text-[11px] font-bold ${
                totalHours === 24 ? 'fill-emerald-900' : 'fill-amber-900'
              }`}
            >
              Total: {totalHours} h
            </text>

            {/* RIGHT HALF: Zero-baseline Vertical Bar Graph (0..12 h) */}
            {(() => {
              const plotX = 434;
              const plotW = 302;
              const plotTop = 60;
              const plotBottom = 264;
              const plotH = plotBottom - plotTop; // 204 => 17 px per hour
              const ticks = [0, 2, 4, 6, 8, 10, 12];
              const slotW = plotW / DAY_ACTIVITIES.length;
              const barW = 36;

              return (
                <g>
                  {/* Gridlines & Y ticks */}
                  {ticks.map((t) => {
                    const y = plotBottom - (t / MAX_BAR_H) * plotH;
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
                          x={plotX - 8}
                          y={y + 4}
                          textAnchor="end"
                          className={`font-mono text-[10.5px] ${
                            t === 0 ? 'fill-slate-800 font-bold' : 'fill-slate-500 font-medium'
                          }`}
                        >
                          {t} h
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

                  {/* Bars */}
                  {DAY_ACTIVITIES.map((act, idx) => {
                    const val = hoursMap[act.id];
                    const isActive = activeLinkId === act.id;
                    const cx = plotX + slotW * idx + slotW / 2;
                    const bx = cx - barW / 2;
                    const bh = (val / MAX_BAR_H) * plotH;
                    const by = plotBottom - bh;

                    return (
                      <g
                        key={act.id}
                        onMouseEnter={() => setHoveredActId(act.id)}
                        onMouseLeave={() => setHoveredActId(null)}
                        onClick={() => focusLinkActivity(act.id)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={plotX + slotW * idx + 4}
                          y={plotTop - 4}
                          width={slotW - 8}
                          height={plotH + 34}
                          rx="8"
                          fill={isActive ? act.tint : 'transparent'}
                          fillOpacity={isActive ? 0.55 : 0}
                        />
                        {val > 0 && (
                          <rect
                            x={bx}
                            y={by}
                            width={barW}
                            height={bh}
                            rx="4"
                            fill={act.color}
                            fillOpacity={isActive ? 1 : 0.78}
                            stroke={isActive ? '#0f172a' : 'none'}
                            strokeWidth={isActive ? 2 : 0}
                          />
                        )}
                        <text
                          x={cx}
                          y={by - 6}
                          textAnchor="middle"
                          className={`font-mono text-[11px] font-bold ${
                            isActive ? 'fill-slate-900' : 'fill-slate-600'
                          }`}
                        >
                          {val} h
                        </text>
                        <text
                          x={cx}
                          y={plotBottom + 18}
                          textAnchor="middle"
                          className={`text-[11px] ${
                            isActive ? 'fill-slate-900 font-bold' : 'fill-slate-600 font-semibold'
                          }`}
                        >
                          {act.short}
                        </text>
                      </g>
                    );
                  })}

                  <text
                    x={plotX + plotW / 2}
                    y="302"
                    textAnchor="middle"
                    className="fill-slate-400 text-[10.5px] font-semibold"
                  >
                    Hover or click any row / bar to link both views
                  </text>
                </g>
              );
            })()}
          </svg>
        )}

        {mode === 'compare' && (
          <svg
            viewBox="0 0 760 300"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Grouped bar graph comparing Raman and Sheela 24-hour days"
          >
            <defs>
              <pattern
                id="sheelaHatch"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="8" height="8" fill="#f59e0b" />
                <line x1="0" y1="0" x2="0" y2="8" stroke="#b45309" strokeWidth="2.4" strokeOpacity="0.42" />
              </pattern>
            </defs>

            {/* Header strip */}
            <rect x="0" y="0" width="760" height="42" fill="#f8fafc" />
            <line x1="0" y1="42" x2="760" y2="42" stroke="#e2e8f0" strokeWidth="1" />
            <text x="26" y="26" className="fill-slate-800 text-[13px] font-bold">
              Raman vs Sheela (0–10 h, equal ticks)
            </text>

            {/* Legend badges */}
            <g transform="translate(466, 10)">
              <rect x="0" y="0" width="128" height="22" rx="11" fill="#ccfbf1" stroke="#5eead4" />
              <rect x="8" y="4" width="14" height="14" rx="3" fill="#0f766e" />
              <text x="15" y="14.5" textAnchor="middle" className="fill-white text-[9px] font-bold">
                R
              </text>
              <text x="28" y="15" className="fill-teal-950 text-[11px] font-bold">
                Raman (24 h)
              </text>
            </g>
            <g transform="translate(604, 10)">
              <rect x="0" y="0" width="132" height="22" rx="11" fill="#fef3c7" stroke="#fcd34d" />
              <rect x="8" y="4" width="14" height="14" rx="3" fill="url(#sheelaHatch)" stroke="#b45309" strokeWidth="0.6" />
              <text x="15" y="14.5" textAnchor="middle" className="fill-amber-950 text-[9px] font-bold">
                S
              </text>
              <text x="28" y="15" className="fill-amber-950 text-[11px] font-bold">
                Sheela (24 h)
              </text>
            </g>

            {(() => {
              const plotX = 68;
              const plotW = 656;
              const plotTop = 64;
              const plotBottom = 256;
              const plotH = plotBottom - plotTop; // 192
              const maxH = 10;
              const ticks = [0, 2, 4, 6, 8, 10];
              const slotW = plotW / DAY_ACTIVITIES.length;
              const barW = 36;
              const gap = 8;

              return (
                <g>
                  {ticks.map((t) => {
                    const y = plotBottom - (t / maxH) * plotH;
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
                          className={`font-mono text-[11px] ${
                            t === 0 ? 'fill-slate-800 font-bold' : 'fill-slate-500 font-medium'
                          }`}
                        >
                          {t} h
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

                  {DAY_ACTIVITIES.map((act, idx) => {
                    const isAll = compareFilter === 'all';
                    const isSelected = compareFilter === act.id;
                    const dimmed = !isAll && !isSelected;
                    const cx = plotX + slotW * idx + slotW / 2;
                    const rH = (act.ramanH / maxH) * plotH;
                    const sH = (act.sheelaH / maxH) * plotH;
                    const rX = cx - gap / 2 - barW;
                    const sX = cx + gap / 2;
                    const rY = plotBottom - rH;
                    const sY = plotBottom - sH;
                    const diff = Math.abs(act.sheelaH - act.ramanH);

                    return (
                      <g
                        key={act.id}
                        onClick={() => selectCompareFilter(isSelected ? 'all' : act.id)}
                        className="cursor-pointer"
                        opacity={dimmed ? 0.25 : 1}
                      >
                        {isSelected && (
                          <rect
                            x={plotX + slotW * idx + 10}
                            y={plotTop - 10}
                            width={slotW - 20}
                            height={plotH + 40}
                            rx="12"
                            fill="#f0fdfa"
                            stroke="#0f766e"
                            strokeWidth="1.5"
                            strokeDasharray="4 3"
                          />
                        )}

                        {/* Raman bar */}
                        <rect
                          x={rX}
                          y={rY}
                          width={barW}
                          height={rH}
                          rx="4"
                          fill="#0f766e"
                        />
                        <text
                          x={rX + barW / 2}
                          y={rY - 6}
                          textAnchor="middle"
                          className="font-mono text-[11px] font-bold fill-teal-900"
                        >
                          {act.ramanH} h
                        </text>
                        {rH >= 20 && (
                          <text
                            x={rX + barW / 2}
                            y={plotBottom - 7}
                            textAnchor="middle"
                            className="fill-white text-[10px] font-bold"
                          >
                            R
                          </text>
                        )}

                        {/* Sheela bar */}
                        <rect
                          x={sX}
                          y={sY}
                          width={barW}
                          height={sH}
                          rx="4"
                          fill="url(#sheelaHatch)"
                          stroke="#b45309"
                          strokeWidth="1"
                        />
                        <text
                          x={sX + barW / 2}
                          y={sY - 6}
                          textAnchor="middle"
                          className="font-mono text-[11px] font-bold fill-amber-900"
                        >
                          {act.sheelaH} h
                        </text>
                        {sH >= 20 && (
                          <text
                            x={sX + barW / 2}
                            y={plotBottom - 7}
                            textAnchor="middle"
                            className="fill-amber-950 text-[10px] font-bold"
                          >
                            S
                          </text>
                        )}

                        {/* Difference badge when selected */}
                        {isSelected && (
                          <g>
                            <rect
                              x={cx - 32}
                              y={Math.min(rY, sY) - 36}
                              width="64"
                              height="19"
                              rx="9.5"
                              fill="#0f172a"
                            />
                            <text
                              x={cx}
                              y={Math.min(rY, sY) - 23}
                              textAnchor="middle"
                              className="fill-white font-mono text-[10.5px] font-bold"
                            >
                              Δ = {diff} h
                            </text>
                          </g>
                        )}

                        {/* X-axis label */}
                        <text
                          x={cx}
                          y={plotBottom + 20}
                          textAnchor="middle"
                          className={`text-[12px] ${
                            isSelected ? 'fill-slate-900 font-bold' : 'fill-slate-700 font-semibold'
                          }`}
                        >
                          {act.short}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })()}
          </svg>
        )}

        {mode === 'myday' && (
          <svg
            viewBox="0 0 760 320"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="My 24-hour day bar chart with half-hour dashed guides"
          >
            {/* Header strip with remaining meter */}
            <rect x="0" y="0" width="760" height="46" fill="#f8fafc" />
            <line x1="0" y1="46" x2="760" y2="46" stroke="#e2e8f0" strokeWidth="1" />
            <text x="26" y="28" className="fill-slate-800 text-[13px] font-bold">
              My 24-h Day (½-h dashed guides)
            </text>

            {/* Remaining meter bar */}
            <g transform="translate(382, 11)">
              <rect x="0" y="6" width="190" height="12" rx="6" fill="#e2e8f0" />
              <rect
                x="0"
                y="6"
                width={Math.max(0, Math.min(190, (totalMins / MINUTES_PER_DAY) * 190))}
                height="12"
                rx="6"
                fill={remainingMins === 0 ? '#059669' : '#0284c7'}
              />
              <rect
                x="202"
                y="0"
                width="154"
                height="24"
                rx="12"
                fill={remainingMins === 0 ? '#d1fae5' : '#e0f2fe'}
                stroke={remainingMins === 0 ? '#34d399' : '#7dd3fc'}
              />
              <text
                x="279"
                y="16"
                textAnchor="middle"
                className={`font-mono text-[11px] font-bold ${
                  remainingMins === 0 ? 'fill-emerald-900' : 'fill-sky-900'
                }`}
              >
                Remaining: {remainingMins} min
              </text>
            </g>

            {(() => {
              const plotX = 68;
              const plotW = 656;
              const plotTop = 68;
              const plotBottom = 270;
              const plotH = plotBottom - plotTop; // 202
              const slotW = plotW / DAY_ACTIVITIES.length;
              const barW = 58;
              const halfHourSteps = Array.from({ length: MAX_BAR_H * 2 + 1 }, (_, i) => i * 0.5);

              return (
                <g>
                  {/* Solid 2-h, faint 1-h, and dashed ½-h guides */}
                  {halfHourSteps.map((hr) => {
                    const y = plotBottom - (hr / MAX_BAR_H) * plotH;
                    const isZero = hr === 0;
                    const isEven = hr % 2 === 0;
                    const isHalf = hr % 1 !== 0;

                    return (
                      <g key={hr}>
                        <line
                          x1={plotX}
                          y1={y}
                          x2={plotX + plotW}
                          y2={y}
                          stroke={isZero ? '#334155' : isEven ? '#cbd5e1' : isHalf ? '#cbd5e1' : '#e2e8f0'}
                          strokeWidth={isZero ? 2 : isEven ? 1 : 0.75}
                          strokeDasharray={isHalf ? '3 4' : undefined}
                        />
                        {isEven && (
                          <text
                            x={plotX - 10}
                            y={y + 4}
                            textAnchor="end"
                            className={`font-mono text-[11px] ${
                              isZero ? 'fill-slate-800 font-bold' : 'fill-slate-500 font-medium'
                            }`}
                          >
                            {hr} h
                          </text>
                        )}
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

                  {/* Activity bars with ½-hour block lines */}
                  {DAY_ACTIVITIES.map((act, idx) => {
                    const mins = minsMap[act.id];
                    const hrs = mins / 60;
                    const isSelected = myActId === act.id;
                    const cx = plotX + slotW * idx + slotW / 2;
                    const bx = cx - barW / 2;
                    const bh = (hrs / MAX_BAR_H) * plotH;
                    const by = plotBottom - bh;
                    const blockCount = Math.floor(mins / 30);

                    return (
                      <g
                        key={act.id}
                        onClick={() => setMyActId(act.id)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={plotX + slotW * idx + 12}
                          y={plotTop - 6}
                          width={slotW - 24}
                          height={plotH + 38}
                          rx="10"
                          fill={isSelected ? act.tint : 'transparent'}
                          fillOpacity={isSelected ? 0.5 : 0}
                        />
                        {mins > 0 && (
                          <g>
                            <rect
                              x={bx}
                              y={by}
                              width={barW}
                              height={bh}
                              rx="4"
                              fill={act.color}
                              fillOpacity={isSelected ? 1 : 0.8}
                              stroke={isSelected ? '#0f172a' : 'none'}
                              strokeWidth={isSelected ? 2 : 0}
                            />
                            {/* Subtle 30-min block dividers so ½ h visibly reads as a half-height step */}
                            {Array.from({ length: Math.max(0, blockCount - 1) }).map((_, bi) => {
                              const lineHr = (bi + 1) * 0.5;
                              const ly = plotBottom - (lineHr / MAX_BAR_H) * plotH;
                              const isWholeHr = lineHr % 1 === 0;
                              return (
                                <line
                                  key={bi}
                                  x1={bx + 2}
                                  y1={ly}
                                  x2={bx + barW - 2}
                                  y2={ly}
                                  stroke="#ffffff"
                                  strokeOpacity={isWholeHr ? 0.65 : 0.35}
                                  strokeWidth={isWholeHr ? 1.25 : 0.75}
                                  strokeDasharray={isWholeHr ? undefined : '2 3'}
                                />
                              );
                            })}
                          </g>
                        )}
                        <text
                          x={cx}
                          y={by - 7}
                          textAnchor="middle"
                          className={`font-mono text-[11.5px] font-bold ${
                            isSelected ? 'fill-slate-900' : 'fill-slate-700'
                          }`}
                        >
                          {formatMinutes(mins)}
                        </text>
                        <text
                          x={cx}
                          y={plotBottom + 20}
                          textAnchor="middle"
                          className={`text-[12px] ${
                            isSelected ? 'fill-slate-900 font-bold' : 'fill-slate-600 font-semibold'
                          }`}
                        >
                          {act.short}
                        </text>
                      </g>
                    );
                  })}

                  <text
                    x={plotX + plotW / 2}
                    y="306"
                    textAnchor="middle"
                    className="fill-slate-400 text-[10.5px] font-semibold"
                  >
                    Total: {totalMins} / {MINUTES_PER_DAY} min (24 h) · Dashed lines mark ½-hour blocks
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
      {mode === 'link' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1">
            {DAY_ACTIVITIES.map((a) => (
              <Pill
                key={a.id}
                active={selectedActId === a.id}
                onClick={() => focusLinkActivity(a.id)}
                className="px-3 py-1 text-[11.5px]"
              >
                {a.short}
              </Pill>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1">
            <button
              type="button"
              onClick={() => adjustHours(-1)}
              className="inline-flex cursor-pointer items-center gap-0.5 rounded-full border border-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Minus className="h-3 w-3" />1 h
            </button>
            <span className="min-w-[2.5rem] text-center font-mono text-xs font-bold tabular-nums text-slate-900">
              {hoursMap[selectedActId]} h
            </span>
            <button
              type="button"
              onClick={() => adjustHours(1)}
              className="inline-flex cursor-pointer items-center gap-0.5 rounded-full border border-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Plus className="h-3 w-3" />1 h
            </button>
          </div>

          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-bold tabular-nums ${
              totalHours === 24
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-amber-300 bg-amber-50 text-amber-900'
            }`}
          >
            Total: {totalHours} h
          </span>

          <button
            type="button"
            onClick={resetRaman}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3 w-3" />
            Raman Reset
          </button>
        </div>
      )}

      {mode === 'compare' && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <Pill
            active={compareFilter === 'all'}
            onClick={() => selectCompareFilter('all')}
            className="px-3 py-1 text-[11.5px]"
          >
            All
          </Pill>
          {DAY_ACTIVITIES.map((a) => (
            <Pill
              key={a.id}
              active={compareFilter === a.id}
              onClick={() => selectCompareFilter(a.id)}
              className="px-3 py-1 text-[11.5px]"
            >
              {a.short}
            </Pill>
          ))}
        </div>
      )}

      {mode === 'myday' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1">
            {DAY_ACTIVITIES.map((a) => (
              <Pill
                key={a.id}
                active={myActId === a.id}
                onClick={() => {
                  setMyActId(a.id);
                  setTip({
                    tone: 'info',
                    title: a.short,
                    text: `${a.short}: ${formatMinutes(minsMap[a.id])} (${minsMap[a.id]} min) · Remaining: ${remainingMins} min.`,
                  });
                }}
                className="px-3 py-1 text-[11.5px]"
              >
                {a.short}
              </Pill>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1">
            <button
              type="button"
              onClick={() => adjustMins(-30)}
              className="inline-flex cursor-pointer items-center gap-0.5 rounded-full border border-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              −30 min
            </button>
            <span className="min-w-[3.5rem] text-center font-mono text-xs font-bold tabular-nums text-slate-900">
              {formatMinutes(minsMap[myActId])}
            </span>
            <button
              type="button"
              onClick={() => adjustMins(30)}
              className="inline-flex cursor-pointer items-center gap-0.5 rounded-full border border-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              +30 min
            </button>
          </div>

          <button
            type="button"
            onClick={resetMyDay}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3 w-3" />
            Default
          </button>
        </div>
      )}
    </LabShell>
  );
}
