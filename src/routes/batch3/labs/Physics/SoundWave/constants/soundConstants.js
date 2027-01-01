// ─── Simulation timing ────────────────────────────────────────────────────────
export const DT = 0.016; // seconds per frame tick

// ─── Wave generator defaults ──────────────────────────────────────────────────
export const DEFAULT_FREQ      = 3.0;  // Hz
export const DEFAULT_AMP       = 0.6;  // 0-1 normalised
export const DEFAULT_PHASE_DEG = 0;    // degrees
export const DEFAULT_TEMP_C    = 20;   // °C

// ─── Particle grid & Wave Resolution ──────────────────────────────────────────
export const PARTICLE_COLS = 80;  // columns across tank width
export const PARTICLE_ROWS = 12;  // rows of molecules
export const MAX_DISP_PX   = 18;  // max pixel displacement of a particle
export const GRAPH_POINTS  = 600; // High-resolution sampling for buttery-smooth wave curve

// ─── Medium speed-of-sound presets ───────────────────────────────────────────
// Base values at reference temperature. Actual v is computed via computeSpeedOfSound().
export const MEDIUM_PRESETS = {
  gas:    { label: "Gas (Air)",    icon: "💨", vRef: 343,  vNorm: 0.6, color: "#8b949e", tRef: 20,  tMin: -50, tMax: 200 },
  liquid: { label: "Liquid (H₂O)", icon: "💧", vRef: 1480, vNorm: 1.2, color: "#58a6ff", tRef: 20,  tMin:  0,  tMax: 100 },
  solid:  { label: "Solid (Iron)", icon: "⚙️", vRef: 5120, vNorm: 2.8, color: "#e3b341", tRef: 20,  tMin: -50, tMax: 500 },
};

/**
 * Compute speed of sound for a given medium at temperature T (°C).
 *
 * Gas  (Air):   v = 331.3 × √(1 + T / 273.15)          — ideal-gas approximation
 * Liquid (H₂O): v = 1402.4 + 5.01×T − 0.055×T²         — valid 0–100 °C
 * Solid  (Fe):  v ≈ 5120 − 0.5×(T − 20)                — linear elastic modulus approx
 */
export function computeSpeedOfSound(mediumKey, tempC) {
  switch (mediumKey) {
    case "gas":
      return Math.round(331.3 * Math.sqrt(1 + tempC / 273.15));
    case "liquid": {
      const v = 1402.4 + 5.01 * tempC - 0.055 * tempC * tempC;
      return Math.round(Math.max(1200, Math.min(1600, v)));
    }
    case "solid":
      return Math.round(Math.max(4000, 5120 - 0.5 * (tempC - 20)));
    default:
      return 343;
  }
}

/**
 * How many metres the tank and the graph are wide. The wave is drawn at vNorm
 * widths per second, so this is the one width that makes a wavelength read off
 * the graph equal v / f.
 */
export function visibleSpanMetres(mediumKey) {
  const m = MEDIUM_PRESETS[mediumKey] ?? MEDIUM_PRESETS.gas;
  return m.vRef / m.vNorm;
}

// ─── Boundary types ───────────────────────────────────────────────────────────
export const BOUNDARY = {
  ABSORB: "absorb",   // foam — no reflection
  RIGID:  "rigid",    // wall — 180° phase-shifted reflection
};

// ─── Game mission modes ───────────────────────────────────────────────────────
export const MISSION = {
  FREE:       "free",       // no mission — sandbox
  RESONANCE:  "resonance",  // match the target silhouette
  CANCEL:     "cancel",     // destructive interference
  SONAR:      "sonar",      // echo rangefinder
};

// ─── Slate colour palette (§3.2 of DESIGN.md) ──────────────────────────────────
export const CLR = {
  bg:       "#020617", // slate-950
  panel:    "#0f172a", // slate-900
  border:   "#1e293b", // slate-800
  text:     "#f8fafc", // slate-50
  muted:    "#94a3b8", // slate-400
  accent:   "#38bdf8", // sky-400

  // Wave / graph colours
  wave:     "#22d3ee",   // cyan-400  — user wave trace
  waveGlow: "rgba(34,211,238,0.18)",
  noise:    "#f87171",   // red-400 hostile noise wave
  target:   "#fbbf24",   // amber-400 target silhouette
  sonar:    "#34d399",   // emerald-400 sonar pulse / echo

  // Particle medium
  particle: "rgba(248,250,252,0.22)",
  particleHi: "rgba(34,211,238,0.55)",  // compressed region highlight

  // Speaker / piston
  speaker:  "#1e293b",   // slate-800
  speakerEdge: "#334155", // slate-700

  // Misc
  grid:     "rgba(51,65,85,0.45)",
  submarine: "#fbbf24",
};

export function applySoundTheme(isDark) {
  CLR.bg = isDark ? "#020617" : "#f8fafc";
  CLR.panel = isDark ? "#0f172a" : "#f1f5f9";
  CLR.border = isDark ? "#1e293b" : "#cbd5e1";
  CLR.text = isDark ? "#f8fafc" : "#0f172a";
  CLR.muted = isDark ? "#94a3b8" : "#475569";
  CLR.accent = isDark ? "#38bdf8" : "#0284c7";
  CLR.wave = isDark ? "#22d3ee" : "#0891b2";
  CLR.waveGlow = isDark ? "rgba(34,211,238,0.18)" : "rgba(8,145,178,0.18)";
  CLR.noise = isDark ? "#f87171" : "#dc2626";
  CLR.target = isDark ? "#fbbf24" : "#d97706";
  CLR.sonar = isDark ? "#34d399" : "#059669";
  CLR.grid = isDark ? "rgba(51,65,85,0.45)" : "rgba(148,163,184,0.3)";
  CLR.speaker = isDark ? "#1e293b" : "#e2e8f0";
  CLR.speakerEdge = isDark ? "#334155" : "#64748b";
  CLR.particle = isDark ? "rgba(248,250,252,0.22)" : "rgba(15,23,42,0.35)";
  CLR.particleHi = isDark ? "rgba(34,211,238,0.55)" : "rgba(8,145,178,0.55)";
  CLR.submarine = isDark ? "#fbbf24" : "#d97706";
}
