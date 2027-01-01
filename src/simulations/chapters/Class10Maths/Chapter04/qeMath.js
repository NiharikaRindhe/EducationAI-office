import { formatRatio, formatSigned } from '../Chapter02/polyMath';

export function quadAt(a, b, c, x) {
  return a * x * x + b * x + c;
}

export function discriminant(a, b, c) {
  return b * b - 4 * a * c;
}

export function formatNum(value) {
  if (!Number.isFinite(value) || Object.is(value, -0) || Math.abs(value) < 1e-8) return '0';
  const asInt = Math.round(value);
  if (Math.abs(value - asInt) < 1e-8) return formatSigned(asInt);
  const doubled = Math.round(value * 2);
  if (Math.abs(value * 2 - doubled) < 1e-8) return formatRatio(doubled, 2);
  const tenths = Math.round(value * 10);
  if (Math.abs(value * 10 - tenths) < 1e-8) return formatRatio(tenths, 10);
  return `≈ ${formatSigned(Number(value.toFixed(2)))}`;
}

export function rootKind(d) {
  if (d > 1e-8) return 'two';
  if (d < -1e-8) return 'none';
  return 'touch';
}
