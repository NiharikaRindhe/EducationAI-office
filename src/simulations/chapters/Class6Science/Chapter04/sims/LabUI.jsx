import { CheckCircle2 } from 'lucide-react';

export function LabShell({ children, note, completed = false }) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-2.5">
      {children}
      {note ? (
        <div
          className={`flex items-center justify-center gap-1.5 px-2 text-center text-xs font-medium ${
            completed ? 'text-emerald-700' : 'text-slate-500'
          }`}
        >
          {completed ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" /> : null}
          <span>{note}</span>
        </div>
      ) : null}
    </div>
  );
}

export function Pill({ active, children, onClick, disabled, className = '' }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
        active
          ? 'bg-teal-700 text-white'
          : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
      } disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
    >
      {children}
    </button>
  );
}

export function Scene({ children, className = '' }) {
  return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
}

export function SliderRow({ label, value, min = 0, max = 100, step = 1, onChange, suffix = '' }) {
  return (
    <label className="flex items-center gap-3 px-1 py-1 text-xs font-semibold text-slate-700">
      <span className="w-28 shrink-0 text-slate-700">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-teal-700"
      />
      <span className="w-14 shrink-0 text-right font-mono tabular-nums text-teal-800">
        {value}
        {suffix}
      </span>
    </label>
  );
}

/**
 * Crisp 3D-shaded SVG Bar Magnet.
 * By default northRight = false puts N (red) on the left and S (blue) on the right.
 */
export function BarMagnetSVG({
  x = 0,
  y = 0,
  w = 128,
  h = 34,
  angle = 0,
  northRight = false,
  hiddenPoles = false,
  customLeftLabel = null,
  customRightLabel = null,
  label = null,
  highlight = false,
  onPointerDown,
  style,
}) {
  const halfW = w / 2;
  const halfH = h / 2;
  const leftIsN = !northRight;
  const leftFill = hiddenPoles ? '#64748b' : leftIsN ? '#dc2626' : '#2563eb';
  const rightFill = hiddenPoles ? '#64748b' : leftIsN ? '#2563eb' : '#dc2626';
  const leftText = customLeftLabel ?? (hiddenPoles ? '?' : leftIsN ? 'N' : 'S');
  const rightText = customRightLabel ?? (hiddenPoles ? '?' : leftIsN ? 'S' : 'N');

  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle})`}
      onPointerDown={onPointerDown}
      style={{ cursor: onPointerDown ? 'grab' : 'default', ...style }}
    >
      <rect x={-halfW + 2} y={-halfH + 4} width={w} height={h} rx={5} fill="#0f172a" opacity="0.14" />
      {highlight ? (
        <rect
          x={-halfW - 4}
          y={-halfH - 4}
          width={w + 8}
          height={h + 8}
          rx={8}
          fill="none"
          stroke="#0d9488"
          strokeWidth="2.5"
          strokeDasharray="5 3"
        />
      ) : null}
      <path
        d={`M ${-halfW + 5} ${-halfH} H 0 V ${halfH} H ${-halfW + 5} A 5 5 0 0 1 ${-halfW} ${halfH - 5} V ${-halfH + 5} A 5 5 0 0 1 ${-halfW + 5} ${-halfH} Z`}
        fill={leftFill}
      />
      <path
        d={`M 0 ${-halfH} H ${halfW - 5} A 5 5 0 0 1 ${halfW} ${-halfH + 5} V ${halfH - 5} A 5 5 0 0 1 ${halfW - 5} ${halfH} H 0 Z`}
        fill={rightFill}
      />
      <line x1="0" y1={-halfH} x2="0" y2={halfH} stroke="#ffffff" strokeWidth="1" opacity="0.35" />
      <rect x={-halfW + 2} y={-halfH + 2} width={w - 4} height={h * 0.34} rx={3} fill="#ffffff" opacity="0.18" />
      <rect x={-halfW} y={-halfH} width={w} height={h} rx={5} fill="none" stroke="#1e293b" strokeWidth="1.5" />
      <text
        x={-halfW / 2}
        y={5}
        textAnchor="middle"
        fontSize={Math.max(11, Math.min(15, h * 0.45))}
        fontWeight="800"
        fill="#ffffff"
        style={{ userSelect: 'none' }}
      >
        {leftText}
      </text>
      <text
        x={halfW / 2}
        y={5}
        textAnchor="middle"
        fontSize={Math.max(11, Math.min(15, h * 0.45))}
        fontWeight="800"
        fill="#ffffff"
        style={{ userSelect: 'none' }}
      >
        {rightText}
      </text>
      {label ? (
        <text x="0" y={-halfH - 8} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
          {label}
        </text>
      ) : null}
    </g>
  );
}

/**
 * Interactive NCERT-style Circular Magnetic Compass (Fig. 4.6).
 */
export function CompassSVG({ x = 320, y = 160, r = 74, needleDeg = 0, dialDeg = 0, showDegrees = true }) {
  const ticks = Array.from({ length: 36 }, (_, idx) => idx * 10);
  const cardinals = [
    { label: 'N', deg: 0, color: '#dc2626', size: 12 },
    { label: 'NE', deg: 45, color: '#475569', size: 8.5 },
    { label: 'E', deg: 90, color: '#1e293b', size: 11 },
    { label: 'SE', deg: 135, color: '#475569', size: 8.5 },
    { label: 'S', deg: 180, color: '#1e293b', size: 11 },
    { label: 'SW', deg: 225, color: '#475569', size: 8.5 },
    { label: 'W', deg: 270, color: '#1e293b', size: 11 },
    { label: 'NW', deg: 315, color: '#475569', size: 8.5 },
  ];

  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 8} fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
      <circle r={r + 2} fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />

      <g transform={`rotate(${dialDeg})`}>
        <circle r={r - 2} fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
        {showDegrees &&
          ticks.map((deg) => {
            const major = deg % 30 === 0;
            return (
              <line
                key={deg}
                x1="0"
                y1={-(r - 3)}
                x2="0"
                y2={-(r - (major ? 10 : 6))}
                stroke={major ? '#475569' : '#94a3b8'}
                strokeWidth={major ? 1.5 : 0.9}
                transform={`rotate(${deg})`}
              />
            );
          })}
        {cardinals.map((c) => {
          const rad = ((c.deg - 90) * Math.PI) / 180;
          const dist = r - 20;
          return (
            <text
              key={c.label}
              x={Math.cos(rad) * dist}
              y={Math.sin(rad) * dist + 3.5}
              textAnchor="middle"
              fontSize={c.size}
              fontWeight="800"
              fill={c.color}
              style={{ userSelect: 'none' }}
            >
              {c.label}
            </text>
          );
        })}
      </g>

      <line x1={-r * 0.45} y1="0" x2={r * 0.45} y2="0" stroke="#e2e8f0" strokeWidth="1" />
      <line x1="0" y1={-r * 0.45} x2="0" y2={r * 0.45} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`rotate(${needleDeg})`}>
        <polygon points={`0,${-(r - 22)} -9,0 9,0`} fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
        <polygon points={`0,${r - 22} -9,0 9,0`} fill="#94a3b8" stroke="#475569" strokeWidth="1" />
        <circle r="5" fill="#1e293b" stroke="#f8fafc" strokeWidth="1.5" />
      </g>

      <path
        d={`M ${-r * 0.65} ${-r * 0.35} A ${r * 0.78} ${r * 0.78} 0 0 1 ${r * 0.55} ${-r * 0.45}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.45"
      />
    </g>
  );
}
