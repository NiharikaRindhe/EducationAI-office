import { useId } from 'react';
import {
  BunsenBurner,
  ConicalFlask,
  GasPlume,
  HeatWave,
  IonBadge,
  LabCanvas,
  ParticleCluster,
  TestTube,
  WireGauzeTripod,
  ZoomInset,
} from './LabPrimitives';
import { clamp01, lerpColor, SEED_POINTS, SEED_POINTS_24, seededPoint } from './labMath';

// Helper: wooden/slate two-tube rack positioned on benchY=322
function TestTubeRack({ x = 58, y = 148, w = 240 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Left & right vertical rack posts */}
      <rect x="6" y="0" width="10" height="168" rx="3" fill="#92400e" stroke="#451a03" strokeWidth="1.2" />
      <rect x={w - 16} y="0" width="10" height="168" rx="3" fill="#92400e" stroke="#451a03" strokeWidth="1.2" />
      {/* Upper collar rail */}
      <rect x="0" y="6" width={w} height="12" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="1.2" />
      {/* Lower base shelf */}
      <rect x="-4" y="158" width={w + 8} height="14" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="1.4" />
    </g>
  );
}

// Helper: realistic iron nail or metal strip inside a test tube
function MetalSpecimen({ isNail, metalColor, depositColor, depositRatio, reacts }) {
  const k = reacts ? clamp01(depositRatio) : 0;
  const immersedColor = k > 0 ? lerpColor(metalColor, depositColor, k * 0.92) : metalColor;

  if (isNail) {
    return (
      <g>
        {/* Suspension thread */}
        <line x1="31" y1="6" x2="31" y2="54" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 2" />
        {/* Nail head */}
        <rect x="23" y="52" width="16" height="5" rx="2" fill={metalColor} stroke="#334155" strokeWidth="1" />
        {/* Dry upper shaft */}
        <rect x="27.5" y="57" width="7" height="32" fill={metalColor} stroke="#334155" strokeWidth="0.9" />
        {/* Immersed shaft + tapered point */}
        <path
          d="M 27.5 89 L 34.5 89 L 34.5 162 L 31 174 L 27.5 162 Z"
          fill={immersedColor}
          stroke="#334155"
          strokeWidth="0.9"
        />
        {/* Metallic highlight */}
        <line x1="29.5" y1="60" x2="29.5" y2="158" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.1" />
        {/* Crystalline Cu deposit on immersed portion */}
        {k > 0.05 && (
          <ParticleCluster
            x={25}
            y={90}
            width={12}
            height={78}
            count={Math.ceil(k * 16)}
            color={depositColor}
            strokeColor="#78350f"
            radius={2.1}
            motion="none"
            shape="crystal"
            opacity={0.95}
          />
        )}
      </g>
    );
  }

  // Metal strip (Zn, Pb, Cu)
  return (
    <g>
      <line x1="31" y1="6" x2="31" y2="56" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 2" />
      <rect x="24" y="56" width="14" height="33" rx="2" fill={metalColor} stroke="#334155" strokeWidth="1" />
      <rect x="24" y="88" width="14" height="82" rx="2" fill={immersedColor} stroke="#334155" strokeWidth="1" />
      <line x1="27" y1="60" x2="27" y2="165" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.3" />
      {k > 0.05 && (
        <ParticleCluster
          x={22}
          y={89}
          width={18}
          height={78}
          count={Math.ceil(k * 16)}
          color={depositColor}
          strokeColor="#78350f"
          radius={2.1}
          motion="none"
          shape="crystal"
          opacity={0.95}
        />
      )}
    </g>
  );
}

// CH01-SIM-14: Displacement Reaction Lab (Activity 1.9)
export function Sim14Displacement({ preset, values }) {
  const timeVal = Number(values.time ?? 0);
  const t = clamp01(timeVal / 20);

  const cases = {
    fe_cuso4: {
      isNail: true,
      metalName: 'Fe',
      metalColor: '#94a3b8',
      atomFill: '#cbd5e1',
      depositColor: '#b45309',
      solA: '#0284c7',
      solB: '#86efac',
      reacts: true,
      inIon: 'Cu',
      inCharge: '2+',
      inColor: '#0284c7',
      inBg: '#bae6fd',
      outIon: 'Fe',
      outCharge: '2+',
      outColor: '#15803d',
      outBg: '#bbf7d0',
      anion: 'SO₄',
      anionCharge: '2-',
      solLabelA: 'CuSO₄(aq)',
      solLabelB: 'FeSO₄(aq)',
      eq: 'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)',
    },
    zn_cuso4: {
      isNail: false,
      metalName: 'Zn',
      metalColor: '#cbd5e1',
      atomFill: '#e2e8f0',
      depositColor: '#b45309',
      solA: '#0284c7',
      solB: '#e0f2fe',
      reacts: true,
      inIon: 'Cu',
      inCharge: '2+',
      inColor: '#0284c7',
      inBg: '#bae6fd',
      outIon: 'Zn',
      outCharge: '2+',
      outColor: '#475569',
      outBg: '#f1f5f9',
      anion: 'SO₄',
      anionCharge: '2-',
      solLabelA: 'CuSO₄(aq)',
      solLabelB: 'ZnSO₄(aq)',
      eq: 'Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)',
    },
    pb_cucl2: {
      isNail: false,
      metalName: 'Pb',
      metalColor: '#64748b',
      atomFill: '#94a3b8',
      depositColor: '#b45309',
      solA: '#0d9488',
      solB: '#e2e8f0',
      reacts: true,
      inIon: 'Cu',
      inCharge: '2+',
      inColor: '#0d9488',
      inBg: '#99f6e4',
      outIon: 'Pb',
      outCharge: '2+',
      outColor: '#475569',
      outBg: '#e2e8f0',
      anion: 'Cl',
      anionCharge: '-',
      solLabelA: 'CuCl₂(aq)',
      solLabelB: 'PbCl₂(aq)',
      eq: 'Pb(s) + CuCl₂(aq) → PbCl₂(aq) + Cu(s)',
    },
    cu_feso4: {
      isNail: false,
      metalName: 'Cu',
      metalColor: '#c2410c',
      atomFill: '#d97706',
      depositColor: '#b45309',
      solA: '#86efac',
      solB: '#86efac',
      reacts: false,
      inIon: 'Fe',
      inCharge: '2+',
      inColor: '#15803d',
      inBg: '#bbf7d0',
      outIon: 'Cu',
      outCharge: '2+',
      outColor: '#b45309',
      outBg: '#fed7aa',
      anion: 'SO₄',
      anionCharge: '2-',
      solLabelA: 'FeSO₄(aq)',
      solLabelB: 'FeSO₄(aq)',
      eq: 'Cu(s) + FeSO₄(aq) → No Displacement',
    },
  };
  const c = cases[preset] || cases.fe_cuso4;
  const activeLiquid = c.reacts ? lerpColor(c.solA, c.solB, t) : c.solA;
  const platedCount = c.reacts ? Math.round(t * 7) : 0;

  return (
    <LabCanvas>
      {/* Rack holding both test tubes */}
      <TestTubeRack x={60} y={148} w={252} />

      {/* Control Test Tube (Left) */}
      <TestTube
        x={90}
        y={92}
        w={62}
        h={198}
        fillRatio={0.62}
        liquidColor={c.solA}
        liquidOpacity={0.76}
        ticks
        label="Control (0 min)"
      >
        <MetalSpecimen
          isNail={c.isNail}
          metalColor={c.metalColor}
          depositColor={c.depositColor}
          depositRatio={0}
          reacts={false}
        />
      </TestTube>

      {/* Immersed Test Tube (Right) */}
      <TestTube
        x={220}
        y={92}
        w={62}
        h={198}
        fillRatio={0.62}
        liquidColor={activeLiquid}
        liquidOpacity={0.78}
        ripple={c.reacts && t > 0.03 && t < 0.98}
        ticks
        label={c.reacts && t > 0.5 ? c.solLabelB : c.solLabelA}
      >
        <MetalSpecimen
          isNail={c.isNail}
          metalColor={c.metalColor}
          depositColor={c.depositColor}
          depositRatio={t}
          reacts={c.reacts}
        />
      </TestTube>

      {/* Timer & Equation Pills (top-left) */}
      <g transform="translate(56, 22)">
        <rect x="0" y="0" width="96" height="30" rx="15" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="48" y="19" textAnchor="middle" className="fill-slate-700 font-mono text-[12px] font-bold">
          {timeVal.toFixed(1)} min
        </text>

        <rect x="108" y="0" width="234" height="30" rx="15" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1.5" />
        <text x="225" y="19" textAnchor="middle" className="fill-teal-800 font-mono text-[11px] font-bold">
          {c.eq}
        </text>
      </g>

      {/* Circular Ionic / Atomic Zoom Lens Inset */}
      <ZoomInset
        x={492}
        y={166}
        r={96}
        title="Ionic / Surface Zoom"
        borderColor={c.reacts ? '#0f766e' : '#b45309'}
        bgColor="#f8fafc"
        targetX={255}
        targetY={208}
      >
        {/* Right half aqueous background */}
        <rect x="-12" y="-100" width="115" height="200" fill={activeLiquid} fillOpacity="0.28" />

        {/* Left half metallic lattice */}
        <rect x="-100" y="-100" width="88" height="200" fill={c.metalColor} fillOpacity="0.32" />
        <line x1="-12" y1="-98" x2="-12" y2="98" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />

        {/* Lattice atoms */}
        {[-66, -42, -18].map((ax, col) =>
          [-56, -28, 0, 28, 56].map((ay, row) => {
            const dissolvedSlot = col === 2 && c.reacts && t > 0.18 && (row === 1 || row === 3) && t > 0.35;
            return (
              <g key={`${col}-${row}`}>
                {!dissolvedSlot && (
                  <g>
                    <circle
                      cx={ax}
                      cy={ay + (col % 2) * 10}
                      r="9.5"
                      fill={c.atomFill}
                      stroke="#334155"
                      strokeWidth="1.2"
                    />
                    <text
                      x={ax}
                      y={ay + (col % 2) * 10 + 3}
                      textAnchor="middle"
                      fill="#1e293b"
                      className="font-mono text-[8.5px] font-bold"
                    >
                      {c.metalName}
                    </text>
                  </g>
                )}
              </g>
            );
          })
        )}

        {/* Plated Cu atoms & crystals on surface */}
        {c.reacts && t > 0.05 && (
          <g>
            {[-46, -18, 10, 38, -32, 24, 52].slice(0, Math.max(1, platedCount)).map((py, idx) => (
              <g key={idx}>
                <circle cx="-4" cy={py} r="8" fill={c.depositColor} stroke="#78350f" strokeWidth="1.1" />
                <text x="-4" y={py + 3} textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                  Cu
                </text>
              </g>
            ))}
          </g>
        )}

        {/* Animated migrating ions */}
        {c.reacts ? (
          <g>
            {/* Incoming Cu2+ ions migrating left to plate */}
            {[
              { sy: -44, ey: -36, dur: '2.4s', delay: '0s' },
              { sy: 8, ey: 10, dur: '2.7s', delay: '-0.9s' },
              { sy: 48, ey: 40, dur: '2.2s', delay: '-1.5s' },
            ]
              .slice(0, t > 0.92 ? 1 : 3)
              .map((ion, idx) => (
                <g key={`in-${idx}`} opacity={t > 0.95 ? 0.35 : 0.95}>
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={`68 ${ion.sy}; 28 ${ion.ey + 3}; -2 ${ion.ey}`}
                    dur={ion.dur}
                    begin={ion.delay}
                    repeatCount="indefinite"
                  />
                  <IonBadge
                    x={0}
                    y={0}
                    symbol={c.inIon}
                    charge={c.inCharge}
                    color={c.inColor}
                    bgColor={c.inBg}
                    r={12}
                    motion="none"
                  />
                </g>
              ))}

            {/* Outgoing Fe2+ / Zn2+ / Pb2+ entering solution as reaction proceeds */}
            {t > 0.06 &&
              [
                { sy: -20, ey: -24, dur: '2.6s', delay: '-0.3s' },
                { sy: 26, ey: 28, dur: '2.9s', delay: '-1.3s' },
              ]
                .slice(0, t > 0.35 ? 2 : 1)
                .map((ion, idx) => (
                  <g key={`out-${idx}`}>
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values={`-6 ${ion.sy}; 36 ${ion.ey - 4}; 70 ${ion.ey}`}
                      dur={ion.dur}
                      begin={ion.delay}
                      repeatCount="indefinite"
                    />
                    <IonBadge
                      x={0}
                      y={0}
                      symbol={c.outIon}
                      charge={c.outCharge}
                      color={c.outColor}
                      bgColor={c.outBg}
                      r={12}
                      motion="none"
                    />
                  </g>
                ))}

            {/* Spectator anion gently oscillating */}
            <IonBadge
              x={56}
              y={-64}
              symbol={c.anion}
              charge={c.anionCharge}
              color="#64748b"
              bgColor="#f1f5f9"
              textColor="#334155"
              r={11.5}
              motion="oscillate"
            />
          </g>
        ) : (
          /* No reaction (Cu + FeSO4): Fe2+ ions bounce off without plating */
          <g>
            {[
              { y: -32, dur: '2.1s', delay: '0s' },
              { y: 20, dur: '2.4s', delay: '-1.0s' },
            ].map((ion, idx) => (
              <g key={`bounce-${idx}`}>
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values={`64 ${ion.y}; 8 ${ion.y}; 64 ${ion.y}`}
                  dur={ion.dur}
                  begin={ion.delay}
                  repeatCount="indefinite"
                />
                <IonBadge
                  x={0}
                  y={0}
                  symbol={c.inIon}
                  charge={c.inCharge}
                  color={c.inColor}
                  bgColor={c.inBg}
                  r={12}
                  motion="none"
                />
              </g>
            ))}
            <IonBadge
              x={52}
              y={58}
              symbol="SO₄"
              charge="2-"
              color="#64748b"
              bgColor="#f1f5f9"
              textColor="#334155"
              r={11.5}
              motion="oscillate"
            />
            <g transform="translate(32, -62)">
              <rect x="-38" y="-10" width="76" height="18" rx="9" fill="#fef2f2" stroke="#fca5a5" />
              <text x="0" y="3" textAnchor="middle" className="fill-rose-700 text-[9px] font-bold">
                No Reaction
              </text>
            </g>
          </g>
        )}
      </ZoomInset>

      {/* Crisp micro-summary under zoom lens */}
      <text x="492" y="286" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
        {c.reacts
          ? `${c.inIon}²⁺ plates as Cu(s) | ${c.metalName} → ${c.outIon}²⁺(aq)`
          : 'Cu cannot displace Fe²⁺ (less reactive)'}
      </text>
    </LabCanvas>
  );
}

// CH01-SIM-15: Barium Sulphate Precipitation Lab (Activity 1.10)
export function Sim15BariumSulphate({ values }) {
  const clipId = useId();
  const added = clamp01((values.bacl2 ?? 0) / 100);
  const filter = clamp01((values.filter ?? 0) / 100);
  const pouring = filter > 0.04 && filter < 0.96;
  const addingBaCl2 = added > 0.02 && filter < 0.08;
  const tubeFill = Math.max(0.08, (0.44 + added * 0.28) * (1 - filter * 0.88));
  const precipAmount = added * (1 - filter * 0.85);
  const residueAmount = added * filter;
  const tiltDeg = filter * 42;
  const tiltRad = (tiltDeg * Math.PI) / 180;
  const lipX = 160 + 36 * Math.cos(tiltRad) + 24 * Math.sin(tiltRad);
  const lipY = 128 + 36 * Math.sin(tiltRad) - 24 * Math.cos(tiltRad);

  return (
    <LabCanvas>
      {/* BaCl2 Dropper Tube (top-left, visible while adding) */}
      <g transform="translate(64, 24)" opacity={filter > 0.25 ? 0.25 : 0.95}>
        <g transform="rotate(36, 20, 40)">
          <rect x="6" y="0" width="28" height="72" rx="6" fill="url(#glass-sheen)" stroke="#64748b" strokeWidth="2" />
          <rect x="8" y="24" width="24" height="44" rx="4" fill="#bae6fd" fillOpacity="0.65" />
          <path d="M 15 72 L 25 72 L 22 86 L 18 86 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
        </g>
        <text x="-8" y="22" className="fill-slate-600 font-mono text-[11px] font-bold">
          BaCl₂(aq)
        </text>
        {addingBaCl2 && (
          <g transform="translate(52, 64)">
            <circle cx="0" cy="0" r="3" fill="#7dd3fc" className="ch01-drip" style={{ '--ch01-dur': '0.9s' }} />
            <circle
              cx="2"
              cy="12"
              r="2.6"
              fill="#7dd3fc"
              className="ch01-drip"
              style={{ '--ch01-dur': '0.9s', '--ch01-delay': '-0.45s' }}
            />
          </g>
        )}
      </g>

      {/* Left Mixing Tube: Na2SO4 + BaCl2 (tilts to pour when filtration > 0) */}
      <TestTube
        x={124}
        y={104}
        w={72}
        h={194}
        fillRatio={tubeFill}
        liquidColor={lerpColor('#e0f2fe', '#f1f5f9', added)}
        liquidOpacity={0.82}
        tilted={tiltDeg}
        ripple={addingBaCl2 || pouring}
        ticks
        label="Na₂SO₄ + BaCl₂"
      >
        {/* Swirling dense white BaSO4 precipitate particles */}
        {precipAmount > 0.04 && (
          <g opacity={clamp01(precipAmount * 1.4)}>
            <ParticleCluster
              x={8}
              y={76}
              width={56}
              height={96}
              count={Math.ceil(precipAmount * 22)}
              color="#ffffff"
              strokeColor="#94a3b8"
              radius={3.1}
              motion="settle"
              shape="crystal"
              opacity={0.96}
            />
            {/* Settled white BaSO4 bed at curved tube bottom */}
            <ellipse
              cx="36"
              cy="182"
              rx={14 + precipAmount * 13}
              ry={4 + precipAmount * 5}
              fill="#ffffff"
              stroke="#94a3b8"
              strokeWidth="1"
            />
          </g>
        )}

        {/* Dissolved Na+ and Cl- spectator ions staying in solution */}
        {added > 0.08 && filter < 0.75 && (
          <g opacity={1 - filter * 0.9}>
            <IonBadge x={20} y={108} symbol="Na" charge="+" color="#7c3aed" bgColor="#f3e8ff" textColor="#5b21b6" r={10} />
            <IonBadge
              x={52}
              y={128}
              symbol="Cl"
              charge="-"
              color="#0d9488"
              bgColor="#ccfbf1"
              textColor="#115e59"
              r={10}
              delay={-0.8}
            />
          </g>
        )}
      </TestTube>

      {/* Animated Pouring Stream from Mixing Tube into Funnel */}
      {pouring && (
        <g>
          <path
            d={`M ${lipX.toFixed(1)} ${lipY.toFixed(1)} Q ${((lipX + 414) / 2).toFixed(1)} ${(lipY - 12).toFixed(1)} 414 106`}
            fill="none"
            stroke="#bae6fd"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d={`M ${lipX.toFixed(1)} ${lipY.toFixed(1)} Q ${((lipX + 414) / 2).toFixed(1)} ${(lipY - 12).toFixed(1)} 414 106`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="ch01-flow-dash"
          />
          {added > 0.1 && (
            <ParticleCluster
              x={248}
              y={110}
              width={120}
              height={24}
              count={Math.ceil(added * 7)}
              color="#ffffff"
              strokeColor="#94a3b8"
              radius={2.3}
              motion="oscillate"
              shape="crystal"
            />
          )}
        </g>
      )}

      {/* Filtration Stand, Conical Funnel, Folded Filter Paper & Conical Flask */}
      <g transform="translate(360, 56)">
        {/* Stand post & ring */}
        <rect x="172" y="18" width="6" height="248" rx="2" fill="#64748b" />
        <rect x="148" y="260" width="54" height="6" rx="2" fill="#334155" />
        <line x1="112" y1="74" x2="174" y2="74" stroke="#475569" strokeWidth="4" />

        {/* Conical Funnel */}
        <polygon
          points="14,32 114,32 71,94 71,134 57,134 57,94"
          fill="url(#glass-sheen)"
          stroke="#64748b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Folded Filter Paper Cone */}
        <polygon points="22,34 106,34 64,90" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <line x1="64" y1="34" x2="64" y2="90" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 2" />

        {/* Trapped White BaSO4 Residue on Filter Paper */}
        {residueAmount > 0.04 && (
          <g>
            <path
              d={`M ${64 - 24 * residueAmount} ${70 - 10 * residueAmount} Q 64 ${76 + 8 * residueAmount} ${64 + 24 * residueAmount} ${70 - 10 * residueAmount} Q 64 ${56 - 10 * residueAmount} ${64 - 24 * residueAmount} ${70 - 10 * residueAmount} Z`}
              fill="#ffffff"
              stroke="#94a3b8"
              strokeWidth="1.1"
            />
            <ParticleCluster
              x={44}
              y={52}
              width={40}
              height={24}
              count={Math.ceil(residueAmount * 10)}
              color="#ffffff"
              strokeColor="#94a3b8"
              radius={2.1}
              motion="none"
              shape="crystal"
            />
          </g>
        )}

        {/* Dripping clear NaCl(aq) filtrate */}
        {pouring && (
          <g transform="translate(64, 134)">
            <circle cx="0" cy="4" r="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="0.6" className="ch01-drip" />
            <circle
              cx="0"
              cy="14"
              r="2.6"
              fill="#bae6fd"
              stroke="#0284c7"
              strokeWidth="0.6"
              className="ch01-drip"
              style={{ '--ch01-delay': '-0.8s' }}
            />
          </g>
        )}

        {/* Conical Flask below Funnel */}
        <ConicalFlask
          x={-4}
          y={128}
          w={136}
          h={138}
          fillRatio={0.04 + filter * 0.56}
          liquidColor="#e0f2fe"
          liquidOpacity={0.76}
          ripple={pouring}
          ticks
          label={filter > 0.2 ? 'Filtrate: NaCl(aq)' : 'Filtrate Flask'}
        >
          <defs>
            <clipPath id={clipId}>
              <rect x="20" y="56" width="96" height="78" rx="6" />
            </clipPath>
          </defs>
          {filter > 0.22 && (
            <g clipPath={`url(#${clipId})`}>
              <IonBadge x={44} y={108} symbol="Na" charge="+" color="#7c3aed" bgColor="#f3e8ff" textColor="#5b21b6" r={10} />
              <IonBadge
                x={90}
                y={112}
                symbol="Cl"
                charge="-"
                color="#0d9488"
                bgColor="#ccfbf1"
                textColor="#115e59"
                r={10}
                delay={-1.1}
              />
            </g>
          )}
        </ConicalFlask>

        {/* Residue Badge */}
        {residueAmount > 0.12 && (
          <g transform="translate(-52, 54)">
            <rect x="0" y="0" width="92" height="24" rx="12" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
            <text x="46" y="15.5" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] font-bold">
              BaSO₄(s)↓
            </text>
          </g>
        )}
      </g>

      {/* Top Equation Pill */}
      <g transform="translate(242, 16)">
        <rect x="0" y="0" width="346" height="28" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="173" y="18" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
          Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq)
        </text>
      </g>
    </LabCanvas>
  );
}

// CH01-SIM-16: Copper Oxidation-Reduction Lab (Activity 1.11 & Section 1.2.5)
export function Sim16Redox({ preset, values }) {
  const d = clamp01((values.drive ?? 0) / 100);
  const isRed = preset === 'red';
  const isZnO = preset === 'zno';
  const active = d > 0.05;

  const powderColor = isZnO
    ? lerpColor('#f8fafc', '#94a3b8', d)
    : isRed
      ? lerpColor('#1e293b', '#b45309', d)
      : lerpColor('#b45309', '#1e293b', d);

  const diag = isZnO
    ? {
        r1: 'ZnO',
        r2: 'C',
        p1: 'Zn',
        p2: 'CO',
        oxLabel: 'C → CO (Oxidised: +O)',
        redLabel: 'ZnO → Zn (Reduced: −O)',
      }
    : isRed
      ? {
          r1: 'CuO',
          r2: 'H₂',
          p1: 'Cu',
          p2: 'H₂O',
          oxLabel: 'H₂ → H₂O (Oxidised: +O)',
          redLabel: 'CuO → Cu (Reduced: −O)',
        }
      : {
          r1: '2Cu',
          r2: 'O₂',
          p1: '2CuO',
          p2: null,
          oxLabel: 'Cu → CuO (Oxidised: +O)',
          redLabel: 'O₂ gains e⁻ (Reduced)',
        };

  return (
    <LabCanvas>
      {/* Top Animated Oxygen-Transfer Arrow Diagram */}
      <g transform="translate(64, 14)">
        <rect x="0" y="0" width="512" height="94" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

        {/* Reactant 1 & 2 */}
        <rect x="26" y="16" width="66" height="28" rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
        <text x="59" y="34" textAnchor="middle" className="fill-sky-900 font-mono text-[13px] font-bold">
          {diag.r1}
        </text>

        <text x="108" y="34" textAnchor="middle" className="fill-slate-500 font-mono text-[14px] font-bold">
          +
        </text>

        <rect x="124" y="16" width="66" height="28" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
        <text x="157" y="34" textAnchor="middle" className="fill-amber-900 font-mono text-[13px] font-bold">
          {diag.r2}
        </text>

        {/* Reaction arrow */}
        <line x1="204" y1="30" x2="254" y2="30" stroke="#475569" strokeWidth="2.2" />
        <polygon points="252,25 262,30 252,35" fill="#475569" />
        <text x="230" y="23" textAnchor="middle" className="fill-orange-600 text-[10px] font-bold">
          Δ
        </text>

        {/* Products */}
        <rect x="272" y="16" width="68" height="28" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
        <text x="306" y="34" textAnchor="middle" className="fill-emerald-900 font-mono text-[13px] font-bold">
          {diag.p1}
        </text>

        {diag.p2 && (
          <g>
            <text x="356" y="34" textAnchor="middle" className="fill-slate-500 font-mono text-[14px] font-bold">
              +
            </text>
            <rect x="372" y="16" width="68" height="28" rx="8" fill="#ffedd5" stroke="#ea580c" strokeWidth="1.5" />
            <text x="406" y="34" textAnchor="middle" className="fill-orange-900 font-mono text-[13px] font-bold">
              {diag.p2}
            </text>
          </g>
        )}

        {/* Curved Oxygen-Transfer Arc */}
        {isRed || isZnO ? (
          <g>
            <path
              d="M 60 15 Q 108 -6 156 15"
              fill="none"
              stroke="#ef4444"
              strokeWidth="2"
              className={active ? 'ch01-flow-dash' : undefined}
            />
            <polygon points="151,10 160,16 149,17" fill="#ef4444" />
            <g>
              {active && (
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="60 14; 108 0; 154 14"
                  dur="1.8s"
                  repeatCount="indefinite"
                />
              )}
              <circle cx={active ? 0 : 108} cy={active ? 0 : 3} r="8" fill="#ef4444" stroke="#ffffff" strokeWidth="1.2" />
              <text x={active ? 0 : 108} y={active ? 3 : 6} textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
                O
              </text>
            </g>
          </g>
        ) : (
          <g>
            <path
              d="M 156 15 Q 108 -6 62 15"
              fill="none"
              stroke="#ef4444"
              strokeWidth="2"
              className={active ? 'ch01-flow-dash' : undefined}
            />
            <polygon points="67,10 58,16 69,17" fill="#ef4444" />
            <g>
              {active && (
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="154 14; 108 0; 62 14"
                  dur="1.8s"
                  repeatCount="indefinite"
                />
              )}
              <circle cx={active ? 0 : 108} cy={active ? 0 : 3} r="8" fill="#ef4444" stroke="#ffffff" strokeWidth="1.2" />
              <text x={active ? 0 : 108} y={active ? 3 : 6} textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
                O
              </text>
            </g>
          </g>
        )}

        {/* Oxidised & Reduced Status Badges */}
        <rect x="26" y="56" width="214" height="26" rx="13" fill="#fff7ed" stroke="#fdba74" />
        <text x="133" y="73" textAnchor="middle" className="fill-orange-800 text-[11px] font-bold">
          {diag.oxLabel}
        </text>

        <rect x="256" y="56" width="230" height="26" rx="13" fill="#eff6ff" stroke="#93c5fd" />
        <text x="371" y="73" textAnchor="middle" className="fill-blue-800 text-[11px] font-bold">
          {diag.redLabel}
        </text>
      </g>

      {/* Main Reaction Apparatus */}
      {isRed ? (
        /* Reduction Mode: Glass Combustion Tube + H2 Gas Stream + Condensing H2O */
        <g>
          <BunsenBurner x={320} y={322} heat={values.drive * 0.85} label="Bunsen Burner" />
          <HeatWave x={288} y={206} width={64} height={36} intensity={d} count={3} />

          {/* Retort clamp holding combustion tube */}
          <rect x="196" y="190" width="6" height="132" fill="#64748b" />
          <rect x="176" y="316" width="46" height="6" rx="2" fill="#334155" />
          <rect x="193" y="182" width="12" height="18" rx="2" fill="#475569" />

          {/* Hard-glass combustion tube */}
          <rect x="148" y="176" width="344" height="30" rx="4" fill="url(#glass-sheen)" stroke="#64748b" strokeWidth="2.2" />
          {/* Left H2 inlet nozzle */}
          <path d="M 96 191 L 148 191" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          <path d="M 96 191 L 148 191" stroke="#bae6fd" strokeWidth="2.5" strokeLinecap="round" />

          {/* Flowing H2 gas stream & molecules */}
          <g opacity={0.35 + d * 0.65}>
            <line
              x1="76"
              y1="191"
              x2="245"
              y2="191"
              stroke="#0284c7"
              strokeWidth="2.5"
              className={active ? 'ch01-flow-dash' : undefined}
            />
            {[0, 1, 2].map((idx) => (
              <g key={idx}>
                {active && (
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values="100 186; 270 186"
                    dur="2.1s"
                    begin={`${-idx * 0.7}s`}
                    repeatCount="indefinite"
                  />
                )}
                <circle cx={active ? -3 : 120 + idx * 36} cy={active ? 0 : 186} r="3.5" fill="#38bdf8" stroke="#0284c7" strokeWidth="0.8" />
                <circle cx={active ? 3 : 126 + idx * 36} cy={active ? 0 : 186} r="3.5" fill="#38bdf8" stroke="#0284c7" strokeWidth="0.8" />
              </g>
            ))}
            <text x="108" y="170" textAnchor="middle" className="fill-sky-700 font-mono text-[11px] font-bold">
              H₂(g) →
            </text>
          </g>

          {/* Porcelain boat + CuO -> Cu powder inside combustion tube */}
          <g transform="translate(268, 184)">
            <path d="M 4 14 L 100 14 L 90 21 L 14 21 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 18 14 Q 52 -4 86 14 Z" fill={powderColor} stroke="#334155" strokeWidth="1" />
          </g>
          <text x="320" y="166" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
            {d > 0.55 ? 'Cu (Reddish-Brown)' : 'CuO (Black)'}
          </text>

          {/* Condensing H2O droplets & steam at cooler right mouth */}
          {d > 0.1 && (
            <g>
              {SEED_POINTS.slice(0, Math.ceil(d * 6)).map(([px, py], idx) => (
                <ellipse
                  key={idx}
                  cx={410 + px * 68}
                  cy={181 + py * 20}
                  rx="2.3"
                  ry="3"
                  fill="#7dd3fc"
                  fillOpacity={0.85 * d}
                  stroke="#0284c7"
                  strokeWidth="0.6"
                />
              ))}
              <circle cx="496" cy="198" r="3" fill="#38bdf8" className="ch01-drip" />
              <GasPlume x={492} y={136} width={44} height={56} intensity={d * 0.75} color="#bae6fd" opacity={0.65} kind="steam" label="H₂O" />
            </g>
          )}
        </g>
      ) : (
        /* Oxidation (Cu + O2) or ZnO + C: Wire-Gauze Tripod + Porcelain China Dish + Bunsen Burner */
        <g>
          <BunsenBurner x={320} y={322} heat={values.drive} label="Bunsen Burner" />
          <WireGauzeTripod x={320} y={322} standHeight={86} width={132} heat={values.drive} />
          <HeatWave x={284} y={208} width={72} height={34} intensity={d} count={3} />

          {/* Porcelain China Dish */}
          <g transform="translate(230, 198)">
            <path
              d="M 16 14 Q 90 54 164 14 L 154 24 Q 90 58 26 24 Z"
              fill="#f8fafc"
              stroke="#64748b"
              strokeWidth="2.2"
            />
            <ellipse cx="90" cy="14" rx="74" ry="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.8" />
            {/* Powder mound */}
            <path d="M 42 15 Q 90 -12 138 15 Z" fill={powderColor} stroke="#475569" strokeWidth="1.2" />
            {isZnO && (
              <ParticleCluster
                x={48}
                y={1}
                width={84}
                height={14}
                count={12}
                color={d > 0.6 ? '#cbd5e1' : '#1e293b'}
                strokeColor="#475569"
                radius={2}
                motion="none"
                shape="flake"
              />
            )}
            <g transform="translate(220, 14)">
              <rect x="-78" y="-12" width="156" height="24" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
              <text x="0" y="4" textAnchor="middle" className="fill-slate-700 font-mono text-[10.5px] font-bold">
                {isZnO
                  ? d > 0.55
                    ? 'Zn(s) + CO(g)↑'
                    : 'ZnO + C (Crucible)'
                  : d > 0.55
                    ? 'CuO (Black Layer)'
                    : 'Cu Powder (Brown)'}
              </text>
            </g>
          </g>

          {/* O2 molecules approaching in Oxidation mode; CO gas plume rising in ZnO + C */}
          {!isZnO ? (
            <g>
              {[0, 1, 2].map((idx) => (
                <g key={idx} opacity={0.45 + d * 0.55}>
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={`${245 + idx * 65} 134; ${265 + idx * 50} 188; ${245 + idx * 65} 134`}
                    dur={`${2.1 + idx * 0.3}s`}
                    repeatCount="indefinite"
                  />
                  <circle cx="-4" cy="0" r="4.5" fill="#ef4444" stroke="#991b1b" strokeWidth="0.9" />
                  <circle cx="4" cy="0" r="4.5" fill="#ef4444" stroke="#991b1b" strokeWidth="0.9" />
                </g>
              ))}
              <text x="415" y="152" className="fill-rose-600 font-mono text-[11px] font-bold">
                O₂(g) from air
              </text>
            </g>
          ) : (
            d > 0.15 && (
              <GasPlume x={294} y={118} width={52} height={74} intensity={d * 0.85} color="#94a3b8" opacity={0.6} kind="gas" label="CO(g)↑" />
            )
          )}
        </g>
      )}
    </LabCanvas>
  );
}

// CH01-SIM-17: Corrosion Laboratory (Section 1.3.1)
export function Sim17Corrosion({ preset, values }) {
  const metalGradId = useId();
  const t = clamp01((values.time ?? 0) / 100);
  const isDry = preset === 'dry';

  const cfg = {
    iron: {
      shape: 'bolt',
      baseA: '#cbd5e1',
      baseB: '#64748b',
      coat: '#b45309',
      coatAlt: '#9a3412',
      gasLabel: 'O₂ + H₂O (Moist Air)',
      gasColor: '#ef4444',
      layerName: 'Flaky Rust: Fe₂O₃·xH₂O',
      eq: '4Fe + 3O₂ + xH₂O → 2Fe₂O₃·xH₂O',
      atom: 'Fe',
    },
    copper: {
      shape: 'coin',
      baseA: '#f59e0b',
      baseB: '#b45309',
      coat: '#10b981',
      coatAlt: '#047857',
      gasLabel: 'CO₂ + O₂ + H₂O',
      gasColor: '#64748b',
      layerName: 'Green Patina: CuCO₃·Cu(OH)₂',
      eq: '2Cu + H₂O + CO₂ + O₂ → Cu(OH)₂ + CuCO₃',
      atom: 'Cu',
    },
    silver: {
      shape: 'spoon',
      baseA: '#f8fafc',
      baseB: '#94a3b8',
      coat: '#1e293b',
      coatAlt: '#0f172a',
      gasLabel: 'H₂S(g) + Air',
      gasColor: '#eab308',
      layerName: 'Black Tarnish: Ag₂S',
      eq: '4Ag + 2H₂S + O₂ → 2Ag₂S + 2H₂O',
      atom: 'Ag',
    },
    dry: {
      shape: 'bolt',
      baseA: '#cbd5e1',
      baseB: '#64748b',
      coat: '#cbd5e1',
      coatAlt: '#94a3b8',
      gasLabel: 'Dry Air (CaCl₂ Desiccant)',
      gasColor: '#ef4444',
      layerName: 'No Corrosion (Stays Shiny)',
      eq: 'No Moisture → No Rusting',
      atom: 'Fe',
    },
  };
  const c = cfg[preset] || cfg.iron;
  const effT = isDry ? 0 : t;
  const surfaceA = lerpColor(c.baseA, c.coat, effT * 0.85);
  const surfaceB = lerpColor(c.baseB, c.coatAlt, effT * 0.9);

  return (
    <LabCanvas>
      <defs>
        <linearGradient id={metalGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={surfaceA} />
          <stop offset="50%" stopColor={surfaceB} />
          <stop offset="100%" stopColor={surfaceA} />
        </linearGradient>
      </defs>

      {/* Left Environmental Chamber */}
      <g transform="translate(46, 30)">
        {/* Chamber Dome / Bell Jar */}
        <path
          d="M 16 290 L 16 74 Q 16 14 176 14 Q 336 14 336 74 L 336 290 Z"
          fill="url(#glass-sheen)"
          stroke="#64748b"
          strokeWidth="2.4"
        />
        {/* Chamber Metallic Base */}
        <rect x="6" y="282" width="340" height="10" rx="4" fill="#334155" />

        {/* Environment badge inside chamber top */}
        <rect x="86" y="26" width="180" height="24" rx="12" fill={isDry ? '#fefce8' : '#eff6ff'} stroke={isDry ? '#eab308' : '#60a5fa'} />
        <text x="176" y="42" textAnchor="middle" className="fill-slate-700 font-mono text-[10.5px] font-bold">
          {c.gasLabel}
        </text>

        {/* Moisture droplets in moist chambers */}
        {!isDry &&
          SEED_POINTS.slice(0, 10).map(([px, py], idx) => (
            <ellipse
              key={idx}
              cx={38 + px * 276}
              cy={62 + py * 198}
              rx="2.6"
              ry="3.6"
              fill="#38bdf8"
              fillOpacity="0.65"
              className="ch01-float-slow"
              style={{ '--ch01-delay': `${-(idx * 0.35)}s` }}
            />
          ))}

        {/* Colliding O2 / CO2 / H2S gas molecules */}
        {SEED_POINTS.slice(0, 6).map(([px, py], idx) => {
          const sx = 46 + px * 260;
          const sy = 64 + py * 170;
          return (
            <g key={`mol-${idx}`}>
              <animateTransform
                attributeName="transform"
                type="translate"
                values={`${sx} ${sy}; ${176 + (sx - 176) * 0.45} ${166 + (sy - 166) * 0.45}; ${sx} ${sy}`}
                dur={`${2.2 + (idx % 3) * 0.45}s`}
                repeatCount="indefinite"
              />
              <circle cx="-3" cy="0" r="3.8" fill={c.gasColor} stroke="#334155" strokeWidth="0.7" />
              <circle cx="3" cy="0" r="3.8" fill={c.gasColor} stroke="#334155" strokeWidth="0.7" />
            </g>
          );
        })}

        {/* Detailed 2D Metal Specimen */}
        <g transform="translate(176, 172)">
          {c.shape === 'coin' && (
            <g>
              <circle cx="0" cy="0" r="68" fill={`url(#${metalGradId})`} stroke="#475569" strokeWidth="2.8" />
              <circle cx="0" cy="0" r="57" fill="none" stroke="#475569" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.65" />
              {/* Embossed emblem */}
              <polygon
                points="0,-32 10,-10 34,-10 14,5 22,28 0,14 -22,28 -14,5 -34,-10 -10,-10"
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                opacity="0.55"
              />
              {effT > 0.08 && (
                <ParticleCluster
                  x={-52}
                  y={-52}
                  width={104}
                  height={104}
                  count={Math.ceil(effT * 22)}
                  color={c.coat}
                  strokeColor={c.coatAlt}
                  radius={3.8}
                  motion="none"
                  shape="flake"
                  opacity={0.78}
                />
              )}
            </g>
          )}

          {c.shape === 'spoon' && (
            <g>
              {/* Spoon bowl */}
              <ellipse cx="-52" cy="0" rx="44" ry="26" fill={`url(#${metalGradId})`} stroke="#475569" strokeWidth="2.4" />
              <ellipse cx="-52" cy="2" rx="33" ry="17" fill={surfaceB} fillOpacity="0.45" />
              {/* Spoon neck & decorative handle */}
              <path
                d="M -10 -7 L 94 -9 Q 108 -9 108 0 Q 108 9 94 9 L -10 7 Z"
                fill={`url(#${metalGradId})`}
                stroke="#475569"
                strokeWidth="2.2"
              />
              <line x1="-78" y1="-10" x2="-36" y2="-14" stroke="#ffffff" strokeOpacity={0.6 * (1 - effT * 0.8)} strokeWidth="2" strokeLinecap="round" />
              {effT > 0.08 && (
                <ParticleCluster
                  x={-88}
                  y={-20}
                  width={178}
                  height={40}
                  count={Math.ceil(effT * 20)}
                  color={c.coat}
                  strokeColor={c.coatAlt}
                  radius={3.4}
                  motion="none"
                  shape="flake"
                  opacity={0.82}
                />
              )}
            </g>
          )}

          {c.shape === 'bolt' && (
            <g>
              {/* Hex bolt head */}
              <rect x="-92" y="-26" width="28" height="52" rx="4" fill={`url(#${metalGradId})`} stroke="#334155" strokeWidth="2.2" />
              <line x1="-90" y1="-10" x2="-66" y2="-10" stroke="#475569" strokeWidth="1.5" />
              <line x1="-90" y1="10" x2="-66" y2="10" stroke="#475569" strokeWidth="1.5" />
              {/* Bolt shaft */}
              <rect x="-64" y="-14" width="154" height="28" rx="3" fill={`url(#${metalGradId})`} stroke="#334155" strokeWidth="2.2" />
              {/* Thread grooves */}
              {[18, 30, 42, 54, 66, 78].map((tx) => (
                <line key={tx} x1={tx} y1="-14" x2={tx - 5} y2="14" stroke="#475569" strokeWidth="1.4" opacity="0.65" />
              ))}
              {/* Shiny highlight */}
              <line
                x1="-56"
                y1="-7"
                x2="78"
                y2="-7"
                stroke="#ffffff"
                strokeOpacity={0.65 * (1 - effT * 0.85)}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Flaky rust patches + falling rust flakes */}
              {effT > 0.08 && (
                <g>
                  <ParticleCluster
                    x={-84}
                    y={-20}
                    width={166}
                    height={40}
                    count={Math.ceil(effT * 22)}
                    color={c.coat}
                    strokeColor={c.coatAlt}
                    radius={3.6}
                    motion="none"
                    shape="flake"
                    opacity={0.88}
                  />
                  {effT > 0.35 && (
                    <ParticleCluster
                      x={-50}
                      y={16}
                      width={120}
                      height={50}
                      count={Math.ceil(effT * 6)}
                      color={c.coat}
                      strokeColor={c.coatAlt}
                      radius={2.4}
                      motion="ash"
                      shape="flake"
                    />
                  )}
                </g>
              )}
            </g>
          )}
        </g>

        {/* Desiccant dish in Dry Air Control */}
        {isDry && (
          <g transform="translate(230, 260)">
            <path d="M 0 8 Q 36 24 72 8 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <ParticleCluster x={14} y={2} width={44} height={8} count={10} color="#ffffff" strokeColor="#94a3b8" radius={2} motion="none" />
            <text x="36" y="3" textAnchor="middle" className="fill-slate-500 text-[9px] font-bold">
              CaCl₂
            </text>
          </g>
        )}
      </g>

      {/* Right Side: Surface Layer Zoom Inset & Equation Card */}
      <ZoomInset
        x={510}
        y={132}
        r={72}
        title="Surface Layer"
        borderColor={isDry ? '#0f766e' : c.coat}
        bgColor="#f8fafc"
        targetX={260}
        targetY={200}
      >
        {/* Base metal lattice rows */}
        {[-36, -12, 12, 36].map((ax) =>
          [16, 40].map((ay) => (
            <g key={`${ax}-${ay}`}>
              <circle cx={ax} cy={ay} r="10" fill={c.baseA} stroke="#475569" strokeWidth="1.2" />
              <text x={ax} y={ay + 3} textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold">
                {c.atom}
              </text>
            </g>
          ))
        )}
        {/* Progressive corrosion crust layer above metal atoms */}
        {effT > 0.08 && (
          <g>
            <rect
              x="-72"
              y={6 - effT * 26}
              width="144"
              height={effT * 28}
              fill={c.coat}
              fillOpacity="0.82"
            />
            <ParticleCluster
              x={-56}
              y={-22}
              width={112}
              height={30}
              count={Math.ceil(effT * 14)}
              color={c.coatAlt}
              strokeColor="#334155"
              radius={3.2}
              motion="none"
              shape="flake"
            />
          </g>
        )}
        {isDry && (
          <text x="0" y="-22" textAnchor="middle" className="fill-teal-700 font-mono text-[10px] font-bold">
            Shiny Surface
          </text>
        )}
      </ZoomInset>

      {/* Summary card below zoom */}
      <g transform="translate(410, 224)">
        <rect x="0" y="0" width="204" height="72" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
        <text x="102" y="24" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
          {c.layerName}
        </text>
        <text x="102" y="45" textAnchor="middle" className="fill-teal-700 font-mono text-[9.5px] font-bold">
          {c.eq}
        </text>
        <text x="102" y="62" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
          Exposure: {Math.round(t * 100)}%
        </text>
      </g>
    </LabCanvas>
  );
}

// CH01-SIM-18: Rancidity & Food Preservation Simulator (Section 1.3.2)
export function Sim18Rancidity({ preset, values }) {
  const t = clamp01((values.time ?? 0) / 100);
  const rates = { open: 1.0, airtight: 0.26, nitrogen: 0.04, antioxidant: 0.16 };
  const ox = clamp01(t * (rates[preset] ?? 1));
  const freshness = Math.round((1 - ox) * 100);
  const chipColor = lerpColor('#fde047', '#a16207', ox);
  const isN2 = preset === 'nitrogen';
  const isAirtight = preset === 'airtight';
  const isAntiox = preset === 'antioxidant';
  const isOpen = preset === 'open';

  const statusText = ox < 0.25 ? 'Fresh & Crisp' : ox < 0.6 ? 'Mild Oxidation' : 'Rancid (Off-odour)';
  const gaugeColor = ox < 0.25 ? '#10b981' : ox < 0.6 ? '#f59e0b' : '#ef4444';

  return (
    <LabCanvas>
      {/* Left/Center Zone: Detailed Food Container */}
      <g transform="translate(54, 48)">
        {isN2 ? (
          /* Puffed N2-flushed Foil Chips Packet */
          <g transform="translate(46, 18)">
            {/* External blocked O2 molecules */}
            {SEED_POINTS.slice(0, 6).map(([px, py], idx) => (
              <g key={`ext-${idx}`}>
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values={`${px < 0.5 ? -24 : 244} ${30 + py * 160}; ${px < 0.5 ? -8 : 228} ${30 + py * 160}; ${px < 0.5 ? -24 : 244} ${30 + py * 160}`}
                  dur={`${1.9 + idx * 0.25}s`}
                  repeatCount="indefinite"
                />
                <circle cx="-3.5" cy="0" r="3.8" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
                <circle cx="3.5" cy="0" r="3.8" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
              </g>
            ))}
            {/* Puffed bag silhouette */}
            <path
              d="M 14 14 L 206 14 L 194 34 Q 214 122 194 210 L 206 230 L 14 230 L 26 210 Q 6 122 26 34 Z"
              fill="#ecfeff"
              stroke="#0e7490"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Top & bottom foil crimp seals */}
            <rect x="14" y="14" width="192" height="16" rx="2" fill="#0891b2" fillOpacity="0.22" stroke="#0e7490" strokeWidth="1.5" />
            <rect x="14" y="214" width="192" height="16" rx="2" fill="#0891b2" fillOpacity="0.22" stroke="#0e7490" strokeWidth="1.5" />

            {/* Chips inside bag */}
            {[64, 110, 152, 86, 134].map((cx, i) => (
              <ellipse key={i} cx={cx} cy={156 + (i % 2) * 20} rx="24" ry="12" fill={chipColor} stroke="#ca8a04" strokeWidth="1.4" />
            ))}

            {/* Protective N2 molecules cushioning chips */}
            {SEED_POINTS.slice(0, 8).map(([px, py], idx) => (
              <g key={`n2-${idx}`} className="ch01-float-slow" style={{ '--ch01-delay': `${-(idx * 0.3)}s` }}>
                <circle cx={40 + px * 136} cy={46 + py * 84} r="4.2" fill="#06b6d4" stroke="#155e75" strokeWidth="0.8" />
                <circle cx={48 + px * 136} cy={46 + py * 84} r="4.2" fill="#06b6d4" stroke="#155e75" strokeWidth="0.8" />
              </g>
            ))}
            <text x="110" y="252" textAnchor="middle" className="fill-cyan-800 font-mono text-[11px] font-bold">
              N₂ Cushion (O₂ Excluded)
            </text>
          </g>
        ) : isAirtight ? (
          /* Airtight Glass Jar with Clasp Lid */
          <g transform="translate(56, 22)">
            {/* External blocked O2 */}
            {SEED_POINTS.slice(0, 6).map(([px, py], idx) => (
              <g key={`ext-${idx}`}>
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values={`${px < 0.5 ? -22 : 222} ${40 + py * 150}; ${px < 0.5 ? -4 : 204} ${40 + py * 150}; ${px < 0.5 ? -22 : 222} ${40 + py * 150}`}
                  dur={`${2 + idx * 0.25}s`}
                  repeatCount="indefinite"
                />
                <circle cx="-3.5" cy="0" r="3.8" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
                <circle cx="3.5" cy="0" r="3.8" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
              </g>
            ))}
            {/* Lid & rubber gasket */}
            <rect x="26" y="10" width="148" height="18" rx="5" fill="#475569" stroke="#1e293b" strokeWidth="1.5" />
            <rect x="30" y="28" width="140" height="7" rx="2" fill="#f97316" />
            {/* Glass jar body */}
            <rect x="14" y="35" width="172" height="190" rx="20" fill="url(#glass-sheen)" stroke="#0f766e" strokeWidth="2.5" />
            {/* Chips */}
            {[58, 100, 142, 78, 122].map((cx, i) => (
              <ellipse key={i} cx={cx} cy={166 + (i % 2) * 18} rx="24" ry="12" fill={chipColor} stroke="#ca8a04" strokeWidth="1.4" />
            ))}
            {/* Tiny residual O2 inside */}
            {[0, 1].map((idx) => (
              <circle
                key={idx}
                cx={66 + idx * 68}
                cy={78 + idx * 24}
                r="4"
                fill="#ef4444"
                opacity="0.45"
                className="ch01-particle-osc"
              />
            ))}
            <text x="100" y="248" textAnchor="middle" className="fill-teal-800 font-mono text-[11px] font-bold">
              Airtight Seal (Slowed O₂)
            </text>
          </g>
        ) : (
          /* Open Air Dish or Antioxidant-Protected Dish */
          <g transform="translate(36, 36)">
            {/* Dish / Bowl */}
            <path
              d="M 16 144 L 244 144 L 216 206 Q 130 220 44 206 Z"
              fill="#f8fafc"
              stroke="#64748b"
              strokeWidth="2.4"
            />
            <ellipse cx="130" cy="144" rx="114" ry="14" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />

            {/* Crisp chips in dish */}
            {[74, 130, 186, 102, 158].map((cx, i) => (
              <ellipse key={i} cx={cx} cy={136 + (i % 2) * 14} rx="27" ry="13" fill={chipColor} stroke="#ca8a04" strokeWidth="1.5" />
            ))}

            {/* Antioxidant protective shield badges if Antioxidant mode */}
            {isAntiox &&
              [80, 130, 180].map((ax, idx) => (
                <g key={idx} transform={`translate(${ax}, 110)`} className="ch01-float-slow">
                  <circle cx="0" cy="0" r="11" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
                  <text x="0" y="3.5" textAnchor="middle" className="fill-emerald-800 font-mono text-[9px] font-bold">
                    AO
                  </text>
                </g>
              ))}

            {/* Colliding O2 molecules */}
            {SEED_POINTS.slice(0, 7).map(([px, py], idx) => {
              const sx = 28 + px * 204;
              const sy = 14 + py * 54;
              const targetY = isAntiox ? 90 : 128;
              return (
                <g key={`o2-${idx}`}>
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={`${sx} ${sy}; ${sx} ${targetY}; ${sx} ${sy}`}
                    dur={`${1.8 + (idx % 3) * 0.35}s`}
                    repeatCount="indefinite"
                  />
                  <circle cx="-3.5" cy="0" r="4" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
                  <circle cx="3.5" cy="0" r="4" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
                </g>
              );
            })}

            {/* Off-odour fumes when rancid in Open Air */}
            {isOpen && ox > 0.35 && (
              <GasPlume
                x={92}
                y={22}
                width={76}
                height={70}
                intensity={ox}
                color="#a16207"
                opacity={0.42}
                kind="steam"
                label="Off-odour"
              />
            )}

            <text x="130" y="236" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
              {isAntiox ? 'Antioxidant (Intercepts O₂)' : 'Open Air (Unprotected Fats)'}
            </text>
          </g>
        )}
      </g>

      {/* Top-Right Freshness & Oxidation Gauge */}
      <g transform="translate(388, 28)">
        <rect x="0" y="0" width="214" height="96" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="16" y="24" className="fill-slate-700 text-[11px] font-bold">
          Freshness vs Oxidation
        </text>
        <text x="198" y="24" textAnchor="end" fill={gaugeColor} className="font-mono text-[11px] font-bold">
          {freshness}% Fresh
        </text>

        {/* Bar track */}
        <rect x="16" y="36" width="182" height="14" rx="7" fill="#e2e8f0" />
        <rect x="16" y="36" width={Math.max(8, 182 * (1 - ox))} height="14" rx="7" fill={gaugeColor} />

        {/* Status badge */}
        <rect x="16" y="60" width="182" height="24" rx="12" fill="#ffffff" stroke={gaugeColor} strokeWidth="1.2" />
        <text x="107" y="76" textAnchor="middle" fill={gaugeColor} className="text-[11px] font-bold">
          {statusText}
        </text>
      </g>

      {/* Bottom-Right Lipid-Oxidation Micro-View */}
      <g transform="translate(388, 140)">
        <rect x="0" y="0" width="214" height="162" rx="14" fill="#f8fafc" stroke="#0f766e" strokeWidth="1.6" />
        <text x="107" y="20" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
          Lipid Oxidation Micro-View
        </text>

        {/* Stylized Fat / Lipid Molecule (glycerol + 3 fatty acid chains) */}
        <g transform="translate(26, 46)">
          <rect x="0" y="6" width="14" height="64" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="1.4" />
          {[14, 38, 62].map((cy, idx) => (
            <path
              key={idx}
              d={`M 14 ${cy} L 34 ${cy - 6} L 54 ${cy + 6} L 74 ${cy - 6} L 94 ${cy + 6} L 114 ${cy - 4}`}
              fill="none"
              stroke={ox > 0.35 && idx < 2 ? '#a16207' : '#eab308'}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Attacking O2 or Protective Barriers */}
          {isN2 && (
            <g>
              {SEED_POINTS_24.slice(0, 5).map(([px, py], idx) => (
                <circle
                  key={idx}
                  cx={46 + px * 88}
                  cy={py * 74}
                  r="5.5"
                  fill="#06b6d4"
                  stroke="#0e7490"
                  strokeWidth="1"
                  className="ch01-float-slow"
                />
              ))}
              <text x="80" y="96" textAnchor="middle" className="fill-cyan-700 text-[10px] font-bold">
                N₂ blocks O₂ contact
              </text>
            </g>
          )}

          {isAntiox && (
            <g>
              {[18, 56].map((ay, idx) => (
                <g key={idx} transform={`translate(114, ${ay})`}>
                  <circle cx="0" cy="0" r="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.4" />
                  <text x="0" y="3.5" textAnchor="middle" className="fill-emerald-800 font-mono text-[8.5px] font-bold">
                    AO
                  </text>
                </g>
              ))}
              <text x="80" y="96" textAnchor="middle" className="fill-emerald-700 text-[10px] font-bold">
                Antioxidant traps O₂
              </text>
            </g>
          )}

          {isAirtight && (
            <g>
              <line x1="130" y1="-4" x2="130" y2="80" stroke="#0f766e" strokeWidth="3" strokeDasharray="5 3" />
              <circle cx="148" cy="34" r="4.5" fill="#ef4444" className="ch01-particle-osc" />
              <text x="80" y="96" textAnchor="middle" className="fill-teal-700 text-[10px] font-bold">
                Seal limits O₂ entry
              </text>
            </g>
          )}

          {isOpen && (
            <g>
              {[14, 46].map((oy, idx) => {
                const [, py] = seededPoint(idx, 3);
                return (
                  <g key={idx}>
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values={`152 ${oy + py * 12}; 96 ${oy}; 152 ${oy + py * 12}`}
                      dur={`${1.6 + idx * 0.4}s`}
                      repeatCount="indefinite"
                    />
                    <circle cx="-3" cy="0" r="4.5" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
                    <circle cx="4" cy="0" r="4.5" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
                  </g>
                );
              })}
              <text x="80" y="96" textAnchor="middle" className="fill-rose-700 text-[10px] font-bold">
                O₂ attacks fat chains
              </text>
            </g>
          )}
        </g>
      </g>
    </LabCanvas>
  );
}
