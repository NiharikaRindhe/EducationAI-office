import { useState, useEffect, useRef } from "react";
import { CLR } from "../constants/frictionConstants";
import FrictionInfoTooltip from "./FrictionInfoTooltip";

/** Identical pattern to ProjectileMotion SliderRow — custom ＋/－ stepper, type="text". */
export default function FrictionSliderRow({ label, value, min, max, step = 0.01, unit, onChange, hint, info }) {
  const [raw,     setRaw]   = useState(fmt(value, step));
  const [focused, setFocus] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => { if (!focused) setRaw(fmt(value, step)); }, [value, step, focused]);

  const commit = (str) => {
    const n = parseFloat(str);
    if (!isNaN(n)) { const c = clamp(n, min, max); onChange(c); setRaw(fmt(c, step)); }
    else setRaw(fmt(value, step));
  };

  const nudge = (dir) => onChange(clamp(parseFloat((value + dir * step).toFixed(10)), min, max));

  const handleChange  = (e) => { setRaw(e.target.value); const n = parseFloat(e.target.value); if (!isNaN(n)) onChange(clamp(n, min, max)); };
  const handleKeyDown = (e) => {
    if (e.key === "Enter")     { commit(raw); inputRef.current?.blur(); }
    if (e.key === "Escape")    { setRaw(fmt(value, step)); inputRef.current?.blur(); }
    if (e.key === "ArrowUp")   { e.preventDefault(); nudge(+1); }
    if (e.key === "ArrowDown") { e.preventDefault(); nudge(-1); }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col flex-1 min-w-0 pr-1">
          <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span className="text-xs font-semibold leading-tight break-words" style={{ color: CLR.text }}>
              {label}
            </span>
            {info && (
              <span className="shrink-0 flex items-center">
                <FrictionInfoTooltip text={info} />
              </span>
            )}
          </div>
          {hint && <span className="text-[11px] leading-tight block mt-0.5" style={{ color: CLR.muted }}>{hint}</span>}
        </div>
        <div className="flex items-center justify-end gap-1 shrink-0">
          {/* Stepper group */}
          <div
            className="flex items-center rounded-lg overflow-hidden border shadow-2xs shrink-0"
            style={{ borderColor: focused ? CLR.accent : CLR.border, transition: "border-color 0.15s" }}
          >
            <StepBtn onClick={() => nudge(-1)} disabled={value <= min} label="−" />
            <input
              ref={inputRef} type="text" inputMode="decimal" value={raw}
              onChange={handleChange}
              onFocus={() => { setFocus(true); inputRef.current?.select(); }}
              onBlur={(e) => { setFocus(false); commit(e.target.value); }}
              onKeyDown={handleKeyDown}
              className="w-12 text-xs font-mono font-bold text-center outline-none border-x py-1"
              style={{ background: CLR.bg, borderColor: focused ? CLR.accent : CLR.border, color: CLR.text, transition: "border-color 0.15s" }}
            />
            <StepBtn onClick={() => nudge(+1)} disabled={value >= max} label="+" />
          </div>
          {unit ? (
            <span className="text-[11px] font-mono shrink-0 pl-1 min-w-4 text-left" style={{ color: CLR.muted }}>
              {unit}
            </span>
          ) : null}
        </div>
      </div>
      {/* ── Range slider horizontal bar ── */}
      {(() => {
        const pct = Math.max(0, Math.min(100, ((value - min) / (max - min || 1)) * 100));
        const isLight = CLR.bg === "#ffffff" || CLR.bg === "#f8fafc";
        const trackBg = isLight ? "rgba(0, 0, 0, 0.08)" : "rgba(255, 255, 255, 0.15)";
        return (
          <div className="relative flex items-center py-1">
            <input
              type="range" min={min} max={max} step={step} value={value}
              onChange={e => onChange(parseFloat(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{
                accentColor: CLR.accent,
                color: CLR.accent,
                background: `linear-gradient(to right, ${CLR.accent} 0%, ${CLR.accent} ${pct}%, ${trackBg} ${pct}%, ${trackBg} 100%)`,
              }}
            />
          </div>
        );
      })()}
    </div>
  );
}

function StepBtn({ onClick, disabled, label }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      onMouseDown={e => e.preventDefault()}
      className="flex items-center justify-center w-6 h-6 text-sm font-bold select-none transition-colors"
      style={{ background: "transparent", color: disabled ? CLR.border : CLR.muted, cursor: disabled ? "not-allowed" : "pointer" }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.color = CLR.text; }}
      onMouseLeave={e => { if (!disabled) e.currentTarget.style.color = CLR.muted; }}
    >{label}</button>
  );
}

function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
function fmt(n, step) {
  if (typeof n !== "number" || isNaN(n)) return "0";
  const d = step < 1 ? Math.max(0, -Math.floor(Math.log10(step))) : 0;
  return n.toFixed(d);
}
