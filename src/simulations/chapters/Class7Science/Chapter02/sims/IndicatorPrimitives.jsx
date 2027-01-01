// Shared reusable SVG lab primitives for Class 7 Science Chapter 2.
// Reuses glassware and canvas from Class10Science/Chapter01/sims/LabPrimitives.jsx.
import {
  LabCanvas,
  Beaker,
  TestTube,
  Thermometer,
  BubbleStream,
  HeatWave,
} from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import '../ch02Animations.css';

export { LabCanvas, Beaker, TestTube, Thermometer, BubbleStream, HeatWave };

export function StatusPill({ x, y, text, tone = 'slate', width }) {
  const palette = {
    teal: { bg: '#f0fdfa', border: '#0f766e', ink: '#115e59' },
    amber: { bg: '#fffbeb', border: '#d97706', ink: '#92400e' },
    rose: { bg: '#fff1f2', border: '#e11d48', ink: '#9f1239' },
    sky: { bg: '#f0f9ff', border: '#0284c7', ink: '#075985' },
    emerald: { bg: '#ecfdf5', border: '#059669', ink: '#065f46' },
    violet: { bg: '#f5f3ff', border: '#7c3aed', ink: '#5b21b6' },
    slate: { bg: '#f8fafc', border: '#cbd5e1', ink: '#334155' },
  }[tone] || { bg: '#f8fafc', border: '#cbd5e1', ink: '#334155' };
  const w = width ?? Math.max(92, text.length * 6.8 + 20);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-w / 2} y={-12} width={w} height={24} rx="12" fill={palette.bg} stroke={palette.border} strokeWidth="1.2" />
      <text x="0" y="4" textAnchor="middle" fill={palette.ink} fontSize="11" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
        {text}
      </text>
    </g>
  );
}

export function NoteFooter({ text, y = 345 }) {
  return (
    <text x="320" y={y} textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
      {text}
    </text>
  );
}

export function DropperGlyph({ x, y, liquid = '#fef08a', dripping = false }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="0" cy="-24" rx="7" ry="10" fill="#ef4444" stroke="#991b1b" strokeWidth="1.2" />
      <rect x="-4" y="-14" width="8" height="24" rx="2" fill="#f8fafc" stroke="#64748b" strokeWidth="1.2" />
      <rect x="-2.5" y="-4" width="5" height="12" fill={liquid} />
      <polygon points="-3,10 3,10 1,18 -1,18" fill="#f8fafc" stroke="#64748b" strokeWidth="1.1" />
      {dripping && <circle cx="0" cy="24" r="3.5" fill={liquid} stroke="#64748b" strokeWidth="0.8" className="c7s2-drop" />}
    </g>
  );
}

export function LitmusStrip({ x, y, baseColor = '#3b82f6', tipColor = '#3b82f6', label, subLabel }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-15" y="0" width="30" height="96" rx="3" fill={baseColor} stroke="#334155" strokeWidth="1.3" />
      <rect x="-15" y="54" width="30" height="42" rx="3" fill={tipColor} stroke="#334155" strokeWidth="1.1" />
      <line x1="-15" y1="54" x2="15" y2="54" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
      {label && (
        <text x="0" y="-8" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">
          {label}
        </text>
      )}
      {subLabel && (
        <text x="0" y="114" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">
          {subLabel}
        </text>
      )}
    </g>
  );
}

export function FlowArrowDefs() {
  return (
    <defs>
      <marker id="c7s2-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e" />
      </marker>
      <marker id="c7s2-arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#e11d48" />
      </marker>
      <marker id="c7s2-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#0284c7" />
      </marker>
    </defs>
  );
}
