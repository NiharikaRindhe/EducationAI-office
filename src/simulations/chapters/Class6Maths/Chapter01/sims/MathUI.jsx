import { Minus, Plus } from 'lucide-react';

export function LabShell({ children, note, question, howTo }) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
      {question ? (
        <div className="rounded-2xl border border-teal-100 bg-teal-50/80 px-4 py-3 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-wide text-teal-800">
            Look at this
          </div>
          <p className="mt-1 text-base font-bold leading-snug text-slate-800 sm:text-lg">{question}</p>
          {howTo ? <p className="mt-1 text-sm font-medium text-slate-600">{howTo}</p> : null}
        </div>
      ) : howTo ? (
        <div className="rounded-2xl border border-sky-100 bg-sky-50/80 px-4 py-2.5 text-center">
          <p className="text-sm font-semibold text-slate-700">{howTo}</p>
        </div>
      ) : null}
      {children}
      {note ? (
        <div className="rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2 text-center text-sm font-semibold leading-relaxed text-slate-700">
          {note}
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
      className={`min-h-11 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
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
    <div className={`relative overflow-x-auto ${className}`}>
      {children}
    </div>
  );
}

export function StepperControl({ label, value, min, max, onChange }) {
  return (
    <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
      <span className="text-slate-500">{label}</span>
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-[1.75rem] text-center font-mono text-base font-bold tabular-nums text-teal-800">
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

export function SliderControl({ label, value, min, max, step = 1, onChange, displayValue }) {
  return (
    <label className="flex flex-col gap-1 px-1 py-1 text-sm font-semibold text-slate-700 sm:flex-row sm:items-center sm:gap-3">
      <div className="flex items-center justify-between gap-2 sm:contents">
        <span className="shrink-0 text-slate-600 sm:w-28">{label}</span>
        <span className="shrink-0 text-right font-mono tabular-nums text-teal-800 sm:order-3 sm:w-20">
          {displayValue ?? value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-3 w-full cursor-pointer accent-teal-700 sm:order-2"
      />
    </label>
  );
}

export function SequenceStrip({ terms, activeIndex, prefix = 'n', startIndex = 1, formatLabel }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 py-1">
      {terms.map((val, idx) => {
        const active = idx === activeIndex;
        const nVal = idx + startIndex;
        const lbl = formatLabel ? formatLabel(nVal, idx) : `${prefix}=${nVal}:`;
        return (
          <span
            key={idx}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-xs font-bold tabular-nums transition-colors ${
              active
                ? 'bg-teal-700 text-white'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            <span className={`text-[10px] font-medium ${active ? 'text-teal-100' : 'text-slate-400'}`}>
              {lbl}
            </span>
            {val}
          </span>
        );
      })}
    </div>
  );
}
