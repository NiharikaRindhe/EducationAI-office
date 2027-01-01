import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp } from '../../Chapter01/sims/labMath';
import endocrineBodyImg from '../assets/endocrine_glands_body.webp';

// =====================================================================
// SIM 24: Activity 6.3 / Fig. 6.7 — Endocrine Gland Body Map
// =====================================================================
export function Sim24EndocrineBodyMap({ preset = 'abdomen' }) {
  const views = {
    head_neck: {
      title: 'Head & Neck Glands',
      cx: 178,
      cy: 132,
      items: [
        '• Hypothalamus & Pituitary (Brain): Releasing + Growth hormones',
        '• Thyroid (Neck): Secretes Thyroxin',
        '• Pineal / Parathyroid: Require teacher-approved ref.',
      ],
    },
    abdomen: {
      title: 'Mid-Body Glands',
      cx: 156,
      cy: 184,
      items: [
        '• Adrenal Glands: Sit atop Kidneys → Secrete Adrenaline',
        '• Pancreas (Below stomach): Secretes Insulin for blood sugar',
        '• Ductless glands secrete straight into blood capillaries',
      ],
    },
    gonads: {
      title: 'Reproductive & Thymus Glands',
      cx: 178,
      cy: 229,
      items: [
        '• Testes (Males): Testosterone · Ovaries (Females): Oestrogen',
        '• Thymus (Chest): Requires teacher-approved additional ref.',
      ],
    },
  };
  const v = views[preset] || views.abdomen;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 6.3 (Fig. 6.7): Endocrine Glands — {v.title}
        </text>
      </g>

      <rect x={52} y={54} width={252} height={240} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <image
        href={endocrineBodyImg}
        x={52}
        y={60}
        width={252}
        height={226}
        preserveAspectRatio="xMidYMid meet"
      />
      <circle cx={v.cx} cy={v.cy} r={20} fill="#0f766e" opacity={0.22} />
      <circle cx={v.cx} cy={v.cy} r={6} fill="#0f766e" stroke="#ffffff" strokeWidth={2} />
      <line x1={124} y1={98} x2={164} y2={98} stroke="#7e22ce" strokeWidth={1.3} />
      <text x={120} y={101} textAnchor="end" fontSize={8.2} fontWeight="800" fill="#7e22ce">Pituitary</text>
      <line x1={124} y1={131} x2={166} y2={131} stroke="#dc2626" strokeWidth={1.3} />
      <text x={120} y={134} textAnchor="end" fontSize={8.2} fontWeight="800" fill="#dc2626">Thyroid</text>
      <line x1={116} y1={180} x2={150} y2={182} stroke="#b45309" strokeWidth={1.3} />
      <text x={112} y={183} textAnchor="end" fontSize={8.2} fontWeight="800" fill="#b45309">Adrenal</text>
      <line x1={194} y1={198} x2={234} y2={198} stroke="#ca8a04" strokeWidth={1.3} />
      <text x={238} y={201} fontSize={8.2} fontWeight="800" fill="#ca8a04">Pancreas</text>
      <line x1={194} y1={229} x2={234} y2={229} stroke="#0f766e" strokeWidth={1.3} />
      <text x={238} y={232} fontSize={8.2} fontWeight="800" fill="#0f766e">Gonads</text>

      {/* Right panel: Text + Ductless Capillary Secretion Zoom Inset */}
      <rect x={320} y={54} width={272} height={240} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={456} y={84} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f766e">{v.title}</text>
      {v.items.map((line, i) => (
        <text key={i} x={336} y={114 + i * 28} fontSize={9.4} fontWeight="700" fill="#334155">{line}</text>
      ))}

      <rect x={338} y={204} width={236} height={74} rx={10} fill="#fef2f2" stroke="#fca5a5" />
      <text x={456} y={222} textAnchor="middle" fontSize={9} fontWeight="800" fill="#991b1b">
        Ductless Endocrine Secretion → Blood Capillary
      </text>
      <rect x={356} y={238} width={200} height={18} rx={9} fill="#fecaca" stroke="#dc2626" />
      {[386, 424, 466, 512].map((hx) => (
        <circle key={hx} cx={hx} cy={247} r={4} fill="#0f766e" />
      ))}
      <text x={456} y={270} textAnchor="middle" fontSize={8.4} fontWeight="700" fill="#475569">
        Hormone molecules enter bloodstream directly
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 25: Adrenaline — Fight-or-Flight Organ Dashboard (Visual Anatomy)
// =====================================================================
export function Sim25AdrenalineResponse({ values = {} }) {
  const a = clamp01((values.adrenaline ?? 80) / 100);
  const gutR = lerp(12, 5, a);
  const muscleR = lerp(7, 15, a);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Adrenal Gland → Adrenaline ({Math.round(a * 100)}%) — Preparing for Fight or Flight
        </text>
      </g>

      {/* Card 1: Heart Beats Faster */}
      <rect x={54} y={56} width={254} height={110} rx={14} fill="#fef2f2" stroke="#fca5a5" strokeWidth={2} />
      <g transform={`translate(102, 110) scale(${0.85 + a * 0.28})`}>
        <path d="M0,14 C-18,0 -20,-16 -8,-20 C-2,-22 0,-14 0,-12 C0,-14 2,-22 8,-20 C20,-16 18,0 0,14 Z" fill="#dc2626" stroke="#991b1b" strokeWidth={1.6} />
      </g>
      <text x={208} y={96} textAnchor="middle" fontSize={11} fontWeight="800" fill="#991b1b">Heart Rate Increases</text>
      <text x={208} y={116} textAnchor="middle" fontSize={9.2} fontWeight="700" fill="#334155">
        {a > 0.4 ? 'Pumps MORE O₂ to muscles' : 'Resting beat speed'}
      </text>

      {/* Card 2: Ribcage & Lungs Breathing Faster */}
      <rect x={332} y={56} width={254} height={110} rx={14} fill="#f0f9ff" stroke="#7dd3fc" strokeWidth={2} />
      <g transform="translate(382, 112)">
        <ellipse cx={-12} cy={0} rx={10 + a * 5} ry={20 + a * 4} fill="#fbcfe8" stroke="#db2777" strokeWidth={1.6} />
        <ellipse cx={12} cy={0} rx={10 + a * 5} ry={20 + a * 4} fill="#fbcfe8" stroke="#db2777" strokeWidth={1.6} />
      </g>
      <text x={492} y={96} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0369a1">Breathing Rate Rises</text>
      <text x={492} y={116} textAnchor="middle" fontSize={9.2} fontWeight="700" fill="#334155">
        {a > 0.4 ? 'Diaphragm & ribs pull faster' : 'Normal slow breaths'}
      </text>

      {/* Card 3: Blood Redirected from Gut/Skin Arteries */}
      <rect x={54} y={180} width={254} height={112} rx={14} fill="#fffbeb" stroke="#fcd34d" strokeWidth={2} />
      <line x1={74} y1={242} x2={146} y2={242} stroke="#ea580c" strokeWidth={gutR * 1.4} strokeLinecap="round" />
      <text x={218} y={222} textAnchor="middle" fontSize={10.8} fontWeight="800" fill="#92400e">Digestive &amp; Skin Vessels</text>
      <text x={218} y={244} textAnchor="middle" fontSize={9.2} fontWeight="700" fill="#334155">
        {a > 0.4 ? 'Arterioles CONSTRICT!' : 'Normal flow'}
      </text>

      {/* Card 4: Surging Blood + O2 into Skeletal Muscles */}
      <rect x={332} y={180} width={254} height={112} rx={14} fill="#f0fdfa" stroke="#5eead4" strokeWidth={2} />
      <line x1={352} y1={242} x2={424} y2={242} stroke="#0f766e" strokeWidth={muscleR * 1.4} strokeLinecap="round" />
      <text x={498} y={222} textAnchor="middle" fontSize={10.8} fontWeight="800" fill="#0f766e">Skeletal Muscle Flow</text>
      <text x={498} y={244} textAnchor="middle" fontSize={9.2} fontWeight="700" fill="#334155">
        {a > 0.4 ? 'Dilated! High Blood + O₂' : 'Baseline flow'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 26: Thyroxin and Iodised Salt (Anatomical Neck & Goitre Silhouette)
// =====================================================================
export function Sim26ThyroxinIodine({ preset = 'sufficient' }) {
  const ok = preset === 'sufficient';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {ok ? 'Iodised Salt (Dietary Iodine) → Normal Thyroxin & Metabolism' : 'Iodine Deficiency → Swollen Neck (Goitre Risk)'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Salt shaker / Dietary Iodine input on left */}
      <g transform="translate(124, 174)">
        <rect x={-48} y={-36} width={96} height={72} rx={12} fill={ok ? '#f0fdfa' : '#fef2f2'} stroke={ok ? '#0f766e' : '#dc2626'} strokeWidth={2} />
        <circle cx={-18} cy={-8} r={6} fill="#7e22ce" opacity={ok ? 1 : 0.2} />
        <circle cx={6} cy={-12} r={6} fill="#7e22ce" opacity={ok ? 1 : 0.2} />
        <text x={0} y={18} textAnchor="middle" fontSize={9.8} fontWeight="800" fill={ok ? '#0f766e' : '#991b1b'}>
          {ok ? 'Iodised Salt (I₂)' : 'Low Dietary I₂'}
        </text>
      </g>

      <line x1={174} y1={174} x2={236} y2={174} stroke="#64748b" strokeWidth={3} />

      {/* Anatomical Neck / Trachea & Butterfly Thyroid */}
      <g transform="translate(318, 174)">
        {/* Neck & Trachea outline */}
        <path d="M-36,-80 L-32,-16 C-56,0 -56,34 -38,60 L-58,86 L58,86 L38,60 C56,34 56,0 32,-16 L36,-80" fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
        <rect x={-12} y={-56} width={24} height={116} fill="#e2e8f0" stroke="#64748b" />
        {/* Butterfly Thyroid Gland (visibly enlarged in goitre) */}
        <ellipse cx={-20} cy={4} rx={ok ? 22 : 34} ry={ok ? 26 : 38} fill={ok ? '#fda4af' : '#fca5a5'} stroke="#dc2626" strokeWidth={2.2} />
        <ellipse cx={20} cy={4} rx={ok ? 22 : 34} ry={ok ? 26 : 38} fill={ok ? '#fda4af' : '#fca5a5'} stroke="#dc2626" strokeWidth={2.2} />
        <text x={0} y={76} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#991b1b">
          {ok ? 'Normal Neck Thyroid' : 'Swollen Neck (Goitre)'}
        </text>
      </g>

      <line x1={382} y1={174} x2={428} y2={174} stroke="#0f766e" strokeWidth={3} />

      <rect x={428} y={136} width={140} height={76} rx={12} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2} />
      <text x={498} y={166} textAnchor="middle" fontSize={10.2} fontWeight="800" fill="#1e3a8a">Thyroxin Output</text>
      <text x={498} y={186} textAnchor="middle" fontSize={9} fontWeight="700" fill="#334155">
        {ok ? 'Carb, Protein & Fat Balance' : 'Low Hormone Synthesis'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 27: Hypothalamus, Pituitary and Growth Hormone
// =====================================================================
export function Sim27HypothalamusPituitaryGH({ preset = 'normal', values = {} }) {
  const age = clamp01((values.age ?? 75) / 100);
  const deficient = preset === 'deficient';
  const heightPx = deficient ? lerp(42, 76, age) : lerp(42, 132, age);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Hypothalamus → Pituitary Growth Hormone → Childhood Development
        </text>
      </g>

      <rect x={54} y={56} width={286} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Hypothalamus stalk + two-lobed Pituitary releasing dots */}
      <ellipse cx={197} cy={98} rx={72} ry={22} fill="#f3e8ff" stroke="#7e22ce" strokeWidth={2} />
      <text x={197} y={102} textAnchor="middle" fontSize={10} fontWeight="800" fill="#581c87">Hypothalamus (Releasing Hormone)</text>
      <rect x={191} y={120} width={12} height={28} fill="#d8b4fe" stroke="#7e22ce" />
      <circle cx={182} cy={166} r={18} fill={deficient ? '#fee2e2' : '#ccfbf1'} stroke={deficient ? '#dc2626' : '#0f766e'} strokeWidth={2} />
      <circle cx={212} cy={166} r={18} fill={deficient ? '#fee2e2' : '#ccfbf1'} stroke={deficient ? '#dc2626' : '#0f766e'} strokeWidth={2} />
      <text x={197} y={204} textAnchor="middle" fontSize={10} fontWeight="800" fill={deficient ? '#991b1b' : '#0f766e'}>
        Pituitary Gland ({deficient ? 'Deficient GH' : 'Normal GH'})
      </text>
      <text x={197} y={248} textAnchor="middle" fontSize={9.4} fontWeight="700" fill="#475569">
        {deficient ? 'Childhood deficiency leads to dwarfism' : 'Regulates balanced body & bone growth'}
      </text>

      <rect x={358} y={56} width={230} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={473} y={86} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
        Body Growth ({Math.round(age * 100)}%)
      </text>
      <line x1={396} y1={258} x2={550} y2={258} stroke="#64748b" strokeWidth={3} />
      <rect x={448} y={258 - heightPx} width={50} height={heightPx} rx={12} fill={deficient ? '#fca5a5' : '#5eead4'} stroke={deficient ? '#dc2626' : '#0f766e'} strokeWidth={2} />
    </LabCanvas>
  );
}

// =====================================================================
// SIM 28: Puberty Hormone Explorer
// =====================================================================
export function Sim28PubertyHormones({ preset = 'compare' }) {
  const showT = preset === 'testosterone' || preset === 'compare';
  const showE = preset === 'oestrogen' || preset === 'compare';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Table 6.1 Puberty Hormones: Testes (Testosterone) &amp; Ovaries (Oestrogen)
        </text>
      </g>

      {showT && (
        <g>
          <rect x={54} y={58} width={showE ? 256 : 532} height={214} rx={14} fill="#eff6ff" stroke="#93c5fd" />
          <circle cx={showE ? 182 : 320} cy={104} r={18} fill="#dbeafe" stroke="#1d4ed8" strokeWidth={2} />
          <text x={showE ? 182 : 320} y={108} textAnchor="middle" fontSize={11} fontWeight="800" fill="#1e3a8a">T</text>
          <text x={showE ? 182 : 320} y={144} textAnchor="middle" fontSize={12} fontWeight="800" fill="#1e3a8a">Testosterone (Testes)</text>
          <text x={showE ? 182 : 320} y={178} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">
            Dramatic puberty changes &amp; male
          </text>
          <text x={showE ? 182 : 320} y={196} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">
            reproductive development (10–12 yrs+)
          </text>
        </g>
      )}

      {showE && (
        <g>
          <rect x={showT ? 330 : 54} y={58} width={showT ? 256 : 532} height={214} rx={14} fill="#f0fdfa" stroke="#5eead4" />
          <circle cx={showT ? 458 : 320} cy={104} r={18} fill="#ccfbf1" stroke="#0f766e" strokeWidth={2} />
          <text x={showT ? 458 : 320} y={108} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">E</text>
          <text x={showT ? 458 : 320} y={144} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f766e">Oestrogen (Ovaries)</text>
          <text x={showT ? 458 : 320} y={178} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">
            Female reproductive organs &amp;
          </text>
          <text x={showT ? 458 : 320} y={196} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">
            menstrual cycle regulation
          </text>
        </g>
      )}
      <text x={320} y={294} textAnchor="middle" fontSize={9.4} fontWeight="700" fill="#64748b">
        Both hormones exist across humans; individual developmental timelines vary naturally.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 29: Insulin & Blood Sugar Feedback (Pancreas + Capillary + Target Cell)
// =====================================================================
export function Sim29InsulinFeedback({ values = {} }) {
  const s = clamp01((values.sugar ?? 75) / 100);
  const high = s >= 0.45;
  const glucoseCount = Math.max(2, Math.round(2 + s * 6));

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Negative Feedback: {high ? 'Sugar Rises → Pancreas Ups Insulin → Uptake Lowers Sugar' : 'Sugar Normalizes → Feedback Reduces Insulin'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Leaf-shaped Pancreas on Left */}
      <g transform="translate(148, 174)">
        <path d="M-56,14 Q-14,-34 58,-12 Q64,12 -32,32 Q-62,32 -56,14 Z" fill="#fef08a" stroke="#ca8a04" strokeWidth={2.2} />
        <text x={0} y={4} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#92400e">Pancreas</text>
        <text x={0} y={50} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#0f766e">
          {high ? 'Secretes MORE Insulin ▼' : 'Secretion Drops (Feedback)'}
        </text>
      </g>

      {/* Bloodstream Capillary Channel in Center with Orange Glucose & Teal Insulin */}
      <rect x={228} y={136} width={186} height={46} rx={23} fill="#fecaca" stroke="#dc2626" strokeWidth={2.2} />
      {[...Array(glucoseCount)].map((_, i) => (
        <circle key={`G${i}`} cx={246 + i * 20} cy={152 + (i % 2) * 14} r={5} fill="#f59e0b" stroke="#92400e" />
      ))}
      {high &&
        [260, 310, 360].map((ix) => (
          <polygon key={`I${ix}`} points="-4,4 0,-5 4,4" fill="#0f766e" transform={`translate(${ix}, 168)`} />
        ))}
      <text x={321} y={122} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#991b1b">
        Bloodstream ({glucoseCount} Glucose / {high ? 'High Insulin' : 'Low Insulin'})
      </text>

      {/* Muscle/Liver Target Cell taking up glucose when Insulin opens gate */}
      <g transform="translate(496, 174)">
        <rect x={-56} y={-44} width={112} height={88} rx={18} fill="#f0fdfa" stroke="#0f766e" strokeWidth={2.2} />
        <text x={0} y={-14} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">Target Cell</text>
        <text x={0} y={6} textAnchor="middle" fontSize={8.8} fontWeight="700" fill="#334155">
          {high ? 'Absorbs Glucose ↓' : 'Steady Baseline'}
        </text>
      </g>

      {/* Circular Feedback Loop Arrow returning bottom from Cell/Blood to Pancreas */}
      <path d="M474,232 Q320,276 168,236" fill="none" stroke="#0f766e" strokeWidth={3} strokeDasharray="5 4" />
      <polygon points="172,230 160,235 170,242" fill="#0f766e" />
      <text x={320} y={278} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#0f766e">
        As blood sugar falls, negative feedback stops extra insulin secretion!
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 30: Activity 6.4 / Table 6.1 — Hormone–Gland–Function Table
// =====================================================================
export function Sim30HormoneTable({ preset = 'all' }) {
  const rows = [
    { h: '1. Growth hormone', g: 'Pituitary gland', f: 'Stimulates growth in all organs', col: '#7e22ce' },
    { h: '2. Thyroxin', g: 'Thyroid gland', f: 'Regulates metabolism for body growth', col: '#dc2626' },
    { h: '3. Insulin', g: 'Pancreas', f: 'Regulates blood sugar level', col: '#ca8a04' },
    { h: '4. Testosterone', g: 'Testes', f: 'Puberty changes in males', col: '#1d4ed8' },
    { h: '5. Oestrogen', g: 'Ovaries', f: 'Female sex organs & menstrual cycle', col: '#0f766e' },
    { h: '6. Adrenaline', g: 'Adrenal gland', f: 'Emergency heart & breathing prep', col: '#ea580c' },
    { h: '7. Releasing hormones', g: 'Hypothalamus', f: 'Stimulates pituitary hormone release', col: '#7e22ce' },
  ];

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 22)">
        <rect x={-230} y={-14} width={460} height={26} rx={13} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          Activity 6.4 (Table 6.1): {preset === 'quiz_check' ? 'Solved Hormone Reference Table' : '7 Endocrine Hormones, Glands & Functions'}
        </text>
      </g>

      {rows.map((r, i) => (
        <g key={r.h} transform={`translate(56, ${48 + i * 42})`}>
          <rect x={0} y={0} width={528} height={35} rx={8} fill={i % 2 === 0 ? '#ffffff' : '#f8fafc'} stroke="#cbd5e1" />
          <circle cx={18} cy={17.5} r={5.5} fill={r.col} />
          <text x={32} y={22} fontSize={10} fontWeight="800" fill="#0f766e">{r.h}</text>
          <text x={208} y={22} fontSize={10} fontWeight="800" fill="#1e3a8a">{r.g}</text>
          <text x={330} y={22} fontSize={9.6} fontWeight="600" fill="#334155">{r.f}</text>
        </g>
      ))}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 31: Control and Coordination Master Simulator (Rich Case Scenes)
// =====================================================================
export function Sim31MasterSimulator({ preset = 'reflex_case', values = {} }) {
  const p = clamp01((values.progress ?? 75) / 100);
  const title =
    preset === 'reflex_case'
      ? '1. Instant Neural Reflex (Hot Pan)'
      : preset === 'plant_case'
        ? '2. Plant Phototropism (Shaded Auxin)'
        : '3. Endocrine Feedback & Emergency';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Control &amp; Coordination Master — {title}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {preset === 'reflex_case' && (
        <g transform="translate(96, 86)">
          <rect x={0} y={96} width={96} height={54} rx={10} fill="#fff7ed" stroke="#ea580c" strokeWidth={2} />
          <text x={48} y={128} textAnchor="middle" fontSize={10} fontWeight="800" fill="#9a3412">Skin Receptor</text>
          <ellipse cx={374} cy={104} rx={54} ry={40} fill="#f3e8ff" stroke="#7e22ce" strokeWidth={2} />
          <text x={374} y={108} textAnchor="middle" fontSize={9.8} fontWeight="800" fill="#581c87">Spinal Relay</text>
          <rect x={0} y={24} width={116} height={46} rx={10} fill="#fef2f2" stroke="#dc2626" strokeWidth={2} />
          <text x={58} y={51} textAnchor="middle" fontSize={10} fontWeight="800" fill="#991b1b">Arm Pulls Away</text>
          <line x1={96} y1={122} x2={320} y2={112} stroke="#0284c7" strokeWidth={4} />
          <line x1={320} y1={90} x2={116} y2={48} stroke="#dc2626" strokeWidth={4} />
          <circle
            cx={p < 0.5 ? lerp(96, 320, p * 2) : lerp(320, 116, (p - 0.5) * 2)}
            cy={p < 0.5 ? lerp(122, 112, p * 2) : lerp(90, 48, (p - 0.5) * 2)}
            r={7}
            fill="#f59e0b"
            stroke="#ffffff"
            strokeWidth={2}
          />
        </g>
      )}

      {preset === 'plant_case' && (
        <g transform="translate(116, 86)">
          <circle cx={40} cy={30} r={20} fill="#fde047" stroke="#eab308" strokeWidth={2} />
          <path d={`M180,156 Q180,96 ${lerp(180, 116, p)},48`} fill="none" stroke="#16a34a" strokeWidth={14} strokeLinecap="round" />
          <text x={312} y={84} fontSize={10.5} fontWeight="800" fill="#15803d">Auxin shifts to shaded right side</text>
          <text x={312} y={108} fontSize={9.6} fontWeight="700" fill="#475569">Shaded cells elongate more ({Math.round(p * 100)}%)</text>
        </g>
      )}

      {preset === 'endocrine_case' && (
        <g transform="translate(96, 86)">
          <rect x={0} y={40} width={140} height={64} rx={12} fill="#fef3c7" stroke="#ca8a04" strokeWidth={2} />
          <text x={70} y={76} textAnchor="middle" fontSize={10} fontWeight="800" fill="#92400e">Pancreas / Adrenal</text>
          <rect x={160} y={56} width={160} height={32} rx={16} fill="#fecaca" stroke="#dc2626" />
          <circle cx={lerp(174, 304, p)} cy={72} r={6} fill="#0f766e" />
          <rect x={340} y={40} width={116} height={64} rx={12} fill="#f0fdfa" stroke="#0f766e" strokeWidth={2} />
          <text x={398} y={76} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">Target Cells</text>
          <text x={224} y={156} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
            Bloodstream chemical signal coordinates multiple organs persistently
          </text>
        </g>
      )}
    </LabCanvas>
  );
}
