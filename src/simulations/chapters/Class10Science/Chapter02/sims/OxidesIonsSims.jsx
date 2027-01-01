import {
  Beaker,
  BubbleStream,
  IonBadge,
  LabCanvas,
  ParticleCluster,
  Thermometer,
  ZoomInset,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp, lerpColor, SEED_POINTS } from '../../Chapter01/sims/labMath';

// CH02-SIM-07: Metallic Oxide & Acid Lab (Activity 2.7)
export function Sim07CuOAcid({ values }) {
  const k = clamp01((values.acid ?? 40) / 100);
  const solCol = lerpColor('#e0f2fe', '#06b6d4', k);

  return (
    <LabCanvas>
      <Beaker
        x={152}
        y={142}
        w={152}
        h={178}
        fillRatio={0.56}
        liquidColor={solCol}
        liquidOpacity={0.76}
        ripple={k > 0.05 && k < 0.95}
        tickLabels
        label={k > 0.45 ? 'Blue-Green CuCl₂(aq)' : 'CuO(s) + dil. HCl'}
      >
        {/* Glass stirring rod */}
        <line x1="94" y1="-26" x2="64" y2="156" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        {k < 0.92 && (
          <ParticleCluster
            x={26}
            y={144}
            width={100}
            height={22}
            count={Math.max(1, Math.round((1 - k * 0.9) * 12))}
            color="#1e293b"
            strokeColor="#0f172a"
            radius={4 * (1 - k * 0.4)}
            motion={k > 0.1 ? 'oscillate' : 'none'}
          />
        )}
      </Beaker>

      <ZoomInset
        x={474}
        y={160}
        r={82}
        title={k > 0.4 ? 'CuCl₂(aq) Ions' : 'CuO(s) Oxide'}
        borderColor="#0891b2"
        targetX={245}
        targetY={252}
      >
        {k > 0.4 ? (
          <g>
            <IonBadge x={-26} y={-10} symbol="Cu" charge="2+" r={15} color="#0891b2" bgColor="#cffafe" textColor="#164e63" />
            <IonBadge x={24} y={-20} symbol="Cl" charge="⁻" r={12} color="#10b981" bgColor="#d1fae5" textColor="#065f46" />
            <IonBadge x={26} y={22} symbol="Cl" charge="⁻" r={12} color="#10b981" bgColor="#d1fae5" textColor="#065f46" delay={-0.6} />
          </g>
        ) : (
          <text x="0" y="4" textAnchor="middle" className="fill-slate-600 font-mono text-[11px] font-bold">
            CuO(s) Black Solid
          </text>
        )}
      </ZoomInset>
    </LabCanvas>
  );
}

// CH02-SIM-08: Electrical Conductivity of Solutions (Activity 2.8)
export function Sim08Conductivity({ preset, values }) {
  const v = clamp01((values.voltage ?? 75) / 100);
  const conducts = preset === 'hcl' || preset === 'h2so4' || preset === 'naoh';
  const switchClosed = v > 0.04;
  const bright = conducts && switchClosed ? v : 0;

  return (
    <LabCanvas>
      <Beaker x={118} y={142} w={156} h={178} fillRatio={0.68} liquidColor="#e0f2fe" label={conducts ? `${preset.toUpperCase()}(aq)` : `${preset}(aq)`}>
        <rect x="44" y="138" width="68" height="16" rx="4" fill="#475569" />
        <rect x="54" y="72" width="8" height="72" rx="2" fill="#64748b" />
        <rect x="94" y="72" width="8" height="72" rx="2" fill="#64748b" />
        {conducts ? (
          <g>
            <IonBadge x={36} y={92} symbol="+" r={10} color="#ef4444" bgColor="#fee2e2" textColor="#991b1b" />
            <IonBadge x={116} y={106} symbol="−" r={10} color="#0284c7" bgColor="#e0f2fe" textColor="#0c4a6e" delay={-0.6} />
          </g>
        ) : (
          <text x="78" y="96" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
            No Mobile Ions
          </text>
        )}
      </Beaker>

      {/* Top wire: Left nail -> 6V Battery -> Switch -> Bulb bottom contact (non-crossing path) */}
      <path d="M 176 214 L 176 74 L 248 74" fill="none" stroke="#334155" strokeWidth="3" />
      <g transform="translate(248, 74)">
        <line x1="0" y1="-12" x2="0" y2="12" stroke="#0f766e" strokeWidth="3.5" />
        <line x1="10" y1="-6" x2="10" y2="6" stroke="#334155" strokeWidth="2.5" />
        <line x1="20" y1="-12" x2="20" y2="12" stroke="#0f766e" strokeWidth="3.5" />
        <line x1="30" y1="-6" x2="30" y2="6" stroke="#334155" strokeWidth="2.5" />
        <text x="15" y="-17" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] font-bold">
          6V Battery
        </text>
      </g>
      <path d="M 278 74 L 336 74" fill="none" stroke="#334155" strokeWidth="3" />
      {/* Switch */}
      <circle cx="336" cy="74" r="3.5" fill="#334155" />
      <circle cx="372" cy="74" r="3.5" fill="#334155" />
      <line
        x1="336"
        y1="74"
        x2="372"
        y2={switchClosed ? 74 : 58}
        stroke={switchClosed ? '#0f766e' : '#dc2626'}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <text x="354" y="92" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold">
        {switchClosed ? 'Switch On' : 'Open'}
      </text>
      <path d="M 372 74 L 522 74 L 522 184 L 474 184" fill="none" stroke="#334155" strokeWidth="3" />

      {/* Inner wire: Right nail -> Bulb socket side terminal */}
      <path d="M 216 214 L 216 112 L 430 112 L 430 168 L 462 168" fill="none" stroke="#dc2626" strokeWidth="3" />

      {/* Bulb mounted above its metal screw terminals */}
      <g transform="translate(474, 134)">
        <circle cx="0" cy="0" r={28} fill={bright > 0.1 ? '#fef08a' : '#e2e8f0'} stroke="#64748b" strokeWidth="2.4" opacity={0.45 + bright * 0.55} />
        <rect x="-12" y="26" width="24" height="16" rx="3" fill="#64748b" stroke="#334155" strokeWidth="1.2" />
        <circle cx="0" cy="46" r="4.5" fill="#334155" />
        <text x="0" y="74" textAnchor="middle" className={`text-[12px] font-bold ${bright > 0.1 ? 'fill-amber-700' : 'fill-slate-500'}`}>
          {bright > 0.1 ? 'Bulb Glows (Mobile Ions)' : !switchClosed ? 'Switch Open' : 'Bulb Off (No Ions)'}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH02-SIM-09: Dry vs Moist Litmus Experiment (Activity 2.9)
export function Sim09DryMoistLitmus({ preset, values }) {
  const exp = clamp01((values.exposure ?? 65) / 100);
  const isMoist = preset === 'moist';
  const stripCol = isMoist ? lerpColor('#2563eb', '#ef4444', exp) : '#2563eb';
  const gasCount = exp > 0.04 ? Math.ceil(2 + exp * 6) : 0;

  return (
    <LabCanvas>
      <Beaker x={144} y={114} w={156} h={206} fillRatio={0.08} liquidColor="#e2e8f0" meniscus={false} label="Sealed HCl(g) Chamber">
        {/* Sealed rubber stopper at mouth */}
        <path d="M 16 -8 L 140 -8 L 134 14 L 22 14 Z" fill="url(#cork-grad)" stroke="#451a03" strokeWidth="1.5" />
        <rect x="64" y="14" width="28" height="122" rx="4" fill={stripCol} stroke="#1e293b" strokeWidth="1.5" />
        {SEED_POINTS.slice(0, gasCount).map(([px, py], i) => (
          <circle key={i} cx={22 + px * 112} cy={38 + py * 124} r="4.5" fill="#22c55e" fillOpacity="0.65" className="ch01-float-slow" />
        ))}
      </Beaker>

      <ZoomInset x={468} y={160} r={82} title={isMoist ? 'Moist Litmus' : 'Dry Litmus'} borderColor={isMoist ? '#ef4444' : '#2563eb'} targetX={222} targetY={198}>
        {isMoist ? (
          <g>
            <IonBadge x={-26} y={-6} symbol="H₃O" charge="+" r={15} color="#dc2626" bgColor="#fee2e2" textColor="#991b1b" />
            <IonBadge x={28} y={10} symbol="Cl" charge="⁻" r={13} color="#10b981" bgColor="#d1fae5" textColor="#065f46" />
          </g>
        ) : (
          <g>
            <line x1="-22" y1="-8" x2="20" y2="-8" stroke="#64748b" strokeWidth="3" />
            <IonBadge x={-24} y={-8} symbol="H" r={11} color="#64748b" bgColor="#f8fafc" textColor="#334155" />
            <IonBadge x={20} y={-8} symbol="Cl" r={14} color="#16a34a" bgColor="#dcfce7" textColor="#14532d" />
            <text x="0" y="34" textAnchor="middle" className="fill-blue-700 font-mono text-[10.5px] font-bold">
              Dry HCl(g) · No H₃O⁺
            </text>
          </g>
        )}
      </ZoomInset>
    </LabCanvas>
  );
}

// CH02-SIM-10: Hydronium, Hydroxide & Particle Neutralisation Explorer
export function Sim10IonsNeutralisation({ preset, values }) {
  const k = clamp01((values.amount ?? 55) / 100);

  return (
    <LabCanvas>
      <Beaker
        x={180}
        y={104}
        w={280}
        h={214}
        fillRatio={0.76}
        liquidColor="#e0f2fe"
        liquidOpacity={0.48}
        label={preset === 'mgoh2' ? 'Mg(OH)₂ Sparingly Soluble' : preset === 'neutralise' ? 'H₃O⁺ + OH⁻ → 2H₂O' : 'Aqueous Ion Model'}
      >
        {preset === 'mgoh2' ? (
          <g>
            <ParticleCluster x={44} y={176} width={192} height={28} count={12} color="#ffffff" strokeColor="#64748b" radius={4.5} motion="none" />
            {k > 0.2 && (
              <>
                <IonBadge x={88} y={96} symbol="Mg" charge="2+" r={13} color="#6366f1" bgColor="#e0e7ff" textColor="#312e81" />
                <IonBadge x={156} y={84} symbol="OH" charge="⁻" r={12} color="#2563eb" bgColor="#dbeafe" textColor="#1e3a8a" />
                <IonBadge x={194} y={118} symbol="OH" charge="⁻" r={12} color="#2563eb" bgColor="#dbeafe" textColor="#1e3a8a" delay={-0.6} />
              </>
            )}
          </g>
        ) : preset === 'neutralise' ? (
          <g>
            {Array.from({ length: 3 }).map((_, i) => {
              const paired = i < Math.round(k * 3);
              const ix = 68 + i * 72;
              return paired ? (
                <g key={i}>
                  <IonBadge x={ix - 12} y={96} symbol="H₂O" r={12} color="#0284c7" bgColor="#e0f2fe" textColor="#0c4a6e" />
                  <IonBadge x={ix + 14} y={114} symbol="H₂O" r={12} color="#0284c7" bgColor="#e0f2fe" textColor="#0c4a6e" delay={-0.5} />
                </g>
              ) : (
                <g key={i}>
                  <IonBadge x={ix - 12} y={84} symbol="H₃O" charge="+" r={12} color="#dc2626" bgColor="#fee2e2" textColor="#991b1b" />
                  <IonBadge x={ix + 14} y={120} symbol="OH" charge="⁻" r={12} color="#2563eb" bgColor="#dbeafe" textColor="#1e3a8a" />
                </g>
              );
            })}
            <IonBadge x={72} y={172} symbol="Na" charge="+" r={10} color="#7c3aed" bgColor="#f3e8ff" textColor="#5b21b6" />
            <IonBadge x={208} y={172} symbol="Cl" charge="⁻" r={10} color="#10b981" bgColor="#d1fae5" textColor="#065f46" />
          </g>
        ) : (
          <g>
            {Array.from({ length: Math.max(2, Math.ceil(k * 4)) }).map((_, i) => (
              <g key={i}>
                <IonBadge
                  x={52 + i * 56}
                  y={90 + (i % 2) * 28}
                  symbol={preset === 'hcl' ? 'H₃O' : 'OH'}
                  charge={preset === 'hcl' ? '+' : '⁻'}
                  r={12}
                  color={preset === 'hcl' ? '#dc2626' : '#2563eb'}
                  bgColor={preset === 'hcl' ? '#fee2e2' : '#dbeafe'}
                  textColor={preset === 'hcl' ? '#991b1b' : '#1e3a8a'}
                />
                <IonBadge
                  x={64 + i * 56}
                  y={146 + ((i + 1) % 2) * 20}
                  symbol={preset === 'hcl' ? 'Cl' : 'Na'}
                  charge={preset === 'hcl' ? '⁻' : '+'}
                  r={11}
                  color={preset === 'hcl' ? '#10b981' : '#7c3aed'}
                  bgColor={preset === 'hcl' ? '#d1fae5' : '#f3e8ff'}
                  textColor={preset === 'hcl' ? '#065f46' : '#5b21b6'}
                  delay={-0.4 * i}
                />
              </g>
            ))}
          </g>
        )}
      </Beaker>
    </LabCanvas>
  );
}

// CH02-SIM-11: Dilution Heat Release & Ion Concentration Lab (Activity 2.10)
export function Sim11Dilution({ preset, values }) {
  const waterVol = clamp01((values.waterVol ?? 25) / 100);
  const blocked = preset === 'water_to_acid';

  if (blocked) {
    return (
      <LabCanvas>
        <Beaker x={170} y={136} w={156} h={184} fillRatio={0.34} liquidColor="#fca5a5" label="BLOCKED: Water → Acid">
          <BubbleStream x={24} y={108} width={108} height={54} intensity={0.9} color="#ef4444" />
        </Beaker>
        <g transform="translate(248, 72)">
          <rect x="-136" y="-16" width="272" height="32" rx="16" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.5" />
          <text x="0" y="4" textAnchor="middle" className="fill-rose-700 text-[11.5px] font-bold">
            UNSAFE · Local Boiling & Splash Risk
          </text>
        </g>
        <Thermometer x={448} y={142} level={0.92} showTicks={false} label="Rapid Heat Spike" />
      </LabCanvas>
    );
  }

  const fillR = 0.34 + waterVol * 0.56;
  return (
    <LabCanvas>
      <Beaker
        x={152}
        y={122}
        w={164}
        h={198}
        fillRatio={fillR}
        liquidColor={preset === 'naoh_water' ? '#e0e7ff' : '#bae6fd'}
        tickLabels
        label={preset === 'naoh_water' ? 'NaOH + Water (Exothermic)' : 'Add Acid Slowly to Water'}
      >
        <line x1="112" y1="-20" x2="78" y2="178" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        {SEED_POINTS.slice(0, 6).map(([px, py], i) => (
          <IonBadge
            key={i}
            x={26 + px * 112}
            y={lerp(132, 34, fillR) + py * (fillR * 120)}
            symbol={preset === 'naoh_water' ? 'OH' : 'H₃O'}
            charge={preset === 'naoh_water' ? '⁻' : '+'}
            r={9.5}
            color={preset === 'naoh_water' ? '#2563eb' : '#dc2626'}
            bgColor={preset === 'naoh_water' ? '#dbeafe' : '#fee2e2'}
            textColor={preset === 'naoh_water' ? '#1e3a8a' : '#991b1b'}
          />
        ))}
      </Beaker>

      <g transform="translate(448, 86)">
        <rect x="-98" y="-14" width="196" height="28" rx="14" fill="#f0fdfa" stroke="#5eead4" />
        <text x="0" y="4" textAnchor="middle" className="fill-teal-800 font-mono text-[10.5px] font-bold">
          Fixed Solute · Concentration ↓
        </text>
      </g>
      <Thermometer x={448} y={142} level={0.45 + (1 - waterVol) * 0.25} showTicks={false} label="Warming" />
    </LabCanvas>
  );
}
