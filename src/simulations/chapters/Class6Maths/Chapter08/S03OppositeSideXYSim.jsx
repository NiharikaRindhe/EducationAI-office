import { useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';

const RECT_W = 7; // AB = 7 cm
const RECT_H = 4; // AD = 4 cm

export default function S03OppositeSideXYSim() {
  const [xDist, setXDist] = useState(1.5);
  const [yDist, setYDist] = useState(1.5);
  const [lockEqual, setLockEqual] = useState(true);

  const effY = lockEqual ? xDist : yDist;
  const distXY = Math.hypot(RECT_W, effY - xDist);
  const isMin = Math.abs(xDist - effY) < 1e-6;
  const isMax = Math.abs(Math.abs(xDist - effY) - RECT_H) < 1e-6;
  const isABYXRect = isMin && xDist > 0;

  // SVG scale: A(90, 38), B(370, 38), D(90, 198), C(370, 198) -> 40px per cm
  const ax = 90;
  const ay = 38;
  const bx = 90 + RECT_W * 40;
  const by = 38;
  const xx = ax;
  const xyCoord = ay + xDist * 40;
  const yx = bx;
  const yyCoord = by + effY * 40;

  return (
    <LabShell
      question="Where are X (on AD) and Y (on BC) closest vs farthest inside a 7 cm × 4 cm rectangle?"
      note={
        isMin
          ? xDist === 0
            ? 'Minimum |XY| = 7.00 cm (coincident with edge AB at AX = BY = 0).'
            : `Minimum |XY| = 7.00 cm! Since AX = BY = ${xDist.toFixed(1)} cm, XY ⊥ AD and interior ABYX forms a rectangle!`
          : isMax
            ? `Maximum diagonal separation! Corner-to-corner |XY| = √(7² + 4²) = √65 ≈ 8.06 cm.`
            : `Distance |XY| = ${distXY.toFixed(2)} cm (> 7.00 cm whenever X and Y are misaligned).`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Pill active={lockEqual} onClick={() => setLockEqual((v) => !v)}>
          {lockEqual ? 'Locked AX = BY (ABYX)' : 'Lock AX = BY'}
        </Pill>

        <div className="flex flex-wrap items-center gap-1.5">
          <Pill
            active={isMin}
            onClick={() => {
              setXDist(2);
              setYDist(2);
            }}
          >
            Min (Perpendicular 7 cm)
          </Pill>
          <Pill
            active={isMax}
            onClick={() => {
              setLockEqual(false);
              setXDist(0);
              setYDist(4);
            }}
          >
            Max (Diagonal 8.06 cm)
          </Pill>
        </div>
      </div>

      <div className="grid gap-2 py-1 sm:grid-cols-2">
        <SliderControl
          label="X along AD"
          value={xDist}
          min={0}
          max={4}
          step={0.5}
          displayValue={`${xDist.toFixed(1)} cm`}
          onChange={(v) => {
            setXDist(v);
            if (lockEqual) setYDist(v);
          }}
        />
        <SliderControl
          label="Y along BC"
          value={effY}
          min={0}
          max={4}
          step={0.5}
          displayValue={`${effY.toFixed(1)} cm`}
          onChange={(v) => {
            setLockEqual(false);
            setYDist(v);
          }}
        />
      </div>

      <Scene>
        <svg viewBox="0 0 460 232" className="mx-auto h-auto w-full max-w-[460px] select-none">
          {/* Rectangle ABCD */}
          <rect x={ax} y={ay} width={RECT_W * 40} height={RECT_H * 40} fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />

          {/* Shaded interior rectangle ABYX when perpendicular & positive */}
          {isABYXRect && (
            <>
              <polygon
                points={`${ax},${ay} ${bx},${by} ${yx},${yyCoord} ${xx},${xyCoord}`}
                fill="#10b981"
                fillOpacity="0.22"
              />
              {/* Right-angle marks at X and Y */}
              <polyline
                points={`${xx},${xyCoord - 10} ${xx + 10},${xyCoord - 10} ${xx + 10},${xyCoord}`}
                fill="none"
                stroke="#059669"
                strokeWidth="1.5"
              />
              <polyline
                points={`${yx},${yyCoord - 10} ${yx - 10},${yyCoord - 10} ${yx - 10},${yyCoord}`}
                fill="none"
                stroke="#059669"
                strokeWidth="1.5"
              />
            </>
          )}

          {/* Segment XY */}
          <line
            x1={xx}
            y1={xyCoord}
            x2={yx}
            y2={yyCoord}
            stroke={isMin ? '#059669' : isMax ? '#e11d48' : '#d97706'}
            strokeWidth="3"
          />

          <circle cx={xx} cy={xyCoord} r="5.5" fill="#0d9488" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx={yx} cy={yyCoord} r="5.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />

          {/* Side length labels */}
          <text x={(ax + bx) / 2} y={ay - 12} textAnchor="middle" className="fill-slate-600 font-mono text-xs font-bold">7 cm</text>
          <text x={ax - 34} y={ay + (RECT_H * 40) / 2 + 4} textAnchor="end" className="fill-slate-600 font-mono text-xs font-bold">4 cm</text>
          <text x={bx + 34} y={by + (RECT_H * 40) / 2 + 4} textAnchor="start" className="fill-slate-600 font-mono text-xs font-bold">4 cm</text>

          {/* Corner labels positioned cleanly outside endpoints */}
          <text x={ax - 6} y={ay - 8} textAnchor="end" className="fill-slate-700 font-mono text-xs font-bold">A</text>
          <text x={bx + 6} y={by - 8} textAnchor="start" className="fill-slate-700 font-mono text-xs font-bold">B</text>
          <text x={bx + 6} y={ay + RECT_H * 40 + 15} textAnchor="start" className="fill-slate-700 font-mono text-xs font-bold">C</text>
          <text x={ax - 6} y={ay + RECT_H * 40 + 15} textAnchor="end" className="fill-slate-700 font-mono text-xs font-bold">D</text>

          {/* X / Y labels offset horizontally clear of A/D/B/C */}
          <text x={xx - 14} y={xyCoord + 4} textAnchor="end" className="fill-teal-800 font-mono text-xs font-bold">X</text>
          <text x={yx + 14} y={yyCoord + 4} textAnchor="start" className="fill-sky-800 font-mono text-xs font-bold">Y</text>

          <text x="230" y="224" textAnchor="middle" className="fill-slate-900 font-mono text-sm font-bold">
            |XY| = {distXY.toFixed(2)} cm
          </text>
        </svg>
      </Scene>
    </LabShell>
  );
}
