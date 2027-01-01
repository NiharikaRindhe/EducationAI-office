import { useState } from 'react';
import { Play, RotateCcw, StepForward } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch13Art';
import { lcm, firstNCommonMultiples, CM_PAIRS } from './ch13Configs';

const LANE_PAIRS = [
  [3, 4],
  [3, 6],
  [4, 6],
  [6, 8],
];

const RACE_TARGETS = [8, 10, 12, 24];
const RABBIT_JUMP = 4;
const DEER_JUMP = 6;
const ROAD_MAX = 24;

function buildJumpPositions(step, end) {
  const out = [];
  for (let v = step; v <= end; v += step) out.push(v);
  return out;
}

function buildTableLayout(values, startY, boxHeight) {
  const cols = 10;
  const rows = Math.ceil(values.length / cols);
  const gapX = 3;
  const gapY = 3;
  const leftX = 72;
  const availW = 656;
  const cellW = (availW - (cols - 1) * gapX) / cols;
  const maxCellH = rows === 1 ? 42 : rows === 2 ? 32 : rows === 3 ? 24 : 18.5;
  const innerH = boxHeight - 12;
  const cellH = Math.min(maxCellH, (innerH - (rows - 1) * gapY) / rows);
  const totalGridH = rows * cellH + (rows - 1) * gapY;
  const gridTop = startY + (boxHeight - totalGridH) / 2;
  const fontSize = rows <= 2 ? 12 : rows === 3 ? 11 : 10;

  return { cols, cellW, cellH, gapX, gapY, leftX, gridTop, fontSize };
}

export default function S02JumpTracksMultiplesSim() {
  const [mode, setMode] = useState('lanes');

  // Mode 1: Jump Lanes
  const [lanePairIdx, setLanePairIdx] = useState(0);
  const [posA, setPosA] = useState(0);
  const [posB, setPosB] = useState(0);

  // Mode 2: 9 Pair Table
  const [tablePairIdx, setTablePairIdx] = useState(0);

  // Mode 3: Robby & Deeku
  const [target, setTarget] = useState(12);
  const [round, setRound] = useState(0);

  const [tip, setTip] = useState(null);

  function switchMode(nextMode) {
    setMode(nextMode);
    setTip(null);
  }

  // --- Mode 1 calculations ---
  const [laneA, laneB] = LANE_PAIRS[lanePairIdx];
  const laneLCM = lcm(laneA, laneB);
  const laneFiveCM = firstNCommonMultiples(laneA, laneB, 5);
  const laneMax = laneLCM * 5;
  const jumpsA = buildJumpPositions(laneA, posA);
  const jumpsB = buildJumpPositions(laneB, posB);
  const reachedMatches = laneFiveCM.filter((m) => m <= posA && m <= posB);

  function selectLanePair(idx) {
    const [na, nb] = LANE_PAIRS[idx];
    setLanePairIdx(idx);
    setPosA(0);
    setPosB(0);
    if (nb % na === 0) {
      setTip({
        tone: 'info',
        title: 'Nested',
        text: `Every ${nb} landing also matches ${na} (since ${nb} is a multiple of ${na}).`,
      });
    } else {
      setTip(null);
    }
  }

  function stepLane() {
    let nextA = posA;
    let nextB = posB;
    if (posA >= laneMax && posB >= laneMax) return;
    if (posA === posB) {
      nextA = Math.min(laneMax, posA + laneA);
      nextB = Math.min(laneMax, posB + laneB);
    } else if (posA < posB) {
      nextA = Math.min(laneMax, posA + laneA);
    } else {
      nextB = Math.min(laneMax, posB + laneB);
    }
    setPosA(nextA);
    setPosB(nextB);

    const prevReached = laneFiveCM.filter((m) => m <= posA && m <= posB).length;
    const nowReached = laneFiveCM.filter((m) => m <= nextA && m <= nextB);
    if (nowReached.length > prevReached) {
      const hit = nowReached[nowReached.length - 1];
      setTip({
        tone: 'aha',
        title: 'Match',
        text:
          laneB % laneA === 0
            ? `Match at ${hit} — every ${laneB} landing hits ${laneA}.`
            : `Both land on ${hit}! Positive matches: ${nowReached.join(', ')}.`,
      });
    }
  }

  function runFiveMatches() {
    setPosA(laneMax);
    setPosB(laneMax);
    setTip({
      tone: 'aha',
      title: '5 Matches',
      text:
        laneB % laneA === 0
          ? `Every ${laneB} landing matches ${laneA}: ${laneFiveCM.join(', ')}.`
          : `First 5 positive common multiples: ${laneFiveCM.join(', ')} (0 excluded).`,
    });
  }

  function resetLane() {
    setPosA(0);
    setPosB(0);
    setTip(null);
  }

  // --- Mode 2 calculations ---
  const [tblA, tblB] = CM_PAIRS[tablePairIdx];
  const tblLCM = lcm(tblA, tblB);
  const tblFiveCM = firstNCommonMultiples(tblA, tblB, 5);
  const tblCMSet = new Set(tblFiveCM);
  const tblFifth = tblFiveCM[4];
  const prodsA = buildJumpPositions(tblA, tblFifth);
  const prodsB = buildJumpPositions(tblB, tblFifth);
  const layoutA = buildTableLayout(prodsA, 48, 92);
  const layoutB = buildTableLayout(prodsB, 148, 92);

  function selectTablePair(idx) {
    const [na, nb] = CM_PAIRS[idx];
    const five = firstNCommonMultiples(na, nb, 5);
    const maxCount = five[4] / na;
    setTablePairIdx(idx);
    if (nb % na === 0) {
      setTip({
        tone: 'aha',
        title: 'Nested',
        text: `Every multiple of ${nb} is also a multiple of ${na}: ${five.join(', ')}.`,
      });
    } else if (maxCount > 10) {
      setTip({
        tone: 'info',
        title: 'Extended',
        text: `Extended past ×10 (to ${na}×${maxCount} = ${five[4]}) to catch all 5 common multiples.`,
      });
    } else {
      setTip({
        tone: 'aha',
        title: 'LCM',
        text: `LCM of ${na} & ${nb} is ${lcm(na, nb)} → 5th match at ${five[4]}.`,
      });
    }
  }

  // --- Mode 3 calculations ---
  const robbyPos = Math.min(Math.ceil(target / RABBIT_JUMP) * RABBIT_JUMP, RABBIT_JUMP * round);
  const deekuPos = Math.min(Math.ceil(target / DEER_JUMP) * DEER_JUMP, DEER_JUMP * round);
  const robbyDone = robbyPos >= target;
  const deekuDone = deekuPos >= target;
  const robbyHit = robbyDone && robbyPos === target;
  const deekuHit = deekuDone && deekuPos === target;
  const bothDone = robbyDone && deekuDone;

  function selectTarget(nextTarget) {
    setTarget(nextTarget);
    setRound(0);
    setTip(null);
  }

  function jumpOneRound() {
    if (bothDone) return;
    const nextRound = round + 1;
    const nextR = Math.min(Math.ceil(target / RABBIT_JUMP) * RABBIT_JUMP, RABBIT_JUMP * nextRound);
    const nextD = Math.min(Math.ceil(target / DEER_JUMP) * DEER_JUMP, DEER_JUMP * nextRound);
    setRound(nextRound);

    const rDone = nextR >= target;
    const dDone = nextD >= target;
    if (rDone && dDone) {
      const rExact = nextR === target;
      const dExact = nextD === target;
      if (rExact && dExact) {
        const dRounds = target / DEER_JUMP;
        const rRounds = target / RABBIT_JUMP;
        setTip({
          tone: 'aha',
          title: 'Exact',
          text: `Both hit ${target}! Deeku arrives in ${dRounds} jumps, Robby in ${rRounds}.`,
        });
      } else if (!rExact && !dExact) {
        setTip({
          tone: 'oops',
          title: 'Missed',
          text: `Both overshoot ${target} (Robby → ${nextR}, Deeku → ${nextD}).`,
        });
      } else {
        setTip({
          tone: 'aha',
          title: 'Result',
          text: rExact
            ? `Robby hits ${target} (✓); Deeku overshoots to ${nextD} (✗).`
            : `Deeku hits ${target} (✓); Robby overshoots to ${nextR} (✗).`,
        });
      }
    }
  }

  function resetRace() {
    setRound(0);
    setTip(null);
  }

  // Coordinate mappers
  const laneX0 = 66;
  const laneW = 660;
  const mapLaneX = (val) => laneX0 + (val / laneMax) * laneW;
  const laneTickStep =
    laneMax <= 30 ? 3 : laneMax <= 60 ? 6 : 12;

  const roadX0 = 56;
  const roadW = 648;
  const mapRoadX = (val) => roadX0 + (val / ROAD_MAX) * roadW;

  const robbyArcs = buildJumpPositions(RABBIT_JUMP, robbyPos);
  const deekuArcs = buildJumpPositions(DEER_JUMP, deekuPos);

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Pill active={mode === 'lanes'} onClick={() => switchMode('lanes')}>
          Jump Lanes
        </Pill>
        <Pill active={mode === 'table'} onClick={() => switchMode('table')}>
          9 Pair Table
        </Pill>
        <Pill active={mode === 'race'} onClick={() => switchMode('race')}>
          Robby &amp; Deeku
        </Pill>
      </div>

      <Scene>
        <svg
          viewBox="0 0 760 280"
          className="block h-auto w-full select-none"
          role="img"
          aria-label={
            mode === 'lanes'
              ? `Parallel jump lanes for ${laneA} and ${laneB}`
              : mode === 'table'
              ? `Multiplication tables for ${tblA} and ${tblB} highlighting 5 common multiples`
              : `Robby and Deeku jumping toward food at ${target}`
          }
        >
          {mode === 'lanes' && (
            <g>
              {/* Header */}
              <rect x="20" y="12" width="720" height="28" rx="8" fill="#f1f5f9" />
              <text x="34" y="30" fontSize="12.5" fontWeight="700" fill="#0f172a">
                {`Jump pair: ${laneA} & ${laneB}`}
              </text>
              <text
                x="180"
                y="30"
                fontSize="11.5"
                fontWeight="700"
                fill="#0f766e"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`LCM = ${laneLCM}`}
              </text>
              {laneB % laneA === 0 && (
                <text x="726" y="30" textAnchor="end" fontSize="11" fontWeight="700" fill="#047857">
                  {`Every ${laneB} landing matches ${laneA}`}
                </text>
              )}

              {/* Lane container */}
              <rect x="20" y="48" width="720" height="184" rx="12" fill="#ffffff" stroke="#e2e8f0" />

              {/* Common multiple match beams */}
              {reachedMatches.map((m) => {
                const mx = mapLaneX(m);
                return (
                  <g key={`beam-${m}`}>
                    <line
                      x1={mx}
                      y1="82"
                      x2={mx}
                      y2="206"
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <rect x={mx - 15} y="135" width="30" height="18" rx="9" fill="#059669" />
                    <text
                      x={mx}
                      y="148"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="800"
                      fill="#ffffff"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {m}
                    </text>
                  </g>
                );
              })}

              {/* Lane A track (y=108) */}
              <text
                x="32"
                y="112"
                fontSize="12"
                fontWeight="800"
                fill="#0f766e"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`+${laneA}`}
              </text>
              <line x1={laneX0} y1="108" x2={laneX0 + laneW} y2="108" stroke="#cbd5e1" strokeWidth="2.5" />

              {/* Lane B track (y=198) */}
              <text
                x="32"
                y="202"
                fontSize="12"
                fontWeight="800"
                fill="#c2410c"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`+${laneB}`}
              </text>
              <line x1={laneX0} y1="198" x2={laneX0 + laneW} y2="198" stroke="#cbd5e1" strokeWidth="2.5" />

              {/* Ticks */}
              {Array.from({ length: Math.floor(laneMax / laneTickStep) + 1 }, (_, i) => {
                const v = i * laneTickStep;
                const tx = mapLaneX(v);
                const isZero = v === 0;
                const showLbl = isZero || v % (laneTickStep * 2) === 0 || v % laneLCM === 0;
                return (
                  <g key={`tk-${v}`}>
                    <line x1={tx} y1="104" x2={tx} y2="112" stroke="#94a3b8" strokeWidth="1" />
                    <line x1={tx} y1="194" x2={tx} y2="202" stroke="#94a3b8" strokeWidth="1" />
                    {showLbl && (
                      <text
                        x={tx}
                        y="222"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight={isZero ? '700' : '500'}
                        fill="#64748b"
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      >
                        {v}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Jump arcs Lane A */}
              {jumpsA.map((end) => {
                const start = end - laneA;
                const x1 = mapLaneX(start);
                const x2 = mapLaneX(end);
                const mx = (x1 + x2) / 2;
                const arcH = Math.min(34, Math.max(16, (x2 - x1) * 0.55));
                const isMatch = end > 0 && end % laneLCM === 0 && end <= posB;
                return (
                  <g key={`a-${end}`}>
                    <path
                      d={`M ${x1} 108 Q ${mx} ${108 - arcH} ${x2} 108`}
                      fill="none"
                      stroke="#0d9488"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle
                      cx={x2}
                      cy="108"
                      r={isMatch ? 5 : 3.2}
                      fill={isMatch ? '#059669' : '#0d9488'}
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                  </g>
                );
              })}

              {/* Jump arcs Lane B */}
              {jumpsB.map((end) => {
                const start = end - laneB;
                const x1 = mapLaneX(start);
                const x2 = mapLaneX(end);
                const mx = (x1 + x2) / 2;
                const arcH = Math.min(34, Math.max(16, (x2 - x1) * 0.55));
                const isMatch = end > 0 && end % laneLCM === 0 && end <= posA;
                return (
                  <g key={`b-${end}`}>
                    <path
                      d={`M ${x1} 198 Q ${mx} ${198 - arcH} ${x2} 198`}
                      fill="none"
                      stroke="#ea580c"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle
                      cx={x2}
                      cy="198"
                      r={isMatch ? 5 : 3.2}
                      fill={isMatch ? '#059669' : '#ea580c'}
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                  </g>
                );
              })}

              {/* Current markers */}
              <circle cx={mapLaneX(posA)} cy="108" r="7" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />
              <circle cx={mapLaneX(posB)} cy="198" r="7" fill="#c2410c" stroke="#ffffff" strokeWidth="2" />

              {/* Footer: positive common multiples (0 excluded) */}
              <rect x="20" y="242" width="720" height="28" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
              <text x="34" y="260" fontSize="11.5" fontWeight="700" fill="#475569">
                Positive common multiples:
              </text>
              {laneFiveCM.map((m, idx) => {
                const bx = 206 + idx * 54;
                const lit = m <= posA && m <= posB;
                return (
                  <g key={`cm-${m}`}>
                    <rect
                      x={bx}
                      y="246"
                      width="46"
                      height="20"
                      rx="10"
                      fill={lit ? '#059669' : '#e2e8f0'}
                    />
                    <text
                      x={bx + 23}
                      y="260"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="800"
                      fill={lit ? '#ffffff' : '#64748b'}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {m}
                    </text>
                  </g>
                );
              })}
              <text x="726" y="260" textAnchor="end" fontSize="11" fontWeight="600" fill="#64748b">
                0 excluded
              </text>
            </g>
          )}

          {mode === 'table' && (
            <g>
              {/* Header */}
              <rect x="20" y="12" width="720" height="28" rx="8" fill="#f1f5f9" />
              <text x="34" y="30" fontSize="12.5" fontWeight="700" fill="#0f172a">
                {`Pair: ${tblA} & ${tblB}`}
              </text>
              <text
                x="140"
                y="30"
                fontSize="11.5"
                fontWeight="700"
                fill="#0f766e"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`LCM = ${tblLCM}`}
              </text>
              <text x="726" y="30" textAnchor="end" fontSize="11" fontWeight="600" fill="#475569">
                {`Up to ${tblA}×${prodsA.length} & ${tblB}×${prodsB.length} = ${tblFifth}`}
              </text>

              {/* Strip A container */}
              <rect x="20" y="48" width="720" height="92" rx="12" fill="#ffffff" stroke="#e2e8f0" />
              <text
                x="46"
                y="90"
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill="#0f766e"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`×${tblA}`}
              </text>
              <text x="46" y="106" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#64748b">
                {`1..${prodsA.length}`}
              </text>
              {prodsA.map((val, idx) => {
                const r = Math.floor(idx / layoutA.cols);
                const c = idx % layoutA.cols;
                const x = layoutA.leftX + c * (layoutA.cellW + layoutA.gapX);
                const y = layoutA.gridTop + r * (layoutA.cellH + layoutA.gapY);
                const isCM = tblCMSet.has(val);
                return (
                  <g key={`ta-${val}`}>
                    <rect
                      x={x}
                      y={y}
                      width={layoutA.cellW}
                      height={layoutA.cellH}
                      rx="5"
                      fill={isCM ? '#059669' : '#f1f5f9'}
                      stroke={isCM ? '#047857' : '#e2e8f0'}
                      strokeWidth="1"
                    />
                    <text
                      x={x + layoutA.cellW / 2}
                      y={y + layoutA.cellH / 2 + layoutA.fontSize * 0.36}
                      textAnchor="middle"
                      fontSize={layoutA.fontSize}
                      fontWeight={isCM ? '800' : '600'}
                      fill={isCM ? '#ffffff' : '#334155'}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Strip B container */}
              <rect x="20" y="148" width="720" height="92" rx="12" fill="#ffffff" stroke="#e2e8f0" />
              <text
                x="46"
                y="190"
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill="#c2410c"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`×${tblB}`}
              </text>
              <text x="46" y="206" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#64748b">
                {`1..${prodsB.length}`}
              </text>
              {prodsB.map((val, idx) => {
                const r = Math.floor(idx / layoutB.cols);
                const c = idx % layoutB.cols;
                const x = layoutB.leftX + c * (layoutB.cellW + layoutB.gapX);
                const y = layoutB.gridTop + r * (layoutB.cellH + layoutB.gapY);
                const isCM = tblCMSet.has(val);
                return (
                  <g key={`tb-${val}`}>
                    <rect
                      x={x}
                      y={y}
                      width={layoutB.cellW}
                      height={layoutB.cellH}
                      rx="5"
                      fill={isCM ? '#059669' : '#fff7ed'}
                      stroke={isCM ? '#047857' : '#fed7aa'}
                      strokeWidth="1"
                    />
                    <text
                      x={x + layoutB.cellW / 2}
                      y={y + layoutB.cellH / 2 + layoutB.fontSize * 0.36}
                      textAnchor="middle"
                      fontSize={layoutB.fontSize}
                      fontWeight={isCM ? '800' : '600'}
                      fill={isCM ? '#ffffff' : '#7c2d12'}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Footer */}
              <rect x="20" y="246" width="720" height="26" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
              <text x="34" y="263" fontSize="11.5" fontWeight="700" fill="#475569">
                5 common multiples:
              </text>
              {tblFiveCM.map((m, idx) => {
                const bx = 170 + idx * 60;
                return (
                  <g key={`tcm-${m}`}>
                    <rect x={bx} y="250" width="52" height="18" rx="9" fill="#059669" />
                    <text
                      x={bx + 26}
                      y="263"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="800"
                      fill="#ffffff"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {m}
                    </text>
                  </g>
                );
              })}
              <text x="726" y="263" textAnchor="end" fontSize="11" fontWeight="600" fill="#64748b">
                {prodsA.length > 10 ? 'Not capped at ×10' : 'Within ×10'}
              </text>
            </g>
          )}

          {mode === 'race' && (
            <g>
              {/* Header */}
              <rect x="20" y="12" width="720" height="28" rx="8" fill="#f1f5f9" />
              <text x="34" y="30" fontSize="12.5" fontWeight="700" fill="#0f172a">
                {`Target food: ${target}`}
              </text>
              <text
                x="160"
                y="30"
                fontSize="11.5"
                fontWeight="700"
                fill="#0f766e"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`Round ${round}`}
              </text>
              <rect x="526" y="16" width="200" height="20" rx="10" fill="#e2e8f0" />
              <text x="626" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
                Equal jump duration assumed
              </text>

              {/* Road backdrop */}
              <rect x="20" y="48" width="720" height="184" rx="12" fill="#f8fafc" stroke="#e2e8f0" />

              {/* Target vertical beacon */}
              <line
                x1={mapRoadX(target)}
                y1="62"
                x2={mapRoadX(target)}
                y2="210"
                stroke="#059669"
                strokeWidth="2.5"
                strokeDasharray="5 3"
              />
              <rect x={mapRoadX(target) - 26} y="54" width="52" height="18" rx="9" fill="#059669" />
              <text
                x={mapRoadX(target)}
                y="67"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="800"
                fill="#ffffff"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`FOOD ${target}`}
              </text>

              {/* Cobbled road stones 0..24 */}
              <rect x={roadX0 - 12} y="138" width={roadW + 24} height="30" rx="10" fill="#e2e8f0" stroke="#cbd5e1" />
              {Array.from({ length: ROAD_MAX + 1 }, (_, n) => {
                const cx = mapRoadX(n);
                const isTarget = n === target;
                return (
                  <g key={`cob-${n}`}>
                    <rect
                      x={cx - 11}
                      y="142"
                      width="22"
                      height="22"
                      rx="6"
                      fill={isTarget ? '#d1fae5' : n % 2 === 0 ? '#f1f5f9' : '#e5e7eb'}
                      stroke={isTarget ? '#059669' : '#cbd5e1'}
                      strokeWidth={isTarget ? 1.8 : 0.8}
                    />
                    <text
                      x={cx}
                      y="157"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight={isTarget ? '800' : '600'}
                      fill={isTarget ? '#065f46' : '#475569'}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {n}
                    </text>
                  </g>
                );
              })}

              {/* Robby arcs (top, +4) */}
              {robbyArcs.map((end) => {
                const x1 = mapRoadX(end - RABBIT_JUMP);
                const x2 = mapRoadX(end);
                const mx = (x1 + x2) / 2;
                const hit = end === target;
                const over = end > target;
                return (
                  <path
                    key={`ra-${end}`}
                    d={`M ${x1} 124 Q ${mx} 86 ${x2} 124`}
                    fill="none"
                    stroke={hit ? '#059669' : over ? '#d97706' : '#0d9488'}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Deeku arcs (bottom, +6) */}
              {deekuArcs.map((end) => {
                const x1 = mapRoadX(end - DEER_JUMP);
                const x2 = mapRoadX(end);
                const mx = (x1 + x2) / 2;
                const hit = end === target;
                const over = end > target;
                return (
                  <path
                    key={`da-${end}`}
                    d={`M ${x1} 182 Q ${mx} 220 ${x2} 182`}
                    fill="none"
                    stroke={hit ? '#059669' : over ? '#d97706' : '#ea580c'}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Robby (Rabbit) badge on top lane */}
              <g transform={`translate(${mapRoadX(robbyPos)}, 118)`}>
                <ellipse cx="-4" cy="-12" rx="3" ry="7" fill="#0d9488" />
                <ellipse cx="4" cy="-12" rx="3" ry="7" fill="#0d9488" />
                <circle
                  cx="0"
                  cy="0"
                  r="10"
                  fill={robbyDone ? (robbyHit ? '#059669' : '#d97706') : '#0f766e'}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {robbyDone ? (robbyHit ? '✓' : '✗') : 'R'}
                </text>
              </g>

              {/* Deeku (Deer) badge on bottom lane */}
              <g transform={`translate(${mapRoadX(deekuPos)}, 188)`}>
                <path
                  d="M -6 -8 L -11 -16 M -8 -12 L -5 -16 M 6 -8 L 11 -16 M 8 -12 L 5 -16"
                  stroke="#9a3412"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="10"
                  fill={deekuDone ? (deekuHit ? '#059669' : '#d97706') : '#c2410c'}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {deekuDone ? (deekuHit ? '✓' : '✗') : 'D'}
                </text>
              </g>

              {/* Status footer */}
              <rect x="20" y="242" width="720" height="28" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
              <text
                x="36"
                y="260"
                fontSize="11.5"
                fontWeight="700"
                fill={robbyDone ? (robbyHit ? '#047857' : '#b45309') : '#0f766e'}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`Robby (+4): ${robbyPos}${robbyDone ? (robbyHit ? ' ✓ exact' : ' ✗ overshoot') : ''}`}
              </text>
              <text
                x="724"
                y="260"
                textAnchor="end"
                fontSize="11.5"
                fontWeight="700"
                fill={deekuDone ? (deekuHit ? '#047857' : '#b45309') : '#c2410c'}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`Deeku (+6): ${deekuPos}${deekuDone ? (deekuHit ? ' ✓ exact' : ' ✗ overshoot') : ''}`}
              </text>
            </g>
          )}
        </svg>
      </Scene>

      <div className="flex min-h-[2.25rem] items-center justify-center">
        {tip ? (
          <CoachTip tone={tip.tone} title={tip.title}>
            {tip.text}
          </CoachTip>
        ) : null}
      </div>

      {mode === 'lanes' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="flex flex-wrap items-center gap-1">
            {LANE_PAIRS.map(([a, b], idx) => (
              <Pill
                key={`${a}-${b}`}
                active={lanePairIdx === idx}
                onClick={() => selectLanePair(idx)}
              >
                {`${a} & ${b}`}
              </Pill>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={posA >= laneMax && posB >= laneMax}
              onClick={stepLane}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-teal-700 bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
              Step +1
            </button>
            <button
              type="button"
              disabled={posA >= laneMax && posB >= laneMax}
              onClick={runFiveMatches}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-emerald-700 bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              Run 5 Matches
            </button>
            <button
              type="button"
              onClick={resetLane}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      )}

      {mode === 'table' && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {CM_PAIRS.map(([a, b], idx) => (
            <Pill
              key={`${a}-${b}`}
              active={tablePairIdx === idx}
              onClick={() => selectTablePair(idx)}
            >
              {`${a}/${b}`}
            </Pill>
          ))}
        </div>
      )}

      {mode === 'race' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="flex items-center gap-1">
            {RACE_TARGETS.map((t) => (
              <Pill key={t} active={target === t} onClick={() => selectTarget(t)}>
                {t}
              </Pill>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={bothDone}
              onClick={jumpOneRound}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-teal-700 bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
              Jump +1 Round
            </button>
            <button
              type="button"
              onClick={resetRace}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      )}
    </LabShell>
  );
}
