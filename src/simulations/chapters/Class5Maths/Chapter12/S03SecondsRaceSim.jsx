import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { AnalogueClock, CoachTip } from './Ch12Art';
import { fmtDurMS, pad2 } from './ch12Configs';

const MODES = [
  { id: 'race', label: '200 m Race' },
  { id: 'clock', label: '60-Tick Clock' },
  { id: 'timer', label: 'Unit & Timer' },
];

const RACE_NORMAL = [
  { id: 'A', sec: 115, color: '#0d9488' },
  { id: 'B', sec: 116, color: '#d97706' },
  { id: 'C', sec: 117, color: '#e11d48' },
];

const RACE_TIE = [
  { id: 'A', sec: 115, color: '#0d9488' },
  { id: 'B', sec: 115, color: '#d97706' },
  { id: 'C', sec: 117, color: '#e11d48' },
];

const UNIT_ITEMS = [
  {
    id: 'blink',
    label: 'Blink',
    feedback: {
      s: { tone: 'aha', title: 's', text: 'One blink takes < 1 s' },
      min: { tone: 'info', title: 'min', text: 'Only repeated blinking takes min' },
    },
  },
  {
    id: 'wash',
    label: 'Wash hands',
    feedback: {
      s: { tone: 'aha', title: 's', text: 'About 20 s works well' },
      min: { tone: 'aha', title: 'min', text: 'About 1 min works if thorough' },
    },
  },
  {
    id: 'ice',
    label: 'Melt ice',
    feedback: {
      s: { tone: 'info', title: 's', text: 'Only a tiny drop melts in s' },
      min: { tone: 'aha', title: 'min', text: 'An ice cube takes minutes' },
    },
  },
];

function fmtClockMS(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
}

function fmtRunnerTime(sec, unitMode) {
  return unitMode === 'mmss' ? fmtClockMS(sec) : `${Math.round(sec)} s`;
}

function getRank(sec, runners) {
  let better = 0;
  for (const r of runners) {
    if (r.sec < sec) better += 1;
  }
  const rank = better + 1;
  if (rank === 1) return '1st';
  if (rank === 2) return '2nd';
  return '3rd';
}

function RaceTab() {
  const [tieMode, setTieMode] = useState(false);
  const [unitMode, setUnitMode] = useState('mmss');
  const [simSec, setSimSec] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);

  const runners = tieMode ? RACE_TIE : RACE_NORMAL;
  const maxSec = Math.max(...runners.map((r) => r.sec));
  const simRef = useRef(0);
  const lastTsRef = useRef(null);

  useEffect(() => {
    if (!playing) return undefined;
    let rafId = 0;
    const speed = maxSec / 3.4; // Demo speed: ~3.4 s real time for full race

    function tick(ts) {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;
      const next = Math.min(maxSec, simRef.current + dt * speed);
      simRef.current = next;
      setSimSec(next);
      if (next >= maxSec) {
        setPlaying(false);
        setFinished(true);
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, maxSec]);

  function handlePlayPause() {
    if (playing) {
      setPlaying(false);
      lastTsRef.current = null;
      return;
    }
    if (finished || simRef.current >= maxSec) {
      simRef.current = 0;
      setSimSec(0);
      setFinished(false);
    }
    lastTsRef.current = null;
    setPlaying(true);
  }

  function handleReplay() {
    simRef.current = 0;
    lastTsRef.current = null;
    setSimSec(0);
    setFinished(false);
    setPlaying(true);
  }

  function handleToggleTie() {
    simRef.current = 0;
    lastTsRef.current = null;
    setTieMode((v) => !v);
    setSimSec(0);
    setFinished(false);
    setPlaying(false);
  }

  const x0 = 64;
  const x1 = 446;
  const trackW = x1 - x0;
  const laneYs = [58, 102, 146];

  // Finish zoom spans 114 s .. 118 s
  const z0 = 114;
  const z1 = 118;
  const zx0 = 64;
  const zx1 = 446;
  const zW = zx1 - zx0;

  return (
    <div className="flex flex-col gap-2.5">
      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 540 264" className="h-auto w-full" aria-label="200 metre race track">
          {/* Header badges */}
          <text x="20" y="24" fontSize="12" fontWeight="700" fill="#0f172a">
            200 m Track
          </text>
          <text x="116" y="24" fontSize="12" fontWeight="700" fill="#0f766e" fontFamily="monospace">
            {fmtRunnerTime(simSec, unitMode)}
          </text>
          <rect x="444" y="10" width="76" height="19" rx="9.5" fill="#e2e8f0" />
          <text x="482" y="23" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
            Demo speed
          </text>

          {/* Distance gridlines */}
          {[0, 50, 100, 150, 200].map((m) => {
            const x = x0 + (m / 200) * trackW;
            return (
              <g key={m}>
                <line
                  x1={x}
                  y1={36}
                  x2={x}
                  y2={166}
                  stroke={m === 200 ? '#0f172a' : '#cbd5e1'}
                  strokeWidth={m === 200 ? 2.5 : 1}
                  strokeDasharray={m === 0 || m === 200 ? undefined : '4 3'}
                />
                <text x={x} y={179} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#64748b">
                  {m} m
                </text>
              </g>
            );
          })}

          {/* Checkered finish line */}
          {Array.from({ length: 13 }, (_, i) => (
            <rect
              key={i}
              x={x1}
              y={36 + i * 10}
              width="6"
              height="10"
              fill={i % 2 === 0 ? '#0f172a' : '#f8fafc'}
            />
          ))}

          {/* Lanes & Runners */}
          {runners.map((r, idx) => {
            const y = laneYs[idx];
            const progress = Math.min(1, simSec / r.sec);
            const cx = x0 + progress * trackW;
            const done = simSec >= r.sec;
            const rank = getRank(r.sec, runners);
            return (
              <g key={r.id}>
                <rect x={x0} y={y - 16} width={trackW} height="32" rx="6" fill={idx % 2 === 0 ? '#f1f5f9' : '#e2e8f0'} opacity="0.65" />
                <line x1={x0} y1={y} x2={cx} y2={y} stroke={r.color} strokeWidth="5" strokeLinecap="round" opacity="0.3" />
                <text x="34" y={y + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill={r.color}>
                  {r.id}
                </text>
                <circle cx={cx} cy={y} r="10.5" fill={r.color} stroke="#ffffff" strokeWidth="2.5" />
                <text x={cx} y={y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">
                  {r.id}
                </text>
                {/* Right-hand time & rank badge */}
                <text x="462" y={y - 1} fontSize="11" fontWeight="700" fill="#0f172a" fontFamily="monospace">
                  {fmtRunnerTime(r.sec, unitMode)}
                </text>
                <text x="462" y={y + 12} fontSize="9.5" fontWeight="700" fill={done ? r.color : '#94a3b8'}>
                  {done ? rank : '—'}
                </text>
              </g>
            );
          })}

          {/* Finish Zoom Strip */}
          <rect x="20" y="192" width="500" height="62" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <text x="32" y="208" fontSize="9.5" fontWeight="700" fill="#475569">
            FINISH ZOOM (114–118 s)
          </text>
          <line x1={zx0} y1={232} x2={zx1} y2={232} stroke="#94a3b8" strokeWidth="2" />
          {[114, 115, 116, 117, 118].map((t) => {
            const tx = zx0 + ((t - z0) / (z1 - z0)) * zW;
            return (
              <g key={t}>
                <line x1={tx} y1={226} x2={tx} y2={238} stroke="#64748b" strokeWidth="1.5" />
                <text x={tx} y={248} textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569" fontFamily="monospace">
                  {unitMode === 'mmss' ? fmtClockMS(t) : `${t}s`}
                </text>
              </g>
            );
          })}

          {/* Gap bracket lines */}
          {tieMode ? (
            <g>
              <line
                x1={zx0 + ((115 - z0) / (z1 - z0)) * zW}
                y1={214}
                x2={zx0 + ((117 - z0) / (z1 - z0)) * zW}
                y2={214}
                stroke="#0f766e"
                strokeWidth="1.5"
              />
              <text
                x={zx0 + ((116 - z0) / (z1 - z0)) * zW}
                y={210}
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#0f766e"
              >
                +2 s
              </text>
            </g>
          ) : (
            <g>
              <line
                x1={zx0 + ((115 - z0) / (z1 - z0)) * zW}
                y1={214}
                x2={zx0 + ((116 - z0) / (z1 - z0)) * zW}
                y2={214}
                stroke="#d97706"
                strokeWidth="1.5"
              />
              <text
                x={zx0 + ((115.5 - z0) / (z1 - z0)) * zW}
                y={210}
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#b45309"
              >
                1 s
              </text>
              <line
                x1={zx0 + ((115 - z0) / (z1 - z0)) * zW}
                y1={203}
                x2={zx0 + ((117 - z0) / (z1 - z0)) * zW}
                y2={203}
                stroke="#e11d48"
                strokeWidth="1.5"
              />
              <text
                x={zx0 + ((116 - z0) / (z1 - z0)) * zW}
                y={199.5}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fill="#be123c"
              >
                2 s
              </text>
            </g>
          )}

          {/* Runner dots on zoom strip */}
          {runners.map((r, idx) => {
            const tx = zx0 + ((r.sec - z0) / (z1 - z0)) * zW;
            const offsetY = tieMode && r.id === 'B' ? 221 : tieMode && r.id === 'A' ? 233 : 227;
            const visible = finished || simSec >= r.sec;
            return (
              <g key={r.id} opacity={visible ? 1 : 0.25}>
                <circle cx={tx} cy={offsetY} r={idx === 0 ? 5.5 : 5} fill={r.color} stroke="#fff" strokeWidth="1.5" />
                <text x={tx} y={offsetY + 2.8} textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#fff">
                  {r.id}
                </text>
              </g>
            );
          })}
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handlePlayPause}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-4 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Pause' : 'Play'}
        </button>
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Replay
        </button>
        <Pill active={unitMode === 'sec'} onClick={() => setUnitMode((m) => (m === 'mmss' ? 'sec' : 'mmss'))}>
          {unitMode === 'mmss' ? 'MM:SS ↔ Seconds' : 'Seconds ↔ MM:SS'}
        </Pill>
        <Pill active={tieMode} onClick={handleToggleTie}>
          Tie Test
        </Pill>
      </div>

      {finished && (
        <CoachTip tone="aha" title={tieMode ? 'Tie' : 'Finish'}>
          {tieMode
            ? 'A & B tie 1st (01:55) · C is 3rd (+2 s)'
            : 'A beats B by 1 s · A beats C by 2 s'}
        </CoachTip>
      )}
    </div>
  );
}

function TickClockTab() {
  const [totalSec, setTotalSec] = useState(0);
  const [playing, setPlaying] = useState(false);
  const secRef = useRef(0);
  const lastTsRef = useRef(null);
  const targetRef = useRef(60);

  useEffect(() => {
    if (!playing) return undefined;
    let rafId = 0;
    const ticksPerSec = 24; // Fast demo speed: 60 ticks in ~2.5 s

    function tick(ts) {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;
      const next = Math.min(targetRef.current, secRef.current + dt * ticksPerSec);
      secRef.current = next;
      setTotalSec(Math.floor(next));
      if (next >= targetRef.current) {
        setPlaying(false);
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  function stepBy(delta) {
    setPlaying(false);
    lastTsRef.current = null;
    const next = Math.min(180, secRef.current + delta);
    secRef.current = next;
    setTotalSec(Math.floor(next));
  }

  function handlePlay60() {
    if (playing) {
      setPlaying(false);
      lastTsRef.current = null;
      return;
    }
    const base = Math.floor(secRef.current);
    targetRef.current = Math.min(180, base + 60);
    if (base >= 180) {
      secRef.current = 0;
      setTotalSec(0);
      targetRef.current = 60;
    }
    lastTsRef.current = null;
    setPlaying(true);
  }

  function handleReset() {
    setPlaying(false);
    lastTsRef.current = null;
    secRef.current = 0;
    setTotalSec(0);
  }

  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const arcSweep = totalSec > 0 && secs === 0 ? 360 : secs * 6;
  const tip =
    totalSec === 60
      ? { tone: 'aha', title: '1 min', text: '60 ticks = 1 min 0 s' }
      : totalSec === 75
      ? { tone: 'aha', title: '75 s', text: '75 s = 1 min 15 s' }
      : totalSec > 60 && secs === 0
      ? { tone: 'aha', title: 'Rollover', text: `${totalSec} s = ${fmtDurMS(totalSec)}` }
      : null;

  return (
    <div className="flex flex-col gap-2.5">
      <Scene className="flex flex-col items-center justify-center gap-4 p-4 sm:flex-row sm:gap-8">
        <div className="relative flex flex-col items-center">
          <AnalogueClock
            hours={1}
            minutes={mins}
            seconds={secs}
            showSeconds
            showSecLabels
            size={200}
            arcStartDeg={0}
            arcSweepDeg={arcSweep}
            arcColor={secs === 0 && totalSec > 0 ? '#0d9488' : '#e11d48'}
          />
          {playing && (
            <span className="mt-1 rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600">
              Demo speed
            </span>
          )}
        </div>

        <div className="flex min-w-[200px] flex-col items-center gap-2.5 sm:items-start">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-center shadow-2xs sm:text-left">
            <div className="font-mono text-2xl font-extrabold tabular-nums text-slate-900">
              01:{pad2(mins)}:{pad2(secs)}
            </div>
            <div className="mt-0.5 font-mono text-sm font-bold tabular-nums text-teal-700">
              {mins} m : {pad2(secs)} s
            </div>
          </div>

          <div className="flex w-full max-w-[220px] flex-col gap-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
              <span>Total: {totalSec} s</span>
              <span>{secs}/60 ticks</span>
            </div>
            <svg viewBox="0 0 220 14" className="h-3.5 w-full" aria-label="60 tick progress">
              <rect x="0" y="2" width="220" height="10" rx="5" fill="#e2e8f0" />
              <rect
                x="0"
                y="2"
                width={totalSec > 0 && secs === 0 ? 220 : (secs / 60) * 220}
                height="10"
                rx="5"
                fill={totalSec > 0 && secs === 0 ? '#0d9488' : '#e11d48'}
              />
            </svg>
            <div className="font-mono text-[11px] font-semibold text-slate-500">
              {totalSec === 75
                ? '75 s = 1 min 15 s'
                : totalSec >= 60
                ? `${totalSec} s = ${fmtDurMS(totalSec)}`
                : '60 ticks = 1 min'}
            </div>
          </div>
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => stepBy(1)}
          className="cursor-pointer rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Step +1 s
        </button>
        <button
          type="button"
          onClick={() => stepBy(5)}
          className="cursor-pointer rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Step +5 s
        </button>
        <button
          type="button"
          onClick={handlePlay60}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-4 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-teal-800"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Pause' : 'Play +60 s'}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {tip && (
        <CoachTip tone={tip.tone} title={tip.title}>
          {tip.text}
        </CoachTip>
      )}
    </div>
  );
}

function UnitTimerTab() {
  const [choices, setChoices] = useState({});
  const [lastTip, setLastTip] = useState(null);
  const [running, setRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);

  const accMsRef = useRef(0);
  const startPerfRef = useRef(null);

  useEffect(() => {
    if (!running) return undefined;
    let rafId = 0;

    function tick() {
      const now = performance.now();
      const total = accMsRef.current + (now - (startPerfRef.current ?? now));
      setElapsedMs(total);
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [running]);

  function handlePick(item, unit) {
    setChoices((prev) => ({ ...prev, [item.id]: unit }));
    const fb = item.feedback[unit];
    setLastTip({ tone: fb.tone, title: `${item.label} (${fb.title})`, text: fb.text });
  }

  function handleStartStop() {
    if (running) {
      const now = performance.now();
      accMsRef.current += now - (startPerfRef.current ?? now);
      startPerfRef.current = null;
      setElapsedMs(accMsRef.current);
      setRunning(false);
      return;
    }
    startPerfRef.current = performance.now();
    setRunning(true);
  }

  function handleReset() {
    setRunning(false);
    startPerfRef.current = null;
    accMsRef.current = 0;
    setElapsedMs(0);
  }

  const totalSec = Math.floor(elapsedMs / 1000);
  const dispMin = Math.floor(totalSec / 60);
  const dispSec = totalSec % 60;
  const ringSec = (elapsedMs / 1000) % 60;
  const r = 52;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - ringSec / 60);

  return (
    <div className="flex flex-col gap-2.5">
      <Scene className="grid grid-cols-1 items-center gap-4 p-4 sm:grid-cols-2">
        {/* Quick sort chips */}
        <div className="flex flex-col gap-2">
          {UNIT_ITEMS.map((item) => {
            const picked = choices[item.id];
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2"
              >
                <span className="text-xs font-bold text-slate-800">{item.label}</span>
                <div className="inline-flex items-center gap-1.5">
                  <Pill
                    active={picked === 's'}
                    onClick={() => handlePick(item, 's')}
                    className="px-3 py-1 text-[11px]"
                  >
                    s
                  </Pill>
                  <Pill
                    active={picked === 'min'}
                    onClick={() => handlePick(item, 'min')}
                    className="px-3 py-1 text-[11px]"
                  >
                    min
                  </Pill>
                </div>
              </div>
            );
          })}
        </div>

        {/* Real monotonic stopwatch */}
        <div className="flex flex-col items-center justify-center gap-1">
          <svg viewBox="0 0 140 140" className="h-36 w-36" aria-label="Stopwatch dial">
            <circle cx="70" cy="70" r={r + 8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="70" cy="70" r={r} fill="none" stroke="#e2e8f0" strokeWidth="7" />
            <circle
              cx="70"
              cy="70"
              r={r}
              fill="none"
              stroke={running ? '#0d9488' : '#64748b'}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 70 70)"
            />
            <text
              x="70"
              y="74"
              textAnchor="middle"
              fontSize="24"
              fontWeight="800"
              fill="#0f172a"
              fontFamily="monospace"
            >
              {pad2(dispMin)}:{pad2(dispSec)}
            </text>
            <text x="70" y="92" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">
              {running ? 'RUNNING' : 'STOPWATCH'}
            </text>
          </svg>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
            MM:SS · not a.m./p.m.
          </span>
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleStartStop}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-4 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-teal-800"
        >
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {running ? 'Stop' : 'Start'}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {lastTip && (
        <CoachTip tone={lastTip.tone} title={lastTip.title}>
          {lastTip.text}
        </CoachTip>
      )}
    </div>
  );
}

export default function S03SecondsRaceSim() {
  const [mode, setMode] = useState('race');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MODES.map((m) => (
          <Pill key={m.id} active={mode === m.id} onClick={() => setMode(m.id)}>
            {m.label}
          </Pill>
        ))}
      </div>

      {mode === 'race' && <RaceTab />}
      {mode === 'clock' && <TickClockTab />}
      {mode === 'timer' && <UnitTimerTab />}
    </LabShell>
  );
}
