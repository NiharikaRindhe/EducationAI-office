// Reusable flat-vector dairy, coin & community props for Class 5 Maths · Chapter 6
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

export function MilkPouchIcon({ x = 0, y = 0, w = 18, h = 22, fill = '#e0f2fe', stroke = '#0284c7' }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width={w} height={h} rx="3" fill={fill} stroke={stroke} strokeWidth="1.2" />
      <path d={`M 2 4 Q ${w / 2} 1 ${w - 2} 4`} fill="none" stroke={stroke} strokeWidth="0.9" opacity="0.55" />
      <circle cx={w / 2} cy={h * 0.54} r={Math.min(w, h) * 0.22} fill="#38bdf8" opacity="0.45" />
    </g>
  );
}

export function CoinChestIcon({ x = 0, y = 0, color = '#d97706', lid = '#f59e0b', label }) {
  return (
    <g transform={`translate(${x}, ${y})`} aria-label={label}>
      <rect x="-24" y="-22" width="48" height="22" rx="4" fill={color} stroke="#78350f" strokeWidth="1.5" />
      <path d="M -26 -22 Q 0 -36 26 -22 Z" fill={lid} stroke="#78350f" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="-5" y="-25" width="10" height="8" rx="2" fill="#fef08a" stroke="#92400e" strokeWidth="1.2" />
      <circle cx="0" cy="-21" r="1.4" fill="#78350f" />
    </g>
  );
}

export function CowSilhouette({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Legs */}
      <rect x="-13" y="-12" width="4" height="12" rx="1.5" fill="#475569" />
      <rect x="-6" y="-12" width="4" height="12" rx="1.5" fill="#475569" />
      <rect x="6" y="-12" width="4" height="12" rx="1.5" fill="#475569" />
      <rect x="13" y="-12" width="4" height="12" rx="1.5" fill="#475569" />
      {/* Body */}
      <ellipse cx="2" cy="-20" rx="18" ry="11" fill="#ffffff" stroke="#334155" strokeWidth="1.4" />
      <circle cx="-4" cy="-23" r="4.5" fill="#92400e" opacity="0.7" />
      <circle cx="10" cy="-18" r="3.8" fill="#92400e" opacity="0.7" />
      {/* Head */}
      <ellipse cx="-16" cy="-27" rx="8" ry="6.5" fill="#ffffff" stroke="#334155" strokeWidth="1.4" />
      <ellipse cx="-21" cy="-25" rx="3.5" ry="2.6" fill="#fda4af" />
      <path d="M -18 -33 Q -22 -38 -15 -35" fill="none" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="-17" cy="-28.5" r="1.2" fill="#0f172a" />
      {/* Tail */}
      <path d="M 20 -22 Q 25 -18 24 -11" fill="none" stroke="#334155" strokeWidth="1.3" strokeLinecap="round" />
    </g>
  );
}
