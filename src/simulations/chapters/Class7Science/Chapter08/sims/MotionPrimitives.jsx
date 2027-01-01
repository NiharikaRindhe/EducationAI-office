// Shared SVG helpers for Class 7 Science Chapter 8: Measurement of Time and Motion.
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { CandleGlyph } from '../../Chapter05/sims/ChangePrimitives';
import { StatusPill, NoteFooter, SimpleSun } from '../../Chapter07/sims/HeatPrimitives';
import '../ch08Animations.css';

export { LabCanvas, CandleGlyph, StatusPill, NoteFooter, SimpleSun };

export function DigitalBox({ x, y, w = 136, h = 44, label, value, accent = '#0f766e' }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="10" fill="#0f172a" stroke={accent} strokeWidth="2" />
      {label && (
        <text x="0" y={-h / 2 + 13} textAnchor="middle" fill="#94a3b8" fontSize="9.2" fontWeight="700">
          {label}
        </text>
      )}
      <text x="0" y={label ? 12 : 5} textAnchor="middle" fill="#f8fafc" fontSize="14.5" fontWeight="700" fontFamily="ui-monospace, monospace">
        {value}
      </text>
    </g>
  );
}

export function ClockDial({ cx = 320, cy = 166, r = 74, secAngle = 0, minAngle = 0, hrAngle = 300, showSecond = true }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r={r + 5} fill="#334155" />
      <circle cx="0" cy="0" r={r} fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180;
        const n = i === 0 ? 12 : i;
        return (
          <g key={i}>
            <line
              x1={Math.cos(a) * (r - 12)}
              y1={Math.sin(a) * (r - 12)}
              x2={Math.cos(a) * (r - 4)}
              y2={Math.sin(a) * (r - 4)}
              stroke="#1e293b"
              strokeWidth={i % 3 === 0 ? 3 : 1.6}
              strokeLinecap="round"
            />
            <text
              x={Math.cos(a) * (r - 22)}
              y={Math.sin(a) * (r - 22) + 3.5}
              textAnchor="middle"
              fill="#1e293b"
              fontSize={Math.max(9, r * 0.13)}
              fontWeight="700"
            >
              {n}
            </text>
          </g>
        );
      })}
      {/* Hour hand */}
      <line
        x1="0"
        y1="0"
        x2={Math.cos(((hrAngle - 90) * Math.PI) / 180) * (r * 0.48)}
        y2={Math.sin(((hrAngle - 90) * Math.PI) / 180) * (r * 0.48)}
        stroke="#0f172a"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Minute hand */}
      <line
        x1="0"
        y1="0"
        x2={Math.cos(((minAngle - 90) * Math.PI) / 180) * (r * 0.72)}
        y2={Math.sin(((minAngle - 90) * Math.PI) / 180) * (r * 0.72)}
        stroke="#334155"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Second hand */}
      {showSecond && (
        <line
          x1="0"
          y1="0"
          x2={Math.cos(((secAngle - 90) * Math.PI) / 180) * (r * 0.8)}
          y2={Math.sin(((secAngle - 90) * Math.PI) / 180) * (r * 0.8)}
          stroke="#e11d48"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
      <circle cx="0" cy="0" r="4.5" fill="#0f172a" />
    </g>
  );
}

export function VehicleGlyph({ x, y, color = '#0f766e', kind = 'bus' }) {
  if (kind === 'bike') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <circle cx="-14" cy="0" r="8" fill="none" stroke="#1e293b" strokeWidth="2.5" />
        <circle cx="14" cy="0" r="8" fill="none" stroke="#1e293b" strokeWidth="2.5" />
        <path d="M -14 0 L -2 -14 L 10 -14 L 14 0 L -2 0 Z" fill="none" stroke={color} strokeWidth="2.5" />
        <circle cx="4" cy="-24" r="5" fill="#fed7aa" stroke="#9a3412" strokeWidth="1" />
      </g>
    );
  }
  if (kind === 'car') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <path d="M -24 0 L -20 -10 L -8 -18 L 12 -18 L 22 -10 L 26 0 Z" fill={color} stroke="#1e293b" strokeWidth="1.5" />
        <rect x="-10" y="-16" width="10" height="7" rx="1.5" fill="#e0f2fe" />
        <rect x="2" y="-16" width="10" height="7" rx="1.5" fill="#e0f2fe" />
        <circle cx="-14" cy="0" r="6" fill="#1e293b" />
        <circle cx="14" cy="0" r="6" fill="#1e293b" />
      </g>
    );
  }
  if (kind === 'train') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <rect x="-30" y="-20" width="22" height="18" rx="3" fill={color} stroke="#1e293b" strokeWidth="1.5" />
        <rect x="-6" y="-16" width="18" height="14" rx="2" fill={color} stroke="#1e293b" strokeWidth="1.5" />
        <rect x="14" y="-16" width="18" height="14" rx="2" fill={color} stroke="#1e293b" strokeWidth="1.5" />
        <rect x="-26" y="-16" width="8" height="6" rx="1" fill="#e0f2fe" />
        <circle cx="-20" cy="0" r="5" fill="#1e293b" />
        <circle cx="2" cy="0" r="5" fill="#1e293b" />
        <circle cx="22" cy="0" r="5" fill="#1e293b" />
      </g>
    );
  }
  if (kind === 'runner') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <circle cx="0" cy="-26" r="6" fill="#fed7aa" stroke="#9a3412" strokeWidth="1" />
        <line x1="0" y1="-20" x2="-4" y2="-6" stroke={color} strokeWidth="5" strokeLinecap="round" />
        <line x1="-4" y1="-6" x2="8" y2="6" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="-4" y1="-6" x2="-12" y2="6" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="-2" y1="-16" x2="10" y2="-10" stroke={color} strokeWidth="3" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-26" y="-22" width="52" height="20" rx="5" fill={color} stroke="#1e293b" strokeWidth="1.5" />
      <rect x="-18" y="-18" width="14" height="8" rx="2" fill="#e0f2fe" />
      <rect x="2" y="-18" width="14" height="8" rx="2" fill="#e0f2fe" />
      <circle cx="-14" cy="0" r="6" fill="#1e293b" />
      <circle cx="14" cy="0" r="6" fill="#1e293b" />
    </g>
  );
}
