import { useRef, useState } from 'react';
import stormyShipImg from '../assets/stormy_ship.webp';
import { clamp, computeCompassBearingDeg, shortestAngleDelta } from './magnetPhysics';
import { useSpringAngle, useSpringMotion } from './labHooks';
import { BarMagnetSVG, CompassSVG, LabShell, Pill, Scene, SliderRow } from './LabUI';

const SHIP_HEADINGS = [
  { id: 'N', label: 'N', deg: 0 },
  { id: 'E', label: 'E', deg: 90 },
  { id: 'S', label: 'S', deg: 180 },
  { id: 'W', label: 'W', deg: -90 },
];

export function S04SuspendedCompassSim() {
  const svgRef = useRef(null);
  const [tab, setTab] = useState('suspend'); // 'suspend' | 'compass' | 'sailor'
  const [spinKick, setSpinKick] = useState({ id: 1, offsetDeg: 118, velocity: 6.5 });
  const [showCompassBeside, setShowCompassBeside] = useState(false);
  const suspendMotion = useSpringMotion(0, 0.042, 0.92, spinKick);
  const restNorthSouth = suspendMotion.settledAfterSwing;

  const [dialDeg, setDialDeg] = useState(-38);
  const [magnetPos, setMagnetPos] = useState({ x: 545, y: 150 });
  const [magnetNorthRight, setMagnetNorthRight] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [hasDeflected, setHasDeflected] = useState(false);

  const compassX = 285;
  const compassY = 150;
  const distToCompass = Math.hypot(magnetPos.x - compassX, magnetPos.y - compassY);
  const magnetNearby = distToCompass < 235;

  const targetBearing = computeCompassBearingDeg({
    compassX,
    compassY,
    magnetX: magnetPos.x,
    magnetY: magnetPos.y,
    magnetAngleDeg: 0,
    magnetHalfLen: 46,
    northRight: magnetNorthRight,
  });

  const compassNeedleDeg = useSpringAngle(targetBearing, 0.085, 0.86);
  const needleDeflected = hasDeflected || Math.abs(shortestAngleDelta(0, targetBearing)) > 16;

  const [shipHeading, setShipHeading] = useState('N');
  const activeHeading = SHIP_HEADINGS.find((h) => h.id === shipHeading) || SHIP_HEADINGS[0];

  function handleSpinMagnet() {
    setSpinKick((prev) => ({
      id: prev.id + 1,
      offsetDeg: prev.id % 2 === 0 ? 140 : -132,
      velocity: prev.id % 2 === 0 ? 7.5 : -7.5,
    }));
  }

  function handleCompassPointerMove(e) {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = clamp(((e.clientX - rect.left) / rect.width) * 640, 62, 578);
    const y = clamp(((e.clientY - rect.top) / rect.height) * 280, 44, 244);
    const dx = x - compassX;
    const dy = y - compassY;
    const d = Math.hypot(dx, dy);
    const minD = 122;
    if (d < minD && d > 0.1) {
      setMagnetPos({ x: compassX + (dx / d) * minD, y: compassY + (dy / d) * minD });
    } else {
      setMagnetPos({ x, y });
    }
    if (d < 220) setHasDeflected(true);
  }

  const rad = (suspendMotion.angle * Math.PI) / 180;
  const projScaleX = Math.sin(rad);
  const projDepthShift = Math.cos(rad);
  const completed = restNorthSouth && needleDeflected;

  const noteText =
    tab === 'suspend'
      ? suspendMotion.settled
        ? 'A freely suspended magnet always settles along North–South.'
        : 'Magnet swinging freely — wait for it to rest North–South.'
      : tab === 'compass'
        ? magnetNearby
          ? `A nearby ${magnetNorthRight ? 'North' : 'South'} pole deflects the compass needle.`
          : 'Drag the bar magnet near the compass to deflect the needle, or rotate the dial to align N.'
        : 'Model: Earth acts like a giant magnet, guiding compass navigation even when clouds hide the stars.';

  return (
    <LabShell question="How does a magnet help us find directions?" note={noteText} completed={completed}>
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'suspend'} onClick={() => setTab('suspend')}>
          Suspended Magnet
        </Pill>
        <Pill active={tab === 'compass'} onClick={() => setTab('compass')}>
          Compass &amp; Magnet
        </Pill>
        <Pill active={tab === 'sailor'} onClick={() => setTab('sailor')}>
          Earth &amp; Sailor
        </Pill>
      </div>

      <Scene className="rounded-xl">
        {tab === 'suspend' && (
          <svg viewBox="0 0 640 280" className="h-[260px] w-full rounded-xl bg-slate-50 sm:h-[310px]">
            {/* Left: Stand View */}
            <rect x="20" y="16" width="318" height="248" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            <rect x="46" y="226" width="120" height="14" rx="4" fill="#92400e" />
            <rect x="66" y="50" width="14" height="178" rx="3" fill="#b45309" />
            <rect x="66" y="50" width="132" height="12" rx="3" fill="#b45309" />
            <polygon points="104,236 260,236 288,208 132,208" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="176" y1="234" x2="216" y2="210" stroke="#0f766e" strokeWidth="2" strokeDasharray="4 3" opacity="0.6" />
            <line x1="184" y1="62" x2="184" y2="144" stroke="#475569" strokeWidth="2" />
            <g transform="translate(184 148)">
              <rect
                x={-54 * Math.abs(projScaleX) - 18}
                y={-12}
                width={Math.max(36, 108 * Math.abs(projScaleX) + 36)}
                height={24}
                rx="4"
                fill="#64748b"
                stroke="#1e293b"
                strokeWidth="1.5"
              />
              <circle cx={projScaleX * 42} cy={-projDepthShift * 6} r="12" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
              <text x={projScaleX * 42} y={-projDepthShift * 6 + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">N</text>
              <circle cx={-projScaleX * 42} cy={projDepthShift * 6} r="12" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.5" />
              <text x={-projScaleX * 42} y={projDepthShift * 6 + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">S</text>
              <circle cx="0" cy="0" r="4" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
            </g>

            {/* Right: Top-Down View */}
            <g transform="translate(486 140)">
              <rect x="-132" y="-124" width="264" height="248" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
              <circle r="82" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1="0" y1="-80" x2="0" y2="80" stroke="#0f766e" strokeWidth="1.5" opacity="0.5" />
              <line x1="-80" y1="0" x2="80" y2="0" stroke="#e2e8f0" strokeWidth="1.2" />
              <text y="-88" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">N</text>
              <text y="98" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2563eb">S</text>
              <text x="93" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">E</text>
              <text x="-93" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">W</text>
              <BarMagnetSVG x={0} y={0} w={114} h={28} angle={suspendMotion.angle - 90} northRight />
              <circle r="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.5" />
              {showCompassBeside && <CompassSVG x={86} y={76} r={30} needleDeg={0} showDegrees={false} />}
            </g>
          </svg>
        )}

        {tab === 'compass' && (
          <svg
            ref={svgRef}
            viewBox="0 0 640 280"
            className="h-[260px] w-full touch-none rounded-xl bg-slate-50 sm:h-[310px]"
            onPointerMove={handleCompassPointerMove}
            onPointerUp={() => setDragging(false)}
            onPointerLeave={() => setDragging(false)}
          >
            <text x={compassX} y="22" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#dc2626">
              North ↑
            </text>
            <CompassSVG x={compassX} y={compassY} r={80} needleDeg={compassNeedleDeg} dialDeg={dialDeg} />
            <BarMagnetSVG
              x={magnetPos.x}
              y={magnetPos.y}
              w={112}
              h={32}
              northRight={magnetNorthRight}
              label="Drag magnet"
              highlight={dragging}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture?.(e.pointerId);
                setDragging(true);
              }}
            />
          </svg>
        )}

        {tab === 'sailor' && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="relative overflow-hidden rounded-xl bg-slate-900">
              <img
                src={stormyShipImg}
                alt="Sailing ship in storm"
                className="h-[220px] w-full object-cover sm:h-[260px]"
                draggable={false}
              />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 rounded-xl bg-white/95 p-2 shadow">
                <span className="text-xs font-bold text-slate-900">Heading: {activeHeading.label}</span>
                <svg viewBox="-45 -45 90 90" className="h-14 w-14 shrink-0">
                  <CompassSVG x={0} y={0} r={34} needleDeg={-activeHeading.deg} dialDeg={-activeHeading.deg} showDegrees={false} />
                  <polygon points="0,-42 -4,-34 4,-34" fill="#0f766e" />
                </svg>
              </div>
            </div>

            <div className="flex items-center justify-center overflow-hidden rounded-xl">
              <svg viewBox="0 0 320 250" className="h-[220px] w-full sm:h-[260px]">
                <text x="160" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">
                  Geographic North (Model)
                </text>
                <text x="160" y="242" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">
                  Geographic South
                </text>
                <circle cx="160" cy="128" r="82" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
                <path d="M 118 88 Q 145 72 172 92 L 185 118 Q 160 138 142 155 L 122 130 Z" fill="#84cc16" opacity="0.72" />
                <path d="M 188 122 Q 214 114 222 142 L 200 176 L 178 158 Z" fill="#65a30d" opacity="0.7" />
                <g fill="none" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.65">
                  <path d="M 160 198 C 40 218, 40 38, 160 58" />
                  <path d="M 160 198 C 280 218, 280 38, 160 58" />
                </g>
                <g transform="translate(160 128) rotate(90)">
                  <BarMagnetSVG x={0} y={0} w={104} h={24} northRight customLeftLabel="S" customRightLabel="N" />
                </g>
                <CompassSVG x={274} y={84} r={24} needleDeg={-32} showDegrees={false} />
              </svg>
            </div>
          </div>
        )}
      </Scene>

      {tab === 'suspend' && (
        <div className="flex flex-wrap justify-center gap-2">
          <Pill active={false} onClick={handleSpinMagnet}>
            Spin Magnet
          </Pill>
          <Pill active={showCompassBeside} onClick={() => setShowCompassBeside((v) => !v)}>
            {showCompassBeside ? 'Hide Compass' : 'Place Compass'}
          </Pill>
        </div>
      )}

      {tab === 'compass' && (
        <div className="flex flex-col gap-2">
          <SliderRow label="Rotate dial" value={dialDeg} min={-180} max={180} onChange={setDialDeg} suffix="°" />
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill active={false} onClick={() => { setMagnetPos({ x: 122, y: 112 }); setMagnetNorthRight((v) => !v); setHasDeflected(true); }}>
              Bring {magnetNorthRight ? 'S' : 'N'} pole near
            </Pill>
            <Pill active={!magnetNearby} onClick={() => setMagnetPos({ x: 560, y: 150 })}>
              Move magnet away
            </Pill>
          </div>
        </div>
      )}

      {tab === 'sailor' && (
        <div className="flex flex-wrap justify-center gap-1.5">
          {SHIP_HEADINGS.map((h) => (
            <Pill key={h.id} active={shipHeading === h.id} onClick={() => setShipHeading(h.id)}>
              Steer {h.label}
            </Pill>
          ))}
        </div>
      )}
    </LabShell>
  );
}
