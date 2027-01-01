import { useMemo, useState } from 'react';
import {
  Dices,
  Eye,
  EyeOff,
  Magnet,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Undo2,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch11Art';
import { computeTileStats } from './ch11Configs';

const TABS = [
  { id: 'glow', label: 'Hidden-Edge Glow (4n − 2e)' },
  { id: 'game', label: 'Race to 24 Game' },
];

const GLOW_PRESETS = [
  {
    id: 'pair',
    label: '2 Tiles (Pair)',
    cells: [
      { r: 0, c: 0 },
      { r: 0, c: 1 },
    ],
    desc: '1 seam hidden: 4(2) − 2(1) = 6.',
  },
  {
    id: 'row3',
    label: '3 in a Row (8)',
    cells: [
      { r: 0, c: 0 },
      { r: 0, c: 1 },
      { r: 0, c: 2 },
    ],
    desc: '2 seams hidden: 4(3) − 2(2) = 8.',
  },
  {
    id: 'sq2x2',
    label: '2×2 Square (8)',
    cells: [
      { r: 0, c: 0 },
      { r: 0, c: 1 },
      { r: 1, c: 0 },
      { r: 1, c: 1 },
    ],
    desc: '4 seams hidden: 4(4) − 2(4) = 8.',
  },
  {
    id: 'l3',
    label: '3-Tile L-Shape (8)',
    cells: [
      { r: 0, c: 0 },
      { r: 1, c: 0 },
      { r: 1, c: 1 },
    ],
    desc: '2 seams hidden: 4(3) − 2(2) = 8.',
  },
];

// Deterministic Mulberry32 step for repeatable seeded die rolls
function nextSeededRoll(seed) {
  const nextSeed = (seed + 0x6d2b79f5) >>> 0;
  let t = nextSeed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const val = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return { roll: Math.floor(val * 6) + 1, nextSeed };
}

function makeMatchSeed(matchNum) {
  return (1337 + matchNum * 7919) >>> 0;
}

const GRID_SIZE = 8;
const STARTER_KEY = '3,3';
const TARGET_P = 24;
const TURN_LIMIT = 10;

function neighborsOf(key) {
  const [r, c] = key.split(',').map(Number);
  return [
    [r - 1, c],
    [r + 1, c],
    [r, c - 1],
    [r, c + 1],
  ]
    .filter(([nr, nc]) => nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE)
    .map(([nr, nc]) => `${nr},${nc}`);
}

function isConnected(cellSet) {
  if (cellSet.size === 0) return true;
  const start = cellSet.has(STARTER_KEY) ? STARTER_KEY : cellSet.values().next().value;
  const seen = new Set([start]);
  const q = [start];
  while (q.length > 0) {
    const cur = q.shift();
    for (const nb of neighborsOf(cur)) {
      if (cellSet.has(nb) && !seen.has(nb)) {
        seen.add(nb);
        q.push(nb);
      }
    }
  }
  return seen.size === cellSet.size;
}

// Flood-fill outside space on enlarged (-1..GRID_SIZE) grid to detect true enclosed holes
function hasEnclosedHole(cellSet) {
  const min = -1;
  const max = GRID_SIZE;
  const visited = new Set([`${min},${min}`]);
  const q = [[min, min]];
  while (q.length > 0) {
    const [r, c] = q.shift();
    const dirs = [
      [r - 1, c],
      [r + 1, c],
      [r, c - 1],
      [r, c + 1],
    ];
    for (const [nr, nc] of dirs) {
      if (nr < min || nr > max || nc < min || nc > max) continue;
      const k = `${nr},${nc}`;
      if (visited.has(k) || cellSet.has(k)) continue;
      visited.add(k);
      q.push([nr, nc]);
    }
  }
  for (let r = 0; r < GRID_SIZE; r += 1) {
    for (let c = 0; c < GRID_SIZE; c += 1) {
      const k = `${r},${c}`;
      if (!cellSet.has(k) && !visited.has(k)) {
        return true;
      }
    }
  }
  return false;
}

function DieFace({ value }) {
  const pips = {
    1: [[20, 20]],
    2: [
      [11, 11],
      [29, 29],
    ],
    3: [
      [11, 11],
      [20, 20],
      [29, 29],
    ],
    4: [
      [11, 11],
      [29, 11],
      [11, 29],
      [29, 29],
    ],
    5: [
      [11, 11],
      [29, 11],
      [20, 20],
      [11, 29],
      [29, 29],
    ],
    6: [
      [11, 10],
      [29, 10],
      [11, 20],
      [29, 20],
      [11, 30],
      [29, 30],
    ],
  }[value];

  return (
    <svg width="36" height="36" viewBox="0 0 40 40" aria-label={value ? `Die shows ${value}` : 'Die not rolled'}>
      <rect x="2" y="2" width="36" height="36" rx="8" fill="#fff" stroke="#0f766e" strokeWidth="2.5" />
      {pips ? (
        pips.map(([cx, cy], idx) => <circle key={idx} cx={cx} cy={cy} r="3.4" fill="#0f172a" />)
      ) : (
        <text x="20" y="25" textAnchor="middle" className="fill-slate-400 font-mono text-[16px] font-bold">
          ?
        </text>
      )}
    </svg>
  );
}

function HiddenEdgeGlowTab() {
  const [presetId, setPresetId] = useState('pair');
  const [joined, setJoined] = useState(false);
  const [flashCount, setFlashCount] = useState(0);

  const preset = GLOW_PRESETS.find((p) => p.id === presetId) || GLOW_PRESETS[0];
  const cellKeys = useMemo(() => preset.cells.map((p) => `${p.r},${p.c}`), [preset]);
  const stats = useMemo(() => computeTileStats(cellKeys), [cellKeys]);

  const maxC = Math.max(...preset.cells.map((p) => p.c));
  const maxR = Math.max(...preset.cells.map((p) => p.r));
  const tileSize = maxR > 0 ? 72 : 80;
  const apartGap = maxR > 0 ? 34 : 44;

  const totalWJoined = (maxC + 1) * tileSize;
  const totalHJoined = (maxR + 1) * tileSize;
  const totalWApart = totalWJoined + maxC * apartGap;
  const totalHApart = totalHJoined + maxR * apartGap;

  const cx = 260;
  const cy = 134;
  const originJoinedX = cx - totalWJoined / 2;
  const originJoinedY = cy - totalHJoined / 2;
  const originApartX = cx - totalWApart / 2;
  const originApartY = cy - totalHApart / 2;

  const apartTotalEdges = 4 * stats.n;

  function handlePreset(id) {
    setPresetId(id);
    setJoined(false);
  }

  function toggleJoin() {
    if (!joined) {
      setFlashCount((v) => v + 1);
    }
    setJoined((v) => !v);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {GLOW_PRESETS.map((p) => (
          <Pill key={p.id} active={p.id === preset.id} onClick={() => handlePreset(p.id)}>
            {p.label}
          </Pill>
        ))}
      </div>

      <Scene className="p-3 sm:p-4">
        <style>{`
          @keyframes ch11SeamFlash {
            0% { opacity: 0; stroke-width: 14; }
            22% { opacity: 1; stroke-width: 16; }
            65% { opacity: 0.9; stroke-width: 10; }
            100% { opacity: 0.3; stroke-width: 4; }
          }
          @keyframes ch11WhooshPop {
            0% { opacity: 0; transform: translateY(8px) scale(0.92); }
            25% { opacity: 1; transform: translateY(0px) scale(1.06); }
            85% { opacity: 1; transform: translateY(-2px) scale(1); }
            100% { opacity: 0.95; transform: translateY(-2px) scale(1); }
          }
          .ch11-seam-flash {
            animation: ch11SeamFlash 1.2s ease-out forwards;
          }
          .ch11-whoosh {
            animation: ch11WhooshPop 0.7s ease-out forwards;
            transform-box: fill-box;
            transform-origin: center;
          }
        `}</style>

        <svg
          viewBox="0 0 520 278"
          className="mx-auto block w-full max-w-[540px]"
          role="img"
          aria-label={`${preset.label} tiles ${joined ? 'joined together' : 'pulled apart'}`}
        >
          {/* Soft stage label */}
          <text
            x="260"
            y="24"
            textAnchor="middle"
            className="fill-slate-600 text-[12px] font-bold"
          >
            {joined ? 'Touching seams = gold (hidden).' : `${stats.n} tiles · ${apartTotalEdges} edges`}
          </text>

          {/* Animated tiles */}
          {preset.cells.map((cell, idx) => {
            const tx = joined
              ? originJoinedX + cell.c * tileSize
              : originApartX + cell.c * (tileSize + apartGap);
            const ty = joined
              ? originJoinedY + cell.r * tileSize
              : originApartY + cell.r * (tileSize + apartGap);

            return (
              <g
                key={`${preset.id}-${idx}`}
                style={{
                  transform: `translate(${tx}px, ${ty}px)`,
                  transition: 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <rect
                  x="0"
                  y="0"
                  width={tileSize}
                  height={tileSize}
                  rx={joined ? 2 : 6}
                  fill="#a7f3d0"
                  stroke={joined ? 'none' : '#e11d48'}
                  strokeWidth={joined ? 0 : 4.5}
                />
                {!joined ? (
                  <g className="fill-rose-800 font-mono text-[10px] font-extrabold">
                    <text x={tileSize / 2} y="15" textAnchor="middle">
                      1
                    </text>
                    <text x={tileSize / 2} y={tileSize - 7} textAnchor="middle">
                      1
                    </text>
                    <text x="10" y={tileSize / 2 + 4} textAnchor="middle">
                      1
                    </text>
                    <text x={tileSize - 10} y={tileSize / 2 + 4} textAnchor="middle">
                      1
                    </text>
                  </g>
                ) : null}
                <text
                  x={tileSize / 2}
                  y={tileSize / 2 + 5}
                  textAnchor="middle"
                  className="fill-emerald-950 font-mono text-[13px] font-extrabold"
                >
                  #{idx + 1}
                </text>
              </g>
            );
          })}

          {/* Joined outer border + glowing hidden seams */}
          {joined ? (
            <g key={`joined-${preset.id}-${flashCount}`}>
              {/* Outer glowing rose border */}
              {stats.exposedList.map((seg, i) => (
                <line
                  key={`exp-${i}`}
                  x1={originJoinedX + seg.x1 * tileSize}
                  y1={originJoinedY + seg.y1 * tileSize}
                  x2={originJoinedX + seg.x2 * tileSize}
                  y2={originJoinedY + seg.y2 * tileSize}
                  stroke="#e11d48"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              ))}

              {/* Touching seams flash gold and vanish! */}
              {stats.sharedList.map((seg, i) => (
                <line
                  key={`sh-${i}`}
                  className="ch11-seam-flash"
                  x1={originJoinedX + seg.x1 * tileSize}
                  y1={originJoinedY + seg.y1 * tileSize}
                  x2={originJoinedX + seg.x2 * tileSize}
                  y2={originJoinedY + seg.y2 * tileSize}
                  stroke="#f59e0b"
                  strokeLinecap="round"
                  strokeDasharray="6 5"
                />
              ))}

              {/* WHOOSH badge */}
              <g className="ch11-whoosh">
                <rect
                  x="164"
                  y="232"
                  width="192"
                  height="28"
                  rx="14"
                  fill="#fef3c7"
                  stroke="#d97706"
                  strokeWidth="2"
                />
                <text
                  x="260"
                  y="250"
                  textAnchor="middle"
                  className="fill-amber-950 text-[12px] font-extrabold"
                >
                  WHOOSH! −{2 * stats.e} hidden edges
                </text>
              </g>
            </g>
          ) : (
            <text
              x="260"
              y="256"
              textAnchor="middle"
              className="fill-rose-800 font-mono text-[13px] font-extrabold"
            >
              Apart: {Array(stats.n).fill('4').join(' + ')} = {apartTotalEdges} glowing edges
            </text>
          )}
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={toggleJoin}
          className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-sm font-extrabold shadow-sm transition-all ${
            joined
              ? 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              : 'border-teal-700 bg-teal-700 text-white hover:bg-teal-800'
          }`}
        >
          <Magnet className="h-4 w-4" aria-hidden="true" />
          {joined ? 'Pull Apart' : 'Slide Together'}
        </button>
      </div>

      {/* Formula readout revealed AFTER sliding together */}
      {joined && (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 via-white to-emerald-50 px-4 py-3 text-center shadow-xs">
          <div className="font-mono text-lg font-extrabold text-teal-900 sm:text-xl">
            P = 4n − 2e
          </div>
          <div className="font-mono text-xs font-bold text-slate-800 sm:text-sm">
            4({stats.n}) − 2({stats.e}) = {apartTotalEdges} − {2 * stats.e} ={' '}
            <span className="rounded-md bg-rose-100 px-1.5 py-0.5 text-rose-800">
              {stats.perimeter}
            </span>
          </div>
          <CoachTip tone="aha" title="−2e">
            <Sparkles className="mr-1 inline h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            {preset.desc}
          </CoachTip>
        </div>
      )}
    </div>
  );
}

function RaceTo24GameTab() {
  const [matchNum, setMatchNum] = useState(1);
  const [prngSeed, setPrngSeed] = useState(() => makeMatchSeed(1));
  // lockedOwners: Map key -> 'starter' | 1 | 2
  const [lockedOwners, setLockedOwners] = useState(() => ({ [STARTER_KEY]: 'starter' }));
  const [placedThisTurn, setPlacedThisTurn] = useState([]);
  const [player, setPlayer] = useState(1); // 1 = Teal, 2 = Amber
  const [dieValue, setDieValue] = useState(null);
  const [turnNumber, setTurnNumber] = useState(1);
  const [edgeGlow, setEdgeGlow] = useState(true);
  const [useTurnLimit, setUseTurnLimit] = useState(false);
  const [winner, setWinner] = useState(null); // null | 1 | 2 | 'limit'
  const [feedback, setFeedback] = useState(null); // { tone, title, text }

  const allKeys = useMemo(() => {
    const keys = Object.keys(lockedOwners);
    return [...keys, ...placedThisTurn];
  }, [lockedOwners, placedThisTurn]);

  const stats = useMemo(() => computeTileStats(allKeys), [allKeys]);
  const allSet = useMemo(() => new Set(allKeys), [allKeys]);
  const turnPlacedSet = useMemo(() => new Set(placedThisTurn), [placedThisTurn]);

  const validNextKeys = useMemo(() => {
    if (winner || dieValue === null || placedThisTurn.length >= dieValue) return new Set();
    const candidates = new Set();
    for (const k of allKeys) {
      for (const nb of neighborsOf(k)) {
        if (!allSet.has(nb)) candidates.add(nb);
      }
    }
    const ok = new Set();
    for (const cand of candidates) {
      const test = new Set(allSet);
      test.add(cand);
      if (!hasEnclosedHole(test)) ok.add(cand);
    }
    return ok;
  }, [allKeys, allSet, dieValue, placedThisTurn.length, winner]);

  const remainingToPlace = dieValue === null ? 0 : Math.max(0, dieValue - placedThisTurn.length);
  const canEndTurn =
    !winner && dieValue !== null && (remainingToPlace === 0 || validNextKeys.size === 0);

  function resetToMatch(nextMatchNum) {
    setMatchNum(nextMatchNum);
    setPrngSeed(makeMatchSeed(nextMatchNum));
    setLockedOwners({ [STARTER_KEY]: 'starter' });
    setPlacedThisTurn([]);
    setPlayer(1);
    setDieValue(null);
    setTurnNumber(1);
    setWinner(null);
    setFeedback(null);
  }

  function handleRoll() {
    if (winner || dieValue !== null) return;
    const { roll, nextSeed } = nextSeededRoll(prngSeed);
    setPrngSeed(nextSeed);
    setDieValue(roll);
    setFeedback({
      tone: 'info',
      title: `P${player} rolled ${roll}`,
      text: `Place ${roll} tile${roll === 1 ? '' : 's'}.`,
    });
  }

  function handleCellClick(key) {
    if (winner) return;
    if (dieValue === null) {
      setFeedback({
        tone: 'info',
        title: 'Roll first',
        text: 'Tap Roll Die.',
      });
      return;
    }

    // Undo a tile placed this turn
    if (turnPlacedSet.has(key)) {
      const nextTurnTiles = placedThisTurn.filter((k) => k !== key);
      const testSet = new Set([...Object.keys(lockedOwners), ...nextTurnTiles]);
      if (!isConnected(testSet)) {
        setFeedback({
          tone: 'oops',
          title: 'Stay connected',
          text: 'Undo the outer tile first.',
        });
        return;
      }
      setPlacedThisTurn(nextTurnTiles);
      setFeedback(null);
      return;
    }

    // Existing locked tile cannot move
    if (lockedOwners[key]) {
      setFeedback({
        tone: 'oops',
        title: 'Locked',
        text: 'Pick a dashed square.',
      });
      return;
    }

    // Limit reached
    if (remainingToPlace <= 0) {
      setFeedback({
        tone: 'info',
        title: 'All placed',
        text: 'Tap End Turn or undo.',
      });
      return;
    }

    // Must touch existing cluster
    const touches = neighborsOf(key).some((nb) => allSet.has(nb));
    if (!touches) {
      setFeedback({
        tone: 'oops',
        title: 'Must touch',
        text: 'Share a side with the group.',
      });
      return;
    }

    // No enclosed holes
    const testSet = new Set(allSet);
    testSet.add(key);
    if (hasEnclosedHole(testSet)) {
      setFeedback({
        tone: 'oops',
        title: 'No holes',
        text: 'Cannot trap an empty cell.',
      });
      return;
    }

    const nextTurnTiles = [...placedThisTurn, key];
    setPlacedThisTurn(nextTurnTiles);

    if (nextTurnTiles.length === dieValue) {
      const nextStats = computeTileStats([...Object.keys(lockedOwners), ...nextTurnTiles]);
      if (nextStats.perimeter === TARGET_P) {
        setFeedback({
          tone: 'aha',
          title: 'Exact 24!',
          text: 'Tap End Turn to win.',
        });
      } else if (nextStats.perimeter > TARGET_P) {
        setFeedback({
          tone: 'info',
          title: `Overshoot (${nextStats.perimeter})`,
          text: 'Tuck tiles to hide seams.',
        });
      } else {
        setFeedback({
          tone: 'info',
          title: 'Ready',
          text: `P = ${nextStats.perimeter}. Tap End Turn.`,
        });
      }
    } else {
      setFeedback(null);
    }
  }

  function handleUndoLast() {
    if (placedThisTurn.length === 0 || winner) return;
    setPlacedThisTurn((prev) => prev.slice(0, -1));
    setFeedback(null);
  }

  function handleEndTurn() {
    if (!canEndTurn) return;
    const nextLocked = { ...lockedOwners };
    for (const k of placedThisTurn) {
      nextLocked[k] = player;
    }
    const finalStats = computeTileStats(Object.keys(nextLocked));
    setLockedOwners(nextLocked);
    setPlacedThisTurn([]);
    setDieValue(null);

    if (finalStats.perimeter === TARGET_P) {
      setWinner(player);
      setFeedback({
        tone: 'aha',
        title: `P${player} wins!`,
        text: `P = 24 (n=${finalStats.n}, e=${finalStats.e}).`,
      });
      return;
    }

    if (useTurnLimit && turnNumber >= TURN_LIMIT) {
      setWinner('limit');
      setFeedback({
        tone: 'info',
        title: `${TURN_LIMIT}-turn limit`,
        text: `Finished at P = ${finalStats.perimeter}.`,
      });
      return;
    }

    const nextPlayer = player === 1 ? 2 : 1;
    setPlayer(nextPlayer);
    setTurnNumber((t) => t + 1);
    setFeedback(
      finalStats.perimeter > TARGET_P
        ? {
            tone: 'info',
            title: `Overshoot · P${nextPlayer}`,
            text: `P = ${finalStats.perimeter}. Roll die.`,
          }
        : {
            tone: 'info',
            title: `P${nextPlayer}'s turn`,
            text: `P = ${finalStats.perimeter}. Roll die.`,
          }
    );
  }

  const cellSize = 52;
  const pad = 28;
  const boardPx = GRID_SIZE * cellSize;
  const svgSize = boardPx + pad * 2;
  const activeColor = player === 1 ? '#0f766e' : '#d97706';

  return (
    <div className="flex flex-col gap-3">
      {/* Compact Turn & Target Strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div
          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold ${
            player === 1
              ? 'border-teal-400 bg-teal-50 text-teal-950'
              : 'border-amber-400 bg-amber-50 text-amber-950'
          }`}
        >
          <span
            className={`h-3 w-3 rounded-full ${player === 1 ? 'bg-teal-600' : 'bg-amber-500'}`}
          />
          {winner === 'limit'
            ? 'Match Over'
            : winner
            ? `P${winner} Wins!`
            : `P${player} · ${player === 1 ? 'Teal' : 'Amber'}`}
        </div>

        <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5">
          <DieFace value={dieValue} />
          <div className="text-left leading-tight">
            <div className="text-[10px] font-bold uppercase text-slate-500">
              Turn {turnNumber}
              {useTurnLimit ? ` / ${TURN_LIMIT}` : ''}
            </div>
            <div className="font-mono text-xs font-extrabold text-slate-800">
              {dieValue === null
                ? 'Roll die'
                : remainingToPlace > 0
                ? `Place ${remainingToPlace}`
                : 'Ready!'}
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col items-center justify-center rounded-xl border px-3 py-1.5 ${
            stats.perimeter === TARGET_P
              ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
              : stats.perimeter > TARGET_P
              ? 'border-amber-300 bg-amber-50 text-amber-950'
              : 'border-rose-200 bg-rose-50 text-rose-950'
          }`}
        >
          <span className="text-[10px] font-bold uppercase opacity-80">Perimeter (Goal 24)</span>
          <span className="font-mono text-lg font-extrabold tabular-nums">
            P = {stats.perimeter}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-1.5">
          <span className="text-[10px] font-bold uppercase text-slate-500">Hidden-Edge Formula</span>
          <span className="font-mono text-xs font-extrabold text-teal-900 tabular-nums">
            4({stats.n}) − 2({stats.e}) = {stats.perimeter}
          </span>
        </div>
      </div>

      {/* Main 4 Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleRoll}
          disabled={Boolean(winner) || dieValue !== null}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-teal-700 bg-teal-700 px-4 py-1.5 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Dices className="h-4 w-4" aria-hidden="true" />
          Roll Die (1–6)
        </button>

        <button
          type="button"
          onClick={handleEndTurn}
          disabled={!canEndTurn}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-emerald-700 bg-emerald-600 px-4 py-1.5 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          End Turn
        </button>

        <Pill active={edgeGlow} onClick={() => setEdgeGlow((v) => !v)} className="min-h-[40px]">
          <span className="inline-flex items-center gap-1.5">
            {edgeGlow ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            Edge-Glow Peek
          </span>
        </Pill>

        <button
          type="button"
          onClick={() => resetToMatch(matchNum)}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Restart
        </button>

        {placedThisTurn.length > 0 && !winner ? (
          <button
            type="button"
            onClick={handleUndoLast}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
            Undo
          </button>
        ) : null}
      </div>

      {/* 8 x 8 Interactive Board */}
      <Scene className="p-2 sm:p-3">
        <svg
          viewBox={`0 0 ${svgSize} ${svgSize}`}
          className="mx-auto block w-full max-w-[440px] select-none touch-manipulation"
          role="img"
          aria-label={`Race to 24 board with ${stats.n} tiles and perimeter ${stats.perimeter}`}
        >
          {/* Board background */}
          <rect
            x={pad}
            y={pad}
            width={boardPx}
            height={boardPx}
            rx="6"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="2"
          />

          {/* Grid cells */}
          {Array.from({ length: GRID_SIZE }, (_, r) =>
            Array.from({ length: GRID_SIZE }, (_, c) => {
              const key = `${r},${c}`;
              const owner = lockedOwners[key];
              const isNew = turnPlacedSet.has(key);
              const isValid = validNextKeys.has(key);
              const x = pad + c * cellSize;
              const y = pad + r * cellSize;

              let fill = '#ffffff';
              if (owner === 'starter') fill = '#334155';
              else if (owner === 1) fill = '#14b8a6';
              else if (owner === 2) fill = '#f59e0b';
              else if (isNew) fill = player === 1 ? '#5eead4' : '#fde68a';
              else if (isValid) fill = player === 1 ? '#f0fdfa' : '#fffbeb';

              return (
                <g
                  key={key}
                  onClick={() => handleCellClick(key)}
                  style={{ cursor: winner ? 'default' : 'pointer' }}
                >
                  <rect
                    x={x}
                    y={y}
                    width={cellSize}
                    height={cellSize}
                    fill={fill}
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />

                  {/* Subtle dashed valid target indicator */}
                  {isValid ? (
                    <rect
                      x={x + 5}
                      y={y + 5}
                      width={cellSize - 10}
                      height={cellSize - 10}
                      rx="6"
                      fill="none"
                      stroke={activeColor}
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      opacity="0.7"
                    />
                  ) : null}

                  {/* New tile indicator (click to undo) */}
                  {isNew ? (
                    <rect
                      x={x + 4}
                      y={y + 4}
                      width={cellSize - 8}
                      height={cellSize - 8}
                      rx="5"
                      fill="none"
                      stroke={activeColor}
                      strokeWidth="2.5"
                      strokeDasharray="5 3"
                    />
                  ) : null}

                  {/* Starter tile mark */}
                  {owner === 'starter' ? (
                    <g transform={`translate(${x + cellSize / 2}, ${y + cellSize / 2})`}>
                      <circle r="13" fill="rgba(255,255,255,0.16)" />
                      <text
                        y="4"
                        textAnchor="middle"
                        className="fill-white font-mono text-[10px] font-extrabold"
                      >
                        START
                      </text>
                    </g>
                  ) : null}

                  {/* Player badge letter (colour + text!) */}
                  {owner === 1 || owner === 2 ? (
                    <text
                      x={x + cellSize / 2}
                      y={y + cellSize / 2 + 5}
                      textAnchor="middle"
                      className={`font-mono text-[12px] font-extrabold ${
                        owner === 1 ? 'fill-teal-950' : 'fill-amber-950'
                      }`}
                    >
                      P{owner}
                    </text>
                  ) : null}

                  {isNew ? (
                    <text
                      x={x + cellSize / 2}
                      y={y + cellSize / 2 + 4}
                      textAnchor="middle"
                      className={`font-mono text-[10px] font-extrabold ${
                        player === 1 ? 'fill-teal-950' : 'fill-amber-950'
                      }`}
                    >
                      NEW
                    </text>
                  ) : null}
                </g>
              );
            })
          )}

          {/* Edge-Glow Peek: gold hidden interior seams */}
          {edgeGlow
            ? stats.sharedList.map((seg, idx) => (
                <g key={`sh-${idx}`} style={{ pointerEvents: 'none' }}>
                  <line
                    x1={pad + seg.x1 * cellSize}
                    y1={pad + seg.y1 * cellSize}
                    x2={pad + seg.x2 * cellSize}
                    y2={pad + seg.y2 * cellSize}
                    stroke="#fde047"
                    strokeWidth="9"
                    strokeLinecap="round"
                    opacity="0.58"
                  />
                  <line
                    x1={pad + seg.x1 * cellSize}
                    y1={pad + seg.y1 * cellSize}
                    x2={pad + seg.x2 * cellSize}
                    y2={pad + seg.y2 * cellSize}
                    stroke="#d97706"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="5 4"
                  />
                </g>
              ))
            : null}

          {/* Exposed outer perimeter border (Rose) */}
          {stats.exposedList.map((seg, idx) => (
            <line
              key={`ex-${idx}`}
              x1={pad + seg.x1 * cellSize}
              y1={pad + seg.y1 * cellSize}
              x2={pad + seg.x2 * cellSize}
              y2={pad + seg.y2 * cellSize}
              stroke="#e11d48"
              strokeWidth="5"
              strokeLinecap="round"
              style={{ pointerEvents: 'none' }}
            />
          ))}

          {/* Legend line underneath grid */}
          <text
            x={svgSize / 2}
            y={svgSize - 8}
            textAnchor="middle"
            className="fill-slate-600 text-[10.5px] font-bold"
          >
            Rose border = Perimeter ({stats.perimeter}) · Gold dashed = Hidden seams ({stats.e})
          </text>
        </svg>
      </Scene>

      {/* Coaching / Win Banner */}
      {winner && winner !== 'limit' ? (
        <CoachTip tone="aha" title={`P${winner} Wins!`}>
          <Trophy className="mr-1 inline h-4 w-4 text-emerald-700" aria-hidden="true" />
          P = 24 (n={stats.n}, e={stats.e}).{' '}
          <button
            type="button"
            onClick={() => resetToMatch(matchNum + 1)}
            className="ml-1 cursor-pointer underline font-bold text-emerald-900"
          >
            New Match
          </button>
        </CoachTip>
      ) : feedback ? (
        <CoachTip tone={feedback.tone} title={feedback.title}>
          {feedback.text}
        </CoachTip>
      ) : null}

      {/* Prominent Digital Game Rules Note */}
      <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2 text-[11px] leading-snug text-slate-700 sm:flex-row sm:items-center sm:justify-between">
        <div>
          Digital rules: connected, no holes, overshoot continues, seeded die (#{matchNum}).
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setUseTurnLimit((v) => !v)}
            aria-pressed={useTurnLimit}
            className={`cursor-pointer rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-colors ${
              useTurnLimit
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            10-Turn Limit: {useTurnLimit ? 'On' : 'Off'}
          </button>
          <button
            type="button"
            onClick={() => resetToMatch(matchNum + 1)}
            className="cursor-pointer rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[10.5px] font-bold text-slate-700 hover:bg-slate-100"
          >
            New Match
          </button>
        </div>
      </div>
    </div>
  );
}

export default function S06RaceTo24TilesSim() {
  const [tab, setTab] = useState('glow');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'glow' ? <HiddenEdgeGlowTab /> : <RaceTo24GameTab />}
    </LabShell>
  );
}
