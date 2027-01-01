import { useId, useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SliderRow } from '../../Chapter09/sims/LabUI';

const STOPS = [
  {
    id: 1,
    short: 'Earth',
    title: '1. Planet Earth',
    scale: '~12,742 km wide',
    fact: 'Our home planet — oceans, continents, clouds, and a thin protective blanket of air that supports life.',
  },
  {
    id: 2,
    short: 'Earth & Moon',
    title: '2. Earth & Moon System',
    scale: '~384,000 km across',
    fact: 'The Moon is Earth’s natural satellite (~¼ Earth’s width). Light takes ~1.3 seconds to cross the gap.',
  },
  {
    id: 3,
    short: 'Solar System',
    title: '3. Solar System',
    scale: '~9 billion km (60 au)',
    fact: 'The Sun + 8 planets, asteroid belt, dwarf planets, and comets. Sunlight takes ~8 min to reach Earth!',
  },
  {
    id: 4,
    short: 'Milky Way',
    title: '4. Milky Way Spiral Galaxy',
    scale: '~100,000 light-years',
    fact: 'A vast barred spiral galaxy holding 100–400 billion stars! Our Solar System sits on the Orion Spur.',
  },
  {
    id: 5,
    short: 'Galaxies',
    title: '5. Billions of Galaxies (Deep Field)',
    scale: 'Billions of light-years',
    fact: 'Our Milky Way is just one of billions of galaxies scattered across the observable Universe!',
  },
];

function makeSpiralStars(count) {
  const arr = [];
  let s = 2026;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const arms = 4;
  for (let i = 0; i < count; i += 1) {
    const arm = i % arms;
    const t = Math.pow(rand(), 0.72); // denser near core
    const radius = 8 + t * 185;
    const spread = (rand() - 0.5) * (0.48 + t * 0.25);
    const angle = arm * ((Math.PI * 2) / arms) + t * 3.8 + spread;
    const x = 320 + Math.cos(angle) * radius;
    const y = 156 + Math.sin(angle) * radius * 0.44;
    const color =
      radius < 38 ? '#fef3c7' : rand() < 0.5 ? '#bae6fd' : rand() < 0.8 ? '#f8fafc' : '#f5d0fe';
    arr.push({ id: i, x, y, r: radius < 40 ? 1.5 : 0.7 + rand() * 1.15, color, op: 0.45 + rand() * 0.5 });
  }
  return arr;
}

function makeDeepGalaxies(count) {
  const arr = [];
  let s = 8842;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const palettes = ['#fde68a', '#bae6fd', '#f5d0fe', '#fed7aa', '#e0e7ff', '#fca5a5'];
  for (let i = 0; i < count; i += 1) {
    const kind = i % 3; // 0 spiral oval, 1 edge-on, 2 elliptical
    const x = 28 + rand() * 584;
    const y = 24 + rand() * 262;
    const size = 5 + rand() * 14;
    const rot = rand() * 180;
    const color = palettes[i % palettes.length];
    arr.push({ id: i, kind, x, y, size, rot, color, op: 0.65 + rand() * 0.32 });
  }
  return arr;
}

export function S06CosmicZoomSim() {
  const uid = useId();
  const [step, setStep] = useState(1);
  const [visited, setVisited] = useState({ 1: true });

  const spiralStars = useMemo(() => makeSpiralStars(360), []);
  const deepGalaxies = useMemo(() => makeDeepGalaxies(46), []);

  const current = STOPS[step - 1];
  const completed = Object.keys(visited).length >= 5;

  function go(next) {
    setStep(next);
    setVisited((prev) => ({ ...prev, [next]: true }));
  }

  return (
    <LabShell
      question="Where does Earth sit inside the Solar System, Milky Way galaxy, and the Universe?"
      note={`${current.title} (${current.scale}) — ${current.fact}`}
      completed={completed}
    >
      {/* Cosmic address pills */}
      <div className="flex flex-wrap justify-center gap-1.5">
        {STOPS.map((s) => (
          <Pill key={s.id} active={step === s.id} onClick={() => go(s.id)}>
            {s.id}. {s.short}
          </Pill>
        ))}
      </div>

      <Scene className="border-slate-800 bg-slate-950">
        <svg viewBox="0 0 640 310" className="block h-[265px] w-full sm:h-[315px]">
          <defs>
            <radialGradient id={`${uid}-earth-glow`}>
              <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-earth-body`} cx="36%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="68%" stopColor="#0369a1" />
              <stop offset="100%" stopColor="#082f49" />
            </radialGradient>
            <radialGradient id={`${uid}-sun-core`}>
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="55%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-mw-core`}>
              <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.95" />
              <stop offset="28%" stopColor="#fde68a" stopOpacity="0.58" />
              <stop offset="62%" stopColor="#818cf8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="640" height="310" fill="#020617" />

          {/* SCENE 1: EARTH */}
          {step === 1 && (
            <g>
              {[
                [54, 42], [112, 84], [148, 28], [492, 46], [568, 72], [588, 224], [84, 248], [166, 266], [468, 254],
              ].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill="#f8fafc" opacity="0.72" />
              ))}
              {/* Atmosphere rim */}
              <circle cx="320" cy="155" r="118" fill={`url(#${uid}-earth-glow)`} />
              <circle cx="320" cy="155" r="98" fill={`url(#${uid}-earth-body)`} />
              {/* Stylized continents including India peninsula */}
              <path
                d="M 274 96 Q 308 82 346 98 Q 372 118 358 148 Q 344 156 332 146 Q 320 172 308 186 Q 298 164 292 144 Q 266 132 274 96 Z"
                fill="#22c55e"
                opacity="0.86"
              />
              <path
                d="M 244 148 Q 264 152 270 176 Q 266 206 248 210 Q 236 184 244 148 Z"
                fill="#16a34a"
                opacity="0.82"
              />
              <path
                d="M 358 176 Q 382 172 392 192 Q 384 212 362 204 Z"
                fill="#4ade80"
                opacity="0.8"
              />
              {/* Soft cloud wisps */}
              <ellipse cx="290" cy="118" rx="34" ry="7" fill="#ffffff" opacity="0.32" />
              <ellipse cx="352" cy="158" rx="28" ry="6" fill="#ffffff" opacity="0.28" />
              <ellipse cx="298" cy="204" rx="40" ry="7" fill="#ffffff" opacity="0.22" />
              {/* India pin */}
              <circle cx="314" cy="156" r="4" fill="#fde047" stroke="#713f12" strokeWidth="1" />
              <text x="326" y="160" fontSize="10" fontWeight="800" fill="#fef08a">
                India
              </text>
              <text x="320" y="286" textAnchor="middle" fontSize="12" fontWeight="800" fill="#7dd3fc">
                Earth · Diameter ≈ 12,742 km
              </text>
            </g>
          )}

          {/* SCENE 2: EARTH & MOON */}
          {step === 2 && (
            <g>
              {[
                [42, 34], [126, 68], [220, 26], [344, 54], [486, 36], [588, 66], [92, 248], [284, 256], [568, 242],
              ].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" fill="#e2e8f0" opacity="0.7" />
              ))}
              {/* Moon orbital arc hint */}
              <ellipse cx="148" cy="156" rx="350" ry="120" fill="none" stroke="#475569" strokeWidth="1.2" strokeDasharray="5 5" />

              {/* Earth */}
              <g transform="translate(148 156)">
                <circle r="48" fill={`url(#${uid}-earth-glow)`} />
                <circle r="36" fill={`url(#${uid}-earth-body)`} />
                <path d="M -14 -16 Q 6 -22 18 -6 Q 14 16 -8 12 Q -20 0 -14 -16 Z" fill="#22c55e" opacity="0.88" />
                <text y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="#7dd3fc">
                  Earth
                </text>
              </g>

              {/* Distance callout arrow */}
              <line x1="194" y1="156" x2="474" y2="156" stroke="#fde047" strokeWidth="1.6" strokeDasharray="6 4" />
              <polygon points="190,156 200,151 200,161" fill="#fde047" />
              <polygon points="478,156 468,151 468,161" fill="#fde047" />
              <text x="334" y="144" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fef08a">
                ~384,000 km
              </text>
              <text x="334" y="176" textAnchor="middle" fontSize="10" fontWeight="600" fill="#cbd5e1">
                Light travel time ≈ 1.3 seconds
              </text>

              {/* Moon (~1/4 Earth diameter = r 9px) */}
              <g transform="translate(496 156)">
                <circle r="9.5" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="0.8" />
                <circle cx="-3" cy="-2" r="2.2" fill="#64748b" />
                <circle cx="3" cy="3" r="1.8" fill="#64748b" />
                <text y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#e2e8f0">
                  Moon
                </text>
                <text y="44" textAnchor="middle" fontSize="9.5" fill="#94a3b8">
                  ¼ Earth’s width
                </text>
              </g>
            </g>
          )}

          {/* SCENE 3: SOLAR SYSTEM */}
          {step === 3 && (
            <g>
              {[
                [28, 30], [88, 260], [588, 44], [552, 262], [44, 198], [608, 178],
              ].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill="#e2e8f0" opacity="0.6" />
              ))}
              {/* Orbits */}
              {[34, 52, 72, 92, 134, 176, 214, 248].map((rx) => (
                <ellipse key={rx} cx="320" cy="156" rx={rx} ry={rx * 0.5} fill="none" stroke="#334155" strokeWidth="1" />
              ))}
              {/* Asteroid belt hint */}
              <ellipse cx="320" cy="156" rx="112" ry="56" fill="none" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="4" strokeDasharray="2 7" />
              {/* Sun */}
              <circle cx="320" cy="156" r="34" fill={`url(#${uid}-sun-core)`} />
              <circle cx="320" cy="156" r="13" fill="#fef08a" />
              {/* Planets */}
              <circle cx="354" cy="156" r="3" fill="#94a3b8" />
              <circle cx="278" cy="140" r="4" fill="#f59e0b" />
              {/* Earth highlighted */}
              <g transform="translate(392 156)">
                <circle r="10" fill="none" stroke="#fde047" strokeWidth="1.5" strokeDasharray="3 2" />
                <circle r="5" fill="#38bdf8" />
                <line x1="6" y1="-8" x2="48" y2="-66" stroke="#fde047" strokeWidth="1.2" />
                <text x="52" y="-68" fontSize="10.5" fontWeight="800" fill="#fef08a">
                  You are here (Earth)
                </text>
              </g>
              <circle cx="250" cy="186" r="3.6" fill="#ea580c" />
              <circle cx="192" cy="134" r="11" fill="#d97706" />
              <g transform="translate(468 206)">
                <ellipse rx="18" ry="6" transform="rotate(-15)" fill="none" stroke="#fde68a" strokeWidth="3" opacity="0.8" />
                <circle r="8.5" fill="#eab308" />
              </g>
              <circle cx="122" cy="196" r="6.5" fill="#67e8f9" />
              <circle cx="566" cy="142" r="6" fill="#3b82f6" />
              <text x="320" y="294" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde047">
                Solar System · Sun + 8 Planets (~60 au across)
              </text>
            </g>
          )}

          {/* SCENE 4: MILKY WAY SPIRAL GALAXY */}
          {step === 4 && (
            <g>
              {/* Warm spiral haze & bright galactic core */}
              <ellipse cx="320" cy="156" rx="195" ry="86" fill={`url(#${uid}-mw-core)`} />
              <ellipse cx="320" cy="156" rx="68" ry="26" transform="rotate(-14 320 156)" fill={`url(#${uid}-mw-core)`} />
              {/* Deterministic logarithmic spiral stars */}
              {spiralStars.map((s) => (
                <circle key={s.id} cx={s.x} cy={s.y} r={s.r} fill={s.color} opacity={s.op} />
              ))}
              {/* Core dot */}
              <ellipse cx="320" cy="156" rx="22" ry="9" transform="rotate(-14 320 156)" fill="#fffbeb" opacity="0.88" />
              {/* Our Solar System pinpoint marker on Orion Spur */}
              <g transform="translate(414 188)">
                <circle r="11" fill="none" stroke="#fde047" strokeWidth="1.6" />
                <circle r="3" fill="#fef08a" />
                <line x1="10" y1="8" x2="48" y2="38" stroke="#fde047" strokeWidth="1.3" />
                <text x="52" y="42" fontSize="10.5" fontWeight="800" fill="#fef08a">
                  Our Solar System
                </text>
                <text x="52" y="54" fontSize="9" fill="#cbd5e1">
                  (~26,000 ly from core)
                </text>
              </g>
              <text x="320" y="290" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#bae6fd">
                Milky Way Galaxy · ~100,000 light-years across · 100–400 billion stars
              </text>
            </g>
          )}

          {/* SCENE 5: BILLIONS OF GALAXIES (DEEP FIELD) */}
          {step === 5 && (
            <g>
              {deepGalaxies.map((g) => (
                <g
                  key={g.id}
                  transform={`translate(${g.x} ${g.y}) rotate(${g.rot})`}
                  opacity={g.op}
                >
                  {g.kind === 0 && (
                    <>
                      <ellipse rx={g.size} ry={g.size * 0.48} fill={g.color} opacity="0.32" />
                      <ellipse rx={g.size * 0.68} ry={g.size * 0.28} fill="none" stroke={g.color} strokeWidth="1.1" strokeDasharray="3 2" />
                      <circle r={g.size * 0.22} fill="#fffbeb" />
                    </>
                  )}
                  {g.kind === 1 && (
                    <>
                      <ellipse rx={g.size * 1.1} ry={g.size * 0.16} fill={g.color} opacity="0.68" />
                      <circle r={g.size * 0.2} fill="#fffbeb" />
                    </>
                  )}
                  {g.kind === 2 && (
                    <>
                      <ellipse rx={g.size * 0.55} ry={g.size * 0.42} fill={g.color} opacity="0.52" />
                      <circle r={g.size * 0.18} fill="#fffbeb" />
                    </>
                  )}
                </g>
              ))}
              {/* Reticle singling out the Milky Way as one of billions */}
              <g transform="translate(226 154)">
                <circle r="18" fill="none" stroke="#fde047" strokeWidth="1.6" strokeDasharray="4 3" />
                <ellipse rx="10" ry="4.5" transform="rotate(-22)" fill="#bae6fd" opacity="0.85" />
                <circle r="2.2" fill="#fffbeb" />
                <line x1="16" y1="-10" x2="62" y2="-38" stroke="#fde047" strokeWidth="1.3" />
                <text x="66" y="-40" fontSize="11" fontWeight="800" fill="#fef08a">
                  Milky Way
                </text>
                <text x="66" y="-27" fontSize="9" fill="#e2e8f0">
                  (just 1 of billions!)
                </text>
              </g>
              <text x="320" y="292" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">
                Observable Universe · Billions of Galaxies!
              </text>
            </g>
          )}
        </svg>
      </Scene>

      <SliderRow
        label="Cosmic Zoom"
        value={step}
        min={1}
        max={5}
        step={1}
        onChange={go}
        displayValue={`${step}/5 · ${current.short}`}
      />
    </LabShell>
  );
}
