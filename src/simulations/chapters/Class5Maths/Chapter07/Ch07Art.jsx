// Reusable flat-vector badges & shape icons for Class 5 Maths · Chapter 7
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

export function ShapeGlyph({ type, size = 36, active = false }) {
  const stroke = active ? '#0f766e' : '#334155';
  const fillMap = {
    circle: '#bae6fd',
    square: '#fde68a',
    rectangle: '#fed7aa',
    triangle: '#bbf7d0',
    hexagon: '#ddd6fe',
    rhombus: '#fecdd3',
    parallelogram: '#a7f3d0',
  };
  const fill = fillMap[type] || '#e2e8f0';
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-label={type}>
      {type === 'circle' && <circle cx="24" cy="24" r="16" fill={fill} stroke={stroke} strokeWidth="2.4" />}
      {type === 'square' && <rect x="10" y="10" width="28" height="28" rx="2" fill={fill} stroke={stroke} strokeWidth="2.4" />}
      {type === 'rectangle' && <rect x="5" y="14" width="38" height="20" rx="2" fill={fill} stroke={stroke} strokeWidth="2.4" />}
      {type === 'triangle' && <polygon points="24,8 41,38 7,38" fill={fill} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />}
      {type === 'hexagon' && <polygon points="24,6 40,15 40,33 24,42 8,33 8,15" fill={fill} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />}
      {type === 'rhombus' && <polygon points="24,6 40,24 24,42 8,24" fill={fill} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />}
      {type === 'parallelogram' && <polygon points="14,13 43,13 34,35 5,35" fill={fill} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />}
    </svg>
  );
}
