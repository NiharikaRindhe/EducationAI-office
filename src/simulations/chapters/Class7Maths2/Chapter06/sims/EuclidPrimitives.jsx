// Shared SVG primitives for Class 7 Maths Part 2 — Chapter 6: Constructions and Tilings
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter } from '../../../Class7Science/Chapter07/sims/HeatPrimitives';

export { LabCanvas, StatusPill, NoteFooter };

export function DraftBackdrop({ fill = '#f8fafc', stroke = '#cbd5e1' }) {
  return (
    <g>
      <rect x="20" y="20" width="600" height="312" rx="16" fill={fill} stroke={stroke} strokeWidth="1.5" />
    </g>
  );
}

export function RightAngleMark({ x, y, size = 12, color = '#e11d48', qx = 1, qy = -1 }) {
  return (
    <path
      d={`M ${x + qx * size} ${y} L ${x + qx * size} ${y + qy * size} L ${x} ${y + qy * size}`}
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
  );
}

export function PointDot({ x, y, label, dx = 0, dy = -10, color = '#0f172a', r = 4.5 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} stroke="#ffffff" strokeWidth="1.5" />
      {label && (
        <text x={x + dx} y={y + dy} textAnchor="middle" fill={color} fontSize="12" fontWeight="900">
          {label}
        </text>
      )}
    </g>
  );
}
