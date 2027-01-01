import { CheckCircle2 } from 'lucide-react';

export function LabShell({ children, note, completed = false }) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-2.5">
      {children}
      {note ? (
        <p
          className={`flex items-center justify-center gap-1.5 text-center text-xs font-medium transition-colors ${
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
      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 active:scale-[0.98] ${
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
        className="w-full cursor-pointer accent-teal-700"
      />
      <span className="w-20 shrink-0 text-right font-mono tabular-nums text-teal-800">
        {displayValue ?? `${value}${suffix}`}
      </span>
    </label>
  );
}

/**
 * Reusable SVG linear/radial shading definitions to give lab glassware, clay, metal, and water realistic depth.
 */
export function LabDefs({ prefix }) {
  return (
    <defs>
      <linearGradient id={`${prefix}-water`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#0284c7" stopOpacity="0.82" />
      </linearGradient>
      <linearGradient id={`${prefix}-mud`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#b45309" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#78350f" stopOpacity="0.88" />
      </linearGradient>
      <linearGradient id={`${prefix}-tea`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d97706" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#7c2d12" stopOpacity="0.92" />
      </linearGradient>
      <linearGradient id={`${prefix}-clay`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ea580c" />
        <stop offset="55%" stopColor="#c2410c" />
        <stop offset="100%" stopColor="#7c2d12" />
      </linearGradient>
      <linearGradient id={`${prefix}-steel`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#cbd5e1" />
        <stop offset="35%" stopColor="#f8fafc" />
        <stop offset="70%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#64748b" />
      </linearGradient>
      <linearGradient id={`${prefix}-glass`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
        <stop offset="22%" stopColor="#f8fafc" stopOpacity="0.25" />
        <stop offset="82%" stopColor="#e2e8f0" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.65" />
      </linearGradient>
      <linearGradient id={`${prefix}-flame`} x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stopColor="#ea580c" />
        <stop offset="55%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#fde047" />
      </linearGradient>
    </defs>
  );
}
