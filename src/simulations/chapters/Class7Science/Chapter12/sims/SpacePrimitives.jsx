// Shared astronomical SVG primitives for Class 7 Science Chapter 12: Earth, Moon, and the Sun.
import {
  LabCanvas,
  OpticalDefs,
  LightRay,
  TorchGlyph,
  TreeGlyph,
  SimpleSun,
  StatusPill,
  NoteFooter,
  EyeGlyph,
} from '../../Chapter11/sims/LightPrimitives';
import '../ch12Animations.css';

export {
  LabCanvas,
  OpticalDefs,
  LightRay,
  TorchGlyph,
  TreeGlyph,
  SimpleSun,
  StatusPill,
  NoteFooter,
  EyeGlyph,
};

export function StarField({ count = 26, seed = 1 }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const x = 36 + ((i * 97 + seed * 31) % 568);
        const y = 32 + ((i * 61 + seed * 17) % 288);
        const r = i % 5 === 0 ? 2.1 : i % 3 === 0 ? 1.5 : 1.0;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill="#f8fafc"
            opacity={0.45 + (i % 4) * 0.14}
          />
        );
      })}
    </g>
  );
}

/* Stylized shaded Earth globe with configurable tilt, equator, lit side, and poles */
export function EarthGlobe({
  cx = 320,
  cy = 180,
  r = 58,
  tilt = 23.4,
  litSide = 'left', // 'left' | 'right' | 'full' | 'none'
  showAxis = true,
  showLabels = false,
  clipId = 'c12-globe-clip',
  pin = null, // { label, latDeg, side: 'left'|'right'|'center' }
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <defs>
        <clipPath id={clipId}>
          <circle cx="0" cy="0" r={r} />
        </clipPath>
        <radialGradient id={`${clipId}-ocean`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="65%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </radialGradient>
      </defs>

      <g transform={`rotate(${tilt})`}>
        {showAxis && (
          <>
            <line x1="0" y1={-r - 22} x2="0" y2={r + 22} stroke="#fde047" strokeWidth="2.2" strokeDasharray="5 4" />
            <polygon points={`0,${-r - 28} -5,${-r - 18} 5,${-r - 18}`} fill="#fde047" />
            {showLabels && (
              <>
                <text x="10" y={-r - 18} fill="#fde047" fontSize="9.5" fontWeight="800">N</text>
                <text x="10" y={r + 24} fill="#fde047" fontSize="9.5" fontWeight="800">S</text>
              </>
            )}
          </>
        )}

        {/* Base sphere */}
        <circle cx="0" cy="0" r={r} fill={`url(#${clipId}-ocean)`} stroke="#bae6fd" strokeWidth="1.6" />

        {/* Stylized green continents */}
        <g clipPath={`url(#${clipId})`} fill="#22c55e" opacity="0.88">
          <ellipse cx={-r * 0.28} cy={-r * 0.25} rx={r * 0.26} ry={r * 0.18} transform="rotate(-15)" />
          <ellipse cx={r * 0.22} cy={-r * 0.12} rx={r * 0.28} ry={r * 0.24} transform="rotate(10)" />
          <ellipse cx={-r * 0.18} cy={r * 0.3} rx={r * 0.16} ry={r * 0.22} />
          <ellipse cx={r * 0.34} cy={r * 0.36} rx={r * 0.15} ry={r * 0.1} />
          {/* Polar ice caps */}
          <ellipse cx="0" cy={-r + 3} rx={r * 0.45} ry={r * 0.12} fill="#f8fafc" />
          <ellipse cx="0" cy={r - 3} rx={r * 0.42} ry={r * 0.11} fill="#f8fafc" />
          {/* Equator line */}
          <line x1={-r} y1="0" x2={r} y2="0" stroke="#fef08a" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.9" />
          {/* Optional pin */}
          {pin && (
            <g transform={`translate(${pin.x ?? 0}, ${pin.y ?? -r * 0.22})`}>
              <circle cx="0" cy="0" r="5" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          )}
        </g>
      </g>

      {/* Vertical terminator shade (aligned with sunlight direction, NOT tilted!) */}
      {litSide === 'left' && (
        <path d={`M 0 ${-r} A ${r} ${r} 0 0 1 0 ${r} Z`} fill="#020617" opacity="0.68" />
      )}
      {litSide === 'right' && (
        <path d={`M 0 ${-r} A ${r} ${r} 0 0 0 0 ${r} Z`} fill="#020617" opacity="0.68" />
      )}
      {litSide === 'none' && (
        <circle cx="0" cy="0" r={r} fill="#020617" opacity="0.72" />
      )}
      <circle cx="0" cy="0" r={r} fill="none" stroke="#7dd3fc" strokeWidth="1.4" opacity="0.7" />
    </g>
  );
}

export function MoonDisc({ cx = 320, cy = 180, r = 24, shade = 'none', tint = '#e2e8f0' }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r={r} fill={tint} stroke="#cbd5e1" strokeWidth="1.2" />
      {/* Craters */}
      <circle cx={-r * 0.3} cy={-r * 0.2} r={r * 0.16} fill="#94a3b8" opacity="0.45" />
      <circle cx={r * 0.25} cy={r * 0.25} r={r * 0.14} fill="#94a3b8" opacity="0.4" />
      <circle cx={-r * 0.1} cy={r * 0.35} r={r * 0.1} fill="#94a3b8" opacity="0.35" />
      {shade === 'right' && (
        <path d={`M 0 ${-r} A ${r} ${r} 0 0 1 0 ${r} Z`} fill="#020617" opacity="0.78" />
      )}
      {shade === 'left' && (
        <path d={`M 0 ${-r} A ${r} ${r} 0 0 0 0 ${r} Z`} fill="#020617" opacity="0.78" />
      )}
      {shade === 'partial' && (
        <path d={`M ${-r * 0.2} ${-r} A ${r} ${r} 0 0 1 ${-r * 0.2} ${r} Z`} fill="#0f172a" opacity="0.78" />
      )}
    </g>
  );
}

export const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function BigDipperGlyph({ cx = 320, cy = 170, angle = 0, scale = 1 }) {
  // 7 iconic stars relative to Polaris at (0,0)
  const stars = [
    [-70, -48], [-44, -40], [-18, -32], [12, -26],
    [18, 4], [52, 8], [58, -22],
  ];
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${angle}) scale(${scale})`}>
      <polyline
        points={stars.map(([x, y]) => `${x},${y}`).join(' ')}
        fill="none"
        stroke="#7dd3fc"
        strokeWidth="1.6"
        opacity="0.75"
      />
      <line x1={52} y1={8} x2={58} y2={-22} stroke="#7dd3fc" strokeWidth="1.6" opacity="0.75" />
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i >= 5 ? 4.2 : 3.4} fill="#fef9c3" />
      ))}
    </g>
  );
}
