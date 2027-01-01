export const DT = 0.016;

export const OPTIC_MODES = {
  BENCH: "bench",
  EYE:   "eye",
  REFLECT_REFRACT: "reflect_refract",
};

export const COMPONENTS = {
  CONCAVE_MIRROR: "concave_mirror",
  CONVEX_MIRROR:  "convex_mirror",
  CONCAVE_LENS:   "concave_lens",
  CONVEX_LENS:    "convex_lens",
};

export const EYE_DEFECTS = {
  MYOPIA:    "myopia",
  HYPERMETROPIA: "hypermetropia",
};

// ─── Slate colour palette (§3.2 of DESIGN.md) ──────────────────────────────────
export const CLR_O = {
  bg:       "#020617", // slate-950
  panel:    "#0f172a", // slate-900
  border:   "#1e293b", // slate-800
  text:     "#f8fafc", // slate-50
  muted:    "#94a3b8", // slate-400
  accent:   "#38bdf8", // sky-400
  neon:     "#34d399", // emerald-400
  ray:      "#f87171", // red-400
  incident: "#fbbf24", // amber-400
  refracted: "#38bdf8", // sky-400
  rayDim:   "rgba(248,113,113,0.4)",
  mirror:   "#94a3b8",
  lens:     "#38bdf8",
  lensGlow: "rgba(56,189,248,0.15)",
  object:   "#f87171",
  image:    "#34d399",
  axis:     "rgba(100,116,139,0.35)",
  eyeBody:  "#fbbf24",
  retina:   "#f87171",
  pupil:    "#1e293b",
  corrLens: "#34d399",
  grid:     "rgba(51,65,85,0.45)",
  warn:     "#f87171",
  amber:    "#fbbf24",
};

export function applyOpticsTheme(isDark) {
  CLR_O.bg = isDark ? "#020617" : "#f8fafc";
  CLR_O.incident = isDark ? "#fbbf24" : "#b45309";
  CLR_O.refracted = isDark ? "#38bdf8" : "#0369a1";
  CLR_O.panel = isDark ? "#0f172a" : "#f1f5f9";
  CLR_O.border = isDark ? "#1e293b" : "#cbd5e1";
  CLR_O.text = isDark ? "#f8fafc" : "#0f172a";
  CLR_O.muted = isDark ? "#94a3b8" : "#475569";
  CLR_O.accent = isDark ? "#38bdf8" : "#0284c7";
  CLR_O.neon = isDark ? "#34d399" : "#059669";
  CLR_O.ray = isDark ? "#f87171" : "#dc2626";
  CLR_O.rayDim = isDark ? "rgba(248,113,113,0.4)" : "rgba(220,38,38,0.25)";
  CLR_O.mirror = isDark ? "#94a3b8" : "#64748b";
  CLR_O.lens = isDark ? "#38bdf8" : "#0284c7";
  CLR_O.lensGlow = isDark ? "rgba(56,189,248,0.15)" : "rgba(2,132,199,0.15)";
  CLR_O.object = isDark ? "#f87171" : "#dc2626";
  CLR_O.image = isDark ? "#34d399" : "#059669";
  CLR_O.grid = isDark ? "rgba(51,65,85,0.45)" : "rgba(148,163,184,0.3)";
  CLR_O.axis = isDark ? "rgba(100,116,139,0.35)" : "rgba(71,85,105,0.4)";
  CLR_O.eyeBody = isDark ? "#fbbf24" : "#d97706";
  CLR_O.retina = isDark ? "#f87171" : "#dc2626";
  CLR_O.pupil = isDark ? "#1e293b" : "#e2e8f0";
  CLR_O.corrLens = isDark ? "#34d399" : "#059669";
  CLR_O.warn = isDark ? "#f87171" : "#dc2626";
  CLR_O.amber = isDark ? "#fbbf24" : "#d97706";
}
