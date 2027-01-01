import { CheckCircle2 } from 'lucide-react';

export function LabShell({ children, note, completed = false }) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-2.5">
      {children}
      {note ? (
        <p
          className={`flex items-center justify-center gap-1.5 text-center text-xs font-medium ${
            completed ? 'text-emerald-700' : 'text-slate-500'
          }`}
        >
          {completed ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" /> : null}
          <span>{note}</span>
        </p>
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
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

export function SliderRow({ label, value, min = 0, max = 100, step = 1, onChange, suffix = '', displayValue }) {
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
      <span className="w-16 shrink-0 text-right font-mono tabular-nums text-teal-800">
        {displayValue ?? `${value}${suffix}`}
      </span>
    </label>
  );
}

/**
 * Precision 15-cm scale with exact 1 mm minor ticks, 0.5 cm mid ticks, and 1 cm major ticks.
 * zeroX is the exact pixel X of the 0.0 cm mark. Each 1 cm = pxPerCm pixels.
 */
export function PrecisionScaleSVG({
  zeroX = 64,
  y = 166,
  pxPerCm = 34,
  maxCm = 15,
  brokenLeft = false,
  height = 54,
}) {
  const totalMm = maxCm * 10;
  const startMm = brokenLeft ? 7 : 0; // Broken off before 0.7 cm so 0 mark is missing
  const rightX = zeroX + maxCm * pxPerCm + 14;
  const leftEdge = brokenLeft ? zeroX + 0.65 * pxPerCm : zeroX - 14;

  const bodyPath = brokenLeft
    ? `M ${leftEdge} ${y} L ${rightX} ${y} V ${y + height} H ${leftEdge + 6} L ${leftEdge - 3} ${y + height * 0.66} L ${leftEdge + 4} ${y + height * 0.34} Z`
    : `M ${leftEdge} ${y} H ${rightX} V ${y + height} H ${leftEdge} Z`;

  return (
    <g>
      {/* Subtle shadow */}
      <path
        d={bodyPath}
        transform="translate(2 3)"
        fill="#0f172a"
        opacity="0.1"
      />
      {/* Warm translucent yellow/plastic NCERT ruler body */}
      <path d={bodyPath} fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />

      {/* Millimetre & centimetre ticks along top edge */}
      {Array.from({ length: totalMm + 1 }, (_, mm) => {
        if (mm < startMm) return null;
        const x = zeroX + (mm / 10) * pxPerCm;
        const isCm = mm % 10 === 0;
        const isHalf = mm % 5 === 0 && !isCm;
        const tickH = isCm ? 17 : isHalf ? 12 : 7;
        return (
          <g key={mm}>
            <line
              x1={x}
              y1={y}
              x2={x}
              y2={y + tickH}
              stroke="#334155"
              strokeWidth={isCm ? 1.5 : isHalf ? 1.1 : 0.75}
            />
            {isCm && (
              <text
                x={x}
                y={y + 30}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#1e293b"
                style={{ userSelect: 'none' }}
              >
                {mm / 10}
              </text>
            )}
          </g>
        );
      })}
      <text x={zeroX + 12} y={y + 44} fontSize="9.5" fontWeight="700" fill="#92400e">
        cm (1 small div = 1 mm)
      </text>
    </g>
  );
}
