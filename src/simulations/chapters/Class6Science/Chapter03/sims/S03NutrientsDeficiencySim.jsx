import { useState } from 'react';
import { LabShell, Pill, Scene } from '../../Chapter09/sims/LabUI';
import { useTick } from '../../Chapter09/sims/labHooks';

const NUTRIENTS = [
  {
    id: 'carbsFats',
    name: 'Carbs & Fats',
    target: 'Whole Body',
    hotspot: { x: 140, y: 158 },
    role: 'Primary energy suppliers for play, study, and daily work.',
    deficiency: 'Tiredness & low energy',
    sources: 'Rice, wheat, potato, ghee, nuts',
    badgeColor: '#d97706',
  },
  {
    id: 'protein',
    name: 'Proteins',
    target: 'Muscles & Growth',
    hotspot: { x: 178, y: 132 },
    role: 'Body-building nutrient for growth and repair of tissues.',
    deficiency: 'Weak muscles & stunted growth',
    sources: 'Dal, paneer, egg, milk, soyabean',
    badgeColor: '#dc2626',
  },
  {
    id: 'vitA',
    name: 'Vitamin A',
    target: 'Eyes',
    hotspot: { x: 140, y: 66 },
    role: 'Keeps eyes and skin healthy, especially in dim light.',
    deficiency: 'Night blindness (poor vision in dark)',
    sources: 'Carrot, papaya, mango, spinach',
    badgeColor: '#ea580c',
  },
  {
    id: 'vitB1',
    name: 'Vitamin B₁',
    target: 'Nerves & Muscles',
    hotspot: { x: 102, y: 132 },
    role: 'Supports healthy nerves, heart, and energy release.',
    deficiency: 'Beriberi (weak muscles, little energy)',
    sources: 'Whole grains, pulses, nuts, milk',
    badgeColor: '#0284c7',
  },
  {
    id: 'vitC',
    name: 'Vitamin C',
    target: 'Gums & Immunity',
    hotspot: { x: 140, y: 80 },
    role: 'Helps fight diseases and keeps gums & wounds healing.',
    deficiency: 'Scurvy (bleeding gums, slow healing)',
    sources: 'Amla, lemon, orange, guava, tomato',
    badgeColor: '#eab308',
  },
  {
    id: 'vitD',
    name: 'Vit D & Calcium',
    target: 'Bones & Teeth',
    hotspot: { x: 122, y: 236 },
    role: 'Helps body absorb calcium for strong, straight bones.',
    deficiency: 'Rickets (soft, bowed bones)',
    sources: 'Sunlight, milk, curd, fish, egg',
    badgeColor: '#4f46e5',
  },
  {
    id: 'iodine',
    name: 'Iodine',
    target: 'Thyroid (Neck)',
    hotspot: { x: 140, y: 98 },
    role: 'Essential mineral for the thyroid gland in the neck.',
    deficiency: 'Goitre (swollen neck gland)',
    sources: 'Iodised salt, seafood, leafy greens',
    badgeColor: '#7c3aed',
  },
  {
    id: 'iron',
    name: 'Iron',
    target: 'Red Blood Cells',
    hotspot: { x: 132, y: 128 },
    role: 'Forms red blood pigment that carries oxygen in blood.',
    deficiency: 'Anaemia (weakness, pale RBCs)',
    sources: 'Spinach, leafy greens, jaggery, dates',
    badgeColor: '#b91c1c',
  },
  {
    id: 'roughage',
    name: 'Roughage / Fibre',
    target: 'Digestive Tract',
    hotspot: { x: 140, y: 176 },
    role: 'Adds bulk so undigested food moves smoothly out.',
    deficiency: 'Constipation & sluggish digestion',
    sources: 'Whole grains, fruits, veggies, salads',
    badgeColor: '#16a34a',
  },
  {
    id: 'water',
    name: 'Water',
    target: 'Cells & Waste',
    hotspot: { x: 158, y: 236 },
    role: 'Absorbs nutrients, cools body, and removes waste.',
    deficiency: 'Dehydration & fatigue',
    sources: 'Drinking water, fruits, soups, milk',
    badgeColor: '#0ea5e9',
  },
];

function OrganZoom({ nutrient, balanced, t }) {
  const id = nutrient.id;

  if (id === 'vitA') {
    return (
      <g transform="translate(450 148)">
        {/* Eye anatomy */}
        <path d="M -86 0 Q 0 -54 86 0 Q 0 54 -86 0 Z" fill="#ffffff" stroke="#334155" strokeWidth="2.8" />
        <circle r="30" fill={balanced ? '#0284c7' : '#64748b'} />
        <circle r="13" fill="#0f172a" />
        <circle cx="-6" cy="-7" r="4.5" fill="#ffffff" />
        {!balanced && (
          <g>
            <rect x="-92" y="-56" width="184" height="112" rx="14" fill="#0f172a" opacity="0.58" />
            <text y="66" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b91c1c">
              Night blindness: blurry dim-light vision
            </text>
          </g>
        )}
        {balanced && (
          <g>
            <path d="M -112 -18 L -90 -8 M -112 0 L -90 0 M -112 18 L -90 8" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
            <text y="66" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669">
              Clear sharp vision in dim light ✓
            </text>
          </g>
        )}
      </g>
    );
  }

  if (id === 'vitC') {
    return (
      <g transform="translate(450 148)">
        {/* Gums & Teeth */}
        <path d="M -92 -18 Q 0 -56 92 -18 V 12 Q 0 -8 -92 12 Z" fill={balanced ? '#fda4af' : '#be123c'} stroke="#881337" strokeWidth="2" />
        {[-60, -30, 0, 30, 60].map((tx) => (
          <rect key={tx} x={tx - 13} y="-4" width="26" height="36" rx="7" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.8" />
        ))}
        {!balanced &&
          [-45, -15, 15, 45].map((bx, i) => (
            <circle key={i} cx={bx} cy={2 + Math.sin(t * 4 + i) * 3} r="5.5" fill="#dc2626" opacity="0.9" />
          ))}
        <text y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill={balanced ? '#059669' : '#b91c1c'}>
          {balanced ? 'Firm, healthy pink gums ✓' : 'Scurvy: swollen, bleeding gums'}
        </text>
      </g>
    );
  }

  if (id === 'vitD') {
    return (
      <g transform="translate(450 144)">
        {/* Real Bone SVG — Femur pair */}
        {[-44, 44].map((bx, idx) => (
          <g key={idx} transform={`translate(${bx} 0)`}>
            {balanced ? (
              <path
                d="M -9 -46 C -20 -58 2 -68 0 -46 L 0 46 C 2 68 -20 58 -9 46 C 4 38 14 46 14 38 L 14 -38 C 14 -46 4 -38 -9 -46 Z"
                fill="#fef9c3"
                stroke="#92400e"
                strokeWidth="2.2"
              />
            ) : (
              <path
                d={`M -10 -46 Q ${idx === 0 ? -34 : 34} 0 -10 46 L 8 46 Q ${idx === 0 ? -16 : 52} 0 8 -46 Z`}
                fill="#fde68a"
                stroke="#b91c1c"
                strokeWidth="2.2"
                strokeDasharray="6 2"
              />
            )}
            <circle cx="-4" cy="-46" r="8" fill={balanced ? '#fef9c3' : '#fde68a'} stroke={balanced ? '#92400e' : '#b91c1c'} strokeWidth="1.8" />
            <circle cx="8" cy="-46" r="8" fill={balanced ? '#fef9c3' : '#fde68a'} stroke={balanced ? '#92400e' : '#b91c1c'} strokeWidth="1.8" />
            <circle cx="-4" cy="46" r="8" fill={balanced ? '#fef9c3' : '#fde68a'} stroke={balanced ? '#92400e' : '#b91c1c'} strokeWidth="1.8" />
            <circle cx="8" cy="46" r="8" fill={balanced ? '#fef9c3' : '#fde68a'} stroke={balanced ? '#92400e' : '#b91c1c'} strokeWidth="1.8" />
          </g>
        ))}
        <text y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill={balanced ? '#059669' : '#b91c1c'}>
          {balanced ? 'Dense, straight, strong bones ✓' : 'Rickets: soft, bowed bones'}
        </text>
      </g>
    );
  }

  if (id === 'iodine') {
    return (
      <g transform="translate(450 144)">
        {/* Neck & Trachea */}
        <path d="M -38 -56 Q -28 0 -46 56 H 46 Q 28 0 38 -56 Z" fill="#fed7aa" stroke="#c2410c" strokeWidth="1.8" />
        <rect x="-8" y="-50" width="16" height="96" rx="6" fill="#cbd5e1" opacity="0.7" />
        {/* Butterfly Thyroid Gland */}
        <g transform={`scale(${balanced ? 1 : 1.75 + Math.sin(t * 2) * 0.04})`}>
          <ellipse cx="-16" cy="4" rx="14" ry="20" fill={balanced ? '#e879f9' : '#c026d3'} stroke="#701a75" strokeWidth="1.8" />
          <ellipse cx="16" cy="4" rx="14" ry="20" fill={balanced ? '#e879f9' : '#c026d3'} stroke="#701a75" strokeWidth="1.8" />
          <rect x="-6" y="0" width="12" height="8" rx="3" fill="#a21caf" />
        </g>
        <text y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill={balanced ? '#059669' : '#b91c1c'}>
          {balanced ? 'Normal healthy thyroid gland ✓' : 'Goitre: visibly swollen neck gland'}
        </text>
      </g>
    );
  }

  if (id === 'iron') {
    const rbcCount = balanced ? 8 : 3;
    return (
      <g transform="translate(450 144)">
        {/* Blood vessel cross-section */}
        <rect x="-112" y="-36" width="224" height="72" rx="36" fill="#fee2e2" stroke="#991b1b" strokeWidth="2.6" />
        {Array.from({ length: rbcCount }).map((_, idx) => {
          const cx = -96 + ((idx * 34 + t * (balanced ? 42 : 20)) % 192);
          const cy = (idx % 2 === 0 ? -12 : 12);
          return (
            <g key={idx} transform={`translate(${cx} ${cy})`}>
              <ellipse rx="14" ry="9" fill={balanced ? '#dc2626' : '#fda4af'} stroke={balanced ? '#7f1d1d' : '#f43f5e'} strokeWidth="1.6" />
              <ellipse rx="6" ry="3.5" fill={balanced ? '#991b1b' : '#fecdd3'} />
              {balanced && <circle cx="8" cy="-8" r="3" fill="#38bdf8" />}
            </g>
          );
        })}
        {/* Leafy greens boost icon */}
        <g transform="translate(-88 -54)">
          <circle r="12" fill={balanced ? '#dcfce7' : '#f1f5f9'} stroke={balanced ? '#16a34a' : '#cbd5e1'} strokeWidth="1.5" />
          <path d="M -5 5 Q 0 -9 6 -4 Q 4 5 -5 5 Z" fill={balanced ? '#16a34a' : '#94a3b8'} />
        </g>
        <text x="-70" y="-50" fontSize="9.5" fontWeight="700" fill={balanced ? '#15803d' : '#64748b'}>
          Leafy greens brighten RBCs!
        </text>
        <text y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill={balanced ? '#059669' : '#b91c1c'}>
          {balanced ? 'Many bright crimson RBCs carrying O₂ ✓' : 'Anaemia: fewer, paler red blood cells'}
        </text>
      </g>
    );
  }

  if (id === 'roughage') {
    const bolusX = balanced ? -80 + ((t * 52) % 160) : -12 + Math.sin(t * 2) * 4;
    return (
      <g transform="translate(450 144)">
        {/* Smooth intestinal tract */}
        <path
          d="M -108 -14 H 108 M -108 26 H 108"
          stroke="#c2410c"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect x="-108" y="-12" width="216" height="36" fill="#ffedd5" />
        {/* Green fibre strands + smooth bolus */}
        <g transform={`translate(${bolusX} 6)`}>
          <ellipse rx="22" ry="12" fill={balanced ? '#a16207' : '#78350f'} />
          {balanced && (
            <>
              <line x1="-14" y1="-4" x2="10" y2="-6" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="-8" y1="5" x2="14" y2="2" stroke="#22c55e" strokeWidth="2.6" strokeLinecap="round" />
            </>
          )}
        </g>
        {balanced ? (
          <path d="M 60 6 H 96 M 86 -2 L 96 6 L 86 14" stroke="#16a34a" strokeWidth="3" fill="none" strokeLinecap="round" />
        ) : (
          <text y="-26" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#b91c1c">
            Sluggish / Stuck movement
          </text>
        )}
        <text y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill={balanced ? '#059669' : '#b91c1c'}>
          {balanced ? 'Smooth waste movement along tract ✓' : 'Low fibre causes sluggish digestion'}
        </text>
      </g>
    );
  }

  if (id === 'protein') {
    return (
      <g transform="translate(450 144)">
        {/* Muscle fibres */}
        {[-32, -16, 0, 16, 32].map((my, i) => (
          <rect
            key={i}
            x="-86"
            y={my - (balanced ? 6 : 3)}
            width="172"
            height={balanced ? 12 : 6}
            rx={balanced ? 6 : 3}
            fill={balanced ? '#dc2626' : '#fca5a5'}
            stroke={balanced ? '#991b1b' : '#f43f5e'}
            strokeWidth="1.2"
          />
        ))}
        <text y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill={balanced ? '#059669' : '#b91c1c'}>
          {balanced ? 'Strong, firm muscle growth & repair ✓' : 'Weak muscles & slower body growth'}
        </text>
      </g>
    );
  }

  if (id === 'vitB1') {
    return (
      <g transform="translate(450 144)">
        {/* Nerve axon + signal pulses */}
        <path d="M -98 0 H 98" stroke="#0284c7" strokeWidth="10" strokeLinecap="round" opacity="0.25" />
        <path d="M -98 0 H 98" stroke={balanced ? '#0284c7' : '#94a3b8'} strokeWidth="4" strokeLinecap="round" />
        {[-48, 0, 48].map((sx) => (
          <rect key={sx} x={sx - 16} y="-14" width="32" height="28" rx="8" fill={balanced ? '#bae6fd' : '#e2e8f0'} stroke={balanced ? '#0284c7' : '#94a3b8'} strokeWidth="1.8" />
        ))}
        {balanced && (
          <circle cx={-92 + ((t * 110) % 184)} cy="0" r="7" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
        )}
        <text y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill={balanced ? '#059669' : '#b91c1c'}>
          {balanced ? 'Fast nerve signals & active muscles ✓' : 'Beriberi: weak muscles, slow energy'}
        </text>
      </g>
    );
  }

  if (id === 'water') {
    return (
      <g transform="translate(450 144)">
        {[-52, 0, 52].map((cx, i) => (
          <circle
            key={i}
            cx={cx}
            cy={i === 1 ? -14 : 10}
            r={balanced ? 26 + Math.sin(t * 2 + i) * 1.5 : 17}
            fill={balanced ? '#7dd3fc' : '#e2e8f0'}
            stroke={balanced ? '#0284c7' : '#64748b'}
            strokeWidth={balanced ? 2.4 : 2}
            strokeDasharray={balanced ? undefined : '4 3'}
          />
        ))}
        <text y="66" textAnchor="middle" fontSize="11" fontWeight="800" fill={balanced ? '#059669' : '#b91c1c'}>
          {balanced ? 'Plump hydrated cells & waste removal ✓' : 'Dehydration: shrunken tired cells'}
        </text>
      </g>
    );
  }

  // Carbs & Fats default: Energy gauge
  return (
    <g transform="translate(450 144)">
      <rect x="-82" y="-34" width="154" height="68" rx="12" fill="#ffffff" stroke="#475569" strokeWidth="3" />
      <rect x="72" y="-14" width="12" height="28" rx="3" fill="#475569" />
      <rect
        x="-74"
        y="-26"
        width={balanced ? 138 : 34}
        height="52"
        rx="8"
        fill={balanced ? '#f59e0b' : '#ef4444'}
      />
      <path d={`M -16 -22 L 10 2 H -2 L -8 24 L 18 -4 H 4 Z`} fill="#ffffff" opacity={balanced ? 0.92 : 0.45} />
      <text y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill={balanced ? '#059669' : '#b91c1c'}>
        {balanced ? 'High sustained energy for work & play ✓' : 'Low energy, weakness & fatigue'}
      </text>
    </g>
  );
}

export function S03NutrientsDeficiencySim() {
  const t = useTick(true);
  const [selectedId, setSelectedId] = useState('vitD');
  const [balanced, setBalanced] = useState(false);
  const [seen, setSeen] = useState({ vitD: true });

  const nutrient = NUTRIENTS.find((n) => n.id === selectedId) || NUTRIENTS[0];
  const completed = Object.keys(seen).length >= 5;

  function pick(id) {
    setSelectedId(id);
    setSeen((p) => ({ ...p, [id]: true }));
  }

  return (
    <LabShell
      question="Which body parts depend on each nutrient, and what happens when one is missing?"
      note={`${nutrient.name} (${nutrient.target}): ${nutrient.role} Sources: ${nutrient.sources}.`}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={!balanced} onClick={() => setBalanced(false)}>
          Deficient State
        </Pill>
        <Pill active={balanced} onClick={() => setBalanced(true)}>
          Balanced State
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 320" className="h-[270px] w-full sm:h-[310px]">
          <rect width="640" height="320" fill="#f8fafc" />

          {/* Left Human Silhouette Card */}
          <rect x="18" y="14" width="244" height="292" rx="16" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
          <text x="140" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">
            Click Body Hotspot
          </text>

          {/* Clean stylized human silhouette */}
          <g fill="#e2e8f0" stroke="#64748b" strokeWidth="2">
            {/* Head */}
            <circle cx="140" cy="70" r="21" />
            {/* Neck */}
            <rect x="132" y="90" width="16" height="14" rx="4" />
            {/* Torso */}
            <path d="M 108 106 Q 140 98 172 106 L 166 196 H 114 Z" />
            {/* Arms */}
            <path d="M 108 108 L 86 168 L 98 174 L 116 128" />
            <path d="M 172 108 L 194 168 L 182 174 L 164 128" />
            {/* Legs */}
            <path d="M 116 196 L 112 276 H 130 L 136 206" />
            <path d="M 164 196 L 168 276 H 150 L 144 206" />
          </g>

          {/* Subtle internal digestive loop */}
          <path d="M 134 150 Q 150 156 132 168 Q 148 178 136 188" fill="none" stroke="#94a3b8" strokeWidth="3" opacity="0.55" />

          {/* Interactive Hotspots */}
          {NUTRIENTS.map((n) => {
            const active = n.id === nutrient.id;
            return (
              <g
                key={n.id}
                transform={`translate(${n.hotspot.x} ${n.hotspot.y})`}
                onClick={() => pick(n.id)}
                style={{ cursor: 'pointer' }}
              >
                {active && (
                  <circle r={12 + Math.sin(t * 5) * 2.5} fill={n.badgeColor} opacity="0.28" />
                )}
                <circle
                  r={active ? 7.5 : 5}
                  fill={active ? n.badgeColor : '#ffffff'}
                  stroke={n.badgeColor}
                  strokeWidth="2.2"
                />
              </g>
            );
          })}

          {/* Leader line from active hotspot to zoom card */}
          <line
            x1={nutrient.hotspot.x + 8}
            y1={nutrient.hotspot.y}
            x2="278"
            y2="148"
            stroke={nutrient.badgeColor}
            strokeWidth="2"
            strokeDasharray="4 3"
            opacity="0.7"
          />

          {/* Right Zoomed Organ Detail Panel */}
          <rect x="278" y="14" width="344" height="292" rx="16" fill="#ffffff" stroke={balanced ? '#6ee7b7' : '#fca5a5'} strokeWidth="2" />
          <rect x="296" y="30" width="112" height="22" rx="11" fill={balanced ? '#d1fae5' : '#fee2e2'} />
          <text x="352" y="45" textAnchor="middle" fontSize="10" fontWeight="800" fill={balanced ? '#065f46' : '#991b1b'}>
            {balanced ? 'BALANCED' : 'DEFICIENT'}
          </text>
          <text x="450" y="72" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">
            {nutrient.name} — {nutrient.target}
          </text>

          <OrganZoom nutrient={nutrient} balanced={balanced} t={t} />

          {/* Bottom strip: Deficiency & Food Sources */}
          <rect x="296" y="236" width="308" height="54" rx="10" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />
          <text x="308" y="255" fontSize="10" fontWeight="800" fill="#b91c1c">
            If Missing: <tspan fontWeight="600" fill="#1e293b">{nutrient.deficiency}</tspan>
          </text>
          <text x="308" y="275" fontSize="10" fontWeight="800" fill="#0f766e">
            Food Sources: <tspan fontWeight="600" fill="#1e293b">{nutrient.sources}</tspan>
          </text>
        </svg>
      </Scene>

      <div className="flex flex-wrap justify-center gap-1.5">
        {NUTRIENTS.map((n) => (
          <Pill key={n.id} active={selectedId === n.id} onClick={() => pick(n.id)}>
            {n.name} {seen[n.id] ? '✓' : ''}
          </Pill>
        ))}
      </div>
    </LabShell>
  );
}
