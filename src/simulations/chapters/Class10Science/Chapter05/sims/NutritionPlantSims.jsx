import {
  LabCanvas,
  BunsenBurner,
  Beaker,
  WatchGlass,
  WireGauzeTripod,
  GasPlume,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp, SEED_POINTS } from '../../Chapter01/sims/labMath';

// =====================================================================
// SIM 01: Life Maintenance & Cellular Energy (5.1)
// =====================================================================
export function Sim01LifeMaintenance({ preset = 'animal', values = {} }) {
  const isLiving = preset !== 'toy';
  const supply = isLiving ? clamp01((values.supply ?? 75) / 100) : 0;

  const meta = {
    animal: { label: 'Sleeping Cat', note: 'Slow breathing & cell repair still active' },
    plant: { label: 'Growing Shoot', note: 'Slow invisible growth & molecular maintenance' },
    human: { label: 'Resting Person', note: 'Heart, brain & cell repair require continuous energy' },
    toy: { label: 'Winding Toy Car', note: 'Visible motion only — NO cellular organisation or repair' },
  }[preset] || { label: 'Sleeping Cat', note: 'Cellular maintenance active' };

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {meta.label}: {meta.note}
        </text>
      </g>

      {/* Left subject card */}
      <rect x={36} y={60} width={235} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={153} y={84} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        External Appearance
      </text>

      {preset === 'animal' && (
        <g transform="translate(153, 174)">
          <ellipse cx={0} cy={14} rx={52} ry={28} fill="#fed7aa" stroke="#ea580c" strokeWidth={1.8} />
          <circle cx={-34} cy={-4} r={20} fill="#fdba74" stroke="#ea580c" strokeWidth={1.8} />
          <polygon points="-48,-18 -42,-34 -32,-20" fill="#ea580c" />
          <polygon points="-28,-20 -20,-34 -16,-16" fill="#ea580c" />
          <path d="M-40,-4 Q-36,0 -32,-4 M-28,-4 Q-24,0 -20,-4" fill="none" stroke="#7c2d12" strokeWidth={1.6} />
          <text x={24} y={-28} fontSize={11} fontWeight="800" fill="#64748b">Zzz...</text>
        </g>
      )}
      {preset === 'plant' && (
        <g transform="translate(153, 212)">
          <polygon points="-28,0 28,0 22,42 -22,42" fill="#d97706" stroke="#92400e" strokeWidth={1.6} />
          <line x1={0} y1={0} x2={0} y2={-86} stroke="#15803d" strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={-22} cy={-44} rx={22} ry={10} transform="rotate(-24 -22 -44)" fill="#22c55e" stroke="#15803d" />
          <ellipse cx={22} cy={-62} rx={22} ry={10} transform="rotate(24 22 -62)" fill="#22c55e" stroke="#15803d" />
        </g>
      )}
      {preset === 'human' && (
        <g transform="translate(153, 176)">
          <rect x={-54} y={24} width={108} height={14} rx={4} fill="#cbd5e1" />
          <circle cx={-34} cy={-2} r={16} fill="#fde68a" stroke="#b45309" strokeWidth={1.5} />
          <rect x={-14} y={4} width={60} height={20} rx={10} fill="#0f766e" opacity={0.85} />
          <text x={0} y={-32} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">Calm Resting Body</text>
        </g>
      )}
      {preset === 'toy' && (
        <g transform="translate(153, 182)">
          <rect x={-48} y={-14} width={96} height={32} rx={8} fill="#ef4444" stroke="#991b1b" strokeWidth={1.6} />
          <rect x={-26} y={-32} width={52} height={20} rx={6} fill="#fca5a5" stroke="#991b1b" />
          <circle cx={-28} cy={22} r={12} fill="#334155" />
          <circle cx={28} cy={22} r={12} fill="#334155" />
          <text x={0} y={54} textAnchor="middle" fontSize={10} fontWeight="800" fill="#b91c1c">Moves via spring — NOT alive</text>
        </g>
      )}

      <text x={153} y={276} textAnchor="middle" fontSize={10.5} fontWeight="800" fill={isLiving ? '#0f766e' : '#b91c1c'}>
        {isLiving ? 'Living Organism (Active Cells)' : 'Non-Living Object'}
      </text>

      {/* Right cellular maintenance panel */}
      <rect x={286} y={60} width={318} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={445} y={84} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        {isLiving ? 'Internal Cellular Maintenance Pathways' : 'Inside Non-Living Material'}
      </text>

      {isLiving ? (
        <g transform="translate(445, 182)">
          <ellipse cx={0} cy={0} rx={72} ry={50} fill="#f0fdfa" stroke="#0f766e" strokeWidth={2} />
          <circle cx={0} cy={0} r={22} fill="#ccfbf1" stroke="#0f766e" strokeWidth={1.5} />
          <text x={0} y={4} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
            Cell Repair
          </text>

          {[
            { dx: -116, dy: -36, title: '1. Nutrition', sub: 'Food in', ok: supply > 0.2 },
            { dx: 116, dy: -36, title: '2. Respiration', sub: 'O₂ → Energy', ok: supply > 0.2 },
            { dx: -116, dy: 42, title: '3. Transport', sub: 'Deliver materials', ok: supply > 0.4 },
            { dx: 116, dy: 42, title: '4. Excretion', sub: 'Wastes out', ok: supply > 0.4 },
          ].map((p) => (
            <g key={p.title} transform={`translate(${p.dx}, ${p.dy})`}>
              <rect x={-52} y={-20} width={104} height={40} rx={8} fill={p.ok ? '#ecfdf5' : '#fef2f2'} stroke={p.ok ? '#10b981' : '#ef4444'} />
              <text x={0} y={-3} textAnchor="middle" fontSize={9.5} fontWeight="800" fill={p.ok ? '#065f46' : '#991b1b'}>
                {p.title}
              </text>
              <text x={0} y={12} textAnchor="middle" fontSize={8.8} fontWeight="700" fill="#475569">
                {p.ok ? `${p.sub} ✓` : 'Low Supply!'}
              </text>
            </g>
          ))}
        </g>
      ) : (
        <g transform="translate(445, 182)">
          <rect x={-120} y={-44} width={240} height={88} rx={12} fill="#fef2f2" stroke="#fca5a5" />
          <text x={0} y={-10} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#b91c1c">
            No Cells · No Respiration · No Repair
          </text>
          <text x={0} y={14} textAnchor="middle" fontSize={10} fontWeight="600" fill="#475569">
            Visible movement alone cannot define life!
          </text>
        </g>
      )}

      <text x={320} y={322} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
        Qualitative maintenance model · Living cells need continuous energy & waste removal
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 02: Diffusion & Body Size (5.1)
// =====================================================================
export function Sim02DiffusionBodySize({ preset = 'large_no_vessel', values = {} }) {
  const t = clamp01((values.time ?? 65) / 100);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'single'
            ? 'Single Cell: Entire Surface Contacts Environment → Fast Diffusion'
            : preset === 'large_no_vessel'
              ? 'Large Organism (Diffusion Only): Deep Cells Starve of O₂ & Food!'
              : 'Large Organism + Transport Vessels: Rapid Delivery to Every Cell'}
        </text>
      </g>

      <rect x={60} y={56} width={520} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {preset === 'single' ? (
        <g transform="translate(320, 175)">
          <circle cx={0} cy={0} r={46} fill="#ecfdf5" stroke="#0f766e" strokeWidth={2.4} />
          <circle cx={0} cy={0} r={14} fill="#0f766e" fillOpacity={0.25} stroke="#0f766e" />
          <text x={0} y={4} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">Centre</text>
          {SEED_POINTS.slice(0, 8).map(([px, py], i) => {
            const ang = (i / 8) * Math.PI * 2;
            const dist = lerp(74, 24 + px * 10, t);
            return <circle key={i} cx={Math.cos(ang) * dist} cy={Math.sin(ang) * dist + (py - 0.5) * 8} r={4.5} fill="#0284c7" />;
          })}
          <text x={0} y={76} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
            Short diffusion distance (~µm) → Rapid access!
          </text>
        </g>
      ) : (
        <g transform="translate(320, 175)">
          {/* Multicellular grid */}
          {[-2, -1, 0, 1, 2].map((gx) =>
            [-2, -1, 0, 1, 2].map((gy) => {
              const distFromEdge = Math.min(2 - Math.abs(gx), 2 - Math.abs(gy));
              const reached = preset === 'large_vessels' ? t > 0.2 : distFromEdge === 0 ? t > 0.15 : false;
              return (
                <rect
                  key={`${gx}-${gy}`}
                  x={gx * 34 - 16}
                  y={gy * 34 - 16}
                  width={32}
                  height={32}
                  rx={6}
                  fill={reached ? '#ccfbf1' : '#fef2f2'}
                  stroke={reached ? '#0f766e' : '#ef4444'}
                  strokeWidth={1.2}
                />
              );
            }),
          )}
          {/* Optional internal blood vessel channel */}
          {preset === 'large_vessels' && (
            <path d="M-118,0 L118,0 M0,-94 L0,94" stroke="#dc2626" strokeWidth={5} strokeLinecap="round" opacity={0.75} />
          )}
          {/* Moving O2 / nutrient tracers */}
          {SEED_POINTS.slice(0, 10).map(([px, py], i) => {
            const ang = (i / 10) * Math.PI * 2;
            const rPos = preset === 'large_vessels'
              ? lerp(112, 16 + px * 32, t)
              : lerp(112, 74 + py * 12, t);
            return <circle key={i} cx={Math.cos(ang) * rPos} cy={Math.sin(ang) * rPos} r={4.5} fill="#0284c7" />;
          })}
        </g>
      )}

      <text x={320} y={322} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
        {preset === 'large_no_vessel'
          ? 'Interior cells are cut off from surface → Diffusion is too slow for large bodies'
          : 'All interior cells receive nutrients & O₂ within life-sustaining time'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 03: Autotroph vs Heterotroph Nutrition (5.2)
// =====================================================================
export function Sim03AutotrophHeterotroph({ preset = 'fungus' }) {
  const profiles = {
    plant: {
      title: 'Green Plant — Autotrophic Nutrition',
      carbon: 'Inorganic Carbon (CO₂ + H₂O)',
      mode: 'Synthesises own glucose using Sunlight + Chlorophyll',
      badge: 'Autotroph (Producer)',
      col: '#16a34a',
    },
    animal: {
      title: 'Animal — Holozoic Heterotroph (Internal Digestion)',
      carbon: 'Organic Food (Plants / Animals)',
      mode: 'Ingests whole food & breaks it down inside digestive tract',
      badge: 'Heterotroph (Internal)',
      col: '#d97706',
    },
    fungus: {
      title: 'Bread Mould (Fungus) — Saprotrophic (External Digestion)',
      carbon: 'Dead / Decaying Organic Food',
      mode: 'Secretes digestive enzymes OUTSIDE onto food, then absorbs nutrients',
      badge: 'Heterotroph (External)',
      col: '#7c3aed',
    },
    bacteria: {
      title: 'Diverse Bacteria — Varied Strategies',
      carbon: 'Some Photosynthetic · Many Heterotrophic Decomposers',
      mode: 'Not all bacteria are autotrophs — diverse inorganic or organic sources',
      badge: 'Mixed Nutrition Modes',
      col: '#0284c7',
    },
  };
  const p = profiles[preset] || profiles.fungus;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {p.title}
        </text>
      </g>

      <rect x={54} y={58} width={270} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      {preset === 'fungus' && (
        <g transform="translate(189, 178)">
          <rect x={-90} y={32} width={180} height={46} rx={10} fill="#fef3c7" stroke="#d97706" />
          <text x={0} y={58} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#92400e">
            Bread / Food Outside Body
          </text>
          <path d="M-40,32 L-40,-34 M0,32 L0,-46 M40,32 L40,-30" stroke="#7c3aed" strokeWidth={3} />
          <circle cx={-40} cy={-38} r={8} fill="#7c3aed" />
          <circle cx={0} cy={-50} r={9} fill="#7c3aed" />
          <circle cx={40} cy={-34} r={8} fill="#7c3aed" />
          <text x={0} y={-72} textAnchor="middle" fontSize={10} fontWeight="800" fill="#6d28d9">
            Enzymes Out ↓ · Absorbed Nutrients ↑
          </text>
        </g>
      )}
      {preset === 'plant' && (
        <g transform="translate(189, 198)">
          <circle cx={-56} cy={-78} r={20} fill="#fde047" stroke="#eab308" />
          <line x1={0} y1={42} x2={0} y2={-48} stroke="#16a34a" strokeWidth={4} />
          <ellipse cx={-28} cy={-16} rx={26} ry={12} transform="rotate(-20 -28 -16)" fill="#22c55e" />
          <ellipse cx={28} cy={-26} rx={26} ry={12} transform="rotate(20 28 -26)" fill="#22c55e" />
          <text x={0} y={66} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#15803d">
            CO₂ + H₂O → Organic Sugar
          </text>
        </g>
      )}
      {preset === 'animal' && (
        <g transform="translate(189, 175)">
          <rect x={-72} y={-36} width={144} height={72} rx={16} fill="#fff7ed" stroke="#ea580c" strokeWidth={1.8} />
          <path d="M-56,0 L-10,0 Q18,-18 26,0 Q34,18 56,0" fill="none" stroke="#ea580c" strokeWidth={6} strokeLinecap="round" />
          <text x={0} y={56} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#c2410c">
            Digestion Inside Body Cavity
          </text>
        </g>
      )}
      {preset === 'bacteria' && (
        <g transform="translate(189, 175)">
          <rect x={-64} y={-40} width={52} height={24} rx={12} fill="#86efac" stroke="#16a34a" />
          <text x={-38} y={-24} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#14532d">Photo</text>
          <rect x={12} y={10} width={56} height={24} rx={12} fill="#bae6fd" stroke="#0284c7" />
          <text x={40} y={26} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#0c4a6e">Saprotroph</text>
          <text x={0} y={62} textAnchor="middle" fontSize={10} fontWeight="700" fill="#334155">
            Varies widely across bacterial species
          </text>
        </g>
      )}

      {/* Right classification summary */}
      <rect x={342} y={58} width={246} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <rect x={364} y={80} width={202} height={32} rx={16} fill="#f0fdfa" stroke={p.col} />
      <text x={465} y={100} textAnchor="middle" fontSize={11.5} fontWeight="800" fill={p.col}>
        {p.badge}
      </text>
      <text x={465} y={142} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
        Carbon Source:
      </text>
      <text x={465} y={160} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
        {p.carbon}
      </text>
      <text x={465} y={196} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
        Mechanism:
      </text>
      <text x={465} y={216} textAnchor="middle" fontSize={9.8} fontWeight="600" fill="#475569">
        {p.mode.slice(0, 38)}
      </text>
      <text x={465} y={232} textAnchor="middle" fontSize={9.8} fontWeight="600" fill="#475569">
        {p.mode.slice(38)}
      </text>

      <text x={320} y={322} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
        All heterotrophs depend directly or indirectly on autotrophs for organic food
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 04: Photosynthesis Factory & Leaf Microscope (5.2.1 Fig 5.1)
// =====================================================================
export function Sim04PhotosynthesisFactory({ preset = 'factory', values = {} }) {
  const light = clamp01((values.light ?? 80) / 100);
  const co2 = clamp01((values.co2 ?? 75) / 100);
  const rate = Math.min(light, co2);

  if (preset === 'leaf_micro') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Fig. 5.1 Leaf Cross-Section — Chloroplasts Inside Mesophyll Cells
          </text>
        </g>

        <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
        {/* Cuticle & Upper epidermis */}
        <rect x={80} y={76} width={480} height={10} rx={4} fill="#bef264" />
        <rect x={80} y={86} width={480} height={26} fill="#ecfdf5" stroke="#86efac" />
        <text x={320} y={103} textAnchor="middle" fontSize={10} fontWeight="800" fill="#166534">
          Waxy Cuticle & Upper Epidermis (Transparent)
        </text>

        {/* Mesophyll cells packed with green chloroplasts */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} transform={`translate(${108 + i * 76}, 122)`}>
            <rect x={0} y={0} width={60} height={76} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={1.4} />
            {[
              [16, 18], [44, 22], [18, 42], [42, 48], [22, 62], [44, 64],
            ].map(([cx, cy], j) => (
              <ellipse key={j} cx={cx} cy={cy} rx={7} ry={4} fill="#15803d" />
            ))}
          </g>
        ))}

        {/* Air spaces & lower epidermis with Stoma */}
        <rect x={80} y={248} width={205} height={24} fill="#ecfdf5" stroke="#86efac" />
        <rect x={355} y={248} width={205} height={24} fill="#ecfdf5" stroke="#86efac" />
        <ellipse cx={292} cy={260} rx={11} ry={13} fill="#22c55e" stroke="#14532d" />
        <ellipse cx={348} cy={260} rx={11} ry={13} fill="#22c55e" stroke="#14532d" />
        <text x={320} y={264} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">Stoma</text>

        <text x={320} y={322} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
          Chloroplasts hold green chlorophyll molecules — the site of photosynthesis
        </text>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Photosynthesis Factory (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂)
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* Sun + Rays */}
      <circle cx={112} cy={104} r={24} fill="#fde047" opacity={0.3 + light * 0.7} stroke="#eab308" />
      <text x={112} y={108} textAnchor="middle" fontSize={10} fontWeight="800" fill="#854d0e">Sunlight</text>

      {/* Chloroplast Factory core */}
      <g transform="translate(320, 174)">
        <ellipse cx={0} cy={0} rx={96} ry={58} fill="#dcfce7" stroke="#16a34a" strokeWidth={2.5} />
        <text x={0} y={-10} textAnchor="middle" fontSize={13} fontWeight="800" fill="#14532d">
          Chloroplast
        </text>
        <text x={0} y={10} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#15803d">
          {rate > 0.18 ? `Active Output: ${Math.round(rate * 100)}%` : 'Missing Input — Paused!'}
        </text>
      </g>

      {/* Inputs left & bottom */}
      <rect x={76} y={156} width={118} height={36} rx={8} fill="#f0f9ff" stroke="#0284c7" />
      <text x={135} y={178} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0369a1">
        CO₂ + H₂O ({Math.round(co2 * 100)}%)
      </text>
      <line x1={194} y1={174} x2={220} y2={174} stroke="#0284c7" strokeWidth={3} />

      {/* Outputs right */}
      <line x1={418} y1={160} x2={456} y2={140} stroke="#16a34a" strokeWidth={3} opacity={rate} />
      <rect x={456} y={114} width={112} height={42} rx={8} fill="#fef3c7" stroke="#d97706" opacity={0.25 + rate * 0.75} />
      <text x={512} y={139} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#92400e">Glucose / Starch</text>

      <line x1={418} y1={188} x2={456} y2={208} stroke="#0ea5e9" strokeWidth={3} opacity={rate} />
      <rect x={456} y={190} width={112} height={42} rx={8} fill="#e0f2fe" stroke="#0284c7" opacity={0.25 + rate * 0.75} />
      <text x={512} y={215} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0369a1">O₂ Released (from H₂O)</text>

      <text x={320} y={322} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
        Qualitative net process — any missing input (light, CO₂, H₂O or chlorophyll) halts sugar output
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 05: Activity 5.1 — Chlorophyll & Starch Test (Variegated Leaf)
// =====================================================================
export function Sim05ChlorophyllStarch({ values = {} }) {
  const s = clamp01((values.stage ?? 75) / 100);
  const step = s < 0.25 ? 1 : s < 0.5 ? 2 : s < 0.75 ? 3 : 4;
  const leafFill = step <= 2 ? '#fef9c3' : step === 3 ? '#f8fafc' : '#fde68a';
  const patchFill = step <= 2 ? '#22c55e' : step === 3 ? '#e2e8f0' : '#1e3a8a';

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 5.1: Variegated Leaf (Step {step}/4 — {step === 1 ? 'Destarched' : step === 2 ? 'Sunlight Exposed' : step === 3 ? 'Water-Bath Alcohol (Virtual)' : 'Iodine Starch Test'})
        </text>
      </g>

      {step === 3 ? (
        <>
          {/* Water-bath heating setup (no direct flame on alcohol!) */}
          <BunsenBurner x={200} y={322} heat={65} airHoleOpen={true} />
          <WireGauzeTripod x={200} y={322} standHeight={80} width={120} heat={65} />
          <Beaker x={144} y={142} w={112} h={100} fillRatio={0.62} liquidColor="#bae6fd" liquidOpacity={0.55} />
          <Beaker x={170} y={114} w={60} h={94} fillRatio={0.58} liquidColor="#dcfce7" liquidOpacity={0.75} />
          <text x={200} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
            Virtual Boiling Water Bath + Alcohol (Removes Chlorophyll)
          </text>
        </>
      ) : (
        <WatchGlass x={200} y={308} w={184} h={24} fillColor={leafFill} label="Variegated Croton / Money-Plant Leaf" />
      )}

      {/* Large magnified leaf view on right showing green/white patches turning blue-black/brown */}
      <g transform="translate(460, 175)">
        <rect x={-130} y={-95} width={260} height={190} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
        <path
          d="M0,-62 C52,-54 78,-14 66,34 C54,66 18,74 0,76 C-18,74 -54,66 -66,34 C-78,-14 -52,-54 0,-62 Z"
          fill={leafFill}
          stroke="#64748b"
          strokeWidth={1.8}
        />
        {/* Chlorophyll-containing central green -> blue-black zones */}
        <path d="M-26,-26 Q0,-44 30,-22 Q34,26 6,52 Q-28,36 -26,-26 Z" fill={patchFill} opacity={0.92} />
        <circle cx={-34} cy={18} r={14} fill={patchFill} opacity={0.92} />
        <text x={0} y={-72} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          {step === 4 ? 'Iodine Stain Result' : 'Leaf Region Map'}
        </text>
        <text x={0} y={88} textAnchor="middle" fontSize={10} fontWeight="800" fill={step === 4 ? '#1e3a8a' : '#15803d'}>
          {step === 4 ? 'Only Originally Green Regions → Blue-Black (Starch ✓)' : 'White Margin = No Chlorophyll'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 06: Activity 5.2 — CO2 Requirement Bell Jar (KOH)
// =====================================================================
export function Sim06Co2BellJar({ values = {} }) {
  const time = clamp01((values.time ?? 75) / 100);
  const tested = time >= 0.55;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 5.2 (Fig. 5.4): Bell Jar A (+ KOH absorbs CO₂) vs Bell Jar B (With CO₂)
        </text>
      </g>

      {/* Sunlight badge */}
      <circle cx={320} cy={70} r={16} fill="#fde047" stroke="#eab308" />

      {/* Left Bell Jar A: + KOH */}
      <g transform="translate(175, 224)">
        <path d="M-92,98 L-92,-24 C-92,-98 92,-98 92,-24 L92,98 Z" fill="#f8fafc" fillOpacity={0.35} stroke="#64748b" strokeWidth={2} />
        <rect x={-28} y={48} width={56} height={48} rx={4} fill="#b45309" />
        <line x1={0} y1={48} x2={0} y2={-38} stroke="#16a34a" strokeWidth={4} />
        <ellipse cx={-22} cy={-16} rx={24} ry={10} fill={tested ? '#fef3c7' : '#22c55e'} stroke="#15803d" />
        <ellipse cx={22} cy={-24} rx={24} ry={10} fill={tested ? '#fef3c7' : '#22c55e'} stroke="#15803d" />
        {/* WatchGlass of KOH inside Jar A */}
        <WatchGlass x={56} y={86} w={56} h={14} fillColor="#e2e8f0" particles={6} particleColor="#ffffff" />
        <text x={56} y={70} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#7c3aed">KOH</text>
      </g>
      <text x={175} y={342} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#b45309">
        Jar A (+KOH, No CO₂) → {tested ? 'No Blue-Black (No Starch)' : 'Exposing...'}
      </text>

      {/* Right Bell Jar B: Control with CO2 */}
      <g transform="translate(465, 224)">
        <path d="M-92,98 L-92,-24 C-92,-98 92,-98 92,-24 L92,98 Z" fill="#f0f9ff" fillOpacity={0.35} stroke="#64748b" strokeWidth={2} />
        <rect x={-28} y={48} width={56} height={48} rx={4} fill="#b45309" />
        <line x1={0} y1={48} x2={0} y2={-38} stroke="#16a34a" strokeWidth={4} />
        <ellipse cx={-22} cy={-16} rx={24} ry={10} fill={tested ? '#1e3a8a' : '#22c55e'} stroke="#1e293b" />
        <ellipse cx={22} cy={-24} rx={24} ry={10} fill={tested ? '#1e3a8a' : '#22c55e'} stroke="#1e293b" />
      </g>
      <text x={465} y={342} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#1e3a8a">
        Jar B (Control Air) → {tested ? 'Blue-Black Starch Present ✓' : 'Exposing...'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 07: Stomatal Pore & Guard Cells (Fig 5.3)
// =====================================================================
export function Sim07StomatalPore({ values = {} }) {
  const water = clamp01((values.water ?? 75) / 100);
  const openGap = water * 22;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Fig. 5.3 Stomatal Pore: {openGap > 7 ? 'Turgid Guard Cells (OPEN)' : 'Flaccid Guard Cells (CLOSED)'}
        </text>
      </g>

      <rect x={60} y={56} width={520} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      <g transform="translate(260, 175)">
        {/* Surrounding epidermal frame */}
        <ellipse cx={0} cy={0} rx={125} ry={88} fill="#ecfdf5" stroke="#86efac" strokeWidth={1.6} />

        {/* Central Stomatal Pore */}
        <ellipse cx={0} cy={0} rx={Math.max(2, openGap)} ry={54} fill="#0f172a" opacity={openGap > 2 ? 0.85 : 0.3} />

        {/* Left kidney-shaped Guard Cell */}
        <path
          d={`M ${-openGap * 0.4}, -62 C ${-76 - water * 14},-58 ${-76 - water * 14},58 ${-openGap * 0.4},62 C ${-openGap - 14},28 ${-openGap - 14},-28 ${-openGap * 0.4},-62 Z`}
          fill="#22c55e"
          stroke="#14532d"
          strokeWidth={2}
        />
        {/* Right kidney-shaped Guard Cell */}
        <path
          d={`M ${openGap * 0.4}, -62 C ${76 + water * 14},-58 ${76 + water * 14},58 ${openGap * 0.4},62 C ${openGap + 14},28 ${openGap + 14},-28 ${openGap * 0.4},-62 Z`}
          fill="#22c55e"
          stroke="#14532d"
          strokeWidth={2}
        />

        {/* Chloroplast dots inside guard cells */}
        {[-32, -38, -28].map((gx, i) => (
          <g key={i}>
            <circle cx={gx - water * 8} cy={(i - 1) * 28} r={4} fill="#14532d" />
            <circle cx={-gx + water * 8} cy={(i - 1) * 28} r={4} fill="#14532d" />
          </g>
        ))}

        {openGap > 8 && (
          <GasPlume x={-26} y={-44} width={52} height={46} intensity={water * 0.8} color="#38bdf8" opacity={0.55} kind="steam" label="H₂O / O₂ ↔ CO₂" />
        )}
      </g>

      <g transform="translate(490, 175)">
        <rect x={-72} y={-68} width={144} height={136} rx={12} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={-40} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">Guard Cell State</text>
        <text x={0} y={-12} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#0f172a">
          {openGap > 7 ? 'Water Enters → Swells' : 'Water Leaves → Shrinks'}
        </text>
        <text x={0} y={14} textAnchor="middle" fontSize={9.8} fontWeight="600" fill="#475569">
          {openGap > 7 ? 'CO₂ diffuses in; transpiration' : 'Conserves water when closed'}
        </text>
        <text x={0} y={32} textAnchor="middle" fontSize={9.8} fontWeight="600" fill="#475569">
          {openGap > 7 ? 'water vapour exits pore.' : '(limits CO₂ uptake too).'}
        </text>
      </g>

      <text x={320} y={322} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
        Water influx swells guard cells to open the stomatal pore; closing saves water
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 08: Unicellular Nutrition — Amoeba & Paramecium (Fig 5.5)
// =====================================================================
export function Sim08UnicellularNutrition({ preset = 'amoeba', values = {} }) {
  const f = clamp01((values.feed ?? 60) / 100);
  const stageLabel = f < 0.3 ? '1. Approach Food' : f < 0.62 ? '2. Ingestion' : f < 0.85 ? '3. Digestion in Vacuole' : '4. Absorption & Egestion';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'amoeba'
            ? `Fig. 5.5 Amoeba: Pseudopodia → Food Vacuole (${stageLabel})`
            : 'Paramecium: Fixed Shape · Cilia Sweep Food to Oral Spot'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#f0f9ff" stroke="#bae6fd" strokeWidth={1.6} />

      {preset === 'amoeba' ? (
        <g transform="translate(260, 175)">
          {/* Amoeba body extending pseudopodia to engulf particle */}
          <path
            d={`M-74,10 C-94,-42 -26,-78 28,-54 C${64 + f * 30},${-46 + f * 18} ${84 - f * 24},-18 ${46 - f * 12},0 C${84 - f * 24},18 ${64 + f * 30},${46 - f * 18} 24,56 C-32,74 -70,48 -74,10 Z`}
            fill="#bae6fd"
            stroke="#0284c7"
            strokeWidth={2.4}
          />
          <circle cx={-28} cy={-10} r={16} fill="#7c3aed" fillOpacity={0.28} stroke="#6d28d9" strokeWidth={1.5} />
          <text x={-28} y={-6} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#5b21b6">Nucleus</text>

          {/* Food particle moving inside & shrinking as digested */}
          <circle
            cx={lerp(96, -8, Math.min(1, f * 1.4))}
            cy={f > 0.85 ? 46 : 0}
            r={f > 0.65 && f < 0.85 ? 16 : 9}
            fill={f > 0.65 && f < 0.85 ? '#fef3c7' : '#f59e0b'}
            stroke="#d97706"
            strokeWidth={1.8}
          />
          {f > 0.6 && f < 0.86 && (
            <text x={lerp(96, -8, Math.min(1, f * 1.4))} y={-22} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#b45309">
              Food Vacuole
            </text>
          )}
          {f >= 0.86 && (
            <text x={24} y={60} fontSize={10} fontWeight="800" fill="#b91c1c">
              Egestion (Undigested solid out)
            </text>
          )}
        </g>
      ) : (
        <g transform="translate(260, 175)">
          {/* Slipper shaped Paramecium with oral groove & beating cilia */}
          <path
            d="M-95,-14 C-95,-58 65,-58 95,0 C65,58 -95,58 -95,14 C-45,14 -38,6 -52,0 C-38,-6 -45,-14 -95,-14 Z"
            fill="#ccfbf1"
            stroke="#0f766e"
            strokeWidth={2.4}
          />
          {Array.from({ length: 14 }).map((_, i) => {
            const x = -80 + i * 13;
            return (
              <g key={i} stroke="#0f766e" strokeWidth={1.5}>
                <line x1={x} y1={-46} x2={x - 4 + Math.sin(f * 12 + i) * 4} y2={-56} />
                <line x1={x} y1={46} x2={x - 4 - Math.sin(f * 12 + i) * 4} y2={56} />
              </g>
            );
          })}
          <circle cx={lerp(-140, -34, f)} cy={0} r={8} fill="#f59e0b" stroke="#b45309" />
          <text x={14} y={4} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
            Definite Shape + Specific Intake Spot
          </text>
        </g>
      )}

      <g transform="translate(495, 175)">
        <rect x={-72} y={-58} width={144} height={116} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={0} y={-32} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
          {stageLabel}
        </text>
        <text x={0} y={-4} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#334155">
          {preset === 'amoeba'
            ? 'Entire cell surface engulfs via pseudopodia.'
            : 'Cilia cover cell & sweep food to cytostome.'}
        </text>
        <text x={0} y={32} textAnchor="middle" fontSize={9} fontWeight="700" fill="#b45309">
          Egestion ≠ Metabolic Excretion
        </text>
      </g>
    </LabCanvas>
  );
}
