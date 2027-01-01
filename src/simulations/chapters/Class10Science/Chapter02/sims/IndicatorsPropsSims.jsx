import {
  Beaker,
  BubbleStream,
  ConicalFlask,
  GasPlume,
  IonBadge,
  LabCanvas,
  ParticleCluster,
  TestTube,
  ZoomInset,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp, lerpColor, SEED_POINTS } from '../../Chapter01/sims/labMath';

// CH02-SIM-01: Everyday Acids & Bases Explorer
export function Sim01Everyday({ preset, values }) {
  const k = clamp01((values.indicator ?? 60) / 100);
  const cfg = {
    lemon: { name: 'Lemon Juice', acid: 'Citric Acid', sol: '#fef08a', strip: '#ef4444', nature: 'Acidic' },
    vinegar: { name: 'Vinegar', acid: 'Acetic Acid', sol: '#f8fafc', strip: '#ef4444', nature: 'Acidic' },
    curd: { name: 'Curd', acid: 'Lactic Acid', sol: '#fefce8', strip: '#f97316', nature: 'Acidic' },
    soap: { name: 'Soap Solution', acid: 'Mild Base', sol: '#e0f2fe', strip: '#2563eb', nature: 'Basic' },
    baking: { name: 'Baking Soda(aq)', acid: 'NaHCO₃ (Base)', sol: '#f1f5f9', strip: '#2563eb', nature: 'Basic' },
  }[preset || 'lemon'];

  const dipY = lerp(76, 178, k);
  const tipCol = k > 0.15 ? lerpColor('#a855f7', cfg.strip, clamp01((k - 0.15) / 0.65)) : '#a855f7';

  return (
    <LabCanvas>
      <Beaker x={144} y={142} w={156} h={180} fillRatio={0.6} liquidColor={cfg.sol} tickLabels label={cfg.name}>
        <g transform={`translate(66, ${dipY - 142})`}>
          <rect x="0" y="0" width="24" height="96" rx="4" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <rect x="1" y="64" width="22" height="31" rx="3" fill={tipCol} />
        </g>
      </Beaker>

      <g transform="translate(358, 92)">
        <rect x="0" y="0" width="232" height="170" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="116" y="32" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">
          {cfg.acid}
        </text>
        <rect x="28" y="48" width="176" height="32" rx="16" fill={cfg.nature === 'Acidic' ? '#fef2f2' : '#eff6ff'} stroke={cfg.nature === 'Acidic' ? '#fca5a5' : '#93c5fd'} />
        <text x="116" y="68" textAnchor="middle" className={`text-[12px] font-bold ${cfg.nature === 'Acidic' ? 'fill-rose-700' : 'fill-blue-700'}`}>
          {k > 0.2 ? `${cfg.nature} (Indicator Test)` : 'Dip Indicator Strip'}
        </text>
        <IonBadge
          x={116}
          y={114}
          symbol={cfg.nature === 'Acidic' ? 'H₃O' : 'OH'}
          charge={cfg.nature === 'Acidic' ? '+' : '⁻'}
          r={14}
          color={cfg.nature === 'Acidic' ? '#dc2626' : '#2563eb'}
          bgColor={cfg.nature === 'Acidic' ? '#fee2e2' : '#dbeafe'}
          textColor={cfg.nature === 'Acidic' ? '#991b1b' : '#1e3a8a'}
        />
        <text x="116" y="150" textAnchor="middle" className="fill-slate-500 text-[10.5px] font-medium">
          Indicator Test Only · Never Taste
        </text>
      </g>
    </LabCanvas>
  );
}

// CH02-SIM-02: Indicator Colour Laboratory (Activity 2.1)
export function Sim02Indicators({ preset, values }) {
  const k = clamp01((values.drops ?? 65) / 100);

  if (preset === 'mystery') {
    // Unknown liquids stay colourless; only the single red litmus strip reacts sequentially
    const tubes = [
      {
        x: 112,
        title: '1. Tube A',
        strip: k > 0.25 ? '#2563eb' : '#ef4444',
        badge: k > 0.25 ? 'Base (Turns Blue)' : 'Unknown A',
        dip: clamp01(k / 0.35),
      },
      {
        x: 282,
        title: '2. Tube B',
        strip: k > 0.6 ? '#ef4444' : k > 0.3 ? '#2563eb' : '#ef4444',
        badge: k > 0.6 ? 'Acid (Back to Red)' : 'Unknown B',
        dip: clamp01((k - 0.3) / 0.35),
      },
      {
        x: 452,
        title: '3. Tube C',
        strip: k > 0.35 ? '#2563eb' : '#ef4444',
        badge: k > 0.7 ? 'Water (No Change)' : 'Unknown C',
        dip: clamp01((k - 0.6) / 0.35),
      },
    ];
    return (
      <LabCanvas>
        <line x1="92" y1="264" x2="92" y2="322" stroke="#475569" strokeWidth="4" />
        <line x1="536" y1="264" x2="536" y2="322" stroke="#475569" strokeWidth="4" />
        <rect x="88" y="256" width="452" height="9" rx="3" fill="#64748b" />
        {tubes.map((tb) => (
          <g key={tb.title}>
            <text x={tb.x + 32} y="56" textAnchor="middle" className="fill-slate-700 text-[12px] font-bold">
              {tb.title}
            </text>
            <TestTube x={tb.x} y={96} w={64} h={198} fillRatio={0.62} liquidColor="#e0f2fe" ticks>
              <rect
                x="24"
                y={lerp(-18, 24, tb.dip)}
                width="16"
                height="92"
                rx="3"
                fill={tb.strip}
                stroke="#475569"
                strokeWidth="1"
              />
            </TestTube>
            <text x={tb.x + 32} y="342" textAnchor="middle" className="fill-slate-600 text-[12px] font-semibold">
              {tb.badge}
            </text>
          </g>
        ))}
      </LabCanvas>
    );
  }

  const map = {
    hcl: { blueLit: '#ef4444', redLit: '#ef4444', phen: '#e0f2fe', mo: '#ef4444', bTxt: 'Red', rTxt: 'Red', phenTxt: 'Clear', moTxt: 'Red' },
    naoh: { blueLit: '#2563eb', redLit: '#2563eb', phen: '#ec4899', mo: '#facc15', bTxt: 'Blue', rTxt: 'Blue', phenTxt: 'Pink', moTxt: 'Yellow' },
    water: { blueLit: '#2563eb', redLit: '#ef4444', phen: '#e0f2fe', mo: '#fb923c', bTxt: 'Blue', rTxt: 'Red', phenTxt: 'Clear', moTxt: 'Orange' },
  }[preset || 'hcl'];

  const aliquots = [
    { x: 76, label: 'Blue Litmus', res: k > 0.3 ? map.bTxt : 'Blue', col: lerpColor('#2563eb', map.blueLit, k) },
    { x: 214, label: 'Red Litmus', res: k > 0.3 ? map.rTxt : 'Red', col: lerpColor('#ef4444', map.redLit, k) },
    { x: 352, label: 'Phenolphth.', res: k > 0.3 ? map.phenTxt : 'Clear', col: lerpColor('#e0f2fe', map.phen, k) },
    { x: 490, label: 'M. Orange', res: k > 0.3 ? map.moTxt : 'Orange', col: lerpColor('#fb923c', map.mo, k) },
  ];

  return (
    <LabCanvas>
      <line x1="62" y1="264" x2="62" y2="322" stroke="#475569" strokeWidth="4" />
      <line x1="568" y1="264" x2="568" y2="322" stroke="#475569" strokeWidth="4" />
      <rect x="58" y="256" width="514" height="9" rx="3" fill="#64748b" />
      {aliquots.map((a) => (
        <g key={a.label}>
          <rect x={a.x - 4} y="62" width="72" height="22" rx="11" fill="#f8fafc" stroke="#cbd5e1" />
          <text x={a.x + 32} y="77" textAnchor="middle" className="fill-slate-700 font-mono text-[10.5px] font-bold">
            {a.res}
          </text>
          <TestTube x={a.x} y={102} w={64} h={190} fillRatio={0.6} liquidColor={a.col} ticks>
            {k > 0.05 && k < 0.95 && <circle cx="32" cy="48" r="3.5" fill={a.col} stroke="#64748b" className="ch01-drip" />}
          </TestTube>
          <text x={a.x + 32} y="342" textAnchor="middle" className="fill-slate-600 text-[12px] font-semibold">
            {a.label}
          </text>
        </g>
      ))}
    </LabCanvas>
  );
}

// CH02-SIM-03: Olfactory Indicator Lab (Activity 2.2)
export function Sim03Olfactory({ preset, values }) {
  const m = clamp01((values.medium ?? 50) / 100);
  const isBase = m > 0.62;
  const isAcid = m < 0.38;
  const labels = { onion: 'Onion Cloth Strip', vanilla: 'Vanilla Essence', clove: 'Clove Oil' };

  return (
    <LabCanvas>
      <Beaker
        x={170}
        y={144}
        w={150}
        h={176}
        fillRatio={0.44}
        liquidColor={isAcid ? '#fee2e2' : isBase ? '#dbeafe' : '#f1f5f9'}
        label={labels[preset || 'onion']}
      >
        <rect
          x="44"
          y="78"
          width="62"
          height="78"
          rx="6"
          fill={preset === 'onion' ? '#f5d0fe' : preset === 'vanilla' ? '#fef3c7' : '#fed7aa'}
          stroke="#64748b"
          strokeWidth="1.4"
        />
        {preset === 'onion' && (
          <g opacity="0.45" stroke="#a21caf" strokeWidth="1">
            <line x1="52" y1="92" x2="98" y2="92" />
            <line x1="52" y1="112" x2="98" y2="112" />
            <line x1="52" y1="132" x2="98" y2="132" />
          </g>
        )}
      </Beaker>

      {!isBase ? (
        <GasPlume
          x={208}
          y={44}
          width={74}
          height={82}
          intensity={0.85}
          color={preset === 'onion' ? '#d946ef' : preset === 'vanilla' ? '#f59e0b' : '#b45309'}
          kind="steam"
          label="Odour Signal (Illustrative)"
        />
      ) : (
        <g transform="translate(245, 78)">
          <rect x="-86" y="-14" width="172" height="28" rx="14" fill="#eff6ff" stroke="#93c5fd" />
          <text x="0" y="4" textAnchor="middle" className="fill-blue-800 text-[11px] font-bold">
            Odour Undetectable in Base
          </text>
        </g>
      )}

      <g transform="translate(382, 134)">
        <rect x="0" y="0" width="210" height="96" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="105" y="38" textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">
          {isAcid ? 'Acidic Medium' : isBase ? 'Basic Medium' : 'Neutral Control'}
        </text>
        <text x="105" y="64" textAnchor="middle" className="fill-teal-700 text-[11px] font-semibold">
          {isBase ? 'Characteristic odour masked' : 'Characteristic odour retained'}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH02-SIM-04: Zinc with Acids & Bases Lab (Activities 2.3–2.4)
export function Sim04ZincAcidBase({ preset, values }) {
  const r = clamp01((values.reaction ?? 45) / 100);
  const label = preset === 'naoh' ? 'Zn + 2NaOH → Na₂ZnO₂ + H₂' : preset === 'h2so4' ? 'Zn + H₂SO₄' : 'Zn + 2HCl';

  return (
    <LabCanvas>
      <ConicalFlask
        x={96}
        y={152}
        w={136}
        h={168}
        fillRatio={0.54}
        liquidColor={preset === 'naoh' ? '#e0e7ff' : '#bae6fd'}
        cork
        ripple={r > 0.08}
        label={label}
      >
        {[40, 58, 76, 92].map((zx, i) => (
          <polygon key={i} points={`${zx},158 ${zx + 10},151 ${zx + 14},160 ${zx + 4},163`} fill="#94a3b8" stroke="#475569" />
        ))}
        <BubbleStream x={34} y={108} width={68} height={48} intensity={r} />
      </ConicalFlask>

      <path d="M 164 152 L 164 96 L 346 96 L 346 286" fill="none" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />

      <Beaker x={294} y={248} w={106} h={74} fillRatio={0.62} liquidColor="#99f6e4" label="Soap Solution">
        <BubbleStream x={18} y={24} width={70} height={40} intensity={r} />
      </Beaker>

      {r > 0.06 &&
        SEED_POINTS.slice(0, Math.ceil(r * 5)).map(([px, py], i) => (
          <g key={i} className="ch01-bubble-rise" style={{ '--ch01-delay': `${-i * 0.35}s` }}>
            <circle cx={322 + px * 48} cy={146 + py * 88} r={9 + (i % 2) * 3} fill="#fef9c3" stroke="#f59e0b" />
            <text x={322 + px * 48} y={149 + py * 88} textAnchor="middle" className="fill-amber-900 font-mono text-[8px] font-bold">
              H₂
            </text>
          </g>
        ))}

      <ZoomInset x={516} y={144} r={76} title="Virtual Pop Test" borderColor="#d97706" targetX={348} targetY={184}>
        <text x="0" y="-12" textAnchor="middle" className="fill-amber-800 font-mono text-[13px] font-bold">
          H₂(g) Evolved
        </text>
        <text x="0" y="14" textAnchor="middle" className="fill-slate-600 text-[10.5px] font-semibold">
          {r > 0.1 ? 'Virtual Pop Sound ✓' : 'Increase Drive'}
        </text>
      </ZoomInset>
    </LabCanvas>
  );
}

// CH02-SIM-05: Carbonate, Acid & Limewater Lab (Activity 2.5)
export function Sim05CarbonateLimewater({ preset, values }) {
  const co2 = clamp01((values.co2 ?? 35) / 100);
  const milky = co2 < 0.55 ? clamp01(co2 / 0.45) : clamp01(1 - (co2 - 0.55) / 0.4);
  const limeCol = lerpColor('#e0f2fe', '#ffffff', milky);

  return (
    <LabCanvas>
      <TestTube
        x={124}
        y={130}
        w={68}
        h={190}
        fillRatio={0.52}
        liquidColor="#bae6fd"
        ticks
        label={preset === 'nahco3' ? 'NaHCO₃ + HCl' : 'Na₂CO₃ + HCl'}
      >
        <ParticleCluster x={16} y={154} width={36} height={22} count={8} color="#ffffff" strokeColor="#94a3b8" radius={3} motion="none" />
        <BubbleStream x={10} y={96} width={48} height={68} intensity={co2 > 0.03 ? Math.max(0.15, co2) : 0} />
      </TestTube>

      {/* Rubber cork sealing test tube */}
      <path d="M 128 122 L 188 122 L 183 138 L 133 138 Z" fill="url(#cork-grad)" stroke="#451a03" strokeWidth="1.4" />
      <path d="M 158 126 L 158 78 L 418 78 L 418 286" fill="none" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />

      <Beaker
        x={354}
        y={152}
        w={130}
        h={168}
        fillRatio={0.62}
        liquidColor={limeCol}
        liquidOpacity={0.65 + milky * 0.3}
        tickLabels
        label={co2 < 0.12 ? 'Limewater Ca(OH)₂' : co2 < 0.58 ? 'Milky CaCO₃(s)↓' : 'Excess CO₂ → Ca(HCO₃)₂'}
      >
        <BubbleStream x={24} y={88} width={82} height={68} intensity={co2} />
      </Beaker>

      {co2 >= 0.12 && (
        <g transform="translate(419, 108)">
          <rect x="-86" y="-14" width="172" height="28" rx="14" fill="#f0fdfa" stroke="#5eead4" />
          <text x="0" y="4" textAnchor="middle" className="fill-teal-800 font-mono text-[10.5px] font-bold">
            {co2 < 0.58 ? 'CaCO₃↓ Milky Precipitate' : 'Ca(HCO₃)₂ (Soluble Clear)'}
          </text>
        </g>
      )}
    </LabCanvas>
  );
}

// CH02-SIM-06: Neutralisation Colour Change Lab (Activity 2.6)
export function Sim06Neutralisation({ values }) {
  const acid = clamp01((values.acidAdded ?? 20) / 100);
  const base = clamp01((values.baseAdded ?? 0) / 100);
  const excessBase = 0.38 + base * 0.75 - acid * 0.95;
  const pinkStrength = clamp01(excessBase / 0.38);
  const solCol = lerpColor('#e0f2fe', '#ec4899', pinkStrength);

  return (
    <LabCanvas>
      {/* Animated dropper above flask */}
      <g transform="translate(218, 44)">
        <rect x="6" y="0" width="16" height="44" rx="4" fill="#bae6fd" stroke="#64748b" strokeWidth="1.5" />
        <polygon points="8,44 20,44 16,60 12,60" fill="#e0f2fe" stroke="#64748b" strokeWidth="1.2" />
        {(acid > 0.05 || base > 0.05) && (
          <circle cx="14" cy="70" r="3.8" fill={base > acid ? '#f472b6' : '#38bdf8'} className="ch01-drip" />
        )}
      </g>

      <ConicalFlask
        x={160}
        y={144}
        w={144}
        h={176}
        fillRatio={clamp01(0.38 + acid * 0.25 + base * 0.22)}
        liquidColor={solCol}
        liquidOpacity={0.78}
        ripple={acid > 0.05 || base > 0.05}
        label={pinkStrength > 0.15 ? 'Basic · Phenolphthalein Pink' : 'Neutralised · Colourless'}
      >
        <IonBadge x={44} y={136} symbol="Na" charge="+" r={10} color="#7c3aed" bgColor="#f3e8ff" textColor="#5b21b6" />
        <IonBadge x={100} y={138} symbol="Cl" charge="⁻" r={10} color="#0d9488" bgColor="#ccfbf1" textColor="#115e59" />
        {excessBase > 0.05 ? (
          <IonBadge x={72} y={118} symbol="OH" charge="⁻" r={10} color="#2563eb" bgColor="#dbeafe" textColor="#1e3a8a" />
        ) : excessBase < -0.1 ? (
          <IonBadge x={72} y={118} symbol="H₃O" charge="+" r={10} color="#dc2626" bgColor="#fee2e2" textColor="#991b1b" />
        ) : null}
      </ConicalFlask>

      <g transform="translate(368, 126)">
        <rect x="0" y="0" width="224" height="104" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="112" y="36" textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
          HCl + NaOH → NaCl + H₂O
        </text>
        <text x="112" y="64" textAnchor="middle" className={`text-[11.5px] font-bold ${pinkStrength > 0.15 ? 'fill-pink-700' : 'fill-teal-700'}`}>
          {pinkStrength > 0.15 ? 'Excess OH⁻ → Pink Indicator' : excessBase < -0.1 ? 'Excess H⁺ → Colourless' : 'Indicator Transition Reached'}
        </text>
        <text x="112" y="86" textAnchor="middle" className="fill-slate-500 text-[10px]">
          Endpoint marks pH transition
        </text>
      </g>
    </LabCanvas>
  );
}
