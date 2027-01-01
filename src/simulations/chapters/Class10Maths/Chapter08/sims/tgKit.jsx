import { Caption, Stage } from '../../Chapter01/sims/mathKit';
import { deg2rad } from '../tgMath';

export { Caption, Stage };

const CHIP_TONES = {
  slate: { fill: '#f8fafc', stroke: '#334155' },
  teal: { fill: '#ccfbf1', stroke: '#0f766e' },
  amber: { fill: '#fef3c7', stroke: '#b45309' },
  rose: { fill: '#ffe4e6', stroke: '#e11d48' },
  sky: { fill: '#e0f2fe', stroke: '#0369a1' },
};

export function Chip({ x, y, w = 88, h = 26, label, tone = 'slate', hot = false, fade = 1 }) {
  const p = hot && tone === 'slate' ? CHIP_TONES.teal : (CHIP_TONES[tone] || CHIP_TONES.slate);
  return (
    <g transform={`translate(${x}, ${y})`} opacity={fade}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="7" fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
      <text y="4" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">{label}</text>
    </g>
  );
}

export function RightAngleMark({ vx, vy, ux, uy, wx, wy, size = 13, color = '#475569' }) {
  const uL = Math.hypot(ux - vx, uy - vy) || 1;
  const wL = Math.hypot(wx - vx, wy - vy) || 1;
  const ax = vx + ((ux - vx) / uL) * size;
  const ay = vy + ((uy - vy) / uL) * size;
  const bx = vx + ((wx - vx) / wL) * size;
  const by = vy + ((wy - vy) / wL) * size;
  const cx = ax + bx - vx;
  const cy = ay + by - vy;
  return (
    <path
      d={`M ${ax} ${ay} L ${cx} ${cy} L ${bx} ${by}`}
      fill="none"
      stroke={color}
      strokeWidth="1.6"
    />
  );
}

export function AngleArc({ cx, cy, startDeg, endDeg, r = 28, color = '#0f766e', label, labelDist }) {
  const s = deg2rad(startDeg);
  const e = deg2rad(endDeg);
  const x1 = cx + r * Math.cos(s);
  const y1 = cy - r * Math.sin(s);
  const x2 = cx + r * Math.cos(e);
  const y2 = cy - r * Math.sin(e);
  const diff = ((endDeg - startDeg) % 360 + 360) % 360;
  const large = diff > 180 ? 1 : 0;
  const sweep = diff > 0 ? 0 : 1;
  const mid = deg2rad(startDeg + diff / 2);
  const ld = labelDist ?? r + 15;
  return (
    <g>
      <path
        d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} ${sweep} ${x2} ${y2} Z`}
        fill={color}
        fillOpacity="0.14"
        stroke="none"
      />
      <path
        d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} ${sweep} ${x2} ${y2}`}
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      {label && (
        <text
          x={cx + ld * Math.cos(mid)}
          y={cy - ld * Math.sin(mid) + 4}
          textAnchor="middle"
          fill={color}
          className="text-[11px] font-bold"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function VertexDot({ x, y, label, dx = 0, dy = -12, color = '#0f172a', active = false }) {
  return (
    <g>
      <circle cx={x} cy={y} r={active ? 5 : 4} fill={active ? '#0f766e' : color} stroke="#ffffff" strokeWidth="1.5" />
      {label && (
        <text x={x + dx} y={y + dy} textAnchor="middle" fill={active ? '#0f766e' : color} className="text-[12px] font-bold">
          {label}
        </text>
      )}
    </g>
  );
}
