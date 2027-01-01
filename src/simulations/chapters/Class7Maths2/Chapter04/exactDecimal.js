// Pure exact decimal & division-cycle kernel for Class 7 Maths Part 2 — Chapter 4

// Exact integer-scaled decimal shift: str shifted left (neg) or right (pos)
export function shiftDecimal(numStr, delta) {
  const neg = numStr.startsWith('-');
  const clean = neg ? numStr.slice(1) : numStr;
  const dot = clean.indexOf('.');
  const digits = dot >= 0 ? clean.slice(0, dot) + clean.slice(dot + 1) : clean;
  const origPos = dot >= 0 ? dot : clean.length;
  const newPos = origPos + delta;
  let res;
  if (newPos <= 0) {
    res = '0.' + '0'.repeat(-newPos) + digits;
  } else if (newPos >= digits.length) {
    res = digits + '0'.repeat(newPos - digits.length);
  } else {
    res = digits.slice(0, newPos) + '.' + digits.slice(newPos);
  }
  // Trim redundant leading zeros before decimal point
  res = res.replace(/^0+(?=\d)/, '');
  if (res.startsWith('.')) res = '0' + res;
  return (neg ? '−' : '') + res;
}

// Euclidean long division with exact remainder-cycle detection
export function longDivCycle(a, b, maxDigits = 24) {
  const intPart = Math.floor(a / b);
  let rem = a % b;
  const seen = new Map();
  const frac = [];
  let repeatStart = -1;
  while (rem !== 0 && frac.length < maxDigits) {
    if (seen.has(rem)) {
      repeatStart = seen.get(rem);
      break;
    }
    seen.set(rem, frac.length);
    rem *= 10;
    frac.push(Math.floor(rem / b));
    rem %= b;
  }
  return {
    intPart,
    frac: frac.join(''),
    repeatStart,
    terminates: rem === 0,
    cycleLen: repeatStart >= 0 ? frac.length - repeatStart : 0,
  };
}

// Exact 1 / 2^k and 1 / 5^k using BigInt (zero float drift)
export function invPow2(k) {
  const num = (5n ** BigInt(k)).toString().padStart(k, '0');
  return '0.' + num;
}

export function invPow5(k) {
  const num = (2n ** BigInt(k)).toString().padStart(k, '0');
  return '0.' + num;
}

// Gregorian leap-year stats matching pp. 88-92 using 365.2422 tropical year
export function isLeapYear(y, use100 = true, use400 = true) {
  if (use400 && y % 400 === 0) return true;
  if (use100 && y % 100 === 0) return false;
  return y % 4 === 0;
}

export function gregorianDrift(years, rule) {
  const earthDays = years * 365.2422;
  let leapDays = 0;
  if (rule === 'div4') leapDays = Math.floor(years / 4);
  if (rule === 'div100') leapDays = Math.floor(years / 4) - Math.floor(years / 100);
  if (rule === 'div400') leapDays = Math.floor(years / 4) - Math.floor(years / 100) + Math.floor(years / 400);
  const calDays = years * 365 + leapDays;
  return { calDays, earthDays, diff: calDays - earthDays };
}

export const Q10_BEST = {
  max: { expr: '54.0 × 8.2', val: 442.8 },
  min: { expr: '45.8 × 0.2', val: 9.16 },
  near100: { expr: '20.5 × 4.8', val: 98.4 },
  near5: { expr: '45.8 × 0.2', val: 9.16 },
};
