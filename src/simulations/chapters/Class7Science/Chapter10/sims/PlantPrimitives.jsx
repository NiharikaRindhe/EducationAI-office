// Shared SVG helpers for Class 7 Science Chapter 10: Life Processes in Plants.
import { LabCanvas, TestTube, Beaker } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter, SimpleSun } from '../../Chapter07/sims/HeatPrimitives';
import { DigitalBox } from '../../Chapter08/sims/MotionPrimitives';
import { TokenBadge } from '../../Chapter09/sims/BioPrimitives';
import '../ch10Animations.css';

export { LabCanvas, TestTube, Beaker, StatusPill, NoteFooter, SimpleSun, DigitalBox, TokenBadge };

export function PottedPlant({ x = 320, y = 266, height = 96, leafColor = '#16a34a', wilt = false, label, sublabel, potColor = '#b45309' }) {
  const leafDrop = wilt ? 16 : 0;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Pot */}
      <polygon points="-32,0 32,0 24,42 -24,42" fill={potColor} stroke="#78350f" strokeWidth="2" />
      <rect x="-36" y="-8" width="72" height="10" rx="3" fill={potColor} stroke="#78350f" strokeWidth="1.5" />
      {/* Stem */}
      <path
        d={wilt ? `M 0 -8 Q 16 ${-height * 0.5} 12 ${-height + 16}` : `M 0 -8 L 0 ${-height}`}
        fill="none"
        stroke={leafColor}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <ellipse cx={-22} cy={-height * 0.58 + leafDrop} rx="22" ry="11" fill={leafColor} transform={`rotate(${wilt ? 28 : -24} -22 ${-height * 0.58 + leafDrop})`} />
      <ellipse cx={22} cy={-height * 0.52 + leafDrop} rx="22" ry="11" fill={leafColor} transform={`rotate(${wilt ? 34 : 24} 22 ${-height * 0.52 + leafDrop})`} />
      {height > 68 && (
        <>
          <ellipse cx={-20} cy={-height * 0.85 + leafDrop} rx="20" ry="10" fill={leafColor} transform={`rotate(${wilt ? 32 : -30} -20 ${-height * 0.85 + leafDrop})`} />
          <ellipse cx={20} cy={-height * 0.82 + leafDrop} rx="20" ry="10" fill={leafColor} transform={`rotate(${wilt ? 36 : 30} 20 ${-height * 0.82 + leafDrop})`} />
        </>
      )}
      {label && <text x="0" y="62" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">{label}</text>}
      {sublabel && <text x="0" y="76" textAnchor="middle" fill="#475569" fontSize="10">{sublabel}</text>}
    </g>
  );
}
