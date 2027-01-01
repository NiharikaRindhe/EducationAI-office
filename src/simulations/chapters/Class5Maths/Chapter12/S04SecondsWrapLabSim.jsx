import { useEffect, useRef, useState } from 'react';
import { Check, Eye, EyeOff, Minus, Play, Plus } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { AnalogueClock, CoachTip } from './Ch12Art';
import { pad2, SET_HAND_CASES } from './ch12Configs';

const MODES = [
  { id: 'wrap', label: 'Read & Wrap' },
  { id: 'trap', label: 'Same-Mark Trap' },
  { id: 'set', label: 'Set End Hand' },
];

const WRAP_PRESETS = [
  { id: 'w1', label: '0 → 30 s', startSec: 0, durSec: 30, endSec: 30, wraps: 0 },
  { id: 'w2', label: '0 → 35 s', startSec: 0, durSec: 35, endSec: 35, wraps: 0 },
  { id: 'w3', label: ':45 → :00', startSec: 45, durSec: 15, endSec: 0, wraps: 1 },
  { id: 'w4', label: ':55 → :10', startSec: 55, durSec: 15, endSec: 10, wraps: 1 },
];

function ReadWrapTab() {
  const [presetId, setPresetId] = useState(WRAP_PRESETS[2].id);
  const [showArc, setShowArc] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [animSec, setAnimSec] = useState(null);
  const [doneTip, setDoneTip] = useState(null);

  const preset = WRAP_PRESETS.find((p) => p.id === presetId) || WRAP_PRESETS[0];
  const progressRef = useRef(0);
  const lastTsRef = useRef(null);

  useEffect(() => {
    if (!playing) return undefined;
    let rafId = 0;
    const speed = Math.max(8, preset.durSec / 1.8);

    function tick(ts) {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;
      const next = Math.min(preset.durSec, progressRef.current + dt * speed);
      progressRef.current = next;
      setAnimSec(next);
      if (next >= preset.durSec) {
        setPlaying(false);
        setDoneTip(
          preset.wraps > 0
            ? { title: 'Wrap', text: `Crossed 12 → +1 min · ${preset.durSec} s total` }
            : { title: 'Elapsed', text: `No wrap · ${preset.durSec} s forward` }
        );
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, preset]);

  function selectPreset(id) {
    setPlaying(false);
    lastTsRef.current = null;
    progressRef.current = 0;
    setPresetId(id);
    setAnimSec(null);
    setDoneTip(null);
  }

  function handlePlay() {
    progressRef.current = 0;
    lastTsRef.current = null;
    setAnimSec(0);
    setDoneTip(null);
    setPlaying(true);
  }

  const shownElapsed = animSec === null ? preset.durSec : animSec;
  const endAbs = preset.startSec + shownElapsed;
  const endMin = Math.floor(endAbs / 60);
  const endSec = endAbs % 60;
  const arcColor = preset.wraps > 0 ? '#e11d48' : '#0d9488';

  return (
    <div className="flex flex-col gap-2.5">
      <Scene className="flex flex-col items-center gap-3 p-4">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {WRAP_PRESETS.map((p) => (
            <Pill
              key={p.id}
              active={p.id === presetId}
              onClick={() => selectPreset(p.id)}
              className="px-3 py-1 text-[11px]"
            >
              {p.label}
            </Pill>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <AnalogueClock
            hours={1}
            minutes={0}
            seconds={preset.startSec}
            showSeconds
            showSecLabels
            size={164}
            label={`Start 01:00:${pad2(preset.startSec)}`}
          />

          <div className="flex flex-col items-center gap-1">
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-extrabold ${
                preset.wraps > 0 ? 'bg-rose-100 text-rose-800' : 'bg-teal-100 text-teal-800'
              }`}
            >
              +{preset.durSec} s
            </span>
            <svg viewBox="0 0 64 18" className="h-4.5 w-16" aria-hidden="true">
              <line
                x1="4"
                y1="9"
                x2="54"
                y2="9"
                stroke={arcColor}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <polygon points="52,4 62,9 52,14" fill={arcColor} />
            </svg>
            {preset.wraps > 0 && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                +1 min
              </span>
            )}
          </div>

          <AnalogueClock
            hours={1}
            minutes={endMin}
            seconds={endSec}
            showSeconds
            showSecLabels
            size={164}
            arcStartDeg={showArc ? preset.startSec * 6 : null}
            arcSweepDeg={showArc ? shownElapsed * 6 : 0}
            arcColor={arcColor}
            label={`End 01:${pad2(endMin)}:${pad2(Math.floor(endSec))}`}
          />
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handlePlay}
          disabled={playing}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-4 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-teal-800 disabled:opacity-60"
        >
          <Play className="h-3.5 w-3.5" />
          Play
        </button>
        <button
          type="button"
          onClick={() => setShowArc((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          {showArc ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          {showArc ? 'Arc On' : 'Arc Off'}
        </button>
      </div>

      {doneTip && (
        <CoachTip tone="aha" title={doneTip.title}>
          {doneTip.text}
        </CoachTip>
      )}
    </div>
  );
}

const TRAP_OPTIONS = [
  { turns: 0, label: '0 s (0 turns)', sec: 0 },
  { turns: 1, label: '60 s (1 turn)', sec: 60 },
  { turns: 2, label: '120 s (2 turns)', sec: 120 },
];

function SameMarkTrapTab() {
  const [turns, setTurns] = useState(null);
  const activeTurns = turns ?? 0;

  return (
    <div className="flex flex-col gap-2.5">
      <Scene className="flex flex-col items-center gap-3 p-4">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          <AnalogueClock
            hours={1}
            minutes={0}
            seconds={25}
            showSeconds
            showSecLabels
            size={164}
            label="Start 01:00:25"
          />

          <div className="flex flex-col items-center gap-1">
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-extrabold text-slate-700">
              {activeTurns} {activeTurns === 1 ? 'turn' : 'turns'}
            </span>
            <span className="font-mono text-[11px] font-bold text-teal-700">
              min +{activeTurns}
            </span>
            <span className="font-mono text-[11px] font-bold text-rose-700">
              sec :25 = :25
            </span>
          </div>

          <div className="relative inline-flex flex-col items-center">
            <AnalogueClock
              hours={1}
              minutes={activeTurns}
              seconds={25}
              showSeconds
              showSecLabels
              size={164}
              arcStartDeg={activeTurns > 0 ? 150 : null}
              arcSweepDeg={activeTurns > 0 ? 360 : 0}
              arcColor={activeTurns === 2 ? '#d97706' : '#0d9488'}
              label={`End 01:${pad2(activeTurns)}:25`}
            />
            {activeTurns === 2 && (
              <span className="absolute right-0 top-0 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
                ×2
              </span>
            )}
          </div>
        </div>

        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-600">
          Ambiguous from seconds hand alone
        </span>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {TRAP_OPTIONS.map((opt) => (
          <Pill key={opt.turns} active={turns === opt.turns} onClick={() => setTurns(opt.turns)}>
            {opt.label}
          </Pill>
        ))}
      </div>

      {turns !== null && (
        <CoachTip tone="info" title={`${turns * 60} s`}>
          Same :25 mark · minute hand moved +{turns}
        </CoachTip>
      )}
    </div>
  );
}

function SetEndHandTab() {
  const [caseIdx, setCaseIdx] = useState(0);
  const active = SET_HAND_CASES[caseIdx];
  const [offsetSec, setOffsetSec] = useState(0);
  const [tip, setTip] = useState(null);

  const userAbsSec = active.startSec + offsetSec;
  const userMin = Math.floor(Math.max(0, userAbsSec) / 60);
  const userSec = ((userAbsSec % 60) + 60) % 60;
  const wraps = active.startSec + active.durSec >= 60;

  function selectCase(idx) {
    setCaseIdx(idx);
    setOffsetSec(0);
    setTip(null);
  }

  function nudge(delta) {
    setOffsetSec((prev) => Math.max(-active.startSec, Math.min(119, prev + delta)));
    setTip(null);
  }

  function handleCheck() {
    if (userSec === active.endSec) {
      const msg = wraps
        ? `:${pad2(active.endSec)} · +1 min rollover`
        : `:${pad2(active.endSec)} · exact mark`;
      setTip({ tone: 'aha', title: 'Exact', text: msg });
    } else {
      const hint = wraps
        ? `Target :${pad2(active.endSec)} (+1 min wrap)`
        : `Target :${pad2(active.endSec)} (${active.durSec} s forward)`;
      setTip({ tone: 'oops', title: 'Try again', text: hint });
    }
  }

  return (
    <div className="flex flex-col gap-2.5">
      <Scene className="flex flex-col items-center gap-3 p-4">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {SET_HAND_CASES.map((c, idx) => (
            <Pill
              key={c.id}
              active={idx === caseIdx}
              onClick={() => selectCase(idx)}
              className="px-3 py-1 text-[11px]"
            >
              {c.label}
            </Pill>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <AnalogueClock
            hours={1}
            minutes={0}
            seconds={active.startSec}
            showSeconds
            showSecLabels
            size={164}
            label={`Start 01:00:${pad2(active.startSec)}`}
          />

          <div className="flex flex-col items-center gap-1">
            <span className="rounded-full bg-teal-100 px-2.5 py-0.5 font-mono text-xs font-extrabold text-teal-800">
              +{active.durSec} s
            </span>
            <span className="font-mono text-[10px] font-bold text-slate-500">
              moved {offsetSec >= 0 ? `+${offsetSec}` : offsetSec} s
            </span>
          </div>

          <AnalogueClock
            hours={1}
            minutes={userMin}
            seconds={userSec}
            showSeconds
            showSecLabels
            size={164}
            arcStartDeg={tip?.tone === 'aha' ? active.startSec * 6 : null}
            arcSweepDeg={tip?.tone === 'aha' ? (active.durSec === 60 ? 360 : active.durSec * 6) : 0}
            arcColor={wraps ? '#e11d48' : '#0d9488'}
            label={`End 01:${pad2(userMin)}:${pad2(userSec)}`}
          />
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-1.5 py-1">
          <button
            type="button"
            onClick={() => nudge(-5)}
            className="inline-flex cursor-pointer items-center gap-0.5 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            <Minus className="h-3 w-3" />5 s
          </button>
          <button
            type="button"
            onClick={() => nudge(-1)}
            className="inline-flex cursor-pointer items-center gap-0.5 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            <Minus className="h-3 w-3" />1 s
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            className="inline-flex cursor-pointer items-center gap-0.5 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            <Plus className="h-3 w-3" />1 s
          </button>
          <button
            type="button"
            onClick={() => nudge(5)}
            className="inline-flex cursor-pointer items-center gap-0.5 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            <Plus className="h-3 w-3" />5 s
          </button>
        </div>

        <button
          type="button"
          onClick={handleCheck}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-4 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-teal-800"
        >
          <Check className="h-3.5 w-3.5" />
          Check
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

export default function S04SecondsWrapLabSim() {
  const [mode, setMode] = useState('wrap');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MODES.map((m) => (
          <Pill key={m.id} active={mode === m.id} onClick={() => setMode(m.id)}>
            {m.label}
          </Pill>
        ))}
      </div>

      {mode === 'wrap' && <ReadWrapTab />}
      {mode === 'trap' && <SameMarkTrapTab />}
      {mode === 'set' && <SetEndHandTab />}
    </LabShell>
  );
}
