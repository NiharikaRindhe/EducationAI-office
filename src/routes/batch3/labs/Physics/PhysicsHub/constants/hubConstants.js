// ─── Shared Slate palette (§3.2 of DESIGN.md) ───────────────────────────────────
export const CLR = {
  bg:       "#020617", // slate-950
  panel:    "#0f172a", // slate-900
  border:   "#1e293b", // slate-800
  text:     "#f8fafc", // slate-50
  muted:    "#94a3b8", // slate-400
  accent:   "#38bdf8", // sky-400 / cyan-400
  neon:     "#34d399", // emerald-400
  warn:     "#f87171", // red-400
  amber:    "#fbbf24", // amber-400
  // Power grid
  wire:     "#38bdf8",
  bulb:     "#fef08a",
  fuse:     "#34d399",
  fuseMelt: "#f87171",
  current:  "#facc15",
  ray:      "#22d3ee",
  rayDim:   "rgba(34,211,238,0.35)",
  mirror:   "#94a3b8",
  lens:     "#38bdf8",
  object:   "#f87171",
  image:    "#34d399",
  axis:     "rgba(100,116,139,0.4)",
  eye:      "#fbbf24",
  retina:   "#f87171",
  grid:     "rgba(51,65,85,0.45)",
};

export function applyHubTheme(isDark) {
  CLR.bg       = isDark ? "#020617" : "#f8fafc";
  CLR.panel    = isDark ? "#0f172a" : "#f1f5f9";
  CLR.border   = isDark ? "#1e293b" : "#cbd5e1";
  CLR.text     = isDark ? "#f8fafc" : "#0f172a";
  CLR.muted    = isDark ? "#94a3b8" : "#475569";
  CLR.accent   = isDark ? "#38bdf8" : "#0284c7";
  CLR.neon     = isDark ? "#34d399" : "#059669";
  CLR.warn     = isDark ? "#f87171" : "#dc2626";
  CLR.amber    = isDark ? "#fbbf24" : "#d97706";
  CLR.wire     = isDark ? "#38bdf8" : "#0284c7";
  CLR.bulb     = isDark ? "#fef08a" : "#ca8a04";
  CLR.fuse     = isDark ? "#34d399" : "#059669";
  CLR.fuseMelt = isDark ? "#f87171" : "#dc2626";
  CLR.current  = isDark ? "#facc15" : "#b45309";
  CLR.ray      = isDark ? "#22d3ee" : "#0891b2";
  CLR.rayDim   = isDark ? "rgba(34,211,238,0.35)" : "rgba(8,145,178,0.25)";
  CLR.mirror   = isDark ? "#94a3b8" : "#64748b";
  CLR.lens     = isDark ? "#38bdf8" : "#0284c7";
  CLR.object   = isDark ? "#f87171" : "#dc2626";
  CLR.image    = isDark ? "#34d399" : "#059669";
  CLR.axis     = isDark ? "rgba(100,116,139,0.4)" : "rgba(71,85,105,0.4)";
  CLR.eye      = isDark ? "#fbbf24" : "#d97706";
  CLR.retina   = isDark ? "#f87171" : "#dc2626";
  CLR.grid     = isDark ? "rgba(51,65,85,0.45)" : "rgba(148,163,184,0.3)";
}

// ─── Tab definitions ──────────────────────────────────────────────────────────
export const TABS = [
  { id: "motion",    label: "Motion",      iconName: "Orbit",    grade: "9th", topic: "Motion",           description: "See how objects move and change speed." },
  { id: "friction",  label: "Friction",    iconName: "Layers",   grade: "9th", topic: "Force & Motion",  description: "Learn why surfaces slow things down." },
  { id: "sound",     label: "Sound",       iconName: "Volume2",  grade: "9th", topic: "Sound Waves",     description: "Watch waves travel and change pitch." },
  { id: "power",     label: "Circuits",    iconName: "Zap",      grade: "10th", topic: "Electricity",     description: "Build simple circuits and test them." },
  { id: "optics",    label: "Light",       iconName: "Sparkles", grade: "10th", topic: "Light & Human Eye", description: "See how mirrors and light change direction." },
];
