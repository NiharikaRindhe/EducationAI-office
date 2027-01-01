import { CheckCircle2 } from 'lucide-react';

export function LabShell({ children, note, status, completed = false }) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-3">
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
      {status ? <p className="text-center text-xs font-medium text-slate-500">{status}</p> : null}
    </div>
  );
}

export function Pill({ active, children, onClick, disabled }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
        active
          ? 'bg-teal-700 text-white'
          : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
      } disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {children}
    </button>
  );
}

export function Scene({ children, className = '' }) {
  return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
}

export function Photo({ src, alt, className = '', style }) {
  return <img src={src} alt={alt} className={`select-none ${className}`} style={style} draggable={false} />;
}

export function Cutout({ src, alt, className = '', style }) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={`pointer-events-none select-none ${className}`}
      style={{ mixBlendMode: 'multiply', ...style }}
    />
  );
}

export function SliderRow({ label, value, min = 0, max = 100, onChange, suffix = '' }) {
  return (
    <label className="flex items-center gap-3 px-1 py-1 text-xs font-semibold text-slate-700">
      <span className="w-28 shrink-0">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-teal-700"
      />
      <span className="w-12 text-right tabular-nums text-teal-800">
        {value}
        {suffix}
      </span>
    </label>
  );
}
