import {
  LabCanvas,
  TestTube,
  ConicalFlask,
  BubbleStream,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp, lerpColor } from '../../Chapter01/sims/labMath';
import alimentaryCanalImg from '../assets/alimentary_canal.webp';
import respiratoryTractImg from '../assets/respiratory_tract.webp';

// =====================================================================
// SIM 09: Alimentary Canal Journey & Peristalsis (5.2.4 Fig 5.6)
// =====================================================================
export function Sim09AlimentaryPeristalsis({ preset = 'journey', values = {} }) {
  const pos = clamp01((values.pos ?? 45) / 100);

  if (preset === 'peristalsis') {
    const bx = lerp(130, 500, pos);
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Oesophagus Peristalsis: Coordinated Muscle Squeeze Works Without Gravity!
          </text>
        </g>
        <rect x={60} y={66} width={520} height={214} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

        {/* Horizontal oesophagus walls with pinching contraction behind bolus */}
        <path
          d={`M90,136 L${Math.max(95, bx - 48)},136 Q${bx - 28},158 ${bx},132 L540,136`}
          fill="none"
          stroke="#e11d48"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <path
          d={`M90,210 L${Math.max(95, bx - 48)},210 Q${bx - 28},188 ${bx},214 L540,210`}
          fill="none"
          stroke="#e11d48"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <ellipse cx={bx} cy={173} rx={22} ry={17} fill="#f59e0b" stroke="#b45309" strokeWidth={2} />
        <text x={bx} y={177} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#ffffff">Bolus</text>
        <text x={Math.max(120, bx - 44)} y={118} textAnchor="middle" fontSize={10} fontWeight="800" fill="#be123c">
          Contraction Ring →
        </text>
        <text x={320} y={260} textAnchor="middle" fontSize={11} fontWeight="700" fill="#0f766e">
          Rhythmic peristaltic waves push food along the canal in any orientation
        </text>
      </LabCanvas>
    );
  }

  const stations = [
    { at: 0, label: 'Mouth', x: 172, y: 80, line1: 'Teeth chew; salivary amylase', line2: 'begins starch digestion' },
    { at: 0.2, label: 'Oesophagus', x: 182, y: 120, line1: 'Peristalsis pushes bolus', line2: 'down to stomach' },
    { at: 0.4, label: 'Stomach', x: 204, y: 166, line1: 'HCl + Pepsin + Protective Mucus', line2: 'churn & digest proteins' },
    { at: 0.65, label: 'Small Intestine', x: 184, y: 224, line1: 'Complete digestion + Villi', line2: 'absorb digested nutrients' },
    { at: 0.88, label: 'Large Intestine', x: 152, y: 244, line1: 'Absorbs water; rectum/anus', line2: 'egests undigested waste' },
  ];
  const cur = stations.reduce((best, st) => (pos >= st.at ? st : best), stations[0]);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Fig. 5.6 Human Alimentary Canal — Active Region: {cur.label}
        </text>
      </g>

      <rect x={44} y={56} width={276} height={240} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <image
        href={alimentaryCanalImg}
        x={52}
        y={62}
        width={260}
        height={228}
        preserveAspectRatio="xMidYMid meet"
      />
      {/* Accessory gland labels (outside the food canal) */}
      <rect x={60} y={149} width={34} height={15} rx={4} fill="#ffffff" opacity={0.88} />
      <text x={77} y={160} textAnchor="middle" fontSize={9} fontWeight="800" fill="#9a3412">Liver</text>
      <rect x={256} y={177} width={50} height={15} rx={4} fill="#ffffff" opacity={0.88} />
      <text x={281} y={188} textAnchor="middle" fontSize={9} fontWeight="800" fill="#a16207">Pancreas</text>

      {/* Food bolus indicator ring + core synced with slider */}
      <circle cx={cur.x} cy={cur.y} r={14} fill="#f59e0b" opacity={0.28} />
      <circle cx={cur.x} cy={cur.y} r={7.5} fill="#f59e0b" stroke="#ffffff" strokeWidth={2.2} />

      <rect x={338} y={56} width={258} height={240} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={467} y={88} textAnchor="middle" fontSize={13} fontWeight="800" fill="#0f766e">
        {cur.label}
      </text>
      <rect x={358} y={108} width={218} height={68} rx={10} fill="#f0fdfa" stroke="#5eead4" />
      <text x={467} y={136} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#0f172a">
        {cur.line1}
      </text>
      <text x={467} y={154} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#0f172a">
        {cur.line2}
      </text>

      <rect x={358} y={194} width={218} height={82} rx={10} fill="#fffbeb" stroke="#fcd34d" />
      <text x={467} y={218} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#92400e">
        Accessory Glands Note
      </text>
      <text x={467} y={238} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        Food NEVER enters Liver or Pancreas;
      </text>
      <text x={467} y={254} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        ducts pour bile & enzymes into intestine.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 10: Activity 5.3 — Mouth Digestion & Salivary Amylase
// =====================================================================
export function Sim10MouthSaliva({ preset = 'tubes', values = {} }) {
  const t = clamp01((values.time ?? 75) / 100);
  const iodineAdded = t >= 0.55;

  if (preset === 'chew') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Mechanical Chewing (Teeth) + Chemical Digestion (Salivary Amylase)
          </text>
        </g>
        <rect x={54} y={62} width={254} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" />
        <text x={181} y={88} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
          1. Mechanical (Chewing)
        </text>
        <circle cx={181} cy={166} r={lerp(36, 12, t)} fill="#fde68a" stroke="#d97706" strokeWidth={2} />
        <text x={181} y={248} textAnchor="middle" fontSize={10} fontWeight="700" fill="#475569">
          Increases surface area (Starch unchanged)
        </text>

        <rect x={332} y={62} width={254} height={224} rx={14} fill="#ffffff" stroke="#0f766e" />
        <text x={459} y={88} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f766e">
          2. Chemical (Salivary Amylase)
        </text>
        <rect x={366} y={144} width={186} height={36} rx={10} fill="#f0fdfa" stroke="#0f766e" />
        <text x={459} y={166} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
          {t > 0.45 ? 'Starch → Simple Sugars ✓' : 'Adding Salivary Amylase...'}
        </text>
        <text x={459} y={248} textAnchor="middle" fontSize={10} fontWeight="700" fill="#475569">
          Enzyme chemically breaks starch bonds
        </text>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 5.3: 1% Starch + Saliva (Tube A) vs Control Starch Only (Tube B)
        </text>
      </g>

      <rect x={115} y={310} width={280} height={12} rx={3} fill="#475569" />
      <rect x={125} y={248} width={260} height={8} rx={2} fill="#64748b" />

      {/* Tube A: + Saliva -> fades yellow/pale with iodine (center = 146 + 29 = 175) */}
      <TestTube
        x={146}
        y={148}
        w={58}
        h={174}
        fillRatio={0.62}
        liquidColor={iodineAdded ? '#fef3c7' : '#e0f2fe'}
        liquidOpacity={0.85}
      />
      <text x={175} y={342} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#b45309">
        Tube A (+Saliva): {iodineAdded ? 'No Blue-Black' : 'Incubating'}
      </text>

      {/* Tube B: Control no saliva -> turns deep blue-black with iodine (center = 301 + 29 = 330) */}
      <TestTube
        x={301}
        y={148}
        w={58}
        h={174}
        fillRatio={0.62}
        liquidColor={iodineAdded ? '#1e3a8a' : '#e0f2fe'}
        liquidOpacity={0.92}
      />
      <text x={330} y={342} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#1e3a8a">
        Tube B (Control): {iodineAdded ? 'Blue-Black (Starch ✓)' : 'Incubating'}
      </text>

      <rect x={415} y={84} width={192} height={198} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={511} y={110} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
        Iodine Starch Result
      </text>
      <text x={511} y={142} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0f766e">
        {iodineAdded ? 'Tube A: Starch Digested!' : 'Waiting 20–30 min...'}
      </text>
      <text x={511} y={168} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        Salivary amylase converted
      </text>
      <text x={511} y={184} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        starch into simple sugar in A.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 11: Stomach Digestion Lab (5.2.4)
// =====================================================================
export function Sim11StomachDigestion({ preset = 'normal', values = {} }) {
  const d = clamp01((values.digest ?? 65) / 100);
  const hasHCl = preset !== 'no_acid';
  const hasMucus = preset !== 'no_mucus';
  const activePepsin = hasHCl && d > 0.25;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Stomach Gastric Glands: HCl + Pepsin + Protective Mucus
        </text>
      </g>

      {/* J-shaped stomach diagram */}
      <g transform="translate(185, 176)">
        <path
          d="M-36,-88 C-14,-88 -12,-38 -28,-12 C-66,24 -46,96 22,86 C72,78 88,28 52,-14 C36,-32 14,-24 6,-42 L6,-88 Z"
          fill={hasHCl ? '#fecaca' : '#f1f5f9'}
          stroke={hasMucus ? '#0f766e' : '#dc2626'}
          strokeWidth={hasMucus ? 6 : 2.5}
          strokeDasharray={hasMucus ? undefined : '5 3'}
        />
        <text x={14} y={6} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          {hasHCl ? 'Acidic (HCl)' : 'Neutral (No HCl)'}
        </text>
        <text x={14} y={26} textAnchor="middle" fontSize={10} fontWeight="700" fill={activePepsin ? '#0f766e' : '#64748b'}>
          {activePepsin ? 'Pepsin Digests Proteins ✓' : 'Pepsin Inactive'}
        </text>
      </g>

      <rect x={334} y={66} width={262} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={465} y={96} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        Three Gastric Secretions
      </text>
      {[
        { label: '1. Hydrochloric Acid (HCl)', note: hasHCl ? 'Creates acidic medium for pepsin' : 'Missing → Pepsin cannot act', ok: hasHCl, y: 118 },
        { label: '2. Pepsin Enzyme', note: activePepsin ? 'Breaks proteins → shorter peptides' : 'Needs acidic pH to work', ok: activePepsin, y: 168 },
        { label: '3. Protective Mucus', note: hasMucus ? 'Shields inner lining from HCl' : 'Thin lining → acid irritation risk', ok: hasMucus, y: 218 },
      ].map((row) => (
        <g key={row.label} transform={`translate(352, ${row.y})`}>
          <rect x={0} y={0} width={226} height={42} rx={8} fill={row.ok ? '#f0fdfa' : '#fef2f2'} stroke={row.ok ? '#0f766e' : '#dc2626'} />
          <text x={10} y={17} fontSize={10} fontWeight="800" fill={row.ok ? '#0f766e' : '#b91c1c'}>{row.label}</text>
          <text x={10} y={33} fontSize={9.4} fontWeight="600" fill="#334155">{row.note}</text>
        </g>
      ))}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 12: Small Intestine — Bile Emulsification & Enzymes
// =====================================================================
export function Sim12SmallIntestine({ preset = 'bile', values = {} }) {
  const e = clamp01((values.emulsify ?? 65) / 100);

  if (preset === 'enzymes') {
    const cards = [
      { left: 'Carbohydrates', enz: 'Pancreatic Amylase & Intestinal', out: 'Simple Sugars (Glucose)', col: '#d97706' },
      { left: 'Proteins', enz: 'Trypsin & Intestinal Peptidases', out: 'Amino Acids', col: '#dc2626' },
      { left: 'Emulsified Fats', enz: 'Lipase + Intestinal Enzymes', out: 'Fatty Acids + Glycerol', col: '#0f766e' },
    ];
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Small Intestine: Complete Chemical Digestion End Products
          </text>
        </g>
        {cards.map((c, i) => (
          <g key={c.left} transform={`translate(56, ${68 + i * 74})`}>
            <rect x={0} y={0} width={528} height={58} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
            <rect x={14} y={13} width={132} height={32} rx={8} fill="#f8fafc" stroke={c.col} />
            <text x={80} y={33} textAnchor="middle" fontSize={11} fontWeight="800" fill={c.col}>{c.left}</text>
            <text x={264} y={33} textAnchor="middle" fontSize={10} fontWeight="700" fill="#475569">
              —({c.enz})→
            </text>
            <rect x={374} y={13} width={140} height={32} rx={8} fill="#f0fdfa" stroke="#0f766e" />
            <text x={444} y={33} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">{c.out}</text>
          </g>
        ))}
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Bile Juice (From Liver): Alkaline Medium + Physical Fat Emulsification
        </text>
      </g>
      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* Large fat globule -> smaller emulsified droplets */}
      <g transform="translate(215, 175)">
        {e < 0.45 ? (
          <>
            <circle cx={0} cy={0} r={48} fill="#fde047" stroke="#ca8a04" strokeWidth={2.2} />
            <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#854d0e">Large Fat Globule</text>
          </>
        ) : (
          [
            [-42, -32], [12, -38], [48, -14], [-28, 12], [20, 18], [-48, 36], [44, 34], [0, -6],
          ].map(([dx, dy], i) => (
            <circle key={i} cx={dx * (0.7 + e * 0.4)} cy={dy * (0.7 + e * 0.4)} r={12} fill="#fde047" stroke="#ca8a04" strokeWidth={1.6} />
          ))
        )}
      </g>

      <rect x={364} y={84} width={200} height={184} rx={12} fill="#f0fdfa" stroke="#0f766e" />
      <text x={464} y={114} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f766e">
        {e >= 0.45 ? 'Emulsified Droplets ✓' : 'Add Bile Salts...'}
      </text>
      <text x={464} y={144} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
        1. Makes acidic stomach food
      </text>
      <text x={464} y={160} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
        alkaline for pancreatic enzymes.
      </text>
      <text x={464} y={190} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
        2. Increases fat surface area for
      </text>
      <text x={464} y={206} textAnchor="middle" fontSize={10} fontWeight="800" fill="#b45309">
        lipase (Bile is NOT an enzyme!).
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 13: Villi, Absorption & Comparative Intestine Length
// =====================================================================
export function Sim13VilliIntestine({ preset = 'villi', values = {} }) {
  const absorb = clamp01((values.absorb ?? 65) / 100);

  if (preset === 'diet') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Small Intestine Length Depends on Diet
          </text>
        </g>
        <rect x={54} y={64} width={250} height={220} rx={14} fill="#ffffff" stroke="#16a34a" strokeWidth={1.5} />
        <text x={179} y={92} textAnchor="middle" fontSize={12.5} fontWeight="800" fill="#15803d">
          Herbivore (e.g. Cow / Deer)
        </text>
        <path
          d="M90,126 Q268,126 268,144 Q90,144 90,162 Q268,162 268,180 Q90,180 90,198 Q268,198 268,216"
          fill="none"
          stroke="#22c55e"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <text x={179} y={252} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
          Longer Intestine → digests tough plant cellulose
        </text>

        <rect x={336} y={64} width={250} height={220} rx={14} fill="#ffffff" stroke="#dc2626" strokeWidth={1.5} />
        <text x={461} y={92} textAnchor="middle" fontSize={12.5} fontWeight="800" fill="#b91c1c">
          Carnivore (e.g. Tiger)
        </text>
        <path
          d="M376,144 Q546,144 546,170 Q376,170 376,196"
          fill="none"
          stroke="#f87171"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <text x={461} y={252} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
          Shorter Intestine → meat digests faster
        </text>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Villi Finger-Like Folds: Huge Surface Area for Absorption
        </text>
      </g>
      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* 3 Finger-like Villi projections with Blood Capillaries + central Lymph Lacteal */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${126 + i * 116}, 256)`}>
          <path d="M-36,0 L-36,-110 C-36,-152 36,-152 36,-110 L36,0 Z" fill="#ffe4e6" stroke="#e11d48" strokeWidth={2} />
          {/* Blood capillary arch */}
          <path d="M-18,0 L-18,-96 C-18,-126 18,-126 18,-96 L18,0" fill="none" stroke="#dc2626" strokeWidth={4} />
          {/* Lymph vessel lacteal (absorbs most digested fats) */}
          <line x1={0} y1={0} x2={0} y2={-112} stroke="#16a34a" strokeWidth={4} strokeLinecap="round" />
          {/* Absorbed nutrient dots entering villi */}
          <circle cx={-18} cy={lerp(-144, -64, absorb)} r={4.5} fill="#0284c7" />
          <circle cx={0} cy={lerp(-148, -74, absorb)} r={4.5} fill="#eab308" />
        </g>
      ))}
      <text x={496} y={136} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#dc2626">Blood Capillaries</text>
      <text x={496} y={154} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">(Sugars & Amino acids)</text>
      <text x={496} y={194} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#15803d">Lymph Vessel (Lacteal)</text>
      <text x={496} y={212} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">(Absorbed Digested Fats)</text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 14: Breathing vs Cellular Respiration
// =====================================================================
export function Sim14BreathingVsRespiration({ values = {} }) {
  const c = clamp01((values.cycle ?? 65) / 100);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Breathing (Lungs Gas Exchange) → Transport → Cellular Respiration (ATP)
        </text>
      </g>

      <rect x={44} y={66} width={220} height={212} rx={14} fill="#ffffff" stroke="#0284c7" strokeWidth={1.6} />
      <text x={154} y={96} textAnchor="middle" fontSize={12.5} fontWeight="800" fill="#0369a1">
        1. Breathing (Ventilation)
      </text>
      <ellipse cx={126} cy={166} rx={26 + c * 6} ry={40 + c * 6} fill="#fbcfe8" stroke="#db2777" strokeWidth={1.8} />
      <ellipse cx={182} cy={166} rx={26 + c * 6} ry={40 + c * 6} fill="#fbcfe8" stroke="#db2777" strokeWidth={1.8} />
      <text x={154} y={244} textAnchor="middle" fontSize={10} fontWeight="700" fill="#475569">
        Physical air movement in/out — NO ATP made
      </text>

      {/* Bloodstream connecting bridge */}
      <line x1={264} y1={172} x2={376} y2={172} stroke="#dc2626" strokeWidth={7} />
      <circle cx={lerp(274, 366, c)} cy={172} r={6} fill="#bae6fd" stroke="#0284c7" />
      <text x={320} y={154} textAnchor="middle" fontSize={10} fontWeight="800" fill="#b91c1c">O₂ in Blood →</text>

      <rect x={376} y={66} width={220} height={212} rx={14} fill="#ffffff" stroke="#0f766e" strokeWidth={1.6} />
      <text x={486} y={96} textAnchor="middle" fontSize={12.5} fontWeight="800" fill="#0f766e">
        2. Cellular Respiration
      </text>
      <ellipse cx={486} cy={168} rx={68} ry={44} fill="#ecfdf5" stroke="#0f766e" strokeWidth={2} />
      <text x={486} y={160} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
        Glucose + O₂
      </text>
      <text x={486} y={180} textAnchor="middle" fontSize={11} fontWeight="800" fill="#b45309">
        → CO₂ + H₂O + ATP ({Math.round(c * 100)}%)
      </text>
      <text x={486} y={244} textAnchor="middle" fontSize={10} fontWeight="700" fill="#475569">
        Chemical energy release inside every cell
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 15: Activity 5.4 — Exhaled Air & Lime Water
// =====================================================================
export function Sim15ExhaledLimeWater({ values = {} }) {
  const blow = clamp01((values.blow ?? 65) / 100);
  const tubeACol = lerpColor('#e0f2fe', '#f8fafc', blow * 0.16);
  const tubeBCol = lerpColor('#e0f2fe', '#ffffff', Math.min(1, blow * 1.15));

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 5.4 (Fig. 5.7): Ambient Air (Pichkari/Pump) vs Exhaled Breath
        </text>
      </g>

      <rect x={105} y={310} width={310} height={12} rx={3} fill="#475569" />
      <rect x={115} y={248} width={290} height={8} rx={2} fill="#64748b" />

      {/* Tube A: Ambient Air (~0.04% CO2) center = 175 */}
      <TestTube x={146} y={148} w={58} h={174} fillRatio={0.6} liquidColor={tubeACol} liquidOpacity={0.78} ripple={blow > 0.1}>
        <BubbleStream x={11} y={76} width={36} height={74} intensity={blow * 0.55} color="#ffffff" strokeColor="#94a3b8" />
      </TestTube>
      <text x={175} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
        Tube A: Ambient Air (Very Slow)
      </text>

      {/* Tube B: Exhaled Air (~4% CO2 -> milky quickly) center = 340 */}
      <TestTube x={311} y={148} w={58} h={174} fillRatio={0.6} liquidColor={tubeBCol} liquidOpacity={0.94} ripple={blow > 0.1}>
        <BubbleStream x={11} y={76} width={36} height={74} intensity={blow * 0.9} color="#ffffff" strokeColor="#0f766e" />
      </TestTube>
      <text x={340} y={342} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
        Tube B: Exhaled Air ({blow > 0.35 ? 'Milky CaCO₃!' : 'Bubbling'})
      </text>

      <rect x={425} y={84} width={182} height={198} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={516} y={114} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">Lime Water Test</text>
      <text x={516} y={146} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0f766e">
        Ca(OH)₂ + CO₂ → CaCO₃↓
      </text>
      <text x={516} y={178} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        Exhaled air contains far more
      </text>
      <text x={516} y={194} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        CO₂ from cellular respiration.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 16: Activity 5.5 — Yeast Fermentation
// =====================================================================
export function Sim16YeastFermentation({ values = {} }) {
  const t = clamp01((values.time ?? 65) / 100);
  const limeCol = lerpColor('#e0f2fe', '#ffffff', t * 0.95);

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 5.5: Anaerobic Yeast + Sugar → Ethanol + CO₂↑ (Lime Water Milky)
        </text>
      </g>

      <ConicalFlask x={112} y={156} w={132} h={164} fillRatio={0.5} liquidColor="#fef3c7" liquidOpacity={0.82} cork deliveryTube ripple={t > 0.1}>
        <BubbleStream x={40} y={88} width={52} height={60} intensity={t * 0.85} color="#ffffff" strokeColor="#d97706" />
      </ConicalFlask>
      <text x={178} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#b45309">
        Yeast + Fruit Juice / Sugar Solution
      </text>

      <path d="M178,130 L178,94 Q178,80 192,80 L330,80 Q344,80 344,94 L344,264" fill="none" stroke="#64748b" strokeWidth={4} />

      <rect x={306} y={310} width={76} height={12} rx={3} fill="#475569" />
      <rect x={312} y={248} width={64} height={8} rx={2} fill="#64748b" />
      <TestTube x={316} y={148} w={56} h={174} fillRatio={0.62} liquidColor={limeCol} liquidOpacity={0.94} ripple={t > 0.2}>
        <BubbleStream x={12} y={76} width={32} height={62} intensity={t * 0.9} color="#ffffff" strokeColor="#0f766e" />
      </TestTube>
      <text x={344} y={342} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
        Lime Water {t > 0.35 ? '(Turns Milky!)' : '(Clear)'}
      </text>

      <rect x={425} y={88} width={182} height={184} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={516} y={118} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">Fermentation</text>
      <text x={516} y={150} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0f766e">Products: Ethanol + CO₂</text>
      <text x={516} y={182} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        Occurs without O₂ inside
      </text>
      <text x={516} y={198} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        yeast cytoplasm!
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 17: Fig. 5.8 — Glucose Breakdown Pathways & ATP
// =====================================================================
export function Sim17GlucosePathways({ preset = 'muscle', values = {} }) {
  const ox = clamp01((values.oxygen ?? 35) / 100);
  const lowO2Muscle = preset === 'muscle' && ox < 0.5;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Fig. 5.8 Glucose (6C) → Cytoplasm Pyruvate (3C) → 3 Pathways
        </text>
      </g>

      <rect x={36} y={62} width={568} height={240} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* Step 1: Glucose -> Pyruvate in Cytoplasm */}
      <rect x={54} y={150} width={86} height={54} rx={10} fill="#fef3c7" stroke="#d97706" />
      <text x={97} y={173} textAnchor="middle" fontSize={11} fontWeight="800" fill="#92400e">Glucose</text>
      <text x={97} y={190} textAnchor="middle" fontSize={9.5} fontWeight="700" fill="#b45309">(6-C molecule)</text>

      <line x1={140} y1={177} x2={176} y2={177} stroke="#475569" strokeWidth={2.5} />
      <rect x={176} y={146} width={104} height={62} rx={10} fill="#f1f5f9" stroke="#475569" />
      <text x={228} y={168} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">Pyruvate (3C)</text>
      <text x={228} y={184} textAnchor="middle" fontSize={9.2} fontWeight="600" fill="#475569">+ Energy</text>
      <text x={228} y={198} textAnchor="middle" fontSize={8.8} fontWeight="700" fill="#0f766e">(In Cytoplasm)</text>

      {/* 3 Branches */}
      {[
        { y: 78, active: preset === 'yeast', title: 'Absence of O₂ (Yeast)', out: 'Ethanol + CO₂ + Less Energy', col: '#d97706' },
        { y: 150, active: lowO2Muscle, title: 'Lack of O₂ (Muscle Cells)', out: 'Lactic Acid + Less Energy', col: '#dc2626' },
        { y: 222, active: preset === 'aerobic' || (preset === 'muscle' && !lowO2Muscle), title: 'Presence of O₂ (Mitochondria)', out: 'CO₂ + H₂O + High Energy (ATP)', col: '#0f766e' },
      ].map((b) => (
        <g key={b.title}>
          <line x1={280} y1={177} x2={342} y2={b.y + 26} stroke={b.active ? b.col : '#cbd5e1'} strokeWidth={b.active ? 3 : 1.5} />
          <rect
            x={342}
            y={b.y}
            width={244}
            height={52}
            rx={10}
            fill={b.active ? '#f0fdfa' : '#f8fafc'}
            stroke={b.active ? b.col : '#cbd5e1'}
            strokeWidth={b.active ? 2 : 1}
          />
          <text x={464} y={b.y + 20} textAnchor="middle" fontSize={10} fontWeight="800" fill={b.active ? b.col : '#64748b'}>
            {b.title}
          </text>
          <text x={464} y={b.y + 39} textAnchor="middle" fontSize={10.5} fontWeight="800" fill={b.active ? '#0f172a' : '#94a3b8'}>
            {b.out}
          </text>
        </g>
      ))}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 18: Plant Gas Exchange Day vs Night
// =====================================================================
export function Sim18PlantGasExchange({ values = {} }) {
  const sun = clamp01((values.sun ?? 75) / 100);
  const isDay = sun >= 0.4;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {isDay ? 'Daylight: Respiration (Continuous) + Photosynthesis (Strong)' : 'Night: No Sunlight → Respiration Only (Net CO₂ Released)'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill={isDay ? '#f0f9ff' : '#1e293b'} stroke="#cbd5e1" strokeWidth={1.4} />
      <circle cx={110} cy={100} r={20} fill={isDay ? '#fde047' : '#e2e8f0'} />

      {/* Leaf */}
      <g transform="translate(275, 175)">
        <path d="M-85,0 Q0,-68 85,0 Q0,68 -85,0 Z" fill={isDay ? '#22c55e' : '#15803d'} stroke="#14532d" strokeWidth={2} />
        <text x={0} y={-10} textAnchor="middle" fontSize={11} fontWeight="800" fill="#ffffff">
          Respiration: Active ✓
        </text>
        <text x={0} y={12} textAnchor="middle" fontSize={11} fontWeight="800" fill={isDay ? '#fef08a' : '#cbd5e1'}>
          {isDay ? 'Photosynthesis: Active ✓' : 'Photosynthesis: OFF'}
        </text>
      </g>

      <rect x={402} y={96} width={166} height={156} rx={12} fill="#ffffff" stroke="#cbd5e1" />
      <text x={485} y={124} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">Net Exchange</text>
      <text x={485} y={156} textAnchor="middle" fontSize={11} fontWeight="800" fill={isDay ? '#0f766e' : '#b45309'}>
        {isDay ? 'Net CO₂ IN · Net O₂ OUT' : 'O₂ IN · Net CO₂ OUT'}
      </text>
      <text x={485} y={186} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        Plants ALWAYS respire day & night.
      </text>
      <text x={485} y={204} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        Light simply adds photosynthesis!
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 19: Activity 5.6 — Fish Gill Ventilation
// =====================================================================
export function Sim19FishGillVentilation({ preset = 'fish', values = {} }) {
  const c = clamp01((values.cycle ?? 55) / 100);
  const mouthOpen = Math.sin(c * Math.PI * 2) > 0;

  if (preset === 'compare') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Activity 5.6: Why Aquatic Animals Breathe Much Faster Than Terrestrial Animals
          </text>
        </g>
        <rect x={54} y={64} width={250} height={220} rx={14} fill="#f0f9ff" stroke="#0284c7" />
        <text x={179} y={96} textAnchor="middle" fontSize={12.5} fontWeight="800" fill="#0369a1">Fish (In Water)</text>
        <text x={179} y={144} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">Fast Operculum Cycling</text>
        <text x={179} y={176} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
          Dissolved O₂ in water is VERY LOW
        </text>
        <text x={179} y={194} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
          compared to O₂ in air (~21%)!
        </text>

        <rect x={336} y={64} width={250} height={220} rx={14} fill="#f0fdfa" stroke="#0f766e" />
        <text x={461} y={96} textAnchor="middle" fontSize={12.5} fontWeight="800" fill="#0f766e">Human (In Air)</text>
        <text x={461} y={144} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">Slower Steady Breaths</text>
        <text x={461} y={176} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
          Abundant atmospheric O₂ allows
        </text>
        <text x={461} y={194} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
          slower terrestrial breathing rate.
        </text>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 5.6: Mouth {mouthOpen ? 'OPEN (Water In)' : 'CLOSED'} ↔ Gill Operculum {mouthOpen ? 'CLOSED' : 'OPEN (Water Out)'}
        </text>
      </g>
      <rect x={54} y={56} width={532} height={238} rx={14} fill="#e0f2fe" stroke="#38bdf8" />
      <g transform="translate(270, 175)">
        <path
          d={`M-110,${mouthOpen ? -14 : -3} C-70,-54 60,-54 110,0 L145,-34 L135,0 L145,34 L110,0 C60,54 -70,54 -110,${mouthOpen ? 14 : 3} L-78,0 Z`}
          fill="#38bdf8"
          stroke="#0369a1"
          strokeWidth={2.2}
        />
        <circle cx={-66} cy={-14} r={6} fill="#0f172a" />
        {/* Gill filaments */}
        <path d="M-26,-28 Q-12,0 -26,28" fill="none" stroke="#dc2626" strokeWidth={5} strokeLinecap="round" />
        {/* Operculum flap */}
        <path d={`M-20,-34 Q${mouthOpen ? -6 : 10},0 -20,34`} fill="none" stroke="#0f172a" strokeWidth={3} />
        <text x={-145} y={4} fontSize={10.5} fontWeight="800" fill="#0369a1">
          {mouthOpen ? 'H₂O + O₂ →' : 'Mouth shut'}
        </text>
        <text x={24} y={-50} fontSize={10.5} fontWeight="800" fill="#dc2626">
          O₂ absorbed into gill capillaries!
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 20: Human Respiratory Tract & Breathing Mechanics (Fig 5.9)
// =====================================================================
export function Sim20RespiratoryTract({ preset = 'breathe', values = {} }) {
  const b = clamp01((values.breath ?? 70) / 100);
  const inhale = b >= 0.5;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'tract'
            ? 'Fig. 5.9 Human Respiratory Passage: Nostril → Trachea → Bronchi → Alveoli'
            : `${inhale ? 'INHALATION: Diaphragm Flattens & Ribs Lift → Volume ↑ → Air In' : 'EXHALATION: Diaphragm Relaxes (Dome) → Volume ↓ → Air Out'}`}
        </text>
      </g>

      <rect x={48} y={56} width={280} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {preset === 'tract' ? (
        <g>
          <image
            href={respiratoryTractImg}
            x={56}
            y={62}
            width={264}
            height={226}
            preserveAspectRatio="xMidYMid meet"
          />
          {/* Clean SVG airflow marker descending Nostril -> Trachea -> Bronchi -> Alveoli */}
          <circle
            cx={b < 0.3 ? lerp(146, 188, b / 0.3) : b < 0.65 ? 188 : lerp(188, 224, (b - 0.65) / 0.35)}
            cy={b < 0.3 ? lerp(82, 110, b / 0.3) : b < 0.65 ? lerp(110, 166, (b - 0.3) / 0.35) : lerp(166, 200, (b - 0.65) / 0.35)}
            r={7}
            fill="#0284c7"
            stroke="#ffffff"
            strokeWidth={2}
          />
          <text x={82} y={84} fontSize={8.5} fontWeight="800" fill="#0f766e">Nostril</text>
          <text x={242} y={128} fontSize={8.5} fontWeight="800" fill="#334155">Trachea</text>
          <text x={244} y={204} fontSize={8.5} fontWeight="800" fill="#be185d">Alveoli</text>
          <text x={242} y={272} fontSize={8.5} fontWeight="800" fill="#0f766e">Diaphragm</text>
        </g>
      ) : (
        <g transform="translate(188, 175)">
          {/* Trachea with cartilage rings */}
          <rect x={-8} y={-100} width={16} height={64} fill="#e2e8f0" stroke="#475569" strokeWidth={1.6} />
          {[-90, -78, -66, -54].map((ry) => (
            <line key={ry} x1={-8} y1={ry} x2={8} y2={ry} stroke="#475569" strokeWidth={2} />
          ))}
          {/* Expanding / contracting rib-lung silhouettes */}
          <ellipse cx={-42} cy={4} rx={30 + b * 12} ry={52 + b * 8} fill="#fbcfe8" stroke="#db2777" strokeWidth={2} />
          <ellipse cx={42} cy={4} rx={30 + b * 12} ry={52 + b * 8} fill="#fbcfe8" stroke="#db2777" strokeWidth={2} />
          {/* Bronchi */}
          <line x1={0} y1={-36} x2={-36} y2={-8} stroke="#64748b" strokeWidth={5} />
          <line x1={0} y1={-36} x2={36} y2={-8} stroke="#64748b" strokeWidth={5} />
          {/* Diaphragm flattening as b rises */}
          <path
            d={`M-78,76 Q0,${32 + b * 40} 78,76`}
            fill="none"
            stroke="#0f766e"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <text x={0} y={96} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
            Diaphragm {inhale ? '(Flattened ↓)' : '(Dome Relaxed ↑)'}
          </text>
        </g>
      )}

      <rect x={346} y={56} width={246} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={469} y={84} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        {preset === 'tract' ? 'Branched Air Passage' : 'Why Lungs Draw Air'}
      </text>
      <text x={469} y={118} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0f766e">
        1. Nostril (Filter hair + mucus)
      </text>
      <text x={469} y={140} textAnchor="middle" fontSize={10} fontWeight="700" fill="#334155">
        2. Trachea (Cartilage rings stop collapse)
      </text>
      <text x={469} y={162} textAnchor="middle" fontSize={10} fontWeight="700" fill="#334155">
        3. Bronchi → Bronchioles → Alveoli
      </text>
      <rect x={364} y={186} width={210} height={82} rx={10} fill="#f0fdfa" stroke="#5eead4" />
      <text x={469} y={214} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
        {preset === 'tract' ? 'Balloon-like Alveoli:' : `Thoracic Cavity Volume: ${inhale ? 'Larger' : 'Smaller'}`}
      </text>
      <text x={469} y={236} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#475569">
        {preset === 'tract' ? 'Huge thin-walled surface for O₂/CO₂!' : 'Lungs never pump alone; chest moves air.'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 21: Alveolar Gas Exchange & Haemoglobin Transport
// =====================================================================
export function Sim21AlveolarHaemoglobin({ preset = 'lungs', values = {} }) {
  const f = clamp01((values.flow ?? 65) / 100);
  const isLungs = preset === 'lungs';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {isLungs ? 'At Alveoli: O₂ Enters Blood → Haemoglobin | CO₂ Leaves to Alveolus' : 'At Tissues: Oxyhaemoglobin Delivers O₂ | Dissolved CO₂ Enters Blood'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Top exchange compartment: Alveolus (lungs) or Muscle Cell (tissues) */}
      <ellipse cx={250} cy={128} rx={118} ry={48} fill={isLungs ? '#f0f9ff' : '#fef3c7'} stroke={isLungs ? '#0284c7' : '#d97706'} strokeWidth={2} />
      <text x={250} y={118} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        {isLungs ? 'Alveolus (High O₂, Low CO₂)' : 'Respiring Cell (Low O₂, High CO₂)'}
      </text>

      {/* Capillary channel */}
      <rect x={84} y={200} width={332} height={54} rx={27} fill="#fecaca" stroke="#dc2626" strokeWidth={2.2} />
      <circle cx={lerp(116, 384, f)} cy={227} r={16} fill="#dc2626" />
      <text x={lerp(116, 384, f)} y={231} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#ffffff">
        RBC
      </text>

      {/* Gas transfer arrows */}
      <line x1={220} y1={174} x2={220} y2={202} stroke="#0284c7" strokeWidth={3} />
      <text x={182} y={192} fontSize={10.5} fontWeight="800" fill="#0284c7">
        {isLungs ? 'O₂ ↓' : 'O₂ ↑'}
      </text>
      <line x1={282} y1={174} x2={282} y2={202} stroke="#64748b" strokeWidth={3} />
      <text x={316} y={192} fontSize={10.5} fontWeight="800" fill="#475569">
        {isLungs ? 'CO₂ ↑' : 'CO₂ ↓'}
      </text>

      <rect x={436} y={84} width={134} height={184} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={503} y={112} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#dc2626">Why Haemoglobin?</text>
      <text x={503} y={138} textAnchor="middle" fontSize={9.4} fontWeight="600" fill="#334155">
        O₂ has low solubility in water;
      </text>
      <text x={503} y={154} textAnchor="middle" fontSize={9.4} fontWeight="600" fill="#334155">
        RBC haemoglobin binds O₂.
      </text>
      <text x={503} y={186} textAnchor="middle" fontSize={9.4} fontWeight="700" fill="#0f766e">
        CO₂ is more soluble & rides
      </text>
      <text x={503} y={202} textAnchor="middle" fontSize={9.4} fontWeight="700" fill="#0f766e">
        mostly dissolved in plasma.
      </text>
    </LabCanvas>
  );
}
