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
      <span className="w-20 shrink-0 text-right font-mono tabular-nums text-teal-800">
        {displayValue ?? `${value}${suffix}`}
      </span>
    </label>
  );
}
