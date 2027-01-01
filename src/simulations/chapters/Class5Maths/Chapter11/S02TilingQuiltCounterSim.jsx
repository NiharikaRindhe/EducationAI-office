import { useState } from 'react';
import { CheckCircle2, Layers, PlusCircle, RotateCcw, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { AreaFenceLegend, CoachTip } from './Ch11Art';
import { fmtIN } from './ch11Configs';

const TABS = [
  { id: 'tiling', label: 'Table Tiling' },
  { id: 'unitswap', label: 'Unit Swap & A/B/C' },
  { id: 'gardens', label: '1 sq cm & Gardens' },
  { id: 'quilt', label: '6×4 Quilt Counter' },
];

// ---------- TAB 1: Table Tiling ----------
function TableTilingTab() {
  const [tile, setTile] = useState('squares');

  const tx = 120;
  const ty = 34;
  const tw = 400;
  const th = 200;

  const tileOptions = [
    { id: 'squares', label: 'Squares', swatch: 'bg-teal-600' },
    { id: 'rectangles', label: 'Rectangles', swatch: 'bg-amber-600' },
    { id: 'triangles', label: 'Triangles', swatch: 'bg-sky-600' },
    { id: 'circles', label: 'Circles', swatch: 'bg-rose-500' },
  ];

  const renderTiles = () => {
    if (tile === 'squares') {
      const cols = 8;
      const rows = 4;
      const cw = tw / cols; // 50
      const ch = th / rows; // 50
      const out = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          out.push(
            <rect
              key={`${r}-${c}`}
              x={tx + c * cw}
              y={ty + r * ch}
              width={cw}
              height={ch}
              fill={(r + c) % 2 === 0 ? '#5eead4' : '#99f6e4'}
              stroke="#0f766e"
              strokeWidth="1.4"
            />
          );
        }
      }
      return out;
    }

    if (tile === 'rectangles') {
      const cols = 4;
      const rows = 5;
      const cw = tw / cols; // 100
      const ch = th / rows; // 40
      const out = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          out.push(
            <rect
              key={`${r}-${c}`}
              x={tx + c * cw}
              y={ty + r * ch}
              width={cw}
              height={ch}
              fill={(r + c) % 2 === 0 ? '#fcd34d' : '#fde68a'}
              stroke="#b45309"
              strokeWidth="1.4"
            />
          );
        }
      }
      return out;
    }

    if (tile === 'triangles') {
      const cols = 5;
      const rows = 4;
      const cw = tw / cols; // 80
      const ch = th / rows; // 50
      const out = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const x0 = tx + c * cw;
          const y0 = ty + r * ch;
          out.push(
            <g key={`${r}-${c}`}>
              <polygon
                points={`${x0},${y0} ${x0 + cw},${y0} ${x0},${y0 + ch}`}
                fill={(r + c) % 2 === 0 ? '#7dd3fc' : '#bae6fd'}
                stroke="#0369a1"
                strokeWidth="1.3"
              />
              <polygon
                points={`${x0 + cw},${y0} ${x0 + cw},${y0 + ch} ${x0},${y0 + ch}`}
                fill={(r + c) % 2 === 0 ? '#fecdd3' : '#ffe4e6'}
                stroke="#be123c"
                strokeWidth="1.3"
              />
            </g>
          );
        }
      }
      return out;
    }

    // Circles with bright yellow gap highlights
    const cols = 8;
    const rows = 4;
    const r = 25;
    const circles = [];
    const gaps = [];
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        circles.push(
          <circle
            key={`c-${row}-${col}`}
            cx={tx + col * 50 + r}
            cy={ty + row * 50 + r}
            r={r - 0.6}
            fill="#fda4af"
            stroke="#be123c"
            strokeWidth="1.4"
          />
        );
      }
    }
    // Interior gaps between 4 tangent circles
    for (let row = 1; row < rows; row += 1) {
      for (let col = 1; col < cols; col += 1) {
        gaps.push(
          <circle
            key={`g-${row}-${col}`}
            cx={tx + col * 50}
            cy={ty + row * 50}
            r="6.5"
            fill="#facc15"
            stroke="#ca8a04"
            strokeWidth="1.2"
            className="animate-pulse"
          />
        );
      }
    }
    return (
      <g>
        <rect x={tx} y={ty} width={tw} height={th} fill="#fef08a" opacity="0.55" />
        {circles}
        {gaps}
      </g>
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {tileOptions.map((opt) => (
          <Pill
            key={opt.id}
            active={tile === opt.id}
            onClick={() => setTile(opt.id)}
            className="inline-flex items-center gap-1.5"
          >
            <span className={`h-2.5 w-2.5 rounded-xs ${opt.swatch}`} aria-hidden="true" />
            {opt.label}
          </Pill>
        ))}
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 270" className="mx-auto block h-auto w-full max-w-[640px]" role="img" aria-label={`Wooden table tiled with ${tile}`}>
          {/* Wooden frame */}
          <rect x={tx - 12} y={ty - 12} width={tw + 24} height={th + 24} rx="10" fill="#92400e" />
          <rect x={tx - 4} y={ty - 4} width={tw + 8} height={th + 8} rx="4" fill="#fef3c7" />
          {renderTiles()}
          <text x={320} y={260} textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
            {tile === 'squares' && '32 squares · 0 gaps'}
            {tile === 'rectangles' && '20 rectangles · 0 gaps'}
            {tile === 'triangles' && '40 triangles · 0 gaps'}
            {tile === 'circles' && '32 circles · gaps remain'}
          </text>
        </svg>
      </Scene>

      {tile === 'circles' ? (
        <CoachTip tone="oops">Round tiles leave gaps.</CoachTip>
      ) : (
        <CoachTip tone="aha">0 gaps — covers flat.</CoachTip>
      )}
    </div>
  );
}

// ---------- TAB 2: Unit Swap & A/B/C ----------
const OVERLAY_RECTS = [
  { id: 'A', label: 'A (8 × 3)', w: 8, h: 3, area: 24, fill: '#f59e0b', stroke: '#b45309', dash: 'none' },
  { id: 'B', label: 'B (6 × 5)', w: 6, h: 5, area: 30, fill: '#0d9488', stroke: '#115e59', dash: 'none' },
  { id: 'C', label: 'C (5 × 4)', w: 5, h: 4, area: 20, fill: '#e11d48', stroke: '#9f1239', dash: '6 4' },
];

function UnitSwapTab() {
  const [mode, setMode] = useState('desk');
  const [tileKind, setTileKind] = useState('blueSq');
  const [visible, setVisible] = useState({ A: true, B: true, C: false });

  function toggleRect(id) {
    setVisible((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  // Desk Tile Swap geometry: 6 cols x 3 rows of 60px squares = 360 x 180
  const dx = 140;
  const dy = 42;
  const cols = 6;
  const rows = 3;
  const cs = 60;

  const tileMeta = {
    blueSq: { label: 'Large Blue Squares', count: 18, note: '18 large blue squares.' },
    redTri: { label: 'Medium Red Triangles', count: 36, note: '36 red triangles (2 per square).' },
    greenTri: { label: 'Small Green Triangles', count: 72, note: '72 green triangles (4 per square).' },
  };

  const shownRects = OVERLAY_RECTS.filter((r) => visible[r.id]);
  const largest = shownRects.reduce((best, cur) => (!best || cur.area > best.area ? cur : best), null);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'desk'} onClick={() => setMode('desk')}>
          Desk Tile Swap
        </Pill>
        <Pill active={mode === 'overlay'} onClick={() => setMode('overlay')}>
          Overlay A / B / C
        </Pill>
      </div>

      {mode === 'desk' ? (
        <>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={tileKind === 'blueSq'} onClick={() => setTileKind('blueSq')}>
              Blue Squares (18)
            </Pill>
            <Pill active={tileKind === 'redTri'} onClick={() => setTileKind('redTri')}>
              Red Triangles (36)
            </Pill>
            <Pill active={tileKind === 'greenTri'} onClick={() => setTileKind('greenTri')}>
              Green Triangles (72)
            </Pill>
          </div>

          <Scene className="p-2 sm:p-3">
            <svg viewBox="0 0 640 264" className="mx-auto block h-auto w-full max-w-[640px]" role="img" aria-label={`Desk covered with ${tileMeta[tileKind].count} ${tileMeta[tileKind].label}`}>
              <text x={320} y={24} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#334155">
                Practice desk · 1 blue = 2 red = 4 green
              </text>
              <rect x={dx - 6} y={dy - 6} width={cols * cs + 12} height={rows * cs + 12} rx="8" fill="#78350f" />
              {Array.from({ length: rows }, (_, r) =>
                Array.from({ length: cols }, (_, c) => {
                  const x0 = dx + c * cs;
                  const y0 = dy + r * cs;
                  if (tileKind === 'blueSq') {
                    return (
                      <rect
                        key={`${r}-${c}`}
                        x={x0}
                        y={y0}
                        width={cs}
                        height={cs}
                        fill={(r + c) % 2 === 0 ? '#60a5fa' : '#93c5fd'}
                        stroke="#1e40af"
                        strokeWidth="1.5"
                      />
                    );
                  }
                  if (tileKind === 'redTri') {
                    return (
                      <g key={`${r}-${c}`}>
                        <polygon points={`${x0},${y0} ${x0 + cs},${y0} ${x0},${y0 + cs}`} fill="#f87171" stroke="#991b1b" strokeWidth="1.2" />
                        <polygon points={`${x0 + cs},${y0} ${x0 + cs},${y0 + cs} ${x0},${y0 + cs}`} fill="#fca5a5" stroke="#991b1b" strokeWidth="1.2" />
                      </g>
                    );
                  }
                  const mx = x0 + cs / 2;
                  const my = y0 + cs / 2;
                  return (
                    <g key={`${r}-${c}`}>
                      <polygon points={`${x0},${y0} ${x0 + cs},${y0} ${mx},${my}`} fill="#34d399" stroke="#065f46" strokeWidth="1.1" />
                      <polygon points={`${x0 + cs},${y0} ${x0 + cs},${y0 + cs} ${mx},${my}`} fill="#6ee7b7" stroke="#065f46" strokeWidth="1.1" />
                      <polygon points={`${x0 + cs},${y0 + cs} ${x0},${y0 + cs} ${mx},${my}`} fill="#10b981" stroke="#065f46" strokeWidth="1.1" />
                      <polygon points={`${x0},${y0 + cs} ${x0},${y0} ${mx},${my}`} fill="#a7f3d0" stroke="#065f46" strokeWidth="1.1" />
                    </g>
                  );
                })
              )}
              <text x={320} y={249} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0f172a">
                {fmtIN(tileMeta[tileKind].count)} tiles · Same desk
              </text>
            </svg>
          </Scene>

          <CoachTip tone="aha">
            {tileMeta[tileKind].note} Smaller tile = more pieces.
          </CoachTip>
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {OVERLAY_RECTS.map((rect) => (
              <Pill key={rect.id} active={visible[rect.id]} onClick={() => toggleRect(rect.id)}>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" />
                  {rect.label} · {rect.area} sq
                </span>
              </Pill>
            ))}
          </div>

          <Scene className="p-2 sm:p-3">
            <svg viewBox="0 0 640 264" className="mx-auto block h-auto w-full max-w-[640px]" role="img" aria-label="Overlay comparison of rectangles A, B, and C">
              <text x={320} y={24} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#334155">
                Bottom-left aligned
              </text>

              {/* Soft grid */}
              {Array.from({ length: 10 }, (_, i) => (
                <line key={`v-${i}`} x1={155 + i * 32} y1={48} x2={155 + i * 32} y2={224} stroke="#e2e8f0" strokeWidth="1" />
              ))}
              {Array.from({ length: 6 }, (_, i) => (
                <line key={`h-${i}`} x1={155} y1={224 - i * 32} x2={443} y2={224 - i * 32} stroke="#e2e8f0" strokeWidth="1" />
              ))}

              {/* Draw largest first slightly translucent so overlaps are super readable */}
              {OVERLAY_RECTS.filter((r) => visible[r.id]).map((r) => {
                const rw = r.w * 32;
                const rh = r.h * 32;
                const ry = 224 - rh;
                return (
                  <g key={r.id}>
                    <rect
                      x={155}
                      y={ry}
                      width={rw}
                      height={rh}
                      fill={r.fill}
                      fillOpacity="0.28"
                      stroke={r.stroke}
                      strokeWidth="3.5"
                      strokeDasharray={r.dash}
                      rx="2"
                    />
                    <rect x={155 + rw - 72} y={ry + 6} width="66" height="20" rx="10" fill={r.stroke} />
                    <text x={155 + rw - 39} y={ry + 20} textAnchor="middle" fontSize="11" fontWeight="800" fill="white">
                      {r.id}: {r.area} sq
                    </text>
                  </g>
                );
              })}

              <text x={320} y={248} textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
                Practice overlay · A / B / C
              </text>
            </svg>
          </Scene>

          {shownRects.length > 0 && largest && (
            <CoachTip tone="aha">
              <strong>{largest.label} = {largest.area} sq</strong> largest
              {visible.A && visible.B ? ' · B > A by 6 sq' : ''}
            </CoachTip>
          )}
        </>
      )}
    </div>
  );
}

// ---------- TAB 3: 1 sq cm & Gardens ----------
function GardensTab() {
  const [garden, setGarden] = useState('A');
  const [counted, setCounted] = useState(false);

  const gData =
    garden === 'A'
      ? { id: 'A', name: 'Practice Garden A', cols: 5, rows: 4, area: 20, perim: 18, color: '#059669', fill: '#a7f3d0' }
      : { id: 'B', name: 'Practice Garden B', cols: 7, rows: 3, area: 21, perim: 20, color: '#0284c7', fill: '#bae6fd' };

  const cell = 38;
  const gridCols = 8;
  const gridRows = 5;
  const gx = 258;
  const gy = 48;

  function pickGarden(id) {
    setGarden(id);
    setCounted(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={garden === 'A'} onClick={() => pickGarden('A')}>
          Garden A (5 × 4)
        </Pill>
        <Pill active={garden === 'B'} onClick={() => pickGarden('B')}>
          Garden B (7 × 3)
        </Pill>
        <button
          type="button"
          onClick={() => setCounted((c) => !c)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-700 bg-emerald-700 px-4 py-1.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-emerald-800"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {counted ? 'Hide Tile Numbers' : 'Count Tiles'}
        </button>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 278" className="mx-auto block h-auto w-full max-w-[640px]" role="img" aria-label="1 cm line versus 1 sq cm tile and practice garden grid">
          {/* Left zoom box: 1 cm vs 1 sq cm */}
          <rect x={18} y={24} width={206} height={224} rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x={121} y={48} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">
            Length vs Area
          </text>

          {/* 1 cm line */}
          <line x1={76} y1={82} x2={166} y2={82} stroke="#e11d48" strokeWidth="6" strokeLinecap="round" />
          <circle cx={76} cy={82} r="4.5" fill="#9f1239" />
          <circle cx={166} cy={82} r="4.5" fill="#9f1239" />
          <text x={121} y={106} textAnchor="middle" fontSize="12" fontWeight="800" fill="#9f1239">
            1 cm (single edge)
          </text>

          <line x1={38} y1={122} x2={204} y2={122} stroke="#e2e8f0" strokeWidth="1.2" />

          {/* 1 sq cm filled tile */}
          <rect x={86} y={136} width="70" height="70" fill="#10b981" fillOpacity="0.25" stroke="#059669" strokeWidth="3.5" rx="3" />
          <text x={121} y={175} textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">
            1 sq cm
          </text>
          <text x={121} y={224} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">
            1 cm × 1 cm = 1 sq cm
          </text>

          {/* Right locked 1 cm grid */}
          <text x={gx + (gridCols * cell) / 2} y={32} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#334155">
            {gData.name} · Practice outline (1 cm grid)
          </text>

          {/* Background grid */}
          {Array.from({ length: gridRows }, (_, r) =>
            Array.from({ length: gridCols }, (_, c) => (
              <rect
                key={`bg-${r}-${c}`}
                x={gx + c * cell}
                y={gy + r * cell}
                width={cell}
                height={cell}
                fill="#ffffff"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            ))
          )}

          {/* Garden cells */}
          {Array.from({ length: gData.rows }, (_, r) =>
            Array.from({ length: gData.cols }, (_, c) => {
              const num = r * gData.cols + c + 1;
              return (
                <g key={`g-${r}-${c}`}>
                  <rect
                    x={gx + c * cell}
                    y={gy + r * cell}
                    width={cell}
                    height={cell}
                    fill={gData.fill}
                    stroke={gData.color}
                    strokeWidth="1"
                  />
                  {counted && (
                    <text
                      x={gx + c * cell + cell / 2}
                      y={gy + r * cell + cell / 2 + 4}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="800"
                      fill="#0f172a"
                    >
                      {num}
                    </text>
                  )}
                </g>
              );
            })
          )}
          <rect
            x={gx}
            y={gy}
            width={gData.cols * cell}
            height={gData.rows * cell}
            fill="none"
            stroke="#e11d48"
            strokeWidth="3.5"
          />

          <text x={gx + (gridCols * cell) / 2} y={260} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">
            {counted
              ? `A = ${gData.area} sq cm · P = ${gData.perim} cm`
              : `${gData.cols} × ${gData.rows} grid`}
          </text>
        </svg>
      </Scene>

      {counted && (
        <CoachTip tone="aha">
          {gData.name} = <strong>{gData.area} sq cm</strong> (A: 20, B: 21).
        </CoachTip>
      )}
    </div>
  );
}

// ---------- TAB 4: 6×4 Quilt Counter ----------
function QuiltCounterTab() {
  const [preset, setPreset] = useState('6x4');
  const [litRows, setLitRows] = useState(0);

  const rows = preset === '6x4' ? 6 : 5;
  const cols = preset === '6x4' ? 4 : 5;
  const total = rows * cols;
  const perim = 2 * (rows + cols); // 20 cm for BOTH 6x4 and 5x5!
  const litPatches = litRows * cols;
  const done = litRows >= rows;

  const cell = 32;
  const qx = 320 - (cols * cell) / 2;
  const qy = 46;
  const rowColors = ['#99f6e4', '#bae6fd', '#fde68a', '#fecdd3', '#ddd6fe', '#bbf7d0'];

  function switchPreset(next) {
    setPreset(next);
    setLitRows(0);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={preset === '6x4'} onClick={() => switchPreset('6x4')}>
          6 × 4 Quilt (24 patches / 24 sq cm)
        </Pill>
        <Pill active={preset === '5x5'} onClick={() => switchPreset('5x5')}>
          5 × 5 Square (25 sq cm)
        </Pill>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setLitRows((r) => Math.min(rows, r + 1))}
          disabled={done}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-teal-700 bg-teal-700 px-5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-teal-800 disabled:cursor-default disabled:border-emerald-600 disabled:bg-emerald-600 sm:text-sm"
        >
          {done ? <CheckCircle2 className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
          {done ? `All ${rows} Rows Lit!` : 'Light Up Row +1'}
        </button>
        {litRows > 0 && (
          <button
            type="button"
            onClick={() => setLitRows(0)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        )}
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 278" className="mx-auto block h-auto w-full max-w-[640px]" role="img" aria-label={`${rows} by ${cols} quilt counter showing ${litPatches} patches lit`}>
          {/* Column headers */}
          {Array.from({ length: cols }, (_, c) => (
            <text
              key={`ch-${c}`}
              x={qx + c * cell + cell / 2}
              y={qy - 10}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="#475569"
            >
              Col {c + 1}
            </text>
          ))}

          {/* Rows & patches */}
          {Array.from({ length: rows }, (_, r) => {
            const isLit = r < litRows;
            const cumCount = (r + 1) * cols;
            return (
              <g key={`row-${r}`}>
                <text x={qx - 14} y={qy + r * cell + cell / 2 + 4} textAnchor="end" fontSize="11.5" fontWeight="700" fill={isLit ? '#0f766e' : '#94a3b8'}>
                  Row {r + 1}
                </text>
                {Array.from({ length: cols }, (_, c) => {
                  const num = r * cols + c + 1;
                  return (
                    <g key={`cell-${r}-${c}`}>
                      <rect
                        x={qx + c * cell}
                        y={qy + r * cell}
                        width={cell}
                        height={cell}
                        fill={isLit ? rowColors[r % rowColors.length] : '#f8fafc'}
                        stroke={isLit ? '#0f766e' : '#cbd5e1'}
                        strokeWidth={isLit ? '1.6' : '1'}
                      />
                      {isLit && (
                        <text
                          x={qx + c * cell + cell / 2}
                          y={qy + r * cell + cell / 2 + 4}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="800"
                          fill="#0f172a"
                        >
                          {num}
                        </text>
                      )}
                    </g>
                  );
                })}
                {/* Running total pill beside lit row */}
                {isLit && (
                  <g>
                    <rect
                      x={qx + cols * cell + 14}
                      y={qy + r * cell + 6}
                      width="66"
                      height="20"
                      rx="10"
                      fill="#0f766e"
                    />
                    <text
                      x={qx + cols * cell + 47}
                      y={qy + r * cell + 20}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="800"
                      fill="white"
                    >
                      {cumCount} total
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Rose outer fence line reminding Area vs Perimeter */}
          <rect
            x={qx}
            y={qy}
            width={cols * cell}
            height={rows * cell}
            fill="none"
            stroke="#e11d48"
            strokeWidth="3.5"
          />

          <text x={320} y={262} textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
            Lit: <tspan fill="#0f766e">{litPatches} sq cm</tspan> · Border: <tspan fill="#be123c">{perim} cm</tspan>
          </text>
        </svg>
      </Scene>

      {/* Skip-count strip */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2">
        <span className="mr-1 text-[11px] font-bold text-slate-500">Skip count:</span>
        {Array.from({ length: rows }, (_, i) => {
          const val = (i + 1) * cols;
          const active = i < litRows;
          return (
            <span
              key={val}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold tabular-nums transition-colors ${
                active ? 'bg-teal-700 text-white shadow-xs' : 'bg-slate-100 text-slate-400'
              }`}
            >
              {val}
            </span>
          );
        })}
      </div>

      {done && (
        <CoachTip tone="aha" title="Shortcut">
          <strong>{rows} × {cols} = {total} sq cm</strong> · Border = {perim} cm
          {preset === '5x5' ? ' (+1 sq cm vs 6×4)' : ''}
        </CoachTip>
      )}
    </div>
  );
}

export default function S02TilingQuiltCounterSim() {
  const [tab, setTab] = useState('tiling');

  return (
    <LabShell note={<AreaFenceLegend />}>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>
      {tab === 'tiling' && <TableTilingTab />}
      {tab === 'unitswap' && <UnitSwapTab />}
      {tab === 'gardens' && <GardensTab />}
      {tab === 'quilt' && <QuiltCounterTab />}
    </LabShell>
  );
}
