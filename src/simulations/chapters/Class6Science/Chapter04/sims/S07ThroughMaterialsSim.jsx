import { useState } from 'react';
import { clamp } from './magnetPhysics';
import { useSpringAngle, useTick } from './labHooks';
import { BarMagnetSVG, CompassSVG, LabShell, Pill, Scene, SliderRow } from './LabUI';

const MATERIALS = [
  { id: 'paper', name: 'Paper', fill: '#f8fafc', stroke: '#cbd5e1', minThick: 1, maxThick: 14, defaultThick: 2 },
  { id: 'cloth', name: 'Cloth', fill: '#fee2e2', stroke: '#fca5a5', minThick: 1, maxThick: 14, defaultThick: 2 },
  { id: 'plastic', name: 'Thin plastic', fill: '#e0f2fe', stroke: '#7dd3fc', minThick: 1, maxThick: 14, defaultThick: 2 },
  { id: 'cardboard', name: 'Cardboard', fill: '#e7c697', stroke: '#b48a54', minThick: 2, maxThick: 20, defaultThick: 4 },
  { id: 'wood', name: 'Wood', fill: '#d4a373', stroke: '#9c6644', minThick: 2, maxThick: 22, defaultThick: 5 },
];

const PIN_OFFSETS = [-44, -26, -8, 10, 28, 46];

export function S07ThroughMaterialsSim() {
  const t = useTick(true);
  const [viewMode, setViewMode] = useState('pins'); // 'pins' | 'compass'
  const [matId, setMatId] = useState('paper');
  const [thicknessMm, setThicknessMm] = useState(2);
  const [lifted, setLifted] = useState(false);
  const [tested, setTested] = useState({});

  const material = MATERIALS.find((m) => m.id === matId) || MATERIALS[0];
  const pinsHeldCount = lifted ? (thicknessMm <= 5 ? 6 : thicknessMm <= 10 ? 4 : thicknessMm <= 15 ? 2 : 0) : 0;

  const barrierHeightPx = clamp(thicknessMm * 2.2, 4, 42);
  const sheetCenterY = 144;
  const sheetTopY = sheetCenterY - barrierHeightPx / 2;
  const sheetBottomY = sheetCenterY + barrierHeightPx / 2;
  const magnetY = lifted ? sheetTopY - 22 : 52;

  const compassTargetDeg = viewMode === 'compass' ? (thicknessMm > 16 ? 26 : 52) : 0;
  const compassNeedleDeg = useSpringAngle(compassTargetDeg, 0.08, 0.85);

  function chooseMaterial(id) {
    const m = MATERIALS.find((x) => x.id === id) || MATERIALS[0];
    setMatId(id);
    setThicknessMm(m.defaultThick);
    setLifted(false);
    if (viewMode === 'compass') {
      setTested((prev) => ({ ...prev, [id]: true }));
    }
  }

  function handleLiftPins() {
    setLifted(true);
    setTested((prev) => ({ ...prev, [matId]: true }));
  }

  const testedCount = Object.keys(tested).length;
  const completed = testedCount >= 3;

  const noteText =
    viewMode === 'compass'
      ? `Compass needle still deflects through ${material.name.toLowerCase()} (${testedCount}/3 materials tested).`
      : lifted
        ? pinsHeldCount > 0
          ? `Magnet attracts ${pinsHeldCount}/6 pins right through ${material.name.toLowerCase()} without touching! (${testedCount}/3 tested)`
          : `Thick ${material.name.toLowerCase()} increases distance and weakens the pull (${testedCount}/3 tested).`
        : `Click "Try to Lift Pins" to test ${material.name.toLowerCase()} (${testedCount}/3 tested).`;

  return (
    <LabShell question="Can a magnet act through paper, wood or cloth?" note={noteText} completed={completed}>
      <div className="flex flex-wrap justify-center gap-1.5">
        {MATERIALS.map((m) => (
          <Pill key={m.id} active={matId === m.id} onClick={() => chooseMaterial(m.id)}>
            {m.name} {tested[m.id] ? '✓' : ''}
          </Pill>
        ))}
      </div>

      <Scene>
        {viewMode === 'pins' ? (
          <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
            <rect x="0" y="226" width="640" height="39" fill="#e5caa4" />
            <path d="M 225 212 L 238 232 H 402 L 415 212 Z" fill="#f1f5f9" stroke="#64748b" strokeWidth="2" />

            <rect x="135" y={sheetTopY - 4} width="16" height={barrierHeightPx + 8} rx="3" fill="#64748b" />
            <rect x="489" y={sheetTopY - 4} width="16" height={barrierHeightPx + 8} rx="3" fill="#64748b" />
            <rect
              x="151"
              y={sheetTopY}
              width="338"
              height={barrierHeightPx}
              rx="3"
              fill={material.fill}
              stroke={material.stroke}
              strokeWidth="2"
              opacity={material.id === 'plastic' ? 0.72 : 1}
            />
            <text x="515" y={sheetCenterY + 4} fontSize="11.5" fontWeight="700" fill="#334155">
              {material.name}
            </text>

            <g transform={`translate(320 ${magnetY})`} style={{ transition: 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <BarMagnetSVG x={0} y={0} w={138} h={34} />
            </g>

            {PIN_OFFSETS.map((dx, idx) => {
              const held = idx < pinsHeldCount;
              const px = 320 + dx;
              const py = held ? sheetBottomY + 12 + Math.sin(t * 2.4 + idx) * 0.7 : 220;
              return (
                <g
                  key={idx}
                  transform={`translate(${px} ${py}) rotate(${held ? (idx % 2 === 0 ? -10 : 10) : 82 + (idx % 3) * 8})`}
                  style={{ transition: 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                >
                  <line x1="0" y1="-10" x2="0" y2="10" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
                  <circle cx="0" cy="-10" r="2.8" fill="#dc2626" />
                </g>
              );
            })}
          </svg>
        ) : (
          <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
            <BarMagnetSVG x={150} y={136} w={122} h={34} northRight />
            <rect
              x={270 - barrierHeightPx / 4}
              y="56"
              width={Math.max(8, barrierHeightPx / 2)}
              height="160"
              rx="3"
              fill={material.fill}
              stroke={material.stroke}
              strokeWidth="2"
              opacity={material.id === 'plastic' ? 0.72 : 1}
            />
            <text x="272" y="238" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
              {material.name}
            </text>
            <CompassSVG x={430} y={136} r={66} needleDeg={compassNeedleDeg} />
          </svg>
        )}
      </Scene>

      <SliderRow
        label="Thickness"
        value={thicknessMm}
        min={material.minThick}
        max={material.maxThick}
        onChange={setThicknessMm}
        suffix=" mm"
      />

      <div className="flex flex-wrap justify-center gap-2">
        {viewMode === 'pins' && (
          <Pill active={lifted} onClick={handleLiftPins}>
            Try to Lift Pins
          </Pill>
        )}
        <Pill active={viewMode === 'compass'} onClick={() => setViewMode((v) => (v === 'pins' ? 'compass' : 'pins'))}>
          {viewMode === 'pins' ? 'Switch to Compass View' : 'Switch to Pins View'}
        </Pill>
      </div>
    </LabShell>
  );
}
