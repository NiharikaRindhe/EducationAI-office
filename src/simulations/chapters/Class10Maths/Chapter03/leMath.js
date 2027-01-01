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
  if (Object.is(value, -0) || value === 0) return '0';
  if (Number.isInteger(value)) return value < 0 ? `−${Math.abs(value)}` : String(value);
  const rounded = Number(value.toFixed(4));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return rounded < 0 ? `−${Math.abs(rounded)}` : String(rounded);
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

export function formatRatio(num, den) {
  return formatFrac(makeFrac(num, den));
}

export function formatPoint(x, y) {
  return `(${formatSigned(x)}, ${formatSigned(y)})`;
}

export function formatPointFrac(xFrac, yFrac) {
  if (!xFrac || !yFrac) return '—';
  return `(${formatFrac(xFrac)}, ${formatFrac(yFrac)})`;
}

export function isValidLine(eq) {
  if (!eq) return false;
  const { a = 0, b = 0, c = 0 } = eq;
  return Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(c) && (a !== 0 || b !== 0);
}

function formatTerm(coef, varName, isFirst) {
  if (coef === 0) return '';
  const abs = Math.abs(coef);
  const mag = abs === 1 ? varName : `${formatSigned(abs)}${varName}`;
  if (isFirst) return coef < 0 ? `−${mag}` : mag;
  return coef < 0 ? ` − ${mag}` : ` + ${mag}`;
}

export function formatLinearEq(eq, vars = ['x', 'y'], standardZero = false) {
  if (!eq) return '';
  const a = eq.a ?? 0;
  const b = eq.b ?? 0;
  const c = eq.c ?? 0;
  const [vx, vy] = vars;
  const parts = [];
  if (a !== 0) parts.push(formatTerm(a, vx, true));
  if (b !== 0) parts.push(formatTerm(b, vy, parts.length === 0));
  const lhs = parts.join('') || '0';
  if (!standardZero) {
    return `${lhs} = ${formatSigned(c)}`;
  }
  const negC = -c;
  const cPart = negC === 0
    ? ''
    : parts.length === 0
      ? formatSigned(negC)
      : negC < 0
        ? ` − ${formatSigned(Math.abs(negC))}`
        : ` + ${formatSigned(negC)}`;
  return `${lhs}${cPart} = 0`;
}

export function evalY(eq, x) {
  if (!isValidLine(eq) || eq.b === 0) return null;
  return (eq.c - eq.a * x) / eq.b;
}

export function evalX(eq, y) {
  if (!isValidLine(eq) || eq.a === 0) return null;
  return (eq.c - eq.b * y) / eq.a;
}

export function residual(eq, x, y) {
  if (!eq) return NaN;
  return eq.a * x + eq.b * y - eq.c;
}

export function satisfiesLine(eq, x, y, eps = 1e-9) {
  if (!isValidLine(eq)) return false;
  return Math.abs(residual(eq, x, y)) <= eps;
}

export function lineIntercepts(eq) {
  if (!isValidLine(eq)) return { xIntercept: null, yIntercept: null, xNum: null, yNum: null };
  const xIntercept = eq.a !== 0 ? makeFrac(eq.c, eq.a) : null;
  const yIntercept = eq.b !== 0 ? makeFrac(eq.c, eq.b) : null;
  return {
    xIntercept,
    yIntercept,
    xNum: fracToNumber(xIntercept),
    yNum: fracToNumber(yIntercept),
  };
}

export function solvePair(eq1, eq2) {
  if (!isValidLine(eq1) || !isValidLine(eq2)) {
    return {
      status: 'invalid',
      kind: 'invalid',
      consistent: false,
      dependent: false,
      det: 0,
      x: null,
      y: null,
      xFrac: null,
      yFrac: null,
      label: 'Invalid equation (0x + 0y = c)',
    };
  }
  const { a: a1, b: b1, c: c1 } = eq1;
  const { a: a2, b: b2, c: c2 } = eq2;
  const det = a1 * b2 - a2 * b1;
  const dx = c1 * b2 - c2 * b1;
  const dy = a1 * c2 - a2 * c1;
  const eps = 1e-11;

  if (Math.abs(det) > eps) {
    const xFrac = makeFrac(dx, det);
    const yFrac = makeFrac(dy, det);
    return {
      status: 'unique',
      kind: 'intersecting',
      consistent: true,
      dependent: false,
      det,
      x: dx / det,
      y: dy / det,
      xFrac,
      yFrac,
      label: 'Intersecting (Unique Solution)',
    };
  }

  if (Math.abs(dx) <= eps && Math.abs(dy) <= eps) {
    return {
      status: 'infinite',
      kind: 'coincident',
      consistent: true,
      dependent: true,
      det: 0,
      x: null,
      y: null,
      xFrac: null,
      yFrac: null,
      label: 'Coincident (Infinitely Many Solutions)',
    };
  }

  return {
    status: 'none',
    kind: 'parallel',
    consistent: false,
    dependent: false,
    det: 0,
    x: null,
    y: null,
    xFrac: null,
    yFrac: null,
    label: 'Parallel (No Solution)',
  };
}

export function compareCoeffRatios(eq1, eq2) {
  const solution = solvePair(eq1, eq2);
  if (solution.status === 'invalid') {
    return {
      a1a2: null,
      b1b2: null,
      c1c2: null,
      a1a2Text: '—',
      b1b2Text: '—',
      c1c2Text: '—',
      rule: 'Invalid equation',
      classification: solution,
    };
  }
  const a1a2 = eq2.a !== 0 ? makeFrac(eq1.a, eq2.a) : null;
  const b1b2 = eq2.b !== 0 ? makeFrac(eq1.b, eq2.b) : null;
  const c1c2 = eq2.c !== 0 ? makeFrac(eq1.c, eq2.c) : null;
  const a1a2Text = eq2.a === 0 ? (eq1.a === 0 ? '0/0' : `${formatSigned(eq1.a)}/0`) : formatFrac(a1a2);
  const b1b2Text = eq2.b === 0 ? (eq1.b === 0 ? '0/0' : `${formatSigned(eq1.b)}/0`) : formatFrac(b1b2);
  const c1c2Text = eq2.c === 0 ? (eq1.c === 0 ? '0/0' : `${formatSigned(eq1.c)}/0`) : formatFrac(c1c2);

  let rule = 'a₁/a₂ ≠ b₁/b₂';
  if (solution.kind === 'parallel') rule = 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂';
  if (solution.kind === 'coincident') rule = 'a₁/a₂ = b₁/b₂ = c₁/c₂';

  return {
    a1a2,
    b1b2,
    c1c2,
    a1a2Text,
    b1b2Text,
    c1c2Text,
    rule,
    classification: solution,
  };
}

export function clipLineToBounds(eq, xMin, xMax, yMin, yMax) {
  if (!isValidLine(eq)) return null;
  const { a, b, c } = eq;
  const hits = [];
  const eps = 1e-9;

  if (Math.abs(b) > eps) {
    const yLeft = (c - a * xMin) / b;
    if (yLeft >= yMin - eps && yLeft <= yMax + eps) {
      hits.push({ x: xMin, y: Math.min(yMax, Math.max(yMin, yLeft)) });
    }
    const yRight = (c - a * xMax) / b;
    if (yRight >= yMin - eps && yRight <= yMax + eps) {
      hits.push({ x: xMax, y: Math.min(yMax, Math.max(yMin, yRight)) });
    }
  }
  if (Math.abs(a) > eps) {
    const xBottom = (c - b * yMin) / a;
    if (xBottom >= xMin - eps && xBottom <= xMax + eps) {
      hits.push({ x: Math.min(xMax, Math.max(xMin, xBottom)), y: yMin });
    }
    const xTop = (c - b * yMax) / a;
    if (xTop >= xMin - eps && xTop <= xMax + eps) {
      hits.push({ x: Math.min(xMax, Math.max(xMin, xTop)), y: yMax });
    }
  }

  const unique = [];
  hits.forEach((pt) => {
    if (!unique.some((u) => Math.hypot(u.x - pt.x, u.y - pt.y) < 1e-5)) {
      unique.push(pt);
    }
  });
  if (unique.length < 2) return null;
  unique.sort((p1, p2) => (p1.x !== p2.x ? p1.x - p2.x : p1.y - p2.y));
  return [unique[0], unique[unique.length - 1]];
}

export function triangleArea(p1, p2, p3) {
  return 0.5 * Math.abs(
    p1.x * (p2.y - p3.y) + p2.x * (p3.y - p1.y) + p3.x * (p1.y - p2.y),
  );
}

export function triangleWithXAxis(eq1, eq2) {
  const sol = solvePair(eq1, eq2);
  if (sol.status !== 'unique') {
    return { valid: false, reason: 'Lines do not intersect at a unique point', vertices: [] };
  }
  const i1 = lineIntercepts(eq1);
  const i2 = lineIntercepts(eq2);
  if (!i1.xIntercept || !i2.xIntercept) {
    return { valid: false, reason: 'One line is parallel to the x-axis', vertices: [] };
  }
  if (Math.abs(sol.y) < 1e-9 || Math.abs(i1.xNum - i2.xNum) < 1e-9) {
    return { valid: false, reason: 'Vertices are collinear on the x-axis', vertices: [] };
  }
  const baseFrac = makeFrac(Math.abs(i1.xIntercept.n * i2.xIntercept.d - i2.xIntercept.n * i1.xIntercept.d), i1.xIntercept.d * i2.xIntercept.d);
  const heightFrac = makeFrac(Math.abs(sol.yFrac.n), sol.yFrac.d);
  const areaFrac = mulFrac(makeFrac(1, 2), mulFrac(baseFrac, heightFrac));

  const v1 = { x: i1.xNum, y: 0, xFrac: i1.xIntercept, yFrac: makeFrac(0, 1) };
  const v2 = { x: i2.xNum, y: 0, xFrac: i2.xIntercept, yFrac: makeFrac(0, 1) };
  const v3 = { x: sol.x, y: sol.y, xFrac: sol.xFrac, yFrac: sol.yFrac };
  const vertices = v1.x <= v2.x ? [v1, v2, v3] : [v2, v1, v3];

  return {
    valid: true,
    vertices,
    base: fracToNumber(baseFrac),
    height: fracToNumber(heightFrac),
    area: fracToNumber(areaFrac),
    baseFrac,
    heightFrac,
    areaFrac,
  };
}

export function scaleLine(eq, factor) {
  if (!isValidLine(eq) || !Number.isFinite(factor) || factor === 0) return null;
  return { a: eq.a * factor, b: eq.b * factor, c: eq.c * factor };
}
