import {
  Beaker,
  BubbleStream,
  BunsenBurner,
  GasPlume,
  HeatWave,
  IonBadge,
  LabCanvas,
  ParticleCluster,
  WatchGlass,
  WireGauzeTripod,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp, lerpColor, SEED_POINTS } from '../../Chapter01/sims/labMath';

// CH03-SIM-17: Minerals, Ores & Gangue Enrichment (Sections 3.4, 3.4.2)
export function Sim17MineralsOres({ preset, values }) {
  const k = clamp01((values.separate ?? 60) / 100);

  if (preset === 'ore_vs_mineral') {
    return (
      <LabCanvas>
        <WatchGlass x={180} y={308} w={164} h={24} fillColor="#cbd5e1" particles={10} particleColor="#b45309" label="Non-Ore Mineral (Low Yield)" />
        <WatchGlass x={460} y={308} w={164} h={24} fillColor="#94a3b8" particles={10} particleColor="#0f766e" label="Ore (Profitable Extraction)" />
        <g transform="translate(320, 128)">
          <rect x="-150" y="-42" width="300" height="84" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="0" y="-8" textAnchor="middle" className="fill-teal-800 text-[12.5px] font-bold">
            All Ores are Minerals ✓
          </text>
          <text x="0" y="18" textAnchor="middle" className="fill-slate-600 text-[11px]">
            Not all minerals are profitable ores
          </text>
        </g>
      </LabCanvas>
    );
  }

  if (preset === 'magnetic') {
    return (
      <LabCanvas>
        {/* Conveyor stand posts grounded on bench */}
        <line x1="116" y1="180" x2="116" y2="322" stroke="#64748b" strokeWidth="5" />
        <line x1="316" y1="184" x2="316" y2="226" stroke="#64748b" strokeWidth="4" />
        <line x1="176" y1="176" x2="176" y2="322" stroke="#64748b" strokeWidth="4" />
        {/* Conveyor belt + Magnetic Roller */}
        <rect x="94" y="156" width="236" height="20" rx="10" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
        <circle cx="116" cy="166" r="14" fill="#64748b" stroke="#334155" />
        <circle cx="316" cy="166" r="18" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
        <text x="316" y="170" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">N/S</text>

        {/* Crushed ore moving on belt */}
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={lerp(116, 290, (i / 5 + k * 0.5) % 1)} cy="150" r="4.5" fill={i % 2 === 0 ? '#0f766e' : '#b45309'} />
        ))}

        {/* Separated bins below: Magnetic ore pulled closer (left bin), Non-magnetic gangue thrown right */}
        <Beaker x={236} y={226} w={104} h={94} fillRatio={0.1 + k * 0.45} liquidColor="#0f766e" liquidOpacity={0.25} label="Magnetic Ore" />
        <Beaker x={412} y={226} w={104} h={94} fillRatio={0.1 + k * 0.45} liquidColor="#b45309" liquidOpacity={0.25} label="Non-Magnetic Gangue" />
        <path d="M 326 184 Q 306 206 288 228" fill="none" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="4 3" />
        <path d="M 334 176 Q 422 184 464 228" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="4 3" />
      </LabCanvas>
    );
  }

  // Hydraulic Density Wash
  return (
    <LabCanvas>
      {/* Table support legs grounded on bench y=322 */}
      <line x1="116" y1="170" x2="116" y2="322" stroke="#64748b" strokeWidth="5" />
      <line x1="312" y1="226" x2="312" y2="322" stroke="#64748b" strokeWidth="5" />
      {/* Sloped washing table + water jet washing lighter gangue away while heavy ore settles */}
      <path d="M 88 152 L 356 232 L 350 246 L 82 166 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
      <path d="M 64 128 L 122 146" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" className="ch01-flow-dash" />
      <text x="94" y="116" textAnchor="middle" className="fill-sky-700 font-mono text-[10px] font-bold">Water Jet</text>
      {/* Heavy ore grains trapped in riffles */}
      {[140, 195, 250].map((rx, i) => (
        <circle key={i} cx={rx} cy={166 + i * 16} r="6" fill="#0f766e" stroke="#134e4a" />
      ))}
      <text x="202" y="220" textAnchor="middle" className="fill-teal-800 font-mono text-[10px] font-bold">Dense Ore Trapped</text>

      {/* Washed light gangue flowing into right catch beaker */}
      <path d="M 356 236 Q 416 244 438 264" fill="none" stroke="#38bdf8" strokeWidth="4" strokeDasharray="5 3" />
      <Beaker x={386} y={208} w={132} h={112} fillRatio={0.25 + k * 0.45} liquidColor="#fde68a" label="Washed Earthy Gangue">
        <ParticleCluster x={24} y={78} width={84} height={24} count={Math.ceil(2 + k * 8)} color="#b45309" strokeColor="#78350f" radius={3.5} motion="none" />
      </Beaker>
    </LabCanvas>
  );
}

// CH03-SIM-18: Metal Extraction Route Explorer (Section 3.4.1; Figs. 3.9–3.10)
export function Sim18ExtractionTree({ preset, values }) {
  const step = Math.round(values.stage ?? 3);
  const stepsMap = {
    high: ['High-Reactivity Ore', 'Enrichment', 'Electrolysis (Molten)', 'Pure Metal (K..Al)'],
    middle: ['Middle-Tier Ore', 'Enrichment', 'Roast / Calcine → Oxide', 'Carbon Reduction → Refine'],
    low: ['Low-Tier Sulphide', 'Enrichment', 'Roast / Heat Alone', 'Pure Metal (Hg / Cu)'],
  }[preset || 'middle'];

  return (
    <LabCanvas showBench={false}>
      <text x="320" y="64" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">
        NCERT Extraction Route ({preset === 'high' ? 'High Reactivity' : preset === 'middle' ? 'Middle Reactivity' : 'Low Reactivity'})
      </text>

      {stepsMap.map((txt, idx) => {
        const active = idx + 1 === step;
        const done = idx + 1 < step;
        const bx = 56 + idx * 138;
        return (
          <g key={txt} transform={`translate(${bx}, 136)`}>
            <rect
              x="0"
              y="0"
              width="118"
              height="82"
              rx="12"
              fill={active ? '#0f766e' : done ? '#f0fdfa' : '#f8fafc'}
              stroke={active ? '#134e4a' : done ? '#5eead4' : '#cbd5e1'}
              strokeWidth={active ? 2.5 : 1.5}
            />
            <text x="59" y="28" textAnchor="middle" className={`font-mono text-[10px] font-bold ${active ? 'fill-teal-100' : 'fill-slate-400'}`}>
              STEP {idx + 1}
            </text>
            <text x="59" y="52" textAnchor="middle" className={`text-[10.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
              {txt.split(' ').slice(0, 2).join(' ')}
            </text>
            <text x="59" y="68" textAnchor="middle" className={`text-[10px] font-semibold ${active ? 'fill-teal-100' : 'fill-slate-500'}`}>
              {txt.split(' ').slice(2).join(' ')}
            </text>
            {idx < 3 && <line x1="120" y1="41" x2="136" y2="41" stroke="#0f766e" strokeWidth="2.5" />}
          </g>
        );
      })}

      <text x="320" y="276" textAnchor="middle" className="fill-slate-600 text-[11.5px] font-medium">
        {preset === 'high' ? 'High affinity for O₂ — cannot be reduced by carbon' : preset === 'middle' ? 'Converted to metal oxide before carbon reduction' : 'Oxides reduce cleanly on heating'}
      </text>
    </LabCanvas>
  );
}

// CH03-SIM-19: Low-Reactivity Metal Extraction (Section 3.4.3)
export function Sim19LowReactivity({ preset, values }) {
  const k = clamp01((values.stage ?? 55) / 100);
  const stage2 = k > 0.5;
  const isHg = preset === 'hgs';

  const burnerHeat = 35 + k * 55;
  return (
    <LabCanvas>
      <BunsenBurner x={220} y={322} heat={burnerHeat} />
      <WireGauzeTripod x={220} y={322} standHeight={82} width={132} heat={burnerHeat} />
      <HeatWave x={188} y={204} width={64} height={30} intensity={burnerHeat / 100} count={3} />
      <WatchGlass
        x={220}
        y={228}
        w={144}
        h={24}
        fillColor={stage2 ? '#cbd5e1' : lerpColor('#dc2626', '#f97316', k * 2)}
      />
      <text x="220" y="344" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">
        {stage2 ? (isHg ? 'Liquid Hg (Virtual)' : 'Blister Copper (Cu)') : (isHg ? 'HgS → HgO (Stage 1)' : 'Cu₂S → Cu₂O (Stage 1)')}
      </text>
      <GasPlume x={184} y={114} width={72} height={82} intensity={0.4 + k * 0.5} color="#cbd5e1" kind="steam" label={stage2 && isHg ? 'O₂(g)↑' : 'SO₂(g)↑'} />

      <g transform="translate(366, 118)">
        <rect x="0" y="0" width="224" height="114" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="112" y="34" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
          {stage2 ? 'Stage 2: Reduction to Metal' : 'Stage 1: Roasting in Air'}
        </text>
        <text x="112" y="66" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
          {isHg
            ? (stage2 ? '2HgO → 2Hg + O₂' : '2HgS + 3O₂ → 2HgO + 2SO₂')
            : (stage2 ? '2Cu₂O + Cu₂S → 6Cu + SO₂' : '2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂')}
        </text>
        <text x="112" y="94" textAnchor="middle" className="fill-slate-400 text-[10px]">
          Toxic Hg / SO₂ fumes virtual only
        </text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-20: Middle-Reactivity Extraction & Thermit (Section 3.4.4; Fig. 3.11)
export function Sim20MiddleReactivity({ preset, values }) {
  const k = clamp01((values.progress ?? 65) / 100);

  if (preset === 'thermit') {
    return (
      <LabCanvas>
        {/* Broken rail joint + glowing molten Fe(l) weld + Al2O3 slag */}
        <rect x="108" y="256" width="182" height="64" rx="4" fill="#475569" stroke="#1e293b" strokeWidth="2" />
        <rect x="350" y="256" width="182" height="64" rx="4" fill="#475569" stroke="#1e293b" strokeWidth="2" />
        <rect x="290" y="256" width="60" height="64" rx="4" fill={lerpColor('#e2e8f0', '#f97316', k)} stroke="#b45309" strokeWidth="1.5" />
        {k > 0.3 && <rect x="290" y="246" width="60" height="10" rx="3" fill="#cbd5e1" stroke="#64748b" />}
        {/* Stand legs holding thermit crucible above rail joint */}
        <line x1="252" y1="138" x2="226" y2="256" stroke="#475569" strokeWidth="4" />
        <line x1="388" y1="138" x2="414" y2="256" stroke="#475569" strokeWidth="4" />
        <line x1="246" y1="138" x2="394" y2="138" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
        <polygon points="274,108 366,108 346,164 294,164" fill="#64748b" stroke="#334155" strokeWidth="2" />
        {k > 0.15 && <line x1="320" y1="164" x2="320" y2="256" stroke="#f97316" strokeWidth="7" opacity={0.85} />}
        <text x="320" y="344" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">
          Fe₂O₃ + 2Al → 2Fe(l) + Al₂O₃ + Heat (Abstract Railway Joint)
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'carbon') {
    const oxX = lerp(222, 412, k);
    return (
      <LabCanvas showBench={false}>
        <text x="320" y="72" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">
          Carbon Reduction: Oxygen Transfers From ZnO to C
        </text>
        <IonBadge x={176} y={172} symbol="Zn" r={22} color="#475569" bgColor="#f1f5f9" textColor="#1e293b" motion="none" />
        <IonBadge x={oxX} y={172} symbol="O" r={16} color="#dc2626" bgColor="#fee2e2" textColor="#991b1b" motion="none" />
        <IonBadge x={456} y={172} symbol="C" r={20} color="#1e293b" bgColor="#e2e8f0" textColor="#0f172a" motion="none" />

        <text x="176" y="232" textAnchor="middle" className="fill-emerald-700 font-mono text-[11px] font-bold">
          {k > 0.55 ? 'Zn Reduced ✓' : 'ZnO'}
        </text>
        <text x="456" y="232" textAnchor="middle" className="fill-amber-700 font-mono text-[11px] font-bold">
          {k > 0.55 ? 'CO Oxidised ↑' : 'Carbon (Reducing Agent)'}
        </text>
      </LabCanvas>
    );
  }

  const gasName = preset === 'roasting' ? 'SO₂(g)↑' : 'CO₂(g)↑';
  const burnerHeat = 35 + k * 55;
  return (
    <LabCanvas>
      <BunsenBurner x={210} y={322} heat={burnerHeat} />
      <WireGauzeTripod x={210} y={322} standHeight={82} width={132} heat={burnerHeat} />
      <HeatWave x={178} y={204} width={64} height={30} intensity={burnerHeat / 100} count={3} />
      <WatchGlass
        x={210}
        y={228}
        w={144}
        h={24}
        fillColor={lerpColor('#cbd5e1', '#fef9c3', k)}
      />
      <text x="210" y="344" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">
        {preset === 'calcination' ? 'ZnCO₃ → ZnO (Limited Air)' : 'ZnS → ZnO (Excess Air)'}
      </text>
      {/* Visual cue: O2 air inlet arrow for Roasting vs sealed cover above dish for Calcination */}
      {preset === 'roasting' ? (
        <g>
          <line x1="68" y1="204" x2="140" y2="218" stroke="#0284c7" strokeWidth="3" strokeDasharray="4 3" />
          <text x="92" y="194" textAnchor="middle" className="fill-sky-700 font-mono text-[10px] font-bold">Excess O₂→</text>
        </g>
      ) : (
        <rect x="142" y="212" width="136" height="8" rx="4" fill="#475569" />
      )}
      <GasPlume x={174} y={114} width={72} height={82} intensity={0.35 + k * 0.6} color="#cbd5e1" kind="steam" label={gasName} />

      <g transform="translate(362, 128)">
        <rect x="0" y="0" width="224" height="104" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="112" y="38" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
          {preset === 'roasting' ? 'Roasting (Sulphide + Air)' : 'Calcination (Carbonate, No O₂)'}
        </text>
        <text x="112" y="68" textAnchor="middle" className="fill-slate-700 font-mono text-[10.5px]">
          Produces Zinc Oxide (ZnO)
        </text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-21: Electrolytic Reduction of Molten Salts (Section 3.4.5)
export function Sim21MoltenElectrolysis({ preset, values }) {
  const cur = clamp01((values.current ?? 70) / 100);

  if (preset === 'compare_c') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 168)">
          <rect x="-210" y="-82" width="420" height="164" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="0" y="-32" textAnchor="middle" className="fill-rose-700 text-[14px] font-bold">
            Na₂O + C → No Reaction
          </text>
          <text x="0" y="8" textAnchor="middle" className="fill-slate-700 text-[12px]">
            Sodium binds Oxygen more strongly than Carbon can pull
          </text>
          <text x="0" y="42" textAnchor="middle" className="fill-teal-800 font-mono text-[11.5px] font-bold">
            Electrolytic reduction of molten NaCl(l) is required
          </text>
        </g>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas>
      <path d="M 242 166 L 242 88 L 398 88 L 398 166" fill="none" stroke="#475569" strokeWidth="3" />
      <rect x="288" y="76" width="64" height="24" rx="12" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
      <text x="320" y="92" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] font-bold">DC (− | +)</text>

      <Beaker x={170} y={124} w={300} h={196} fillRatio={0.74} liquidColor="#fed7aa" label="Molten NaCl(l) · Virtual Cell">
        <rect x="64" y="42" width="16" height="126" rx="3" fill="#1e293b" />
        <rect x="220" y="42" width="16" height="126" rx="3" fill="#dc2626" />
        <IonBadge x={108} y={118} symbol="Na" charge="+" r={11} color="#7c3aed" bgColor="#f3e8ff" textColor="#5b21b6" />
        <IonBadge x={188} y={118} symbol="Cl" charge="⁻" r={11} color="#10b981" bgColor="#d1fae5" textColor="#065f46" delay={-0.6} />
        <BubbleStream x={210} y={64} width={36} height={92} intensity={cur} color="#bef264" />
      </Beaker>

      <text x="168" y="98" textAnchor="middle" className="fill-violet-800 font-mono text-[10.5px] font-bold">Cathode (−): Na(l)</text>
      <text x="472" y="98" textAnchor="middle" className="fill-lime-700 font-mono text-[10.5px] font-bold">Anode (+): Cl₂(g)↑</text>
    </LabCanvas>
  );
}

// CH03-SIM-22: Electrolytic Refining of Copper (Section 3.4.6; Fig. 3.12)
export function Sim22CopperRefining({ values }) {
  const k = clamp01((values.progress ?? 60) / 100);
  const anodeW = lerp(30, 14, k);
  const cathodeW = lerp(12, 30, k);

  return (
    <LabCanvas>
      <path d="M 244 166 L 244 88 L 396 88 L 396 166" fill="none" stroke="#475569" strokeWidth="3" />
      <rect x="290" y="76" width="60" height="24" rx="12" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
      <text x="320" y="92" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] font-bold">DC (+ | −)</text>

      <Beaker x={170} y={124} w={300} h={196} fillRatio={0.76} liquidColor="#38bdf8" liquidOpacity={0.55} label="Acidified CuSO₄(aq)">
        {/* Impure Cu Anode (+) dissolves; Pure Cu Cathode (-) plates thicker */}
        <rect x={74 - anodeW / 2} y="42" width={anodeW} height="122" rx="3" fill="#9a3412" stroke="#451a03" />
        <rect x={226 - cathodeW / 2} y="42" width={cathodeW} height="122" rx="3" fill="#f97316" stroke="#9a3412" />
        <line x1="100" y1="110" x2="196" y2="110" stroke="#0c4a6e" strokeWidth="2" strokeDasharray="4 3" />
        <polygon points="196,105 206,110 196,115" fill="#0c4a6e" />
        <IonBadge x={150} y={110} symbol="Cu" charge="2+" r={12} color="#0284c7" bgColor="#e0f2fe" textColor="#0c4a6e" />
        {/* Insoluble Anode Mud settling under anode */}
        {k > 0.1 && SEED_POINTS.slice(0, Math.ceil(k * 9)).map(([px, py], i) => (
          <circle key={i} cx={44 + px * 58} cy={170 + py * 18} r="3" fill="#334155" />
        ))}
      </Beaker>

      <text x="148" y="98" textAnchor="middle" className="fill-amber-900 font-mono text-[10.5px] font-bold">Impure Anode (+) ↓</text>
      <text x="492" y="98" textAnchor="middle" className="fill-orange-700 font-mono text-[10.5px] font-bold">Pure Cathode (−) ↑</text>
      <text x="166" y="290" textAnchor="end" className="fill-slate-600 text-[9px] font-bold">Anode mud →<title>Insoluble impurities</title></text>
    </LabCanvas>
  );
}
