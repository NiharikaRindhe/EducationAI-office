import { useState } from 'react';
import { LabShell, Pill, Scene, StepperControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, CompassRose } from './Ch14Art';
import { ZOO_ANIMALS, ZOO_COLOR_DOTS, ZOO_LOOKUP_COORDS } from './ch14Configs';

const GRID_MAX = 12;
const STEP = 26;
const ORIGIN_X = 82;
const ORIGIN_Y = 330;
const GRID_RIGHT = ORIGIN_X + GRID_MAX * STEP;
const GRID_TOP = ORIGIN_Y - GRID_MAX * STEP;

const gx = (x) => ORIGIN_X + x * STEP;
const gy = (y) => ORIGIN_Y - y * STEP;

const ANIMAL_BY_COORD = new Map(ZOO_ANIMALS.map((a) => [`${a.x},${a.y}`, a]));
const ANIMAL_BY_ID = new Map(ZOO_ANIMALS.map((a) => [a.id, a]));
const READ_ANIMALS = ['lion', 'elephant', 'tortoise', 'deer', 'panda', 'crocodile']
  .map((id) => ANIMAL_BY_ID.get(id))
  .filter(Boolean);

const SWAP_CHIPS = ['panda', 'tortoise', 'snake'].map((id) => ANIMAL_BY_ID.get(id)).filter(Boolean);

const DOT_LABEL_OFFSET = {
  red: { dx: 0, dy: 16, anchor: 'middle' },
  green: { dx: -8, dy: -10, anchor: 'end' },
  blue: { dx: 0, dy: -10, anchor: 'middle' },
  orange: { dx: 9, dy: 14, anchor: 'start' },
  black: { dx: 0, dy: 16, anchor: 'middle' },
  pink: { dx: 0, dy: -10, anchor: 'middle' },
};

const MODES = [
  { id: 'swap', label: 'Origin & Swap Trap' },
  { id: 'animals', label: 'Find / Write Animals' },
  { id: 'dots', label: 'Plot 6 Dots' },
];

const GRID_INDICES = Array.from({ length: GRID_MAX + 1 }, (_, i) => i);

function GuidePath({ x, y, dashed = false, showLabels = true, opacity = 1 }) {
  if (x === 0 && y === 0) return null;
  const px = gx(x);
  const py = gy(y);
  const dashAttr = dashed ? '5 4' : undefined;
  return (
    <g pointerEvents="none" opacity={opacity}>
      {x > 0 ? (
        <line
          x1={ORIGIN_X}
          y1={ORIGIN_Y}
          x2={px}
          y2={ORIGIN_Y}
          stroke="#0f766e"
          strokeWidth={dashed ? 2 : 2.8}
          strokeDasharray={dashAttr}
          strokeLinecap="round"
        />
      ) : null}
      {y > 0 ? (
        <line
          x1={px}
          y1={ORIGIN_Y}
          x2={px}
          y2={py}
          stroke="#d97706"
          strokeWidth={dashed ? 2 : 2.8}
          strokeDasharray={dashAttr}
          strokeLinecap="round"
        />
      ) : null}
      {showLabels && x > 0 ? (
        <g transform={`translate(${(ORIGIN_X + px) / 2}, ${ORIGIN_Y - 7})`}>
          <rect x="-15" y="-8" width="30" height="14" rx="4" fill="#ccfbf1" fillOpacity="0.92" />
          <text textAnchor="middle" y="2.5" fontSize="9" fontWeight="800" fill="#0f766e">
            {x} E
          </text>
        </g>
      ) : null}
      {showLabels && y > 0 ? (
        <g transform={`translate(${px + (x >= 11 ? -21 : 21)}, ${(ORIGIN_Y + py) / 2})`}>
          <rect x="-15" y="-7.5" width="30" height="14" rx="4" fill="#fef3c7" fillOpacity="0.94" />
          <text textAnchor="middle" y="2.5" fontSize="9" fontWeight="800" fill="#b45309">
            {y} N
          </text>
        </g>
      ) : null}
    </g>
  );
}

export default function S05ZooCoordinatesSim() {
  const [mode, setMode] = useState('swap');
  const [showRays, setShowRays] = useState(true);
  const [hoverCoord, setHoverCoord] = useState(null);

  // Mode 1: Origin & Swap Trap
  const [swapPoint, setSwapPoint] = useState({ x: 4, y: 1 });

  // Mode 2: Find / Write Animals
  const [animalSub, setAnimalSub] = useState('find');
  const [findIdx, setFindIdx] = useState(0);
  const [foundCoords, setFoundCoords] = useState([]);
  const [readIdx, setReadIdx] = useState(0);
  const [solvedReadIds, setSolvedReadIds] = useState([]);
  const [guessX, setGuessX] = useState(0);
  const [guessY, setGuessY] = useState(0);

  // Mode 3: Plot 6 Dots
  const [activeDotId, setActiveDotId] = useState(ZOO_COLOR_DOTS[0].id);
  const [plottedIds, setPlottedIds] = useState([]);
  const [missPoint, setMissPoint] = useState(null);

  // Triggered 1-line CoachTip (null when idle!)
  const [tip, setTip] = useState(null);

  const activeFindCoord = ZOO_LOOKUP_COORDS[findIdx];
  const activeReadAnimal = READ_ANIMALS[readIdx];
  const activeDot = ZOO_COLOR_DOTS.find((d) => d.id === activeDotId) || ZOO_COLOR_DOTS[0];

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setTip(null);
    setMissPoint(null);
  };

  const switchAnimalSub = (nextSub) => {
    setAnimalSub(nextSub);
    setTip(null);
    setMissPoint(null);
  };

  const selectSwapChip = (animal) => {
    setSwapPoint({ x: animal.x, y: animal.y });
    if (animal.x === animal.y) {
      setTip({
        tone: 'info',
        title: `(${animal.x}, ${animal.y})`,
        text: `${animal.name} has equal x and y — swapping stays at (${animal.x}, ${animal.y}).`,
      });
    } else {
      const other = ANIMAL_BY_COORD.get(`${animal.y},${animal.x}`);
      setTip({
        tone: 'oops',
        title: 'Swap trap',
        text: `(${animal.x}, ${animal.y}) is ${animal.name}, while (${animal.y}, ${animal.x}) is ${other ? other.name : 'empty'} — x East first, y North second!`,
      });
    }
  };

  const handleIntersectionClick = (x, y) => {
    const animal = ANIMAL_BY_COORD.get(`${x},${y}`);

    if (mode === 'swap') {
      setSwapPoint({ x, y });
      if (x === 0 && y === 0) {
        setTip({
          tone: 'info',
          title: 'Origin',
          text: '(0, 0) is the starting corner — 0 East, 0 North.',
        });
      } else if ((x === 4 && y === 1) || (x === 1 && y === 4)) {
        const other = ANIMAL_BY_COORD.get(`${y},${x}`);
        setTip({
          tone: 'oops',
          title: 'Swap trap',
          text: `(${x}, ${y}) is ${animal.name}, while (${y}, ${x}) is ${other ? other.name : 'empty'} — order matters!`,
        });
      } else if (animal) {
        setTip({
          tone: 'info',
          title: `(${x}, ${y})`,
          text: `${animal.name}: go ${x} East along x, then ${y} North along y.`,
        });
      } else {
        setTip({
          tone: 'info',
          title: `(${x}, ${y})`,
          text: `Empty intersection — ${x} East first, then ${y} North.`,
        });
      }
      return;
    }

    if (mode === 'animals') {
      if (animalSub === 'read') {
        setGuessX(x);
        setGuessY(y);
        return;
      }
      const [tx, ty] = activeFindCoord;
      const targetAnimal = ANIMAL_BY_COORD.get(`${tx},${ty}`);
      if (x === tx && y === ty) {
        const key = `${tx},${ty}`;
        const nextFound = foundCoords.includes(key) ? foundCoords : [...foundCoords, key];
        setFoundCoords(nextFound);
        setTip({
          tone: 'aha',
          title: nextFound.length === ZOO_LOOKUP_COORDS.length ? 'All 6 found' : 'Found',
          text:
            nextFound.length === ZOO_LOOKUP_COORDS.length
              ? `(${tx}, ${ty}) is ${targetAnimal?.name ?? 'here'} — all 6 zoo lookups solved!`
              : `(${tx}, ${ty}) is ${targetAnimal?.name ?? 'here'} — ${tx} East, ${ty} North.`,
        });
      } else if (x === ty && y === tx && tx !== ty) {
        setTip({
          tone: 'oops',
          title: 'Swapped',
          text: `That's (${x}, ${y}). Find (${tx}, ${ty}): go ${tx} East first, then ${ty} North.`,
        });
      } else {
        setTip({
          tone: 'oops',
          title: 'Try again',
          text: `That's (${x}, ${y})${animal ? ` (${animal.name})` : ''}. Find (${tx}, ${ty}).`,
        });
      }
      return;
    }

    // Mode 3: Plot 6 Dots
    const target = activeDot;
    if (x === target.x && y === target.y) {
      setMissPoint(null);
      const nextPlotted = plottedIds.includes(target.id)
        ? plottedIds
        : [...plottedIds, target.id];
      setPlottedIds(nextPlotted);
      const nextUnplotted = ZOO_COLOR_DOTS.find((d) => !nextPlotted.includes(d.id));
      if (nextUnplotted) {
        setActiveDotId(nextUnplotted.id);
      }
      setTip({
        tone: 'aha',
        title: nextPlotted.length === ZOO_COLOR_DOTS.length ? 'All 6 plotted' : 'Plotted',
        text:
          nextPlotted.length === ZOO_COLOR_DOTS.length
            ? `${target.name} placed at (${target.x}, ${target.y}) — all 6 colour dots complete!`
            : `${target.name} dot plotted at (${target.x}, ${target.y}).`,
      });
    } else {
      setMissPoint({ x, y });
      if (x === target.y && y === target.x && target.x !== target.y) {
        setTip({
          tone: 'oops',
          title: 'Swapped',
          text: `You tapped (${x}, ${y}). Place ${target.name} at (${target.x}, ${target.y}) — x first, y second.`,
        });
      } else {
        setTip({
          tone: 'oops',
          title: 'Missed',
          text: `You tapped (${x}, ${y}). Place ${target.name} at (${target.x}, ${target.y}).`,
        });
      }
    }
  };

  const handleFindNextOrReset = () => {
    if (foundCoords.length === ZOO_LOOKUP_COORDS.length) {
      setFoundCoords([]);
      setFindIdx(0);
      setTip(null);
      return;
    }
    for (let step = 1; step <= ZOO_LOOKUP_COORDS.length; step += 1) {
      const idx = (findIdx + step) % ZOO_LOOKUP_COORDS.length;
      const [cx, cy] = ZOO_LOOKUP_COORDS[idx];
      if (!foundCoords.includes(`${cx},${cy}`)) {
        setFindIdx(idx);
        setTip(null);
        return;
      }
    }
  };

  const handleReadCheck = () => {
    const isSolved = solvedReadIds.includes(activeReadAnimal.id);
    if (isSolved && solvedReadIds.length === READ_ANIMALS.length) {
      setSolvedReadIds([]);
      setReadIdx(0);
      setGuessX(0);
      setGuessY(0);
      setTip(null);
      return;
    }
    if (isSolved) {
      for (let step = 1; step <= READ_ANIMALS.length; step += 1) {
        const idx = (readIdx + step) % READ_ANIMALS.length;
        if (!solvedReadIds.includes(READ_ANIMALS[idx].id)) {
          setReadIdx(idx);
          setGuessX(0);
          setGuessY(0);
          setTip(null);
          return;
        }
      }
      return;
    }
    if (guessX === activeReadAnimal.x && guessY === activeReadAnimal.y) {
      const nextSolved = [...solvedReadIds, activeReadAnimal.id];
      setSolvedReadIds(nextSolved);
      setTip({
        tone: 'aha',
        title: nextSolved.length === READ_ANIMALS.length ? 'All 6 read' : 'Exact',
        text:
          nextSolved.length === READ_ANIMALS.length
            ? `${activeReadAnimal.name} is at (${activeReadAnimal.x}, ${activeReadAnimal.y}) — all 6 coordinates solved!`
            : `${activeReadAnimal.name} is at (${activeReadAnimal.x}, ${activeReadAnimal.y}).`,
      });
    } else if (
      guessX === activeReadAnimal.y &&
      guessY === activeReadAnimal.x &&
      activeReadAnimal.x !== activeReadAnimal.y
    ) {
      setTip({
        tone: 'oops',
        title: 'Swapped',
        text: `(${guessX}, ${guessY}) is backwards — read East (x) first, then North (y).`,
      });
    } else {
      setTip({
        tone: 'oops',
        title: 'Not quite',
        text: `(${guessX}, ${guessY}) misses ${activeReadAnimal.name} — count East for x, North for y.`,
      });
    }
  };

  const resetDots = () => {
    setPlottedIds([]);
    setMissPoint(null);
    setActiveDotId(ZOO_COLOR_DOTS[0].id);
    setTip(null);
  };

  // Determine which point displays guide rays
  let primaryRay = null;
  let secondarySwapRay = null;
  if (mode === 'swap' && showRays) {
    primaryRay = swapPoint;
    if ((swapPoint.x === 4 && swapPoint.y === 1) || (swapPoint.x === 1 && swapPoint.y === 4)) {
      secondarySwapRay = { x: swapPoint.y, y: swapPoint.x };
    }
  } else if (mode === 'animals' && showRays) {
    if (animalSub === 'find') {
      const [tx, ty] = activeFindCoord;
      if (foundCoords.includes(`${tx},${ty}`)) {
        primaryRay = { x: tx, y: ty };
      }
    } else if (solvedReadIds.includes(activeReadAnimal.id)) {
      primaryRay = { x: activeReadAnimal.x, y: activeReadAnimal.y };
    }
  } else if (mode === 'dots' && showRays && plottedIds.includes(activeDotId)) {
    primaryRay = { x: activeDot.x, y: activeDot.y };
  }

  // Right-side live inspector readout (fixed box inside SVG — zero HTML shift)
  let inspectCoord = hoverCoord;
  if (!inspectCoord) {
    if (mode === 'swap') {
      inspectCoord = swapPoint;
    } else if (mode === 'animals' && animalSub === 'read') {
      inspectCoord = { x: activeReadAnimal.x, y: activeReadAnimal.y };
    } else if (mode === 'dots' && plottedIds.includes(activeDotId)) {
      inspectCoord = { x: activeDot.x, y: activeDot.y };
    }
  }
  const inspectAnimal = inspectCoord ? ANIMAL_BY_COORD.get(`${inspectCoord.x},${inspectCoord.y}`) : null;
  const inspectDot = inspectCoord
    ? ZOO_COLOR_DOTS.find((d) => plottedIds.includes(d.id) && d.x === inspectCoord.x && d.y === inspectCoord.y)
    : null;
  const inspectCoordLabel =
    mode === 'animals' && animalSub === 'read' && !solvedReadIds.includes(activeReadAnimal.id) && inspectAnimal?.id === activeReadAnimal.id
      ? '(?, ?)'
      : inspectCoord
      ? `(${inspectCoord.x}, ${inspectCoord.y})`
      : '—';
  const inspectTitle = inspectAnimal
    ? inspectAnimal.name
    : inspectDot
    ? `${inspectDot.name} dot`
    : inspectCoord && inspectCoord.x === 0 && inspectCoord.y === 0
    ? 'Origin'
    : inspectCoord
    ? 'Intersection'
    : 'Tap grid';

  const currentReadSolved = solvedReadIds.includes(activeReadAnimal.id);

  return (
    <LabShell>
      {/* 1. Single Pill mode bar */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MODES.map((m) => (
          <Pill key={m.id} active={mode === m.id} onClick={() => switchMode(m.id)}>
            {m.label}
          </Pill>
        ))}
      </div>

      {/* 2. Fixed-viewBox SVG intersection grid */}
      <Scene className="p-2">
        <svg
          viewBox="0 0 560 374"
          className="mx-auto block h-auto w-full max-w-[680px] select-none"
          role="img"
          aria-label="Zoo coordinates 0 to 12 intersection grid"
          onMouseLeave={() => setHoverCoord(null)}
        >
          {/* Soft map backdrop */}
          <rect
            x={ORIGIN_X - 4}
            y={GRID_TOP - 4}
            width={GRID_MAX * STEP + 8}
            height={GRID_MAX * STEP + 8}
            rx="8"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1.2"
          />

          {/* Grid lines */}
          {GRID_INDICES.map((i) => (
            <g key={`grid-${i}`}>
              <line
                x1={gx(i)}
                y1={GRID_TOP}
                x2={gx(i)}
                y2={ORIGIN_Y}
                stroke={i === 0 ? '#0f766e' : '#cbd5e1'}
                strokeWidth={i === 0 ? 2 : 0.9}
              />
              <line
                x1={ORIGIN_X}
                y1={gy(i)}
                x2={GRID_RIGHT}
                y2={gy(i)}
                stroke={i === 0 ? '#d97706' : '#cbd5e1'}
                strokeWidth={i === 0 ? 2 : 0.9}
              />
              {/* X-axis tick numbers */}
              <text
                x={gx(i)}
                y={ORIGIN_Y + 15}
                textAnchor="middle"
                fontSize="10"
                fontWeight={i === 0 ? '800' : '600'}
                fill={i === 0 ? '#0f766e' : '#475569'}
              >
                {i}
              </text>
              {/* Y-axis tick numbers */}
              {i > 0 ? (
                <text
                  x={ORIGIN_X - 10}
                  y={gy(i) + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fontWeight="600"
                  fill="#475569"
                >
                  {i}
                </text>
              ) : null}
            </g>
          ))}

          {/* Axis titles */}
          <text
            x={ORIGIN_X + (GRID_MAX * STEP) / 2}
            y="364"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill="#0f766e"
          >
            x (East →)
          </text>
          <text
            x="36"
            y={ORIGIN_Y - (GRID_MAX * STEP) / 2}
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill="#b45309"
            transform={`rotate(-90, 36, ${ORIGIN_Y - (GRID_MAX * STEP) / 2})`}
          >
            y (North ↑)
          </text>

          {/* Paired swap comparison path */}
          {secondarySwapRay ? (
            <GuidePath
              x={secondarySwapRay.x}
              y={secondarySwapRay.y}
              dashed
              showLabels={false}
              opacity={0.55}
            />
          ) : null}

          {/* Primary orthogonal guide path */}
          {primaryRay ? <GuidePath x={primaryRay.x} y={primaryRay.y} /> : null}

          {/* Subtle origin marker (0, 0) */}
          <circle cx={ORIGIN_X} cy={ORIGIN_Y} r="4.5" fill="#0f766e" stroke="#ffffff" strokeWidth="1.5" />

          {/* Hover ring */}
          {hoverCoord ? (
            <circle
              cx={gx(hoverCoord.x)}
              cy={gy(hoverCoord.y)}
              r="11.5"
              fill="#0d9488"
              fillOpacity="0.14"
              stroke="#0f766e"
              strokeWidth="1.4"
              pointerEvents="none"
            />
          ) : null}

          {/* Swap Trap highlight rings */}
          {mode === 'swap' ? (
            <g pointerEvents="none">
              {secondarySwapRay ? (
                <circle
                  cx={gx(secondarySwapRay.x)}
                  cy={gy(secondarySwapRay.y)}
                  r="13.5"
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="2"
                  strokeDasharray="3 2.5"
                />
              ) : null}
              <circle
                cx={gx(swapPoint.x)}
                cy={gy(swapPoint.y)}
                r="13.5"
                fill="none"
                stroke="#0f766e"
                strokeWidth="2.4"
              />
            </g>
          ) : null}

          {/* Animals mode focus ring */}
          {mode === 'animals' && animalSub === 'read' ? (
            <circle
              cx={gx(activeReadAnimal.x)}
              cy={gy(activeReadAnimal.y)}
              r="14"
              fill="#0d9488"
              fillOpacity={currentReadSolved ? 0.16 : 0.12}
              stroke={currentReadSolved ? '#059669' : '#0f766e'}
              strokeWidth="2.5"
              strokeDasharray={currentReadSolved ? undefined : '4 2.5'}
              pointerEvents="none"
            />
          ) : null}

          {/* Found animal rings in Find mode */}
          {mode === 'animals' && animalSub === 'find'
            ? foundCoords.map((key) => {
                const [fx, fy] = key.split(',').map(Number);
                return (
                  <circle
                    key={`found-${key}`}
                    cx={gx(fx)}
                    cy={gy(fy)}
                    r="13.5"
                    fill="#10b981"
                    fillOpacity="0.16"
                    stroke="#059669"
                    strokeWidth="2.2"
                    pointerEvents="none"
                  />
                );
              })
            : null}

          {/* Zoo animal badges on exact grid intersections */}
          <g pointerEvents="none" opacity={mode === 'dots' ? 0.72 : 1}>
            {ZOO_ANIMALS.map((a) => {
              const cx = gx(a.x);
              const cy = gy(a.y);
              const isHighlighted =
                (mode === 'swap' && swapPoint.x === a.x && swapPoint.y === a.y) ||
                (mode === 'animals' && animalSub === 'read' && activeReadAnimal.id === a.id) ||
                (hoverCoord && hoverCoord.x === a.x && hoverCoord.y === a.y);
              return (
                <g key={a.id} transform={`translate(${cx}, ${cy})`}>
                  <circle
                    r={isHighlighted ? 10.5 : 9}
                    fill={a.color}
                    stroke="#ffffff"
                    strokeWidth="1.8"
                  />
                  <text
                    y="3"
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="800"
                    fill="#ffffff"
                    letterSpacing="-0.2"
                  >
                    {a.short}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Miss indicator in Plot 6 Dots mode */}
          {mode === 'dots' && missPoint ? (
            <g
              transform={`translate(${gx(missPoint.x)}, ${gy(missPoint.y)})`}
              pointerEvents="none"
            >
              <circle r="8" fill="#fef3c7" fillOpacity="0.85" stroke="#d97706" strokeWidth="1.8" strokeDasharray="3 2" />
              <line x1="-3.5" y1="-3.5" x2="3.5" y2="3.5" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="3.5" y1="-3.5" x2="-3.5" y2="3.5" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          ) : null}

          {/* Plotted coloured dots */}
          {ZOO_COLOR_DOTS.filter((d) => plottedIds.includes(d.id)).map((d) => {
            const offset = DOT_LABEL_OFFSET[d.id] || { dx: 0, dy: -10, anchor: 'middle' };
            const isSelected = mode === 'dots' && activeDotId === d.id;
            return (
              <g key={`dot-${d.id}`} transform={`translate(${gx(d.x)}, ${gy(d.y)})`} pointerEvents="none">
                {isSelected ? (
                  <circle r="11.5" fill="none" stroke={d.hex} strokeWidth="2" strokeDasharray="3 2" />
                ) : null}
                <circle r="7" fill={d.hex} stroke="#ffffff" strokeWidth="2" />
                <text
                  x={offset.dx}
                  y={offset.dy}
                  textAnchor={offset.anchor}
                  fontSize="9"
                  fontWeight="800"
                  fill={d.hex}
                >
                  {d.name}
                </text>
              </g>
            );
          })}

          {/* Interactive intersection hit-targets */}
          <g>
            {GRID_INDICES.map((x) =>
              GRID_INDICES.map((y) => {
                const a = ANIMAL_BY_COORD.get(`${x},${y}`);
                const label = a ? `${a.name} (${x}, ${y})` : `(${x}, ${y})`;
                return (
                  <circle
                    key={`hit-${x}-${y}`}
                    cx={gx(x)}
                    cy={gy(y)}
                    r="11.5"
                    fill="transparent"
                    style={{ cursor: 'pointer' }}
                    aria-label={label}
                    onMouseEnter={() => setHoverCoord({ x, y })}
                    onClick={() => handleIntersectionClick(x, y)}
                  />
                );
              })
            )}
          </g>

          {/* Right margin: CompassRose + live coordinate card + colour key */}
          <CompassRose cx={482} cy={60} r={24} />

          <g transform="translate(422, 110)">
            <rect
              x="0"
              y="0"
              width="122"
              height="74"
              rx="10"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.2"
            />
            <text x="61" y="19" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">
              {hoverCoord ? 'Hovering' : 'Selected'}
            </text>
            <text x="61" y="39" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
              {inspectTitle}
            </text>
            <text
              x="61"
              y="59"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="800"
              fill="#0f766e"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              {inspectCoordLabel}
            </text>
          </g>

          <g transform="translate(422, 202)">
            <rect
              x="0"
              y="0"
              width="122"
              height="80"
              rx="10"
              fill="#ffffff"
              stroke="#e2e8f0"
              strokeWidth="1.1"
            />
            <text x="12" y="20" fontSize="9.5" fontWeight="800" fill="#334155">
              Guide Key
            </text>
            <line x1="12" y1="36" x2="32" y2="36" stroke="#0f766e" strokeWidth="2.6" strokeLinecap="round" />
            <text x="38" y="39" fontSize="9.5" fontWeight="600" fill="#334155">
              x East first
            </text>
            <line x1="12" y1="53" x2="32" y2="53" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" />
            <text x="38" y="56" fontSize="9.5" fontWeight="600" fill="#334155">
              y North second
            </text>
            <circle cx="22" cy="69" r="3.8" fill="#0f766e" stroke="#ffffff" strokeWidth="1" />
            <text x="38" y="72" fontSize="9.5" fontWeight="600" fill="#334155">
              Origin (0, 0)
            </text>
          </g>
        </svg>
      </Scene>

      {/* 3. Compact mode controls (fixed min-height to prevent shift) */}
      <div className="flex min-h-[2.75rem] flex-wrap items-center justify-center gap-1.5">
        {mode === 'swap' ? (
          <>
            {SWAP_CHIPS.map((a) => (
              <Pill
                key={a.id}
                active={swapPoint.x === a.x && swapPoint.y === a.y}
                onClick={() => selectSwapChip(a)}
              >
                {a.name} ({a.x},{a.y})
              </Pill>
            ))}
            <Pill active={showRays} onClick={() => setShowRays((v) => !v)}>
              {showRays ? 'Rays: On' : 'Rays: Off'}
            </Pill>
          </>
        ) : null}

        {mode === 'animals' ? (
          <>
            <Pill active={animalSub === 'find'} onClick={() => switchAnimalSub('find')}>
              Find by (x, y)
            </Pill>
            <Pill active={animalSub === 'read'} onClick={() => switchAnimalSub('read')}>
              Read (x, y)
            </Pill>
            {animalSub === 'find' ? (
              <>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-900">
                  Tap ({activeFindCoord[0]}, {activeFindCoord[1]})
                  <span className="font-mono text-[11px] text-teal-700">
                    {foundCoords.length}/{ZOO_LOOKUP_COORDS.length}
                  </span>
                </span>
                <Pill active={false} onClick={handleFindNextOrReset}>
                  {foundCoords.length === ZOO_LOOKUP_COORDS.length ? 'Reset' : 'Next'}
                </Pill>
              </>
            ) : (
              <>
                <StepperControl label="x" value={guessX} min={0} max={GRID_MAX} onChange={setGuessX} />
                <StepperControl label="y" value={guessY} min={0} max={GRID_MAX} onChange={setGuessY} />
                <Pill active={!currentReadSolved} onClick={handleReadCheck}>
                  {solvedReadIds.length === READ_ANIMALS.length && currentReadSolved
                    ? 'Reset'
                    : currentReadSolved
                    ? 'Next'
                    : 'Check'}
                </Pill>
              </>
            )}
          </>
        ) : null}

        {mode === 'dots' ? (
          <>
            {ZOO_COLOR_DOTS.map((d) => {
              const plotted = plottedIds.includes(d.id);
              const active = activeDotId === d.id;
              return (
                <Pill
                  key={d.id}
                  active={active}
                  onClick={() => {
                    setActiveDotId(d.id);
                    setMissPoint(null);
                  }}
                  className="inline-flex items-center gap-1.5"
                >
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-white/80"
                    style={{ backgroundColor: d.hex }}
                    aria-hidden="true"
                  />
                  <span>
                    {d.name} ({d.x},{d.y}){plotted ? ' ✓' : ''}
                  </span>
                </Pill>
              );
            })}
            <Pill active={false} onClick={resetDots} disabled={plottedIds.length === 0}>
              Reset
            </Pill>
          </>
        ) : null}
      </div>

      {/* 4. Reserved feedback slot below <Scene> (zero layout shift, empty when idle) */}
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
