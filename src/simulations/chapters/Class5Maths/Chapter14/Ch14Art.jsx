// Compact feedback badge & compass rose for Class 5 Maths · Chapter 14 (Maps and Locations)
// Export React components only (react-refresh/only-export-components).

import { AlertTriangle, Lightbulb, Sparkles } from 'lucide-react';

export function CoachTip({ tone = 'info', title, children, className = '' }) {
  const styles =
    tone === 'oops'
      ? {
          wrap: 'border-amber-300 bg-amber-50 text-amber-950',
          badge: 'bg-amber-200/80 text-amber-900',
          Icon: AlertTriangle,
          label: title || 'Oops',
        }
      : tone === 'aha'
      ? {
          wrap: 'border-emerald-300 bg-emerald-50 text-emerald-950',
          badge: 'bg-emerald-200/80 text-emerald-900',
          Icon: Sparkles,
          label: title || 'Exact',
        }
      : {
          wrap: 'border-teal-200 bg-teal-50/70 text-teal-950',
          badge: 'bg-teal-100 text-teal-900',
          Icon: Lightbulb,
          label: title || 'Note',
        };
  const { Icon } = styles;
  return (
    <div
      role="status"
      className={`flex flex-wrap items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-center text-xs font-medium leading-tight ${styles.wrap} ${className}`}
    >
      <span
        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${styles.badge}`}
      >
        <Icon className="h-3 w-3" aria-hidden="true" />
        {styles.label}
      </span>
      <span>{children}</span>
    </div>
  );
}

export function CompassRose({ cx = 0, cy = 0, r = 24 }) {
  return (
    <g transform={`translate(${cx}, ${cy})`} aria-label="Compass rose">
      <circle cx="0" cy="0" r={r + 4} fill="#fffbeb" stroke="#92400e" strokeWidth="1.5" />
      <line x1="0" y1={-r + 6} x2="0" y2={r - 6} stroke="#334155" strokeWidth="1.8" />
      <line x1={-r + 6} y1="0" x2={r - 6} y2="0" stroke="#334155" strokeWidth="1.8" />
      <polygon points={`0,${-r + 5} -3.5,${-r + 12} 3.5,${-r + 12}`} fill="#dc2626" />
      <text x="0" y={-r + 2} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#b91c1c">N</text>
      <text x="0" y={r + 2} textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e293b">S</text>
      <text x={r - 1} y="3.2" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e293b">E</text>
      <text x={-r + 1} y="3.2" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e293b">W</text>
    </g>
  );
}
