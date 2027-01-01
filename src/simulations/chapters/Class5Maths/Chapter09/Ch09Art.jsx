// Reusable flat-vector coconut, bus & balance props for Class 5 Maths · Chapter 9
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
      className={`flex flex-wrap items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-center text-xs font-medium leading-tight ${styles.wrap} ${className}`}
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

export function CoconutDot({ cx = 0, cy = 0, r = 11, fill = '#92400e', highlight = false }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={highlight ? '#0d9488' : '#451a03'} strokeWidth={highlight ? 2.4 : 1.3} />
      <circle cx={cx - r * 0.28} cy={cy - r * 0.25} r={r * 0.16} fill="#fef3c7" opacity="0.65" />
      <circle cx={cx - r * 0.22} cy={cy + r * 0.2} r={r * 0.11} fill="#451a03" opacity="0.65" />
      <circle cx={cx + r * 0.15} cy={cy + r * 0.25} r={r * 0.11} fill="#451a03" opacity="0.65" />
    </g>
  );
}
