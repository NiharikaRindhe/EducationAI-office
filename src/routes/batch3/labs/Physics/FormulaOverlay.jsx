import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, X, Sigma } from "lucide-react";
import { sourceTotals } from "./PhysicsHub/hooks/useCircuitSolver";

/**
 * FormulaOverlay Component
 *
 * Showcases mathematical formulas and real-time numeric calculations
 * for Motion, Friction, Sound, and Optics physics simulations.
 */
export default function FormulaOverlay({
  type, // "motion" | "friction" | "sound" | "optics"
  isOpen,
  onClose,
  data = {},
  position = "left", // "left" | "right"
  theme,
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [isMinimized, setIsMinimized] = useState(true);

  // Synchronize theme with prop or localStorage reactive listener
  const [currentTheme, setCurrentTheme] = useState(() => {
    if (theme !== undefined) {
      return typeof theme === "boolean" ? (theme ? "dark" : "light") : theme;
    }
    try {
      return localStorage.getItem("physics-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    if (theme !== undefined) {
      setCurrentTheme(typeof theme === "boolean" ? (theme ? "dark" : "light") : theme);
    }
  }, [theme]);

  useEffect(() => {
    const checkTheme = () => {
      try {
        const saved = localStorage.getItem("physics-theme");
        if (saved && saved !== currentTheme) {
          setCurrentTheme(saved);
        }
      } catch {}
    };
    window.addEventListener("storage", checkTheme);
    const interval = setInterval(checkTheme, 300);
    return () => {
      window.removeEventListener("storage", checkTheme);
      clearInterval(interval);
    };
  }, [currentTheme]);

  // Render mathematical formula cards based on domain type
  const renderFormulaContent = () => {
    switch (type) {
      case "motion": {
        const {
          velocity = 20,
          angle = 45,
          height = 0,
          gravity = 9.81,
          telemetry = {},
        } = data;

        const rad = (angle * Math.PI) / 180;
        const v0x = velocity * Math.cos(rad);
        const v0y = velocity * Math.sin(rad);

        const discriminant = v0y * v0y + 2 * gravity * height;
        const flightTime = (v0y + Math.sqrt(Math.max(0, discriminant))) / gravity;
        const maxHeight = height + (v0y * v0y) / (2 * gravity);
        const range = v0x * flightTime;

        const curT = telemetry.time ?? 0;
        const curX = telemetry.x ?? 0;
        const curY = telemetry.y ?? 0;

        const formulas = [
          {
            title: "Initial Velocity Components",
            symbolic: "v₀ₓ = v₀ · cos(θ)   |   v₀ᵧ = v₀ · sin(θ)",
            substitution: `v₀ₓ = ${velocity} × cos(${angle}°) = ${v0x.toFixed(2)} m/s\nv₀ᵧ = ${velocity} × sin(${angle}°) = ${v0y.toFixed(2)} m/s`,
            description: "Break the total launch speed into independent horizontal and vertical vectors.",
            badge: "Vector Splitting",
          },
          {
            title: "Maximum Height (H_max)",
            symbolic: "H_max = h₀ + (v₀ᵧ²) / (2 · g)",
            substitution: `H_max = ${height} + (${v0y.toFixed(2)}²) / (2 × ${gravity.toFixed(2)}) = ${maxHeight.toFixed(2)} m`,
            description: "The peak vertical distance achieved when vertical velocity vᵧ reaches 0.",
            badge: "Peak Apex",
          },
          {
            title: "Total Flight Time (t_flight)",
            symbolic: "t_flight = [ v₀ᵧ + √(v₀ᵧ² + 2 · g · h₀) ] / g",
            substitution: `t_flight = [ ${v0y.toFixed(2)} + √(${v0y.toFixed(2)}² + 2 × ${gravity.toFixed(2)} × ${height}) ] / ${gravity.toFixed(2)}\n        = ${flightTime.toFixed(2)} s`,
            description: "Duration of time until the projectile impacts the ground.",
            badge: "Duration",
          },
          {
            title: "Horizontal Range (R)",
            symbolic: "R = v₀ₓ · t_flight",
            substitution: `R = ${v0x.toFixed(2)} m/s × ${flightTime.toFixed(2)} s = ${range.toFixed(2)} m`,
            description: "Total horizontal displacement across the trajectory path.",
            badge: "Distance",
          },
          {
            title: "Position at Instant t",
            symbolic: "x(t) = v₀ₓ · t   |   y(t) = h₀ + v₀ᵧ · t - ½ · g · t²",
            substitution: `At t = ${curT.toFixed(2)} s:\nx(t) = ${v0x.toFixed(2)} × ${curT.toFixed(2)} = ${curX.toFixed(2)} m\ny(t) = ${height} + ${v0y.toFixed(2)}(${curT.toFixed(2)}) - ½(${gravity.toFixed(2)})(${curT.toFixed(2)})² = ${curY.toFixed(2)} m`,
            description: "Real-time parametric equations governing spatial coordinates.",
            badge: "Live Trajectory",
          },
        ];

        return { title: "Motion & Trajectory Equations", formulas };
      }

      case "friction": {
        const {
          angle = 30,
          mass = 5,
          muS = 0.5,
          muK = 0.3,
          gravity = 9.81,
          telemetry = {},
        } = data;

        const rad = (angle * Math.PI) / 180;
        const normalForce = mass * gravity * Math.cos(rad);
        const parallelForce = mass * gravity * Math.sin(rad);
        const maxStatic = muS * normalForce;
        const kineticFriction = muK * normalForce;

        const slipAngleRad = Math.atan(muS);
        const slipAngleDeg = (slipAngleRad * 180) / Math.PI;

        const isSliding = angle > slipAngleDeg;
        const accel = isSliding
          ? gravity * (Math.sin(rad) - muK * Math.cos(rad))
          : 0;

        const formulas = [
          {
            title: "Normal Force (N)",
            symbolic: "N = m · g · cos(θ)",
            substitution: `N = ${mass} kg × ${gravity} m/s² × cos(${angle}°) = ${normalForce.toFixed(2)} N`,
            description: "Perpendicular contact force exerted by the inclined ramp surface.",
            badge: "Contact Force",
          },
          {
            title: "Downslope Gravity Component (F_∥)",
            symbolic: "F_∥ = m · g · sin(θ)",
            substitution: `F_∥ = ${mass} kg × ${gravity} m/s² × sin(${angle}°) = ${parallelForce.toFixed(2)} N`,
            description: "Downslope component of weight pulling the block down the ramp.",
            badge: "Downslope Force",
          },
          {
            title: "Friction Limits (f_s_max & f_k)",
            symbolic: "f_s(max) = μ_s · N   |   f_k = μ_k · N",
            substitution: `f_s(max) = ${muS} × ${normalForce.toFixed(2)} N = ${maxStatic.toFixed(2)} N\nf_k = ${muK} × ${normalForce.toFixed(2)} N = ${kineticFriction.toFixed(2)} N`,
            description: "Threshold force resisting initial motion vs kinetic resistance during motion.",
            badge: "Friction Forces",
          },
          {
            title: "Critical Slip Angle (θ_c)",
            symbolic: "tan(θ_c) = μ_s   ➔   θ_c = tan⁻¹(μ_s)",
            substitution: `θ_c = tan⁻¹(${muS}) = ${slipAngleDeg.toFixed(1)}°\nCurrent incline (${angle}°) ${isSliding ? "> θ_c ➔ Block slips!" : "≤ θ_c ➔ Block stays at rest"}`,
            description: "Maximum angle at which static friction can prevent sliding.",
            badge: "Slip Condition",
          },
          {
            title: "Downslope Acceleration (a)",
            symbolic: "a = g · [ sin(θ) - μ_k · cos(θ) ]   (for θ > θ_c)",
            substitution: `a = ${gravity} × [ sin(${angle}°) - ${muK} × cos(${angle}°) ] = ${accel.toFixed(2)} m/s²`,
            description: "Net acceleration when incline angle exceeds critical slip angle.",
            badge: "Kinematic Acceleration",
          },
        ];

        return { title: "Friction & Incline Equations", formulas };
      }

      case "sound": {
        const {
          freq = 440,
          amp = 1.0,
          phase = 0,
          temp = 20,
          medium = "gas",
          telemetry = {},
        } = data;

        const speed = telemetry.v ?? (331.3 + 0.606 * temp);
        const wavelength = telemetry.wavelength ?? (speed / freq);
        const period = telemetry.period ?? (1 / freq);
        const omega = telemetry.omega ?? (2 * Math.PI * freq);
        const k = telemetry.k ?? ((2 * Math.PI) / wavelength);
        const nodes = telemetry.nodes ?? 0;
        const tEcho = telemetry.tEcho;

        const mediumLabel = medium ? medium.charAt(0).toUpperCase() + medium.slice(1) : "Air";

        const formulas = [
          {
            title: "Harmonic Wave Equation",
            symbolic: "y(x, t) = A · sin(ω · t - k · x + φ)",
            substitution: `y(x, t) = ${amp.toFixed(2)} · sin(${omega.toFixed(1)}t - ${k.toFixed(3)}x + ${phase}°)`,
            description: "Mathematical expression describing longitudinal pressure oscillations.",
            badge: "Wave Model",
          },
          {
            title: "Speed of Sound in Medium (v)",
            symbolic: "v = f · λ   |   In air: v(T) ≈ 331.3 + 0.606 · T (m/s)",
            substitution: `v = ${speed.toFixed(0)} m/s (Medium: ${mediumLabel}, T = ${temp}°C)`,
            description: "Velocity of pressure propagation governed by medium elasticity & density.",
            badge: "Wave Velocity",
          },
          {
            title: "Wavelength (λ) & Wave Number (k)",
            symbolic: "λ = v / f   |   k = 2π / λ",
            substitution: `λ = (${speed.toFixed(0)} m/s) / (${freq} Hz) = ${wavelength.toFixed(2)} m\nk = 2π / ${wavelength.toFixed(2)} m = ${k.toFixed(3)} rad/m`,
            description: "Spatial distance per cycle and angular wave number per meter.",
            badge: "Spatial Dynamics",
          },
          {
            title: "Period (T), Angular Frequency (ω) & Echo",
            symbolic: "T = 1 / f   |   ω = 2π · f   |   t_echo = 2 · d / v",
            substitution: `T = 1 / ${freq} Hz = ${period >= 1 ? period.toFixed(2) + " s" : (period * 1000).toFixed(1) + " ms"}\nω = 2π × ${freq} = ${omega.toFixed(1)} rad/s\nEcho time (2d/v) = ${tEcho !== null && tEcho !== undefined ? tEcho.toFixed(3) + " s" : "N/A"}`,
            description: "Time duration per cycle, angular frequency in rad/s, and round-trip echo time.",
            badge: "Temporal & Echo",
          },
        ];

        return { title: "Sound Wave Equations", formulas };
      }

      case "optics": {
        const {
          mode = "bench",
          telemetry = {},
        } = data;

        if (mode === "reflect_refract") {
          const thetaI = telemetry.thetaI ?? 45;
          const thetaR = telemetry.thetaR ?? 45;
          const thetaT = telemetry.thetaT;
          const n1 = telemetry.n1 ?? 1.0;
          const n2 = telemetry.n2 ?? 1.5;
          const tir = telemetry.tir ?? false;
          const thetaC = telemetry.thetaC;

          const formulas = [
            {
              title: "Snell's Law of Refraction",
              symbolic: "n₁ · sin(θ_i) = n₂ · sin(θ_t)",
              substitution: `${n1.toFixed(2)} × sin(${thetaI.toFixed(1)}°) = ${n2.toFixed(2)} × sin(${tir ? "Total Internal Reflection" : (thetaT !== undefined ? thetaT.toFixed(1) + "°" : "—")})`,
              description: "Governs the bending of light rays crossing the boundary between optical media.",
              badge: "Refraction",
            },
            {
              title: "Law of Reflection",
              symbolic: "θ_r = θ_i",
              substitution: `θ_r = ${thetaR.toFixed(1)}° (Equal to Angle of Incidence θ_i = ${thetaI.toFixed(1)}°)`,
              description: "Specular reflection angle relative to normal surface line.",
              badge: "Reflection",
            },
            {
              title: "Critical Angle for Total Internal Reflection (θ_c)",
              symbolic: "sin(θ_c) = n₂ / n₁   (for n₁ > n₂)",
              substitution: n1 > n2 && thetaC !== undefined
                ? `θ_c = sin⁻¹(${n2.toFixed(2)} / ${n1.toFixed(2)}) = ${thetaC.toFixed(1)}°\nStatus: ${tir ? "Total Internal Reflection (θ_i > θ_c)" : "Partial Refraction & Reflection"}`
                : `n₁ (${n1.toFixed(2)}) ≤ n₂ (${n2.toFixed(2)}) ➔ No Total Internal Reflection possible`,
              description: "Incidence angle threshold beyond which no light refracts into medium 2.",
              badge: "Reflection Threshold",
            },
          ];

          return { title: "Light Bending & Refraction Equations", formulas };
        }

        if (mode === "eye") {
          const defect = telemetry.defect || "myopia";
          const diopt = telemetry.corrDiopt ?? 2.0;
          const sign = telemetry.corrType === "concave" ? "−" : "+";
          const onRetina = telemetry.onRetina ?? false;
          const defectName = defect.charAt(0).toUpperCase() + defect.slice(1);

          const formulas = [
            {
              title: "Lens Power (P)",
              symbolic: "P = 1 / f   (f in metres)",
              substitution: telemetry.corrType
                ? `Correction power P = ${sign}${diopt.toFixed(1)} D\nFocal length f = 1 / P = ${sign}${(100 / diopt).toFixed(1)} cm`
                : "No correction lens yet. Choose concave (−) or convex (+).",
              description: "Refractive optical power measured in reciprocal meters (Diopters).",
              badge: "Diopters",
            },
            {
              title: "Eye Focal Correction Equation",
              symbolic: "P_total = P_eye + P_lens",
              substitution: `Target Focus: Retina\nDefect: ${defectName}\nStatus: ${onRetina ? "Focal Point on Retina ✓ (Clear Vision)" : "Adjust Diopter Power to focus on Retina"}`,
              description: "Combines spectacle lens power with crystalline lens to move focal point to retina.",
              badge: "Retinal Focus",
            },
          ];

          return { title: "Optics & Vision Correction Equations", formulas };
        }

        // Default Bench mode
        const u = telemetry.u ?? -280;
        const v = telemetry.v;
        const f = telemetry.f ?? -120;
        const m = telemetry.m;
        const h_o = telemetry.h_o ?? 60;
        const h_i = telemetry.h_i;
        const power = telemetry.power ?? (1000 / f);
        const nature = telemetry.nature;
        const scaleText = telemetry.scaleText;

        const isMirror = String(telemetry.component ?? "").includes("mirror");
        const c = (px) => `${px > 0 ? "+" : ""}${(px / 10).toFixed(1)}`;
        const atF = !isFinite(v);

        const formulas = [
          {
            title: isMirror ? "Mirror Formula" : "Lens Formula",
            symbolic: isMirror ? "1 / f = 1 / v + 1 / u   ➔   v = (u · f) / (u − f)" : "1 / f = 1 / v − 1 / u   ➔   v = (u · f) / (u + f)",
            substitution: atF
              ? "v = ∞ (object at the focus: the rays leave parallel)"
              : `u = ${c(u)} cm,  f = ${c(f)} cm\nv = (${c(u)} × ${c(f)}) / (${c(u)} ${isMirror ? "−" : "+"} (${c(f)})) = ${c(v)} cm\nNature: ${nature}`,
            description: isMirror
              ? "New Cartesian signs: distances measured to the left of the mirror, where the object is, are negative."
              : "New Cartesian signs: the object distance u is negative. A positive v means a real image on the other side of the lens.",
            badge: isMirror ? "Mirror" : "Lens",
          },
          {
            title: "Linear Magnification (m)",
            symbolic: isMirror ? "m = −v / u = h_i / h_o" : "m = v / u = h_i / h_o",
            substitution: atF || !isFinite(m)
              ? "m = ∞ (the image is at infinity)"
              : `m = ${isMirror ? "−" : ""}(${c(v)}) / (${c(u)}) = ${m > 0 ? "+" : ""}${m.toFixed(2)}\nh_o = ${c(h_o)} cm,  h_i = ${c(h_i)} cm\n${scaleText}`,
            description: "Ratio of image height to object height. A negative m means the image is inverted.",
            badge: "Magnification",
          },
          isMirror
            ? {
                title: "Radius of Curvature (R)",
                symbolic: "R = 2f",
                substitution: `R = 2 × ${c(f)} cm = ${c(2 * f)} cm`,
                description: "The focus F is halfway between the mirror and its centre of curvature C.",
                badge: "R = 2f",
              }
            : {
                title: "Lens Power (P)",
                symbolic: "P = 1 / f   (f in metres)",
                substitution: `P = 1 / (${(f / 1000).toFixed(3)} m) = ${power > 0 ? "+" : ""}${power.toFixed(2)} D`,
                description: "Measured in dioptres (D). Negative for a concave lens, positive for a convex lens.",
                badge: "Power (D)",
              },
        ];

        return { title: "Geometric Optics Equations", formulas };
      }

      case "power":
      case "circuit": {
        const { solverResults = {}, components = [] } = data;
        const { voltages = {}, currents = {}, powers = {}, isShortCircuit = false } = solverResults;

        // Calculate total circuit metrics
        const source = sourceTotals(components, currents);
        const totalV = source.volts;
        const totalI = source.amps;
        
        // Sum of all load resistances (resistors + bulbs)
        const loadResistors = components.filter(c => c.type === "resistor" || c.type === "bulb");
        const totalNominalR = loadResistors.reduce((sum, c) => sum + (c.value || 0), 0);
        const equivalentR = totalI > 0 ? (totalV / totalI) : totalNominalR;
        const totalPower = totalV * totalI;

        const formulas = [
          {
            title: "Ohm's Law (V = I · R)",
            symbolic: "V = I · R   |   I = V / R   |   R = V / I",
            substitution: `Voltage (V) = ${totalV.toFixed(2)} V\nCurrent (I) = ${totalI.toFixed(2)} A\nEquivalent Load (R) = ${equivalentR.toFixed(2)} Ω`,
            description: "Fundamental law relating potential difference (V), current flow (I), and total resistance (R).",
            badge: "Fundamental Law",
          },
          {
            title: "Joule's Power & Heat (P)",
            symbolic: "P = V · I = I² · R = V² / R",
            substitution: `Total Dissipated Power (P) = ${totalV.toFixed(2)} V × ${totalI.toFixed(2)} A = ${totalPower.toFixed(2)} W\nCircuit Status: ${isShortCircuit ? "⚠️ Short Circuit (Overcurrent Burnout Risk!)" : "Normal Operation ✓"}`,
            description: "The rate at which electric potential energy is converted to light or heat energy.",
            badge: "Power (Watts)",
          },
          {
            title: "Equivalent Resistance (R_eq)",
            symbolic: "Series: R_eq = ∑ Rᵢ   |   Parallel: 1 / R_eq = ∑ (1 / Rᵢ)",
            substitution: `R_eq = V_source / I_total = ${totalV.toFixed(2)} V / ${totalI.toFixed(3)} A = ${equivalentR.toFixed(2)} Ω`,
            description: "Combines individual branch resistances into a single equivalent load value.",
            badge: "Network Resistance",
          },
          {
            title: "Kirchhoff's Laws (KVL & KCL)",
            symbolic: "KVL: ∑ V_loop = 0   |   KCL: ∑ I_in = ∑ I_out",
            substitution: `Loop EMF Sum = ${totalV.toFixed(2)} V\nNodes Tracked = ${components.length} components connected\nCharge Conservation: Active`,
            description: "Conservation of energy around closed loops (KVL) and conservation of charge at junctions (KCL).",
            badge: "Conservation Laws",
          },
        ];

        return { title: "Electric Circuit & Power Equations", formulas };
      }

      default:
        return { title: "Physics Formulas", formulas: [] };
    }
  };

  const { title, formulas } = renderFormulaContent();
  const currentFormula = formulas[activeTab] || formulas[0];

  const isLight = currentTheme === "light";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className={`absolute ${
          position === "right" ? "right-3" : "left-3"
        } top-3 z-30 w-fit max-w-lg rounded-2xl border backdrop-blur-md shadow-lg overflow-hidden transition-all select-none`}
        style={{
          background: isLight ? "rgba(241, 245, 249, 0.97)" : "rgba(15, 23, 42, 0.96)",
          borderColor: isLight ? "#cbd5e1" : "#1e293b",
          boxShadow: isLight
            ? "0 10px 30px -4px rgba(15, 23, 42, 0.1), 0 2px 6px -1px rgba(15, 23, 42, 0.05)"
            : "0 15px 35px -5px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(30, 41, 59, 0.5)",
          fontFamily: "var(--font-display, inherit)",
        }}
      >
        {/* Formula Bar Header */}
        <div
          onClick={() => setIsMinimized((prev) => !prev)}
          className={`flex items-center justify-between px-3.5 py-2.5 cursor-pointer transition-colors ${
            !isMinimized
              ? isLight
                ? "border-b border-slate-300"
                : "border-b border-slate-800"
              : ""
          } ${isLight ? "hover:bg-slate-200/50" : "hover:bg-slate-800/40"}`}
        >
          <div className="flex items-center gap-2.5">
            
            <div>
              <h4
                className={`text-xs font-bold tracking-tight leading-none ${
                  isLight ? "text-slate-900" : "text-slate-100"
                }`}
              >
                {title}
              </h4>
              <p
                className={`text-[11px] mt-0.5 leading-none ${
                  isLight ? "text-slate-500" : "text-slate-400"
                }`}
              >
                Mathematical Equations & Live Substitution
              </p>
            </div>
          </div>

          <div className="flex items-center gap-0.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMinimized((prev) => !prev);
              }}
              className={`p-1 rounded-md transition-colors ${
                isLight
                  ? "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              }`}
              title={isMinimized ? "Expand formulas" : "Minimize formulas"}
            >
              {isMinimized ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            </button>
            {onClose && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className={`p-1 rounded-md transition-colors ${
                  isLight
                    ? "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
                title="Close"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Content Body */}
        {!isMinimized && (
          <div className="p-3 flex flex-col gap-3">
            {/* Tabs Selection */}
            <div
              className={`flex items-center gap-1 p-1 rounded-lg border overflow-x-auto select-none ${
                isLight
                  ? "bg-slate-200/80 border-slate-300"
                  : "bg-slate-950/70 border-slate-800"
              }`}
            >
              {formulas.map((f, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={f.title}
                    onClick={() => setActiveTab(idx)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap transition-all border ${
                      isActive
                        ? isLight
                          ? "bg-white text-sky-700 border-slate-300 font-semibold shadow-xs"
                          : "bg-slate-800 text-sky-400 border-slate-700 font-semibold shadow-xs"
                        : isLight
                        ? "bg-transparent text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-300/40"
                        : "bg-transparent text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/50"
                    }`}
                  >
                    {f.badge || `Eq ${idx + 1}`}
                  </button>
                );
              })}
            </div>

            {/* Active Formula Detail Box */}
            {currentFormula && (
              <motion.div
                key={currentFormula.title}
                initial={{ opacity: 0, x: 4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className={`flex flex-col gap-2.5 rounded-xl border p-3 ${
                  isLight
                    ? "bg-slate-200/50 border-slate-300"
                    : "bg-slate-950/50 border-slate-800"
                }`}
              >
                {/* Title & Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold tracking-tight ${
                      isLight ? "text-slate-900" : "text-slate-100"
                    }`}
                  >
                    {currentFormula.title}
                  </span>
                  {/* <span
                    className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full border ${
                      isLight
                        ? "bg-sky-50 text-sky-700 border-sky-200"
                        : "bg-sky-500/10 text-sky-400 border-sky-500/20"
                    }`}
                  >
                    {currentFormula.badge}
                  </span> */}
                </div>

                {/* Symbolic Formula Box */}
                <div
                  className={`rounded-lg p-3 border flex flex-col gap-1.5 ${
                    isLight
                      ? "bg-white border-slate-300 shadow-2xs"
                      : "bg-slate-900 border-slate-800"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold ${
                      isLight ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    Symbolic Equation
                  </span>
                  <code
                    className={`text-sm sm:text-[15px] font-mono font-semibold whitespace-pre-wrap leading-relaxed select-all ${
                      isLight ? "text-slate-900" : "text-slate-100"
                    }`}
                  >
                    {currentFormula.symbolic}
                  </code>
                </div>

                {/* Live Numeric Substitution Box */}
                <div
                  className={`rounded-lg p-3 border flex flex-col gap-1.5 ${
                    isLight
                      ? "bg-white border-slate-300 shadow-2xs"
                      : "bg-slate-900 border-slate-800"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold ${
                      isLight ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    Live Numerical Substitution
                  </span>
                  <code
                    className={`text-xs sm:text-[13px] font-mono font-medium whitespace-pre-wrap leading-relaxed select-all ${
                      isLight ? "text-sky-700" : "text-sky-300"
                    }`}
                  >
                    {currentFormula.substitution}
                  </code>
                </div>

                {/* Description */}
                <p
                  className={`text-xs leading-relaxed ${
                    isLight ? "text-slate-600" : "text-slate-400"
                  }`}
                >
                  {currentFormula.description}
                </p>
              </motion.div>
            )}
          </div>
        )}
      </motion.div>
      )}
    </AnimatePresence>
  );
}
