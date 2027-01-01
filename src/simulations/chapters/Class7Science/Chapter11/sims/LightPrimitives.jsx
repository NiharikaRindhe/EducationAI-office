// Shared optical SVG primitives for Class 7 Science Chapter 11: Light: Shadows and Reflections.
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter, SimpleSun } from '../../Chapter07/sims/HeatPrimitives';
import '../ch11Animations.css';

export { LabCanvas, StatusPill, NoteFooter, SimpleSun };

export function OpticalDefs() {
  return (
    <defs>
      <linearGradient id="c11-night-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#091326" />
        <stop offset="65%" stopColor="#132341" />
        <stop offset="100%" stopColor="#1b2f4f" />
      </linearGradient>
      <linearGradient id="c11-day-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#bae6fd" />
        <stop offset="65%" stopColor="#e0f2fe" />
        <stop offset="100%" stopColor="#fef9c3" />
      </linearGradient>
      <linearGradient id="c11-studio-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#eef2f7" />
      </linearGradient>
      <linearGradient id="c11-bench" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d6b99a" />
        <stop offset="30%" stopColor="#c49a6c" />
        <stop offset="100%" stopColor="#8c6239" />
      </linearGradient>
      <linearGradient id="c11-mirror-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#e0f2fe" />
        <stop offset="35%" stopColor="#ffffff" />
        <stop offset="65%" stopColor="#bae6fd" />
        <stop offset="100%" stopColor="#7dd3fc" />
      </linearGradient>
      <linearGradient id="c11-torch-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="35%" stopColor="#94a3b8" />
        <stop offset="70%" stopColor="#334155" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
      <linearGradient id="c11-flame" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stopColor="#ea580c" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#fef08a" />
      </linearGradient>
      <radialGradient id="c11-glow-warm" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
        <stop offset="45%" stopColor="#fbbf24" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="c11-firefly" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fef9c3" stopOpacity="1" />
        <stop offset="35%" stopColor="#a3e635" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#84cc16" stopOpacity="0" />
      </radialGradient>
      <filter id="c11-blur-soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      <filter id="c11-blur-med" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
    </defs>
  );
}

export function BenchSurface({ y = 278, x = 28, w = 584, h = 18 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="5" fill="url(#c11-bench)" stroke="#7c5230" strokeWidth="1.2" />
      <line x1={x + 8} y1={y + 4} x2={x + w - 8} y2={y + 4} stroke="#f5e6d3" strokeWidth="1.2" opacity="0.45" />
    </g>
  );
}

export function LightRay({
  x1,
  y1,
  x2,
  y2,
  color = '#f59e0b',
  width = 2.4,
  dashed = false,
  animated = false,
  arrow = true,
  midArrow = false,
  opacity = 1,
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = (px, py, size = 8) => {
    const ax = px - size * Math.cos(angle - Math.PI / 6);
    const ay = py - size * Math.sin(angle - Math.PI / 6);
    const bx = px - size * Math.cos(angle + Math.PI / 6);
    const by = py - size * Math.sin(angle + Math.PI / 6);
    return <polygon points={`${px},${py} ${ax},${ay} ${bx},${by}`} fill={color} opacity={opacity} />;
  };
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? '6 5' : undefined}
        opacity={opacity}
        className={animated ? 'c7s11-ray' : undefined}
      />
      {arrow && head(x2, y2, 7.5)}
      {midArrow && head((x1 + x2) / 2, (y1 + y2) / 2, 7)}
    </g>
  );
}

export function TorchGlyph({ x = 100, y = 190, angle = 0, on = true, beamColor = '#fef08a', scale = 1, filterColor = null }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}>
      {/* Handle */}
      <rect x="-52" y="-12" width="40" height="24" rx="6" fill="url(#c11-torch-body)" stroke="#0f172a" strokeWidth="1.4" />
      {/* Grip ridges */}
      <line x1="-42" y1="-10" x2="-42" y2="10" stroke="#64748b" strokeWidth="1.4" />
      <line x1="-35" y1="-10" x2="-35" y2="10" stroke="#64748b" strokeWidth="1.4" />
      {/* Switch button */}
      <rect x="-26" y="-15" width="10" height="5" rx="2" fill={on ? '#22c55e' : '#ef4444'} stroke="#0f172a" strokeWidth="1" />
      {/* Flared head */}
      <polygon points="-12,-12 6,-20 6,20 -12,12" fill="url(#c11-torch-body)" stroke="#0f172a" strokeWidth="1.4" />
      {/* Lens */}
      <rect x="5" y="-18" width="5" height="36" rx="2" fill={on ? beamColor : '#94a3b8'} stroke="#0f172a" strokeWidth="1.1" />
      {on && (
        <ellipse cx="10" cy="0" rx="6" ry="17" fill={beamColor} opacity="0.45" filter="url(#c11-blur-soft)" />
      )}
      {filterColor && (
        <rect x="13" y="-21" width="5" height="42" rx="2" fill={filterColor} fillOpacity="0.82" stroke="#0f172a" strokeWidth="1" />
      )}
    </g>
  );
}

export function PlaneMirror({ x = 320, y1 = 92, y2 = 264, hatchSide = 'right', thickness = 9, label = 'Plane Mirror' }) {
  const step = 11;
  const hatches = [];
  for (let yy = y1 + 4; yy <= y2 - 4; yy += step) {
    hatches.push(yy);
  }
  const dir = hatchSide === 'right' ? 1 : -1;
  return (
    <g>
      <rect
        x={dir > 0 ? x : x - thickness}
        y={y1}
        width={thickness}
        height={y2 - y1}
        rx="2"
        fill="url(#c11-mirror-glass)"
        stroke="#0369a1"
        strokeWidth="1.6"
      />
      {/* Bright front reflecting edge */}
      <line x1={x} y1={y1} x2={x} y2={y2} stroke="#0ea5e9" strokeWidth="2.4" />
      {/* Back silvered hatching */}
      {hatches.map((yy) => (
        <line
          key={yy}
          x1={x + dir * thickness}
          y1={yy}
          x2={x + dir * (thickness + 8)}
          y2={yy + 6}
          stroke="#475569"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}
      {label && (
        <text x={x + dir * 6} y={y1 - 8} textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="700">
          {label}
        </text>
      )}
    </g>
  );
}

export function OpticalScreen({ x = 500, y1 = 86, y2 = 266, tint = '#f8fafc', label = 'Screen', translucent = false }) {
  return (
    <g>
      {/* Stand */}
      <rect x={x - 16} y={y2} width="32" height="10" rx="3" fill="#475569" />
      {/* Screen board */}
      <rect
        x={x - 6}
        y={y1}
        width="12"
        height={y2 - y1}
        rx="3"
        fill={tint}
        fillOpacity={translucent ? 0.65 : 1}
        stroke="#475569"
        strokeWidth="1.8"
      />
      {label && (
        <text x={x} y={y1 - 8} textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">
          {label}
        </text>
      )}
    </g>
  );
}

export function EyeGlyph({ x = 500, y = 175, facing = 'left', scale = 1 }) {
  const s = facing === 'left' ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s}, ${scale})`}>
      <path d="M -16 0 Q 2 -14 18 -1 Q 2 13 -16 0 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
      <circle cx="9" cy="0" r="6" fill="#0284c7" />
      <circle cx="11" cy="0" r="3" fill="#0f172a" />
      <circle cx="10" cy="-2" r="1.3" fill="#ffffff" />
      {/* Eyelashes */}
      <path d="M -4 -9 L -7 -14 M 4 -10 L 4 -15 M 11 -7 L 14 -12" stroke="#0f172a" strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
}

export function CandleObject({ x = 160, y = 248, h = 68, lit = true, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Base dish */}
      <ellipse cx="0" cy="4" rx="18" ry="5" fill="#94a3b8" stroke="#475569" strokeWidth="1.2" />
      {/* Wax body */}
      <rect x="-10" y={-h} width="20" height={h + 2} rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.3" />
      {/* Wax drip */}
      <path d={`M -6 ${-h + 2} Q -4 ${-h + 15} -8 ${-h + 18}`} fill="none" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" />
      {/* Wick */}
      <line x1="0" y1={-h} x2="0" y2={-h - 7} stroke="#1e293b" strokeWidth="2" />
      {lit && (
        <g transform={`translate(0, ${-h - 7})`} className="c7s11-flicker">
          <circle cx="0" cy="-12" r="24" fill="url(#c11-glow-warm)" className="c7s11-glow" />
          <path d="M 0 0 C -9 -6 -8 -18 0 -27 C 8 -18 9 -6 0 0 Z" fill="url(#c11-flame)" />
          <path d="M 0 -2 C -4 -6 -3 -12 0 -17 C 3 -12 4 -6 0 -2 Z" fill="#fef9c3" />
        </g>
      )}
    </g>
  );
}

export function TreeGlyph({ x = 140, y = 250, scale = 1, inverted = false, opacity = 1 }) {
  const sy = inverted ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}, ${sy})`} opacity={opacity}>
      {/* Trunk */}
      <rect x="-7" y="-38" width="14" height="40" rx="3" fill="#7c2d12" />
      {/* Layered lush canopy */}
      <circle cx="0" cy="-64" r="24" fill="#15803d" />
      <circle cx="-18" cy="-50" r="18" fill="#16a34a" />
      <circle cx="18" cy="-50" r="18" fill="#16a34a" />
      <circle cx="0" cy="-54" r="17" fill="#22c55e" />
      {/* Bright flowers so top vs bottom & left vs right are unmistakable */}
      <circle cx="-12" cy="-60" r="3.5" fill="#fb7185" />
      <circle cx="11" cy="-68" r="3.5" fill="#fde047" />
      <circle cx="15" cy="-46" r="3.2" fill="#fb923c" />
      <circle cx="-4" cy="-76" r="3.2" fill="#f472b6" />
    </g>
  );
}

export function BirdGlyph({ x = 320, y = 100, scale = 1, fill = '#1e293b', opacity = 1, wingClass = 'c7s11-wing' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <g className={wingClass}>
        <path d="M -30 -4 Q -14 -20 0 -2 Q 14 -20 30 -4 Q 14 -8 0 4 Q -14 -8 -30 -4 Z" fill={fill} />
      </g>
      <ellipse cx="0" cy="2" rx="7" ry="4" fill={fill} />
    </g>
  );
}

export function ChildGlyph({
  x = 220,
  y = 264,
  facing = 'front',
  leftArmUp = false,
  rightArmUp = false,
  touchLeftEar = false,
  touchRightEar = false,
  shirt = '#0ea5e9',
  flip = false,
  badge = null,
}) {
  const sx = flip ? -1 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, 1)`}>
      {/* Legs */}
      <rect x="-12" y="-42" width="10" height="38" rx="4" fill="#334155" />
      <rect x="2" y="-42" width="10" height="38" rx="4" fill="#334155" />
      {/* Shoes */}
      <ellipse cx="-7" cy="-3" rx="8" ry="4" fill="#0f172a" />
      <ellipse cx="7" cy="-3" rx="8" ry="4" fill="#0f172a" />
      {/* Torso */}
      <rect x="-18" y="-92" width="36" height="54" rx="10" fill={shirt} stroke="#0f172a" strokeWidth="1.5" />
      {/* Head */}
      <circle cx="0" cy="-114" r="20" fill="#fed7aa" stroke="#9a3412" strokeWidth="1.4" />
      {/* Hair */}
      <path d="M -20 -116 Q -18 -138 0 -136 Q 18 -138 20 -116 Q 10 -126 -4 -124 Q -14 -123 -20 -116 Z" fill="#1e293b" />
      {/* Ears */}
      <circle cx="-21" cy="-113" r="4.5" fill="#fed7aa" stroke="#9a3412" strokeWidth="1" />
      <circle cx="21" cy="-113" r="4.5" fill="#fed7aa" stroke="#9a3412" strokeWidth="1" />
      {/* Face */}
      {facing === 'front' && (
        <>
          <circle cx="-7" cy="-114" r="2.2" fill="#0f172a" />
          <circle cx="7" cy="-114" r="2.2" fill="#0f172a" />
          <path d="M -6 -104 Q 0 -98 6 -104" fill="none" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {/* Viewer-left arm (-x) */}
      {touchLeftEar ? (
        <path d="M -18 -82 L -36 -96 L -24 -113" fill="none" stroke="#fed7aa" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      ) : leftArmUp ? (
        <path d="M -18 -82 L -34 -118 L -28 -144" fill="none" stroke="#fed7aa" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M -18 -82 L -28 -52" fill="none" stroke="#fed7aa" strokeWidth="7" strokeLinecap="round" />
      )}
      {/* Viewer-right arm (+x) */}
      {touchRightEar ? (
        <path d="M 18 -82 L 36 -96 L 24 -113" fill="none" stroke="#fed7aa" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      ) : rightArmUp ? (
        <path d="M 18 -82 L 34 -118 L 28 -144" fill="none" stroke="#fed7aa" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M 18 -82 L 28 -52" fill="none" stroke="#fed7aa" strokeWidth="7" strokeLinecap="round" />
      )}
      {badge && (
        <g transform="translate(8, -72)">
          <circle cx="0" cy="0" r="6" fill="#fde047" stroke="#ca8a04" strokeWidth="1" />
        </g>
      )}
    </g>
  );
}
