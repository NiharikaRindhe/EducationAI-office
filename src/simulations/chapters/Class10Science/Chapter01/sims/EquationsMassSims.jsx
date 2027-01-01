import {
  BubbleStream,
  ConicalFlask,
  GasPlume,
  HeatWave,
  IonBadge,
  LabCanvas,
} from './LabPrimitives';
import { clamp01, lerp, lerpColor, SEED_POINTS } from './labMath';

// Shared element visual palette across Sim05 and Sim06
const ATOM_STYLES = {
  Mg: { fill: '#94a3b8', stroke: '#475569', text: '#0f172a', label: 'Mg', mass: 24 },
  O: { fill: '#ef4444', stroke: '#991b1b', text: '#ffffff', label: 'O', mass: 16 },
  H: { fill: '#f8fafc', stroke: '#0284c7', text: '#0369a1', label: 'H', mass: 1 },
  Fe: { fill: '#64748b', stroke: '#1e293b', text: '#ffffff', label: 'Fe', mass: 56 },
  Zn: { fill: '#818cf8', stroke: '#3730a3', text: '#ffffff', label: 'Zn', mass: 65 },
  S: { fill: '#facc15', stroke: '#a16207', text: '#422006', label: 'S', mass: 32 },
  C: { fill: '#334155', stroke: '#0f172a', text: '#ffffff', label: 'C', mass: 12 },
};

function AtomSphere({ x = 0, y = 0, r = 7, el, showLabel = true }) {
  const st = ATOM_STYLES[el] || ATOM_STYLES.C;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r={r} fill={st.fill} stroke={st.stroke} strokeWidth="1.3" />
      <circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.25} fill="#ffffff" fillOpacity="0.48" />
      {showLabel && r >= 5.5 && (
        <text
          x="0"
          y={r * 0.36}
          textAnchor="middle"
          fill={st.text}
          className="font-mono font-bold"
          style={{ fontSize: `${Math.max(6.5, r * 0.92)}px` }}
        >
          {st.label}
        </text>
      )}
    </g>
  );
}

function Bond({ x1, y1, x2, y2, double = false, color = '#64748b', dashed = false, opacity = 1 }) {
  if (double) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 2.1;
    const ny = (dx / len) * 2.1;
    return (
      <g opacity={opacity}>
        <line x1={x1 + nx} y1={y1 + ny} x2={x2 + nx} y2={y2 + ny} stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        <line x1={x1 - nx} y1={y1 - ny} x2={x2 - nx} y2={y2 - ny} stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeDasharray={dashed ? '2.5 2.5' : undefined}
      opacity={opacity}
    />
  );
}

function HydrationHalo({ x = 0, y = 0, r = 14 }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      fill="#bae6fd"
      fillOpacity="0.22"
      stroke="#0284c7"
      strokeWidth="1.1"
      strokeDasharray="3 2.5"
    />
  );
}

function MoleculeGlyph({ kind, scale = 1, showLabels = true, stateCue }) {
  const isAq = stateCue === '(aq)';
  const isGas = stateCue === '(g)';
  const motionClass = isGas ? 'ch01-float-slow' : isAq ? 'ch01-particle-osc' : undefined;

  const renderCore = () => {
    switch (kind) {
      case 'Mg':
        return <AtomSphere x={0} y={0} r={8.5} el="Mg" showLabel={showLabels} />;
      case 'Fe':
        return <AtomSphere x={0} y={0} r={8.5} el="Fe" showLabel={showLabels} />;
      case 'Zn':
        return <AtomSphere x={0} y={0} r={8.5} el="Zn" showLabel={showLabels} />;
      case 'O2':
        return (
          <g>
            <Bond x1={-9} y1={0} x2={9} y2={0} double color="#7f1d1d" />
            <AtomSphere x={-9} y={0} r={7} el="O" showLabel={showLabels} />
            <AtomSphere x={9} y={0} r={7} el="O" showLabel={showLabels} />
          </g>
        );
      case 'H2':
        return (
          <g>
            <Bond x1={-7.5} y1={0} x2={7.5} y2={0} color="#0284c7" />
            <AtomSphere x={-7.5} y={0} r={6} el="H" showLabel={showLabels} />
            <AtomSphere x={7.5} y={0} r={6} el="H" showLabel={showLabels} />
          </g>
        );
      case 'MgO':
        return (
          <g>
            <Bond x1={-8} y1={0} x2={8} y2={0} color="#475569" />
            <AtomSphere x={-8} y={0} r={7.5} el="Mg" showLabel={showLabels} />
            <AtomSphere x={8} y={0} r={6.8} el="O" showLabel={showLabels} />
          </g>
        );
      case 'H2O':
        return (
          <g>
            <Bond x1={0} y1={-3} x2={-9} y2={6} color="#64748b" />
            <Bond x1={0} y1={-3} x2={9} y2={6} color="#64748b" />
            <AtomSphere x={0} y={-4} r={7} el="O" showLabel={showLabels} />
            <AtomSphere x={-9.5} y={6.5} r={5.4} el="H" showLabel={showLabels} />
            <AtomSphere x={9.5} y={6.5} r={5.4} el="H" showLabel={showLabels} />
          </g>
        );
      case 'Fe3O4':
        return (
          <g>
            <Bond x1={-8} y1={-6} x2={8} y2={-6} color="#334155" />
            <Bond x1={-8} y1={-6} x2={0} y2={6} color="#334155" />
            <Bond x1={8} y1={-6} x2={0} y2={6} color="#334155" />
            <Bond x1={-13} y1={3} x2={-8} y2={-6} color="#475569" />
            <Bond x1={13} y1={3} x2={8} y2={-6} color="#475569" />
            <AtomSphere x={0} y={-11} r={4.8} el="O" showLabel={false} />
            <AtomSphere x={-13} y={3} r={4.8} el="O" showLabel={false} />
            <AtomSphere x={13} y={3} r={4.8} el="O" showLabel={false} />
            <AtomSphere x={0} y={11} r={4.8} el="O" showLabel={false} />
            <AtomSphere x={-7.5} y={-4} r={6.2} el="Fe" showLabel={showLabels} />
            <AtomSphere x={7.5} y={-4} r={6.2} el="Fe" showLabel={showLabels} />
            <AtomSphere x={0} y={5} r={6.2} el="Fe" showLabel={showLabels} />
          </g>
        );
      case 'CH4':
        return (
          <g>
            <Bond x1={0} y1={0} x2={0} y2={-11} color="#475569" />
            <Bond x1={0} y1={0} x2={0} y2={11} color="#475569" />
            <Bond x1={0} y1={0} x2={-11} y2={0} color="#475569" />
            <Bond x1={0} y1={0} x2={11} y2={0} color="#475569" />
            <AtomSphere x={0} y={-11} r={4.8} el="H" showLabel={showLabels} />
            <AtomSphere x={0} y={11} r={4.8} el="H" showLabel={showLabels} />
            <AtomSphere x={-11} y={0} r={4.8} el="H" showLabel={showLabels} />
            <AtomSphere x={11} y={0} r={4.8} el="H" showLabel={showLabels} />
            <AtomSphere x={0} y={0} r={6.8} el="C" showLabel={showLabels} />
          </g>
        );
      case 'CO2':
        return (
          <g>
            <Bond x1={-12} y1={0} x2={0} y2={0} double color="#475569" />
            <Bond x1={0} y1={0} x2={12} y2={0} double color="#475569" />
            <AtomSphere x={-12} y={0} r={5.8} el="O" showLabel={showLabels} />
            <AtomSphere x={12} y={0} r={5.8} el="O" showLabel={showLabels} />
            <AtomSphere x={0} y={0} r={6.6} el="C" showLabel={showLabels} />
          </g>
        );
      case 'H2SO4':
        return (
          <g>
            <HydrationHalo x={-18} y={-4} r={9} />
            <HydrationHalo x={8} y={0} r={17} />
            <Bond x1={8} y1={0} x2={8} y2={-10} color="#a16207" />
            <Bond x1={8} y1={0} x2={8} y2={10} color="#a16207" />
            <Bond x1={8} y1={0} x2={-2} y2={0} color="#a16207" />
            <Bond x1={8} y1={0} x2={18} y2={0} color="#a16207" />
            <AtomSphere x={8} y={-10} r={4.5} el="O" showLabel={false} />
            <AtomSphere x={8} y={10} r={4.5} el="O" showLabel={false} />
            <AtomSphere x={-2} y={0} r={4.5} el="O" showLabel={false} />
            <AtomSphere x={18} y={0} r={4.5} el="O" showLabel={false} />
            <AtomSphere x={8} y={0} r={6.2} el="S" showLabel={showLabels} />
            <AtomSphere x={-18} y={-7} r={4.6} el="H" showLabel={showLabels} />
            <AtomSphere x={-18} y={5} r={4.6} el="H" showLabel={showLabels} />
          </g>
        );
      case 'ZnSO4':
        return (
          <g>
            <HydrationHalo x={-16} y={0} r={11} />
            <HydrationHalo x={10} y={0} r={16.5} />
            <Bond x1={10} y1={0} x2={10} y2={-10} color="#a16207" />
            <Bond x1={10} y1={0} x2={10} y2={10} color="#a16207" />
            <Bond x1={10} y1={0} x2={0} y2={0} color="#a16207" />
            <Bond x1={10} y1={0} x2={20} y2={0} color="#a16207" />
            <AtomSphere x={10} y={-10} r={4.5} el="O" showLabel={false} />
            <AtomSphere x={10} y={10} r={4.5} el="O" showLabel={false} />
            <AtomSphere x={0} y={0} r={4.5} el="O" showLabel={false} />
            <AtomSphere x={20} y={0} r={4.5} el="O" showLabel={false} />
            <AtomSphere x={10} y={0} r={6} el="S" showLabel={showLabels} />
            <AtomSphere x={-16} y={0} r={6.8} el="Zn" showLabel={showLabels} />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <g transform={`scale(${scale})`}>
      <g className={motionClass}>{renderCore()}</g>
    </g>
  );
}

// CH01-SIM-05: Chemical Equation and State Annotation
function StateVisualCue({ state }) {
  if (state === '(s)') {
    return (
      <g>
        <rect x="-12" y="-9" width="24" height="18" rx="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
        {[-6, 0, 6].map((gx) =>
          [-4, 4].map((gy) => (
            <circle key={`${gx}-${gy}`} cx={gx} cy={gy} r="2.1" fill="#475569" />
          )),
        )}
      </g>
    );
  }
  if (state === '(l)') {
    return (
      <g>
        <path
          d="M 0 -10 Q 9 0 0 9 Q -9 0 0 -10 Z"
          fill="#bae6fd"
          stroke="#0284c7"
          strokeWidth="1.2"
        />
        <path d="M -2 2 Q 0 5 3 2" fill="none" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    );
  }
  if (state === '(g)') {
    return (
      <g className="ch01-float-slow">
        <circle cx="-6" cy="-3" r="3.2" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
        <circle cx="6" cy="4" r="3.2" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
        <path d="M -6 -8 L -6 -12 M 6 -1 L 6 -5" stroke="#d97706" strokeWidth="1.1" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g className="ch01-particle-osc">
      <circle cx="0" cy="0" r="9.5" fill="#bae6fd" fillOpacity="0.3" stroke="#0284c7" strokeWidth="1.1" strokeDasharray="2.5 2" />
      <circle cx="0" cy="0" r="4" fill="#0284c7" />
    </g>
  );
}

function SubstanceStateCard({ x, y, w = 186, h = 92, item, borderColor, dimmed = 1 }) {
  const isSolid = item.s === '(s)';
  const isAq = item.s === '(aq)';
  const isGas = item.s === '(g)';

  return (
    <g transform={`translate(${x}, ${y})`} opacity={dimmed}>
      <rect x="0" y="0" width={w} height={h} rx="14" fill={item.c} stroke={borderColor} strokeWidth="2" />

      {/* Subtle state motif inside molecule well */}
      <rect x="8" y="8" width="94" height={h - 16} rx="10" fill="#ffffff" fillOpacity="0.82" stroke="#e2e8f0" />
      {isSolid && (
        <g opacity="0.22">
          {[22, 42, 62, 82].map((lx) => (
            <line key={lx} x1={lx} y1="14" x2={lx} y2={h - 14} stroke="#64748b" strokeWidth="0.8" />
          ))}
          {[26, 46, 66].map((ly) => (
            <line key={ly} x1="14" y1={ly} x2="96" y2={ly} stroke="#64748b" strokeWidth="0.8" />
          ))}
        </g>
      )}
      {isAq && (
        <ellipse
          cx="55"
          cy={h / 2}
          rx="36"
          ry="24"
          fill="#e0f2fe"
          fillOpacity="0.55"
          stroke="#38bdf8"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      )}
      {isGas && (
        <g opacity="0.5">
          <path d="M 20 22 Q 26 16 32 22" fill="none" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" />
          <path d="M 74 72 Q 80 66 86 72" fill="none" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" />
        </g>
      )}

      {/* Molecular Cluster / Lattice */}
      {item.lattice ? (
        <g transform="translate(55, 46)">
          {item.lattice.map(([lx, ly], idx) => (
            <g key={idx} transform={`translate(${lx}, ${ly})`}>
              <MoleculeGlyph kind={item.glyph} scale={0.78} showLabels={item.lattice.length <= 2} stateCue={item.s} />
            </g>
          ))}
        </g>
      ) : (
        <g transform="translate(55, 46)">
          <MoleculeGlyph kind={item.glyph} scale={1.08} stateCue={item.s} />
        </g>
      )}

      {/* Formula + State Pill */}
      <text x="144" y="39" textAnchor="middle" className="fill-slate-900 font-mono text-[15px] font-bold">
        {item.f}
      </text>
      <rect x="122" y="50" width="44" height="22" rx="11" fill="#0f766e" />
      <text x="144" y="65" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">
        {item.s}
      </text>
    </g>
  );
}

function ReactionBridge({ preset, t }) {
  // Phase 0..0.38: intact reactants converge; 0.38..0.66: dissociate/rearrange; 0.66..1: products depart
  const splitK = clamp01((t - 0.28) / 0.34);
  const bondBreakOpacity = 1 - clamp01((t - 0.32) / 0.25);
  const productFormK = clamp01((t - 0.56) / 0.32);

  const stageLabel =
    t < 0.32 ? 'Reactants Enter' : t < 0.68 ? 'Bonds Rearrange' : 'Products Formed';

  return (
    <g>
      {/* Condition Header */}
      <g transform="translate(320, 62)">
        {preset === 'mg' && (
          <g>
            <rect x="-56" y="-12" width="112" height="28" rx="14" fill="#fff7ed" stroke="#f97316" strokeWidth="1.5" />
            <g transform="translate(-34, 9)">
              <path d="M -6 0 Q -4 -10 0 -15 Q 4 -10 6 0 Z" fill="url(#flame-outer)" className="ch01-flame-outer" />
              <path d="M -2.5 0 Q -1.5 -5 0 -8 Q 1.5 -5 2.5 0 Z" fill="url(#flame-inner)" className="ch01-flame-inner" />
            </g>
            <text x="10" y="6" textAnchor="middle" className="fill-orange-800 font-mono text-[11px] font-bold">
              Heat (Δ)
            </text>
          </g>
        )}
        {preset === 'fe' && (
          <g>
            <rect x="-66" y="-12" width="132" height="28" rx="14" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
            <rect x="-54" y="-4" width="22" height="10" rx="3" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />
            <HeatWave x={-55} y={-22} width={24} height={16} intensity={0.45 + t * 0.55} color="#ef4444" count={2} />
            <text x="12" y="6" textAnchor="middle" className="fill-red-800 font-mono text-[10.5px] font-bold">
              Red-hot Fe
            </text>
          </g>
        )}
        {preset === 'zn' && (
          <g>
            <rect x="-64" y="-12" width="128" height="28" rx="14" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.5" />
            <path d="M -42 -5 Q -36 3 -42 9 Q -48 3 -42 -5 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.1" />
            <text x="10" y="6" textAnchor="middle" className="fill-teal-800 font-mono text-[10.5px] font-bold">
              Room Temp (aq)
            </text>
          </g>
        )}
      </g>

      {/* Molecular Rearrangement Stage */}
      <g transform="translate(320, 142)">
        <rect x="-92" y="-42" width="184" height="82" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" strokeDasharray="4 3" />

        {/* Transition zone highlight */}
        <circle
          cx="0"
          cy="-2"
          r={18 + Math.sin(t * Math.PI) * 14}
          fill={preset === 'zn' ? '#99f6e4' : '#fed7aa'}
          opacity={0.18 + Math.sin(t * Math.PI) * 0.35}
        />

        {preset === 'mg' && (
          <g>
            {/* Mg atoms moving from left toward O atoms */}
            <g transform={`translate(${lerp(-58, 38, t)}, ${lerp(-14, -8, productFormK)})`}>
              <AtomSphere x={0} y={0} r={7} el="Mg" />
            </g>
            <g transform={`translate(${lerp(-58, 38, t)}, ${lerp(14, 10, productFormK)})`}>
              <AtomSphere x={0} y={0} r={7} el="Mg" />
            </g>
            {/* O=O breaking into two O pairing with Mg */}
            <Bond
              x1={lerp(-16, 48, t)}
              y1={lerp(-7, -8, splitK)}
              x2={lerp(-16, 48, t)}
              y2={lerp(7, 10, splitK)}
              double
              color="#991b1b"
              opacity={bondBreakOpacity}
            />
            <Bond
              x1={lerp(-58, 38, t)}
              y1={lerp(-14, -8, productFormK)}
              x2={lerp(-16, 52, t)}
              y2={lerp(-7, -8, splitK)}
              color="#475569"
              opacity={productFormK}
            />
            <Bond
              x1={lerp(-58, 38, t)}
              y1={lerp(14, 10, productFormK)}
              x2={lerp(-16, 52, t)}
              y2={lerp(7, 10, splitK)}
              color="#475569"
              opacity={productFormK}
            />
            <AtomSphere x={lerp(-16, 52, t)} y={lerp(-7, -8, splitK)} r={6.5} el="O" />
            <AtomSphere x={lerp(-16, 52, t)} y={lerp(7, 10, splitK)} r={6.5} el="O" />
          </g>
        )}

        {preset === 'fe' && (
          <g>
            {/* Fe atoms pick up O while H atoms pair into H2 */}
            <g transform={`translate(${lerp(-56, 36, t)}, -8)`}>
              <AtomSphere x={-7} y={-5} r={5.5} el="Fe" showLabel={false} />
              <AtomSphere x={7} y={-5} r={5.5} el="Fe" showLabel={false} />
              <AtomSphere x={0} y={5} r={5.5} el="Fe" showLabel={false} />
            </g>
            {/* O moving from H2O to Fe cluster */}
            <AtomSphere x={lerp(-18, 48, t)} y={lerp(-12, -8, splitK)} r={5.8} el="O" />
            {/* H2O bonds breaking */}
            <Bond
              x1={lerp(-18, 48, t)}
              y1={lerp(-12, -8, splitK)}
              x2={lerp(-28, 36, t)}
              y2={lerp(6, 16, splitK)}
              color="#64748b"
              opacity={bondBreakOpacity}
            />
            <Bond
              x1={lerp(-18, 48, t)}
              y1={lerp(-12, -8, splitK)}
              x2={lerp(-8, 52, t)}
              y2={lerp(6, 16, splitK)}
              color="#64748b"
              opacity={bondBreakOpacity}
            />
            {/* H-H forming */}
            <Bond
              x1={lerp(-28, 36, t)}
              y1={lerp(6, 16, splitK)}
              x2={lerp(-8, 52, t)}
              y2={lerp(6, 16, splitK)}
              color="#0284c7"
              opacity={productFormK}
            />
            <AtomSphere x={lerp(-28, 36, t)} y={lerp(6, 16, splitK)} r={5} el="H" />
            <AtomSphere x={lerp(-8, 52, t)} y={lerp(6, 16, splitK)} r={5} el="H" />
          </g>
        )}

        {preset === 'zn' && (
          <g>
            {/* Zn moves in and displaces 2H+ from SO4 */}
            <AtomSphere x={lerp(-60, 28, t)} y={lerp(-10, -10, splitK)} r={6.5} el="Zn" />
            <g transform={`translate(${lerp(-18, 52, t)}, -10)`}>
              <HydrationHalo x={0} y={0} r={14} />
              <AtomSphere x={0} y={-7} r={3.6} el="O" showLabel={false} />
              <AtomSphere x={0} y={7} r={3.6} el="O" showLabel={false} />
              <AtomSphere x={-7} y={0} r={3.6} el="O" showLabel={false} />
              <AtomSphere x={7} y={0} r={3.6} el="O" showLabel={false} />
              <AtomSphere x={0} y={0} r={5} el="S" />
            </g>
            <Bond
              x1={lerp(-28, 34, t)}
              y1={lerp(12, 16, splitK)}
              x2={lerp(-10, 50, t)}
              y2={lerp(12, 16, splitK)}
              color="#0284c7"
              opacity={productFormK}
            />
            <AtomSphere x={lerp(-28, 34, t)} y={lerp(12, 16, splitK)} r={5} el="H" />
            <AtomSphere x={lerp(-10, 50, t)} y={lerp(12, 16, splitK)} r={5} el="H" />
          </g>
        )}
      </g>

      {/* Reaction Arrow Track */}
      <g transform="translate(228, 210)">
        <line x1="0" y1="0" x2="174" y2="0" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
        <line
          x1="0"
          y1="0"
          x2={12 + t * 162}
          y2="0"
          stroke="#0f766e"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <polygon points="170,-7 186,0 170,7" fill={t > 0.85 ? '#0f766e' : '#94a3b8'} />
        <text x="92" y="20" textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
          {stageLabel}
        </text>
      </g>
    </g>
  );
}

export function Sim05EquationState({ preset, values }) {
  const t = clamp01((values.progress ?? 50) / 100);
  const scenarios = {
    mg: {
      reactants: [
        {
          f: '2Mg',
          s: '(s)',
          c: '#f1f5f9',
          glyph: 'Mg',
          lattice: [[-12, 0], [12, 0]],
        },
        { f: 'O₂', s: '(g)', c: '#e0f2fe', glyph: 'O2' },
      ],
      products: [
        {
          f: '2MgO',
          s: '(s)',
          c: '#f8fafc',
          glyph: 'MgO',
          lattice: [[0, -11], [0, 11]],
        },
      ],
    },
    fe: {
      reactants: [
        {
          f: '3Fe',
          s: '(s)',
          c: '#f1f5f9',
          glyph: 'Fe',
          lattice: [[-12, -8], [12, -8], [0, 10]],
        },
        { f: '4H₂O', s: '(g)', c: '#e0f2fe', glyph: 'H2O' },
      ],
      products: [
        { f: 'Fe₃O₄', s: '(s)', c: '#f1f5f9', glyph: 'Fe3O4' },
        { f: '4H₂', s: '(g)', c: '#fef9c3', glyph: 'H2' },
      ],
    },
    zn: {
      reactants: [
        {
          f: 'Zn',
          s: '(s)',
          c: '#eef2ff',
          glyph: 'Zn',
          lattice: [[-12, -8], [12, -8], [-12, 10], [12, 10]],
        },
        { f: 'H₂SO₄', s: '(aq)', c: '#dbeafe', glyph: 'H2SO4' },
      ],
      products: [
        { f: 'ZnSO₄', s: '(aq)', c: '#e0f2fe', glyph: 'ZnSO4' },
        { f: 'H₂', s: '(g)', c: '#fef9c3', glyph: 'H2' },
      ],
    },
  };
  const sc = scenarios[preset] || scenarios.mg;
  const lhsOpacity = 1 - t * 0.35;
  const rhsOpacity = 0.32 + t * 0.68;

  return (
    <LabCanvas>
      {/* Column Headers */}
      <text x="115" y="34" textAnchor="middle" className="fill-slate-500 text-[11px] font-bold uppercase tracking-widest">
        Reactants (LHS)
      </text>
      <text x="320" y="34" textAnchor="middle" className="fill-teal-700 text-[11px] font-bold uppercase tracking-widest">
        Reaction Bridge
      </text>
      <text x="525" y="34" textAnchor="middle" className="fill-slate-500 text-[11px] font-bold uppercase tracking-widest">
        Products (RHS)
      </text>

      {/* LHS Reactant Cards */}
      {sc.reactants.map((item, idx) => (
        <SubstanceStateCard
          key={item.f}
          x={22}
          y={48 + idx * 106}
          w={186}
          h={92}
          item={item}
          borderColor="#64748b"
          dimmed={lhsOpacity}
        />
      ))}

      {/* Reaction Bridge */}
      <ReactionBridge preset={preset || 'mg'} t={t} />

      {/* RHS Product Cards */}
      {sc.products.map((item, idx) => {
        const yPos = sc.products.length === 1 ? 101 : 48 + idx * 106;
        return (
          <SubstanceStateCard
            key={item.f}
            x={432}
            y={yPos}
            w={186}
            h={92}
            item={item}
            borderColor="#0f766e"
            dimmed={rhsOpacity}
          />
        );
      })}

      {/* State Symbol Visual Key */}
      <g transform="translate(34, 270)">
        {[
          ['(s)', 'Solid'],
          ['(l)', 'Liquid'],
          ['(g)', 'Gas'],
          ['(aq)', 'Aqueous'],
        ].map(([sym, lbl], i) => (
          <g key={sym} transform={`translate(${i * 144}, 0)`}>
            <rect x="0" y="0" width="136" height="36" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
            <g transform="translate(22, 18)">
              <StateVisualCue state={sym} />
            </g>
            <text x="42" y="22" className="fill-slate-800 font-mono text-[10.5px] font-bold">
              {sym}
            </text>
            <text x="72" y="22" className="fill-slate-600 text-[10.5px] font-semibold">
              {lbl}
            </text>
          </g>
        ))}
      </g>
    </LabCanvas>
  );
}

// CH01-SIM-06: Atom Counting & Equation Balancing
const EQUATIONS = {
  mg_o2: {
    terms: [
      { side: 'L', formula: 'Mg', glyph: 'Mg', atoms: { Mg: 1 }, key: 'c1' },
      { side: 'L', formula: 'O₂', glyph: 'O2', atoms: { O: 2 }, key: 'c2' },
      { side: 'R', formula: 'MgO', glyph: 'MgO', atoms: { Mg: 1, O: 1 }, key: 'c3' },
    ],
    elements: ['Mg', 'O'],
  },
  h2_o2: {
    terms: [
      { side: 'L', formula: 'H₂', glyph: 'H2', atoms: { H: 2 }, key: 'c1' },
      { side: 'L', formula: 'O₂', glyph: 'O2', atoms: { O: 2 }, key: 'c2' },
      { side: 'R', formula: 'H₂O', glyph: 'H2O', atoms: { H: 2, O: 1 }, key: 'c3' },
    ],
    elements: ['H', 'O'],
  },
  fe_h2o: {
    terms: [
      { side: 'L', formula: 'Fe', glyph: 'Fe', atoms: { Fe: 1 }, key: 'c1' },
      { side: 'L', formula: 'H₂O', glyph: 'H2O', atoms: { H: 2, O: 1 }, key: 'c2' },
      { side: 'R', formula: 'Fe₃O₄', glyph: 'Fe3O4', atoms: { Fe: 3, O: 4 }, key: 'c3' },
      { side: 'R', formula: 'H₂', glyph: 'H2', atoms: { H: 2 }, key: 'c4' },
    ],
    elements: ['Fe', 'H', 'O'],
  },
  ch4_o2: {
    terms: [
      { side: 'L', formula: 'CH₄', glyph: 'CH4', atoms: { C: 1, H: 4 }, key: 'c1' },
      { side: 'L', formula: 'O₂', glyph: 'O2', atoms: { O: 2 }, key: 'c2' },
      { side: 'R', formula: 'CO₂', glyph: 'CO2', atoms: { C: 1, O: 2 }, key: 'c3' },
      { side: 'R', formula: 'H₂O', glyph: 'H2O', atoms: { H: 2, O: 1 }, key: 'c4' },
    ],
    elements: ['C', 'H', 'O'],
  },
};

function gcdPair(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function PadlockIcon({ x = 0, y = 0 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M -2.2 0 L -2.2 -2.2 A 2.2 2.2 0 0 1 2.2 -2.2 L 2.2 0" fill="none" stroke="#64748b" strokeWidth="1.2" />
      <rect x="-3.4" y="0" width="6.8" height="5" rx="1.2" fill="#64748b" />
    </g>
  );
}

function MoleculeMultiplierBox({ x, y, w, h = 92, term, count, sideColor }) {
  const cols = count <= 2 ? count : count <= 4 ? 2 : 3;
  const rows = count <= 2 ? 1 : 2;
  const padX = 7;
  const innerW = w - padX * 2;
  const innerH = h - 28;
  const gap = 4;
  const tileW = (innerW - gap * (cols - 1)) / cols;
  const tileH = (innerH - gap * (rows - 1)) / rows;
  const glyphScale = count <= 2 ? 0.88 : count <= 4 ? 0.72 : 0.62;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width={w} height={h} rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
      {/* Header showing Coefficient × Locked Formula */}
      <rect x="0" y="0" width={w} height="22" rx="12" fill="#f1f5f9" />
      <rect x="0" y="12" width={w} height="10" fill="#f1f5f9" />
      <line x1="0" y1="22" x2={w} y2="22" stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${w / 2}, 14)`}>
        <rect x="-42" y="-10" width="22" height="15" rx="7" fill={sideColor} />
        <text x="-31" y="1" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
          {count}×
        </text>
        <text x="6" y="1" textAnchor="middle" className="fill-slate-800 font-mono text-[11px] font-bold">
          {term.formula}
        </text>
        <PadlockIcon x={34} y={-2} />
      </g>

      {/* Repeated Locked Molecule Tiles */}
      {Array.from({ length: count }).map((_, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const tx = padX + col * (tileW + gap);
        const ty = 26 + row * (tileH + gap);
        return (
          <g key={idx} transform={`translate(${tx}, ${ty})`}>
            <rect
              x="0"
              y="0"
              width={tileW}
              height={tileH}
              rx="6"
              fill="#f8fafc"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <g transform={`translate(${tileW / 2}, ${tileH / 2})`}>
              <MoleculeGlyph kind={term.glyph} scale={glyphScale} showLabels={count <= 4} />
            </g>
          </g>
        );
      })}
    </g>
  );
}

export function Sim06Balancing({ preset, values }) {
  const eq = EQUATIONS[preset] || EQUATIONS.mg_o2;
  const lhs = {};
  const rhs = {};
  for (const el of eq.elements) {
    lhs[el] = 0;
    rhs[el] = 0;
  }

  let lhsAtoms = 0;
  let rhsAtoms = 0;
  let lhsMass = 0;
  let rhsMass = 0;

  for (const term of eq.terms) {
    const k = values[term.key] ?? 1;
    for (const [el, cnt] of Object.entries(term.atoms)) {
      const total = cnt * k;
      const m = (ATOM_STYLES[el]?.mass ?? 12) * total;
      if (term.side === 'L') {
        lhs[el] += total;
        lhsAtoms += total;
        lhsMass += m;
      } else {
        rhs[el] += total;
        rhsAtoms += total;
        rhsMass += m;
      }
    }
  }

  const balanced = eq.elements.every((el) => lhs[el] === rhs[el]);
  const coeffs = eq.terms.map((t) => values[t.key] ?? 1);
  const ratioGcd = coeffs.reduce((acc, c) => gcdPair(acc, c), coeffs[0] || 1);
  const isSmallest = balanced && ratioGcd === 1;

  const lhsTerms = eq.terms.filter((t) => t.side === 'L');
  const rhsTerms = eq.terms.filter((t) => t.side === 'R');

  // Dynamic balance tilt angle (0 deg only when balanced; positive tilts down on RHS)
  let tiltDeg = 0;
  if (!balanced) {
    const massDiff = rhsMass - lhsMass;
    if (Math.abs(massDiff) > 0.1) {
      tiltDeg = Math.sign(massDiff) * Math.min(13, Math.max(4, Math.abs(massDiff) * 0.18));
    } else {
      const atomDiff = rhsAtoms - lhsAtoms;
      tiltDeg = atomDiff === 0 ? 4 : Math.sign(atomDiff) * 5;
    }
  }

  const maxElCount = Math.max(
    4,
    ...eq.elements.map((el) => Math.max(lhs[el], rhs[el])),
  );

  return (
    <LabCanvas>
      {/* Top Live Equation Banner */}
      <g transform="translate(18, 10)">
        <rect
          x="0"
          y="0"
          width="604"
          height="42"
          rx="14"
          fill={balanced ? '#ecfdf5' : '#f8fafc'}
          stroke={balanced ? '#10b981' : '#cbd5e1'}
          strokeWidth="2"
        />
        <text x="218" y="27" textAnchor="middle" className="fill-slate-900 font-mono text-[16.5px] font-bold">
          {lhsTerms.map((t) => `${values[t.key] ?? 1} ${t.formula}`).join(' + ')}
          {'  →  '}
          {rhsTerms.map((t) => `${values[t.key] ?? 1} ${t.formula}`).join(' + ')}
        </text>

        {/* Status Pill */}
        <g transform="translate(442, 8)">
          <rect
            x="0"
            y="0"
            width="148"
            height="26"
            rx="13"
            fill={isSmallest ? '#10b981' : balanced ? '#f59e0b' : '#e2e8f0'}
          />
          <text
            x="74"
            y="17"
            textAnchor="middle"
            className={`font-mono text-[10.5px] font-bold ${balanced ? 'fill-white' : 'fill-slate-700'}`}
          >
            {isSmallest
              ? 'Balanced ✓'
              : balanced
                ? `Multiple (÷${ratioGcd})`
                : 'Unbalanced'}
          </text>
        </g>
      </g>

      {/* Grouped Molecular Multiplier Tiles */}
      <g>
        {lhsTerms.map((term, idx) => (
          <MoleculeMultiplierBox
            key={term.key}
            x={18 + idx * 148}
            y={60}
            w={134}
            h={94}
            term={term}
            count={values[term.key] ?? 1}
            sideColor="#0284c7"
          />
        ))}
        <text x="160" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[18px] font-bold">
          +
        </text>

        <text x="320" y="114" textAnchor="middle" className="fill-teal-700 font-mono text-[22px] font-bold">
          →
        </text>

        {rhsTerms.length === 1 ? (
          <MoleculeMultiplierBox
            x={395}
            y={60}
            w={170}
            h={94}
            term={rhsTerms[0]}
            count={values[rhsTerms[0].key] ?? 1}
            sideColor="#0f766e"
          />
        ) : (
          <>
            {rhsTerms.map((term, idx) => (
              <MoleculeMultiplierBox
                key={term.key}
                x={340 + idx * 148}
                y={60}
                w={134}
                h={94}
                term={term}
                count={values[term.key] ?? 1}
                sideColor="#0f766e"
              />
            ))}
            <text x="481" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[18px] font-bold">
              +
            </text>
          </>
        )}
      </g>

      {/* Bottom Left: Dynamic Physical Balance Beam */}
      <g>
        {/* Balance Stand Pedestal resting on bench y=322 */}
        <path d="M 116 322 L 126 308 L 194 308 L 204 322 Z" fill="#334155" />
        <rect x="155" y="210" width="10" height="98" rx="3" fill="url(#metal-sheen)" />

        {/* Zero Balance Mark */}
        <line x1="160" y1="184" x2="160" y2="196" stroke={balanced ? '#10b981' : '#94a3b8'} strokeWidth="2.5" strokeLinecap="round" />

        {/* Emerald Balanced Halo */}
        {balanced && (
          <ellipse
            cx="160"
            cy="210"
            rx="116"
            ry="24"
            fill="#10b981"
            fillOpacity="0.14"
            stroke="#10b981"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            className="ch01-glow-pulse"
          />
        )}

        {/* Rotating Beam + Upright Hanging Pans */}
        <g
          style={{
            transform: `rotate(${tiltDeg}deg)`,
            transformOrigin: '160px 210px',
            transition: 'transform 0.35s cubic-bezier(0.34, 1.45, 0.64, 1)',
          }}
        >
          {/* Beam bar */}
          <rect
            x="56"
            y="206"
            width="208"
            height="8"
            rx="4"
            fill={balanced ? '#059669' : '#475569'}
          />
          {/* Pointer needle */}
          <polygon points="156,206 160,188 164,206" fill={balanced ? '#10b981' : '#f43f5e'} />

          {/* Left Pan (LHS) */}
          <g transform="translate(62, 210)">
            <g
              style={{
                transform: `rotate(${-tiltDeg}deg)`,
                transformOrigin: '0px 0px',
                transition: 'transform 0.35s cubic-bezier(0.34, 1.45, 0.64, 1)',
              }}
            >
              <line x1="0" y1="0" x2="-24" y2="46" stroke="#64748b" strokeWidth="1.4" />
              <line x1="0" y1="0" x2="24" y2="46" stroke="#64748b" strokeWidth="1.4" />
              <path d="M -30 46 L 30 46 Q 24 58 0 58 Q -24 58 -30 46 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
              <text x="0" y="42" textAnchor="middle" className="fill-sky-800 font-mono text-[10px] font-bold">
                LHS: {lhsAtoms}
              </text>
              <text x="0" y="70" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold">
                {lhsMass} u
              </text>
            </g>
          </g>

          {/* Right Pan (RHS) */}
          <g transform="translate(258, 210)">
            <g
              style={{
                transform: `rotate(${-tiltDeg}deg)`,
                transformOrigin: '0px 0px',
                transition: 'transform 0.35s cubic-bezier(0.34, 1.45, 0.64, 1)',
              }}
            >
              <line x1="0" y1="0" x2="-24" y2="46" stroke="#64748b" strokeWidth="1.4" />
              <line x1="0" y1="0" x2="24" y2="46" stroke="#64748b" strokeWidth="1.4" />
              <path d="M -30 46 L 30 46 Q 24 58 0 58 Q -24 58 -30 46 Z" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.6" />
              <text x="0" y="42" textAnchor="middle" className="fill-teal-900 font-mono text-[10px] font-bold">
                RHS: {rhsAtoms}
              </text>
              <text x="0" y="70" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold">
                {rhsMass} u
              </text>
            </g>
          </g>
        </g>

        {/* Center Pivot Cap */}
        <circle cx="160" cy="210" r="6" fill="#f8fafc" stroke={balanced ? '#059669' : '#334155'} strokeWidth="2.4" />
      </g>

      {/* Bottom Right: Live LHS vs RHS Atom Count Bars */}
      <g transform="translate(320, 174)">
        <rect x="0" y="0" width="302" height="140" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="92" y="18" textAnchor="middle" className="fill-sky-700 text-[10px] font-bold uppercase tracking-wider">
          LHS Atoms
        </text>
        <text x="236" y="18" textAnchor="middle" className="fill-teal-700 text-[10px] font-bold uppercase tracking-wider">
          RHS Atoms
        </text>

        {eq.elements.map((el, idx) => {
          const lCount = lhs[el];
          const rCount = rhs[el];
          const match = lCount === rCount;
          const rowStep = eq.elements.length === 2 ? 50 : 38;
          const rowY = 26 + idx * rowStep;
          const st = ATOM_STYLES[el] || ATOM_STYLES.C;
          const lBarW = Math.max(6, (lCount / maxElCount) * 70);
          const rBarW = Math.max(6, (rCount / maxElCount) * 70);

          return (
            <g key={el} transform={`translate(10, ${rowY})`}>
              <rect
                x="0"
                y="0"
                width="282"
                height={eq.elements.length === 2 ? 40 : 32}
                rx="9"
                fill="#ffffff"
                stroke={match ? '#10b981' : '#e2e8f0'}
                strokeWidth="1.4"
              />
              {/* Element Badge */}
              <g transform={`translate(18, ${eq.elements.length === 2 ? 20 : 16})`}>
                <AtomSphere x={0} y={0} r={10} el={el} />
              </g>

              {/* LHS Bar (grows left from center-left) */}
              <rect
                x={140 - lBarW}
                y={eq.elements.length === 2 ? 12 : 9}
                width={lBarW}
                height="14"
                rx="4"
                fill={st.fill}
                stroke={st.stroke}
                strokeWidth="0.9"
                style={{ transition: 'all 0.2s ease' }}
              />
              <text x="48" y={eq.elements.length === 2 ? 24 : 20} textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
                {lCount}
              </text>

              {/* Equality indicator */}
              <circle
                cx="156"
                cy={eq.elements.length === 2 ? 20 : 16}
                r="10"
                fill={match ? '#d1fae5' : '#ffe4e6'}
              />
              <text
                x="156"
                y={eq.elements.length === 2 ? 24 : 20}
                textAnchor="middle"
                className={`font-mono text-[13px] font-bold ${match ? 'fill-emerald-700' : 'fill-rose-600'}`}
              >
                {match ? '=' : '≠'}
              </text>

              {/* RHS Bar (grows right) */}
              <rect
                x="172"
                y={eq.elements.length === 2 ? 12 : 9}
                width={rBarW}
                height="14"
                rx="4"
                fill={st.fill}
                stroke={st.stroke}
                strokeWidth="0.9"
                style={{ transition: 'all 0.2s ease' }}
              />
              <text x="262" y={eq.elements.length === 2 ? 24 : 20} textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
                {rCount}
              </text>
            </g>
          );
        })}
      </g>
    </LabCanvas>
  );
}

// CH01-SIM-07: Conservation of Mass Laboratory
function H2Molecule({ x, y, className, style }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className={className} style={style}>
        <line x1="-4.5" y1="0" x2="4.5" y2="0" stroke="#b45309" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="-4.5" cy="0" r="3.8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.1" />
        <circle cx="4.5" cy="0" r="3.8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.1" />
      </g>
    </g>
  );
}

export function Sim07ConservationMass({ preset, values }) {
  const t = clamp01((values.progress ?? 0) / 100);
  const isClosed = preset !== 'open';
  const gasMass = Number((t * 4.2).toFixed(1));
  const scaleMass = isClosed ? 100.0 : Number((100.0 - gasMass).toFixed(1));

  // Analog needle angle: 0° points straight up at 100.0 g; deflects left as mass drops
  const needleAngle = (scaleMass - 100.0) * 6.5;
  const reacting = t > 0.03 && t < 0.99;
  const h2Count = t > 0.05 ? Math.max(2, Math.ceil(t * 7)) : 0;

  return (
    <LabCanvas>
      {/* Analytical Digital + Analog Balance (resting on bench y=322) */}
      <g transform="translate(88, 244)">
        {/* Weighing Pan + Stem */}
        <rect x="60" y="0" width="144" height="8" rx="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.4" />
        <rect x="122" y="8" width="20" height="10" fill="#64748b" />

        {/* Balance Housing */}
        <path d="M 10 78 L 22 18 L 242 18 L 254 78 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="18" y="20" width="228" height="5" rx="2" fill="#334155" />

        {/* Digital LED Readout */}
        <rect x="28" y="30" width="128" height="38" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
        <text x="36" y="42" className="fill-slate-400 font-mono text-[7.5px] font-bold">
          TARE 0.0 g
        </text>
        <circle cx="144" cy="39" r="2.5" fill={isClosed ? '#10b981' : '#f59e0b'} />
        <text
          x="92"
          y="61"
          textAnchor="middle"
          className={`font-mono text-[18px] font-bold ${isClosed ? 'fill-emerald-400' : 'fill-amber-300'}`}
        >
          {scaleMass.toFixed(1)} g
        </text>

        {/* Analog Mass Needle Dial */}
        <g transform="translate(198, 49)">
          <circle cx="0" cy="0" r="22" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
          <path d="M -14 -8 A 16 16 0 0 1 14 -8" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="0" y1="-18" x2="0" y2="-13" stroke="#10b981" strokeWidth="2" />
          <text x="0" y="14" textAnchor="middle" className="fill-slate-500 font-mono text-[7px] font-bold">
            100g
          </text>
          <g
            style={{
              transform: `rotate(${needleAngle}deg)`,
              transformOrigin: '0px 0px',
              transition: 'transform 0.2s ease-out',
            }}
          >
            <line x1="0" y1="3" x2="0" y2="-15" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          </g>
          <circle cx="0" cy="0" r="3" fill="#1e293b" />
        </g>
      </g>

      {/* Conical Flask on Balance Pan (base at y=244) */}
      <ConicalFlask
        x={152}
        y={104}
        w={136}
        h={140}
        fillRatio={0.48 - (isClosed ? 0 : t * 0.04)}
        liquidColor={lerpColor('#bae6fd', '#e0f2fe', t)}
        liquidOpacity={0.76}
        cork={isClosed}
        ripple={reacting}
        ticks
      >
        {/* Zinc Granules shrinking slightly as Zn dissolves */}
        <g transform="translate(36, 118)">
          {[
            [12, 8, 7],
            [28, 10, 6.5],
            [44, 7, 7.5],
            [56, 11, 5.5],
          ].map(([gx, gy, gr], idx) => (
            <ellipse
              key={idx}
              cx={gx}
              cy={gy}
              rx={gr * (1 - t * 0.35)}
              ry={gr * 0.65 * (1 - t * 0.35)}
              fill="#64748b"
              stroke="#334155"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* Dissolved Zn2+ ions appearing in solution */}
        {t > 0.25 && (
          <g opacity={clamp01((t - 0.25) * 1.4)}>
            <IonBadge x={42} y={100} symbol="Zn" charge="2+" r={10} color="#4f46e5" bgColor="#e0e7ff" textColor="#312e81" />
            <IonBadge x={94} y={104} symbol="Cl" charge="-" r={9.5} color="#0284c7" bgColor="#e0f2fe" textColor="#0c4a6e" delay={-0.9} />
          </g>
        )}

        {/* Effervescent H2 Bubbles inside liquid */}
        <BubbleStream x={34} y={76} width={68} height={52} intensity={reacting ? 0.4 + t * 0.6 : 0} />
      </ConicalFlask>

      {/* Closed System: Expanding Balloon + Trapped Bouncing H2 Molecules */}
      {isClosed ? (
        <g transform="translate(220, 94)">
          <rect x="-12" y="-6" width="24" height="8" rx="3" fill="#475569" />
          <ellipse
            cx="0"
            cy={-18 - t * 18}
            rx={14 + t * 24}
            ry={14 + t * 18}
            fill="#fef3c7"
            fillOpacity="0.88"
            stroke="#d97706"
            strokeWidth="2"
            style={{ transition: 'all 0.2s ease' }}
          />
          {h2Count > 0 &&
            SEED_POINTS.slice(0, h2Count).map(([px, py], idx) => (
              <H2Molecule
                key={idx}
                x={(px - 0.5) * (16 + t * 32)}
                y={-18 - t * 18 + (py - 0.5) * (14 + t * 24)}
                className="ch01-particle-osc"
                style={{ '--ch01-dur': `${(1.8 + (idx % 3) * 0.35).toFixed(2)}s`, '--ch01-delay': `${(-(idx * 0.3)).toFixed(2)}s` }}
              />
            ))}
          {t > 0.06 && (
            <g>
              <line x1={-16 - t * 22} y1={-22 - t * 18} x2="-74" y2="-36" stroke="#d97706" strokeWidth="1.2" strokeDasharray="3 3" />
              <rect x="-188" y="-52" width="114" height="26" rx="13" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.3" />
              <text x="-131" y="-35" textAnchor="middle" className="fill-amber-800 font-mono text-[10px] font-bold">
                Trapped H₂: {gasMass.toFixed(1)} g
              </text>
            </g>
          )}
        </g>
      ) : (
        /* Open System: H2 Molecules Drifting Out of Neck Upward */
        t > 0.05 && (
          <g>
            <GasPlume x={194} y={24} width={52} height={74} intensity={0.35 + t * 0.65} color="#fde68a" opacity={0.45} kind="steam" />
            {SEED_POINTS.slice(0, h2Count).map(([px, py], idx) => (
              <H2Molecule
                key={idx}
                x={204 + px * 32}
                y={32 + py * 58}
                className="ch01-bubble-rise"
                style={{ '--ch01-dur': `${(2.2 - t * 0.5 + (idx % 3) * 0.25).toFixed(2)}s`, '--ch01-delay': `${(-(idx * 0.31)).toFixed(2)}s` }}
              />
            ))}
            <path d="M 192 84 L 192 38" stroke="#d97706" strokeWidth="1.6" className="ch01-flow-dash" />
            <path d="M 248 84 L 248 38" stroke="#d97706" strokeWidth="1.6" className="ch01-flow-dash" />
            <text x="220" y="20" textAnchor="middle" className="fill-amber-700 font-mono text-[10.5px] font-bold">
              H₂(g) ↑ Escaping
            </text>
          </g>
        )
      )}

      {/* Right Panel: Mass Conservation Accounting */}
      <g transform="translate(366, 38)">
        <rect x="0" y="0" width="250" height="270" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

        {/* Reaction Pill */}
        <rect x="14" y="14" width="222" height="28" rx="14" fill="#ffffff" stroke="#e2e8f0" />
        <text x="125" y="32" textAnchor="middle" className="fill-teal-800 font-mono text-[11px] font-bold">
          Zn + 2HCl → ZnCl₂ + H₂↑
        </text>

        {/* Card 1: Scale Reading */}
        <g transform="translate(14, 54)">
          <rect x="0" y="0" width="222" height="58" rx="12" fill="#ffffff" stroke="#cbd5e1" />
          <text x="12" y="20" className="fill-slate-500 text-[10.5px] font-semibold">
            Balance Reading (Vessel)
          </text>
          <text x="210" y="22" textAnchor="end" className="fill-slate-900 font-mono text-[14px] font-bold">
            {scaleMass.toFixed(1)} g
          </text>
          <rect x="12" y="34" width="198" height="10" rx="5" fill="#e2e8f0" />
          <rect
            x="12"
            y="34"
            width={Math.max(4, (scaleMass / 100) * 198)}
            height="10"
            rx="5"
            fill={isClosed ? '#0f766e' : '#0284c7'}
            style={{ transition: 'width 0.2s ease' }}
          />
        </g>

        {/* Card 2: Gas Mass Accounting */}
        <g transform="translate(14, 122)">
          <rect x="0" y="0" width="222" height="62" rx="12" fill="#ffffff" stroke={isClosed ? '#cbd5e1' : '#f59e0b'} />
          <text x="12" y="20" className="fill-slate-500 text-[10.5px] font-semibold">
            H₂ Gas Generated
          </text>
          <text x="210" y="21" textAnchor="end" className="fill-amber-700 font-mono text-[13.5px] font-bold">
            {gasMass.toFixed(1)} g
          </text>
          <rect x="12" y="30" width="198" height="8" rx="4" fill="#fef3c7" />
          <rect
            x="12"
            y="30"
            width={(gasMass / 4.2) * 198}
            height="8"
            rx="4"
            fill="#f59e0b"
            style={{ transition: 'width 0.2s ease' }}
          />
          <text x="12" y="53" className={`font-mono text-[10px] font-bold ${isClosed ? 'fill-teal-700' : 'fill-amber-700'}`}>
            {isClosed ? '● Trapped inside sealed system' : '↑ Escaped into surrounding air'}
          </text>
        </g>

        {/* Card 3: Conserved Total */}
        <g transform="translate(14, 194)">
          <rect x="0" y="0" width="222" height="62" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
          <text x="111" y="20" textAnchor="middle" className="fill-emerald-800 font-mono text-[11px] font-bold">
            {isClosed
              ? 'Sealed Vessel = 100.0 g'
              : `Flask (${scaleMass.toFixed(1)}) + Escaped H₂ (${gasMass.toFixed(1)})`}
          </text>
          <rect x="26" y="29" width="170" height="24" rx="12" fill="#10b981" />
          <text x="111" y="45" textAnchor="middle" className="fill-white font-mono text-[11.5px] font-bold">
            Total = 100.0 g Conserved ✓
          </text>
        </g>
      </g>
    </LabCanvas>
  );
}
