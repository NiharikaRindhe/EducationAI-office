import { motion } from "framer-motion";
import { CLR, MISSION, BOUNDARY } from "../constants/soundConstants";

export default function SoundTelemetry({ telemetry, sonarGuess, setSonarGuess, onSonarSubmit }) {
  const {
    wavelength = 0,
    v = 343,
    freq = 3.0,
    period = 0.333,
    omega = 18.85,
    k = 0.05,
    nodes = 3,
    totalSpatialSpanMeters = 171.5,
    tempC = 20,
    mediumKey = "gas",
    density = 1.2,
    boundary = BOUNDARY.ABSORB,
    tEcho = null,
    mission = MISSION.FREE,
    matchPct = 0,
    matchWon = false,
    cancelRms = 1,
    cancelWon = false,
    sonarTof = 0,
  } = telemetry;

  const isRigid = boundary === BOUNDARY.RIGID;
  const isDark = CLR.bg !== "#ffffff" && CLR.bg !== "#f8fafc";
  const mediumLabel = mediumKey === "gas" ? "Gas (Air)" : mediumKey === "liquid" ? "Liquid (H₂O)" : "Solid (Iron)";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-0.5">
        <p className="text-sm font-semibold" style={{ color: CLR.muted }}>
          Telemetry &amp; Spatial Dynamics
        </p>
        {mission !== MISSION.FREE && (
          <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${
            matchWon || cancelWon 
              ? (isDark ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-emerald-50 border-emerald-300 text-emerald-700")
              : (isDark ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300" : "bg-cyan-50 border-cyan-300 text-cyan-700")
          }`}>
            Mission: {mission}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
        {/* CARD 1: WAVE CHARACTERISTICS (Class 9 NCERT) */}
        <div className="flex flex-col gap-1.5 rounded-xl p-3 border shadow-sm"
          style={{ background: CLR.panel, borderColor: CLR.border }}>
          <div className="flex items-center justify-between pb-1 border-b" style={{ borderColor: CLR.border + "88" }}>
            <span className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-cyan-400" : "text-cyan-700"}`}>
              Wave Characteristics
            </span>
            <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded border ${
              isDark ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/20" : "bg-cyan-50 text-cyan-700 border-cyan-200"
            }`}>
              v = λ × f
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div>
              <p className="text-xs font-medium" style={{ color: CLR.muted }}>Wavelength (λ)</p>
              <p className="text-sm font-mono font-bold" style={{ color: CLR.text }}>{wavelength.toFixed(2)} m</p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: CLR.muted }}>Speed of Sound (v)</p>
              <p className="text-sm font-mono font-bold" style={{ color: CLR.text }}>{v.toFixed(0)} m/s</p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: CLR.muted }}>Frequency (f)</p>
              <p className="text-sm font-mono font-bold" style={{ color: CLR.text }}>{freq.toFixed(1)} Hz</p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: CLR.muted }}>Time Period (T = 1/f)</p>
              <p className="text-sm font-mono font-bold" style={{ color: CLR.text }}>
                {period >= 1 ? `${period.toFixed(2)} s` : `${(period * 1000).toFixed(1)} ms`}
              </p>
            </div>
          </div>
        </div>

        {/* CARD 2: MEDIUM & ECHO (Class 9 NCERT) */}
        <div className="flex flex-col gap-1.5 rounded-xl p-3 border shadow-sm"
          style={{ background: CLR.panel, borderColor: CLR.border }}>
          <div className="flex items-center justify-between pb-1 border-b" style={{ borderColor: CLR.border + "88" }}>
            <span className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-amber-400" : "text-amber-700"}`}>
              Medium &amp; Echo (2d = v × t)
            </span>
            <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded border ${
              isDark ? "bg-amber-500/10 text-amber-300 border-amber-500/20" : "bg-amber-50 text-amber-800 border-amber-200"
            }`}>
              {mediumLabel}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div>
              <p className="text-xs font-medium" style={{ color: CLR.muted }}>Temperature (T)</p>
              <p className="text-sm font-mono font-bold" style={{ color: CLR.text }}>{tempC}°C</p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: CLR.muted }}>Sound Speed in Medium</p>
              <p className="text-sm font-mono font-bold" style={{ color: CLR.text }}>{v.toFixed(0)} m/s</p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: CLR.muted }}>Boundary Reflection</p>
              <p className="text-sm font-bold" style={{ color: CLR.text }}>
                {isRigid ? "Rigid Wall (Echo)" : "Absorbing Foam"}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: CLR.muted }}>Echo Return Time</p>
              <p className="text-sm font-mono font-bold" style={{ color: isRigid && tEcho !== null ? CLR.text : CLR.muted }}>
                {isRigid && tEcho !== null ? `${tEcho.toFixed(3)} s` : "No Echo"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SONAR guess field */}
      {mission === MISSION.SONAR && sonarTof > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-lg border p-3 mt-1"
          style={{ borderColor: CLR.sonar + "55", background: "rgba(105,255,71,0.04)" }}
        >
          <span className="text-xs font-medium shrink-0 text-slate-300">
            Your estimate:
          </span>
          <input
            type="text" inputMode="decimal" value={sonarGuess}
            onChange={e => setSonarGuess(e.target.value)}
            placeholder="distance (m)"
            className="flex-1 text-xs text-center rounded-md px-2 py-1 outline-none border"
            style={{ background: CLR.bg, borderColor: CLR.border, color: CLR.text }}
          />
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            onClick={onSonarSubmit}
            className="shrink-0 px-3 py-1 rounded-md text-xs font-semibold"
            style={{ background: CLR.sonar, color: "#0d1117" }}
          >
            Check
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
