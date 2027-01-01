import { polarMath, wedgePath } from './ch03Geom';

export function Pin({ cx, cy, r = 7, fill = '#0f172a' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 3} fill="#fff" opacity="0.9" />
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <circle cx={cx - 1.6} cy={cy - 1.6} r={r * 0.28} fill="#fff" opacity="0.7" />
    </g>
  );
}

export function Ray({
  cx,
  cy,
  turns,
  length,
  color = '#0f766e',
  width = 5,
  dashed = false,
  label,
  labelR,
}) {
  const tip = polarMath(cx, cy, length, turns);
  const lab = polarMath(cx, cy, labelR ?? length + 16, turns);
  return (
    <g>
      <line
        x1={cx}
        y1={cy}
        x2={tip.x}
        y2={tip.y}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? '7 6' : undefined}
      />
      {label ? (
        <text
          x={lab.x}
          y={lab.y + 4}
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill={color}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function ArrowHead({ cx, cy, turns, length, color = '#0f766e' }) {
  const tip = polarMath(cx, cy, length, turns);
  const left = polarMath(tip.x, tip.y, 12, turns + 0.5 + 0.08);
  const right = polarMath(tip.x, tip.y, 12, turns + 0.5 - 0.08);
  return <polygon points={`${tip.x},${tip.y} ${left.x},${left.y} ${right.x},${right.y}`} fill={color} />;
}

export function SweepWedge({
  cx,
  cy,
  r,
  startTurns,
  sweepTurns,
  fill = '#f59e0b',
  opacity = 0.38,
  stroke,
}) {
  const d = wedgePath(cx, cy, r, startTurns, sweepTurns);
  if (!d) return null;
  return <path d={d} fill={fill} opacity={opacity} stroke={stroke} strokeWidth={stroke ? 1.5 : 0} />;
}

export function TickRing({ cx, cy, r, parts, color = '#cbd5e1', startTurns = 0 }) {
  return (
    <g>
      {Array.from({ length: parts }, (_, i) => {
        const t = startTurns + i / parts;
        const a = polarMath(cx, cy, r - 8, t);
        const b = polarMath(cx, cy, r, t);
        return (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={color}
            strokeWidth={i % (parts / 4) === 0 ? 2.4 : 1.4}
          />
        );
      })}
    </g>
  );
}

export function LCard({ x, y, size = 54, rotate = 0, glow = true }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {glow ? <rect x="-4" y="-4" width={size + 8} height={size + 8} rx="8" fill="#fde68a" opacity="0.45" /> : null}
      <path
        d={`M 0 ${size} L 0 0 L ${size} 0`}
        fill="none"
        stroke="#b45309"
        strokeWidth="10"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d={`M 0 ${size} L 0 0 L ${size} 0`}
        fill="none"
        stroke="#fef3c7"
        strokeWidth="5"
        strokeLinecap="square"
      />
      <rect x="6" y="6" width="10" height="10" fill="none" stroke="#d97706" strokeWidth="1.6" />
    </g>
  );
}

export function TabRow({ tabs, value, onChange }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
              active
                ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function ActionBtn({ children, onClick, disabled, tone = 'teal', className = '' }) {
  const tones = {
    teal: 'border-teal-700 bg-teal-700 text-white hover:bg-teal-800',
    amber: 'border-amber-500 bg-amber-500 text-white hover:bg-amber-600',
    white: 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50',
    rose: 'border-rose-500 bg-rose-500 text-white hover:bg-rose-600',
  };
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold shadow-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${tones[tone]} ${className}`}
    >
      {children}
    </button>
  );
}

export function HintCard({ tone = 'slate', children }) {
  const map = {
    slate: 'border-slate-200 bg-white text-slate-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-950',
    teal: 'border-teal-200 bg-teal-50 text-teal-950',
    rose: 'border-rose-200 bg-rose-50 text-rose-950',
    violet: 'border-violet-200 bg-violet-50 text-violet-950',
  };
  return (
    <div className={`rounded-xl border px-3.5 py-2 text-center text-xs font-semibold leading-relaxed sm:text-[13px] ${map[tone]}`}>
      {children}
    </div>
  );
}

export function Chip({ children, color = '#0f766e', bg = '#ccfbf1' }) {
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-extrabold"
      style={{ color, background: bg }}
    >
      {children}
    </span>
  );
}

export function StatueKid({ facingTurns, size = 1 }) {
  const deg = facingTurns * 360;
  return (
    <g transform={`scale(${size}) rotate(${deg})`}>
      <ellipse cx="0" cy="10" rx="16" ry="7" fill="#0f172a" opacity="0.12" />
      <circle cx="0" cy="-16" r="11" fill="#fdba74" stroke="#c2410c" strokeWidth="1.4" />
      <circle cx="-3.5" cy="-17" r="1.3" fill="#1e293b" />
      <circle cx="3.5" cy="-17" r="1.3" fill="#1e293b" />
      <path d="M -4 -12 Q 0 -9 4 -12" fill="none" stroke="#9a3412" strokeWidth="1.2" />
      <rect x="-9" y="-6" width="18" height="20" rx="6" fill="#0ea5e9" stroke="#0369a1" strokeWidth="1.3" />
      <rect x="-8" y="12" width="6" height="12" rx="2" fill="#1d4ed8" />
      <rect x="2" y="12" width="6" height="12" rx="2" fill="#1d4ed8" />
      <polygon points="0,-30 -5,-22 5,-22" fill="#f43f5e" />
    </g>
  );
}
