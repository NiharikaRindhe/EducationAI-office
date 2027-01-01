// Reusable flat-vector props & gentle coaching badges for Class 5 Maths · Chapter 5 (Far and Near)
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

export function KidFigure({ x = 0, y = 0, height = 64, shirt = '#0f766e', skin = '#f4c095', hair = '#1e293b', label }) {
  const s = height / 64;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} aria-label={label}>
      {/* Shoes */}
      <ellipse cx="-6" cy="-2" rx="5" ry="2.6" fill="#334155" />
      <ellipse cx="6" cy="-2" rx="5" ry="2.6" fill="#334155" />
      {/* Legs */}
      <rect x="-8" y="-20" width="5.5" height="18" rx="2.5" fill="#1e3a5f" />
      <rect x="2.5" y="-20" width="5.5" height="18" rx="2.5" fill="#1e3a5f" />
      {/* Arms */}
      <rect x="-15.5" y="-42" width="5" height="19" rx="2.5" fill={skin} transform="rotate(8 -13 -42)" />
      <rect x="10.5" y="-42" width="5" height="19" rx="2.5" fill={skin} transform="rotate(-8 13 -42)" />
      {/* Torso */}
      <rect x="-11" y="-44" width="22" height="26" rx="6" fill={shirt} />
      <path d="M -4 -44 L 0 -38 L 4 -44" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.65" />
      {/* Head */}
      <circle cx="0" cy="-54" r="10.5" fill={skin} stroke="#d99b6c" strokeWidth="0.8" />
      {/* Hair cap */}
      <path d="M -10.5 -55 A 10.5 10.5 0 0 1 10.5 -55 Q 8 -61 0 -61 Q -8 -61 -10.5 -55 Z" fill={hair} />
      {/* Eyes & smile */}
      <circle cx="-3.5" cy="-54" r="1.3" fill="#0f172a" />
      <circle cx="3.5" cy="-54" r="1.3" fill="#0f172a" />
      <path d="M -3.5 -49.5 Q 0 -46.5 3.5 -49.5" fill="none" stroke="#7c2d12" strokeWidth="1.3" strokeLinecap="round" />
    </g>
  );
}

export function CottageSilhouette({ x = 0, y = 0, w = 52, h = 48, fill = '#fef3c7', roof = '#d97706', opacity = 1, dashed = false }) {
  const roofH = h * 0.42;
  const wallY = y - (h - roofH);
  const wallH = h - roofH;
  return (
    <g opacity={opacity}>
      {/* Walls */}
      <rect
        x={x}
        y={wallY}
        width={w}
        height={wallH}
        rx="2"
        fill={fill}
        stroke={roof}
        strokeWidth="1.6"
        strokeDasharray={dashed ? '4 2' : undefined}
      />
      {/* Roof */}
      <polygon
        points={`${x - 5},${wallY + 1} ${x + w / 2},${y - h} ${x + w + 5},${wallY + 1}`}
        fill={roof}
        stroke="#92400e"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Door & window */}
      <rect x={x + w * 0.18} y={y - wallH * 0.62} width={w * 0.24} height={wallH * 0.62} rx="1.5" fill="#92400e" opacity="0.8" />
      <rect x={x + w * 0.56} y={y - wallH * 0.64} width={w * 0.24} height={wallH * 0.34} rx="1" fill="#bae6fd" stroke="#0369a1" strokeWidth="1" />
    </g>
  );
}

export function MangoTree({ x = 0, y = 0, height = 192 }) {
  const trunkW = Math.max(18, height * 0.12);
  const trunkH = height * 0.42;
  const crownCy = y - height * 0.66;
  const rx = height * 0.28;
  const ry = height * 0.33;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx * 0.8} ry="6" fill="#94a3b8" opacity="0.25" />
      <rect x={x - trunkW / 2} y={y - trunkH} width={trunkW} height={trunkH} rx="5" fill="#78350f" />
      <path d={`M ${x - trunkW * 0.65} ${y} L ${x - trunkW * 0.3} ${y - trunkH * 0.3} L ${x + trunkW * 0.3} ${y - trunkH * 0.3} L ${x + trunkW * 0.65} ${y} Z`} fill="#78350f" />
      {/* Layered canopy */}
      <ellipse cx={x - rx * 0.4} cy={crownCy + ry * 0.12} rx={rx * 0.62} ry={ry * 0.62} fill="#15803d" />
      <ellipse cx={x + rx * 0.42} cy={crownCy + ry * 0.08} rx={rx * 0.58} ry={ry * 0.58} fill="#166534" />
      <ellipse cx={x} cy={crownCy - ry * 0.08} rx={rx * 0.78} ry={ry * 0.72} fill="#16a34a" />
      <ellipse cx={x - rx * 0.15} cy={crownCy - ry * 0.28} rx={rx * 0.45} ry={ry * 0.38} fill="#22c55e" opacity="0.7" />
      {/* Tiny mangoes */}
      <circle cx={x - rx * 0.32} cy={crownCy - ry * 0.08} r="4" fill="#f59e0b" />
      <circle cx={x + rx * 0.26} cy={crownCy + ry * 0.05} r="4" fill="#fbbf24" />
      <circle cx={x + rx * 0.04} cy={crownCy - ry * 0.36} r="3.6" fill="#f59e0b" />
    </g>
  );
}

export function ShirtGlyph({ x = 0, y = 0, size = 32, color = '#0d9488', stroke = '#115e59', number }) {
  const s = size / 32;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path
        d="M 8 4 L 12 4 Q 16 9 20 4 L 24 4 L 31 11 L 26 16 L 24 13 L 24 29 L 8 29 L 8 13 L 6 16 L 1 11 Z"
        fill={color}
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {number != null && (
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill="#ffffff"
          fontFamily="ui-monospace, monospace"
        >
          {number}
        </text>
      )}
    </g>
  );
}

export function PhoneProp({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-14" y="-54" width="28" height="54" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
      <rect x="-11" y="-48" width="22" height="40" rx="2.5" fill="#bae6fd" />
      <rect x="-7" y="-43" width="14" height="8" rx="1.5" fill="#0284c7" opacity="0.6" />
      <circle cx="-5" cy="-27" r="2.2" fill="#f59e0b" />
      <circle cx="0" cy="-27" r="2.2" fill="#10b981" />
      <circle cx="5" cy="-27" r="2.2" fill="#ec4899" />
      <circle cx="-5" cy="-20" r="2.2" fill="#6366f1" />
      <circle cx="0" cy="-20" r="2.2" fill="#ef4444" />
      <circle cx="5" cy="-20" r="2.2" fill="#14b8a6" />
      <circle cx="0" cy="-4.5" r="2" fill="#94a3b8" />
    </g>
  );
}

export function HankyProp({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-24" y="-48" width="48" height="48" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
      <rect x="-19" y="-43" width="38" height="38" rx="2" fill="none" stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="-24" y1="-24" x2="24" y2="-24" stroke="#f59e0b" strokeWidth="1" opacity="0.4" />
      <line x1="0" y1="-48" x2="0" y2="0" stroke="#f59e0b" strokeWidth="1" opacity="0.4" />
      <circle cx="0" cy="-24" r="5" fill="#fb923c" opacity="0.55" />
    </g>
  );
}
