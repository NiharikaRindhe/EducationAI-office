import { useMemo, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw, Save, Trash2, Undo2 } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, CompassRose } from './Ch14Art';
import { ANT_FOODS } from './ch14Configs';

const OX = 320;
const OY = 140;
const CELL = 28;
const X_MIN = -4;
const X_MAX = 4;
const Y_MIN = -5;
const Y_MAX = 4;

const DIRS = {
  N: { dx: 0, dy: 1, label: 'N' },
  E: { dx: 1, dy: 0, label: 'E' },
  S: { dx: 0, dy: -1, label: 'S' },
  W: { dx: -1, dy: 0, label: 'W' },
};

function toSvg(x, y) {
  return { sx: OX + x * CELL, sy: OY - y * CELL };
}

function segKey(ax, ay, bx, by) {
  return `${ax},${ay}->${bx},${by}`;
}

function expandPath(coords) {
  const segs = [];
  for (let i = 0; i < coords.length - 1; i++) {
    const [ax, ay] = coords[i];
    const [bx, by] = coords[i + 1];
    const steps = Math.abs(bx - ax) + Math.abs(by - ay);
    const ux = Math.sign(bx - ax);
    const uy = Math.sign(by - ay);
    for (let s = 0; s < steps; s++) {
      segs.push([ax + ux * s, ay + uy * s, ax + ux * (s + 1), ay + uy * (s + 1)]);
    }
  }
  return segs;
}

// NCERT p. 177 directed textbook arrows
const TEXTBOOK_PATHS = {
  laddoo: expandPath([[0, 0], [2, 0]]),
  sugar: expandPath([[0, 0], [0, 3]]),
  bread: expandPath([[0, 0], [-3, 0], [-3, -2]]),
  apple: expandPath([[0, 0], [0, -4], [2, -4], [2, -2]]),
};

// Legal alternate arrows for Compare Shortest practice mode (all reach Apple at (2, -2))
const ALT_PATHS = {
  eastSouth: expandPath([[0, 0], [2, 0], [2, -2]]), // 2E -> 2S = 4 cm
  southEast: expandPath([[0, 0], [0, -2], [2, -2]]), // 2S -> 2E = 4 cm
};

function buildDirectedEdges(mode) {
  const forward = new Set();
  const reverse = new Set();
  const list = [];

  const addSegs = (segs, group) => {
    for (const [ax, ay, bx, by] of segs) {
      const f = segKey(ax, ay, bx, by);
      const r = segKey(bx, by, ax, ay);
      if (!forward.has(f)) {
        forward.add(f);
        reverse.add(r);
        list.push({ ax, ay, bx, by, group });
      }
    }
  };

  addSegs(TEXTBOOK_PATHS.laddoo, 'laddoo');
  addSegs(TEXTBOOK_PATHS.sugar, 'sugar');
  addSegs(TEXTBOOK_PATHS.bread, 'bread');
  addSegs(TEXTBOOK_PATHS.apple, 'apple');

  if (mode === 'compare') {
    addSegs(ALT_PATHS.eastSouth, 'alt');
    addSegs(ALT_PATHS.southEast, 'alt');
  }

  return { forward, reverse, list };
}

function summarizeMoves(moves) {
  if (moves.length === 0) return '—';
  const parts = [];
  for (const m of moves) {
    const last = parts[parts.length - 1];
    if (last && last.dir === m) last.count += 1;
    else parts.push({ dir: m, count: 1 });
  }
  return parts.map((p) => `${p.count}${p.dir}`).join(' → ');
}

const FOOD_COLORS = {
  laddoo: '#d97706',
  sugar: '#0284c7',
  bread: '#b45309',
  apple: '#dc2626',
};

function FoodMarker({ food, selected, reached }) {
  const { sx, sy } = toSvg(food.x, food.y);
  const col = FOOD_COLORS[food.id] || '#334155';
  const labelDy = food.y >= 2 ? -15 : food.id === 'laddoo' ? -15 : 22;
  return (
    <g transform={`translate(${sx}, ${sy})`}>
      {(selected || reached) && (
        <circle
          cx="0"
          cy="0"
          r="14"
          fill={reached ? '#10b981' : col}
          fillOpacity="0.16"
          stroke={reached ? '#059669' : col}
          strokeWidth="2"
        />
      )}
      <circle cx="0" cy="0" r="8" fill={col} stroke="#ffffff" strokeWidth="2" />
      <text x="0" y="3" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">
        {food.label[0]}
      </text>
      <text x="0" y={labelDy} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={reached ? '#065f46' : '#1e293b'}>
        {food.label}
      </text>
    </g>
  );
}

function GridArrow({ ax, ay, bx, by, color, dashed, highlight }) {
  const p1 = toSvg(ax, ay);
  const p2 = toSvg(bx, by);
  const mx = (p1.sx + p2.sx) / 2;
  const my = (p1.sy + p2.sy) / 2;
  const ang = (Math.atan2(p2.sy - p1.sy, p2.sx - p1.sx) * 180) / Math.PI;
  return (
    <g opacity={highlight ? 1 : 0.72}>
      <line
        x1={p1.sx}
        y1={p1.sy}
        x2={p2.sx}
        y2={p2.sy}
        stroke={color}
        strokeWidth={highlight ? 3.2 : 2.2}
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      <polygon
        points="4.5,0 -3,-3.6 -3,3.6"
        fill={color}
        transform={`translate(${mx}, ${my}) rotate(${ang})`}
      />
    </g>
  );
}

export default function S04DirectedAntGridSim() {
  const [mode, setMode] = useState('follow');
  const [targetId, setTargetId] = useState('apple');
  const [trail, setTrail] = useState([[0, 0]]);
  const [moves, setMoves] = useState([]);
  const [tip, setTip] = useState(null);
  const [savedRoutes, setSavedRoutes] = useState([]);

  const activeTargetId = mode === 'compare' ? 'apple' : targetId;
  const activeTarget = ANT_FOODS.find((f) => f.id === activeTargetId);
  const [cx, cy] = trail[trail.length - 1];
  const dist = moves.length;

  const { forward, reverse, list: edgeList } = useMemo(() => buildDirectedEdges(mode), [mode]);

  const walkedSegs = useMemo(() => {
    const arr = [];
    for (let i = 0; i < trail.length - 1; i++) {
      arr.push([trail[i][0], trail[i][1], trail[i + 1][0], trail[i + 1][1]]);
    }
    return arr;
  }, [trail]);

  const atFood = useMemo(() => {
    return ANT_FOODS.find((f) => f.x === cx && f.y === cy) || null;
  }, [cx, cy]);

  const atApple = cx === 2 && cy === -2;

  const minSavedCm = useMemo(() => {
    if (savedRoutes.length < 2) return null;
    const lengths = savedRoutes.map((r) => r.cm);
    const minVal = Math.min(...lengths);
    const maxVal = Math.max(...lengths);
    return minVal < maxVal ? minVal : null;
  }, [savedRoutes]);

  function resetTrail() {
    setTrail([[0, 0]]);
    setMoves([]);
    setTip(null);
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setTrail([[0, 0]]);
    setMoves([]);
    setTip(null);
    if (nextMode === 'compare') {
      setTargetId('apple');
    }
  }

  function selectFood(id) {
    setTargetId(id);
    setTrail([[0, 0]]);
    setMoves([]);
    setTip(null);
  }

  function stepDir(dirKey) {
    const d = DIRS[dirKey];
    const nx = cx + d.dx;
    const ny = cy + d.dy;
    const fKey = segKey(cx, cy, nx, ny);
    const rKey = segKey(cx, cy, nx, ny);

    if (!forward.has(fKey)) {
      if (reverse.has(rKey)) {
        setTip({ tone: 'oops', title: 'Oops', text: 'Follow arrow direction!' });
      } else {
        setTip({ tone: 'oops', title: 'Oops', text: 'No arrow that way — follow the drawn arrows.' });
      }
      return;
    }

    const nextTrail = [...trail, [nx, ny]];
    const nextMoves = [...moves, dirKey];
    setTrail(nextTrail);
    setMoves(nextMoves);

    const reached = ANT_FOODS.find((f) => f.x === nx && f.y === ny);
    if (reached) {
      if (mode === 'compare' && reached.id === 'apple') {
        setTip({ tone: 'aha', title: 'Reached', text: `Apple reached in ${nextMoves.length} cm! Save Route to compare.` });
      } else if (mode === 'follow' && reached.id === activeTargetId) {
        setTip({ tone: 'aha', title: 'Exact', text: `${reached.label} reached in ${nextMoves.length} cm!` });
      } else if (mode === 'follow') {
        setTip({ tone: 'info', title: 'Reached', text: `At ${reached.label} (${nextMoves.length} cm) — Clear to try ${activeTarget.label}.` });
      } else {
        setTip(null);
      }
    } else {
      setTip(null);
    }
  }

  function undoStep() {
    if (trail.length <= 1) return;
    setTrail((prev) => prev.slice(0, -1));
    setMoves((prev) => prev.slice(0, -1));
    setTip(null);
  }

  function saveCompareRoute() {
    if (!atApple) return;
    const sig = moves.join('');
    if (savedRoutes.some((r) => r.sig === sig)) {
      setTip({ tone: 'oops', title: 'Saved', text: 'That exact route is already saved.' });
      return;
    }
    if (savedRoutes.length >= 3) {
      setTip({ tone: 'oops', title: 'Full', text: 'Remove a saved route to add another.' });
      return;
    }
    setSavedRoutes((prev) => [
      ...prev,
      { sig, summary: summarizeMoves(moves), cm: moves.length },
    ]);
    setTip({ tone: 'aha', title: 'Saved', text: `Saved ${summarizeMoves(moves)} (${moves.length} cm).` });
  }

  function removeSavedRoute(sig) {
    setSavedRoutes((prev) => prev.filter((r) => r.sig !== sig));
  }

  const antSvg = toSvg(cx, cy);
  const antDeg = moves.length
    ? { N: -90, E: 0, S: 90, W: 180 }[moves[moves.length - 1]]
    : 0;

  // Grid dots
  const dots = [];
  for (let gx = X_MIN; gx <= X_MAX; gx++) {
    for (let gy = Y_MIN; gy <= Y_MAX; gy++) {
      dots.push({ gx, gy, ...toSvg(gx, gy) });
    }
  }

  // Highlighted food list in Compare vs Follow
  const visibleFoods = mode === 'compare'
    ? ANT_FOODS.filter((f) => f.id === 'apple' || f.id === 'laddoo')
    : ANT_FOODS;

  return (
    <LabShell>
      {/* Mode Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'follow'} onClick={() => switchMode('follow')}>
          Follow Arrows
        </Pill>
        <Pill active={mode === 'compare'} onClick={() => switchMode('compare')}>
          Compare Shortest
        </Pill>
      </div>

      {/* Fixed-height SVG Scene */}
      <Scene className="bg-white">
        <svg
          viewBox="0 0 640 310"
          className="block w-full select-none"
          role="img"
          aria-label="1 cm dotted coordinate grid with directed arrow paths from the ant at origin to food items"
        >
          <rect x="0" y="0" width="640" height="310" fill="#f8fafc" />

          {/* Left side compact badge + 1 cm interval legend */}
          {mode === 'compare' && (
            <g transform="translate(14, 16)">
              <rect x="0" y="0" width="166" height="22" rx="11" fill="#eef2ff" stroke="#6366f1" strokeWidth="1.2" />
              <text x="83" y="14.5" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#3730a3">
                Compare route lengths (cm)
              </text>
            </g>
          )}

          <g transform="translate(22, 260)">
            <rect x="-8" y="-20" width="136" height="40" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="8" y1="-2" x2="36" y2="-2" stroke="#0d9488" strokeWidth="5" />
            <line x1="8" y1="-7" x2="8" y2="3" stroke="#0f766e" strokeWidth="1.5" />
            <line x1="36" y1="-7" x2="36" y2="3" stroke="#0f766e" strokeWidth="1.5" />
            <text x="46" y="1.5" fontSize="9.8" fontWeight="700" fill="#0f172a">1 interval = 1 cm</text>
            <text x="8" y="13" fontSize="8.5" fontWeight="600" fill="#64748b">Count segments, not dots</text>
          </g>

          {/* Subtle grid hairlines */}
          <g stroke="#e2e8f0" strokeWidth="1">
            {Array.from({ length: X_MAX - X_MIN + 1 }, (_, i) => {
              const x = X_MIN + i;
              const pTop = toSvg(x, Y_MAX);
              const pBot = toSvg(x, Y_MIN);
              return <line key={`vx${x}`} x1={pTop.sx} y1={pTop.sy} x2={pBot.sx} y2={pBot.sy} />;
            })}
            {Array.from({ length: Y_MAX - Y_MIN + 1 }, (_, i) => {
              const y = Y_MIN + i;
              const pLeft = toSvg(X_MIN, y);
              const pRight = toSvg(X_MAX, y);
              return <line key={`hy${y}`} x1={pLeft.sx} y1={pLeft.sy} x2={pRight.sx} y2={pRight.sy} />;
            })}
          </g>

          {/* Subtle uniform grid dots */}
          {dots.map((d) => (
            <circle key={`${d.gx},${d.gy}`} cx={d.sx} cy={d.sy} r="2" fill="#94a3b8" />
          ))}

          {/* Directed arrow paths */}
          {edgeList.map((e) => {
            const isAlt = e.group === 'alt';
            const isSelectedGroup =
              mode === 'follow'
                ? e.group === activeTargetId
                : e.group === 'apple' || isAlt || e.group === 'laddoo';
            const color = isAlt
              ? '#4f46e5'
              : e.group === 'apple'
                ? '#dc2626'
                : e.group === 'laddoo'
                  ? mode === 'compare'
                    ? '#4f46e5'
                    : '#d97706'
                  : e.group === 'sugar'
                    ? '#0284c7'
                    : '#b45309';
            return (
              <GridArrow
                key={`${e.ax},${e.ay},${e.bx},${e.by}`}
                ax={e.ax}
                ay={e.ay}
                bx={e.bx}
                by={e.by}
                color={color}
                dashed={isAlt || (mode === 'compare' && e.group === 'laddoo')}
                highlight={isSelectedGroup}
              />
            );
          })}

          {/* Highlighted walked 1 cm INTERVAL SEGMENTS (NOT dots!) */}
          {walkedSegs.map(([ax, ay, bx, by], idx) => {
            const p1 = toSvg(ax, ay);
            const p2 = toSvg(bx, by);
            const dx = p2.sx - p1.sx;
            const dy = p2.sy - p1.sy;
            const len = Math.hypot(dx, dy) || 1;
            const inset = 2.5;
            const sx1 = p1.sx + (dx / len) * inset;
            const sy1 = p1.sy + (dy / len) * inset;
            const sx2 = p2.sx - (dx / len) * inset;
            const sy2 = p2.sy - (dy / len) * inset;
            return (
              <g key={`walk-${idx}`}>
                <line
                  x1={sx1}
                  y1={sy1}
                  x2={sx2}
                  y2={sy2}
                  stroke="#0d9488"
                  strokeWidth="6.5"
                  strokeLinecap="butt"
                />
                <text
                  x={(sx1 + sx2) / 2}
                  y={(sy1 + sy2) / 2 + 2.8}
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {idx + 1}
                </text>
              </g>
            );
          })}

          {/* Origin label */}
          <text x={OX - 10} y={OY - 10} textAnchor="end" fontSize="9" fontWeight="700" fill="#475569">
            (0,0)
          </text>

          {/* Food targets */}
          {visibleFoods.map((f) => (
            <FoodMarker
              key={f.id}
              food={f}
              selected={f.id === activeTargetId}
              reached={atFood?.id === f.id}
            />
          ))}

          {/* Ant marker */}
          <g
            style={{
              transform: `translate(${antSvg.sx}px, ${antSvg.sy}px)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <g style={{ transform: `rotate(${antDeg}deg)`, transition: 'transform 160ms ease' }}>
              <ellipse cx="-5" cy="0" rx="4.2" ry="3.2" fill="#0f172a" />
              <ellipse cx="0.5" cy="0" rx="3" ry="2.4" fill="#0f172a" />
              <circle cx="5.2" cy="0" r="2.7" fill="#0f172a" />
              <circle cx="6.2" cy="-1" r="0.7" fill="#ffffff" />
              <circle cx="6.2" cy="1" r="0.7" fill="#ffffff" />
            </g>
          </g>

          {/* Right side: CompassRose + live distance readout */}
          <CompassRose cx={560} cy={46} r={22} />

          <g transform="translate(476, 118)">
            <rect x="0" y="0" width="144" height="62" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="12" y="19" fontSize="9.5" fontWeight="700" fill="#64748b">WALKED LENGTH</text>
            <text x="12" y="42" fontSize="21" fontWeight="800" fill="#0f766e">{dist} cm</text>
            <text x="12" y="55" fontSize="8.8" fontWeight="600" fill="#475569">
              {moves.length ? summarizeMoves(moves) : 'Tap N / E / S / W'}
            </text>
          </g>

          {mode === 'compare' && (
            <g transform="translate(476, 198)">
              <rect x="0" y="0" width="144" height="58" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="12" y1="20" x2="36" y2="20" stroke="#dc2626" strokeWidth="3" />
              <text x="42" y="23" fontSize="9" fontWeight="700" fill="#334155">Textbook (8 cm)</text>
              <line x1="12" y1="40" x2="36" y2="40" stroke="#4f46e5" strokeWidth="3" strokeDasharray="4 3" />
              <text x="42" y="43" fontSize="9" fontWeight="700" fill="#334155">Shortcut (4 cm)</text>
            </g>
          )}
        </svg>
      </Scene>

      {/* Reserved 1-line CoachTip slot (zero layout shift) */}
      <div className="flex min-h-[2.25rem] items-center justify-center">
        {tip ? (
          <CoachTip tone={tip.tone} title={tip.title}>
            {tip.text}
          </CoachTip>
        ) : null}
      </div>

      {/* Compact controls */}
      <div className="flex flex-col gap-2">
        {mode === 'follow' && (
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {ANT_FOODS.map((f) => (
              <Pill key={f.id} active={targetId === f.id} onClick={() => selectFood(f.id)}>
                {f.label} ({f.dist} cm)
              </Pill>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5">
          {[
            { key: 'N', Icon: ArrowUp },
            { key: 'E', Icon: ArrowRight },
            { key: 'S', Icon: ArrowDown },
            { key: 'W', Icon: ArrowLeft },
          ].map(({ key, Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => stepDir(key)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-teal-700 bg-teal-700 px-3 py-1 text-xs font-bold text-white hover:bg-teal-800"
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {key}
            </button>
          ))}

          <button
            type="button"
            onClick={undoStep}
            disabled={trail.length <= 1}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-3 w-3" aria-hidden="true" /> Undo
          </button>

          <button
            type="button"
            onClick={resetTrail}
            disabled={trail.length <= 1}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" /> Clear
          </button>

          {mode === 'compare' && (
            <button
              type="button"
              onClick={saveCompareRoute}
              disabled={!atApple}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-indigo-700 bg-indigo-700 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Save className="h-3 w-3" aria-hidden="true" /> Save Route
            </button>
          )}
        </div>

        {/* Fixed-height 3-slot comparison cards in Compare Shortest mode */}
        {mode === 'compare' && (
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((idx) => {
              const r = savedRoutes[idx];
              if (!r) {
                return (
                  <div
                    key={idx}
                    className="flex h-[3.5rem] items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 text-[11px] font-medium text-slate-400"
                  >
                    Route {idx + 1}
                  </div>
                );
              }
              const isShortest = minSavedCm !== null && r.cm === minSavedCm;
              return (
                <div
                  key={r.sig}
                  className={`flex h-[3.5rem] flex-col justify-between rounded-xl border px-2.5 py-1.5 text-[11px] ${
                    isShortest ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate font-mono font-bold text-slate-800">{r.summary}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${r.summary}`}
                      onClick={() => removeSavedRoute(r.sig)}
                      className="cursor-pointer rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono font-bold text-teal-800">{r.cm} cm</span>
                    {isShortest && (
                      <span className="rounded-full bg-emerald-200 px-1.5 py-0.5 text-[9.5px] font-extrabold text-emerald-900">
                        Shortest
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </LabShell>
  );
}
