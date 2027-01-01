import { useEffect, useId, useRef, useState } from 'react';
import { LabDefs, LabShell, Pill, Scene, SliderRow } from '../../Chapter09/sims/LabUI';

const GASES = [
  {
    id: 'nitrogen',
    label: 'Nitrogen',
    pct: '78%',
    count: 78,
    color: '#64748b',
    light: '#f1f5f9',
    border: '#475569',
    role: 'Makes up most of air. Dilutes oxygen so fires stay gentle, and helps plants make nutrients through soil microbes.',
  },
  {
    id: 'oxygen',
    label: 'Oxygen',
    pct: '21%',
    count: 21,
    color: '#0ea5e9',
    light: '#e0f2fe',
    border: '#0284c7',
    role: 'Essential for breathing in humans and animals, and needed for fuels and candles to burn.',
  },
  {
    id: 'other',
    label: 'Other gases',
    pct: '1%',
    count: 1,
    color: '#f59e0b',
    light: '#fef3c7',
    border: '#d97706',
    role: 'Includes carbon dioxide (CO₂) used by plants for photosynthesis, argon, water vapour, and tiny traces of dust.',
  },
];

const WIND_FARMS = [
  {
    id: 'muppandal',
    label: 'Muppandal (TN)',
    state: 'Tamil Nadu',
    note: 'Muppandal Wind Farm (Tamil Nadu): one of India’s largest clusters of wind turbines near the southern hills.',
  },
  {
    id: 'jaisalmer',
    label: 'Jaisalmer (RJ)',
    state: 'Rajasthan',
    note: 'Jaisalmer Wind Park (Rajasthan): steady desert winds spin rows of tall turbines across open plains.',
  },
  {
    id: 'brahmanvel',
    label: 'Brahmanvel (MH)',
    state: 'Maharashtra',
    note: 'Brahmanvel Wind Farm (Maharashtra): turbines along breezy ridges generate clean electricity without smoke.',
  },
];

function gasForIndex(i) {
  if (i < 78) return 'nitrogen';
  if (i < 99) return 'oxygen';
  return 'other';
}

export function S01AirAndWindSim() {
  const uid = useId();
  const [tab, setTab] = useState('gases');
  const [selectedGas, setSelectedGas] = useState('all');
  const [seenGases, setSeenGases] = useState({ nitrogen: false, oxygen: false, other: false });

  const [windSpeed, setWindSpeed] = useState(4);
  const [farm, setFarm] = useState('muppandal');
  const [usedWind, setUsedWind] = useState(false);

  const [rotorAngle, setRotorAngle] = useState(0);
  const [drift, setDrift] = useState(0);
  const speedRef = useRef(windSpeed);
  const angleRef = useRef(0);
  const driftRef = useRef(0);

  useEffect(() => {
    speedRef.current = windSpeed;
  }, [windSpeed]);

  useEffect(() => {
    if (tab !== 'wind') return undefined;
    let rafId;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const ws = speedRef.current;
      if (ws > 0) {
        angleRef.current = (angleRef.current + ws * 52 * dt) % 360;
        driftRef.current = (driftRef.current + (12 + ws * 26) * dt) % 640;
        setRotorAngle(angleRef.current);
        setDrift(driftRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [tab]);

  function pickGas(id) {
    setSelectedGas(id);
    if (id !== 'all') {
      setSeenGases((prev) => ({ ...prev, [id]: true }));
    }
  }

  function handleWindChange(v) {
    setWindSpeed(v);
    if (v >= 5) setUsedWind(true);
  }

  const activeGas = GASES.find((g) => g.id === selectedGas) ?? null;
  const activeFarm = WIND_FARMS.find((f) => f.id === farm) ?? WIND_FARMS[0];
  const lightsOn = windSpeed >= 2;
  const lightLevel = Math.min(1, Math.max(0, (windSpeed - 1) / 7));
  const completed =
    seenGases.nitrogen && seenGases.oxygen && seenGases.other && usedWind;

  const windLabel =
    windSpeed === 0
      ? 'Calm (0)'
      : windSpeed <= 3
        ? `Gentle (${windSpeed})`
        : windSpeed <= 6
          ? `Breezy (${windSpeed})`
          : `Strong (${windSpeed})`;

  const noteText =
    tab === 'gases'
      ? activeGas
        ? `${activeGas.label} (${activeGas.pct} · ${activeGas.count}/100 cells): ${activeGas.role}`
        : 'Tap Nitrogen, Oxygen, or Other gases (or any cell in the 10×10 grid) to spotlight its share and role.'
      : windSpeed === 0
        ? 'Calm air: turbine blades and firki stay still, and the house lights are OFF. Slide Wind Speed up!'
        : `${activeFarm.note} At wind speed ${windSpeed}, ${lightsOn ? 'electricity lights up the house!' : 'wind is too gentle to light the bulb yet.'}`;

  return (
    <LabShell
      question="What is air made of, and how can moving air (wind) do useful work?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'gases'} onClick={() => setTab('gases')}>
          Air Gases (10×10 Grid)
        </Pill>
        <Pill active={tab === 'wind'} onClick={() => setTab('wind')}>
          Wind Turbine &amp; Firki
        </Pill>
      </div>

      {tab === 'gases' ? (
        <>
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill active={selectedGas === 'all'} onClick={() => pickGas('all')}>
              All Gases
            </Pill>
            {GASES.map((g) => (
              <Pill key={g.id} active={selectedGas === g.id} onClick={() => pickGas(g.id)}>
                {g.label} {g.pct} {seenGases[g.id] ? '✓' : ''}
              </Pill>
            ))}
          </div>

          <Scene>
            <svg viewBox="0 0 640 272" className="h-[250px] w-full sm:h-[290px]">
              <defs>
                <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f0f9ff" />
                  <stop offset="100%" stopColor="#f8fafc" />
                </linearGradient>
              </defs>
              <rect width="640" height="272" fill={`url(#${uid}-bg)`} />

              <text x="160" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
                10 × 10 Grid = 100 Parts of Air
              </text>

              <rect
                x="44"
                y="34"
                width="232"
                height="226"
                rx="12"
                fill="#ffffff"
                stroke="#cbd5e1"
                strokeWidth="1.5"
              />

              {Array.from({ length: 100 }, (_, i) => {
                const col = i % 10;
                const row = Math.floor(i / 10);
                const gId = gasForIndex(i);
                const g = GASES.find((item) => item.id === gId);
                const isActive = selectedGas === 'all' || selectedGas === gId;
                const x = 55 + col * 21;
                const y = 45 + row * 20.5;
                return (
                  <g key={i} style={{ cursor: 'pointer' }} onClick={() => pickGas(gId)}>
                    <rect
                      x={x}
                      y={y}
                      width="18.5"
                      height="18"
                      rx="3.5"
                      fill={g.color}
                      opacity={isActive ? 1 : 0.16}
                      stroke={selectedGas === gId ? g.border : '#ffffff'}
                      strokeWidth={selectedGas === gId ? 1.6 : 0.6}
                    />
                    {gId === 'other' && (
                      <circle
                        cx={x + 9.25}
                        cy={y + 9}
                        r="2.4"
                        fill="#ffffff"
                        opacity={isActive ? 0.95 : 0.3}
                      />
                    )}
                  </g>
                );
              })}

              <g transform="translate(306 34)">
                <rect width="302" height="226" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="18" y="26" fontSize="13" fontWeight="800" fill="#0f172a">
                  Composition of Air (Approx.)
                </text>

                <rect x="18" y="38" width="266" height="16" rx="8" fill="#e2e8f0" />
                <rect x="18" y="38" width={266 * 0.78} height="16" rx="8" fill="#64748b" />
                <rect x={18 + 266 * 0.78 - 3} y="38" width={266 * 0.21} height="16" fill="#0ea5e9" />
                <rect x={18 + 266 * 0.99 - 2} y="38" width="6" height="16" rx="3" fill="#f59e0b" />

                {GASES.map((g, idx) => {
                  const rowY = 72 + idx * 48;
                  const hi = selectedGas === g.id;
                  return (
                    <g
                      key={g.id}
                      transform={`translate(16 ${rowY})`}
                      onClick={() => pickGas(g.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <rect
                        width="270"
                        height="40"
                        rx="9"
                        fill={hi ? g.light : '#f8fafc'}
                        stroke={hi ? g.border : '#e2e8f0'}
                        strokeWidth={hi ? 1.8 : 1}
                      />
                      <rect x="10" y="11" width="18" height="18" rx="4" fill={g.color} />
                      <text x="36" y="20" fontSize="12" fontWeight="800" fill="#0f172a">
                        {g.label}
                      </text>
                      <text x="36" y="33" fontSize="9.5" fill="#475569">
                        {g.id === 'nitrogen'
                          ? 'Dilutes O₂ · supports plant nutrients'
                          : g.id === 'oxygen'
                            ? 'Breathing · burning'
                            : 'CO₂ (photosynthesis), argon, vapour'}
                      </text>
                      <text x="258" y="25" textAnchor="end" fontSize="13.5" fontWeight="800" fill={g.border}>
                        {g.pct}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </Scene>
        </>
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-1.5">
            {WIND_FARMS.map((f) => (
              <Pill key={f.id} active={farm === f.id} onClick={() => setFarm(f.id)}>
                {f.label}
              </Pill>
            ))}
          </div>

          <Scene>
            <svg viewBox="0 0 640 264" className="h-[245px] w-full sm:h-[285px]">
              <LabDefs prefix={uid} />
              <defs>
                <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#bae6fd" />
                  <stop offset="70%" stopColor="#e0f2fe" />
                  <stop offset="100%" stopColor="#f0f9ff" />
                </linearGradient>
                <linearGradient id={`${uid}-hill`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#86efac" />
                  <stop offset="100%" stopColor="#22c55e" />
                </linearGradient>
                <radialGradient id={`${uid}-glow`}>
                  <stop offset="0%" stopColor="#fde047" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="640" height="264" fill={`url(#${uid}-sky)`} />

              <g transform={`translate(${(drift * 0.45) % 720 - 60} 42)`} opacity="0.88">
                <ellipse cx="0" cy="0" rx="28" ry="13" fill="#ffffff" />
                <ellipse cx="20" cy="-6" rx="20" ry="12" fill="#ffffff" />
                <ellipse cx="-18" cy="-3" rx="17" ry="10" fill="#ffffff" />
              </g>
              <g transform={`translate(${(drift * 0.3 + 310) % 720 - 60} 62)`} opacity="0.72">
                <ellipse cx="0" cy="0" rx="22" ry="10" fill="#ffffff" />
                <ellipse cx="16" cy="-5" rx="16" ry="9" fill="#ffffff" />
              </g>

              {windSpeed > 0 &&
                [46, 84, 120, 152, 184].map((wy, idx) => {
                  const sx = ((drift * (0.9 + (idx % 3) * 0.18) + idx * 140) % 680) - 40;
                  const len = 28 + windSpeed * 6;
                  return (
                    <path
                      key={wy}
                      d={`M ${sx} ${wy} Q ${sx + len * 0.5} ${wy - 4} ${sx + len} ${wy}`}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth={windSpeed > 6 ? 2.6 : 1.8}
                      strokeLinecap="round"
                      opacity={0.45 + windSpeed * 0.05}
                    />
                  );
                })}

              <path d="M 0 218 Q 160 156 320 202 Q 490 240 640 192 V 264 H 0 Z" fill="#4ade80" opacity="0.65" />
              <path d="M 0 228 Q 190 196 360 222 Q 520 246 640 216 V 264 H 0 Z" fill={`url(#${uid}-hill)`} />

              <g transform="translate(88 216)">
                <path d="M -2.5 0 L -1.5 -52 H 1.5 L 2.5 0 Z" fill="#92400e" />
                <g transform={`translate(0 -54) rotate(${rotorAngle * 1.45})`}>
                  {['#ef4444', '#facc15', '#3b82f6', '#10b981'].map((col, idx) => (
                    <g key={col} transform={`rotate(${idx * 90})`}>
                      <path d="M 0 0 L -14 -4 L -18 -20 L 0 -10 Z" fill={col} stroke="#ffffff" strokeWidth="1" />
                    </g>
                  ))}
                  <circle r="3.5" fill="#1e293b" />
                </g>
                <text y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="#14532d">
                  Paper Firki
                </text>
              </g>

              <g transform="translate(226 198)" opacity="0.52">
                <path d="M -3 0 L -1.5 -70 H 1.5 L 3 0 Z" fill="#cbd5e1" />
                <g transform={`translate(0 -70) rotate(${rotorAngle * 0.85 + 35})`}>
                  {[0, 120, 240].map((a) => (
                    <path key={a} transform={`rotate(${a})`} d="M 0 0 Q -4 -14 -1.5 -34 Q 3 -26 2 -3 Z" fill="#f1f5f9" />
                  ))}
                  <circle r="3.5" fill="#64748b" />
                </g>
              </g>

              <path
                d="M 304 206 C 345 218 415 218 456 202"
                fill="none"
                stroke={lightsOn ? '#f59e0b' : '#475569'}
                strokeWidth="3"
                strokeDasharray={lightsOn ? '6 5' : 'none'}
                strokeDashoffset={lightsOn ? -drift * 0.6 : 0}
              />

              <g transform="translate(300 206)">
                <path d="M -10 0 L -4 -116 H 4 L 10 0 Z" fill={`url(#${uid}-steel)`} stroke="#64748b" strokeWidth="1" />
                <rect x="-13" y="-6" width="26" height="8" rx="3" fill="#64748b" />
                <g transform={`translate(0 -116) rotate(${rotorAngle})`}>
                  {[0, 120, 240].map((a) => (
                    <g key={a} transform={`rotate(${a})`}>
                      <path
                        d="M 0 0 Q -9 -22 -3.5 -64 Q 5 -52 3.5 -6 Z"
                        fill="#f8fafc"
                        stroke="#475569"
                        strokeWidth="1.2"
                      />
                    </g>
                  ))}
                  <circle r="8.5" fill="#0f766e" stroke="#f8fafc" strokeWidth="2" />
                </g>
              </g>

              <g transform="translate(492 214)">
                {lightsOn && (
                  <circle cx="0" cy="-64" r={16 + lightLevel * 18} fill={`url(#${uid}-glow)`} opacity={0.35 + lightLevel * 0.65} />
                )}
                <line x1="0" y1="-56" x2="0" y2="-64" stroke="#334155" strokeWidth="2" />
                <circle
                  cx="0"
                  cy="-66"
                  r="6"
                  fill={lightsOn ? '#fde047' : '#cbd5e1'}
                  stroke={lightsOn ? '#ca8a04' : '#64748b'}
                  strokeWidth="1.2"
                />
                <rect x="-42" y="-44" width="84" height="44" rx="2" fill="#fef3c7" stroke="#92400e" strokeWidth="1.6" />
                <polygon points="-50,-42 0,-74 50,-42" fill="#b45309" stroke="#78350f" strokeWidth="1.4" />
                <rect x="-10" y="-26" width="20" height="26" rx="2" fill="#78350f" />
                <rect
                  x="-32"
                  y="-30"
                  width="16"
                  height="16"
                  rx="2"
                  fill={lightsOn ? '#fef08a' : '#94a3b8'}
                  stroke="#78350f"
                  strokeWidth="1.2"
                  opacity={lightsOn ? 0.55 + lightLevel * 0.45 : 0.8}
                />
                <rect
                  x="16"
                  y="-30"
                  width="16"
                  height="16"
                  rx="2"
                  fill={lightsOn ? '#fef08a' : '#94a3b8'}
                  stroke="#78350f"
                  strokeWidth="1.2"
                  opacity={lightsOn ? 0.55 + lightLevel * 0.45 : 0.8}
                />
                <text y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="#14532d">
                  {lightsOn ? 'House Lights ON' : 'Lights OFF'}
                </text>
              </g>

              <rect x="14" y="238" width="612" height="20" rx="10" fill="#0f766e" opacity="0.92" />
              <text x="320" y="252" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                India’s Major Wind Farms: Muppandal (TN) · Jaisalmer (RJ) · Brahmanvel (MH) — active: {activeFarm.label}
              </text>
            </svg>
          </Scene>

          <SliderRow
            label="Wind Speed"
            value={windSpeed}
            min={0}
            max={10}
            step={1}
            onChange={handleWindChange}
            displayValue={windLabel}
          />
        </>
      )}
    </LabShell>
  );
}
