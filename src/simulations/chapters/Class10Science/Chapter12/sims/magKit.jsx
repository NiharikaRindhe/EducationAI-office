import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';

export function Stage({ title, children }) {
  return (
    <LabCanvas showBench={false}>
      <defs>
        <marker id="ch12-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M 0 0 L 6 3 L 0 6 Z" fill="#0f766e" />
        </marker>
      </defs>
      <g transform="translate(320, 18)">
        <rect x="-304" y="-12" width="608" height="24" rx="12" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="0" y="4" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
          {title}
        </text>
      </g>
      {children}
    </LabCanvas>
  );
}

export function BarMagnet({ x, y, w = 150, h = 36, north = 'left' }) {
  const northLeft = north === 'left';
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w / 2} height={h} rx="3" fill={northLeft ? '#fecaca' : '#e2e8f0'} stroke="#0f172a" />
      <rect x={0} y={-h / 2} width={w / 2} height={h} rx="3" fill={northLeft ? '#e2e8f0' : '#fecaca'} stroke="#0f172a" />
      <text x={northLeft ? -w / 4 : w / 4} y="4" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">N</text>
      <text x={northLeft ? w / 4 : -w / 4} y="4" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">S</text>
    </g>
  );
}

export function Compass({ x, y, deg = 0, r = 28 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle r={r} fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
      <text y={-r - 6} textAnchor="middle" className="fill-slate-500 text-[8px] font-bold">N</text>
      <g transform={`rotate(${deg})`}>
        <polygon points={`0,${-r + 6} 5,6 0,2 -5,6`} fill="#b91c1c" />
        <polygon points={`0,${r - 6} 5,-2 0,2 -5,-2`} fill="#94a3b8" />
      </g>
    </g>
  );
}

export function Wire({ x1, y1, x2, y2, live = false }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={live ? '#0f766e' : '#94a3b8'}
      strokeWidth="4"
      strokeLinecap="round"
      className={live ? 'ch01-flow-dash' : undefined}
    />
  );
}

export function RingSense({ cx, cy, r, anticlockwise = true }) {
  const sense = anticlockwise ? 1 : -1;
  const marks = [
    [0, -r, -sense, 0],
    [r, 0, 0, -sense],
    [0, r, sense, 0],
    [-r, 0, 0, sense],
  ];
  return (
    <g>
      {marks.map(([dx, dy, ux, uy]) => (
        <polygon
          key={`${dx}-${dy}`}
          points={`${cx + dx - uy * 6},${cy + dy + ux * 6} ${cx + dx + uy * 6},${cy + dy - ux * 6} ${cx + dx + ux * 12},${cy + dy + uy * 12}`}
          fill="#0f766e"
        />
      ))}
    </g>
  );
}

export function CurrentFace({ x, y, out = true }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle r="16" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
      {out ? (
        <circle r="4" fill="#0f766e" />
      ) : (
        <path d="M -7 -7 L 7 7 M 7 -7 L -7 7" stroke="#0f766e" strokeWidth="2.4" />
      )}
    </g>
  );
}

export function Horseshoe({ x, y, flipped = false }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M -48 10 L -48 70 Q -48 108 0 108 Q 48 108 48 70 L 48 10" fill="none" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
      <rect x="-64" y="-8" width="32" height="26" rx="3" fill={flipped ? '#e2e8f0' : '#fecaca'} stroke="#0f172a" />
      <rect x="32" y="-8" width="32" height="26" rx="3" fill={flipped ? '#fecaca' : '#e2e8f0'} stroke="#0f172a" />
      <text x="-48" y="10" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">{flipped ? 'S' : 'N'}</text>
      <text x="48" y="10" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">{flipped ? 'N' : 'S'}</text>
      <line x1={flipped ? 28 : -28} y1="28" x2={flipped ? -28 : 28} y2="28" stroke="#0f766e" strokeWidth="2" markerEnd="url(#ch12-arrow)" />
    </g>
  );
}
