import { useEffect, useId, useRef, useState } from 'react';
import { LabDefs, LabShell, Pill, Scene } from '../../Chapter09/sims/LabUI';

const WATER_PARTS = [
  {
    id: 'ocean',
    label: 'Salty Oceans (~97%)',
    color: '#0369a1',
    note: 'Most of Earth’s water is salty ocean and sea water — great for marine life, but not directly usable for drinking or farming.',
  },
  {
    id: 'locked',
    label: 'Glaciers & Deep Underground',
    color: '#38bdf8',
    note: 'Most of Earth’s freshwater is locked in ice caps/glaciers or deep underground, so it is hard to reach.',
  },
  {
    id: 'usable',
    label: 'Usable Surface Freshwater',
    color: '#10b981',
    note: 'Only a tiny fraction of Earth’s water is easily accessible freshwater in rivers, lakes, and ponds — so conserve every drop!',
  },
];

export function S02WaterHarvestSim() {
  const uid = useId();
  const [tab, setTab] = useState('dist'); // 'dist' | 'harvest' | 'bawadi'
  const [pickedPart, setPickedPart] = useState('usable');

  const [rainOn, setRainOn] = useState(true);
  const [gutterConnected, setGutterConnected] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [tankLevel, setTankLevel] = useState(14);
  const [bawadiLevel, setBawadiLevel] = useState(32);
  const [phase, setPhase] = useState(0);

  const stateRef = useRef({ tab, rainOn, gutterConnected, filterOpen });
  useEffect(() => {
    stateRef.current = { tab, rainOn, gutterConnected, filterOpen };
  }, [tab, rainOn, gutterConnected, filterOpen]);

  useEffect(() => {
    let rafId;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = stateRef.current;
      if (s.rainOn && (s.tab === 'harvest' || s.tab === 'bawadi')) {
        setPhase((p) => (p + dt * 110) % 1000);
        if (s.tab === 'harvest' && s.gutterConnected && s.filterOpen) {
          setTankLevel((lvl) => (lvl < 100 ? Math.min(100, lvl + dt * 9) : 100));
        }
        if (s.tab === 'bawadi') {
          setBawadiLevel((lvl) => (lvl < 92 ? Math.min(92, lvl + dt * 6) : 92));
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const harvesting = rainOn && gutterConnected && filterOpen;
  const blockedAtFilter = rainOn && gutterConnected && !filterOpen;
  const spillingOffRoof = rainOn && !gutterConnected;
  const activePart = WATER_PARTS.find((p) => p.id === pickedPart) ?? WATER_PARTS[2];
  const completed = tankLevel >= 65 && tab === 'harvest';

  const noteText =
    tab === 'dist'
      ? activePart.note
      : tab === 'bawadi'
        ? 'Bawadi / Vav (Stepwell): traditional stone steps collect both rain and seeping groundwater through porous stone linings.'
        : harvesting
          ? `Harvesting rainwater! Rain flows down the OUTER gutter pipe → gravel/sand filter → underground tank (${Math.round(tankLevel)}%). Store for plants & recharge; purify before drinking.`
          : blockedAtFilter
            ? 'Gutter is connected, but the filter valve is CLOSED — water backs up above the filter. Tap "Open Filter"!'
            : spillingOffRoof
              ? 'Rain is splashing off the roof edge! Tap "Connect Gutter Pipe" to guide rainwater into the filter and storage tank.'
              : 'Toggle Rain ON, connect the gutter pipe, and open the filter to fill the underground storage tank.';

  const tankFillPx = (tankLevel / 100) * 66;
  const bawadiFillPx = (bawadiLevel / 100) * 76;

  return (
    <LabShell
      question="How much freshwater is available on Earth, and how can we harvest rainwater?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'dist'} onClick={() => setTab('dist')}>
          How Much Freshwater?
        </Pill>
        <Pill active={tab === 'harvest'} onClick={() => setTab('harvest')}>
          Rooftop Rainwater Harvesting
        </Pill>
        <Pill active={tab === 'bawadi'} onClick={() => setTab('bawadi')}>
          Bawadi / Stepwell
        </Pill>
      </div>

      {tab === 'dist' && (
        <>
          <div className="flex flex-wrap justify-center gap-1.5">
            {WATER_PARTS.map((p) => (
              <Pill key={p.id} active={pickedPart === p.id} onClick={() => setPickedPart(p.id)}>
                {p.label}
              </Pill>
            ))}
          </div>

          <Scene>
            <svg viewBox="0 0 640 264" className="h-[245px] w-full sm:h-[285px]">
              <defs>
                <radialGradient id={`${uid}-ocean`} cx="35%" cy="32%" r="70%">
                  <stop offset="0%" stopColor="#7dd3fc" />
                  <stop offset="45%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#0c4a6e" />
                </radialGradient>
                <clipPath id={`${uid}-globeClip`}>
                  <circle cx="132" cy="126" r="88" />
                </clipPath>
              </defs>
              <rect width="640" height="264" fill="#f8fafc" />

              <circle cx="132" cy="126" r="95" fill="#e0f2fe" />
              <circle cx="132" cy="126" r="88" fill={`url(#${uid}-ocean)`} />
              <g clipPath={`url(#${uid}-globeClip)`}>
                <path
                  d="M 78 66 Q 112 52 132 76 L 122 108 L 142 122 L 126 146 L 116 178 L 96 154 L 102 124 L 74 102 Z"
                  fill="#4ade80"
                  opacity="0.92"
                />
                <path
                  d="M 156 88 Q 186 80 202 108 L 194 140 L 174 150 L 160 128 L 164 104 Z"
                  fill="#22c55e"
                  opacity="0.92"
                />
                <path d="M 140 164 Q 156 156 170 172 L 160 186 L 144 178 Z" fill="#86efac" opacity="0.9" />
                <ellipse cx="132" cy="126" rx="88" ry="26" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.28" />
              </g>
              <circle cx="132" cy="126" r="88" fill="none" stroke="#0369a1" strokeWidth="1.5" />
              <text x="132" y="238" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">
                ~2/3 Ocean Water · ~1/3 Land
              </text>
              <text x="132" y="253" textAnchor="middle" fontSize="9.5" fill="#64748b">
                (Surface area view, not volume)
              </text>

              <g transform="translate(262 28)">
                <text x="0" y="12" fontSize="12" fontWeight="800" fill="#0f172a">
                  1. All Water on Earth
                </text>
                <g style={{ cursor: 'pointer' }} onClick={() => setPickedPart('ocean')}>
                  <rect
                    x="0"
                    y="24"
                    width="342"
                    height="38"
                    rx="8"
                    fill="#0369a1"
                    stroke={pickedPart === 'ocean' ? '#0f172a' : 'none'}
                    strokeWidth="2.5"
                  />
                  <text x="16" y="48" fontSize="12" fontWeight="700" fill="#ffffff">
                    ~97% Salty Oceans &amp; Seas
                  </text>
                </g>
                <rect x="331" y="24" width="12" height="38" rx="4" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.4" />
                <text x="342" y="76" textAnchor="end" fontSize="10" fontWeight="700" fill="#0284c7">
                  Tiny sliver = Freshwater
                </text>

                <path
                  d="M 332 64 L 0 112 M 342 64 L 342 112"
                  stroke="#94a3b8"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />

                <text x="0" y="102" fontSize="12" fontWeight="800" fill="#0f172a">
                  2. Zoom Into That Tiny Freshwater Sliver
                </text>
                <g style={{ cursor: 'pointer' }} onClick={() => setPickedPart('locked')}>
                  <rect
                    x="0"
                    y="112"
                    width="224"
                    height="38"
                    rx="8"
                    fill="#38bdf8"
                    stroke={pickedPart === 'locked' ? '#0f172a' : 'none'}
                    strokeWidth="2.5"
                  />
                  <text x="112" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">
                    Glaciers &amp; Ice Caps
                  </text>
                  <rect
                    x="228"
                    y="112"
                    width="96"
                    height="38"
                    rx="8"
                    fill="#0ea5e9"
                    stroke={pickedPart === 'locked' ? '#0f172a' : 'none'}
                    strokeWidth="2.5"
                  />
                  <text x="276" y="129" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                    Deep
                  </text>
                  <text x="276" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#e0f2fe">
                    Groundwater
                  </text>
                </g>

                <g style={{ cursor: 'pointer' }} onClick={() => setPickedPart('usable')}>
                  <rect
                    x="328"
                    y="112"
                    width="15"
                    height="38"
                    rx="5"
                    fill="#10b981"
                    stroke={pickedPart === 'usable' ? '#0f172a' : '#065f46'}
                    strokeWidth="2"
                  />
                </g>

                <path d="M 335 152 V 176 H 268" fill="none" stroke="#059669" strokeWidth="2" />
                <rect x="0" y="168" width="268" height="44" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.6" />
                <text x="14" y="187" fontSize="11" fontWeight="800" fill="#065f46">
                  Usable Surface Freshwater
                </text>
                <text x="14" y="203" fontSize="10" fill="#047857">
                  Rivers, lakes &amp; ponds — a very small share of all water!
                </text>
              </g>
            </svg>
          </Scene>
        </>
      )}

      {tab === 'harvest' && (
        <>
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill active={rainOn} onClick={() => setRainOn((v) => !v)}>
              Rain: {rainOn ? 'ON' : 'OFF'}
            </Pill>
            <Pill active={gutterConnected} onClick={() => setGutterConnected((v) => !v)}>
              {gutterConnected ? 'Gutter Pipe: Connected ✓' : 'Connect Gutter Pipe'}
            </Pill>
            <Pill active={filterOpen} onClick={() => setFilterOpen((v) => !v)}>
              {filterOpen ? 'Filter: Open ✓' : 'Open Filter'}
            </Pill>
            <Pill active={false} onClick={() => setTankLevel(14)}>
              Empty Tank
            </Pill>
          </div>

          <Scene>
            <svg viewBox="0 0 640 278" className="h-[255px] w-full sm:h-[295px]">
              <LabDefs prefix={uid} />
              <defs>
                <linearGradient id={`${uid}-rsky`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={rainOn ? '#64748b' : '#bae6fd'} />
                  <stop offset="100%" stopColor={rainOn ? '#cbd5e1' : '#f0f9ff'} />
                </linearGradient>
              </defs>
              <rect width="640" height="196" fill={`url(#${uid}-rsky)`} />

              <rect x="0" y="196" width="640" height="82" fill="#a87c56" />
              <rect x="0" y="196" width="640" height="9" fill="#4ade80" />

              <g transform="translate(150 32)" fill={rainOn ? '#475569' : '#f8fafc'} opacity={rainOn ? 0.96 : 0.72}>
                <ellipse cx="0" cy="0" rx="56" ry="20" />
                <ellipse cx="44" cy="-8" rx="44" ry="18" />
                <ellipse cx="-42" cy="-6" rx="36" ry="16" />
                <ellipse cx="144" cy="4" rx="52" ry="19" />
                <ellipse cx="192" cy="-4" rx="38" ry="16" />
              </g>

              {rainOn &&
                Array.from({ length: 24 }, (_, i) => {
                  const x = 62 + i * 20;
                  const y = 46 + ((i * 29 + phase * 1.4) % 146);
                  return (
                    <line
                      key={i}
                      x1={x}
                      y1={y}
                      x2={x - 5}
                      y2={y + 13}
                      stroke="#38bdf8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      opacity="0.82"
                    />
                  );
                })}

              <g>
                <rect x="92" y="114" width="184" height="82" fill="#fef3c7" stroke="#92400e" strokeWidth="1.8" />
                <polygon points="74,116 184,64 294,116" fill="#c2410c" stroke="#7c2d12" strokeWidth="2" />
                <rect x="166" y="150" width="32" height="46" fill="#92400e" />
                <rect x="114" y="136" width="32" height="28" rx="2" fill="#bae6fd" stroke="#78350f" strokeWidth="1.4" />
                <rect x="220" y="136" width="32" height="28" rx="2" fill="#bae6fd" stroke="#78350f" strokeWidth="1.4" />
                <text x="184" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fef3c7">
                  Door
                </text>
              </g>

              <rect x="278" y="112" width="16" height="8" rx="2" fill="#64748b" />

              {spillingOffRoof && (
                <g stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" fill="none">
                  <path d="M 288 120 Q 302 152 310 194" strokeDasharray="6 6" strokeDashoffset={-phase * 0.7} />
                  <circle cx="312" cy="194" r="4" fill="#38bdf8" stroke="none" />
                  <text x="322" y="176" fontSize="10" fontWeight="700" fill="#0369a1">
                    Wasted runoff!
                  </text>
                </g>
              )}

              <g opacity={gutterConnected ? 1 : 0.35}>
                <path
                  d="M 294 116 H 338 V 188 H 374"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="12"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <path
                  d="M 294 116 H 338 V 188 H 374"
                  fill="none"
                  stroke={gutterConnected && rainOn ? '#38bdf8' : '#94a3b8'}
                  strokeWidth="5.5"
                  strokeLinejoin="round"
                  strokeDasharray={gutterConnected && rainOn ? '10 6' : 'none'}
                  strokeDashoffset={gutterConnected && rainOn ? -phase * 0.8 : 0}
                />
              </g>

              <g transform="translate(374 166)">
                <rect width="74" height="58" rx="6" fill="#e2e8f0" stroke="#334155" strokeWidth="1.8" />
                <rect x="4" y="6" width="66" height="14" fill={blockedAtFilter ? '#38bdf8' : '#bae6fd'} opacity="0.8" />
                <rect x="4" y="20" width="66" height="12" fill="#facc15" opacity="0.85" />
                <rect x="4" y="32" width="66" height="12" fill="#94a3b8" />
                <rect x="4" y="44" width="66" height="10" fill="#334155" />
                <text x="37" y="-6" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e293b">
                  Filter Chamber
                </text>
                <text x="37" y="29" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#713f12">
                  SAND
                </text>
                <text x="37" y="41" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0f172a">
                  GRAVEL
                </text>
                <rect
                  x="-5"
                  y="14"
                  width="10"
                  height="16"
                  rx="2"
                  fill={filterOpen ? '#10b981' : '#ef4444'}
                  stroke="#0f172a"
                  strokeWidth="1"
                />
              </g>

              <path
                d="M 411 224 V 242 H 468"
                fill="none"
                stroke="#475569"
                strokeWidth="9"
                strokeLinejoin="round"
              />
              {harvesting && (
                <path
                  d="M 411 224 V 242 H 468"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="4"
                  strokeDasharray="7 5"
                  strokeDashoffset={-phase * 0.7}
                />
              )}

              <g transform="translate(468 202)">
                <rect width="128" height="70" rx="8" fill="#f1f5f9" stroke="#334155" strokeWidth="2.2" />
                <rect
                  x="3"
                  y={68 - tankFillPx}
                  width="122"
                  height={tankFillPx}
                  rx="5"
                  fill={`url(#${uid}-water)`}
                />
                <text x="64" y="34" textAnchor="middle" fontSize="13" fontWeight="800" fill={tankLevel > 52 ? '#ffffff' : '#0c4a6e'}>
                  {Math.round(tankLevel)}%
                </text>
                <text x="64" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={tankLevel > 35 ? '#f0f9ff' : '#334155'}>
                  Underground Tank
                </text>
              </g>

              <text x="338" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">
                Outer Gutter Pipe
              </text>
            </svg>
          </Scene>
        </>
      )}

      {tab === 'bawadi' && (
        <>
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill active={rainOn} onClick={() => setRainOn((v) => !v)}>
              Monsoon Rain: {rainOn ? 'ON' : 'OFF'}
            </Pill>
            <Pill active={false} onClick={() => setBawadiLevel(28)}>
              Dry Season Level
            </Pill>
          </div>

          <Scene>
            <svg viewBox="0 0 640 264" className="h-[245px] w-full sm:h-[285px]">
              <LabDefs prefix={uid} />
              <rect width="640" height="92" fill={rainOn ? '#94a3b8' : '#e0f2fe'} />
              <rect x="0" y="92" width="640" height="172" fill="#c4a484" />
              <rect x="0" y="92" width="640" height="10" fill="#65a30d" />

              {rainOn &&
                Array.from({ length: 18 }, (_, i) => {
                  const x = 110 + i * 24;
                  const y = 18 + ((i * 23 + phase * 1.4) % 120);
                  return (
                    <line
                      key={i}
                      x1={x}
                      y1={y}
                      x2={x - 4}
                      y2={y + 12}
                      stroke="#38bdf8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  );
                })}

              <path
                d="M 96 92 H 544 V 116 H 496 V 142 H 448 V 168 H 400 V 196 H 386 V 238 H 254 V 196 H 240 V 168 H 192 V 142 H 144 V 116 H 96 Z"
                fill="#fef3c7"
                stroke="#78350f"
                strokeWidth="2"
              />

              <rect
                x="254"
                y={238 - bawadiFillPx}
                width="132"
                height={bawadiFillPx}
                fill={`url(#${uid}-water)`}
              />

              <path d="M 38 178 Q 100 174 176 186" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 4" strokeDashoffset={-phase * 0.4} />
              <path d="M 602 178 Q 540 174 464 186" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 4" strokeDashoffset={-phase * 0.4} />
              <text x="86" y="168" fontSize="9.5" fontWeight="700" fill="#0c4a6e">
                Groundwater seepage
              </text>
              <text x="554" y="168" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#0c4a6e">
                Porous stone lining
              </text>

              <text x="320" y="254" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#451a03">
                Bawadi (Stepwell / Vav) — water level: {Math.round(bawadiLevel)}%
              </text>
            </svg>
          </Scene>
        </>
      )}
    </LabShell>
  );
}
