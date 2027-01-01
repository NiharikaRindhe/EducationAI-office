function cleanFloat(value) {
  if (!Number.isFinite(value)) return value;
  const rounded = Number(value.toFixed(10));
  return Object.is(rounded, -0) ? 0 : rounded;
}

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

export function formatSigned(value) {
  if (!Number.isFinite(value) || Object.is(value, -0) || Math.abs(value) < 1e-10) return '0';
  if (Number.isInteger(value)) return value < 0 ? `−${Math.abs(value)}` : String(value);
  const rounded = Number(value.toFixed(4));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return rounded < 0 ? `−${Math.abs(rounded)}` : String(rounded);
}

export function paren(value) {
  return value < 0 ? `(${formatSigned(value)})` : formatSigned(value);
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

function toExactIntegers(num, den) {
  let n = Number(num);
  let d = Number(den);
  if (!Number.isFinite(n) || !Number.isFinite(d)) return null;
  for (let i = 0; i < 6; i += 1) {
    const rn = Number(n.toFixed(9));
    const rd = Number(d.toFixed(9));
    if (Number.isInteger(rn) && Number.isInteger(rd)) {
      return [rn, rd];
    }
    n *= 10;
    d *= 10;
  }
  return [Math.round(n), Math.round(d)];
}

export function makeFrac(num, den = 1) {
  const pair = toExactIntegers(num, den);
  if (!pair || pair[1] === 0) return null;
  let [n, d] = pair;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  if (n === 0) return { n: 0, d: 1 };
  const divisor = gcd(n, d);
  return { n: n / divisor, d: d / divisor };
}

export function fracToNumber(frac) {
  if (!frac) return null;
  return frac.n / frac.d;
}

export function formatFrac(frac) {
  if (!frac) return 'undefined';
  if (frac.d === 1) return formatSigned(frac.n);
  return `${frac.n < 0 ? '−' : ''}${Math.abs(frac.n)}/${frac.d}`;
}

export function addFrac(a, b) {
  if (!a || !b) return null;
  return makeFrac(a.n * b.d + b.n * a.d, a.d * b.d);
}

export function subFrac(a, b) {
  if (!a || !b) return null;
  return makeFrac(a.n * b.d - b.n * a.d, a.d * b.d);
}

export function mulFrac(a, b) {
  if (!a || !b) return null;
  return makeFrac(a.n * b.n, a.d * b.d);
}

export function divFrac(a, b) {
  if (!a || !b || b.n === 0) return null;
  return makeFrac(a.n * b.d, a.d * b.n);
}

export function eqFrac(a, b) {
  if (!a || !b) return false;
  return a.n === b.n && a.d === b.d;
}

export function formatRatio(num, den = 1) {
  return formatFrac(makeFrac(num, den));
}

export function apTerm(a, d, n) {
  if (!Number.isFinite(a) || !Number.isFinite(d) || !Number.isInteger(n) || n < 1) return null;
  return cleanFloat(a + (n - 1) * d);
}

export function apSequence(a, d, count) {
  if (!Number.isFinite(a) || !Number.isFinite(d) || !Number.isFinite(count)) return [];
  const len = Math.max(0, Math.floor(count));
  const out = [];
  for (let n = 1; n <= len; n += 1) {
    out.push(cleanFloat(a + (n - 1) * d));
  }
  return out;
}

export function apSum(a, d, n) {
  if (!Number.isFinite(a) || !Number.isFinite(d) || !Number.isInteger(n) || n < 0) return null;
  if (n === 0) return 0;
  return cleanFloat((n * (2 * a + (n - 1) * d)) / 2);
}

export function apRunningSums(a, d, count) {
  if (!Number.isFinite(a) || !Number.isFinite(d) || !Number.isFinite(count)) return [];
  const len = Math.max(0, Math.floor(count));
  const out = [];
  let running = 0;
  for (let n = 1; n <= len; n += 1) {
    running = cleanFloat(running + a + (n - 1) * d);
    out.push(running);
  }
  return out;
}

export function analyzeDifferences(terms) {
  if (!Array.isArray(terms) || terms.length < 2) {
    return { diffs: [], isAp: false, commonDiff: null, firstMismatchIndex: -1 };
  }
  const diffs = [];
  for (let k = 0; k < terms.length - 1; k += 1) {
    diffs.push(cleanFloat(terms[k + 1] - terms[k]));
  }
  const base = diffs[0];
  const firstMismatchIndex = diffs.findIndex((diff) => Math.abs(diff - base) > 1e-9);
  const isAp = firstMismatchIndex === -1;
  return {
    diffs,
    isAp,
    commonDiff: isAp ? base : null,
    firstMismatchIndex,
  };
}

export function reconstructAp(i, ai, j, aj) {
  if (!Number.isInteger(i) || i < 1 || !Number.isInteger(j) || j < 1 || !Number.isFinite(ai) || !Number.isFinite(aj)) {
    return {
      valid: false,
      duplicate: false,
      conflict: false,
      reason: 'Indices must be positive integers (n ≥ 1)',
      a: null,
      d: null,
      aFrac: null,
      dFrac: null,
      indexDiff: null,
      valueDiff: null,
    };
  }
  if (i === j) {
    const conflict = Math.abs(ai - aj) > 1e-9;
    return {
      valid: false,
      duplicate: true,
      conflict,
      reason: conflict
        ? `Conflicting values at a_${i}`
        : `Same index (${i}) cannot fix a unique AP`,
      a: null,
      d: null,
      aFrac: null,
      dFrac: null,
      indexDiff: 0,
      valueDiff: cleanFloat(aj - ai),
    };
  }

  const indexDiff = j - i;
  const valueDiff = cleanFloat(aj - ai);
  const dFrac = makeFrac(valueDiff, indexDiff);
  const d = fracToNumber(dFrac);
  const aiFrac = makeFrac(ai);
  const aFrac = subFrac(aiFrac, mulFrac(makeFrac(i - 1), dFrac));
  const a = fracToNumber(aFrac);

  return {
    valid: true,
    duplicate: false,
    conflict: false,
    reason: '',
    i,
    ai,
    j,
    aj,
    indexDiff,
    valueDiff,
    d: cleanFloat(d),
    a: cleanFloat(a),
    dFrac,
    aFrac,
  };
}

export function apMeetingIndex(a1, d1, a2, d2) {
  const diffD = cleanFloat(d1 - d2);
  const diffA = cleanFloat(a2 - a1);

  if (Math.abs(diffD) <= 1e-9) {
    if (Math.abs(diffA) <= 1e-9) {
      return {
        status: 'identical',
        meets: true,
        allEqual: true,
        isIntegerIndex: true,
        n: 1,
        nExact: 1,
        nFrac: makeFrac(1),
        term: cleanFloat(a1),
        separation: 0,
      };
    }
    return {
      status: 'parallel',
      meets: false,
      allEqual: false,
      isIntegerIndex: false,
      n: null,
      nExact: null,
      nFrac: null,
      term: null,
      separation: cleanFloat(a1 - a2),
    };
  }

  const kFrac = makeFrac(diffA, diffD);
  const nFrac = addFrac(kFrac, makeFrac(1));
  const nExact = cleanFloat(1 + diffA / diffD);
  const roundedN = Math.round(nExact);
  const isInt = Math.abs(nExact - roundedN) <= 1e-9;

  if (isInt && roundedN >= 1) {
    return {
      status: 'meet',
      meets: true,
      allEqual: false,
      isIntegerIndex: true,
      n: roundedN,
      nExact: roundedN,
      nFrac,
      term: apTerm(a1, d1, roundedN),
      separation: 0,
    };
  }

  return {
    status: nExact < 1 ? 'before-start' : 'non-integer',
    meets: false,
    allEqual: false,
    isIntegerIndex: isInt,
    n: null,
    nExact,
    nFrac,
    term: cleanFloat(a1 + (nExact - 1) * d1),
    separation: null,
  };
}

export function solveTargetSumN(a, d, S) {
  if (!Number.isFinite(a) || !Number.isFinite(d) || !Number.isFinite(S)) {
    return {
      status: 'invalid',
      isLinear: false,
      infinite: false,
      coeffs: null,
      discriminant: null,
      roots: [],
      validN: [],
      rejectedRoots: [],
    };
  }

  if (Math.abs(d) <= 1e-12) {
    if (Math.abs(a) <= 1e-12) {
      const infinite = Math.abs(S) <= 1e-12;
      return {
        status: infinite ? 'all' : 'none',
        isLinear: true,
        infinite,
        coeffs: { A: 0, B: 0, C: cleanFloat(-2 * S) },
        discriminant: null,
        roots: [],
        validN: [],
        rejectedRoots: [],
      };
    }
    const nFrac = makeFrac(S, a);
    const nExact = cleanFloat(S / a);
    const rounded = Math.round(nExact);
    const isInt = Math.abs(nExact - rounded) <= 1e-9;
    const isValid = isInt && rounded >= 1;
    return {
      status: isValid ? 'found' : 'no-valid-n',
      isLinear: true,
      infinite: false,
      coeffs: { A: 0, B: cleanFloat(2 * a), C: cleanFloat(-2 * S) },
      discriminant: null,
      roots: [nExact],
      validN: isValid ? [rounded] : [],
      rejectedRoots: isValid
        ? []
        : [{
          value: nExact,
          frac: nFrac,
          reason: nExact <= 0 ? 'non-positive' : 'fractional',
        }],
    };
  }

  const A = d;
  const B = 2 * a - d;
  const C = -2 * S;
  const rawDisc = B * B - 4 * A * C;
  const discriminant = Math.abs(rawDisc) <= 1e-10 ? 0 : cleanFloat(rawDisc);

  if (discriminant < 0) {
    return {
      status: 'no-real-roots',
      isLinear: false,
      infinite: false,
      coeffs: { A: cleanFloat(A), B: cleanFloat(B), C: cleanFloat(C) },
      discriminant,
      roots: [],
      validN: [],
      rejectedRoots: [],
    };
  }

  const sqrtD = Math.sqrt(discriminant);
  const rawRoots = discriminant === 0
    ? [cleanFloat(-B / (2 * A))]
    : [cleanFloat((-B - sqrtD) / (2 * A)), cleanFloat((-B + sqrtD) / (2 * A))].sort((x, y) => x - y);

  const validN = [];
  const rejectedRoots = [];

  rawRoots.forEach((r) => {
    const rounded = Math.round(r);
    const isInt = Math.abs(r - rounded) <= 1e-8;
    if (isInt && rounded >= 1) {
      if (!validN.includes(rounded)) validN.push(rounded);
    } else {
      rejectedRoots.push({
        value: r,
        frac: isInt ? makeFrac(rounded) : makeFrac(r),
        reason: r <= 0 ? 'non-positive' : 'fractional',
      });
    }
  });

  return {
    status: validN.length > 0 ? 'found' : 'no-valid-n',
    isLinear: false,
    infinite: false,
    coeffs: { A: cleanFloat(A), B: cleanFloat(B), C: cleanFloat(C) },
    discriminant,
    roots: rawRoots,
    validN,
    rejectedRoots,
  };
}

export function simpleInterest(P, r, n) {
  if (!Number.isFinite(P) || !Number.isFinite(r) || !Number.isFinite(n) || n < 0) return null;
  return cleanFloat((P * r * n) / 100);
}

export function compoundAmount(P, r, n) {
  if (!Number.isFinite(P) || !Number.isFinite(r) || !Number.isFinite(n) || n < 0) return null;
  return cleanFloat(P * Math.pow(1 + r / 100, n));
}

export function spiralArcTotal(r0, d, n) {
  if (!Number.isFinite(r0) || !Number.isFinite(d) || !Number.isInteger(n) || n < 1) {
    return {
      valid: false,
      radii: [],
      piCoeff: 0,
      piCoeffFrac: makeFrac(0),
      approx22_7: 0,
      approx22_7Frac: makeFrac(0),
      exactValue: 0,
    };
  }
  const radii = apSequence(r0, d, n);
  const piCoeff = apSum(r0, d, n);
  const piCoeffFrac = makeFrac(piCoeff);
  const approx22_7Frac = mulFrac(piCoeffFrac, makeFrac(22, 7));
  const approx22_7 = cleanFloat(fracToNumber(approx22_7Frac));
  return {
    valid: radii.every((r) => r > 0),
    radii,
    piCoeff,
    piCoeffFrac,
    approx22_7,
    approx22_7Frac,
    exactValue: cleanFloat(piCoeff * Math.PI),
  };
}

export function potatoTotalDistance(a, d, n) {
  const s = apSum(a, d, n);
  if (s === null) return null;
  return cleanFloat(2 * s);
}

export function terraceStepVolume(rise, tread, width, steps) {
  if (
    !Number.isFinite(rise)
    || !Number.isFinite(tread)
    || !Number.isFinite(width)
    || !Number.isInteger(steps)
    || steps < 1
  ) {
    return null;
  }
  const stepSum = (steps * (steps + 1)) / 2;
  return cleanFloat(stepSum * rise * tread * width);
}

export function houseBalanceX(totalHouses) {
  if (!Number.isInteger(totalHouses) || totalHouses < 1) {
    return { valid: false, x: null, xExact: null, totalHouses, leftSum: null, rightSum: null, totalSum: null };
  }
  const totalSum = (totalHouses * (totalHouses + 1)) / 2;
  const xExact = Math.sqrt((totalHouses * (totalHouses + 1)) / 2);
  const rounded = Math.round(xExact);
  const valid = Math.abs(xExact - rounded) <= 1e-9 && rounded >= 1 && rounded <= totalHouses;
  const x = valid ? rounded : null;
  const leftSum = x !== null ? ((x - 1) * x) / 2 : null;
  const rightSum = x !== null ? totalSum - (x * (x + 1)) / 2 : null;
  return {
    valid,
    x,
    xExact: cleanFloat(xExact),
    totalHouses,
    leftSum,
    rightSum,
    totalSum,
  };
}
