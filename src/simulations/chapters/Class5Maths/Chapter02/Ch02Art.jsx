// Reusable flat-vector food & fraction props for Class 5 Maths · Chapter 2
// Concrete, appetizing, high-contrast visuals before abstract fraction symbols.

export function FracStack({ n, d, size = 'md', colorClass = 'text-slate-900', className = '' }) {
  const numSize =
    size === 'lg' ? 'text-xl leading-none' : size === 'sm' ? 'text-xs leading-none' : 'text-sm leading-none';
  const barW = size === 'lg' ? 'min-w-[1.6rem] border-b-2' : size === 'sm' ? 'min-w-[1rem] border-b' : 'min-w-[1.25rem] border-b-2';
  return (
    <span className={`inline-flex flex-col items-center align-middle font-mono font-extrabold ${colorClass} ${className}`}>
      <span className={numSize}>{n}</span>
      <span className={`my-0.5 w-full border-current ${barW}`} />
      <span className={numSize}>{d}</span>
    </span>
  );
}

export function MixedFracBadge({ n, d, size = 'md', className = '' }) {
  const whole = Math.floor(n / d);
  const rem = n % d;
  if (rem === 0) {
    return (
      <span className={`inline-flex items-center font-mono font-extrabold ${size === 'lg' ? 'text-2xl' : 'text-base'} ${className}`}>
        {whole}
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1 font-mono font-extrabold ${className}`}>
      {whole > 0 && <span className={size === 'lg' ? 'text-2xl' : 'text-base'}>{whole}</span>}
      <FracStack n={rem} d={d} size={size === 'lg' ? 'md' : 'sm'} />
    </span>
  );
}

function polarToXY(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function wedgePath(cx, cy, r, startDeg, endDeg) {
  if (endDeg - startDeg >= 359.99) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`;
  }
  const [x1, y1] = polarToXY(cx, cy, r, startDeg);
  const [x2, y2] = polarToXY(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

export function ParathaDisk({
  slices = 4,
  filled = 0,
  size = 110,
  fillColor = '#f59e0b',
  emptyColor = '#fef3c7',
  highlightFirst = false,
  overlaySlices = 0,
  label,
}) {
  const cx = 50;
  const cy = 50;
  const r = 42;
  const step = 360 / slices;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label={label || `${filled}/${slices} paratha`}>
      {/* Plate rim */}
      <circle cx={cx} cy={cy} r="48" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      {Array.from({ length: slices }, (_, i) => {
        const isFilled = i < filled;
        const start = i * step;
        const end = (i + 1) * step;
        return (
          <path
            key={i}
            d={wedgePath(cx, cy, r, start, end)}
            fill={isFilled ? (highlightFirst && i === 0 ? '#ea580c' : fillColor) : emptyColor}
            stroke="#92400e"
            strokeWidth="1.6"
            strokeLinejoin="round"
            opacity={isFilled ? 1 : 0.45}
          />
        );
      })}
      {/* Subtle toasted paratha spots on filled slices */}
      {filled > 0 && (
        <g opacity="0.22" pointerEvents="none">
          <circle cx="42" cy="30" r="2.2" fill="#78350f" />
          <circle cx="64" cy="38" r="1.8" fill="#78350f" />
          <circle cx="56" cy="68" r="2.4" fill="#78350f" />
          <circle cx="34" cy="62" r="1.9" fill="#78350f" />
        </g>
      )}
      {/* Optional comparison overlay outline (shows another slice size right on top!) */}
      {overlaySlices > 0 && (
        <path
          d={wedgePath(cx, cy, r + 0.5, 0, 360 / overlaySlices)}
          fill="#0f766e"
          fillOpacity="0.32"
          stroke="#0f766e"
          strokeWidth="2.4"
          strokeDasharray="4 2"
        />
      )}
    </svg>
  );
}

export function PizzaDisk({ slices = 3, filled = 3, size = 86, fillColor = '#f97316', label }) {
  const cx = 50;
  const cy = 50;
  const r = 42;
  const step = 360 / slices;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label={label || `${filled}/${slices} pizza`}>
      <circle cx={cx} cy={cy} r="47" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.8" />
      {Array.from({ length: slices }, (_, i) => {
        const isFilled = i < filled;
        const start = i * step;
        const end = (i + 1) * step;
        const [mx, my] = polarToXY(cx, cy, r * 0.58, start + step / 2);
        return (
          <g key={i}>
            <path
              d={wedgePath(cx, cy, r, start, end)}
              fill={isFilled ? '#fde047' : '#e2e8f0'}
              stroke={isFilled ? '#b45309' : '#cbd5e1'}
              strokeWidth={isFilled ? 2.5 : 1.2}
              opacity={isFilled ? 1 : 0.4}
            />
            {isFilled && (
              <>
                <path
                  d={wedgePath(cx, cy, r - 6, start, end)}
                  fill={fillColor}
                  fillOpacity="0.35"
                  pointerEvents="none"
                />
                <circle cx={mx} cy={my} r="4.5" fill="#dc2626" opacity="0.88" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function AntSvg({ size = 24, flipped = false }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.65)}
      viewBox="0 0 32 20"
      style={flipped ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* Legs */}
      <path d="M12 12 L9 18 M16 12 L15 18 M20 12 L22 18 M12 10 L8 5 M17 10 L18 4" stroke="#7f1d1d" strokeWidth="1.4" strokeLinecap="round" />
      {/* Feelers */}
      <path d="M25 8 L29 4 M26 10 L30 9" stroke="#7f1d1d" strokeWidth="1.2" strokeLinecap="round" />
      {/* 3 body segments */}
      <ellipse cx="8" cy="11" rx="5.5" ry="4" fill="#b91c1c" />
      <ellipse cx="16.5" cy="11" rx="4" ry="3" fill="#dc2626" />
      <circle cx="23.5" cy="10" r="3.4" fill="#991b1b" />
      <circle cx="24.6" cy="9.2" r="0.8" fill="#ffffff" />
    </svg>
  );
}

export function ChikkiBarSvg({ total = 8, filled = 3, width = 280, height = 56 }) {
  const gap = 3;
  const pad = 4;
  const cellW = (width - pad * 2 - gap * (total - 1)) / total;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" aria-label={`${filled} of ${total} chikki pieces`}>
      <rect x="0" y="0" width={width} height={height} rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      {Array.from({ length: total }, (_, i) => {
        const x = pad + i * (cellW + gap);
        const on = i < filled;
        return (
          <g key={i}>
            <rect
              x={x}
              y={pad}
              width={cellW}
              height={height - pad * 2}
              rx="6"
              fill={on ? '#d97706' : '#fffbeb'}
              stroke={on ? '#92400e' : '#fcd34d'}
              strokeWidth="1.5"
            />
            {on && (
              <>
                <circle cx={x + cellW * 0.35} cy={height * 0.38} r="2.2" fill="#fde68a" opacity="0.7" />
                <circle cx={x + cellW * 0.65} cy={height * 0.62} r="2" fill="#fde68a" opacity="0.6" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
