// Shared SVG helpers for Class 7 Science Chapter 7: Heat Transfer in Nature.
import {
  LabCanvas,
  Beaker,
  TestTube,
  Thermometer,
  HeatWave,
  WireGauzeTripod,
} from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { CandleGlyph } from '../../Chapter05/sims/ChangePrimitives';
import '../ch07Animations.css';

export { LabCanvas, Beaker, TestTube, Thermometer, HeatWave, WireGauzeTripod, CandleGlyph };

export function StatusPill({ x, y, text, tone = 'slate', width }) {
  const palette = {
    teal: { bg: '#f0fdfa', border: '#0f766e', ink: '#115e59' },
    amber: { bg: '#fffbeb', border: '#d97706', ink: '#92400e' },
    orange: { bg: '#fff7ed', border: '#ea580c', ink: '#9a3412' },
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

export function HeatArrow({ x1, y1, x2, y2, color = '#ea580c', strokeWidth = 3, animated = true, label, lx, ly }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headLen = 9;
  const ax = x2 - headLen * Math.cos(angle - Math.PI / 6);
  const ay = y2 - headLen * Math.sin(angle - Math.PI / 6);
  const bx = x2 - headLen * Math.cos(angle + Math.PI / 6);
  const by = y2 - headLen * Math.sin(angle + Math.PI / 6);
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2 - 4 * Math.cos(angle)}
        y2={y2 - 4 * Math.sin(angle)}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        className={animated ? 'c7s7-flow' : undefined}
      />
      <polygon points={`${x2},${y2} ${ax},${ay} ${bx},${by}`} fill={color} />
      {label && (
        <text
          x={lx ?? (x1 + x2) / 2}
          y={ly ?? (y1 + y2) / 2 - 8}
          textAnchor="middle"
          fill={color}
          fontSize="10"
          fontWeight="700"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function WavyRay({ x1, y1, x2, y2, color = '#f97316', animated = true, amp = 4, cycles = 4, strokeWidth = 2.2 }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const steps = cycles * 8;
  let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const off = Math.sin(t * cycles * Math.PI * 2) * amp;
    const x = x1 + dx * t + px * off;
    const y = y1 + dy * t + py * off;
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  const angle = Math.atan2(dy, dx);
  const h = 7;
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        className={animated ? 'c7s7-flow' : undefined}
      />
      <polygon
        points={`${x2},${y2} ${(x2 - h * Math.cos(angle - 0.5)).toFixed(1)},${(y2 - h * Math.sin(angle - 0.5)).toFixed(1)} ${(x2 - h * Math.cos(angle + 0.5)).toFixed(1)},${(y2 - h * Math.sin(angle + 0.5)).toFixed(1)}`}
        fill={color}
      />
    </g>
  );
}

export function TempLegend({ x = 528, y = 26 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width="94" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
      <defs>
        <linearGradient id="c7s7-temp-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      <rect x="10" y="8" width="74" height="8" rx="4" fill="url(#c7s7-temp-grad)" />
      <text x="10" y="29" fill="#0369a1" fontSize="9.5" fontWeight="700">Cool</text>
      <text x="84" y="29" textAnchor="end" fill="#b91c1c" fontSize="9.5" fontWeight="700">Warm</text>
    </g>
  );
}

export function SimpleSun({ x = 90, y = 62, r = 24 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r={r + 8} fill="#fef08a" opacity="0.45" className="c7s7-pulse" />
      <circle cx="0" cy="0" r={r} fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={Math.cos(rad) * (r + 5)}
            y1={Math.sin(rad) * (r + 5)}
            x2={Math.cos(rad) * (r + 12)}
            y2={Math.sin(rad) * (r + 12)}
            stroke="#d97706"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}
