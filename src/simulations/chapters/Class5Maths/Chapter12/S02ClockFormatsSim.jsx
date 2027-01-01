import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, AnalogueClock } from './Ch12Art';
import { MATCH_PAIRS_24, fmt12, fmt24 } from './ch12Configs';

const STRIP_BANDS = [
  { label: 'Night', from: 0, to: 360, fill: '#e0e7ff', ink: '#312e81' },
  { label: 'Morning', from: 360, to: 720, fill: '#fef3c7', ink: '#92400e' },
  { label: 'Afternoon', from: 720, to: 1020, fill: '#ffedd5', ink: '#9a3412' },
  { label: 'Evening', from: 1020, to: 1200, fill: '#fce7f3', ink: '#9d174d' },
  { label: 'Night', from: 1200, to: 1440, fill: '#e0e7ff', ink: '#312e81' },
];

const LEFT_CARDS = ['m2', 'm4', 'm1', 'm6', 'm3', 'm5'].map((id) =>
  MATCH_PAIRS_24.find((p) => p.id === id)
);
const RIGHT_CARDS = ['m6', 'm3', 'm5', 'm2', 'm4', 'm1'].map((id) =>
  MATCH_PAIRS_24.find((p) => p.id === id)
);

const ROLLOVER_PRESETS = [
  { label: '11:59 a.m.', mins: 11 * 60 + 59 },
  { label: '11:59 p.m.', mins: 23 * 60 + 59 },
  { label: '23:55', mins: 23 * 60 + 55 },
];

function parse12ToMin(str) {
  const [time, meridiem] = str.split(' ');
  const [hStr, mStr] = time.split(':');
  let h = Number(hStr) % 12;
  if (meridiem === 'p.m.') h += 12;
  return h * 60 + Number(mStr);
}

function parse24ToMin(str) {
  const [hStr, mStr] = str.split(':');
  return Number(hStr) * 60 + Number(mStr);
}

export default function S02ClockFormatsSim() {
  const [mode, setMode] = useState('strip');

  // Mode 1: Day Strip
  const [dayMin, setDayMin] = useState(9 * 60);

  // Mode 2: Match Cards
  const [pick12, setPick12] = useState(null);
  const [pick24, setPick24] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [matchTip, setMatchTip] = useState(null);

  // Mode 3: Noon & Midnight
  const [rollMin, setRollMin] = useState(11 * 60 + 59);
  const [dayOffset, setDayOffset] = useState(0);
  const [rollTip, setRollTip] = useState(null);

  // Day strip geometry
  const sx1 = 24;
  const sx2 = 656;
  const sw = sx2 - sx1;
  const minToX = (m) => sx1 + (m / 1440) * sw;

  function handleStripClick(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const viewX = ((e.clientX - rect.left) / rect.width) * 680;
    const raw = Math.round((((viewX - sx1) / sw) * 1440) / 5) * 5;
    setDayMin(Math.max(0, Math.min(1439, raw)));
  }

  const dayTip =
    dayMin === 720
      ? { tone: 'aha', text: '12:00 p.m. = 12:00 · Noon' }
      : dayMin === 0
      ? { tone: 'aha', text: '12:00 a.m. = 00:00 · Midnight' }
      : null;

  function attemptPair(id12, id24) {
    const c12 = MATCH_PAIRS_24.find((p) => p.id === id12);
    const c24 = MATCH_PAIRS_24.find((p) => p.id === id24);
    if (!c12 || !c24) return;
    if (parse12ToMin(c12.t12) === parse24ToMin(c24.t24)) {
      const next = [...matchedIds, c12.id];
      setMatchedIds(next);
      setPick12(null);
      setPick24(null);
      if (next.length === MATCH_PAIRS_24.length) {
        setMatchTip({ tone: 'aha', text: '6 / 6 matched · exact day times' });
      } else {
        setMatchTip(null);
      }
    } else {
      setMatchTip({ tone: 'oops', text: `${c12.t12} ≠ ${c24.t24} · try again` });
      setPick12(null);
      setPick24(null);
    }
  }

  function tap12(id) {
    if (matchedIds.includes(id)) return;
    if (pick12 === id) {
      setPick12(null);
      return;
    }
    if (pick24 !== null) {
      attemptPair(id, pick24);
    } else {
      setPick12(id);
      setMatchTip(null);
    }
  }

  function tap24(id) {
    if (matchedIds.includes(id)) return;
    if (pick24 === id) {
      setPick24(null);
      return;
    }
    if (pick12 !== null) {
      attemptPair(pick12, id);
    } else {
      setPick24(id);
      setMatchTip(null);
    }
  }

  function resetMatch() {
    setPick12(null);
    setPick24(null);
    setMatchedIds([]);
    setMatchTip(null);
  }

  function setRollPreset(mins) {
    setRollMin(mins);
    setDayOffset(0);
    setRollTip(null);
  }

  function advanceRoll(delta) {
    const rawNext = rollMin + delta;
    const wrappedMin = ((rawNext % 1440) + 1440) % 1440;
    const addedDays = Math.floor(rawNext / 1440);
    const crossedNoon = rollMin < 720 && rawNext >= 720;

    setRollMin(wrappedMin);
    if (addedDays > 0) {
      setDayOffset((d) => d + addedDays);
      setRollTip({
        tone: 'aha',
        text: `${fmt12(rollMin)} → ${fmt12(wrappedMin)} (${fmt24(wrappedMin)} · +1 day)`,
      });
    } else if (crossedNoon) {
      setRollTip({
        tone: 'aha',
        text: `${fmt12(rollMin)} → ${fmt12(wrappedMin)} (${fmt24(wrappedMin)})`,
      });
    } else {
      setRollTip(null);
    }
  }

  return (
    <LabShell>
      {/* Mode bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'strip'} onClick={() => setMode('strip')}>
          Day Strip
        </Pill>
        <Pill active={mode === 'match'} onClick={() => setMode('match')}>
          Match Cards
        </Pill>
        <Pill active={mode === 'roll'} onClick={() => setMode('roll')}>
          Noon &amp; Midnight
        </Pill>
      </div>

      {/* DAY STRIP MODE */}
      {mode === 'strip' && (
        <>
          <Scene className="p-4 sm:p-5">
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                <AnalogueClock
                  hours={Math.floor(dayMin / 60)}
                  minutes={dayMin % 60}
                  size={132}
                />
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <div className="flex min-w-[126px] flex-col items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      12-hr
                    </span>
                    <span className="font-mono text-xl font-extrabold tabular-nums text-slate-900">
                      {fmt12(dayMin)}
                    </span>
                  </div>
                  <div className="flex min-w-[126px] flex-col items-center rounded-xl border border-teal-200 bg-teal-50 px-4 py-2.5 shadow-xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                      24-hr
                    </span>
                    <span className="font-mono text-xl font-extrabold tabular-nums text-teal-900">
                      {fmt24(dayMin)}
                    </span>
                  </div>
                </div>
              </div>

              <svg
                viewBox="0 0 680 96"
                className="w-full cursor-pointer select-none"
                aria-label="24-hour day strip"
                onClick={handleStripClick}
              >
                {STRIP_BANDS.map((b, i) => (
                  <g key={i}>
                    <rect
                      x={minToX(b.from)}
                      y={24}
                      width={minToX(b.to) - minToX(b.from)}
                      height={36}
                      fill={b.fill}
                      stroke="#cbd5e1"
                      strokeWidth="1"
                    />
                    <text
                      x={(minToX(b.from) + minToX(b.to)) / 2}
                      y={46}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={b.ink}
                    >
                      {b.label}
                    </text>
                  </g>
                ))}

                {[0, 180, 360, 540, 720, 900, 1080, 1260, 1440].map((m) => (
                  <g key={m}>
                    <line
                      x1={minToX(m)}
                      y1={60}
                      x2={minToX(m)}
                      y2={68}
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                    <text
                      x={minToX(m)}
                      y={83}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill="#475569"
                    >
                      {String(m / 60).padStart(2, '0')}
                    </text>
                  </g>
                ))}

                {/* Active marker */}
                <line
                  x1={minToX(dayMin)}
                  y1={14}
                  x2={minToX(dayMin)}
                  y2={64}
                  stroke="#0d9488"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx={minToX(dayMin)} cy={14} r="5.5" fill="#0d9488" />
              </svg>
            </div>
          </Scene>

          <SliderControl
            label="Time"
            value={dayMin}
            min={0}
            max={1439}
            step={5}
            onChange={setDayMin}
            displayValue={fmt24(dayMin)}
          />

          {dayTip && <CoachTip tone={dayTip.tone}>{dayTip.text}</CoachTip>}
        </>
      )}

      {/* MATCH CARDS MODE */}
      {mode === 'match' && (
        <>
          <Scene className="p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>12-hr</span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono tabular-nums text-teal-800">
                {matchedIds.length} / {MATCH_PAIRS_24.length}
              </span>
              <span>24-hr</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              <div className="flex flex-col gap-2">
                {LEFT_CARDS.map((card) => {
                  const isMatched = matchedIds.includes(card.id);
                  const isPicked = pick12 === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      disabled={isMatched}
                      onClick={() => tap12(card.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 font-mono text-sm font-bold tabular-nums transition-all ${
                        isMatched
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : isPicked
                          ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span>{card.t12}</span>
                      {isMatched && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2">
                {RIGHT_CARDS.map((card) => {
                  const isMatched = matchedIds.includes(card.id);
                  const isPicked = pick24 === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      disabled={isMatched}
                      onClick={() => tap24(card.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 font-mono text-sm font-bold tabular-nums transition-all ${
                        isMatched
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : isPicked
                          ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span>{card.t24}</span>
                      {isMatched && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </Scene>

          <div className="flex items-center justify-center">
            <Pill onClick={resetMatch}>
              <span className="inline-flex items-center gap-1">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </span>
            </Pill>
          </div>

          {matchTip && <CoachTip tone={matchTip.tone}>{matchTip.text}</CoachTip>}
        </>
      )}

      {/* NOON & MIDNIGHT MODE */}
      {mode === 'roll' && (
        <>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {ROLLOVER_PRESETS.map((p) => (
              <Pill
                key={p.label}
                active={rollMin === p.mins && dayOffset === 0}
                onClick={() => setRollPreset(p.mins)}
              >
                {p.label}
              </Pill>
            ))}
          </div>

          <Scene className="p-4 sm:p-5">
            <div className="flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
                <AnalogueClock
                  hours={Math.floor(rollMin / 60)}
                  minutes={rollMin % 60}
                  size={144}
                />
                <div className="flex flex-col gap-2.5">
                  <div className="flex min-w-[160px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs">
                    <span className="text-[11px] font-bold uppercase text-slate-500">12-hr</span>
                    <span className="font-mono text-xl font-extrabold tabular-nums text-slate-900">
                      {fmt12(rollMin)}
                    </span>
                  </div>
                  <div className="flex min-w-[160px] items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50 px-4 py-2.5 shadow-xs">
                    <span className="text-[11px] font-bold uppercase text-teal-700">24-hr</span>
                    <span className="font-mono text-xl font-extrabold tabular-nums text-teal-900">
                      {fmt24(rollMin)}
                    </span>
                  </div>
                  {dayOffset > 0 && (
                    <span className="self-center rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-900">
                      +{dayOffset} day
                    </span>
                  )}
                </div>
              </div>

              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                p. 156: 24:00 = end of day; standard = 00:00
              </span>
            </div>
          </Scene>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active onClick={() => advanceRoll(1)}>
              +1 min
            </Pill>
            <Pill active onClick={() => advanceRoll(5)}>
              +5 min
            </Pill>
            <Pill onClick={() => setRollPreset(11 * 60 + 59)}>
              <span className="inline-flex items-center gap-1">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </span>
            </Pill>
          </div>

          {rollTip && <CoachTip tone={rollTip.tone}>{rollTip.text}</CoachTip>}
        </>
      )}
    </LabShell>
  );
}
