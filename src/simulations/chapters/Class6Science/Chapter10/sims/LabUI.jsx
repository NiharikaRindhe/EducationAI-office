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

export function BioDefs({ prefix }) {
  return (
    <defs>
      <linearGradient id={`${prefix}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e0f2fe" />
        <stop offset="100%" stopColor="#f8fafc" />
      </linearGradient>
      <linearGradient id={`${prefix}-pond`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#0284c7" stopOpacity="0.88" />
      </linearGradient>
      <linearGradient id={`${prefix}-pot`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ea580c" />
        <stop offset="60%" stopColor="#c2410c" />
        <stop offset="100%" stopColor="#7c2d12" />
      </linearGradient>
      <linearGradient id={`${prefix}-leaf`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#4ade80" />
        <stop offset="100%" stopColor="#15803d" />
      </linearGradient>
      <linearGradient id={`${prefix}-glass`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
        <stop offset="28%" stopColor="#f8fafc" stopOpacity="0.22" />
        <stop offset="82%" stopColor="#e2e8f0" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.65" />
      </linearGradient>
    </defs>
  );
}
