import { Caption, Stage } from '../../Chapter01/sims/mathKit';

export { Caption, Stage };

const CHIP_TONES = {
  slate: { fill: '#f8fafc', stroke: '#334155' },
  teal: { fill: '#ccfbf1', stroke: '#0f766e' },
  amber: { fill: '#fef3c7', stroke: '#b45309' },
  rose: { fill: '#ffe4e6', stroke: '#e11d48' },
  indigo: { fill: '#e0e7ff', stroke: '#4338ca' },
};

export function Chip({ x, y, w = 88, h = 30, label, hot = false, tone = 'slate', fade = 1 }) {
  const palette = hot && tone === 'slate' ? CHIP_TONES.teal : (CHIP_TONES[tone] || CHIP_TONES.slate);
  return (
    <g transform={`translate(${x}, ${y})`} opacity={fade}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="8" fill={palette.fill} stroke={palette.stroke} strokeWidth="2" />
      <text y="4" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">{label}</text>
    </g>
  );
}

export function AngleArc({ vertex, p1, p2, r = 18, color = '#0f766e', ticks = 1, label = '' }) {
  if (!vertex || !p1 || !p2) return null;
  const v1x = p1.x - vertex.x;
  const v1y = p1.y - vertex.y;
  const v2x = p2.x - vertex.x;
  const v2y = p2.y - vertex.y;
  const len1 = Math.hypot(v1x, v1y);
  const len2 = Math.hypot(v2x, v2y);
  if (len1 < 1e-6 || len2 < 1e-6) return null;

  const a1 = Math.atan2(v1y, v1x);
  const a2 = Math.atan2(v2y, v2x);
  let diff = a2 - a1;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  while (diff < -Math.PI) diff += 2 * Math.PI;
  if (Math.abs(diff) < 1e-4) return null;

  const sweep = diff >= 0 ? 1 : 0;
  const endAngle = a1 + diff;
  const midAngle = a1 + diff / 2;
  const arcCount = Math.max(1, Math.min(3, Math.round(ticks || 1)));

  const sectorStartX = vertex.x + r * Math.cos(a1);
  const sectorStartY = vertex.y + r * Math.sin(a1);
  const sectorEndX = vertex.x + r * Math.cos(endAngle);
  const sectorEndY = vertex.y + r * Math.sin(endAngle);
  const sectorD = `M ${vertex.x} ${vertex.y} L ${sectorStartX} ${sectorStartY} A ${r} ${r} 0 0 ${sweep} ${sectorEndX} ${sectorEndY} Z`;

  return (
    <g>
      <path d={sectorD} fill={color} opacity="0.12" />
      {Array.from({ length: arcCount }, (_, idx) => {
        const radius = Math.max(6, r - idx * 3.5);
        const sx = vertex.x + radius * Math.cos(a1);
        const sy = vertex.y + radius * Math.sin(a1);
        const ex = vertex.x + radius * Math.cos(endAngle);
        const ey = vertex.y + radius * Math.sin(endAngle);
        const arcD = `M ${sx} ${sy} A ${radius} ${radius} 0 0 ${sweep} ${ex} ${ey}`;
        return (
          <path
            key={`arc-${idx}`}
            d={arcD}
            fill="none"
            stroke={color}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        );
      })}
      {label && (
        <text
          x={vertex.x + (r + 13) * Math.cos(midAngle)}
          y={vertex.y + (r + 13) * Math.sin(midAngle)}
          textAnchor="middle"
          dominantBaseline="central"
          fill={color}
          className="text-[10px] font-bold"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function ParallelTick({ p1, p2, count = 1, color = '#0f766e' }) {
  if (!p1 || !p2) return null;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return null;

  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const n = Math.max(1, Math.min(3, Math.round(count || 1)));

  return (
    <g>
      {Array.from({ length: n }, (_, idx) => {
        const shift = (idx - (n - 1) / 2) * 5.5;
        const cx = mx + shift * tx;
        const cy = my + shift * ty;
        const tipX = cx + 3.5 * tx;
        const tipY = cy + 3.5 * ty;
        const w1X = cx - 3.5 * tx + 4 * nx;
        const w1Y = cy - 3.5 * ty + 4 * ny;
        const w2X = cx - 3.5 * tx - 4 * nx;
        const w2Y = cy - 3.5 * ty - 4 * ny;
        return (
          <path
            key={`ptick-${idx}`}
            d={`M ${w1X} ${w1Y} L ${tipX} ${tipY} L ${w2X} ${w2Y}`}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
    </g>
  );
}

export function RightAngleMark({ vertex, p1, p2, size = 10, color = '#0f172a' }) {
  if (!vertex || !p1 || !p2) return null;
  const v1x = p1.x - vertex.x;
  const v1y = p1.y - vertex.y;
  const v2x = p2.x - vertex.x;
  const v2y = p2.y - vertex.y;
  const len1 = Math.hypot(v1x, v1y);
  const len2 = Math.hypot(v2x, v2y);
  if (len1 < 1e-6 || len2 < 1e-6) return null;

  const u1x = v1x / len1;
  const u1y = v1y / len1;
  const u2x = v2x / len2;
  const u2y = v2y / len2;

  const ax = vertex.x + size * u1x;
  const ay = vertex.y + size * u1y;
  const bx = vertex.x + size * (u1x + u2x);
  const by = vertex.y + size * (u1y + u2y);
  const cx = vertex.x + size * u2x;
  const cy = vertex.y + size * u2y;

  return (
    <path
      d={`M ${ax} ${ay} L ${bx} ${by} L ${cx} ${cy}`}
      fill="none"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="miter"
    />
  );
}

function outwardLabelPos(pt, centroid, offset = 14) {
  const dx = pt.x - centroid.x;
  const dy = pt.y - centroid.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return { x: pt.x, y: pt.y - offset };
  return {
    x: pt.x + (dx / len) * offset,
    y: pt.y + (dy / len) * offset,
  };
}

function outwardEdgeLabelPos(p1, p2, centroid, offset = 13) {
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return { x: mx, y: my };
  let nx = -dy / len;
  let ny = dx / len;
  if ((mx - centroid.x) * nx + (my - centroid.y) * ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  return { x: mx + nx * offset, y: my + ny * offset };
}

function resolveSideLabels(sideLabels) {
  if (!sideLabels) return [null, null, null];
  if (Array.isArray(sideLabels)) {
    return [sideLabels[0] ?? null, sideLabels[1] ?? null, sideLabels[2] ?? null];
  }
  return [
    sideLabels.AB ?? sideLabels.c ?? null,
    sideLabels.BC ?? sideLabels.a ?? null,
    sideLabels.CA ?? sideLabels.b ?? null,
  ];
}

function resolveAngleArcs(angleArcs, labels) {
  if (!angleArcs) return [null, null, null];
  if (angleArcs === true) {
    return [
      { ticks: 1, color: '#0f766e' },
      { ticks: 2, color: '#b45309' },
      { ticks: 3, color: '#4338ca' },
    ];
  }
  if (Array.isArray(angleArcs)) {
    return [angleArcs[0] ?? null, angleArcs[1] ?? null, angleArcs[2] ?? null];
  }
  const [lA = 'A', lB = 'B', lC = 'C'] = labels || [];
  return [
    angleArcs.A ?? angleArcs[lA] ?? null,
    angleArcs.B ?? angleArcs[lB] ?? null,
    angleArcs.C ?? angleArcs[lC] ?? null,
  ];
}

export function TriangleFigure({
  A,
  B,
  C,
  labels = ['A', 'B', 'C'],
  fill = '#f8fafc',
  stroke = '#0f766e',
  strokeWidth = 2.5,
  sideLabels,
  angleArcs,
  opacity = 1,
}) {
  if (!A || !B || !C) return null;
  const centroid = {
    x: (A.x + B.x + C.x) / 3,
    y: (A.y + B.y + C.y) / 3,
  };

  const pts = [A, B, C];
  const edges = [
    [A, B],
    [B, C],
    [C, A],
  ];
  const resolvedSides = resolveSideLabels(sideLabels);
  const resolvedArcs = resolveAngleArcs(angleArcs, labels);

  return (
    <g opacity={opacity}>
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill={fill}
        fillOpacity="0.65"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />

      {resolvedArcs.map((arc, idx) => {
        if (!arc) return null;
        const cfg = typeof arc === 'object' ? arc : { ticks: idx + 1 };
        const vertex = pts[idx];
        const p1 = pts[(idx + 1) % 3];
        const p2 = pts[(idx + 2) % 3];
        return (
          <AngleArc
            key={`tri-arc-${idx}`}
            vertex={vertex}
            p1={p1}
            p2={p2}
            r={cfg.r ?? 18}
            color={cfg.color ?? stroke}
            ticks={cfg.ticks ?? idx + 1}
            label={cfg.label ?? ''}
          />
        );
      })}

      {resolvedSides.map((text, idx) => {
        if (text === null || text === undefined || text === '') return null;
        const pos = outwardEdgeLabelPos(edges[idx][0], edges[idx][1], centroid, 13);
        return (
          <text
            key={`side-lbl-${idx}`}
            x={pos.x}
            y={pos.y}
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-slate-700 text-[10px] font-bold"
          >
            {text}
          </text>
        );
      })}

      {pts.map((pt, idx) => {
        const lbl = labels?.[idx];
        const pos = outwardLabelPos(pt, centroid, 14);
        return (
          <g key={`vtx-${idx}`}>
            <circle cx={pt.x} cy={pt.y} r="3.4" fill={stroke} stroke="#ffffff" strokeWidth="1.2" />
            {lbl && (
              <text
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-slate-900 text-[11px] font-extrabold"
              >
                {lbl}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}
