const EPS = 1e-9;

function cleanFloat(value) {
  if (!Number.isFinite(value)) return value;
  const rounded = Number(value.toFixed(10));
  return Object.is(rounded, -0) ? 0 : rounded;
}

function approxEq(a, b, tol = EPS) {
  return Math.abs(a - b) <= tol;
}

function toExactIntegers(num, den = 1) {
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

export function clamp01(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function span(progress, start, end) {
  if (end === start) return progress >= end ? 1 : 0;
  return clamp01((progress - start) / (end - start));
}

export function lerp(from, to, t) {
  return from + (to - from) * clamp01(t);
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

export function formatNum(value, decimals = 2) {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || Math.abs(value) < 1e-10) return '0';
  const rounded = Number(value.toFixed(decimals));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return rounded < 0 ? `−${Math.abs(rounded)}` : String(rounded);
}

export function formatFrac(frac) {
  if (!frac) return 'undefined';
  if (frac.d === 1) return formatNum(frac.n, 0);
  return `${frac.n < 0 ? '−' : ''}${Math.abs(frac.n)}/${frac.d}`;
}

export function simplifyRadical(n) {
  if (!Number.isFinite(n) || n < -EPS) return '—';
  const val = Math.abs(n) < EPS ? 0 : n;
  if (val === 0) return '0';

  const nearestInt = Math.round(val);
  if (approxEq(val, nearestInt)) {
    const m = nearestInt;
    let outside = 1;
    let inside = m;
    for (let k = Math.floor(Math.sqrt(m)); k >= 2; k -= 1) {
      const sq = k * k;
      if (inside % sq === 0) {
        outside *= k;
        inside /= sq;
        break;
      }
    }
    if (inside === 1) return String(outside);
    if (outside === 1) return `√${inside}`;
    return `${outside}√${inside}`;
  }

  const root = Math.sqrt(val);
  if (approxEq(root, Number(root.toFixed(4)))) {
    return formatNum(root, 4);
  }
  return formatNum(root, 2);
}

export function quadrantOf(x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return 'Invalid';
  const cx = Math.abs(x) < EPS ? 0 : x;
  const cy = Math.abs(y) < EPS ? 0 : y;
  if (cx === 0 && cy === 0) return 'Origin';
  if (cy === 0) return cx > 0 ? '+x-axis' : '−x-axis';
  if (cx === 0) return cy > 0 ? '+y-axis' : '−y-axis';
  if (cx > 0 && cy > 0) return 'Quadrant I';
  if (cx < 0 && cy > 0) return 'Quadrant II';
  if (cx < 0 && cy < 0) return 'Quadrant III';
  return 'Quadrant IV';
}

export function distSq(p, q) {
  if (!p || !q) return 0;
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  return cleanFloat(dx * dx + dy * dy);
}

export function dist(p, q) {
  if (!p || !q) return 0;
  return cleanFloat(Math.hypot(q.x - p.x, q.y - p.y));
}

export function cross2D(A, B, C) {
  if (!A || !B || !C) return 0;
  return cleanFloat((B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x));
}

export function isCollinear(A, B, C) {
  if (!A || !B || !C) return false;
  const dx1 = toExactIntegers(B.x - A.x, 1);
  const dy1 = toExactIntegers(B.y - A.y, 1);
  const dx2 = toExactIntegers(C.x - A.x, 1);
  const dy2 = toExactIntegers(C.y - A.y, 1);
  if (dx1 && dy1 && dx2 && dy2) {
    const exact = dx1[0] * dy2[0] - dy1[0] * dx2[0];
    if (Math.abs(exact) === 0) return true;
  }
  return Math.abs(cross2D(A, B, C)) <= EPS;
}

export function classifyTriangle(A, B, C) {
  if (!A || !B || !C) {
    return {
      valid: false,
      type: 'Missing points',
      sideType: null,
      isRight: false,
      rightVertex: null,
      sidesSq: null,
      sides: null,
    };
  }
  const abSq = distSq(A, B);
  const bcSq = distSq(B, C);
  const caSq = distSq(C, A);
  const sidesSq = { AB: abSq, BC: bcSq, CA: caSq };
  const sides = { AB: dist(A, B), BC: dist(B, C), CA: dist(C, A) };

  if (abSq <= EPS || bcSq <= EPS || caSq <= EPS) {
    return {
      valid: false,
      type: 'Degenerate (coincident points)',
      sideType: null,
      isRight: false,
      rightVertex: null,
      sidesSq,
      sides,
    };
  }
  if (isCollinear(A, B, C)) {
    return {
      valid: false,
      type: 'Degenerate (collinear)',
      sideType: null,
      isRight: false,
      rightVertex: null,
      sidesSq,
      sides,
    };
  }

  let sideType = 'Scalene';
  if (approxEq(abSq, bcSq) && approxEq(bcSq, caSq)) {
    sideType = 'Equilateral';
  } else if (approxEq(abSq, bcSq) || approxEq(bcSq, caSq) || approxEq(caSq, abSq)) {
    sideType = 'Isosceles';
  }

  let rightVertex = null;
  if (approxEq(bcSq, abSq + caSq)) rightVertex = 'A';
  else if (approxEq(caSq, abSq + bcSq)) rightVertex = 'B';
  else if (approxEq(abSq, bcSq + caSq)) rightVertex = 'C';

  const isRight = rightVertex !== null;
  const type = isRight ? `Right ${sideType}` : sideType;

  return {
    valid: true,
    type,
    sideType,
    isRight,
    rightVertex,
    sidesSq,
    sides,
  };
}

function ptEq(p, q) {
  return approxEq(p.x, q.x) && approxEq(p.y, q.y);
}

function onSegmentStrictOrEnd(A, B, P) {
  return (
    P.x >= Math.min(A.x, B.x) - EPS
    && P.x <= Math.max(A.x, B.x) + EPS
    && P.y >= Math.min(A.y, B.y) - EPS
    && P.y <= Math.max(A.y, B.y) + EPS
  );
}

export function segmentsCross(A, B, C, D) {
  if (!A || !B || !C || !D) return false;
  const d1 = cross2D(C, D, A);
  const d2 = cross2D(C, D, B);
  const d3 = cross2D(A, B, C);
  const d4 = cross2D(A, B, D);

  if (((d1 > EPS && d2 < -EPS) || (d1 < -EPS && d2 > EPS))
      && ((d3 > EPS && d4 < -EPS) || (d3 < -EPS && d4 > EPS))) {
    return true;
  }

  const sharesEndpoint = ptEq(A, C) || ptEq(A, D) || ptEq(B, C) || ptEq(B, D);
  if (!sharesEndpoint) {
    if (Math.abs(d1) <= EPS && onSegmentStrictOrEnd(C, D, A)) return true;
    if (Math.abs(d2) <= EPS && onSegmentStrictOrEnd(C, D, B)) return true;
    if (Math.abs(d3) <= EPS && onSegmentStrictOrEnd(A, B, C)) return true;
    if (Math.abs(d4) <= EPS && onSegmentStrictOrEnd(A, B, D)) return true;
  } else {
    // Shared endpoint only counts as crossing if collinear segments overlap with positive length
    if (Math.abs(d1) <= EPS && Math.abs(d2) <= EPS) {
      const minAB = Math.min(A.x, B.x);
      const maxAB = Math.max(A.x, B.x);
      const minCD = Math.min(C.x, D.x);
      const maxCD = Math.max(C.x, D.x);
      const overlapX = Math.min(maxAB, maxCD) - Math.max(minAB, minCD);
      const minABy = Math.min(A.y, B.y);
      const maxABy = Math.max(A.y, B.y);
      const minCDy = Math.min(C.y, D.y);
      const maxCDy = Math.max(C.y, D.y);
      const overlapY = Math.min(maxABy, maxCDy) - Math.max(minABy, minCDy);
      if (overlapX > EPS || overlapY > EPS) return true;
    }
  }
  return false;
}

export function midpoint(A, B) {
  if (!A || !B) return { x: 0, y: 0 };
  return {
    x: cleanFloat((A.x + B.x) / 2),
    y: cleanFloat((A.y + B.y) / 2),
  };
}

export function classifyQuad(A, B, C, D) {
  if (!A || !B || !C || !D) {
    return { valid: false, type: 'Missing points', isSquare: false, isRhombus: false, isRectangle: false, isParallelogram: false };
  }
  const verts = [A, B, C, D];
  for (let i = 0; i < 4; i += 1) {
    for (let j = i + 1; j < 4; j += 1) {
      if (distSq(verts[i], verts[j]) <= EPS) {
        return {
          valid: false,
          type: 'Degenerate (coincident vertices)',
          isSquare: false,
          isRhombus: false,
          isRectangle: false,
          isParallelogram: false,
        };
      }
    }
  }

  if (
    isCollinear(A, B, C)
    || isCollinear(B, C, D)
    || isCollinear(C, D, A)
    || isCollinear(D, A, B)
  ) {
    return {
      valid: false,
      type: 'Degenerate (collinear vertices)',
      isSquare: false,
      isRhombus: false,
      isRectangle: false,
      isParallelogram: false,
    };
  }

  if (segmentsCross(A, B, C, D) || segmentsCross(B, C, D, A)) {
    return {
      valid: false,
      type: 'Self-intersecting (crossed)',
      isSquare: false,
      isRhombus: false,
      isRectangle: false,
      isParallelogram: false,
    };
  }

  const abSq = distSq(A, B);
  const bcSq = distSq(B, C);
  const cdSq = distSq(C, D);
  const daSq = distSq(D, A);
  const acSq = distSq(A, C);
  const bdSq = distSq(B, D);
  const midAC = midpoint(A, C);
  const midBD = midpoint(B, D);

  const allSidesEqual = approxEq(abSq, bcSq) && approxEq(bcSq, cdSq) && approxEq(cdSq, daSq);
  const oppSidesEqual = approxEq(abSq, cdSq) && approxEq(bcSq, daSq);
  const diagsEqual = approxEq(acSq, bdSq);
  const diagsBisect = approxEq(midAC.x, midBD.x) && approxEq(midAC.y, midBD.y);

  const isParallelogram = oppSidesEqual && diagsBisect;
  const isRectangle = isParallelogram && diagsEqual;
  const isRhombus = allSidesEqual;
  const isSquare = allSidesEqual && diagsEqual;

  let type = 'Quadrilateral';
  if (isSquare) type = 'Square';
  else if (isRhombus) type = 'Rhombus';
  else if (isRectangle) type = 'Rectangle';
  else if (isParallelogram) type = 'Parallelogram';

  return {
    valid: true,
    type,
    isSquare,
    isRhombus,
    isRectangle,
    isParallelogram,
    sidesSq: { AB: abSq, BC: bcSq, CD: cdSq, DA: daSq },
    sides: { AB: dist(A, B), BC: dist(B, C), CD: dist(C, D), DA: dist(D, A) },
    diagonalsSq: { AC: acSq, BD: bdSq },
    diagonals: { AC: dist(A, C), BD: dist(B, D) },
    midAC,
    midBD,
  };
}

function formatLinearTerm(coeff, variable, isFirst) {
  if (Math.abs(coeff) < EPS) return '';
  const neg = coeff < 0;
  const absVal = Math.abs(coeff);
  const mag = approxEq(absVal, 1) ? '' : formatNum(absVal, 2);
  if (isFirst) return `${neg ? '−' : ''}${mag}${variable}`;
  return `${neg ? ' − ' : ' + '}${mag}${variable}`;
}

export function perpBisector(A, B) {
  if (!A || !B || distSq(A, B) <= EPS) {
    return {
      valid: false,
      a: 0,
      b: 0,
      c: 0,
      mid: A || { x: 0, y: 0 },
      equation: 'Points coincide',
      xIntercept: null,
      yIntercept: null,
    };
  }

  let a = B.x - A.x;
  let b = B.y - A.y;
  let c = (B.x * B.x - A.x * A.x + B.y * B.y - A.y * A.y) / 2;

  const firstSign = Math.abs(a) > EPS ? (a < 0 ? -1 : 1) : (b < 0 ? -1 : 1);
  a *= firstSign;
  b *= firstSign;
  c *= firstSign;

  const intA = toExactIntegers(a, 1);
  const intB = toExactIntegers(b, 1);
  const intC = toExactIntegers(c, 1);
  if (intA && intB && intC) {
    const g = gcd(gcd(intA[0], intB[0]), intC[0]);
    if (g > 1) {
      a = cleanFloat(a / g);
      b = cleanFloat(b / g);
      c = cleanFloat(c / g);
    }
  } else {
    a = cleanFloat(a);
    b = cleanFloat(b);
    c = cleanFloat(c);
  }

  const parts = [];
  if (Math.abs(a) > EPS) parts.push(formatLinearTerm(a, 'x', true));
  if (Math.abs(b) > EPS) parts.push(formatLinearTerm(b, 'y', parts.length === 0));
  const equation = `${parts.join('')} = ${formatNum(c, 2)}`;

  return {
    valid: true,
    a,
    b,
    c,
    mid: midpoint(A, B),
    equation,
    xIntercept: Math.abs(a) > EPS ? { x: cleanFloat(c / a), y: 0 } : null,
    yIntercept: Math.abs(b) > EPS ? { x: 0, y: cleanFloat(c / b) } : null,
  };
}

export function solveMissingCoord(fixedPt, fixedVal, r, unknownAxis = 'y') {
  if (!fixedPt || !Number.isFinite(fixedVal) || !Number.isFinite(r) || r < 0) {
    return { rhs: -1, count: 0, values: [] };
  }
  const fixedDiff = unknownAxis === 'x' ? fixedVal - fixedPt.y : fixedVal - fixedPt.x;
  const centerVal = unknownAxis === 'x' ? fixedPt.x : fixedPt.y;
  let rhs = r * r - fixedDiff * fixedDiff;
  if (Math.abs(rhs) < EPS) rhs = 0;

  if (rhs < 0) {
    return { rhs: cleanFloat(rhs), count: 0, values: [] };
  }
  if (rhs === 0) {
    return { rhs: 0, count: 1, values: [cleanFloat(centerVal)] };
  }
  const delta = Math.sqrt(rhs);
  return {
    rhs: cleanFloat(rhs),
    count: 2,
    values: [cleanFloat(centerVal + delta), cleanFloat(centerVal - delta)],
  };
}

export function sectionPoint(A, B, m, n) {
  if (!A || !B || !Number.isFinite(m) || !Number.isFinite(n) || m <= 0 || n <= 0) {
    return null;
  }
  const total = m + n;
  return {
    x: cleanFloat((m * B.x + n * A.x) / total),
    y: cleanFloat((m * B.y + n * A.y) / total),
  };
}

export function findDivisionRatio(A, B, P) {
  if (!A || !B || !P) {
    return { valid: false, reason: 'missing', t: null, tFrac: null, m: null, n: null, ratioText: '—' };
  }
  if (distSq(A, B) <= EPS) {
    return { valid: false, reason: 'coincident-endpoints', t: null, tFrac: null, m: null, n: null, ratioText: '—' };
  }
  if (!isCollinear(A, B, P)) {
    return { valid: false, reason: 'not-collinear', t: null, tFrac: null, m: null, n: null, ratioText: '—' };
  }

  const dx = B.x - A.x;
  const dy = B.y - A.y;
  const useX = Math.abs(dx) >= Math.abs(dy);
  const num = useX ? P.x - A.x : P.y - A.y;
  const den = useX ? dx : dy;
  const t = num / den;

  if (t <= EPS || t >= 1 - EPS) {
    const reason = t < -EPS || t > 1 + EPS ? 'outside-segment' : 'at-endpoint';
    return {
      valid: false,
      reason,
      t: cleanFloat(t),
      tFrac: makeFrac(num, den),
      m: null,
      n: null,
      ratioText: '—',
    };
  }

  const tFrac = makeFrac(num, den);
  const m = tFrac ? tFrac.n : cleanFloat(t);
  const n = tFrac ? tFrac.d - tFrac.n : cleanFloat(1 - t);

  return {
    valid: true,
    reason: 'internal',
    t: cleanFloat(t),
    tFrac,
    m,
    n,
    ratioText: `${m}:${n}`,
  };
}

export function equalPartitions(A, B, k) {
  const count = Math.trunc(k);
  if (!A || !B || !Number.isFinite(k) || count < 2) return [];
  const points = [];
  for (let j = 1; j < count; j += 1) {
    const divisor = gcd(j, count - j);
    const m = j / divisor;
    const n = (count - j) / divisor;
    const xNum = (count - j) * A.x + j * B.x;
    const yNum = (count - j) * A.y + j * B.y;
    points.push({
      j,
      x: cleanFloat(xNum / count),
      y: cleanFloat(yNum / count),
      xFrac: makeFrac(xNum, count),
      yFrac: makeFrac(yNum, count),
      m,
      n,
      ratioText: `${m}:${n}`,
    });
  }
  return points;
}

export function axisIntersection(A, B, axis = 'x') {
  if (!A || !B) {
    return { status: 'invalid', intersects: false, internal: false, point: null, t: null, m: null, n: null, ratioText: '—' };
  }
  const v1 = axis === 'x' ? A.y : A.x;
  const v2 = axis === 'x' ? B.y : B.x;

  if (Math.abs(v1) <= EPS && Math.abs(v2) <= EPS) {
    return {
      status: 'on-axis',
      intersects: true,
      internal: false,
      point: null,
      xFrac: null,
      yFrac: null,
      t: null,
      m: null,
      n: null,
      ratioText: 'infinitely many',
    };
  }

  const denom = v2 - v1;
  if (Math.abs(denom) <= EPS) {
    return {
      status: 'parallel',
      intersects: false,
      internal: false,
      point: null,
      xFrac: null,
      yFrac: null,
      t: null,
      m: null,
      n: null,
      ratioText: 'none',
    };
  }

  const t = -v1 / denom;
  const tFrac = makeFrac(-v1, denom);
  const px = axis === 'y' ? 0 : cleanFloat(A.x + t * (B.x - A.x));
  const py = axis === 'x' ? 0 : cleanFloat(A.y + t * (B.y - A.y));
  const point = { x: px, y: py };
  const xFrac = axis === 'y' ? { n: 0, d: 1 } : makeFrac(A.x * denom + (-v1) * (B.x - A.x), denom);
  const yFrac = axis === 'x' ? { n: 0, d: 1 } : makeFrac(A.y * denom + (-v1) * (B.y - A.y), denom);

  if (t < -EPS || t > 1 + EPS) {
    return {
      status: 'outside',
      intersects: false,
      internal: false,
      point,
      xFrac,
      yFrac,
      t: cleanFloat(t),
      tFrac,
      m: null,
      n: null,
      ratioText: 'outside',
    };
  }

  if (Math.abs(t) <= EPS || Math.abs(t - 1) <= EPS) {
    return {
      status: 'endpoint',
      intersects: true,
      internal: false,
      point,
      xFrac,
      yFrac,
      t: Math.abs(t) <= EPS ? 0 : 1,
      tFrac: Math.abs(t) <= EPS ? { n: 0, d: 1 } : { n: 1, d: 1 },
      m: null,
      n: null,
      ratioText: 'endpoint',
    };
  }

  const m = tFrac ? tFrac.n : cleanFloat(t);
  const n = tFrac ? tFrac.d - tFrac.n : cleanFloat(1 - t);
  return {
    status: 'internal',
    intersects: true,
    internal: true,
    point,
    xFrac,
    yFrac,
    t: cleanFloat(t),
    tFrac,
    m,
    n,
    ratioText: `${m}:${n}`,
  };
}

export function parallelogramD(A, B, C) {
  if (!A || !B || !C || isCollinear(A, B, C)) {
    return { valid: false, D: null, mid: null };
  }
  const D = {
    x: cleanFloat(A.x + C.x - B.x),
    y: cleanFloat(A.y + C.y - B.y),
  };
  return {
    valid: true,
    D,
    mid: midpoint(A, C),
  };
}

export function circleOtherEnd(O, B) {
  if (!O || !B || distSq(O, B) <= EPS) {
    return { valid: false, A: null, radius: 0, radiusSq: 0 };
  }
  const A = {
    x: cleanFloat(2 * O.x - B.x),
    y: cleanFloat(2 * O.y - B.y),
  };
  const radiusSq = distSq(O, B);
  return {
    valid: true,
    A,
    radius: dist(O, B),
    radiusSq,
  };
}

export function rhombusArea(A, B, C, D) {
  const quad = classifyQuad(A, B, C, D);
  if (!quad.valid || !quad.isRhombus) {
    return {
      valid: false,
      area: null,
      acSq: quad.diagonalsSq?.AC ?? null,
      bdSq: quad.diagonalsSq?.BD ?? null,
      ac: quad.diagonals?.AC ?? null,
      bd: quad.diagonals?.BD ?? null,
      reason: quad.valid ? 'not-rhombus' : quad.type,
    };
  }
  const acSq = quad.diagonalsSq.AC;
  const bdSq = quad.diagonalsSq.BD;
  const rawArea = 0.5 * Math.sqrt(acSq * bdSq);
  const nearest = Math.round(rawArea);
  const area = approxEq(rawArea, nearest) ? nearest : cleanFloat(rawArea);
  return {
    valid: true,
    area,
    acSq,
    bdSq,
    ac: quad.diagonals.AC,
    bd: quad.diagonals.BD,
    reason: 'rhombus',
  };
}
