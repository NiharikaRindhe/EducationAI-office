import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, BarChart2, Activity, Zap, Flame, Info } from "lucide-react";
import { CLR } from "../constants/frictionConstants";

// ─── Single metric card component ─────────────────────────────────────────────
function MetricItem({ label, value, unit, accent, subtitle }) {
  return (
    <div
      className="flex flex-col gap-0.5 rounded-lg p-2.5 border transition-all"
      style={{ background: CLR.bg, borderColor: CLR.border }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
        <span
          className="text-xs font-medium leading-tight"
          style={{ color: CLR.muted }}
        >
          {label}
        </span>
        {subtitle && (
          <span className="text-[11px] font-mono font-semibold" style={{ color: CLR.muted }}>{subtitle}</span>
        )}
      </div>
      <span
        className="text-base font-mono font-bold tabular-nums leading-tight mt-1"
        style={{ color: CLR.text }}
      >
        {value}
        {unit && (
          <span className="text-xs font-normal ml-1" style={{ color: CLR.muted }}>
            {unit}
          </span>
        )}
      </span>
    </div>
  );
}

// ─── Compact metric item for collapsed view ──────────────────────────────────
function CompactMetric({ label, value, unit }) {
  return (
    <div
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs"
      style={{ background: CLR.bg, borderColor: CLR.border }}
    >
      <span className="text-xs font-medium" style={{ color: CLR.muted }}>
        {label}:
      </span>
      <span className="font-mono font-bold tabular-nums" style={{ color: CLR.text }}>
        {value}
      </span>
      {unit && (
        <span className="text-[11px] ml-0.5" style={{ color: CLR.muted }}>
          {unit}
        </span>
      )}
    </div>
  );
}

/**
 * TelemetryPanel
 *
 * 3 Primary Scannable Cards:
 *   1. Motion & Kinematics (Acceleration, Final/Max Speed, Elapsed Time, Distance)
 *   2. Force Dynamics (Net Force, Active Friction, optional Static Weight/Normal)
 *   3. Energy & Analysis (Kinetic Energy, Friction Heat Loss, Ideal Speed, Efficiency)
 */
export default function TelemetryPanel({ telemetry, slipAngle, STATES }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showStaticForces, setShowStaticForces] = useState(false);

  const {
    state, speed, maxSpeed, acceleration, elapsed, distance,
    fGravity, fNormal, fFriction, fNet,
    kineticEnergy, workByGravity, workByFriction,
    efficiency: telEfficiency, vTheory, vActual,
  } = telemetry;

  const isDark = CLR.bg !== "#ffffff" && CLR.bg !== "#f8fafc";

  const isDone = state === STATES.DONE || state === "Finished";
  const isSliding = state === STATES.KINETIC;
  const isStatic = state === STATES.STATIC;
  const isPaused = state === STATES.PAUSED;

  // ── State label + color ───────────────────────────────────────────────────
  const stateLabel =
    isSliding ? "Kinetic — Sliding"
    : isStatic ? "Static — At Rest"
    : isPaused ? "Paused"
    : isDone   ? "Reached Bottom ✓"
    : "Idle";

  const stateColor =
    isSliding ? CLR.accent
    : isStatic ? CLR.friction
    : isPaused ? CLR.friction
    : isDone   ? CLR.neon
    : CLR.muted;

  // ── Energy & Efficiency Calculations ─────────────────────────────────────
  const efficiency = telEfficiency !== undefined
    ? telEfficiency
    : (workByGravity > 0 ? Math.min(100, Math.max(0, (kineticEnergy / workByGravity) * 100)) : 0);

  const actualMaxSpeed = maxSpeed || speed || 0;

  return (
    <div
      className="rounded-xl border p-3 shadow-xs transition-all flex flex-col gap-2 shrink-0"
      style={{
        background: CLR.panel,
        borderColor: CLR.border,
      }}
    >
      {/* ── Top Bar: State summary + quick metrics ── */}
      <div className="flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-3 overflow-hidden flex-1">
          {/* Status pill */}
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="w-2 h-2 rounded-full inline-block shrink-0"
              style={{ background: stateColor }}
            />
            <span
              className="font-display text-sm font-bold tracking-tight whitespace-nowrap"
              style={{ color: CLR.text }}
            >
              {stateLabel}
            </span>
          </div>

          {/* Slip-angle indicator badge */}
          <span
            className="text-xs font-mono px-2 py-0.5 rounded-full border shrink-0 hidden sm:inline-block"
            style={{
              borderColor: CLR.border,
              color: CLR.muted,
              background: CLR.bg,
            }}
          >
            θc = {slipAngle.toFixed(1)}°
          </span>

          {/* Compact metrics strip — visible when collapsed */}
          <AnimatePresence>
            {!isExpanded && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-2 overflow-x-auto no-scrollbar"
              >
                <CompactMetric label="Speed" value={speed.toFixed(2)} unit="m/s" accent={CLR.accent} />
                <CompactMetric label="Accel" value={acceleration.toFixed(2)} unit="m/s²" accent={CLR.accent} />
                <CompactMetric label="Net Force" value={fNet.toFixed(1)} unit="N" accent={fNet > 0.1 ? (isDark ? "#f47067" : "#dc2626") : CLR.muted} />
                <CompactMetric label="Kinetic Energy" value={`${kineticEnergy.toFixed(1)}`} unit="J" accent={CLR.neon} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all shrink-0 cursor-pointer"
          style={{
            borderColor: CLR.border,
            color: CLR.text,
            background: CLR.bg,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = CLR.accent;
            e.currentTarget.style.color = CLR.accent;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = CLR.border;
            e.currentTarget.style.color = CLR.text;
          }}
        >
          <span>{isExpanded ? "Hide Details" : "Show Details"}</span>
          {isExpanded ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
        </button>
      </div>

      {/* ── 3 Primary Scannable Cards (Expanded) ────────────────────────────── */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="phys-cards pt-3 border-t grid grid-cols-3 gap-3 mt-1" style={{ borderColor: CLR.border }}>
              
              {/* ── CARD 1: Motion & Kinematics ── */}
              <div className="flex flex-col gap-2 rounded-xl p-3 border" style={{ background: CLR.bg, borderColor: CLR.border }}>
                <div className="flex items-center justify-between border-b pb-1.5" style={{ borderColor: CLR.border }}>
                  <span className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-cyan-400" : "text-cyan-700"}`}>
                    <Activity size={14} /> Motion &amp; Kinematics
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border" style={{ color: stateColor, borderColor: stateColor + "44", background: stateColor + "14" }}>
                    {stateLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-1">
                  <MetricItem
                    label="Acceleration (a)"
                    value={acceleration.toFixed(3)}
                    unit="m/s²"
                    accent={CLR.accent}
                  />

                  {/* Dynamic Speed Field: Highlights Final Speed when finished */}
                  {isDone ? (
                    <MetricItem
                      label="Final Speed (v_max)"
                      value={actualMaxSpeed.toFixed(2)}
                      unit="m/s"
                      accent={CLR.neon}
                      subtitle="At the bottom"
                    />
                  ) : (
                    <MetricItem
                      label="Current Speed (v)"
                      value={speed.toFixed(2)}
                      unit="m/s"
                      accent={CLR.accent}
                      subtitle={`Max: ${actualMaxSpeed.toFixed(2)}`}
                    />
                  )}

                  <MetricItem
                    label="Elapsed Time (t)"
                    value={elapsed.toFixed(2)}
                    unit="s"
                    accent={CLR.muted}
                  />

                  <MetricItem
                    label="Displacement (d)"
                    value={distance.toFixed(2)}
                    unit="m"
                    accent={CLR.muted}
                  />
                </div>
              </div>

              {/* ── CARD 2: Force Dynamics ── */}
              <div className="flex flex-col gap-2 rounded-xl p-3 border" style={{ background: CLR.bg, borderColor: CLR.border }}>
                <div className="flex items-center justify-between border-b pb-1.5" style={{ borderColor: CLR.border }}>
                  <span className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-amber-400" : "text-amber-700"}`}>
                    <Zap size={14} /> Force Dynamics
                  </span>
                  {/* <button
                    onClick={() => setShowStaticForces(!showStaticForces)}
                    className={`text-[11px] font-medium transition-colors flex items-center gap-1 cursor-pointer ${isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"}`}
                  >
                    <Info size={11} /> {showStaticForces ? "Hide mg & N" : "Show mg & N"}
                  </button> */}
                </div>

                <div className="grid grid-cols-2 gap-2 mt-1">
                  <MetricItem
                    label="Net Force (F_net)"
                    value={fNet.toFixed(1)}
                    unit="N"
                    accent={fNet > 0.1 ? (isDark ? "#f47067" : "#dc2626") : CLR.muted}
                    subtitle="Driver"
                  />

                  <MetricItem
                    label="Friction (f)"
                    value={fFriction.toFixed(1)}
                    unit="N"
                    accent={CLR.friction}
                    subtitle={fNet > 0.05 || isSliding || isDone ? "Kinetic" : "Static"}
                  />
                    
                      <MetricItem
                        label="Weight (mg)"
                        value={fGravity.toFixed(1)}
                        unit="N"
                        accent={CLR.muted}
                      />
                      <MetricItem
                        label="Normal (N)"
                        value={fNormal.toFixed(1)}
                        unit="N"
                        accent={CLR.muted}
                      />
                </div>
              </div>

              {/* ── CARD 3: Work & Energy (Class 9 NCERT) ── */}
              <div className="flex flex-col gap-2 rounded-xl p-3 border" style={{ background: CLR.bg, borderColor: CLR.border }}>
                <div className="flex items-center justify-between border-b pb-1.5" style={{ borderColor: CLR.border }}>
                  <span className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-emerald-400" : "text-emerald-700"}`}>
                    <Flame size={14} /> Work &amp; Energy
                  </span>
                  <span className={`text-[11px] font-mono font-bold ${isDark ? "text-emerald-400" : "text-emerald-700"}`}>
                    W = F × d
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-1">
                  <MetricItem
                    label="Kinetic Energy (E_k)"
                    value={kineticEnergy.toFixed(2)}
                    unit="J"
                    accent={CLR.accent}
                    subtitle="½ mv²"
                  />

                  <MetricItem
                    label="Work by Gravity (W_g)"
                    value={workByGravity.toFixed(2)}
                    unit="J"
                    accent={CLR.accent}
                    subtitle="mgh"
                  />

                  <MetricItem
                    label="Work vs Friction (W_f)"
                    value={workByFriction.toFixed(2)}
                    unit="J"
                    accent={CLR.friction}
                    subtitle="Heat loss"
                  />

                  <MetricItem
                    label="Net Work Done (W_net)"
                    value={(workByGravity - workByFriction).toFixed(2)}
                    unit="J"
                    accent={CLR.neon}
                    subtitle="ΔE_k"
                  />
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

