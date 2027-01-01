import { useState } from 'react';
import { LabShell, Pill, PrecisionScaleSVG, Scene, SliderRow } from './LabUI';

// Exact deterministic Bezier curve points & true arc length (1 cm = 30 px -> exact 12.6 cm!)
const PX_PER_CM = 30;
const CURVE_POINTS = (() => {
  // Cubic Bezier in SVG space scaled so total arc length = 12.6 cm (378 px)
  const pts = [];
  const p0 = { x: 96, y: 122 };
  const p1 = { x: 185, y: 42 };
  const p2 = { x: 315, y: 186 };
  const p3 = { x: 432, y: 92 };
  let total = 0;
  for (let i = 0; i <= 120; i += 1) {
    const t = i / 120;
    const mt = 1 - t;
    const x = mt * mt * mt * p0.x + 3 * mt * mt * t * p1.x + 3 * mt * t * t * p2.x + t * t * t * p3.x;
    const y = mt * mt * mt * p0.y + 3 * mt * mt * t * p1.y + 3 * mt * t * t * p2.y + t * t * t * p3.y;
    if (i > 0) total += Math.hypot(x - pts[i - 1].x, y - pts[i - 1].y);
    pts.push({ x, y, dist: total });
  }
  const lenCm = Number((total / PX_PER_CM).toFixed(1));
  return { pts, totalPx: total, lenCm };
})();

const MAP_POINTS = [
  { id: 'bus', label: 'Bus stand', posM: 0, x: 74 },
  { id: 'school', label: 'School', posM: 120, x: 175 },
  { id: 'deepa', label: "Deepa's home", posM: 250, x: 295 },
  { id: 'tasneem', label: "Tasneem's home", posM: 420, x: 430 },
  { id: 'garden', label: 'Garden', posM: 560, x: 562 },
];

export function S03CurvedAndPositionSim() {
  const [tab, setTab] = useState('curve'); // 'curve' | 'map' | 'road'
  const [curveKind, setCurveKind] = useState('line'); // 'line' | 'bottle'
  const [curveStep, setCurveStep] = useState(0); // 0..100: 0..50 wraps curve, 50..100 straightens on scale
  const [refId, setRefId] = useState('bus');
  const [roadKm, setRoadKm] = useState(70);
  const [unitPicked, setUnitPicked] = useState(null);
  const [done, setDone] = useState({ curve: false, map: false, road: false });

  // Bottle girth: diameter 3.8 cm -> circumference = pi * 3.8 = 11.9 cm (357 px at 30 px/cm)
  const bottleLenCm = 11.9;
  const bottlePx = bottleLenCm * PX_PER_CM;
  const activeLenCm = curveKind === 'line' ? CURVE_POINTS.lenCm : bottleLenCm;
  const activeTotalPx = curveKind === 'line' ? CURVE_POINTS.totalPx : bottlePx;

  // Curved line thread path
  const wrapFraction = Math.min(1, curveStep / 50);
  const straightenFraction = Math.max(0, (curveStep - 50) / 50);
  const shownPointsCount = Math.max(2, Math.round(wrapFraction * CURVE_POINTS.pts.length));
  const wrappedPath = CURVE_POINTS.pts
    .slice(0, shownPointsCount)
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const refPoint = MAP_POINTS.find((m) => m.id === refId) || MAP_POINTS[0];
  const distSchool = Math.abs(120 - refPoint.posM);
  const distGarden = Math.abs(560 - refPoint.posM);

  function handleCurveAction(nextVal) {
    setCurveStep(nextVal);
    if (nextVal >= 95) setDone((p) => ({ ...p, curve: true }));
  }

  function handleSelectRef(id) {
    setRefId(id);
    setDone((p) => ({ ...p, map: true }));
  }

  function handlePickUnit(u) {
    setUnitPicked(u);
    if (u === 'km') setDone((p) => ({ ...p, road: true }));
  }

  const completed = done.curve && done.map && done.road;
  const noteText =
    tab === 'curve'
      ? straightenFraction > 0.85
        ? `Straightened thread reads exact ${activeLenCm} cm on the scale!`
        : curveKind === 'bottle'
          ? 'Wrap thread around the bottle girth (3.8 cm wide), then straighten it beside the scale.'
          : 'First lay thread along the curved line, then straighten it beside the scale.'
      : tab === 'map'
        ? `Reference: ${refPoint.label} (illustrative) → School is ${distSchool} m away, Garden is ${distGarden} m away.`
        : unitPicked === 'km'
          ? 'Correct! Long highway distances between places are measured in kilometres (km).'
          : 'Kilometre stones measure distance from Delhi (0 km). Which unit fits city distances?';

  return (
    <LabShell
      question="How can we measure a curve, describe a position, or measure a long distance?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'curve'} onClick={() => setTab('curve')}>
          Curved Line {done.curve ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'map'} onClick={() => setTab('map')}>
          Position &amp; Reference {done.map ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'road'} onClick={() => setTab('road')}>
          Long Road (km) {done.road ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {tab === 'curve' && (
          <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
            {curveKind === 'line' ? (
              <>
                <path
                  d="M 96 122 C 185 42, 315 186, 432 92"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="96" cy="122" r="4" fill="#0f766e" />
                <circle cx="432" cy="92" r="4" fill="#0f766e" />
                <text x="96" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">A</text>
                <text x="432" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">B</text>
                {curveStep > 0 && curveStep <= 55 && (
                  <path d={wrappedPath} fill="none" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" />
                )}
              </>
            ) : (
              <g transform="translate(320 96)">
                {/* Cylindrical bottle (width 114 px = 3.8 cm diameter -> girth 11.9 cm) */}
                <rect x="-24" y="-66" width="48" height="14" rx="4" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
                <rect x="-57" y="-52" width="114" height="106" rx="16" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
                <ellipse cx="0" cy="-52" rx="57" ry="9" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
                {curveStep > 0 && curveStep <= 55 && (
                  <>
                    <path
                      d="M -57 4 Q 0 18 57 4"
                      fill="none"
                      stroke="#ea580c"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeDasharray={`${wrapFraction * 125} 200`}
                    />
                    {wrapFraction > 0.5 && (
                      <path
                        d="M -57 4 Q 0 -10 57 4"
                        fill="none"
                        stroke="#ea580c"
                        strokeWidth="3"
                        strokeDasharray="5 4"
                        opacity="0.6"
                      />
                    )}
                  </>
                )}
              </g>
            )}

            <PrecisionScaleSVG zeroX={64} y={182} pxPerCm={PX_PER_CM} maxCm={15} />
            {straightenFraction > 0 && (
              <g>
                <line
                  x1={64}
                  y1={174}
                  x2={64 + activeTotalPx * straightenFraction}
                  y2={174}
                  stroke="#ea580c"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                {straightenFraction > 0.9 && (
                  <text
                    x={64 + activeTotalPx}
                    y="164"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="#c2410c"
                  >
                    {activeLenCm} cm
                  </text>
                )}
              </g>
            )}
          </svg>
        )}

        {tab === 'map' && (
          <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
            <text x="320" y="24" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
              Click a landmark to set it as the Reference Point (illustrative distances)
            </text>

            {/* Road */}
            <line x1="40" y1="184" x2="600" y2="184" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />

            {/* Distance callout arcs from active reference point to School & Garden */}
            <path
              d={`M ${refPoint.x} 130 Q ${(refPoint.x + 175) / 2} 66 175 130`}
              fill="none"
              stroke="#0284c7"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <text x={(refPoint.x + 175) / 2} y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
              School: {distSchool} m
            </text>

            <path
              d={`M ${refPoint.x} 130 Q ${(refPoint.x + 562) / 2} 36 562 130`}
              fill="none"
              stroke="#059669"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <text x={(refPoint.x + 562) / 2} y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
              Garden: {distGarden} m
            </text>

            {/* Landmarks */}
            {MAP_POINTS.map((m) => {
              const isRef = m.id === refId;
              return (
                <g
                  key={m.id}
                  transform={`translate(${m.x} 164)`}
                  onClick={() => handleSelectRef(m.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="-20"
                    y="-22"
                    width="40"
                    height="26"
                    rx="5"
                    fill={isRef ? '#0f766e' : '#ffffff'}
                    stroke={isRef ? '#115e59' : '#475569'}
                    strokeWidth="2"
                  />
                  <polygon points="-24,-22 0,-36 24,-22" fill={isRef ? '#14b8a6' : '#cbd5e1'} stroke="#475569" strokeWidth="1.5" />
                  <text y="38" textAnchor="middle" fontSize="10.5" fontWeight={isRef ? '800' : '600'} fill={isRef ? '#0f766e' : '#334155'}>
                    {m.label}
                  </text>
                  {isRef && (
                    <text y="52" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f766e">
                      (Ref 0 m)
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        )}

        {tab === 'road' && (
          <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
            <rect x="0" y="190" width="640" height="75" fill="#cbd5e1" />
            <line x1="0" y1="226" x2="640" y2="226" stroke="#ffffff" strokeWidth="4" strokeDasharray="18 14" />

            {/* Delhi Landmark Gate on Left */}
            <g transform="translate(88 190)">
              <rect x="-32" y="-82" width="64" height="82" rx="4" fill="#d97706" stroke="#78350f" strokeWidth="2" />
              <path d="M -14 0 V -42 A 14 14 0 0 1 14 -42 V 0 Z" fill="#f8fafc" stroke="#78350f" strokeWidth="1.5" />
              <text y="-92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#78350f">Delhi (0 km)</text>
            </g>

            {/* Kilometre Stone */}
            <g transform={`translate(${165 + (roadKm / 70) * 395} 188)`}>
              <path d="M -28 0 V -44 A 28 24 0 0 1 28 -44 V 0 Z" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
              <rect x="-28" y="-32" width="56" height="32" fill="#ffffff" stroke="#ca8a04" strokeWidth="1.5" />
              <text y="-44" textAnchor="middle" fontSize="10" fontWeight="800" fill="#713f12">DELHI</text>
              <text y="-11" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">{roadKm} km</text>
            </g>
          </svg>
        )}
      </Scene>

      {tab === 'curve' && (
        <div className="flex flex-col gap-2">
          <SliderRow
            label="Thread stage"
            value={curveStep}
            min={0}
            max={100}
            onChange={handleCurveAction}
            displayValue={curveStep < 50 ? 'Wrap' : 'On scale'}
          />
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill
              active={false}
              onClick={() => {
                setCurveKind((k) => (k === 'line' ? 'bottle' : 'line'));
                setCurveStep(0);
              }}
            >
              {curveKind === 'line' ? 'Switch to Bottle Girth' : 'Switch to Curved Line'}
            </Pill>
            <Pill active={curveStep >= 45 && curveStep < 60} onClick={() => handleCurveAction(50)}>
              Lay Thread
            </Pill>
            <Pill active={curveStep >= 95} onClick={() => handleCurveAction(100)}>
              Straighten on Scale
            </Pill>
          </div>
        </div>
      )}

      {tab === 'map' && (
        <div className="flex flex-wrap justify-center gap-1.5">
          {MAP_POINTS.map((m) => (
            <Pill key={m.id} active={refId === m.id} onClick={() => handleSelectRef(m.id)}>
              {m.label}
            </Pill>
          ))}
        </div>
      )}

      {tab === 'road' && (
        <div className="flex flex-col gap-2">
          <SliderRow
            label="Bus position"
            value={roadKm}
            min={10}
            max={70}
            step={10}
            onChange={setRoadKm}
            suffix=" km"
          />
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-xs font-semibold text-slate-600">Suitable unit for city distance:</span>
            {['mm', 'cm', 'km'].map((u) => (
              <Pill key={u} active={unitPicked === u} onClick={() => handlePickUnit(u)}>
                {u}
              </Pill>
            ))}
          </div>
        </div>
      )}
    </LabShell>
  );
}
