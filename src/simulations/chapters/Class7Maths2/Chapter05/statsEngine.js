// Exact statistical engine for Class 7 Maths Part 2 — Chapter 5: Connecting the Dots...
// Strictly treats null / undefined ('DNP') separately from numeric 0.

export function validValues(arr) {
  return arr.filter((v) => typeof v === 'number' && Number.isFinite(v));
}

export function countValid(arr) {
  return validValues(arr).length;
}

export function sum(arr) {
  return validValues(arr).reduce((acc, v) => acc + v, 0);
}

export function mean(arr) {
  const vals = validValues(arr);
  if (vals.length === 0) return null;
  return sum(vals) / vals.length;
}

export function sorted(arr) {
  return [...validValues(arr)].sort((a, b) => a - b);
}

export function median(arr) {
  const s = sorted(arr);
  const n = s.length;
  if (n === 0) return null;
  const mid = Math.floor(n / 2);
  return n % 2 === 1 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

export function minVal(arr) {
  const s = sorted(arr);
  return s.length ? s[0] : null;
}

export function maxVal(arr) {
  const s = sorted(arr);
  return s.length ? s[s.length - 1] : null;
}

export function rangeVal(arr) {
  const mn = minVal(arr);
  const mx = maxVal(arr);
  return mn === null || mx === null ? null : mx - mn;
}

export function statsSummary(arr) {
  const vals = validValues(arr);
  const s = sum(vals);
  const n = vals.length;
  const mn = minVal(vals);
  const mx = maxVal(vals);
  const mu = n ? s / n : null;
  const med = median(vals);
  return {
    n,
    missing: arr.length - n,
    sum: s,
    mean: mu,
    median: med,
    min: mn,
    max: mx,
    range: mn !== null && mx !== null ? mx - mn : null,
  };
}

export function skewnessLabel(mu, med, eps = 0.25) {
  if (mu === null || med === null) return '—';
  if (Math.abs(mu - med) <= eps) return 'Balanced (mean ≈ median)';
  return mu < med ? 'Left-skewed (mean < median)' : 'Right-skewed (mean > median)';
}

export function frequencyMap(arr) {
  const map = new Map();
  for (const v of validValues(arr)) {
    map.set(v, (map.get(v) || 0) + 1);
  }
  return map;
}

export function fmtNum(x, digits = 2) {
  if (x === null || x === undefined || !Number.isFinite(x)) return '—';
  const rounded = Number(x.toFixed(digits));
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(digits).replace(/0+$/, '').replace(/\.$/, '');
}
