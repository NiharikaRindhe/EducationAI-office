export function fmt(value, digits = 2) {
  if (!Number.isFinite(value)) return '—';
  const rounded = Math.round(value * 10 ** digits) / 10 ** digits;
  return String(Object.is(rounded, -0) ? 0 : rounded);
}

export function relativeWireField(current, distanceCm) {
  if (!(distanceCm > 0)) return 0;
  return current / distanceCm;
}

export function relativeForce(current, field, length, degrees) {
  const radians = (degrees * Math.PI) / 180;
  const value = current * field * length * Math.sin(radians);
  return Math.abs(value) < 1e-9 ? 0 : value;
}

export function resistiveCurrent(watts, volts = 220) {
  return watts / volts;
}
