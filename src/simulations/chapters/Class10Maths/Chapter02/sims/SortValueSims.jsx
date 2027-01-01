import { formatPoly, formatRatio, formatSigned, lerp, polyAt, span } from '../polyMath';
import { Caption, Plot, Stage } from './polyKit';

const CURVES = {
  main: {
    coeffs: [-4, -3, 1],
    roots: [-1, 4],
    points: [[-2, 6], [-1, 0], [0, -4], [1, -6], [2, -6], [3, -4], [4, 0], [5, 6]],
    xMin: -2.5,
    xMax: 5.5,
    yMin: -8,
    yMax: 8,
    zeroNote: 'Zeroes −1 and 4',
  },
  nine: { coeffs: [-9, 0, 1], roots: [-3, 3], xMin: -5, xMax: 5, yMin: -10, yMax: 10, zeroNote: 'Zeroes −3 and 3' },
  line: { coeffs: [-2, 1], roots: [2], xMin: -1, xMax: 5, yMin: -4, yMax: 4, zeroNote: 'The zero of x − 2 is 2' },
};

export function Sim03Zero({ preset = 'main', values = {} }) {
  const scene = CURVES[preset] || CURVES.main;
  const progress = values.progress ?? 0;
  const draw = span(progress, 0, 28);
  const ride = span(progress, 28, 100);
  const x = lerp(scene.xMin + 0.4, scene.xMax - 0.4, ride);
  const y = polyAt(scene.coeffs, x);
  const nearRoot = scene.roots.find((root) => Math.abs(x - root) < 0.28);
  const beadX = nearRoot ?? x;
  const beadY = nearRoot === undefined ? y : 0;
  const passed = scene.roots.filter((root) => x >= root - 0.05);
  return (
    <Stage title={nearRoot !== undefined ? `p(${formatSigned(nearRoot)}) = 0` : Math.abs(x) < 0.25 ? `p(0) = ${formatSigned(polyAt(scene.coeffs, 0))}. Not a zero.` : scene.zeroNote}>
      <Plot xMin={scene.xMin} xMax={scene.xMax} yMin={scene.yMin} yMax={scene.yMax} fn={(value) => polyAt(scene.coeffs, value)} markXs={scene.roots} draw={Math.max(draw, 0.2)}>
        {({ X, Y, axisY }) => (
          <g>
            {(scene.points || []).filter(([px]) => x >= px).map(([px, py]) => (
              <circle key={px} cx={X(px)} cy={Y(py)} r="3.5" fill={py === 0 ? '#0f766e' : '#b45309'} />
            ))}
            <circle cx={X(0)} cy={Y(polyAt(scene.coeffs, 0))} r="5" fill="#f59e0b" stroke="#0f172a" />
            {scene.roots.map((root) => (
              <circle key={root} cx={X(root)} cy={axisY} r="7" fill={passed.includes(root) ? '#0f766e' : 'none'} stroke="#0f766e" strokeWidth="2" />
            ))}
            <circle cx={X(beadX)} cy={Y(beadY)} r="8" fill="#0f172a" />
          </g>
        )}
      </Plot>
      <Caption x={320} y={328}>{formatPoly(scene.coeffs)}</Caption>
    </Stage>
  );
}

export function Sim04Linear({ values = {} }) {
  const lead = values.lead === 0 ? 1 : (values.lead ?? 2);
  const shift = values.shift ?? 3;
  const progress = values.progress ?? 0;
  const draw = span(progress, 0, 55);
  const drop = span(progress, 55, 100);
  const zero = -shift / lead;
  const fn = (x) => lead * x + shift;
  const textbook = lead === 2 && shift === 3;
  return (
    <Stage title={`The line meets the x-axis at ${formatRatio(-shift, lead)}`}>
      <Plot xMin={-4} xMax={4} yMin={-8} yMax={8} fn={fn} markXs={[zero]} draw={Math.max(draw, 0.15)}>
        {({ X, Y, axisY }) => (
          <g>
            {textbook && (
              <g>
                <circle cx={X(-2)} cy={Y(-1)} r="4" fill="#b45309" />
                <circle cx={X(2)} cy={Y(7)} r="4" fill="#b45309" />
                <Caption x={X(-2) - 28} y={Y(-1)}>−2, −1</Caption>
                <Caption x={X(2) + 24} y={Y(7) - 8}>2, 7</Caption>
              </g>
            )}
            <line x1={X(zero)} y1={Y(fn(zero))} x2={X(zero)} y2={axisY} stroke="#0f766e" strokeDasharray="4 3" opacity={drop} />
            <circle cx={X(zero)} cy={axisY} r={lerp(0, 8, drop)} fill="#0f766e" />
            {shift >= -8 && shift <= 8 && shift + lead >= -8 && shift + lead <= 8 && (
              <g>
                <line x1={X(0)} y1={Y(shift)} x2={X(1)} y2={Y(shift)} stroke="#b45309" strokeWidth="2" opacity={drop} />
                <line x1={X(1)} y1={Y(shift)} x2={X(1)} y2={Y(shift + lead)} stroke="#b45309" strokeWidth="2" opacity={drop} />
              </g>
            )}
          </g>
        )}
      </Plot>
      <Caption x={320} y={328}>{`${formatPoly([shift, lead])} = 0`}</Caption>
    </Stage>
  );
}
