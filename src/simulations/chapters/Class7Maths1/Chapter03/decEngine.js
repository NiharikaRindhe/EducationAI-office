// Exact scaled-integer decimal engine for Class 7 Maths Part 1 — Chapter 3 (up to thousandths)

export function addScaled(aStr, bStr, scale = 1000) {
  const a = Math.round(Number(aStr) * scale);
  const b = Math.round(Number(bStr) * scale);
  return (a + b) / scale;
}

export function subScaled(aStr, bStr, scale = 1000) {
  const a = Math.round(Number(aStr) * scale);
  const b = Math.round(Number(bStr) * scale);
  return (a - b) / scale;
}

export function fmtDec(val, digits = 3) {
  return Number(val.toFixed(digits)).toString();
}

export function cricketBalls(oversNotation) {
  const [overs, balls] = String(oversNotation).split('.').map(Number);
  return overs * 6 + (balls || 0);
}

export function decimalHoursToClock(hours) {
  const totalMins = Math.round(hours * 60);
  const h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  return { h, m, text: `${h} h ${m} min` };
}

export function closestToTarget(target, candidates) {
  return candidates.reduce(
    (best, val) => {
      const d = Math.abs(Math.round((val - target) * 1000)) / 1000;
      return !best || d < best.dist ? { val, dist: d } : best;
    },
    null,
  );
}
