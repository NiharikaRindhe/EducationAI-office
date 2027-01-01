// Compact feedback badge for Class 5 Maths · Chapter 15 (Data Through Pictures)
// Export React components only (react-refresh/only-export-components).

import { AlertTriangle, Lightbulb, Sparkles } from 'lucide-react';

export function CoachTip({ tone = 'info', title, children, className = '' }) {
  const styles =
    tone === 'oops'
      ? {
          wrap: 'border-amber-300 bg-amber-50 text-amber-950',
          badge: 'bg-amber-200/80 text-amber-900',
          Icon: AlertTriangle,
          label: title || 'Check',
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
