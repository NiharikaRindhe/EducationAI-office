export function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

export function span(progress, start, end) {
  if (end === start) return progress >= end ? 1 : 0;
  return clamp01((progress - start) / (end - start));
}

export function lerp(from, to, t) {
  return from + (to - from) * clamp01(t);
}

export function polyAt(coeffs, x) {
  return coeffs.reduce((sum, coef, power) => sum + coef * (x ** power), 0);
}

const SUP = { 2: '²', 3: '³', 4: '⁴' };

export function formatPoly(coeffs) {
  const parts = [];
  for (let power = coeffs.length - 1; power >= 0; power -= 1) {
    const coef = coeffs[power];
    if (!coef) continue;
    const sign = coef < 0 ? '−' : '+';
    const abs = Math.abs(coef);
    const body = power === 0
      ? String(abs)
      : abs === 1
        ? (power === 1 ? 'x' : `x${SUP[power]}`)
        : (power === 1 ? `${abs}x` : `${abs}x${SUP[power]}`);
    parts.push(parts.length === 0 ? `${coef < 0 ? '−' : ''}${body}` : ` ${sign} ${body}`);
  }
  return parts.join('') || '0';
}

export function formatSigned(value) {
  if (Object.is(value, -0) || value === 0) return '0';
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

export function paren(value) {
  return value < 0 ? `(${formatSigned(value)})` : String(value);
}

export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x || 1;
}

export function formatRatio(num, den) {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const divisor = gcd(num, den);
  const n = num / divisor;
  const d = den / divisor;
  if (d === 1) return formatSigned(n);
  return `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`;
}
