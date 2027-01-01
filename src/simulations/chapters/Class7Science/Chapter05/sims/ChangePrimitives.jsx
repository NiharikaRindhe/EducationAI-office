// Shared primitives for Class 7 Science Chapter 5.
import { LabCanvas, Beaker, TestTube, HeatWave } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import '../ch05Animations.css';

export { LabCanvas, Beaker, TestTube, HeatWave };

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

export function CandleGlyph({ x = 0, y = 0, h = 76, lit = true, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-18" y={-h} width="36" height={h} rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
      <line x1="0" y1={-h} x2="0" y2={-h - 12} stroke="#1e293b" strokeWidth="2.4" />
      {lit && (
        <g transform={`translate(0, ${-h - 12})`} className="c7s5-flame">
          <path d="M -9 0 Q -7 -24 0 -36 Q 7 -24 9 0 Z" fill="#f97316" />
          <path d="M -4 0 Q -3 -12 0 -20 Q 3 -12 4 0 Z" fill="#fef08a" />
        </g>
      )}
    </g>
  );
}

export function FizzBubbles({ cx = 0, cy = 0, color = '#0284c7' }) {
  return (
    <g>
      <circle cx={cx - 12} cy={cy} r="4.5" fill="#fff" stroke={color} strokeWidth="1.2" className="c7s5-fizz-1" />
      <circle cx={cx} cy={cy - 6} r="5" fill="#fff" stroke={color} strokeWidth="1.2" className="c7s5-fizz-2" />
      <circle cx={cx + 12} cy={cy + 2} r="4" fill="#fff" stroke={color} strokeWidth="1.2" className="c7s5-fizz-3" />
    </g>
  );
}
