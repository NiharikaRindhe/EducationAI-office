import {
  Beaker,
  BoilingTube,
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
import { clamp01, lerp, lerpColor } from '../../Chapter01/sims/labMath';

// CH03-SIM-05: Metal & Non-metal Oxides in Water & Litmus (Activity 3.8)
export function Sim05OxidesLitmus({ preset, values }) {
  const k = clamp01((values.mix ?? 70) / 100);
  const cfg = {
    mgo: { label: 'MgO + H₂O ⇌ Mg(OH)₂', redResult: '#2563eb', blueResult: '#2563eb', nature: 'Sparingly Soluble · Basic', ions: 'OH⁻' },
    so2: { label: 'SO₂ + H₂O → H₂SO₃', redResult: '#ef4444', blueResult: '#ef4444', nature: 'Acidic Non-metal Oxide', ions: 'H₃O⁺' },
    na2o: { label: 'Na₂O + H₂O → 2NaOH', redResult: '#2563eb', blueResult: '#2563eb', nature: 'Soluble Alkali Oxide', ions: 'OH⁻' },
    cuo: { label: 'CuO(s) + H₂O (Insoluble)', redResult: '#ef4444', blueResult: '#2563eb', nature: 'Insoluble Metal Oxide', ions: 'None' },
  }[preset || 'mgo'];

  const redTip = k > 0.25 ? lerpColor('#ef4444', cfg.redResult, clamp01((k - 0.25) / 0.55)) : '#ef4444';
  const blueTip = k > 0.25 ? lerpColor('#2563eb', cfg.blueResult, clamp01((k - 0.25) / 0.55)) : '#2563eb';
  const dipY = lerp(-28, 22, k);

  return (
    <LabCanvas>
      <Beaker x={142} y={142} w={156} h={178} fillRatio={0.62} liquidColor="#e0f2fe" tickLabels label={cfg.label}>
        {/* Paired Red & Blue Litmus Strips */}
        <g transform={`translate(46, ${dipY})`}>
          <rect x="0" y="0" width="20" height="88" rx="3" fill="#ef4444" stroke="#64748b" strokeWidth="1.2" />
          <rect x="1" y="58" width="18" height="29" rx="2" fill={redTip} />
        </g>
        <g transform={`translate(88, ${dipY})`}>
          <rect x="0" y="0" width="20" height="88" rx="3" fill="#2563eb" stroke="#64748b" strokeWidth="1.2" />
          <rect x="1" y="58" width="18" height="29" rx="2" fill={blueTip} />
        </g>

        {(preset === 'mgo' || preset === 'cuo') && (
          <ParticleCluster
            x={32}
            y={144}
            width={92}
            height={22}
            count={preset === 'cuo' ? 12 : 7}
            color={preset === 'cuo' ? '#1e293b' : '#ffffff'}
            strokeColor="#475569"
            radius={3.8}
            motion="none"
          />
        )}
      </Beaker>

      <g transform="translate(362, 104)">
        <rect x="0" y="0" width="228" height="154" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="114" y="34" textAnchor="middle" className="fill-teal-800 text-[12.5px] font-bold">{cfg.nature}</text>
        {cfg.ions === 'None' ? (
          <text x="114" y="88" textAnchor="middle" className="fill-slate-600 font-mono text-[11.5px] font-bold">
            Neither Litmus Changes
          </text>
        ) : (
          <IonBadge
            x={114}
            y={84}
            symbol={cfg.ions === 'H₃O⁺' ? 'H₃O' : 'OH'}
            charge={cfg.ions === 'H₃O⁺' ? '+' : '⁻'}
            r={16}
            color={cfg.ions === 'H₃O⁺' ? '#dc2626' : '#2563eb'}
            bgColor={cfg.ions === 'H₃O⁺' ? '#fee2e2' : '#dbeafe'}
            textColor={cfg.ions === 'H₃O⁺' ? '#991b1b' : '#1e3a8a'}
          />
        )}
        <text x="114" y="130" textAnchor="middle" className="fill-slate-500 text-[10.5px]">
          {preset === 'so2' ? 'Blue → Red (Virtual SO₂)' : preset === 'cuo' ? 'CuO does not dissolve' : 'Red → Blue (Basic OH⁻)'}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-06: Metals Reacting with Oxygen & Anodising (Activity 3.9)
export function Sim06OxygenAnodising({ preset, values }) {
  const k = clamp01((values.progress ?? 65) / 100);

  if (preset === 'anodising' || preset === 'al_pass') {
    const oxideThick = preset === 'anodising' ? lerp(8, 38, k) : 8;
    return (
      <LabCanvas>
        <rect x="130" y="196" width="380" height="124" rx="10" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
        <rect x="130" y={196 - oxideThick} width="380" height={oxideThick} rx="6" fill={preset === 'anodising' ? '#99f6e4' : '#e2e8f0'} stroke="#0f766e" strokeWidth="1.8" />
        {preset === 'anodising' && (
          <g>
            <rect x="184" y="64" width="272" height="28" rx="14" fill="#f0fdfa" stroke="#0f766e" />
            <text x="320" y="82" textAnchor="middle" className="fill-teal-800 font-mono text-[10.5px] font-bold">
              Al made Anode (+) → O₂ Thickens Coat
            </text>
          </g>
        )}
        <text x="320" y="264" textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-bold">
          Aluminium Core (Al)
        </text>
        <text x="320" y={196 - oxideThick - 14} textAnchor="middle" className="fill-teal-800 font-mono text-[12px] font-bold">
          {preset === 'anodising'
            ? 'Thickened Anodised Al₂O₃ Layer (Protective)'
            : 'Natural Thin Al₂O₃ Passivation Layer'}
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'mg') {
    return (
      <LabCanvas>
        <BunsenBurner x={164} y={322} heat={65} />
        {/* Tongs holding Mg ribbon glowing & dropping white MgO ash into WatchGlass */}
        <line x1="76" y1="138" x2="176" y2="178" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <rect x="172" y="174" width="32" height="7" rx="2" fill="#cbd5e1" stroke="#475569" />
        {k > 0.15 && (
          <circle cx="192" cy="178" r={16 + k * 14} fill="#fef9c3" opacity={0.45 + k * 0.4} filter="url(#soft-glow)" />
        )}
        <WatchGlass x={306} y={308} w={140} h={24} fillColor="#ffffff" particles={Math.round(k * 12)} particleColor="#f8fafc" label="White MgO Ash" />
        <g transform="translate(402, 108)">
          <rect x="0" y="0" width="192" height="96" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="96" y="40" textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">2Mg + O₂ → 2MgO(s)</text>
          <text x="96" y="68" textAnchor="middle" className="fill-amber-700 text-[11px] font-semibold">Burns with bright flame</text>
        </g>
      </LabCanvas>
    );
  }

  const col = preset === 'cu' ? lerpColor('#ea580c', '#1e293b', k) : '#facc15';
  const burnerHeat = preset === 'au' ? 40 : Math.max(20, k * 80);
  return (
    <LabCanvas>
      <BunsenBurner x={220} y={322} heat={burnerHeat} />
      <WireGauzeTripod x={220} y={322} standHeight={82} width={132} heat={burnerHeat} />
      <HeatWave x={188} y={204} width={64} height={30} intensity={burnerHeat / 100} count={3} />
      <WatchGlass x={220} y={228} w={144} h={24} fillColor={col} />
      <text x="220" y="344" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
        {preset === 'cu' ? 'Cu → Black CuO Coat' : 'Au (No Oxidation)'}
      </text>
      <g transform="translate(362, 126)">
        <rect x="0" y="0" width="224" height="96" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="112" y="40" textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
          {preset === 'cu' ? '2Cu + O₂ → 2CuO(s)' : 'Au + O₂ → No Reaction'}
        </text>
        <text x="112" y="68" textAnchor="middle" className="fill-teal-700 text-[11px] font-semibold">
          {preset === 'cu' ? 'Black copper(II) oxide forms' : 'Gold does not oxidise in air'}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-07: Amphoteric Oxide Lab (Section 3.2.1) — Side-by-Side Acid & Base Comparison
export function Sim07AmphotericOxides({ preset, values }) {
  const k = clamp01((values.reaction ?? 65) / 100);
  const oxideColor = preset === 'cuo_naoh' ? '#1e293b' : '#ffffff';
  const acidDissolves = true;
  const baseDissolves = preset !== 'cuo_naoh';
  const acidCol = preset === 'cuo_naoh' ? lerpColor('#e0f2fe', '#06b6d4', k) : '#f0fdfa';

  return (
    <LabCanvas>
      {/* Left Beaker: + dil. HCl */}
      <Beaker x={112} y={142} w={156} h={178} fillRatio={0.58} liquidColor={acidCol} tickLabels label="+ dil. HCl (Acid) ✓ Dissolves">
        <ParticleCluster
          x={28}
          y={144}
          width={100}
          height={22}
          count={acidDissolves ? Math.max(0, Math.round((1 - k) * 12)) : 12}
          color={oxideColor}
          strokeColor="#475569"
          radius={4}
          motion="none"
        />
      </Beaker>

      {/* Right Beaker: + NaOH(aq) */}
      <Beaker
        x={372}
        y={142}
        w={156}
        h={178}
        fillRatio={0.58}
        liquidColor={baseDissolves ? '#f0fdfa' : '#e0f2fe'}
        tickLabels
        label={baseDissolves ? '+ NaOH(aq) (Base) ✓ Dissolves' : '+ NaOH(aq) ✕ Stays Undissolved'}
      >
        <ParticleCluster
          x={28}
          y={144}
          width={100}
          height={22}
          count={baseDissolves ? Math.max(0, Math.round((1 - k) * 12)) : 12}
          color={oxideColor}
          strokeColor="#475569"
          radius={4}
          motion="none"
        />
      </Beaker>

      <rect x="196" y="64" width="248" height="32" rx="16" fill={baseDissolves ? '#ecfdf5' : '#fffbeb'} stroke={baseDissolves ? '#10b981' : '#fcd34d'} />
      <text x="320" y="84" textAnchor="middle" className={`text-[12px] font-bold ${baseDissolves ? 'fill-emerald-800' : 'fill-amber-800'}`}>
        {baseDissolves ? 'Amphoteric: Reacts with BOTH Acid & Base' : 'Basic Only: CuO Reacts Only with Acid'}
      </text>
    </LabCanvas>
  );
}

// CH03-SIM-08: Metals Reacting with Water & Steam (Activity 3.10; Fig. 3.3)
export function Sim08WaterSteam({ preset, values }) {
  const k = clamp01((values.drive ?? 65) / 100);

  if (preset === 'fe_steam') {
    return (
      <LabCanvas>
        {/* Grounded retort stand & clamp holding horizontal boiling tube */}
        <rect x="148" y="314" width="52" height="8" rx="3" fill="#334155" />
        <rect x="171" y="186" width="6" height="130" rx="2" fill="#64748b" />
        <rect x="167" y="198" width="14" height="16" rx="3" fill="#334155" />

        {/* Horizontal glass boiling tube with labeled glass wool + Fe sample */}
        <BoilingTube x={144} y={206} w={42} h={176} angle={90} clamp={false} fillRatio={0.25} solidColor="#475569">
          <rect x="-15" y="-36" width="30" height="32" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
        </BoilingTube>
        <text x="158" y="176" textAnchor="middle" className="fill-sky-800 font-mono text-[9.5px] font-bold">Glass Wool + H₂O</text>
        <text x="256" y="176" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-bold">Iron (Fe)</text>

        <BunsenBurner x={256} y={322} heat={35 + k * 55} />
        <path d="M 320 206 L 444 206 L 444 282" fill="none" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />

        {/* Water trough + submerged inverted gas jar */}
        <Beaker x={386} y={232} w={132} h={90} fillRatio={0.7} liquidColor="#bae6fd" label="H₂(g) Collection" />
        <rect x="424" y="156" width="44" height="136" rx="6" fill="url(#glass-sheen)" stroke="#64748b" strokeWidth="2" />
        <BubbleStream x={432} y={184} width={28} height={86} intensity={k} />
        <text x="242" y="344" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
          3Fe + 4H₂O(g Steam) → Fe₃O₄ + 4H₂↑
        </text>
      </LabCanvas>
    );
  }

  const reacts = preset !== 'cu_none';
  const pieceY = preset === 'ca_cold' ? lerp(296, 212, k) : preset === 'na_cold' ? 210 : preset === 'mg_hot' ? lerp(296, 240, k) : 296;

  return (
    <LabCanvas>
      <Beaker
        x={152}
        y={142}
        w={164}
        h={178}
        fillRatio={0.62}
        liquidColor={preset === 'mg_hot' ? '#fed7aa' : '#bae6fd'}
        ripple={reacts && k > 0.1}
        label={preset === 'mg_hot' ? 'Hot Water + Mg' : preset === 'cu_none' ? 'Cu + Water (No Reaction)' : `${preset === 'na_cold' ? 'Na' : 'Ca'} + Cold Water`}
      >
        <circle
          cx={82 + (preset === 'na_cold' ? Math.sin(k * 12) * 28 : 0)}
          cy={pieceY - 142}
          r="10"
          fill={preset === 'cu_none' ? '#d97706' : '#94a3b8'}
          stroke="#334155"
          strokeWidth="1.5"
        />
        {reacts && <BubbleStream x={38} y={78} width={88} height={82} intensity={preset === 'na_cold' ? Math.max(0.4, k) : k * 0.8} />}
      </Beaker>

      {preset === 'na_cold' && k > 0.2 && (
        <GasPlume x={200} y={56} width={68} height={76} intensity={k * 0.8} color="#f97316" label="Virtual H₂ Flame" />
      )}

      <g transform="translate(372, 128)">
        <rect x="0" y="0" width="218" height="106" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="109" y="38" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
          {preset === 'ca_cold' ? 'H₂ Bubbles Lift Ca Up' : preset === 'na_cold' ? 'Violent Exothermic Reaction' : preset === 'mg_hot' ? 'Needs Hot Water' : 'Below H · No Reaction'}
        </text>
        <text x="109" y="68" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
          {reacts ? 'Alkaline hydroxide + H₂(g)' : 'No H₂ bubbles evolved'}
        </text>
      </g>
    </LabCanvas>
  );
}
