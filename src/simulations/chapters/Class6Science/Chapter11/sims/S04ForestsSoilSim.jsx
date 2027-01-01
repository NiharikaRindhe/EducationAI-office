import { useEffect, useId, useRef, useState } from 'react';
import { LabDefs, LabShell, Pill, Scene, SliderRow } from '../../Chapter09/sims/LabUI';

const SOIL_LAYERS = [
  {
    id: 'humus',
    label: 'Floating Humus',
    color: '#3f2e21',
    note: 'Humus (top): dead leaves, twigs and decaying plant matter float on water because they are light. Humus enriches soil with nutrients!',
  },
  {
    id: 'water',
    label: 'Water',
    color: '#7dd3fc',
    note: 'Water clears gradually as fine soil particles sink to the bottom over hours.',
  },
  {
    id: 'clay',
    label: 'Clay & Silt',
    color: '#a16207',
    note: 'Clay & Silt: very tiny, smooth particles settle slowly above the sand layer.',
  },
  {
    id: 'sand',
    label: 'Sand',
    color: '#d9a45b',
    note: 'Sand: coarser, medium-weight grains settle quickly right above the pebbles.',
  },
  {
    id: 'gravel',
    label: 'Gravel & Pebbles',
    color: '#64748b',
    note: 'Gravel & Pebbles (bottom): largest and heaviest pieces sink immediately to the very bottom!',
  },
];

const JAR_PARTICLES = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  kind: i < 10 ? 'gravel' : i < 22 ? 'sand' : i < 34 ? 'clay' : 'humus',
  xSeed: (i * 53 + 17) % 100,
  ySeed: (i * 37 + 29) % 100,
  r: i < 10 ? 5.2 + (i % 3) * 1.1 : i < 22 ? 2.6 + (i % 2) * 0.8 : i < 34 ? 1.8 : 3.2,
}));

export function S04ForestsSoilSim() {
  const uid = useId();
  const [tab, setTab] = useState('erosion'); // 'erosion' | 'jar'

  const [forestIntact, setForestIntact] = useState(true);
  const [rainOn, setRainOn] = useState(true);
  const [movement, setMovement] = useState('chipko');
  const [seenBareRain, setSeenBareRain] = useState(false);

  const [settleTime, setSettleTime] = useState(20); // 0..100
  const [pickedLayer, setPickedLayer] = useState('gravel');
  const [shaking, setShaking] = useState(false);
  const [phase, setPhase] = useState(0);

  const stateRef = useRef({ tab, rainOn, shaking });
  useEffect(() => {
    stateRef.current = { tab, rainOn, shaking };
  }, [tab, rainOn, shaking]);

  useEffect(() => {
    let rafId;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (
        (stateRef.current.tab === 'erosion' && stateRef.current.rainOn) ||
        stateRef.current.shaking
      ) {
        setPhase((p) => (p + dt * 95) % 1000);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  function setForestMode(intact) {
    setForestIntact(intact);
    if (!intact && rainOn) setSeenBareRain(true);
  }

  function handleRainToggle() {
    const next = !rainOn;
    setRainOn(next);
    if (next && !forestIntact) setSeenBareRain(true);
  }

  function shakeJar() {
    setSettleTime(0);
    setShaking(true);
    setTimeout(() => setShaking(false), 650);
  }

  const u = settleTime / 100;
  const activeLayer = SOIL_LAYERS.find((l) => l.id === pickedLayer) ?? SOIL_LAYERS[4];
  const muddyRunoff = rainOn && !forestIntact;
  const clearSeep = rainOn && forestIntact;
  const completed = seenBareRain && settleTime >= 75;

  const timeLabel =
    settleTime === 0
      ? 'Just shaken'
      : settleTime < 30
        ? '5 min'
        : settleTime < 65
          ? '30 min'
          : settleTime < 90
            ? '2 hours'
            : 'Overnight';

  const noteText =
    tab === 'erosion'
      ? muddyRunoff
        ? 'Bare slope! With trees cut down, raindrops strike soil directly and wash muddy topsoil into the stream (high erosion).'
        : clearSeep
          ? 'Forest intact! Interlocking roots grip the soil, slow rainwater, and keep runoff water clean and clear.'
          : movement === 'chipko'
            ? 'Chipko Movement: villagers in Uttarakhand hugged trees to protect forests from being cut down.'
            : 'Van Mahotsav: an annual tree-planting festival in India celebrating green cover and forest renewal.'
      : `${activeLayer.label}: ${activeLayer.note}`;

  const shakeX = shaking ? Math.sin(phase * 1.1) * 7 : 0;

  return (
    <LabShell
      question="How do forest roots protect soil, and what layers settle in a soil-water jar?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'erosion'} onClick={() => setTab('erosion')}>
          Forest Roots &amp; Erosion
        </Pill>
        <Pill active={tab === 'jar'} onClick={() => setTab('jar')}>
          Soil-Jar Settling Test
        </Pill>
      </div>

      {tab === 'erosion' ? (
        <>
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill active={forestIntact} onClick={() => setForestMode(true)}>
              Forest Intact
            </Pill>
            <Pill active={!forestIntact} onClick={() => setForestMode(false)}>
              Trees Cut Down
            </Pill>
            <Pill active={rainOn} onClick={handleRainToggle}>
              Heavy Rain: {rainOn ? 'ON' : 'OFF'}
            </Pill>
            <Pill active={movement === 'chipko'} onClick={() => setMovement('chipko')}>
              Chipko Movement
            </Pill>
            <Pill active={movement === 'van'} onClick={() => setMovement('van')}>
              Van Mahotsav
            </Pill>
          </div>

          <Scene>
            <svg viewBox="0 0 640 272" className="h-[250px] w-full sm:h-[290px]">
              <LabDefs prefix={uid} />
              <defs>
                <linearGradient id={`${uid}-esky`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={rainOn ? '#64748b' : '#bae6fd'} />
                  <stop offset="100%" stopColor={rainOn ? '#cbd5e1' : '#e0f2fe'} />
                </linearGradient>
              </defs>
              <rect width="640" height="272" fill={`url(#${uid}-esky)`} />

              <g transform="translate(150 30)" fill={rainOn ? '#475569' : '#f8fafc'} opacity="0.9">
                <ellipse cx="0" cy="0" rx="64" ry="20" />
                <ellipse cx="48" cy="-7" rx="46" ry="18" />
                <ellipse cx="-42" cy="-5" rx="38" ry="15" />
                <ellipse cx="220" cy="2" rx="66" ry="20" />
                <ellipse cx="268" cy="-8" rx="46" ry="17" />
              </g>

              {rainOn &&
                Array.from({ length: 28 }, (_, i) => {
                  const x = 40 + i * 20;
                  const y = 38 + ((i * 27 + phase * 1.6) % 184);
                  return (
                    <line
                      key={i}
                      x1={x}
                      y1={y}
                      x2={x - 5}
                      y2={y + 13}
                      stroke="#38bdf8"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      opacity="0.78"
                    />
                  );
                })}

              <path d="M 0 118 L 410 198 L 462 212 V 272 H 0 Z" fill="#92400e" />
              <path d="M 0 118 L 410 198 L 410 226 L 0 164 Z" fill={forestIntact ? '#78350f' : '#a16207'} />
              <path d="M 0 118 L 410 198 L 410 206 L 0 128 Z" fill={forestIntact ? '#22c55e' : '#b45309'} />
              <path d="M 0 164 L 410 226 V 272 H 0 Z" fill="#57534e" />

              {forestIntact ? (
                <g>
                  {[86, 178, 272, 352].map((tx, idx) => {
                    const ty = 136 + idx * 17.5;
                    return (
                      <g key={tx} transform={`translate(${tx} ${ty})`}>
                        <g stroke="#d6b38c" strokeWidth="2.1" fill="none" strokeLinecap="round" opacity="0.88">
                          <path d="M 0 4 Q -14 22 -30 34" />
                          <path d="M 0 4 Q 4 24 -8 42" />
                          <path d="M 0 4 Q 18 20 34 32" />
                          <path d="M -12 18 Q -18 28 -14 38" />
                          <path d="M 12 18 Q 22 26 20 38" />
                        </g>
                        <rect x="-7" y="-54" width="14" height="58" rx="3" fill="#7c2d12" />
                        <circle cx="0" cy="-64" r="28" fill="#15803d" />
                        <circle cx="-18" cy="-54" r="19" fill="#16a34a" />
                        <circle cx="18" cy="-54" r="19" fill="#16a34a" />
                        <circle cx="0" cy="-78" r="18" fill="#22c55e" />
                      </g>
                    );
                  })}

                  <path d="M 128 52 Q 134 46 140 52 Q 146 46 152 52" fill="none" stroke="#1e293b" strokeWidth="2" />
                  <path d="M 224 44 Q 229 39 234 44 Q 239 39 244 44" fill="none" stroke="#1e293b" strokeWidth="2" />

                  <g transform="translate(226 156)">
                    <ellipse cx="0" cy="0" rx="16" ry="8" fill="#b45309" />
                    <line x1="-10" y1="6" x2="-12" y2="18" stroke="#78350f" strokeWidth="2.6" />
                    <line x1="-3" y1="6" x2="-3" y2="18" stroke="#78350f" strokeWidth="2.6" />
                    <line x1="6" y1="6" x2="7" y2="18" stroke="#78350f" strokeWidth="2.6" />
                    <line x1="11" y1="6" x2="12" y2="18" stroke="#78350f" strokeWidth="2.6" />
                    <circle cx="15" cy="-10" r="6" fill="#d97706" />
                    <line x1="14" y1="-16" x2="12" y2="-23" stroke="#78350f" strokeWidth="1.6" />
                    <line x1="17" y1="-16" x2="21" y2="-22" stroke="#78350f" strokeWidth="1.6" />
                    <circle cx="17" cy="-11" r="1.2" fill="#0f172a" />
                  </g>

                  <text x="112" y="218" fontSize="10" fontWeight="800" fill="#fef3c7">
                    Interlocking roots hold soil firmly!
                  </text>
                </g>
              ) : (
                <g>
                  {[86, 178, 272, 352].map((tx, idx) => {
                    const ty = 136 + idx * 17.5;
                    return (
                      <g key={tx} transform={`translate(${tx} ${ty})`}>
                        <rect x="-8" y="-12" width="16" height="16" rx="2" fill="#7c2d12" />
                        <ellipse cx="0" cy="-12" rx="8" ry="3.2" fill="#f5d0a9" />
                      </g>
                    );
                  })}
                  {muddyRunoff && (
                    <g>
                      <path
                        d="M 48 128 L 418 202"
                        stroke="#78350f"
                        strokeWidth="6"
                        strokeDasharray="12 8"
                        strokeDashoffset={-phase * 0.9}
                        opacity="0.85"
                      />
                      <circle cx="384" cy="196" r="4" fill="#78350f" />
                      <circle cx="398" cy="200" r="5" fill="#92400e" />
                      <text x="200" y="138" fontSize="11" fontWeight="800" fill="#fef2f2">
                        Muddy topsoil washing away!
                      </text>
                    </g>
                  )}
                  <text x="112" y="218" fontSize="10" fontWeight="800" fill="#fed7aa">
                    No deep roots — soil is unprotected!
                  </text>
                </g>
              )}

              <g transform="translate(454 198)">
                <rect x="0" y="14" width="186" height="60" fill={forestIntact ? '#7dd3fc' : '#78350f'} />
                <rect
                  x="0"
                  y="14"
                  width="186"
                  height="60"
                  fill={forestIntact ? `url(#${uid}-water)` : `url(#${uid}-mud)`}
                  opacity="0.92"
                />
                {(muddyRunoff || clearSeep) && (
                  <path
                    d="M -18 6 Q 16 12 46 28"
                    fill="none"
                    stroke={forestIntact ? '#bae6fd' : '#b45309'}
                    strokeWidth="6"
                    strokeDasharray="8 6"
                    strokeDashoffset={-phase * 0.9}
                  />
                )}
                <text x="93" y="42" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
                  {forestIntact ? 'Clear Runoff Water' : 'Muddy Runoff Water'}
                </text>
                <text x="93" y="57" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#f1f5f9">
                  {forestIntact ? 'Low Soil Erosion ✓' : 'High Soil Erosion!'}
                </text>
              </g>

              <rect x="14" y="244" width="424" height="22" rx="11" fill="#0f766e" opacity="0.93" />
              <text x="226" y="259" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                {movement === 'chipko'
                  ? 'Chipko Movement: villagers hugged trees in Uttarakhand to save forests'
                  : 'Van Mahotsav: annual festival encouraging saplings & green cover'}
              </text>
            </svg>
          </Scene>
        </>
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill active={shaking} onClick={shakeJar}>
              Shake Jar!
            </Pill>
            {SOIL_LAYERS.map((l) => (
              <Pill key={l.id} active={pickedLayer === l.id} onClick={() => setPickedLayer(l.id)}>
                {l.label}
              </Pill>
            ))}
          </div>

          <Scene>
            <svg viewBox="0 0 640 264" className="h-[245px] w-full sm:h-[285px]">
              <LabDefs prefix={uid} />
              <rect width="640" height="264" fill="#f8fafc" />
              <rect x="0" y="228" width="640" height="36" fill="#e2e8f0" />

              <g transform={`translate(${184 + shakeX} 26)`}>
                <rect x="-46" y="-8" width="92" height="16" rx="4" fill="#475569" stroke="#1e293b" strokeWidth="1.5" />
                <rect x="-56" y="8" width="112" height="196" rx="14" fill="#ffffff" stroke="#64748b" strokeWidth="2.4" />

                <rect
                  x="-52"
                  y="34"
                  width="104"
                  height="166"
                  rx="10"
                  fill={u < 0.25 ? '#92400e' : u < 0.65 ? '#b49065' : '#bae6fd'}
                  opacity={u < 0.25 ? 0.85 : u < 0.65 ? 0.68 : 0.78}
                />

                {u > 0.2 && (
                  <g opacity={Math.min(1, (u - 0.15) * 1.4)}>
                    <rect x="-52" y={200 - u * 26} width="104" height={u * 26} rx="6" fill="#64748b" />
                    <rect x="-52" y={200 - u * 54} width="104" height={u * 28} fill="#d9a45b" />
                    <rect x="-52" y={200 - u * 80} width="104" height={u * 26} fill="#a16207" />
                    <rect x="-52" y="34" width="104" height={4 + u * 8} fill="#3f2e21" />
                  </g>
                )}

                {JAR_PARTICLES.map((pt) => {
                  const baseX = -44 + (pt.xSeed / 100) * 88;
                  const mixedY = 44 + (pt.ySeed / 100) * 144 + Math.sin(phase * 0.4 + pt.id) * (shaking ? 10 : 2 * (1 - u));
                  const targetY =
                    pt.kind === 'gravel'
                      ? 182 + (pt.ySeed % 14)
                      : pt.kind === 'sand'
                        ? 152 + (pt.ySeed % 20)
                        : pt.kind === 'clay'
                          ? 126 + (pt.ySeed % 20)
                          : 38 + (pt.ySeed % 8);
                  const speed =
                    pt.kind === 'gravel'
                      ? Math.min(1, u * 2.2)
                      : pt.kind === 'sand'
                        ? Math.min(1, u * 1.6)
                        : pt.kind === 'clay'
                          ? Math.min(1, u * 1.15)
                          : Math.min(1, u * 1.4);
                  const cy = mixedY + (targetY - mixedY) * speed;
                  const fill =
                    pt.kind === 'gravel'
                      ? '#475569'
                      : pt.kind === 'sand'
                        ? '#f5d08a'
                        : pt.kind === 'clay'
                          ? '#78350f'
                          : '#292524';
                  return <circle key={pt.id} cx={baseX} cy={cy} r={pt.r} fill={fill} opacity={pt.kind === 'clay' ? 0.72 : 0.92} />;
                })}

                <rect x="-56" y="8" width="112" height="196" rx="14" fill={`url(#${uid}-glass)`} pointerEvents="none" />
                <text x="0" y="222" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b">
                  Soil + Water Jar ({timeLabel})
                </text>
              </g>

              <g transform="translate(310 38)">
                <text x="0" y="10" fontSize="12" fontWeight="800" fill="#0f172a">
                  Layers (Top → Bottom)
                </text>
                {SOIL_LAYERS.map((l, idx) => {
                  const y = 26 + idx * 36;
                  const active = pickedLayer === l.id;
                  return (
                    <g
                      key={l.id}
                      transform={`translate(0 ${y})`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setPickedLayer(l.id)}
                    >
                      <line
                        x1="-68"
                        y1="14"
                        x2="-4"
                        y2="14"
                        stroke={active ? '#0f766e' : '#94a3b8'}
                        strokeWidth={active ? 2 : 1.2}
                        strokeDasharray="4 3"
                      />
                      <rect
                        width="286"
                        height="29"
                        rx="8"
                        fill={active ? '#f0fdfa' : '#ffffff'}
                        stroke={active ? '#0f766e' : '#cbd5e1'}
                        strokeWidth={active ? 1.8 : 1.1}
                      />
                      <rect x="8" y="6" width="16" height="17" rx="4" fill={l.color} />
                      <text x="32" y="18.5" fontSize="11.5" fontWeight="700" fill="#0f172a">
                        {idx + 1}. {l.label}
                      </text>
                      <text x="276" y="18.5" textAnchor="end" fontSize="9.5" fontWeight="600" fill="#64748b">
                        {l.id === 'humus'
                          ? 'Floats'
                          : l.id === 'water'
                            ? 'Clears'
                            : l.id === 'clay'
                              ? 'Lightest sink'
                              : l.id === 'sand'
                                ? 'Medium'
                                : 'Heaviest'}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </Scene>

          <SliderRow
            label="Settling Time"
            value={settleTime}
            min={0}
            max={100}
            step={1}
            onChange={setSettleTime}
            displayValue={timeLabel}
          />
        </>
      )}
    </LabShell>
  );
}
