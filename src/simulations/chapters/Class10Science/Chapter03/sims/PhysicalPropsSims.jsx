import { Beaker, HeatWave, LabCanvas, WatchGlass } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp, SEED_POINTS } from '../../Chapter01/sims/labMath';

// CH03-SIM-01: Physical Properties of Metals Lab (Activities 3.1–3.4)
export function Sim01PhysicalProps({ preset, values }) {
  const k = clamp01((values.action ?? 60) / 100);

  if (preset === 'lustre') {
    const cleanW = lerp(18, 224, k);
    return (
      <LabCanvas>
        {/* Tarnished metal bar resting on bench (x=140..420) */}
        <rect x="140" y="254" width="280" height="66" rx="8" fill="#64748b" stroke="#334155" strokeWidth="2" />
        {/* Tarnish oxide flecks */}
        {SEED_POINTS.slice(0, 8).map(([px, py], i) => (
          <circle key={i} cx={155 + cleanW + px * Math.max(0, 250 - cleanW)} cy={264 + py * 46} r="3" fill="#475569" opacity="0.65" />
        ))}
        {/* Freshly polished metallic strip + light ray reflection */}
        <rect x="150" y="256" width={cleanW} height="62" rx="6" fill="url(#glass-highlight)" />
        <rect x="150" y="256" width={cleanW} height="62" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" opacity="0.88" />
        {/* Light ray stays cleanly left of moving sandpaper */}
        {k > 0.25 && (
          <g>
            <line x1={164} y1="268" x2={140 + cleanW} y2="268" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            <path d="M 148 172 L 178 254 L 208 172" fill="none" stroke="#eab308" strokeWidth="2.4" strokeDasharray="5 3" />
            <polygon points="208,172 199,179 209,184" fill="#eab308" />
            <text x="178" y="160" textAnchor="middle" className="fill-amber-700 font-mono text-[10px] font-bold">
              Light Reflects Cleanly
            </text>
          </g>
        )}

        {/* Moving sandpaper block */}
        <g transform={`translate(${lerp(168, 386, k)}, 222)`}>
          <rect x="-32" y="0" width="64" height="30" rx="5" fill="#d97706" stroke="#78350f" strokeWidth="1.6" />
          <rect x="-32" y="23" width="64" height="8" rx="2" fill="#92400e" />
          <text x="0" y="17" textAnchor="middle" className="fill-white text-[10px] font-bold">Sandpaper</text>
        </g>

        <text x="280" y="344" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
          {k > 0.35 ? 'Tarnish Removed → Bright Metallic Lustre Revealed' : 'Dull Oxide Tarnish Scatters Light'}
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'hardness') {
    const cutDepth = lerp(0, 96, k);
    return (
      <LabCanvas>
        {/* Left: Iron resists steel blade / nail */}
        <rect x="86" y="248" width="176" height="72" rx="8" fill="#64748b" stroke="#334155" strokeWidth="2" />
        <line x1="174" y1={lerp(136, 232, k)} x2="174" y2={lerp(182, 246, k)} stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
        {k > 0.65 && (
          <path d="M 160 242 L 152 232 M 188 242 L 196 232" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        )}
        <text x="174" y="344" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">
          Iron (Hard · Resists Scratching)
        </text>

        {/* Right: Virtual Sodium sliced cleanly revealing bright silver interior */}
        <rect x="366" y="256" width="76" height="64" rx="6" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
        <rect x={442 + k * 24} y="256" width="76" height="64" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
        {k > 0.2 && (
          <rect x="438" y={258} width="6" height={cutDepth} fill="#f8fafc" />
        )}
        <path d={`M 442 ${172 + cutDepth} L 490 ${154 + cutDepth} L 490 ${170 + cutDepth} L 442 ${186 + cutDepth} Z`} fill="#0f766e" stroke="#134e4a" strokeWidth="1.5" />
        <text x="454" y="344" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-semibold">
          Sodium (Soft · Cuts Easily · Virtual Only)
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'malleability') {
    const sheetW = lerp(64, 248, k);
    const sheetH = lerp(54, 14, k);
    const hammerY = lerp(128, 282 - sheetH - 34, k);
    return (
      <LabCanvas>
        {/* Steel Anvil resting cleanly on bench */}
        <path d="M 164 282 L 476 282 L 444 322 L 196 322 Z" fill="#334155" stroke="#1e293b" strokeWidth="2" />
        {/* Gold metal cube spreading laterally into foil */}
        <rect x={320 - sheetW / 2} y={282 - sheetH} width={sheetW} height={sheetH} rx="3" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
        {k > 0.25 && (
          <g stroke="#d97706" strokeWidth="2" strokeLinecap="round">
            <line x1={320 - sheetW / 2 - 22} y1={282 - sheetH / 2} x2={320 - sheetW / 2 - 6} y2={282 - sheetH / 2} />
            <line x1={320 + sheetW / 2 + 6} y1={282 - sheetH / 2} x2={320 + sheetW / 2 + 22} y2={282 - sheetH / 2} />
          </g>
        )}
        {/* Descending Hammer */}
        <g transform={`translate(320, ${hammerY})`}>
          <rect x="-28" y="0" width="56" height="32" rx="5" fill="#475569" stroke="#1e293b" strokeWidth="2" />
          <rect x="-6" y="-56" width="12" height="58" rx="3" fill="#b45309" />
        </g>
        <text x="320" y="344" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
          {k > 0.5 ? 'Hammered into Thin Foil Sheet (Malleable)' : 'Metal Block on Anvil'}
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'ductility') {
    const wireLen = lerp(70, 260, k);
    const wireH = lerp(22, 5, k);
    return (
      <LabCanvas>
        {/* Ingot entering tapered drawing die -> stretching into long thin wire */}
        <rect x="84" y="182" width="118" height="48" rx="6" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
        <polygon points="202,164 238,194 238,218 202,248" fill="#475569" stroke="#1e293b" strokeWidth="2" />
        <rect x="238" y={206 - wireH / 2} width={wireLen} height={wireH} rx={wireH / 2} fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" />
        <polygon points={`${238 + wireLen + 14},206 ${238 + wireLen - 2},198 ${238 + wireLen - 2},214`} fill="#0f766e" />
        <text x="143" y="168" textAnchor="middle" className="fill-slate-600 font-mono text-[10.5px] font-bold">Thick Metal</text>
        <text x={242 + wireLen / 2} y="186" textAnchor="middle" className="fill-amber-800 font-mono text-[10.5px] font-bold">Thin Wire</text>
        <text x="320" y="302" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
          Ductility: Stretched Into Long Wire (~2 km from 1 g Gold)
        </text>
      </LabCanvas>
    );
  }

  // Sonority station (Bell frame + clapper + animated ringing waves)
  return (
    <LabCanvas>
      <line x1="250" y1="96" x2="390" y2="96" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
      <line x1="320" y1="96" x2="320" y2="122" stroke="#475569" strokeWidth="4" />
      <path d="M 274 232 Q 274 120 320 120 Q 366 120 366 232 L 386 256 L 254 256 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
      <circle cx="320" cy="262" r="10" fill="#b45309" />
      {/* Mallet */}
      <line x1="196" y1="210" x2={k > 0.2 ? 268 : 226} y2="210" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <circle cx={k > 0.2 ? 268 : 226} cy="210" r="9" fill="#334155" />

      {k > 0.2 && (
        <g fill="none" stroke="#0f766e" strokeWidth="2.5" className="ch01-particle-osc">
          <path d="M 398 176 Q 418 206 398 236" />
          <path d="M 418 160 Q 446 206 418 252" />
          <path d="M 438 144 Q 474 206 438 268" />
        </g>
      )}
      <rect x="176" y="286" width="288" height="28" rx="14" fill="#f0fdfa" stroke="#5eead4" />
      <text x="320" y="304" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">
        {k > 0.2 ? 'Ringing Tone Visualized (Sonorous · School Bells)' : 'Slide to Strike Metal Bell'}
      </text>
    </LabCanvas>
  );
}

// CH03-SIM-02: Thermal Conductivity Lab (Activity 3.5; Fig. 3.1)
export function Sim02ThermalConductivity({ preset, values }) {
  const k = clamp01((values.heatTime ?? 55) / 100);
  const rate = preset === 'copper' ? 1.0 : preset === 'aluminium' ? 0.72 : 0.14;
  const heatFrac = clamp01(k * rate * 1.35);
  const frontX = 216 + heatFrac * 260;
  const pinDropped = preset !== 'glass' && frontX >= 454;
  const dropProgress = pinDropped ? clamp01((frontX - 454) / 38) : 0;

  return (
    <LabCanvas>
      {/* Stand & clamp on left */}
      <rect x="92" y="314" width="76" height="8" rx="3" fill="#334155" />
      <rect x="126" y="132" width="8" height="184" rx="3" fill="#64748b" />
      <rect x="120" y="156" width="26" height="16" rx="3" fill="#334155" />

      {/* Horizontal test wire */}
      <rect
        x="146"
        y="160"
        width="342"
        height="9"
        rx="4"
        fill={preset === 'glass' ? '#bae6fd' : preset === 'aluminium' ? '#cbd5e1' : '#ea580c'}
        stroke="#475569"
        strokeWidth="1.2"
      />
      {k > 0.04 && (
        <g>
          <rect x="210" y="160" width={Math.max(10, frontX - 210)} height="9" rx="4" fill="#ef4444" opacity="0.72" />
          {/* Animated heat travel arrows along wire */}
          {[0.25, 0.55, 0.85].map((f, idx) => {
            const ax = 224 + f * Math.max(0, frontX - 234);
            return ax < frontX - 8 ? (
              <text key={idx} x={ax} y="150" textAnchor="middle" className="fill-rose-600 font-mono text-[11px] font-bold">
                →
              </text>
            ) : null;
          })}
        </g>
      )}

      {/* Spirit / Bunsen heater */}
      <rect x="196" y="236" width="44" height="86" rx="6" fill="#475569" />
      {k > 0.04 && (
        <g transform="translate(218, 236)">
          <path d="M -10 0 Q -8 -28 0 -46 Q 8 -28 10 0 Z" fill="url(#flame-luminous)" className="ch01-flame-outer" />
          <HeatWave x={-16} y={-62} width={32} height={24} intensity={k} count={2} />
        </g>
      )}

      {/* Wax bead & pin stuck to far end (drops cleanly to bench y=318) */}
      <ellipse cx="456" cy="173" rx={lerp(8, 3, dropProgress)} ry={lerp(6, 2, dropProgress)} fill="#fef08a" stroke="#ca8a04" />
      <g transform={`translate(456, ${lerp(176, 294, dropProgress)})`}>
        <circle cx="0" cy="0" r="3.8" fill="#334155" />
        <line x1="0" y1="3" x2="0" y2="24" stroke="#475569" strokeWidth="2.4" />
      </g>

      <g transform="translate(366, 62)">
        <rect x="-126" y="0" width="252" height="46" rx="14" fill={pinDropped ? '#fef2f2' : '#f8fafc'} stroke={pinDropped ? '#fca5a5' : '#cbd5e1'} />
        <text x="0" y="20" textAnchor="middle" className={`font-mono text-[11px] font-bold ${pinDropped ? 'fill-rose-700' : 'fill-slate-700'}`}>
          {pinDropped ? 'Wax Melted (~330 K) · Pin Dropped' : preset === 'glass' ? 'Glass: Heat Stays Near Flame' : 'Heat Conducts Along Wire →'}
        </text>
        <text x="0" y="36" textAnchor="middle" className="fill-slate-500 text-[9.5px]">
          {preset === 'glass' ? 'Poor thermal conductor' : 'Metal wire stays solid (high m.p.)'}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-03: Electrical Conductivity Tester (Activity 3.6; Fig. 3.2)
export function Sim03ElectricalConductivity({ preset, values }) {
  const v = clamp01((values.switchOn ?? 80) / 100);
  const conducts = preset === 'copper' || preset === 'aluminium' || preset === 'graphite';
  const closed = v > 0.05;
  const glows = conducts && closed;

  return (
    <LabCanvas>
      {/* Bench block + crocodile clips A and B gripping specimen */}
      <rect x="132" y="248" width="150" height="72" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect
        x="156"
        y="222"
        width="102"
        height="26"
        rx="5"
        fill={preset === 'copper' ? '#d97706' : preset === 'aluminium' ? '#cbd5e1' : preset === 'graphite' ? '#334155' : preset === 'sulphur' ? '#fde047' : '#ef4444'}
        stroke="#1e293b"
        strokeWidth="1.8"
      />
      <polygon points="148,226 164,235 148,244" fill="#64748b" stroke="#1e293b" />
      <polygon points="266,226 250,235 266,244" fill="#64748b" stroke="#1e293b" />
      <text x="148" y="216" textAnchor="middle" className="fill-slate-500 font-mono text-[9.5px] font-bold">Clip A</text>
      <text x="266" y="216" textAnchor="middle" className="fill-slate-500 font-mono text-[9.5px] font-bold">Clip B</text>
      <text x="207" y="280" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
        {preset === 'copper' ? 'Copper' : preset === 'aluminium' ? 'Aluminium' : preset === 'graphite' ? 'Graphite (C)' : preset === 'sulphur' ? 'Sulphur (S)' : 'PVC Plastic'}
      </text>

      {/* Closed circuit loop */}
      <path d="M 148 235 L 112 235 L 112 74 L 228 74" fill="none" stroke="#334155" strokeWidth="3" />
      <g transform="translate(228, 74)">
        <line x1="0" y1="-12" x2="0" y2="12" stroke="#0f766e" strokeWidth="3.5" />
        <line x1="10" y1="-6" x2="10" y2="6" stroke="#334155" strokeWidth="2.5" />
        <line x1="20" y1="-12" x2="20" y2="12" stroke="#0f766e" strokeWidth="3.5" />
        <line x1="30" y1="-6" x2="30" y2="6" stroke="#334155" strokeWidth="2.5" />
        <text x="15" y="-17" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] font-bold">Battery</text>
      </g>
      <path d="M 258 74 L 326 74" fill="none" stroke="#334155" strokeWidth="3" />
      <circle cx="326" cy="74" r="3.5" fill="#334155" />
      <circle cx="362" cy="74" r="3.5" fill="#334155" />
      <line x1="326" y1="74" x2="362" y2={closed ? 74 : 58} stroke={closed ? '#0f766e' : '#dc2626'} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 362 74 L 526 74 L 526 196 L 474 196" fill="none" stroke="#334155" strokeWidth="3" />
      <path d="M 266 235 L 398 235 L 398 180 L 462 180" fill="none" stroke="#dc2626" strokeWidth="3" />

      {glows && (
        <path d="M 112 180 L 112 74 L 526 74 L 526 196" fill="none" stroke="#0f766e" strokeWidth="2.5" className="ch01-flow-dash" opacity="0.6" />
      )}

      {/* Bulb mounted above screw terminals */}
      <g transform="translate(474, 146)">
        {glows && (
          <g stroke="#facc15" strokeWidth="2.2" strokeLinecap="round" opacity={0.45 + v * 0.55}>
            <line x1="0" y1="-40" x2="0" y2="-33" />
            <line x1="-28" y1="-28" x2="-22" y2="-22" />
            <line x1="28" y1="-28" x2="22" y2="-22" />
            <line x1="-40" y1="0" x2="-33" y2="0" />
            <line x1="40" y1="0" x2="33" y2="0" />
          </g>
        )}
        <circle cx="0" cy="0" r="28" fill={glows ? '#fef08a' : '#e2e8f0'} stroke="#64748b" strokeWidth="2.4" opacity={glows ? 0.55 + v * 0.45 : 0.75} />
        <rect x="-12" y="26" width="24" height="16" rx="3" fill="#64748b" stroke="#334155" />
        <circle cx="0" cy="46" r="4.5" fill="#334155" />
        <text x="0" y="76" textAnchor="middle" className={`text-[12px] font-bold ${glows ? 'fill-amber-700' : 'fill-slate-500'}`}>
          {glows ? 'Bulb Glows (Conducts)' : !closed ? 'Switch Open' : 'Bulb Off (Insulator)'}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-04: Metal vs Non-metal Investigation & Exceptions (Activity 3.7; Table 3.1)
export function Sim04Exceptions({ preset, values }) {
  const k = clamp01((values.inspect ?? 65) / 100);
  const cfg = {
    graphite: { name: 'Graphite (Carbon)', kind: 'Non-metal Exception', prop: 'Conducts Electricity', col: '#334155', liquid: false },
    iodine: { name: 'Iodine (I₂)', kind: 'Non-metal Exception', prop: 'Lustrous Crystals', col: '#7e22ce', liquid: false },
    mercury: { name: 'Mercury (Hg)', kind: 'Metal Exception', prop: 'Liquid at Room Temp', col: '#94a3b8', liquid: true },
    bromine: { name: 'Bromine (Br₂)', kind: 'Non-metal Exception', prop: 'Liquid at Room Temp', col: '#9a3412', liquid: true },
    gallium: { name: 'Gallium (Ga)', kind: 'Metal Exception', prop: k > 0.4 ? 'Melts at ~303 K (Hand Warmth)' : 'Solid Below ~303 K', col: '#cbd5e1', liquid: k > 0.4 },
    diamond: { name: 'Diamond (Carbon)', kind: 'Non-metal Exception', prop: 'Hardest Natural Substance', col: '#e0f2fe', liquid: false },
  }[preset || 'graphite'];

  return (
    <LabCanvas>
      {cfg.liquid ? (
        <Beaker x={144} y={146} w={146} h={174} fillRatio={0.48} liquidColor={cfg.col} liquidOpacity={0.86} label={cfg.name}>
          {preset === 'bromine' && k > 0.25 && (
            <ellipse cx="73" cy="52" rx="44" ry="26" fill="#c2410c" opacity={0.28 * k} />
          )}
        </Beaker>
      ) : preset === 'graphite' ? (
        <g>
          <rect x="136" y="232" width="150" height="24" rx="5" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
          <path d="M 136 244 L 116 244 L 116 144 L 210 144" fill="none" stroke="#334155" strokeWidth="2.5" />
          <path d="M 286 244 L 306 244 L 306 144 L 250 144" fill="none" stroke="#dc2626" strokeWidth="2.5" />
          <circle cx="230" cy="144" r="22" fill={k > 0.2 ? '#fef08a' : '#e2e8f0'} stroke="#64748b" strokeWidth="2" />
          <text x="211" y="286" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">{cfg.name}</text>
        </g>
      ) : (
        <g>
          <WatchGlass x={218} y={308} w={164} h={24} fillColor={cfg.col} particles={preset === 'iodine' ? 10 : 0} particleColor="#9333ea" label={cfg.name} />
          {preset === 'iodine' && k > 0.25 && (
            <path d="M 176 218 L 218 298 L 260 218" fill="none" stroke="#eab308" strokeWidth="2.4" strokeDasharray="4 3" />
          )}
          {preset === 'gallium' && (
            <ellipse cx="218" cy="316" rx="48" ry="4" fill={k > 0.4 ? '#f97316' : '#cbd5e1'} opacity="0.55" />
          )}
          {preset === 'diamond' && (
            <polygon points="218,262 242,284 218,306 194,284" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          )}
        </g>
      )}

      <g transform="translate(346, 108)">
        <rect x="0" y="0" width="246" height="146" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="123" y="34" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">{cfg.name}</text>
        <rect x="24" y="50" width="198" height="30" rx="15" fill="#fffbeb" stroke="#fcd34d" />
        <text x="123" y="69" textAnchor="middle" className="fill-amber-800 text-[11.5px] font-bold">{cfg.kind}</text>
        <text x="123" y="108" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-semibold">{cfg.prop}</text>
        <text x="123" y="132" textAnchor="middle" className="fill-slate-400 text-[10px]">Element identity decides class</text>
      </g>
    </LabCanvas>
  );
}
