// ─── Simulation constants ─────────────────────────────────────────────────────
export const DEFAULT_SCALE = 15;  // pixels per metre — starting zoom level
export const MIN_SCALE     = 1.5; // never zoom out further than this
export const SCALE         = DEFAULT_SCALE; // kept for any legacy import references
export const DT            = 0.016; // seconds per frame tick

// How much padding (in world-metres) to add around the trajectory so it never
// touches the canvas edge.  Applied on all sides.
export const WORLD_PADDING = 5; // metres

// ─── Gravity presets ──────────────────────────────────────────────────────────
export const GRAVITY_PRESETS = {
  earth:  { label: "Earth",  value: 9.81, icon: "🌍" },
  moon:   { label: "Moon",   value: 1.62, icon: "🌙" },
  mars:   { label: "Mars",   value: 3.71, icon: "🔴" },
  custom: { label: "Custom", value: 5.0,  icon: "⚙️" },
};

// ─── Slate colour palette (§3.2 of DESIGN.md) ──────────────────────────────────
export const CLR = {
  bg:       "#020617", // slate-950
  panel:    "#0f172a", // slate-900
  border:   "#1e293b", // slate-800
  text:     "#f8fafc", // slate-50
  muted:    "#94a3b8", // slate-400
  accent:   "#38bdf8", // sky-400
  neon:     "#34d399", // emerald-400
  neonDim:  "rgba(52,211,153,0.18)",
  velTotal: "#fbbf24", // amber-400
  velX:     "#38bdf8", // sky-400
  velY:     "#f87171", // red-400
  grid:     "rgba(51,65,85,0.45)",
  ground:   "#1e293b", // slate-800
  apex:     "#fbbf24",
};

export function applyPhysicsTheme(isDark) {
  CLR.bg       = isDark ? "#020617" : "#f8fafc";
  CLR.panel    = isDark ? "#0f172a" : "#f1f5f9";
  CLR.border   = isDark ? "#1e293b" : "#cbd5e1";
  CLR.text     = isDark ? "#f8fafc" : "#0f172a";
  CLR.muted    = isDark ? "#94a3b8" : "#475569";
  CLR.accent   = isDark ? "#38bdf8" : "#0284c7";
  CLR.neon     = isDark ? "#34d399" : "#059669";
  CLR.neonDim  = isDark ? "rgba(52,211,153,0.18)" : "rgba(5,150,105,0.18)";
  CLR.velTotal = isDark ? "#fbbf24" : "#d97706";
  CLR.velX     = isDark ? "#38bdf8" : "#0284c7";
  CLR.velY     = isDark ? "#f87171" : "#dc2626";
  CLR.grid     = isDark ? "rgba(51,65,85,0.45)" : "rgba(148,163,184,0.35)";
  CLR.ground   = isDark ? "#1e293b" : "#e2e8f0";
  CLR.apex     = isDark ? "#fbbf24" : "#d97706";
}
