// Deterministic physics and geometry helpers for Class 6 Science Chapter 4 (Exploring Magnets)

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Deterministic Van der Corput / Halton sequence for repeatable particle placement (no Math.random in render)
export function halton(index, base) {
  let result = 0;
  let f = 1 / base;
  let i = index;
  while (i > 0) {
    result += f * (i % base);
    i = Math.floor(i / base);
    f /= base;
  }
  return result;
}

/**
 * Computes 2D magnetic dipole field vector at (px, py) from a list of poles [{ x, y, strength }].
 * Note: +strength acts as a North pole (field emanates outward); -strength acts as a South pole.
 */
export function computePoleField(px, py, poles, softeningSq = 420) {
  let bx = 0;
  let by = 0;
  for (let i = 0; i < poles.length; i += 1) {
    const p = poles[i];
    const dx = px - p.x;
    const dy = py - p.y;
    const rSq = dx * dx + dy * dy + softeningSq;
    const invR3 = p.strength / (rSq * Math.sqrt(rSq));
    bx += dx * invR3;
    by += dy * invR3;
  }
  const mag = Math.hypot(bx, by);
  const tangentDeg = (Math.atan2(by, bx) * 180) / Math.PI;
  return { bx, by, mag, tangentDeg };
}

/**
 * Computes compass bearing in degrees (0 = Up/North, +90 = Right/East, -90 = Left/West)
 * combining uniform Earth North field (0, -earthStrength) with a bar magnet's dipole poles.
 */
export function computeCompassBearingDeg({
  compassX,
  compassY,
  magnetX,
  magnetY,
  magnetAngleDeg = 0,
  magnetHalfLen = 46,
  northRight = true,
  barStrength = 58000,
  earthStrength = 1,
}) {
  const rad = (magnetAngleDeg * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const sign = northRight ? 1 : -1;

  const dist = Math.hypot(magnetX - compassX, magnetY - compassY);
  // Smooth distance taper once the bar magnet is moved far off to the edge of the bench
  const tFade = clamp((dist - 185) / 75, 0, 1);
  const fade = 1 - tFade * tFade * (3 - 2 * tFade);
  const effectiveStrength = barStrength * fade;

  const poles = [
    { x: magnetX + sign * ux * magnetHalfLen, y: magnetY + sign * uy * magnetHalfLen, strength: effectiveStrength },
    { x: magnetX - sign * ux * magnetHalfLen, y: magnetY - sign * uy * magnetHalfLen, strength: -effectiveStrength },
  ];

  const { bx, by } = computePoleField(compassX, compassY, poles, 1200);
  const totalBx = bx;
  const totalBy = by - earthStrength;
  return (Math.atan2(totalBx, -totalBy) * 180) / Math.PI;
}

export function shortestAngleDelta(fromDeg, toDeg) {
  let diff = ((toDeg - fromDeg + 180) % 360 + 360) % 360 - 180;
  if (diff < -180) diff += 360;
  return diff;
}

/**
 * Generates deterministic iron filing positions (before & after tapping the paper sheet)
 * using gradient-assisted migration toward poles and exact dipole tangent alignment.
 */
export function buildIronFilings(shape = 'bar', count = 190) {
  const cx = 320;
  const cy = 158;

  // Pole positions in 640x300 viewBox
  const poleSets = {
    bar: [
      { x: cx - 86, y: cy, strength: 12000 },
      { x: cx + 86, y: cy, strength: -12000 },
    ],
    horseshoe: [
      { x: cx - 54, y: cy + 56, strength: 12000 },
      { x: cx + 54, y: cy + 56, strength: -12000 },
    ],
    ring: [
      { x: cx, y: cy - 38, strength: 11000 },
      { x: cx, y: cy + 38, strength: -11000 },
    ],
  };

  const poles = poleSets[shape] || poleSets.bar;
  const filings = [];

  for (let i = 1; i <= count; i += 1) {
    const u = halton(i, 2);
    const v = halton(i, 3);
    const w = halton(i, 5);

    // Scattered across the sheet
    const x0 = 115 + u * 410;
    const y0 = 56 + v * 204;
    const angle0 = w * 180;

    // Migrate particles gently toward stronger field regions (poles) while keeping loops visible
    let sx = x0;
    let sy = y0;

    // About 45% of filings cluster directly into rich pole tufts; rest trace curved field loops
    const clusterToPole = i % 9 < 4;
    if (clusterToPole) {
      const targetPole = poles[i % 2];
      const theta = halton(i + 37, 7) * Math.PI * 2;
      const dist = 6 + Math.pow(halton(i + 13, 11), 0.7) * 34;
      sx = clamp(targetPole.x + Math.cos(theta) * dist, 108, 532);
      sy = clamp(targetPole.y + Math.sin(theta) * dist, 52, 264);
    } else {
      for (let step = 0; step < 8; step += 1) {
        const cur = computePoleField(sx, sy, poles, 520);
        const eps = 4;
        const gx = (computePoleField(sx + eps, sy, poles, 520).mag - cur.mag) / eps;
        const gy = (computePoleField(sx, sy + eps, poles, 520).mag - cur.mag) / eps;
        const gMag = Math.hypot(gx, gy) || 1;
        sx = clamp(sx + (gx / gMag) * 3.8, 108, 532);
        sy = clamp(sy + (gy / gMag) * 3.8, 52, 264);
      }
    }

    const field = computePoleField(sx, sy, poles, 340);
    // Slight realistic jitter on outer edges so filings look natural
    const angle1 = field.tangentDeg + (halton(i + 7, 13) - 0.5) * 8;
    const len = 6 + (i % 4) * 1.4;

    filings.push({
      id: i,
      x0,
      y0,
      angle0,
      x1: sx,
      y1: sy,
      angle1,
      len,
    });
  }

  return filings;
}
