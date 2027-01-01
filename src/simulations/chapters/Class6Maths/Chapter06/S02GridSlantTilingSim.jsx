import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';

const IRR_GRID = { rows: 5, cols: 5, size: 36, x0: 30, y0: 10 };
const IRR_ELLIPSE = { cx: 120, cy: 100, rx: 58, ry: 66 };

function ellipseNormDist(x, y) {
  return (
    ((x - IRR_ELLIPSE.cx) / IRR_ELLIPSE.rx) ** 2 +
    ((y - IRR_ELLIPSE.cy) / IRR_ELLIPSE.ry) ** 2
  );
}

function classifyCell(x0, y0, size) {
  const x1 = x0 + size;
  const y1 = y0 + size;
  const px = Math.max(x0, Math.min(IRR_ELLIPSE.cx, x1));
  const py = Math.max(y0, Math.min(IRR_ELLIPSE.cy, y1));
  const fx = Math.abs(x0 - IRR_ELLIPSE.cx) > Math.abs(x1 - IRR_ELLIPSE.cx) ? x0 : x1;
  const fy = Math.abs(y0 - IRR_ELLIPSE.cy) > Math.abs(y1 - IRR_ELLIPSE.cy) ? y0 : y1;

  if (ellipseNormDist(fx, fy) <= 1) return 'full';
  if (ellipseNormDist(px, py) >= 1) return 'empty';
  return 'partial';
}

export default function S02GridSlantTilingSim() {
  const [mode, setMode] = useState('tiling'); // 'tiling' | 'slant' | 'irregular'

  const irregularData = useMemo(() => {
    const cells = [];
    let full = 0;
    let partial = 0;
    let empty = 0;
    for (let r = 0; r < IRR_GRID.rows; r += 1) {
      for (let c = 0; c < IRR_GRID.cols; c += 1) {
        const x = IRR_GRID.x0 + c * IRR_GRID.size;
        const y = IRR_GRID.y0 + r * IRR_GRID.size;
        const kind = classifyCell(x, y, IRR_GRID.size);
        if (kind === 'full') full += 1;
        else if (kind === 'partial') partial += 1;
        else empty += 1;
        cells.push({ r, c, x, y, kind });
      }
    }
    return {
      cells,
      full,
      partial,
      empty,
      upper: full + partial,
      estimate: full + partial / 2,
    };
  }, []);

  return (
    <LabShell
      question="Why are squares used to measure area (instead of circles), and why is a grid diagonal longer than 1 horizontal unit?"
      note={
        mode === 'tiling'
          ? 'Square tiles cover 100% of the 4×3 rectangle (12 sq units). Circles cover π/4 ≈ 78.5%, leaving 21.5% unmeasured gaps!'
          : mode === 'slant'
            ? 'Triangle perimeter = 6 + 3√2 ≈ 6 + 3(1.414) ≈ 10.24 > 9 (9 is the naive error of counting each diagonal as 1).'
            : `Bracket the oval: Area ≥ ${irregularData.full} full squares, and Area ≤ ${irregularData.full} + ${irregularData.partial} = ${irregularData.upper} squares (estimate ≈ ${irregularData.estimate} sq units; ${irregularData.empty} empty).`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'tiling'} onClick={() => setMode('tiling')}>
          Squares vs Circles
        </Pill>
        <Pill active={mode === 'slant'} onClick={() => setMode('slant')}>
          Straight vs Diagonal Steps
        </Pill>
        <Pill active={mode === 'irregular'} onClick={() => setMode('irregular')}>
          Full &amp; Partial Cells
        </Pill>
      </div>

      <Scene>
        {mode === 'tiling' && (
          <div className="grid gap-6 md:grid-cols-2 md:gap-0 md:divide-x md:divide-slate-200">
            {/* Squares: Zero gaps */}
            <div className="py-1 text-center md:pr-4">
              <div className="mb-2 text-xs font-bold text-emerald-800">Squares Tile Seamlessly (0% Gaps)</div>
              <svg viewBox="0 0 220 166" className="mx-auto h-auto w-full max-w-[220px]">
                {Array.from({ length: 3 }, (_, r) =>
                  Array.from({ length: 4 }, (_, c) => (
                    <rect
                      key={`${r}-${c}`}
                      x={10 + c * 50}
                      y={8 + r * 50}
                      width="50"
                      height="50"
                      fill="#10b981"
                      fillOpacity="0.32"
                      stroke="#059669"
                      strokeWidth="1.2"
                    />
                  ))
                )}
              </svg>
              <div className="mt-1 font-mono text-xs font-semibold text-emerald-900">12 sq units covered completely</div>
            </div>

            {/* Circles: Exposed gaps */}
            <div className="py-1 text-center md:pl-4">
              <div className="mb-2 text-xs font-bold text-rose-800">Circles Leave Gaps (21.5% Unmeasured)</div>
              <svg viewBox="0 0 220 166" className="mx-auto h-auto w-full max-w-[220px]">
                <rect x="10" y="8" width="200" height="150" fill="#fda4af" fillOpacity="0.35" stroke="#e11d48" strokeWidth="1.5" />
                {Array.from({ length: 3 }, (_, r) =>
                  Array.from({ length: 4 }, (_, c) => (
                    <circle
                      key={`${r}-${c}`}
                      cx={35 + c * 50}
                      cy={33 + r * 50}
                      r="25"
                      fill="#ffffff"
                      stroke="#0284c7"
                      strokeWidth="1.2"
                    />
                  ))
                )}
              </svg>
              <div className="mt-1 font-mono text-xs font-semibold text-rose-800">Pink corners cannot be measured!</div>
            </div>
          </div>
        )}

        {mode === 'slant' && (
          <div className="grid gap-4 md:grid-cols-[1.2fr_1fr] md:items-center">
            <svg viewBox="0 0 260 200" className="mx-auto h-auto w-full max-w-[260px] select-none">
              {/* Unit Grid */}
              {Array.from({ length: 5 }, (_, i) => (
                <g key={i}>
                  <line x1={30 + i * 50} y1="20" x2={30 + i * 50} y2="170" stroke="#e2e8f0" strokeWidth="1" />
                  {i < 4 && <line x1="30" y1={20 + i * 50} x2="230" y2={20 + i * 50} stroke="#e2e8f0" strokeWidth="1" />}
                </g>
              ))}
              {/* 6 straight units (3 right on bottom, 3 up on left) + 3 diagonal units */}
              <line x1="30" y1="20" x2="30" y2="170" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="30" y1="170" x2="180" y2="170" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="30" y1="20" x2="180" y2="170" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />

              <text x="16" y="96" textAnchor="middle" className="fill-rose-700 font-mono text-xs font-bold">3s</text>
              <text x="105" y="190" textAnchor="middle" className="fill-rose-700 font-mono text-xs font-bold">3s</text>
              <text x="122" y="88" textAnchor="middle" className="fill-sky-700 font-mono text-xs font-bold">3d</text>
            </svg>

            <div className="space-y-2.5 text-xs">
              <div className="space-y-1 py-1">
                <div className="font-semibold text-rose-700">Straight edge (s) = 1.000 unit</div>
                <div className="font-semibold text-sky-700">Diagonal step (d) = √2 ≈ 1.414 units</div>
              </div>
              <div className="border-t border-slate-100 pt-2.5 font-mono font-bold text-slate-900">
                <div>6 + 3√2 ≈ 6 + 3(1.414) ≈ 10.24 &gt; 9</div>
                <div className="mt-1 font-sans text-[11px] font-medium text-slate-500">
                  9 is the naive error of counting each diagonal step as 1.
                </div>
              </div>
            </div>
          </div>
        )}

        {mode === 'irregular' && (
          <div className="grid gap-4 md:grid-cols-[260px_1fr] md:items-center">
            <svg viewBox="0 0 240 200" className="mx-auto h-auto w-full max-w-[240px] select-none">
              {irregularData.cells.map(({ r, c, x, y, kind }) => (
                <rect
                  key={`${r}-${c}`}
                  x={x}
                  y={y}
                  width={IRR_GRID.size}
                  height={IRR_GRID.size}
                  fill={
                    kind === 'full'
                      ? '#10b981'
                      : kind === 'partial'
                        ? '#f59e0b'
                        : '#ffffff'
                  }
                  fillOpacity={kind === 'full' ? 0.35 : kind === 'partial' ? 0.3 : 1}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
              ))}
              <ellipse
                cx={IRR_ELLIPSE.cx}
                cy={IRR_ELLIPSE.cy}
                rx={IRR_ELLIPSE.rx}
                ry={IRR_ELLIPSE.ry}
                fill="none"
                stroke="#0f172a"
                strokeWidth="2.5"
              />
            </svg>

            <div className="space-y-2 text-xs">
              <div className="py-1 font-semibold text-emerald-800">
                Full inner squares: {irregularData.full} ({irregularData.full} sq units guaranteed)
              </div>
              <div className="py-1 font-semibold text-amber-800">
                Boundary partial squares: {irregularData.partial} (½ × {irregularData.partial} = {irregularData.partial / 2} sq units)
              </div>
              <div className="border-t border-slate-100 pt-2 font-mono font-bold text-slate-900">
                Bounds: {irregularData.full} ≤ True Area ≤ {irregularData.upper} (Est: ~{irregularData.estimate} sq units · {irregularData.empty} empty)
              </div>
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
