// Shared primitives for Class 7 Science Chapter 4.
// Reuses LabCanvas, Beaker, HeatWave from Class 10 Ch 1, LitmusStrip from Class 7 Ch 2,
// and DryCell / IncandescentLamp from Class 7 Ch 3.
import { LabCanvas, Beaker, HeatWave } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { LitmusStrip } from '../../Chapter02/sims/IndicatorPrimitives';
import { DryCell, IncandescentLamp } from '../../Chapter03/sims/CircuitPrimitives';
import '../ch04Animations.css';

export { LabCanvas, Beaker, HeatWave, LitmusStrip, DryCell, IncandescentLamp };

export function StatusPill({ x, y, text, tone = 'slate', width }) {
  const palette = {
    teal: { bg: '#f0fdfa', border: '#0f766e', ink: '#115e59' },
    amber: { bg: '#fffbeb', border: '#d97706', ink: '#92400e' },
    rose: { bg: '#fff1f2', border: '#e11d48', ink: '#9f1239' },
    sky: { bg: '#f0f9ff', border: '#0284c7', ink: '#075985' },
    emerald: { bg: '#ecfdf5', border: '#059669', ink: '#065f46' },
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

export function HammerGlyph({ x = 0, y = 0, animated = false }) {
  return (
    <g transform={`translate(${x}, ${y})`} className={animated ? 'c7s4-hammer' : undefined}>
      <rect x="0" y="-8" width="90" height="12" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
      <rect x="74" y="-26" width="28" height="48" rx="4" fill="#475569" stroke="#1e293b" strokeWidth="1.6" />
    </g>
  );
}
