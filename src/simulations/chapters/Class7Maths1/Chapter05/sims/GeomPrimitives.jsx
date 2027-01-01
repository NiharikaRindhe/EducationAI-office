// Shared SVG primitives for Class 7 Maths Part 1 — Chapter 5: Parallel and Intersecting Lines
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter } from '../../../Class7Science/Chapter07/sims/HeatPrimitives';
import { describeArcPath, describeSectorPath, polarPt } from '../geomEngine';

export { LabCanvas, StatusPill, NoteFooter };

export function GeomBackdrop({ fill = '#f8fafc', stroke = '#cbd5e1' }) {
  return <rect x="20" y="20" width="600" height="312" rx="16" fill={fill} stroke={stroke} strokeWidth="1.5" />;
}

export function AngleSector({ cx, cy, r = 44, startDeg, endDeg, fill, stroke, label, labelR, textColor = '#0f172a', fontSize = 12, opacity = 0.72 }) {
  const mid = startDeg + (((endDeg - startDeg) % 360) + 360) % 360 / 2;
  const lp = polarPt(cx, cy, labelR ?? r * 0.66, mid);
  return (
    <g>
      <path d={describeSectorPath(cx, cy, r, startDeg, endDeg)} fill={fill} opacity={opacity} />
      <path d={describeArcPath(cx, cy, r, startDeg, endDeg)} fill="none" stroke={stroke} strokeWidth="2.2" />
      {label != null && (
        <text x={lp.x} y={lp.y + 4} textAnchor="middle" fontSize={fontSize} fontWeight="800" fill={textColor}>
          {label}
        </text>
      )}
    </g>
  );
}

export function RightAngleSquare({ x, y, size = 14, dx = 1, dy = -1, stroke = '#0f766e', fill = '#ccfbf1' }) {
  const sx = x + dx * size;
  const sy = y + dy * size;
  return (
    <path
      d={`M ${sx} ${y} L ${sx} ${sy} L ${x} ${sy} L ${x} ${y} Z`}
      fill={fill}
      fillOpacity="0.65"
      stroke={stroke}
      strokeWidth="2"
    />
  );
}

export function ParallelMark({ x, y, angleDeg = 0, count = 1, color = '#0f766e', size = 7 }) {
  const offsets = count === 2 ? [-4.5, 4.5] : [0];
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angleDeg})`}>
      {offsets.map((ox) => (
        <path
          key={ox}
          d={`M ${ox - size} ${-size * 0.75} L ${ox + size * 0.35} 0 L ${ox - size} ${size * 0.75}`}
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </g>
  );
}
