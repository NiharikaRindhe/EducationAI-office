import { useState } from 'react';
import { clamp, useTick } from './labHooks';
import { LabShell, Pill, Scene } from './LabUI';

const OBJECTS = {
  pen: {
    id: 'pen',
    label: 'Pen',
    reason: 'One object can use multiple materials: light plastic for the grip/cap, strong metal for the nib & clip, and liquid ink to write.',
  },
  tumbler: {
    id: 'tumbler',
    label: 'Tumbler',
    reason: 'A tumbler must hold water without leaking — glass, steel, or plastic work; porous cloth lets water drip right through!',
  },
  ball: {
    id: 'ball',
    label: 'Sports Balls',
    reason: 'Tennis balls use rubber & felt for high bounce, while cricket balls use hard leather & cork for firmness.',
  },
  key: {
    id: 'key',
    label: 'Key & Tag',
    reason: 'A key needs rigid metal (brass/steel) so it does not bend in the lock, while the tag uses coloured plastic.',
  },
};

const MATERIAL_GROUPS = {
  metal: {
    id: 'metal',
    label: 'Metal',
    note: 'Metals are strong and hard — used for keys, spoons, steel tumblers, and cooking vessels.',
    items: ['Key', 'Spoon', 'Steel Tumbler'],
  },
  plastic: {
    id: 'plastic',
    label: 'Plastic',
    note: 'Plastic is lightweight, mouldable, and waterproof — used for pen bodies, rulers, and water bottles.',
    items: ['Pen Body', 'Ruler', 'Water Bottle'],
  },
  wood: {
    id: 'wood',
    label: 'Wood',
    note: 'Wood is rigid and comfortable to hold — used for desks, chairs, and cricket bats.',
    items: ['Desk', 'Chair', 'Cricket Bat'],
  },
  glass: {
    id: 'glass',
    label: 'Glass',
    note: 'Glass is waterproof and transparent — ideal for windows, tumblers, and shop jars.',
    items: ['Glass Tumbler', 'Window Pane', 'Storage Jar'],
  },
  clay: {
    id: 'clay',
    label: 'Clay',
    note: 'Pottery inset: Clay is shaped easily when wet on a wheel and hardened by baking in a kiln (terracotta).',
    items: ['Earthen Pot', 'Brick', 'Diya Lamp'],
  },
};

function MiniObjectArt({ item }) {
  if (item === 'Key') {
    return (
      <g>
        <circle cx="-16" cy="0" r="9" fill="none" stroke="#b45309" strokeWidth="3.5" />
        <rect x="-7" y="-2.5" width="32" height="5" rx="2" fill="#d97706" />
        <rect x="13" y="2.5" width="5" height="6" fill="#d97706" />
        <rect x="20" y="2.5" width="5" height="8" fill="#d97706" />
      </g>
    );
  }
  if (item === 'Spoon') {
    return (
      <g>
        <ellipse cx="-16" cy="0" rx="11" ry="7" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
        <rect x="-5" y="-2" width="32" height="4" rx="2" fill="#94a3b8" stroke="#475569" strokeWidth="1" />
      </g>
    );
  }
  if (item === 'Steel Tumbler' || item === 'Glass Tumbler') {
    const isGlass = item === 'Glass Tumbler';
    return (
      <g>
        <path
          d="M -14 -16 L -10 16 H 10 L 14 -16 Z"
          fill={isGlass ? '#e0f2fe' : '#cbd5e1'}
          stroke={isGlass ? '#0284c7' : '#475569'}
          strokeWidth="1.8"
        />
        <path d="M -11 -4 H 11 L 9 14 H -9 Z" fill="#38bdf8" opacity="0.55" />
      </g>
    );
  }
  if (item === 'Pen Body') {
    return (
      <g>
        <rect x="-22" y="-5" width="36" height="10" rx="3" fill="#0284c7" stroke="#0369a1" strokeWidth="1.2" />
        <polygon points="14,-5 24,0 14,5" fill="#94a3b8" />
      </g>
    );
  }
  if (item === 'Ruler') {
    return (
      <g>
        <rect x="-26" y="-8" width="52" height="16" rx="2" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
        {[-18, -9, 0, 9, 18].map((rx) => (
          <line key={rx} x1={rx} y1="-8" x2={rx} y2="-2" stroke="#854d0e" strokeWidth="1.3" />
        ))}
      </g>
    );
  }
  if (item === 'Water Bottle') {
    return (
      <g>
        <rect x="-10" y="-12" width="20" height="28" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
        <rect x="-5" y="-18" width="10" height="6" rx="1.5" fill="#0369a1" />
      </g>
    );
  }
  if (item === 'Desk' || item === 'Chair') {
    return item === 'Desk' ? (
      <g>
        <rect x="-24" y="-10" width="48" height="7" rx="2" fill="#c89b6d" stroke="#7c5228" strokeWidth="1.4" />
        <line x1="-18" y1="-3" x2="-18" y2="16" stroke="#7c5228" strokeWidth="3.5" />
        <line x1="18" y1="-3" x2="18" y2="16" stroke="#7c5228" strokeWidth="3.5" />
      </g>
    ) : (
      <g>
        <rect x="-12" y="-18" width="24" height="14" rx="2" fill="#c89b6d" stroke="#7c5228" strokeWidth="1.4" />
        <rect x="-14" y="-4" width="28" height="5" rx="1.5" fill="#b48a54" stroke="#7c5228" strokeWidth="1.3" />
        <line x1="-10" y1="1" x2="-10" y2="17" stroke="#7c5228" strokeWidth="3" />
        <line x1="10" y1="1" x2="10" y2="17" stroke="#7c5228" strokeWidth="3" />
      </g>
    );
  }
  if (item === 'Cricket Bat') {
    return (
      <g transform="rotate(-20)">
        <rect x="-6" y="-8" width="12" height="24" rx="2" fill="#deb887" stroke="#7c5228" strokeWidth="1.4" />
        <rect x="-2.5" y="-22" width="5" height="14" rx="1.5" fill="#0f766e" />
      </g>
    );
  }
  if (item === 'Window Pane') {
    return (
      <g>
        <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#e0f2fe" stroke="#475569" strokeWidth="2" />
        <line x1="0" y1="-14" x2="0" y2="14" stroke="#475569" strokeWidth="1.5" />
        <line x1="-18" y1="0" x2="18" y2="0" stroke="#475569" strokeWidth="1.5" />
      </g>
    );
  }
  if (item === 'Storage Jar') {
    return (
      <g>
        <rect x="-13" y="-11" width="26" height="27" rx="5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
        <rect x="-10" y="-17" width="20" height="6" rx="2" fill="#64748b" />
        <circle cx="-4" cy="4" r="3" fill="#f59e0b" />
        <circle cx="4" cy="7" r="3" fill="#f59e0b" />
        <circle cx="0" cy="-1" r="3" fill="#f59e0b" />
      </g>
    );
  }
  if (item === 'Earthen Pot') {
    return (
      <g>
        <ellipse cx="0" cy="4" rx="16" ry="14" fill="#c2410c" stroke="#7c2d12" strokeWidth="1.5" />
        <ellipse cx="0" cy="-11" rx="9" ry="3.5" fill="#ea580c" stroke="#7c2d12" strokeWidth="1.4" />
      </g>
    );
  }
  if (item === 'Brick') {
    return (
      <g>
        <rect x="-22" y="-10" width="44" height="20" rx="2" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1.5" />
        <line x1="-10" y1="-2" x2="10" y2="-2" stroke="#fca5a5" strokeWidth="1.2" opacity="0.6" />
      </g>
    );
  }
  return (
    <g>
      <path d="M -18 0 Q 0 18 18 0 Z" fill="#c2410c" stroke="#7c2d12" strokeWidth="1.5" />
      <path d="M 16 -2 Q 21 -12 18 -16 Q 13 -10 16 -2 Z" fill="#f59e0b" />
    </g>
  );
}

export function S01ObjectsMaterialsSim() {
  const t = useTick(true);
  const [mode, setMode] = useState('object'); // 'object' | 'material'
  const [objId, setObjId] = useState('pen');
  const [opened, setOpened] = useState({});
  const [tumblerMaterial, setTumblerMaterial] = useState('glass'); // 'glass' | 'cloth'
  const [bounceStart, setBounceStart] = useState(-10);
  const [matId, setMatId] = useState('metal');
  const [reasonAnswer, setReasonAnswer] = useState(null); // 'correct' | 'wrong' | null

  const obj = OBJECTS[objId];
  const isOpened = Boolean(opened[objId]);
  const mat = MATERIAL_GROUPS[matId];

  // Smooth ball drop & bounce height curve over 1.6s
  const dt = clamp(t - bounceStart, 0, 1.6);
  const bouncing = dt > 0 && dt < 1.55;
  const tennisY = bouncing
    ? dt < 0.45
      ? -64 + (dt / 0.45) ** 2 * 96
      : 32 - Math.abs(Math.sin(((dt - 0.45) / 1.1) * Math.PI * 2)) * (1 - (dt - 0.45) / 1.2) * 76
    : -64;
  const cricketY = bouncing
    ? dt < 0.45
      ? -64 + (dt / 0.45) ** 2 * 96
      : 32 - Math.abs(Math.sin(((dt - 0.45) / 1.1) * Math.PI * 2)) * (1 - (dt - 0.45) / 1.1) * 26
    : -64;

  function toggleOpenLabel() {
    setOpened((prev) => ({ ...prev, [objId]: true }));
  }

  const labeledCount = Object.keys(opened).length;
  const reasonDone = reasonAnswer === 'correct';
  const completed = labeledCount >= 3 && reasonDone;

  const noteText =
    mode === 'object'
      ? reasonAnswer === 'wrong'
        ? 'Not quite — porous cloth lets water leak out! A tumbler must hold water.'
        : isOpened
          ? `${obj.reason} (${labeledCount}/3 objects labeled${reasonDone ? ' · Reason verified ✓' : ''})`
          : `Click "Open & Label" to inspect the materials in a ${obj.label.toLowerCase()} (${labeledCount}/3 labeled).`
      : `One material, many objects — ${mat.note}`;

  return (
    <LabShell
      question="What materials make an object, and why is that material chosen?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={mode === 'object'} onClick={() => setMode('object')}>
          Object → Materials
        </Pill>
        <Pill active={mode === 'material'} onClick={() => setMode('material')}>
          Same Material → Objects
        </Pill>
      </div>

      <Scene>
        {mode === 'object' ? (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full bg-slate-50 sm:h-[285px]">
            {objId === 'pen' && (
              <g transform="translate(320 132)">
                {/* Exploded Cap (slides left when opened) */}
                <g transform={`translate(${isOpened ? -168 : -118} 0)`} style={{ transition: 'transform 350ms ease' }}>
                  <path d="M -38 -15 H 26 V 15 H -38 A 8 8 0 0 1 -46 7 V -7 A 8 8 0 0 1 -38 -15 Z" fill="#0369a1" stroke="#0c4a6e" strokeWidth="2" />
                  <rect x="-18" y="-21" width="44" height="6" rx="3" fill="#94a3b8" stroke="#334155" strokeWidth="1.2" />
                </g>

                {/* Plastic Pen Barrel */}
                <rect x="-92" y="-14" width="154" height="28" rx="4" fill="#0ea5e9" fillOpacity={isOpened ? 0.45 : 0.92} stroke="#0369a1" strokeWidth="2" />

                {/* Refill Ink Tube (slides right out when opened) */}
                <g transform={`translate(${isOpened ? 42 : 0} 0)`} style={{ transition: 'transform 350ms ease' }}>
                  <rect x="-82" y="-5" width="136" height="10" rx="3" fill="#1e3a8a" opacity={isOpened ? 0.95 : 0.15} />
                  <polygon points="62,-14 106,0 62,14" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
                  <circle cx="107" cy="0" r="2.5" fill="#1e3a8a" />
                </g>

                {isOpened && (
                  <g fontSize="11.5" fontWeight="700">
                    <line x1="-168" y1="-24" x2="-168" y2="-48" stroke="#475569" strokeWidth="1.5" />
                    <text x="-168" y="-54" textAnchor="middle" fill="#334155">Metal Clip &amp; Cap</text>

                    <line x1="-16" y1="-16" x2="-16" y2="-48" stroke="#0369a1" strokeWidth="1.5" />
                    <text x="-16" y="-54" textAnchor="middle" fill="#0369a1">Plastic Body</text>

                    <line x1="25" y1="7" x2="25" y2="42" stroke="#1e3a8a" strokeWidth="1.5" />
                    <text x="25" y="56" textAnchor="middle" fill="#1e3a8a">Liquid Ink Tube</text>

                    <line x1="138" y1="-10" x2="156" y2="-44" stroke="#475569" strokeWidth="1.5" />
                    <text x="156" y="-52" textAnchor="middle" fill="#334155">Metal Nib</text>
                  </g>
                )}
              </g>
            )}

            {objId === 'tumbler' && (
              <g transform="translate(320 132)">
                {/* Water spout above */}
                <path d="M -4 -98 V -52" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" opacity={0.65} />

                {tumblerMaterial === 'cloth' ? (
                  <g>
                    <path d="M -52 -52 L -38 56 Q 0 68 38 56 L 52 -52 Z" fill="#fca5a5" stroke="#dc2626" strokeWidth="2.5" />
                    {/* Woven pattern */}
                    <line x1="-46" y1="-22" x2="46" y2="-22" stroke="#ef4444" strokeWidth="1.2" opacity="0.55" />
                    <line x1="-42" y1="8" x2="42" y2="8" stroke="#ef4444" strokeWidth="1.2" opacity="0.55" />
                    <line x1="-40" y1="36" x2="40" y2="36" stroke="#ef4444" strokeWidth="1.2" opacity="0.55" />
                    {/* Animated dripping drops */}
                    {[0, 1, 2].map((d) => (
                      <circle
                        key={d}
                        cx={-22 + d * 22}
                        cy={62 + ((t * 46 + d * 12) % 34)}
                        r="4"
                        fill="#0284c7"
                      />
                    ))}
                    <text y="-72" x="-118" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">
                      Cloth tumbler leaks!
                    </text>
                  </g>
                ) : (
                  <g>
                    <path d="M -52 -52 L -38 56 H 38 L 52 -52 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
                    <path d="M -45 -10 H 45 L 36 53 H -36 Z" fill="#38bdf8" opacity="0.72" />
                    <ellipse cx="0" cy="-10" rx="45" ry="6" fill="#7dd3fc" opacity="0.85" />
                    {isOpened && (
                      <text y="-72" x="130" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">
                        Glass / Steel holds water!
                      </text>
                    )}
                  </g>
                )}
              </g>
            )}

            {objId === 'ball' && (
              <g transform="translate(320 144)">
                {/* Ground line */}
                <line x1="-220" y1="68" x2="220" y2="68" stroke="#cbd5e1" strokeWidth="3" />
                <g transform={`translate(-110 ${tennisY})`}>
                  <circle r="34" fill="#bef264" stroke="#65a30d" strokeWidth="2.5" />
                  <path d="M -22 -24 Q 0 0 -22 24 M 22 -24 Q 0 0 22 24" fill="none" stroke="#ffffff" strokeWidth="2.5" />
                </g>
                <g transform={`translate(110 ${cricketY})`}>
                  <circle r="34" fill="#991b1b" stroke="#450a0a" strokeWidth="2.5" />
                  <line x1="-32" y1="0" x2="32" y2="0" stroke="#fef2f2" strokeWidth="2" strokeDasharray="4 3" />
                </g>
                {isOpened && (
                  <g fontSize="11.5" fontWeight="700">
                    <text x="-110" y="90" textAnchor="middle" fill="#3f6212">Tennis: Rubber + Felt (High bounce)</text>
                    <text x="110" y="90" textAnchor="middle" fill="#7f1d1d">Cricket: Leather + Cork (Low bounce)</text>
                  </g>
                )}
              </g>
            )}

            {objId === 'key' && (
              <g transform="translate(320 132)">
                {/* Plastic Keychain Tag */}
                <g transform={`translate(${isOpened ? -136 : -106} 0)`} style={{ transition: 'transform 350ms ease' }}>
                  <rect x="-56" y="-20" width="66" height="40" rx="8" fill="#0d9488" stroke="#115e59" strokeWidth="2" />
                  <circle cx="-12" cy="0" r="5" fill="#f8fafc" />
                </g>
                {/* Metal Ring */}
                <circle cx={isOpened ? -84 : -72} cy="0" r="16" fill="none" stroke="#64748b" strokeWidth="4" style={{ transition: 'cx 350ms ease' }} />
                {/* Metal Key */}
                <g transform={`translate(${isOpened ? 18 : 0} 0)`} style={{ transition: 'transform 350ms ease' }}>
                  <circle cx="-38" cy="0" r="24" fill="#eab308" stroke="#854d0e" strokeWidth="2.5" />
                  <circle cx="-46" cy="0" r="7" fill="#f8fafc" stroke="#854d0e" strokeWidth="2" />
                  <rect x="-15" y="-9" width="118" height="18" rx="3" fill="#eab308" stroke="#854d0e" strokeWidth="2.5" />
                  <rect x="46" y="9" width="16" height="18" fill="#eab308" stroke="#854d0e" strokeWidth="2" />
                  <rect x="74" y="9" width="18" height="24" fill="#eab308" stroke="#854d0e" strokeWidth="2" />
                </g>
                {isOpened && (
                  <g fontSize="11.5" fontWeight="700">
                    <text x="-158" y="-42" textAnchor="middle" fill="#0f766e">Plastic Tag</text>
                    <text x="-76" y="-42" textAnchor="middle" fill="#475569">Steel Ring</text>
                    <text x="48" y="-42" textAnchor="middle" fill="#854d0e">Rigid Brass / Steel Key</text>
                  </g>
                )}
              </g>
            )}
          </svg>
        ) : (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full bg-slate-50 sm:h-[285px]">
            <rect x="230" y="22" width="180" height="36" rx="18" fill="#0f766e" />
            <text x="320" y="45" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">
              Material: {mat.label}
            </text>
            {mat.items.map((item, idx) => {
              const cx = 140 + idx * 180;
              return (
                <g key={item} transform={`translate(${cx} 148)`}>
                  <line x1={320 - cx} y1="-90" x2="0" y2="-44" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
                  <rect x="-72" y="-44" width="144" height="88" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                  <g transform="translate(0 -10)">
                    <MiniObjectArt item={item} />
                  </g>
                  <text y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e293b">
                    {item}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </Scene>

      {mode === 'object' ? (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap justify-center gap-1.5">
            {Object.values(OBJECTS).map((item) => (
              <Pill key={item.id} active={objId === item.id} onClick={() => setObjId(item.id)}>
                {item.label} {opened[item.id] ? '✓' : ''}
              </Pill>
            ))}
            <Pill active={isOpened} onClick={toggleOpenLabel}>
              Open &amp; Label
            </Pill>
            {objId === 'tumbler' && (
              <Pill
                active={tumblerMaterial === 'cloth'}
                onClick={() => setTumblerMaterial((m) => (m === 'glass' ? 'cloth' : 'glass'))}
              >
                {tumblerMaterial === 'cloth' ? 'Switch to Glass' : 'Test Cloth Tumbler'}
              </Pill>
            )}
            {objId === 'ball' && (
              <Pill active={bouncing} onClick={() => setBounceStart(t)}>
                Drop &amp; Bounce
              </Pill>
            )}
          </div>

          {labeledCount >= 3 && !reasonDone && (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Reason check — Why choose glass/steel instead of cloth for a tumbler?
              </span>
              <Pill active={false} onClick={() => setReasonAnswer('correct')}>
                Holds water (waterproof)
              </Pill>
              <Pill active={false} onClick={() => setReasonAnswer('wrong')}>
                Soaks water softly
              </Pill>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-1.5">
          {Object.values(MATERIAL_GROUPS).map((g) => (
            <Pill key={g.id} active={matId === g.id} onClick={() => setMatId(g.id)}>
              {g.label}
            </Pill>
          ))}
        </div>
      )}
    </LabShell>
  );
}
