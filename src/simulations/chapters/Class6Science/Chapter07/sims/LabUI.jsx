import { CheckCircle2 } from 'lucide-react';
import { tempToScaleY } from './labHooks';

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
      <span className="w-20 shrink-0 text-right font-mono tabular-nums text-teal-800">
        {displayValue ?? `${value}${suffix}`}
      </span>
    </label>
  );
}

/**
 * Calibrated red-alcohol thermometer whose liquid meniscus matches the drawn scale to sub-pixel precision.
 */
export function CalibratedThermometerSVG({
  x = 0,
  y = 0,
  height = 144,
  minT = -10,
  maxT = 110,
  temp = 25,
  majorStep = 20,
  minorStep = 5,
  tiltDeg = 0,
  labelSide = 'right',
  showUnit = true,
  outOfRange = false,
}) {
  const colY = tempToScaleY(temp, minT, maxT, height);
  const ticks = [];
  for (let v = minT; v <= maxT + 0.001; v += minorStep) {
    const rounded = Math.round(v * 10) / 10;
    const isMajor = Math.abs((rounded - minT) % majorStep) < 0.01 || Math.abs(rounded % majorStep) < 0.01;
    ticks.push({ v: rounded, isMajor, ty: tempToScaleY(rounded, minT, maxT, height) });
  }

  return (
    <g transform={`translate(${x} ${y}) rotate(${tiltDeg})`} style={{ transition: 'transform 260ms ease' }}>
      {/* Outer glass stem */}
      <rect x="-8" y="-12" width="16" height={height + 24} rx="8" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
      {/* Inner capillary */}
      <rect x="-2.5" y="-2" width="5" height={height + 16} rx="2" fill="#e2e8f0" />

      {/* Red alcohol column aligned pixel-for-pixel with colY */}
      <rect
        x="-2.5"
        y={colY}
        width="5"
        height={height + 16 - colY}
        fill={outOfRange ? '#b91c1c' : '#ef4444'}
      />

      {/* Rounded bulb at bottom */}
      <circle cx="0" cy={height + 20} r="10.5" fill="#dc2626" stroke="#475569" strokeWidth="1.6" />
      <circle cx="-3" cy={height + 17} r="2.5" fill="#fca5a5" opacity="0.7" />

      {/* Scale markings */}
      {ticks.map((tk) => {
        const tickLen = tk.isMajor ? 7 : 4;
        const x1 = labelSide === 'right' ? 4 : -4;
        const x2 = labelSide === 'right' ? 4 + tickLen : -4 - tickLen;
        const tx = labelSide === 'right' ? 14 : -14;
        return (
          <g key={tk.v}>
            <line x1={x1} y1={tk.ty} x2={x2} y2={tk.ty} stroke="#334155" strokeWidth={tk.isMajor ? 1.4 : 0.9} />
            {tk.isMajor && (
              <text
                x={tx}
                y={tk.ty + 3}
                textAnchor={labelSide === 'right' ? 'start' : 'end'}
                fontSize="9.5"
                fontWeight="700"
                fill="#1e293b"
              >
                {tk.v}
              </text>
            )}
          </g>
        );
      })}
      {showUnit && (
        <text x="0" y="-17" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f766e">
          °C
        </text>
      )}
    </g>
  );
}

/**
 * Clean virtual digital clinical thermometer (35.0–42.0 °C range).
 */
export function DigitalClinicalSVG({ x = 0, y = 0, display = '--- °C', wet = false, warn = false, rotateDeg = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotateDeg})`} style={{ transition: 'transform 300ms ease' }}>
      {/* Stainless probe tip */}
      <path d="M -92 -4 H -62 V 4 H -92 A 4 4 0 0 1 -92 -4 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
      {wet && (
        <g>
          <circle cx="-86" cy="9" r="3" fill="#38bdf8" />
          <circle cx="-74" cy="11" r="2.5" fill="#7dd3fc" />
        </g>
      )}
      {/* Tapered neck */}
      <polygon points="-62,-6 -40,-12 -40,12 -62,6" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
      {/* Body housing */}
      <rect x="-40" y="-16" width="128" height="32" rx="14" fill="#ffffff" stroke="#334155" strokeWidth="1.8" />
      <rect x="64" y="-14" width="22" height="28" rx="10" fill="#0d9488" />
      {/* Reset/Power button */}
      <circle cx="52" cy="0" r="5.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.2" />
      {/* Digital LCD window */}
      <rect x="-28" y="-10" width="70" height="20" rx="3" fill={warn ? '#fee2e2' : '#d1fae5'} stroke="#475569" strokeWidth="1.3" />
      <text
        x="7"
        y="4"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="800"
        fontFamily="monospace"
        fill={warn ? '#dc2626' : '#065f46'}
      >
        {display}
      </text>
    </g>
  );
}
