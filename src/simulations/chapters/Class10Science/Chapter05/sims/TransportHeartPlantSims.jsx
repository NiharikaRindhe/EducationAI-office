import {
  LabCanvas,
  ParticleCluster,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp } from '../../Chapter01/sims/labMath';
import humanHeartImg from '../assets/human_heart.webp';

// =====================================================================
// SIM 22: Blood Components & Platelet Clotting (5.4.1)
// =====================================================================
export function Sim22BloodPlatelets({ preset = 'clotting', values = {} }) {
  const clot = clamp01((values.clot ?? 65) / 100);

  if (preset === 'components') {
    const rows = [
      { name: 'Plasma (Fluid)', role: 'Carries dissolved food, CO₂ & nitrogenous wastes', col: '#fef08a', stroke: '#ca8a04' },
      { name: 'Red Blood Corpuscles (RBCs)', role: 'Contain haemoglobin to carry oxygen', col: '#ef4444', stroke: '#991b1b' },
      { name: 'White Blood Cells (WBCs)', role: 'Support body defence (prior enrichment)', col: '#e2e8f0', stroke: '#475569' },
      { name: 'Platelets', role: 'Clot blood around minor vessel leaks', col: '#a855f7', stroke: '#6b21a8' },
    ];
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Blood: Fluid Connective Tissue — 4 Main Components
          </text>
        </g>
        {rows.map((r, i) => (
          <g key={r.name} transform={`translate(64, ${64 + i * 62})`}>
            <rect x={0} y={0} width={512} height={50} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.3} />
            <circle cx={34} cy={25} r={14} fill={r.col} stroke={r.stroke} strokeWidth={1.6} />
            <text x={64} y={22} fontSize={11.5} fontWeight="800" fill="#0f172a">{r.name}</text>
            <text x={64} y={39} fontSize={10} fontWeight="600" fill="#475569">{r.role}</text>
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
          {clot > 0.55 ? 'Platelet Clot Seals Leak → Blood Pressure Maintained ✓' : 'Minor Vessel Leak → Recruiting Platelets...'}
        </text>
      </g>

      <rect x={54} y={62} width={532} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Blood vessel walls with a gap/leak on top middle */}
      <path d="M84,142 L268,142 M372,142 L556,142" stroke="#dc2626" strokeWidth={8} strokeLinecap="round" />
      <line x1={84} y1={220} x2={556} y2={220} stroke="#dc2626" strokeWidth={8} strokeLinecap="round" />
      <rect x={84} y={146} width={472} height={70} fill="#fecaca" opacity={0.55} />

      {/* RBCs moving safely inside lumen */}
      {[120, 190, 440, 510].map((rx, i) => (
        <ellipse key={i} cx={rx} cy={180 + (i % 2) * 14 - 7} rx={12} ry={8} fill="#dc2626" />
      ))}

      {/* Platelet plug sealing gap as clot increases */}
      <ellipse cx={320} cy={142} rx={52 * Math.max(0.2, clot)} ry={14 * Math.max(0.3, clot)} fill="#7c3aed" stroke="#4c1d95" strokeWidth={2} />
      <text x={320} y={114} textAnchor="middle" fontSize={10.5} fontWeight="800" fill={clot > 0.55 ? '#0f766e' : '#b91c1c'}>
        {clot > 0.55 ? 'Clot Plug Sealed Leak!' : 'Blood leaking out — platelets arriving'}
      </text>

      <text x={320} y={260} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
        Platelets circulate and plug vessel breaks to prevent blood loss and pressure drop
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 23: Activity 5.7 — Haemoglobin Comparison Inquiry (Data Table)
// =====================================================================
export function Sim23HaemoglobinInquiry({ preset = 'age_sex' }) {
  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 5.7 Data Inquiry: Why Reference Intervals Differ (Non-Diagnostic)
        </text>
      </g>

      <rect x={54} y={58} width={532} height={236} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      {preset === 'age_sex' ? (
        <g transform="translate(80, 86)">
          <text x={240} y={8} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f766e">
            Human Health Centre Inquiry Template (Compare by Cohort & Lab Units)
          </text>
          {[
            ['Group', 'Sample Unit', 'Why Intervals Differ'],
            ['Adult Men', 'g/dL (local lab range)', 'Muscle mass & hormone differences'],
            ['Adult Women', 'g/dL (local lab range)', 'Separate adult reference interval'],
            ['Children / Infants', 'g/dL (age-specific)', 'Growth-stage variation across age'],
          ].map((row, r) => (
            <g key={row[0]} transform={`translate(0, ${28 + r * 38})`}>
              <rect x={0} y={0} width={480} height={32} rx={6} fill={r === 0 ? '#f1f5f9' : '#f8fafc'} stroke="#cbd5e1" />
              <text x={14} y={20} fontSize={10.5} fontWeight={r === 0 ? '800' : '700'} fill="#0f172a">{row[0]}</text>
              <text x={160} y={20} fontSize={10} fontWeight="600" fill="#0f766e">{row[1]}</text>
              <text x={316} y={20} fontSize={9.5} fontWeight="600" fill="#475569">{row[2]}</text>
            </g>
          ))}
          <text x={240} y={194} textAnchor="middle" fontSize={9.8} fontWeight="700" fill="#b45309">
            Obtain local veterinary / health-centre reference sheets — textbook gives conceptual inquiry only
          </text>
        </g>
      ) : (
        <g transform="translate(80, 94)">
          <text x={240} y={10} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f766e">
            Why Human & Animal Species Need Separate Reference Intervals
          </text>
          <rect x={0} y={34} width={480} height={58} rx={10} fill="#f0fdfa" stroke="#5eead4" />
          <text x={240} y={58} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#0f172a">
            Buffaloes, cows & humans have different body mass, RBC sizes,
          </text>
          <text x={240} y={76} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#0f172a">
            oxygen demand, and baseline blood composition.
          </text>
          <text x={240} y={128} textAnchor="middle" fontSize={10} fontWeight="700" fill="#b91c1c">
            Always verify units (g/dL vs g/L) & never apply animal ranges to humans!
          </text>
        </g>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 24: Heart Structure, Pumping Cycle & Blood Pressure (Fig 5.10)
// =====================================================================
export function Sim24HeartCyclePressure({ preset = 'cycle', values = {} }) {
  const p = clamp01((values.phase ?? 55) / 100);
  const stage = p < 0.34 ? 1 : p < 0.68 ? 2 : 3;
  // 1: Atria Fill (diastole); 2: Atria Contract -> Ventricles fill; 3: Ventricular Systole -> Aorta & Pulm Artery!

  if (preset === 'pressure') {
    const isSystole = stage === 3;
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Blood Pressure Wave: {isSystole ? 'Peak SYSTOLIC (Ventricular Contraction)' : 'DIASTOLIC Trough (Ventricular Relaxation)'}
          </text>
        </g>
        <rect x={54} y={62} width={532} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" />
        <path
          d="M84,216 L150,216 L180,104 L214,216 L290,216 L320,104 L354,216 L430,216 L460,104 L494,216 L556,216"
          fill="none"
          stroke="#dc2626"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <circle cx={lerp(110, 460, p)} cy={isSystole ? 104 : 216} r={8} fill="#0f766e" />
        <text x={320} y={258} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
          Measured in arteries · Sphygmomanometer compares peak pressure vs relaxed trough
        </text>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Fig. 5.10 Human Heart — {stage === 1 ? '1. Atria Receive Blood' : stage === 2 ? '2. Atria Pump to Ventricles' : '3. Ventricles Pump Out (Valves Shut!)'}
        </text>
      </g>

      <rect x={54} y={56} width={286} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <image
        href={humanHeartImg}
        x={64}
        y={62}
        width={266}
        height={226}
        preserveAspectRatio="xMidYMid meet"
      />
      {/* Chamber badges + synchronized cardiac-cycle pulse rings (Viewer Left = Anatomical Right; Viewer Right = Anatomical Left) */}
      <g>
        {stage === 1 && (
          <>
            <circle cx={154} cy={156} r={17} fill="none" stroke="#1d4ed8" strokeWidth={3} strokeDasharray="4 2" />
            <circle cx={236} cy={154} r={17} fill="none" stroke="#dc2626" strokeWidth={3} strokeDasharray="4 2" />
          </>
        )}
        {stage === 2 && (
          <>
            <line x1={156} y1={164} x2={166} y2={204} stroke="#1d4ed8" strokeWidth={3.5} strokeLinecap="round" />
            <line x1={236} y1={164} x2={228} y2={204} stroke="#dc2626" strokeWidth={3.5} strokeLinecap="round" />
          </>
        )}
        {stage === 3 && (
          <>
            <circle cx={166} cy={214} r={19} fill="none" stroke="#1d4ed8" strokeWidth={3.5} />
            <circle cx={228} cy={214} r={19} fill="none" stroke="#dc2626" strokeWidth={3.5} />
          </>
        )}
        <rect x={138} y={146} width={28} height={16} rx={6} fill="#eff6ff" stroke="#1d4ed8" />
        <text x={152} y={158} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#1e3a8a">RA</text>
        <rect x={224} y={146} width={28} height={16} rx={6} fill="#fef2f2" stroke="#dc2626" />
        <text x={238} y={158} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#991b1b">LA</text>
        <rect x={150} y={208} width={28} height={16} rx={6} fill="#eff6ff" stroke="#1d4ed8" />
        <text x={164} y={220} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#1e3a8a">RV</text>
        <rect x={214} y={208} width={28} height={16} rx={6} fill="#fef2f2" stroke="#dc2626" />
        <text x={228} y={220} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#991b1b">LV</text>
      </g>

      <rect x={358} y={56} width={230} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={473} y={88} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">Anatomical Key Points</text>
      <text x={473} y={120} textAnchor="middle" fontSize={10} fontWeight="700" fill="#991b1b">• Left Ventricle (thickest wall)</text>
      <text x={473} y={136} textAnchor="middle" fontSize={9.5} fontWeight="600" fill="#475569">pumps blood via Aorta to whole body.</text>
      <text x={473} y={168} textAnchor="middle" fontSize={10} fontWeight="700" fill="#1e3a8a">• Right Side pumps to Lungs.</text>
      <text x={473} y={198} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0f766e">• Valves prevent backward flow</text>
      <text x={473} y={214} textAnchor="middle" fontSize={9.5} fontWeight="600" fill="#475569">when atria or ventricles contract.</text>
      <text x={473} y={258} textAnchor="middle" fontSize={9} fontWeight="700" fill="#64748b">
        (Red/Blue = diagram convention only)
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 25: Double Circulation & Vertebrate Hearts (Fig 5.11)
// =====================================================================
export function Sim25DoubleCirculation({ preset = 'double', values = {} }) {
  const f = clamp01((values.flow ?? 60) / 100);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'double'
            ? 'Fig. 5.11 Human Double Circulation (4-Chamber Heart: No Mixing)'
            : preset === 'amphibian'
              ? 'Amphibians / Most Reptiles: 3-Chamber Heart (Partial Mixing)'
              : 'Fish: 2-Chamber Heart · Single Circuit (Heart → Gills → Body)'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {preset === 'fish' ? (
        <g transform="translate(320, 175)">
          <circle cx={0} cy={-56} r={34} fill="#e0f2fe" stroke="#0284c7" strokeWidth={2} />
          <text x={0} y={-52} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0369a1">Gills (O₂+)</text>
          <rect x={-165} y={10} width={86} height={54} rx={12} fill="#bfdbfe" stroke="#1d4ed8" strokeWidth={2} />
          <text x={-122} y={41} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#1e3a8a">2-Ch. Heart</text>
          <rect x={80} y={10} width={96} height={54} rx={12} fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
          <text x={128} y={41} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#92400e">Body Cells</text>
          <path d="M-122,10 L-34,-56" fill="none" stroke="#2563eb" strokeWidth={4} />
          <path d="M34,-56 L128,10" fill="none" stroke="#dc2626" strokeWidth={4} />
          <path d="M80,38 L-78,38" fill="none" stroke="#2563eb" strokeWidth={4} />
          <circle cx={lerp(-122, 128, f)} cy={lerp(10, -40, Math.sin(f * Math.PI))} r={6} fill="#0f766e" />
        </g>
      ) : (
        <g transform="translate(320, 175)">
          <ellipse cx={0} cy={-66} rx={72} ry={28} fill="#fce7f3" stroke="#db2777" strokeWidth={2} />
          <text x={0} y={-62} textAnchor="middle" fontSize={11} fontWeight="800" fill="#9d174d">Lungs</text>
          <rect x={-52} y={-16} width={104} height={46} rx={10} fill={preset === 'amphibian' ? '#e9d5ff' : '#f1f5f9'} stroke="#475569" strokeWidth={2} />
          <text x={0} y={11} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
            {preset === 'double' ? 'Heart (R | L)' : '3-Chamber (Mix)'}
          </text>
          <ellipse cx={0} cy={72} rx={82} ry={24} fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
          <text x={0} y={76} textAnchor="middle" fontSize={11} fontWeight="800" fill="#92400e">Body Organs</text>

          {/* Left side of diagram (O2-poor blue up to lungs) */}
          <path d="M-40,-16 Q-96,-48 -72,-66" fill="none" stroke="#2563eb" strokeWidth={4} />
          <path d="M-82,72 Q-112,26 -48,16" fill="none" stroke="#2563eb" strokeWidth={4} />
          {/* Right side (O2-rich red down to body) */}
          <path d="M72,-66 Q96,-48 40,-16" fill="none" stroke="#dc2626" strokeWidth={4} />
          <path d="M48,16 Q112,26 82,72" fill="none" stroke="#dc2626" strokeWidth={4} />
          <circle cx={88 * Math.cos(f * Math.PI * 2)} cy={62 * Math.sin(f * Math.PI * 2)} r={6} fill="#0f766e" />
        </g>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 26: Arteries, Veins & Capillaries (5.4.1)
// =====================================================================
export function Sim26ArteriesVeinsCapillaries({ preset = 'artery' }) {
  const info = {
    artery: {
      title: 'Artery — Thick, Elastic Wall (High Pressure)',
      dir: 'Always carries blood AWAY from the heart (e.g. Aorta AND Pulmonary Artery)',
      wallR: 48,
      lumenR: 22,
      col: '#dc2626',
    },
    vein: {
      title: 'Vein — Thinner Wall + One-Way Valves (Low Pressure)',
      dir: 'Always returns blood TOWARD the heart; valves prevent backward flow',
      wallR: 48,
      lumenR: 36,
      col: '#2563eb',
    },
    capillary: {
      title: 'Capillary — Single-Cell Wall for Material Exchange',
      dir: 'Narrowest vessel (1 cell thick) bridging arteries and veins at body tissues',
      wallR: 24,
      lumenR: 18,
      col: '#7c3aed',
    },
  }[preset] || { title: 'Artery', dir: 'Away from heart', wallR: 48, lumenR: 22, col: '#dc2626' };

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {info.title}
        </text>
      </g>
      <rect x={54} y={58} width={250} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <g transform="translate(179, 170)">
        <circle cx={0} cy={0} r={info.wallR} fill={info.col} opacity={0.28} stroke={info.col} strokeWidth={3} />
        <circle cx={0} cy={0} r={info.lumenR} fill="#ffffff" stroke={info.col} strokeWidth={2} />
        {preset === 'vein' && (
          <path d="M-20,-12 L0,8 L20,-12" fill="none" stroke="#0f766e" strokeWidth={3} />
        )}
        <text x={0} y={76} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#334155">
          {preset === 'artery' ? 'Narrow Lumen · Thick Wall' : preset === 'vein' ? 'Wide Lumen · Valve Flap' : '1-Cell Thin Wall'}
        </text>
      </g>

      <rect x={324} y={58} width={262} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={455} y={118} textAnchor="middle" fontSize={11} fontWeight="800" fill={info.col}>Key Rule:</text>
      <text x={455} y={146} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">{info.dir.slice(0, 40)}</text>
      <text x={455} y={164} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">{info.dir.slice(40)}</text>
      <text x={455} y={214} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#0f766e">
        Defined by direction (not O₂ content!)
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 27: Lymph Transport Explorer (5.4.1)
// =====================================================================
export function Sim27LymphTransport({ preset = 'tissue', values = {} }) {
  const f = clamp01((values.flow ?? 65) / 100);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'tissue' ? 'Lymphatic System: Tissue Fluid Returns to Blood Veins' : 'Intestinal Villi Lymph (Lacteals) Transport Absorbed Fats'}
        </text>
      </g>
      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Capillary */}
      <rect x={84} y={96} width={472} height={36} rx={18} fill="#fecaca" stroke="#dc2626" strokeWidth={2} />
      <text x={320} y={118} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#991b1b">Blood Capillary</text>

      {/* Intercellular space + cells */}
      <rect x={160} y={152} width={86} height={34} rx={8} fill="#f1f5f9" stroke="#64748b" />
      <rect x={380} y={152} width={86} height={34} rx={8} fill="#f1f5f9" stroke="#64748b" />

      {/* Lymphatic capillary below collecting fluid -> returning right */}
      <path d="M120,236 L520,236 L520,132" fill="none" stroke="#16a34a" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lerp(150, 520, f)} cy={f < 0.78 ? 236 : lerp(236, 132, (f - 0.78) / 0.22)} r={6} fill="#facc15" stroke="#14532d" />
      <text x={320} y={266} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#15803d">
        {preset === 'tissue' ? 'Lymph Vessel (Colourless, Less Protein) → Drains to Large Veins' : 'Lacteals Carry Digested Fats Back to Bloodstream'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 28: Root Water & Mineral Uptake (5.4.2)
// =====================================================================
export function Sim28RootWaterUptake({ values = {} }) {
  const k = clamp01((values.ionUptake ?? 70) / 100);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Root Hair Cell: Active Mineral Ion Uptake Draws Water Inward by Osmosis
        </text>
      </g>
      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Soil left side */}
      <rect x={54} y={56} width={190} height={238} rx={14} fill="#fef3c7" stroke="#d97706" />
      <text x={149} y={84} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#92400e">Moist Soil Water</text>
      <ParticleCluster x={72} y={108} width={140} height={150} count={10} color="#92400e" strokeColor="#78350f" radius={4} motion="none" />

      {/* Root hair projection + root cortex + central Xylem */}
      <path d="M126,154 L250,154 L250,96 L420,96 L420,256 L250,256 L250,196 L126,196 C106,196 106,154 126,154 Z" fill="#dcfce7" stroke="#16a34a" strokeWidth={2.2} />
      <rect x={364} y={76} width={44} height={198} fill="#bae6fd" stroke="#0284c7" strokeWidth={2} />
      <text x={386} y={175} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0369a1" transform="rotate(-90 386 175)">
        XYLEM UPWARD →
      </text>

      {/* Moving Mineral Ions & Water arrows */}
      <circle cx={lerp(136, 336, k)} cy={166} r={6} fill="#7c3aed" />
      <text x={lerp(136, 336, k)} y={154} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#5b21b6">Ion</text>
      <circle cx={lerp(136, 376, k)} cy={186} r={5} fill="#0ea5e9" />
      <text x={496} y={168} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0f766e">1. Active ion pump</text>
      <text x={496} y={190} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0284c7">2. Water follows</text>
      <text x={496} y={206} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0284c7">passively (Osmosis)</text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 29: Activity 5.8 — Transpiration Bag Experiment
// =====================================================================
export function Sim29TranspirationBag({ values = {} }) {
  const t = clamp01((values.time ?? 75) / 100);
  const dropCount = Math.round(t * 14);

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 5.8: Leafy Plant Bag vs Bare Stick Control (Both Soils Covered!)
        </text>
      </g>

      {/* Pot 1: Leafy plant in plastic sheet cover */}
      <g transform="translate(185, 224)">
        <ellipse cx={0} cy={-56} rx={68} ry={78} fill="#e0f2fe" fillOpacity={0.42} stroke="#0284c7" strokeWidth={1.8} />
        <line x1={0} y1={48} x2={0} y2={-62} stroke="#16a34a" strokeWidth={4} />
        <ellipse cx={-22} cy={-26} rx={22} ry={10} fill="#22c55e" />
        <ellipse cx={22} cy={-44} rx={22} ry={10} fill="#22c55e" />
        <rect x={-30} y={48} width={60} height={50} rx={4} fill="#b45309" />
        {Array.from({ length: dropCount }).map((_, i) => (
          <circle key={i} cx={((i * 37) % 90) - 45} cy={-110 + ((i * 29) % 85)} r={3.2} fill="#0284c7" />
        ))}
      </g>
      <text x={185} y={342} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0284c7">
        Leafy Plant: {dropCount > 3 ? 'Water Droplets Inside Bag!' : 'Exposing to Light...'}
      </text>

      {/* Pot 2: Control stick without leaves */}
      <g transform="translate(455, 224)">
        <ellipse cx={0} cy={-56} rx={68} ry={78} fill="#f8fafc" fillOpacity={0.38} stroke="#94a3b8" strokeWidth={1.8} />
        <line x1={0} y1={48} x2={0} y2={-62} stroke="#78350f" strokeWidth={5} strokeLinecap="round" />
        <rect x={-30} y={48} width={60} height={50} rx={4} fill="#b45309" />
      </g>
      <text x={455} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#475569">
        Control Stick (No Leaves): Bag Stays Clear
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 30: Fig. 5.12 — Transpiration Pull & Root Pressure
// =====================================================================
export function Sim30TranspirationPull({ preset = 'day', values = {} }) {
  const evap = preset === 'day' ? clamp01((values.evap ?? 75) / 100) : preset === 'night' ? 0.25 : 0.1;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'day'
            ? 'Fig. 5.12 Daytime: Leaf Evaporation Pulls Xylem Water Column Upward!'
            : preset === 'night'
              ? 'Nighttime: Low Transpiration → Root Pressure Plays Larger Role'
              : 'Dry Soil: Insufficient Water → Wilting & Slowed Flow'}
        </text>
      </g>

      <rect x={54} y={56} width={286} height={238} rx={14} fill={preset === 'night' ? '#1e293b' : '#f0f9ff'} stroke="#cbd5e1" />
      <rect x={178} y={102} width={38} height={154} fill="#7dd3fc" stroke="#0284c7" strokeWidth={2} />
      <ellipse cx={197} cy={92} rx={58} ry={24} fill="#22c55e" stroke="#15803d" strokeWidth={2} />
      <text x={197} y={96} textAnchor="middle" fontSize={10} fontWeight="800" fill="#ffffff">Leaf Stomata</text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={197} cy={lerp(244, 114, (evap + i * 0.33) % 1)} r={5.5} fill="#0284c7" />
      ))}

      <rect x={358} y={56} width={230} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={473} y={96} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f766e">
        {preset === 'day' ? 'Suction Pull Dominates' : preset === 'night' ? 'Root Pressure Active' : 'Low Soil Moisture'}
      </text>
      <text x={473} y={136} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
        {preset === 'day'
          ? `Evaporation rate: ${Math.round(evap * 100)}% creates continuous upward suction in xylem.`
          : preset === 'night'
            ? 'Stomata mostly closed; root ion uptake pushes water gently up.'
            : 'Guard cells close to conserve scarce water.'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 31: Phloem Source-to-Sink Translocation (5.4.2)
// =====================================================================
export function Sim31PhloemTransport({ preset = 'leaf_to_root', values = {} }) {
  const load = clamp01((values.load ?? 70) / 100);
  const downward = preset === 'leaf_to_root';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Phloem Translocation: {downward ? 'Leaf (Source) → Root (Sink)' : 'Spring Root Storage (Source) → New Bud (Sink)'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Top & bottom organs */}
      <rect x={140} y={76} width={160} height={38} rx={10} fill={downward ? '#dcfce7' : '#fef3c7'} stroke="#16a34a" />
      <text x={220} y={99} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
        {downward ? 'Photosynthetic Leaf (Source)' : 'Growing Spring Bud (Sink)'}
      </text>

      <rect x={140} y={236} width={160} height={38} rx={10} fill={downward ? '#fef3c7' : '#dcfce7'} stroke="#d97706" />
      <text x={220} y={259} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
        {downward ? 'Root Storage (Sink)' : 'Stored Root (Source)'}
      </text>

      {/* Phloem Sieve Tube */}
      <rect x={198} y={114} width={44} height={122} fill="#fef9c3" stroke="#ca8a04" strokeWidth={2} />
      <circle cx={220} cy={downward ? lerp(124, 226, load) : lerp(226, 124, load)} r={8} fill="#d97706" />
      <text x={220} y={downward ? lerp(124, 226, load) + 3 : lerp(226, 124, load) + 3} textAnchor="middle" fontSize={7.5} fontWeight="800" fill="#fff">Suc</text>

      <rect x={344} y={96} width={220} height={156} rx={12} fill="#f0fdfa" stroke="#0f766e" />
      <text x={454} y={128} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">ATP-Driven Loading</text>
      <text x={454} y={156} textAnchor="middle" fontSize={9.8} fontWeight="600" fill="#334155">
        1. Sucrose loaded using ATP energy
      </text>
      <text x={454} y={176} textAnchor="middle" fontSize={9.8} fontWeight="600" fill="#334155">
        2. Water enters osmotically from xylem
      </text>
      <text x={454} y={196} textAnchor="middle" fontSize={9.8} fontWeight="700" fill="#0f766e">
        3. Pressure pushes flow Source → Sink!
      </text>
    </LabCanvas>
  );
}
