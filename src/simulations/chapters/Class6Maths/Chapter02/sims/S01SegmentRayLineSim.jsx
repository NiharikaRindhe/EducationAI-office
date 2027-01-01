import { useRef, useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../../Chapter01/sims/MathUI';
import { clamp, toSvgPoint } from './geomUtils';

const OBJECTS = [
  { id: 'segment', label: 'Segment AB' },
  { id: 'rayAB', label: 'Ray AB' },
  { id: 'rayBA', label: 'Ray BA' },
  { id: 'line', label: 'Line AB' },
];

const INITIAL_PTS = {
  w1: { x: 250, y: 84 },
  w2: { x: 430, y: 212 },
};

export function S01SegmentRayLineSim() {
  const svgRef = useRef(null);
  const [mode, setMode] = useState('shortest'); // 'shortest' | 'objects'
  const [waypoints, setWaypoints] = useState(INITIAL_PTS);
  const [dragging, setDragging] = useState(null);
  const [objType, setObjType] = useState('rayAB');
  const [zoomPct, setZoomPct] = useState(100);

  const ptA = { x: 140, y: 150 };
  const ptB = { x: 540, y: 150 };
  const directDist = 4.0; // model cm corresponding to 400 SVG units

  const pathPx =
    Math.hypot(waypoints.w1.x - ptA.x, waypoints.w1.y - ptA.y) +
    Math.hypot(waypoints.w2.x - waypoints.w1.x, waypoints.w2.y - waypoints.w1.y) +
    Math.hypot(ptB.x - waypoints.w2.x, ptB.y - waypoints.w2.y);
  const routeCm = pathPx / 100;
  const extraCm = Math.max(0, routeCm - directDist);
  const isStraight =
    extraCm < 0.005 ||
    (Math.abs(waypoints.w1.y - ptA.y) < 3 &&
      Math.abs(waypoints.w2.y - ptA.y) < 3 &&
      waypoints.w1.x >= ptA.x &&
      waypoints.w1.x <= waypoints.w2.x &&
      waypoints.w2.x <= ptB.x);

  function onPointerDown(which, e) {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(which);
  }

  function onPointerMove(e) {
    if (!dragging || mode !== 'shortest') return;
    const p = toSvgPoint(svgRef.current, e.clientX, e.clientY);
    setWaypoints((prev) => ({
      ...prev,
      [dragging]: {
        x: clamp(p.x, 70, 610),
        y: clamp(p.y, 74, 260),
      },
    }));
  }

  function handleStraighten() {
    setWaypoints({
      w1: { x: 273, y: ptA.y },
      w2: { x: 407, y: ptA.y },
    });
  }

  const scale = zoomPct / 100;
  const axScaled = 340 - 110 * scale;
  const bxScaled = 340 + 110 * scale;

  const noteText =
    mode === 'shortest'
      ? isStraight
        ? 'Route coincides with line segment AB (4.00 cm) — the unique shortest path between A and B.'
        : `Bent path measures ${routeCm.toFixed(2)} cm (+${extraCm.toFixed(2)} cm longer than direct segment AB = 4.00 cm). Drag both orange stops onto AB or click Straighten!`
      : {
          segment: 'Line Segment AB stops firmly at its two endpoints A and B, shrinking visually as you zoom out.',
          rayAB: 'Ray AB starts at A, passes through B, and shoots endlessly right — screen edges are never endpoints.',
          rayBA: 'Ray BA starts at B and shoots endlessly left — opposite in direction to Ray AB!',
          line: 'Line AB extends indefinitely beyond both A and B regardless of camera zoom.',
        }[objType];

  return (
    <LabShell
      question="Why is a line segment the shortest route between two points, and how do rays and lines differ?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'shortest'} onClick={() => setMode('shortest')}>
          Shortest Route (AB)
        </Pill>
        <Pill active={mode === 'objects'} onClick={() => setMode('objects')}>
          Segment · Ray · Line
        </Pill>
        {mode === 'shortest' ? (
          <Pill active={isStraight} onClick={handleStraighten}>
            Straighten Route
          </Pill>
        ) : (
          OBJECTS.map((o) => (
            <Pill key={o.id} active={objType === o.id} onClick={() => setObjType(o.id)}>
              {o.label}
            </Pill>
          ))
        )}
      </div>

      {mode === 'objects' && (
        <SliderControl
          label="Camera Zoom"
          value={zoomPct}
          min={15}
          max={100}
          onChange={setZoomPct}
          displayValue={`${zoomPct}%`}
        />
      )}

      <Scene>
        <svg
          ref={svgRef}
          viewBox="0 0 680 285"
          onPointerMove={onPointerMove}
          onPointerUp={() => setDragging(null)}
          onPointerCancel={() => setDragging(null)}
          className="mx-auto block h-auto max-h-[285px] w-full touch-none"
        >
          <defs>
            <marker id="ch02-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0f766e" />
            </marker>
          </defs>

          {mode === 'shortest' ? (
            <g>
              {/* Subtle grid */}
              {Array.from({ length: 13 }, (_, i) => (
                <line key={`vx-${i}`} x1={60 + i * 48} y1={24} x2={60 + i * 48} y2={260} stroke="#f1f5f9" />
              ))}
              {Array.from({ length: 6 }, (_, i) => (
                <line key={`hz-${i}`} x1={40} y1={44 + i * 42} x2={640} y2={44 + i * 42} stroke="#f1f5f9" />
              ))}

              {/* Reference Direct Segment AB */}
              <line
                x1={ptA.x}
                y1={ptA.y}
                x2={ptB.x}
                y2={ptB.y}
                stroke="#0f766e"
                strokeWidth={3}
                strokeDasharray={isStraight ? undefined : '7 5'}
              />

              {/* Bent Route */}
              <polyline
                points={`${ptA.x},${ptA.y} ${waypoints.w1.x},${waypoints.w1.y} ${waypoints.w2.x},${waypoints.w2.y} ${ptB.x},${ptB.y}`}
                fill="none"
                stroke={isStraight ? '#10b981' : '#d97706'}
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Fixed Endpoints A & B */}
              {[{ pt: ptA, lbl: 'A' }, { pt: ptB, lbl: 'B' }].map(({ pt, lbl }) => (
                <g key={lbl}>
                  <circle cx={pt.x} cy={pt.y} r={9} fill="#0f766e" stroke="#ffffff" strokeWidth={2.5} />
                  <text x={pt.x} y={pt.y + 24} textAnchor="middle" className="fill-slate-800 font-mono text-[13px] font-bold">
                    {lbl}
                  </text>
                </g>
              ))}

              {/* Draggable Waypoints */}
              {['w1', 'w2'].map((key, idx) => {
                const pt = waypoints[key];
                return (
                  <g
                    key={key}
                    onPointerDown={(e) => onPointerDown(key, e)}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <circle cx={pt.x} cy={pt.y} r={14} fill="#fef3c7" fillOpacity={0.7} />
                    <circle cx={pt.x} cy={pt.y} r={8.5} fill="#d97706" stroke="#ffffff" strokeWidth={2} />
                    <text x={pt.x} y={pt.y - 16} textAnchor="middle" className="fill-amber-800 text-[11px] font-bold">
                      Stop {idx + 1}
                    </text>
                  </g>
                );
              })}

              {/* Length Comparison Pill */}
              <g transform="translate(185, 22)">
                <rect x={0} y={0} width={310} height={36} rx={18} fill="#ffffff" stroke="#e2e8f0" />
                <text x={22} y={23} className="fill-teal-800 font-mono text-[12px] font-bold">
                  Segment AB: {directDist.toFixed(2)} cm
                </text>
                <text x={175} y={23} className={`font-mono text-[12px] font-bold ${isStraight ? 'fill-emerald-700' : 'fill-amber-700'}`}>
                  Route: {routeCm.toFixed(2)} cm
                </text>
              </g>
            </g>
          ) : (
            <g>
              <rect x={28} y={32} width={624} height={220} rx={18} fill="#ffffff" stroke="#e2e8f0" />
              <text x={48} y={60} className="fill-slate-400 text-[11px] font-bold uppercase tracking-wider">
                Viewport Window · Zoom {zoomPct}%
              </text>

              {objType === 'segment' && (
                <line x1={axScaled} y1={145} x2={bxScaled} y2={145} stroke="#0f766e" strokeWidth={4} />
              )}
              {objType === 'rayAB' && (
                <line
                  x1={axScaled}
                  y1={145}
                  x2={644}
                  y2={145}
                  stroke="#0f766e"
                  strokeWidth={4}
                  markerEnd="url(#ch02-arrow)"
                />
              )}
              {objType === 'rayBA' && (
                <line
                  x1={bxScaled}
                  y1={145}
                  x2={36}
                  y2={145}
                  stroke="#0f766e"
                  strokeWidth={4}
                  markerEnd="url(#ch02-arrow)"
                />
              )}
              {objType === 'line' && (
                <line
                  x1={36}
                  y1={145}
                  x2={644}
                  y2={145}
                  stroke="#0f766e"
                  strokeWidth={4}
                  markerStart="url(#ch02-arrow)"
                  markerEnd="url(#ch02-arrow)"
                />
              )}

              {/* Distance Brace between A and B */}
              <line x1={axScaled} y1={182} x2={bxScaled} y2={182} stroke="#94a3b8" strokeDasharray="3 3" />
              <text x={340} y={200} textAnchor="middle" className="fill-slate-500 font-mono text-[11px] font-bold">
                |AB| = 2.20 cm (constant model distance)
              </text>

              {/* Points A & B: true endpoint = solid amber, interior pass-through = hollow white */}
              {(() => {
                const aIsEndpoint = objType === 'segment' || objType === 'rayAB';
                const bIsEndpoint = objType === 'segment' || objType === 'rayBA';
                const ptR = Math.max(4.5, 7 * scale);
                return (
                  <>
                    <circle
                      cx={axScaled}
                      cy={145}
                      r={ptR}
                      fill={aIsEndpoint ? '#d97706' : '#ffffff'}
                      stroke={aIsEndpoint ? '#ffffff' : '#0f766e'}
                      strokeWidth={aIsEndpoint ? 1.8 : 2.5}
                    />
                    <text x={axScaled} y={128} textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
                      A
                    </text>
                    <circle
                      cx={bxScaled}
                      cy={145}
                      r={ptR}
                      fill={bIsEndpoint ? '#d97706' : '#ffffff'}
                      stroke={bIsEndpoint ? '#ffffff' : '#0f766e'}
                      strokeWidth={bIsEndpoint ? 1.8 : 2.5}
                    />
                    <text x={bxScaled} y={128} textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
                      B
                    </text>
                  </>
                );
              })()}
            </g>
          )}
        </svg>
      </Scene>
    </LabShell>
  );
}
