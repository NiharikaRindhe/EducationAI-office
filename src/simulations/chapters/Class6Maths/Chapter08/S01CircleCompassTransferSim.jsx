import { useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';

export default function S01CircleCompassTransferSim() {
  const [mode, setMode] = useState('locus'); // 'locus' | 'transfer'
  const [radiusCm, setRadiusCm] = useState(4);
  const [sweepDeg, setSweepDeg] = useState(270);
  const [transferStep, setTransferStep] = useState(1); // 1: Measure PQ, 2: Mark S, 3: Mark R

  const cx = 190;
  const cy = 115;
  const pxPerCm = 22;
  const rPx = radiusCm * pxPerCm;
  const radAngle = ((sweepDeg - 90) * Math.PI) / 180;
  const ux = Math.cos(radAngle);
  const uy = Math.sin(radAngle);
  const tipX = cx + rPx * ux;
  const tipY = cy + rPx * uy;

  // Fixed-leg drafting compass hinge geometry (L > r_max / 2 = 49.5)
  const legLen = 78;
  const midX = (cx + tipX) / 2;
  const midY = (cy + tipY) / 2;
  const halfSep = rPx / 2;
  const hingeH = Math.sqrt(Math.max(0, legLen * legLen - halfSep * halfSep));
  const nx = -uy;
  const ny = ux;
  const hingeX = midX + nx * hingeH;
  const hingeY = midY + ny * hingeH;

  // Radius label offset perpendicular on opposite side of segment from hinge
  const labelX = midX - nx * 16;
  const labelY = midY - ny * 16;

  // Polar sweep arc path from top (-90 deg) clockwise by sweepDeg
  const arcLarge = sweepDeg > 180 ? 1 : 0;
  const arcPath =
    sweepDeg >= 359
      ? ''
      : `M ${cx} ${cy - rPx} A ${rPx} ${rPx} 0 ${arcLarge} 1 ${tipX} ${tipY}`;

  // Arbitrary unmeasured segment PQ (112px) computed with exact trig
  const segLen = 112;
  const pqAngle = (-31 * Math.PI) / 180;
  const px = 40;
  const py = 145;
  const qx = px + segLen * Math.cos(pqAngle);
  const qy = py + segLen * Math.sin(pqAngle);

  const p2x = 220;
  const p2y = 160;
  const arcSStartX = p2x + segLen * Math.cos((-20 * Math.PI) / 180);
  const arcSStartY = p2y + segLen * Math.sin((-20 * Math.PI) / 180);
  const arcREndX = p2x + segLen * Math.cos((-70 * Math.PI) / 180);
  const arcREndY = p2y + segLen * Math.sin((-70 * Math.PI) / 180);

  return (
    <LabShell
      question="Why is every circle the exact locus of constant distance r from centre P — and how does a compass transfer length without numbers?"
      note={
        mode === 'locus'
          ? `Every point along the swept arc stays identically ${radiusCm.toFixed(1)} cm from P regardless of angle (${sweepDeg}°). Full 360° closes the circle.`
          : transferStep === 1
            ? 'Step 1: Open compass jaws directly to match oblique segment PQ without reading any ruler marks.'
            : transferStep === 2
              ? 'Step 2: Keep compass locked and swing an arc along ray PS → |PS| = |PQ| exactly!'
              : 'Step 3: Swing again upward to R → |PQ| = |PS| = |PR| purely geometrically!'
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'locus'} onClick={() => setMode('locus')}>
            Circle Locus (p. 189)
          </Pill>
          <Pill active={mode === 'transfer'} onClick={() => setMode('transfer')}>
            Compass Length Transfer
          </Pill>
        </div>

        {mode === 'transfer' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 1, label: '1. Measure PQ' },
              { id: 2, label: '2. Copy to S' },
              { id: 3, label: '3. Copy to R' },
            ].map((s) => (
              <Pill key={s.id} active={transferStep === s.id} onClick={() => setTransferStep(s.id)}>
                {s.label}
              </Pill>
            ))}
          </div>
        )}
      </div>

      {mode === 'locus' && (
        <div className="grid gap-2 py-1 sm:grid-cols-2">
          <SliderControl
            label="Compass Radius"
            value={radiusCm}
            min={2}
            max={4.5}
            step={0.5}
            displayValue={`${radiusCm.toFixed(1)} cm`}
            onChange={setRadiusCm}
          />
          <SliderControl
            label="Sweep Angle"
            value={sweepDeg}
            min={30}
            max={360}
            step={15}
            displayValue={`${sweepDeg}°`}
            onChange={setSweepDeg}
          />
        </div>
      )}

      <Scene>
        {mode === 'locus' ? (
          <svg viewBox="0 0 380 230" className="mx-auto h-auto w-full max-w-[380px] select-none">
            {/* Ghost comparison points: inside (r-1) and outside (r+0.8) */}
            <circle cx={cx} cy={cy} r={rPx} fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3,3" />
            {sweepDeg >= 359 ? (
              <circle cx={cx} cy={cy} r={rPx} fill="#0ea5e9" fillOpacity="0.08" stroke="#0284c7" strokeWidth="2.6" />
            ) : (
              <path d={arcPath} fill="none" stroke="#0284c7" strokeWidth="2.6" strokeLinecap="round" />
            )}

            {/* Fixed-Length Compass Legs + Hinge Visualization */}
            <line x1={cx} y1={cy} x2={tipX} y2={tipY} stroke="#d97706" strokeWidth="2.2" />
            <line x1={cx} y1={cy} x2={hingeX} y2={hingeY} stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
            <line x1={tipX} y1={tipY} x2={hingeX} y2={hingeY} stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx={hingeX} cy={hingeY} r="4.5" fill="#334155" stroke="#ffffff" strokeWidth="1.2" />

            <circle cx={cx} cy={cy} r="4.5" fill="#0f172a" />
            <text x={cx - 10} y={cy + 14} className="fill-slate-900 font-mono text-xs font-bold">P</text>
            <circle cx={tipX} cy={tipY} r="4.5" fill="#d97706" />
            <text x={labelX} y={labelY} textAnchor="middle" dominantBaseline="middle" className="fill-amber-800 font-mono text-[11px] font-bold">
              {radiusCm.toFixed(1)} cm
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 420 200" className="mx-auto h-auto w-full max-w-[420px] select-none">
            {/* Reference Arbitrary Segment PQ (no numeric ruler markings) */}
            <line x1={px} y1={py} x2={qx} y2={qy} stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
            <circle cx={px} cy={py} r="4" fill="#0f172a" />
            <circle cx={qx} cy={qy} r="4" fill="#0f172a" />
            <text x={px - 6} y={py + 18} className="fill-slate-900 font-mono text-xs font-bold">P</text>
            <text x={qx + 8} y={qy + 2} className="fill-slate-900 font-mono text-xs font-bold">Q</text>

            {/* Target Ray Corner P' with vertical/horizontal construction rays */}
            <line x1={p2x} y1={p2y} x2="380" y2={p2y} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,3" />
            <line x1={p2x} y1={p2y} x2={p2x} y2="25" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,3" />
            <polyline points={`${p2x},${p2y - 10} ${p2x + 10},${p2y - 10} ${p2x + 10},${p2y}`} fill="none" stroke="#64748b" strokeWidth="1.4" />
            <circle cx={p2x} cy={p2y} r="4" fill="#0f172a" />
            <text x={p2x - 14} y={p2y + 16} className="fill-slate-900 font-mono text-xs font-bold">P&apos;</text>

            {transferStep === 1 && (
              <>
                <line x1={px} y1={py} x2={qx} y2={qy} stroke="#d97706" strokeWidth="3.5" strokeDasharray="4,3" />
                <text x={(px + qx) / 2 - 12} y={(py + qy) / 2 - 12} textAnchor="middle" className="fill-amber-700 font-mono text-xs font-bold">
                  Locked |PQ|
                </text>
              </>
            )}

            {transferStep >= 2 && (
              <>
                <path
                  d={`M ${arcSStartX} ${arcSStartY} A ${segLen} ${segLen} 0 0 1 ${p2x + segLen} ${p2y}`}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="1.8"
                  strokeDasharray="3,3"
                />
                <line x1={p2x} y1={p2y} x2={p2x + segLen} y2={p2y} stroke="#0d9488" strokeWidth="3" />
                <circle cx={p2x + segLen} cy={p2y} r="4.5" fill="#0d9488" />
                <text x={p2x + segLen - 4} y={p2y + 16} className="fill-teal-800 font-mono text-xs font-bold">S</text>
              </>
            )}

            {transferStep === 3 && (
              <>
                <path
                  d={`M ${p2x} ${p2y - segLen} A ${segLen} ${segLen} 0 0 1 ${arcREndX} ${arcREndY}`}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="1.8"
                  strokeDasharray="3,3"
                />
                <line x1={p2x} y1={p2y} x2={p2x} y2={p2y - segLen} stroke="#0d9488" strokeWidth="3" />
                <circle cx={p2x} cy={p2y - segLen} r="4.5" fill="#0d9488" />
                <text x={p2x - 14} y={p2y - segLen + 4} className="fill-teal-800 font-mono text-xs font-bold">R</text>
              </>
            )}
          </svg>
        )}
      </Scene>
    </LabShell>
  );
}
