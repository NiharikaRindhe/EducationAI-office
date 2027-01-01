// Shared SVG primitives for Class 7 Maths Part 1 — Chapter 7: A Tale of Three Intersecting Lines
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter } from '../../../Class7Science/Chapter07/sims/HeatPrimitives';
import { RightAngleSquare } from '../../Chapter05/sims/GeomPrimitives';

export { LabCanvas, StatusPill, NoteFooter, RightAngleSquare };

export function TriBackdrop({ fill = '#f8fafc', stroke = '#cbd5e1' }) {
  return <rect x="20" y="20" width="600" height="312" rx="16" fill={fill} stroke={stroke} strokeWidth="1.5" />;
}
