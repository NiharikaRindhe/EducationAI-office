import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';
import { clamp01 } from '../../Chapter01/sims/labMath';

// Shared small atom & bond helpers for crisp 2D structural chemistry diagrams
const AtomCircle = ({ x, y, label, fill = '#334155', stroke = '#0f172a', textColor = '#ffffff', r = 14, fontSize = 11 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={1.6} />
    <text x={x} y={y + 4} textAnchor="middle" fontSize={fontSize} fontWeight="800" fill={textColor}>
      {label}
    </text>
  </g>
);

const CarbonAtom = ({ x, y, highlight = false, tag }) => (
  <g>
    {highlight && <circle cx={x} cy={y} r={20} fill="#0d9488" fillOpacity={0.16} stroke="#0f766e" strokeWidth={1.2} strokeDasharray="3 2" />}
    <AtomCircle x={x} y={y} label="C" fill="#1e293b" stroke={highlight ? '#0f766e' : '#0f172a'} textColor="#f8fafc" r={15} fontSize={12} />
    {tag && (
      <text x={x} y={y - 21} textAnchor="middle" fontSize={9} fontWeight="700" fill="#0f766e">
        {tag}
      </text>
    )}
  </g>
);

const HydrogenAtom = ({ x, y, faded = false, highlight = false }) => (
  <g opacity={faded ? 0.28 : 1}>
    <AtomCircle
      x={x}
      y={y}
      label="H"
      fill={highlight ? '#ccfbf1' : '#f8fafc'}
      stroke={highlight ? '#0f766e' : '#64748b'}
      textColor="#0f172a"
      r={10.5}
      fontSize={10}
    />
  </g>
);

const CovalentBond = ({ x1, y1, x2, y2, order = 1, color = '#475569', highlight = false }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const stroke = highlight ? '#0f766e' : color;
  const w = highlight ? 3.2 : 2.2;

  if (order === 1) {
    return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={w} strokeLinecap="round" />;
  }
  if (order === 2) {
    const off = 3.2;
    return (
      <g stroke={stroke} strokeWidth={w - 0.3} strokeLinecap="round">
        <line x1={x1 + nx * off} y1={y1 + ny * off} x2={x2 + nx * off} y2={y2 + ny * off} />
        <line x1={x1 - nx * off} y1={y1 - ny * off} x2={x2 - nx * off} y2={y2 - ny * off} />
      </g>
    );
  }
  const off = 4.2;
  return (
    <g stroke={stroke} strokeWidth={w - 0.5} strokeLinecap="round">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <line x1={x1 + nx * off} y1={y1 + ny * off} x2={x2 + nx * off} y2={y2 + ny * off} />
      <line x1={x1 - nx * off} y1={y1 - ny * off} x2={x2 - nx * off} y2={y2 - ny * off} />
    </g>
  );
};

// =====================================================================
// SIM 06: Catenation & Single / Double / Triple Bonds
// =====================================================================
export function Sim06CatenationBuilder({ preset = 'ethane' }) {
  const specs = {
    ethane: { name: 'Ethane', formula: 'C₂H₆', order: 1, n: 2, tag: 'Saturated (Single C—C)' },
    propane: { name: 'Propane', formula: 'C₃H₈', order: 1, n: 3, tag: 'Saturated Chain (C—C—C)' },
    ethene: { name: 'Ethene', formula: 'C₂H₄', order: 2, n: 2, tag: 'Unsaturated (Double C=C)' },
    ethyne: { name: 'Ethyne', formula: 'C₂H₂', order: 3, n: 2, tag: 'Unsaturated (Triple C≡C)' },
  };
  const spec = specs[preset] || specs.ethane;

  const xs = spec.n === 3 ? [190, 310, 430] : [235, 385];
  const cy = 165;

  const renderHydrogens = () => {
    const bonds = [];
    const atoms = [];
    if (preset === 'ethane') {
      const pts = [
        [235, 165, 235, 102],
        [235, 165, 235, 228],
        [235, 165, 172, 165],
        [385, 165, 385, 102],
        [385, 165, 385, 228],
        [385, 165, 448, 165],
      ];
      pts.forEach(([x1, y1, x2, y2], idx) => {
        bonds.push(<CovalentBond key={`b${idx}`} x1={x1} y1={y1} x2={x2} y2={y2} />);
        atoms.push(<HydrogenAtom key={`h${idx}`} x={x2} y={y2} />);
      });
    } else if (preset === 'propane') {
      const pts = [
        [190, 165, 190, 104],
        [190, 165, 190, 226],
        [190, 165, 130, 165],
        [310, 165, 310, 104],
        [310, 165, 310, 226],
        [430, 165, 430, 104],
        [430, 165, 430, 226],
        [430, 165, 490, 165],
      ];
      pts.forEach(([x1, y1, x2, y2], idx) => {
        bonds.push(<CovalentBond key={`b${idx}`} x1={x1} y1={y1} x2={x2} y2={y2} />);
        atoms.push(<HydrogenAtom key={`h${idx}`} x={x2} y={y2} />);
      });
    } else if (preset === 'ethene') {
      const pts = [
        [235, 165, 192, 112],
        [235, 165, 192, 218],
        [385, 165, 428, 112],
        [385, 165, 428, 218],
      ];
      pts.forEach(([x1, y1, x2, y2], idx) => {
        bonds.push(<CovalentBond key={`b${idx}`} x1={x1} y1={y1} x2={x2} y2={y2} />);
        atoms.push(<HydrogenAtom key={`h${idx}`} x={x2} y={y2} />);
      });
    } else {
      const pts = [
        [235, 165, 168, 165],
        [385, 165, 452, 165],
      ];
      pts.forEach(([x1, y1, x2, y2], idx) => {
        bonds.push(<CovalentBond key={`b${idx}`} x1={x1} y1={y1} x2={x2} y2={y2} />);
        atoms.push(<HydrogenAtom key={`h${idx}`} x={x2} y={y2} />);
      });
    }
    return { bonds, atoms };
  };

  const { bonds, atoms } = renderHydrogens();

  return (
    <LabCanvas>
      {/* Header badge */}
      <g transform="translate(320, 32)">
        <rect x={-165} y={-16} width={330} height={32} rx={16} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
          {spec.name} ({spec.formula}) · {spec.tag}
        </text>
      </g>

      {/* Main structure card */}
      <rect x={60} y={66} width={520} height={210} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* C-C backbone highlight aura */}
      <rect
        x={xs[0] - 24}
        y={cy - 28}
        width={xs[xs.length - 1] - xs[0] + 48}
        height={56}
        rx={28}
        fill="#0d9488"
        fillOpacity={0.12}
        stroke="#0f766e"
        strokeOpacity={0.58}
        strokeWidth={1.5}
        strokeDasharray="5 3"
      />

      {bonds}
      {xs.slice(0, -1).map((x, idx) => (
        <CovalentBond
          key={`cc${idx}`}
          x1={x}
          y1={cy}
          x2={xs[idx + 1]}
          y2={cy}
          order={spec.order}
          highlight
        />
      ))}
      {atoms}
      {xs.map((x, idx) => (
        <CarbonAtom key={`c${idx}`} x={x} y={cy} highlight tag={`C${idx + 1} (4 bonds)`} />
      ))}

      {/* Shared e- pairs explanation bar */}
      <g transform="translate(320, 298)">
        <rect x={-230} y={-12} width={460} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
          {spec.order === 1
            ? '1 shared e⁻ pair between adjacent carbons · Strong C—C catenation backbone'
            : spec.order === 2
              ? '2 shared e⁻ pairs between C=C · Tetravalency satisfied (2 + 2 H bonds = 4)'
              : '3 shared e⁻ pairs between C≡C · Tetravalency satisfied (3 + 1 H bond = 4)'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 07: Structural Isomers (n-Butane vs 2-Methylpropane)
// =====================================================================
export function Sim07StructuralIsomers({ preset = 'compare', values = {} }) {
  const angle = clamp01((values.angle ?? 40) / 100);
  const flexDeg = (angle - 0.5) * 44;

  return (
    <LabCanvas>
      <g transform="translate(320, 28)">
        <rect x={-195} y={-15} width={390} height={30} rx={15} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'compare'
            ? 'Same Formula (C₄H₁₀), Different Connectivity = Structural Isomers'
            : 'Rotated / Bent Chain vs Branched Chain: Same C₄H₁₀ Isomer vs New Isomer'}
        </text>
      </g>

      {/* Left card: n-Butane straight chain */}
      <rect x={28} y={56} width={280} height={224} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={168} y={78} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        Butane (Straight 4-C Chain)
      </text>
      <text x={168} y={94} textAnchor="middle" fontSize={10.5} fontWeight="700" fill="#0f766e">
        C₄H₁₀ · Longest chain = 4 carbons
      </text>

      {/* Straight C4 skeleton */}
      <g transform="translate(168, 175)">
        {[
          [-90, 0, -30, 0],
          [-30, 0, 30, 0],
          [30, 0, 90, 0],
        ].map(([x1, y1, x2, y2], i) => (
          <CovalentBond key={i} x1={x1} y1={y1} x2={x2} y2={y2} highlight />
        ))}
        {/* H bonds */}
        {[
          [-90, 0, -90, -40], [-90, 0, -90, 40], [-90, 0, -124, 0],
          [-30, 0, -30, -40], [-30, 0, -30, 40],
          [30, 0, 30, -40], [30, 0, 30, 40],
          [90, 0, 90, -40], [90, 0, 90, 40], [90, 0, 124, 0],
        ].map(([x1, y1, x2, y2], i) => (
          <g key={i}>
            <CovalentBond x1={x1} y1={y1} x2={x2} y2={y2} />
            <HydrogenAtom x={x2} y={y2} />
          </g>
        ))}
        {[-90, -30, 30, 90].map((cx, idx) => (
          <CarbonAtom key={cx} x={cx} y={0} tag={`C${idx + 1}`} />
        ))}
      </g>

      {/* Right card: either Branched 2-methylpropane OR Rotated Butane */}
      <rect x={332} y={56} width={280} height={224} rx={12} fill="#ffffff" stroke={preset === 'compare' ? '#0f766e' : '#f59e0b'} strokeWidth={1.5} />
      <text x={472} y={78} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        {preset === 'compare' ? '2-Methylpropane (Branched)' : 'Bent 4-C Chain (NOT a New Isomer!)'}
      </text>
      <text x={472} y={94} textAnchor="middle" fontSize={10.5} fontWeight="700" fill={preset === 'compare' ? '#0f766e' : '#b45309'}>
        {preset === 'compare' ? 'C₄H₁₀ · Branch at C2 (3-C main + CH₃)' : 'C₄H₁₀ · Still 4-in-a-row connected!'}
      </text>

      {preset === 'compare' ? (
        <g transform="translate(472, 165)">
          <g transform={`rotate(${flexDeg * 0.2})`}>
            <CovalentBond x1={-70} y1={-12} x2={0} y2={-12} highlight />
            <CovalentBond x1={0} y1={-12} x2={70} y2={-12} highlight />
            <CovalentBond x1={0} y1={-12} x2={0} y2={58} color="#d97706" highlight={false} />
            {[
              [-70, -12, -70, -50], [-70, -12, -108, -12], [-70, -12, -70, 26],
              [0, -12, 0, -52],
              [70, -12, 70, -50], [70, -12, 108, -12], [70, -12, 70, 26],
              [0, 58, -36, 58], [0, 58, 36, 58], [0, 58, 0, 92],
            ].map(([x1, y1, x2, y2], i) => (
              <g key={i}>
                <CovalentBond x1={x1} y1={y1} x2={x2} y2={y2} />
                <HydrogenAtom x={x2} y={y2} />
              </g>
            ))}
            <CarbonAtom x={-70} y={-12} tag="C1" />
            <CarbonAtom x={0} y={-12} highlight tag="C2" />
            <CarbonAtom x={70} y={-12} tag="C3" />
            <CarbonAtom x={0} y={58} highlight />
            <text x={32} y={62} fontSize={9.5} fontWeight="800" fill="#d97706">CH₃ branch</text>
          </g>
        </g>
      ) : (
        <g transform="translate(472, 175)">
          {/* C1-C2-C3 horizontal, C3-C4 hinges smoothly upward/downward */}
          <CovalentBond x1={-78} y1={16} x2={-22} y2={16} highlight />
          <CovalentBond x1={-22} y1={16} x2={34} y2={16} highlight />
          <g transform={`translate(34, 16) rotate(${-55 - flexDeg})`}>
            <CovalentBond x1={0} y1={0} x2={56} y2={0} color="#d97706" />
            <CovalentBond x1={56} y1={0} x2={56} y2={-34} />
            <CovalentBond x1={56} y1={0} x2={56} y2={34} />
            <CovalentBond x1={56} y1={0} x2={88} y2={0} />
            <HydrogenAtom x={56} y={-34} />
            <HydrogenAtom x={56} y={34} />
            <HydrogenAtom x={88} y={0} />
            <CarbonAtom x={56} y={0} />
          </g>
          {[
            [-78, 16, -78, -22], [-78, 16, -78, 54], [-78, 16, -112, 16],
            [-22, 16, -22, -22], [-22, 16, -22, 54],
            [34, 16, 34, 54], [34, 16, 66, 38],
          ].map(([x1, y1, x2, y2], i) => (
            <g key={i}>
              <CovalentBond x1={x1} y1={y1} x2={x2} y2={y2} />
              <HydrogenAtom x={x2} y={y2} />
            </g>
          ))}
          <CarbonAtom x={-78} y={16} tag="C1" />
          <CarbonAtom x={-22} y={16} tag="C2" />
          <CarbonAtom x={34} y={16} tag="C3" />
        </g>
      )}

      <g transform="translate(320, 302)">
        <rect x={-235} y={-12} width={470} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
          {preset === 'compare'
            ? 'Both have 4 C + 10 H (C₄H₁₀), but different carbon skeleton connectivity'
            : 'Rotating C—C single bonds only bends butane; it stays the same n-butane molecule'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 08: Chains, Cyclic Rings & Benzene
// =====================================================================
export function Sim08CyclicRings({ preset = 'cyclohexane' }) {
  const ringR = 68;
  const cx = 320;
  const cy = 170;

  const hexVertices = Array.from({ length: 6 }, (_, i) => {
    const a = (i * 60 - 90) * (Math.PI / 180);
    return [cx + ringR * Math.cos(a), cy + ringR * Math.sin(a), a];
  });

  const openPts = [
    [130, 175], [205, 140], [280, 175], [355, 140], [430, 175], [505, 140],
  ];

  const meta = {
    hexane: { title: 'n-Hexane (Open Chain)', formula: 'C₆H₁₄', status: 'Saturated Open Chain · 6 C, 14 H' },
    cyclohexane: { title: 'Cyclohexane (Saturated Ring)', formula: 'C₆H₁₂', status: 'Saturated Ring · 6 C, 12 H (all C—C single bonds)' },
    benzene: { title: 'Benzene (Aromatic Unsaturated Ring)', formula: 'C₆H₆', status: 'Unsaturated Ring · 6 C, 6 H (3 alternating C=C bonds)' },
  }[preset] || { title: 'Cyclohexane', formula: 'C₆H₁₂', status: 'Saturated Ring' };

  return (
    <LabCanvas>
      <g transform="translate(320, 28)">
        <rect x={-195} y={-15} width={390} height={30} rx={15} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
          {meta.title} · {meta.formula}
        </text>
      </g>

      <rect x={70} y={56} width={500} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {preset === 'hexane' ? (
        <g>
          {openPts.slice(0, -1).map(([x1, y1], i) => {
            const [x2, y2] = openPts[i + 1];
            return <CovalentBond key={i} x1={x1} y1={y1} x2={x2} y2={y2} order={1} />;
          })}
          {openPts.map(([x, y], i) => {
            const hPts = i === 0
              ? [[x - 32, y], [x, y + 36], [x, y - 36]]
              : i === 5
                ? [[x + 32, y], [x, y - 36], [x, y + 36]]
                : i % 2 === 1
                  ? [[x - 14, y - 34], [x + 14, y - 34]]
                  : [[x - 14, y + 34], [x + 14, y + 34]];
            return (
              <g key={`hgrp${i}`}>
                {hPts.map(([hx, hy], j) => (
                  <g key={j}>
                    <CovalentBond x1={x} y1={y} x2={hx} y2={hy} />
                    <HydrogenAtom x={hx} y={hy} />
                  </g>
                ))}
              </g>
            );
          })}
          {openPts.map(([x, y], i) => (
            <CarbonAtom key={i} x={x} y={y} />
          ))}
        </g>
      ) : (
        <g>
          {hexVertices.map(([x1, y1], i) => {
            const [x2, y2] = hexVertices[(i + 1) % 6];
            const order = preset === 'benzene' && i % 2 === 0 ? 2 : 1;
            return <CovalentBond key={`e${i}`} x1={x1} y1={y1} x2={x2} y2={y2} order={order} highlight={order === 2} />;
          })}

          {hexVertices.map(([x, y, a], i) => {
            if (preset === 'benzene') {
              const hx = x + 36 * Math.cos(a);
              const hy = y + 36 * Math.sin(a);
              return (
                <g key={`bh${i}`}>
                  <CovalentBond x1={x} y1={y} x2={hx} y2={hy} />
                  <HydrogenAtom x={hx} y={hy} />
                </g>
              );
            }
            const hx1 = x + 36 * Math.cos(a - 0.25);
            const hy1 = y + 36 * Math.sin(a - 0.25);
            const hx2 = x + 36 * Math.cos(a + 0.25);
            const hy2 = y + 36 * Math.sin(a + 0.25);
            return (
              <g key={`ch${i}`}>
                <CovalentBond x1={x} y1={y} x2={hx1} y2={hy1} />
                <CovalentBond x1={x} y1={y} x2={hx2} y2={hy2} />
                <HydrogenAtom x={hx1} y={hy1} />
                <HydrogenAtom x={hx2} y={hy2} />
              </g>
            );
          })}

          {hexVertices.map(([x, y], i) => (
            <CarbonAtom key={`vc${i}`} x={x} y={y} />
          ))}
        </g>
      )}

      <g transform="translate(320, 302)">
        <rect x={-235} y={-12} width={470} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
          {meta.status}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 09: Alkanes, Alkenes & Alkynes General Formulas (n = 2..5)
// =====================================================================
export function Sim09GeneralFormulas({ preset = 'alkane', values = {} }) {
  const n = Math.max(2, Math.min(5, Math.round(values.n ?? 3)));
  const prefixes = { 2: 'Eth', 3: 'Prop', 4: 'But', 5: 'Pent' };
  const roots = {
    alkane: { suffix: 'ane', gen: 'CₙH₂ₙ₊₂', hCount: 2 * n + 2, order: 1, sat: 'Saturated' },
    alkene: { suffix: 'ene', gen: 'CₙH₂ₙ', hCount: 2 * n, order: 2, sat: 'Unsaturated (1 C=C)' },
    alkyne: { suffix: 'yne', gen: 'CₙH₂ₙ₋₂', hCount: 2 * n - 2, order: 3, sat: 'Unsaturated (1 C≡C)' },
  };
  const info = roots[preset] || roots.alkane;
  const subDigits = { 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 8: '₈', 10: '₁₀', 12: '₁₂' };
  const toSub = (num) => String(num).split('').map((d) => ({ 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' }[d] || d)).join('');
  const formula = `C${subDigits[n]}H${toSub(info.hCount)}`;
  const name = `${prefixes[n]}${info.suffix}`;

  const spacing = n === 5 ? 74 : n === 4 ? 88 : 108;
  const startX = 320 - ((n - 1) * spacing) / 2;
  const cy = 165;
  const xs = Array.from({ length: n }, (_, i) => startX + i * spacing);

  return (
    <LabCanvas>
      <g transform="translate(320, 28)">
        <rect x={-215} y={-15} width={430} height={30} rx={15} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
          {name} ({formula}) · General Formula: {info.gen} (n = {n})
        </text>
      </g>

      <rect x={54} y={56} width={532} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* C-C bonds (multiple bond sits on C1-C2) */}
      {xs.slice(0, -1).map((x, i) => (
        <CovalentBond
          key={`cc${i}`}
          x1={x}
          y1={cy}
          x2={xs[i + 1]}
          y2={cy}
          order={i === 0 ? info.order : 1}
          highlight={i === 0 && info.order > 1}
        />
      ))}

      {/* Exact hydrogens preserving tetravalency for each carbon */}
      {xs.map((x, i) => {
        const leftOrder = i === 0 ? 0 : i === 1 ? info.order : 1;
        const rightOrder = i === n - 1 ? 0 : i === 0 ? info.order : 1;
        const freeValency = 4 - leftOrder - rightOrder;
        const hCoords = [];
        if (freeValency === 3) {
          hCoords.push([x, cy - 42], [x, cy + 42], [i === 0 ? x - 38 : x + 38, cy]);
        } else if (freeValency === 2) {
          hCoords.push([x, cy - 42], [x, cy + 42]);
        } else if (freeValency === 1) {
          if (i === 0 && info.order === 3) hCoords.push([x - 38, cy]);
          else if (i === n - 1) hCoords.push([x + 38, cy]);
          else hCoords.push([x, cy - 42]);
        }
        return (
          <g key={`hcol${i}`}>
            {hCoords.map(([hx, hy], j) => (
              <g key={j}>
                <CovalentBond x1={x} y1={cy} x2={hx} y2={hy} />
                <HydrogenAtom x={hx} y={hy} />
              </g>
            ))}
          </g>
        );
      })}

      {xs.map((x, i) => (
        <CarbonAtom key={`c${i}`} x={x} y={cy} tag={`C${i + 1}`} highlight={i <= 1 && info.order > 1} />
      ))}

      <g transform="translate(320, 302)">
        <rect x={-235} y={-12} width={470} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
          {info.sat} · C = {n}, H = {info.hCount} · Every carbon forms exactly 4 covalent bonds
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 10: Functional Groups (Heteroatom Replacement)
// =====================================================================
export function Sim10FunctionalGroups({ preset = 'alcohol' }) {
  const cx = [165, 250, 335];
  const cy = 170;

  const groups = {
    halo: { title: 'Haloalkane (—Cl)', formula: 'CH₃CH₂CH₂Cl', note: '1 H atom on C3 replaced by Halogen (—Cl)' },
    alcohol: { title: 'Alcohol (—OH)', formula: 'CH₃CH₂CH₂OH', note: '1 H atom replaced by Hydroxyl group (—OH)' },
    aldehyde: { title: 'Aldehyde (—CHO)', formula: 'CH₃CH₂CHO', note: 'Terminal carbon carries =O and —H (—CHO)' },
    ketone: { title: 'Ketone (>C=O)', formula: 'CH₃COCH₃', note: 'Internal carbon (C2) carries double-bonded =O' },
    acid: { title: 'Carboxylic Acid (—COOH)', formula: 'CH₃CH₂COOH', note: 'Terminal carbon carries =O and —OH (—COOH)' },
  };
  const info = groups[preset] || groups.alcohol;

  return (
    <LabCanvas>
      <g transform="translate(320, 28)">
        <rect x={-205} y={-15} width={410} height={30} rx={15} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
          {info.title} · {info.formula}
        </text>
      </g>

      <rect x={60} y={56} width={520} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* 3-carbon propyl base */}
      <CovalentBond x1={cx[0]} y1={cy} x2={cx[1]} y2={cy} />
      <CovalentBond x1={cx[1]} y1={cy} x2={cx[2]} y2={cy} />

      {/* Fixed C1 hydrogens */}
      {[
        [cx[0], cy, cx[0], cy - 42],
        [cx[0], cy, cx[0], cy + 42],
        [cx[0], cy, cx[0] - 40, cy],
      ].map(([x1, y1, x2, y2], i) => (
        <g key={`c1h${i}`}>
          <CovalentBond x1={x1} y1={y1} x2={x2} y2={y2} />
          <HydrogenAtom x={x2} y={y2} />
        </g>
      ))}

      {/* C2 hydrogens (present unless ketone) */}
      {preset !== 'ketone' ? (
        <>
          <CovalentBond x1={cx[1]} y1={cy} x2={cx[1]} y2={cy - 42} />
          <HydrogenAtom x={cx[1]} y={cy - 42} />
          <CovalentBond x1={cx[1]} y1={cy} x2={cx[1]} y2={cy + 42} />
          <HydrogenAtom x={cx[1]} y={cy + 42} />
        </>
      ) : (
        <g>
          <CovalentBond x1={cx[1]} y1={cy} x2={cx[1]} y2={cy - 52} order={2} color="#dc2626" />
          <AtomCircle x={cx[1]} y={cy - 60} label="O" fill="#dc2626" stroke="#991b1b" r={13} />
        </g>
      )}

      {/* C3 attachments depending on functional group */}
      {preset === 'ketone' && (
        <>
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2]} y2={cy - 42} />
          <HydrogenAtom x={cx[2]} y={cy - 42} />
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2]} y2={cy + 42} />
          <HydrogenAtom x={cx[2]} y={cy + 42} />
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2] + 40} y2={cy} />
          <HydrogenAtom x={cx[2] + 40} y={cy} />
        </>
      )}

      {preset === 'halo' && (
        <>
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2]} y2={cy - 42} />
          <HydrogenAtom x={cx[2]} y={cy - 42} />
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2]} y2={cy + 42} />
          <HydrogenAtom x={cx[2]} y={cy + 42} />
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2] + 48} y2={cy} color="#16a34a" />
          <AtomCircle x={cx[2] + 54} y={cy} label="Cl" fill="#16a34a" stroke="#15803d" r={14} />
        </>
      )}

      {preset === 'alcohol' && (
        <>
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2]} y2={cy - 42} />
          <HydrogenAtom x={cx[2]} y={cy - 42} />
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2]} y2={cy + 42} />
          <HydrogenAtom x={cx[2]} y={cy + 42} />
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2] + 48} y2={cy} color="#dc2626" />
          <AtomCircle x={cx[2] + 54} y={cy} label="O" fill="#dc2626" stroke="#991b1b" r={13} />
          <CovalentBond x1={cx[2] + 67} y1={cy} x2={cx[2] + 95} y2={cy} color="#dc2626" />
          <HydrogenAtom x={cx[2] + 99} y={cy} highlight />
        </>
      )}

      {preset === 'aldehyde' && (
        <g>
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2] + 38} y2={cy - 34} order={2} color="#dc2626" />
          <AtomCircle x={cx[2] + 46} y={cy - 42} label="O" fill="#dc2626" stroke="#991b1b" r={13} />
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2] + 42} y2={cy + 32} color="#0f766e" />
          <HydrogenAtom x={cx[2] + 48} y={cy + 38} highlight />
        </g>
      )}

      {preset === 'acid' && (
        <g>
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2] + 38} y2={cy - 36} order={2} color="#dc2626" />
          <AtomCircle x={cx[2] + 46} y={cy - 44} label="O" fill="#dc2626" stroke="#991b1b" r={13} />
          <CovalentBond x1={cx[2]} y1={cy} x2={cx[2] + 42} y2={cy + 30} color="#dc2626" />
          <AtomCircle x={cx[2] + 50} y={cy + 36} label="O" fill="#dc2626" stroke="#991b1b" r={13} />
          <CovalentBond x1={cx[2] + 63} y1={cy + 36} x2={cx[2] + 92} y2={cy + 36} color="#dc2626" />
          <HydrogenAtom x={cx[2] + 96} y={cy + 36} highlight />
        </g>
      )}

      {cx.map((x, i) => (
        <CarbonAtom
          key={`mc${i}`}
          x={x}
          y={cy}
          highlight={(preset === 'ketone' && i === 1) || (preset !== 'ketone' && i === 2)}
          tag={`C${i + 1}`}
        />
      ))}

      {/* Functional group badge */}
      <g transform="translate(500, 170)">
        <rect x={-64} y={-28} width={128} height={56} rx={10} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.2} />
        <text x={0} y={-6} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
          Heteroatom / Group
        </text>
        <text x={0} y={14} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
          {preset === 'halo' ? '—Cl' : preset === 'alcohol' ? '—OH' : preset === 'aldehyde' ? '—CHO' : preset === 'ketone' ? '>C=O' : '—COOH'}
        </text>
      </g>

      <g transform="translate(320, 302)">
        <rect x={-235} y={-12} width={470} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
          {info.note} · Controls chemical properties
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 11: Homologous Series (+CH2, +14 u, Boiling Point Trend)
// =====================================================================
export function Sim11HomologousSeries({ preset = 'alcohols', values = {} }) {
  const step = Math.max(1, Math.min(4, Math.round(values.step ?? 2)));

  const catalog = {
    alcohols: [
      { name: 'Methanol', formula: 'CH₃OH', mass: 32, carbons: 1, tail: 'OH' },
      { name: 'Ethanol', formula: 'C₂H₅OH', mass: 46, carbons: 2, tail: 'OH' },
      { name: 'Propanol', formula: 'C₃H₇OH', mass: 60, carbons: 3, tail: 'OH' },
      { name: 'Butanol', formula: 'C₄H₉OH', mass: 74, carbons: 4, tail: 'OH' },
    ],
    acids: [
      { name: 'Methanoic acid', formula: 'HCOOH', mass: 46, carbons: 1, tail: 'COOH' },
      { name: 'Ethanoic acid', formula: 'CH₃COOH', mass: 60, carbons: 2, tail: 'COOH' },
      { name: 'Propanoic acid', formula: 'C₂H₅COOH', mass: 74, carbons: 3, tail: 'COOH' },
      { name: 'Butanoic acid', formula: 'C₃H₇COOH', mass: 88, carbons: 4, tail: 'COOH' },
    ],
    ketones: [
      { name: 'Propanone (n=3)', formula: 'CH₃COCH₃', mass: 58, carbons: 3, tail: 'C=O' },
      { name: 'Butanone (n=4)', formula: 'C₂H₅COCH₃', mass: 72, carbons: 4, tail: 'C=O' },
      { name: 'Pentan-2-one', formula: 'C₃H₇COCH₃', mass: 86, carbons: 5, tail: 'C=O' },
      { name: 'Hexan-2-one', formula: 'C₄H₉COCH₃', mass: 100, carbons: 6, tail: 'C=O' },
    ],
  };

  const list = catalog[preset] || catalog.alcohols;
  const active = list[step - 1];

  return (
    <LabCanvas>
      <g transform="translate(320, 28)">
        <rect x={-205} y={-15} width={410} height={30} rx={15} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
          Homologous Series: {active.name} ({active.formula}) · Mass = {active.mass} u
        </text>
      </g>

      {/* Left ladder of 4 rungs with +CH2 connectors */}
      <g transform="translate(36, 58)">
        {list.map((item, idx) => {
          const y = idx * 54;
          const isActive = idx === step - 1;
          return (
            <g key={item.name} transform={`translate(0, ${y})`}>
              <rect
                x={0}
                y={0}
                width={235}
                height={38}
                rx={9}
                fill={isActive ? '#ccfbf1' : '#ffffff'}
                stroke={isActive ? '#0f766e' : '#cbd5e1'}
                strokeWidth={isActive ? 2 : 1.2}
              />
              <text x={12} y={16} fontSize={11} fontWeight="800" fill="#0f172a">
                {idx + 1}. {item.name}
              </text>
              <text x={12} y={31} fontSize={10} fontWeight="700" fill="#0f766e">
                {item.formula}
              </text>
              <text x={222} y={23} textAnchor="end" fontSize={10.5} fontWeight="800" fill="#475569">
                {item.mass} u
              </text>
              {idx < 3 && (
                <g transform="translate(115, 38)">
                  <line x1={0} y1={0} x2={0} y2={16} stroke="#0f766e" strokeWidth={1.6} />
                  <rect x={8} y={1} width={76} height={14} rx={7} fill="#f0fdfa" stroke="#0f766e" strokeWidth={0.8} />
                  <text x={46} y={11} textAnchor="middle" fontSize={9} fontWeight="800" fill="#0f766e">
                    + CH₂ (+14 u)
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>

      {/* Right panel: Active chain + qualitative Boiling Point bar */}
      <rect x={294} y={58} width={312} height={214} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={450} y={80} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
        Carbon Chain Length ({active.carbons} C) & Qualitative B.P. Trend
      </text>

      {/* Mini C chain */}
      <g transform="translate(324, 134)">
        {Array.from({ length: active.carbons }).map((_, idx) => {
          const cxPos = idx * 38;
          return (
            <g key={idx}>
              {idx > 0 && <CovalentBond x1={cxPos - 38} y1={0} x2={cxPos} y2={0} highlight />}
              <AtomCircle x={cxPos} y={0} label="C" fill="#1e293b" stroke="#0f172a" r={12} fontSize={10} />
            </g>
          );
        })}
        <g transform={`translate(${active.carbons * 38 + 2}, 0)`}>
          <rect x={-12} y={-13} width={44} height={26} rx={8} fill="#fef2f2" stroke="#dc2626" />
          <text x={10} y={4} textAnchor="middle" fontSize={10} fontWeight="800" fill="#b91c1c">
            {active.tail}
          </text>
        </g>
      </g>

      {/* Qualitative boiling point meter */}
      <g transform="translate(325, 194)">
        <text x={0} y={-8} fontSize={10} fontWeight="700" fill="#475569">
          Boiling Point Trend (Gradual Rise with Mass)
        </text>
        <rect x={0} y={0} width={250} height={18} rx={9} fill="#e2e8f0" />
        <rect x={0} y={0} width={60 + step * 47} height={18} rx={9} fill="#0f766e" />
        <text x={250} y={32} textAnchor="end" fontSize={10} fontWeight="700" fill="#0f766e">
          Same Functional Group → Similar Chemical Properties
        </text>
      </g>

      <g transform="translate(320, 302)">
        <rect x={-235} y={-12} width={470} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
          Every successive member differs by —CH₂— (14 u); boiling point increases smoothly
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 12: IUPAC Naming Workshop (Step-by-step Rule Decoder)
// =====================================================================
export function Sim12NamingWorkshop({ preset = 'chloropropane' }) {
  const stage = 3;

  const items = {
    chloropropane: { iupac: 'Chloropropane', root: 'prop- (3 Carbons)', group: '—Cl (chloro- prefix)', rule: 'chloro + propane → Chloropropane', cCount: 3, kind: 'halo' },
    ethanol: { iupac: 'Ethanol', root: 'eth- (2 Carbons)', group: '—OH (-ol suffix)', rule: 'ethane − e + ol → Ethanol', cCount: 2, kind: 'alcohol' },
    propanal: { iupac: 'Propanal', root: 'prop- (3 Carbons)', group: '—CHO (-al suffix)', rule: 'propane − e + al → Propanal', cCount: 3, kind: 'aldehyde' },
    propanone: { iupac: 'Propanone', root: 'prop- (3 Carbons)', group: '>C=O (-one suffix)', rule: 'propane − e + one → Propanone', cCount: 3, kind: 'ketone' },
    propanoic: { iupac: 'Propanoic acid', root: 'prop- (3 Carbons)', group: '—COOH (-oic acid)', rule: 'propane − e + oic acid → Propanoic acid', cCount: 3, kind: 'acid' },
    propene: { iupac: 'Propene', root: 'prop- (3 Carbons)', group: 'C=C (-ene suffix)', rule: 'propane − ane + ene → Propene', cCount: 3, kind: 'alkene' },
  };
  const info = items[preset] || items.chloropropane;
  const xs = info.cCount === 2 ? [250, 360] : [200, 300, 400];
  const cy = 136;

  return (
    <LabCanvas>
      <g transform="translate(320, 28)">
        <rect x={-195} y={-15} width={390} height={30} rx={15} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
          IUPAC Decoder: {stage === 3 ? info.iupac : 'Reveal Rules with Decode Slider'}
        </text>
      </g>

      <rect x={60} y={54} width={520} height={154} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* Carbon backbone */}
      {xs.slice(0, -1).map((x, i) => (
        <CovalentBond
          key={`b${i}`}
          x1={x}
          y1={cy}
          x2={xs[i + 1]}
          y2={cy}
          order={info.kind === 'alkene' && i === xs.length - 2 ? 2 : 1}
          highlight={stage >= 1}
        />
      ))}

      {/* Functional group highlights */}
      {info.kind === 'halo' && (
        <g>
          <CovalentBond x1={xs[2]} y1={cy} x2={xs[2] + 52} y2={cy} color={stage >= 2 ? '#16a34a' : '#475569'} />
          <AtomCircle x={xs[2] + 58} y={cy} label="Cl" fill={stage >= 2 ? '#16a34a' : '#64748b'} r={14} />
        </g>
      )}
      {info.kind === 'alcohol' && (
        <g>
          <CovalentBond x1={xs[1]} y1={cy} x2={xs[1] + 52} y2={cy} color={stage >= 2 ? '#dc2626' : '#475569'} />
          <AtomCircle x={xs[1] + 58} y={cy} label="OH" fill={stage >= 2 ? '#dc2626' : '#64748b'} r={15} fontSize={10} />
        </g>
      )}
      {info.kind === 'aldehyde' && (
        <g>
          <CovalentBond x1={xs[2]} y1={cy} x2={xs[2] + 44} y2={cy - 32} order={2} color={stage >= 2 ? '#dc2626' : '#475569'} />
          <AtomCircle x={xs[2] + 50} y={cy - 36} label="O" fill={stage >= 2 ? '#dc2626' : '#64748b'} r={12} />
          <CovalentBond x1={xs[2]} y1={cy} x2={xs[2] + 44} y2={cy + 28} />
          <HydrogenAtom x={xs[2] + 50} y={cy + 34} />
        </g>
      )}
      {info.kind === 'ketone' && (
        <g>
          <CovalentBond x1={xs[1]} y1={cy} x2={xs[1]} y2={cy - 44} order={2} color={stage >= 2 ? '#dc2626' : '#475569'} />
          <AtomCircle x={xs[1]} y={cy - 52} label="O" fill={stage >= 2 ? '#dc2626' : '#64748b'} r={12} />
        </g>
      )}
      {info.kind === 'acid' && (
        <g>
          <CovalentBond x1={xs[2]} y1={cy} x2={xs[2] + 42} y2={cy - 32} order={2} color={stage >= 2 ? '#dc2626' : '#475569'} />
          <AtomCircle x={xs[2] + 48} y={cy - 36} label="O" fill={stage >= 2 ? '#dc2626' : '#64748b'} r={12} />
          <CovalentBond x1={xs[2]} y1={cy} x2={xs[2] + 44} y2={cy + 28} color={stage >= 2 ? '#dc2626' : '#475569'} />
          <AtomCircle x={xs[2] + 54} y={cy + 34} label="OH" fill={stage >= 2 ? '#dc2626' : '#64748b'} r={14} fontSize={10} />
        </g>
      )}

      {xs.map((x, i) => (
        <CarbonAtom key={`c${i}`} x={x} y={cy} highlight={stage >= 1} tag={`C${i + 1}`} />
      ))}

      {/* 3 Step IUPAC decoder boxes */}
      <g transform="translate(60, 222)">
        {[
          { num: 1, title: '1. Word Root', val: info.root, active: stage >= 1 },
          { num: 2, title: '2. Group / Bond', val: info.group, active: stage >= 2 },
          { num: 3, title: '3. Final Name', val: info.iupac, active: stage >= 3 },
        ].map((stepBox, i) => (
          <g key={stepBox.num} transform={`translate(${i * 176}, 0)`}>
            <rect
              x={0}
              y={0}
              width={168}
              height={54}
              rx={10}
              fill={stepBox.active ? '#f0fdfa' : '#f8fafc'}
              stroke={stepBox.active ? '#0f766e' : '#cbd5e1'}
              strokeWidth={stepBox.active ? 1.6 : 1}
            />
            <text x={84} y={19} textAnchor="middle" fontSize={10} fontWeight="800" fill={stepBox.active ? '#0f766e' : '#94a3b8'}>
              {stepBox.title}
            </text>
            <text x={84} y={39} textAnchor="middle" fontSize={11} fontWeight="800" fill={stepBox.active ? '#0f172a' : '#94a3b8'}>
              {stepBox.active ? stepBox.val : '...'}
            </text>
          </g>
        ))}
      </g>

      <g transform="translate(320, 302)">
        <rect x={-235} y={-12} width={470} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="700" fill="#334155">
          {stage === 3 ? info.rule : 'Slide Decode right to combine root + prefix/suffix'}
        </text>
      </g>
    </LabCanvas>
  );
}
