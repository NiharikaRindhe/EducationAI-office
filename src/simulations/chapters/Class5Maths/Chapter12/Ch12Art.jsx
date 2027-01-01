// Reusable clock & feedback components for Class 5 Maths · Chapter 12 (Racing Seconds)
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

function polar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arcSector(cx, cy, r, startDeg, sweepDeg) {
  if (sweepDeg <= 0) return '';
  if (sweepDeg >= 360) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`;
  }
  const [x1, y1] = polar(cx, cy, r, startDeg);
  const [x2, y2] = polar(cx, cy, r, startDeg + sweepDeg);
  const large = sweepDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
}

export function AnalogueClock({
  hours = 12,
  minutes = 0,
  seconds = 0,
  showSeconds = false,
  showSecLabels = false,
  size = 156,
  arcStartDeg = null,
  arcSweepDeg = 0,
  arcColor = '#14b8a6',
  label,
}) {
  const cx = 80;
  const cy = 80;
  const r = 64;
  const secDeg = seconds * 6;
  const minDeg = (minutes + seconds / 60) * 6;
  const hrDeg = ((hours % 12) + minutes / 60 + seconds / 3600) * 30;
  const [hx, hy] = polar(cx, cy, r * 0.5, hrDeg);
  const [mx, my] = polar(cx, cy, r * 0.72, minDeg);
  const [sx, sy] = polar(cx, cy, r * 0.84, secDeg);

  return (
    <div className="inline-flex flex-col items-center gap-1">
      <svg width={size} height={size} viewBox="0 0 160 160" aria-label={label || 'clock'}>
        <circle cx={cx} cy={cy} r={r + 5} fill="#f8fafc" stroke="#334155" strokeWidth="3" />
        {arcStartDeg !== null && arcSweepDeg > 0 && (
          <path d={arcSector(cx, cy, r - 2, arcStartDeg, arcSweepDeg)} fill={arcColor} opacity="0.22" />
        )}
        {Array.from({ length: 60 }, (_, i) => {
          const isMaj = i % 5 === 0;
          const [x1, y1] = polar(cx, cy, r - (isMaj ? 7 : 3.5), i * 6);
          const [x2, y2] = polar(cx, cy, r - 0.5, i * 6);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isMaj ? '#0f172a' : '#94a3b8'}
              strokeWidth={isMaj ? 2 : 1}
            />
          );
        })}
        {Array.from({ length: 12 }, (_, i) => {
          const num = i === 0 ? 12 : i;
          const [tx, ty] = polar(cx, cy, r - 17, i * 30);
          return (
            <text
              key={num}
              x={tx}
              y={ty + 3.5}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#1e293b"
            >
              {showSecLabels ? (i === 0 ? '0' : i * 5) : num}
            </text>
          );
        })}
        {/* Hour hand */}
        <line x1={cx} y1={cy} x2={hx} y2={hy} stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
        {/* Minute hand */}
        <line x1={cx} y1={cy} x2={mx} y2={my} stroke="#0f766e" strokeWidth="2.8" strokeLinecap="round" />
        {/* Second hand */}
        {showSeconds && (
          <line x1={cx} y1={cy} x2={sx} y2={sy} stroke="#e11d48" strokeWidth="1.8" strokeLinecap="round" />
        )}
        <circle cx={cx} cy={cy} r="3.6" fill="#0f172a" />
      </svg>
      {label ? <span className="text-xs font-bold text-slate-700">{label}</span> : null}
    </div>
  );
}
