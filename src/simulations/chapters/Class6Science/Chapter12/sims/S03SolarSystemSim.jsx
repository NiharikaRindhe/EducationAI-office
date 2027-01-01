import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { LabShell, Pill, Scene, SliderRow } from '../../Chapter09/sims/LabUI';

const PLANETS = [
  {
    id: 'mercury',
    name: 'Mercury',
    group: 'Rocky Inner',
    rx: 44,
    r: 4.5,
    speed: 1.55,
    phase: 0.4,
    color: '#94a3b8',
    moons: '0',
    ncertMoons: '0 natural moons',
    temp: '~167 °C avg (up to 430 °C day)',
    fact: 'Smallest planet and closest to the Sun, yet NOT the hottest because it has almost no atmosphere to trap heat.',
  },
  {
    id: 'venus',
    name: 'Venus',
    group: 'Rocky Inner',
    rx: 64,
    r: 6.4,
    speed: 1.12,
    phase: 2.1,
    color: '#f59e0b',
    moons: '0',
    ncertMoons: '0 natural moons',
    temp: '~465 °C (HOTTEST planet!)',
    fact: 'Brightest planet! Hotter than Mercury because its thick CO₂ greenhouse atmosphere traps intense solar heat.',
  },
  {
    id: 'earth',
    name: 'Earth',
    group: 'Rocky Inner',
    rx: 86,
    r: 6.8,
    speed: 0.85,
    phase: 4.3,
    color: '#38bdf8',
    moons: '1',
    ncertMoons: '1 moon (NCERT)',
    temp: '~15 °C avg',
    fact: 'Known as the Blue Planet — the only known world with liquid surface water and living organisms.',
  },
  {
    id: 'mars',
    name: 'Mars',
    group: 'Rocky Inner',
    rx: 108,
    r: 5.4,
    speed: 0.62,
    phase: 5.5,
    color: '#ea580c',
    moons: '2',
    ncertMoons: '2 moons — Phobos & Deimos (NCERT)',
    temp: '~−65 °C avg',
    fact: 'Called the Red Planet because iron-rich dust (rust) covers its rocky surface.',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    group: 'Gas Giant',
    rx: 162,
    r: 14,
    speed: 0.34,
    phase: 0.9,
    color: '#d97706',
    moons: 'many (95+)',
    ncertMoons: 'Many moons (NCERT) · 95+ confirmed',
    temp: '~−110 °C cloud tops',
    fact: 'Largest planet in our Solar System! Has faint dust rings and the famous Great Red Spot storm.',
    ring: { rx: 21, ry: 6, color: '#cbd5e1', opacity: 0.25 },
  },
  {
    id: 'saturn',
    name: 'Saturn',
    group: 'Gas Giant',
    rx: 206,
    r: 11.4,
    speed: 0.24,
    phase: 3.0,
    color: '#eab308',
    moons: 'many (140+)',
    ncertMoons: 'Many moons (NCERT) · 140+ confirmed',
    temp: '~−140 °C cloud tops',
    fact: 'Famous for its wide, bright icy rings made of billions of chunks of ice and rock.',
    ring: { rx: 23, ry: 7.5, color: '#fde68a', opacity: 0.85 },
  },
  {
    id: 'uranus',
    name: 'Uranus',
    group: 'Ice Giant',
    rx: 246,
    r: 8.6,
    speed: 0.16,
    phase: 4.9,
    color: '#67e8f9',
    moons: 'many (28+)',
    ncertMoons: 'Many moons (NCERT) · 28+ confirmed',
    temp: '~−195 °C cloud tops',
    fact: 'Ice giant tilted sideways on its axis, with thin dark-icy vertical rings.',
    ring: { rx: 14, ry: 4.6, color: '#a5f3fc', opacity: 0.45, tilt: 72 },
  },
  {
    id: 'neptune',
    name: 'Neptune',
    group: 'Ice Giant',
    rx: 282,
    r: 8.2,
    speed: 0.12,
    phase: 1.8,
    color: '#3b82f6',
    moons: 'many (16+)',
    ncertMoons: 'Many moons (NCERT) · 16+ confirmed',
    temp: '~−200 °C cloud tops',
    fact: 'Farthest major planet from the Sun — deep blue ice giant with supersonic winds and faint rings.',
    ring: { rx: 13.5, ry: 4.2, color: '#93c5fd', opacity: 0.22 },
  },
];

const SUN_INFO = {
  id: 'sun',
  name: 'Sun',
  group: 'Star',
  moons: '—',
  ncertMoons: 'Hosts 8 planets + dwarf planets + asteroids + comets',
  temp: '~5,500 °C surface',
  fact: 'Our nearest star — contains over 99.8% of the Solar System’s mass and gives Earth heat and light.',
};

const PLUTO_INFO = {
  id: 'pluto',
  name: 'Pluto',
  group: 'Dwarf Planet',
  moons: '5',
  ncertMoons: '5 moons (Charon largest)',
  temp: '~−229 °C',
  fact: 'Reclassified from a major planet to a Dwarf Planet by the IAU in 2006 (it hasn’t cleared its orbital neighbourhood).',
};

const TILT = 0.54;
const CX = 320;
const CY = 180;

function makeAsteroids(count) {
  const arr = [];
  let s = 9001;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < count; i += 1) {
    arr.push({
      id: i,
      rx: 126 + rand() * 14,
      angle: rand() * Math.PI * 2,
      speed: 0.08 + rand() * 0.04,
      r: 0.8 + rand() * 1.1,
      opacity: 0.45 + rand() * 0.45,
    });
  }
  return arr;
}

function makeStars(count) {
  const arr = [];
  let s = 1337;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < count; i += 1) {
    arr.push({ id: i, x: rand() * 640, y: rand() * 360, r: 0.5 + rand() * 1.1, op: 0.25 + rand() * 0.65 });
  }
  return arr;
}

export function S03SolarSystemSim() {
  const uid = useId();
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [showRings, setShowRings] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [showPluto, setShowPluto] = useState(false);
  const [selectedId, setSelectedId] = useState('venus');
  const [visitedCount, setVisitedCount] = useState({ venus: true });

  const [simTime, setSimTime] = useState(0);
  const accRef = useRef(0);
  const lastRef = useRef(null);

  useEffect(() => {
    if (!playing) {
      lastRef.current = null;
      return undefined;
    }
    let rafId;
    const loop = (now) => {
      if (lastRef.current == null) lastRef.current = now;
      const dt = Math.min(0.1, (now - lastRef.current) / 1000);
      lastRef.current = now;
      accRef.current += dt * speed;
      setSimTime(accRef.current);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [playing, speed]);

  const asteroids = useMemo(() => makeAsteroids(105), []);
  const bgStars = useMemo(() => makeStars(95), []);

  const selected =
    selectedId === 'sun'
      ? SUN_INFO
      : selectedId === 'pluto'
        ? PLUTO_INFO
        : PLANETS.find((p) => p.id === selectedId) || PLANETS[1];

  function selectBody(id) {
    setSelectedId(id);
    setVisitedCount((prev) => ({ ...prev, [id]: true }));
  }

  const completed = Object.keys(visitedCount).length >= 4;

  return (
    <LabShell
      question="What orbits our Sun, and how do rocky inner planets differ from outer giants?"
      note="NCERT teaches: Earth has 1 moon, Mars has 2, and the giant planets have many moons! (Sizes & distances not to true scale.)"
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={playing} onClick={() => setPlaying((v) => !v)}>
          {playing ? 'Pause Orbits' : 'Play Orbits'}
        </Pill>
        <Pill active={showRings} onClick={() => setShowRings((v) => !v)}>
          {showRings ? 'Rings: ON' : 'Rings: OFF'}
        </Pill>
        <Pill active={showLabels} onClick={() => setShowLabels((v) => !v)}>
          {showLabels ? 'Labels: ON' : 'Labels: OFF'}
        </Pill>
        <Pill
          active={showPluto}
          onClick={() => {
            const next = !showPluto;
            setShowPluto(next);
            if (next) selectBody('pluto');
          }}
        >
          Pluto (Dwarf Planet)
        </Pill>
      </div>

      <Scene className="border-slate-800 bg-slate-950">
        <svg viewBox="0 0 640 360" className="block h-[290px] w-full sm:h-[345px]">
          <defs>
            <radialGradient id={`${uid}-sun`}>
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="55%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ea580c" />
            </radialGradient>
            <radialGradient id={`${uid}-corona`}>
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.65" />
              <stop offset="48%" stopColor="#f59e0b" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="640" height="360" fill="#030712" />
          {bgStars.map((s) => (
            <circle key={s.id} cx={s.x} cy={s.y} r={s.r} fill="#e2e8f0" opacity={s.op} />
          ))}

          {/* Pluto outer dwarf-planet orbit */}
          {showPluto && (
            <g>
              <ellipse
                cx={CX}
                cy={CY}
                rx={308}
                ry={308 * TILT}
                fill="none"
                stroke="#a78bfa"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                transform={`rotate(-5 ${CX} ${CY})`}
              />
              <g
                transform={`translate(${CX + Math.cos(simTime * 0.08 + 5.7) * 305} ${CY + Math.sin(simTime * 0.08 + 5.7) * 165 - 12})`}
                style={{ cursor: 'pointer' }}
                onClick={() => selectBody('pluto')}
              >
                <circle r="10" fill="transparent" />
                <circle r="3.4" fill="#c4b5fd" stroke={selectedId === 'pluto' ? '#fde047' : 'none'} strokeWidth="1.6" />
                {showLabels && (
                  <text y="-8" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#c4b5fd">
                    Pluto (Dwarf)
                  </text>
                )}
              </g>
            </g>
          )}

          {/* Planet orbit rings */}
          {PLANETS.map((p) => (
            <ellipse
              key={`orbit-${p.id}`}
              cx={CX}
              cy={CY}
              rx={p.rx}
              ry={p.rx * TILT}
              fill="none"
              stroke={selectedId === p.id ? '#fde047' : '#334155'}
              strokeOpacity={selectedId === p.id ? 0.72 : 0.7}
              strokeWidth={selectedId === p.id ? 1.5 : 1}
            />
          ))}

          {/* Asteroid Belt between Mars & Jupiter */}
          <g>
            {asteroids.map((a) => {
              const ang = a.angle + simTime * a.speed;
              const x = CX + Math.cos(ang) * a.rx;
              const y = CY + Math.sin(ang) * a.rx * TILT;
              return <circle key={a.id} cx={x} cy={y} r={a.r} fill="#94a3b8" opacity={a.opacity} />;
            })}
            {showLabels && (
              <text x={CX} y={CY + 133 * TILT + 10} textAnchor="middle" fontSize="9" fontWeight="700" fill="#94a3b8">
                Asteroid Belt
              </text>
            )}
          </g>

          {/* Sun */}
          <g transform={`translate(${CX} ${CY})`} style={{ cursor: 'pointer' }} onClick={() => selectBody('sun')}>
            <circle r="44" fill={`url(#${uid}-corona)`} />
            <circle r="21" fill={`url(#${uid}-sun)`} stroke={selectedId === 'sun' ? '#fef08a' : 'none'} strokeWidth="2" />
            {showLabels && (
              <text y="33" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">
                Sun
              </text>
            )}
          </g>

          {/* All 8 orbiting planets */}
          {PLANETS.map((p) => {
            const ang = p.phase + simTime * p.speed * 0.45;
            const px = CX + Math.cos(ang) * p.rx;
            const py = CY + Math.sin(ang) * p.rx * TILT;
            const isSel = selectedId === p.id;
            return (
              <g
                key={p.id}
                transform={`translate(${px} ${py})`}
                style={{ cursor: 'pointer' }}
                onClick={() => selectBody(p.id)}
              >
                <circle r={Math.max(12, p.r + 6)} fill="transparent" />

                {/* Selection ring */}
                {isSel && <circle r={p.r + 5} fill="none" stroke="#fde047" strokeWidth="1.6" strokeDasharray="3 2" />}

                {/* Back ring half */}
                {showRings && p.ring && (
                  <ellipse
                    rx={p.ring.rx}
                    ry={p.ring.ry}
                    transform={`rotate(${p.ring.tilt ?? -16})`}
                    fill="none"
                    stroke={p.ring.color}
                    strokeOpacity={p.ring.opacity}
                    strokeWidth={p.id === 'saturn' ? 4 : p.id === 'uranus' ? 1.8 : 1.2}
                  />
                )}

                {/* Planet sphere */}
                <circle r={p.r} fill={p.color} />

                {/* Planet surface details */}
                {p.id === 'earth' && (
                  <path d="M -2 -3 Q 2 -4 3 0 Q 1 4 -3 2 Z" fill="#22c55e" opacity="0.88" />
                )}
                {p.id === 'jupiter' && (
                  <>
                    <line x1="-12" y1="-4" x2="12" y2="-4" stroke="#fef3c7" strokeWidth="2.2" opacity="0.55" />
                    <line x1="-13" y1="2" x2="13" y2="2" stroke="#9a3412" strokeWidth="2.4" opacity="0.55" />
                    <ellipse cx="4" cy="4" rx="4" ry="2.4" fill="#dc2626" opacity="0.85" />
                  </>
                )}
                {p.id === 'venus' && (
                  <circle r={p.r + 1.4} fill="none" stroke="#fef08a" strokeOpacity="0.45" strokeWidth="1" />
                )}

                {/* Earth's 1 tiny Moon */}
                {p.id === 'earth' && (
                  <circle
                    cx={Math.cos(simTime * 2.2) * 11}
                    cy={Math.sin(simTime * 2.2) * 7}
                    r="1.8"
                    fill="#cbd5e1"
                  />
                )}

                {showLabels && (
                  <text
                    y={-(p.r + 7)}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight={isSel ? '800' : '600'}
                    fill={isSel ? '#fef08a' : '#e2e8f0'}
                  >
                    {p.name}
                  </text>
                )}
              </g>
            );
          })}

          <text x="14" y="20" fontSize="10" fontWeight="700" fill="#94a3b8">
            Click any planet to inspect · Orbiting live
          </text>
          <text x="626" y="348" textAnchor="end" fontSize="9.5" fill="#64748b">
            Not to true size/distance scale
          </text>
        </svg>
      </Scene>

      {/* Quick planet selector chips */}
      <div className="flex flex-wrap justify-center gap-1">
        {PLANETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectBody(p.id)}
            className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              selectedId === p.id
                ? 'border-amber-500 bg-amber-50 text-amber-900'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className="mr-1 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
            {p.name}
          </button>
        ))}
      </div>

      {/* Sleek planet fact info strip */}
      <div className="px-1 py-1.5 text-xs sm:text-[13px]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-extrabold text-slate-900">{selected.name}</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
            {selected.group}
          </span>
          <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800">
            Moons: {selected.moons}
          </span>
          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-900">
            {selected.temp}
          </span>
        </div>
        <p className="mt-1.5 font-medium text-slate-700">{selected.fact}</p>
        <p className="mt-1 text-[11px] font-semibold text-slate-500">{selected.ncertMoons}</p>
      </div>

      <SliderRow
        label="Orbit Speed"
        value={speed}
        min={0.2}
        max={3}
        step={0.1}
        onChange={setSpeed}
        displayValue={`${speed.toFixed(1)}×`}
      />
    </LabShell>
  );
}
