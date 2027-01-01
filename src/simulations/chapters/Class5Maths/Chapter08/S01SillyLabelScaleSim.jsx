import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCheck,
  Gauge,
  RotateCcw,
  Ruler,
  Scale,
  Tag,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, JugIcon, SackIcon } from './Ch08Art';
import { ANU_ITEMS, DIAL_STYLES, fmtIN, fmtSplit1000 } from './ch08Configs';

function initialOffsetFor(dial) {
  return dial.max >= 2000 ? 200 : 100;
}

function formatDialTickLabel(val, dial) {
  if (val === 0) return '0';
  if (dial.unit === 'kg') {
    const kg = val / 1000;
    return Number.isInteger(kg) ? `${kg} kg` : `${kg}`;
  }
  return `${fmtIN(val)} g`;
}

function ItemArt({ id }) {
  return (
    <svg viewBox="0 0 88 64" className="h-14 w-20 shrink-0" aria-hidden="true">
      {id === 'almirah' && (
        <g>
          <rect x="22" y="6" width="44" height="52" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
          <line x1="44" y1="6" x2="44" y2="58" stroke="#334155" strokeWidth="1.8" />
          <circle cx="39" cy="32" r="2.2" fill="#475569" />
          <circle cx="49" cy="32" r="2.2" fill="#475569" />
          <rect x="26" y="58" width="6" height="4" rx="1" fill="#475569" />
          <rect x="56" y="58" width="6" height="4" rx="1" fill="#475569" />
        </g>
      )}
      {id === 'bed' && (
        <g>
          <rect x="10" y="20" width="8" height="32" rx="2" fill="#92400e" stroke="#451a03" strokeWidth="1.6" />
          <rect x="70" y="28" width="8" height="24" rx="2" fill="#92400e" stroke="#451a03" strokeWidth="1.6" />
          <rect x="18" y="34" width="52" height="12" rx="2" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.6" />
          <rect x="20" y="27" width="16" height="7" rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="1.4" />
          <rect x="18" y="45" width="52" height="5" fill="#b45309" />
        </g>
      )}
      {id === 'rice' && <SackIcon x={24} y={8} w={40} h={48} fill="#fef3c7" stroke="#b45309" label="RICE" />}
      {id === 'sofa' && (
        <g>
          <rect x="14" y="18" width="60" height="22" rx="6" fill="#fda4af" stroke="#9f1239" strokeWidth="1.8" />
          <rect x="8" y="28" width="10" height="22" rx="4" fill="#fb7185" stroke="#9f1239" strokeWidth="1.8" />
          <rect x="70" y="28" width="10" height="22" rx="4" fill="#fb7185" stroke="#9f1239" strokeWidth="1.8" />
          <rect x="18" y="36" width="52" height="14" rx="4" fill="#fecdd3" stroke="#9f1239" strokeWidth="1.8" />
          <line x1="44" y1="36" x2="44" y2="50" stroke="#9f1239" strokeWidth="1.4" />
          <rect x="16" y="50" width="5" height="6" rx="1" fill="#78350f" />
          <rect x="67" y="50" width="5" height="6" rx="1" fill="#78350f" />
        </g>
      )}
      {id === 'bucket_w' && (
        <g>
          <path d="M 27 22 Q 44 4 61 22" fill="none" stroke="#475569" strokeWidth="2.5" />
          <polygon points="24,22 64,22 57,56 31,56" fill="#a7f3d0" stroke="#047857" strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="44" cy="22" rx="20" ry="4" fill="#6ee7b7" stroke="#047857" strokeWidth="1.8" />
        </g>
      )}
      {id === 'bottle' && (
        <g>
          <rect x="38" y="6" width="12" height="6" rx="2" fill="#0284c7" stroke="#0c4a6e" strokeWidth="1.5" />
          <path d="M 39 12 L 32 22 L 32 54 Q 32 58 36 58 L 52 58 Q 56 58 56 54 L 56 22 L 49 12 Z" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
          <rect x="34" y="30" width="20" height="24" rx="2" fill="#38bdf8" opacity="0.85" />
          <line x1="32" y1="39" x2="56" y2="39" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="3 2" />
        </g>
      )}
      {id === 'fridge' && (
        <g>
          <rect x="26" y="6" width="36" height="52" rx="5" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
          <line x1="26" y1="26" x2="62" y2="26" stroke="#334155" strokeWidth="1.8" />
          <line x1="32" y1="14" x2="32" y2="22" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
          <line x1="32" y1="34" x2="32" y2="46" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
          <rect x="30" y="58" width="6" height="3" rx="1" fill="#475569" />
          <rect x="52" y="58" width="6" height="3" rx="1" fill="#475569" />
        </g>
      )}
      {id === 'bucket_c' && (
        <JugIcon x={20} y={3} capacityMl={1000} fillMl={720} w={42} h={50} liquid="#38bdf8" />
      )}
    </svg>
  );
}

function polarToXY(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function arcSectorPath(cx, cy, rInner, rOuter, startDeg, endDeg) {
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const p1 = polarToXY(cx, cy, rOuter, startDeg);
  const p2 = polarToXY(cx, cy, rOuter, endDeg);
  const p3 = polarToXY(cx, cy, rInner, endDeg);
  const p4 = polarToXY(cx, cy, rInner, startDeg);
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)} A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)} Z`;
}

function SillyLabelsTab() {
  const [choices, setChoices] = useState({});
  const [activeId, setActiveId] = useState(null);
  const [checkedAll, setCheckedAll] = useState(false);

  function pick(item, guessSensible) {
    setChoices((prev) => ({ ...prev, [item.id]: guessSensible }));
    setActiveId(item.id);
  }

  function handleCheckAll() {
    const all = {};
    for (const item of ANU_ITEMS) {
      all[item.id] = item.sensible;
    }
    setChoices(all);
    setCheckedAll(true);
    setActiveId(null);
  }

  function handleReset() {
    setChoices({});
    setActiveId(null);
    setCheckedAll(false);
  }

  const fixedCount = ANU_ITEMS.filter((item) => !item.sensible && choices[item.id] === false).length;
  const correctCount = ANU_ITEMS.filter((item) => choices[item.id] === item.sensible).length;
  const activeItem = activeId ? ANU_ITEMS.find((i) => i.id === activeId) : null;
  const activeChoice = activeItem ? choices[activeItem.id] : undefined;

  let tipTone = null;
  let tipTitle = '';
  let tipText = '';

  if (checkedAll) {
    tipTone = 'aha';
    tipTitle = 'All 8 Checked';
    tipText = '4 silly labels fixed: 40 kg, 30 kg, 50 kg, 20 l.';
  } else if (activeItem && activeChoice !== undefined) {
    if (activeChoice === activeItem.sensible) {
      tipTone = 'aha';
      tipTitle = activeItem.sensible ? 'Correct' : `→ ${activeItem.fix}`;
      tipText = `${activeItem.name}: ${activeItem.note}`;
    } else {
      tipTone = 'oops';
      tipTitle = 'Retry';
      tipText = activeItem.sensible
        ? `${activeItem.name} (${activeItem.label}) is sensible.`
        : `${activeItem.name} (${activeItem.label}) is too small.`;
    }
  } else if (correctCount === ANU_ITEMS.length) {
    tipTone = 'aha';
    tipTitle = 'All Correct';
    tipText = `${fixedCount} silly mix-ups caught.`;
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
          <Tag className="h-4 w-4 text-teal-700" aria-hidden="true" />
          Spotted: {fmtIN(correctCount)} / {ANU_ITEMS.length}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCheckAll}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-teal-700 bg-teal-700 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800"
          >
            <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Check All
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        </div>
      </div>

      {tipTone && (
        <CoachTip tone={tipTone} title={tipTitle}>
          {tipText}
        </CoachTip>
      )}

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {ANU_ITEMS.map((item) => {
          const choice = choices[item.id];
          const answered = choice !== undefined;
          const isRight = answered && choice === item.sensible;
          const isWrong = answered && choice !== item.sensible;
          const showFix = !item.sensible && choice === false;

          const cardBorder = isRight
            ? 'border-emerald-300 bg-emerald-50/40'
            : isWrong
            ? 'border-amber-300 bg-amber-50/50'
            : 'border-slate-200 bg-white';

          return (
            <div
              key={item.id}
              className={`flex flex-col items-center gap-2 rounded-2xl border p-2.5 shadow-2xs transition ${cardBorder}`}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    item.id === 'bucket_c'
                      ? 'bg-sky-100 text-sky-800'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {item.id === 'bucket_c' ? 'Capacity' : 'Weight'}
                </span>
                {isRight && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    OK
                  </span>
                )}
                {isWrong && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-200 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                    Retry
                  </span>
                )}
              </div>

              <ItemArt id={item.id} />

              <div className="text-center">
                <div className="text-xs font-bold leading-tight text-slate-800">{item.name}</div>
                <div className="mt-1 flex items-center justify-center gap-1.5">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-xs font-extrabold ${
                      showFix
                        ? 'bg-rose-100 text-rose-700 line-through'
                        : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {item.label}
                  </span>
                  {showFix && (
                    <span className="rounded-md bg-emerald-600 px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                      {item.fix}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-auto flex w-full gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => pick(item, true)}
                  className={`flex-1 cursor-pointer rounded-xl border px-1.5 py-1.5 text-[11px] font-bold transition ${
                    choice === true
                      ? item.sensible
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-amber-500 bg-amber-500 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50'
                  }`}
                >
                  Sensible ✓
                </button>
                <button
                  type="button"
                  onClick={() => pick(item, false)}
                  className={`flex-1 cursor-pointer rounded-xl border px-1.5 py-1.5 text-[11px] font-bold transition ${
                    choice === false
                      ? !item.sensible
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-amber-500 bg-amber-500 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-rose-300 hover:bg-rose-50'
                  }`}
                >
                  Silly!
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-center text-[11px] font-medium italic text-slate-500">
        Illustrative
      </p>
    </div>
  );
}

function DialScaleTab() {
  const [dialIndex, setDialIndex] = useState(0);
  const [zeroOffset, setZeroOffset] = useState(() => initialOffsetFor(DIAL_STYLES[0]));
  const [loadedG, setLoadedG] = useState(0);
  const [overloadBlocked, setOverloadBlocked] = useState(false);
  const [showSpaces, setShowSpaces] = useState(false);

  const dial = DIAL_STYLES[dialIndex];
  const rawReading = loadedG + zeroOffset;
  const clampedReading = Math.min(dial.max, Math.max(0, rawReading));
  const needleOverMax = rawReading > dial.max;

  const startDeg = 135;
  const sweepDeg = 270;
  const cx = 160;
  const cy = 158;
  const rOuter = 112;
  const rTickMajor = 94;
  const rTickMinor = 102;
  const rLabel = 74;

  function valToAngle(v) {
    const ratio = Math.max(0, Math.min(1, v / dial.max));
    return startDeg + ratio * sweepDeg;
  }

  function handleSelectDial(idx) {
    const nextDial = DIAL_STYLES[idx];
    setDialIndex(idx);
    setZeroOffset(initialOffsetFor(nextDial));
    setLoadedG(0);
    setOverloadBlocked(false);
  }

  function handleZero() {
    setZeroOffset(0);
    setOverloadBlocked(false);
  }

  function handleToggle650() {
    setOverloadBlocked(false);
    setLoadedG((prev) => (prev === 650 ? 0 : 650));
  }

  function handleOverload() {
    if (1500 > dial.max) {
      setOverloadBlocked(true);
      setLoadedG(0);
    } else {
      setOverloadBlocked(false);
      setLoadedG((prev) => (prev === 1500 ? 0 : 1500));
    }
  }

  // Strictly equal tick spacing generated from exact integer arithmetic
  const minorCount = Math.floor(dial.max / dial.minor);
  const ticks = [];
  for (let i = 0; i <= minorCount; i++) {
    const val = i * dial.minor;
    const isMajor = val % dial.major === 0;
    const isHundredOnF = dial.id === 'f' && val % 100 === 0 && !isMajor;
    ticks.push({ val, isMajor, isHundredOnF, angle: valToAngle(val) });
  }

  // Highlighted equal gap wedges from 0 to pointer (when Show Tick Spaces is ON)
  const spaceWedges = [];
  if (showSpaces && clampedReading > 0) {
    const gapStep = dial.minor;
    let cursor = 0;
    let idx = 0;
    while (cursor < clampedReading) {
      const next = Math.min(clampedReading, cursor + gapStep);
      spaceWedges.push({
        key: idx,
        d: arcSectorPath(cx, cy, rTickMajor - 2, rOuter - 2, valToAngle(cursor), valToAngle(next)),
        alt: idx % 2 === 0,
      });
      cursor = next;
      idx += 1;
    }
  }

  const fullMinorSpaces = Math.floor(clampedReading / dial.minor);
  const remainderAfterMinor = clampedReading % dial.minor;
  const zeroGapWedge =
    zeroOffset > 0
      ? arcSectorPath(cx, cy, rTickMajor - 2, rOuter - 2, valToAngle(0), valToAngle(Math.min(dial.max, zeroOffset)))
      : null;

  const needleAngle = valToAngle(clampedReading);
  const needleTip = polarToXY(cx, cy, rTickMajor - 6, needleAngle);
  const needleTail = polarToXY(cx, cy, 18, needleAngle + 180);

  let tipTone = null;
  let tipTitle = '';
  let tipText = '';

  if (overloadBlocked) {
    tipTone = 'oops';
    tipTitle = 'Overload';
    tipText = `Max ${fmtSplit1000(dial.max, 'kg', 'g')} — 1,500 g blocked.`;
  } else if (loadedG > 0 && zeroOffset > 0) {
    tipTone = 'oops';
    tipTitle = 'Not Zeroed';
    tipText = `Started at +${fmtIN(zeroOffset)} g — reads ${fmtIN(rawReading)} g${needleOverMax ? ' (past max)' : ''}.`;
  } else if (zeroOffset > 0 && loadedG === 0) {
    tipTone = 'oops';
    tipTitle = 'Offset';
    tipText = `Starts at +${fmtIN(zeroOffset)} g — tap Zero Scale first.`;
  } else if (loadedG > 0 && zeroOffset === 0) {
    tipTone = 'aha';
    tipTitle = 'True Reading';
    tipText = `${fmtSplit1000(loadedG, 'kg', 'g')} (${fmtIN(loadedG)} g).`;
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {DIAL_STYLES.map((d, idx) => (
          <Pill key={d.id} active={idx === dialIndex} onClick={() => handleSelectDial(idx)}>
            {d.label}
          </Pill>
        ))}
      </div>

      <Scene className="p-3 sm:p-4">
        <div className="grid items-center gap-4 md:grid-cols-[1fr_250px]">
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 320 296" className="w-full max-w-[330px]" role="img" aria-label={`${dial.label} showing ${fmtIN(rawReading)} grams`}>
              {/* Dial outer ring */}
              <circle cx={cx} cy={cy} r={rOuter + 14} fill="#f1f5f9" stroke="#334155" strokeWidth="4" />
              <circle cx={cx} cy={cy} r={rOuter + 6} fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />

              {/* Sneaky zero-offset highlight arc */}
              {zeroGapWedge && (
                <path d={zeroGapWedge} fill="#fbbf24" opacity="0.45" />
              )}

              {/* Overload safety arc on 1 kg dials when blocked */}
              {overloadBlocked && (
                <path
                  d={arcSectorPath(cx, cy, rTickMajor - 2, rOuter - 2, valToAngle(dial.max * 0.8), valToAngle(dial.max))}
                  fill="#fb7185"
                  opacity="0.45"
                />
              )}

              {/* Equal tick space wedges when Show Tick Spaces is ON */}
              {spaceWedges.map((w) => (
                <path
                  key={w.key}
                  d={w.d}
                  fill={w.alt ? '#14b8a6' : '#38bdf8'}
                  opacity="0.48"
                />
              ))}

              {/* Main base track */}
              <path
                d={`M ${polarToXY(cx, cy, rOuter, startDeg).x.toFixed(2)} ${polarToXY(cx, cy, rOuter, startDeg).y.toFixed(2)} A ${rOuter} ${rOuter} 0 1 1 ${polarToXY(cx, cy, rOuter, startDeg + sweepDeg).x.toFixed(2)} ${polarToXY(cx, cy, rOuter, startDeg + sweepDeg).y.toFixed(2)}`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="2.5"
              />

              {/* Strictly equal ticks & major labels */}
              {ticks.map((t) => {
                const outer = polarToXY(cx, cy, rOuter, t.angle);
                const innerR = t.isMajor ? rTickMajor - 3 : t.isHundredOnF ? rTickMinor - 3 : rTickMinor;
                const inner = polarToXY(cx, cy, innerR, t.angle);
                const labelPos = polarToXY(cx, cy, rLabel, t.angle);
                return (
                  <g key={t.val}>
                    <line
                      x1={outer.x.toFixed(2)}
                      y1={outer.y.toFixed(2)}
                      x2={inner.x.toFixed(2)}
                      y2={inner.y.toFixed(2)}
                      stroke={t.val === 0 ? '#0f766e' : t.isMajor ? '#0f172a' : '#64748b'}
                      strokeWidth={t.isMajor ? 2.8 : t.isHundredOnF ? 1.8 : 1.2}
                      strokeLinecap="round"
                    />
                    {t.isMajor && (
                      <text
                        x={labelPos.x.toFixed(2)}
                        y={(labelPos.y + 4).toFixed(2)}
                        textAnchor="middle"
                        fontSize="11.5"
                        fontWeight="800"
                        fill={t.val === 0 ? '#0f766e' : '#1e293b'}
                      >
                        {formatDialTickLabel(t.val, dial)}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Dashed ghost needle pointing at true 0 when crooked */}
              {zeroOffset > 0 && (
                <g>
                  <line
                    x1={cx}
                    y1={cy}
                    x2={polarToXY(cx, cy, rTickMajor - 8, valToAngle(0)).x.toFixed(2)}
                    y2={polarToXY(cx, cy, rTickMajor - 8, valToAngle(0)).y.toFixed(2)}
                    stroke="#0f766e"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                    opacity="0.7"
                  />
                  <text
                    x={cx}
                    y="269"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill="#b45309"
                  >
                    Starts at +{fmtIN(zeroOffset)} g!
                  </text>
                </g>
              )}

              {/* Active pointer needle */}
              <line
                x1={needleTail.x.toFixed(2)}
                y1={needleTail.y.toFixed(2)}
                x2={needleTip.x.toFixed(2)}
                y2={needleTip.y.toFixed(2)}
                stroke={overloadBlocked || (zeroOffset > 0 && loadedG > 0) ? '#dc2626' : '#0f766e'}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <circle cx={cx} cy={cy} r="9" fill="#1e293b" />
              <circle cx={cx} cy={cy} r="4" fill="#f8fafc" />

              {/* Center info badge — safely below 0 and max labels */}
              <text x={cx} y="234" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                Max {fmtSplit1000(dial.max, 'kg', 'g')}
              </text>
              <text x={cx} y="250" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
                1 small gap = {fmtIN(dial.minor)} g
              </text>
              {zeroOffset === 0 && !overloadBlocked && (
                <text x={cx} y="269" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">
                  Zeroed cleanly at 0
                </text>
              )}
              {overloadBlocked && (
                <text x={cx} y="269" textAnchor="middle" fontSize="11" fontWeight="800" fill="#be123c">
                  1,500 g blocked (max 1 kg)
                </text>
              )}
            </svg>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-2xs">
              <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Dial Reading
              </div>
              <div
                className={`mt-0.5 font-mono text-2xl font-black tabular-nums ${
                  overloadBlocked || (zeroOffset > 0 && loadedG > 0)
                    ? 'text-rose-700'
                    : zeroOffset > 0
                    ? 'text-amber-700'
                    : 'text-teal-800'
                }`}
              >
                {fmtIN(rawReading)} g
              </div>
              <div className="mt-0.5 text-xs font-semibold text-slate-600">
                Load on pan: {fmtIN(loadedG)} g
                {zeroOffset > 0 ? ` · Offset: +${fmtIN(zeroOffset)} g` : ' · Tare: 0 g'}
              </div>
              {showSpaces && (
                <div className="mt-2 rounded-lg bg-teal-50 px-2 py-1 text-[11px] font-bold text-teal-900">
                  {fullMinorSpaces} equal {fmtIN(dial.minor)} g gap{fullMinorSpaces === 1 ? '' : 's'}
                  {remainderAfterMinor > 0 ? ` + ${fmtIN(remainderAfterMinor)} g` : ''}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleZero}
              className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-extrabold transition ${
                zeroOffset > 0
                  ? 'border-amber-500 bg-amber-500 text-white shadow-[0_0_0_4px_rgba(245,158,11,0.35)] hover:bg-amber-600'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-800'
              }`}
            >
              <Scale className="h-4 w-4" aria-hidden="true" />
              {zeroOffset > 0 ? 'Zero Scale (Tare)' : 'Zeroed ✓'}
            </button>

            <button
              type="button"
              onClick={handleToggle650}
              className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                loadedG === 650
                  ? 'border-teal-700 bg-teal-700 text-white hover:bg-teal-800'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Gauge className="h-4 w-4" aria-hidden="true" />
              {loadedG === 650 ? 'Unload 650 g' : 'Load 650 g'}
            </button>

            <button
              type="button"
              onClick={handleOverload}
              className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                overloadBlocked
                  ? 'border-rose-400 bg-rose-50 text-rose-800'
                  : loadedG === 1500
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              {loadedG === 1500 ? 'Unload 1,500 g' : 'Try 1,500 g Overload'}
            </button>

            <button
              type="button"
              onClick={() => setShowSpaces((s) => !s)}
              className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                showSpaces
                  ? 'border-sky-600 bg-sky-600 text-white hover:bg-sky-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Ruler className="h-4 w-4" aria-hidden="true" />
              {showSpaces ? 'Hide Tick Spaces' : 'Show Tick Spaces'}
            </button>
          </div>
        </div>
      </Scene>

      <div className="min-h-[2.25rem]">
        {tipTone && (
          <CoachTip tone={tipTone} title={tipTitle}>
            {tipText}
          </CoachTip>
        )}
      </div>
    </div>
  );
}

export default function S01SillyLabelScaleSim() {
  const [tab, setTab] = useState('labels');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'labels'} onClick={() => setTab('labels')}>
          Silly Labels
        </Pill>
        <Pill active={tab === 'dial'} onClick={() => setTab('dial')}>
          Zero-First Dial Scale
        </Pill>
      </div>

      {tab === 'labels' ? <SillyLabelsTab /> : <DialScaleTab />}
    </LabShell>
  );
}
