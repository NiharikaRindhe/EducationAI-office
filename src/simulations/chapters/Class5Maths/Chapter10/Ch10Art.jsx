// Reusable flat-vector badges & symmetry icons for Class 5 Maths · Chapter 10
// Export React components only (react-refresh/only-export-components).

import { AlertTriangle, Check, Lightbulb, Sparkles, Star } from 'lucide-react';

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

export function FoldBadge({ yes, label = 'Fold' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
        yes
          ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
          : 'border-slate-200 bg-slate-50 text-slate-500'
      }`}
    >
      <Check className={`h-3 w-3 ${yes ? 'text-emerald-600' : 'text-slate-300'}`} />
      {label}: {yes ? 'YES' : 'NO'}
    </span>
  );
}

export function SpinBadge({ yes, label = 'Spin' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
        yes
          ? 'border-amber-400 bg-amber-50 text-amber-900'
          : 'border-slate-200 bg-slate-50 text-slate-500'
      }`}
    >
      <Star className={`h-3 w-3 ${yes ? 'fill-amber-400 text-amber-600' : 'text-slate-300'}`} />
      {label}: {yes ? 'YES' : 'NO'}
    </span>
  );
}
