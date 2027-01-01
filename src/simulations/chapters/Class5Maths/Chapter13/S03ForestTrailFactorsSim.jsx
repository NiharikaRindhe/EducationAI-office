import { useEffect, useState } from 'react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch13Art';
import { CF_PAIRS, getCommonFactors, getFactors } from './ch13Configs';

const TRAIL_MAX = 60;

const TRAIL_PRESETS = [
  {
    id: 'step2',
    label: '2-Step (4,12,14,50)',
    step: 2,
    step2: null,
    targets: [4, 12, 14, 50],
  },
  {
    id: 'step3',
    label: '3-Step (9,21,39,57)',
    step: 3,
    step2: null,
    targets: [9, 21, 39, 57],
  },
  {
    id: 'step5v10',
    label: '5 vs 10 (0–60)',
    step: 5,
    step2: 10,
    targets: [],
  },
  {
    id: 'step4',
    label: '4-Step Targets (10,16,27,36,48)',
    step: 4,
    step2: null,
    targets: [10, 16, 27, 36, 48],
  },
];

// Serpentine 6x10 trail coordinates for 1..60, with 0 placed cleanly left of 1
const CELL_W = 60;
const CELL_H = 34;
const GAP_X = 4;
const GAP_Y = 8;
const GRID_X = 72;
const GRID_Y = 44;

function getTileRect(n) {
  if (n === 0) {
    return { x: 18, y: GRID_Y, w: 42, h: CELL_H, cx: 39, cy: GRID_Y + CELL_H / 2 };
  }
  const idx = n - 1;
  const row = Math.floor(idx / 10);
  const colInRow = idx % 10;
  const col = row % 2 === 0 ? colInRow : 9 - colInRow;
  const x = GRID_X + col * (CELL_W + GAP_X);
  const y = GRID_Y + row * (CELL_H + GAP_Y);
  return { x, y, w: CELL_W, h: CELL_H, cx: x + CELL_W / 2, cy: y + CELL_H / 2 };
}

function getTestCandidates(a, b) {
  if (a === 24 && b === 36) return [2, 3, 4, 6, 8, 9, 12];
  const union = Array.from(new Set([...getFactors(a), ...getFactors(b)])).sort((x, y) => x - y);
  if (union.length <= 7) return union;
  const common = getCommonFactors(a, b);
  const nonCommon = union.filter((d) => !common.includes(d));
  const picked = new Set([...common.slice(-3), ...nonCommon.slice(0, 4)]);
  if (picked.size < 7) {
    for (const d of union) {
      if (picked.size >= 7) break;
      picked.add(d);
    }
  }
  return Array.from(picked).sort((x, y) => x - y);
}

function TrailJumpsScene({ preset, pos }) {
  const isCompare = preset.step2 !== null;
  const targetSet = new Set(preset.targets);

  // Build serpentine connector path from 0 -> 60
  const turnConnectors = [];
  for (let row = 0; row < 5; row += 1) {
    const endN = (row + 1) * 10;
    const nextN = endN + 1;
    const p1 = getTileRect(endN);
    const p2 = getTileRect(nextN);
    const onRight = row % 2 === 0;
    const bx = onRight ? p1.x + p1.w + 13 : p1.x - 13;
    turnConnectors.push(
      `M ${onRight ? p1.x + p1.w : p1.x} ${p1.cy} Q ${bx} ${(p1.cy + p2.cy) / 2} ${
        onRight ? p2.x + p2.w : p2.x
      } ${p2.cy}`
    );
  }

  return (
    <svg
      viewBox="0 0 760 308"
      className="block h-auto w-full select-none"
      role="img"
      aria-label={`Forest trail 0 to 60 for ${preset.label}`}
    >
      {/* Legend strip */}
      <g fontSize="11" fontWeight="600" fill="#475569">
        <circle cx="28" cy="21" r="5" fill="#0f766e" />
        <text x="39" y="25">{isCompare ? '5-step' : `${preset.step}-step`}</text>
        {isCompare ? (
          <>
            <circle cx="104" cy="21" r="6" fill="none" stroke="#d97706" strokeWidth="2.5" />
            <text x="116" y="25">10-step (every 10 is a 5)</text>
          </>
        ) : (
          <>
            <rect x="98" y="15" width="12" height="12" rx="3" fill="#d1fae5" stroke="#059669" />
            <text x="115" y="25">Hit ✓</text>
            <rect x="164" y="15" width="12" height="12" rx="3" fill="#fef3c7" stroke="#d97706" />
            <text x="181" y="25">Miss ✗ (rem)</text>
          </>
        )}
        <text x="740" y="25" textAnchor="end" fill="#0f766e" fontFamily="monospace">
          Pos {pos}/{TRAIL_MAX}
        </text>
      </g>

      {/* Connector 0 -> 1 */}
      <line
        x1={60}
        y1={GRID_Y + CELL_H / 2}
        x2={GRID_X}
        y2={GRID_Y + CELL_H / 2}
        stroke="#cbd5e1"
        strokeWidth="2.5"
      />

      {/* Serpentine row turns */}
      {turnConnectors.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}

      {/* Tiles 0..60 */}
      {Array.from({ length: TRAIL_MAX + 1 }, (_, n) => {
        const r = getTileRect(n);
        const isCurrent = n === pos;
        const visited = n <= pos;
        const hitStep1 = visited && n % preset.step === 0;
        const hitStep2 = isCompare && visited && n % preset.step2 === 0;
        const isTarget = targetSet.has(n);
        const targetExact = isTarget && n % preset.step === 0;
        const targetPassed = isTarget && pos >= n;
        const rem = n % preset.step;

        let fill = '#ffffff';
        let stroke = '#e2e8f0';
        let strokeWidth = 1.25;
        let textFill = '#64748b';

        if (n === 0) {
          fill = '#f0fdfa';
          stroke = '#0f766e';
          textFill = '#0f766e';
        } else if (isCompare) {
          if (hitStep2) {
            fill = '#fef3c7';
            stroke = '#d97706';
            strokeWidth = 2;
            textFill = '#92400e';
          } else if (hitStep1) {
            fill = '#ccfbf1';
            stroke = '#0d9488';
            strokeWidth = 1.5;
            textFill = '#115e59';
          }
        } else if (isTarget) {
          if (targetPassed && targetExact) {
            fill = '#d1fae5';
            stroke = '#059669';
            strokeWidth = 2;
            textFill = '#065f46';
          } else if (targetPassed && !targetExact) {
            fill = '#fef3c7';
            stroke = '#d97706';
            strokeWidth = 2;
            textFill = '#92400e';
          } else {
            fill = '#f8fafc';
            stroke = '#64748b';
            strokeWidth = 1.6;
            textFill = '#0f172a';
          }
        } else if (hitStep1) {
          fill = '#ccfbf1';
          stroke = '#0d9488';
          strokeWidth = 1.5;
          textFill = '#115e59';
        }

        if (isCurrent && pos > 0) {
          stroke = '#0f766e';
          strokeWidth = 2.6;
        }

        return (
          <g key={n}>
            <rect
              x={r.x}
              y={r.y}
              width={r.w}
              height={r.h}
              rx="8"
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
            />
            <text
              x={r.cx}
              y={r.cy + 4.5}
              textAnchor="middle"
              fontSize={n === 0 ? '12' : '13'}
              fontWeight={isTarget || hitStep1 || hitStep2 || n === 0 ? '700' : '500'}
              fontFamily="monospace"
              fill={textFill}
            >
              {n}
            </text>

            {/* Target flag dot/badge */}
            {!isCompare && isTarget && (
              <g>
                <rect
                  x={r.x + r.w - (targetPassed && !targetExact ? 22 : 15)}
                  y={r.y - 5}
                  width={targetPassed && !targetExact ? 24 : 17}
                  height="13"
                  rx="6.5"
                  fill={
                    targetPassed ? (targetExact ? '#059669' : '#d97706') : '#475569'
                  }
                />
                <text
                  x={r.x + r.w - (targetPassed && !targetExact ? 10 : 6.5)}
                  y={r.y + 4.5}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  {targetPassed ? (targetExact ? '✓' : `R${rem}`) : '⚑'}
                </text>
              </g>
            )}

            {/* Overlapping 5 vs 10 markers */}
            {isCompare && n > 0 && hitStep1 && (
              <circle cx={r.x + 11} cy={r.y + 10} r="4" fill="#0f766e" />
            )}
            {isCompare && n > 0 && hitStep2 && (
              <circle
                cx={r.x + 11}
                cy={r.y + 10}
                r="7"
                fill="none"
                stroke="#d97706"
                strokeWidth="2.2"
              />
            )}

            {/* Subtle jump dot for regular steps */}
            {!isCompare && n > 0 && hitStep1 && !isTarget && (
              <circle cx={r.x + 9} cy={r.y + 9} r="3" fill="#0f766e" />
            )}

            {/* Active runner ring */}
            {isCurrent && (
              <rect
                x={r.x - 2}
                y={r.y - 2}
                width={r.w + 4}
                height={r.h + 4}
                rx="10"
                fill="none"
                stroke="#0f766e"
                strokeWidth="2"
                strokeDasharray={pos === 0 ? '4 2' : undefined}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function CommonFactorsScene({ a, b, testJump }) {
  const fA = getFactors(a);
  const fB = getFactors(b);
  const common = getCommonFactors(a, b);
  const commonSet = new Set(common);

  const chipStartX = 132;
  const maxChips = Math.max(fA.length, fB.length, 1);
  const availW = 602;
  const gap = 8;
  const chipW = Math.min(54, Math.floor((availW - gap * (maxChips - 1)) / maxChips));

  function renderFactorRow(y, label, factors, accent) {
    return (
      <g>
        <rect x="24" y={y} width="96" height="40" rx="10" fill={accent.bg} stroke={accent.border} />
        <text
          x="72"
          y={y + 25}
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fontFamily="monospace"
          fill={accent.text}
        >
          {label}
        </text>
        {factors.map((f, i) => {
          const isCommon = commonSet.has(f);
          const isTested = testJump === f;
          const x = chipStartX + i * (chipW + gap);
          return (
            <g key={f}>
              {isCommon && (
                <rect
                  x={x - 3}
                  y={y - 3}
                  width={chipW + 6}
                  height="46"
                  rx="12"
                  fill="#10b981"
                  opacity="0.16"
                />
              )}
              <rect
                x={x}
                y={y}
                width={chipW}
                height="40"
                rx="10"
                fill={isTested ? '#fef3c7' : isCommon ? '#d1fae5' : '#f8fafc'}
                stroke={isTested ? '#d97706' : isCommon ? '#059669' : '#cbd5e1'}
                strokeWidth={isTested ? 2.4 : isCommon ? 2 : 1.25}
              />
              <text
                x={x + chipW / 2}
                y={y + 25}
                textAnchor="middle"
                fontSize="14"
                fontWeight={isCommon || isTested ? '700' : '600'}
                fontFamily="monospace"
                fill={isTested ? '#92400e' : isCommon ? '#065f46' : '#475569'}
              >
                {f}
              </text>
            </g>
          );
        })}
      </g>
    );
  }

  // Test jump bar geometry
  const barX = 132;
  const barMaxW = 470;
  const barScale = Math.max(a, b, 1);

  function renderDivisionBar(y, value, labelColor) {
    const totalW = (value / barScale) * barMaxW;
    const j = testJump;
    const q = j ? Math.floor(value / j) : 0;
    const rem = j ? value % j : 0;
    const segW = j ? (j / barScale) * barMaxW : 0;

    return (
      <g>
        <text
          x="118"
          y={y + 15}
          textAnchor="end"
          fontSize="12"
          fontWeight="700"
          fontFamily="monospace"
          fill={labelColor}
        >
          {value}
        </text>
        <rect
          x={barX}
          y={y}
          width={totalW}
          height="20"
          rx="6"
          fill="#f1f5f9"
          stroke="#cbd5e1"
        />
        {j &&
          Array.from({ length: q }, (_, i) => (
            <rect
              key={i}
              x={barX + i * segW + 1}
              y={y + 2}
              width={Math.max(2, segW - 2)}
              height="16"
              rx="4"
              fill={rem === 0 ? '#10b981' : '#0d9488'}
              opacity="0.82"
            />
          ))}
        {j && rem > 0 && (
          <rect
            x={barX + q * segW + 1}
            y={y + 2}
            width={Math.max(4, (rem / barScale) * barMaxW - 2)}
            height="16"
            rx="4"
            fill="#f59e0b"
          />
        )}
        {j && (
          <text
            x={barX + totalW + 12}
            y={y + 15}
            fontSize="12"
            fontWeight="700"
            fontFamily="monospace"
            fill={rem === 0 ? '#065f46' : '#b45309'}
          >
            ÷{j} = {q} {rem === 0 ? '✓' : `R${rem} ✗`}
          </text>
        )}
      </g>
    );
  }

  return (
    <svg
      viewBox="0 0 760 308"
      className="block h-auto w-full select-none"
      role="img"
      aria-label={`Common factors of ${a} and ${b}`}
    >
      {/* Header */}
      <g>
        <text x="24" y="27" fontSize="14" fontWeight="700" fill="#0f172a">
          Pair: {a} &amp; {b}
        </text>
        <text x="736" y="27" textAnchor="end" fontSize="12" fontWeight="700" fill="#059669">
          {common.length === 1 ? 'Only 1 in common' : `${common.length} common · GCF ${common[common.length - 1]}`}
        </text>
      </g>

      {renderFactorRow(46, `a = ${a}`, fA, {
        bg: '#f0fdfa',
        border: '#99f6e4',
        text: '#0f766e',
      })}

      {renderFactorRow(102, `b = ${b}`, fB, {
        bg: '#eff6ff',
        border: '#bfdbfe',
        text: '#1d4ed8',
      })}

      {/* Glowing Common Factors intersection row */}
      <g>
        <rect
          x="20"
          y="160"
          width="720"
          height="54"
          rx="14"
          fill="#ecfdf5"
          stroke="#6ee7b7"
          strokeWidth="1.75"
        />
        <text x="36" y="192" fontSize="12" fontWeight="700" fill="#065f46">
          Common Factors
        </text>
        {common.map((f, i) => {
          const isTested = testJump === f;
          const x = chipStartX + i * (chipW + gap);
          return (
            <g key={f}>
              <rect
                x={x}
                y={169}
                width={chipW}
                height="36"
                rx="9"
                fill={isTested ? '#059669' : '#10b981'}
                stroke={isTested ? '#064e3b' : '#059669'}
                strokeWidth={isTested ? 2.2 : 1.5}
              />
              <text
                x={x + chipW / 2}
                y={192}
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fontFamily="monospace"
                fill="#ffffff"
              >
                {f}
              </text>
            </g>
          );
        })}
        {common.length === 1 && (
          <text x={chipStartX + chipW + 14} y="192" fontSize="12" fontWeight="600" fill="#047857">
            1 only
          </text>
        )}
      </g>

      {/* Proportional test-jump strip */}
      <g>
        <rect
          x="20"
          y="228"
          width="720"
          height="66"
          rx="12"
          fill="#ffffff"
          stroke="#e2e8f0"
        />
        {renderDivisionBar(238, a, '#0f766e')}
        {renderDivisionBar(266, b, '#1d4ed8')}
      </g>
    </svg>
  );
}

export default function S03ForestTrailFactorsSim() {
  const [mode, setMode] = useState('trail'); // 'trail' | 'common'
  const [presetId, setPresetId] = useState('step2');
  const [pos, setPos] = useState(0);
  const [running, setRunning] = useState(false);

  const [pairIdx, setPairIdx] = useState(0);
  const [testJump, setTestJump] = useState(null);

  const preset = TRAIL_PRESETS.find((p) => p.id === presetId) || TRAIL_PRESETS[0];
  const [a, b] = CF_PAIRS[pairIdx];
  const testCandidates = getTestCandidates(a, b);

  useEffect(() => {
    if (!running || mode !== 'trail') return undefined;
    const id = setTimeout(() => {
      if (pos >= TRAIL_MAX) {
        setRunning(false);
        return;
      }
      const next = Math.min(TRAIL_MAX, pos + preset.step);
      setPos(next);
      if (next >= TRAIL_MAX) setRunning(false);
    }, 220);
    return () => clearTimeout(id);
  }, [running, mode, pos, preset.step]);

  function selectPreset(id) {
    setPresetId(id);
    setPos(0);
    setRunning(false);
  }

  function handleStep() {
    setRunning(false);
    setPos((prev) => Math.min(TRAIL_MAX, prev + preset.step));
  }

  function handleToggleRun() {
    if (pos >= TRAIL_MAX) {
      setPos(0);
      setRunning(true);
    } else {
      setRunning((r) => !r);
    }
  }

  function handleResetTrail() {
    setRunning(false);
    setPos(0);
  }

  function selectPair(idx) {
    setPairIdx(idx);
    setTestJump(null);
  }

  // Triggered 1-line CoachTip (null when idle)
  let tip = null;
  if (mode === 'trail' && pos > 0) {
    if (pos >= TRAIL_MAX) {
      if (preset.step2 !== null) {
        tip = {
          tone: 'aha',
          title: 'Match',
          text: 'All six 10-jumps (10–60) land on 5-jumps — every multiple of 10 is a multiple of 5.',
        };
      } else {
        const missed = preset.targets.filter((t) => t % preset.step !== 0);
        const hits = preset.targets.filter((t) => t % preset.step === 0);
        if (missed.length === 0) {
          tip = {
            tone: 'aha',
            title: 'Exact',
            text: `All targets (${hits.join(', ')}) hit cleanly on ${preset.step}-step jumps.`,
          };
        } else {
          tip = {
            tone: 'oops',
            title: 'Mixed',
            text: `Hit ${hits.join(', ')} ✓ · Missed ${missed
              .map((m) => `${m} (R${m % preset.step})`)
              .join(', ')}.`,
          };
        }
      }
    } else if (preset.step2 !== null && pos % preset.step2 === 0) {
      tip = {
        tone: 'aha',
        title: 'Overlap',
        text: `${pos} lands on both 5-step and 10-step jumps.`,
      };
    } else if (preset.targets.includes(pos)) {
      tip = {
        tone: 'aha',
        title: 'Hit',
        text: `${pos} ÷ ${preset.step} = ${pos / preset.step} (exact target hit).`,
      };
    } else {
      const skippedMiss = preset.targets.find(
        (t) => t > pos - preset.step && t < pos && t % preset.step !== 0
      );
      if (skippedMiss !== undefined) {
        tip = {
          tone: 'oops',
          title: 'Missed',
          text: `Skipped ${skippedMiss}: ${skippedMiss} ÷ ${preset.step} = ${Math.floor(
            skippedMiss / preset.step
          )} R${skippedMiss % preset.step}.`,
        };
      }
    }
  } else if (mode === 'common' && testJump !== null) {
    const rA = a % testJump;
    const rB = b % testJump;
    if (rA === 0 && rB === 0) {
      tip = {
        tone: 'aha',
        title: 'Common',
        text: `${testJump} divides both ${a} (${a / testJump}×${testJump}) and ${b} (${
          b / testJump
        }×${testJump}).`,
      };
    } else {
      const failParts = [];
      if (rA !== 0) failParts.push(`${a} ÷ ${testJump} = ${Math.floor(a / testJump)} R${rA}`);
      if (rB !== 0) failParts.push(`${b} ÷ ${testJump} = ${Math.floor(b / testJump)} R${rB}`);
      tip = {
        tone: 'oops',
        title: 'Not Common',
        text: failParts.join(' · '),
      };
    }
  }

  return (
    <LabShell>
      {/* 1 Pill mode bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill
          active={mode === 'trail'}
          onClick={() => {
            setMode('trail');
            setRunning(false);
          }}
        >
          Trail Jumps
        </Pill>
        <Pill
          active={mode === 'common'}
          onClick={() => {
            setMode('common');
            setRunning(false);
          }}
        >
          Common Factors
        </Pill>
      </div>

      {/* 1 Fixed-viewBox SVG Scene */}
      <Scene className="p-2 sm:p-3">
        {mode === 'trail' ? (
          <TrailJumpsScene preset={preset} pos={pos} />
        ) : (
          <CommonFactorsScene a={a} b={b} testJump={testJump} />
        )}
      </Scene>

      {/* Fixed-height 2-row compact controls */}
      {mode === 'trail' ? (
        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {TRAIL_PRESETS.map((p) => (
              <Pill key={p.id} active={presetId === p.id} onClick={() => selectPreset(p.id)}>
                {p.label}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={running} onClick={handleToggleRun}>
              {running ? 'Pause' : pos >= TRAIL_MAX ? 'Replay Trail' : 'Run Trail'}
            </Pill>
            <Pill onClick={handleStep} disabled={pos >= TRAIL_MAX}>
              Step
            </Pill>
            <Pill onClick={handleResetTrail} disabled={pos === 0 && !running}>
              Reset
            </Pill>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {CF_PAIRS.map(([pa, pb], idx) => (
              <Pill key={`${pa}-${pb}`} active={pairIdx === idx} onClick={() => selectPair(idx)}>
                {pa}/{pb}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="px-1 text-xs font-semibold text-slate-500">Test jump:</span>
            {testCandidates.map((j) => (
              <Pill
                key={j}
                active={testJump === j}
                onClick={() => setTestJump((cur) => (cur === j ? null : j))}
              >
                {j}
              </Pill>
            ))}
          </div>
        </div>
      )}

      {/* Reserved slot for triggered 1-line CoachTip */}
      <div className="min-h-[2.25rem]">
        {tip ? (
          <CoachTip tone={tip.tone} title={tip.title}>
            {tip.text}
          </CoachTip>
        ) : null}
      </div>
    </LabShell>
  );
}
