import { useState } from 'react';
import { LabShell, Pill, Scene, SliderControl, StepperControl } from '../Chapter01/sims/MathUI';

export default function S04TriangleShearingSim() {
  const [base, setBase] = useState(6);
  const [height, setHeight] = useState(4);
  const [apexX, setApexX] = useState(4);
  const [showProof, setShowProof] = useState(true);

  const area = (base * height) / 2;
  const sideLeft = Math.hypot(apexX, height);
  const sideRight = Math.hypot(base - apexX, height);
  const perimeter = base + sideLeft + sideRight;

  // Map grid coordinates to SVG pixels cleanly even for obtuse sheared apexes
  const originX = 110;
  const baseLineY = 195;
  const scale = 22;

  const ax = originX;
  const ay = baseLineY;
  const bx = originX + base * scale;
  const by = baseLineY;
  const cx = originX + apexX * scale;
  const cy = baseLineY - height * scale;

  const boundMinX = Math.min(ax, cx);
  const boundMaxX = Math.max(bx, cx);
  const isOverhang = apexX < 0 || apexX > base;
  const hLabelY = (cy + ay) / 2;
  const overhangPts =
    apexX < 0
      ? `${cx},${cy} ${cx},${ay} ${ax},${ay}`
      : apexX > base
        ? `${cx},${cy} ${cx},${ay} ${bx},${ay}`
        : null;

  return (
    <LabShell
      question="Why does sliding a triangle's apex parallel to its base leave Area = ½ × base × height unchanged even as slant edges stretch?"
      note={
        showProof
          ? isOverhang
            ? `Obtuse sheared triangle: exterior altitude h = ${height} stays constant, so Area = (large right Δ) − (shaded exterior Δ) = ½(${base})(${height}) = ${area} sq units!`
            : `Rectangle Dissection: perpendicular line drops from apex to split enclosing rectangle (${base}×${height}=${base * height}) into left & right sub-rectangles — triangle fills half of each!`
          : `Base = ${base}, Height = ${height} → Area stays ${area} sq units even though Perimeter shifts (${perimeter.toFixed(1)}).`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <StepperControl label="Base (b)" value={base} min={4} max={10} onChange={setBase} />
          <StepperControl label="Height (h)" value={height} min={2} max={6} onChange={setHeight} />
        </div>
        <Pill active={showProof} onClick={() => setShowProof((v) => !v)}>
          {showProof ? 'Rectangle Dissection Proof' : 'Show Rectangle Proof'}
        </Pill>
      </div>

      <div className="py-1">
        <SliderControl
          label="Slide Apex"
          value={apexX}
          min={-3}
          max={base + 3}
          step={0.5}
          displayValue={`x = ${apexX}`}
          onChange={setApexX}
        />
      </div>

      <Scene>
        <svg viewBox="0 0 460 225" className="mx-auto h-auto w-full max-w-[460px] select-none">
          {/* Parallel Track */}
          <line x1="20" y1={cy} x2="440" y2={cy} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4,4" />

          {/* Enclosing / Dissection Rectangles */}
          {showProof && (
            <>
              <rect
                x={boundMinX}
                y={cy}
                width={boundMaxX - boundMinX}
                height={height * scale}
                fill="#0ea5e9"
                fillOpacity="0.08"
                stroke="#0284c7"
                strokeWidth="1.5"
                strokeDasharray="4,3"
              />
              {overhangPts && (
                <polygon
                  points={overhangPts}
                  fill="#94a3b8"
                  fillOpacity="0.28"
                  stroke="#64748b"
                  strokeWidth="1.2"
                  strokeDasharray="3,2"
                />
              )}
              {/* Perpendicular drop line from apex */}
              <line
                x1={cx}
                y1={cy}
                x2={cx}
                y2={ay}
                stroke="#dc2626"
                strokeWidth="2"
                strokeDasharray="3,3"
              />
            </>
          )}

          {/* Triangle */}
          <polygon
            points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
            fill="#f59e0b"
            fillOpacity="0.45"
            stroke="#b45309"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />

          {/* Vertices & Labels */}
          <circle cx={ax} cy={ay} r="4.5" fill="#0f172a" />
          <circle cx={bx} cy={by} r="4.5" fill="#0f172a" />
          <circle cx={cx} cy={cy} r="5.5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />

          <text x={(ax + bx) / 2} y={ay + 18} textAnchor="middle" className="fill-slate-800 font-mono text-xs font-bold">
            b = {base}
          </text>
          <g>
            <rect
              x={cx - 24}
              y={hLabelY - 9}
              width="48"
              height="18"
              rx="9"
              fill="#ffffff"
              fillOpacity="0.94"
              stroke="#fda4af"
              strokeWidth="1"
            />
            <text x={cx} y={hLabelY + 4} textAnchor="middle" className="fill-rose-700 font-mono text-[11px] font-bold">
              h = {height}
            </text>
          </g>
          <text x="390" y="26" textAnchor="end" className="fill-emerald-700 font-mono text-sm font-bold">
            Area = {area} sq units
          </text>
        </svg>
      </Scene>
    </LabShell>
  );
}
