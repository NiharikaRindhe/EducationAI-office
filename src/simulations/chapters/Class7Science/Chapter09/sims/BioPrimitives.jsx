// Shared SVG helpers for Class 7 Science Chapter 9: Life Processes in Animals.
import { LabCanvas, TestTube, Beaker } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter } from '../../Chapter07/sims/HeatPrimitives';
import { DigitalBox } from '../../Chapter08/sims/MotionPrimitives';
import '../ch09Animations.css';

export { LabCanvas, TestTube, Beaker, StatusPill, NoteFooter, DigitalBox };

export function TokenBadge({ x, y, text, fill = '#0f766e', r = 13 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r={r} fill={fill} stroke="#ffffff" strokeWidth="1.5" />
      <text x="0" y="3.8" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">
        {text}
      </text>
    </g>
  );
}
