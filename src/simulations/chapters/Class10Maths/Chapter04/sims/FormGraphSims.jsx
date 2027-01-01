import { lerp, span } from '../../Chapter02/polyMath';
import { Caption, Chip, Plot, Stage } from '../../Chapter02/sims/polyKit';
import { discriminant, formatNum, quadAt, rootKind } from '../qeMath';

function Badge({ x, y, w, label, tone = 'teal' }) {
  const fill = tone === 'rose' ? '#ffe4e6' : tone === 'amber' ? '#fef3c7' : '#ccfbf1';
  const stroke = tone === 'rose' ? '#e11d48' : tone === 'amber' ? '#b45309' : '#0f766e';
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-w / 2} y="-13" width={w} height="26" rx="8" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <text y="4" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">{label}</text>
    </g>
  );
}

function curveWindow(a, b, c) {
  let xMin = -4;
  let xMax = 4;
  if (a === 0 && b !== 0) {
    const root = -c / b;
    xMin = Math.min(xMin, Math.floor(root) - 1);
    xMax = Math.max(xMax, Math.ceil(root) + 1);
  }
  const xs = [];
  for (let x = xMin; x <= xMax; x += 1) xs.push(x);
  if (a) xs.push(-b / (2 * a));
  const ys = xs.map((x) => quadAt(a, b, c, x));
  const pad = Math.min(12, Math.max(4, ...ys.map((y) => Math.ceil(Math.abs(y)))));
  return { xMin, xMax, yMin: -pad, yMax: pad };
}

function termPiece(coef, body) {
  if (Math.abs(coef) < 1e-8) return '';
  const mag = Math.abs(coef) === 1 && body ? body : `${formatNum(Math.abs(coef))}${body}`;
  return { mag, sign: coef < 0 ? '−' : '+' };
}

function equationLabel(a, b, c) {
  const parts = [termPiece(a, 'x²'), termPiece(b, 'x'), termPiece(c, '')].filter(Boolean);
  if (!parts.length) return '0 = 0';
  const text = parts.map((part, index) => (index === 0 ? `${part.sign === '−' ? '−' : ''}${part.mag}` : `${part.sign} ${part.mag}`)).join(' ');
  return `${text} = 0`;
}

const BUILDER = {
  mixed: {
    terms: [
      { label: '4x', power: 1 },
      { label: '−3x²', power: 2 },
      { label: '+2', power: 0 },
    ],
    a: -3,
    b: 4,
    c: 2,
    names: ['a = −3', 'b = 4', 'c = 2'],
  },
  missing: {
    terms: [
      { label: '+5', power: 0 },
      { label: '−2x²', power: 2 },
    ],
    a: -2,
    b: 0,
    c: 5,
    names: ['a = −2', 'b = 0', 'c = 5'],
  },
  linear: {
    terms: [
      { label: '2x', power: 1 },
      { label: '−6', power: 0 },
    ],
    a: 0,
    b: 2,
    c: -6,
    names: ['a = 0', 'b = 2', 'c = −6'],
  },
};

export function Sim01Builder({ preset, values }) {
  const progress = values.progress ?? 100;
  const exploring = preset === 'explore';
  const scene = exploring
    ? { a: values.a ?? -3, b: values.b ?? 4, c: values.c ?? 2, names: [], terms: [] }
    : BUILDER[preset];
  const order = span(progress, 0, 42);
  const named = span(progress, 42, 72);
  const drawn = exploring ? 1 : span(progress, 72, 100);
  const slots = [150, 310, 470];
  const slotFor = { 2: 0, 1: 1, 0: 2 };
  const window = curveWindow(scene.a, scene.b, scene.c);
  const quadratic = scene.a !== 0;
  const note = quadratic
    ? 'The bend comes from the x² term'
    : scene.b !== 0
      ? `Straight line. Root x = ${formatNum(-scene.c / scene.b)}`
      : scene.c === 0
        ? '0 = 0 is true for every x'
        : 'A nonzero number cannot equal 0';

  return (
    <Stage title={quadratic ? equationLabel(scene.a, scene.b, scene.c) : 'a = 0, so this is not quadratic'}>
      {!exploring && scene.terms.map((term, index) => {
        const x = lerp(slots[index], slots[slotFor[term.power]], order);
        return <Chip key={term.label} x={x} y={78} w={108} label={term.label} hot={order > 0.85} />;
      })}
      {!exploring && scene.a === 0 && <Chip x={slots[0]} y={78} w={108} label="0x²" fade={named} tone="rose" />}
      {!exploring && scene.b === 0 && (
        <Chip x={slots[1]} y={78} w={108} label="0x" fade={named} hot />
      )}
      {!exploring && scene.names.map((label, index) => (
        <text key={label} x={slots[index]} y={112} textAnchor="middle" opacity={named} className="fill-teal-800 text-[11px] font-bold">{label}</text>
      ))}
      {exploring && (
        <Badge x={320} y={78} w={300} label={equationLabel(scene.a, scene.b, scene.c)} tone={quadratic ? 'teal' : 'rose'} />
      )}
      <Plot
        xMin={window.xMin}
        xMax={window.xMax}
        yMin={window.yMin}
        yMax={window.yMax}
        top={148}
        bottom={318}
        draw={drawn}
        markXs={scene.a === 0 && scene.b !== 0 ? [-scene.c / scene.b] : []}
        fn={(x) => quadAt(scene.a, scene.b, scene.c, x)}
      >
        {({ X, Y }) => (
          scene.a === 0 && scene.b !== 0 ? (
            <circle cx={X(-scene.c / scene.b)} cy={Y(0)} r="5" fill="#0f766e" />
          ) : null
        )}
      </Plot>
      <Caption x={320} y={344} tone={quadratic ? 'teal' : 'amber'}>
        {note}
      </Caption>
    </Stage>
  );
}

const ROOT_CASES = {
  halves: {
    a: 2,
    b: -3,
    c: 1,
    xMin: -1,
    xMax: 3,
    yMin: -2,
    yMax: 4,
    tests: [
      { x: 1, label: '1', terms: ['2', '−3', '+1'], sum: '0', root: true },
      { x: 0.5, label: '1/2', terms: ['1/2', '−3/2', '+1'], sum: '0', root: true },
    ],
  },
  tens: {
    a: 1,
    b: -3,
    c: -10,
    xMin: -3,
    xMax: 6,
    yMin: -14,
    yMax: 8,
    tests: [
      { x: 5, label: '5', terms: ['25', '−15', '−10'], sum: '0', root: true },
      { x: -2, label: '−2', terms: ['4', '+6', '−10'], sum: '0', root: true },
      { x: 2, label: '2', terms: ['4', '−6', '−10'], sum: '−12', root: false },
    ],
  },
};

function activeTest(tests, progress) {
  if (tests.length === 1) return 0;
  const slot = 100 / tests.length;
  return Math.min(tests.length - 1, Math.floor(progress / slot));
}

export function Sim03Roots({ preset, values }) {
  const progress = values.progress ?? 100;
  const trying = preset === 'try';
  const scene = trying ? ROOT_CASES.tens : ROOT_CASES[preset];
  const probe = trying ? (values.probe ?? 2) : null;
  const live = trying
    ? {
      x: probe,
      label: formatNum(probe),
      terms: [formatNum(scene.a * probe * probe), formatNum(scene.b * probe), formatNum(scene.c)],
      sum: formatNum(quadAt(scene.a, scene.b, scene.c, probe)),
      root: Math.abs(quadAt(scene.a, scene.b, scene.c, probe)) < 1e-8,
    }
    : scene.tests[activeTest(scene.tests, progress)];
  const shown = trying ? [live] : scene.tests.slice(0, activeTest(scene.tests, progress) + 1);

  return (
    <Stage title={live.root ? `x = ${live.label} makes the value 0` : `x = ${live.label} leaves ${live.sum}`}>
      <Plot
        xMin={scene.xMin}
        xMax={scene.xMax}
        yMin={scene.yMin}
        yMax={scene.yMax}
        top={52}
        bottom={248}
        markXs={shown.map((test) => test.x)}
        fn={(x) => quadAt(scene.a, scene.b, scene.c, x)}
      >
        {({ X, Y }) => shown.map((test) => (
          <g key={test.label}>
            <line x1={X(test.x)} y1={Y(quadAt(scene.a, scene.b, scene.c, test.x))} x2={X(test.x)} y2={Y(0)} stroke={test.root ? '#0f766e' : '#e11d48'} strokeDasharray="3 3" />
            <circle cx={X(test.x)} cy={Y(quadAt(scene.a, scene.b, scene.c, test.x))} r="5" fill={test.root ? '#0f766e' : '#e11d48'} />
            <circle cx={X(test.x)} cy={Y(0)} r="5" fill={test.root ? '#0f766e' : '#fff'} stroke={test.root ? '#0f766e' : '#e11d48'} strokeWidth="2" />
          </g>
        ))}
      </Plot>
      {live.terms.map((term, index) => (
        <Chip key={`${live.label}-${term}`} x={150 + index * 110} y={286} w={96} label={term} hot={live.root} tone={live.root ? 'slate' : 'rose'} />
      ))}
      <Chip x={500} y={286} w={96} label={live.sum} hot={live.root} tone={live.root ? 'slate' : 'rose'} />
      <Caption x={320} y={328} tone={live.root ? 'teal' : 'amber'}>
        {live.terms.join(' ')} = {live.sum}
      </Caption>
    </Stage>
  );
}

const FACTORS = {
  split: {
    xMin: 0,
    xMax: 2,
    roots: [
      { x: 1, label: 'x = 1' },
      { x: 1.5, label: 'x = 3/2' },
    ],
    factors: [
      { label: '2x − 3', at: (x) => 2 * x - 3 },
      { label: 'x − 1', at: (x) => x - 1 },
    ],
    warn: '',
  },
  thirds: {
    xMin: -1,
    xMax: 1.5,
    roots: [
      { x: -0.5, label: 'x = −1/2' },
      { x: 2 / 3, label: 'x = 2/3' },
    ],
    factors: [
      { label: '3x − 2', at: (x) => 3 * x - 2 },
      { label: '2x + 1', at: (x) => 2 * x + 1 },
    ],
    warn: '',
  },
  axis: {
    xMin: -1,
    xMax: 5,
    roots: [
      { x: 0, label: 'x = 0' },
      { x: 4, label: 'x = 4' },
    ],
    factors: [
      { label: 'x', at: (x) => x },
      { label: 'x − 4', at: (x) => x - 4 },
    ],
    warn: 'Dividing by x would lose the root 0',
  },
};

export function Sim05Product({ preset, values }) {
  const progress = values.progress ?? 100;
  const scene = FACTORS[preset];
  const ordered = [...scene.roots].sort((left, right) => left.x - right.x);
  const x = progress <= 46
    ? lerp(scene.xMin, ordered[0].x, progress / 46)
    : lerp(ordered[0].x, ordered[1].x, (progress - 46) / 54);
  const left = scene.factors[0].at(x);
  const right = scene.factors[1].at(x);
  const product = left * right;
  const passed = scene.roots.filter((root) => root.x <= x + 0.02);

  return (
    <Stage title="The product is 0 when either factor is 0">
      <Plot
        xMin={scene.xMin}
        xMax={scene.xMax}
        yMin={-4}
        yMax={4}
        top={48}
        bottom={210}
        markXs={scene.roots.map((root) => root.x)}
        fn={(value) => scene.factors[0].at(value) * scene.factors[1].at(value)}
      >
        {({ X, Y }) => (
          <g>
            <line x1={X(x)} y1={48} x2={X(x)} y2={210} stroke="#b45309" strokeDasharray="4 3" />
            <circle cx={X(x)} cy={Y(product)} r="5" fill="#b45309" />
            {passed.map((root) => (
              <circle key={root.label} cx={X(root.x)} cy={Y(0)} r="5" fill="#0f766e" />
            ))}
          </g>
        )}
      </Plot>
      {scene.factors.map((factor, index) => {
        const value = factor.at(x);
        const hot = Math.abs(value) < 0.05;
        return (
          <g key={factor.label} transform={`translate(${120 + index * 200}, 250)`}>
            <rect x="0" y="0" width="150" height="46" rx="8" fill={hot ? '#ccfbf1' : '#f8fafc'} stroke={hot ? '#0f766e' : '#cbd5e1'} />
            <text x="75" y="18" textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">{factor.label}</text>
            <text x="75" y="36" textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">{formatNum(value)}</text>
          </g>
        );
      })}
      <g transform="translate(490, 250)">
        <rect width="120" height="46" rx="8" fill={Math.abs(product) < 0.05 ? '#ccfbf1' : '#fff7ed'} stroke="#b45309" />
        <text x="60" y="18" textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">product</text>
        <text x="60" y="36" textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">{formatNum(product)}</text>
      </g>
      <Caption x={320} y={328} tone={scene.warn && progress > 80 ? 'amber' : 'teal'}>
        {scene.warn && progress > 80 ? scene.warn : passed.map((root) => root.label).join('   ') || 'Neither factor is 0 yet'}
      </Caption>
    </Stage>
  );
}

const REPEATS = {
  apart: { root: 1, far: 3, scale: 1, label: '(x − 1)(x − s)', touch: '(x − 1)²', xMin: -1, xMax: 5 },
  half: { root: 0.5, far: 2, scale: 4, label: '4(x − 1/2)(x − s)', touch: '(2x − 1)²', xMin: -1, xMax: 3 },
  tenth: { root: 0.1, far: 1, scale: 100, label: '100(x − 1/10)(x − s)', touch: '(10x − 1)²', xMin: -0.4, xMax: 1.4 },
  radical: { root: Math.sqrt(2 / 3), far: 2, scale: 3, label: '3(x − √(2/3))(x − s)', touch: '3(x − √(2/3))²', xMin: -1, xMax: 3 },
};

export function Sim06Repeated({ preset, values }) {
  const progress = values.progress ?? 100;
  const scene = REPEATS[preset];
  const other = lerp(scene.far, scene.root, progress / 100);
  const together = Math.abs(other - scene.root) < 0.03;
  const fn = (x) => scene.scale * (x - scene.root) * (x - other);

  return (
    <Stage title={together ? 'One touch, counted twice' : 'Two different crossings'}>
      <Plot
        xMin={scene.xMin}
        xMax={scene.xMax}
        yMin={-4}
        yMax={8}
        top={52}
        bottom={270}
        markXs={[scene.root, other]}
        fn={fn}
      >
        {({ X, Y }) => (
          <g>
            <circle cx={X(scene.root)} cy={Y(0)} r={together ? 7 : 5} fill="#0f766e" />
            {!together && <circle cx={X(other)} cy={Y(0)} r="5" fill="none" stroke="#0f766e" strokeWidth="2" />}
          </g>
        )}
      </Plot>
      <Badge x={170} y={312} w={200} label={together ? scene.touch : scene.label} />
      <Badge x={470} y={312} w={210} label={together ? '1 distinct root, twice' : '2 distinct roots'} tone={together ? 'amber' : 'teal'} />
    </Stage>
  );
}

function discScene(preset, values, progress) {
  if (preset === 'setc') {
    const c = values.c ?? -4;
    return { a: 1, b: 0, c, xMin: -4, xMax: 4, yMin: -6, yMax: 8, roots: c < 0 ? [Math.sqrt(-c), -Math.sqrt(-c)] : c === 0 ? [0] : [], dText: formatNum(-4 * c) };
  }
  if (preset === 'neg8') {
    return { a: 2, b: -4, c: 3, xMin: -1, xMax: 3, yMin: -1, yMax: 8, roots: [], dText: '−8' };
  }
  if (preset === 'third') {
    return { a: 3, b: -2, c: 1 / 3, xMin: -1, xMax: 2, yMin: -1, yMax: 4, roots: [1 / 3], dText: '0' };
  }
  const c = lerp(preset === 'down' ? 4 : -4, preset === 'down' ? -4 : 4, progress / 100);
  const a = preset === 'down' ? -1 : 1;
  const d = discriminant(a, 0, c);
  const clean = d > 1e-8 ? [Math.sqrt(Math.abs(c)), -Math.sqrt(Math.abs(c))] : Math.abs(d) < 1e-8 ? [0] : [];
  return {
    a,
    b: 0,
    c,
    xMin: -4,
    xMax: 4,
    yMin: -14,
    yMax: 8,
    roots: clean,
    dText: formatNum(d),
  };
}

export function Sim08Disc({ preset, values }) {
  const progress = values.progress ?? (preset === 'setc' ? 100 : 0);
  const scene = discScene(preset, values, progress);
  const d = preset === 'neg8' ? -8 : preset === 'third' ? 0 : discriminant(scene.a, scene.b, scene.c);
  const kind = rootKind(d);
  const title = kind === 'two' ? 'D > 0 · two crossings' : kind === 'touch' ? 'D = 0 · one touch' : 'D < 0 · no real root';

  return (
    <Stage title={title}>
      <Plot
        xMin={scene.xMin}
        xMax={scene.xMax}
        yMin={scene.yMin}
        yMax={scene.yMax}
        top={52}
        bottom={286}
        markXs={scene.roots}
        fn={(x) => quadAt(scene.a, scene.b, scene.c, x)}
      >
        {({ X, Y }) => scene.roots.map((root) => (
          <circle key={root} cx={X(root)} cy={Y(0)} r="5" fill="#0f766e" />
        ))}
      </Plot>
      <Badge x={120} y={328} w={120} label={`D = ${scene.dText}`} tone={kind === 'none' ? 'rose' : 'teal'} />
      <Badge
        x={360}
        y={328}
        w={250}
        label={kind === 'two' ? 'two real roots' : kind === 'touch' ? 'equal real roots' : 'no real roots'}
        tone={kind === 'none' ? 'rose' : kind === 'touch' ? 'amber' : 'teal'}
      />
    </Stage>
  );
}
