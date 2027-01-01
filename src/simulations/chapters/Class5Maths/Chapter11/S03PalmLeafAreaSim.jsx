import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eraser,
  Hand,
  Leaf,
  Paintbrush,
  Ruler,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { AreaFenceLegend, CoachTip } from './Ch11Art';
import { P152_FIGURES } from './ch11Configs';

const GRID_COLS = 10;
const GRID_ROWS = 8;
const CELL = 46;
const PAD = 34;

// Cubic Bezier segments for a friendly, clear handprint on the 10 × 8 grid
const HAND_START = [3.6, 7.6];
const HAND_CUBICS = [
  // Left wrist up to thumb base
  [3.4, 6.7, 3.0, 5.9, 2.5, 5.3],
  // Thumb outer side up to tip
  [1.7, 4.6, 1.25, 3.9, 1.6, 3.45],
  [1.9, 3.1, 2.45, 3.35, 3.05, 4.15],
  // Web to index finger
  [3.12, 3.3, 2.85, 2.15, 2.95, 1.45],
  // Index tip
  [3.03, 1.0, 3.62, 1.0, 3.74, 1.55],
  // Index down to valley
  [3.86, 2.15, 3.95, 2.9, 4.1, 3.3],
  // Middle finger up
  [4.2, 2.3, 4.28, 1.25, 4.46, 0.72],
  // Middle tip
  [4.62, 0.36, 5.2, 0.38, 5.3, 0.85],
  // Middle down to valley
  [5.4, 1.45, 5.35, 2.45, 5.4, 3.25],
  // Ring finger up
  [5.62, 2.35, 5.82, 1.4, 6.04, 1.05],
  // Ring tip
  [6.24, 0.74, 6.74, 0.92, 6.7, 1.48],
  // Ring down to valley
  [6.64, 2.15, 6.42, 2.9, 6.38, 3.55],
  // Pinky up
  [6.78, 2.95, 7.12, 2.35, 7.42, 2.02],
  // Pinky tip
  [7.72, 1.72, 8.12, 2.06, 7.9, 2.52],
  // Pinky down to right palm
  [7.6, 3.18, 7.22, 3.85, 6.95, 4.6],
  // Right palm down to wrist
  [6.98, 5.65, 6.76, 6.75, 6.45, 7.6],
];

function evalCubic(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
}

function buildHandPolygon() {
  const pts = [HAND_START];
  let curr = HAND_START;
  const steps = 14;
  for (const seg of HAND_CUBICS) {
    const p1 = [seg[0], seg[1]];
    const p2 = [seg[2], seg[3]];
    const p3 = [seg[4], seg[5]];
    for (let i = 1; i <= steps; i += 1) {
      pts.push(evalCubic(curr, p1, p2, p3, i / steps));
    }
    curr = p3;
  }
  return pts;
}

function buildHandSvgPath() {
  const startX = PAD + HAND_START[0] * CELL;
  const startY = PAD + HAND_START[1] * CELL;
  const parts = [`M ${startX.toFixed(1)} ${startY.toFixed(1)}`];
  for (const seg of HAND_CUBICS) {
    parts.push(
      `C ${(PAD + seg[0] * CELL).toFixed(1)} ${(PAD + seg[1] * CELL).toFixed(1)}, ${(
        PAD +
        seg[2] * CELL
      ).toFixed(1)} ${(PAD + seg[3] * CELL).toFixed(1)}, ${(PAD + seg[4] * CELL).toFixed(1)} ${(
        PAD +
        seg[5] * CELL
      ).toFixed(1)}`
    );
  }
  parts.push('Z');
  return parts.join(' ');
}

function leafCenterX(kind) {
  return kind === 'thinLeaf' ? 5.5 : 5;
}

function leafHalfWidth(kind, y) {
  if (kind === 'thinLeaf') {
    const y0 = 0.45;
    const y1 = 7.55;
    if (y < y0 || y > y1) return 0;
    const t = (y - y0) / (y1 - y0);
    return 0.92 * Math.pow(Math.sin(Math.PI * t), 0.72);
  }
  if (kind === 'wideLeaf') {
    const y0 = 1.65;
    const y1 = 6.35;
    if (y < y0 || y > y1) return 0;
    const t = (y - y0) / (y1 - y0);
    return 2.85 * Math.pow(Math.sin(Math.PI * t), 0.72);
  }
  return 0;
}

function buildLeafSvgPath(kind) {
  const y0 = kind === 'thinLeaf' ? 0.45 : 1.65;
  const y1 = kind === 'thinLeaf' ? 7.55 : 6.35;
  const cx = leafCenterX(kind);
  const n = 44;
  const right = [];
  const left = [];
  for (let i = 0; i <= n; i += 1) {
    const y = y0 + ((y1 - y0) * i) / n;
    const hw = leafHalfWidth(kind, y);
    right.push(`${(PAD + (cx + hw) * CELL).toFixed(1)} ${(PAD + y * CELL).toFixed(1)}`);
    left.push(`${(PAD + (cx - hw) * CELL).toFixed(1)} ${(PAD + y * CELL).toFixed(1)}`);
  }
  return `M ${right.join(' L ')} L ${left.reverse().join(' L ')} Z`;
}

const HAND_POLY = buildHandPolygon();
const HAND_PATH = buildHandSvgPath();
const THIN_LEAF_PATH = buildLeafSvgPath('thinLeaf');
const WIDE_LEAF_PATH = buildLeafSvgPath('wideLeaf');

function pointInPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersects = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

function isInsideShape(shapeId, x, y) {
  if (shapeId === 'palm') {
    return pointInPolygon(x, y, HAND_POLY);
  }
  const hw = leafHalfWidth(shapeId, y);
  return hw > 0 && Math.abs(x - leafCenterX(shapeId)) <= hw;
}

function classifyAllCells(shapeId) {
  const result = {};
  const sub = 10;
  for (let r = 0; r < GRID_ROWS; r += 1) {
    for (let c = 0; c < GRID_COLS; c += 1) {
      let hits = 0;
      for (let sy = 0; sy < sub; sy += 1) {
        const y = r + (sy + 0.5) / sub;
        for (let sx = 0; sx < sub; sx += 1) {
          const x = c + (sx + 0.5) / sub;
          if (isInsideShape(shapeId, x, y)) hits += 1;
        }
      }
      const corners = [
        isInsideShape(shapeId, c + 0.02, r + 0.02),
        isInsideShape(shapeId, c + 0.98, r + 0.02),
        isInsideShape(shapeId, c + 0.02, r + 0.98),
        isInsideShape(shapeId, c + 0.98, r + 0.98),
      ];
      const allCornersIn = corners.every(Boolean);
      const anyCornerIn = corners.some(Boolean);
      const total = sub * sub;
      if (hits === total && allCornersIn) {
        result[`${r},${c}`] = 'full';
      } else if (hits > 0 || anyCornerIn) {
        result[`${r},${c}`] = 'partial';
      }
    }
  }
  return result;
}

function countPainted(paintMap) {
  let full = 0;
  let partial = 0;
  for (const val of Object.values(paintMap)) {
    if (val === 'full') full += 1;
    else if (val === 'partial') partial += 1;
  }
  return { full, partial };
}

const OUTLINES = [
  {
    id: 'palm',
    label: 'Handprint (Palm)',
    Icon: Hand,
    path: HAND_PATH,
    stroke: '#0f766e',
    fill: 'rgba(20, 184, 166, 0.14)',
    vein: null,
  },
  {
    id: 'thinLeaf',
    label: 'Long Thin Leaf',
    Icon: Leaf,
    path: THIN_LEAF_PATH,
    stroke: '#15803d',
    fill: 'rgba(34, 197, 94, 0.15)',
    vein: { x1: 5.5, y1: 0.65, x2: 5.5, y2: 7.85 },
  },
  {
    id: 'wideLeaf',
    label: 'Wide Round Leaf',
    Icon: Leaf,
    path: WIDE_LEAF_PATH,
    stroke: '#0d9488',
    fill: 'rgba(16, 185, 129, 0.16)',
    vein: { x1: 5, y1: 1.85, x2: 5, y2: 6.75 },
  },
];

const AUTO_STATS = {
  palm: countPainted(classifyAllCells('palm')),
  thinLeaf: countPainted(classifyAllCells('thinLeaf')),
  wideLeaf: countPainted(classifyAllCells('wideLeaf')),
};

function fmtHalf(val) {
  return Number.isInteger(val) ? String(val) : val.toFixed(1);
}

function PalmLeafEstimatorView() {
  const [shapeId, setShapeId] = useState('palm');
  const [brush, setBrush] = useState('full');
  const [paintByShape, setPaintByShape] = useState({
    palm: {},
    thinLeaf: {},
    wideLeaf: {},
  });

  const outline = OUTLINES.find((o) => o.id === shapeId) || OUTLINES[0];
  const paintMap = paintByShape[shapeId];

  const { full, partial } = useMemo(() => countPainted(paintMap), [paintMap]);
  const upper = full + partial;
  const estimate = full + partial / 2;

  const thinEst = AUTO_STATS.thinLeaf.full + AUTO_STATS.thinLeaf.partial / 2;
  const wideEst = AUTO_STATS.wideLeaf.full + AUTO_STATS.wideLeaf.partial / 2;

  function selectShape(nextId) {
    setShapeId(nextId);
  }

  function handleCellClick(key) {
    setPaintByShape((prev) => {
      const nextMap = { ...prev[shapeId] };
      if (nextMap[key] === brush) {
        delete nextMap[key];
      } else {
        nextMap[key] = brush;
      }
      return { ...prev, [shapeId]: nextMap };
    });
  }

  function handleAutoClassify() {
    setPaintByShape((prev) => ({
      ...prev,
      [shapeId]: classifyAllCells(shapeId),
    }));
  }

  function handleClear() {
    setPaintByShape((prev) => ({
      ...prev,
      [shapeId]: {},
    }));
  }

  const svgW = GRID_COLS * CELL + PAD * 2;
  const svgH = GRID_ROWS * CELL + PAD * 2;

  return (
    <div className="flex flex-col gap-3">
      {/* Control row 1: Outline pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {OUTLINES.map((item) => {
          const ItemIcon = item.Icon;
          return (
            <Pill
              key={item.id}
              active={shapeId === item.id}
              onClick={() => selectShape(item.id)}
              className="inline-flex items-center gap-1.5"
            >
              <ItemIcon className="h-3.5 w-3.5" aria-hidden="true" />
              {item.label}
            </Pill>
          );
        })}
      </div>

      {/* Control row 2: Brush + Auto-Classify + Clear */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setBrush('full')}
          aria-pressed={brush === 'full'}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-all ${
            brush === 'full'
              ? 'border-emerald-700 bg-emerald-600 text-white shadow-xs'
              : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
          }`}
        >
          <Paintbrush className="h-3.5 w-3.5" aria-hidden="true" />
          Green (Full)
        </button>

        <button
          type="button"
          onClick={() => setBrush('partial')}
          aria-pressed={brush === 'partial'}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-all ${
            brush === 'partial'
              ? 'border-amber-600 bg-amber-500 text-white shadow-xs'
              : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
          }`}
        >
          <Paintbrush className="h-3.5 w-3.5" aria-hidden="true" />
          Amber (Partial)
        </button>

        <button
          type="button"
          onClick={handleAutoClassify}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-teal-700 bg-teal-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-teal-800"
        >
          <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
          Auto-Classify
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
          Clear
        </button>
      </div>

      {/* Interactive Grid Scene */}
      <Scene className="p-2.5 sm:p-4">
        <div className="mb-1.5 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Practice outline · 1 cm grid
        </div>
        <div className="mx-auto w-full max-w-[540px]">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="h-auto w-full select-none"
            role="img"
            aria-label={`${outline.label} on a 10 by 8 one-centimetre grid`}
          >
            {/* Outer graph paper backdrop */}
            <rect
              x={PAD}
              y={PAD}
              width={GRID_COLS * CELL}
              height={GRID_ROWS * CELL}
              rx={4}
              fill="#ffffff"
              stroke="#94a3b8"
              strokeWidth={1.5}
            />

            {/* Column cm labels */}
            {Array.from({ length: GRID_COLS }, (_, c) => (
              <text
                key={`cx-${c}`}
                x={PAD + (c + 0.5) * CELL}
                y={PAD - 10}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#64748b"
              >
                {c + 1}
              </text>
            ))}
            {/* Row cm labels */}
            {Array.from({ length: GRID_ROWS }, (_, r) => (
              <text
                key={`ry-${r}`}
                x={PAD - 12}
                y={PAD + (r + 0.5) * CELL + 4}
                textAnchor="end"
                fontSize="11"
                fontWeight="600"
                fill="#64748b"
              >
                {r + 1}
              </text>
            ))}
            <text
              x={PAD + (GRID_COLS * CELL) / 2}
              y={svgH - 10}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#64748b"
            >
              1 square = 1 sq cm
            </text>

            {/* Interactive cells */}
            {Array.from({ length: GRID_ROWS }, (_, r) =>
              Array.from({ length: GRID_COLS }, (_, c) => {
                const key = `${r},${c}`;
                const state = paintMap[key];
                const fill =
                  state === 'full'
                    ? 'rgba(16, 185, 129, 0.42)'
                    : state === 'partial'
                    ? 'rgba(245, 158, 11, 0.42)'
                    : 'transparent';
                const stroke =
                  state === 'full'
                    ? '#059669'
                    : state === 'partial'
                    ? '#d97706'
                    : '#cbd5e1';
                return (
                  <g
                    key={key}
                    onClick={() => handleCellClick(key)}
                    style={{ cursor: 'pointer' }}
                    role="button"
                    aria-label={`Row ${r + 1}, Column ${c + 1}${
                      state ? `, painted ${state}` : ', empty'
                    }`}
                  >
                    <rect
                      x={PAD + c * CELL}
                      y={PAD + r * CELL}
                      width={CELL}
                      height={CELL}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={state ? 1.6 : 1}
                    />
                    {state === 'full' && (
                      <text
                        x={PAD + (c + 0.5) * CELL}
                        y={PAD + (r + 0.5) * CELL + 5}
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="800"
                        fill="#065f46"
                        pointerEvents="none"
                      >
                        1
                      </text>
                    )}
                    {state === 'partial' && (
                      <text
                        x={PAD + (c + 0.5) * CELL}
                        y={PAD + (r + 0.5) * CELL + 5}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="800"
                        fill="#92400e"
                        pointerEvents="none"
                      >
                        ~½
                      </text>
                    )}
                  </g>
                );
              })
            )}

            {/* Smooth curved outline overlay (non-blocking) */}
            <g pointerEvents="none">
              <path
                d={outline.path}
                fill={outline.fill}
                stroke={outline.stroke}
                strokeWidth={3}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              {outline.vein && (
                <line
                  x1={PAD + outline.vein.x1 * CELL}
                  y1={PAD + outline.vein.y1 * CELL}
                  x2={PAD + outline.vein.x2 * CELL}
                  y2={PAD + outline.vein.y2 * CELL}
                  stroke={outline.stroke}
                  strokeWidth={1.6}
                  strokeDasharray="4 4"
                  opacity={0.6}
                  strokeLinecap="round"
                />
              )}
            </g>
          </svg>
        </div>
      </Scene>

      {/* Honest bounds readout */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="flex flex-col items-center rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            At least
          </span>
          <span className="mt-0.5 font-mono text-lg font-extrabold tabular-nums text-emerald-950">
            {full} sq cm
          </span>
        </div>

        <div className="flex flex-col items-center rounded-xl border border-teal-300 bg-teal-50 px-3 py-2 text-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-teal-800">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Estimate ({full}+{partial}÷2)
          </span>
          <span className="mt-0.5 font-mono text-lg font-extrabold tabular-nums text-teal-950">
            ≈ {fmtHalf(estimate)} sq cm
          </span>
        </div>

        <div className="flex flex-col items-center rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-amber-800">
            At most ({full}+{partial})
          </span>
          <span className="mt-0.5 font-mono text-lg font-extrabold tabular-nums text-amber-950">
            {upper} sq cm
          </span>
        </div>
      </div>

      {/* Playful leaf trap comparison tip */}
      {(shapeId === 'thinLeaf' || shapeId === 'wideLeaf') && (
        <CoachTip tone="aha" title="Leaf Trap">
          Thin ≈ {fmtHalf(thinEst)} sq cm vs Wide ≈ {fmtHalf(wideEst)} sq cm.
        </CoachTip>
      )}
    </div>
  );
}

function FiveGridFiguresView() {
  const [figId, setFigId] = useState('a');
  const [mode, setMode] = useState('area');

  const fig = P152_FIGURES.find((f) => f.id === figId) || P152_FIGURES[0];

  // Consistent 1 cm graph sheet large enough for every p. 152 shape (max 12 × 7)
  const SHEET_W = 14;
  const SHEET_H = 9;
  const SCELL = 36;
  const SPAD = 30;
  const offsetX = Math.floor((SHEET_W - fig.w) / 2);
  const offsetY = Math.floor((SHEET_H - fig.h) / 2);

  const svgW = SHEET_W * SCELL + SPAD * 2;
  const svgH = SHEET_H * SCELL + SPAD * 2;
  const rectX = SPAD + offsetX * SCELL;
  const rectY = SPAD + offsetY * SCELL;
  const rectW = fig.w * SCELL;
  const rectH = fig.h * SCELL;

  const isSamePerimPair = fig.id === 'b' || fig.id === 'e';

  return (
    <div className="flex flex-col gap-3">
      {/* 5 figure pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {P152_FIGURES.map((f) => (
          <Pill key={f.id} active={fig.id === f.id} onClick={() => setFigId(f.id)}>
            {f.label}
          </Pill>
        ))}
      </div>

      {/* Mode toggle: Paint Area vs Trace Perimeter */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setMode('area')}
          aria-pressed={mode === 'area'}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
            mode === 'area'
              ? 'border-emerald-700 bg-emerald-600 text-white shadow-xs'
              : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
          }`}
        >
          <Paintbrush className="h-3.5 w-3.5" aria-hidden="true" />
          Paint Area (Inside sq cm)
        </button>

        <button
          type="button"
          onClick={() => setMode('perim')}
          aria-pressed={mode === 'perim'}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
            mode === 'perim'
              ? 'border-rose-700 bg-rose-600 text-white shadow-xs'
              : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100'
          }`}
        >
          <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
          Trace Perimeter (Border cm)
        </button>
      </div>

      <Scene className="p-2.5 sm:p-4">
        <div className="mb-1.5 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          1 cm grid · p. 152
        </div>
        <div className="mx-auto w-full max-w-[560px]">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="h-auto w-full select-none"
            role="img"
            aria-label={`Figure ${fig.id}, rectangle ${fig.w} cm by ${fig.h} cm, area ${fig.area} square cm, perimeter ${fig.perim} cm`}
          >
            {/* Background graph sheet */}
            <rect
              x={SPAD}
              y={SPAD}
              width={SHEET_W * SCELL}
              height={SHEET_H * SCELL}
              rx={4}
              fill="#fffdf8"
              stroke="#cbd5e1"
              strokeWidth={1.5}
            />
            {Array.from({ length: SHEET_W + 1 }, (_, i) => (
              <line
                key={`vx-${i}`}
                x1={SPAD + i * SCELL}
                y1={SPAD}
                x2={SPAD + i * SCELL}
                y2={SPAD + SHEET_H * SCELL}
                stroke="#e2e8f0"
                strokeWidth={1}
              />
            ))}
            {Array.from({ length: SHEET_H + 1 }, (_, j) => (
              <line
                key={`hy-${j}`}
                x1={SPAD}
                y1={SPAD + j * SCELL}
                x2={SPAD + SHEET_W * SCELL}
                y2={SPAD + j * SCELL}
                stroke="#e2e8f0"
                strokeWidth={1}
              />
            ))}

            {/* Orange grid rectangle */}
            {Array.from({ length: fig.h }, (_, r) =>
              Array.from({ length: fig.w }, (_, c) => (
                <rect
                  key={`sq-${r}-${c}`}
                  x={rectX + c * SCELL}
                  y={rectY + r * SCELL}
                  width={SCELL}
                  height={SCELL}
                  fill={mode === 'area' ? '#fdba74' : '#ffedd5'}
                  stroke={mode === 'area' ? '#ea580c' : '#fed7aa'}
                  strokeWidth={mode === 'area' ? 1.5 : 1}
                  opacity={mode === 'area' ? 0.95 : 0.72}
                />
              ))
            )}

            {/* Area center badge when painting inside */}
            {mode === 'area' && (
              <g pointerEvents="none">
                <rect
                  x={rectX + rectW / 2 - 48}
                  y={rectY + rectH / 2 - 17}
                  width={96}
                  height={34}
                  rx={10}
                  fill="rgba(255, 255, 255, 0.92)"
                  stroke="#059669"
                  strokeWidth={2}
                />
                <text
                  x={rectX + rectW / 2}
                  y={rectY + rectH / 2 + 5}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="800"
                  fill="#065f46"
                >
                  {fig.w} × {fig.h} = {fig.area}
                </text>
              </g>
            )}

            {/* Perimeter glowing rose border */}
            {mode === 'perim' ? (
              <g pointerEvents="none">
                <rect
                  x={rectX}
                  y={rectY}
                  width={rectW}
                  height={rectH}
                  fill="none"
                  stroke="rgba(225, 29, 72, 0.25)"
                  strokeWidth={11}
                  strokeLinejoin="round"
                />
                <rect
                  x={rectX}
                  y={rectY}
                  width={rectW}
                  height={rectH}
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth={4}
                  strokeLinejoin="round"
                />
                {/* Outer unit ticks */}
                {Array.from({ length: fig.w - 1 }, (_, i) => (
                  <g key={`tw-${i}`}>
                    <line
                      x1={rectX + (i + 1) * SCELL}
                      y1={rectY - 5}
                      x2={rectX + (i + 1) * SCELL}
                      y2={rectY + 5}
                      stroke="#be123c"
                      strokeWidth={2}
                    />
                    <line
                      x1={rectX + (i + 1) * SCELL}
                      y1={rectY + rectH - 5}
                      x2={rectX + (i + 1) * SCELL}
                      y2={rectY + rectH + 5}
                      stroke="#be123c"
                      strokeWidth={2}
                    />
                  </g>
                ))}
                {Array.from({ length: fig.h - 1 }, (_, j) => (
                  <g key={`th-${j}`}>
                    <line
                      x1={rectX - 5}
                      y1={rectY + (j + 1) * SCELL}
                      x2={rectX + 5}
                      y2={rectY + (j + 1) * SCELL}
                      stroke="#be123c"
                      strokeWidth={2}
                    />
                    <line
                      x1={rectX + rectW - 5}
                      y1={rectY + (j + 1) * SCELL}
                      x2={rectX + rectW + 5}
                      y2={rectY + (j + 1) * SCELL}
                      stroke="#be123c"
                      strokeWidth={2}
                    />
                  </g>
                ))}
              </g>
            ) : (
              <rect
                x={rectX}
                y={rectY}
                width={rectW}
                height={rectH}
                fill="none"
                stroke="#c2410c"
                strokeWidth={2.5}
              />
            )}

            {/* Side length labels */}
            <text
              x={rectX + rectW / 2}
              y={rectY - 10}
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fill={mode === 'perim' ? '#be123c' : '#9a3412'}
            >
              {fig.w} cm
            </text>
            <text
              x={rectX + rectW / 2}
              y={rectY + rectH + 19}
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fill={mode === 'perim' ? '#be123c' : '#9a3412'}
            >
              {fig.w} cm
            </text>
            <text
              x={rectX - 10}
              y={rectY + rectH / 2 + 4}
              textAnchor="end"
              fontSize="12"
              fontWeight="800"
              fill={mode === 'perim' ? '#be123c' : '#9a3412'}
            >
              {fig.h} cm
            </text>
            <text
              x={rectX + rectW + 10}
              y={rectY + rectH / 2 + 4}
              textAnchor="start"
              fontSize="12"
              fontWeight="800"
              fill={mode === 'perim' ? '#be123c' : '#9a3412'}
            >
              {fig.h} cm
            </text>

            {/* Footer scale label */}
            <text
              x={SPAD + (SHEET_W * SCELL) / 2}
              y={svgH - 8}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#64748b"
            >
              1 box = 1 sq cm
            </text>
          </svg>
        </div>
      </Scene>

      {/* Exact Area & Perimeter readouts */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div
          className={`flex flex-col items-center rounded-xl border px-4 py-2.5 text-center transition-all ${
            mode === 'area'
              ? 'border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200'
              : 'border-slate-200 bg-white'
          }`}
        >
          <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
            Area (Inside Floor)
          </span>
          <span className="mt-0.5 font-mono text-xl font-extrabold tabular-nums text-emerald-950">
            A = {fig.area} sq cm
          </span>
          <span className="text-xs font-medium text-emerald-800">
            {fig.w} × {fig.h} unit squares
          </span>
        </div>

        <div
          className={`flex flex-col items-center rounded-xl border px-4 py-2.5 text-center transition-all ${
            mode === 'perim'
              ? 'border-rose-400 bg-rose-50 ring-2 ring-rose-200'
              : 'border-slate-200 bg-white'
          }`}
        >
          <span className="text-[11px] font-bold uppercase tracking-wide text-rose-800">
            Perimeter (Outer Border)
          </span>
          <span className="mt-0.5 font-mono text-xl font-extrabold tabular-nums text-rose-950">
            P = {fig.perim} cm
          </span>
          <span className="text-xs font-medium text-rose-800">
            {fig.w} + {fig.h} + {fig.w} + {fig.h} cm
          </span>
        </div>
      </div>

      {isSamePerimPair && (
        <CoachTip tone="aha" title="Same P">
          (b) &amp; (e): <strong>P = 22 cm</strong>, A = 28 vs 30 sq cm.
        </CoachTip>
      )}
    </div>
  );
}

export default function S03PalmLeafAreaSim() {
  const [tab, setTab] = useState('estimator');

  return (
    <LabShell note={tab === 'p152' ? <AreaFenceLegend /> : undefined}>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'estimator'} onClick={() => setTab('estimator')}>
          Palm &amp; Leaf Estimator
        </Pill>
        <Pill active={tab === 'p152'} onClick={() => setTab('p152')}>
          5 Grid Figures (p. 152)
        </Pill>
      </div>

      {tab === 'estimator' ? <PalmLeafEstimatorView /> : <FiveGridFiguresView />}
    </LabShell>
  );
}
