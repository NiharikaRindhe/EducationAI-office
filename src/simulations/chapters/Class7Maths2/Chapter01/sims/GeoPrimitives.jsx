// Shared sleek geometry SVG primitives for Class 7 Maths Part 2 — Chapter 1: Geometric Twins
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter } from '../../../Class7Science/Chapter07/sims/HeatPrimitives';

export { LabCanvas, StatusPill, NoteFooter };

export function GeoGrid({ spacing = 24, opacity = 0.38 }) {
  const lines = [];
  for (let x = 24; x <= 616; x += spacing) {
    lines.push(<line key={`x${x}`} x1={x} y1={24} x2={x} y2={330} stroke="#cbd5e1" strokeWidth="0.7" opacity={opacity} />);
  }
  for (let y = 24; y <= 330; y += spacing) {
    lines.push(<line key={`y${y}`} x1={24} y1={y} x2={616} y2={y} stroke="#cbd5e1" strokeWidth="0.7" opacity={opacity} />);
  }
  return (
    <g>
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
      {lines}
    </g>
  );
}

export function VertexDot({ x, y, label, dx = 0, dy = -12, color = '#0f766e', r = 4.5 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} stroke="#ffffff" strokeWidth="1.6" />
      {label && (
        <text
          x={x + dx}
          y={y + dy}
          textAnchor="middle"
          fill="#0f172a"
          fontSize="12"
          fontWeight="800"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          {label}
        </text>
      )}
    </g>
  );
}

// Draw 1, 2, or 3 congruence tick marks perpendicular to segment AB
export function TickMarks({ a, b, count = 1, color = '#0f172a', len = 7, gap = 4.5 }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.hypot(dx, dy) || 1;
  const ux = dx / d;
  const uy = dy / d;
  const nx = -uy;
  const ny = ux;
  const offsets = count === 1 ? [0] : count === 2 ? [-gap / 2, gap / 2] : [-gap, 0, gap];
  return (
    <g>
      {offsets.map((off, i) => {
        const cx = mx + ux * off;
        const cy = my + uy * off;
        return (
          <line
            key={i}
            x1={cx - nx * len}
            y1={cy - ny * len}
            x2={cx + nx * len}
            y2={cy + ny * len}
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

export function ParallelArrow({ a, b, color = '#0284c7', count = 1 }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  const offsets = count === 1 ? [0] : [-4, 4];
  return (
    <g transform={`translate(${mx}, ${my}) rotate(${ang})`}>
      {offsets.map((ox, i) => (
        <polyline key={i} points={`${ox - 5},-5 ${ox + 3},0 ${ox - 5},5`} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </g>
  );
}

export function RightAngleBox({ vertex, p1, p2, size = 12, color = '#0f766e' }) {
  const d1 = Math.hypot(p1.x - vertex.x, p1.y - vertex.y) || 1;
  const d2 = Math.hypot(p2.x - vertex.x, p2.y - vertex.y) || 1;
  const u1 = { x: ((p1.x - vertex.x) / d1) * size, y: ((p1.y - vertex.y) / d1) * size };
  const u2 = { x: ((p2.x - vertex.x) / d2) * size, y: ((p2.y - vertex.y) / d2) * size };
  const path = `M ${vertex.x + u1.x} ${vertex.y + u1.y} L ${vertex.x + u1.x + u2.x} ${vertex.y + u1.y + u2.y} L ${vertex.x + u2.x} ${vertex.y + u2.y}`;
  return <path d={path} fill="none" stroke={color} strokeWidth="2" />;
}

export function AngleArc({ vertex, p1, p2, r = 24, color = '#e11d48', label, labelDist = 14 }) {
  const a1 = Math.atan2(p1.y - vertex.y, p1.x - vertex.x);
  const a2 = Math.atan2(p2.y - vertex.y, p2.x - vertex.x);
  let diff = a2 - a1;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  const start = diff >= 0 ? a1 : a2;
  const end = diff >= 0 ? a2 : a1;
  const sweep = Math.abs(diff);
  const x1 = vertex.x + Math.cos(start) * r;
  const y1 = vertex.y + Math.sin(start) * r;
  const x2 = vertex.x + Math.cos(end) * r;
  const y2 = vertex.y + Math.sin(end) * r;
  const mid = start + sweep / 2;
  return (
    <g>
      <path d={`M ${vertex.x} ${vertex.y} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`} fill={color} opacity="0.16" />
      <path d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`} fill="none" stroke={color} strokeWidth="2.2" />
      {label && (
        <text
          x={vertex.x + Math.cos(mid) * (r + labelDist)}
          y={vertex.y + Math.sin(mid) * (r + labelDist) + 4}
          textAnchor="middle"
          fill={color}
          fontSize="10.5"
          fontWeight="800"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function SegmentLengthLabel({ a, b, text, offset = 13, color = '#334155' }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const nx = -(b.y - a.y) / d;
  const ny = (b.x - a.x) / d;
  return (
    <text
      x={mx + nx * offset}
      y={my + ny * offset + 4}
      textAnchor="middle"
      fill={color}
      fontSize="10.5"
      fontWeight="800"
      fontFamily="ui-sans-serif, system-ui, sans-serif"
    >
      {text}
    </text>
  );
}
