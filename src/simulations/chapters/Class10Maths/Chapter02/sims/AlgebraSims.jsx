import { formatPoly, formatSigned, lerp, polyAt, span } from '../polyMath';
import { Caption, Chip, Plot, Stage } from './polyKit';

const SPECIALS = {
  square: { coeffs: [-3, 0, 1], roots: [-Math.sqrt(3), Math.sqrt(3)], labels: ['−√3', '√3'], factors: ['x − √3', 'x + √3'], note: 'Sum 0, product −3' },
  fifteen: { coeffs: [-15, 0, 1], roots: [-Math.sqrt(15), Math.sqrt(15)], labels: ['−√15', '√15'], factors: ['t − √15', 't + √15'], note: 'Sum 0, product −15', window: { xMin: -5, xMax: 5 } },
  common: { coeffs: [0, 8, 4], roots: [-2, 0], labels: ['−2', '0'], factors: ['4u', 'u + 2'], note: 'A common factor gives the zero 0' },
  repeat: { coeffs: [1, -4, 4], roots: [0.5], labels: ['1/2, twice'], factors: ['2s − 1', '2s − 1'], note: 'The graph touches once. The sum counts 1/2 twice.' },
};

export function Sim11Special({ preset = 'square', values = {} }) {
  const scene = SPECIALS[preset] || SPECIALS.square;
  const progress = values.progress ?? 0;
  const slide = span(progress, 10, 70);
  const window = scene.window || { xMin: -4, xMax: 4 };
  return (
    <Stage title={scene.note}>
      {scene.factors.map((label, index) => (
        <Chip key={`${label}-${index}`} x={lerp(index === 0 ? 150 : 490, 235 + index * 170, slide)} y={58} w={108} h={32} label={label} hot={slide > 0.8} />
      ))}
      <Plot xMin={window.xMin} xMax={window.xMax} yMin={-6} yMax={8} top={92} bottom={304} fn={(x) => polyAt(scene.coeffs, x)} markXs={scene.roots} draw={span(progress, 40, 100)}>
        {({ X, axisY }) => (
          <g>
            {scene.roots.map((root, index) => (
              <g key={scene.labels[index]}>
                <circle cx={X(root)} cy={axisY} r="6" fill="#0f766e" />
                <Caption x={X(root)} y={axisY - 14}>{scene.labels[index]}</Caption>
              </g>
            ))}
          </g>
        )}
      </Plot>
    </Stage>
  );
}

const BUILDS = {
  book: { sum: -3, product: 2, sumLabel: '−3', productLabel: '2' },
  four: { sum: 4, product: 1, sumLabel: '4', productLabel: '1' },
  none: { sum: 0, product: 5, sumLabel: '0', productLabel: '5' },
};

export function Sim12Build({ preset = 'book', values = {} }) {
  const scene = BUILDS[preset] || BUILDS.book;
  const progress = values.progress ?? 0;
  const scale = values.scale ?? 1;
  const safe = scale === 0 ? 1 : scale;
  const drop = span(progress, 5, 55);
  const draw = span(progress, 55, 100);
  const disc = scene.sum * scene.sum - 4 * scene.product;
  const coeffs = [safe * scene.product, safe * -scene.sum, safe];
  const roots = disc > 0 ? [(scene.sum - Math.sqrt(disc)) / 2, (scene.sum + Math.sqrt(disc)) / 2] : disc === 0 ? [scene.sum / 2] : [];
  const labels = preset === 'book' ? ['−2', '−1'] : preset === 'four' ? ['2 − √3', '2 + √3'] : [];
  return (
    <Stage title={disc < 0 ? 'The polynomial is built. It has no real zero.' : 'Any nonzero scale keeps the same zeroes'}>
      <Chip x={lerp(140, 245, drop)} y={58} w={104} h={32} label={`sum ${scene.sumLabel}`} hot />
      <Chip x={lerp(500, 395, drop)} y={58} w={104} h={32} label={`product ${scene.productLabel}`} hot />
      <Caption x={320} y={96}>{drop > 0.7 ? formatPoly(coeffs) : 'x² − (sum)x + product'}</Caption>
      <Plot xMin={-4} xMax={5} yMin={-4} yMax={10} top={112} bottom={304} fn={(x) => polyAt(coeffs, x)} markXs={roots} draw={draw}>
        {({ X, axisY }) => (
          <g>
            {roots.map((root, index) => (
              <g key={labels[index] || root}>
                <circle cx={X(root)} cy={axisY} r="6" fill="#0f766e" />
                {labels[index] && <Caption x={X(root)} y={axisY - 12}>{labels[index]}</Caption>}
              </g>
            ))}
          </g>
        )}
      </Plot>
    </Stage>
  );
}

const MISSIONS = {
  graph: {
    coeffs: [-8, -2, 1],
    roots: [-2, 4],
    factors: ['(x + 2)', '(x − 4)'],
    note: 'Roots −2 and 4, scale 1',
    check: 'sum 2 = −b/a · product −8 = c/a',
  },
  scale: {
    coeffs: [-6, -4, 2],
    roots: [-1, 3],
    factors: ['2(x + 1)', '(x − 3)'],
    note: 'Same roots, scale 2',
    check: 'sum 2 = 4/2 · product −3 = −6/2',
  },
  equation: {
    coeffs: [-4, -1, 3],
    roots: [-1, 4 / 3],
    labels: ['−1', '4/3'],
    factors: ['(3x − 4)', '(x + 1)'],
    note: '3x² − x − 4',
    check: 'sum 1/3 · product −4/3',
  },
};

export function Sim14Mission({ preset = 'graph', values = {} }) {
  const scene = MISSIONS[preset] || MISSIONS.graph;
  const progress = values.progress ?? 0;
  const pins = span(progress, 0, 35);
  const factors = span(progress, 35, 70);
  const expanded = span(progress, 70, 100);
  return (
    <Stage title={expanded > 0.6 ? scene.check : scene.note}>
      <g opacity={factors}>
        {scene.factors.map((label, index) => (
          <Chip key={label} x={220 + index * 200} y={58} w={120} h={32} label={label} hot />
        ))}
      </g>
      <Plot xMin={-3} xMax={5} yMin={-10} yMax={8} top={92} bottom={298} fn={(x) => polyAt(scene.coeffs, x)} markXs={scene.roots} draw={Math.max(pins, 0.25)}>
        {({ X, axisY }) => (
          <g opacity={pins}>
            {scene.roots.map((root, index) => (
              <g key={scene.labels?.[index] || root}>
                <circle cx={X(root)} cy={axisY} r="6" fill="#0f766e" />
                <Caption x={X(root)} y={axisY - 12}>{scene.labels?.[index] || formatSigned(root)}</Caption>
              </g>
            ))}
          </g>
        )}
      </Plot>
      <Caption x={320} y={330}>{expanded > 0.5 ? formatPoly(scene.coeffs) : ''}</Caption>
    </Stage>
  );
}
