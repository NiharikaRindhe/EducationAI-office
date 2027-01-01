export function fmt(value, digits = 2) {
  if (!Number.isFinite(value)) return '—';
  const rounded = Math.round(value * 10 ** digits) / 10 ** digits;
  const clean = Object.is(rounded, -0) ? 0 : rounded;
  return clean.toFixed(digits).replace(/\.?0+$/, (m) => (m.includes('.') ? '' : m));
}

export function fmtFixed(value, digits = 2) {
  if (!Number.isFinite(value)) return '—';
  const rounded = Math.round(value * 10 ** digits) / 10 ** digits;
  return (Object.is(rounded, -0) ? 0 : rounded).toFixed(digits);
}

export function currentFrom(voltage, resistance) {
  if (!(resistance > 0)) return 0;
  return voltage / resistance;
}

export function seriesResistance(values) {
  return values.reduce((sum, value) => sum + value, 0);
}

export function parallelResistance(values) {
  const branches = values.filter((value) => value > 0);
  if (branches.length === 0) return Infinity;
  const conductance = branches.reduce((sum, value) => sum + 1 / value, 0);
  return 1 / conductance;
}

export function heatEnergy(current, resistance, seconds) {
  return current * current * resistance * seconds;
}

export function TABLE_11_2() {
  return [
    { id: 'silver', name: 'Silver', group: 'Conductor', rho: 1.6e-8, label: '1.60 × 10⁻⁸' },
    { id: 'copper', name: 'Copper', group: 'Conductor', rho: 1.62e-8, label: '1.62 × 10⁻⁸' },
    { id: 'aluminium', name: 'Aluminium', group: 'Conductor', rho: 2.63e-8, label: '2.63 × 10⁻⁸' },
    { id: 'tungsten', name: 'Tungsten', group: 'Conductor', rho: 5.2e-8, label: '5.20 × 10⁻⁸' },
    { id: 'nickel', name: 'Nickel', group: 'Conductor', rho: 6.84e-8, label: '6.84 × 10⁻⁸' },
    { id: 'iron', name: 'Iron', group: 'Conductor', rho: 1.0e-7, label: '10.0 × 10⁻⁸' },
    { id: 'chromium', name: 'Chromium', group: 'Conductor', rho: 1.29e-7, label: '12.9 × 10⁻⁸' },
    { id: 'mercury', name: 'Mercury', group: 'Conductor', rho: 9.4e-7, label: '94.0 × 10⁻⁸' },
    { id: 'manganese', name: 'Manganese', group: 'Conductor', rho: 1.84e-6, label: '1.84 × 10⁻⁶' },
    { id: 'constantan', name: 'Constantan', group: 'Alloy', rho: 49e-6, label: '49 × 10⁻⁶' },
    { id: 'manganin', name: 'Manganin', group: 'Alloy', rho: 44e-6, label: '44 × 10⁻⁶' },
    { id: 'nichrome', name: 'Nichrome', group: 'Alloy', rho: 100e-6, label: '100 × 10⁻⁶' },
    { id: 'glass', name: 'Glass', group: 'Insulator', rho: null, label: '10¹⁰ – 10¹⁴' },
    { id: 'rubber', name: 'Hard rubber', group: 'Insulator', rho: null, label: '10¹³ – 10¹⁶' },
  ];
}

export function wireResistance(rho, lengthM, areaM2) {
  if (!(rho > 0) || !(lengthM > 0) || !(areaM2 > 0)) return Infinity;
  return (rho * lengthM) / areaM2;
}
