import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';

export function Stage({ title, children }) {
  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 18)">
        <rect x="-304" y="-12" width="608" height="24" rx="12" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="0" y="4" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">{title}</text>
      </g>
      {children}
    </LabCanvas>
  );
}

export function Caption({ x, y, children, tone = 'slate' }) {
  const color = tone === 'teal' ? 'fill-teal-800' : tone === 'amber' ? 'fill-amber-800' : 'fill-slate-600';
  return <text x={x} y={y} textAnchor="middle" className={`text-[11px] font-bold ${color}`}>{children}</text>;
}

export function PrimeTile({ x, y, label, on = true }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle r="16" fill={on ? '#ccfbf1' : '#f8fafc'} stroke={on ? '#0f766e' : '#94a3b8'} strokeWidth="2" />
      <text y="4" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">{label}</text>
    </g>
  );
}
