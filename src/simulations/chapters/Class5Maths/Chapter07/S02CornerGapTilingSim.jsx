import { useState } from 'react';
import { CheckCircle2, Grid3X3, Minus, Plus, RotateCcw, Ruler } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch07Art';
import { TILING_POLYGONS } from './ch07Configs';

const TABS = [
  { id: 'single', label: 'Single Tile' },
  { id: 'octSq', label: 'Octagon + Square' },
  { id: 'vertex', label: 'Vertex & Ruler' },
];

const SIDE_BY_POLY = {
  tri: 106,
  sq: 90,
  pent: 76,
  hex: 66,
  oct: 52,
};

function degToRad(d) {
  return (d * Math.PI) / 180;
}

// Builds exact regular n-gon points sharing a vertex at (cx, cy),
// sweeping CCW (subtracting angles in SVG screen coords) from startDeg to startDeg - interiorAngle.
function regularPolyPoints(cx, cy, sides, sideLen, startDeg) {
  const pts = [{ x: cx, y: cy }];
  const ext = 360 / sides;
  let curX = cx;
  let curY = cy;
  let dir = startDeg;
  for (let i = 0; i < sides - 1; i++) {
    const r = degToRad(dir);
    curX += sideLen * Math.cos(r);
    curY += sideLen * Math.sin(r);
    pts.push({ x: curX, y: curY });
    dir -= ext;
  }
  return pts;
}

function ptsString(pts) {
  return pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
}

function centroid(pts) {
  const sum = pts.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
  return { x: sum.x / pts.length, y: sum.y / pts.length };
}

// SVG sector path sweeping CCW (negative angle delta in screen coords) from startDeg by sweepDeg (>0)
function sectorPath(cx, cy, r, startDeg, sweepDeg) {
  if (sweepDeg <= 0) return '';
  if (sweepDeg >= 359.99) {
    return `M ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} Z`;
  }
  const sRad = degToRad(startDeg);
  const eRad = degToRad(startDeg - sweepDeg);
  const x1 = cx + r * Math.cos(sRad);
  const y1 = cy + r * Math.sin(sRad);
  const x2 = cx + r * Math.cos(eRad);
  const y2 = cy + r * Math.sin(eRad);
  const largeArc = sweepDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

function axisOctagonPts(ox, oy, side) {
  const a = side / 2;
  const b = (side * (1 + Math.SQRT2)) / 2;
  return [
    { x: ox + b, y: oy - a },
    { x: ox + a, y: oy - b },
    { x: ox - a, y: oy - b },
    { x: ox - b, y: oy - a },
    { x: ox - b, y: oy + a },
    { x: ox - a, y: oy + b },
    { x: ox + a, y: oy + b },
    { x: ox + b, y: oy + a },
  ];
}

function SingleTileTab() {
  const [polyId, setPolyId] = useState('pent');
  const [count, setCount] = useState(3);

  const poly = TILING_POLYGONS.find((p) => p.id === polyId) || TILING_POLYGONS[2];
  const sideLen = SIDE_BY_POLY[poly.id] || 76;
  const maxCount = poly.fitCount + 1; // Always allow testing "1 too many" overlap!
  const total = count * poly.angle;
  const gap = Math.max(0, 360 - total);
  const overlap = Math.max(0, total - 360);
  const isPerfect = total === 360;
  const isOverlap = total > 360;

  function choosePoly(nextId) {
    const next = TILING_POLYGONS.find((p) => p.id === nextId);
    setPolyId(nextId);
    setCount(next ? (next.id === 'pent' ? 3 : 1) : 1);
  }

  const cx = 230;
  const cy = 182;
  const ringR = 44;

  const tiles = Array.from({ length: count }, (_, i) => {
    const startDeg = -i * poly.angle;
    const pts = regularPolyPoints(cx, cy, poly.sides, sideLen, startDeg);
    const isOverflowTile = isOverlap && i === count - 1;
    return { i, pts, center: centroid(pts), startDeg, isOverflowTile };
  });

  return (
    <div className="flex flex-col gap-3">
      {/* Polygon picker */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TILING_POLYGONS.map((p) => (
          <Pill key={p.id} active={polyId === p.id} onClick={() => choosePoly(p.id)}>
            {p.name} ({p.angle}°)
          </Pill>
        ))}
      </div>

      {/* Courtyard SVG */}
      <Scene className="p-2.5 sm:p-4">
        <svg
          viewBox="0 0 460 364"
          className="mx-auto block w-full max-w-[460px]"
          role="img"
          aria-label={`Courtyard dot showing ${count} regular ${poly.name.toLowerCase()} tiles totaling ${total} degrees`}
        >
          <defs>
            <pattern id="ch07-overlap-stripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" fill="#ef4444" fillOpacity="0.22" />
              <line x1="0" y1="0" x2="0" y2="8" stroke="#dc2626" strokeWidth="3.2" strokeOpacity="0.55" />
            </pattern>
          </defs>

          {/* Subtle courtyard reference rings */}
          <circle cx={cx} cy={cy} r="146" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 5" />
          <circle cx={cx} cy={cy} r="94" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 5" />

          {/* Gap wedge behind ring when < 360° */}
          {count > 0 && gap > 0 && (
            <path
              d={sectorPath(cx, cy, poly.id === 'pent' && count === 3 ? 82 : ringR + 14, -total, gap)}
              fill="#fef3c7"
              stroke="#d97706"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
          )}

          {/* Drawn regular polygons */}
          {tiles.map((t) => (
            <g key={t.i}>
              <polygon
                points={ptsString(t.pts)}
                fill={t.isOverflowTile ? 'url(#ch07-overlap-stripes)' : poly.fill}
                fillOpacity={t.isOverflowTile ? 0.95 : 0.86}
                stroke={t.isOverflowTile ? '#dc2626' : poly.stroke}
                strokeWidth={t.isOverflowTile ? '2.4' : '1.8'}
                strokeDasharray={t.isOverflowTile ? '5 3' : undefined}
                strokeLinejoin="round"
              />
              <text
                x={t.center.x}
                y={t.center.y + 4}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill={t.isOverflowTile ? '#991b1b' : poly.stroke}
              >
                {t.i + 1}
              </text>
            </g>
          ))}

          {/* Angle Hug Ring (0° -> 360° pie dial around centre dot) */}
          <circle cx={cx} cy={cy} r={ringR} fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
          {count > 0 && (
            <path
              d={sectorPath(cx, cy, ringR, 0, Math.min(total, 360))}
              fill={isPerfect ? '#10b981' : isOverlap ? '#ef4444' : '#0d9488'}
              fillOpacity={isPerfect ? 0.3 : 0.2}
              stroke={isPerfect ? '#059669' : isOverlap ? '#dc2626' : '#0f766e'}
              strokeWidth="2.4"
            />
          )}

          {/* Gap label placed at exact gap bisector */}
          {count > 0 && gap > 0 && (() => {
            const midDeg = -total - gap / 2;
            const rLabel = poly.id === 'pent' && count === 3 ? 104 : ringR + 30;
            const lx = cx + rLabel * Math.cos(degToRad(midDeg));
            const ly = cy + rLabel * Math.sin(degToRad(midDeg));
            return (
              <g>
                <rect x={lx - 34} y={ly - 11} width="68" height="22" rx="11" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
                <text x={lx} y={ly + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">
                  {gap}° gap
                </text>
              </g>
            );
          })()}

          {/* Overlap callout pill */}
          {isOverlap && (
            <g transform={`translate(${cx}, 32)`}>
              <rect x="-86" y="-13" width="172" height="26" rx="13" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.8" />
              <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b91c1c">
                Overlaps by {overlap}°!
              </text>
            </g>
          )}

          {/* Perfect fit banner */}
          {isPerfect && (
            <g transform={`translate(${cx}, 32)`}>
              <rect x="-88" y="-13" width="176" height="26" rx="13" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
              <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="800" fill="#047857">
                360° Full Turn — Exact Fit!
              </text>
            </g>
          )}

          {/* Courtyard Dot */}
          <circle
            cx={cx}
            cy={cy}
            r="6.5"
            fill={isPerfect ? '#059669' : isOverlap ? '#dc2626' : '#0f172a'}
            stroke="#ffffff"
            strokeWidth="2.2"
          />

          {/* Live equation badge at bottom */}
          <g transform={`translate(${cx}, 344)`}>
            <rect x="-152" y="-14" width="304" height="26" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a" fontFamily="monospace">
              {count} × {poly.angle}° = {total}°
              {gap > 0 ? `  (gap: ${gap}°)` : overlap > 0 ? `  (over: +${overlap}°)` : '  (exact!)'}
            </text>
          </g>
        </svg>
      </Scene>

      {/* Big tactile controls */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Pill disabled={count >= maxCount} onClick={() => setCount((c) => Math.min(maxCount, c + 1))} className="px-4 py-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Tile +1
          </span>
        </Pill>
        <Pill disabled={count <= 0} onClick={() => setCount((c) => Math.max(0, c - 1))} className="px-4 py-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Minus className="h-4 w-4" aria-hidden="true" />
            Remove −1
          </span>
        </Pill>
        <Pill onClick={() => setCount(0)} className="px-4 py-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Clear
          </span>
        </Pill>
      </div>

      {(isPerfect || isOverlap) && (
        <CoachTip tone={isPerfect ? 'aha' : 'oops'} title={isPerfect ? '360° Fit' : 'Overlap'}>
          {isPerfect
            ? `${count} × ${poly.angle}° = 360° (no gap).`
            : `${count} × ${poly.angle}° = ${total}° (+${overlap}° over).`}
        </CoachTip>
      )}

      <p className="text-center text-[11px] font-semibold text-slate-500">
        Regular = equal sides + equal angles
      </p>
    </div>
  );
}

function OctagonSquareTab() {
  const [snapSquare, setSnapSquare] = useState(false);
  const [fullPatch, setFullPatch] = useState(false);

  const cx = 230;
  const cy = 200;
  const side = 52;

  // Two octagons meeting at (cx, cy), sharing edge straight down (+90°),
  // leaving exact 90° square gap straight UP (-45° to -135°).
  const oct1 = regularPolyPoints(cx, cy, 8, side, 90);
  const oct2 = regularPolyPoints(cx, cy, 8, side, -135);
  const sqFiller = regularPolyPoints(cx, cy, 4, side, -45);

  // Full 4.8.8 tiling patch parameters
  const pSide = 34;
  const D = pSide * (1 + Math.SQRT2);
  const h = pSide / Math.SQRT2;
  const patchCenterX = 230;
  const patchCenterY = 178;

  const octCenters = [];
  for (let row = -1; row <= 1; row++) {
    for (let col = -1; col <= 1; col++) {
      octCenters.push({ x: patchCenterX + col * D, y: patchCenterY + row * D });
    }
  }
  const sqCenters = [];
  for (let row = -1; row <= 0; row++) {
    for (let col = -1; col <= 0; col++) {
      sqCenters.push({ x: patchCenterX + (col + 0.5) * D, y: patchCenterY + (row + 0.5) * D });
    }
  }

  // Highlighted meeting vertex in full patch (right edge of center octagon)
  const vX = patchCenterX + D / 2;
  const vY = patchCenterY + pSide / 2;

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-2.5 sm:p-4">
        {!fullPatch ? (
          <svg
            viewBox="0 0 460 356"
            className="mx-auto block w-full max-w-[460px]"
            role="img"
            aria-label="Two regular octagons meeting at a courtyard dot with a 90 degree square gap"
          >
            {/* Octagon 1 (right) & Octagon 2 (left) */}
            <polygon points={ptsString(oct1)} fill="#ddd6fe" stroke="#6d28d9" strokeWidth="2" strokeLinejoin="round" />
            <polygon points={ptsString(oct2)} fill="#ddd6fe" stroke="#6d28d9" strokeWidth="2" strokeLinejoin="round" />

            <text x={centroid(oct1).x} y={centroid(oct1).y + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill="#5b21b6">
              135°
            </text>
            <text x={centroid(oct2).x} y={centroid(oct2).y + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill="#5b21b6">
              135°
            </text>

            {/* 90° Square gap or snapped square filler */}
            {snapSquare ? (
              <g>
                <polygon points={ptsString(sqFiller)} fill="#bae6fd" stroke="#0369a1" strokeWidth="2.4" strokeLinejoin="round" />
                <text x={centroid(sqFiller).x} y={centroid(sqFiller).y + 5} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0c4a6e">
                  90°
                </text>
              </g>
            ) : (
              <g>
                <polygon
                  points={ptsString(sqFiller)}
                  fill="#fef3c7"
                  fillOpacity="0.65"
                  stroke="#d97706"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  strokeLinejoin="round"
                />
                <text x={centroid(sqFiller).x} y={centroid(sqFiller).y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">
                  90° gap?
                </text>
              </g>
            )}

            {/* Angle Hug Ring */}
            <path d={sectorPath(cx, cy, 42, 90, 270)} fill="#7c3aed" fillOpacity="0.16" stroke="#6d28d9" strokeWidth="2" />
            {snapSquare && (
              <path d={sectorPath(cx, cy, 42, -45, 90)} fill="#0284c7" fillOpacity="0.22" stroke="#0369a1" strokeWidth="2.2" />
            )}

            {/* Centre dot */}
            <circle cx={cx} cy={cy} r="6.5" fill={snapSquare ? '#059669' : '#0f172a'} stroke="#ffffff" strokeWidth="2.2" />

            {/* Bottom equation */}
            <g transform="translate(230, 332)">
              <rect x="-148" y="-14" width="296" height="26" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
              <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a" fontFamily="monospace">
                {snapSquare ? '135° + 135° + 90° = 360° (tight fit!)' : '135° + 135° = 270°  (gap: 90°)'}
              </text>
            </g>
          </svg>
        ) : (
          <svg
            viewBox="0 0 460 356"
            className="mx-auto block w-full max-w-[460px]"
            role="img"
            aria-label="Full gap-free octagon and square courtyard tiling patch"
          >
            <g clipPath="url(#ch07-oct-clip)">
              <defs>
                <clipPath id="ch07-oct-clip">
                  <rect x="44" y="24" width="372" height="284" rx="14" />
                </clipPath>
              </defs>
              <rect x="44" y="24" width="372" height="284" fill="#f8fafc" />
              {octCenters.map((c, idx) => (
                <polygon
                  key={`oct-${idx}`}
                  points={ptsString(axisOctagonPts(c.x, c.y, pSide))}
                  fill="#ddd6fe"
                  stroke="#6d28d9"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              ))}
              {sqCenters.map((c, idx) => (
                <polygon
                  key={`sq-${idx}`}
                  points={`${c.x},${(c.y - h).toFixed(2)} ${(c.x + h).toFixed(2)},${c.y} ${c.x},${(c.y + h).toFixed(2)} ${(c.x - h).toFixed(2)},${c.y}`}
                  fill="#bae6fd"
                  stroke="#0369a1"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              ))}
              <circle cx={vX} cy={vY} r="18" fill="none" stroke="#059669" strokeWidth="2.4" strokeDasharray="4 2" />
              <circle cx={vX} cy={vY} r="5.5" fill="#059669" stroke="#ffffff" strokeWidth="2" />
            </g>
            <rect x="44" y="24" width="372" height="284" rx="14" fill="none" stroke="#cbd5e1" strokeWidth="1.6" />
            <g transform="translate(230, 332)">
              <rect x="-156" y="-14" width="312" height="26" rx="10" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.3" />
              <text x="0" y="3" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">
                Every dot: 2 Octagons + 1 Square = 360°!
              </text>
            </g>
          </svg>
        )}
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Pill active={snapSquare} onClick={() => { setSnapSquare((v) => !v); setFullPatch(false); }} className="px-4 py-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Snap Square Filler
          </span>
        </Pill>
        <Pill active={fullPatch} onClick={() => { setFullPatch((v) => !v); setSnapSquare(true); }} className="px-4 py-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Grid3X3 className="h-4 w-4" aria-hidden="true" />
            Expand Full Patch
          </span>
        </Pill>
      </div>

      {(fullPatch || snapSquare) && (
        <CoachTip tone="aha" title={fullPatch ? '360° Tiled' : 'Exact Fit'}>
          {fullPatch ? '2 octagons + 1 square = 360°.' : '135° + 135° + 90° = 360°.'}
        </CoachTip>
      )}
    </div>
  );
}

function VertexRulerTab() {
  const [selectedVertex, setSelectedVertex] = useState('A');
  const [showRuler, setShowRuler] = useState(false);

  // Exact unit-side-length patch (all edges === s === 64 px)
  // Row 0: Squares (y: 0 -> s)
  // Row 1: Equilateral triangles (y: s -> s + h)
  // Row 2: Equilateral triangles mirrored (y: s + h -> s + 2h)
  // Row 3: Squares (y: s + 2h -> 2s + 2h)
  const s = 64;
  const h = (s * Math.sqrt(3)) / 2;
  const ox = 70;
  const oy = 32;
  const cols = 5;

  const squaresTop = Array.from({ length: cols }, (_, k) => ({
    x: ox + k * s,
    y: oy,
  }));

  const trisRow1Down = Array.from({ length: cols }, (_, k) => [
    { x: ox + k * s, y: oy + s },
    { x: ox + (k + 1) * s, y: oy + s },
    { x: ox + (k + 0.5) * s, y: oy + s + h },
  ]);
  const trisRow1Up = Array.from({ length: cols - 1 }, (_, k) => [
    { x: ox + (k + 1) * s, y: oy + s },
    { x: ox + (k + 1.5) * s, y: oy + s + h },
    { x: ox + (k + 0.5) * s, y: oy + s + h },
  ]);

  const trisRow2Up = Array.from({ length: cols }, (_, k) => [
    { x: ox + (k + 0.5) * s, y: oy + s + h },
    { x: ox + (k + 1) * s, y: oy + s + 2 * h },
    { x: ox + k * s, y: oy + s + 2 * h },
  ]);
  const trisRow2Down = Array.from({ length: cols - 1 }, (_, k) => [
    { x: ox + (k + 0.5) * s, y: oy + s + h },
    { x: ox + (k + 1.5) * s, y: oy + s + h },
    { x: ox + (k + 1) * s, y: oy + s + 2 * h },
  ]);

  const squaresBot = Array.from({ length: cols }, (_, k) => ({
    x: ox + k * s,
    y: oy + s + 2 * h,
  }));

  // Vertex A (between top squares and Row 1 triangles -> 2 squares + 3 triangles = 360°)
  const vA = { x: ox + 2 * s, y: oy + s };
  // Vertex B (between Row 1 and Row 2 triangles -> 6 triangles = 360°)
  const vB = { x: ox + 2.5 * s, y: oy + s + h };

  // Highlighted triangle for Pop-Up Ruler (trisRow1Down[2])
  const rulerTri = trisRow1Down[2];
  const rMidTop = { x: (rulerTri[0].x + rulerTri[1].x) / 2, y: rulerTri[0].y };
  const rMidLeft = { x: (rulerTri[0].x + rulerTri[2].x) / 2, y: (rulerTri[0].y + rulerTri[2].y) / 2 };
  const rMidRight = { x: (rulerTri[1].x + rulerTri[2].x) / 2, y: (rulerTri[1].y + rulerTri[2].y) / 2 };

  const activeVertex = selectedVertex === 'A' ? vA : vB;

  return (
    <div className="flex flex-col gap-3">
      <Scene className="flex flex-col items-center gap-2 p-2.5 sm:p-4">
        <span className="rounded-full bg-slate-100 px-3 py-0.5 text-[11px] font-bold text-slate-700">
          Illustrative
        </span>
        <svg
          viewBox="0 0 460 308"
          className="mx-auto block w-full max-w-[460px]"
          role="img"
          aria-label="Illustrative square and triangle tiling patch with clickable vertices A and B"
        >
          {/* Row 0 Squares */}
          {squaresTop.map((sq, i) => (
            <rect
              key={`st-${i}`}
              x={sq.x}
              y={sq.y}
              width={s}
              height={s}
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="1.5"
            />
          ))}

          {/* Row 1 Triangles */}
          {trisRow1Down.map((pts, i) => (
            <polygon
              key={`t1d-${i}`}
              points={ptsString(pts)}
              fill={showRuler && i === 2 ? '#fcd34d' : '#fef08a'}
              stroke={showRuler && i === 2 ? '#b45309' : '#ca8a04'}
              strokeWidth={showRuler && i === 2 ? '2.6' : '1.5'}
              strokeLinejoin="round"
            />
          ))}
          {trisRow1Up.map((pts, i) => (
            <polygon
              key={`t1u-${i}`}
              points={ptsString(pts)}
              fill="#fde68a"
              stroke="#ca8a04"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          ))}

          {/* Row 2 Triangles */}
          {trisRow2Up.map((pts, i) => (
            <polygon
              key={`t2u-${i}`}
              points={ptsString(pts)}
              fill="#fef08a"
              stroke="#ca8a04"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          ))}
          {trisRow2Down.map((pts, i) => (
            <polygon
              key={`t2d-${i}`}
              points={ptsString(pts)}
              fill="#fde68a"
              stroke="#ca8a04"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          ))}

          {/* Row 3 Squares */}
          {squaresBot.map((sq, i) => (
            <rect
              key={`sb-${i}`}
              x={sq.x}
              y={sq.y}
              width={s}
              height={s}
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="1.5"
            />
          ))}

          {/* Active vertex cyclic angle ring */}
          <circle
            cx={activeVertex.x}
            cy={activeVertex.y}
            r="26"
            fill="#10b981"
            fillOpacity="0.16"
            stroke="#059669"
            strokeWidth="2.4"
            strokeDasharray="5 3"
            style={{ pointerEvents: 'none' }}
          />

          {/* Pop-Up Ruler measurement labels on highlighted triangle */}
          {showRuler && (
            <g style={{ pointerEvents: 'none' }}>
              {/* Top side label */}
              <rect x={rMidTop.x - 24} y={rMidTop.y - 19} width="48" height="17" rx="6" fill="#ffffff" stroke="#b45309" strokeWidth="1.4" />
              <text x={rMidTop.x} y={rMidTop.y - 7.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">
                1.0 unit
              </text>
              {/* Left slanted side label */}
              <rect x={rMidLeft.x - 42} y={rMidLeft.y - 4} width="48" height="17" rx="6" fill="#ffffff" stroke="#b45309" strokeWidth="1.4" />
              <text x={rMidLeft.x - 18} y={rMidLeft.y + 7.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">
                1.0 unit
              </text>
              {/* Right slanted side label */}
              <rect x={rMidRight.x - 6} y={rMidRight.y - 4} width="48" height="17" rx="6" fill="#ffffff" stroke="#b45309" strokeWidth="1.4" />
              <text x={rMidRight.x + 18} y={rMidRight.y + 7.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">
                1.0 unit
              </text>
            </g>
          )}

          {/* Clickable Vertex A */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect Vertex A"
            onClick={() => setSelectedVertex('A')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedVertex('A')}
            className="cursor-pointer"
          >
            <circle cx={vA.x} cy={vA.y} r="15" fill="transparent" />
            <circle
              cx={vA.x}
              cy={vA.y}
              r="11"
              fill={selectedVertex === 'A' ? '#059669' : '#0f766e'}
              stroke="#ffffff"
              strokeWidth="2.4"
            />
            <text x={vA.x} y={vA.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#ffffff">
              A
            </text>
          </g>

          {/* Clickable Vertex B */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect Vertex B"
            onClick={() => setSelectedVertex('B')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedVertex('B')}
            className="cursor-pointer"
          >
            <circle cx={vB.x} cy={vB.y} r="15" fill="transparent" />
            <circle
              cx={vB.x}
              cy={vB.y}
              r="11"
              fill={selectedVertex === 'B' ? '#059669' : '#b45309'}
              stroke="#ffffff"
              strokeWidth="2.4"
            />
            <text x={vB.x} y={vB.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#ffffff">
              B
            </text>
          </g>
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Pill active={selectedVertex === 'A'} onClick={() => setSelectedVertex('A')}>
          Vertex A: □ □ △ △ △
        </Pill>
        <Pill active={selectedVertex === 'B'} onClick={() => setSelectedVertex('B')}>
          Vertex B: △ △ △ △ △ △
        </Pill>
        <Pill active={showRuler} onClick={() => setShowRuler((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            <Ruler className="h-4 w-4" aria-hidden="true" />
            Pop-Up Ruler
          </span>
        </Pill>
      </div>

      <CoachTip tone={showRuler ? 'aha' : 'info'} title={showRuler ? 'Equilateral' : `Vertex ${selectedVertex}`}>
        {showRuler
          ? 'All 3 sides = 1.0 unit (60° each).'
          : selectedVertex === 'A'
          ? '90° + 90° + 60° + 60° + 60° = 360°'
          : '6 × 60° = 360°'}
      </CoachTip>
    </div>
  );
}

export default function S02CornerGapTilingSim() {
  const [tab, setTab] = useState('single');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'single' && <SingleTileTab />}
      {tab === 'octSq' && <OctagonSquareTab />}
      {tab === 'vertex' && <VertexRulerTab />}
    </LabShell>
  );
}
