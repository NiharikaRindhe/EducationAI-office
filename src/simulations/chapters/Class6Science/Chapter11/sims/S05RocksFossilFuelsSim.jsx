import { useId, useState } from 'react';
import { LabDefs, LabShell, Pill, Scene } from '../../Chapter09/sims/LabUI';

const SPECIMENS = [
  {
    id: 'granite',
    label: 'Granite',
    type: 'Hard Igneous Rock',
    formed: 'Speckled grey, pink, white & black mineral crystals cooled slowly underground.',
    uses: 'Kitchen countertops, floor tiles, sturdy buildings & road gravel.',
  },
  {
    id: 'sandstone',
    label: 'Sandstone',
    type: 'Sedimentary Rock',
    formed: 'Layers of sand grains squeezed and cemented together over long periods.',
    uses: 'Red Fort (Delhi), heritage forts, carvings & courtyard walls.',
  },
  {
    id: 'marble',
    label: 'Marble',
    type: 'Metamorphic Rock',
    formed: 'Smooth, veined rock transformed from limestone under heat and pressure.',
    uses: 'Taj Mahal (Agra), sculptures, polished floors & decorative slabs.',
  },
  {
    id: 'coal',
    label: 'Coal',
    type: 'Solid Fossil Fuel',
    formed: 'Remains of ancient forests buried under soil & heat for millions of years.',
    uses: 'Power stations (electricity), industrial furnaces & heating.',
  },
  {
    id: 'petroleum',
    label: 'Petroleum',
    type: 'Liquid Fossil Fuel',
    formed: 'Crude oil formed from ancient tiny sea organisms over millions of years.',
    uses: 'Refined into petrol, diesel, kerosene, LPG & plastics.',
  },
];

function SpecimenArt({ id, scale = 1, uid }) {
  if (id === 'granite') {
    return (
      <g transform={`scale(${scale})`}>
        <polygon points="-44,18 -36,-22 0,-36 38,-18 44,20 12,34 -24,32" fill="#94a3b8" stroke="#475569" strokeWidth="2.2" />
        <polygon points="-36,-22 0,-36 20,-4 -12,6" fill="#cbd5e1" opacity="0.6" />
        {[
          [-22, -8, '#1e293b', 3.4], [-8, -18, '#f8fafc', 3], [12, -16, '#fbcfe8', 3.8],
          [24, -4, '#334155', 2.6], [-20, 14, '#fda4af', 3.6], [0, 8, '#f1f5f9', 3.2],
          [16, 16, '#0f172a', 3], [2, 22, '#cbd5e1', 3.2], [-6, -2, '#475569', 2.8],
          [28, 12, '#f8fafc', 2.6], [-30, 4, '#f8fafc', 2.4], [10, -2, '#64748b', 3],
        ].map(([x, y, fill, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={fill} />
        ))}
      </g>
    );
  }
  if (id === 'sandstone') {
    return (
      <g transform={`scale(${scale})`}>
        <polygon points="-46,24 -42,-26 38,-28 46,22 -6,30" fill="#d97706" stroke="#92400e" strokeWidth="2.2" />
        <path d="M -42 -12 Q 0 -18 40 -10" stroke="#fde68a" strokeWidth="3.5" fill="none" opacity="0.7" />
        <path d="M -44 2 Q -4 -4 43 4" stroke="#b45309" strokeWidth="3.5" fill="none" />
        <path d="M -45 14 Q 6 8 44 16" stroke="#fed7aa" strokeWidth="2.8" fill="none" opacity="0.75" />
        {[-30, -14, 4, 18, 30, -22, 10, 26].map((x, i) => (
          <circle key={i} cx={x} cy={-16 + (i % 4) * 11} r="1.4" fill="#78350f" opacity="0.7" />
        ))}
      </g>
    );
  }
  if (id === 'marble') {
    return (
      <g transform={`scale(${scale})`}>
        <polygon points="-44,18 -34,-26 42,-24 46,20 -8,32" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2.2" />
        <path d="M -36 -10 Q -8 -2 8 -14 T 42 -6" fill="none" stroke="#94a3b8" strokeWidth="2" opacity="0.65" />
        <path d="M -42 12 Q -10 2 18 16 T 44 6" fill="none" stroke="#64748b" strokeWidth="1.6" opacity="0.55" />
        <path d="M -24 -22 L 8 28" stroke="#cbd5e1" strokeWidth="1.4" opacity="0.55" />
        <polygon points="-28,-22 -8,-22 -24,24 -38,20" fill="#ffffff" opacity="0.65" />
      </g>
    );
  }
  if (id === 'coal') {
    return (
      <g transform={`scale(${scale})`}>
        <polygon points="-42,20 -38,-18 -6,-34 34,-20 44,14 14,32 -22,28" fill="#1e293b" stroke="#020617" strokeWidth="2.2" />
        <polygon points="-38,-18 -6,-34 6,-4 -24,4" fill="#334155" />
        <polygon points="-6,-34 34,-20 22,8 6,-4" fill="#0f172a" />
        <line x1="-22" y1="-16" x2="2" y2="-22" stroke="#94a3b8" strokeWidth="1.6" opacity="0.6" />
        <line x1="16" y1="6" x2="36" y2="-4" stroke="#64748b" strokeWidth="1.4" opacity="0.7" />
      </g>
    );
  }
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${uid}-oil`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#451a03" />
          <stop offset="55%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <path d="M -12 -34 V -16 L -34 22 A 10 10 0 0 0 -25 34 H 25 A 10 10 0 0 0 34 22 L 12 -16 V -34 Z" fill="#e0f2fe" stroke="#475569" strokeWidth="2.2" />
      <path d="M -25 6 L -32 22 A 8 8 0 0 0 -25 32 H 25 A 8 8 0 0 0 32 22 L 25 6 Z" fill={`url(#${uid}-oil)`} />
      <ellipse cx="0" cy="6" rx="25" ry="4.5" fill="#78350f" opacity="0.92" />
      <rect x="-15" y="-38" width="30" height="7" rx="3" fill="#64748b" />
    </g>
  );
}

export function S05RocksFossilFuelsSim() {
  const uid = useId();
  const [tab, setTab] = useState('gallery'); // 'gallery' | 'reserve'
  const [selected, setSelected] = useState('granite');
  const [seenSpecs, setSeenSpecs] = useState({ granite: true });

  const [stock, setStock] = useState(100);
  const [lastAction, setLastAction] = useState('start'); // 'start' | 'heavy' | 'conserve' | 'solar' | 'restore'
  const [turns, setTurns] = useState(0);

  function pickSpecimen(id) {
    setSelected(id);
    setSeenSpecs((prev) => ({ ...prev, [id]: true }));
  }

  function applyFuelUse(amount, actionName) {
    setLastAction(actionName);
    setTurns((v) => v + 1);
    setStock((prev) => Math.max(0, prev - amount));
  }

  function restoreTank() {
    setStock(100);
    setTurns(0);
    setLastAction('restore');
  }

  const activeSpec = SPECIMENS.find((s) => s.id === selected) ?? SPECIMENS[0];
  const depleted = stock <= 0;
  const stockColor =
    stock > 50 ? '#0d9488' : stock > 20 ? '#f59e0b' : stock > 0 ? '#ef4444' : '#94a3b8';
  const fillH = (stock / 100) * 114;
  const completed = Object.keys(seenSpecs).length >= 5 && turns >= 2;

  const noteText =
    tab === 'gallery'
      ? `${activeSpec.label} (${activeSpec.type}): ${activeSpec.uses}`
      : depleted
        ? 'Reserve Depleted (0%)! Fossil fuels took millions of years to form and cannot refill overnight. Switch to Solar/Wind or click Restore Tank to replay.'
        : lastAction === 'solar'
          ? `Smart choice! Solar & Wind use 0% from the fossil fuel reserve — tank stays at ${stock}%.`
          : lastAction === 'heavy'
            ? `Heavy use drained 15% of the underground reserve (${stock}% left).`
            : lastAction === 'conserve'
              ? `Conserving fuel used only 5% — your reserve stretches much longer (${stock}% left)!`
              : lastAction === 'restore'
                ? 'Tank restored to 100% for a fresh classroom trial (in real life, nature takes millions of years!).'
                : 'Underground coal, oil & gas reserve starts at 100%. Compare Heavy Use, Conserve, and Solar/Wind!';

  return (
    <LabShell
      question="How are rocks and minerals used, and why are fossil fuels limited?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'gallery'} onClick={() => setTab('gallery')}>
          Rocks &amp; Minerals Gallery
        </Pill>
        <Pill active={tab === 'reserve'} onClick={() => setTab('reserve')}>
          Fossil Fuel Reserve Meter
        </Pill>
      </div>

      {tab === 'gallery' ? (
        <>
          <div className="flex flex-wrap justify-center gap-1.5">
            {SPECIMENS.map((s) => (
              <Pill key={s.id} active={selected === s.id} onClick={() => pickSpecimen(s.id)}>
                {s.label} {seenSpecs[s.id] ? '✓' : ''}
              </Pill>
            ))}
          </div>

          <Scene>
            <svg viewBox="0 0 640 264" className="h-[245px] w-full sm:h-[285px]">
              <rect width="640" height="264" fill="#f8fafc" />

              <g transform="translate(22 24)">
                {SPECIMENS.map((s, idx) => {
                  const y = idx * 45;
                  const active = selected === s.id;
                  return (
                    <g
                      key={s.id}
                      transform={`translate(0 ${y})`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => pickSpecimen(s.id)}
                    >
                      <rect
                        width="210"
                        height="38"
                        rx="9"
                        fill={active ? '#f0fdfa' : '#ffffff'}
                        stroke={active ? '#0f766e' : '#cbd5e1'}
                        strokeWidth={active ? 2 : 1.2}
                      />
                      <g transform="translate(28 19)">
                        <SpecimenArt id={s.id} scale={0.34} uid={`${uid}-t${idx}`} />
                      </g>
                      <text x="58" y="17" fontSize="12" fontWeight="800" fill="#0f172a">
                        {s.label}
                      </text>
                      <text x="58" y="30" fontSize="9.5" fill="#64748b">
                        {s.type}
                      </text>
                    </g>
                  );
                })}
              </g>

              <g transform="translate(256 24)">
                <rect width="362" height="218" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
                <circle cx="92" cy="108" r="70" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1.5" />
                <g transform="translate(92 108)">
                  <SpecimenArt id={activeSpec.id} scale={1.32} uid={`${uid}-main`} />
                </g>

                <g transform="translate(182 36)">
                  <rect width="154" height="22" rx="11" fill="#ccfbf1" />
                  <text x="77" y="14.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f766e">
                    {activeSpec.type}
                  </text>
                  <text x="0" y="50" fontSize="20" fontWeight="800" fill="#0f172a">
                    {activeSpec.label}
                  </text>
                  <text x="0" y="72" fontSize="10" fontWeight="700" fill="#334155">
                    Texture &amp; Formation:
                  </text>
                  <foreignObject x="0" y="76" width="166" height="52">
                    <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: '10px', lineHeight: '1.35', color: '#475569' }}>
                      {activeSpec.formed}
                    </div>
                  </foreignObject>
                  <text x="0" y="132" fontSize="10" fontWeight="700" fill="#334155">
                    Everyday Uses:
                  </text>
                  <foreignObject x="0" y="136" width="166" height="48">
                    <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: '10px', lineHeight: '1.35', color: '#0f766e', fontWeight: 600 }}>
                      {activeSpec.uses}
                    </div>
                  </foreignObject>
                </g>
              </g>
            </svg>
          </Scene>
        </>
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill active={false} disabled={depleted} onClick={() => applyFuelUse(15, 'heavy')}>
              Heavy Use (−15%)
            </Pill>
            <Pill active={false} disabled={depleted} onClick={() => applyFuelUse(5, 'conserve')}>
              Conserve (−5%)
            </Pill>
            <Pill active={lastAction === 'solar'} onClick={() => applyFuelUse(0, 'solar')}>
              Use Solar/Wind (0%)
            </Pill>
            <Pill active={false} onClick={restoreTank}>
              Restore Tank
            </Pill>
          </div>

          <Scene>
            <svg viewBox="0 0 640 264" className="h-[245px] w-full sm:h-[285px]">
              <LabDefs prefix={uid} />
              <rect width="640" height="96" fill="#e0f2fe" />
              <rect x="0" y="96" width="640" height="168" fill="#a87c56" />
              <rect x="0" y="96" width="640" height="9" fill="#65a30d" />
              <rect x="0" y="138" width="640" height="126" fill="#78716c" />
              <rect x="0" y="182" width="640" height="82" fill="#57534e" />

              <g transform="translate(88 46)">
                <rect x="-26" y="14" width="52" height="36" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
                <rect x="-18" y="-12" width="12" height="28" fill="#475569" />
                <rect x="4" y="-6" width="12" height="22" fill="#475569" />
                {(lastAction === 'heavy' || lastAction === 'conserve') && !depleted && (
                  <g fill="#cbd5e1" opacity={lastAction === 'heavy' ? 0.9 : 0.45}>
                    <circle cx="-12" cy="-22" r={lastAction === 'heavy' ? 12 : 6} />
                    <circle cx="0" cy="-32" r={lastAction === 'heavy' ? 14 : 7} />
                    <circle cx="14" cy="-24" r={lastAction === 'heavy' ? 10 : 5} />
                  </g>
                )}
                <text x="0" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fef3c7">
                  Factory / Fuel Use
                </text>
              </g>

              <g transform="translate(520 44)">
                <circle cx="18" cy="-8" r="14" fill={lastAction === 'solar' ? '#facc15' : '#cbd5e1'} />
                <g transform="translate(-30 14) skewX(-14)">
                  <rect width="46" height="32" rx="3" fill={lastAction === 'solar' ? '#1d4ed8' : '#64748b'} stroke="#1e293b" strokeWidth="1.6" />
                  <line x1="23" y1="0" x2="23" y2="32" stroke="#93c5fd" strokeWidth="1" />
                  <line x1="0" y1="16" x2="46" y2="16" stroke="#93c5fd" strokeWidth="1" />
                </g>
                <text x="0" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fef3c7">
                  {lastAction === 'solar' ? 'Clean Energy Active!' : 'Solar / Wind Backup'}
                </text>
              </g>

              <path d="M 116 86 V 164 H 206" fill="none" stroke="#334155" strokeWidth="10" strokeLinejoin="round" />
              <path
                d="M 116 86 V 164 H 206"
                fill="none"
                stroke={lastAction === 'heavy' && !depleted ? '#f97316' : lastAction === 'conserve' && !depleted ? '#facc15' : '#64748b'}
                strokeWidth="4"
                strokeDasharray={lastAction === 'heavy' || lastAction === 'conserve' ? '8 5' : 'none'}
              />

              <g transform="translate(206 116)">
                <text x="114" y="-12" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
                  Underground Coal / Oil / Gas Tank
                </text>
                <rect width="228" height="122" rx="12" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
                <rect x="4" y={118 - fillH} width="220" height={fillH} rx="8" fill={stockColor} />
                {[25, 50, 75].map((tick) => (
                  <line
                    key={tick}
                    x1="4"
                    y1={118 - (tick / 100) * 114}
                    x2="24"
                    y2={118 - (tick / 100) * 114}
                    stroke="#e2e8f0"
                    strokeWidth="1.5"
                    opacity="0.7"
                  />
                ))}
                <text x="114" y="56" textAnchor="middle" fontSize="34" fontWeight="800" fill="#ffffff">
                  {stock}%
                </text>
                <text x="114" y="78" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#f8fafc">
                  {depleted ? 'DEPLETED — Non-Renewable!' : 'Took millions of years to form!'}
                </text>
              </g>

              {depleted && (
                <g transform="translate(154 14)">
                  <rect width="332" height="32" rx="16" fill="#dc2626" />
                  <text x="166" y="20" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
                    Reserve Empty! Try Solar/Wind or Restore Tank
                  </text>
                </g>
              )}
            </svg>
          </Scene>
        </>
      )}
    </LabShell>
  );
}
