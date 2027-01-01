import { Beaker, LabCanvas, ParticleCluster, TestTube, WatchGlass } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerpColor } from '../../Chapter01/sims/labMath';
import { C10S_PHOTOS } from '../../shared/scenePhotos';

// CH03-SIM-23: Corrosion of Iron, Copper & Silver (Section 3.5)
export function Sim23Corrosion({ preset, values }) {
  const k = clamp01((values.exposure ?? 65) / 100);
  const cfg = {
    iron: {
      base: '#64748b',
      coat: '#b45309',
      title: 'Iron Nail → Brown Flaky Rust',
      product: 'Fe₂O₃·xH₂O (Hydrated Oxide)',
      agent: 'Moist Air (O₂ + H₂O)',
    },
    copper: {
      base: '#ea580c',
      coat: '#10b981',
      title: 'Copper Vessel → Green Patina',
      product: 'CuCO₃·Cu(OH)₂ (Basic Carbonate)',
      agent: 'Moist CO₂ + O₂',
    },
    silver: {
      base: '#e2e8f0',
      coat: '#1e293b',
      title: 'Silver Spoon → Black Tarnish',
      product: 'Ag₂S (Silver Sulphide)',
      agent: 'Trace H₂S in Air',
    },
  }[preset || 'iron'];

  const surfCol = lerpColor(cfg.base, cfg.coat, k);

  return (
    <LabCanvas>
      {/* Specimen resting on grounded bench pad / watch glass */}
      <WatchGlass x={226} y={308} w={204} h={24} fillColor={preset === 'copper' ? '#f8fafc' : undefined} label={cfg.title} />
      {preset === 'iron' && (
        <g>
          <rect x="116" y="76" width="218" height="172" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <image href={C10S_PHOTOS.nailsRust} x="124" y="84" width="202" height="142" preserveAspectRatio="xMidYMid meet" />
          <text x="225" y="239" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">
            Real rusted iron nails
          </text>
        </g>
      )}
      {preset === 'iron' ? (
        <g transform="translate(226, 296)">
          <rect x="-86" y="-12" width="12" height="24" rx="2" fill={surfCol} stroke="#334155" strokeWidth="1.5" />
          <polygon points="-74,-7 78,-5 96,0 78,5 -74,7" fill={surfCol} stroke="#334155" strokeWidth="1.5" />
          {k > 0.25 && (
            <ParticleCluster x={-64} y={-14} width={132} height={28} count={Math.ceil(k * 9)} color="#b45309" strokeColor="#78350f" radius={3} shape="flake" motion="none" />
          )}
        </g>
      ) : preset === 'copper' ? (
        <g transform="translate(226, 268)">
          <path d="M -56 -40 L 56 -40 L 44 42 L -44 42 Z" fill={cfg.base} stroke="#7c2d12" strokeWidth="2" />
          <path d="M -56 -40 L 56 -40 L 52 -10 L -52 -10 Z" fill={surfCol} opacity="0.92" />
        </g>
      ) : (
        <g transform="translate(226, 294)">
          <ellipse cx="-52" cy="0" rx="34" ry="18" fill={surfCol} stroke="#475569" strokeWidth="1.8" />
          <rect x="-18" y="-5" width="106" height="10" rx="5" fill={surfCol} stroke="#475569" strokeWidth="1.8" />
        </g>
      )}

      <g transform="translate(358, 118)">
        <rect x="0" y="0" width="244" height="122" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="122" y="34" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">{cfg.agent}</text>
        <text x="122" y="66" textAnchor="middle" className="fill-slate-700 font-mono text-[10.5px] font-bold">{cfg.product}</text>
        <text x="122" y="94" textAnchor="middle" className="fill-slate-400 text-[10px]">Qualitative time-lapse</text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-24: Conditions Required for Rusting (Activity 3.14; Fig. 3.13)
export function Sim24RustConditions({ values }) {
  const k = clamp01((values.days ?? 75) / 100);
  const rustNail = lerpColor('#94a3b8', '#b45309', k);

  return (
    <LabCanvas>
      {/* Grounded test-tube rack on bench y=322 */}
      <line x1="86" y1="264" x2="86" y2="322" stroke="#475569" strokeWidth="4" />
      <line x1="554" y1="264" x2="554" y2="322" stroke="#475569" strokeWidth="4" />
      <rect x="82" y="256" width="476" height="9" rx="3" fill="#64748b" />

      {/* Tube A: Open to Air + Water (Rusts) */}
      <text x="138" y="98" textAnchor="middle" className="fill-sky-700 font-mono text-[9.5px] font-bold">↓ Air (O₂)</text>
      <TestTube x={104} y={114} w={68} h={188} fillRatio={0.56} liquidColor="#bae6fd" ticks>
        <rect x="29" y="68" width="10" height="100" rx="4" fill={rustNail} stroke="#334155" />
      </TestTube>
      <text x="138" y="342" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">A: Air + Water (Rusts)</text>

      {/* Tube B: Rubber Cork + Oil Layer + Boiled Water (No O₂) */}
      <TestTube x={286} y={114} w={68} h={188} fillRatio={0.56} liquidColor="#e0f2fe" ticks>
        <path d="M 4 -8 L 64 -8 L 60 8 L 8 8 Z" fill="url(#cork-grad)" stroke="#451a03" />
        <rect x="5" y="76" width="58" height="12" rx="2" fill="#facc15" fillOpacity="0.85" />
        <rect x="29" y="94" width="10" height="78" rx="4" fill="#94a3b8" stroke="#334155" />
      </TestTube>
      <text x="320" y="342" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">B: Boiled + Oil (No O₂)</text>

      {/* Tube C: Rubber Cork + Dry Air + CaCl₂ (No Moisture) */}
      <TestTube x={468} y={114} w={68} h={188} fillRatio={0} liquidColor="#f8fafc" ticks>
        <path d="M 4 -8 L 64 -8 L 60 8 L 8 8 Z" fill="url(#cork-grad)" stroke="#451a03" />
        <ParticleCluster x={12} y={154} width={44} height={20} count={8} color="#ffffff" strokeColor="#64748b" radius={3} motion="none" />
        <rect x="29" y="64" width="10" height="82" rx="4" fill="#94a3b8" stroke="#334155" />
      </TestTube>
      <text x="502" y="342" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">C: Dry CaCl₂ (No H₂O)</text>

      <text x="320" y="64" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
        Idealised NCERT Control Tubes · Virtual Accelerated Time
      </text>
    </LabCanvas>
  );
}

// CH03-SIM-25: Corrosion Prevention & Galvanising Lab (Section 3.5.1)
export function Sim25GalvanisingScratch({ preset, values }) {
  const k = clamp01((values.time ?? 70) / 100);
  const isGalv = preset === 'galv_scratch';
  const isIntact = preset === 'barrier';

  return (
    <LabCanvas>
      {/* Cross-section steel base */}
      <rect x="130" y="218" width="380" height="102" rx="8" fill="#64748b" stroke="#334155" strokeWidth="2" />
      <text x="320" y="276" textAnchor="middle" className="fill-white font-mono text-[13px] font-bold">
        Steel / Iron Base (Fe)
      </text>

      {isIntact ? (
        <rect x="130" y="196" width="380" height="22" rx="6" fill="#2563eb" stroke="#1e40af" strokeWidth="1.5" />
      ) : (
        <g>
          <rect x="130" y="196" width="166" height="22" rx="4" fill={isGalv ? '#cbd5e1' : '#2563eb'} stroke="#334155" strokeWidth="1.5" />
          <rect x="344" y="196" width="166" height="22" rx="4" fill={isGalv ? '#cbd5e1' : '#2563eb'} stroke="#334155" strokeWidth="1.5" />
          {/* Moisture & O2 entering V-scratch */}
          <text x="320" y="176" textAnchor="middle" className="fill-sky-700 font-mono text-[10px] font-bold">H₂O + O₂ ↓</text>
          {isGalv ? (
            <g>
              <rect x="296" y="214" width="48" height="10" rx="3" fill="#e2e8f0" opacity={1 - k * 0.4} />
              <text x="272" y="186" textAnchor="middle" className="fill-teal-800 font-mono text-[9.5px] font-bold">Zn→Zn²⁺</text>
              <text x="368" y="186" textAnchor="middle" className="fill-teal-800 font-mono text-[9.5px] font-bold">Protects Fe ✓</text>
            </g>
          ) : (
            <ellipse cx="320" cy="222" rx={14 + k * 28} ry={8 + k * 14} fill="#b45309" opacity={0.3 + k * 0.65} />
          )}
        </g>
      )}

      <rect x="148" y="96" width="344" height="44" rx="14" fill={isGalv || isIntact ? '#ecfdf5' : '#fff1f2'} stroke={isGalv || isIntact ? '#10b981' : '#fda4af'} />
      <text x="320" y="123" textAnchor="middle" className={`text-[12px] font-bold ${isGalv || isIntact ? 'fill-emerald-800' : 'fill-rose-700'}`}>
        {isIntact
          ? 'Intact Barrier Coating Blocks Air & Moisture'
          : isGalv
            ? 'Zinc Sacrifices First (Zn > Fe) · Exposed Steel Protected'
            : 'Scratch Exposes Iron → Rust Spreads Under Paint'}
      </text>
    </LabCanvas>
  );
}

// CH03-SIM-26: Alloys, Composition & Gold Carat (Section 3.5.1)
export function Sim26AlloysCarat({ preset, values }) {
  if (preset === 'gold_carat') {
    const carat = Math.round(values.carat ?? 22);
    const pct = ((carat / 24) * 100).toFixed(1);
    return (
      <LabCanvas showBench={false}>
        <text x="320" y="88" textAnchor="middle" className="fill-slate-800 text-[14px] font-bold">
          {carat}-Carat Gold: {carat} parts Au + {24 - carat} parts Cu/Ag ({pct}% Gold)
        </text>
        <g transform="translate(80, 146)">
          {Array.from({ length: 24 }).map((_, i) => (
            <rect
              key={i}
              x={i * 20}
              y="0"
              width="17"
              height="68"
              rx="4"
              fill={i < carat ? '#facc15' : '#d97706'}
              stroke="#78350f"
              strokeWidth="1"
            />
          ))}
        </g>
        <text x="320" y="266" textAnchor="middle" className="fill-teal-800 text-[12px] font-semibold">
          {carat === 24 ? 'Pure 24K Gold is too soft for everyday jewellery' : `${carat}K alloy increases hardness while keeping lustre`}
        </text>
      </LabCanvas>
    );
  }

  const alloys = {
    steel: { name: 'Stainless Steel', comp: 'Fe + Ni + Cr (+ C)', prop: 'Hard & rust-resistant (atoms disrupt slip)', host: '#64748b', guest: '#0f766e' },
    brass: { name: 'Brass', comp: 'Cu + Zn', prop: 'Corrosion-resistant, lower conductivity than pure Cu', host: '#ea580c', guest: '#94a3b8' },
    bronze: { name: 'Bronze', comp: 'Cu + Sn', prop: 'Hard, low friction — coins & statues', host: '#ea580c', guest: '#cbd5e1' },
    solder: { name: 'Solder', comp: 'Pb + Sn (Text Example)', prop: 'Low melting point — joins electrical wires', host: '#475569', guest: '#cbd5e1' },
  }[preset || 'steel'];

  return (
    <LabCanvas showBench={false}>
      {/* Atomic alloy packing grid on left */}
      <g transform="translate(116, 126)">
        <text x="64" y="-16" textAnchor="middle" className="fill-slate-600 font-mono text-[10.5px] font-bold">Atomic Alloy Grid</text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => {
            const isGuest = (r === 1 && c === 1) || (r === 0 && c === 3) || (r === 2 && c === 2);
            return (
              <circle
                key={`${r}-${c}`}
                cx={20 + c * 30}
                cy={16 + r * 32}
                r={isGuest ? 10 : 13}
                fill={isGuest ? alloys.guest : alloys.host}
                stroke="#334155"
                strokeWidth="1.2"
              />
            );
          })
        )}
      </g>

      <g transform="translate(296, 112)">
        <rect x="0" y="0" width="286" height="136" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="143" y="38" textAnchor="middle" className="fill-teal-800 text-[15px] font-bold">{alloys.name}</text>
        <text x="143" y="72" textAnchor="middle" className="fill-slate-800 font-mono text-[12.5px] font-bold">
          Composition: {alloys.comp}
        </text>
        <text x="143" y="106" textAnchor="middle" className="fill-slate-600 text-[11px]">{alloys.prop}</text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-27: Metals & Non-metals Master Laboratory (Visual Mini-Benches + Synthesis)
export function Sim27MasterLab({ preset }) {
  const k = 0.85;
  const cases = {
    mystery_a: { c1: 'Lustrous dark crystal', c2: 'Non-conductor (Non-metal)', ans: 'Iodine (I₂ Exception)', col: '#7e22ce', kind: 'crystal' },
    mystery_b: { c1: 'Oxide dissolves in HCl & NaOH', c2: 'Extracted via electrolysis', ans: 'Aluminium (Al · Al₂O₃)', col: '#cbd5e1', kind: 'amphoteric' },
    mystery_c: { c1: 'Displaces Cu from CuSO₄', c2: 'Rusts in air + moisture', ans: 'Iron (Fe · Rusts)', col: '#b45309', kind: 'displace' },
    mystery_d: { c1: 'Carbonate calcines → CO₂↑', c2: 'Oxide reduced with Carbon', ans: 'Zinc (ZnCO₃ → ZnO → Zn)', col: '#94a3b8', kind: 'carbonate' },
  }[preset || 'mystery_a'];

  return (
    <LabCanvas>
      {/* Left visual evidence apparatus */}
      {cases.kind === 'crystal' ? (
        <WatchGlass x={168} y={308} w={152} h={24} fillColor={cases.col} particles={10} particleColor="#9333ea" label="Mystery Sample" />
      ) : cases.kind === 'displace' ? (
        <Beaker x={106} y={142} w={132} h={178} fillRatio={0.62} liquidColor={lerpColor('#0284c7', '#86efac', k)} label="CuSO₄ Test" />
      ) : (
        <Beaker x={106} y={142} w={132} h={178} fillRatio={0.58} liquidColor="#f0fdfa" label="Evidence Test">
          <ParticleCluster x={24} y={142} width={84} height={20} count={Math.round((1 - k * 0.8) * 10)} color={cases.col} strokeColor="#475569" radius={3.5} motion="none" />
        </Beaker>
      )}

      {/* Right synthesis deduction panel */}
      <g transform="translate(278, 92)">
        <rect x="0" y="0" width="322" height="184" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="161" y="40" textAnchor="middle" className="fill-teal-800 font-mono text-[12px] font-bold">
          Clue 1: {cases.c1}
        </text>
        <text x="161" y="76" textAnchor="middle" className="fill-slate-700 font-mono text-[11.5px] font-bold" opacity={k > 0.3 ? 1 : 0.25}>
          Clue 2: {cases.c2}
        </text>
        <rect x="22" y="106" width="278" height="48" rx="12" fill={k > 0.65 ? '#ecfdf5' : '#f1f5f9'} stroke={k > 0.65 ? '#10b981' : '#cbd5e1'} />
        <text x="161" y="135" textAnchor="middle" className={`font-mono text-[12.5px] font-bold ${k > 0.65 ? 'fill-emerald-800' : 'fill-slate-500'}`}>
          {k > 0.65 ? `✓ ${cases.ans}` : 'Advance slider to deduce identity'}
        </text>
      </g>
    </LabCanvas>
  );
}
