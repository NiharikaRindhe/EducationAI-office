// Shared SVG primitives for Class 7 Maths Part 2 — Chapter 7: Finding the Unknown
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter } from '../../../Class7Science/Chapter07/sims/HeatPrimitives';

export { LabCanvas, StatusPill, NoteFooter };

export function AlgBackdrop({ fill = '#f8fafc', stroke = '#cbd5e1' }) {
  return <rect x="20" y="20" width="600" height="312" rx="16" fill={fill} stroke={stroke} strokeWidth="1.5" />;
}

export function ScaleBeam({ leftLabel, rightLabel, tilt = 0 }) {
  return (
    <g transform="translate(320, 210)">
      <polygon points="0,-6 -24,62 24,62" fill="#475569" />
      <rect x="-70" y="62" width="140" height="10" rx="4" fill="#334155" />
      <g transform={`rotate(${tilt})`}>
        <line x1="-180" y1="0" x2="180" y2="0" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
        {/* Left Pan */}
        <line x1="-168" y1="0" x2="-168" y2="-36" stroke="#64748b" strokeWidth="2" />
        <rect x="-236" y="-88" width="136" height="52" rx="10" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.4" />
        <text x="-168" y="-56" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">{leftLabel}</text>
        {/* Right Pan */}
        <line x1="168" y1="0" x2="168" y2="-36" stroke="#64748b" strokeWidth="2" />
        <rect x="100" y="-88" width="136" height="52" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />
        <text x="168" y="-56" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">{rightLabel}</text>
      </g>
      <circle cx="0" cy="0" r="8" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />
    </g>
  );
}
