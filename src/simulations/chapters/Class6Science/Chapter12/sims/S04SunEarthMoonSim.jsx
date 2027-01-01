import { useId, useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SliderRow } from '../../Chapter09/sims/LabUI';

const MISSIONS = [
  {
    id: 'ch1',
    label: 'Chandrayaan-1 (2008)',
    color: '#38bdf8',
    desc: 'ISRO’s first lunar mission (Orbiter + Moon Impact Probe). Confirmed water molecules on the Moon!',
  },
  {
    id: 'ch2',
    label: 'Chandrayaan-2 (2019)',
    color: '#a78bfa',
    desc: 'High-resolution Orbiter still mapping the Moon today; Vikram lander attempted a polar touchdown.',
  },
  {
    id: 'ch3',
    label: 'Chandrayaan-3 (2023)',
    color: '#34d399',
    desc: 'Historic soft landing near the Moon’s South Pole (Shiv Shakti Point) with the Pragyan rover!',
  },
];

const INITIAL_CRATERS = [
  { id: 'seed-1', x: 468, y: 120, r: 16 },
  { id: 'seed-2', x: 548, y: 158, r: 12 },
  { id: 'seed-3', x: 492, y: 196, r: 10 },
];

export function S04SunEarthMoonSim() {
  const uid = useId();
  const [tab, setTab] = useState('scale');
  const [showRuler, setShowRuler] = useState(true);
  const [moonDay, setMoonDay] = useState(7);
  const [missionId, setMissionId] = useState('ch3');
  const [craters, setCraters] = useState(INITIAL_CRATERS);
  const [lastImpact, setLastImpact] = useState(null);
  const [visited, setVisited] = useState({ scale: true });

  const mission = MISSIONS.find((m) => m.id === missionId) || MISSIONS[2];

  const moonAngleRad = ((moonDay / 27.3) * 360 - 90) * (Math.PI / 180);
  const moonX = 186 + Math.cos(moonAngleRad) * 92;
  const moonY = 136 + Math.sin(moonAngleRad) * 72;

  const hundredDots = useMemo(() => Array.from({ length: 100 }, (_, i) => i), []);

  function openTab(next) {
    setTab(next);
    setVisited((prev) => ({ ...prev, [next]: true }));
  }

  function dropMeteoroidAt(x, y) {
    const cx = Math.max(412, Math.min(598, x));
    const cy = Math.max(76, Math.min(220, y));
    const r = 8 + ((craters.length * 7) % 13);
    const id = `crater-${Date.now()}-${craters.length}`;
    setCraters((prev) => [...prev.slice(-14), { id, x: cx, y: cy, r }]);
    setLastImpact({ x: cx, y: cy, r, key: id });
  }

  function dropRandomMeteoroid() {
    const idx = craters.length;
    const x = 426 + ((idx * 53) % 158);
    const y = 92 + ((idx * 41) % 116);
    dropMeteoroidAt(x, y);
  }

  const completed = Boolean(visited.scale && visited.moon && craters.length > INITIAL_CRATERS.length);

  const note =
    tab === 'scale'
      ? 'At true 100:1 diameter scale (actual ~109:1), Earth is only 2.2 px wide beside a 220 px Sun — that is why we added the 40× magnifying glass inset!'
      : mission.desc;

  return (
    <LabShell
      question="How big is the Sun compared to Earth, and how did craters form on the Moon?"
      note={note}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'scale'} onClick={() => openTab('scale')}>
          Sun vs Earth (100:1 Scale)
        </Pill>
        <Pill active={tab === 'moon'} onClick={() => openTab('moon')}>
          Moon, Chandrayaan &amp; Craters
        </Pill>
        {tab === 'scale' && (
          <Pill active={showRuler} onClick={() => setShowRuler((v) => !v)}>
            {showRuler ? 'Hide 100-Earth Row' : 'Show 100-Earth Row'}
          </Pill>
        )}
      </div>

      <Scene className="border-slate-800 bg-slate-950">
        {/* TAB 1: SUN VS EARTH 100:1 SCALE */}
        {tab === 'scale' && (
          <svg viewBox="0 0 640 270" className="block h-[245px] w-full sm:h-[285px]">
            <defs>
              <radialGradient id={`${uid}-sun-disk`} cx="40%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#fef9c3" />
                <stop offset="55%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#c2410c" />
              </radialGradient>
              <radialGradient id={`${uid}-sun-glow`}>
                <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
                <stop offset="68%" stopColor="#ea580c" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`${uid}-earth-zoom`} cx="35%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="72%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#0c4a6e" />
              </radialGradient>
              <clipPath id={`${uid}-lens-clip`}>
                <circle cx="514" cy="128" r="70" />
              </clipPath>
            </defs>

            <rect width="640" height="270" fill="#030712" />

            {/* Subtle stars */}
            {[
              [28, 30], [295, 28], [380, 44], [610, 32], [322, 224], [608, 228], [412, 240],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" fill="#e2e8f0" opacity="0.7" />
            ))}

            {/* SUN: diameter = 220 px (r = 110) */}
            <circle cx="160" cy="132" r="132" fill={`url(#${uid}-sun-glow)`} />
            <circle cx="160" cy="132" r="110" fill={`url(#${uid}-sun-disk)`} />
            <text x="160" y="70" textAnchor="middle" fontSize="13" fontWeight="800" fill="#78350f">
              SUN (d = 220 px)
            </text>
            <text x="160" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">
              ~1,392,700 km diameter
            </text>

            {/* Optional 100 Earths lining the Sun's equator */}
            {showRuler && (
              <g>
                <line x1="50" y1="132" x2="270" y2="132" stroke="#0c4a6e" strokeOpacity="0.45" strokeWidth="1" />
                {hundredDots.map((i) => (
                  <circle
                    key={i}
                    cx={51.1 + i * 2.2}
                    cy={132}
                    r={0.95}
                    fill="#38bdf8"
                    stroke="#0c4a6e"
                    strokeWidth="0.2"
                  />
                ))}
                <text x="160" y="150" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f172a">
                  ← ~100 Earths fit side-by-side! →
                </text>
              </g>
            )}

            {/* TRUE 100:1 SCALE EARTH (diameter = 2.2 px -> r = 1.1 px) */}
            <g>
              <circle cx="348" cy="132" r="14" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
              <circle cx="348" cy="132" r="1.1" fill="#38bdf8" />
              <text x="348" y="108" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                True 100:1 Earth
              </text>
              <text x="348" y="162" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">
                (2.2 px wide!)
              </text>
            </g>

            {/* Magnifier leader lines */}
            <line x1="358" y1="122" x2="460" y2="74" stroke="#7dd3fc" strokeWidth="1.1" strokeDasharray="4 4" opacity="0.75" />
            <line x1="358" y1="142" x2="460" y2="182" stroke="#7dd3fc" strokeWidth="1.1" strokeDasharray="4 4" opacity="0.75" />

            {/* Magnifying Glass Zoom Inset (40× Earth) */}
            <g clipPath={`url(#${uid}-lens-clip)`}>
              <rect x="440" y="54" width="148" height="148" fill="#0b1224" />
              {/* Magnified Earth r = 44 px (40× true 1.1 px!) */}
              <circle cx="500" cy="130" r="42" fill={`url(#${uid}-earth-zoom)`} />
              <path d="M 484 106 Q 502 100 518 112 Q 524 128 510 144 Q 492 152 482 132 Z" fill="#22c55e" opacity="0.88" />
              <path d="M 520 142 Q 530 140 534 150 Q 526 156 518 150 Z" fill="#4ade80" opacity="0.8" />
              <ellipse cx="496" cy="116" rx="18" ry="5" fill="#ffffff" opacity="0.28" />
              {/* Tiny Moon ≈ 1/4 Earth diameter (r = 10.5 px) */}
              <circle cx="564" cy="112" r="10.5" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
              <circle cx="560" cy="109" r="2.2" fill="#94a3b8" />
              <circle cx="567" cy="116" r="1.8" fill="#94a3b8" />
            </g>
            <circle cx="514" cy="128" r="70" fill="none" stroke="#38bdf8" strokeWidth="3" />
            <circle cx="514" cy="128" r="73" fill="none" stroke="#bae6fd" strokeOpacity="0.4" strokeWidth="1" />
            <text x="514" y="48" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#7dd3fc">
              Magnifying Glass (40× Zoom)
            </text>
            <text x="514" y="216" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#cbd5e1">
              Earth (~12,742 km) + Moon (¼ size)
            </text>

            {/* Bottom distance banner */}
            <g transform="translate(22 234)">
              <rect width="596" height="26" rx="13" fill="#0f172a" stroke="#334155" strokeWidth="1" />
              <text x="298" y="17" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#e2e8f0">
                1 au (Sun → Earth) ≈ 150 million km  ·  Nearest star Proxima Centauri ≈ 269,000 au away!
              </text>
            </g>
          </svg>
        )}

        {/* TAB 2: MOON ORBIT, CHANDRAYAAN & CRATER BUILDER */}
        {tab === 'moon' && (
          <svg
            viewBox="0 0 640 270"
            className="block h-[245px] w-full sm:h-[285px]"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const sx = ((e.clientX - rect.left) / rect.width) * 640;
              const sy = ((e.clientY - rect.top) / rect.height) * 270;
              if (sx >= 398 && sx <= 618 && sy >= 58 && sy <= 238) {
                dropMeteoroidAt(sx, sy);
              }
            }}
          >
            <defs>
              <radialGradient id={`${uid}-moon-regolith`} cx="45%" cy="35%" r="75%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="60%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </radialGradient>
              <clipPath id={`${uid}-regolith-clip`}>
                <rect x="398" y="58" width="218" height="176" rx="16" />
              </clipPath>
            </defs>

            <rect width="640" height="270" fill="#030712" />

            {/* Left panel: Earth-Moon orbit */}
            <text x="186" y="24" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#e2e8f0">
              Earth–Moon System (~384,000 km)
            </text>
            <text x="186" y="39" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#94a3b8">
              Orbit ≈ 27.3 days (phase cycle ≈ 29.5 days)
            </text>

            {/* Moon orbital ellipse */}
            <ellipse
              cx="186"
              cy="136"
              rx="92"
              ry="72"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />

            {/* Earth */}
            <g transform="translate(186 136)">
              <circle r="28" fill="#0284c7" />
              <path d="M -12 -14 Q 2 -20 12 -6 Q 10 12 -8 10 Z" fill="#22c55e" opacity="0.85" />
              <text y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                Earth
              </text>
            </g>

            {/* Distance line Earth -> Moon */}
            <line x1="186" y1="136" x2={moonX} y2={moonY} stroke="#fde047" strokeOpacity="0.45" strokeDasharray="3 3" />

            {/* Moon (1/4 Earth diameter = r 7 px) */}
            <g transform={`translate(${moonX} ${moonY})`}>
              <circle r="7.5" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="1" />
              <circle cx="-2" cy="-2" r="1.8" fill="#64748b" />
              <text y="-13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#e2e8f0">
                Moon (¼ Earth)
              </text>
              {/* Chandrayaan South Pole marker */}
              <circle cx="0" cy="7.5" r="2.6" fill={mission.color} stroke="#0f172a" strokeWidth="0.6" />
            </g>

            {/* Chandrayaan info pill inside SVG bottom-left */}
            <g transform="translate(18 228)">
              <rect width="340" height="28" rx="14" fill="#0f172a" stroke={mission.color} strokeWidth="1.2" />
              <circle cx="16" cy="14" r="4.5" fill={mission.color} />
              <text x="28" y="18" fontSize="10.5" fontWeight="700" fill="#f1f5f9">
                {mission.label} · {mission.id === 'ch3' ? 'South Pole Soft Landing!' : mission.id === 'ch1' ? 'Water Detected!' : 'Active Orbiter!'}
              </text>
            </g>

            {/* Divider */}
            <line x1="376" y1="22" x2="376" y2="254" stroke="#334155" strokeDasharray="4 4" />

            {/* Right panel: Clickable lunar surface crater builder */}
            <text x="507" y="24" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#e2e8f0">
              Crater Builder (Click Surface!)
            </text>
            <text x="507" y="39" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#94a3b8">
              Meteoroids strike with no air to slow them
            </text>

            <g clipPath={`url(#${uid}-regolith-clip)`} style={{ cursor: 'crosshair' }}>
              <rect x="398" y="58" width="218" height="176" rx="16" fill={`url(#${uid}-moon-regolith)`} />

              {/* Existing & newly stamped craters */}
              {craters.map((c) => (
                <g key={c.id} transform={`translate(${c.x} ${c.y})`}>
                  {/* Subtle ejecta rays */}
                  <g stroke="#f8fafc" strokeOpacity="0.35" strokeWidth="1">
                    <line x1={-c.r * 1.4} y1={-c.r * 0.4} x2={-c.r * 1.05} y2={-c.r * 0.25} />
                    <line x1={c.r * 1.05} y1={c.r * 0.3} x2={c.r * 1.5} y2={c.r * 0.5} />
                    <line x1={0} y1={c.r * 1.05} x2={0} y2={c.r * 1.45} />
                  </g>
                  {/* Raised rim highlight */}
                  <circle r={c.r + 1.6} fill="none" stroke="#f1f5f9" strokeWidth="1.6" opacity="0.65" />
                  {/* Dark inner shadow */}
                  <circle r={c.r} fill="#475569" />
                  <circle cx={c.r * 0.2} cy={c.r * 0.18} r={c.r * 0.78} fill="#64748b" />
                </g>
              ))}

              {/* Most recent impact flash ring */}
              {lastImpact && (
                <g transform={`translate(${lastImpact.x} ${lastImpact.y})`}>
                  <circle r={lastImpact.r + 10} fill="none" stroke="#fde047" strokeWidth="2" strokeDasharray="4 3" opacity="0.85" />
                </g>
              )}
            </g>
            <rect x="398" y="58" width="218" height="176" rx="16" fill="none" stroke="#64748b" strokeWidth="1.5" />

            <text x="507" y="252" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
              {craters.length} craters stamped on lunar regolith
            </text>
          </svg>
        )}
      </Scene>

      {tab === 'moon' && (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap justify-center gap-1.5">
            {MISSIONS.map((m) => (
              <Pill key={m.id} active={missionId === m.id} onClick={() => setMissionId(m.id)}>
                {m.label}
              </Pill>
            ))}
          </div>
          <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto]">
            <SliderRow
              label="Moon Orbit"
              value={moonDay}
              min={0}
              max={27}
              onChange={setMoonDay}
              displayValue={`Day ${moonDay} / 27`}
            />
            <Pill active onClick={dropRandomMeteoroid}>
              Drop Meteoroid
            </Pill>
            <Pill active={false} onClick={() => { setCraters(INITIAL_CRATERS); setLastImpact(null); }}>
              Clear
            </Pill>
          </div>
        </div>
      )}
    </LabShell>
  );
}
