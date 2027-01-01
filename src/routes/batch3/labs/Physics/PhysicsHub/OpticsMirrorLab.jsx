import { useRef, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Aperture, Sliders, Info } from "lucide-react";
import { CLR } from "./constants/hubConstants";
import { CLR_O, OPTIC_MODES, COMPONENTS, EYE_DEFECTS, applyOpticsTheme } from "./constants/opticsConstants";
import { useOpticsLab } from "./hooks/useOpticsLab";
import LabCanvas    from "./components/LabCanvas";
import HubSection   from "./components/HubSection";
import HubSliderRow from "./components/HubSliderRow";

import FormulaOverlay from "../FormulaOverlay";

function TelCard({ label, value, unit }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl px-4 py-3 border shadow-xs"
      style={{ background: CLR_O.panel, borderColor: CLR_O.border }}>
      <span className="text-sm font-semibold" style={{ color: CLR_O.muted }}>{label}</span>
      <span className="text-base font-mono font-bold tabular-nums" style={{ color: CLR_O.text }}>
        {value}{unit && <span className="text-xs font-normal ml-1.5" style={{ color: CLR_O.muted }}>{unit}</span>}
      </span>
    </div>
  );
}

/* The bench is drawn at 10 pixels to the centimetre, which also makes the lens
   power right: f = 12 cm is 1 / 0.12 = 8.33 D. */
const cm = (px) => (px / 10).toFixed(1);

const COMPONENT_OPTIONS = [
  { key: COMPONENTS.CONCAVE_MIRROR, label: "Concave Mirror" },
  { key: COMPONENTS.CONVEX_MIRROR,  label: "Convex Mirror"  },
  { key: COMPONENTS.CONCAVE_LENS,   label: "Concave Lens"   },
  { key: COMPONENTS.CONVEX_LENS,    label: "Convex Lens"    },
];

// ─── Left panel ───────────────────────────────────────────────────────────────
function LeftPanel({ mode, setMode, OM, defect, setDefect, ED, component, setComponent, showFormulas, setShowFormulas, isDark }) {
  return (
    <div className="phys-left w-48 shrink-0 flex flex-col border-r overflow-y-auto"
      style={{ background: CLR.panel, borderColor: CLR.border }}>

      {/* Identity */}
      <div className="px-4 pt-4 pb-3 border-b" style={{ borderColor: CLR.border }}>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "rgba(227,179,65,0.1)" }}>
            <Aperture size={14} style={{ color: CLR.amber }} />
          </div>
          <div>
            <p className="text-xs font-bold leading-none" style={{ color: CLR.text }}>Optics</p>
            <p className="text-[11px] mt-0.5" style={{ color: CLR.muted }}>Mirror &amp; Eye Lab</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-3 flex-1">
        {/* Mode selector */}
        <div className="flex flex-col gap-1.5">
          <p className="text-[11px] font-semibold tracking-wide" style={{ color: CLR.muted }}>Mode</p>
          {[
            { id: OM.BENCH, label: "Ray Bench" },
            { id: OM.REFLECT_REFRACT, label: "Bending Light" },
            { id: OM.EYE,   label: "Eye Clinic" },
          ].map(m => (
            <button key={m.id} onClick={() => setMode(m.id)}
              className="w-full flex items-center px-3 py-2 rounded-lg text-xs font-semibold border transition-all"
              style={{
                borderColor: mode === m.id ? (isDark ? CLR.ray : "#0891b2") : CLR.border,
                background:  mode === m.id ? (isDark ? "rgba(0,229,255,0.08)" : "rgba(8,145,178,0.12)") : "transparent",
                color:       mode === m.id ? (isDark ? CLR.ray : "#0891b2") : CLR.muted,
              }}>
              {m.label}
            </button>
          ))}
        </div>

        {/* View toggle */}
        <div className="flex flex-col gap-1.5">
          <p className="text-[11px] font-semibold tracking-wide" style={{ color: CLR.muted }}>View</p>
          <button
            onClick={() => setShowFormulas(!showFormulas)}
            className="w-full flex items-center justify-between px-3 py-1.5 rounded-md text-xs border transition-all font-semibold"
            style={{
              borderColor: showFormulas ? (isDark ? CLR.ray + "55" : "#0284c7") : CLR.border,
              background: showFormulas ? (isDark ? "rgba(0,229,255,0.08)" : "rgba(14,165,233,0.1)") : "transparent",
              color: showFormulas ? (isDark ? CLR.ray : "#0284c7") : CLR.muted,
            }}>
            <span className="flex items-center gap-1.5">
              <Info size={12} /> Info Card
            </span>
            <span className="text-[11px] font-mono">{showFormulas ? "On" : "Off"}</span>
          </button>
        </div>

        {/* Component selector (bench mode) */}
        <AnimatePresence mode="wait">
          {mode === OM.BENCH && (
            <motion.div key="bench-nav"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col gap-1.5">
              <p className="text-[11px] font-semibold tracking-wide" style={{ color: CLR.muted }}>Component</p>
              {COMPONENT_OPTIONS.map(opt => (
                <button key={opt.key} onClick={() => setComponent(opt.key)}
                  className="w-full flex items-center px-3 py-1.5 rounded-md text-xs border transition-all text-left"
                  style={{
                    borderColor: component === opt.key ? (isDark ? CLR.ray : "#0891b2") : CLR.border,
                    background:  component === opt.key ? (isDark ? "rgba(0,229,255,0.07)" : "rgba(8,145,178,0.12)") : "transparent",
                    color:       component === opt.key ? (isDark ? CLR.ray : "#0891b2") : CLR.muted,
                  }}>
                  {opt.label}
                </button>
              ))}
            </motion.div>
          )}

          {/* Defect selector (eye mode) */}
          {mode === OM.EYE && (
            <motion.div key="eye-nav"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col gap-1.5">
              <p className="text-[11px] font-semibold tracking-wide" style={{ color: CLR.muted }}>Defect</p>
              {[
                { key: ED.MYOPIA,        label: "Myopia",       sub: "In front of retina" },
                { key: ED.HYPERMETROPIA, label: "Hypermetropia", sub: "Behind retina" },
              ].map(d => (
                <button key={d.key} onClick={() => setDefect(d.key)}
                  className="w-full flex flex-col items-start px-3 py-2 rounded-md border transition-all text-left"
                  style={{
                    borderColor: defect === d.key ? (isDark ? CLR_O.retina : "#dc2626") : CLR.border,
                    background:  defect === d.key ? (isDark ? "rgba(244,112,103,0.07)" : "rgba(220,38,38,0.08)") : "transparent",
                  }}>
                  <span className="text-xs font-semibold"
                    style={{ color: defect === d.key ? (isDark ? CLR_O.retina : "#dc2626") : CLR.text }}>{d.label}</span>
                  <span className="text-[11px]" style={{ color: CLR.muted }}>{d.sub}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimalistic Legend */}
        {mode === OM.BENCH && (
          <div className="flex flex-col gap-1.5 pt-2 border-t" style={{ borderColor: CLR.border }}>
            <p className="text-xs font-semibold" style={{ color: CLR.muted }}>Legend</p>
            <div className="flex flex-col gap-1.5">
              {[
                { color: CLR_O.ray, label: "Ray 1 (Parallel)" },
                { color: "#7dd3fc", label: component?.includes("mirror") ? "Ray 2 (Focal)" : "Ray 2 (Centre)" },
                { color: "#a78bfa", label: component?.includes("mirror") ? "Ray 3 (Curvature)" : "Ray 3 (Focal)" },
                { color: "rgba(148,163,184,0.7)", label: "Virtual Ray", dashed: true },
                { color: CLR_O.object, label: "Object" },
                { color: CLR_O.image, label: "Image" },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 text-xs font-medium" style={{ color: CLR.text }}>
                  {item.dashed ? (
                    <span className="w-3 h-0 border-t border-dashed shrink-0" style={{ borderColor: item.color }} />
                  ) : (
                    <span className="w-3 h-0.5 rounded-full shrink-0" style={{ background: item.color }} />
                  )}
                  <span className="truncate">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === OM.REFLECT_REFRACT && (
          <div className="flex flex-col gap-1.5 pt-2 border-t" style={{ borderColor: CLR.border }}>
            <p className="text-xs font-semibold" style={{ color: CLR.muted }}>Legend</p>
            <div className="flex flex-col gap-1.5">
              {[
                { color: CLR_O.incident, label: "Incident Ray" },
                { color: CLR_O.ray, label: "Reflected Ray" },
                { color: CLR_O.refracted, label: "Refracted Ray" },
                { color: "rgba(148,163,184,0.7)", label: "Normal (90°)", dashed: true },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 text-xs font-medium" style={{ color: CLR.text }}>
                  {item.dashed ? (
                    <span className="w-3 h-0 border-t border-dashed shrink-0" style={{ borderColor: item.color }} />
                  ) : (
                    <span className="w-3 h-0.5 rounded-full shrink-0" style={{ background: item.color }} />
                  )}
                  <span className="truncate">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === OM.EYE && (
          <div className="flex flex-col gap-1.5 pt-2 border-t" style={{ borderColor: CLR.border }}>
            <p className="text-xs font-semibold" style={{ color: CLR.muted }}>Legend</p>
            <div className="flex flex-col gap-1.5">
              {[
                { color: CLR_O.ray, label: "Unfocused Ray" },
                { color: "#34d399", label: "Corrected Ray" },
                { color: "#38bdf8", label: "Eye Lens" },
                { color: CLR_O.retina, label: "Retina Wall" },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 text-xs font-medium" style={{ color: CLR.text }}>
                  <span className="w-3 h-0.5 rounded-full shrink-0" style={{ background: item.color }} />
                  <span className="truncate">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function OpticsMirrorLab({ active, theme }) {
  const canvasRef = useRef(null);
  const [canvasSize, setCanvasSize] = useState({ w: 800, h: 420 });

  const isDark = theme !== undefined ? theme : localStorage.getItem("physics-theme") !== "light";
  applyOpticsTheme(isDark);

  const [mode,      setModeState]      = useState(OPTIC_MODES.BENCH);
  const [component, setComponentState] = useState(COMPONENTS.CONCAVE_LENS);
  const [focalLen,  setFocalLenState]  = useState(120);
  const [objDist,   setObjDistState]   = useState(280);
  const [objHeight, setObjHeightState] = useState(60);
  const [defect,    setDefectState]    = useState(EYE_DEFECTS.MYOPIA);
  const [corrType,  setCorrTypeState]  = useState(null);
  const [corrDiopt, setCorrDioptState] = useState(2.0);

  const [n1,             setN1State]             = useState(1.00);
  const [n2,             setN2State]             = useState(1.50);
  const [incidenceAngle, setIncidenceAngleState] = useState(45);
  const [showProtractor, setShowProtractorState] = useState(true);
  const [showFormulas,   setShowFormulas]   = useState(true);

  const {
    telemetry, handleMouseDown, handleMouseMove, handleMouseUp,
    syncMode, syncComponent, syncFocal, syncObjDist, syncObjHeight,
    syncDefect, syncCorrType, syncCorrDiopt,
    syncN1, syncN2, syncIncidenceAngle, syncShowProtractor,
    OPTIC_MODES: OM, COMPONENTS: COM, EYE_DEFECTS: ED,
  } = useOpticsLab({
    canvasRef,
    canvasSize,
    active,
    onObjDistChange: setObjDistState,
    onIncidenceAngleChange: setIncidenceAngleState,
  });

  const setMode      = useCallback((v) => { setModeState(v);      syncMode(v);      }, [syncMode]);
  const setComponent = useCallback((v) => { setComponentState(v); syncComponent(v); }, [syncComponent]);
  const setFocalLen  = useCallback((v) => { setFocalLenState(v);  syncFocal(v);     }, [syncFocal]);
  const setObjDist   = useCallback((v) => { setObjDistState(v);   syncObjDist(v);   }, [syncObjDist]);
  const setObjHeight = useCallback((v) => { setObjHeightState(v); syncObjHeight(v); }, [syncObjHeight]);
  const setDefect    = useCallback((v) => { setDefectState(v);    syncDefect(v);    }, [syncDefect]);

  const isMirrorComponent = component?.includes("mirror");
  const maxObjDist = Math.max(100, Math.floor(
    (isMirrorComponent ? (canvasSize.w || 800) * 0.68 : (canvasSize.w || 800) / 2) - 45
  ));

  useEffect(() => {
    if (objDist > maxObjDist) {
      setObjDist(maxObjDist);
    }
  }, [maxObjDist, objDist, setObjDist]);
  const setCorrType  = useCallback((v) => {
    const val = v === corrType ? null : v;
    setCorrTypeState(val); syncCorrType(val);
  }, [corrType, syncCorrType]);
  const setCorrDiopt = useCallback((v) => { setCorrDioptState(v); syncCorrDiopt(v); }, [syncCorrDiopt]);

  const setN1             = useCallback((v) => { setN1State(v);             syncN1(v);             }, [syncN1]);
  const setN2             = useCallback((v) => { setN2State(v);             syncN2(v);             }, [syncN2]);
  const setIncidenceAngle = useCallback((v) => { setIncidenceAngleState(v); syncIncidenceAngle(v); }, [syncIncidenceAngle]);
  const setShowProtractor = useCallback((v) => { setShowProtractorState(v); syncShowProtractor(v); }, [syncShowProtractor]);

  const tel = telemetry;

  return (
    <div className="physics-lab flex flex-1 min-h-0 overflow-hidden" data-module="physics" style={{ background: CLR_O.bg, fontFamily: "var(--font-display)" }}>

      {/* LEFT */}
      <LeftPanel
        mode={mode} setMode={setMode} OM={OM}
        defect={defect} setDefect={setDefect} ED={ED}
        component={component} setComponent={setComponent}
        showFormulas={showFormulas} setShowFormulas={setShowFormulas}
        isDark={isDark}
      />

      {/* CENTER */}
      <div className="phys-main flex flex-col flex-1 min-w-0 p-3 gap-2 relative">
        <FormulaOverlay
          type="optics"
          isOpen={showFormulas}
          onClose={() => setShowFormulas(false)}
          data={{ mode, telemetry: { ...tel, mode, component, defect, corrDiopt, corrType } }}
          theme={isDark ? "dark" : "light"}
        />
        <LabCanvas canvasRef={canvasRef} canvasSize={canvasSize} onResize={setCanvasSize}
          onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}
        />
        {mode === OM.BENCH && (
          <div className="phys-cards grid grid-cols-3 gap-2 text-xs">
            {/* CARD 1: Object & Lens */}
            <div className="flex flex-col gap-1.5 rounded-xl p-3 border shadow-sm"
              style={{ background: CLR_O.panel, borderColor: CLR_O.border }}>
              <div className="flex items-center justify-between pb-1 border-b" style={{ borderColor: CLR_O.border }}>
                <span className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-rose-400" : "text-rose-700"}`}>
                  {isMirrorComponent ? "Object & Mirror" : "Object & Lens"}
                </span>
                <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded border ${
                  isDark ? "bg-rose-500/10 text-rose-300 border-rose-500/20" : "bg-rose-50 text-rose-700 border-rose-200"
                }`}>
                  Source
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Object dist (u)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {tel.u !== undefined ? `${cm(tel.u)} cm` : `-${cm(objDist)} cm`}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Object height (Hₒ)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {tel.h_o !== undefined ? `${cm(tel.h_o)} cm` : `${cm(objHeight)} cm`}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Focal length (f)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {tel.f !== undefined ? `${tel.f > 0 ? "+" : ""}${cm(tel.f)} cm` : `${cm(focalLen)} cm`}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>{isMirrorComponent ? "Radius of curvature (R)" : "Lens Power (P)"}</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {isMirrorComponent
                      ? (isFinite(tel.f) ? `${tel.f > 0 ? "+" : ""}${cm(2 * tel.f)} cm` : "—")
                      : isFinite(tel.power) ? `${tel.power > 0 ? "+" : ""}${tel.power.toFixed(2)} D` : "—"}
                  </p>
                </div>
              </div>
            </div>

            {/* CARD 2: Image Dynamics */}
            <div className="flex flex-col gap-1.5 rounded-xl p-3 border shadow-sm"
              style={{ background: CLR_O.panel, borderColor: CLR_O.border }}>
              <div className="flex items-center justify-between pb-1 border-b" style={{ borderColor: CLR_O.border }}>
                <span className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-emerald-400" : "text-emerald-700"}`}>
                  Image Dynamics
                </span>
                <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded border ${
                  isDark ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" : "bg-emerald-50 text-emerald-700 border-emerald-200"
                }`}>
                  Result
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Image dist (v)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {isFinite(tel.v) ? `${tel.v > 0 ? "+" : ""}${cm(tel.v)} cm` : "∞"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Image height (Hᵢ)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {isFinite(tel.h_i) ? `${tel.h_i > 0 ? "+" : ""}${cm(tel.h_i)} cm` : "∞"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Magnification (m)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {isFinite(tel.m) ? `${tel.m > 0 ? "+" : ""}${tel.m.toFixed(2)}` : "∞"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Image Scale</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {tel.scaleText || "—"}
                  </p>
                </div>
              </div>
            </div>

            {/* CARD 3: Optical State */}
            <div className="flex flex-col gap-1.5 rounded-xl p-3 border shadow-sm"
              style={{ background: CLR_O.panel, borderColor: CLR_O.border }}>
              <div className="flex items-center justify-between pb-1 border-b" style={{ borderColor: CLR_O.border }}>
                <span className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-cyan-400" : "text-cyan-700"}`}>
                  Optical State
                </span>
                <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded border ${
                  isDark ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/20" : "bg-cyan-50 text-cyan-700 border-cyan-200"
                }`}>
                  State
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="col-span-2">
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Image Nature</p>
                  <p className="text-sm font-bold truncate" style={{ color: CLR_O.text }} title={tel.nature}>
                    {tel.nature || (tel.real ? "Real & Inverted" : "Virtual & Erect")}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Ray Path</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>{tel.pathType || "Diverging"}</p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Orientation</p>
                  <p className="text-sm font-bold" style={{ color: CLR_O.text }}>
                    {tel.atInfinity ? "—" : tel.erect ? "Erect (Upright)" : "Inverted (Upside-down)"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        {mode === OM.REFLECT_REFRACT && (
          <div className="phys-cards grid grid-cols-2 gap-2 text-xs">
            {/* CARD 1: Incident Light (Class 10 NCERT) */}
            <div className="flex flex-col gap-1.5 rounded-xl p-3 border shadow-sm"
              style={{ background: CLR_O.panel, borderColor: CLR_O.border }}>
              <div className="flex items-center justify-between pb-1 border-b" style={{ borderColor: CLR_O.border }}>
                <span className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-amber-400" : "text-amber-700"}`}>
                  Incident Light (Medium 1)
                </span>
                <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded border ${
                  isDark ? "bg-amber-500/10 text-amber-300 border-amber-500/20" : "bg-amber-50 text-amber-800 border-amber-200"
                }`}>
                  n₁ = {n1.toFixed(2)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Angle of Incidence (∠i)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {tel.thetaI !== undefined ? `${tel.thetaI.toFixed(1)}°` : "45.0°"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Medium 1 Index (n₁)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>{n1.toFixed(2)}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Angle of Reflection (∠r')</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {tel.thetaR !== undefined ? `${tel.thetaR.toFixed(1)}° (∠i = ∠r')` : "45.0°"}
                  </p>
                </div>
              </div>
            </div>

            {/* CARD 2: Refraction & Snell's Law (Class 10 NCERT) */}
            <div className="flex flex-col gap-1.5 rounded-xl p-3 border shadow-sm"
              style={{ background: CLR_O.panel, borderColor: CLR_O.border }}>
              <div className="flex items-center justify-between pb-1 border-b" style={{ borderColor: CLR_O.border }}>
                <span className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-cyan-400" : "text-cyan-700"}`}>
                  Refraction &amp; Snell's Law
                </span>
                <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded border ${
                  isDark ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/20" : "bg-cyan-50 text-cyan-700 border-cyan-200"
                }`}>
                  n₁ sin i = n₂ sin r
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Angle of Refraction (∠r)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {tel.tir ? "Total Internal Reflection (no refraction)" : (tel.thetaT !== undefined && !isNaN(tel.thetaT) ? `${tel.thetaT.toFixed(1)}°` : "—")}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Medium 2 Index (n₂)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>{n2.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Critical Angle (θ_c)</p>
                  <p className="text-sm font-mono font-bold" style={{ color: CLR_O.text }}>
                    {tel.thetaC !== undefined && !isNaN(tel.thetaC) ? `${tel.thetaC.toFixed(1)}°` : "N/A (needs n₁ > n₂)"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: CLR_O.muted }}>Optical State</p>
                  <p className="text-sm font-bold" style={{ color: CLR_O.text }}>
                    {tel.tir ? "Total Reflection" : "Refracting"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        {mode === OM.EYE && (
          <div className="grid grid-cols-2 gap-2">
            <TelCard
              label="Defect"
              value={defect === ED.MYOPIA ? "Myopia" : "Hypermetropia"}
            />
            <TelCard
              label="Correction"
              value={tel.onRetina ? "On Retina ✓" : "Off Retina"}
            />
          </div>
        )}
      </div>

      {/* RIGHT — parameter sliders */}
      <div className="phys-right w-64 xl:w-88 shrink-0 border-l flex flex-col overflow-y-auto"
        style={{ borderColor: CLR.border, background: CLR.panel }}>
        <div className="flex flex-col gap-3 p-3.5">
          <AnimatePresence mode="wait">
            {mode === OM.BENCH && (
              <motion.div key="bench-ctrl"
                initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}
                className="flex flex-col gap-3">
                <HubSection title="Parameters" icon={<Sliders size={13} style={{ color: CLR.accent }} />}>
                  <div className="pt-3 flex flex-col gap-4">
                    <HubSliderRow label="Focal Length (f)" value={focalLen / 10} min={4} max={30} step={0.5} unit="cm"
                      hint="Distance to focal point" onChange={(v) => setFocalLen(Math.round(v * 10))} accentColor={CLR.ray} />
                    <HubSliderRow label="Object Distance" value={Math.min(objDist, maxObjDist) / 10} min={4} max={Math.floor(maxObjDist / 5) / 2} step={0.5} unit="cm"
                      hint="Or drag object on canvas" onChange={(v) => setObjDist(Math.round(v * 10))} accentColor={CLR.object} />
                    <HubSliderRow label="Object Height" value={objHeight / 10} min={2} max={12} step={0.5} unit="cm"
                      hint="Adjust height of the object arrow" onChange={(v) => setObjHeight(Math.round(v * 10))} accentColor={CLR.object} />
                  </div>
                </HubSection>
              </motion.div>
            )}

            {mode === OM.REFLECT_REFRACT && (
              <motion.div key="reflect-refract-ctrl"
                initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}
                className="flex flex-col gap-3">
                <HubSection title="Bending Light" icon={<Sliders size={13} style={{ color: CLR.accent }} />}>
                  <div className="pt-3 flex flex-col gap-4">
                    <HubSliderRow label="Angle of Incidence" value={mode === OM.REFLECT_REFRACT ? (telemetry.thetaI ?? incidenceAngle) : incidenceAngle} min={0} max={85} step={1} unit="°"
                      hint="Or click/drag on top half of canvas" onChange={setIncidenceAngle} accentColor={CLR_O.ray} />
                    <HubSliderRow label="Medium 1 Index (n₁)" value={n1} min={1.00} max={2.50} step={0.01}
                      hint="Refractive index of top medium" onChange={setN1} accentColor={CLR.accent} />
                    
                    {/* Medium 1 Presets */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold" style={{ color: CLR.muted }}>Medium 1 Material</span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { label: "Air", n: 1.00 },
                          { label: "Water", n: 1.33 },
                          { label: "Glass", n: 1.52 },
                        ].map(m => {
                          const active = Math.abs(n1 - m.n) < 0.01;
                          return (
                            <button key={m.label} onClick={() => setN1(m.n)}
                              className="px-1.5 py-1.5 rounded-lg text-xs font-semibold border transition-all"
                              style={{
                                borderColor: active ? CLR.accent : CLR.border,
                                background: active ? (isDark ? "rgba(88,166,255,0.2)" : "rgba(14,165,233,0.12)") : (isDark ? "rgba(22,27,34,0.6)" : "#f8fafc"),
                                color: active ? (isDark ? "#7dd3fc" : "#0284c7") : CLR.muted,
                              }}>
                              {m.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <HubSliderRow label="Medium 2 Index (n₂)" value={n2} min={1.00} max={2.50} step={0.01}
                      hint="Refractive index of bottom medium" onChange={setN2} accentColor={CLR.accent} />

                    {/* Medium 2 Presets */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold" style={{ color: CLR.muted }}>Medium 2 Material</span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { label: "Air", n: 1.00 },
                          { label: "Water", n: 1.33 },
                          { label: "Crown", n: 1.52 },
                          { label: "Flint", n: 1.66 },
                          { label: "Diamond", n: 2.42 },
                        ].map(m => {
                          const active = Math.abs(n2 - m.n) < 0.01;
                          return (
                            <button key={m.label} onClick={() => setN2(m.n)}
                              className="px-1.5 py-1.5 rounded-lg text-xs font-semibold border transition-all"
                              style={{
                                borderColor: active ? CLR.accent : CLR.border,
                                background: active ? (isDark ? "rgba(88,166,255,0.2)" : "rgba(14,165,233,0.12)") : (isDark ? "rgba(22,27,34,0.6)" : "#f8fafc"),
                                color: active ? (isDark ? "#7dd3fc" : "#0284c7") : CLR.muted,
                              }}>
                              {m.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    
                    {/* Protractor Toggle */}
                    <div className="flex items-center justify-between px-1 py-1">
                      <span className="text-xs font-semibold" style={{ color: CLR.text }}>Show Protractor</span>
                      <input type="checkbox" checked={showProtractor} onChange={(e) => setShowProtractor(e.target.checked)}
                        className="w-4 h-4 accent-cyan-500 rounded cursor-pointer" />
                    </div>
                  </div>
                </HubSection>
              </motion.div>
            )}

            {mode === OM.EYE && (
              <motion.div key="eye-ctrl"
                initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}
                className="flex flex-col gap-3">
                <HubSection title="Correction Lens" icon={<Aperture size={13} style={{ color: CLR_O.corrLens }} />}>
                  <div className="pt-3 flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-1.5">
                      {[
                        { key: "concave", label: "Concave (−)", hint: "Myopia"        },
                        { key: "convex",  label: "Convex (+)",  hint: "Hypermetropia" },
                      ].map(opt => (
                        <button key={opt.key} onClick={() => setCorrType(opt.key)}
                          className="flex flex-col items-center px-2 py-2 rounded-md border text-xs font-medium transition-all"
                          style={{
                            borderColor: corrType === opt.key ? CLR_O.corrLens : CLR.border,
                            background:  corrType === opt.key ? (isDark ? "rgba(86,211,100,0.08)" : "rgba(5,150,105,0.12)") : "transparent",
                            color:       corrType === opt.key ? (isDark ? CLR_O.corrLens : "#059669") : CLR.muted,
                          }}>
                          <span className="font-bold">{opt.label}</span>
                          <span className="text-[11px]">{opt.hint}</span>
                        </button>
                      ))}
                    </div>
                    {corrType && (
                      <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
                        <HubSliderRow label="Diopter Power" value={corrDiopt}
                          min={0.5} max={10} step={0.5} unit="D"
                          hint="Adjust until focal point hits retina"
                          onChange={setCorrDiopt} accentColor={CLR_O.corrLens} />
                      </motion.div>
                    )}
                    {!corrType && (
                      <p className="text-[11px]" style={{ color: CLR.muted }}>
                        Select a lens type to begin correction.
                      </p>
                    )}
                  </div>
                </HubSection>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
