import { motion } from "framer-motion";
import { Target, Activity, Zap, Compass, Wind, ShieldAlert, Sparkles } from "lucide-react";
import { CLR } from "../constants/physicsConstants";

function formatEnergy(valueJ) {
  if (valueJ === undefined || valueJ === null || isNaN(valueJ)) return { val: "0.0", unit: "J" };
  if (Math.abs(valueJ) >= 1000) {
    return { val: (valueJ / 1000).toFixed(2), unit: "kJ" };
  }
  return { val: valueJ.toFixed(1), unit: "J" };
}

/**
 * MetricCell component for clean, aligned key-value display.
 */
function MetricCell({ label, value, unit, accent }) {
  return (
    <div
      className="flex flex-col 2xl:flex-row 2xl:items-center 2xl:justify-between gap-0.5 py-1.5 px-2.5 rounded-lg transition-colors border min-w-0"
      style={{ background: CLR.bg, borderColor: CLR.border }}
    >
      <span className="text-xs font-medium leading-tight" style={{ color: CLR.muted }}>
        {label}
      </span>
      <div className="font-mono font-bold text-sm sm:text-base tabular-nums whitespace-nowrap leading-tight" style={{ color: CLR.text }}>
        {value}
        <span className="text-xs font-normal ml-1" style={{ color: CLR.muted }}>
          {unit}
        </span>
      </div>
    </div>
  );
}

/**
 * TelemetryCard wrapper component.
 */
function TelemetrySubCard({ title, icon: Icon, badge, accent, children }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-2 rounded-2xl p-3.5 border backdrop-blur-md shadow-xs flex-1 min-w-0"
      style={{
        background: CLR.panel,
        borderColor: CLR.border,
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.025), 0 8px 24px rgba(15, 23, 42, 0.025)",
      }}
    >
      {/* Sub-card Header */}
      <div className="flex items-center justify-between pb-2 border-b" style={{ borderColor: CLR.border + "88" }}>
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: `${accent}18`, color: accent }}
          >
            <Icon size={14} />
          </div>
          <span className="font-display text-sm font-bold tracking-tight" style={{ color: CLR.text }}>
            {title}
          </span>
        </div>
        {badge && (
          <span
            className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full border"
            style={{
              background: `${accent}10`,
              borderColor: `${accent}40`,
              color: accent,
            }}
          >
            {badge}
          </span>
        )}
      </div>

      {/* Grid of Metrics */}
      <div className="grid grid-cols-2 gap-1.5 flex-1">
        {children}
      </div>
    </motion.div>
  );
}

/**
 * Three-Card Telemetry Panel below the Canvas Viewport.
 */
export default function TelemetryBar({ telemetry, gravity }) {
  const tel = telemetry || {};
  const isDark = CLR.bg !== "#ffffff" && CLR.bg !== "#f8fafc";

  const ekFormatted = formatEnergy(tel.ek);
  const epFormatted = formatEnergy(tel.ep);
  const qDragFormatted = formatEnergy(tel.qDrag);

  const statusText = tel.status === "flying" ? "In Flight" : tel.status === "landed" ? "Landed" : tel.status === "paused" ? "Paused" : "Preview";

  return (
    <div className="phys-cards grid grid-cols-3 gap-3 w-full">

      {/* CARD 1: TRAJECTORY STATS */}
      <TelemetrySubCard
        title="Trajectory Stats"
        icon={Target}
        badge={statusText}
        accent={CLR.accent}
      >
        <MetricCell
          label="Max Height (H)"
          value={(tel.status === "idle" ? 0 : (tel.maxHeight ?? 0)).toFixed(1)}
          unit="m"
          accent={CLR.apex}
        />
        <MetricCell
          label="Flight Time (T)"
          value={(tel.status === "idle" ? 0 : (tel.time ?? tel.tFlightTotal ?? 0)).toFixed(2)}
          unit="s"
          accent={CLR.accent}
        />
        <MetricCell
          label="Time to Apex (t_apex)"
          value={(tel.status === "idle" ? 0 : (tel.tApex ?? 0)).toFixed(2)}
          unit="s"
          accent={CLR.accent}
        />
        <MetricCell
          label="Final Range (R)"
          value={(tel.status === "idle" ? 0 : (tel.range !== null && tel.range !== undefined ? tel.range : tel.x ?? 0)).toFixed(1)}
          unit="m"
          accent={CLR.neon}
        />
      </TelemetrySubCard>

      {/* CARD 2: LIVE VECTOR DYNAMICS */}
      <TelemetrySubCard
        title="Live Vector Dynamics"
        icon={Activity}
        badge={`g = ${gravity.toFixed(2)} m/s²`}
        accent={CLR.velTotal}
      >
        <MetricCell
          label="Horizontal (v_x)"
          value={(tel.vx ?? 0).toFixed(1)}
          unit="m/s"
          accent={CLR.velX}
        />
        <MetricCell
          label="Vertical (v_y)"
          value={(tel.vy ?? 0).toFixed(1)}
          unit="m/s"
          accent={CLR.velY}
        />
        <MetricCell
          label="Net Speed (v)"
          value={(tel.speed ?? 0).toFixed(1)}
          unit="m/s"
          accent={CLR.velTotal}
        />
        <MetricCell
          label="Impact Angle (θ)"
          value={(tel.impactAngle ?? 0).toFixed(1)}
          unit="°"
          accent={isDark ? "#a78bfa" : "#7c3aed"}
        />
      </TelemetrySubCard>

      {/* CARD 3: WORK & CONSERVATION OF ENERGY (Class 9 NCERT) */}
      <TelemetrySubCard
        title="Energy & Conservation"
        icon={Zap}
        badge={tel.qDrag > 0 ? "Drag Active" : "E_total Conserved"}
        accent={CLR.accent}
      >
        <MetricCell
          label="Kinetic (E_k)"
          value={ekFormatted.val}
          unit={ekFormatted.unit}
          accent={CLR.accent}
        />
        <MetricCell
          label="Potential (E_p)"
          value={epFormatted.val}
          unit={epFormatted.unit}
          accent={CLR.apex}
        />
        <MetricCell
          label="Total Energy (E)"
          value={formatEnergy((tel.ek ?? 0) + (tel.ep ?? 0)).val}
          unit={formatEnergy((tel.ek ?? 0) + (tel.ep ?? 0)).unit}
          accent={CLR.neon}
        />
        <MetricCell
          label="Air Drag Loss (Q)"
          value={qDragFormatted.val}
          unit={qDragFormatted.unit}
          accent={tel.qDrag > 0 ? (isDark ? "#f47067" : "#dc2626") : CLR.muted}
        />
      </TelemetrySubCard>

    </div>
  );
}
