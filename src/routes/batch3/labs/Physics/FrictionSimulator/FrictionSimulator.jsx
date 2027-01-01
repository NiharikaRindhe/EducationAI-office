import { useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, ArrowLeft, Layers, Info } from "lucide-react";
import { CLR, SURFACE_PRESETS, RAMP_LENGTH, applyFrictionTheme } from "./constants/frictionConstants";
import { useFrictionSimulation } from "./hooks/useFrictionSimulation";
import FrictionCanvas  from "./components/FrictionCanvas";
import TelemetryPanel  from "./components/TelemetryPanel";
import ControlPanel    from "./components/ControlPanel";

import FormulaOverlay from "../FormulaOverlay";

// ─── Left nav panel ───────────────────────────────────────────────────────────
function LeftPanel({
  simState, STATES,
  onRun, onPause, onResume, onReset,
  onBack, embedded,
  showVectors, setShowVectors,
  showGrid, setShowGrid,
  showFormulas, setShowFormulas,
  muS, muK, setMuS, setMuK,
}) {
  const isRunning = simState === STATES.KINETIC || simState === STATES.STATIC;
  const isPaused  = simState === STATES.PAUSED;
  const isDone    = simState === STATES.DONE;

  const statusLabel =
    simState === STATES.KINETIC ? "Sliding" :
    simState === STATES.STATIC  ? "At Rest" :
    simState === STATES.PAUSED  ? "Paused" :
    simState === STATES.DONE    ? "Finished" : "Ready";

  const statusColor =
    simState === STATES.KINETIC ? CLR.gravity :
    simState === STATES.STATIC  ? CLR.friction :
    simState === STATES.PAUSED  ? CLR.friction :
    simState === STATES.DONE    ? CLR.normal : CLR.border;

  return (
    <div
      className="phys-left w-48 shrink-0 flex flex-col border-r overflow-y-auto"
      style={{ background: CLR.panel, borderColor: CLR.border }}
    >
      {/* Identity */}
      <div className="px-4 pt-4 pb-3 border-b" style={{ borderColor: CLR.border }}>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "rgba(86,211,100,0.1)" }}>
            <Layers size={14} style={{ color: CLR.normal }} />
          </div>
          <div>
            <p className="text-xs font-bold leading-none" style={{ color: CLR.text }}>Friction</p>
            <p className="text-[11px] mt-0.5" style={{ color: CLR.muted }}>Incline Lab</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <motion.span
            animate={{ scale: simState === STATES.KINETIC ? [1, 1.4, 1] : 1 }}
            transition={{ repeat: simState === STATES.KINETIC ? Infinity : 0, duration: 0.8 }}
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: statusColor }}
          />
          <span className="text-[11px]" style={{ color: CLR.muted }}>{statusLabel}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-3 flex-1">
        {/* ── Actions ── */}
        <div className="flex flex-col gap-1.5">
          <p className="text-[11px] font-semibold tracking-wide" style={{ color: CLR.muted }}>actions</p>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={onRun} disabled={isRunning}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            style={{
              background: "#34d399",
              color: "#0d1117",
              border: "1px solid #34d399",
            }}>
            <Play size={12} fill="currentColor" /> run
          </motion.button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={isPaused ? onResume : onPause} disabled={!isRunning && !isPaused}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer"
            style={{
              borderColor: CLR.border,
              color: CLR.text,
              background: "transparent",
              opacity: !isRunning && !isPaused ? 0.38 : 1,
            }}>
            {isPaused ? <Play size={12} fill="currentColor" /> : <Pause size={12} />}
            {isPaused ? "resume" : "pause"}
          </motion.button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={onReset}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer"
            style={{ borderColor: CLR.border, color: CLR.muted, background: "transparent" }}>
            <RotateCcw size={12} /> reset
          </motion.button>
        </div>

        {/* ── Visualization ── */}
        <div className="flex flex-col gap-1.5">
          <p className="text-[11px] font-semibold tracking-wide" style={{ color: CLR.muted }}>view</p>
          {[
            { label: "force vectors", icon: <Layers size={12} />, val: showVectors, set: setShowVectors },
            { label: "info card", icon: <Info size={12} />, val: showFormulas, set: setShowFormulas },
          ].map(({ label, icon, val, set }) => (
            <button key={label} onClick={() => set(!val)}
              className="w-full flex items-center justify-between px-3 py-1.5 rounded-md text-xs border transition-all font-semibold cursor-pointer"
              style={{
                borderColor: val ? CLR.neon + "55" : CLR.border,
                background: val ? "rgba(57,211,83,0.07)" : "transparent",
                color: val ? CLR.neon : CLR.muted,
              }}>
              <span className="flex items-center gap-1.5">
                {icon}
                {label}
              </span>
              <span className="text-[11px] font-mono">{val ? "on" : "off"}</span>
            </button>
          ))}
        </div>

        {/* ── Complete Legend ── */}
        <div className="flex flex-col gap-1.5 pt-2 border-t" style={{ borderColor: CLR.border }}>
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold tracking-wide" style={{ color: CLR.muted }}>legend</p>
            <span className="text-[8.5px] font-mono opacity-50" style={{ color: CLR.muted }}>forces & guides</span>
          </div>
          <div className="flex flex-col gap-1.5">
            {[
              {
                label: "weight (mg)",
                indicator: <span className="w-3.5 h-0.5 rounded-full shrink-0" style={{ background: CLR.gravity }} />,
                desc: "gravity downward",
              },
              {
                label: "normal (n)",
                indicator: <span className="w-3.5 h-0.5 rounded-full shrink-0" style={{ background: CLR.normal }} />,
                desc: "surface contact",
              },
              {
                label: "friction (f)",
                indicator: <span className="w-3.5 h-0.5 rounded-full shrink-0" style={{ background: CLR.friction }} />,
                desc: "opposing motion",
              },
              {
                label: "critical angle (θc)",
                indicator: (
                  <span
                    className="w-3.5 h-0 shrink-0 border-b border-dashed"
                    style={{ borderColor: CLR.friction, borderWidth: "1.5px" }}
                  />
                ),
                desc: "slip threshold",
              },
              {
                label: "incline (θ)",
                indicator: <span className="w-3.5 h-0.5 rounded-full shrink-0" style={{ background: CLR.accent }} />,
                desc: "ramp slope",
              }
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between gap-1 text-[11px]" style={{ color: CLR.muted }}>
                <div className="flex items-center gap-1.5 min-w-0">
                  {item.indicator}
                  <span className="truncate">{item.label}</span>
                </div>
                <span className="text-[11px] opacity-60 shrink-0 text-right">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {!embedded && (
        <div className="px-3 py-3 border-t" style={{ borderColor: CLR.border }}>
          <motion.button whileHover={{ x: -2 }} whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer"
            style={{ color: CLR.muted, background: "rgba(139,148,158,0.06)" }}>
            <ArrowLeft size={13} /> back
          </motion.button>
        </div>
      )}
    </div>
  );
}

// ─── Orchestrator ─────────────────────────────────────────────────────────────
/* `theme` is optional: PhysicsHub renders this inside its own tabs and passes
   the hub's dark-mode flag down, while the standalone /batch3/labs/physics/*
   route renders it with no parent to inherit from and it reads the shared
   "physics-theme" key itself. Defaulted explicitly so the second case is a
   supported signature rather than a missing required prop. */
export default function FrictionSimulator({ embedded = false, theme = undefined }) {
  const navigate  = useNavigate();
  const canvasRef = useRef(null);

  const isDark = theme !== undefined ? theme : localStorage.getItem("physics-theme") !== "light";
  applyFrictionTheme(isDark);

  const [canvasSize,  setCanvasSize]  = useState({ w: 800, h: 480 });
  const [angle,       setAngleState]  = useState(30);
  const [mass,        setMassState]   = useState(5);
  const [muS,         setMuSState]    = useState(0.50);
  const [muK,         setMuKState]    = useState(0.30);
  const [rampLength,  setRampLenState]= useState(RAMP_LENGTH);
  const [showVectors, setShowVectors] = useState(true);
  const [showGrid,    setShowGrid]    = useState(true);
  const [showFormulas, setShowFormulas] = useState(true);

  const {
    telemetry, STATES, handleRun, handlePause, handleResume, handleReset,
    syncAngle, syncMuS, syncMuK, syncMass, syncRampLen, syncShowVec, syncShowGrid,
  } = useFrictionSimulation({ canvasRef, canvasSize });

  const slipAngle = (Math.atan(muS) * 180) / Math.PI;
  const simState  = telemetry.state;

  const setAngle   = useCallback((v) => { setAngleState(v);   syncAngle(v);   }, [syncAngle]);
  const setMass    = useCallback((v) => { setMassState(v);    syncMass(v);    }, [syncMass]);

  const setMuS = useCallback((v) => {
    const val = Number(v);
    setMuSState(val);
    syncMuS(val);
    setMuKState((prevUk) => {
      const nextUk = Math.min(prevUk, val);
      if (nextUk !== prevUk) {
        syncMuK(nextUk);
      }
      return nextUk;
    });
  }, [syncMuS, syncMuK]);

  const setMuK = useCallback((v) => {
    const val = Number(v);
    setMuKState(val);
    syncMuK(val);
    setMuSState((prevUs) => {
      const nextUs = Math.max(prevUs, val);
      if (nextUs !== prevUs) {
        syncMuS(nextUs);
      }
      return nextUs;
    });
  }, [syncMuS, syncMuK]);

  const setRampLen = useCallback((v) => { setRampLenState(v); syncRampLen(v); }, [syncRampLen]);
  const handleShowVectors = useCallback((v) => { setShowVectors(v); syncShowVec(v);  }, [syncShowVec]);
  const handleShowGrid    = useCallback((v) => { setShowGrid(v);    syncShowGrid(v); }, [syncShowGrid]);

  return (
    <div className="physics-lab flex h-full w-full min-h-0 overflow-hidden" data-module="physics" style={{ background: CLR.bg, fontFamily: "var(--font-display)" }}>

      {/* LEFT */}
      <LeftPanel
        simState={simState} STATES={STATES}
        onRun={handleRun} onPause={handlePause} onResume={handleResume} onReset={handleReset}
        onBack={() => navigate(-1)} embedded={embedded}
        showVectors={showVectors} setShowVectors={handleShowVectors}
        showGrid={showGrid} setShowGrid={handleShowGrid}
        showFormulas={showFormulas} setShowFormulas={setShowFormulas}
        muS={muS} muK={muK} setMuS={setMuS} setMuK={setMuK}
      />

      {/* CENTER */}
      <div className="phys-main flex flex-col flex-1 min-w-0 p-3 gap-2 relative">
        <FormulaOverlay
          type="friction"
          isOpen={showFormulas}
          onClose={() => setShowFormulas(false)}
          data={{ angle, mass, muS, muK, gravity: 9.81, telemetry }}
          theme={isDark ? "dark" : "light"}
        />
        <FrictionCanvas canvasRef={canvasRef} canvasSize={canvasSize} onResize={setCanvasSize} showVectors={showVectors} />
        <TelemetryPanel telemetry={telemetry} slipAngle={slipAngle} STATES={STATES} />
      </div>

      {/* RIGHT */}
      <ControlPanel
        angle={angle}         setAngle={setAngle}
        mass={mass}           setMass={setMass}
        muS={muS}             setMuS={setMuS}
        muK={muK}             setMuK={setMuK}
        rampLength={rampLength} setRampLen={setRampLen}
        showVectors={showVectors} setShowVectors={handleShowVectors}
        showGrid={showGrid}       setShowGrid={handleShowGrid}
        onRun={handleRun} onPause={handlePause} onResume={handleResume} onReset={handleReset}
        simState={simState} STATES={STATES}
      />
    </div>
  );
}
