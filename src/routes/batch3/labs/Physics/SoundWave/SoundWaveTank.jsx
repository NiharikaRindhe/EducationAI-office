import { useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, ArrowLeft, Waves, Info, Square } from "lucide-react";
import {
  DEFAULT_FREQ, DEFAULT_AMP, DEFAULT_PHASE_DEG, DEFAULT_TEMP_C,
  MEDIUM_PRESETS, BOUNDARY, CLR, applySoundTheme, computeSpeedOfSound,
} from "./constants/soundConstants";
import { useSoundSimulation } from "./hooks/useSoundSimulation";
import SoundCanvas       from "./components/SoundCanvas";
import SoundTelemetry    from "./components/SoundTelemetry";
import SoundControlPanel from "./components/SoundControlPanel";

import FormulaOverlay from "../FormulaOverlay";

// ─── Left nav panel ───────────────────────────────────────────────────────────
function LeftPanel({
  running, onPlay, onPause, onReset,
  onBack, embedded,
  medium, setMedium,
  temp,
  boundary, setBoundary,
  showFormulas, setShowFormulas,
  isDark: isDarkProp,
}) {
  const isDark = isDarkProp !== undefined ? isDarkProp : (CLR.bg !== "#ffffff" && CLR.bg !== "#f8fafc");
  const isRigid = boundary === BOUNDARY.RIGID;
  return (
    <div
      className="phys-left w-48 shrink-0 flex flex-col border-r overflow-y-auto"
      style={{ background: CLR.panel, borderColor: CLR.border }}
    >
      {/* Identity */}
      <div className="px-4 pt-4 pb-3 border-b" style={{ borderColor: CLR.border }}>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "rgba(0,229,255,0.1)" }}>
            <Waves size={14} style={{ color: CLR.wave }} />
          </div>
          <div>
            <p className="text-xs font-bold leading-none" style={{ color: CLR.text }}>Sound</p>
            <p className="text-[11px] mt-0.5" style={{ color: CLR.muted }}>Wave Tank</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <motion.span
            animate={{ scale: running ? [1, 1.4, 1] : 1, opacity: running ? [1, 0.5, 1] : 0.4 }}
            transition={{ repeat: running ? Infinity : 0, duration: 0.9 }}
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: running ? CLR.wave : CLR.border }}
          />
          <span className="text-[11px]" style={{ color: CLR.muted }}>
            {running ? "Transmitting" : "Stopped"}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-3 flex-1">
        {/* ── Actions ── */}
        <div className="flex flex-col gap-1.5">
          <p className="text-[11px] font-semibold tracking-wide" style={{ color: CLR.muted }}>Actions</p>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={onPlay} disabled={running}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer shadow-xs"
            style={{
              background: running ? (isDark ? "rgba(0,229,255,0.12)" : "rgba(8,145,178,0.12)") : CLR.wave,
              color: running ? CLR.wave : (isDark ? "#0d1117" : "#ffffff"),
              border: running ? `1px solid ${CLR.wave}` : "none",
              opacity: running ? 0.65 : 1,
            }}>
            <Play size={12} fill="currentColor" /> Transmit
          </motion.button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={onPause} disabled={!running}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors"
            style={{
              borderColor: running ? (isDark ? "rgba(248,113,113,0.4)" : "rgba(239,68,68,0.3)") : CLR.border,
              color: running ? (isDark ? "#f87171" : "#dc2626") : CLR.muted,
              background: running ? (isDark ? "rgba(239,68,68,0.1)" : "rgba(239,68,68,0.08)") : "transparent",
              opacity: !running ? 0.38 : 1,
            }}>
            <Square size={11} fill="currentColor" /> Stop
          </motion.button>
        </div>

        {/* ── View ── */}
        <div className="flex flex-col gap-1.5">
          <p className="text-[11px] font-semibold tracking-wide" style={{ color: CLR.muted }}>View</p>
          <button
            onClick={() => setShowFormulas(!showFormulas)}
            className="w-full flex items-center justify-between px-3 py-1.5 rounded-md text-xs border transition-all cursor-pointer"
            style={{
              borderColor: showFormulas ? CLR.wave + "55" : CLR.border,
              background: showFormulas ? (isDark ? "rgba(0,229,255,0.07)" : "rgba(8,145,178,0.08)") : "transparent",
              color: showFormulas ? CLR.wave : CLR.muted,
            }}>

            <div className="flex items-center gap-1.5">
              <Info size={12} />
              <span>Info Card</span>
            </div>
            <span className="text-[11px] font-mono">{showFormulas ? "On" : "Off"}</span>
          </button>
        </div>

        {/* ── Medium Speed Card ── */}
        {(() => {
          const medColor = isDark 
            ? (MEDIUM_PRESETS[medium]?.color || CLR.wave) 
            : (medium === "gas" ? "#475569" : medium === "liquid" ? "#0284c7" : "#b45309");
          return (
            <div className="flex flex-col gap-1.5 pt-2 border-t" style={{ borderColor: CLR.border }}>
              <p className="text-[11px] font-semibold tracking-wide" style={{ color: CLR.muted }}>Medium Speed (v)</p>
              <div
                className="p-2.5 rounded-lg border flex flex-col gap-1"
                style={{
                  borderColor: medColor + "40",
                  background: medColor + "12",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold" style={{ color: CLR.text }}>
                    {MEDIUM_PRESETS[medium]?.icon} {medium.charAt(0).toUpperCase() + medium.slice(1)}
                  </span>
                  <span className="text-xs font-mono font-bold" style={{ color: medColor }}>
                    {computeSpeedOfSound(medium, temp)} m/s
                  </span>
                </div>
                <p className="text-[11px]" style={{ color: CLR.muted }}>
                  at {temp}°C
                </p>
              </div>
            </div>
          );
        })()}

      </div>

      {!embedded && (
        <div className="px-3 py-3 border-t" style={{ borderColor: CLR.border }}>
          <motion.button whileHover={{ x: -2 }} whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer"
            style={{ color: CLR.muted, background: "rgba(139,148,158,0.06)" }}>
            <ArrowLeft size={13} /> Back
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
export default function SoundWaveTank({ embedded = false, theme = undefined }) {
  const navigate  = useNavigate();
  const tankRef   = useRef(null);
  const graphRef  = useRef(null);

  const isDark = theme !== undefined ? theme : localStorage.getItem("physics-theme") !== "light";
  applySoundTheme(isDark);

  const [canvasSize,  setCanvasSize]  = useState({ w: 800, h: 480 });
  const [freq,        setFreqState]   = useState(DEFAULT_FREQ);
  const [amp,         setAmpState]    = useState(DEFAULT_AMP);
  const [phase,       setPhaseState]  = useState(DEFAULT_PHASE_DEG);
  const [temp,        setTempState]   = useState(DEFAULT_TEMP_C);
  const [medium,      setMediumState] = useState("gas");
  const [boundary,    setBoundaryState] = useState(BOUNDARY.ABSORB);
  const [showFormulas, setShowFormulas] = useState(true);

  const {
    telemetry, handlePlay, handlePause, handleReset,
    syncFreq, syncAmp, syncPhase, syncMedium, syncTemp, syncBoundary,
  } = useSoundSimulation({ tankCanvasRef: tankRef, graphCanvasRef: graphRef, canvasSize, isDark });

  const setFreq     = useCallback((v) => { setFreqState(v);       syncFreq(v);     }, [syncFreq]);
  const setAmp      = useCallback((v) => { setAmpState(v);        syncAmp(v);      }, [syncAmp]);
  const setPhase    = useCallback((v) => { setPhaseState(v);      syncPhase(v);    }, [syncPhase]);
  const setTemp     = useCallback((v) => { setTempState(v);       syncTemp(v);     }, [syncTemp]);
  const setMedium   = useCallback((v) => { setMediumState(v);     syncMedium(v);   }, [syncMedium]);
  const setBoundary = useCallback((v) => { setBoundaryState(v);   syncBoundary(v); }, [syncBoundary]);

  const handleFullReset = useCallback(() => {
    handleReset();
  }, [handleReset]);

  return (
    <div className="physics-lab flex h-full w-full min-h-0 overflow-hidden" data-module="physics" style={{ background: CLR.bg, fontFamily: "var(--font-display)" }}>

      {/* LEFT */}
      <LeftPanel
        running={telemetry.running}
        onPlay={handlePlay} onPause={handlePause} onReset={handleFullReset}
        onBack={() => navigate(-1)} embedded={embedded}
        medium={medium} setMedium={setMedium}
        temp={temp}
        boundary={boundary} setBoundary={setBoundary}
        showFormulas={showFormulas} setShowFormulas={setShowFormulas}
        isDark={isDark}
      />

      {/* CENTER */}
      <div className="phys-main flex flex-col flex-1 min-w-0 p-3 gap-2 relative">
        <FormulaOverlay
          type="sound"
          isOpen={showFormulas}
          onClose={() => setShowFormulas(true)}
          data={{ freq, amp, phase, temp, medium, telemetry }}
          theme={isDark ? "dark" : "light"}
        />
        <SoundCanvas
          tankRef={tankRef} graphRef={graphRef}
          tankSize={canvasSize} graphSize={canvasSize}
          onResize={setCanvasSize}
        />
        <SoundTelemetry telemetry={telemetry} />
      </div>

      {/* RIGHT */}
      <SoundControlPanel
        freq={freq}       setFreq={setFreq}
        amp={amp}         setAmp={setAmp}
        phase={phase}     setPhase={setPhase}
        temp={temp}       setTemp={setTemp}
        medium={medium}   setMedium={setMedium}
        boundary={boundary} setBoundary={setBoundary}
        running={telemetry.running}
        onPlay={handlePlay} onPause={handlePause} onReset={handleFullReset}
      />
    </div>
  );
}
