import { useEffect, useId, useRef, useState } from 'react';
import { LabShell, Pill, Scene, SliderRow } from '../../Chapter09/sims/LabUI';

function useAnimTime(active) {
  const [t, setT] = useState(0);
  const accRef = useRef(0);
  const lastRef = useRef(null);
  useEffect(() => {
    if (!active) {
      lastRef.current = null;
      return undefined;
    }
    let rafId;
    const tick = (now) => {
      if (lastRef.current == null) lastRef.current = now;
      accRef.current += (now - lastRef.current) / 1000;
      lastRef.current = now;
      setT(accRef.current);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active]);
  return t;
}

export function S02StarsPlanetsVenusSim() {
  const uid = useId();
  const [tab, setTab] = useState('twinkle');
  const [playing, setPlaying] = useState(true);
  const [turbulence, setTurbulence] = useState(70);
  const [sunOn, setSunOn] = useState(true);
  const [venusMode, setVenusMode] = useState('dawn');
  const [visited, setVisited] = useState({ twinkle: true });

  const t = useAnimTime(playing && tab === 'twinkle');

  const turb = turbulence / 100;
  // Distant pinpoint star wavers strongly; planet disk averages many rays so stays steady!
  const starJitterX = Math.sin(t * 7.3) * 3.8 * turb + Math.sin(t * 13.1) * 1.8 * turb;
  const starJitterY = Math.cos(t * 6.1) * 3.0 * turb;
  const starBright = 0.52 + 0.48 * Math.abs(Math.sin(t * 6.8 + Math.sin(t * 2.9))) * turb + (1 - turb) * 0.45;
  const starRadius = 2.6 + (starBright - 0.5) * 2.6;

  function openTab(next) {
    setTab(next);
    setVisited((prev) => ({ ...prev, [next]: true }));
  }

  const completed = Boolean(visited.twinkle && visited.reflect && visited.venus);

  const note =
    tab === 'twinkle'
      ? 'A distant star is a pinpoint of light, so swirling air bends its single thin beam (twinkling!). A closer planet forms a tiny disk whose many rays average out to look steady.'
      : tab === 'reflect'
        ? sunOn
          ? 'The Sun makes its own light. Planets and the Moon only shine on the side facing the Sun by reflecting sunlight.'
          : 'With sunlight turned OFF, both the planet and the Moon become completely dark — they produce zero light of their own!'
        : venusMode === 'midnight'
          ? 'Venus orbits closer to the Sun than Earth, so it stays near the Sun in our sky and is BELOW the horizon at midnight — never high overhead!'
          : venusMode === 'dawn'
            ? 'Before sunrise, look low above the eastern horizon: Venus shines brightly as the “Morning Star” (steady planet disk, not a twinkling star!).'
            : 'After sunset, look low above the western horizon: Venus shines brightly as the “Evening Star”. Never look directly at the Sun!';

  const waveShift = (t * 28 * (0.4 + turb)) % 60;

  return (
    <LabShell
      question="How can you tell a planet like Venus apart from twinkling stars in the night sky?"
      note={note}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'twinkle'} onClick={() => openTab('twinkle')}>
          Why Stars Twinkle
        </Pill>
        <Pill active={tab === 'reflect'} onClick={() => openTab('reflect')}>
          Reflected Light Test
        </Pill>
        <Pill active={tab === 'venus'} onClick={() => openTab('venus')}>
          Morning &amp; Evening Venus
        </Pill>
      </div>

      <Scene className="border-slate-800 bg-slate-950">
        {/* TAB 1: TWINKLING VS STEADY */}
        {tab === 'twinkle' && (
          <svg viewBox="0 0 640 280" className="block h-[250px] w-full sm:h-[290px]">
            <defs>
              <linearGradient id={`${uid}-atm`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#020617" />
                <stop offset="52%" stopColor="#0f172a" />
                <stop offset="78%" stopColor="#1e3a5f" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <radialGradient id={`${uid}-twinkle-glow`}>
                <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.95" />
                <stop offset="40%" stopColor="#bae6fd" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="640" height="280" fill={`url(#${uid}-atm)`} />

            {/* Moving turbulent atmosphere band */}
            <rect x="0" y="108" width="640" height="106" fill="#38bdf8" fillOpacity="0.08" />
            {[124, 152, 180, 204].map((y, idx) => (
              <path
                key={y}
                d={`M -60 ${y} Q ${-30 + waveShift} ${y - 6 * turb} ${waveShift} ${y} T ${60 + waveShift} ${y} T ${120 + waveShift} ${y} T ${180 + waveShift} ${y} T ${240 + waveShift} ${y} T ${300 + waveShift} ${y} T ${360 + waveShift} ${y} T ${420 + waveShift} ${y} T ${480 + waveShift} ${y} T ${540 + waveShift} ${y} T ${600 + waveShift} ${y} T ${660 + waveShift} ${y}`}
                fill="none"
                stroke="#7dd3fc"
                strokeOpacity={0.14 + idx * 0.04}
                strokeWidth="1.4"
              />
            ))}

            {/* Divider line */}
            <line x1="320" y1="18" x2="320" y2="262" stroke="#475569" strokeDasharray="4 4" strokeWidth="1.2" />

            <text x="160" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fef08a">
              Distant Star (Pinpoint)
            </text>
            <text x="480" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill="#bae6fd">
              Closer Planet (Tiny Disk)
            </text>

            {/* Left panel: Distant star pinpoint */}
            <g transform="translate(160 56)">
              <circle r="10" fill={`url(#${uid}-twinkle-glow)`} opacity="0.9" />
              <circle r="3" fill="#fffbeb" />
            </g>
            {/* Single bent ray through turbulent air */}
            <path
              d={`M 160 62 L ${160 + starJitterX * 2.2} 135 L ${160 - starJitterX * 1.8} 182 L ${160 + starJitterX * 0.7} 228`}
              fill="none"
              stroke="#fde047"
              strokeOpacity="0.72"
              strokeWidth="1.8"
            />
            {/* Seen at Earth observer */}
            <g transform={`translate(${160 + starJitterX} ${234 + starJitterY})`} opacity={Math.max(0.28, starBright)}>
              <circle r={starRadius * 3.8} fill={`url(#${uid}-twinkle-glow)`} />
              <circle r={starRadius} fill="#fef9c3" />
            </g>
            <text x="160" y="266" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fde047">
              {turb > 0.15 ? 'TWINKLES! (flickers & dances)' : 'Calm air — minimal twinkle'}
            </text>

            {/* Right panel: Planet disk with bundle of rays */}
            <g transform="translate(480 56)">
              <circle r="14" fill="#fdba74" stroke="#fed7aa" strokeWidth="1.2" />
              <ellipse cx="-3" cy="-4" rx="5" ry="3" fill="#fff7ed" opacity="0.45" />
            </g>
            {[-10, -5, 0, 5, 10].map((offset, idx) => (
              <path
                key={offset}
                d={`M ${480 + offset} 68 L ${480 + offset + Math.sin(t * 5 + idx) * 2.6 * turb} 145 L ${480 + offset * 0.75 + Math.cos(t * 4.5 + idx) * 1.9 * turb} 190 L ${480 + offset * 0.55} 230`}
                fill="none"
                stroke="#fed7aa"
                strokeOpacity="0.46"
                strokeWidth="1.4"
              />
            ))}
            <g transform="translate(480 234)">
              <circle r="15" fill="#fdba74" fillOpacity="0.22" />
              <circle r="8.5" fill="#fed7aa" />
            </g>
            <text x="480" y="266" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#7dd3fc">
              STEADY glow (rays average out!)
            </text>

            {/* Atmosphere label */}
            <text x="16" y="166" fontSize="10" fontWeight="700" fill="#7dd3fc" opacity="0.85">
              Earth’s moving air
            </text>
          </svg>
        )}

        {/* TAB 2: REFLECTED LIGHT TEST */}
        {tab === 'reflect' && (
          <svg viewBox="0 0 640 280" className="block h-[250px] w-full sm:h-[290px]">
            <defs>
              <radialGradient id={`${uid}-sun-ball`}>
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="55%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#ea580c" />
              </radialGradient>
              <radialGradient id={`${uid}-sun-aura`}>
                <stop offset="0%" stopColor="#fde047" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
              <clipPath id={`${uid}-planet-clip`}>
                <circle cx="388" cy="134" r="38" />
              </clipPath>
              <clipPath id={`${uid}-moon-clip`}>
                <circle cx="536" cy="148" r="24" />
              </clipPath>
            </defs>

            <rect width="640" height="280" fill="#020617" />

            {/* Background stars */}
            {[
              [220, 42], [285, 76], [344, 38], [462, 54], [588, 66], [420, 232], [596, 224], [250, 218],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill="#f8fafc" opacity="0.75" />
            ))}

            {/* Light rays when Sun is ON */}
            {sunOn && (
              <g stroke="#fde047" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="6 5">
                <line x1="168" y1="112" x2="348" y2="122" />
                <line x1="176" y1="140" x2="346" y2="138" />
                <line x1="168" y1="168" x2="348" y2="152" />
                <line x1="160" y1="92" x2="512" y2="136" strokeOpacity="0.32" />
              </g>
            )}

            {/* SUN */}
            <g transform="translate(106 140)">
              {sunOn && <circle r="86" fill={`url(#${uid}-sun-aura)`} />}
              <circle
                r="52"
                fill={sunOn ? `url(#${uid}-sun-ball)` : '#1e293b'}
                stroke={sunOn ? '#fef08a' : '#475569'}
                strokeWidth="2"
                strokeDasharray={sunOn ? 'none' : '5 4'}
              />
              <text y="4" textAnchor="middle" fontSize="13" fontWeight="800" fill={sunOn ? '#78350f' : '#94a3b8'}>
                {sunOn ? 'SUN' : 'SUN OFF'}
              </text>
              <text y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={sunOn ? '#fde047' : '#94a3b8'}>
                {sunOn ? 'Emits its own light' : 'Light switched off'}
              </text>
            </g>

            {/* PLANET */}
            <g>
              <circle cx="388" cy="134" r="38" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
              {sunOn && (
                <g clipPath={`url(#${uid}-planet-clip)`}>
                  <circle cx="388" cy="134" r="38" fill="#0f172a" />
                  <ellipse cx="364" cy="134" rx="40" ry="44" fill="#38bdf8" />
                  <path d="M 358 112 Q 374 124 366 148 Q 352 158 348 134 Z" fill="#4ade80" opacity="0.88" />
                  <ellipse cx="364" cy="134" rx="40" ry="44" fill="#fef08a" opacity="0.14" />
                </g>
              )}
              <text x="388" y="196" textAnchor="middle" fontSize="12" fontWeight="800" fill={sunOn ? '#e2e8f0' : '#64748b'}>
                Planet (e.g., Earth)
              </text>
              <text x="388" y="212" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={sunOn ? '#7dd3fc' : '#f87171'}>
                {sunOn ? 'Day side glows · Night side dark' : 'Completely dark!'}
              </text>
            </g>

            {/* MOON */}
            <g>
              <circle cx="536" cy="148" r="24" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
              {sunOn && (
                <g clipPath={`url(#${uid}-moon-clip)`}>
                  <circle cx="536" cy="148" r="24" fill="#0f172a" />
                  <ellipse cx="520" cy="148" rx="26" ry="30" fill="#cbd5e1" />
                  <circle cx="522" cy="142" r="4" fill="#94a3b8" />
                  <circle cx="529" cy="156" r="3" fill="#94a3b8" />
                </g>
              )}
              <text x="536" y="196" textAnchor="middle" fontSize="12" fontWeight="800" fill={sunOn ? '#e2e8f0' : '#64748b'}>
                Moon
              </text>
              <text x="536" y="212" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={sunOn ? '#cbd5e1' : '#f87171'}>
                {sunOn ? 'Reflects sunlight' : 'Completely dark!'}
              </text>
            </g>

            {/* Status banner */}
            <g transform="translate(215 234)">
              <rect width="290" height="28" rx="14" fill={sunOn ? '#0c4a6e' : '#450a0a'} stroke={sunOn ? '#38bdf8' : '#ef4444'} strokeWidth="1" />
              <text x="145" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill={sunOn ? '#e0f2fe' : '#fecaca'}>
                {sunOn ? 'Only stars shine on their own!' : 'No sunlight → Planets & Moon vanish!'}
              </text>
            </g>
          </svg>
        )}

        {/* TAB 3: MORNING & EVENING VENUS */}
        {tab === 'venus' && (
          <svg viewBox="0 0 640 280" className="block h-[250px] w-full sm:h-[290px]">
            <defs>
              <linearGradient id={`${uid}-dawn-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="52%" stopColor="#312e81" />
                <stop offset="82%" stopColor="#c2410c" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
              <linearGradient id={`${uid}-dusk-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="50%" stopColor="#4c1d95" />
                <stop offset="82%" stopColor="#be123c" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
              <linearGradient id={`${uid}-mid-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#020617" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <radialGradient id={`${uid}-venus-halo`}>
                <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#fde68a" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect
              width="640"
              height="220"
              fill={
                venusMode === 'dawn'
                  ? `url(#${uid}-dawn-sky)`
                  : venusMode === 'dusk'
                    ? `url(#${uid}-dusk-sky)`
                    : `url(#${uid}-mid-sky)`
              }
            />

            {/* Distant twinkling stars high in sky */}
            {[
              [82, 34], [148, 56], [224, 28], [308, 48], [392, 32], [468, 52], [546, 36], [588, 72],
            ].map(([x, y], idx) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} opacity={venusMode === 'midnight' ? 0.95 : 0.6}>
                <circle r={idx % 2 === 0 ? 1.8 : 1.3} fill="#e0f2fe" />
                <line x1="-4" y1="0" x2="4" y2="0" stroke="#e0f2fe" strokeWidth="0.6" opacity="0.6" />
                <line x1="0" y1="-4" x2="0" y2="4" stroke="#e0f2fe" strokeWidth="0.6" opacity="0.6" />
              </g>
            ))}

            {/* Subtle Sun glow peeking just below East or West horizon */}
            {venusMode === 'dawn' && <circle cx="110" cy="222" r="56" fill="#fde047" opacity="0.42" />}
            {venusMode === 'dusk' && <circle cx="530" cy="222" r="56" fill="#fb923c" opacity="0.42" />}

            {/* Venus position */}
            {venusMode !== 'midnight' && (
              <g transform={`translate(${venusMode === 'dawn' ? 148 : 492} 142)`}>
                <circle r="28" fill={`url(#${uid}-venus-halo)`} />
                <circle r="7.5" fill="#fef3c7" stroke="#fde68a" strokeWidth="1" />
                <text
                  x={venusMode === 'dawn' ? 22 : -22}
                  y="-6"
                  textAnchor={venusMode === 'dawn' ? 'start' : 'end'}
                  fontSize="12.5"
                  fontWeight="800"
                  fill="#fef08a"
                >
                  Venus ({venusMode === 'dawn' ? 'Morning Star' : 'Evening Star'})
                </text>
                <text
                  x={venusMode === 'dawn' ? 22 : -22}
                  y="10"
                  textAnchor={venusMode === 'dawn' ? 'start' : 'end'}
                  fontSize="10"
                  fontWeight="600"
                  fill="#e2e8f0"
                >
                  Steady planet disk · Low above horizon
                </text>
              </g>
            )}

            {/* Altitude arc showing Venus stays near horizon */}
            {venusMode !== 'midnight' && (
              <line
                x1={venusMode === 'dawn' ? 148 : 492}
                y1="154"
                x2={venusMode === 'dawn' ? 148 : 492}
                y2="218"
                stroke="#fde68a"
                strokeDasharray="3 4"
                strokeOpacity="0.65"
              />
            )}

            {/* Telescope zoom inset badge */}
            <g transform="translate(260 66)">
              <rect width="120" height="72" rx="12" fill="#0f172a" fillOpacity="0.72" stroke="#475569" strokeWidth="1" />
              <text x="60" y="16" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">
                Through Telescope
              </text>
              {venusMode === 'midnight' ? (
                <>
                  <text x="60" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#f87171">
                    Below horizon
                  </text>
                  <text x="60" y="56" textAnchor="middle" fontSize="9" fill="#94a3b8">
                    Not visible at midnight
                  </text>
                </>
              ) : (
                <>
                  <circle cx="60" cy="43" r="14" fill="#1e293b" />
                  <path
                    d={
                      venusMode === 'dawn'
                        ? 'M 60 29 A 14 14 0 0 1 60 57 A 6 14 0 0 0 60 29 Z'
                        : 'M 60 29 A 14 14 0 0 0 60 57 A 6 14 0 0 1 60 29 Z'
                    }
                    fill="#fef3c7"
                  />
                  <text x="60" y="66" textAnchor="middle" fontSize="8.5" fill="#fde68a">
                    Shows crescent phase!
                  </text>
                </>
              )}
            </g>

            {/* Ground horizon */}
            <path d="M 0 220 Q 140 212 320 220 T 640 218 L 640 280 L 0 280 Z" fill="#090d16" />

            {/* Below-horizon indicator at midnight */}
            {venusMode === 'midnight' && (
              <g transform="translate(320 250)">
                <circle cx="-120" cy="0" r="6" fill="#fef3c7" fillOpacity="0.35" stroke="#fde68a" strokeDasharray="2 2" />
                <text x="-106" y="4" fontSize="11" fontWeight="700" fill="#fde68a">
                  Venus &amp; Sun are hidden below Earth’s horizon!
                </text>
              </g>
            )}

            <text x="90" y="244" textAnchor="middle" fontSize="11" fontWeight="800" fill={venusMode === 'dawn' ? '#fde047' : '#64748b'}>
              EAST (Dawn)
            </text>
            <text x="320" y="236" textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">
              HORIZON
            </text>
            <text x="550" y="244" textAnchor="middle" fontSize="11" fontWeight="800" fill={venusMode === 'dusk' ? '#fdba74' : '#64748b'}>
              WEST (Dusk)
            </text>
          </svg>
        )}
      </Scene>

      {/* Tab-specific controls */}
      {tab === 'twinkle' && (
        <div className="grid gap-2 sm:grid-cols-[auto_1fr]">
          <div className="flex items-center justify-center">
            <Pill active={playing} onClick={() => setPlaying((v) => !v)}>
              {playing ? 'Pause Motion' : 'Play Motion'}
            </Pill>
          </div>
          <SliderRow
            label="Air Turbulence"
            value={turbulence}
            min={0}
            max={100}
            onChange={setTurbulence}
            displayValue={turbulence < 20 ? 'Calm' : turbulence < 65 ? 'Breezy' : 'Turbulent'}
          />
        </div>
      )}

      {tab === 'reflect' && (
        <div className="flex flex-wrap justify-center gap-2">
          <Pill active={sunOn} onClick={() => setSunOn(true)}>
            Sun Light ON
          </Pill>
          <Pill active={!sunOn} onClick={() => setSunOn(false)}>
            Sun Light OFF
          </Pill>
        </div>
      )}

      {tab === 'venus' && (
        <div className="flex flex-wrap justify-center gap-2">
          <Pill active={venusMode === 'dawn'} onClick={() => setVenusMode('dawn')}>
            East · Before Sunrise (Dawn)
          </Pill>
          <Pill active={venusMode === 'dusk'} onClick={() => setVenusMode('dusk')}>
            West · After Sunset (Dusk)
          </Pill>
          <Pill active={venusMode === 'midnight'} onClick={() => setVenusMode('midnight')}>
            Midnight (Overhead Sky)
          </Pill>
        </div>
      )}
    </LabShell>
  );
}
