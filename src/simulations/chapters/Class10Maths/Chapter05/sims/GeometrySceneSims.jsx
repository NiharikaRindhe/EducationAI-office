import { useEffect, useMemo, useRef, useState } from 'react';
import {
  apSequence,
  apSum,
  apTerm,
  clamp01,
  formatFrac,
  formatSigned,
  houseBalanceX,
  lerp,
  paren,
  potatoTotalDistance,
  span,
  spiralArcTotal,
  terraceStepVolume,
} from '../apMath';
import { Caption, Stage } from './apKit';

/* ============================================================================
 * AP-16: Log Stack and Flower Bed Designer
 * ============================================================================ */

export function Sim16LogStack({ preset = 'logs200', values = {} }) {
  const isRoses = preset === 'roses';
  const isExplore = preset === 'explore';
  const a = isRoses ? 23 : (values.a ?? 20);
  const d = isRoses ? -2 : -1;
  const n = isRoses ? 10 : isExplore ? (values.n ?? 16) : 16;
  const progress = isExplore ? 100 : (values.progress ?? 100);

  const visibleRowsCount = useMemo(() => {
    if (isExplore || progress >= 95) return n;
    if (progress <= 5) return 1;
    return Math.max(2, Math.min(n, Math.round(lerp(1, n, span(progress, 0, 92)))));
  }, [isExplore, n, progress]);

  const allRows = useMemo(
    () => Array.from({ length: n }, (_, idx) => {
      const k = idx + 1;
      return { k, count: apTerm(a, d, k) };
    }),
    [a, d, n],
  );

  const shownRows = allRows.slice(0, visibleRowsCount);
  const validShown = shownRows.filter((r) => r.count > 0);
  const invalidShown = shownRows.filter((r) => r.count <= 0);
  const invalidDisplayed = invalidShown.slice(0, 3);
  const extraInvalidCount = Math.max(0, invalidShown.length - invalidDisplayed.length);

  const validAll = allRows.filter((r) => r.count > 0);
  const firstInvalidAll = allRows.find((r) => r.count <= 0);
  const hasInvalid = Boolean(firstInvalidAll);
  const topShown = shownRows[shownRows.length - 1];
  const fullTop = allRows[allRows.length - 1];
  const shownSum = apSum(a, d, visibleRowsCount);
  const fullSum = apSum(a, d, n);
  const maxValidPossible = isRoses ? 12 : a;

  const stackCenterX = 204;
  const baseY = 304;
  const visualRowsCount = validShown.length + invalidDisplayed.length + (extraInvalidCount > 0 ? 1 : 0);
  const diameter = Math.min(
    18,
    Math.floor(316 / Math.max(a, 1)),
    Math.floor(242 / Math.max(1, (visualRowsCount - 1) * 0.86 + 1)),
  );
  const radius = diameter / 2;
  const rowPitch = diameter * 0.86;
  const topValid = validShown[validShown.length - 1];

  const stageTitle = isRoses
    ? `Rose bed: ${a} down by 2 to 5 → ${n} rows, ${fullSum} plants`
    : isExplore
      ? `Log stack: bottom ${a}, ${n} rows (d = −1) → Sₙ = ${formatSigned(fullSum)}`
      : `200 logs stacked from 20 down by 1 → ${n} rows (top = 5)`;

  return (
    <Stage title={stageTitle}>
      <line x1="28" y1={baseY + 2} x2="380" y2={baseY + 2} stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="40" y1={baseY + 6} x2="368" y2={baseY + 6} stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />

      {validShown.map((row, idx) => {
        const cy = baseY - radius - idx * rowPitch;
        const rowW = row.count * diameter;
        const startX = stackCenterX - rowW / 2 + radius;
        const isEdgeRow = row.k === 1 || (topValid && row.k === topValid.k);

        return (
          <g key={`row-${row.k}`}>
            {Array.from({ length: row.count }, (_, col) => {
              const cx = startX + col * diameter;
              if (isRoses) {
                return (
                  <g key={`item-${row.k}-${col}`} transform={`translate(${cx}, ${cy})`}>
                    <circle
                      r={Math.max(2.5, radius - 0.6)}
                      fill={isEdgeRow ? '#bbf7d0' : '#dcfce7'}
                      stroke="#15803d"
                      strokeWidth="1.1"
                    />
                    <circle r={Math.max(1.4, radius * 0.42)} fill="#e11d48" />
                  </g>
                );
              }
              return (
                <g key={`item-${row.k}-${col}`} transform={`translate(${cx}, ${cy})`}>
                  <circle
                    r={Math.max(2.5, radius - 0.5)}
                    fill={row.k === topValid?.k && visibleRowsCount > 1 ? '#ccfbf1' : '#fef3c7'}
                    stroke={row.k === topValid?.k && visibleRowsCount > 1 ? '#0f766e' : '#92400e'}
                    strokeWidth="1.2"
                  />
                  {radius >= 4.5 && (
                    <circle
                      r={radius * 0.52}
                      fill="none"
                      stroke={row.k === topValid?.k && visibleRowsCount > 1 ? '#0f766e' : '#d97706'}
                      strokeWidth="0.7"
                      opacity="0.75"
                    />
                  )}
                  {radius >= 5 && (
                    <circle r="1.2" fill="#92400e" opacity="0.7" />
                  )}
                </g>
              );
            })}

            {topValid && row.k === topValid.k && row.k > 1 && (
              <g>
                <line
                  x1={stackCenterX + rowW / 2 + 4}
                  y1={cy}
                  x2={Math.min(372, stackCenterX + rowW / 2 + 24)}
                  y2={cy}
                  stroke="#0f766e"
                  strokeWidth="1.2"
                />
                <text
                  x={Math.min(374, stackCenterX + rowW / 2 + 27)}
                  y={cy + 3}
                  textAnchor="start"
                  className="fill-teal-800 text-[9.5px] font-bold"
                >
                  R{row.k}: {row.count}
                </text>
              </g>
            )}
          </g>
        );
      })}

      <text x={stackCenterX} y={baseY + 20} textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
        Bottom row a₁ = {a} {isRoses ? 'plants' : 'logs'}
      </text>

      {invalidDisplayed.map((row, idx) => {
        const cy = baseY - radius - (validShown.length + idx) * rowPitch;
        const boxH = Math.max(13, diameter * 0.9);
        return (
          <g key={`inv-${row.k}`} transform={`translate(${stackCenterX}, ${cy})`}>
            <rect
              x="-92"
              y={-boxH / 2}
              width="184"
              height={boxH}
              rx="5"
              fill="#ffe4e6"
              stroke="#e11d48"
              strokeWidth="1.3"
              strokeDasharray="4 3"
            />
            <text y="3.5" textAnchor="middle" className="fill-rose-800 text-[9.5px] font-bold">
              Row {row.k}: {formatSigned(row.count)} (invalid ≤ 0)
            </text>
          </g>
        );
      })}

      {extraInvalidCount > 0 && (
        <g
          transform={`translate(${stackCenterX}, ${baseY - radius - (validShown.length + invalidDisplayed.length) * rowPitch})`}
        >
          <rect x="-102" y="-8" width="204" height="16" rx="6" fill="#fff1f2" stroke="#e11d48" strokeWidth="1.2" />
          <text y="3" textAnchor="middle" className="fill-rose-800 text-[9px] font-bold">
            +{extraInvalidCount} more invalid rows (to R{n}: {formatSigned(fullTop.count)})
          </text>
        </g>
      )}

      <text x="414" y="56" className="fill-slate-600 text-[10px] font-bold uppercase tracking-wide">
        Row AP Formula
      </text>
      <text x="414" y="76" className="fill-slate-800 text-[11px] font-semibold">
        Bottom row a₁ = {a} {isRoses ? 'plants' : 'logs'}
      </text>
      <text x="414" y="94" className="fill-slate-700 text-[11px] font-semibold">
        Step d = {formatSigned(d)} per row
      </text>
      <text x="414" y="112" className="fill-slate-700 text-[11px] font-semibold">
        Rows shown: {visibleRowsCount} of {n}
      </text>
      <text
        x="414"
        y="130"
        className={`text-[11px] font-bold ${topShown.count <= 0 ? 'fill-rose-700' : 'fill-teal-800'}`}
      >
        Row {visibleRowsCount}: a = {formatSigned(topShown.count)}
      </text>

      <line x1="414" y1="146" x2="622" y2="146" stroke="#e2e8f0" strokeWidth="1" />

      <text
        x="414"
        y="166"
        className={`text-[10px] font-bold uppercase tracking-wide ${hasInvalid && (isExplore || progress >= 95) ? 'fill-rose-800' : 'fill-teal-800'}`}
      >
        Total Objects (Sₙ)
      </text>
      <text x="414" y="186" className="fill-slate-700 text-[10.5px] font-semibold">
        S = {visibleRowsCount}/2 × ({a} + {paren(topShown.count)})
      </text>
      <text
        x="414"
        y="214"
        className={`text-[18px] font-extrabold ${hasInvalid && (isExplore || progress >= 95) ? 'fill-rose-800' : 'fill-teal-900'}`}
      >
        {formatSigned(shownSum)} {isRoses ? 'plants' : 'logs'}
      </text>

      <line x1="414" y1="234" x2="622" y2="234" stroke="#e2e8f0" strokeWidth="1" />

      {preset === 'logs200' && (
        <g>
          <text
            x="414"
            y="254"
            className={`text-[10px] font-bold uppercase tracking-wide ${progress >= 95 ? 'fill-rose-800' : 'fill-amber-800'}`}
          >
            Physical Check
          </text>
          {progress >= 95 ? (
            <g>
              <text x="414" y="274" className="fill-rose-900 text-[10.5px] font-bold">
                Why reject root n = 25?
              </text>
              <text x="414" y="292" className="fill-rose-800 text-[10px] font-semibold">
                a₂₅ = 20 + 24(−1) = −4 logs!
              </text>
            </g>
          ) : (
            <g>
              <text x="414" y="274" className="fill-amber-900 text-[10.5px] font-bold">
                Stacking toward 200 logs
              </text>
              <text x="414" y="292" className="fill-amber-800 text-[10px] font-semibold">
                Each row must stay &gt; 0
              </text>
            </g>
          )}
        </g>
      )}

      {isRoses && (
        <g>
          <text x="414" y="254" className="fill-teal-800 text-[10px] font-bold uppercase tracking-wide">
            Physical Check
          </text>
          <text x="414" y="274" className="fill-teal-900 text-[10.5px] font-bold">
            All 10 rows positive (23 → 5)
          </text>
          <text x="414" y="292" className="fill-teal-800 text-[10px] font-semibold">
            Row 12 would hit 1; Row 13 = −1
          </text>
        </g>
      )}

      {isExplore && (
        <g>
          <text
            x="414"
            y="254"
            className={`text-[10px] font-bold uppercase tracking-wide ${hasInvalid ? 'fill-rose-800' : 'fill-teal-800'}`}
          >
            Physical Check
          </text>
          {hasInvalid ? (
            <g>
              <text x="414" y="274" className="fill-rose-900 text-[10.5px] font-bold">
                Row {firstInvalidAll.k} is {formatSigned(firstInvalidAll.count)} (invalid!)
              </text>
              <text x="414" y="292" className="fill-rose-800 text-[10px] font-semibold">
                Valid rows: {validAll.length} (max {maxValidPossible})
              </text>
            </g>
          ) : (
            <g>
              <text x="414" y="274" className="fill-teal-900 text-[10.5px] font-bold">
                Valid physical stack ({n} rows)
              </text>
              <text x="414" y="292" className="fill-teal-800 text-[10px] font-semibold">
                Top row has {fullTop.count} {fullTop.count === 1 ? 'log' : 'logs'} (&gt; 0)
              </text>
            </g>
          )}
        </g>
      )}

      <Caption x={320} y={344} tone={hasInvalid && (isExplore || progress >= 95) ? 'amber' : 'teal'}>
        {preset === 'logs200' && progress >= 95
          ? 'n = 16 gives top row 5 (> 0); n = 25 would need negative logs'
          : isRoses
            ? '23, 21, 19, ..., 5 decreases by 2 each row for 10 rows = 140 plants'
            : hasInvalid
              ? `Rows beyond n = ${a} reach 0 or negative counts — physically impossible`
              : `Every row has a positive integer count from ${a} down to ${fullTop.count}`}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * AP-17: Potato Race Distance Simulator
 * ============================================================================ */

function buildPotatoSchedule(positions) {
  let cursor = 0;
  const segments = positions.map((pos, idx) => {
    const legLen = pos;
    const outStart = cursor;
    const outEnd = outStart + legLen;
    const backEnd = outEnd + legLen;
    cursor = backEnd;
    return {
      k: idx + 1,
      pos,
      outStart,
      outEnd,
      backEnd,
    };
  });
  return { segments, totalDist: cursor };
}

function samplePotatoState(schedule, t) {
  const { segments, totalDist } = schedule;
  if (segments.length === 0 || totalDist <= 0) {
    return {
      runnerDist: 0,
      dir: 1,
      carrying: false,
      activeIdx: 0,
      collectedCount: 0,
      liveDist: 0,
      done: true,
    };
  }
  const s = clamp01(t) * totalDist;
  if (s >= totalDist - 1e-9) {
    return {
      runnerDist: 0,
      dir: -1,
      carrying: false,
      activeIdx: segments.length - 1,
      collectedCount: segments.length,
      liveDist: totalDist,
      done: true,
    };
  }
  for (let i = 0; i < segments.length; i += 1) {
    const seg = segments[i];
    if (s <= seg.backEnd) {
      if (s <= seg.outEnd) {
        return {
          runnerDist: s - seg.outStart,
          dir: 1,
          carrying: false,
          activeIdx: i,
          collectedCount: i,
          liveDist: s,
          done: false,
        };
      }
      return {
        runnerDist: seg.pos - (s - seg.outEnd),
        dir: -1,
        carrying: true,
        activeIdx: i,
        collectedCount: i,
        liveDist: s,
        done: false,
      };
    }
  }
  return {
    runnerDist: 0,
    dir: -1,
    carrying: false,
    activeIdx: segments.length - 1,
    collectedCount: segments.length,
    liveDist: totalDist,
    done: true,
  };
}

export function Sim17PotatoRace({ preset = 'ncert10', values = {} }) {
  const isExplore = preset === 'explore';
  const a = preset === 'race6' ? 4 : preset === 'ncert10' ? 5 : (values.a ?? 5);
  const d = preset === 'race6' ? 2 : preset === 'ncert10' ? 3 : (values.d ?? 3);
  const n = preset === 'race6' ? 6 : preset === 'ncert10' ? 10 : (values.n ?? 6);
  const progress = isExplore ? 100 : (values.progress ?? 100);

  const positions = useMemo(() => apSequence(a, d, n), [a, d, n]);
  const oneWaySum = apSum(a, d, n);
  const totalDist = potatoTotalDistance(a, d, n);
  const maxDist = positions[positions.length - 1] || a;
  const schedule = useMemo(() => buildPotatoSchedule(positions), [positions]);

  const [animState, setAnimState] = useState({ key: '', t: 0, playing: true });
  const simKey = `${preset}-${a}-${d}-${n}-${progress}`;
  const isPlaying = animState.key === simKey ? animState.playing : true;
  const animT = animState.key === simKey ? animState.t : 0;
  const animTRef = useRef(0);
  useEffect(() => {
    animTRef.current = animT;
  }, [animT]);

  useEffect(() => {
    if (progress <= 5) return undefined;
    if (!isPlaying) return undefined;

    let rafId = 0;
    let startTime = null;
    const runMs = 6400;
    const pauseMs = 2200;
    const cycleMs = runMs + pauseMs;
    const initialOffset = animTRef.current * runMs;

    const tick = (now) => {
      if (startTime === null) startTime = now - initialOffset;
      const elapsed = (now - startTime) % cycleMs;
      const nextT = elapsed <= runMs ? elapsed / runMs : 1;
      setAnimState({ key: simKey, t: nextT, playing: true });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [simKey, progress, isPlaying]);

  const effectiveT = progress <= 5 ? 0 : animT;
  const race = progress <= 5
    ? {
      runnerDist: 0,
      dir: 1,
      carrying: false,
      activeIdx: 0,
      collectedCount: 0,
      liveDist: 0,
      done: false,
    }
    : samplePotatoState(schedule, effectiveT);

  const trackLeft = 72;
  const trackRight = 586;
  const trackY = 230;
  const X = (m) => trackLeft + (m / Math.max(1, maxDist)) * (trackRight - trackLeft);

  const activePos = positions[race.activeIdx] ?? a;
  const minPixelGap = n >= 2 ? X(positions[1]) - X(positions[0]) : 60;
  const staggerLabels = minPixelGap < 34;

  const runnerX = X(race.runnerDist);
  const stridePhase = Math.sin(race.liveDist * 1.4);
  const legSpread = race.done || progress <= 5 ? 4 : 7 * stridePhase;

  const togglePlay = () => {
    setAnimState((prev) => {
      const currentT = prev.key === simKey ? prev.t : 0;
      const currentPlay = prev.key === simKey ? prev.playing : true;
      return { key: simKey, t: currentT >= 0.99 ? 0 : currentT, playing: !currentPlay };
    });
  };

  return (
    <Stage title={`${n} potatoes · first ${a} m, +${d} m spacing · Total = 2 × Sₙ = ${totalDist} m`}>
      <text
        x={124}
        y={54}
        textAnchor="middle"
        className={`text-[11px] font-bold ${race.done ? 'fill-teal-800' : race.carrying ? 'fill-amber-800' : 'fill-slate-800'}`}
      >
        {progress <= 5
          ? `Placed ${n} potatoes`
          : race.done
            ? `Collected ${n}/${n} potatoes`
            : `Trip ${race.activeIdx + 1}/${n} · ${race.carrying ? 'Back' : 'Out'} (${activePos} m)`}
      </text>
      <text x={320} y={54} textAnchor="middle" className="fill-indigo-800 text-[11px] font-bold">
        Run so far: {Math.round(race.liveDist)} m
      </text>
      <text x={516} y={54} textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
        Total: 2 × {oneWaySum} = {totalDist} m
      </text>
      <line x1="44" y1="68" x2="596" y2="68" stroke="#e2e8f0" strokeWidth="1" />

      {progress > 5 && (
        <g
          transform="translate(572, 92)"
          onClick={togglePlay}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label={isPlaying ? 'Pause runner animation' : 'Play runner animation'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') togglePlay();
          }}
        >
          <rect x="-36" y="-12" width="72" height="24" rx="12" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" />
          <text y="3.5" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
            {isPlaying ? 'Pause' : 'Play'}
          </text>
        </g>
      )}

      {progress <= 5 && n >= 2 && (
        <g>
          <path
            d={`M ${trackLeft} 196 Q ${(trackLeft + X(a)) / 2} 178 ${X(a)} 196`}
            fill="none"
            stroke="#0f766e"
            strokeWidth="1.8"
          />
          <text x={(trackLeft + X(a)) / 2} y={174} textAnchor="middle" className="fill-teal-800 text-[10px] font-bold">
            a = {a} m
          </text>
          <path
            d={`M ${X(a)} 196 Q ${(X(a) + X(a + d)) / 2} 178 ${X(a + d)} 196`}
            fill="none"
            stroke="#b45309"
            strokeWidth="1.8"
          />
          <text x={(X(a) + X(a + d)) / 2} y={174} textAnchor="middle" className="fill-amber-800 text-[10px] font-bold">
            +d = {d} m
          </text>
        </g>
      )}

      {progress > 5 && positions.map((pos, idx) => {
        const px = X(pos);
        const arcTop = trackY - 26 - Math.min(82, idx * 7.5);
        const isCompleted = idx < race.collectedCount || race.done;
        const isActive = idx === race.activeIdx && !race.done;
        if (!isCompleted && !isActive) return null;

        return (
          <g key={`arc-${idx}`}>
            {isCompleted && (
              <path
                d={`M ${trackLeft} ${trackY - 12} Q ${(trackLeft + px) / 2} ${arcTop} ${px} ${trackY - 12}`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.2"
                opacity="0.45"
              />
            )}
            {isActive && (
              <g>
                <path
                  d={`M ${trackLeft} ${trackY - 12} Q ${(trackLeft + px) / 2} ${arcTop} ${px} ${trackY - 12}`}
                  fill="none"
                  stroke="#0f766e"
                  strokeWidth="2.4"
                />
                {race.carrying && (
                  <path
                    d={`M ${px} ${trackY - 12} Q ${(trackLeft + px) / 2} ${arcTop - 14} ${trackLeft} ${trackY - 12}`}
                    fill="none"
                    stroke="#b45309"
                    strokeWidth="2.4"
                    strokeDasharray="5 3"
                  />
                )}
                <text
                  x={Math.max(150, Math.min(380, (trackLeft + px) / 2))}
                  y={104}
                  textAnchor="middle"
                  className={`text-[10.5px] font-bold ${race.carrying ? 'fill-amber-800' : 'fill-teal-800'}`}
                >
                  {race.carrying
                    ? `Return leg: +${pos} m  (round trip = 2 × ${pos} = ${2 * pos} m)`
                    : `Out leg to P${idx + 1}: ${pos} m`}
                </text>
              </g>
            )}
          </g>
        );
      })}

      <line x1={trackLeft - 14} y1={trackY} x2={trackRight + 16} y2={trackY} stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />

      <g transform={`translate(${trackLeft}, ${trackY})`}>
        <path d="M -14 -20 L 14 -20 L 10 0 L -10 0 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="1.8" />
        <ellipse cx="0" cy="-20" rx="14" ry="4" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
        {Array.from({ length: Math.min(race.collectedCount, 6) }, (_, idx) => (
          <circle
            key={`bpot-${idx}`}
            cx={-6 + (idx % 3) * 6}
            cy={-21 - Math.floor(idx / 3) * 4}
            r="3"
            fill="#d97706"
            stroke="#78350f"
            strokeWidth="0.7"
          />
        ))}
        <text y="18" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">0 m</text>
      </g>

      {positions.map((pos, idx) => {
        const px = X(pos);
        const picked = idx < race.collectedCount || (idx === race.activeIdx && race.carrying) || race.done;
        const labelY = staggerLabels && idx % 2 === 1 ? trackY + 31 : trackY + 18;
        return (
          <g key={`pot-${idx}`}>
            <line x1={px} y1={trackY - 4} x2={px} y2={trackY + 4} stroke="#64748b" strokeWidth="1.4" />
            {picked ? (
              <circle cx={px} cy={trackY - 8} r="4.5" fill="#f1f5f9" stroke="#0f766e" strokeWidth="1.3" strokeDasharray="2 2" />
            ) : (
              <ellipse
                cx={px}
                cy={trackY - 7}
                rx="6.5"
                ry="4.8"
                fill="#fbbf24"
                stroke="#92400e"
                strokeWidth="1.4"
              />
            )}
            <text x={px} y={labelY} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
              {pos}m
            </text>
          </g>
        );
      })}

      <g transform={`translate(${runnerX}, ${trackY - 4})`}>
        <circle cx="0" cy="-27" r="4.8" fill="#0f766e" stroke="#ffffff" strokeWidth="1.2" />
        <line x1="0" y1="-22" x2={race.dir * 2} y2="-11" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
        <line x1="0" y1="-19" x2={race.dir * 8} y2="-14" stroke="#0f766e" strokeWidth="2.2" strokeLinecap="round" />
        <line x1={race.dir * 2} y1="-11" x2={-legSpread} y2="0" stroke="#0f766e" strokeWidth="2.4" strokeLinecap="round" />
        <line x1={race.dir * 2} y1="-11" x2={legSpread} y2="0" stroke="#0f766e" strokeWidth="2.4" strokeLinecap="round" />
        {race.carrying && (
          <ellipse cx={race.dir * 10} cy="-14" rx="4.5" ry="3.2" fill="#fbbf24" stroke="#92400e" strokeWidth="1.2" />
        )}
      </g>

      <line x1="44" y1="272" x2="596" y2="272" stroke="#e2e8f0" strokeWidth="1" />
      <text x="320" y="291" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
        Round-Trip AP Ledger:  Trips {2 * a}, {2 * (a + d)}, …, {2 * maxDist} m  (each leg × 2)
      </text>
      <text x="320" y="311" textAnchor="middle" className="fill-teal-900 text-[11px] font-bold">
        Sₙ = {n}/2 × ({a} + {maxDist}) = {oneWaySum} m one-way   →   Total = 2 × {oneWaySum} = {totalDist} m
      </text>

      <Caption x={320} y={342} tone="teal">
        {`Farthest potato is at ${maxDist} m, but every potato adds an out-and-back pair (total ${totalDist} m)`}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * AP-18: Semicircle Spiral Builder
 * ============================================================================ */

export function Sim18Spiral({ preset = 'ncert13', values = {} }) {
  const isExplore = preset === 'explore';
  const r0 = preset === 'fiveArcs' ? 1 : preset === 'ncert13' ? 0.5 : (values.r0 ?? 0.5);
  const d = preset === 'fiveArcs' ? 1 : preset === 'ncert13' ? 0.5 : (values.d ?? 0.5);
  const n = preset === 'fiveArcs' ? 5 : preset === 'ncert13' ? 13 : (values.n ?? 8);
  const progress = isExplore ? 100 : (values.progress ?? 100);

  const spiral = useMemo(() => spiralArcTotal(r0, d, n), [r0, d, n]);
  const radii = spiral.radii;
  const rLast = radii[radii.length - 1] ?? r0;

  const [anim, setAnim] = useState({ key: '', drawn: n, replayToken: 0 });
  const loopMode = progress >= 45 && progress < 95 && !isExplore;
  const simKey = `${preset}-${r0}-${d}-${n}-${progress}`;

  useEffect(() => {
    if (progress <= 5) return undefined;

    let rafId = 0;
    let startTime = null;
    const duration = loopMode ? 4200 : 2400;
    const pauseMs = loopMode ? 1200 : 0;

    const tick = (now) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      if (loopMode) {
        const mod = elapsed % (duration + pauseMs);
        const frac = mod <= duration ? mod / duration : 1;
        setAnim((prev) => ({ ...prev, key: simKey, drawn: frac * n }));
        rafId = window.requestAnimationFrame(tick);
      } else {
        const frac = clamp01(elapsed / duration);
        setAnim((prev) => ({ ...prev, key: simKey, drawn: frac * n }));
        if (frac < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [simKey, progress, loopMode, n, anim.replayToken]);

  const drawnArcs = progress <= 5
    ? Math.min(2, n)
    : anim.key === simKey
      ? anim.drawn
      : n;

  const spiralCenterX = 198;
  const spiralCenterY = 180;
  const scale = Math.min(316 / Math.max(0.5, 2 * rLast + d), 244 / Math.max(0.5, 2 * rLast));
  const ax = spiralCenterX - (d * scale) / 2;
  const bx = ax + d * scale;
  const maxSpanPx = rLast * scale;
  const wideCentreGap = d * scale >= 24;

  const replaySpiral = () => {
    setAnim((prev) => ({ key: simKey, drawn: 0, replayToken: prev.replayToken + 1 }));
  };

  const activeArcIndex = Math.min(n, Math.max(1, Math.ceil(drawnArcs)));
  const activeCentreLabel = activeArcIndex % 2 === 1 ? 'A (upper)' : 'B (lower)';

  const piCoeffText = formatSigned(spiral.piCoeff);
  const approxText = spiral.approx22_7Frac?.d === 1
    ? `${spiral.approx22_7} cm`
    : `${formatFrac(spiral.approx22_7Frac)} cm (≈ ${spiral.approx22_7.toFixed(2)} cm)`;

  return (
    <Stage title={`${n} semicircle arcs · r₁ = ${r0} cm, d = ${d} cm → ${piCoeffText}π cm`}>
      <line
        x1={Math.max(24, ax - maxSpanPx - 12)}
        y1={spiralCenterY}
        x2={Math.min(374, bx + maxSpanPx + 12)}
        y2={spiralCenterY}
        stroke="#cbd5e1"
        strokeWidth="1.1"
        strokeDasharray="3 4"
      />

      {radii.map((rk, idx) => {
        const k = idx + 1;
        const frac = clamp01(drawnArcs - idx);
        if (frac <= 0) return null;

        const isUpper = k % 2 === 1;
        const cx = isUpper ? ax : bx;
        const R = rk * scale;
        const startX = isUpper ? cx + R : cx - R;
        const endX = isUpper ? cx - R : cx + R;
        const arcLen = Math.PI * R;
        const isCurrent = Math.ceil(drawnArcs) === k && drawnArcs < n;

        return (
          <path
            key={`semi-${k}`}
            d={`M ${startX.toFixed(2)} ${spiralCenterY} A ${R.toFixed(2)} ${R.toFixed(2)} 0 0 0 ${endX.toFixed(2)} ${spiralCenterY}`}
            fill="none"
            stroke={isUpper ? '#0f766e' : '#b45309'}
            strokeWidth={isCurrent ? '3.2' : '2.3'}
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={arcLen * (1 - frac)}
            opacity={isCurrent ? 1 : 0.9}
          />
        );
      })}

      <circle cx={ax} cy={spiralCenterY} r="3.6" fill="#0f766e" stroke="#ffffff" strokeWidth="1.2" />
      <circle cx={bx} cy={spiralCenterY} r="3.6" fill="#b45309" stroke="#ffffff" strokeWidth="1.2" />

      {wideCentreGap ? (
        <g>
          <text x={ax} y={spiralCenterY - 8} textAnchor="middle" className="fill-teal-800 text-[10px] font-bold">A</text>
          <text x={bx} y={spiralCenterY + 15} textAnchor="middle" className="fill-amber-800 text-[10px] font-bold">B</text>
        </g>
      ) : (
        <g>
          <line x1={ax} y1={spiralCenterY} x2={ax - 12} y2={spiralCenterY - 11} stroke="#0f766e" strokeWidth="0.9" />
          <text x={ax - 14} y={spiralCenterY - 12} textAnchor="end" className="fill-teal-800 text-[10px] font-bold">A</text>
          <line x1={bx} y1={spiralCenterY} x2={bx + 12} y2={spiralCenterY + 12} stroke="#b45309" strokeWidth="0.9" />
          <text x={bx + 14} y={spiralCenterY + 16} textAnchor="start" className="fill-amber-800 text-[10px] font-bold">B</text>
        </g>
      )}

      {progress > 5 && !loopMode && (
        <g
          transform="translate(340, 302)"
          onClick={replaySpiral}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label="Replay spiral drawing"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') replaySpiral();
          }}
        >
          <rect x="-34" y="-11" width="68" height="22" rx="11" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" />
          <text y="3.5" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">Replay</text>
        </g>
      )}

      <text x="392" y="56" className="fill-slate-600 text-[10px] font-bold uppercase tracking-wide">
        Radii &amp; Alternating Centres
      </text>
      <text x="392" y="76" className="fill-slate-800 text-[11px] font-semibold">
        r = {r0}, {r0 + d}, …, {formatSigned(rLast)} cm
      </text>
      <circle cx="397" cy="94" r="4" fill="#0f766e" />
      <text x="407" y="98" className="fill-teal-900 text-[10.5px] font-semibold">
        Centre A: odd arcs (l₁, l₃, …)
      </text>
      <circle cx="397" cy="113" r="4" fill="#b45309" />
      <text x="407" y="117" className="fill-amber-900 text-[10.5px] font-semibold">
        Centre B: even arcs (l₂, l₄, …)
      </text>
      <text x="392" y="133" className="fill-slate-600 text-[9.5px] font-semibold">
        {progress <= 5 ? 'Showing first 2 radii' : `Drawing arc ${activeArcIndex}/${n} · Centre ${activeCentreLabel}`}
      </text>

      <line x1="392" y1="145" x2="620" y2="145" stroke="#e2e8f0" strokeWidth="1" />

      <text x="392" y="165" className="fill-teal-800 text-[10px] font-bold uppercase tracking-wide">
        Exact Curved Total (π Sₙ)
      </text>
      <text x="392" y="185" className="fill-slate-700 text-[10.5px] font-semibold">
        L = π(r₁ + … + rₙ) = π × Sₙ
      </text>
      <text x="392" y="203" className="fill-slate-700 text-[10.5px] font-semibold">
        Sₙ = {n}/2 × ({r0} + {formatSigned(rLast)}) = {piCoeffText} cm
      </text>
      <text x="392" y="227" className="fill-teal-900 text-[17px] font-extrabold">
        Exact: {piCoeffText}π cm
      </text>

      <line x1="392" y1="242" x2="620" y2="242" stroke="#e2e8f0" strokeWidth="1" />

      <text x="392" y="262" className="fill-indigo-800 text-[10px] font-bold uppercase tracking-wide">
        Approx with π = 22/7
      </text>
      <text x="392" y="282" className="fill-slate-700 text-[10.5px] font-semibold">
        {formatFrac(spiral.piCoeffFrac)} × 22/7
      </text>
      <text x="392" y="305" className="fill-indigo-900 text-[15px] font-extrabold">
        {approxText}
      </text>

      <Caption x={320} y={344} tone="teal">
        Only curved semicircle arcs are summed — no straight diameter segments
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * AP-19: Optional Ex. 5.4 Engineering & Balance Challenges
 * ============================================================================ */

function OptionalLadder({ values }) {
  const progress = values.progress ?? 100;
  const spanCm = values.spanCm ?? 250;
  const spacingCm = values.spacingCm ?? 25;
  const bottomCm = values.bottomCm ?? 45;
  const topCm = values.topCm ?? 25;
  const rungs = Math.round(spanCm / spacingCm) + 1;
  const d = (topCm - bottomCm) / (rungs - 1);
  const rungLengths = apSequence(bottomCm, d, rungs);
  const totalWood = apSum(bottomCm, d, rungs);

  const yBottom = 294;
  const yTop = 64;
  const xBottom = 186;
  const xTop = 216;
  const scaleW = 3.1;

  const bottomHalf = (bottomCm * scaleW) / 2;
  const topHalf = (topCm * scaleW) / 2;

  return (
    <Stage title="Optional Ex. 5.4 · Ladder Rungs: 250 cm span, 25 cm spacing">
      <line
        x1={xBottom - bottomHalf - 6}
        y1={yBottom + 8}
        x2={xTop - topHalf - 6}
        y2={yTop - 8}
        stroke="#475569"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <line
        x1={xBottom + bottomHalf + 6}
        y1={yBottom + 8}
        x2={xTop + topHalf + 6}
        y2={yTop - 8}
        stroke="#475569"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <line x1="68" y1={yBottom} x2="68" y2={yTop} stroke="#64748b" strokeWidth="1.5" />
      <line x1="62" y1={yBottom} x2="74" y2={yBottom} stroke="#64748b" strokeWidth="1.5" />
      <line x1="62" y1={yTop} x2="74" y2={yTop} stroke="#64748b" strokeWidth="1.5" />
      <text x="60" y={(yBottom + yTop) / 2 - 4} textAnchor="end" className="fill-slate-700 text-[10px] font-bold">
        250 cm
      </text>
      <text x="60" y={(yBottom + yTop) / 2 + 10} textAnchor="end" className="fill-slate-500 text-[9px] font-semibold">
        (10 gaps)
      </text>

      {rungLengths.map((len, idx) => {
        const frac = idx / (rungs - 1);
        const y = lerp(yBottom, yTop, frac);
        const cx = lerp(xBottom, xTop, frac);
        const halfW = (len * scaleW) / 2;
        const isFirst = idx === 0;
        const isLast = idx === rungs - 1;
        const stroke = isFirst ? '#0f766e' : isLast ? '#b45309' : '#92400e';

        return (
          <g key={`rung-${idx}`}>
            <line
              x1={cx - halfW}
              y1={y}
              x2={cx + halfW}
              y2={y}
              stroke={stroke}
              strokeWidth={isFirst || isLast ? '4.8' : '3.6'}
              strokeLinecap="round"
            />
            {(isFirst || isLast || (progress >= 50 && idx % 2 === 0)) && (
              <text
                x={cx + halfW + 14}
                y={y + 3}
                className={`text-[9.5px] font-bold ${isFirst ? 'fill-teal-800' : isLast ? 'fill-amber-800' : 'fill-slate-600'}`}
              >
                {len} cm
              </text>
            )}
          </g>
        );
      })}

      <text x="374" y="62" className="fill-slate-600 text-[10px] font-bold uppercase tracking-wide">
        1. Inclusive Rung Count
      </text>
      <text x="374" y="82" className="fill-slate-800 text-[11px] font-semibold">
        Gaps = 250 / 25 = 10 gaps
      </text>
      <text x="374" y="102" className="fill-teal-900 text-[12px] font-bold">
        Rungs n = 10 + 1 = {rungs} rungs
      </text>

      <line x1="374" y1="126" x2="616" y2="126" stroke="#e2e8f0" strokeWidth="1" />

      <text x="374" y="148" className="fill-amber-800 text-[10px] font-bold uppercase tracking-wide">
        2. AP of Rung Lengths
      </text>
      <text x="374" y="168" className="fill-slate-800 text-[11px] font-semibold">
        a₁ = {bottomCm} cm,  a₁₁ = {topCm} cm,  d = {formatSigned(d)} cm
      </text>
      <text x="374" y="188" className="fill-amber-900 text-[10.5px] font-semibold">
        45, 43, 41, …, 25 cm
      </text>

      <line x1="374" y1="216" x2="616" y2="216" stroke="#e2e8f0" strokeWidth="1" />

      <text x="374" y="238" className="fill-teal-800 text-[10px] font-bold uppercase tracking-wide">
        3. Total Wood Length
      </text>
      <text x="374" y="258" className="fill-slate-700 text-[11px] font-semibold">
        S₁₁ = 11/2 × (45 + 25) = 11 × 35
      </text>
      <text x="374" y="286" className="fill-teal-900 text-[18px] font-extrabold">
        {totalWood} cm
      </text>

      <Caption x={320} y={344} tone="teal">
        Include both end rungs (10 gaps + 1 = 11 rungs) before summing the AP
      </Caption>
    </Stage>
  );
}

function OptionalHouses({ preset, values }) {
  const totalHouses = values.totalHouses ?? 49;
  const x = Math.max(2, Math.min(totalHouses - 1, Math.round(values.x ?? 35)));
  const exactBalance = houseBalanceX(totalHouses);
  const leftSum = ((x - 1) * x) / 2;
  const totalSum = (totalHouses * (totalHouses + 1)) / 2;
  const rightSum = totalSum - (x * (x + 1)) / 2;
  const diff = leftSum - rightSum;
  const balanced = diff === 0;
  const tiltDeg = Math.max(-10, Math.min(10, -diff / 60));

  const rowLeft = 36;
  const rowWidth = 568;
  const slotW = rowWidth / totalHouses;
  const houseY = 104;

  return (
    <Stage
      title={
        preset === 'explore'
          ? `Optional Ex. 5.4 · Test House x = ${x} across 1–${totalHouses}`
          : `Optional Ex. 5.4 · Houses 1–${totalHouses} balance at x = ${exactBalance.x}`
      }
    >
      <line x1="28" y1={houseY + 14} x2="612" y2={houseY + 14} stroke="#94a3b8" strokeWidth="2" />

      {Array.from({ length: totalHouses }, (_, idx) => {
        const h = idx + 1;
        const cx = rowLeft + (idx + 0.5) * slotW;
        const isPivot = h === x;
        const isLeft = h < x;
        const fill = isPivot
          ? (balanced ? '#99f6e4' : '#fde68a')
          : isLeft
            ? '#ccfbf1'
            : '#e0e7ff';
        const stroke = isPivot
          ? (balanced ? '#0f766e' : '#b45309')
          : isLeft
            ? '#0f766e'
            : '#4338ca';
        const bw = isPivot ? 14 : Math.max(6, slotW - 2.6);
        const bh = isPivot ? 22 : 14;
        const by = houseY + 14 - bh;

        return (
          <g key={`house-${h}`}>
            <polygon
              points={`${cx - bw / 2 - 1},${by} ${cx},${by - (isPivot ? 9 : 6)} ${cx + bw / 2 + 1},${by}`}
              fill={stroke}
            />
            <rect
              x={cx - bw / 2}
              y={by}
              width={bw}
              height={bh}
              fill={fill}
              stroke={stroke}
              strokeWidth={isPivot ? '1.8' : '0.9'}
            />
          </g>
        );
      })}

      <text x={rowLeft + 6} y={houseY + 32} textAnchor="start" className="fill-teal-800 text-[10px] font-bold">
        Left: 1..{x - 1}
      </text>
      <text
        x={Math.max(120, Math.min(520, rowLeft + (x - 0.5) * slotW))}
        y={62}
        textAnchor="middle"
        className={`text-[11px] font-extrabold ${balanced ? 'fill-teal-800' : 'fill-amber-800'}`}
      >
        x = {x} (excluded)
      </text>
      <text x={rowLeft + rowWidth - 6} y={houseY + 32} textAnchor="end" className="fill-indigo-800 text-[10px] font-bold">
        Right: {x + 1}..{totalHouses}
      </text>

      <text
        x={320}
        y={170}
        textAnchor="middle"
        className={`text-[12px] font-bold ${balanced ? 'fill-teal-800' : 'fill-amber-800'}`}
      >
        {balanced ? 'Balanced! S₃₄ = S₄₉ − S₃₅ = 595' : `Imbalance: ${diff > 0 ? `Left +${diff}` : `Right +${-diff}`}`}
      </text>

      <g transform="translate(320, 266)">
        <polygon points="0,0 -18,32 18,32" fill="#334155" />
        <g transform={`rotate(${tiltDeg})`}>
          <line x1="-165" y1="0" x2="165" y2="0" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <g transform="translate(-165, -24)">
            <rect x="-78" y="-22" width="156" height="44" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.8" />
            <text y="-3" textAnchor="middle" className="fill-teal-900 text-[10.5px] font-bold">
              Left S_{x - 1}
            </text>
            <text y="14" textAnchor="middle" className="fill-slate-900 text-[13px] font-extrabold">
              {leftSum}
            </text>
          </g>
          <g transform="translate(165, -24)">
            <rect x="-78" y="-22" width="156" height="44" rx="8" fill="#e0e7ff" stroke="#4338ca" strokeWidth="1.8" />
            <text y="-3" textAnchor="middle" className="fill-indigo-900 text-[10.5px] font-bold">
              Right S₄₉ − S_{x}
            </text>
            <text y="14" textAnchor="middle" className="fill-slate-900 text-[13px] font-extrabold">
              {rightSum}
            </text>
          </g>
        </g>
      </g>

      <Caption x={320} y={344} tone={balanced ? 'teal' : 'amber'}>
        {balanced
          ? 'x² = 49 × 50 / 2 = 1225 → x = 35 leaves 595 on both sides'
          : `House ${x} is excluded: compare S_${x - 1} (${leftSum}) against S₄₉ − S_${x} (${rightSum})`}
      </Caption>
    </Stage>
  );
}

function OptionalTerrace({ values }) {
  const steps = values.steps ?? 15;
  const rise = values.rise ?? 0.25;
  const tread = values.tread ?? 0.5;
  const width = values.width ?? 50;
  const totalVol = terraceStepVolume(rise, tread, width, steps);
  const v1 = rise * tread * width;
  const vLast = steps * v1;

  const ox = 52;
  const oy = 290;
  const dxTread = 12.2;
  const dyTread = -3.8;
  const dyRise = 8.4;
  const dxWidth = 104;
  const dyWidth = -46;

  return (
    <Stage title="Optional Ex. 5.4 · Concrete Terrace: 15 steps, 750 m³ volume">
      {Array.from({ length: steps }, (_, revIdx) => {
        const k = steps - revIdx;
        const x0 = ox + (k - 1) * dxTread;
        const yBase = oy + (k - 1) * dyTread;
        const h = k * dyRise;
        const x1 = x0 + dxTread;
        const yFrontTop = yBase - h;
        const yBackTop = yFrontTop + dyTread;

        const isEdge = k === 1 || k === steps;
        const frontFill = isEdge ? '#99f6e4' : '#cbd5e1';
        const topFill = isEdge ? '#ccfbf1' : '#f1f5f9';
        const sideFill = isEdge ? '#0f766e' : '#94a3b8';

        const frontPts = `${x0},${yBase} ${x1},${yBase + dyTread} ${x1},${yBackTop} ${x0},${yFrontTop}`;
        const topPts = `${x0},${yFrontTop} ${x1},${yBackTop} ${x1 + dxWidth},${yBackTop + dyWidth} ${x0 + dxWidth},${yFrontTop + dyWidth}`;
        const sidePts = `${x1},${yBase + dyTread} ${x1 + dxWidth},${yBase + dyTread + dyWidth} ${x1 + dxWidth},${yBackTop + dyWidth} ${x1},${yBackTop}`;

        return (
          <g key={`step-${k}`}>
            <polygon points={sidePts} fill={sideFill} stroke="#475569" strokeWidth="0.9" />
            <polygon points={topPts} fill={topFill} stroke="#475569" strokeWidth="0.9" />
            <polygon points={frontPts} fill={frontFill} stroke="#475569" strokeWidth="0.9" />
          </g>
        );
      })}

      <text x="54" y="308" textAnchor="start" className="fill-slate-700 text-[9.5px] font-bold">
        1/2 m tread · 1/4 m rise (Step 1)
      </text>
      <text x="292" y="216" textAnchor="start" className="fill-teal-900 text-[10px] font-bold">
        50 m width
      </text>
      <text x="158" y="64" textAnchor="middle" className="fill-teal-900 text-[10px] font-bold">
        Step 15 height = 15 × 1/4 m
      </text>

      <text x="392" y="62" className="fill-amber-800 text-[10px] font-bold uppercase tracking-wide">
        Area vs 3D Volume
      </text>
      <text x="392" y="82" className="fill-slate-800 text-[10.5px] font-semibold">
        Step k area = (1/2) × (k/4) m²
      </text>
      <text x="392" y="101" className="fill-amber-900 text-[10.5px] font-bold">
        Multiply by 50 m width → Volume (m³)
      </text>
      <text x="392" y="118" className="fill-slate-600 text-[9.5px] font-semibold">
        Each concrete strip is a 3D prism
      </text>

      <line x1="392" y1="134" x2="618" y2="134" stroke="#e2e8f0" strokeWidth="1" />

      <text x="392" y="154" className="fill-slate-600 text-[10px] font-bold uppercase tracking-wide">
        Volume AP (m³)
      </text>
      <text x="392" y="174" className="fill-slate-800 text-[10.5px] font-semibold">
        V₁ = (1/4)(1/2)(50) = {v1} m³
      </text>
      <text x="392" y="193" className="fill-slate-800 text-[10.5px] font-semibold">
        V₂ = 12.5 m³, …, V₁₅ = {vLast} m³
      </text>

      <line x1="392" y1="218" x2="618" y2="218" stroke="#e2e8f0" strokeWidth="1" />

      <text x="392" y="238" className="fill-teal-800 text-[10px] font-bold uppercase tracking-wide">
        Total Concrete (S₁₅)
      </text>
      <text x="392" y="258" className="fill-slate-700 text-[10.5px] font-semibold">
        S₁₅ = 15/2 × ({v1} + {vLast}) = 15/2 × 100
      </text>
      <text x="392" y="286" className="fill-teal-900 text-[19px] font-extrabold">
        {totalVol} m³
      </text>

      <Caption x={320} y={344} tone="teal">
        15 stepped concrete blocks form the AP 6.25, 12.5, …, 93.75 m³ summing to 750 m³
      </Caption>
    </Stage>
  );
}

export function Sim19OptionalApps({ preset = 'ladder', values = {} }) {
  if (preset === 'ladder') return <OptionalLadder values={values} />;
  if (preset === 'terrace') return <OptionalTerrace values={values} />;
  return <OptionalHouses preset={preset} values={values} />;
}
