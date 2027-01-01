// Deterministic math, color, and particle coordinate helpers for Chapter 1 simulations.

export function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

export function lerp(a, b, t) {
  return a + (b - a) * clamp01(t);
}

export function lerpColor(hexA, hexB, t) {
  const k = clamp01(t);
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * k);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * k);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * k);
  return `rgb(${r}, ${g}, ${bl})`;
}

// Deterministic particle coordinates (no Math.random during render)
export const SEED_POINTS = [
  [0.18, 0.22], [0.42, 0.16], [0.68, 0.28], [0.82, 0.19],
  [0.25, 0.45], [0.54, 0.39], [0.76, 0.48], [0.34, 0.62],
  [0.61, 0.59], [0.15, 0.75], [0.48, 0.78], [0.79, 0.73],
  [0.29, 0.86], [0.65, 0.88], [0.41, 0.31], [0.86, 0.62],
];

// Extended 24-point deterministic scatter for denser particle/precipitate/crystal fields
export const SEED_POINTS_24 = [
  ...SEED_POINTS,
  [0.12, 0.34], [0.9, 0.36], [0.52, 0.14], [0.36, 0.91],
  [0.72, 0.86], [0.19, 0.58], [0.63, 0.44], [0.84, 0.44],
];

// Deterministic low-discrepancy point in [0, 1] x [0, 1] for arbitrary particle counts
export function seededPoint(index, salt = 0) {
  const n = index + 1 + salt * 7;
  const x = (n * 0.61803398875) % 1;
  const y = (n * 0.38196601125 + 0.17 * salt) % 1;
  return [0.08 + x * 0.84, 0.08 + y * 0.84];
}
