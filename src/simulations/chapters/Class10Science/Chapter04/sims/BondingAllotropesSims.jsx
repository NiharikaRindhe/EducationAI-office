import { Beaker, IonBadge, LabCanvas, ParticleCluster, WatchGlass } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp } from '../../Chapter01/sims/labMath';
import { C10S_PHOTOS } from '../../shared/scenePhotos';

// CH04-SIM-01: Carbon in Everyday Materials (Activity 4.1)
export function Sim01EverydayCarbon({ preset }) {
  const cfg = {
    food: { name: 'Bread, Sugar & Cotton Cloth', cls: 'Carbon Compounds (Organic)', ex: 'Carbohydrates, Cellulose', isC: true, col: '#fef3c7' },
    plastic: { name: 'Plastic Bottle & Medicines', cls: 'Synthetic Carbon Polymers', ex: 'Polythene (C₂H₄)ₙ, Aspirin', isC: true, col: '#dbeafe' },
    metal: { name: 'Steel Spoon & Copper Vessel', cls: 'Metals / Alloys', ex: 'Fe (+ minor C), Cu (No organic C)', isC: false, col: '#cbd5e1' },
    glass: { name: 'Glass Tumbler & Clay Pot', cls: 'Non-carbon Minerals', ex: 'Silicates (SiO₂) — No organic C', isC: false, col: '#e0f2fe' },
  }[preset || 'food'];

  return (
    <LabCanvas>
      <WatchGlass x={200} y={308} w={172} h={24} fillColor={cfg.col} particles={cfg.isC ? 8 : 0} particleColor="#334155" label={cfg.name} />
      {preset === 'food' && <rect x="154" y="274" width="92" height="28" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />}
      {preset === 'plastic' && <rect x="176" y="252" width="48" height="50" rx="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />}
      {preset === 'metal' && <rect x="160" y="266" width="80" height="36" rx="6" fill="#94a3b8" stroke="#334155" strokeWidth="1.8" />}
      {preset === 'glass' && <polygon points="170,256 230,256 220,302 180,302" fill="#e0f2fe" stroke="#64748b" strokeWidth="1.8" />}

      <g transform="translate(346, 102)">
        <rect x="0" y="0" width="246" height="154" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="123" y="34" textAnchor="middle" className="fill-teal-800 text-[12.5px] font-bold">{cfg.cls}</text>
        <rect x="22" y="52" width="202" height="32" rx="16" fill={cfg.isC ? '#ecfdf5' : '#f1f5f9'} stroke={cfg.isC ? '#10b981' : '#cbd5e1'} />
        <text x="123" y="72" textAnchor="middle" className={`font-mono text-[11px] font-bold ${cfg.isC ? 'fill-emerald-800' : 'fill-slate-700'}`}>
          {cfg.isC ? 'Contains Carbon Framework ✓' : 'Primarily Non-carbon Base'}
        </text>
        <text x="123" y="114" textAnchor="middle" className="fill-slate-700 font-mono text-[10.5px] font-semibold">{cfg.ex}</text>
        <text x="123" y="138" textAnchor="middle" className="fill-slate-400 text-[9.5px]">Composite items can span groups</text>
      </g>
    </LabCanvas>
  );
}

// CH04-SIM-02: Carbon Tetravalency & Methane Bonding (4.1)
export function Sim02TetravalencyMethane({ preset, values }) {
  const k = clamp01((values.share ?? 75) / 100);

  if (preset === 'shells') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(200, 178)">
          <circle cx="0" cy="0" r="42" fill="none" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="4 3" />
          <circle cx="0" cy="0" r="78" fill="none" stroke="#0f766e" strokeWidth="2.2" strokeDasharray="4 3" />
          <text x="46" y="-6" className="fill-slate-400 font-mono text-[9px] font-bold">K(2)</text>
          <text x="82" y="-6" className="fill-teal-700 font-mono text-[9px] font-bold">L(4)</text>
          {[0, 1].map((i) => {
            const a = i * Math.PI;
            return <circle key={`k-${i}`} cx={Math.cos(a) * 42} cy={Math.sin(a) * 42} r="4.5" fill="#0284c7" />;
          })}
          {[0, 1, 2, 3].map((i) => {
            const a = (i * Math.PI) / 2;
            return <circle key={`l-${i}`} cx={Math.cos(a) * 78} cy={Math.sin(a) * 78} r="5" fill="#f59e0b" />;
          })}
          <circle cx="0" cy="0" r="20" fill="#334155" />
          <text x="0" y="5" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">C (2,4)</text>
        </g>

        <g transform="translate(346, 88)">
          <rect x="0" y="0" width="252" height="184" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="126" y="34" textAnchor="middle" className="fill-teal-800 text-[12.5px] font-bold">Why Carbon Shares 4 e⁻</text>
          <rect x="18" y="52" width="216" height="32" rx="10" fill="#fff1f2" stroke="#fda4af" />
          <text x="126" y="72" textAnchor="middle" className="fill-rose-700 font-mono text-[10.5px] font-bold">Gain 4e⁻ (C⁴⁻): 6p⁺ cannot hold 10e⁻</text>
          <rect x="18" y="94" width="216" height="32" rx="10" fill="#fff1f2" stroke="#fda4af" />
          <text x="126" y="114" textAnchor="middle" className="fill-rose-700 font-mono text-[10.5px] font-bold">Lose 4e⁻ (C⁴⁺): Huge energy cost</text>
          <rect x="18" y="136" width="216" height="32" rx="10" fill="#ecfdf5" stroke="#10b981" />
          <text x="126" y="156" textAnchor="middle" className="fill-emerald-800 font-mono text-[11px] font-bold">Shares 4 Pairs → Covalent ✓</text>
        </g>
      </LabCanvas>
    );
  }

  // CH4 shared electron pairs & tetrahedral-projected methane view
  const hDist = lerp(112, 66, k);
  const dirs = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ];
  return (
    <LabCanvas showBench={false}>
      <g transform="translate(216, 174)">
        {dirs.map(([dx, dy], idx) => (
          <g key={idx}>
            <line x1={dx * 22} y1={dy * 22} x2={dx * (hDist - 16)} y2={dy * (hDist - 16)} stroke="#64748b" strokeWidth={k > 0.65 ? 3.5 : 1.5} strokeDasharray={k > 0.65 ? undefined : '4 3'} />
            {/* Shared electron pair dots midway */}
            <circle cx={dx * 42 - dy * 4} cy={dy * 42 + dx * 4} r="3.5" fill="#f59e0b" />
            <circle cx={dx * 42 + dy * 4} cy={dy * 42 - dx * 4} r="3.5" fill="#0f766e" />
            <circle cx={dx * hDist} cy={dy * hDist} r="17" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
            <text x={dx * hDist} y={dy * hDist + 4} textAnchor="middle" className="fill-sky-900 font-mono text-[12px] font-bold">H</text>
          </g>
        ))}
        <circle cx="0" cy="0" r="24" fill="#334155" />
        <text x="0" y="5" textAnchor="middle" className="fill-white font-mono text-[14px] font-bold">C</text>
      </g>

      <g transform="translate(382, 118)">
        <rect x="0" y="0" width="214" height="114" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="107" y="38" textAnchor="middle" className="fill-teal-800 font-mono text-[14px] font-bold">Methane (CH₄)</text>
        <text x="107" y="66" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">C completes Octet (8 e⁻)</text>
        <text x="107" y="88" textAnchor="middle" className="fill-slate-600 text-[11px]">Each H completes Duplet (2 e⁻)</text>
      </g>
    </LabCanvas>
  );
}

// CH04-SIM-03: Covalent Bond & Electron-Dot Builder
export function Sim03CovalentDotBuilder({ preset }) {
  const cfg = {
    h2: { a: 'H', b: 'H', order: 1, loneA: 0, loneB: 0, struct: 'H—H', note: '1 Shared Pair (Single Bond)' },
    cl2: { a: 'Cl', b: 'Cl', order: 1, loneA: 3, loneB: 3, struct: 'Cl—Cl', note: '1 Shared Pair + Lone Pairs' },
    o2: { a: 'O', b: 'O', order: 2, loneA: 2, loneB: 2, struct: 'O=O', note: '2 Shared Pairs (Double Bond)' },
    n2: { a: 'N', b: 'N', order: 3, loneA: 1, loneB: 1, struct: 'N≡N', note: '3 Shared Pairs (Triple Bond)' },
  }[preset || 'o2'];

  if (preset === 'h2o' || preset === 'nh3') {
    const isWater = preset === 'h2o';
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 166)">
          <circle cx="0" cy="0" r="28" fill={isWater ? '#ef4444' : '#3b82f6'} opacity="0.16" stroke={isWater ? '#dc2626' : '#2563eb'} strokeWidth="2" />
          <text x="0" y="6" textAnchor="middle" className="fill-slate-800 font-mono text-[18px] font-bold">
            {isWater ? 'O' : 'N'}
          </text>
          {/* Lone pairs visible on central atom */}
          <circle cx="-6" cy="-34" r="3.2" fill="#0f766e" />
          <circle cx="6" cy="-34" r="3.2" fill="#0f766e" />
          {isWater && (
            <g>
              <circle cx="-6" cy="34" r="3.2" fill="#0f766e" />
              <circle cx="6" cy="34" r="3.2" fill="#0f766e" />
            </g>
          )}
          {/* Attached H atoms showing both shared dot pair & bond */}
          {(isWater ? [[-76, 26], [76, 26]] : [[-76, 26], [76, 26], [0, 76]]).map(([hx, hy], idx) => (
            <g key={idx}>
              <line x1={hx * 0.36} y1={hy * 0.36} x2={hx * 0.72} y2={hy * 0.72} stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
              <circle cx={hx * 0.54 - 4} cy={hy * 0.54} r="3.5" fill="#f59e0b" />
              <circle cx={hx * 0.54 + 4} cy={hy * 0.54} r="3.5" fill="#0f766e" />
              <circle cx={hx} cy={hy} r="18" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
              <text x={hx} y={hy + 5} textAnchor="middle" className="fill-sky-900 font-mono text-[13px] font-bold">H</text>
            </g>
          ))}
        </g>
        <text x="320" y="302" textAnchor="middle" className="fill-teal-800 font-mono text-[12px] font-bold">
          {isWater ? 'H₂O (H—O—H): 2 Single Bonds + 2 Lone Pairs on O' : 'NH₃: 3 Single Bonds (N—H) + 1 Lone Pair on N'}
        </text>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 158)">
        <circle cx="-72" cy="0" r="30" fill="#f8fafc" stroke="#0f766e" strokeWidth="2" />
        <text x="-72" y="6" textAnchor="middle" className="fill-slate-800 font-mono text-[18px] font-bold">{cfg.a}</text>
        <circle cx="72" cy="0" r="30" fill="#f8fafc" stroke="#0f766e" strokeWidth="2" />
        <text x="72" y="6" textAnchor="middle" className="fill-slate-800 font-mono text-[18px] font-bold">{cfg.b}</text>

        {/* Lone pairs left/top/bottom (2 dots per non-bonding pair) */}
        {Array.from({ length: cfg.loneA }).map((_, i) => {
          const ang = Math.PI + (i - (cfg.loneA - 1) / 2) * 0.72;
          const cx = -72 + Math.cos(ang) * 40;
          const cy = Math.sin(ang) * 40;
          const px = -Math.sin(ang) * 4.5;
          const py = Math.cos(ang) * 4.5;
          return (
            <g key={`la-${i}`}>
              <circle cx={cx - px} cy={cy - py} r="3.4" fill="#64748b" />
              <circle cx={cx + px} cy={cy + py} r="3.4" fill="#64748b" />
            </g>
          );
        })}
        {Array.from({ length: cfg.loneB }).map((_, i) => {
          const ang = (i - (cfg.loneB - 1) / 2) * 0.72;
          const cx = 72 + Math.cos(ang) * 40;
          const cy = Math.sin(ang) * 40;
          const px = -Math.sin(ang) * 4.5;
          const py = Math.cos(ang) * 4.5;
          return (
            <g key={`lb-${i}`}>
              <circle cx={cx - px} cy={cy - py} r="3.4" fill="#64748b" />
              <circle cx={cx + px} cy={cy + py} r="3.4" fill="#64748b" />
            </g>
          );
        })}

        {/* Shared electron pairs shown together with structural bond cues */}
        {Array.from({ length: cfg.order }).map((_, i) => {
          const yOff = (i - (cfg.order - 1) / 2) * 14;
          return (
            <g key={i}>
              <line x1="-38" y1={yOff} x2="38" y2={yOff} stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
              <circle cx="-10" cy={yOff} r="4.2" fill="#f59e0b" />
              <circle cx="10" cy={yOff} r="4.2" fill="#0f766e" />
            </g>
          );
        })}
      </g>
      <text x="320" y="294" textAnchor="middle" className="fill-teal-800 font-mono text-[12.5px] font-bold">
        {cfg.struct} · {cfg.note}
      </text>
    </LabCanvas>
  );
}

// CH04-SIM-04: Covalent vs Ionic Properties (Table 4.1)
export function Sim04CovalentVsIonic({ preset }) {
  if (preset === 'table') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(88, 62)">
          <rect x="0" y="0" width="272" height="226" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="136" y="28" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
            Table 4.1 Melting Points (K)
          </text>
          {[
            ['CH₄ (Methane)', '90 K', 26, '#0284c7'],
            ['C₂H₅OH (Ethanol)', '156 K', 42, '#0284c7'],
            ['CHCl₃ (Chloroform)', '209 K', 56, '#0284c7'],
            ['CH₃COOH (Ethanoic)', '290 K', 76, '#0284c7'],
            ['NaCl (Ionic Ref.)', '1074 K', 164, '#d97706'],
          ].map(([name, mp, w, c], i) => (
            <g key={name} transform={`translate(16, ${48 + i * 34})`}>
              <text x="0" y="13" className="fill-slate-700 font-mono text-[9.5px] font-bold">{name}</text>
              <rect x="0" y="18" width={w} height="8" rx="4" fill={c} opacity="0.85" />
              <text x={w + 8} y="25" className="fill-slate-600 font-mono text-[9px] font-bold">{mp}</text>
            </g>
          ))}
        </g>

        <g transform="translate(390, 92)">
          <rect x="0" y="0" width="186" height="164" rx="14" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.5" />
          <text x="93" y="34" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">
            Weak Intermolecular Forces
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${44 + i * 50}, ${96 + (i % 2) * 18})`}>
              <circle cx="-7" cy="0" r="6" fill="#334155" />
              <circle cx="7" cy="0" r="5" fill="#38bdf8" />
            </g>
          ))}
          <text x="93" y="144" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
            Molecules separate, not bonds!
          </text>
        </g>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas>
      <Beaker x={118} y={144} w={152} h={176} fillRatio={0.62} liquidColor="#e0f2fe" label="Ethanol / Sugar(aq) · Poor">
        <ParticleCluster x={28} y={96} width={96} height={58} count={6} color="#94a3b8" strokeColor="#475569" radius={4} motion="oscillate" />
      </Beaker>
      <Beaker x={370} y={144} w={152} h={176} fillRatio={0.62} liquidColor="#bae6fd" label="NaCl(aq) · Conducts">
        <IonBadge x={48} y={108} symbol="Na" charge="+" r={10} color="#7c3aed" bgColor="#f3e8ff" textColor="#5b21b6" />
        <IonBadge x={106} y={124} symbol="Cl" charge="⁻" r={10} color="#10b981" bgColor="#d1fae5" textColor="#065f46" />
      </Beaker>
      <text x="194" y="102" textAnchor="middle" className="fill-slate-500 font-mono text-[11px] font-bold">No Free Ions → Bulb Off</text>
      <text x="446" y="102" textAnchor="middle" className="fill-amber-700 font-mono text-[11px] font-bold">Mobile Ions → Bulb Glows</text>
    </LabCanvas>
  );
}

// CH04-SIM-05: Allotropes of Carbon (Diamond, Graphite, C60)
export function Sim05Allotropes({ preset, values }) {
  const k = clamp01((values.slide ?? 50) / 100);

  if (preset === 'diamond') {
    return (
      <LabCanvas showBench={false}>
        <g>
          <rect x="46" y="48" width="276" height="248" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <image href={C10S_PHOTOS.diamondLattice} x="56" y="58" width="256" height="208" preserveAspectRatio="xMidYMid meet" />
          <text x="184" y="282" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">
            3D Cubic Diamond Lattice (Public domain)
          </text>
        </g>
        <g transform="translate(352, 108)">
          <rect x="0" y="0" width="238" height="136" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="119" y="38" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">Diamond: 4 Bonds per C</text>
          <text x="119" y="68" textAnchor="middle" className="fill-slate-700 text-[11px]">Rigid 3D Tetrahedral Network</text>
          <text x="119" y="96" textAnchor="middle" className="fill-slate-500 text-[10.5px]">No free electrons → Electrical insulator</text>
          <text x="119" y="118" textAnchor="middle" className="fill-slate-400 text-[9.5px]">Hardest known natural substance</text>
        </g>
      </LabCanvas>
    );
  }

  if (preset === 'fullerene') {
    return (
      <LabCanvas showBench={false}>
        <g>
          <rect x="52" y="48" width="260" height="248" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <image href={C10S_PHOTOS.c60Fullerene} x="68" y="56" width="228" height="210" preserveAspectRatio="xMidYMid meet" />
          <text x="182" y="282" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">
            3D C₆₀ Cage Model (Public domain)
          </text>
        </g>
        <g transform="translate(342, 110)">
          <rect x="0" y="0" width="248" height="132" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="124" y="38" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">Buckminsterfullerene (C₆₀)</text>
          <text x="124" y="68" textAnchor="middle" className="fill-slate-700 text-[11px]">Football-like cage (12 pentagons, 20 hexagons)</text>
          <text x="124" y="96" textAnchor="middle" className="fill-slate-500 text-[10.5px]">Discrete C₆₀ molecule (pure carbon)</text>
        </g>
      </LabCanvas>
    );
  }

  // Graphite layers sliding + delocalised conducting electrons + real 3D layered model
  const shift = lerp(0, 42, k);
  return (
    <LabCanvas showBench={false}>
      <g>
        <rect x="34" y="66" width="234" height="190" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <image href={C10S_PHOTOS.graphiteLayers} x="42" y="76" width="218" height="156" preserveAspectRatio="xMidYMid meet" />
        <text x="151" y="244" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">
          3D Stacked Graphene Layers (PD)
        </text>
      </g>
      {[0, 1].map((layer) => (
        <g key={layer} transform={`translate(${326 + (layer === 0 ? shift : 0)}, ${118 + layer * 84})`}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${i * 44}, 0)`}>
              <polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" fill="none" stroke="#334155" strokeWidth="2" />
              <circle cx="0" cy="-16" r="4" fill="#334155" />
              <circle cx="14" cy="8" r="4" fill="#0f766e" />
            </g>
          ))}
        </g>
      ))}
      <line x1="312" y1="160" x2="520" y2="160" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx={lerp(326, 488, (k * 1.4) % 1)} cy="118" r="5" fill="#eab308" stroke="#78350f" />
      <text x="320" y="294" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
        Graphite: 3 Bonds per C · Layers Slide (Slippery) + Delocalised e⁻ Conduct
      </text>
    </LabCanvas>
  );
}
