// ─── Simulation constants ─────────────────────────────────────────────────────
export const G  = 9.81;    // m/s² — gravitational acceleration
export const DT = 0.016;   // seconds per frame tick

// Ramp geometry — physical metres and canvas layout
export const RAMP_ORIGIN_PAD_X = 0.12; // fraction of canvas width  from left
export const RAMP_ORIGIN_PAD_Y = 0.88; // fraction of canvas height from top (ground level)
export const RAMP_LENGTH       = 10.0; // default ramp length in metres (m)
export const MIN_RAMP_METRES   = 1.0;  // minimum ramp length in metres (m)
export const MAX_RAMP_METRES   = 20.0; // maximum ramp length in metres (m)

// Block dimensions in pixels
export const BLOCK_SIZE = 32; // px

// ─── Surface material presets ─────────────────────────────────────────────────
export const SURFACE_PRESETS = {
  ice:    { label: "Ice",          us: 0.10, uk: 0.03 },
  wood:   { label: "Wood",        us: 0.50, uk: 0.30 },
  rubber: { label: "Rubber",  us: 0.90, uk: 0.70 },
};

// ─── Slate colour palette (§3.2 of DESIGN.md) ──────────────────────────────────
export const CLR = {
  bg:        "#020617", // slate-950
  panel:     "#0f172a", // slate-900
  border:    "#1e293b", // slate-800
  text:      "#f8fafc", // slate-50
  muted:     "#94a3b8", // slate-400
  accent:    "#38bdf8", // sky-400
  neon:      "#34d399", // emerald-400

  // Vector colours
  gravity:   "#f87171",   // red-400   — gravity vector
  normal:    "#34d399",   // emerald-400 — normal force
  friction:  "#fbbf24",   // amber-400 — friction vector

  // Ramp / block
  ramp:      "#1e293b",   // slate-800
  rampEdge:  "#334155",   // slate-700
  block:     "#38bdf8",
  blockEdge: "#93c5fd",

  grid:      "rgba(51,65,85,0.45)",
};

export function applyFrictionTheme(isDark) {
  CLR.bg = isDark ? "#020617" : "#f8fafc";
  CLR.panel = isDark ? "#0f172a" : "#f1f5f9";
  CLR.border = isDark ? "#1e293b" : "#cbd5e1";
  CLR.text = isDark ? "#f8fafc" : "#0f172a";
  CLR.muted = isDark ? "#94a3b8" : "#475569";
  CLR.accent = isDark ? "#38bdf8" : "#0284c7";
  CLR.neon = isDark ? "#34d399" : "#059669";
  CLR.gravity = isDark ? "#f87171" : "#dc2626";
  CLR.normal = isDark ? "#34d399" : "#059669";
  CLR.friction = isDark ? "#fbbf24" : "#d97706";
  CLR.ramp = isDark ? "#1e293b" : "#e2e8f0";
  CLR.rampEdge = isDark ? "#334155" : "#64748b";
  CLR.block = isDark ? "#38bdf8" : "#0284c7";
  CLR.blockEdge = isDark ? "#93c5fd" : "#0369a1";
  CLR.grid = isDark ? "rgba(51,65,85,0.45)" : "rgba(148,163,184,0.3)";
}
