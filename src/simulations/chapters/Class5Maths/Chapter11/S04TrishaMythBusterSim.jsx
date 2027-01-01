import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Eraser,
  Eye,
  EyeOff,
  Grid2x2,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { AreaFenceLegend, CoachTip } from './Ch11Art';
import { computeTileStats } from './ch11Configs';

const STUDIO_SIZE = 6;
const LINE6_KEYS = ['2,0', '2,1', '2,2', '2,3', '2,4', '2,5'];
const RECT23_KEYS = ['2,1', '2,2', '2,3', '3,1', '3,2', '3,3'];
const LSHAPE6_KEYS = ['1,1', '2,1', '3,1', '4,1', '4,2', '4,3'];

function makeRectKeys(rows, cols, r0 = 0, c0 = 0) {
  const keys = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      keys.push(`${r0 + r},${c0 + c}`);
    }
  }
  return keys;
}

function isConnected(keys) {
  if (keys.length <= 1) return true;
  const set = new Set(keys);
  const visited = new Set([keys[0]]);
  const queue = [keys[0]];
  while (queue.length > 0) {
    const curr = queue.shift();
    const [r, c] = curr.split(',').map(Number);
    for (const [dr, dc] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ]) {
      const nb = `${r + dr},${c + dc}`;
      if (set.has(nb) && !visited.has(nb)) {
        visited.add(nb);
        queue.push(nb);
      }
    }
  }
  return visited.size === set.size;
}

// Shared SVG renderer for two side-by-side mats on ONE locked unit square scale
function DualMatsSvg({ left, right, showFence, caption }) {
  const unit = 32;
  const padX = 44;
  const padTop = 38;
  const gap = 58;
  const padBottom = 56;

  const leftW = left.cols * unit;
  const leftH = left.rows * unit;
  const rightW = right.cols * unit;
  const rightH = right.rows * unit;

  const maxH = Math.max(leftH, rightH);
  const svgW = padX * 2 + leftW + gap + rightW;
  const svgH = padTop + maxH + padBottom;

  const leftX = padX;
  const leftY = padTop + (maxH - leftH) / 2;
  const rightX = padX + leftW + gap;
  const rightY = padTop + (maxH - rightH) / 2;

  const mats = [
    { ...left, x: leftX, y: leftY, w: leftW, h: leftH },
    { ...right, x: rightX, y: rightY, w: rightW, h: rightH },
  ];

  return (
    <Scene className="p-2.5 sm:p-4">
      <div className="mb-1.5 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        {caption}
      </div>
      <div className="mx-auto w-full max-w-[680px]">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={`Comparison of ${left.title} and ${right.title} on one locked unit grid`}
        >
          {mats.map((mat) => {
            const stats = computeTileStats(makeRectKeys(mat.rows, mat.cols));
            return (
              <g key={mat.id}>
                {/* Title label above mat */}
                <text
                  x={mat.x + mat.w / 2}
                  y={mat.y - 12}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="800"
                  fill={mat.titleColor}
                >
                  {mat.title}
                </text>

                {/* Filled unit tiles */}
                {Array.from({ length: mat.rows }, (_, r) =>
                  Array.from({ length: mat.cols }, (_, c) => (
                    <rect
                      key={`cell-${r}-${c}`}
                      x={mat.x + c * unit}
                      y={mat.y + r * unit}
                      width={unit}
                      height={unit}
                      fill={mat.fill}
                      stroke={showFence ? '#94a3b8' : mat.innerStroke}
                      strokeWidth={showFence ? 1 : 1.4}
                      opacity={showFence ? 0.78 : 0.96}
                    />
                  ))
                )}

                {/* Interior seams dim when glowing fence is shown */}
                {showFence &&
                  stats.sharedList.map((s, idx) => (
                    <line
                      key={`sh-${idx}`}
                      x1={mat.x + s.x1 * unit}
                      y1={mat.y + s.y1 * unit}
                      x2={mat.x + s.x2 * unit}
                      y2={mat.y + s.y2 * unit}
                      stroke="#64748b"
                      strokeWidth={1}
                      strokeDasharray="3 3"
                      opacity={0.4}
                    />
                  ))}

                {/* Exposed outer fence */}
                {showFence ? (
                  <g pointerEvents="none">
                    {stats.exposedList.map((e, idx) => (
                      <g key={`ex-${idx}`}>
                        <line
                          x1={mat.x + e.x1 * unit}
                          y1={mat.y + e.y1 * unit}
                          x2={mat.x + e.x2 * unit}
                          y2={mat.y + e.y2 * unit}
                          stroke="rgba(225, 29, 72, 0.28)"
                          strokeWidth={10}
                          strokeLinecap="round"
                        />
                        <line
                          x1={mat.x + e.x1 * unit}
                          y1={mat.y + e.y1 * unit}
                          x2={mat.x + e.x2 * unit}
                          y2={mat.y + e.y2 * unit}
                          stroke="#e11d48"
                          strokeWidth={3.8}
                          strokeLinecap="round"
                        />
                      </g>
                    ))}
                  </g>
                ) : (
                  <rect
                    x={mat.x}
                    y={mat.y}
                    width={mat.w}
                    height={mat.h}
                    fill="none"
                    stroke={mat.borderColor}
                    strokeWidth={2.5}
                    rx={2}
                  />
                )}

                {/* Readout below each mat */}
                <text
                  x={mat.x + mat.w / 2}
                  y={mat.y + mat.h + 20}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#065f46"
                >
                  A = {stats.n} sq units
                </text>
                <text
                  x={mat.x + mat.w / 2}
                  y={mat.y + mat.h + 37}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#be123c"
                >
                  P = {stats.perimeter} units
                </text>
              </g>
            );
          })}

          {/* Subtle VS pill between the two mats */}
          <g transform={`translate(${leftX + leftW + gap / 2}, ${padTop + maxH / 2})`}>
            <circle r={14} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.5} />
            <text
              y={4}
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="#475569"
            >
              VS
            </text>
          </g>
        </svg>
      </div>
    </Scene>
  );
}

function FenceToggleButton({ showFence, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={showFence}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
        showFence
          ? 'border-rose-700 bg-rose-600 text-white shadow-xs'
          : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100'
      }`}
    >
      {showFence ? (
        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      {showFence ? 'Hide Glowing Fence' : 'Show Glowing Fence'}
    </button>
  );
}

function TrishasClaimView() {
  const [showFence, setShowFence] = useState(true);
  const [vote, setVote] = useState(null);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <FenceToggleButton showFence={showFence} onToggle={() => setShowFence((v) => !v)} />
        <button
          type="button"
          onClick={() => setVote('right')}
          aria-pressed={vote === 'right'}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-all ${
            vote === 'right'
              ? 'border-amber-600 bg-amber-500 text-white shadow-xs'
              : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
          }`}
        >
          <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
          &ldquo;Trisha is right!&rdquo;
        </button>
        <button
          type="button"
          onClick={() => setVote('busted')}
          aria-pressed={vote === 'busted'}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-all ${
            vote === 'busted'
              ? 'border-emerald-700 bg-emerald-600 text-white shadow-xs'
              : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
          }`}
        >
          <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
          &ldquo;MYTH BUSTED!&rdquo;
        </button>
      </div>

      <DualMatsSvg
        caption="Locked unit grid"
        showFence={showFence}
        left={{
          id: '1x10',
          title: '1 × 10 Skinny Strip',
          rows: 1,
          cols: 10,
          fill: '#a7f3d0',
          innerStroke: '#10b981',
          borderColor: '#059669',
          titleColor: '#0f766e',
        }}
        right={{
          id: '3x4',
          title: '3 × 4 Compact Mat',
          rows: 4,
          cols: 3,
          fill: '#99f6e4',
          innerStroke: '#14b8a6',
          borderColor: '#0f766e',
          titleColor: '#0f766e',
        }}
      />

      {vote === 'right' && (
        <CoachTip tone="oops" title="Myth Busted">
          Area 10→12, Perimeter 22→14 (shrank).
        </CoachTip>
      )}
      {vote === 'busted' && (
        <CoachTip tone="aha" title="Myth Busted">
          3×4: +2 area, −8 perimeter.
        </CoachTip>
      )}
    </div>
  );
}

function SameAreaView() {
  const [showFence, setShowFence] = useState(true);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-center">
        <FenceToggleButton showFence={showFence} onToggle={() => setShowFence((v) => !v)} />
      </div>

      <DualMatsSvg
        caption="Locked unit grid · A = 6"
        showFence={showFence}
        left={{
          id: '1x6',
          title: '1 × 6 Long Strip',
          rows: 1,
          cols: 6,
          fill: '#bbf7d0',
          innerStroke: '#16a34a',
          borderColor: '#15803d',
          titleColor: '#166534',
        }}
        right={{
          id: '2x3',
          title: '2 × 3 Compact Block',
          rows: 2,
          cols: 3,
          fill: '#86efac',
          innerStroke: '#16a34a',
          borderColor: '#15803d',
          titleColor: '#166534',
        }}
      />

      <CoachTip tone="aha" title="Same A">
        A = 6 both · P = 14 vs 10.
      </CoachTip>
    </div>
  );
}

function SamePerimView() {
  const [showFence, setShowFence] = useState(true);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-center">
        <FenceToggleButton showFence={showFence} onToggle={() => setShowFence((v) => !v)} />
      </div>

      <DualMatsSvg
        caption="Locked unit grid · P = 12"
        showFence={showFence}
        left={{
          id: '1x5',
          title: '1 × 5 Skinny Mat',
          rows: 1,
          cols: 5,
          fill: '#fecdd3',
          innerStroke: '#fb7185',
          borderColor: '#e11d48',
          titleColor: '#9f1239',
        }}
        right={{
          id: '2x4',
          title: '2 × 4 Wide Mat',
          rows: 2,
          cols: 4,
          fill: '#fde68a',
          innerStroke: '#f59e0b',
          borderColor: '#d97706',
          titleColor: '#92400e',
        }}
      />

      <CoachTip tone="aha" title="Same P">
        P = 12 both · A = 5 vs 8.
      </CoachTip>
    </div>
  );
}

function TilePileStudioView() {
  const [cells, setCells] = useState(LINE6_KEYS);
  const [showSeams, setShowSeams] = useState(true);

  const cellSet = useMemo(() => new Set(cells), [cells]);
  const stats = useMemo(() => computeTileStats(cells), [cells]);
  const connected = useMemo(() => isConnected(cells), [cells]);

  function toggleCell(key) {
    setCells((prev) => {
      if (prev.includes(key)) {
        return prev.filter((k) => k !== key);
      }
      return [...prev, key];
    });
  }

  const CELL = 52;
  const PAD = 24;
  const svgSize = STUDIO_SIZE * CELL + PAD * 2;

  return (
    <div className="flex flex-col gap-3">
      {/* Quick presets + seam toggle */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setShowSeams((v) => !v)}
          aria-pressed={showSeams}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
            showSeams
              ? 'border-amber-600 bg-amber-500 text-white shadow-xs'
              : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {showSeams ? 'Hide Hidden Seams' : 'Show Hidden Seams'}
        </button>

        <Pill active={false} onClick={() => setCells(LINE6_KEYS)}>
          1 × 6
        </Pill>
        <Pill active={false} onClick={() => setCells(RECT23_KEYS)}>
          2 × 3
        </Pill>
        <Pill active={false} onClick={() => setCells(LSHAPE6_KEYS)}>
          L-shape (6)
        </Pill>
        <button
          type="button"
          onClick={() => setCells([])}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
          Clear
        </button>
      </div>

      <Scene className="p-2.5 sm:p-4">
        <div className="mb-1.5 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Rotations = same shape
        </div>
        <div className="mx-auto w-full max-w-[360px]">
          <svg
            viewBox={`0 0 ${svgSize} ${svgSize}`}
            className="h-auto w-full select-none"
            role="img"
            aria-label={`Interactive 6 by 6 tile grid with ${stats.n} tiles, ${stats.e} hidden seams, perimeter ${stats.perimeter}`}
          >
            <rect
              x={PAD}
              y={PAD}
              width={STUDIO_SIZE * CELL}
              height={STUDIO_SIZE * CELL}
              rx={6}
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth={1.5}
            />

            {/* Grid squares */}
            {Array.from({ length: STUDIO_SIZE }, (_, r) =>
              Array.from({ length: STUDIO_SIZE }, (_, c) => {
                const key = `${r},${c}`;
                const active = cellSet.has(key);
                return (
                  <rect
                    key={key}
                    x={PAD + c * CELL}
                    y={PAD + r * CELL}
                    width={CELL}
                    height={CELL}
                    fill={active ? '#a7f3d0' : '#f8fafc'}
                    stroke={active ? '#059669' : '#e2e8f0'}
                    strokeWidth={active ? 1.2 : 1}
                    style={{ cursor: 'pointer' }}
                    onClick={() => toggleCell(key)}
                    role="button"
                    aria-label={`Tile row ${r + 1}, column ${c + 1}${
                      active ? ', filled' : ', empty'
                    }`}
                  />
                );
              })
            )}

            {/* Hidden shared interior seams in dashed gold */}
            {showSeams &&
              stats.sharedList.map((s, idx) => (
                <line
                  key={`seam-${idx}`}
                  x1={PAD + s.x1 * CELL}
                  y1={PAD + s.y1 * CELL}
                  x2={PAD + s.x2 * CELL}
                  y2={PAD + s.y2 * CELL}
                  stroke="#d97706"
                  strokeWidth={4}
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                  pointerEvents="none"
                />
              ))}

            {/* Glowing exposed outer perimeter */}
            <g pointerEvents="none">
              {stats.exposedList.map((e, idx) => (
                <g key={`exp-${idx}`}>
                  <line
                    x1={PAD + e.x1 * CELL}
                    y1={PAD + e.y1 * CELL}
                    x2={PAD + e.x2 * CELL}
                    y2={PAD + e.y2 * CELL}
                    stroke="rgba(225, 29, 72, 0.22)"
                    strokeWidth={9}
                    strokeLinecap="round"
                  />
                  <line
                    x1={PAD + e.x1 * CELL}
                    y1={PAD + e.y1 * CELL}
                    x2={PAD + e.x2 * CELL}
                    y2={PAD + e.y2 * CELL}
                    stroke="#e11d48"
                    strokeWidth={3.5}
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </g>
          </svg>
        </div>
      </Scene>

      {/* Live formula readout */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="flex flex-col items-center rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-emerald-800">
            <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
            Tiles / Area (n)
          </span>
          <span className="mt-0.5 font-mono text-xl font-extrabold tabular-nums text-emerald-950">
            n = {stats.n}
          </span>
        </div>

        <div className="flex flex-col items-center rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wide text-amber-800">
            Hidden Seams (e)
          </span>
          <span className="mt-0.5 font-mono text-xl font-extrabold tabular-nums text-amber-950">
            e = {stats.e}
          </span>
        </div>

        <div className="flex flex-col items-center rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wide text-rose-800">
            P = 4n − 2e
          </span>
          <span className="mt-0.5 font-mono text-xl font-extrabold tabular-nums text-rose-950">
            P = {stats.perimeter}
          </span>
          <span className="font-mono text-[11px] font-semibold tabular-nums text-rose-800">
            4({stats.n}) − 2({stats.e}) = {stats.perimeter}
          </span>
        </div>
      </div>

      {!connected && cells.length > 0 && (
        <CoachTip tone="oops" title="Separate Pieces">
          <span className="inline-flex items-center gap-1">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Connect tiles side-to-side.
          </span>
        </CoachTip>
      )}
    </div>
  );
}

export default function S04TrishaMythBusterSim() {
  const [tab, setTab] = useState('claim');

  return (
    <LabShell note={<AreaFenceLegend />}>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'claim'} onClick={() => setTab('claim')}>
          Trisha&apos;s Claim
        </Pill>
        <Pill active={tab === 'sameArea'} onClick={() => setTab('sameArea')}>
          Same Area (6)
        </Pill>
        <Pill active={tab === 'samePerim'} onClick={() => setTab('samePerim')}>
          Same Perimeter (12)
        </Pill>
        <Pill active={tab === 'studio'} onClick={() => setTab('studio')}>
          Tile Pile Studio
        </Pill>
      </div>

      {tab === 'claim' && <TrishasClaimView />}
      {tab === 'sameArea' && <SameAreaView />}
      {tab === 'samePerim' && <SamePerimView />}
      {tab === 'studio' && <TilePileStudioView />}
    </LabShell>
  );
}
