import { useState } from 'react';
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  Bike,
  Home,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { PlaceBlockIcon } from './Ch01Art.jsx';
import { BIKE_PRICES, PLACE_META, TOWN_POPS, fmtIndian, getDigits5 } from './ch01Configs';

const COMPARE_PAIRS = [
  { id: 'c1', label: '9,990 vs 49,014', a: 9990, b: 49014, aName: 'First', bName: 'Second' },
  { id: 'c2', label: '45,045 vs 45,405', a: 45045, b: 45405, aName: 'First', bName: 'Second' },
  {
    id: 'c3',
    label: '56,987 vs 67,543 km',
    a: 56987,
    b: 67543,
    unit: ' km',
    aName: "Ravi's Car",
    bName: "Sheetal's Car",
  },
];

const SWAP_PRESETS = [
  {
    id: 's1',
    label: '1,478 (> 5,500)',
    digits: [1, 4, 7, 8],
    barMax: 9000,
    goal: 'Swap 2 tiles to beat 5,500!',
    checkGoal: (val) => val > 5500,
    goalDoneText: 'Goal reached! Bigger than 5,500!',
  },
  {
    id: 's2',
    label: '48,247 (Max/Min)',
    digits: [4, 8, 2, 4, 7],
    barMax: 90000,
    goal: 'Make the biggest (84,247) or smallest (28,447)!',
    checkGoal: (val) => val === 28447 || val === 84247,
    goalDoneText: 'Best possible in 1 swap!',
  },
  {
    id: 's3',
    label: '10,593 (11k–15k)',
    digits: [1, 0, 5, 9, 3],
    barMax: 95000,
    goal: 'Swap 2 tiles to land between 11,000 and 15,000!',
    checkGoal: (val) => val >= 11000 && val <= 15000,
    goalDoneText: 'Bullseye! Inside 11,000–15,000!',
  },
];

// Visual place-value tower heights (guaranteed: 1 TTh > 9 Th > 1 Th > 9 H > 1 H > 9 T > 1 T > 9 O > 0)
const PLACE_HEIGHT_BANDS = [
  { base: 118, step: 8.0 }, // TTh: 1 -> 126, 9 -> 190
  { base: 80, step: 4.5 },  // Th:  1 -> 84.5, 9 -> 120.5
  { base: 48, step: 3.1 },  // H:   1 -> 51.1, 9 -> 75.9
  { base: 26, step: 2.0 },  // T:   1 -> 28, 9 -> 44
  { base: 12, step: 1.2 },  // O:   1 -> 13.2, 9 -> 22.8
];

const COL_CENTERS = [88, 204, 320, 436, 552];
const GROUND_Y = 274;
const TOWER_W = 36;
const TOWER_GAP = 8;

function getTowerHeight(colIdx, digit, isLeadingEmpty) {
  if (isLeadingEmpty) return 0;
  if (digit === 0) return 10;
  const band = PLACE_HEIGHT_BANDS[colIdx];
  return Math.round((band.base + digit * band.step) * 10) / 10;
}

function CrownIcon({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx="0" cy="2" r="16" fill="#fef08a" opacity="0.55" />
      <path
        d="M -11 7 L -13 -5 L -5 1 L 0 -9 L 5 1 L 13 -5 L 11 7 Z"
        fill="#facc15"
        stroke="#b45309"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="-9" r="2.2" fill="#f59e0b" />
      <circle cx="-13" cy="-5" r="1.8" fill="#f59e0b" />
      <circle cx="13" cy="-5" r="1.8" fill="#f59e0b" />
      <rect x="-11" y="6.5" width="22" height="3.2" rx="1.5" fill="#d97706" />
    </g>
  );
}

function TowerWindowGrid({ x, y, width, height, fill }) {
  if (height < 24) return null;
  const cols = 2;
  const padX = 7;
  const padY = 8;
  const wSize = 7;
  const hSize = 6;
  const gapY = 12;
  const usableH = height - padY * 2;
  const rows = Math.max(0, Math.min(8, Math.floor((usableH + 4) / gapY)));
  const items = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      items.push(
        <rect
          key={`${r}-${c}`}
          x={x + padX + c * (width - padX * 2 - wSize)}
          y={y + padY + r * gapY}
          width={wSize}
          height={hSize}
          rx="1.5"
          fill={fill}
          opacity="0.72"
        />,
      );
    }
  }
  return <g>{items}</g>;
}

function TowerSprite({
  x,
  height,
  digit,
  isLeadingEmpty,
  isWinner,
  isSpot,
  color,
  lightColor,
  darkColor,
}) {
  if (isLeadingEmpty) {
    const emptyH = 54;
    const ey = GROUND_Y - emptyH;
    return (
      <g opacity={isSpot ? 0.95 : 0.7}>
        <rect
          x={x}
          y={ey}
          width={TOWER_W}
          height={emptyH}
          rx="6"
          fill="#f8fafc"
          stroke={isSpot ? '#94a3b8' : '#cbd5e1'}
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <text
          x={x + TOWER_W / 2}
          y={ey + 27}
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill="#94a3b8"
        >
          empty
        </text>
        <text
          x={x + TOWER_W / 2}
          y={ey + 40}
          textAnchor="middle"
          fontSize="9"
          fontFamily="monospace"
          fontWeight="700"
          fill="#94a3b8"
        >
          (0)
        </text>
      </g>
    );
  }

  const ty = GROUND_Y - height;
  const cx = x + TOWER_W / 2;
  const badgeY = ty - 16;

  return (
    <g>
      {isWinner && (
        <rect
          x={x - 3}
          y={ty - 3}
          width={TOWER_W + 6}
          height={height + 5}
          rx="8"
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          opacity="0.85"
        />
      )}
      <rect
        x={x}
        y={ty}
        width={TOWER_W}
        height={height}
        rx="5"
        fill={digit === 0 ? '#e2e8f0' : color}
        stroke={isWinner ? '#059669' : digit === 0 ? '#94a3b8' : darkColor}
        strokeWidth="2"
      />
      {digit > 0 && height >= 18 && (
        <rect
          x={x + 2}
          y={ty + 2}
          width={TOWER_W - 4}
          height={5}
          rx="2.5"
          fill={lightColor}
          opacity="0.5"
        />
      )}
      {digit > 0 && (
        <TowerWindowGrid x={x} y={ty + 4} width={TOWER_W} height={height - 6} fill={lightColor} />
      )}
      {/* Bold digit badge perched on the roof */}
      <g transform={`translate(${cx}, ${badgeY})`}>
        <rect
          x="-12"
          y="-11"
          width="24"
          height="22"
          rx="7"
          fill={isWinner ? '#ecfdf5' : '#ffffff'}
          stroke={isWinner ? '#059669' : digit === 0 ? '#94a3b8' : darkColor}
          strokeWidth="2"
        />
        <text
          x="0"
          y="5.5"
          textAnchor="middle"
          fontSize="14"
          fontFamily="monospace"
          fontWeight="900"
          fill={isWinner ? '#065f46' : digit === 0 ? '#64748b' : '#0f172a'}
        >
          {digit}
        </text>
      </g>
    </g>
  );
}

export default function S03DigitTowerSwapSim() {
  const [mode, setMode] = useState('tower'); // 'tower' | 'swap' | 'cards'

  // ── Mode 1: Tower Battle ──
  const [pairId, setPairId] = useState(COMPARE_PAIRS[0].id);
  const [spotlightCol, setSpotlightCol] = useState(0); // 0..4 (TTh..O)

  // ── Mode 2: Swap 2 Tiles ──
  const [swapId, setSwapId] = useState(SWAP_PRESETS[0].id);
  const [tiles, setTiles] = useState([...SWAP_PRESETS[0].digits]);
  const [pickedTile, setPickedTile] = useState(null);
  const [lastSwap, setLastSwap] = useState(null); // { a, b } sorted indices
  const [swapError, setSwapError] = useState('');
  const [swapsDone, setSwapsDone] = useState(0);

  // ── Mode 3: Real Cards ──
  const [deck, setDeck] = useState('bikes'); // 'bikes' | 'towns'
  const [sortedDir, setSortedDir] = useState('asc'); // null | 'asc' | 'desc'

  const pair = COMPARE_PAIRS.find((p) => p.id === pairId) || COMPARE_PAIRS[0];
  const dA = getDigits5(pair.a);
  const dB = getDigits5(pair.b);
  const firstNonA = Math.max(0, dA.findIndex((x) => x > 0));
  const firstNonB = Math.max(0, dB.findIndex((x) => x > 0));
  const firstDiff = dA.findIndex((val, i) => val !== dB[i]);
  const winner = pair.a > pair.b ? 'A' : pair.b > pair.a ? 'B' : 'tie';
  const decidedNow = spotlightCol === firstDiff;
  const pastDecision = spotlightCol > firstDiff;
  const winningSideAtDiff = dA[firstDiff] > dB[firstDiff] ? 'A' : 'B';
  const winningVal = Math.max(pair.a, pair.b);
  const losingVal = Math.min(pair.a, pair.b);

  const swapPreset = SWAP_PRESETS.find((s) => s.id === swapId) || SWAP_PRESETS[0];
  const origSwapVal = Number(swapPreset.digits.join(''));
  const currentSwapVal = Number(tiles.join(''));
  const delta = currentSwapVal - origSwapVal;
  const goalReached = swapPreset.checkGoal(currentSwapVal);
  const barMax = Math.max(swapPreset.barMax, currentSwapVal, origSwapVal);

  function selectPair(id) {
    setPairId(id);
    setSpotlightCol(0);
  }

  function loadSwap(id) {
    const next = SWAP_PRESETS.find((s) => s.id === id);
    if (!next) return;
    setSwapId(id);
    setTiles([...next.digits]);
    setPickedTile(null);
    setLastSwap(null);
    setSwapError('');
    setSwapsDone(0);
  }

  function handleTileTap(idx) {
    setSwapError('');
    if (pickedTile === null) {
      setPickedTile(idx);
      return;
    }
    if (pickedTile === idx) {
      setPickedTile(null);
      return;
    }
    const next = [...tiles];
    const tmp = next[pickedTile];
    next[pickedTile] = next[idx];
    next[idx] = tmp;

    if (next[0] === 0) {
      setSwapError('Oops! Putting 0 first turns it into a 4-digit number!');
      setPickedTile(null);
      return;
    }

    const lo = Math.min(pickedTile, idx);
    const hi = Math.max(pickedTile, idx);
    setTiles(next);
    setLastSwap({ a: lo, b: hi });
    setPickedTile(null);
    setSwapsDone((v) => v + 1);
  }

  const rawItems = deck === 'bikes' ? BIKE_PRICES : TOWN_POPS;
  const cardBarMax = deck === 'bikes' ? 100000 : 70000;
  const shownItems =
    sortedDir === 'asc'
      ? [...rawItems].sort((a, b) => a.value - b.value)
      : sortedDir === 'desc'
        ? [...rawItems].sort((a, b) => b.value - a.value)
        : rawItems;

  const note =
    mode === 'tower'
      ? decidedNow
        ? `Winner found! ${Math.max(dA[firstDiff], dB[firstDiff])} ${PLACE_META[firstDiff].key} beats ${Math.min(dA[firstDiff], dB[firstDiff])} ${PLACE_META[firstDiff].key}, so ${fmtIndian(winningVal)} wins!`
        : spotlightCol < firstDiff
          ? `Tie at ${PLACE_META[spotlightCol].key} (${dA[spotlightCol]} = ${dB[spotlightCol]}). Check the next tower on the right!`
          : `Already decided back at ${PLACE_META[firstDiff].key} — ${fmtIndian(winningVal)} > ${fmtIndian(losingVal)}!`
      : mode === 'swap'
        ? swapError ||
          (goalReached
            ? `${swapPreset.goalDoneText} ${fmtIndian(origSwapVal)} → ${fmtIndian(currentSwapVal)}.`
            : pickedTile !== null
              ? 'Now tap a second tile to swap them!'
              : swapsDone > 0
                ? `Swapped! ${fmtIndian(origSwapVal)} became ${fmtIndian(currentSwapVal)} (${delta >= 0 ? `+${fmtIndian(delta)}` : `−${fmtIndian(Math.abs(delta))}`}).`
                : swapPreset.goal)
        : deck === 'bikes'
          ? sortedDir === 'asc'
            ? 'Sorted lowest → highest! Mini Ride (₹39,999) has the shortest bar.'
            : sortedDir === 'desc'
              ? 'Sorted highest → lowest! Turbo E (₹94,983) stretches closest to ₹1,00,000.'
              : 'Every bar starts at ₹0 so you can see the true gap between prices!'
          : sortedDir === 'desc'
            ? 'Sorted highest → lowest! Town 6 (66,540) has the tallest population bar.'
            : sortedDir === 'asc'
              ? 'Sorted lowest → highest! Town 5 (45,858) has the smallest population bar.'
              : 'Every bar starts at 0 so you can compare town sizes fairly!';

  const spotCx = COL_CENTERS[spotlightCol];
  const diffCx = COL_CENTERS[firstDiff];
  const diffWinX =
    winningSideAtDiff === 'A'
      ? diffCx - TOWER_GAP / 2 - TOWER_W / 2
      : diffCx + TOWER_GAP / 2 + TOWER_W / 2;
  const diffWinH =
    winningSideAtDiff === 'A'
      ? getTowerHeight(firstDiff, dA[firstDiff], firstDiff < firstNonA)
      : getTowerHeight(firstDiff, dB[firstDiff], firstDiff < firstNonB);
  const diffCrownY = Math.max(54, GROUND_Y - diffWinH - 46);

  return (
    <LabShell
      question="Why does the bigger tower on the left always win — and how much does swapping 2 tiles change a number?"
      note={note}
    >
      {/* Top 3 clean mode tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'tower'} onClick={() => setMode('tower')}>
          Tower Battle
        </Pill>
        <Pill active={mode === 'swap'} onClick={() => setMode('swap')}>
          Swap 2 Tiles
        </Pill>
        <Pill active={mode === 'cards'} onClick={() => setMode('cards')}>
          Real Cards
        </Pill>
      </div>

      <Scene className="bg-[#fffdf7] p-3 sm:p-4">
        {/* ───────── TAB 1: TOWER BATTLE ───────── */}
        {mode === 'tower' && (
          <div className="flex flex-col items-center gap-3">
            {/* Pair selector pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {COMPARE_PAIRS.map((p) => (
                <Pill key={p.id} active={pairId === p.id} onClick={() => selectPair(p.id)}>
                  {p.label}
                </Pill>
              ))}
            </div>

            {/* Clean Color Key for Number A vs B */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 transition ${
                  (decidedNow || pastDecision) && winner === 'A'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200'
                    : 'border-sky-200 bg-sky-50 text-sky-900'
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-sky-600" />
                {pair.aName}: <span className="font-mono font-extrabold">{fmtIndian(pair.a)}{pair.unit || ''}</span>
              </span>
              <span className="text-xs font-black text-slate-400">vs</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 transition ${
                  (decidedNow || pastDecision) && winner === 'B'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200'
                    : 'border-orange-200 bg-orange-50 text-orange-900'
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                {pair.bName}: <span className="font-mono font-extrabold">{fmtIndian(pair.b)}{pair.unit || ''}</span>
              </span>
            </div>

            {/* Illustrated SVG Side-by-Side Skyscraper Battle */}
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-sky-50">
              <svg
                viewBox="0 0 640 310"
                className="h-auto w-full select-none"
                role="img"
                aria-label={`Place-value tower battle comparing ${fmtIndian(pair.a)} and ${fmtIndian(pair.b)}`}
              >
                <defs>
                  <linearGradient id="s03Sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e0f2fe" />
                    <stop offset="68%" stopColor="#f0f9ff" />
                    <stop offset="100%" stopColor="#fef9c3" />
                  </linearGradient>
                  <linearGradient id="s03Beam" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fde047" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#fef08a" stopOpacity="0.16" />
                  </linearGradient>
                </defs>

                {/* Sky & soft clouds */}
                <rect x="0" y="0" width="640" height="310" fill="url(#s03Sky)" />
                <g fill="#ffffff" opacity="0.72">
                  <ellipse cx="115" cy="42" rx="34" ry="12" />
                  <ellipse cx="136" cy="36" rx="22" ry="11" />
                  <ellipse cx="488" cy="46" rx="38" ry="12" />
                  <ellipse cx="514" cy="39" rx="20" ry="10" />
                </g>

                {/* Warm roving spotlight cone */}
                <polygon
                  points={`${spotCx - 26},0 ${spotCx + 26},0 ${spotCx + 56},${GROUND_Y} ${spotCx - 56},${GROUND_Y}`}
                  fill="url(#s03Beam)"
                />
                <line
                  x1={spotCx - 54}
                  x2={spotCx + 54}
                  y1={GROUND_Y}
                  y2={GROUND_Y}
                  stroke="#eab308"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.75"
                />

                {/* Ground lawn & shared baseline */}
                <rect x="0" y={GROUND_Y} width="640" height="36" fill="#d1fae5" />
                <line x1="20" x2="620" y1={GROUND_Y} y2={GROUND_Y} stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />

                {/* 5 Columns of Paired Skyscrapers */}
                {PLACE_META.map((place, colIdx) => {
                  const cx = COL_CENTERS[colIdx];
                  const isSpot = colIdx === spotlightCol;
                  const isDeciding = colIdx === firstDiff;
                  const emptyA = colIdx < firstNonA;
                  const emptyB = colIdx < firstNonB;
                  const hA = getTowerHeight(colIdx, dA[colIdx], emptyA);
                  const hB = getTowerHeight(colIdx, dB[colIdx], emptyB);
                  const winA = isDeciding && (decidedNow || pastDecision) && dA[colIdx] > dB[colIdx];
                  const winB = isDeciding && (decidedNow || pastDecision) && dB[colIdx] > dA[colIdx];

                  return (
                    <g
                      key={place.key}
                      onClick={() => setSpotlightCol(colIdx)}
                      style={{ cursor: 'pointer' }}
                    >
                      {/* Click hit zone */}
                      <rect x={cx - 52} y="20" width="104" height="284" fill="transparent" />

                      <TowerSprite
                        x={cx - TOWER_GAP / 2 - TOWER_W}
                        height={hA}
                        digit={dA[colIdx]}
                        isLeadingEmpty={emptyA}
                        isWinner={winA}
                        isSpot={isSpot}
                        color="#0284c7"
                        lightColor="#bae6fd"
                        darkColor="#075985"
                      />
                      <TowerSprite
                        x={cx + TOWER_GAP / 2}
                        height={hB}
                        digit={dB[colIdx]}
                        isLeadingEmpty={emptyB}
                        isWinner={winB}
                        isSpot={isSpot}
                        color="#f97316"
                        lightColor="#fed7aa"
                        darkColor="#c2410c"
                      />

                      {/* Column label pill on ground */}
                      <rect
                        x={cx - 32}
                        y={GROUND_Y + 8}
                        width="64"
                        height="20"
                        rx="10"
                        fill={isSpot ? place.color : '#ffffff'}
                        stroke={isSpot ? place.color : '#cbd5e1'}
                        strokeWidth="1.5"
                      />
                      <text
                        x={cx}
                        y={GROUND_Y + 21.5}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="900"
                        fill={isSpot ? '#ffffff' : place.color}
                      >
                        {place.key}
                      </text>
                    </g>
                  );
                })}

                {/* Tie Badge at active column when tied */}
                {spotlightCol < firstDiff && (
                  <g transform={`translate(${spotCx}, 24)`}>
                    <rect x="-46" y="-13" width="92" height="26" rx="13" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="900" fill="#92400e">
                      Tie! {dA[spotlightCol]} = {dB[spotlightCol]}
                    </text>
                  </g>
                )}

                {/* Glowing Crown over the Winning Tower at firstDiff */}
                {(decidedNow || pastDecision) && (
                  <CrownIcon x={diffWinX} y={diffCrownY} scale={decidedNow ? 1.05 : 0.82} />
                )}

                {/* Winning Callout Badge */}
                {decidedNow && (
                  <g transform={`translate(${Math.min(535, Math.max(105, diffCx))}, 24)`}>
                    <rect x="-90" y="-14" width="180" height="28" rx="14" fill="#059669" />
                    <text x="0" y="4.5" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#ffffff">
                      {Math.max(dA[firstDiff], dB[firstDiff])} {PLACE_META[firstDiff].key} beats{' '}
                      {Math.min(dA[firstDiff], dB[firstDiff])} {PLACE_META[firstDiff].key}!
                    </text>
                  </g>
                )}

                {/* If clicked past firstDiff, remind clearly */}
                {pastDecision && (
                  <g transform="translate(320, 24)">
                    <rect x="-106" y="-13" width="212" height="26" rx="13" fill="#0f766e" />
                    <text x="0" y="4" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
                      Already won at {PLACE_META[firstDiff].key}!
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Aligned PlaceBlockIcon strip for tactile visual anchor */}
            <div className="grid w-full max-w-2xl grid-cols-5 gap-1.5 px-1">
              {PLACE_META.map((place, colIdx) => {
                const isSpot = colIdx === spotlightCol;
                return (
                  <button
                    key={place.key}
                    type="button"
                    onClick={() => setSpotlightCol(colIdx)}
                    className={`flex cursor-pointer flex-col items-center gap-0.5 rounded-xl border-2 px-1 py-1.5 transition ${
                      isSpot
                        ? 'border-amber-400 bg-amber-50 shadow-xs'
                        : 'border-transparent bg-white/80 hover:border-slate-200 hover:bg-white'
                    }`}
                  >
                    <PlaceBlockIcon placeKey={place.key} size={24} />
                    <span className="text-[10px] font-extrabold" style={{ color: place.color }}>
                      {place.key}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Clean > / < Banner + Just 2 Big Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <span className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-4 py-1.5 font-mono text-base font-black text-emerald-900">
                {fmtIndian(pair.a)}{pair.unit || ''}{' '}
                <span className="mx-1 rounded-lg bg-emerald-600 px-2 py-0.5 text-white">
                  {winner === 'A' ? '>' : winner === 'B' ? '<' : '='}
                </span>{' '}
                {fmtIndian(pair.b)}{pair.unit || ''}
              </span>

              <button
                type="button"
                disabled={spotlightCol >= firstDiff}
                onClick={() => setSpotlightCol((c) => Math.min(firstDiff, c + 1))}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-emerald-600 disabled:opacity-85"
              >
                <Search className="h-4 w-4" />
                {spotlightCol >= firstDiff ? 'Winner Found!' : 'Compare Next Column →'}
              </button>

              <button
                type="button"
                onClick={() => setSpotlightCol(0)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-slate-200 bg-white px-4 py-2 text-xs font-extrabold text-slate-700 transition hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Spotlight
              </button>
            </div>
          </div>
        )}

        {/* ───────── TAB 2: SWAP 2 TILES ───────── */}
        {mode === 'swap' && (
          <div className="flex flex-col items-center gap-4 py-2">
            {/* Preset pills + Goal mode badge */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {SWAP_PRESETS.map((s) => (
                <Pill key={s.id} active={swapId === s.id} onClick={() => loadSwap(s.id)}>
                  {s.label}
                </Pill>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-extrabold ${
                  goalReached
                    ? 'border-emerald-400 bg-emerald-100 text-emerald-900'
                    : swapsDone <= 1
                      ? 'border-amber-300 bg-amber-50 text-amber-900'
                      : 'border-sky-300 bg-sky-50 text-sky-900'
                }`}
              >
                {goalReached && <Sparkles className="h-3.5 w-3.5 text-emerald-600" />}
                {goalReached
                  ? swapPreset.goalDoneText
                  : swapsDone === 0
                    ? `1-swap goal · ${swapPreset.goal}`
                    : swapsDone === 1
                      ? '1 swap done · Keep swapping freely!'
                      : `Free swaps · ${swapsDone} swaps`}
              </span>
            </div>

            {/* Curved Swap-Arc + Wooden Magnetic Digit Tiles */}
            <div className="w-full" style={{ maxWidth: tiles.length === 4 ? '320px' : '400px' }}>
              {/* SVG Swap-Arc aligned exactly with tile column centers */}
              <svg
                viewBox={`0 0 ${tiles.length * 100} 54`}
                className="h-auto w-full overflow-visible"
                aria-hidden="true"
              >
                {lastSwap && (() => {
                  const x1 = lastSwap.a * 100 + 50;
                  const x2 = lastSwap.b * 100 + 50;
                  const midX = (x1 + x2) / 2;
                  const span = lastSwap.b - lastSwap.a;
                  const peakY = Math.max(4, 30 - span * 6);
                  return (
                    <g>
                      <path
                        d={`M ${x1} 49 Q ${midX} ${peakY - 12} ${x2} 49`}
                        fill="none"
                        stroke="#0f766e"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray="6 4"
                      />
                      {/* Arrowheads on both ends pointing downward into the swapped tiles */}
                      <polygon points={`${x1 - 5.5},43 ${x1 + 5.5},43 ${x1},52`} fill="#0f766e" />
                      <polygon points={`${x2 - 5.5},43 ${x2 + 5.5},43 ${x2},52`} fill="#0f766e" />
                      <rect
                        x={midX - 44}
                        y={Math.max(0, peakY - 4)}
                        width="88"
                        height="20"
                        rx="10"
                        fill="#0f766e"
                      />
                      <text
                        x={midX}
                        y={Math.max(13, peakY + 9.5)}
                        textAnchor="middle"
                        fontSize="11.5"
                        fontWeight="800"
                        fill="#ffffff"
                      >
                        ← swapped →
                      </text>
                    </g>
                  );
                })()}
                {!lastSwap && (
                  <text
                    x={(tiles.length * 100) / 2}
                    y="38"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fill="#94a3b8"
                  >
                    {pickedTile !== null ? 'Tap a second tile to swap!' : 'Tap any 2 tiles to swap them'}
                  </text>
                )}
              </svg>

              {/* Wooden Magnetic Tiles Row */}
              <div className="flex w-full items-center justify-between gap-1.5">
                {tiles.map((dig, idx) => {
                  const selected = pickedTile === idx;
                  const justSwapped = lastSwap && (lastSwap.a === idx || lastSwap.b === idx);
                  const place = PLACE_META[5 - tiles.length + idx];
                  return (
                    <div key={idx} className="flex flex-1 justify-center">
                      <button
                        type="button"
                        onClick={() => handleTileTap(idx)}
                        className={`relative flex h-20 w-16 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 transition-all duration-150 ${
                          selected
                            ? '-translate-y-2 border-amber-500 bg-amber-100 shadow-[0_6px_0_0_#d97706] ring-4 ring-amber-200'
                            : justSwapped
                              ? 'border-teal-600 bg-[#fef3c7] shadow-[0_4px_0_0_#b48a52] ring-2 ring-teal-200'
                              : 'border-[#c8a36c] bg-gradient-to-b from-[#fffbeb] to-[#fde68a] shadow-[0_4px_0_0_#c8a36c] hover:-translate-y-0.5 hover:border-teal-600'
                        }`}
                      >
                        {/* Colored magnetic place-value strip on top */}
                        <span
                          className="absolute inset-x-0 top-0 h-2.5"
                          style={{ backgroundColor: place.color }}
                        />
                        <span
                          className="mt-2 text-[10px] font-black uppercase tracking-wide"
                          style={{ color: place.color }}
                        >
                          {place.key}
                        </span>
                        <span className="font-mono text-3xl font-black leading-none text-slate-900">
                          {dig}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Friendly leading-zero warning */}
            {swapError && (
              <div className="rounded-xl border-2 border-amber-300 bg-amber-50 px-4 py-2 text-center text-xs font-extrabold text-amber-900">
                {swapError}
              </div>
            )}

            {/* Visual Before vs After Bars + Delta Badge */}
            <div className="flex w-full max-w-lg flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <span className="w-12 text-right text-[11px] font-bold text-slate-500">Before</span>
                <div className="h-5 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-slate-400 transition-all duration-300"
                    style={{ width: `${Math.max(4, (origSwapVal / barMax) * 100)}%` }}
                  />
                </div>
                <span className="w-16 text-right font-mono text-xs font-extrabold tabular-nums text-slate-700">
                  {fmtIndian(origSwapVal)}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-12 text-right text-[11px] font-bold text-teal-700">After</span>
                <div className="h-5 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      goalReached ? 'bg-emerald-500' : delta > 0 ? 'bg-teal-600' : delta < 0 ? 'bg-rose-500' : 'bg-slate-400'
                    }`}
                    style={{ width: `${Math.max(4, (currentSwapVal / barMax) * 100)}%` }}
                  />
                </div>
                <span className="w-16 text-right font-mono text-xs font-extrabold tabular-nums text-slate-900">
                  {fmtIndian(currentSwapVal)}
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2">
                <span
                  className={`rounded-full px-3 py-1 font-mono text-xs font-black ${
                    delta > 0
                      ? 'bg-emerald-100 text-emerald-800'
                      : delta < 0
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  Change: {delta > 0 ? `+${fmtIndian(delta)}` : delta < 0 ? `−${fmtIndian(Math.abs(delta))}` : '0'}
                </span>

                <button
                  type="button"
                  onClick={() => loadSwap(swapId)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Start Over
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ───────── TAB 3: REAL CARDS (PROPORTIONAL BARS) ───────── */}
        {mode === 'cards' && (
          <div className="flex flex-col items-center gap-3.5">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Pill
                active={deck === 'bikes'}
                onClick={() => { setDeck('bikes'); setSortedDir('asc'); }}
              >
                Electric Bikes (₹)
              </Pill>
              <Pill
                active={deck === 'towns'}
                onClick={() => { setDeck('towns'); setSortedDir('desc'); }}
              >
                Town Populations
              </Pill>

              <span className="hidden h-5 w-px bg-slate-200 sm:inline-block" />

              <button
                type="button"
                onClick={() => setSortedDir(sortedDir === 'asc' ? null : 'asc')}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                  sortedDir === 'asc'
                    ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <ArrowUpNarrowWide className="h-3.5 w-3.5" /> Lowest → Highest
              </button>
              <button
                type="button"
                onClick={() => setSortedDir(sortedDir === 'desc' ? null : 'desc')}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                  sortedDir === 'desc'
                    ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <ArrowDownWideNarrow className="h-3.5 w-3.5" /> Highest → Lowest
              </button>
            </div>

            {/* Horizontal Proportional Bars from True 0 Baseline */}
            <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
              {/* True 0 baseline scale header */}
              <div className="mb-2 flex items-center gap-3">
                <div className="w-28 shrink-0 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  {deck === 'bikes' ? 'Bike' : 'Town'}
                </div>
                <div className="flex flex-1 justify-between font-mono text-[10px] font-bold text-slate-400">
                  <span>0</span>
                  <span>{deck === 'bikes' ? '₹50,000' : '35,000'}</span>
                  <span>{deck === 'bikes' ? '₹1,00,000' : '70,000'}</span>
                </div>
                <div className="w-20 shrink-0" />
              </div>

              <div className="flex flex-col gap-2">
                {shownItems.map((item, idx) => {
                  const pct = (item.value / cardBarMax) * 100;
                  const isTop = Boolean(sortedDir) && idx === 0;
                  const isExtremeMin = item.value === Math.min(...rawItems.map((x) => x.value));
                  const isExtremeMax = item.value === Math.max(...rawItems.map((x) => x.value));

                  return (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 rounded-xl border px-2.5 py-2 transition ${
                        isTop
                          ? 'border-emerald-400 bg-emerald-50/70'
                          : 'border-slate-100 bg-slate-50/60'
                      }`}
                    >
                      {/* Mini bike / town tag */}
                      <div className="flex w-28 shrink-0 items-center gap-1.5">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
                            deck === 'bikes'
                              ? 'bg-sky-100 text-sky-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {deck === 'bikes' ? (
                            <Bike className="h-3.5 w-3.5" />
                          ) : (
                            <Home className="h-3.5 w-3.5" />
                          )}
                        </span>
                        <div className="min-w-0 leading-tight">
                          <div className="truncate text-xs font-extrabold text-slate-800">
                            {item.name}
                          </div>
                          {sortedDir && (
                            <div className="text-[10px] font-bold text-slate-400">#{idx + 1}</div>
                          )}
                        </div>
                      </div>

                      {/* True-0 Proportional Bar */}
                      <div className="relative h-6 flex-1 overflow-hidden rounded-lg border-l-2 border-slate-500 bg-slate-100">
                        {/* Subtle midpoint guide */}
                        <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-slate-300/70" />
                        <div
                          className={`h-full rounded-r-lg transition-all duration-500 ${
                            isTop
                              ? 'bg-emerald-500'
                              : isExtremeMax
                                ? 'bg-teal-600'
                                : isExtremeMin
                                  ? 'bg-sky-500'
                                  : deck === 'bikes'
                                    ? 'bg-sky-600/85'
                                    : 'bg-orange-500/85'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      {/* Exact Value */}
                      <span className="w-20 shrink-0 text-right font-mono text-xs font-black tabular-nums text-slate-900 sm:text-sm">
                        {deck === 'bikes' ? `₹${fmtIndian(item.value)}` : fmtIndian(item.value)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-center text-[11px] font-medium text-slate-400">
              Illustrative textbook figures — not live prices or census counts
            </p>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
