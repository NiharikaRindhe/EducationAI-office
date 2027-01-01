import { useRef, useState } from 'react';
import lodestoneImg from '../assets/lodestone.webp';
import { clamp } from './magnetPhysics';
import { BarMagnetSVG, LabShell, Pill, Scene } from './LabUI';

const TEST_OBJECTS = [
  { id: 'nail', name: 'Iron nail', magnetic: true, x: 135, y: 120, note: 'Iron nail is attracted — iron is magnetic.' },
  { id: 'pin', name: 'Steel pin', magnetic: true, x: 258, y: 120, note: 'Steel pin is attracted — steel contains iron.' },
  { id: 'paper', name: 'Paper', magnetic: false, x: 382, y: 120, note: 'Paper is not attracted — non-magnetic.' },
  { id: 'wood', name: 'Wood', magnetic: false, x: 505, y: 120, note: 'Wood is not attracted — non-magnetic.' },
  { id: 'plastic', name: 'Plastic', magnetic: false, x: 135, y: 208, note: 'Plastic is not attracted — non-magnetic.' },
  { id: 'rubber', name: 'Rubber', magnetic: false, x: 258, y: 208, note: 'Rubber is not attracted — non-magnetic.' },
  { id: 'aluminium', name: 'Aluminium', magnetic: false, x: 382, y: 208, note: 'Aluminium is a metal, yet NOT attracted by a magnet.' },
  { id: 'cloth', name: 'Cloth', magnetic: false, x: 505, y: 208, note: 'Cloth is not attracted — non-magnetic.' },
];

function ObjectArt({ id }) {
  if (id === 'nail') {
    return (
      <g>
        <rect x="-24" y="-3" width="42" height="6" rx="2" fill="#64748b" stroke="#334155" strokeWidth="1.2" />
        <rect x="-27" y="-8" width="5" height="16" rx="2" fill="#475569" stroke="#1e293b" strokeWidth="1" />
        <polygon points="18,-3 29,0 18,3" fill="#475569" />
      </g>
    );
  }
  if (id === 'pin') {
    return (
      <g>
        <path
          d="M -18 -6 H 14 A 6 6 0 0 1 14 6 H -14 A 4 4 0 0 1 -14 -2 H 10"
          fill="none"
          stroke="#475569"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="-20" cy="-6" r="4" fill="#dc2626" />
      </g>
    );
  }
  if (id === 'paper') {
    return (
      <g>
        <rect x="-22" y="-15" width="44" height="30" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="-14" y1="-6" x2="14" y2="-6" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="-14" y1="1" x2="14" y2="1" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="-14" y1="8" x2="8" y2="8" stroke="#cbd5e1" strokeWidth="2" />
      </g>
    );
  }
  if (id === 'wood') {
    return (
      <g>
        <rect x="-24" y="-13" width="48" height="26" rx="4" fill="#c89b6d" stroke="#7c5228" strokeWidth="1.5" />
        <path d="M -16 -5 Q 0 -9 16 -4 M -18 5 Q 2 8 18 3" fill="none" stroke="#9c6b3b" strokeWidth="1.3" />
      </g>
    );
  }
  if (id === 'plastic') {
    return (
      <g>
        <rect x="-28" y="-9" width="56" height="18" rx="3" fill="#86efac" stroke="#16a34a" strokeWidth="1.5" />
        {[-20, -10, 0, 10, 20].map((tx) => (
          <line key={tx} x1={tx} y1="-9" x2={tx} y2="-3" stroke="#15803d" strokeWidth="1.3" />
        ))}
      </g>
    );
  }
  if (id === 'rubber') {
    return (
      <g>
        <rect x="-21" y="-11" width="23" height="22" rx="3" fill="#fda4af" stroke="#be123c" strokeWidth="1.4" />
        <rect x="2" y="-11" width="19" height="22" rx="3" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.4" />
      </g>
    );
  }
  if (id === 'aluminium') {
    return (
      <g>
        <polygon points="-22,-11 0,-15 22,-9 18,13 -4,15 -24,9" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
        <polyline points="-10,-8 -1,4 11,-5" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <rect x="-22" y="-13" width="44" height="26" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.5" />
      <line x1="-22" y1="-3" x2="22" y2="-3" stroke="#ef4444" strokeWidth="1.2" opacity="0.45" />
      <line x1="-22" y1="6" x2="22" y2="6" stroke="#ef4444" strokeWidth="1.2" opacity="0.45" />
      <line x1="-8" y1="-13" x2="-8" y2="13" stroke="#ef4444" strokeWidth="1.2" opacity="0.45" />
      <line x1="8" y1="-13" x2="8" y2="13" stroke="#ef4444" strokeWidth="1.2" opacity="0.45" />
    </g>
  );
}

export function S01MaterialsTestSim() {
  const svgRef = useRef(null);
  const [magnetType, setMagnetType] = useState('bar');
  const [magnetPos, setMagnetPos] = useState({ x: 320, y: 46 });
  const [dragging, setDragging] = useState(false);
  const [sorted, setSorted] = useState({});
  const [activeObjId, setActiveObjId] = useState(null);
  const [hint, setHint] = useState(null);

  const nearbyObj = TEST_OBJECTS.find((obj) => Math.hypot(magnetPos.x - obj.x, magnetPos.y - (obj.y - 22)) < 50);
  const currentObj = TEST_OBJECTS.find((o) => o.id === (nearbyObj?.id || activeObjId)) || null;

  function testObject(obj) {
    setActiveObjId(obj.id);
    setHint(null);
  }

  function moveMagnetToObject(obj) {
    setMagnetPos({ x: obj.x, y: obj.y - 36 });
    testObject(obj);
  }

  function handlePointerMove(e) {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = clamp(((e.clientX - rect.left) / rect.width) * 640, 56, 584);
    const y = clamp(((e.clientY - rect.top) / rect.height) * 280, 32, 240);
    setMagnetPos({ x, y });
    const hit = TEST_OBJECTS.find((obj) => Math.hypot(x - obj.x, y - (obj.y - 22)) < 46);
    if (hit) testObject(hit);
  }

  function handleSort(choice) {
    if (!currentObj) return;
    const pickedMagnetic = choice === 'magnetic';
    if (currentObj.magnetic === pickedMagnetic) {
      setSorted((prev) => ({ ...prev, [currentObj.id]: choice }));
      setHint(null);
    } else {
      setHint(
        currentObj.magnetic
          ? `${currentObj.name} jumped onto the magnet — sort it as Magnetic.`
          : `${currentObj.name} stayed still — sort it as Non-magnetic.`
      );
    }
  }

  const sortedCount = Object.keys(sorted).length;
  const completed = sortedCount >= 6;
  const noteText =
    hint ||
    (currentObj
      ? `${currentObj.note} (${sortedCount}/6 sorted)`
      : `Drag the magnet or click an object to test (${sortedCount}/6 sorted).`);

  return (
    <LabShell question="Which materials are attracted by a magnet?" note={noteText} completed={completed}>
      <div className="flex justify-center gap-1.5">
        <Pill active={magnetType === 'bar'} onClick={() => setMagnetType('bar')}>
          Bar Magnet
        </Pill>
        <Pill active={magnetType === 'lodestone'} onClick={() => setMagnetType('lodestone')}>
          Lodestone (Natural)
        </Pill>
      </div>

      <Scene>
        <svg
          ref={svgRef}
          viewBox="0 0 640 280"
          className="h-[260px] w-full touch-none bg-slate-50 sm:h-[310px]"
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
        >
          <rect x="44" y="76" width="552" height="186" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />

          {TEST_OBJECTS.map((obj) => {
            const isNear = nearbyObj?.id === obj.id;
            const isAttracted = isNear && obj.magnetic;
            const isSelected = currentObj?.id === obj.id;
            const bin = sorted[obj.id];
            const pullDx = isAttracted ? (magnetPos.x - obj.x) * 0.42 : 0;
            const pullDy = isAttracted ? -18 : 0;

            return (
              <g
                key={obj.id}
                transform={`translate(${obj.x} ${obj.y})`}
                onClick={() => moveMagnetToObject(obj)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    moveMagnetToObject(obj);
                  }
                }}
                style={{ cursor: 'pointer' }}
                aria-label={`Test ${obj.name}`}
              >
                <rect
                  x="-46"
                  y="-28"
                  width="92"
                  height="60"
                  rx="10"
                  fill={bin === 'magnetic' ? '#f0fdfa' : bin === 'nonmagnetic' ? '#f8fafc' : isSelected ? '#f0fdfa' : '#ffffff'}
                  stroke={isSelected ? '#0f766e' : bin ? '#10b981' : '#e2e8f0'}
                  strokeWidth={isSelected ? 2 : 1.3}
                />
                <g
                  transform={`translate(${pullDx} ${pullDy})`}
                  style={{ transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                >
                  <ObjectArt id={obj.id} />
                </g>
                <text y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
                  {obj.name}
                  {bin ? (bin === 'magnetic' ? ' ✓' : ' ·') : ''}
                </text>
              </g>
            );
          })}

          <g
            transform={`translate(${magnetPos.x} ${magnetPos.y})`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              setDragging(true);
            }}
            style={{ cursor: dragging ? 'grabbing' : 'grab' }}
          >
            {magnetType === 'bar' ? (
              <BarMagnetSVG x={0} y={0} w={112} h={30} highlight={dragging} />
            ) : (
              <g>
                <rect x="-44" y="-24" width="88" height="48" rx="10" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
                <image href={lodestoneImg} x="-40" y="-20" width="80" height="40" preserveAspectRatio="xMidYMid meet" />
              </g>
            )}
          </g>
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill
          active={currentObj ? sorted[currentObj.id] === 'magnetic' : false}
          onClick={() => handleSort('magnetic')}
          disabled={!currentObj}
        >
          Magnetic
        </Pill>
        <Pill
          active={currentObj ? sorted[currentObj.id] === 'nonmagnetic' : false}
          onClick={() => handleSort('nonmagnetic')}
          disabled={!currentObj}
        >
          Non-magnetic
        </Pill>
      </div>
    </LabShell>
  );
}
