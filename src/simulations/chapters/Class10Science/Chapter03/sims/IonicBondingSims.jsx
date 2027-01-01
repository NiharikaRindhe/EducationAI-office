import { Beaker, BunsenBurner, IonBadge, LabCanvas, ParticleCluster, WireGauzeTripod } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp } from '../../Chapter01/sims/labMath';

// CH03-SIM-12: Electronic Configuration Explorer (Table 3.3)
const ELEMENTS = {
  na: { name: 'Sodium (Na)', z: 11, shells: [2, 8, 1], ionShells: [2, 8], ionLabel: 'Na⁺ (2,8)', ionE: 10, tend: 'Loses 1 e⁻ → Na⁺', col: '#8b5cf6' },
  mg: { name: 'Magnesium (Mg)', z: 12, shells: [2, 8, 2], ionShells: [2, 8], ionLabel: 'Mg²⁺ (2,8)', ionE: 10, tend: 'Loses 2 e⁻ → Mg²⁺', col: '#0284c7' },
  cl: { name: 'Chlorine (Cl)', z: 17, shells: [2, 8, 7], ionShells: [2, 8, 8], ionLabel: 'Cl⁻ (2,8,8)', ionE: 18, tend: 'Gains 1 e⁻ → Cl⁻', col: '#10b981' },
  o: { name: 'Oxygen (O)', z: 8, shells: [2, 6], ionShells: [2, 8], ionLabel: 'O²⁻ (2,8)', ionE: 10, tend: 'Gains 2 e⁻ → O²⁻', col: '#ef4444' },
  ne: { name: 'Neon (Ne)', z: 10, shells: [2, 8], ionShells: [2, 8], ionLabel: 'Ne (2,8 Octet)', ionE: 10, tend: 'Filled Stable Octet', col: '#0f766e' },
  he: { name: 'Helium (He)', z: 2, shells: [2], ionShells: [2], ionLabel: 'He (2 Duplet)', ionE: 2, tend: 'Filled K Shell (2)', col: '#0f766e' },
};

const SHELL_LETTERS = ['K', 'L', 'M'];

export function Sim12ElectronConfig({ preset, values }) {
  const ionised = clamp01((values.ionise ?? 0) / 100) > 0.5;
  const el = ELEMENTS[preset || 'na'];
  const activeShells = ionised ? el.ionShells : el.shells;
  const eCount = ionised ? el.ionE : el.z;
  const net = el.z - eCount;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(216, 178)">
        {activeShells.map((count, sIdx) => {
          const rad = 38 + sIdx * 34;
          const isOuter = sIdx === activeShells.length - 1;
          return (
            <g key={sIdx}>
              <circle cx="0" cy="0" r={rad} fill="none" stroke={isOuter ? '#0f766e' : '#cbd5e1'} strokeWidth={isOuter ? 2 : 1.5} strokeDasharray="4 3" />
              <text x={rad + 4} y="-4" className="fill-slate-400 font-mono text-[8.5px] font-bold">
                {SHELL_LETTERS[sIdx]}
              </text>
              {Array.from({ length: count }).map((_, eIdx) => {
                const ang = (eIdx / count) * Math.PI * 2 - Math.PI / 2;
                return <circle key={eIdx} cx={Math.cos(ang) * rad} cy={Math.sin(ang) * rad} r="4.5" fill={isOuter ? '#f59e0b' : '#0284c7'} stroke="#ffffff" strokeWidth="1" />;
              })}
            </g>
          );
        })}
        <circle cx="0" cy="0" r="18" fill={el.col} />
        <text x="0" y="4" textAnchor="middle" className="fill-white font-mono text-[10.5px] font-bold">
          {el.z}p⁺
        </text>
      </g>

      <g transform="translate(378, 92)">
        <rect x="0" y="0" width="224" height="172" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="112" y="34" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">
          {ionised ? el.ionLabel : el.name}
        </text>
        <text x="112" y="64" textAnchor="middle" className="fill-slate-700 font-mono text-[12px] font-bold">
          Shells ({activeShells.map((_, i) => SHELL_LETTERS[i]).join(',')}): {activeShells.join(', ')}
        </text>
        <text x="112" y="92" textAnchor="middle" className="fill-slate-600 font-mono text-[10.5px] font-semibold">
          {el.z}p⁺ vs {eCount}e⁻ → Charge {net > 0 ? `+${net}` : net}
        </text>
        <rect x="20" y="110" width="184" height="36" rx="10" fill="#f0fdfa" stroke="#5eead4" />
        <text x="112" y="132" textAnchor="middle" className="fill-teal-800 font-mono text-[11px] font-bold">
          {el.tend}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-13: Ionic Bond & Electron-Dot Builder (Figs. 3.5–3.6)
function ElectronDotCluster({ dots, gained = 0, color = '#7c3aed', symbol, isBracketed = false, chargeTxt = '' }) {
  // Up to 8 dots arranged N, E, S, W pairs matching NCERT Lewis notation
  const slots = [
    [-6, -26], [6, -26],
    [26, -6], [26, 6],
    [-6, 26], [6, 26],
    [-26, -6], [-26, 6],
  ];
  const ownDots = dots - gained;
  return (
    <g>
      {isBracketed && (
        <text x="-38" y="8" textAnchor="middle" className="fill-slate-700 font-mono text-[28px] font-light">[</text>
      )}
      <text x="0" y="6" textAnchor="middle" fill={color} className="font-mono text-[18px] font-bold">
        {symbol}
      </text>
      {slots.slice(0, dots).map(([dx, dy], idx) => (
        <circle key={idx} cx={dx} cy={dy} r="3.2" fill={gained > 0 && idx >= ownDots ? '#f59e0b' : color} />
      ))}
      {isBracketed && (
        <g>
          <text x="38" y="8" textAnchor="middle" className="fill-slate-700 font-mono text-[28px] font-light">]</text>
          <text x="50" y="-8" className="fill-slate-800 font-mono text-[12px] font-bold">{chargeTxt}</text>
        </g>
      )}
    </g>
  );
}

export function Sim13IonicTransfer({ preset, values }) {
  const k = clamp01((values.transfer ?? 65) / 100);
  const transferred = k > 0.72;
  const moveK = clamp01(k / 0.72);
  const cfg = {
    nacl: { cat: 'Na', an: 'Cl', catN: 1, anN: 1, catV: 1, anV: 7, res: 'Na⁺ [Cl]⁻ (NaCl)' },
    mgcl2: { cat: 'Mg', an: 'Cl', catN: 1, anN: 2, catV: 2, anV: 7, res: 'Mg²⁺ 2[Cl]⁻ (MgCl₂)' },
    na2o: { cat: 'Na', an: 'O', catN: 2, anN: 1, catV: 1, anV: 6, res: '2Na⁺ [O]²⁻ (Na₂O)' },
    mgo: { cat: 'Mg', an: 'O', catN: 1, anN: 1, catV: 2, anV: 6, res: 'Mg²⁺ [O]²⁻ (MgO)' },
  }[preset || 'nacl'];

  return (
    <LabCanvas showBench={false}>
      {/* Left Metal Electron-Dot Atoms */}
      {Array.from({ length: cfg.catN }).map((_, i) => (
        <g key={`c-${i}`} transform={`translate(170, ${cfg.catN === 2 ? 116 + i * 96 : 164})`}>
          <ElectronDotCluster
            symbol={transferred ? `${cfg.cat}${cfg.catV === 2 ? '²⁺' : '⁺'}` : cfg.cat}
            dots={0}
            color="#7c3aed"
          />
          {!transferred &&
            Array.from({ length: cfg.catV }).map((__, ei) => (
              <circle key={ei} cx={lerp(24, 246, moveK)} cy={(ei - (cfg.catV - 1) / 2) * 16} r="4.5" fill="#f59e0b" stroke="#78350f" />
            ))}
        </g>
      ))}

      {/* Curved electron transfer arrow */}
      <path d="M 220 144 Q 315 98 408 144" fill="none" stroke="#0f766e" strokeWidth="2.4" strokeDasharray="5 4" />
      <polygon points="402,138 414,146 398,148" fill="#0f766e" />
      <text x="315" y="112" textAnchor="middle" className="fill-teal-800 font-mono text-[10px] font-bold">
        e⁻ transfer
      </text>

      {/* Right Non-metal Electron-Dot Atoms */}
      {Array.from({ length: cfg.anN }).map((_, i) => (
        <g key={`a-${i}`} transform={`translate(454, ${cfg.anN === 2 ? 116 + i * 96 : 164})`}>
          <ElectronDotCluster
            symbol={cfg.an}
            dots={transferred ? 8 : cfg.anV}
            gained={transferred ? 8 - cfg.anV : 0}
            color="#059669"
            isBracketed={transferred}
            chargeTxt={cfg.an === 'O' ? '2−' : '−'}
          />
        </g>
      ))}

      <rect x="172" y="286" width="296" height="36" rx="18" fill={transferred ? '#ecfdf5' : '#f8fafc'} stroke={transferred ? '#10b981' : '#cbd5e1'} />
      <text x="320" y="309" textAnchor="middle" className={`font-mono text-[13px] font-bold ${transferred ? 'fill-emerald-800' : 'fill-slate-700'}`}>
        {transferred ? `${cfg.res} · Neutral Formula ✓` : 'Electron-Dot Transfer (Figs. 3.5–3.6)'}
      </text>
    </LabCanvas>
  );
}

// CH03-SIM-14: Ionic Crystal Structure & Brittleness (Section 3.3.1)
export function Sim14IonicBrittleness({ values }) {
  const k = clamp01((values.shear ?? 0) / 100);
  const dx = lerp(0, 44, k);
  const aligned = k > 0.48;

  return (
    <LabCanvas showBench={false}>
      {/* Force push arrow on top plane */}
      <line x1="94" y1="126" x2={156 + dx * 0.4} y2="126" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points={`${156 + dx * 0.4},120 ${168 + dx * 0.4},126 ${156 + dx * 0.4},132`} fill="#b45309" />
      <text x="122" y="114" textAnchor="middle" className="fill-amber-800 font-mono text-[9.5px] font-bold">Force</text>

      {/* Upper shifted crystal plane */}
      <g transform={`translate(${dx}, 0)`}>
        {[0, 1].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const isPos = (row + col) % 2 === 0;
            return (
              <IonBadge
                key={`u-${row}-${col}`}
                x={208 + col * 44}
                y={104 + row * 44}
                symbol={isPos ? '+' : '−'}
                r={15}
                color={isPos ? '#7c3aed' : '#0d9488'}
                bgColor={isPos ? '#f3e8ff' : '#ccfbf1'}
                textColor={isPos ? '#5b21b6' : '#115e59'}
                motion="none"
              />
            );
          })
        )}
      </g>

      {/* Fixed lower crystal plane separating vertically on alignment */}
      {[2, 3].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const isPos = (row + col) % 2 === 0;
          return (
            <IonBadge
              key={`l-${row}-${col}`}
              x={208 + col * 44}
              y={104 + row * 44 + (aligned ? (k - 0.48) * 34 : 0)}
              symbol={isPos ? '+' : '−'}
              r={15}
              color={isPos ? '#7c3aed' : '#0d9488'}
              bgColor={isPos ? '#f3e8ff' : '#ccfbf1'}
              textColor={isPos ? '#5b21b6' : '#115e59'}
              motion="none"
            />
          );
        })
      )}

      {aligned && (
        <g>
          <line x1="160" y1="176" x2="480" y2="176" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="498" y="180" className="fill-rose-600 font-mono text-[10.5px] font-bold">Repel!</text>
        </g>
      )}

      <rect x="136" y="294" width="368" height="32" rx="16" fill={aligned ? '#fff1f2' : '#f0fdfa'} stroke={aligned ? '#fda4af' : '#5eead4'} />
      <text x="320" y="314" textAnchor="middle" className={`text-[11.5px] font-bold ${aligned ? 'fill-rose-700' : 'fill-teal-800'}`}>
        {aligned ? 'Like Charges Align (+/+ , −/−) → Repulsion & Fracture' : 'Opposite Charges Attract Strongly (Hard Crystal)'}
      </text>
    </LabCanvas>
  );
}

// CH03-SIM-15: Ionic Compound Melting Point & Solubility Lab (Activity 3.13; Table 3.4)
export function Sim15MeltingSolubility({ preset, values }) {
  const k = clamp01((values.drive ?? 65) / 100);

  if (preset === 'melting') {
    return (
      <LabCanvas>
        <BunsenBurner x={176} y={322} heat={25 + k * 70} />
        {/* Grounded clamp stand holding spatula */}
        <rect x="46" y="314" width="38" height="8" rx="2" fill="#334155" />
        <rect x="61" y="190" width="6" height="126" rx="2" fill="#64748b" />
        <line x1="64" y1="202" x2="218" y2="202" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        <ParticleCluster x={156} y={182} width={44} height={18} count={10} color="#ffffff" strokeColor="#475569" radius={3} motion="none" />
        <text x="176" y="342" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold">
          NaCl stays solid on burner
        </text>

        <g transform="translate(332, 86)">
          <rect x="0" y="0" width="256" height="196" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="128" y="28" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">Table 3.4 Melting Points (K)</text>
          {[
            ['NaCl', 1074, 110],
            ['LiCl', 887, 92],
            ['CaCl₂', 1045, 108],
            ['MgCl₂', 981, 100],
            ['CaO', 2850, 176],
          ].map(([salt, mp, w], i) => (
            <g key={salt} transform={`translate(18, ${48 + i * 28})`}>
              <text x="0" y="13" className="fill-slate-700 font-mono text-[10.5px] font-bold">{salt}</text>
              <rect x="52" y="2" width={w} height="14" rx="4" fill="#0f766e" opacity="0.82" />
              <text x={58 + w} y="13" className="fill-slate-600 font-mono text-[9.5px] font-bold">{mp} K</text>
            </g>
          ))}
        </g>
      </LabCanvas>
    );
  }

  const isWater = preset === 'water';
  return (
    <LabCanvas>
      <Beaker
        x={152}
        y={142}
        w={164}
        h={178}
        fillRatio={0.62}
        liquidColor={isWater ? '#bae6fd' : '#fef3c7'}
        label={isWater ? 'NaCl in Water (Dissolves)' : 'NaCl in Kerosene (Virtual)'}
      >
        {isWater && k > 0.2 ? (
          <g>
            {k < 0.85 && <ParticleCluster x={44} y={146} width={76} height={18} count={Math.round((1 - k) * 10)} color="#ffffff" strokeColor="#475569" radius={3} motion="none" />}
            <IonBadge x={48} y={lerp(140, 88, k)} symbol="Na" charge="+" r={11} color="#7c3aed" bgColor="#f3e8ff" textColor="#5b21b6" />
            <IonBadge x={112} y={lerp(140, 108, k)} symbol="Cl" charge="⁻" r={11} color="#10b981" bgColor="#d1fae5" textColor="#065f46" delay={-0.5} />
          </g>
        ) : (
          <ParticleCluster x={40} y={142} width={84} height={22} count={12} color="#ffffff" strokeColor="#475569" radius={3.5} motion="none" />
        )}
      </Beaker>

      <g transform="translate(362, 128)">
        <rect x="0" y="0" width="224" height="104" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="112" y="38" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
          {isWater ? 'Soluble in Water' : 'Insoluble in Kerosene'}
        </text>
        <text x="112" y="68" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
          {isWater ? 'Water pulls Na⁺ and Cl⁻ apart' : 'Non-polar solvent leaves crystal intact'}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-16: Conductivity in Solid, Molten & Dissolved States (Fig. 3.8)
export function Sim16SolidMoltenConductivity({ preset, values }) {
  const v = clamp01((values.voltage ?? 80) / 100);
  const mobile = preset !== 'solid';
  const closed = v > 0.05;
  const glows = mobile && closed;

  const isMolten = preset === 'molten';
  const beakerY = isMolten ? 126 : 144;
  const beakerH = isMolten ? 120 : 176;

  return (
    <LabCanvas>
      {isMolten && (
        <g>
          <BunsenBurner x={206} y={322} heat={70} />
          <WireGauzeTripod x={206} y={322} standHeight={74} width={144} heat={70} />
        </g>
      )}

      <Beaker
        x={124}
        y={beakerY}
        w={164}
        h={beakerH}
        fillRatio={0.62}
        liquidColor={preset === 'aqueous' ? '#bae6fd' : isMolten ? '#fed7aa' : '#f1f5f9'}
      >
        <rect x="44" y={isMolten ? 22 : 58} width="10" height={isMolten ? 74 : 92} rx="2" fill="#334155" />
        <rect x="110" y={isMolten ? 22 : 58} width="10" height={isMolten ? 74 : 92} rx="2" fill="#334155" />
        {mobile ? (
          <g>
            <IonBadge x={36} y={isMolten ? 54 : 92} symbol="+" r={10} color="#7c3aed" bgColor="#f3e8ff" textColor="#5b21b6" />
            <IonBadge x={128} y={isMolten ? 72 : 112} symbol="−" r={10} color="#10b981" bgColor="#d1fae5" textColor="#065f46" delay={-0.6} />
          </g>
        ) : (
          <ParticleCluster x={44} y={130} width={76} height={28} count={12} color="#ffffff" strokeColor="#475569" radius={3.5} motion="none" />
        )}
      </Beaker>
      <text x="206" y="344" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
        {preset === 'solid' ? 'Solid NaCl(s) · Ions Fixed' : preset === 'aqueous' ? 'NaCl(aq) · Mobile Ions' : 'Molten NaCl(l) · Mobile Ions'}
      </text>

      {/* Circuit wires + Battery + Bulb Base */}
      <path d={`M 173 ${beakerY + 28} L 173 74 L 246 74`} fill="none" stroke="#334155" strokeWidth="3" />
      <g transform="translate(246, 74)">
        <line x1="0" y1="-12" x2="0" y2="12" stroke="#0f766e" strokeWidth="3.5" />
        <line x1="12" y1="-6" x2="12" y2="6" stroke="#334155" strokeWidth="2.5" />
        <line x1="24" y1="-12" x2="24" y2="12" stroke="#0f766e" strokeWidth="3.5" />
        <text x="12" y="-17" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] font-bold">6V</text>
      </g>
      <path d="M 270 74 L 522 74 L 522 184 L 474 184" fill="none" stroke="#334155" strokeWidth="3" />
      <path d={`M 239 ${beakerY + 28} L 239 112 L 430 112 L 430 168 L 462 168`} fill="none" stroke="#dc2626" strokeWidth="3" />

      <g transform="translate(474, 134)">
        {glows && (
          <g stroke="#facc15" strokeWidth="2.2" strokeLinecap="round" opacity={0.45 + v * 0.55}>
            <line x1="0" y1="-38" x2="0" y2="-32" />
            <line x1="-26" y1="-26" x2="-21" y2="-21" />
            <line x1="26" y1="-26" x2="21" y2="-21" />
          </g>
        )}
        <circle cx="0" cy="0" r="28" fill={glows ? '#fef08a' : '#e2e8f0'} stroke="#64748b" strokeWidth="2.4" opacity={glows ? 0.5 + v * 0.5 : 0.75} />
        <rect x="-12" y="26" width="24" height="16" rx="3" fill="#64748b" stroke="#334155" />
        <circle cx="0" cy="46" r="4.5" fill="#334155" />
        <text x="0" y="76" textAnchor="middle" className={`text-[12px] font-bold ${glows ? 'fill-amber-700' : 'fill-slate-500'}`}>
          {glows ? 'Conducts (Mobile Ions)' : !closed ? 'Switch Open' : 'Bulb Off (Fixed Lattice)'}
        </text>
      </g>
    </LabCanvas>
  );
}
