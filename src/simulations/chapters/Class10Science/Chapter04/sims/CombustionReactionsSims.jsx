import {
  LabCanvas,
  BunsenBurner,
  Beaker,
  TestTube,
  WatchGlass,
  WireGauzeTripod,
  BubbleStream,
  GasPlume,
  HeatWave,
  ZoomInset,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerpColor } from '../../Chapter01/sims/labMath';

// =====================================================================
// SIM 13: Combustion of Carbon Compounds + Limewater CO2 Verification
// =====================================================================
export function Sim13CombustionLab({ preset = 'methane', values = {} }) {
  const burn = clamp01((values.burn ?? 65) / 100);
  const formulas = {
    carbon: { title: 'Coal / Carbon', eq: 'C + O₂ → CO₂ + Heat & Light', color: '#1e293b', flame: '#f97316' },
    methane: { title: 'Methane (LPG/CNG)', eq: 'CH₄ + 2O₂ → CO₂ + 2H₂O + Heat & Light', color: '#94a3b8', flame: '#3b82f6' },
    ethanol: { title: 'Ethanol (Spirit)', eq: 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O + Heat & Light', color: '#e0f2fe', flame: '#38bdf8' },
  };
  const info = formulas[preset] || formulas.methane;
  const limeWaterColor = lerpColor('#e0f2fe', '#f8fafc', burn * 0.92);

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {info.title}: {info.eq}
        </text>
      </g>

      {/* Burner + WireGauzeTripod + Dish properly elevated (never colliding!) */}
      <BunsenBurner x={175} y={322} heat={35 + burn * 50} airHoleOpen={true} />
      <WireGauzeTripod x={175} y={322} standHeight={82} width={114} heat={burn * 80} />
      <WatchGlass
        x={175}
        y={230}
        w={96}
        h={20}
        fillColor={info.color}
        fillOpacity={0.9}
        particles={preset === 'carbon' ? 10 : 0}
        particleColor="#0f172a"
      />
      <text x={175} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
        Burning {info.title}
      </text>

      {/* Radiant Heat & Light glow */}
      {burn > 0.12 && (
        <g transform="translate(175, 222)">
          <circle cx={0} cy={-18} r={24 + burn * 20} fill={info.flame} fillOpacity={0.18 + burn * 0.16} />
          <path
            d={`M0,${-10 - burn * 28} Q12,${-12} 0,0 Q-12,${-12} 0,${-10 - burn * 28} Z`}
            fill={info.flame}
            opacity={0.85}
          />
          <HeatWave x={-32} y={-55} width={64} height={36} intensity={burn} color="#f97316" />
        </g>
      )}

      {/* Inverted collector funnel & delivery tube to lime water tube */}
      <path d="M138,162 L166,120 L184,120 L212,162 Z" fill="#f8fafc" fillOpacity={0.45} stroke="#64748b" strokeWidth={1.6} />
      <path
        d="M175,120 L175,90 Q175,78 188,78 L420,78 Q432,78 432,90 L432,265"
        fill="none"
        stroke="#64748b"
        strokeWidth={4}
        strokeLinecap="round"
      />
      {burn > 0.2 && (
        <text x={305} y={70} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
          CO₂ + Heat Energy →
        </text>
      )}

      {/* Test tube stand + Lime Water Test Tube (x is left edge, so center = 405 + 27 = 432) */}
      <rect x={392} y={310} width={80} height={12} rx={3} fill="#475569" />
      <rect x={398} y={248} width={68} height={8} rx={2} fill="#64748b" />
      <TestTube
        x={405}
        y={152}
        w={54}
        h={168}
        fillRatio={0.62}
        liquidColor={limeWaterColor}
        liquidOpacity={0.82 + burn * 0.15}
        ripple={burn > 0.25}
      >
        <BubbleStream x={13} y={62} width={28} height={62} intensity={burn} color="#ffffff" strokeColor="#94a3b8" />
        {burn > 0.4 && (
          <circle cx={27} cy={148} r={8} fill="#ffffff" opacity={burn * 0.7} />
        )}
      </TestTube>
      <text x={432} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
        Lime Water {burn > 0.35 ? '(Turns Milky — CaCO₃)' : '(Clear Ca(OH)₂)'}
      </text>

      {/* Energy / H2O condensate tag */}
      {preset !== 'carbon' && burn > 0.25 && (
        <g transform="translate(545, 195)">
          <rect x={-52} y={-24} width={104} height={48} rx={10} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.2} />
          <text x={0} y={-4} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
            H₂O Vapour
          </text>
          <text x={0} y={13} textAnchor="middle" fontSize={9.5} fontWeight="700" fill="#334155">
            + Heat & Light
          </text>
        </g>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 14: Activity 4.3 — Saturated vs Unsaturated Flame & Soot Deposit
// =====================================================================
export function Sim14FlameSootLab({ preset = 'camphor', values = {} }) {
  const exposure = clamp01((values.exposure ?? 70) / 100);
  const profiles = {
    alcohol: { name: 'Ethanol / Spirit (Saturated)', flameOuter: '#38bdf8', flameInner: '#1d4ed8', soot: 0, smoke: 0.05 },
    camphor: { name: 'Camphor (Unsaturated)', flameOuter: '#facc15', flameInner: '#f97316', soot: 0.58, smoke: 0.48 },
    naphthalene: { name: 'Naphthalene (Aromatic Unsaturated)', flameOuter: '#f59e0b', flameInner: '#ea580c', soot: 0.96, smoke: 0.85 },
  };
  const p = profiles[preset] || profiles.camphor;
  const sootAlpha = exposure * p.soot;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-210} y={-14} width={420} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 4.3: {p.name}
        </text>
      </g>

      {/* Dish held over tripod + burner assembly properly spaced */}
      <BunsenBurner x={250} y={322} heat={60} airHoleOpen={true} />
      <WireGauzeTripod x={250} y={322} standHeight={82} width={116} heat={60} />
      <WatchGlass x={250} y={230} w={92} h={18} fillColor="#e2e8f0" fillOpacity={0.95} particles={8} particleColor="#f8fafc" />
      <text x={250} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
        Burning Sample ({preset})
      </text>

      {/* Flame from burning compound */}
      <g transform="translate(250, 224)">
        <path d="M0,-58 Q18,-22 0,0 Q-18,-22 0,-58 Z" fill={p.flameOuter} opacity={0.9} />
        <path d="M0,-36 Q9,-14 0,0 Q-9,-14 0,-36 Z" fill={p.flameInner} opacity={0.88} />
      </g>

      {/* Smoke plume centered on x=250 for unsaturated */}
      {p.smoke > 0.1 && (
        <GasPlume x={226} y={138} width={48} height={68} intensity={p.smoke * exposure} color="#334155" opacity={0.65} kind="smoke" />
      )}

      {/* Metal plate held in tongs above flame */}
      <g transform="translate(250, 126)">
        {/* Clamp arm from left stand */}
        <line x1={-155} y1={-4} x2={-58} y2={-4} stroke="#475569" strokeWidth={5} strokeLinecap="round" />
        <rect x={-165} y={-10} width={14} height={206} rx={3} fill="#334155" />
        <rect x={-188} y={188} width={60} height={8} rx={2} fill="#1e293b" />
        {/* Metal plate */}
        <rect x={-62} y={-10} width={124} height={10} rx={3} fill="#cbd5e1" stroke="#64748b" strokeWidth={1.2} />
        {/* Carbon soot deposit underneath */}
        {sootAlpha > 0.04 && (
          <ellipse cx={0} cy={1} rx={44} ry={5.5} fill="#0f172a" opacity={sootAlpha} />
        )}
        <text x={72} y={-2} fontSize={10} fontWeight="800" fill="#334155">
          Metal Plate
        </text>
      </g>

      {/* Outcome zoom card */}
      <ZoomInset x={495} y={165} r={62} title="Plate Underside" targetX={250} targetY={128}>
        <circle cx={0} cy={0} r={44} fill="#e2e8f0" stroke="#94a3b8" />
        {sootAlpha > 0.05 ? (
          <ellipse cx={0} cy={0} rx={28} ry={22} fill="#0f172a" opacity={sootAlpha} />
        ) : (
          <text x={0} y={4} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
            Clean · No Soot
          </text>
        )}
      </ZoomInset>
      <text x={495} y={248} textAnchor="middle" fontSize={10.5} fontWeight="800" fill={sootAlpha > 0.25 ? '#b91c1c' : '#0f766e'}>
        {sootAlpha > 0.55
          ? 'Heavy Black Soot Deposit'
          : sootAlpha > 0.15
            ? 'Moderate Soot on Plate'
            : 'Clean Blue Flame (No Soot)'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 15: Activity 4.4 — Bunsen Air Hole & Clean vs Smoky Flames
// =====================================================================
export function Sim15BunsenAirSupply({ preset = 'burner', values = {} }) {
  const air = clamp01((values.air ?? 80) / 100);
  const sufficient = air >= 0.5;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-210} y={-14} width={420} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'burner'
            ? `Activity 4.4: Air Hole ${sufficient ? 'OPEN (Blue Complete Flame)' : 'CLOSED (Yellow Sooty Flame)'}`
            : 'Pollutants: Soot (Blocked Stoves) & Oxides of S and N (Coal/Petroleum)'}
        </text>
      </g>

      {/* Burner + Optional blackened cooking vessel over tripod */}
      <BunsenBurner x={210} y={322} heat={85} airHoleOpen={sufficient} showAirHole={true} />
      <text x={210} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
        Bunsen Burner (O₂ Supply: {Math.round(air * 100)}%)
      </text>

      {!sufficient && (
        <GasPlume x={188} y={preset === 'pollutants' ? 114 : 138} width={44} height={60} intensity={0.75 * (1 - air * 1.4)} color="#334155" opacity={0.55} kind="smoke" />
      )}

      {preset === 'pollutants' && (
        <>
          <WireGauzeTripod x={210} y={322} standHeight={82} width={116} heat={75} />
          {/* Cooking vessel resting flush on wire gauze (bottom = 220 + 18 = 238) */}
          <g transform="translate(210, 220)">
            <rect x={-44} y={-24} width={88} height={42} rx={8} fill="#cbd5e1" stroke="#475569" strokeWidth={1.6} />
            {!sufficient && (
              <rect x={-42} y={10} width={84} height={10} rx={4} fill="#0f172a" opacity={0.88} />
            )}
            <text x={0} y={-2} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f172a">
              {sufficient ? 'Clean Bottom' : 'Blackened Pot!'}
            </text>
          </g>
        </>
      )}

      {/* Right panel explaining oxygen ratio & pollutants */}
      <rect x={355} y={66} width={250} height={224} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={480} y={88} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        {preset === 'burner' ? 'Air Hole & Combustion Efficiency' : 'Fossil Fuel Impurities (S, N)'}
      </text>

      {preset === 'burner' ? (
        <g transform="translate(375, 112)">
          <rect x={0} y={0} width={210} height={58} rx={8} fill={sufficient ? '#f0fdfa' : '#fefce8'} stroke={sufficient ? '#0f766e' : '#eab308'} />
          <text x={12} y={20} fontSize={11} fontWeight="800" fill={sufficient ? '#0f766e' : '#a16207'}>
            {sufficient ? 'Sufficient Oxygen (Complete)' : 'Limited Oxygen (Incomplete)'}
          </text>
          <text x={12} y={38} fontSize={10} fontWeight="600" fill="#334155">
            {sufficient ? 'Clean blue flame · High heat · No soot' : 'Yellow luminous flame · Wastes fuel'}
          </text>
          <text x={12} y={86} fontSize={10.5} fontWeight="700" fill="#475569">
            Kitchen gas stoves have tiny holes
          </text>
          <text x={12} y={102} fontSize={10.5} fontWeight="700" fill="#475569">
            so air mixes properly for blue flame.
          </text>
          <text x={12} y={128} fontSize={10} fontWeight="700" fill="#0f766e">
            Blackened vessel = blocked air holes!
          </text>
        </g>
      ) : (
        <g transform="translate(375, 112)">
          <rect x={0} y={0} width={210} height={68} rx={8} fill="#fef2f2" stroke="#dc2626" />
          <text x={12} y={20} fontSize={11} fontWeight="800" fill="#b91c1c">
            Coal & Petroleum Impurities
          </text>
          <text x={12} y={38} fontSize={10} fontWeight="600" fill="#334155">
            Contain Nitrogen (N) and Sulphur (S)
          </text>
          <text x={12} y={54} fontSize={10} fontWeight="700" fill="#991b1b">
            Release SO₂ & NO₂ → Acid Rain!
          </text>
          <text x={12} y={96} fontSize={10.5} fontWeight="700" fill="#334155">
            Even saturated fuels need clean
          </text>
          <text x={12} y={114} fontSize={10.5} fontWeight="700" fill="#334155">
            air supply to prevent CO & soot.
          </text>
        </g>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 16: Activity 4.5 — Controlled Oxidation of Ethanol (Alkaline KMnO4)
// =====================================================================
export function Sim16EthanolOxidation({ values = {} }) {
  const kmnO4 = clamp01((values.kmnO4 ?? 45) / 100);
  // Purple KMnO4 drops are decolorized until ethanol is consumed (~55%); excess stays pink/purple
  const excess = clamp01((kmnO4 - 0.5) / 0.5);
  const liquidCol = lerpColor('#f8fafc', '#c026d3', excess * 0.72);

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 4.5: CH₃CH₂OH + 2[O] (Alkaline KMnO₄ + Δ) → CH₃COOH + H₂O
        </text>
      </g>

      {/* Water bath beaker on tripod over burner, holding centered ethanol test tube (203 + 22 = 225) */}
      <BunsenBurner x={225} y={322} heat={55} airHoleOpen={true} />
      <WireGauzeTripod x={225} y={322} standHeight={76} width={120} heat={60} />
      <Beaker x={170} y={146} w={110} h={100} fillRatio={0.62} liquidColor="#bae6fd" liquidOpacity={0.55} />
      <TestTube
        x={203}
        y={104}
        w={44}
        h={136}
        fillRatio={0.54}
        liquidColor={liquidCol}
        liquidOpacity={0.85}
        ripple={kmnO4 > 0.08}
      />

      {/* Dropper above test tube */}
      <g transform="translate(225, 62)">
        <rect x={-4} y={0} width={8} height={24} rx={2} fill="#cbd5e1" stroke="#64748b" />
        <path d="M-7,-12 Q0,-22 7,-12 L5,0 L-5,0 Z" fill="#9333ea" />
        {kmnO4 > 0.05 && (
          <circle cx={0} cy={32 + (kmnO4 * 12) % 10} r={4} fill="#a855f7" />
        )}
      </g>
      <text x={225} y={342} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#334155">
        Warm Ethanol + Dropwise Alkaline KMnO₄
      </text>

      {/* Observation & [O] guardrail card */}
      <rect x={345} y={76} width={262} height={212} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={476} y={100} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        Observation & Oxidising Agent
      </text>
      <rect x={365} y={114} width={222} height={64} rx={9} fill={excess > 0.05 ? '#fae8ff' : '#f0fdfa'} stroke={excess > 0.05 ? '#a21caf' : '#0f766e'} />
      <text x={476} y={136} textAnchor="middle" fontSize={11} fontWeight="800" fill={excess > 0.05 ? '#86198f' : '#0f766e'}>
        {excess > 0.05
          ? 'All Ethanol Oxidised → Pink/Purple Persists!'
          : 'Purple KMnO₄ Decolourises Immediately'}
      </text>
      <text x={476} y={156} textAnchor="middle" fontSize={10} fontWeight="600" fill="#334155">
        {excess > 0.05
          ? 'No ethanol left to reduce extra KMnO₄'
          : 'KMnO₄ supplies [O] to form Ethanoic acid'}
      </text>

      <rect x={365} y={192} width={222} height={80} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={476} y={214} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
        What does [O] mean?
      </text>
      <text x={476} y={233} textAnchor="middle" fontSize={9.8} fontWeight="600" fill="#475569">
        Shorthand for oxygen from an oxidising
      </text>
      <text x={476} y={248} textAnchor="middle" fontSize={9.8} fontWeight="600" fill="#475569">
        agent (alkaline KMnO₄ or acidified K₂Cr₂O₇),
      </text>
      <text x={476} y={263} textAnchor="middle" fontSize={9.8} fontWeight="700" fill="#0f766e">
        not a free oxygen atom!
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 17: Addition Reaction / Hydrogenation (Ni/Pd Catalyst)
// =====================================================================
export function Sim17AdditionHydrogenation({ preset = 'ethene', values = {} }) {
  const progress = clamp01((values.progress ?? 60) / 100);
  const done = progress >= 0.65;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'ethene'
            ? 'Addition Reaction: CH₂=CH₂ + H₂ —(Ni/Pd)→ CH₃—CH₃'
            : 'Industrial Hydrogenation: Vegetable Oil (C=C) + H₂ —(Ni)→ Saturated Fat'}
        </text>
      </g>

      <rect x={60} y={56} width={520} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* Nickel / Palladium catalyst surface */}
      <rect x={165} y={232} width={310} height={24} rx={6} fill="#94a3b8" stroke="#475569" strokeWidth={1.4} />
      <text x={320} y={248} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#ffffff">
        Nickel / Palladium (Ni / Pd) Catalyst Surface
      </text>

      {/* Reacting C=C -> C-C center */}
      <g transform="translate(320, 146)">
        {/* C=C second pi-bond fades as progress approaches 1 */}
        <line x1={-52} y1={-4} x2={52} y2={-4} stroke="#0f766e" strokeWidth={3} />
        <line x1={-52} y1={4} x2={52} y2={4} stroke="#0f766e" strokeWidth={3} opacity={1 - progress * 0.95} />

        {/* Existing substituents */}
        <line x1={-52} y1={0} x2={-95} y2={-32} stroke="#475569" strokeWidth={2.2} />
        <line x1={-52} y1={0} x2={-95} y2={32} stroke="#475569" strokeWidth={2.2} />
        <line x1={52} y1={0} x2={95} y2={-32} stroke="#475569" strokeWidth={2.2} />
        <line x1={52} y1={0} x2={95} y2={32} stroke="#475569" strokeWidth={2.2} />

        {preset === 'oil' ? (
          <>
            <rect x={-148} y={-44} width={56} height={24} rx={6} fill="#fef3c7" stroke="#d97706" />
            <text x={-120} y={-28} textAnchor="middle" fontSize={10} fontWeight="800" fill="#92400e">R₁ chain</text>
            <rect x={92} y={-44} width={56} height={24} rx={6} fill="#fef3c7" stroke="#d97706" />
            <text x={120} y={-28} textAnchor="middle" fontSize={10} fontWeight="800" fill="#92400e">R₂ chain</text>
          </>
        ) : (
          <>
            <circle cx={-98} cy={-34} r={11} fill="#f8fafc" stroke="#64748b" />
            <text x={-98} y={-30} textAnchor="middle" fontSize={10} fontWeight="800">H</text>
            <circle cx={98} cy={-34} r={11} fill="#f8fafc" stroke="#64748b" />
            <text x={98} y={-30} textAnchor="middle" fontSize={10} fontWeight="800">H</text>
          </>
        )}
        <circle cx={-98} cy={34} r={11} fill="#f8fafc" stroke="#64748b" />
        <text x={-98} y={38} textAnchor="middle" fontSize={10} fontWeight="800">H</text>
        <circle cx={98} cy={34} r={11} fill="#f8fafc" stroke="#64748b" />
        <text x={98} y={38} textAnchor="middle" fontSize={10} fontWeight="800">H</text>

        {/* Two incoming Hydrogen atoms descending to bond to C1 & C2 */}
        <g transform={`translate(0, ${62 * (1 - progress)})`}>
          {progress > 0.35 && (
            <>
              <line x1={-52} y1={0} x2={-52} y2={48} stroke="#0f766e" strokeWidth={2.4} opacity={progress} />
              <line x1={52} y1={0} x2={52} y2={48} stroke="#0f766e" strokeWidth={2.4} opacity={progress} />
            </>
          )}
          <circle cx={-52} cy={52} r={12} fill="#ccfbf1" stroke="#0f766e" strokeWidth={1.6} />
          <text x={-52} y={56} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">H</text>
          <circle cx={52} cy={52} r={12} fill="#ccfbf1" stroke="#0f766e" strokeWidth={1.6} />
          <text x={52} y={56} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">H</text>
          {progress < 0.3 && (
            <line x1={-40} y1={52} x2={40} y2={52} stroke="#0f766e" strokeWidth={2} strokeDasharray="3 2" />
          )}
        </g>

        {/* Carbon atoms */}
        <circle cx={-52} cy={0} r={16} fill="#1e293b" />
        <text x={-52} y={4} textAnchor="middle" fontSize={12} fontWeight="800" fill="#fff">C</text>
        <circle cx={52} cy={0} r={16} fill="#1e293b" />
        <text x={52} y={4} textAnchor="middle" fontSize={12} fontWeight="800" fill="#fff">C</text>
      </g>

      <g transform="translate(320, 302)">
        <rect x={-235} y={-12} width={470} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
          {done
            ? (preset === 'ethene'
              ? 'Converted to Saturated Ethane (C—C)! Only unsaturated chains add H₂'
              : 'Converted to Saturated Fat (Solid); unsaturated vegetable oils are healthier!')
            : 'Catalyst weakens H—H & π bond so H₂ adds across the C=C double bond'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 18: Substitution Reaction of Alkanes (CH4 + Cl2 in Sunlight)
// =====================================================================
export function Sim18SubstitutionChlorine({ values = {} }) {
  const sunlight = clamp01((values.sunlight ?? 65) / 100);
  const reacted = sunlight >= 0.45;

  return (
    <LabCanvas>
      <g transform="translate(320, 26)">
        <rect x={-215} y={-14} width={430} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Substitution Reaction: CH₄ + Cl₂ —(Sunlight)→ CH₃Cl + HCl
        </text>
      </g>

      <rect x={60} y={56} width={520} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* Sunlight rays banner */}
      <g opacity={0.25 + sunlight * 0.75}>
        <circle cx={110} cy={92} r={18} fill="#fde047" stroke="#eab308" strokeWidth={1.6} />
        <text x={144} y={96} fontSize={11} fontWeight="800" fill="#a16207">
          UV Sunlight (hν) {reacted ? '— Active!' : '— Too Weak'}
        </text>
        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1={115 + i * 28}
            y1={112}
            x2={165 + i * 28}
            y2={146}
            stroke="#eab308"
            strokeWidth={2}
            strokeDasharray="4 3"
          />
        ))}
      </g>

      {/* Methane carbon center */}
      <g transform="translate(230, 195)">
        <line x1={0} y1={0} x2={0} y2={-48} stroke="#475569" strokeWidth={2.2} />
        <line x1={0} y1={0} x2={0} y2={48} stroke="#475569" strokeWidth={2.2} />
        <line x1={0} y1={0} x2={-48} y2={0} stroke="#475569" strokeWidth={2.2} />
        <line x1={0} y1={0} x2={58} y2={0} stroke={reacted ? '#16a34a' : '#475569'} strokeWidth={2.4} />

        {[
          [0, -48], [0, 48], [-48, 0],
        ].map(([hx, hy], i) => (
          <g key={i}>
            <circle cx={hx} cy={hy} r={11} fill="#f8fafc" stroke="#64748b" />
            <text x={hx} y={hy + 4} textAnchor="middle" fontSize={10} fontWeight="800">H</text>
          </g>
        ))}

        {/* Swapping H vs Cl */}
        {!reacted ? (
          <g>
            <circle cx={58} cy={0} r={11} fill="#ccfbf1" stroke="#0f766e" strokeWidth={1.5} />
            <text x={58} y={4} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">H</text>
          </g>
        ) : (
          <g>
            <circle cx={62} cy={0} r={14} fill="#16a34a" stroke="#15803d" strokeWidth={1.5} />
            <text x={62} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#fff">Cl</text>
          </g>
        )}

        <circle cx={0} cy={0} r={16} fill="#1e293b" />
        <text x={0} y={4} textAnchor="middle" fontSize={12} fontWeight="800" fill="#fff">C</text>
      </g>

      {/* Cl2 -> HCl partner on right */}
      <g transform="translate(445, 195)">
        {!reacted ? (
          <g>
            <line x1={-28} y1={0} x2={28} y2={0} stroke="#16a34a" strokeWidth={2.4} />
            <circle cx={-28} cy={0} r={14} fill="#16a34a" stroke="#15803d" />
            <text x={-28} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#fff">Cl</text>
            <circle cx={28} cy={0} r={14} fill="#16a34a" stroke="#15803d" />
            <text x={28} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#fff">Cl</text>
            <text x={0} y={32} textAnchor="middle" fontSize={11} fontWeight="800" fill="#15803d">Cl₂</text>
          </g>
        ) : (
          <g>
            <line x1={-24} y1={0} x2={24} y2={0} stroke="#0f766e" strokeWidth={2.4} />
            <circle cx={-24} cy={0} r={11} fill="#ccfbf1" stroke="#0f766e" strokeWidth={1.5} />
            <text x={-24} y={4} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">H</text>
            <circle cx={24} cy={0} r={14} fill="#16a34a" stroke="#15803d" />
            <text x={24} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#fff">Cl</text>
            <text x={0} y={32} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">HCl (By-product)</text>
          </g>
        )}
      </g>

      <g transform="translate(320, 302)">
        <rect x={-235} y={-12} width={470} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
          {reacted
            ? 'One H atom is swapped/substituted by Cl → CH₃Cl + HCl (Saturated hydrocarbons substitute!)'
            : 'Increase Sunlight to trigger chlorine substitution of CH₄'}
        </text>
      </g>
    </LabCanvas>
  );
}
