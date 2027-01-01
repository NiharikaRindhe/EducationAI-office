import { useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';

const AREA_32_PAIRS = [
  { w: 32, h: 1 },
  { w: 16, h: 2 },
  { w: 8, h: 4 },
];

const WIRE_POLYS = [
  { sides: 3, name: 'Equilateral Triangle', sideLen: 12 },
  { sides: 4, name: 'Square', sideLen: 9 },
  { sides: 6, name: 'Regular Hexagon', sideLen: 6 },
];

export default function S01PerimeterAreaLabSim() {
  const [mode, setMode] = useState('lockP'); // 'lockP' | 'lockA' | 'poly'
  const [rectW, setRectW] = useState(6);
  const [areaIdx, setAreaIdx] = useState(1);
  const [polySides, setPolySides] = useState(4);

  const lockedP = 36;
  const semiP = lockedP / 2; // 18
  const rectH = semiP - rectW;
  const lockPArea = rectW * rectH;

  const lockAPair = AREA_32_PAIRS[areaIdx];
  const lockAPerimeter = 2 * (lockAPair.w + lockAPair.h);

  const activePoly = WIRE_POLYS.find((p) => p.sides === polySides) || WIRE_POLYS[1];
  const polyScale = 11; // uniform px/cm so all 36 cm wire polygons share identical perimeter scale
  const polyCircumR = (activePoly.sideLen * polyScale) / (2 * Math.sin(Math.PI / activePoly.sides));
  const polyOffset = activePoly.sides === 4 ? -Math.PI / 4 : -Math.PI / 2;
  const polyPoints = Array.from({ length: activePoly.sides }, (_, i) => {
    const angle = (i / activePoly.sides) * Math.PI * 2 + polyOffset;
    return `${140 + polyCircumR * Math.cos(angle)},${102 + polyCircumR * Math.sin(angle)}`;
  }).join(' ');

  return (
    <LabShell
      question="Can two figures share the exact same Perimeter with very different Areas — or the same Area with different Perimeters?"
      note={
        mode === 'lockP'
          ? `Perimeter is locked at ${lockedP} cm. Rectangle ${rectW} × ${rectH} has Area = ${lockPArea} sq cm (peaks at 9 × 9 = 81 sq cm).`
          : mode === 'lockA'
            ? `Area is locked at 32 sq cm. ${lockAPair.w} × ${lockAPair.h} has Perimeter = ${lockAPerimeter} cm (thinnest strip gives largest perimeter).`
            : `36 cm wire bent into a regular ${activePoly.name.toLowerCase()} gives ${activePoly.sides} equal sides of ${activePoly.sideLen} cm.`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'lockP'} onClick={() => setMode('lockP')}>
            Lock Perimeter (36)
          </Pill>
          <Pill active={mode === 'lockA'} onClick={() => setMode('lockA')}>
            Lock Area (32)
          </Pill>
          <Pill active={mode === 'poly'} onClick={() => setMode('poly')}>
            36 cm Wire Polygons
          </Pill>
        </div>

        {mode === 'lockA' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {AREA_32_PAIRS.map((pair, idx) => (
              <Pill key={pair.w} active={areaIdx === idx} onClick={() => setAreaIdx(idx)}>
                {pair.w} × {pair.h}
              </Pill>
            ))}
          </div>
        )}

        {mode === 'poly' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {WIRE_POLYS.map((p) => (
              <Pill key={p.sides} active={polySides === p.sides} onClick={() => setPolySides(p.sides)}>
                {p.sides} Sides
              </Pill>
            ))}
          </div>
        )}
      </div>

      {mode === 'lockP' && (
        <div className="py-1">
          <SliderControl
            label="Width (cm)"
            value={rectW}
            min={1}
            max={17}
            displayValue={`${rectW} × ${rectH}`}
            onChange={setRectW}
          />
        </div>
      )}

      <Scene>
        {mode === 'lockP' && (
          <div className="grid gap-4 md:grid-cols-[1.3fr_1fr] md:items-center">
            <svg viewBox="0 0 380 228" className="mx-auto h-auto w-full max-w-[360px] select-none">
              <rect
                x={190 - (rectW * 10) / 2}
                y={102 - (rectH * 10) / 2}
                width={rectW * 10}
                height={rectH * 10}
                fill="#14b8a6"
                fillOpacity="0.22"
                stroke="#d97706"
                strokeWidth="3.5"
                rx="3"
                style={{ transition: 'all 180ms ease' }}
              />
              <text x="190" y="214" textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold">
                {rectW} cm × {rectH} cm
              </text>
            </svg>

            <div className="grid grid-cols-2 gap-3 text-center text-xs">
              <div className="py-2">
                <div className="text-[11px] font-semibold text-amber-700">Perimeter (Locked)</div>
                <div className="font-mono text-xl font-bold text-amber-900">{lockedP} cm</div>
              </div>
              <div className="py-2">
                <div className="text-[11px] font-semibold text-teal-700">Area (Varies!)</div>
                <div className="font-mono text-xl font-bold text-teal-900">{lockPArea} sq cm</div>
              </div>
            </div>
          </div>
        )}

        {mode === 'lockA' && (
          <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-center">
            <svg viewBox="0 0 420 150" className="mx-auto h-auto w-full select-none">
              <g transform={`translate(${210 - (lockAPair.w * 11) / 2}, ${64 - (lockAPair.h * 11) / 2})`}>
                {Array.from({ length: lockAPair.h }, (_, r) =>
                  Array.from({ length: lockAPair.w }, (_, c) => (
                    <rect
                      key={`${r}-${c}`}
                      x={c * 11}
                      y={r * 11}
                      width="10"
                      height="10"
                      fill="#14b8a6"
                      fillOpacity="0.28"
                      stroke="#0d9488"
                      strokeWidth="0.6"
                    />
                  ))
                )}
                <rect
                  x="0"
                  y="0"
                  width={lockAPair.w * 11}
                  height={lockAPair.h * 11}
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="3"
                />
              </g>
              <text x="210" y="132" textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold">
                {lockAPair.w} cm × {lockAPair.h} cm
              </text>
            </svg>

            <div className="grid grid-cols-2 gap-3 text-center text-xs">
              <div className="py-2">
                <div className="text-[11px] font-semibold text-teal-700">Area (Locked)</div>
                <div className="font-mono text-xl font-bold text-teal-900">32 sq cm</div>
              </div>
              <div className="py-2">
                <div className="text-[11px] font-semibold text-amber-700">Perimeter (Varies!)</div>
                <div className="font-mono text-xl font-bold text-amber-900">{lockAPerimeter} cm</div>
              </div>
            </div>
          </div>
        )}

        {mode === 'poly' && (
          <div className="grid gap-4 md:grid-cols-[280px_1fr] md:items-center">
            <svg viewBox="0 0 280 226" className="mx-auto h-auto w-full max-w-[260px] select-none">
              <polygon
                points={polyPoints}
                fill="#0ea5e9"
                fillOpacity="0.16"
                stroke="#d97706"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <text x="140" y="204" textAnchor="middle" className="fill-slate-800 font-mono text-sm font-bold">
                Side = {activePoly.sideLen} cm
              </text>
            </svg>

            <div className="grid grid-cols-2 gap-3 text-center text-xs">
              <div className="py-2">
                <div className="text-[11px] font-semibold text-slate-500">Wire Length (P)</div>
                <div className="font-mono text-xl font-bold text-slate-900">36 cm</div>
              </div>
              <div className="py-2">
                <div className="text-[11px] font-semibold text-sky-700">Side = 36 ÷ {activePoly.sides}</div>
                <div className="font-mono text-xl font-bold text-sky-900">{activePoly.sideLen} cm</div>
              </div>
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
