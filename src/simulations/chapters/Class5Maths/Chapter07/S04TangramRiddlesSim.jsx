import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FlipHorizontal2,
  HelpCircle,
  Info,
  RotateCw,
  Shuffle,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, ShapeGlyph } from './Ch07Art';
import { P100_RIDDLES, RIDDLE_SHAPES } from './ch07Configs';

const TABS = [
  { id: 'rhombus', label: 'Rhombus Pieces' },
  { id: 'tangram', label: '7-Piece Tangram' },
  { id: 'riddles', label: 'Who Am I? (7 Riddles)' },
];

const SQRT2 = Math.SQRT2;
const SQRT3 = Math.sqrt(3);

function ptStr(pts) {
  return pts.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ');
}

function centroid(pts) {
  const n = pts.length || 1;
  return [pts.reduce((s, p) => s + p[0], 0) / n, pts.reduce((s, p) => s + p[1], 0) / n];
}

// ===========================================================================
// TAB 1: Rhombus Pieces (p. 99) — 4 congruent 30°-60°-90° rhombus quarters
// ===========================================================================
const A = 60;
const B = 60 * SQRT3; // ≈ 103.92

const RHOMBUS_GROUPS = {
  two: {
    label: '2-Piece Joins',
    shapes: [
      {
        id: 'tri2',
        label: 'Triangle',
        outerSides: 3,
        innerCount: 6,
        summary: '2 triangles joined on the long side merge their bottom edges into 1 straight base → 3 outer sides!',
        polys: [
          [[-A, 0], [0, 0], [0, -B]],
          [[0, 0], [A, 0], [0, -B]],
        ],
        seams: [[[0, 0], [0, -B]]],
        outer: [[-A, 0], [A, 0], [0, -B]],
        sideDots: [[-A / 2, 0], [A / 2, 0]],
        mergedBadge: { x: 0, y: 18, text: 'Straight merged side = 1 edge!' },
      },
      {
        id: 'para2',
        label: 'Parallelogram',
        outerSides: 4,
        innerCount: 6,
        summary: '2 triangles joined on the short side make a slanted 4-sided parallelogram!',
        polys: [
          [[-A / 2, 0], [A / 2, 0], [-A / 2, B]],
          [[A / 2, 0], [-A / 2, 0], [A / 2, -B]],
        ],
        seams: [[[-A / 2, 0], [A / 2, 0]]],
        outer: [[-A / 2, B], [A / 2, 0], [A / 2, -B], [-A / 2, 0]],
        mergedBadge: { x: 0, y: B + 22, text: 'Interior seam (not an outer side!)' },
      },
      {
        id: 'kite2',
        label: 'Kite',
        outerSides: 4,
        innerCount: 6,
        summary: 'Reflect one triangle across its slanted hypotenuse → a crisp 4-sided kite (angles 90°, 120°, 90°, 60°)!',
        polys: [
          [[-45, -B / 2], [15, -B / 2], [-45, B / 2]],
          [[15, -B / 2], [-45, B / 2], [45, 0]],
        ],
        seams: [[[15, -B / 2], [-45, B / 2]]],
        outer: [[-45, -B / 2], [15, -B / 2], [45, 0], [-45, B / 2]],
        mergedBadge: { x: 0, y: B / 2 + 24, text: 'Joined on the long slanted side → 4 outer sides' },
      },
    ],
  },
  three: {
    label: '3-Piece Outlines',
    shapes: [
      {
        id: 's3',
        label: '3-sided',
        outerSides: 3,
        innerCount: 9,
        summary: 'Three congruent 30°-60°-90° triangles tile one BIG 30°-60°-90° triangle — only 3 outer sides!',
        polys: [
          [[-1.5 * A, B / 2], [-0.5 * A, B / 2], [-1.5 * A, -B / 2]],
          [[-1.5 * A, -B / 2], [-0.5 * A, B / 2], [0, 0]],
          [[1.5 * A, B / 2], [-0.5 * A, B / 2], [0, 0]],
        ],
        seams: [[[-1.5 * A, -B / 2], [-0.5 * A, B / 2]], [[-0.5 * A, B / 2], [0, 0]]],
        outer: [[-1.5 * A, B / 2], [1.5 * A, B / 2], [-1.5 * A, -B / 2]],
        mergedBadge: { x: 0, y: B / 2 + 22, text: 'Bottom & slanted seams merge straight → 3 sides!' },
      },
      {
        id: 's4',
        label: '4-sided',
        outerSides: 4,
        innerCount: 9,
        summary: '3 pieces make a right trapezoid — its bottom merges straight into 1 long edge → 4 outer sides!',
        polys: [
          [[-A, B / 2], [0, B / 2], [-A, -B / 2]],
          [[-A, -B / 2], [0, B / 2], [0, -B / 2]],
          [[0, B / 2], [A, B / 2], [0, -B / 2]],
        ],
        seams: [[[-A, -B / 2], [0, B / 2]], [[0, B / 2], [0, -B / 2]]],
        outer: [[-A, B / 2], [A, B / 2], [0, -B / 2], [-A, -B / 2]],
        mergedBadge: { x: 0, y: B / 2 + 22, text: 'Bottom edges line up straight → 4 outer sides!' },
      },
      {
        id: 's5',
        label: '5-sided',
        outerSides: 5,
        innerCount: 9,
        summary: 'Attach the 3rd piece so NO outer edges line up straight → 5 distinct outer sides (convex pentagon)!',
        polys: [
          [[-15, B / 2], [45, B / 2], [-15, -B / 2]],
          [[45, B / 2], [-15, -B / 2], [75, 0]],
          [[-15, B / 2], [-15, -B / 2], [-75, -B / 2]],
        ],
        seams: [[[-15, B / 2], [-15, -B / 2]], [[45, B / 2], [-15, -B / 2]]],
        outer: [[-75, -B / 2], [-15, -B / 2], [75, 0], [45, B / 2], [-15, B / 2]],
        mergedBadge: { x: 0, y: B / 2 + 24, text: 'Every corner bends (no 180° merge) → 5 outer sides!' },
      },
    ],
  },
  four: {
    label: '4-Piece Rhombus',
    shapes: [
      {
        id: 'rhombus4',
        label: 'Full Rhombus',
        outerSides: 4,
        innerCount: 12,
        summary: 'All 4 congruent quarters meet at the centre (90° each) to rebuild the full rhombus!',
        polys: [
          [[0, 0], [A, 0], [0, -B]],
          [[0, 0], [-A, 0], [0, -B]],
          [[0, 0], [-A, 0], [0, B]],
          [[0, 0], [A, 0], [0, B]],
        ],
        seams: [[[-A, 0], [A, 0]], [[0, -B], [0, B]]],
        outer: [[0, -B], [A, 0], [0, B], [-A, 0]],
        mergedBadge: { x: 0, y: B + 20, text: '4 equal outer sides = Rhombus!' },
      },
      {
        id: 'rect4',
        label: 'Rectangle',
        outerSides: 4,
        innerCount: 12,
        summary: 'Rearranging the same 4 pieces makes a 4-sided rectangle — same area, straight 90° corners!',
        polys: [
          [[-A, B / 2], [0, B / 2], [-A, -B / 2]],
          [[-A, -B / 2], [0, B / 2], [0, -B / 2]],
          [[0, B / 2], [A, B / 2], [0, -B / 2]],
          [[0, -B / 2], [A, B / 2], [A, -B / 2]],
        ],
        seams: [[[-A, -B / 2], [0, B / 2]], [[0, B / 2], [0, -B / 2]], [[0, -B / 2], [A, B / 2]]],
        outer: [[-A, -B / 2], [A, -B / 2], [A, B / 2], [-A, B / 2]],
        mergedBadge: { x: 0, y: B / 2 + 22, text: 'Top & bottom seams merge → Rectangle!' },
      },
      {
        id: 'tri4',
        label: 'Big Triangle',
        outerSides: 3,
        innerCount: 12,
        summary: 'Four identical right triangles scale up into ONE giant 2× similar triangle (3 outer sides)!',
        polys: [
          [[-A, B], [0, B], [-A, 0]],
          [[0, B], [A, B], [0, 0]],
          [[-A, 0], [0, 0], [-A, -B]],
          [[-A, 0], [0, B], [0, 0]],
        ],
        seams: [[[-A, 0], [0, 0]], [[0, 0], [0, B]], [[-A, 0], [0, B]]],
        outer: [[-A, -B], [-A, B], [A, B]],
        mergedBadge: { x: 0, y: B + 20, text: '4 pieces, same shape, twice as tall!' },
      },
    ],
  },
};

const PIECE_COLORS = ['#99f6e4', '#fde68a', '#fecdd3', '#bae6fd'];

function RhombusPiecesTab() {
  const [groupId, setGroupId] = useState('two');
  const [shapeIdx, setShapeIdx] = useState(0);
  const [mergeSeams, setMergeSeams] = useState(false);

  const group = RHOMBUS_GROUPS[groupId];
  const item = group.shapes[shapeIdx] || group.shapes[0];
  const polys = item.polys;

  function pickGroup(id) {
    setGroupId(id);
    setShapeIdx(0);
  }

  // Fit scale cleanly for large shapes (3-piece triangle & 4-piece rhombus/big triangle)
  const scale = item.id === 'para2' ? 0.86 : groupId === 'four' && item.id !== 'rect4' ? 0.86 : item.id === 's3' ? 0.92 : 0.98;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-0.5 text-[11px] font-medium text-amber-900">
          <Info className="h-3.5 w-3.5 shrink-0" />
          Illustrative
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {Object.entries(RHOMBUS_GROUPS).map(([id, g]) => (
          <Pill key={id} active={groupId === id} onClick={() => pickGroup(id)}>
            {g.label}
          </Pill>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {group.shapes.map((s, i) => (
          <Pill key={s.id} active={shapeIdx === i} onClick={() => setShapeIdx(i)} className="text-[11px] px-3 py-1">
            {s.label} ({s.outerSides} sides)
          </Pill>
        ))}
        <Pill
          active={mergeSeams}
          onClick={() => setMergeSeams((v) => !v)}
          className={mergeSeams ? '!border-emerald-700 !bg-emerald-700 !text-white text-[11px] px-3 py-1' : 'text-[11px] px-3 py-1'}
        >
          {mergeSeams ? 'Seams Merged!' : 'Merge Seams'}
        </Pill>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 560 300" className="mx-auto block h-auto w-full max-w-2xl" role="img" aria-label={`Rhombus pieces forming ${item.label}`}>
          <g transform={`translate(280 140) scale(${scale})`}>
            {/* Individual triangles */}
            {polys.map((poly, idx) => (
              <polygon
                key={idx}
                points={ptStr(poly)}
                fill={mergeSeams ? '#ccfbf1' : PIECE_COLORS[idx % PIECE_COLORS.length]}
                stroke={mergeSeams ? 'none' : '#475569'}
                strokeWidth="1.2"
                strokeLinejoin="round"
                style={{ transition: 'fill 260ms ease' }}
              />
            ))}

            {/* Interior seams (highlighted before merge, faded on merge) */}
            {item.seams.map(([p1, p2], idx) => (
              <line
                key={idx}
                x1={p1[0]}
                y1={p1[1]}
                x2={p2[0]}
                y2={p2[1]}
                stroke={mergeSeams ? '#99f6e4' : '#e11d48'}
                strokeWidth={mergeSeams ? 1 : 3}
                strokeDasharray="6 4"
                strokeOpacity={mergeSeams ? 0.35 : 0.95}
                style={{ transition: 'all 260ms ease' }}
              />
            ))}

            {/* Outer boundary silhouette */}
            <polygon
              points={ptStr(item.outer)}
              fill="none"
              stroke="#0f766e"
              strokeWidth={mergeSeams ? 4 : 2.8}
              strokeLinejoin="round"
              style={{ transition: 'stroke-width 220ms ease' }}
            />

            {/* Vertex dots showing exact outer corner count */}
            {item.outer.map((v, idx) => (
              <g key={idx}>
                <circle cx={v[0]} cy={v[1]} r="5" fill="#fff" stroke="#0f766e" strokeWidth="2.4" />
                {mergeSeams && (
                  <circle cx={v[0]} cy={v[1]} r="9" fill="none" stroke="#10b981" strokeWidth="1.6" strokeDasharray="3 2" />
                )}
              </g>
            ))}

            <text
              x={item.mergedBadge.x}
              y={item.mergedBadge.y}
              textAnchor="middle"
              className="fill-slate-600 text-[12px] font-semibold"
            >
              {item.mergedBadge.text}
            </text>
          </g>

          {/* Outer side counter pill */}
          <g>
            <rect x="16" y="14" width="166" height="44" rx="12" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.6" />
            <text x="99" y="33" textAnchor="middle" className="fill-teal-900 text-[11px] font-bold">
              Outer sides: {item.outerSides}
            </text>
            <text x="99" y="49" textAnchor="middle" className="fill-slate-500 text-[10px] font-medium">
              (NOT {item.innerCount} separate triangle edges!)
            </text>
          </g>
        </svg>
      </Scene>

      {mergeSeams && (
        <CoachTip tone="aha">
          {item.outerSides} outer sides (not {item.innerCount} separate edges).
        </CoachTip>
      )}
    </div>
  );
}

// ===========================================================================
// TAB 2: Authentic 7-Piece Tangram (p. 99)
// ===========================================================================
// Verified canonical 4x4 tangram pieces (total area = 16.000).
// Every piece stores local vertices centered at [0, 0].
const RAW_SQUARE = {
  B1: [[0, 0], [4, 0], [2, 2]],
  B2: [[0, 0], [2, 2], [0, 4]],
  M:  [[4, 2], [4, 4], [2, 4]],
  S1: [[2, 2], [3, 1], [3, 3]],
  S2: [[2, 4], [1, 3], [0, 4]],
  SQ: [[2, 2], [3, 3], [2, 4], [1, 3]],
  P:  [[4, 0], [4, 2], [3, 3], [3, 1]],
};

const TANGRAM_META = [
  { id: 'B1', label: 'Big Tri 1', fill: '#5eead4', stroke: '#0f766e', canFlip: false },
  { id: 'B2', label: 'Big Tri 2', fill: '#38bdf8', stroke: '#0369a1', canFlip: false },
  { id: 'M',  label: 'Medium Tri', fill: '#fbbf24', stroke: '#b45309', canFlip: false },
  { id: 'S1', label: 'Small Tri 1', fill: '#fb7185', stroke: '#be123c', canFlip: false },
  { id: 'S2', label: 'Small Tri 2', fill: '#a78bfa', stroke: '#6d28d9', canFlip: false },
  { id: 'SQ', label: 'Square', fill: '#fde047', stroke: '#a16207', canFlip: false },
  { id: 'P',  label: 'Parallelogram', fill: '#4ade80', stroke: '#15803d', canFlip: true },
];

const LOCAL_VERTS = Object.fromEntries(
  Object.entries(RAW_SQUARE).map(([id, pts]) => {
    const [cx, cy] = centroid(pts);
    return [id, pts.map(([x, y]) => [x - cx, y - cy])];
  })
);

function mapRect5([x, y]) {
  const dx = x - 4;
  const dy = y - 4;
  return [2 * SQRT2 + (dx - dy) / SQRT2, 2 * SQRT2 + (dx + dy) / SQRT2];
}

// Compute exact piece transform {x, y, rot, flip} (in units) matching verified target vertices
function solveTransform(id, targetPts) {
  const local = LOCAL_VERTS[id];
  const [tx, ty] = centroid(targetPts);
  const tCentered = targetPts.map(([x, y]) => [x - tx, y - ty]);
  const tol = 1e-3;
  const sameSet = (a, b) =>
    a.every((p) => b.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < tol));

  for (const flip of [false, true]) {
    const base = flip ? local.map(([x, y]) => [-x, y]) : local;
    for (let deg = 0; deg < 360; deg += 45) {
      const rad = (deg * Math.PI) / 180;
      const c = Math.cos(rad);
      const s = Math.sin(rad);
      const rotated = base.map(([x, y]) => [x * c - y * s, x * s + y * c]);
      if (sameSet(rotated, tCentered)) {
        return { x: tx, y: ty, rot: deg, flip };
      }
    }
  }
  return { x: tx, y: ty, rot: 0, flip: false };
}

function buildTarget(id, label, rawMap, outlinePts, illustrative = false) {
  // Shift bounding box to center at (0,0)
  const allPts = outlinePts;
  const minX = Math.min(...allPts.map((p) => p[0]));
  const maxX = Math.max(...allPts.map((p) => p[0]));
  const minY = Math.min(...allPts.map((p) => p[1]));
  const maxY = Math.max(...allPts.map((p) => p[1]));
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  const solutions = Object.fromEntries(
    Object.entries(rawMap).map(([pid, pts]) => {
      const shifted = pts.map(([x, y]) => [x - cx, y - cy]);
      return [pid, solveTransform(pid, shifted)];
    })
  );
  return {
    id,
    label,
    illustrative,
    outline: outlinePts.map(([x, y]) => [x - cx, y - cy]),
    solutions,
  };
}

const TANGRAM_TARGETS = [
  buildTarget(
    'square',
    'Square',
    RAW_SQUARE,
    [[0, 0], [4, 0], [4, 4], [0, 4]]
  ),
  buildTarget(
    'rectangle',
    'Rectangle',
    {
      B1: [[0, 0], [0, 2 * SQRT2], [2 * SQRT2, 2 * SQRT2]],
      B2: [[4 * SQRT2, 0], [4 * SQRT2, 2 * SQRT2], [2 * SQRT2, 2 * SQRT2]],
      M:  RAW_SQUARE.M.map(mapRect5),
      S1: RAW_SQUARE.S1.map(mapRect5),
      S2: RAW_SQUARE.S2.map(mapRect5),
      SQ: RAW_SQUARE.SQ.map(mapRect5),
      P:  RAW_SQUARE.P.map(mapRect5),
    },
    [[0, 0], [4 * SQRT2, 0], [4 * SQRT2, 2 * SQRT2], [0, 2 * SQRT2]]
  ),
  buildTarget(
    'triangle',
    'Triangle',
    {
      B1: [[4, 0], [0, 0], [2, 2]],
      B2: [[4, 0], [2, 2], [4, 4]],
      M:  RAW_SQUARE.M.map(([x, y]) => [8 - x, 4 - y]),
      S1: RAW_SQUARE.S1.map(([x, y]) => [8 - x, 4 - y]),
      S2: RAW_SQUARE.S2.map(([x, y]) => [8 - x, 4 - y]),
      SQ: RAW_SQUARE.SQ.map(([x, y]) => [8 - x, 4 - y]),
      P:  RAW_SQUARE.P.map(([x, y]) => [8 - x, 4 - y]),
    },
    [[0, 0], [8, 0], [4, 4]]
  ),
  buildTarget(
    'boat',
    'Boat (Illustrative)',
    {
      S1: [[0, 4], [SQRT2, 4], [SQRT2, 4 + SQRT2]],
      SQ: [[SQRT2, 4], [2 * SQRT2, 4], [2 * SQRT2, 4 + SQRT2], [SQRT2, 4 + SQRT2]],
      S2: [[2 * SQRT2, 4], [3 * SQRT2, 4], [2 * SQRT2, 4 + SQRT2]],
      P:  [[2 * SQRT2, 4 + SQRT2], [3 * SQRT2, 4], [4 * SQRT2, 4], [3 * SQRT2, 4 + SQRT2]],
      B1: [[2 * SQRT2, 4], [2 * SQRT2, 4 - 2 * SQRT2], [4 * SQRT2, 4]],
      B2: [[0, 4], [2 * SQRT2, 4], [2 * SQRT2, 4 - 2 * SQRT2]],
      M:  [[2 * SQRT2, 4 - 2 * SQRT2], [2 * SQRT2, 4 - 2 * SQRT2 - 2], [2 * SQRT2 - 2, 4 - 2 * SQRT2]],
    },
    [
      [0, 4],
      [2 * SQRT2, 4 - 2 * SQRT2],
      [2 * SQRT2 - 2, 4 - 2 * SQRT2],
      [2 * SQRT2, 4 - 2 * SQRT2 - 2],
      [2 * SQRT2, 4 - 2 * SQRT2],
      [4 * SQRT2, 4],
      [3 * SQRT2, 4 + SQRT2],
      [SQRT2, 4 + SQRT2],
    ],
    true
  ),
];

function makeInitialTray() {
  return {
    B1: { x: -4.2, y: -1.1, rot: 0, flip: false },
    B2: { x: -4.2, y: 1.4, rot: 90, flip: false },
    M:  { x: 4.1, y: -1.6, rot: 0, flip: false },
    S1: { x: 4.0, y: 0.4, rot: 45, flip: false },
    S2: { x: 4.8, y: 1.9, rot: 0, flip: false },
    SQ: { x: 2.9, y: 2.1, rot: 0, flip: false },
    P:  { x: 4.3, y: -0.2, rot: 0, flip: true },
  };
}

function TangramWorkbenchTab() {
  const [targetId, setTargetId] = useState('square');
  const [pieces, setPieces] = useState(() => makeInitialTray());
  const [selected, setSelected] = useState('P');
  const [snapped, setSnapped] = useState(false);

  const svgRef = useRef(null);
  const dragRef = useRef(null);

  const target = TANGRAM_TARGETS.find((t) => t.id === targetId) || TANGRAM_TARGETS[0];
  const U = target.id === 'triangle' ? 38 : target.id === 'boat' ? 36 : 46;
  const CX = 280;
  const CY = target.id === 'boat' ? 168 : 158;

  function toUnitCoords(clientX, clientY) {
    const svg = svgRef.current;
    if (!svg) return { ux: 0, uy: 0 };
    const rect = svg.getBoundingClientRect();
    const sx = ((clientX - rect.left) / rect.width) * 560;
    const sy = ((clientY - rect.top) / rect.height) * 320;
    return { ux: (sx - CX) / U, uy: (sy - CY) / U };
  }

  function onPointerDownPiece(id, e) {
    e.stopPropagation();
    setSelected(id);
    setSnapped(false);
    const pt = toUnitCoords(e.clientX, e.clientY);
    dragRef.current = {
      id,
      offsetX: pieces[id].x - pt.ux,
      offsetY: pieces[id].y - pt.uy,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function onPointerMoveSVG(e) {
    if (!dragRef.current) return;
    const { id, offsetX, offsetY } = dragRef.current;
    const pt = toUnitCoords(e.clientX, e.clientY);
    const nx = Math.max(-5.8, Math.min(5.8, pt.ux + offsetX));
    const ny = Math.max(-3.1, Math.min(3.1, pt.uy + offsetY));
    setPieces((prev) => ({ ...prev, [id]: { ...prev[id], x: nx, y: ny } }));
  }

  function onPointerUpSVG() {
    dragRef.current = null;
  }

  function nudge(dx, dy) {
    if (!selected) return;
    setSnapped(false);
    setPieces((prev) => ({
      ...prev,
      [selected]: {
        ...prev[selected],
        x: Math.max(-5.8, Math.min(5.8, prev[selected].x + dx)),
        y: Math.max(-3.1, Math.min(3.1, prev[selected].y + dy)),
      },
    }));
  }

  function rotateSelected() {
    if (!selected) return;
    setSnapped(false);
    setPieces((prev) => ({
      ...prev,
      [selected]: { ...prev[selected], rot: (prev[selected].rot + 45) % 360 },
    }));
  }

  function flipSelected() {
    if (!selected) return;
    setSnapped(false);
    setPieces((prev) => ({
      ...prev,
      [selected]: { ...prev[selected], flip: !prev[selected].flip },
    }));
  }

  function toggleSnap() {
    if (!snapped) {
      setPieces({ ...target.solutions });
      setSnapped(true);
    } else {
      setPieces(makeInitialTray());
      setSnapped(false);
    }
  }

  function switchTarget(nextId) {
    setTargetId(nextId);
    setSnapped(false);
    setPieces(makeInitialTray());
  }

  const selMeta = TANGRAM_META.find((m) => m.id === selected);

  return (
    <div className="flex flex-col gap-3">
      {/* Silhouette target switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TANGRAM_TARGETS.map((t) => (
          <Pill key={t.id} active={targetId === t.id} onClick={() => switchTarget(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      <Scene className="p-2 sm:p-3">
        <svg
          ref={svgRef}
          viewBox="0 0 560 320"
          className="mx-auto block h-auto w-full max-w-2xl touch-none select-none"
          onPointerMove={onPointerMoveSVG}
          onPointerUp={onPointerUpSVG}
          onPointerLeave={onPointerUpSVG}
          role="img"
          aria-label={`7-piece tangram workbench targeting ${target.label}`}
        >
          {/* Subtle workbench grid */}
          <rect x="6" y="6" width="548" height="308" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.4" />

          {/* Target label */}
          <text x="280" y="26" textAnchor="middle" className="fill-slate-600 text-[11px] font-bold">
            {target.label}
          </text>

          {/* Silhouette outline */}
          <g transform={`translate(${CX} ${CY}) scale(${U})`}>
            <polygon
              points={ptStr(target.outline)}
              fill="#e2e8f0"
              fillOpacity="0.65"
              stroke="#64748b"
              strokeWidth={2 / U}
              strokeDasharray={`${6 / U} ${4 / U}`}
              strokeLinejoin="round"
            />
          </g>

          {/* Draggable 7 tangram pieces */}
          {TANGRAM_META.map((meta) => {
            const st = pieces[meta.id];
            const isSel = meta.id === selected;
            const scaleX = st.flip ? -U : U;
            return (
              <g
                key={meta.id}
                transform={`translate(${(CX + st.x * U).toFixed(2)} ${(CY + st.y * U).toFixed(2)}) rotate(${st.rot}) scale(${scaleX} ${U})`}
                onPointerDown={(e) => onPointerDownPiece(meta.id, e)}
                className="cursor-grab active:cursor-grabbing"
                style={{ transition: snapped ? 'transform 380ms cubic-bezier(.22,.61,.36,1)' : 'none' }}
              >
                <polygon
                  points={ptStr(LOCAL_VERTS[meta.id])}
                  fill={meta.fill}
                  fillOpacity={isSel ? 0.96 : 0.88}
                  stroke={isSel ? '#0f172a' : meta.stroke}
                  strokeWidth={isSel ? 2.8 / U : 1.6 / U}
                  strokeLinejoin="round"
                />
              </g>
            );
          })}

          {/* Hint badge */}
          <text x="280" y="304" textAnchor="middle" className="fill-slate-500 text-[11px] font-medium">
            {selMeta?.label} {pieces[selected]?.flip ? '(Flipped)' : ''}
          </text>
        </svg>
      </Scene>

      {/* Chunky kid-friendly controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
          <button type="button" aria-label="Move left" onClick={() => nudge(-0.35, 0)} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-teal-100">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Move up" onClick={() => nudge(0, -0.35)} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-teal-100">
            <ArrowUp className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Move down" onClick={() => nudge(0, 0.35)} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-teal-100">
            <ArrowDown className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Move right" onClick={() => nudge(0.35, 0)} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-teal-100">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <Pill onClick={rotateSelected}>
          <span className="inline-flex items-center gap-1.5">
            <RotateCw className="h-3.5 w-3.5" /> Rotate 45°
          </span>
        </Pill>

        <Pill onClick={flipSelected} active={Boolean(pieces[selected]?.flip)}>
          <span className="inline-flex items-center gap-1.5">
            <FlipHorizontal2 className="h-3.5 w-3.5" /> Flip Mirror
          </span>
        </Pill>

        <Pill
          active={snapped}
          onClick={toggleSnap}
          className={snapped ? '!border-emerald-700 !bg-emerald-700 !text-white' : ''}
        >
          <span className="inline-flex items-center gap-1.5">
            {snapped ? <Shuffle className="h-3.5 w-3.5" /> : <Wand2 className="h-3.5 w-3.5" />}
            {snapped ? 'Scatter Pieces' : 'Snap Solution'}
          </span>
        </Pill>
      </div>

      {snapped && (
        <CoachTip tone="aha">All 7 pieces fit with zero gaps.</CoachTip>
      )}
    </div>
  );
}

// ===========================================================================
// TAB 3: "Who Am I?" — 7 verbatim riddles (p. 100)
// ===========================================================================
function RiddlesTab() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState([]);
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const riddle = P100_RIDDLES[idx];
  const answerSet = new Set(riddle.answers);
  const isExact =
    picked.length === riddle.answers.length && picked.every((id) => answerSet.has(id));

  function go(nextIdx) {
    const wrapped = (nextIdx + P100_RIDDLES.length) % P100_RIDDLES.length;
    setIdx(wrapped);
    setPicked([]);
    setChecked(false);
    setShowHint(false);
    setRevealed(false);
  }

  function toggleShape(id) {
    setChecked(false);
    setPicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function revealAnswer() {
    setPicked([...riddle.answers]);
    setRevealed(true);
    setChecked(true);
  }

  const missingInclusive =
    (riddle.id === 'r6' || riddle.id === 'r7') &&
    checked &&
    !isExact &&
    !picked.includes('square');

  return (
    <div className="flex flex-col gap-3">
      {/* Riddle navigation */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill onClick={() => go(idx - 1)}>
          <span className="inline-flex items-center gap-1">
            <ChevronLeft className="h-3.5 w-3.5" /> Previous
          </span>
        </Pill>
        <span className="rounded-full border border-slate-200 bg-white px-3.5 py-1 font-mono text-xs font-bold text-teal-800">
          Riddle {idx + 1} / {P100_RIDDLES.length}
        </span>
        <Pill onClick={() => go(idx + 1)}>
          <span className="inline-flex items-center gap-1">
            Next <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </Pill>
      </div>

      {/* Riddle prompt card */}
      <Scene className="p-4 sm:p-5">
        <p className="text-center text-[11px] font-bold uppercase tracking-wider text-teal-700">
          Who Am I?
        </p>
        <p className="mx-auto mt-2 max-w-xl text-center text-base font-bold leading-snug text-slate-900 sm:text-lg">
          “{riddle.text}”
        </p>

        {/* 4 large shape selector cards */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {RIDDLE_SHAPES.map((s) => {
            const active = picked.includes(s.id);
            const isAnswer = answerSet.has(s.id);
            const showOk = (checked || revealed) && active && isAnswer;
            const showExtra = (checked || revealed) && active && !isAnswer;
            const showMissed = (checked || revealed) && !active && isAnswer && revealed;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleShape(s.id)}
                className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border-2 px-3 py-3 transition-all duration-150 ${
                  showOk
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs'
                    : showExtra
                    ? 'border-amber-500 bg-amber-50 text-amber-950'
                    : showMissed
                    ? 'border-teal-500 bg-teal-50 text-teal-950'
                    : active
                    ? 'border-teal-700 bg-teal-50/80 text-teal-950 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <ShapeGlyph type={s.id} size={46} active={active} />
                <span className="text-xs font-bold sm:text-[13px]">{s.label}</span>
                <span className="min-h-[1rem] text-[10px] font-bold">
                  {showOk
                    ? '✓ Match'
                    : showExtra
                    ? 'Look again'
                    : showMissed
                    ? '✓ Also fits!'
                    : active
                    ? 'Selected'
                    : 'Tap to pick'}
                </span>
              </button>
            );
          })}
        </div>
      </Scene>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill
          active={picked.length > 0 && !checked}
          disabled={picked.length === 0}
          onClick={() => setChecked(true)}
        >
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" /> Check Match
          </span>
        </Pill>
        <Pill active={showHint} onClick={() => setShowHint((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            <HelpCircle className="h-3.5 w-3.5" /> Show Hint
          </span>
        </Pill>
        <Pill onClick={revealAnswer}>
          <span className="inline-flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5" /> Reveal Answer
          </span>
        </Pill>
      </div>

      {showHint && !checked && <CoachTip tone="info">{riddle.hint}</CoachTip>}

      {checked && isExact && (
        <CoachTip tone="aha">
          {revealed
            ? `${riddle.answers.map((a) => RIDDLE_SHAPES.find((s) => s.id === a)?.label).join(', ')} — ${riddle.hint}`
            : `Spot on! ${riddle.hint}`}
        </CoachTip>
      )}

      {checked && !isExact && (
        <CoachTip tone="oops">
          {missingInclusive
            ? 'Square is a Rectangle & Rhombus too.'
            : picked.some((id) => !answerSet.has(id))
            ? 'Check equal sides and 90° corners.'
            : 'At least one more shape fits.'}
        </CoachTip>
      )}
    </div>
  );
}

// ===========================================================================
// Main exported component
// ===========================================================================
export default function S04TangramRiddlesSim() {
  const [tab, setTab] = useState('rhombus');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            <span className="inline-flex items-center gap-1.5">
              {tab === t.id && <Sparkles className="h-3 w-3" />}
              {t.label}
            </span>
          </Pill>
        ))}
      </div>

      {tab === 'rhombus' && <RhombusPiecesTab />}
      {tab === 'tangram' && <TangramWorkbenchTab />}
      {tab === 'riddles' && <RiddlesTab />}
    </LabShell>
  );
}
