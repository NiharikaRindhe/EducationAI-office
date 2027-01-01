// Reusable flat-vector weight & liquid props for Class 5 Maths · Chapter 8
// Export React components only (react-refresh/only-export-components).

import { AlertTriangle, Lightbulb, Sparkles } from 'lucide-react';

export function CoachTip({ tone = 'info', title, children, className = '' }) {
  const styles =
    tone === 'oops'
      ? {
          wrap: 'border-amber-300 bg-amber-50 text-amber-950',
          badge: 'bg-amber-200/80 text-amber-900',
          Icon: AlertTriangle,
          label: title || 'Oops, Look!',
        }
      : tone === 'aha'
      ? {
          wrap: 'border-emerald-300 bg-emerald-50 text-emerald-950',
          badge: 'bg-emerald-200/80 text-emerald-900',
          Icon: Sparkles,
          label: title || 'Aha!',
        }
      : {
          wrap: 'border-teal-200 bg-teal-50/70 text-teal-950',
          badge: 'bg-teal-100 text-teal-900',
          Icon: Lightbulb,
          label: title || 'Tip',
        };
  const { Icon } = styles;
  return (
    <div
      role="status"
      className={`flex flex-wrap items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-center text-xs font-medium leading-snug ${styles.wrap} ${className}`}
    >
      <span
        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${styles.badge}`}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        {styles.label}
      </span>
      <span>{children}</span>
    </div>
  );
}

export function JugIcon({ x = 0, y = 0, capacityMl = 1000, fillMl = 1000, w = 44, h = 56, liquid = '#38bdf8', label }) {
  const ratio = Math.max(0, Math.min(1, fillMl / Math.max(1, capacityMl)));
  const innerH = h - 14;
  const fillH = innerH * ratio;
  return (
    <g transform={`translate(${x}, ${y})`} aria-label={label}>
      {/* Handle */}
      <path d={`M ${w} 14 Q ${w + 11} 14 ${w + 11} ${h * 0.48} Q ${w + 11} ${h - 14} ${w} ${h - 14}`} fill="none" stroke="#475569" strokeWidth="3" />
      {/* Jug body */}
      <rect x="0" y="6" width={w} height={h - 6} rx="6" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
      {/* Liquid fill */}
      {fillH > 0 && (
        <rect x="2.5" y={h - 2 - fillH} width={w - 5} height={fillH} rx="3.5" fill={liquid} opacity="0.85" />
      )}
      {/* Graduated tick marks */}
      {[0.25, 0.5, 0.75].map((t) => (
        <line key={t} x1="3" y1={h - 2 - innerH * t} x2="11" y2={h - 2 - innerH * t} stroke="#475569" strokeWidth="1" opacity="0.65" />
      ))}
      {label && (
        <text x={w / 2} y={h + 13} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">
          {label}
        </text>
      )}
    </g>
  );
}

export function SackIcon({ x = 0, y = 0, w = 40, h = 44, fill = '#fef3c7', stroke = '#b45309', label }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d={`M ${w * 0.25} 8 L ${w * 0.15} 0 L ${w * 0.85} 0 L ${w * 0.75} 8 Z`} fill={stroke} opacity="0.8" />
      <rect x="2" y="8" width={w - 4} height={h - 8} rx="9" fill={fill} stroke={stroke} strokeWidth="1.8" />
      <line x1={w * 0.22} y1="9" x2={w * 0.78} y2="9" stroke={stroke} strokeWidth="2" />
      {label && (
        <text x={w / 2} y={h * 0.63} textAnchor="middle" fontSize="10" fontWeight="800" fill="#78350f">
          {label}
        </text>
      )}
    </g>
  );
}
