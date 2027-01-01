// Shared SVG helpers for Class 7 Science Chapter 1.
// Reuses LabCanvas and glassware primitives from Class10Science/Chapter01/sims/LabPrimitives.jsx.
import {
  LabCanvas,
  Beaker,
  BubbleStream,
  HeatWave,
  ZoomInset,
} from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import '../ch01Animations.css';

export { LabCanvas, Beaker, BubbleStream, HeatWave, ZoomInset };

export function StatusPill({ x, y, text, tone = 'slate', width }) {
  const palette = {
    teal: { bg: '#f0fdfa', border: '#0f766e', ink: '#115e59' },
    amber: { bg: '#fffbeb', border: '#d97706', ink: '#92400e' },
    rose: { bg: '#fff1f2', border: '#e11d48', ink: '#9f1239' },
    sky: { bg: '#f0f9ff', border: '#0284c7', ink: '#075985' },
    emerald: { bg: '#ecfdf5', border: '#059669', ink: '#065f46' },
    slate: { bg: '#f8fafc', border: '#cbd5e1', ink: '#334155' },
  }[tone] || { bg: '#f8fafc', border: '#cbd5e1', ink: '#334155' };
  const w = width ?? Math.max(88, text.length * 6.8 + 20);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={-w / 2}
        y={-12}
        width={w}
        height={24}
        rx="12"
        fill={palette.bg}
        stroke={palette.border}
        strokeWidth="1.2"
      />
      <text
        x="0"
        y="4"
        textAnchor="middle"
        fill={palette.ink}
        fontSize="11"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        {text}
      </text>
    </g>
  );
}

export function NoteFooter({ text, y = 345 }) {
  return (
    <text
      x="320"
      y={y}
      textAnchor="middle"
      fill="#334155"
      fontSize="12"
      fontWeight="600"
      fontFamily="ui-sans-serif, system-ui, sans-serif"
    >
      {text}
    </text>
  );
}

export function PaperPlaneIcon({ x = 0, y = 0, angle = 0, scale = 1, fill = '#e0f2fe', stroke = '#0369a1' }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}>
      <polygon points="-24,-8 26,0 -24,10 -12,1" fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="-12,1 26,0 -18,14" fill="#bae6fd" stroke={stroke} strokeWidth="1.1" strokeLinejoin="round" />
      <line x1="-24" y1="-8" x2="26" y2="0" stroke={stroke} strokeWidth="0.9" />
    </g>
  );
}

export function WideGliderIcon({ x = 0, y = 0, angle = 0, scale = 1, fill = '#fef3c7', stroke = '#b45309' }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}>
      <polygon points="-22,-13 24,-1 -18,13 -9,1" fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="-9,1 24,-1 -12,11" fill="#fde68a" stroke={stroke} strokeWidth="1.1" strokeLinejoin="round" />
      <line x1="-22" y1="-13" x2="24" y2="-1" stroke={stroke} strokeWidth="0.9" />
    </g>
  );
}

export function SunDisc({ x = 80, y = 60, r = 24, rays = true }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {rays && (
        <g className="c7s1-spin-slow">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1={-(r + 5)}
              x2="0"
              y2={-(r + 12)}
              stroke="#f59e0b"
              strokeWidth="2.4"
              strokeLinecap="round"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
      )}
      <circle cx="0" cy="0" r={r + 5} fill="#fef08a" opacity="0.45" />
      <circle cx="0" cy="0" r={r} fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5" />
    </g>
  );
}

export function CloudGlyph({ x = 0, y = 0, scale = 1, fill = '#e2e8f0', stroke = '#94a3b8' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M -38 10 A 14 14 0 0 1 -28 -14 A 18 18 0 0 1 6 -18 A 15 15 0 0 1 32 -4 A 12 12 0 0 1 30 16 L -34 16 A 10 10 0 0 1 -38 10 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function IceCubeShape({ x = 0, y = 0, size = 48, opacity = 0.92 }) {
  const h = size;
  const d = size * 0.28;
  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      <rect x={-h / 2} y={-h / 2} width={h} height={h} rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
      <polygon
        points={`${-h / 2},${-h / 2} ${-h / 2 + d},${-h / 2 - d} ${h / 2 + d},${-h / 2 - d} ${h / 2},${-h / 2}`}
        fill="#e0f2fe"
        stroke="#0284c7"
        strokeWidth="1.3"
      />
      <polygon
        points={`${h / 2},${-h / 2} ${h / 2 + d},${-h / 2 - d} ${h / 2 + d},${h / 2 - d} ${h / 2},${h / 2}`}
        fill="#7dd3fc"
        stroke="#0284c7"
        strokeWidth="1.3"
      />
      <line x1={-h * 0.28} y1={-h * 0.22} x2={-h * 0.12} y2={h * 0.14} stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
    </g>
  );
}

export function FlowArrowMarker() {
  return (
    <defs>
      <marker id="c7-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e" />
      </marker>
      <marker id="c7-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#0284c7" />
      </marker>
      <marker id="c7-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706" />
      </marker>
      <marker id="c7-arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#e11d48" />
      </marker>
      <marker id="c7-arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#059669" />
      </marker>
      <marker id="c7-arrow-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
      </marker>
    </defs>
  );
}
