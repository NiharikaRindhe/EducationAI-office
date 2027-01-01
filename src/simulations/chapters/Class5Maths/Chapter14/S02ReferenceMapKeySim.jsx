import { useRef, useState } from 'react';
import { Flag } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, CompassRose } from './Ch14Art';
import { CAMP_TENTS, ROOM_ITEMS, TENT_CLUES } from './ch14Configs';

const TENT_PALETTE = {
  blue: {
    body: '#3b82f6',
    roof: '#1d4ed8',
    door: '#dbeafe',
    btnActive: 'border-blue-700 bg-blue-600 text-white',
    dot: 'bg-blue-500',
  },
  green: {
    body: '#22c55e',
    roof: '#15803d',
    door: '#dcfce7',
    btnActive: 'border-emerald-700 bg-emerald-600 text-white',
    dot: 'bg-emerald-500',
  },
  purple: {
    body: '#a855f7',
    roof: '#7e22ce',
    door: '#f3e8ff',
    btnActive: 'border-purple-700 bg-purple-600 text-white',
    dot: 'bg-purple-500',
  },
  yellow: {
    body: '#facc15',
    roof: '#ca8a04',
    door: '#fef9c3',
    btnActive: 'border-yellow-600 bg-yellow-400 text-slate-900',
    dot: 'bg-yellow-400',
  },
  coral: {
    body: '#f97316',
    roof: '#c2410c',
    door: '#ffedd5',
  },
};

const EAST_SLOTS = [
  { id: 'e_ne', x: 438, y: 120, label: 'NE shore' },
  { id: 'e_mid', x: 454, y: 174, label: 'East shore' },
  { id: 'e_se', x: 432, y: 232, label: 'SE shore' },
];

const ROOM_CENTRE = { x: 290, y: 180 };
const ROOM_BOUNDS = { minX: 66, maxX: 456, minY: 66, maxY: 266 };

const SCHOOL_COLS = 6;
const SCHOOL_ROWS = 5;
const S_CELL = 50;
const S_LEFT = 46;
const S_TOP = 36;

const SCHOOL_SYMBOLS = [
  { id: 'gate', label: 'Gate', short: 'G', color: '#d97706' },
  { id: 'classroom', label: 'Classroom', short: 'C', color: '#4f46e5' },
  { id: 'garden', label: 'Garden', short: 'T', color: '#16a34a' },
  { id: 'library', label: 'Library', short: 'L', color: '#0891b2' },
];

function getDirection8(fromX, fromY, toX, toY) {
  const dx = toX - fromX;
  const dy = toY - fromY;
  if (Math.hypot(dx, dy) < 16) return 'Here';
  const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (deg >= -22.5 && deg < 22.5) return 'E';
  if (deg >= 22.5 && deg < 67.5) return 'SE';
  if (deg >= 67.5 && deg < 112.5) return 'S';
  if (deg >= 112.5 && deg < 157.5) return 'SW';
  if (deg >= 157.5 || deg < -157.5) return 'W';
  if (deg >= -157.5 && deg < -112.5) return 'NW';
  if (deg >= -112.5 && deg < -67.5) return 'N';
  return 'NE';
}

function TentGlyph({ x, y, colorKey, highlight = false }) {
  const pal = colorKey ? TENT_PALETTE[colorKey] : null;
  const body = pal ? pal.body : '#f1f5f9';
  const roof = pal ? pal.roof : '#64748b';
  const door = pal ? pal.door : '#e2e8f0';
  return (
    <g transform={`translate(${x}, ${y})`}>
      {highlight && (
        <circle cx="0" cy="0" r="27" fill="none" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="4 3" />
      )}
      <ellipse cx="0" cy="14" rx="22" ry="5" fill="#0f172a" fillOpacity="0.1" />
      <polygon
        points="-21,12 0,-18 21,12"
        fill={body}
        stroke={roof}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon points="-6,12 0,-2 6,12" fill={door} stroke={roof} strokeWidth="1.2" />
      {!colorKey && (
        <text x="0" y="6" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">
          ?
        </text>
      )}
    </g>
  );
}

function SymbolGlyph({ id, x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {id === 'gate' && (
        <g>
          <rect x="-13" y="-6" width="5" height="17" rx="1.5" fill="#b45309" />
          <rect x="8" y="-6" width="5" height="17" rx="1.5" fill="#b45309" />
          <path d="M -11 -5 Q 0 -17 11 -5" fill="none" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="-8" y1="3" x2="8" y2="3" stroke="#92400e" strokeWidth="2" />
        </g>
      )}
      {id === 'classroom' && (
        <g>
          <polygon points="-14,-2 0,-13 14,-2" fill="#4338ca" />
          <rect x="-11" y="-2" width="22" height="13" rx="1.5" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.6" />
          <rect x="-3" y="3" width="6" height="8" fill="#4f46e5" />
        </g>
      )}
      {id === 'garden' && (
        <g>
          <circle cx="-6" cy="2" r="7" fill="#4ade80" stroke="#15803d" strokeWidth="1.2" />
          <circle cx="6" cy="2" r="7" fill="#22c55e" stroke="#15803d" strokeWidth="1.2" />
          <circle cx="0" cy="-6" r="7.5" fill="#16a34a" stroke="#14532d" strokeWidth="1.2" />
          <circle cx="-4" cy="-3" r="1.8" fill="#facc15" />
          <circle cx="5" cy="2" r="1.8" fill="#fb7185" />
        </g>
      )}
      {id === 'library' && (
        <g>
          <path d="M -12 -7 Q -6 -10 0 -6 L 0 10 Q -6 6 -12 9 Z" fill="#cffafe" stroke="#0e7490" strokeWidth="1.6" />
          <path d="M 12 -7 Q 6 -10 0 -6 L 0 10 Q 6 6 12 9 Z" fill="#a5f3fc" stroke="#0e7490" strokeWidth="1.6" />
          <line x1="-9" y1="-1" x2="-3" y2="0" stroke="#0e7490" strokeWidth="1.1" />
          <line x1="3" y1="0" x2="9" y2="-1" stroke="#0e7490" strokeWidth="1.1" />
        </g>
      )}
    </g>
  );
}

function RoomItemGlyph({ item, selected }) {
  const stroke = selected ? '#0f766e' : '#334155';
  const ring = selected ? (
    <circle cx="0" cy="0" r="28" fill="#0f766e" fillOpacity="0.1" stroke="#0f766e" strokeWidth="2" strokeDasharray="4 3" />
  ) : null;

  return (
    <g transform={`translate(${item.x}, ${item.y})`} className="cursor-pointer">
      {ring}
      {item.id === 'window' && (
        <g>
          <rect x="-32" y="-12" width="64" height="20" rx="3" fill="#bae6fd" stroke={stroke} strokeWidth="2" />
          <line x1="0" y1="-12" x2="0" y2="8" stroke={stroke} strokeWidth="1.8" />
          <line x1="-32" y1="-2" x2="32" y2="-2" stroke={stroke} strokeWidth="1.4" />
        </g>
      )}
      {item.id === 'cupboard' && (
        <g>
          <rect x="-18" y="-22" width="36" height="44" rx="3" fill="#d6b48c" stroke={stroke} strokeWidth="2" />
          <line x1="0" y1="-22" x2="0" y2="22" stroke={stroke} strokeWidth="1.5" />
          <circle cx="-4" cy="0" r="1.8" fill="#5b3a1a" />
          <circle cx="4" cy="0" r="1.8" fill="#5b3a1a" />
        </g>
      )}
      {item.id === 'bed' && (
        <g>
          <rect x="-32" y="-18" width="64" height="36" rx="5" fill="#e0e7ff" stroke={stroke} strokeWidth="2" />
          <rect x="12" y="-13" width="16" height="26" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.4" />
          <rect x="-29" y="-15" width="36" height="30" rx="3" fill="#93c5fd" stroke="#2563eb" strokeWidth="1.2" />
        </g>
      )}
      {item.id === 'table' && (
        <g>
          <rect x="-16" y="-14" width="32" height="28" rx="4" fill="#fde68a" stroke={stroke} strokeWidth="2" />
          <circle cx="0" cy="0" r="5" fill="#fb923c" stroke="#9a3412" strokeWidth="1" />
        </g>
      )}
      <rect x="-36" y={item.id === 'window' ? 12 : 20} width="72" height="16" rx="8" fill="#ffffff" fillOpacity="0.92" stroke="#cbd5e1" strokeWidth="1" />
      <text
        x="0"
        y={item.id === 'window' ? 23 : 31}
        textAnchor="middle"
        fontSize="9.2"
        fontWeight="700"
        fill="#1e293b"
      >
        {item.label}
      </text>
    </g>
  );
}

function pickThreeFlagCells(placedMap) {
  const empty = [];
  const all = [];
  for (let r = 0; r < SCHOOL_ROWS; r += 1) {
    for (let c = 0; c < SCHOOL_COLS; c += 1) {
      const key = `${c},${r}`;
      all.push(key);
      if (!placedMap[key]) empty.push(key);
    }
  }
  const pool = empty.length >= 3 ? [...empty] : [...all];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 3);
}

export default function S02ReferenceMapKeySim() {
  const [mode, setMode] = useState('camp');

  // Camp Tents state
  const [activeClueId, setActiveClueId] = useState('blue');
  const [tentColors, setTentColors] = useState({});
  const [eastMode, setEastMode] = useState(false);
  const [placedEastSlot, setPlacedEastSlot] = useState(null);
  const [campTip, setCampTip] = useState(null);

  // Room Map state
  const roomSvgRef = useRef(null);
  const [girlPos, setGirlPos] = useState(ROOM_CENTRE);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [roomTip, setRoomTip] = useState(null);

  // School & Hunt state
  const [activeSymbol, setActiveSymbol] = useState('gate');
  const [gridMap, setGridMap] = useState({});
  const [huntMode, setHuntMode] = useState(false);
  const [hiddenFlags, setHiddenFlags] = useState([]);
  const [foundFlags, setFoundFlags] = useState([]);
  const [misses, setMisses] = useState([]);
  const [schoolTip, setSchoolTip] = useState(null);

  const activeTip = mode === 'camp' ? campTip : mode === 'room' ? roomTip : schoolTip;
  const selectedRoomItem = ROOM_ITEMS.find((it) => it.id === selectedItemId) || null;
  const girlAtCentre = Math.hypot(girlPos.x - ROOM_CENTRE.x, girlPos.y - ROOM_CENTRE.y) < 12;

  const placedSymbolsList = SCHOOL_SYMBOLS.filter((sym) =>
    Object.values(gridMap).includes(sym.id)
  );

  // Camp Tents handlers
  function handleClueSelect(clueId) {
    setEastMode(false);
    setActiveClueId(clueId);
  }

  function handleToggleEastMode() {
    const next = !eastMode;
    setEastMode(next);
    if (next) {
      setCampTip({
        tone: 'info',
        title: 'East Tent',
        text: 'Tap any highlighted empty slot east of the lake.',
      });
    } else {
      setCampTip(null);
    }
  }

  function handleTentClick(tent) {
    if (eastMode) {
      setCampTip({
        tone: 'oops',
        title: 'Overlap',
        text: 'Pick one of the highlighted empty spots east of the lake.',
      });
      return;
    }
    const clue = TENT_CLUES.find((c) => c.id === activeClueId);
    if (!clue) return;
    if (tent.id === clue.target) {
      const nextColors = { ...tentColors, [tent.id]: clue.color };
      setTentColors(nextColors);
      const solvedCount = CAMP_TENTS.filter((t) => nextColors[t.id] === t.color).length;
      if (solvedCount === CAMP_TENTS.length) {
        setCampTip({
          tone: 'aha',
          title: 'All matched',
          text: 'All 4 camp tents match their compass and landmark clues!',
        });
      } else {
        setCampTip({
          tone: 'aha',
          title: 'Match',
          text: `${clue.label} (${solvedCount}/4 placed).`,
        });
      }
    } else {
      setCampTip({
        tone: 'oops',
        title: 'Recheck clue',
        text: `This tent is "${tent.clue}". Try ${clue.label.split(' → ')[0]}.`,
      });
    }
  }

  function handleEastSlotClick(slot) {
    setPlacedEastSlot(slot.id);
    setCampTip({
      tone: 'aha',
      title: 'Valid spot',
      text: `Placed at ${slot.label} — clearly east of the lake with no overlap!`,
    });
  }

  // Room Map handlers
  function moveGirlTo(nx, ny, label) {
    const clampedX = Math.max(ROOM_BOUNDS.minX, Math.min(ROOM_BOUNDS.maxX, nx));
    const clampedY = Math.max(ROOM_BOUNDS.minY, Math.min(ROOM_BOUNDS.maxY, ny));
    setGirlPos({ x: clampedX, y: clampedY });
    if (selectedRoomItem) {
      const dir = getDirection8(clampedX, clampedY, selectedRoomItem.x, selectedRoomItem.y);
      const changed = dir !== selectedRoomItem.dirFromCenter;
      setRoomTip({
        tone: changed ? 'aha' : 'info',
        title: `${selectedRoomItem.label}: ${dir}`,
        text: changed
          ? `Changed from ${selectedRoomItem.dirFromCenter} (centre) to ${dir} — reference point matters!`
          : `Still ${dir} from ${label || 'this spot'}.`,
      });
    } else {
      setRoomTip({
        tone: 'info',
        title: label ? `Girl: ${label}` : 'Girl moved',
        text: 'Tap any room object to check its new direction from her.',
      });
    }
  }

  function handleRoomFloorClick(e) {
    const svg = roomSvgRef.current;
    if (!svg) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const loc = pt.matrixTransform(ctm.inverse());
    moveGirlTo(loc.x, loc.y);
  }

  function handleRoomItemClick(item, e) {
    e.stopPropagation();
    setSelectedItemId(item.id);
    const dir = getDirection8(girlPos.x, girlPos.y, item.x, item.y);
    const changed = !girlAtCentre && dir !== item.dirFromCenter;
    setRoomTip({
      tone: 'aha',
      title: `${item.label} → ${dir}`,
      text: changed
        ? `${dir} from here (was ${item.dirFromCenter} at centre) — directions shift with reference!`
        : `${item.label} is ${dir} of the Girl.`,
    });
  }

  // School & Hunt handlers
  function handleToggleHunt() {
    if (huntMode) {
      setHuntMode(false);
      setHiddenFlags([]);
      setFoundFlags([]);
      setMisses([]);
      setSchoolTip(null);
    } else {
      const flags = pickThreeFlagCells(gridMap);
      setHiddenFlags(flags);
      setFoundFlags([]);
      setMisses([]);
      setHuntMode(true);
      setSchoolTip({
        tone: 'info',
        title: 'Finder Mode',
        text: '3 flags are hidden secretly — tap squares to find them all!',
      });
    }
  }

  function handleSchoolCellClick(c, r) {
    const key = `${c},${r}`;
    if (!huntMode) {
      const next = { ...gridMap };
      if (next[key] === activeSymbol) {
        delete next[key];
      } else {
        next[key] = activeSymbol;
      }
      setGridMap(next);
      const symLabel = SCHOOL_SYMBOLS.find((s) => s.id === activeSymbol)?.label;
      setSchoolTip({
        tone: 'info',
        title: next[key] ? `${symLabel} added` : 'Cleared',
        text: next[key] ? `Auto-synced ${symLabel} into the Map Key.` : 'Square cleared.',
      });
      return;
    }

    // Finder mode: flags stay secret until tapped
    if (foundFlags.includes(key) || misses.includes(key)) return;
    if (hiddenFlags.includes(key)) {
      const nextFound = [...foundFlags, key];
      setFoundFlags(nextFound);
      const totalTries = nextFound.length + misses.length;
      if (nextFound.length === hiddenFlags.length) {
        setSchoolTip({
          tone: 'aha',
          title: 'All 3 found',
          text: `Discovered all 3 hidden flags in ${totalTries} taps!`,
        });
      } else {
        setSchoolTip({
          tone: 'aha',
          title: `Flag ${nextFound.length}/3`,
          text: `Nice find! ${3 - nextFound.length} hidden flag${3 - nextFound.length === 1 ? '' : 's'} left.`,
        });
      }
    } else {
      const nextMisses = [...misses, key];
      setMisses(nextMisses);
      const remaining = hiddenFlags.filter((fk) => !foundFlags.includes(fk));
      let nearest = null;
      let bestDist = Infinity;
      for (const fk of remaining) {
        const [fc, fr] = fk.split(',').map(Number);
        const d = Math.hypot(fc - c, fr - r);
        if (d < bestDist) {
          bestDist = d;
          nearest = { c: fc, r: fr };
        }
      }
      const hintDir = nearest ? getDirection8(c, r, nearest.c, nearest.r) : '';
      setSchoolTip({
        tone: 'oops',
        title: 'Empty',
        text: hintDir ? `No flag here — try ${hintDir} of this square.` : 'No flag here.',
      });
    }
  }

  return (
    <LabShell>
      {/* Mode pill bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'camp'} onClick={() => setMode('camp')}>
          Camp Tents
        </Pill>
        <Pill active={mode === 'room'} onClick={() => setMode('room')}>
          Room Map
        </Pill>
        <Pill active={mode === 'school'} onClick={() => setMode('school')}>
          School &amp; Hunt
        </Pill>
      </div>

      {/* Fixed-viewBox SVG Scene */}
      <Scene>
        <svg
          ref={mode === 'room' ? roomSvgRef : undefined}
          viewBox="0 0 560 320"
          className="block h-auto w-full select-none"
          role="img"
          aria-label={
            mode === 'camp'
              ? 'Camp tents around road and lake'
              : mode === 'room'
              ? 'Room map with movable reference girl'
              : 'School grid map builder and hidden flag hunt'
          }
        >
          {mode === 'camp' && (
            <g>
              {/* Park / campsite ground */}
              <rect x="0" y="0" width="560" height="320" fill="#ecfdf5" />
              <circle cx="52" cy="48" r="16" fill="#bbf7d0" />
              <circle cx="46" cy="264" r="20" fill="#bbf7d0" />
              <circle cx="496" cy="276" r="18" fill="#bbf7d0" />

              {/* Curved N-S road west of lake */}
              <path
                d="M 162 0 C 138 78, 134 150, 152 222 C 162 262, 148 295, 140 320"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="30"
              />
              <path
                d="M 162 0 C 138 78, 134 150, 152 222 C 162 262, 148 295, 140 320"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="2.5"
                strokeDasharray="10 8"
              />
              <text x="148" y="22" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#475569">
                Road
              </text>

              {/* Organic Lake east of road */}
              <path
                d="M 294 142 C 304 120, 356 122, 384 144 C 406 162, 404 198, 378 212 C 348 228, 298 220, 286 196 C 278 178, 284 156, 294 142 Z"
                fill="#7dd3fc"
                stroke="#0284c7"
                strokeWidth="2.5"
              />
              <path
                d="M 316 168 Q 332 162 348 168 M 328 186 Q 344 180 360 186"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <text x="342" y="176" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0c4a6e">
                Lake
              </text>

              {/* Fixed CompassRose */}
              <CompassRose cx={506} cy={56} r={24} />

              {/* Verified CAMP_TENTS */}
              {CAMP_TENTS.map((tent) => (
                <g
                  key={tent.id}
                  onClick={() => handleTentClick(tent)}
                  className="cursor-pointer"
                  role="button"
                  aria-label={`Tent ${tent.clue}`}
                >
                  <TentGlyph
                    x={tent.x}
                    y={tent.y}
                    colorKey={tentColors[tent.id]}
                  />
                </g>
              ))}

              {/* 3 valid empty slots east of lake when East Tent mode is active */}
              {EAST_SLOTS.map((slot) => {
                const isPlaced = placedEastSlot === slot.id;
                if (!eastMode && !isPlaced) return null;
                return (
                  <g
                    key={slot.id}
                    onClick={() => eastMode && handleEastSlotClick(slot)}
                    className={eastMode ? 'cursor-pointer' : undefined}
                  >
                    {isPlaced ? (
                      <TentGlyph x={slot.x} y={slot.y} colorKey="coral" highlight={eastMode} />
                    ) : (
                      <g transform={`translate(${slot.x}, ${slot.y})`}>
                        <circle
                          cx="0"
                          cy="0"
                          r="24"
                          fill="#fef3c7"
                          fillOpacity="0.85"
                          stroke="#0f766e"
                          strokeWidth="2.2"
                          strokeDasharray="5 4"
                        />
                        <text x="0" y="4" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f766e">
                          +
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {mode === 'room' && (
            <g>
              {/* Room walls & wooden floor */}
              <rect x="0" y="0" width="560" height="320" fill="#f1f5f9" />
              <rect
                x="42"
                y="40"
                width="436"
                height="248"
                rx="10"
                fill="#fefce8"
                stroke="#64748b"
                strokeWidth="4"
                onClick={handleRoomFloorClick}
                className="cursor-crosshair"
              />
              {/* Subtle floorboards */}
              {[90, 140, 190, 240].map((y) => (
                <line
                  key={y}
                  x1="44"
                  y1={y}
                  x2="476"
                  y2={y}
                  stroke="#fef08a"
                  strokeWidth="1.2"
                  pointerEvents="none"
                />
              ))}
              {/* Centre reference rug */}
              <ellipse
                cx={ROOM_CENTRE.x}
                cy={ROOM_CENTRE.y}
                rx="62"
                ry="42"
                fill="#ccfbf1"
                fillOpacity="0.45"
                stroke="#5eead4"
                strokeWidth="1.5"
                strokeDasharray="5 4"
                pointerEvents="none"
              />

              {/* Fixed CompassRose outside room wall */}
              <CompassRose cx={520} cy={62} r={22} />

              {/* Sightline from Girl to selected item */}
              {selectedRoomItem && (
                <g pointerEvents="none">
                  <line
                    x1={girlPos.x}
                    y1={girlPos.y}
                    x2={selectedRoomItem.x}
                    y2={selectedRoomItem.y}
                    stroke="#0f766e"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                  {(() => {
                    const mx = (girlPos.x + selectedRoomItem.x) / 2;
                    const my = (girlPos.y + selectedRoomItem.y) / 2;
                    const dir = getDirection8(girlPos.x, girlPos.y, selectedRoomItem.x, selectedRoomItem.y);
                    return (
                      <g transform={`translate(${mx}, ${my})`}>
                        <rect x="-16" y="-10" width="32" height="20" rx="10" fill="#0f766e" />
                        <text x="0" y="3.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">
                          {dir}
                        </text>
                      </g>
                    );
                  })()}
                </g>
              )}

              {/* Verified ROOM_ITEMS */}
              {ROOM_ITEMS.map((item) => (
                <g key={item.id} onClick={(e) => handleRoomItemClick(item, e)}>
                  <RoomItemGlyph item={item} selected={selectedItemId === item.id} />
                </g>
              ))}

              {/* Movable Girl reference marker */}
              <g
                style={{
                  transform: `translate(${girlPos.x}px, ${girlPos.y}px)`,
                  transition: 'transform 220ms ease',
                }}
                pointerEvents="none"
              >
                {/* Tiny N/E/S/W ticks radiating from Girl */}
                <line x1="0" y1="-22" x2="0" y2="-30" stroke="#b91c1c" strokeWidth="1.6" />
                <line x1="0" y1="22" x2="0" y2="30" stroke="#64748b" strokeWidth="1.4" />
                <line x1="-22" y1="0" x2="-30" y2="0" stroke="#64748b" strokeWidth="1.4" />
                <line x1="22" y1="0" x2="30" y2="0" stroke="#64748b" strokeWidth="1.4" />

                <circle cx="0" cy="0" r="17" fill="#0d9488" stroke="#ffffff" strokeWidth="2.5" />
                <circle cx="0" cy="-3" r="6.5" fill="#fed7aa" />
                <path d="M -8 10 Q 0 2 8 10" fill="#ffffff" />
                <rect x="-16" y="19" width="32" height="14" rx="7" fill="#0f766e" />
                <text x="0" y="29" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#ffffff">
                  Girl
                </text>
              </g>
            </g>
          )}

          {mode === 'school' && (
            <g>
              <rect x="0" y="0" width="560" height="320" fill="#f8fafc" />
              <CompassRose cx={506} cy={58} r={22} />

              {/* 6x5 School grid */}
              <rect
                x={S_LEFT}
                y={S_TOP}
                width={SCHOOL_COLS * S_CELL}
                height={SCHOOL_ROWS * S_CELL}
                rx="8"
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="1.8"
              />
              {Array.from({ length: SCHOOL_ROWS }, (_, r) =>
                Array.from({ length: SCHOOL_COLS }, (_, c) => {
                  const key = `${c},${r}`;
                  const symId = gridMap[key];
                  const isFound = foundFlags.includes(key);
                  const isMiss = misses.includes(key);
                  const cx = S_LEFT + c * S_CELL + S_CELL / 2;
                  const cy = S_TOP + r * S_CELL + S_CELL / 2;
                  return (
                    <g
                      key={key}
                      onClick={() => handleSchoolCellClick(c, r)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={S_LEFT + c * S_CELL}
                        y={S_TOP + r * S_CELL}
                        width={S_CELL}
                        height={S_CELL}
                        fill={
                          isFound
                            ? '#dcfce7'
                            : isMiss
                            ? '#f1f5f9'
                            : huntMode
                            ? '#f8fafc'
                            : '#ffffff'
                        }
                        stroke="#e2e8f0"
                        strokeWidth="1"
                      />
                      {symId && <SymbolGlyph id={symId} x={cx} y={cy} scale={isFound ? 0.85 : 1} />}
                      {isFound && (
                        <g transform={`translate(${cx}, ${cy})`}>
                          <line x1="-6" y1="12" x2="-6" y2="-13" stroke="#991b1b" strokeWidth="2.4" strokeLinecap="round" />
                          <polygon points="-5,-13 13,-7 -5,0" fill="#ef4444" stroke="#b91c1c" strokeWidth="1" />
                        </g>
                      )}
                      {isMiss && !symId && (
                        <circle cx={cx} cy={cy} r="3.5" fill="#94a3b8" />
                      )}
                      {isMiss && symId && (
                        <circle cx={cx + 15} cy={cy - 15} r="3" fill="#94a3b8" />
                      )}
                    </g>
                  );
                })
              )}

              {/* Column/Row subtle coordinates */}
              {Array.from({ length: SCHOOL_COLS }, (_, c) => (
                <text
                  key={`c-${c}`}
                  x={S_LEFT + c * S_CELL + S_CELL / 2}
                  y={S_TOP + SCHOOL_ROWS * S_CELL + 15}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#64748b"
                >
                  {String.fromCharCode(65 + c)}
                </text>
              ))}
              {Array.from({ length: SCHOOL_ROWS }, (_, r) => (
                <text
                  key={`r-${r}`}
                  x={S_LEFT - 12}
                  y={S_TOP + r * S_CELL + S_CELL / 2 + 3.5}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#64748b"
                >
                  {r + 1}
                </text>
              ))}

              {/* Auto-synced Map Key / Legend */}
              <g transform="translate(372, 102)">
                <rect x="0" y="0" width="166" height="184" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
                <text x="14" y="22" fontSize="10.5" fontWeight="800" fill="#0f766e">
                  KEY / LEGEND
                </text>
                <line x1="14" y1="30" x2="152" y2="30" stroke="#e2e8f0" strokeWidth="1.2" />

                {placedSymbolsList.length === 0 ? (
                  <text x="83" y="96" textAnchor="middle" fontSize="10" fontWeight="600" fill="#94a3b8">
                    Tap grid to add symbols
                  </text>
                ) : (
                  placedSymbolsList.map((sym, idx) => (
                    <g key={sym.id} transform={`translate(0, ${48 + idx * 32})`}>
                      <SymbolGlyph id={sym.id} x={28} y={0} scale={0.78} />
                      <text x="50" y="4" fontSize="11.5" fontWeight="700" fill="#1e293b">
                        {sym.label}
                      </text>
                    </g>
                  ))
                )}

                {huntMode && (
                  <g transform="translate(14, 152)">
                    <rect x="0" y="0" width="138" height="22" rx="11" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1" />
                    <text x="69" y="14.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b91c1c">
                      Flags found: {foundFlags.length} / 3
                    </text>
                  </g>
                )}
              </g>
            </g>
          )}
        </svg>
      </Scene>

      {/* Compact control row */}
      <div className="flex min-h-[2.5rem] flex-wrap items-center justify-center gap-2">
        {mode === 'camp' && (
          <>
            {TENT_CLUES.map((clue) => {
              const pal = TENT_PALETTE[clue.color];
              const isSelected = !eastMode && activeClueId === clue.id;
              return (
                <button
                  key={clue.id}
                  type="button"
                  onClick={() => handleClueSelect(clue.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? pal.btnActive
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${isSelected ? 'bg-white/90' : pal.dot}`}
                    aria-hidden="true"
                  />
                  {clue.label}
                </button>
              );
            })}
            <Pill active={eastMode} onClick={handleToggleEastMode}>
              Place East Tent
            </Pill>
          </>
        )}

        {mode === 'room' && (
          <>
            <Pill
              active={girlAtCentre}
              onClick={() => moveGirlTo(ROOM_CENTRE.x, ROOM_CENTRE.y, 'Centre')}
            >
              Centre
            </Pill>
            <Pill
              active={Math.hypot(girlPos.x - 290, girlPos.y - 128) < 12}
              onClick={() => moveGirlTo(290, 128, 'By Window')}
            >
              By Window
            </Pill>
            <Pill
              active={Math.hypot(girlPos.x - 356, girlPos.y - 190) < 12}
              onClick={() => moveGirlTo(356, 190, 'By Bed')}
            >
              By Bed
            </Pill>
            <Pill
              active={Math.hypot(girlPos.x - 178, girlPos.y - 148) < 12}
              onClick={() => moveGirlTo(178, 148, 'By Cupboard')}
            >
              By Cupboard
            </Pill>
          </>
        )}

        {mode === 'school' && (
          <>
            {SCHOOL_SYMBOLS.map((sym) => (
              <Pill
                key={sym.id}
                disabled={huntMode}
                active={!huntMode && activeSymbol === sym.id}
                onClick={() => setActiveSymbol(sym.id)}
              >
                {sym.label}
              </Pill>
            ))}
            <button
              type="button"
              onClick={handleToggleHunt}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                huntMode
                  ? 'border-rose-600 bg-rose-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-800'
              }`}
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              {huntMode ? 'Exit Finder' : 'Hide 3 Flags'}
            </button>
          </>
        )}
      </div>

      {/* Reserved slot for triggered 1-line CoachTip (zero layout shift) */}
      <div className="flex min-h-[2.25rem] items-center justify-center">
        {activeTip ? (
          <CoachTip tone={activeTip.tone} title={activeTip.title}>
            {activeTip.text}
          </CoachTip>
        ) : null}
      </div>
    </LabShell>
  );
}
