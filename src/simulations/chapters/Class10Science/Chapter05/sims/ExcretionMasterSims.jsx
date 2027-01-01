import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp } from '../../Chapter01/sims/labMath';
import urinarySystemImg from '../assets/urinary_system.webp';
import nephronImg from '../assets/nephron.webp';

// =====================================================================
// SIM 32: Human Urinary System & Waste Classification (Fig 5.13)
// =====================================================================
export function Sim32UrinarySystem({ preset = 'anatomy', values = {} }) {
  const flow = clamp01((values.flow ?? 65) / 100);

  if (preset === 'wastes') {
    const items = [
      { item: 'Urea / Uric Acid (Nitrogenous)', cls: 'Metabolic Excretion', route: 'Filtered by Kidneys → Urine', ok: true },
      { item: 'Carbon Dioxide (CO₂)', cls: 'Metabolic Excretion', route: 'Exhaled by Lungs', ok: true },
      { item: 'Undigested Food Residue (Faeces)', cls: 'Egestion (NOT Excretion)', route: 'Alimentary canal → Anus', ok: false },
    ];
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Metabolic Excretion vs Egestion of Undigested Food
          </text>
        </g>
        {items.map((row, i) => (
          <g key={row.item} transform={`translate(56, ${68 + i * 74})`}>
            <rect x={0} y={0} width={528} height={58} rx={12} fill="#ffffff" stroke={row.ok ? '#0f766e' : '#d97706'} strokeWidth={1.5} />
            <text x={20} y={24} fontSize={11.5} fontWeight="800" fill="#0f172a">{row.item}</text>
            <text x={20} y={44} fontSize={10} fontWeight="600" fill="#475569">{row.route}</text>
            <rect x={356} y={13} width={156} height={32} rx={16} fill={row.ok ? '#f0fdfa' : '#fefce8'} stroke={row.ok ? '#0f766e' : '#eab308'} />
            <text x={434} y={33} textAnchor="middle" fontSize={10} fontWeight="800" fill={row.ok ? '#0f766e' : '#a16207'}>
              {row.cls}
            </text>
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
          Fig. 5.13 Human Excretory System: Kidneys → Ureters → Bladder → Urethra
        </text>
      </g>
      <rect x={48} y={56} width={286} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <image
        href={urinarySystemImg}
        x={58}
        y={62}
        width={266}
        height={226}
        preserveAspectRatio="xMidYMid meet"
      />
      {/* Synchronized urine droplet tracking along ureter -> bladder -> urethra */}
      <circle
        cx={flow < 0.55 ? lerp(156, 178, flow / 0.55) : 191}
        cy={flow < 0.55 ? lerp(136, 224, flow / 0.55) : lerp(236, 276, (flow - 0.55) / 0.45)}
        r={6.5}
        fill="#facc15"
        stroke="#78350f"
        strokeWidth={2}
      />
      <text x={96} y={96} fontSize={8.5} fontWeight="800" fill="#9a3412">Kidney</text>
      <text x={110} y={196} fontSize={8.5} fontWeight="800" fill="#b45309">Ureter</text>
      <text x={242} y={248} fontSize={8.5} fontWeight="800" fill="#be185d">Bladder</text>
      <text x={236} y={280} fontSize={8.5} fontWeight="800" fill="#0f766e">Urethra</text>

      <rect x={352} y={56} width={240} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={472} y={88} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f766e">Pathway Labels</text>
      <text x={372} y={122} fontSize={10.5} fontWeight="800" fill="#9a3412">1. Pair of Kidneys</text>
      <text x={372} y={138} fontSize={9.5} fontWeight="600" fill="#475569">Filter nitrogenous urea from blood</text>
      <text x={372} y={168} fontSize={10.5} fontWeight="800" fill="#b45309">2. Pair of Ureters</text>
      <text x={372} y={184} fontSize={9.5} fontWeight="600" fill="#475569">Tubes carrying urine to bladder</text>
      <text x={372} y={214} fontSize={10.5} fontWeight="800" fill="#0f766e">3. Bladder → 4. Urethra</text>
      <text x={372} y={230} fontSize={9.5} fontWeight="600" fill="#475569">Muscular storage → release tube</text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 33: Fig. 5.14 — Nephron Filtration, Reabsorption & Water Balance
// =====================================================================
export function Sim33NephronBalance({ preset = 'filtration', values = {} }) {
  const water = clamp01((values.water ?? 55) / 100);
  const lowBodyWater = water < 0.4;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'filtration'
            ? 'Fig. 5.14 Nephron: Glomerulus Filtration → Selective Reabsorption'
            : `Water Balance: ${lowBodyWater ? 'Low Water → More Water Reabsorbed (Less Urine)' : 'Excess Water → Less Reabsorbed (Larger Urine Volume)'}`}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <image
        href={nephronImg}
        x={66}
        y={62}
        width={340}
        height={226}
        preserveAspectRatio="xMidYMid meet"
      />
      {/* Key functional callout overlays */}
      <text x={134} y={84} textAnchor="middle" fontSize={9} fontWeight="800" fill="#991b1b">
        Glomerulus &amp; Bowman’s
      </text>
      <text x={246} y={266} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#0f766e">
        {lowBodyWater ? '↑ High H₂O Reabsorption' : 'Moderate H₂O Reabsorbed'}
      </text>
      <text x={352} y={84} textAnchor="middle" fontSize={9} fontWeight="800" fill="#b45309">
        Collecting Duct →
      </text>

      {/* Collecting duct output bar scaled by body water */}
      <g transform="translate(425, 92)">
        <rect x={0} y={0} width={140} height={172} rx={12} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={70} y={24} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
          Collecting Duct Urine
        </text>
        <rect x={44} y={42} width={52} height={96} rx={8} fill="#e2e8f0" stroke="#64748b" />
        <rect x={46} y={136 - (18 + water * 72)} width={48} height={18 + water * 72} rx={6} fill="#eab308" />
        <text x={70} y={156} textAnchor="middle" fontSize={9.5} fontWeight="700" fill="#b45309">
          {lowBodyWater ? 'Concentrated, Less Vol' : 'Dilute, Larger Vol'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 34: Artificial Kidney (Dialysis vs Nephron)
// =====================================================================
export function Sim34ArtificialKidney({ values = {} }) {
  const f = clamp01((values.flow ?? 70) / 100);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Artificial Kidney (Dialysis): Waste Diffusion (No Selective Reabsorption)
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#e0f2fe" stroke="#38bdf8" strokeWidth={1.6} />
      <text x={320} y={84} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0369a1">
        Dialysing Tank (Same Osmotic Pressure as Blood, Zero Nitrogenous Wastes)
      </text>

      {/* Semi-permeable tubing carrying blood */}
      <rect x={84} y={142} width={472} height={48} rx={24} fill="#fecaca" stroke="#dc2626" strokeWidth={2.5} strokeDasharray="6 3" />
      <text x={320} y={170} textAnchor="middle" fontSize={11} fontWeight="800" fill="#991b1b">
        Patient Blood Inside Semi-Permeable Tubes → Clean Blood Returned
      </text>

      {/* Urea wastes diffusing outward into dialysing fluid */}
      {[160, 260, 360, 460].map((wx, i) => (
        <g key={i}>
          <circle cx={wx} cy={lerp(166, 226 + (i % 2) * 16, f)} r={6} fill="#eab308" stroke="#78350f" />
          <text x={wx} y={248} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#92400e">Urea</text>
        </g>
      ))}
      <text x={320} y={276} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
        Key Difference: Healthy kidneys reabsorb useful glucose/salts; dialysis only lets wastes diffuse out!
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 35: Plant Excretion Strategies (5.5.2)
// =====================================================================
export function Sim35PlantExcretion({ preset = 'storage' }) {
  const routes = {
    gases: {
      title: '1. Gas & Excess Water Removal (Leaves / Stomata)',
      a: 'Photosynthesis produces O₂ (waste during light)',
      b: 'Respiration releases CO₂ (at night)',
      c: 'Excess water exits via Transpiration',
    },
    storage: {
      title: '2. Internal Storage & Shedding Parts',
      a: 'Wastes stored inside cellular Vacuoles',
      b: 'Many tissues consist of dead cells',
      c: 'Stored wastes are shed when old Leaves fall off',
    },
    resins: {
      title: '3. Resins, Gums & Soil Excretion',
      a: 'Resins and Gums stored especially in old Xylem',
      b: 'Plants also release some waste substances into surrounding soil',
      c: 'Different plant species rely on different strategies',
    },
  };
  const r = routes[preset] || routes.storage;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {r.title}
        </text>
      </g>
      <rect x={54} y={64} width={532} height={224} rx={14} fill="#ffffff" stroke="#16a34a" strokeWidth={1.5} />
      {[r.a, r.b, r.c].map((txt, idx) => (
        <g key={txt} transform={`translate(84, ${96 + idx * 58})`}>
          <rect x={0} y={0} width={472} height={42} rx={10} fill="#f0fdf4" stroke="#86efac" />
          <text x={236} y={26} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#14532d">
            {txt}
          </text>
        </g>
      ))}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 36: Life Processes Integrated Master Simulator (5.1–5.5)
// =====================================================================
export function Sim36MasterSimulator({ preset = 'human' }) {
  if (preset === 'plant') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Integrated Plant Life Processes (5.1–5.5)
          </text>
        </g>
        <rect x={54} y={62} width={532} height={228} rx={14} fill="#ffffff" stroke="#16a34a" />
        {[
          ['1. Nutrition (Leaves)', 'Chloroplasts convert CO₂ + H₂O + Light → Sugars', 92],
          ['2. Respiration (All Cells)', 'Breaks down sugars day & night → ATP Energy', 142],
          ['3. Transport (Xylem/Phloem)', 'Xylem pulls H₂O/minerals ↑ · Phloem moves food', 192],
          ['4. Excretion (Multi-Route)', 'O₂/CO₂ stomata, transpiration, vacuoles, leaf fall', 242],
        ].map(([head, desc, y]) => (
          <g key={head} transform={`translate(76, ${y - 18})`}>
            <rect x={0} y={0} width={488} height={38} rx={8} fill="#f0fdf4" stroke="#86efac" />
            <text x={14} y={23} fontSize={10.5} fontWeight="800" fill="#15803d">{head}:</text>
            <text x={185} y={23} fontSize={10} fontWeight="600" fill="#334155">{desc}</text>
          </g>
        ))}
      </LabCanvas>
    );
  }

  if (preset === 'challenge') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Diagnostic Connection: All Four Life Processes Depend on Each Other
          </text>
        </g>
        <rect x={54} y={62} width={532} height={228} rx={14} fill="#ffffff" stroke="#cbd5e1" />
        <text x={320} y={108} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f766e">
          If Transport Fails →
        </text>
        <text x={320} y={134} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
          Digested sugars & Alveolar O₂ cannot reach cells → Respiration drops & Wastes build up!
        </text>
        <text x={320} y={184} textAnchor="middle" fontSize={12} fontWeight="800" fill="#b45309">
          If Excretion Fails →
        </text>
        <text x={320} y={210} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
          Nitrogenous urea accumulates in blood → disrupts cellular maintenance across all organs!
        </text>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Integrated Human Life Processes: Digestion ↔ Breathing ↔ Heart ↔ Kidneys
        </text>
      </g>
      <rect x={54} y={62} width={532} height={228} rx={14} fill="#ffffff" stroke="#0f766e" />
      {[
        ['1. Nutrition (Digestive Tract)', 'Amylase/Pepsin/Bile/Lipase → Villi absorb Glucose & Amino acids', 92],
        ['2. Respiration (Lungs + Cells)', 'Alveoli supply O₂ to RBCs; mitochondria release ATP + CO₂', 142],
        ['3. Transport (Heart + Vessels)', '4-chamber double circulation delivers nutrients & removes wastes', 192],
        ['4. Excretion (Kidneys/Nephrons)', 'Filter urea from blood, selectively reabsorb useful solutes & water', 242],
      ].map(([head, desc, y]) => (
        <g key={head} transform={`translate(76, ${y - 18})`}>
          <rect x={0} y={0} width={488} height={38} rx={8} fill="#f0fdfa" stroke="#5eead4" />
          <text x={14} y={23} fontSize={10.5} fontWeight="800" fill="#0f766e">{head}:</text>
          <text x={198} y={23} fontSize={9.8} fontWeight="600" fill="#334155">{desc}</text>
        </g>
      ))}
    </LabCanvas>
  );
}
