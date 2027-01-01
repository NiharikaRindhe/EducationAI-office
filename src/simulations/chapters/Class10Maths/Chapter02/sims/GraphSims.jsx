import { formatPoly, formatSigned, lerp, polyAt, span } from '../polyMath';
import { Caption, Plot, Stage } from './polyKit';

function quad(a, b, c) {
  return (x) => a * x * x + b * x + c;
}

export function Sim05Shape({ preset = 'up', values = {} }) {
  const progress = values.progress ?? 0;
  const scenes = {
    plain: { a: 1, b: 0, c: 0 },
    up: { a: 1, b: 0, c: -4 },
    down: { a: -1, b: 0, c: -4 },
    narrow: { a: 2, b: 0, c: -4 },
    intercept: { a: 1, b: 2, c: -5 },
  };
  const base = scenes[preset] || scenes.up;
  const a = values.lead ?? base.a;
  const c = values.constant ?? base.c;
  const b = preset === 'intercept' ? base.b : 0;
  const lead = a === 0 ? 1 : a;
  const draw = span(progress, 0, 45);
  const reveal = span(progress, 45, 100);
  const fn = quad(lead, b, c);
  return (
    <Stage title={lead > 0 ? 'Positive x² opens upward' : 'Negative x² opens downward'}>
      <Plot xMin={-4} xMax={4} yMin={-8} yMax={8} fn={fn} draw={Math.max(draw, 0.2)}>
        {({ X, Y }) => (
          <g opacity={reveal}>
            <circle cx={X(0)} cy={Y(c)} r="6" fill="#b45309" />
            <Caption x={X(0) + 36} y={Y(c)}>{`c = ${formatSigned(c)}`}</Caption>
            <polygon points={lead > 0 ? `${X(-3)},${Y(fn(-3)) + 14} ${X(-3) - 6},${Y(fn(-3)) + 2} ${X(-3) + 6},${Y(fn(-3)) + 2}` : `${X(-3)},${Y(fn(-3)) - 14} ${X(-3) - 6},${Y(fn(-3)) - 2} ${X(-3) + 6},${Y(fn(-3)) - 2}`} fill="#0f766e" />
          </g>
        )}
      </Plot>
      <Caption x={320} y={328}>{formatPoly([c, b, lead])}</Caption>
    </Stage>
  );
}

function rootCount(a, t) {
  if (Math.abs(t) < 0.001) return { count: 1, roots: [0], name: '1 zero. The curve touches once.' };
  if ((a > 0 && t < 0) || (a < 0 && t > 0)) {
    const gap = Math.sqrt(Math.abs(t / a));
    return { count: 2, roots: [-gap, gap], name: '2 zeroes. Two crossings.' };
  }
  return { count: 0, roots: [], name: 'No zero. The curve misses the x-axis.' };
}

export function Sim06Cases({ preset = 'rise', values = {} }) {
  const progress = values.progress ?? 0;
  const fixed = {
    minus4: { a: 1, t: -4, b: 0, shift: 0 },
    touch: { a: 1, t: 0, b: 0, shift: 0 },
    plus4: { a: 1, t: 4, b: 0, shift: 0 },
    square: { a: 1, t: 9, b: -6, shift: 3 },
    down9: { a: -1, t: 9, b: 0, shift: 0 },
    down1: { a: -1, t: -1, b: 0, shift: 0 },
  };
  let a = 1;
  let t = Math.round(lerp(-4, 4, progress / 100) * 10) / 10;
  let b = 0;
  let shift = 0;
  if (preset === 'fall') {
    a = -1;
    t = Math.round(lerp(4, -4, progress / 100) * 10) / 10;
  } else if (fixed[preset]) {
    ({ a, t, b, shift } = fixed[preset]);
  }
  const info = preset === 'square'
    ? { count: 1, roots: [3], name: '1 zero. A repeated root touches once.' }
    : rootCount(a, t);
  const fn = (x) => a * (x - shift) * (x - shift) + (preset === 'square' ? 0 : t);
  const reveal = fixed[preset] ? span(progress, 20, 80) : 1;
  const window = preset === 'square' ? { xMin: 0, xMax: 6 } : { xMin: -4, xMax: 4 };
  return (
    <Stage title={info.name}>
      <Plot xMin={window.xMin} xMax={window.xMax} yMin={-6} yMax={8} fn={fn} markXs={info.roots} draw={1}>
        {({ X, axisY }) => (
          <g opacity={reveal}>
            {info.roots.map((root) => (
              <circle key={root} cx={X(root)} cy={axisY} r="7" fill="#0f766e" />
            ))}
          </g>
        )}
      </Plot>
      <Caption x={320} y={328}>{preset === 'square' ? '(x − 3)²' : formatPoly(b ? [t, b, a] : [t, 0, a])}</Caption>
    </Stage>
  );
}

const CUBICS = {
  three: { coeffs: [0, -4, 0, 1], roots: [{ x: -2, kind: 'cross' }, { x: 0, kind: 'cross' }, { x: 2, kind: 'cross' }], xMin: -3, xMax: 3, yMin: -6, yMax: 6 },
  cube: { coeffs: [0, 0, 0, 1], roots: [{ x: 0, kind: 'cross' }], xMin: -2, xMax: 2, yMin: -4, yMax: 4 },
  touch: { coeffs: [0, 0, -1, 1], roots: [{ x: 0, kind: 'touch' }, { x: 1, kind: 'cross' }], xMin: -2, xMax: 3, yMin: -3, yMax: 4 },
  one: { coeffs: [0, 1, 0, 1], roots: [{ x: 0, kind: 'cross' }], xMin: -2, xMax: 2, yMin: -4, yMax: 4 },
};

export function Sim07Cubic({ preset = 'three', values = {} }) {
  const scene = CUBICS[preset] || CUBICS.three;
  const progress = values.progress ?? 0;
  const shown = Math.ceil(span(progress, 15, 90) * scene.roots.length);
  return (
    <Stage title={scene.roots.length === 1 ? 'One real zero' : `${scene.roots.length} distinct zeroes`}>
      <Plot xMin={scene.xMin} xMax={scene.xMax} yMin={scene.yMin} yMax={scene.yMax} fn={(x) => polyAt(scene.coeffs, x)} markXs={scene.roots.map((root) => root.x)} draw={span(progress, 0, 40) || 0.15}>
        {({ X, axisY }) => (
          <g>
            {scene.roots.slice(0, shown).map((root) => (
              <g key={root.x}>
                <circle cx={X(root.x)} cy={axisY} r={root.kind === 'touch' ? 9 : 6} fill={root.kind === 'touch' ? 'none' : '#0f766e'} stroke="#0f766e" strokeWidth="2" />
                <Caption x={X(root.x)} y={axisY - 16}>{root.kind === 'touch' ? 'touch' : 'cross'}</Caption>
              </g>
            ))}
          </g>
        )}
      </Plot>
      <Caption x={320} y={328}>{formatPoly(scene.coeffs)}</Caption>
    </Stage>
  );
}

const CASES = {
  two: { coeffs: [2, -3, 0, 1], roots: [-2, 1], degree: 3, xMin: -3, xMax: 3, yMin: -8, yMax: 6 },
  four: { coeffs: [4, 0, -5, 0, 1], roots: [-2, -1, 1, 2], degree: 4, xMin: -3, xMax: 3, yMin: -2, yMax: 6 },
  none: { coeffs: [1, 0, 1], roots: [], degree: 2, xMin: -3, xMax: 3, yMin: -1, yMax: 8 },
  triple: { coeffs: [0, -1, 0, 1], roots: [-1, 0, 1], degree: 3, xMin: -2, xMax: 2, yMin: -2, yMax: 2 },
  once: { coeffs: [4, -4, 1], roots: [2], degree: 2, xMin: -1, xMax: 5, yMin: -1, yMax: 6 },
};

export function Sim08Detective({ preset = 'two', values = {} }) {
  const scene = CASES[preset] || CASES.two;
  const progress = values.progress ?? 0;
  const scan = lerp(scene.xMin, scene.xMax, span(progress, 5, 75));
  const reveal = span(progress, 78, 100);
  const found = scene.roots.filter((root) => scan >= root);
  return (
    <Stage title={reveal > 0.7 ? `${found.length} zeroes. Degree ${scene.degree} allows at most ${scene.degree}.` : 'Pins land only on the x-axis'}>
      <Plot xMin={scene.xMin} xMax={scene.xMax} yMin={scene.yMin} yMax={scene.yMax} fn={(x) => polyAt(scene.coeffs, x)} markXs={scene.roots} draw={1}>
        {({ X, Y, frame, axisY }) => (
          <g>
            <line x1={X(scan)} y1={frame.top} x2={X(scan)} y2={frame.bottom} stroke="#94a3b8" strokeDasharray="3 3" />
            <circle cx={X(0)} cy={Y(polyAt(scene.coeffs, 0))} r="4" fill="#f59e0b" />
            {found.map((root) => (
              <circle key={root} cx={X(root)} cy={axisY} r="7" fill="#0f766e" />
            ))}
          </g>
        )}
      </Plot>
      <Caption x={320} y={328}>{reveal > 0.5 ? formatPoly(scene.coeffs) : 'Equation hidden until the scan finishes'}</Caption>
    </Stage>
  );
}
