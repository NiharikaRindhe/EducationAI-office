import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { LabShell, Pill, Scene, SliderRow } from '../../Chapter09/sims/LabUI';

const SUN_X = 220;
const SUN_Y = 160;
const MARS_R = 66;
const JUPITER_R = 122;

// Halley-like elongated ellipse with Sun strictly at the LEFT focus (220, 160):
// c = 152, a = 205 => center = (372, 160), b = sqrt(205^2 - 152^2) = 137.5
const COMET_CX = 372;
const COMET_A = 205;
const COMET_B = 134;

function makeBelt(count) {
  const arr = [];
  let s = 31415;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < count; i += 1) {
    // STRICTLY between Mars (66) and Jupiter (122): 80 .. 108
    arr.push({
      id: i,
      r: 80 + rand() * 28,
      angle: rand() * Math.PI * 2,
      speed: 0.08 + rand() * 0.05,
      size: 1.1 + rand() * 1.6,
      op: 0.5 + rand() * 0.45,
    });
  }
  return arr;
}

export function S05AsteroidsCometsSim() {
  const uid = useId();
  const [orbitPct, setOrbitPct] = useState(14); // 0 = perihelion (closest to Sun), 50 = aphelion
  const [playing, setPlaying] = useState(false);
  const [showSolarWind, setShowSolarWind] = useState(true);
  const [showMeteorInfo, setShowMeteorInfo] = useState(false);
  const [beltTime, setBeltTime] = useState(0);

  const lastRef = useRef(null);
  const pctRef = useRef(orbitPct);
  const beltRef = useRef(0);

  useEffect(() => {
    pctRef.current = orbitPct;
  }, [orbitPct]);

  useEffect(() => {
    if (!playing) {
      lastRef.current = null;
      return undefined;
    }
    let rafId;
    const loop = (now) => {
      if (lastRef.current == null) lastRef.current = now;
      const dt = Math.min(0.08, (now - lastRef.current) / 1000);
      lastRef.current = now;
      beltRef.current += dt;
      setBeltTime(beltRef.current);

      // Faster near perihelion (0 / 100), slower near aphelion (50)!
      const theta = (pctRef.current / 100) * Math.PI * 2;
      const distFactor = 1.65 - 0.8 * Math.cos(theta); // smaller near perihelion
      const speed = 13 / distFactor;
      const next = (pctRef.current + dt * speed) % 100;
      pctRef.current = next;
      setOrbitPct(next);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  const belt = useMemo(() => makeBelt(118), []);

  // Comet position on ellipse (theta = 0 => left end = perihelion closest to Sun!)
  const theta = (orbitPct / 100) * Math.PI * 2;
  const cometX = COMET_CX - Math.cos(theta) * COMET_A;
  const cometY = SUN_Y - Math.sin(theta) * COMET_B;

  // Vector DIRECTLY AWAY from the Sun
  const dx = cometX - SUN_X;
  const dy = cometY - SUN_Y;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;

  // Tail is longest and brightest closest to the Sun (perihelion ~53px), short/faint at aphelion (~357px)
  const proximity = Math.max(0, Math.min(1, 1 - (dist - 50) / 290));
  const ionLen = 14 + proximity * 84;
  const dustLen = 10 + proximity * 64;

  // Perpendicular vector for fan width
  const px = -uy;
  const py = ux;

  // Dust tail gently sweeps ~16° off the straight anti-solar ion tail
  const dustAngle = Math.atan2(uy, ux) + 0.24;
  const dux = Math.cos(dustAngle);
  const duy = Math.sin(dustAngle);
  const dpx = -duy;
  const dpy = dux;

  // Halley's Comet approximate year display (1986 perihelion → 2061 next perihelion)
  const halleyYear = Math.round(1986 + (orbitPct / 100) * 76);
  const isNearSun = dist < 115;

  return (
    <LabShell
      question="Where is the Asteroid Belt, and why does a comet tail always point away from the Sun?"
      note={
        showMeteorInfo
          ? 'Meteoroid (rock in space) → Meteor (burns as a bright streak in Earth’s air!) → Meteorite (piece that survives to hit the ground).'
          : isNearSun
            ? 'Near the Sun (perihelion), heat turns comet ice to gas & dust — sunlight & solar wind push BOTH tails strictly AWAY from the Sun!'
            : 'Even as the comet travels away from the Sun, its glowing tail points ahead of it — always AWAY from the Sun (and shrinks in cold outer space)!'
      }
      completed={orbitPct > 40 && orbitPct < 65}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={playing} onClick={() => setPlaying((v) => !v)}>
          {playing ? 'Pause Comet' : 'Play Comet'}
        </Pill>
        <Pill active={false} onClick={() => { setPlaying(false); setOrbitPct(0); }}>
          Perihelion (Near Sun)
        </Pill>
        <Pill active={false} onClick={() => { setPlaying(false); setOrbitPct(50); }}>
          Aphelion (Far)
        </Pill>
        <Pill active={showSolarWind} onClick={() => setShowSolarWind((v) => !v)}>
          Solar Wind Arrows
        </Pill>
        <Pill active={showMeteorInfo} onClick={() => setShowMeteorInfo((v) => !v)}>
          Meteoroid Streak
        </Pill>
      </div>

      <Scene className="border-slate-800 bg-slate-950">
        <svg viewBox="0 0 640 320" className="block h-[270px] w-full sm:h-[320px]">
          <defs>
            <radialGradient id={`${uid}-sun`}>
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="55%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ea580c" />
            </radialGradient>
            <radialGradient id={`${uid}-corona`}>
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.58" />
              <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-ion-tail`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={`${uid}-coma`}>
              <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="640" height="320" fill="#030712" />

          {/* Distant stars */}
          {[
            [36, 34], [92, 26], [148, 52], [312, 28], [418, 22], [534, 48], [608, 28], [588, 264], [48, 272], [162, 294], [442, 290],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" fill="#e2e8f0" opacity="0.7" />
          ))}

          {/* Subtle inner planets orbits (Mercury/Venus/Earth) */}
          <circle cx={SUN_X} cy={SUN_Y} r="28" fill="none" stroke="#1e293b" strokeWidth="1" />
          <circle cx={SUN_X} cy={SUN_Y} r="44" fill="none" stroke="#1e293b" strokeWidth="1" />

          {/* MARS orbit (inner edge of Asteroid Belt) */}
          <circle cx={SUN_X} cy={SUN_Y} r={MARS_R} fill="none" stroke="#ea580c" strokeOpacity="0.65" strokeWidth="1.4" />
          <text x={SUN_X} y={SUN_Y - MARS_R - 5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fdba74">
            Mars orbit
          </text>

          {/* JUPITER orbit (outer edge of Asteroid Belt) */}
          <circle cx={SUN_X} cy={SUN_Y} r={JUPITER_R} fill="none" stroke="#eab308" strokeOpacity="0.6" strokeWidth="1.5" />
          <text x={SUN_X} y={SUN_Y + JUPITER_R + 13} textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
            Jupiter orbit
          </text>

          {/* ASTEROID BELT STRICTLY BETWEEN MARS & JUPITER */}
          <g>
            {belt.map((a) => {
              const ang = a.angle + beltTime * a.speed;
              return (
                <circle
                  key={a.id}
                  cx={SUN_X + Math.cos(ang) * a.r}
                  cy={SUN_Y + Math.sin(ang) * a.r}
                  r={a.size}
                  fill="#94a3b8"
                  opacity={a.op}
                />
              );
            })}
            <text x={SUN_X - 94} y={SUN_Y + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#cbd5e1">
              Asteroid
            </text>
            <text x={SUN_X - 94} y={SUN_Y + 15} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#cbd5e1">
              Belt
            </text>
          </g>

          {/* Planet dots for Mars & Jupiter */}
          <circle cx={SUN_X - MARS_R} cy={SUN_Y} r="4.5" fill="#ea580c" />
          <circle cx={SUN_X} cy={SUN_Y + JUPITER_R} r="8" fill="#d97706" />

          {/* Halley's Comet elongated elliptical orbit */}
          <ellipse
            cx={COMET_CX}
            cy={SUN_Y}
            rx={COMET_A}
            ry={COMET_B}
            fill="none"
            stroke="#38bdf8"
            strokeOpacity="0.5"
            strokeWidth="1.3"
            strokeDasharray="6 5"
          />
          <text x={COMET_CX + 138} y={SUN_Y - COMET_B + 26} textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
            Halley’s Comet (~76 yr)
          </text>

          {/* Solar wind guide arrow along Sun → Comet direction */}
          {showSolarWind && (
            <g opacity="0.72">
              <line
                x1={SUN_X + ux * 24}
                y1={SUN_Y + uy * 24}
                x2={cometX - ux * 12}
                y2={cometY - uy * 12}
                stroke="#fde047"
                strokeWidth="1.3"
                strokeDasharray="4 4"
              />
              <polygon
                points={`${cometX - ux * 10},${cometY - uy * 10} ${cometX - ux * 18 + px * 4},${cometY - uy * 18 + py * 4} ${cometX - ux * 18 - px * 4},${cometY - uy * 18 - py * 4}`}
                fill="#fde047"
              />
            </g>
          )}

          {/* SUN */}
          <g transform={`translate(${SUN_X} ${SUN_Y})`}>
            <circle r="36" fill={`url(#${uid}-corona)`} />
            <circle r="17" fill={`url(#${uid}-sun)`} />
            <text y="29" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">
              Sun
            </text>
          </g>

          {/* COMET: Both tails strictly pointing AWAY from the Sun! */}
          <g>
            {/* Warm curved dust tail */}
            <polygon
              points={`${cometX + dpx * 3},${cometY + dpy * 3} ${cometX - dpx * 3},${cometY - dpy * 3} ${cometX + dux * dustLen - dpx * (5 + proximity * 10)},${cometY + duy * dustLen - dpy * (5 + proximity * 10)} ${cometX + dux * dustLen + dpx * (5 + proximity * 10)},${cometY + duy * dustLen + dpy * (5 + proximity * 10)}`}
              fill="#fde68a"
              opacity={0.18 + proximity * 0.42}
            />
            {/* Straight blue-white ion (gas) tail pointing DIRECTLY away from Sun */}
            <polygon
              points={`${cometX + px * 2.5},${cometY + py * 2.5} ${cometX - px * 2.5},${cometY - py * 2.5} ${cometX + ux * ionLen - px * (3 + proximity * 6)},${cometY + uy * ionLen - py * (3 + proximity * 6)} ${cometX + ux * ionLen + px * (3 + proximity * 6)},${cometY + uy * ionLen + py * (3 + proximity * 6)}`}
              fill="#7dd3fc"
              opacity={0.22 + proximity * 0.65}
            />
            {/* Coma glow & icy nucleus */}
            <circle cx={cometX} cy={cometY} r={6 + proximity * 9} fill={`url(#${uid}-coma)`} />
            <circle cx={cometX} cy={cometY} r="3.6" fill="#f0f9ff" stroke="#7dd3fc" strokeWidth="1" />
            <text
              x={cometX}
              y={cometY - 12}
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="#e0f2fe"
            >
              Comet
            </text>
          </g>

          {/* Optional meteoroid streak visual */}
          {showMeteorInfo && (
            <g transform="translate(412 248)">
              <rect width="214" height="58" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
              <line x1="18" y1="18" x2="72" y2="42" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="72" cy="42" r="3" fill="#fffbeb" />
              <text x="88" y="22" fontSize="9.5" fontWeight="800" fill="#fef08a">
                Meteoroid → Meteor!
              </text>
              <text x="88" y="36" fontSize="8.8" fill="#cbd5e1">
                Burns in Earth’s air as a
              </text>
              <text x="88" y="48" fontSize="8.8" fill="#cbd5e1">
                shooting star (lands = meteorite)
              </text>
            </g>
          )}

          {/* Status badge */}
          <g transform="translate(14 14)">
            <rect width="214" height="26" rx="13" fill="#0f172a" fillOpacity="0.82" stroke="#334155" strokeWidth="1" />
            <text x="107" y="17" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#e2e8f0">
              Year ~{halleyYear} · {isNearSun ? 'Long bright tail!' : 'Tail points away (shorter)'}
            </text>
          </g>
        </svg>
      </Scene>

      <SliderRow
        label="Comet Orbit"
        value={Math.round(orbitPct)}
        min={0}
        max={100}
        onChange={(v) => {
          setPlaying(false);
          setOrbitPct(v);
        }}
        displayValue={`Year ~${halleyYear}`}
      />
    </LabShell>
  );
}
