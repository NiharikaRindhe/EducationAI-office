import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';

export function Stage({ title, children }) {
  return (
    <LabCanvas showBench={false}>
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

export function LiveWire({ x1, y1, x2, y2, live = false, width = 3 }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={live ? '#0f766e' : '#94a3b8'}
      strokeWidth={width}
      strokeLinecap="round"
      className={live ? 'ch01-flow-dash' : undefined}
    />
  );
}

export function CellSymbol({ x, y, reversed = false, label = 'Cell' }) {
  const longY = reversed ? 16 : -16;
  const shortY = reversed ? -16 : 16;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <line x1="-16" y1={longY} x2="16" y2={longY} stroke="#0f172a" strokeWidth="3.4" />
      <line x1="-9" y1={shortY} x2="9" y2={shortY} stroke="#0f172a" strokeWidth="3.4" />
      <text x="22" y={longY + 4} className="fill-slate-800 text-[11px] font-bold">+</text>
      <text x="22" y={shortY + 4} className="fill-slate-800 text-[11px] font-bold">−</text>
      {label ? (
        <text x="-22" y="4" textAnchor="end" className="fill-slate-700 text-[10px] font-bold">
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function LampSymbol({ x, y, on = false, label = 'Lamp' }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r={on ? 18 : 16} fill={on ? '#fde68a' : '#f8fafc'} stroke="#0f172a" strokeWidth="2" className={on ? 'ch01-glow-pulse' : undefined} />
      <line x1="-10" y1="-10" x2="10" y2="10" stroke="#b45309" strokeWidth="1.6" />
      <line x1="-10" y1="10" x2="10" y2="-10" stroke="#b45309" strokeWidth="1.6" />
      <text x="0" y="32" textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">
        {label}
      </text>
    </g>
  );
}

export function SwitchSymbol({ x, y, closed = false }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="-16" cy="0" r="3.2" fill="#0f172a" />
      <circle cx="16" cy="0" r="3.2" fill="#0f172a" />
      <line x1="-16" y1="0" x2={closed ? 16 : 12} y2={closed ? 0 : -14} stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
      <text x="0" y="22" textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">
        {closed ? 'Closed' : 'Open'}
      </text>
    </g>
  );
}

export function ResistorSymbol({ x, y, label, vertical = false }) {
  const zig = 'M -28 0 L -20 -8 L -12 8 L -4 -8 L 4 8 L 12 -8 L 20 8 L 28 0';
  return (
    <g transform={`translate(${x}, ${y}) rotate(${vertical ? 90 : 0})`}>
      <path d={zig} fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
      <text x="0" y={vertical ? -18 : -16} textAnchor="middle" className="fill-slate-800 text-[10px] font-bold" transform={vertical ? 'rotate(-90)' : undefined}>
        {label}
      </text>
    </g>
  );
}

export function MeterSymbol({ x, y, kind = 'A', reading, warn = false }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r="22" fill={warn ? '#fff1f2' : '#ffffff'} stroke={warn ? '#e11d48' : '#0f766e'} strokeWidth="2" />
      <text x="0" y="-2" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
        {kind}
      </text>
      <text x="0" y="12" textAnchor="middle" className="fill-teal-800 font-mono text-[8px] font-bold">
        {reading}
      </text>
    </g>
  );
}

export function NoteCard({ x, y, w = 200, h = 72, lines }) {
  const left = Number(x);
  const top = Number(y);
  const width = Number(w);
  return (
    <g>
      <rect x={left} y={top} width={width} height={Number(h)} rx="10" fill="#f8fafc" stroke="#cbd5e1" />
      {lines.map((line, index) => (
        <text key={line} x={left + width / 2} y={top + 20 + index * 16} textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold">
          {line}
        </text>
      ))}
    </g>
  );
}

export function AxisPlot({ x, y, w, h, points, xLabel, yLabel }) {
  const pad = 22;
  const maxX = Math.max(...points.map((point) => point[0]), 0.01);
  const maxY = Math.max(...points.map((point) => point[1]), 0.01);
  const sx = (value) => x + pad + (value / maxX) * (w - pad - 8);
  const sy = (value) => y + h - pad - (value / maxY) * (h - pad - 8);
  const path = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${sx(point[0])} ${sy(point[1])}`).join(' ');
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill="#ffffff" stroke="#cbd5e1" />
      <line x1={x + pad} y1={y + h - pad} x2={x + w - 8} y2={y + h - pad} stroke="#64748b" strokeWidth="1.2" />
      <line x1={x + pad} y1={y + 8} x2={x + pad} y2={y + h - pad} stroke="#64748b" strokeWidth="1.2" />
      <path d={path} fill="none" stroke="#0f766e" strokeWidth="2.2" />
      {points.map((point) => (
        <circle key={`${point[0]}-${point[1]}`} cx={sx(point[0])} cy={sy(point[1])} r="3.2" fill="#0f766e" />
      ))}
      <text x={x + w / 2} y={y + h - 4} textAnchor="middle" className="fill-slate-600 text-[8px] font-bold">
        {xLabel}
      </text>
      <text x={x + 8} y={y + 12} className="fill-slate-600 text-[8px] font-bold">
        {yLabel}
      </text>
    </g>
  );
}
