import {
  LabCanvas,
  TestTube,
  BubbleStream,
  ZoomInset,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerpColor } from '../../Chapter01/sims/labMath';

// =====================================================================
// SIM 24: Activity 4.10 — Oil + Water Emulsification with Soap
// =====================================================================
export function Sim24OilWaterSoap({ values = {} }) {
  const settle = clamp01((values.settle ?? 60) / 100);
  // Tube A (no soap): oil separates cleanly onto top layer as settle rises
  const sep = settle;
  const emulsionColor = lerpColor('#fde68a', '#fef3c7', 0.4);

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 4.10: Oil + Water (Separates) vs Oil + Water + Soap (Stable Emulsion)
        </text>
      </g>

      {/* Shared test tube stand */}
      <rect x={110} y={310} width={285} height={12} rx={3} fill="#475569" />
      <rect x={120} y={248} width={265} height={8} rx={2} fill="#64748b" />

      {/* Tube A: Water + Oil only (146 + 29 = 175) */}
      <TestTube x={146} y={148} w={58} h={174} fillRatio={0.62} liquidColor="#bae6fd" liquidOpacity={0.78}>
        {/* Floating oil layer re-forming at meniscus (local y ~ 74) */}
        <rect
          x={4}
          y={66 + (1 - sep) * 24}
          width={50}
          height={12 + sep * 10}
          rx={3}
          fill="#facc15"
          opacity={0.45 + sep * 0.5}
        />
      </TestTube>
      <text x={175} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#b45309">
        Tube A: Oil + Water ({sep > 0.45 ? 'Separate Layers' : 'Temporary Mix'})
      </text>

      {/* Tube B: Water + Oil + Soap (301 + 29 = 330) */}
      <TestTube x={301} y={148} w={58} h={174} fillRatio={0.64} liquidColor={emulsionColor} liquidOpacity={0.9}>
        {/* Micro-emulsion droplets kept suspended by soap in local tube coords */}
        {[
          [16, 86], [42, 98], [26, 115], [40, 130], [18, 142], [38, 152],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={dx} cy={dy} r={4} fill="#eab308" stroke="#0f766e" strokeWidth={1} opacity={0.85} />
        ))}
      </TestTube>
      <text x={330} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#0f766e">
        Tube B: Oil + Water + Soap (Stays Emulsified)
      </text>

      {/* Explanation card */}
      <rect x={420} y={76} width={192} height={212} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={516} y={102} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
        Why Tube B Stays Cloudy
      </text>
      <rect x={436} y={118} width={160} height={68} rx={8} fill="#fefce8" stroke="#eab308" />
      <text x={516} y={140} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#a16207">
        No Soap (Tube A)
      </text>
      <text x={516} y={158} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#334155">
        Oil is non-polar and floats
      </text>
      <text x={516} y={174} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#334155">
        back above water rapidly.
      </text>

      <rect x={436} y={200} width={160} height={74} rx={8} fill="#f0fdfa" stroke="#0f766e" />
      <text x={516} y={222} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
        With Soap (Tube B)
      </text>
      <text x={516} y={240} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#334155">
        Soap molecules trap oil in
      </text>
      <text x={516} y={256} textAnchor="middle" fontSize={9.6} fontWeight="600" fill="#334155">
        micelles dispersed in water!
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 25: Micelle Formation & Cleansing Action of Soap
// =====================================================================
export function Sim25MicelleCleaning({ preset = 'water_micelle', values = {} }) {
  const clean = clamp01((values.clean ?? 65) / 100);
  const liftY = preset === 'water_micelle' ? -clean * 58 : 0;

  // 10 radial soap amphiphilic molecules around oil core
  const count = 10;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'water_micelle'
            ? 'Soap Micelle: Hydrophobic Tails Inward (Oil) · Hydrophilic Na⁺ Heads Outward (Water)'
            : 'In Non-Polar Organic Solvent (Ethanol): Tails Dissolve — No Ionic Micelle'}
        </text>
      </g>

      {/* Aqueous or organic solvent tank */}
      <rect
        x={44}
        y={56}
        width={376}
        height={244}
        rx={14}
        fill={preset === 'water_micelle' ? '#e0f2fe' : '#fefce8'}
        stroke={preset === 'water_micelle' ? '#38bdf8' : '#eab308'}
        strokeWidth={1.6}
      />

      {/* Fabric weave at bottom */}
      <g transform="translate(44, 262)">
        <rect x={0} y={0} width={376} height={38} rx={8} fill="#cbd5e1" />
        {[20, 60, 100, 140, 180, 220, 260, 300, 340].map((wx) => (
          <line key={wx} x1={wx} y1={0} x2={wx} y2={38} stroke="#94a3b8" strokeWidth={2} />
        ))}
        <text x={188} y={24} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#1e293b">
          Cloth Surface {clean > 0.6 && preset === 'water_micelle' ? '(Cleaned!)' : '(With Oil Dirt)'}
        </text>
      </g>

      {/* Oil dirt droplet lifting off fabric into water */}
      <g transform={`translate(232, ${226 + liftY})`}>
        <circle cx={0} cy={0} r={24} fill="#78350f" opacity={0.92} />
        <text x={0} y={4} textAnchor="middle" fontSize={10} fontWeight="800" fill="#fef3c7">
          Oil Dirt
        </text>

        {preset === 'water_micelle' ? (
          Array.from({ length: count }).map((_, i) => {
            const ang = (i * 360) / count;
            const spread = 24 + (1 - clean) * 10;
            return (
              <g key={i} transform={`rotate(${ang})`}>
                {/* Hydrophobic hydrocarbon tail (zig-zag inside oil rim) */}
                <path
                  d={`M18,0 L${spread + 10},-4 L${spread + 20},4 L${spread + 32},0`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
                {/* Hydrophilic -COO- Na+ head pointing outward to water */}
                <circle cx={spread + 38} cy={0} r={8.5} fill="#0f766e" stroke="#ffffff" strokeWidth={1.2} />
                <text x={spread + 38} y={3} textAnchor="middle" fontSize={7} fontWeight="800" fill="#ffffff">
                  Na⁺
                </text>
              </g>
            );
          })
        ) : (
          // Scattered dissolved soap chains in ethanol
          [
            [-95, -80], [90, -70], [-80, 10], [88, 12], [-40, -100], [45, -100],
          ].map(([sx, sy], idx) => (
            <g key={idx} transform={`translate(${sx}, ${sy}) rotate(${idx * 35})`}>
              <line x1={-14} y1={0} x2={8} y2={0} stroke="#f59e0b" strokeWidth={2.2} />
              <circle cx={12} cy={0} r={6} fill="#0f766e" />
            </g>
          ))
        )}
      </g>

      {/* Right legend & structure card */}
      <rect x={436} y={56} width={174} height={244} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={523} y={82} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
        Soap Ion Parts
      </text>

      <g transform="translate(454, 108)">
        <line x1={0} y1={14} x2={46} y2={14} stroke="#f59e0b" strokeWidth={3} />
        <circle cx={56} cy={14} r={10} fill="#0f766e" />
        <text x={56} y={17} textAnchor="middle" fontSize={8} fontWeight="800" fill="#fff">Na⁺</text>

        <text x={0} y={48} fontSize={10} fontWeight="800" fill="#b45309">
          Hydrophobic Tail
        </text>
        <text x={0} y={63} fontSize={9.4} fontWeight="600" fill="#334155">
          Oil-loving hydrocarbon
        </text>
        <text x={0} y={77} fontSize={9.4} fontWeight="600" fill="#334155">
          (Points INWARD to oil)
        </text>

        <text x={0} y={108} fontSize={10} fontWeight="800" fill="#0f766e">
          Hydrophilic Head
        </text>
        <text x={0} y={123} fontSize={9.4} fontWeight="600" fill="#334155">
          Water-loving (—COO⁻Na⁺)
        </text>
        <text x={0} y={137} fontSize={9.4} fontWeight="600" fill="#334155">
          (Points OUTWARD to H₂O)
        </text>

        <text x={0} y={172} fontSize={9.6} fontWeight="800" fill="#0f172a">
          {preset === 'water_micelle'
            ? 'Like dissolves like: oil rinses away suspended in water!'
            : 'Organic solvent dissolves tail directly — no micelle.'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 26: Activities 4.11 & 4.12 — Hard vs Soft Water & Soap vs Detergent
// =====================================================================
export function Sim26HardSoftWater({ preset = 'soft_vs_hard', values = {} }) {
  const shake = clamp01((values.shake ?? 75) / 100);
  const leftFoamH = shake * 56;
  const rightFoamH = preset === 'soft_vs_hard' ? shake * 10 : shake * 58;
  const hasScumRight = preset === 'soft_vs_hard';
  const hasScumLeft = preset === 'soap_vs_detergent';
  const rightIsDetergent = preset === 'soap_vs_detergent';

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'soft_vs_hard'
            ? 'Activity 4.11 (Equal Shaking): Soft Water (Lather) vs Hard Water (Scum)'
            : 'Activity 4.12 (Hard Ca²⁺/Mg²⁺ Water): Soap (Scum) vs Detergent (Lather)'}
        </text>
      </g>

      {/* Equal shake indicator badge */}
      <g transform="translate(260, 62)">
        <rect x={-96} y={-11} width={192} height={22} rx={11} fill="#f0fdfa" stroke="#0f766e" />
        <text x={0} y={4} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
          Equal Shaking: {Math.round(shake * 100)}% in Both Tubes
        </text>
      </g>

      {/* Shared Rack */}
      <rect x={100} y={310} width={310} height={12} rx={3} fill="#475569" />
      <rect x={110} y={248} width={290} height={8} rx={2} fill="#64748b" />

      {/* Left Tube (141 + 29 = 170) */}
      <TestTube
        x={141}
        y={148}
        w={58}
        h={174}
        fillRatio={0.56}
        liquidColor={hasScumLeft ? '#e2e8f0' : '#bae6fd'}
        liquidOpacity={0.82}
        ripple={shake > 0.15}
      >
        {/* Foam lather layer above local meniscus y ~ 84 */}
        {!hasScumLeft && leftFoamH > 4 && (
          <rect x={4} y={84 - leftFoamH} width={50} height={leftFoamH} rx={6} fill="#ffffff" stroke="#cbd5e1" />
        )}
        {hasScumLeft && shake > 0.1 && (
          <>
            <rect x={4} y={76} width={50} height={10} rx={4} fill="#ffffff" stroke="#cbd5e1" />
            {[
              [14, 108], [40, 122], [24, 138], [42, 148], [18, 156],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={4.5} fill="#f8fafc" stroke="#94a3b8" />
            ))}
          </>
        )}
        <BubbleStream x={11} y={84} width={36} height={66} intensity={shake * 0.4} color="#ffffff" strokeColor="#94a3b8" />
      </TestTube>
      <text x={170} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill={hasScumLeft ? '#b45309' : '#0f766e'}>
        {preset === 'soft_vs_hard' ? 'Distilled + Soap (Rich Foam)' : 'Hard + Soap (Curdy Scum)'}
      </text>

      {/* Right Tube (311 + 29 = 340) */}
      <TestTube
        x={311}
        y={148}
        w={58}
        h={174}
        fillRatio={0.56}
        liquidColor={hasScumRight ? '#e2e8f0' : '#bae6fd'}
        liquidOpacity={0.82}
        ripple={shake > 0.15}
      >
        {rightIsDetergent && rightFoamH > 4 && (
          <rect x={4} y={84 - rightFoamH} width={50} height={rightFoamH} rx={6} fill="#ffffff" stroke="#cbd5e1" />
        )}
        {hasScumRight && shake > 0.1 && (
          <>
            <rect x={4} y={76} width={50} height={10} rx={4} fill="#ffffff" stroke="#cbd5e1" />
            {[
              [14, 108], [40, 122], [24, 138], [42, 148], [18, 156],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={4.5} fill="#f8fafc" stroke="#94a3b8" />
            ))}
          </>
        )}
      </TestTube>
      <text x={340} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill={hasScumRight ? '#b45309' : '#0f766e'}>
        {preset === 'soft_vs_hard' ? 'Hard Water + Soap (Scum!)' : 'Hard + Detergent (Rich Foam)'}
      </text>

      {/* ZoomInset explaining Ca2+/Mg2+ reaction */}
      <ZoomInset x={520} y={175} r={66} title="Ca²⁺ / Mg²⁺ Test" targetX={340} targetY={260}>
        <text x={0} y={-22} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
          {preset === 'soft_vs_hard' ? 'Hard Water Ions' : 'Detergent Advantage'}
        </text>
        <text x={0} y={0} textAnchor="middle" fontSize={9.8} fontWeight="700" fill="#b45309">
          {preset === 'soft_vs_hard' ? 'Ca²⁺/Mg²⁺ + Soap' : 'Sulphate/Sulphonate'}
        </text>
        <text x={0} y={18} textAnchor="middle" fontSize={9.8} fontWeight="700" fill="#0f766e">
          {preset === 'soft_vs_hard' ? '→ Insoluble Scum!' : 'No Insoluble Precipitate!'}
        </text>
      </ZoomInset>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 27: Master Organic Diagnostic Lab (Exercises & Reaction Pathways)
// =====================================================================
export function Sim27MasterLab({ preset = 'case_a' }) {
  const stage = 3;

  const cases = {
    case_a: {
      title: 'Case A: Alkene Addition & Oxidation',
      prompt: 'Hydrocarbon X (C₂H₄) decolourises Br₂ water & adds H₂ with Ni catalyst.',
      step1: 'Formula & Bond: C₂H₄ (Ethene, C=C double bond)',
      step2: 'Addition Test: C₂H₄ + H₂ —(Ni)→ C₂H₆ (Ethane)',
      step3: 'Conclusion: Unsaturated alkene undergoes Addition!',
      eq: 'CH₂=CH₂ + H₂ —(Ni)→ CH₃—CH₃',
    },
    case_b: {
      title: 'Case B: Sweet Ester → Ethanol + Ethanoic Acid',
      prompt: 'Compound A (C₂H₆O) + Compound B (C₂H₄O₂) + conc. H₂SO₄ gives fruity Ester C.',
      step1: 'Reactant A: Ethanol (C₂H₅OH) · Acid B: Ethanoic acid',
      step2: 'B + NaHCO₃ → Brisk CO₂↑ (Turns lime water milky)',
      step3: 'Ester C: Ethyl Ethanoate (CH₃COOC₂H₅)',
      eq: 'C₂H₅OH + CH₃COOH ⇌ CH₃COOC₂H₅ + H₂O',
    },
    case_c: {
      title: 'Case C: Clean vs Sooty Flame Fuel Audit',
      prompt: 'Fuel P burns with a clean blue flame; Fuel Q coats copper pots with soot.',
      step1: 'Fuel P: Saturated / clean air mix (Complete combustion)',
      step2: 'Fuel Q: Unsaturated or clogged stove air holes (Soot C)',
      step3: 'Fix: Unblock air holes or hydrogenate C=C oils cleanly!',
      eq: 'CH₄ + 2O₂ → CO₂ + 2H₂O + Heat & Light',
    },
    case_d: {
      title: 'Case D: Hard Water Cleansing Failure',
      prompt: 'Soap forms curdy white scum in borewell water, while shampoo lathers.',
      step1: 'Ions Present: Dissolved Ca²⁺ & Mg²⁺ (Hard Water)',
      step2: 'Soap reaction: Insoluble calcium stearate scum precipitates',
      step3: 'Detergent: Sulphonate salts stay soluble → Rich foam!',
      eq: 'Ca²⁺ + 2 RCOO⁻Na⁺ → (RCOO)₂Ca↓ + 2 Na⁺',
    },
  };

  const c = cases[preset] || cases.case_a;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {c.title}
        </text>
      </g>

      <rect x={48} y={56} width={544} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      <rect x={68} y={70} width={504} height={36} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={320} y={92} textAnchor="middle" fontSize={11} fontWeight="700" fill="#0f172a">
        {c.prompt}
      </text>

      {[
        { idx: 1, label: 'Clue 1: Structure / Species', text: c.step1, y: 120 },
        { idx: 2, label: 'Clue 2: Chemical Test', text: c.step2, y: 170 },
        { idx: 3, label: 'Clue 3: Verified Verdict', text: c.step3, y: 220 },
      ].map((row) => {
        const unlocked = stage >= row.idx;
        return (
          <g key={row.idx} transform={`translate(68, ${row.y})`}>
            <rect
              x={0}
              y={0}
              width={504}
              height={40}
              rx={9}
              fill={unlocked ? '#f0fdfa' : '#f8fafc'}
              stroke={unlocked ? '#0f766e' : '#e2e8f0'}
              strokeWidth={unlocked ? 1.5 : 1}
            />
            <text x={14} y={16} fontSize={10} fontWeight="800" fill={unlocked ? '#0f766e' : '#94a3b8'}>
              {row.label}
            </text>
            <text x={14} y={32} fontSize={11} fontWeight="700" fill={unlocked ? '#0f172a' : '#94a3b8'}>
              {unlocked ? row.text : 'Slide Evidence right to reveal...'}
            </text>
          </g>
        );
      })}

      <g transform="translate(320, 302)">
        <rect x={-235} y={-12} width={470} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
          Key Equation: {c.eq}
        </text>
      </g>
    </LabCanvas>
  );
}
