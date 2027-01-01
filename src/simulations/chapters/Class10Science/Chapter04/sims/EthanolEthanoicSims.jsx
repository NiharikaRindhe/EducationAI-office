import {
  LabCanvas,
  BunsenBurner,
  Beaker,
  TestTube,
  BoilingTube,
  WireGauzeTripod,
  Thermometer,
  BubbleStream,
  GasPlume,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerpColor } from '../../Chapter01/sims/labMath';

// =====================================================================
// SIM 19: Activity 4.6 — Ethanol + Sodium (Virtual Only) & Properties
// =====================================================================
export function Sim19EthanolSodium({ preset = 'sodium', values = {} }) {
  const progress = clamp01((values.progress ?? 65) / 100);
  const popReady = progress > 0.52;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'sodium'
            ? 'Activity 4.6 (Virtual): 2Na + 2CH₃CH₂OH → 2CH₃CH₂ONa + H₂↑'
            : 'Ethanol Properties: Neutral Liquid · Soluble in Water · Fuel & Solvent'}
        </text>
      </g>

      {preset === 'sodium' ? (
        <>
          {/* Rack-grounded test tube (x = 201 => center = 230) */}
          <rect x={175} y={310} width={110} height={12} rx={3} fill="#475569" />
          <rect x={182} y={248} width={96} height={8} rx={2} fill="#64748b" />
          <TestTube
            x={201}
            y={148}
            w={58}
            h={174}
            fillRatio={0.62}
            liquidColor="#e0f2fe"
            liquidOpacity={0.65}
            ripple={progress > 0.15}
          >
            {/* Sodium piece at bottom/surface in local tube coords */}
            <rect
              x={22}
              y={146 - Math.max(0, 1 - progress * 3) * 66}
              width={14}
              height={12}
              rx={3}
              fill="#cbd5e1"
              stroke="#64748b"
            />
            <BubbleStream x={11} y={72} width={36} height={78} intensity={progress * 0.85} color="#ffffff" strokeColor="#0f766e" />
          </TestTube>
          <text x={230} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
            Ethanol + Rice-grain Na Piece
          </text>

          {/* Pop test burning splint near tube mouth center (230, 148) */}
          <g transform="translate(230, 126)">
            <line x1={76} y1={-16} x2={4} y2={18} stroke="#92400e" strokeWidth={4} strokeLinecap="round" />
            <circle cx={2} cy={18} r={popReady ? 14 : 6} fill={popReady ? '#f97316' : '#fbbf24'} opacity={0.85} />
            {popReady && (
              <g transform="translate(0, -10)">
                <rect x={-48} y={-20} width={96} height={24} rx={12} fill="#fef3c7" stroke="#d97706" />
                <text x={0} y={-4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#b45309">
                  POP! H₂ Gas
                </text>
              </g>
            )}
          </g>

          {/* Safety & comparison card */}
          <rect x={365} y={76} width={238} height={212} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
          <text x={484} y={100} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
            Reaction Observations
          </text>
          <rect x={383} y={114} width={202} height={64} rx={8} fill="#f0fdfa" stroke="#0f766e" />
          <text x={484} y={135} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
            Steady H₂ Effervescence
          </text>
          <text x={484} y={154} textAnchor="middle" fontSize={9.8} fontWeight="600" fill="#334155">
            (Slower than Na + water!)
          </text>
          <text x={484} y={170} textAnchor="middle" fontSize={9.8} fontWeight="700" fill="#0f172a">
            Forms Sodium Ethoxide + H₂↑
          </text>

          <rect x={383} y={194} width={202} height={78} rx={8} fill="#fef2f2" stroke="#dc2626" />
          <text x={484} y={216} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#b91c1c">
            Virtual-Only Safety Note
          </text>
          <text x={484} y={236} textAnchor="middle" fontSize={9.5} fontWeight="600" fill="#334155">
            Sodium reacts vigorously & catches fire
          </text>
          <text x={484} y={252} textAnchor="middle" fontSize={9.5} fontWeight="600" fill="#334155">
            with moisture; observe virtually only.
          </text>
        </>
      ) : (
        <>
          <rect x={60} y={62} width={520} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
          {/* Neutral litmus visual */}
          <g transform="translate(150, 175)">
            <Beaker x={-52} y={-58} w={104} h={108} fillRatio={0.6} liquidColor="#bae6fd" liquidOpacity={0.62} />
            <rect x={-10} y={-78} width={16} height={58} rx={2} fill="#8b5cf6" stroke="#6d28d9" />
            <text x={0} y={70} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
              Neutral (pH 7 · Miscible)
            </text>
          </g>
          {/* Uses & Methanol warning */}
          <g transform="translate(310, 92)">
            <rect x={0} y={0} width={244} height={74} rx={9} fill="#f0fdfa" stroke="#0f766e" />
            <text x={14} y={22} fontSize={11} fontWeight="800" fill="#0f766e">Solvent & Fuel Uses</text>
            <text x={14} y={40} fontSize={10} fontWeight="600" fill="#334155">Tincture iodine, cough syrups, tonics,</text>
            <text x={14} y={56} fontSize={10} fontWeight="600" fill="#334155">and clean alcohol fuel additive</text>

            <rect x={0} y={90} width={244} height={74} rx={9} fill="#fef2f2" stroke="#dc2626" />
            <text x={14} y={112} fontSize={11} fontWeight="800" fill="#b91c1c">Toxicity Warning (Methanol)</text>
            <text x={14} y={130} fontSize={10} fontWeight="600" fill="#334155">CH₃OH oxidises to methanal in liver,</text>
            <text x={14} y={146} fontSize={10} fontWeight="700" fill="#991b1b">coagulates protoplasm & affects optic nerve</text>
          </g>
        </>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 20: Dehydration of Ethanol to Ethene (Hot Conc. H2SO4, 443 K)
// =====================================================================
export function Sim20DehydrationEthanol({ values = {} }) {
  const dehydrate = clamp01((values.dehydrate ?? 65) / 100);
  const formed = dehydrate >= 0.55;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          CH₃CH₂OH —(Hot Conc. H₂SO₄, 443 K)→ CH₂=CH₂ + H₂O
        </text>
      </g>

      {/* Clamped boiling tube warmed gently directly above burner */}
      <BoilingTube
        x={182}
        y={192}
        angle={68}
        clamp={true}
        standBenchY={322}
        fillRatio={0.34}
        solidColor="#e0f2fe"
        liquidColor="#fef3c7"
        liquidOpacity={0.75}
        condensation={dehydrate * 0.7}
      >
        <BubbleStream x={-14} y={-68} width={28} height={48} intensity={dehydrate * 0.8} color="#ffffff" strokeColor="#0f766e" />
      </BoilingTube>
      <BunsenBurner x={182} y={322} heat={35 + dehydrate * 45} airHoleOpen={true} />
      <text x={182} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
        Ethanol + Conc. H₂SO₄ (443 K)
      </text>

      {/* Structural H2O removal card on right */}
      <rect x={320} y={64} width={288} height={224} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={464} y={88} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        Dehydration Mechanism (H₂O Removed)
      </text>

      <g transform="translate(464, 158)">
        <line x1={-46} y1={-3} x2={46} y2={-3} stroke="#0f766e" strokeWidth={2.8} />
        <line x1={-46} y1={4} x2={46} y2={4} stroke="#0f766e" strokeWidth={2.8} opacity={formed ? 1 : 0.15} />
        <circle cx={-46} cy={0} r={15} fill="#1e293b" />
        <text x={-46} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#fff">C</text>
        <circle cx={46} cy={0} r={15} fill="#1e293b" />
        <text x={46} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#fff">C</text>

        {/* Detaching -H and -OH */}
        <g transform={`translate(0, ${dehydrate * 36})`} opacity={1 - dehydrate * 0.4}>
          <rect x={-64} y={18} width={128} height={24} rx={12} fill="#fef2f2" stroke="#dc2626" strokeDasharray="3 2" />
          <text x={0} y={34} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#b91c1c">
            —H + —OH → H₂O removed
          </text>
        </g>
      </g>

      <text x={464} y={266} textAnchor="middle" fontSize={10.5} fontWeight="800" fill={formed ? '#0f766e' : '#475569'}>
        {formed ? 'Double Bond Formed: Ethene (CH₂=CH₂)!' : 'Conc. H₂SO₄ acts as a dehydrating agent'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 21: Activity 4.7 — Weak Acid (Ethanoic) vs Strong Acid (HCl) & Glacial
// =====================================================================
export function Sim21EthanoicStrength({ preset = 'strength', values = {} }) {
  const level = clamp01((values.level ?? 70) / 100);
  const tempK = Math.round(300 - level * 15); // drops from 300 K down to 285 K (< 290 K freezes!)
  const frozen = tempK <= 290;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'strength'
            ? 'Activity 4.7: Dilute HCl (Strong Acid) vs Dilute CH₃COOH (Weak Acid)'
            : `Glacial Acetic Acid: Pure CH₃COOH Freezes at 290 K (Current: ${tempK} K)`}
        </text>
      </g>

      {preset === 'strength' ? (
        <>
          {/* Shared Test Tube Rack */}
          <rect x={115} y={310} width={260} height={12} rx={3} fill="#475569" />
          <rect x={125} y={248} width={240} height={8} rx={2} fill="#64748b" />

          {/* Left: HCl (center = 148 + 27 = 175) */}
          <TestTube
            x={148}
            y={152}
            w={54}
            h={170}
            fillRatio={0.62}
            liquidColor={lerpColor('#e0f2fe', '#ef4444', 0.3 + level * 0.6)}
            liquidOpacity={0.82}
          />
          <text x={175} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#b91c1c">
            Dil. HCl (pH ~ 1, Red)
          </text>

          {/* Right: CH3COOH (center = 288 + 27 = 315) */}
          <TestTube
            x={288}
            y={152}
            w={54}
            h={170}
            fillRatio={0.62}
            liquidColor={lerpColor('#e0f2fe', '#f97316', 0.3 + level * 0.55)}
            liquidOpacity={0.82}
          />
          <text x={315} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#c2410c">
            Dil. CH₃COOH (pH ~ 3–4)
          </text>

          {/* Ionisation card */}
          <rect x={402} y={76} width={212} height={212} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
          <text x={508} y={100} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Why Is CH₃COOH Weak?
          </text>
          <rect x={418} y={116} width={180} height={68} rx={8} fill="#fef2f2" stroke="#ef4444" />
          <text x={508} y={138} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#b91c1c">
            HCl: ~100% Ionised
          </text>
          <text x={508} y={156} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
            H⁺  H⁺  H⁺  H⁺  +  Cl⁻
          </text>
          <text x={508} y={172} textAnchor="middle" fontSize={9.5} fontWeight="700" fill="#b91c1c">
            High [H⁺] concentration
          </text>

          <rect x={418} y={196} width={180} height={74} rx={8} fill="#fff7ed" stroke="#ea580c" />
          <text x={508} y={218} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#c2410c">
            CH₃COOH: Partial (~1%)
          </text>
          <text x={508} y={236} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
            Mostly intact CH₃COOH
          </text>
          <text x={508} y={252} textAnchor="middle" fontSize={9.5} fontWeight="700" fill="#c2410c">
            Fewer H⁺ ions → Weak acid!
          </text>
        </>
      ) : (
        <>
          <Beaker x={170} y={178} w={132} h={144} fillRatio={0.72} liquidColor="#bae6fd" liquidOpacity={0.45} label="Ice Cooling Bath" />
          <TestTube
            x={210}
            y={140}
            w={52}
            h={166}
            fillRatio={0.62}
            liquidColor={frozen ? '#f8fafc' : '#e0f2fe'}
            liquidOpacity={frozen ? 0.96 : 0.72}
          />
          {frozen && (
            <text x={236} y={254} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
              CRYSTALS
            </text>
          )}
          <Thermometer x={346} y={118} level={clamp01((tempK - 280) / 25)} tempC={tempK - 273} minC={7} maxC={32} label={`${tempK} K`} />

          <rect x={402} y={96} width={205} height={175} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
          <text x={504} y={124} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
            Glacial Acetic Acid
          </text>
          <text x={504} y={154} textAnchor="middle" fontSize={10.5} fontWeight="700" fill={frozen ? '#0f766e' : '#334155'}>
            {frozen ? 'Frozen into Ice-like Crystals!' : 'Still Clear Liquid (> 290 K)'}
          </text>
          <text x={504} y={182} textAnchor="middle" fontSize={10} fontWeight="600" fill="#475569">
            Pure ethanoic acid melts at 290 K,
          </text>
          <text x={504} y={198} textAnchor="middle" fontSize={10} fontWeight="600" fill="#475569">
            so it freezes easily in winter
          </text>
          <text x={504} y={214} textAnchor="middle" fontSize={10} fontWeight="600" fill="#475569">
            climates ("Glacial").
          </text>
        </>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 22: Activity 4.8 — Esterification & Saponification
// =====================================================================
export function Sim22EsterSaponification({ preset = 'ester', values = {} }) {
  const progress = clamp01((values.progress ?? 65) / 100);
  const done = progress >= 0.55;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'ester'
            ? 'Activity 4.8: CH₃COOH + C₂H₅OH ⇌(H₂SO₄) CH₃COOC₂H₅ (Ester) + H₂O'
            : 'Saponification: CH₃COOC₂H₅ + NaOH → C₂H₅OH + CH₃COONa'}
        </text>
      </g>

      {/* Water bath heating setup properly stacked over WireGauzeTripod + BunsenBurner */}
      <BunsenBurner x={205} y={322} heat={62} airHoleOpen={true} />
      <WireGauzeTripod x={205} y={322} standHeight={78} width={122} heat={65} />
      <Beaker x={148} y={142} w={114} h={102} fillRatio={0.64} liquidColor="#bae6fd" liquidOpacity={0.58} />
      <TestTube
        x={182}
        y={104}
        w={46}
        h={136}
        fillRatio={0.56}
        liquidColor={preset === 'ester' ? '#fef3c7' : '#e0f2fe'}
        liquidOpacity={0.85}
        ripple={progress > 0.15}
      />
      <text x={205} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
        {preset === 'ester' ? 'Warm Water Bath (5 min)' : 'Ester + Aqueous NaOH'}
      </text>

      {preset === 'ester' && done && (
        <GasPlume x={182} y={56} width={46} height={54} intensity={progress * 0.8} color="#f59e0b" opacity={0.45} label="Sweet Fruity Aroma" />
      )}

      {/* Reaction summary card */}
      <rect x={320} y={76} width={286} height={212} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={463} y={100} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        {preset === 'ester' ? 'Sweet-Smelling Ester Formed' : 'Alkaline Hydrolysis (Saponification)'}
      </text>

      <rect x={338} y={118} width={250} height={74} rx={9} fill="#f0fdfa" stroke="#0f766e" />
      <text x={463} y={142} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
        {preset === 'ester'
          ? (done ? 'Ethyl Ethanoate (CH₃COOC₂H₅)' : 'Warming Alcohol + Acid + Conc. H₂SO₄...')
          : (done ? 'C₂H₅OH + Sodium Ethanoate (CH₃COONa)' : 'NaOH cleaves ester linkage...')}
      </text>
      <text x={463} y={164} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
        {preset === 'ester'
          ? 'Poured into water → pleasant fruity fragrance!'
          : 'Basis for making soap from long-chain esters'}
      </text>

      <rect x={338} y={206} width={250} height={62} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={463} y={228} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0f172a">
        Uses of Esters
      </text>
      <text x={463} y={248} textAnchor="middle" fontSize={9.8} fontWeight="600" fill="#475569">
        Perfumes & food flavouring agents
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 23: Activity 4.9 — Reactions of Ethanoic Acid & Mystery Verification
// =====================================================================
export function Sim23EthanoicReactions({ preset = 'carbonate', values = {} }) {
  const progress = clamp01((values.progress ?? 65) / 100);
  const limeCol = lerpColor('#e0f2fe', '#ffffff', progress * 0.92);

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'carbonate'
            ? 'Activity 4.9: 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑'
            : preset === 'base'
              ? 'Neutralisation: CH₃COOH + NaOH → CH₃COONa + H₂O'
              : 'Distinguishing Ethanol vs Ethanoic Acid (Litmus & Na₂CO₃)'}
        </text>
      </g>

      {preset === 'carbonate' && (
        <>
          <rect x={115} y={310} width={275} height={12} rx={3} fill="#475569" />
          <rect x={125} y={248} width={255} height={8} rx={2} fill="#64748b" />

          {/* Tube A: Acid + Na2CO3 (147 + 28 = 175) */}
          <TestTube x={147} y={148} w={56} h={174} fillRatio={0.58} liquidColor="#e0f2fe" liquidOpacity={0.75} ripple={progress > 0.1}>
            <BubbleStream x={9} y={70} width={38} height={86} intensity={progress} color="#ffffff" strokeColor="#0f766e" />
          </TestTube>
          <text x={175} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
            CH₃COOH + Na₂CO₃ (CO₂↑)
          </text>

          {/* Delivery tube */}
          <path d="M175,152 L175,108 Q175,94 189,94 L320,94 Q334,94 334,108 L334,265" fill="none" stroke="#64748b" strokeWidth={4} />

          {/* Tube B: Lime water (306 + 28 = 334) */}
          <TestTube x={306} y={148} w={56} h={174} fillRatio={0.62} liquidColor={limeCol} liquidOpacity={0.9} ripple={progress > 0.2}>
            <BubbleStream x={14} y={76} width={28} height={60} intensity={progress * 0.9} color="#ffffff" strokeColor="#94a3b8" />
          </TestTube>
          <text x={334} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#0f766e">
            Lime Water {progress > 0.35 ? '(Turns Milky!)' : '(Clear)'}
          </text>

          <rect x={425} y={96} width={182} height={176} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
          <text x={516} y={122} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Carbonate Test
          </text>
          <text x={516} y={150} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
            Both Na₂CO₃ & NaHCO₃
          </text>
          <text x={516} y={166} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
            produce brisk CO₂ gas with
          </text>
          <text x={516} y={182} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0f766e">
            ethanoic acid!
          </text>
        </>
      )}

      {preset === 'base' && (
        <>
          <rect x={145} y={310} width={170} height={12} rx={3} fill="#475569" />
          <rect x={152} y={248} width={156} height={8} rx={2} fill="#64748b" />
          <TestTube
            x={199}
            y={148}
            w={62}
            h={174}
            fillRatio={0.65}
            liquidColor={lerpColor('#f472b6', '#f8fafc', progress)}
            liquidOpacity={0.82}
            ripple={progress > 0.1 && progress < 0.9}
          />
          <text x={230} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
            NaOH + Phenolphthalein + CH₃COOH
          </text>

          <rect x={345} y={96} width={254} height={176} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
          <text x={472} y={124} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
            Acid + Base → Salt + Water
          </text>
          <text x={472} y={154} textAnchor="middle" fontSize={10.5} fontWeight="700" fill={progress > 0.6 ? '#0f766e' : '#db2777'}>
            {progress > 0.6 ? 'Pink Fades → Neutralised (CH₃COONa)' : 'Alkaline Pink Colour Present'}
          </text>
          <text x={472} y={186} textAnchor="middle" fontSize={10} fontWeight="600" fill="#475569">
            Carboxylic acids react like mineral
          </text>
          <text x={472} y={204} textAnchor="middle" fontSize={10} fontWeight="600" fill="#475569">
            acids with bases to form salt + H₂O.
          </text>
        </>
      )}

      {preset === 'mystery' && (
        <>
          <rect x={115} y={310} width={395} height={12} rx={3} fill="#475569" />
          <rect x={125} y={248} width={375} height={8} rx={2} fill="#64748b" />

          {/* Sample A: Ethanol (180 + 30 = 210) */}
          <TestTube x={180} y={148} w={60} h={174} fillRatio={0.6} liquidColor="#e0f2fe" liquidOpacity={0.7}>
            <rect x={24} y={28} width={12} height={58} rx={2} fill="#3b82f6" />
          </TestTube>
          <text x={210} y={342} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#1d4ed8">
            Sample A: Ethanol (No Fizz, Litmus Stays Blue)
          </text>

          {/* Sample B: Ethanoic acid (390 + 30 = 420) */}
          <TestTube x={390} y={148} w={60} h={174} fillRatio={0.6} liquidColor="#e0f2fe" liquidOpacity={0.75} ripple={progress > 0.15}>
            <rect x={24} y={28} width={12} height={58} rx={2} fill={progress > 0.35 ? '#dc2626' : '#3b82f6'} />
            <BubbleStream x={12} y={76} width={36} height={72} intensity={progress * 0.9} color="#ffffff" strokeColor="#0f766e" />
          </TestTube>
          <text x={420} y={342} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#b91c1c">
            Sample B: Ethanoic Acid (CO₂ Fizz + Red Litmus!)
          </text>
        </>
      )}
    </LabCanvas>
  );
}
