import {
  compareCoeffRatios,
  evalY,
  formatFrac,
  formatLinearEq,
  formatPoint,
  formatPointFrac,
  formatSigned,
  isValidLine,
  lerp,
  lineIntercepts,
  makeFrac,
  residual,
  solvePair,
  span,
  triangleWithXAxis,
} from '../leMath';
import { Caption, LinearPlot, Stage } from './leKit';

const PLOT_BOX = { left: 36, right: 404, top: 42, bottom: 300 };
const PANEL_X = 418;
const PANEL_W = 206;

function StatusPill({ x, y, w, h = 24, label, tone = 'slate' }) {
  const styles = {
    slate: { fill: '#f1f5f9', stroke: '#94a3b8', text: '#334155' },
    teal: { fill: '#ccfbf1', stroke: '#0f766e', text: '#115e59' },
    amber: { fill: '#fef3c7', stroke: '#b45309', text: '#92400e' },
    rose: { fill: '#ffe4e6', stroke: '#e11d48', text: '#9f1239' },
    indigo: { fill: '#e0e7ff', stroke: '#4338ca', text: '#3730a3' },
  }[tone] || { fill: '#f1f5f9', stroke: '#94a3b8', text: '#334155' };

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width={w} height={h} rx="6" fill={styles.fill} stroke={styles.stroke} strokeWidth="1.25" />
      <text x={w / 2} y={h / 2 + 3.5} textAnchor="middle" fill={styles.text} className="text-[10px] font-bold">
        {label}
      </text>
    </g>
  );
}

function toneForKind(kind) {
  if (kind === 'intersecting') return 'indigo';
  if (kind === 'coincident') return 'amber';
  if (kind === 'parallel') return 'rose';
  return 'rose';
}

function shortKindLabel(sol) {
  if (sol.kind === 'intersecting') return 'Intersecting · Unique Solution';
  if (sol.kind === 'coincident') return 'Coincident · Infinite Solutions';
  if (sol.kind === 'parallel') return 'Parallel · No Solution';
  return 'Invalid · 0x + 0y = c';
}

function consistencyLabel(sol) {
  if (sol.kind === 'intersecting') return 'Consistent (Independent)';
  if (sol.kind === 'coincident') return 'Consistent (Dependent)';
  if (sol.kind === 'parallel') return 'Inconsistent';
  return 'Not a linear equation';
}

const SIM02_SCENES = {
  ex1: {
    eq: { a: 1, b: 3, c: 6 },
    tag: 'Standard Linear Equation',
    p1: { x: 0, y: 2, label: '(0, 2)', dx: -22, dy: -10 },
    p2: { x: 6, y: 0, label: '(6, 0)', dx: -4, dy: -10 },
    p3: { x: 3, y: 1, label: '(3, 1)', dx: 18, dy: -10 },
    rows: [
      { x: '0', y: '2', pt: '(0, 2)' },
      { x: '6', y: '0', pt: '(6, 0)' },
      { x: '3', y: '1', pt: '(3, 1)' },
    ],
  },
  ex2: {
    eq: { a: 2, b: 1, c: 4 },
    tag: 'Standard Linear Equation',
    p1: { x: 0, y: 4, label: '(0, 4)', dx: 22, dy: 4 },
    p2: { x: 2, y: 0, label: '(2, 0)', dx: 20, dy: -8 },
    p3: { x: 1, y: 2, label: '(1, 2)', dx: 22, dy: -4 },
    rows: [
      { x: '0', y: '4', pt: '(0, 4)' },
      { x: '2', y: '0', pt: '(2, 0)' },
      { x: '1', y: '2', pt: '(1, 2)' },
    ],
  },
  vert: {
    eq: { a: 1, b: 0, c: 3 },
    tag: 'Vertical Line (b = 0)',
    p1: { x: 3, y: 0, label: '(3, 0)', dx: 24, dy: -8 },
    p2: { x: 3, y: 2, label: '(3, 2)', dx: 24, dy: 4 },
    p3: { x: 3, y: 4, label: '(3, 4)', dx: 24, dy: 4 },
    rows: [
      { x: '3', y: '0', pt: '(3, 0)' },
      { x: '3', y: '2', pt: '(3, 2)' },
      { x: '3', y: '4', pt: '(3, 4)' },
    ],
  },
  horiz: {
    eq: { a: 0, b: 1, c: 2 },
    tag: 'Horizontal Line (a = 0)',
    p1: { x: 0, y: 2, label: '(0, 2)', dx: -22, dy: -10 },
    p2: { x: 4, y: 2, label: '(4, 2)', dx: 0, dy: -10 },
    p3: { x: 2, y: 2, label: '(2, 2)', dx: 0, dy: 16 },
    rows: [
      { x: '0', y: '2', pt: '(0, 2)' },
      { x: '4', y: '2', pt: '(4, 2)' },
      { x: '2', y: '2', pt: '(2, 2)' },
    ],
  },
};

export function Sim02Plotting({ preset = 'ex1', values = {} }) {
  const isProbe = preset === 'probe';
  const scene = SIM02_SCENES[preset] || SIM02_SCENES.ex1;
  const eq = scene.eq;
  const progress = values.progress ?? 0;

  const px = values.px ?? 3;
  const pyFrac = makeFrac(6 - px, 3);
  const py = evalY(eq, px) ?? 0;
  const probeLabel = formatPointFrac(makeFrac(px, 1), pyFrac);

  const p2Fade = isProbe ? 1 : lerp(0.4, 1, span(progress, 0, 25));
  const lineDraw = isProbe ? 1 : span(progress, 25, 80);
  const p3Fade = isProbe ? 0 : span(progress, 80, 100);

  const plotPoints = isProbe
    ? [
      { ...scene.p1, color: '#0f766e', r: 4, hollow: true },
      { ...scene.p2, color: '#0f766e', r: 4, hollow: true },
    ]
    : [
      { ...scene.p1, color: '#0f766e', r: 5 },
      { ...scene.p2, color: '#b45309', r: 5, opacity: p2Fade },
      ...(p3Fade > 0.05 ? [{ ...scene.p3, color: '#4338ca', r: 5, opacity: p3Fade }] : []),
    ];

  const rows = isProbe
    ? [
      { x: '0', y: '2', pt: '(0, 2)', active: px === 0 },
      { x: '6', y: '0', pt: '(6, 0)', active: px === 6 },
      { x: formatSigned(px), y: formatFrac(pyFrac), pt: probeLabel, active: true },
    ]
    : scene.rows.map((row, idx) => ({
      ...row,
      active: idx === 0 || (idx === 1 && p2Fade > 0.6) || (idx === 2 && p3Fade > 0.5),
      hidden: idx === 2 && p3Fade <= 0.15,
    }));

  let checkText;
  if (isProbe) {
    checkText = `1(${formatSigned(px)}) + 3(${formatFrac(pyFrac)}) = 6 ✓`;
  } else if (preset === 'vert') {
    checkText = 'x = 3 holds for every y';
  } else if (preset === 'horiz') {
    checkText = 'y = 2 holds for every x';
  } else if (p3Fade > 0.5) {
    const { p3 } = scene;
    checkText = `${eq.a}(${p3.x}) + ${eq.b === 1 ? '' : eq.b}(${p3.y}) = ${eq.c} ✓`;
  } else {
    const { p1 } = scene;
    checkText = `${eq.a}(${p1.x}) + ${eq.b === 1 ? '' : eq.b}(${p1.y}) = ${eq.c} ✓`;
  }

  const stageTitle = isProbe ? `Point ${probeLabel} is on the line` : formatLinearEq(eq);

  return (
    <Stage title={stageTitle}>
      <LinearPlot
        {...PLOT_BOX}
        xMin={-4}
        xMax={7}
        yMin={-1}
        yMax={5}
        xStep={1}
        yStep={1}
        xLabel="x"
        yLabel="y"
        lines={[
          {
            id: 'main',
            eq,
            color: '#0f766e',
            strokeWidth: 2.75,
            draw: lineDraw,
          },
        ]}
        points={plotPoints}
        probe={isProbe ? { x: px, y: py, label: probeLabel, color: '#4338ca', guides: true } : null}
      >
        {({ X, Y }) => (
          !isProbe && lineDraw < 1 ? (
            <line
              x1={X(scene.p1.x)}
              y1={Y(scene.p1.y)}
              x2={X(scene.p2.x)}
              y2={Y(scene.p2.y)}
              stroke="#0f766e"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity={0.35 * (1 - lineDraw)}
            />
          ) : null
        )}
      </LinearPlot>

      <line x1={412} y1={44} x2={412} y2={300} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 46)`}>
        <text x={PANEL_W / 2} y={16} textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">
          {formatLinearEq(eq)}
        </text>
        <text x={PANEL_W / 2} y={33} textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
          {scene.tag}
        </text>
      </g>

      <line x1={PANEL_X} y1={90} x2={PANEL_X + PANEL_W} y2={90} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 98)`}>
        <text x={8} y={14} className="fill-slate-700 text-[10px] font-bold">
          Solution Table (x, y)
        </text>
        <text x={32} y={34} textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">x</text>
        <text x={82} y={34} textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">y</text>
        <text x={148} y={34} textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">(x, y)</text>
        <line x1="6" y1="41" x2={PANEL_W - 6} y2="41" stroke="#e2e8f0" />
        {rows.map((row, idx) => {
          const ry = 60 + idx * 24;
          const highlight = isProbe && idx === 2;
          return (
            <g key={`${row.pt}-${idx}`} opacity={row.hidden ? 0.25 : 1}>
              {highlight && <circle cx={10} cy={ry - 3.5} r="3" fill="#4338ca" />}
              <text
                x={32}
                y={ry}
                textAnchor="middle"
                className={`text-[11px] font-semibold ${highlight ? 'fill-indigo-800 font-bold' : 'fill-slate-800'}`}
              >
                {row.hidden ? '?' : row.x}
              </text>
              <text
                x={82}
                y={ry}
                textAnchor="middle"
                className={`text-[11px] font-semibold ${highlight ? 'fill-indigo-800 font-bold' : 'fill-slate-800'}`}
              >
                {row.hidden ? '?' : row.y}
              </text>
              <text
                x={148}
                y={ry}
                textAnchor="middle"
                className={`text-[11px] font-bold ${highlight ? 'fill-indigo-800' : 'fill-teal-800'}`}
              >
                {row.hidden ? 'on line' : row.pt}
              </text>
            </g>
          );
        })}
      </g>

      <line x1={PANEL_X} y1={222} x2={PANEL_X + PANEL_W} y2={222} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 232)`}>
        <text x={PANEL_W / 2} y={14} textAnchor="middle" className="fill-teal-900 text-[10px] font-bold">
          Substitution Check
        </text>
        <text x={PANEL_W / 2} y={35} textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
          {checkText}
        </text>
        <text x={PANEL_W / 2} y={54} textAnchor="middle" className="fill-teal-700 text-[9.5px] font-semibold">
          {isProbe ? 'Change x. The point stays on the line.' : 'Two different points fix the line.'}
        </text>
      </g>

      <Caption x={320} y={338}>
        {isProbe
          ? `Point ${probeLabel} keeps the equation true`
          : 'Use the steps below to plot points, then draw the line'}
      </Caption>
    </Stage>
  );
}

const SIM03_SCENES = {
  worked: {
    eq1: { a: 1, b: 3, c: 6 },
    eq2: { a: 2, b: -3, c: 12 },
    bounds: { xMin: -1, xMax: 8, yMin: -5, yMax: 4 },
    start: { x: 0, y: 2 },
  },
  sumdiff: {
    eq1: { a: 1, b: 1, c: 5 },
    eq2: { a: 1, b: -1, c: 1 },
    bounds: { xMin: -1, xMax: 7, yMin: -2, yMax: 6 },
    start: { x: 1, y: 4 },
  },
  slopes: {
    eq1: { a: 2, b: -1, c: 2 },
    eq2: { a: 4, b: -1, c: 4 },
    bounds: { xMin: -2, xMax: 4, yMin: -5, yMax: 5 },
    start: { x: 0, y: -2 },
  },
};

function ResidualMeter({ y, tag, eq, val, color, barFill }) {
  const zero = Math.abs(val) < 1e-9;
  const ratio = Math.min(1, Math.abs(val) / 10);
  return (
    <g transform={`translate(${PANEL_X}, ${y})`}>
      <text x={6} y={14} fill={color} className="text-[10.5px] font-bold">
        {`${tag}: ${formatLinearEq(eq)}`}
      </text>
      <text x={6} y={32} className="fill-slate-800 text-[11px] font-semibold">
        {`${formatLinearEq(eq, ['x', 'y'], true).replace(' = 0', '')} = ${formatSigned(val)}`}
      </text>
      <rect x={6} y={42} width={154} height={10} rx="5" fill="#e2e8f0" />
      {zero ? (
        <rect x={6} y={42} width={154} height={10} rx="5" fill="#0f766e" />
      ) : (
        <rect x={6} y={42} width={Math.max(8, Math.min(154, ratio * 150))} height={10} rx="5" fill={barFill} />
      )}
      <text
        x={198}
        y={50}
        textAnchor="end"
        className={`text-[10px] font-bold ${zero ? 'fill-teal-800' : 'fill-slate-600'}`}
      >
        {zero ? '0 ✓' : formatSigned(val)}
      </text>
    </g>
  );
}

export function Sim03Intersection({ preset = 'worked', values = {} }) {
  const isProbe = preset === 'probe';
  const scene = isProbe ? SIM03_SCENES.sumdiff : (SIM03_SCENES[preset] || SIM03_SCENES.worked);
  const { eq1, eq2, bounds, start } = scene;
  const sol = solvePair(eq1, eq2);
  const progress = values.progress ?? 0;

  const draw1 = isProbe ? 1 : lerp(0.35, 1, span(progress, 0, 25));
  const draw2 = isProbe ? 1 : lerp(0.25, 1, span(progress, 20, 50));
  const glide = isProbe ? 1 : span(progress, 50, 95);

  const px = isProbe
    ? (values.px ?? 2)
    : (glide >= 0.99 ? sol.x : Number(lerp(start.x, sol.x, glide).toFixed(2)));
  const py = isProbe
    ? (values.py ?? 3)
    : (glide >= 0.99 ? sol.y : Number(lerp(start.y, sol.y, glide).toFixed(2)));

  const r1 = residual(eq1, px, py);
  const r2 = residual(eq2, px, py);
  const on1 = Math.abs(r1) < 1e-9;
  const on2 = Math.abs(r2) < 1e-9;
  const onBoth = on1 && on2;

  const ptLabel = formatPoint(px, py);
  const intLabel = `${formatPointFrac(sol.xFrac, sol.yFrac)} ✓`;

  let statusText = 'Off both lines';
  let statusTone = 'slate';
  if (onBoth) {
    statusText = 'Common Solution · Both = 0';
    statusTone = 'teal';
  } else if (on1 || on2) {
    statusText = on1 ? 'On Line 1 only' : 'On Line 2 only';
    statusTone = 'amber';
  }

  return (
    <Stage
      title={onBoth ? `Both lines agree at ${formatPointFrac(sol.xFrac, sol.yFrac)}` : `Checking point ${ptLabel}`}
    >
      <LinearPlot
        {...PLOT_BOX}
        {...bounds}
        xStep={1}
        yStep={1}
        xLabel="x"
        yLabel="y"
        lines={[
          { id: 'l1', eq: eq1, color: '#0f766e', strokeWidth: 2.5, draw: draw1, label: formatLinearEq(eq1) },
          { id: 'l2', eq: eq2, color: '#b45309', strokeWidth: 2.5, draw: draw2, label: formatLinearEq(eq2) },
        ]}
        probe={!onBoth ? { x: px, y: py, label: ptLabel, color: '#334155', guides: true } : null}
        intersection={onBoth ? { x: sol.x, y: sol.y, label: intLabel, color: '#0f766e', guides: true, r: 7 } : null}
      />

      <line x1={412} y1={44} x2={412} y2={300} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 46)`}>
        <text x={PANEL_W / 2} y={16} textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
          {`Probe: ${ptLabel}`}
        </text>
        <text x={PANEL_W / 2} y={33} textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
          {`Exact intersection: ${formatPointFrac(sol.xFrac, sol.yFrac)}`}
        </text>
      </g>

      <line x1={PANEL_X} y1={90} x2={PANEL_X + PANEL_W} y2={90} stroke="#e2e8f0" strokeWidth="1" />
      <ResidualMeter y={100} tag="L₁" eq={eq1} val={r1} color="#0f766e" barFill="#14b8a6" />
      <line x1={PANEL_X} y1={168} x2={PANEL_X + PANEL_W} y2={168} stroke="#e2e8f0" strokeWidth="1" />
      <ResidualMeter y={178} tag="L₂" eq={eq2} val={r2} color="#b45309" barFill="#f59e0b" />
      <line x1={PANEL_X} y1={246} x2={PANEL_X + PANEL_W} y2={246} stroke="#e2e8f0" strokeWidth="1" />

      <StatusPill x={PANEL_X} y={260} w={PANEL_W} h={28} label={statusText} tone={statusTone} />

      <Caption x={320} y={338} tone={onBoth ? 'teal' : 'slate'}>
        {onBoth
          ? `Both ax + by − c = 0 at ${formatPointFrac(sol.xFrac, sol.yFrac)}`
          : isProbe
            ? 'Change x and y until both bars show 0'
            : 'Use the steps below to reach the crossing'}
      </Caption>
    </Stage>
  );
}

const SIM04_SCENES = {
  coincident: { eq1: { a: 1, b: 2, c: 4 }, eq2: { a: 2, b: 4, c: 8 } },
  parallel: { eq1: { a: 1, b: 2, c: 4 }, eq2: { a: 2, b: 4, c: 12 } },
  intersect: { eq1: { a: 1, b: 2, c: 4 }, eq2: { a: 1, b: -1, c: 1 } },
  axesPar: { eq1: { a: 1, b: 0, c: 2 }, eq2: { a: 1, b: 0, c: 3 } },
  axesCoin: { eq1: { a: 1, b: 0, c: 2 }, eq2: { a: 2, b: 0, c: 4 } },
  axesInt: { eq1: { a: 1, b: 0, c: 2 }, eq2: { a: 0, b: 1, c: 3 } },
};

const BOUNDS_04 = { xMin: -2, xMax: 7, yMin: -3, yMax: 6 };

export function Sim04Classify({ preset = 'coincident', values = {} }) {
  const isExplore = preset === 'explore';
  const base = SIM04_SCENES[preset] || SIM04_SCENES.coincident;
  const eq1 = isExplore ? { a: 1, b: 2, c: 4 } : base.eq1;
  const eq2 = isExplore
    ? { a: values.a2 ?? 2, b: values.b2 ?? 4, c: values.c2 ?? 8 }
    : base.eq2;

  const progress = values.progress ?? 0;
  const draw1 = isExplore ? 1 : lerp(0.4, 1, span(progress, 0, 25));
  const draw2 = isExplore ? 1 : lerp(0.3, 1, span(progress, 20, 55));
  const badgeReveal = isExplore ? 1 : lerp(0.55, 1, span(progress, 55, 90));

  const ratios = compareCoeffRatios(eq1, eq2);
  const sol = ratios.classification;
  const valid2 = isValidLine(eq2);
  const inBounds = sol.status === 'unique'
    && sol.x >= BOUNDS_04.xMin
    && sol.x <= BOUNDS_04.xMax
    && sol.y >= BOUNDS_04.yMin
    && sol.y <= BOUNDS_04.yMax;

  const solPointText = sol.status === 'unique'
    ? `Point: ${formatPointFrac(sol.xFrac, sol.yFrac)}${inBounds ? '' : ' (off-grid)'}`
    : sol.status === 'infinite'
      ? 'All points on L₁ satisfy L₂'
      : sol.status === 'none'
        ? 'No shared (x, y) point'
        : 'Requires a₂ ≠ 0 or b₂ ≠ 0';

  return (
    <Stage title={valid2 ? shortKindLabel(sol) : 'Line 2 is not a real line'}>
      <LinearPlot
        {...PLOT_BOX}
        {...BOUNDS_04}
        xStep={1}
        yStep={1}
        xLabel="x"
        yLabel="y"
        autoCoincident
        lines={[
          { id: 'l1', eq: eq1, color: '#0f766e', strokeWidth: 3, draw: draw1, label: formatLinearEq(eq1) },
          ...(valid2
            ? [{ id: 'l2', eq: eq2, color: '#b45309', strokeWidth: 2.5, draw: draw2, label: formatLinearEq(eq2) }]
            : []),
        ]}
        intersection={
          inBounds
            ? {
              x: sol.x,
              y: sol.y,
              label: formatPointFrac(sol.xFrac, sol.yFrac),
              color: '#4338ca',
              guides: true,
              opacity: badgeReveal,
            }
            : null
        }
      />

      <line x1={412} y1={44} x2={412} y2={300} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 46)`}>
        <circle cx={12} cy={14} r="4.5" fill="#0f766e" />
        <text x={24} y={18} className="fill-slate-900 text-[11px] font-bold">
          {`L₁: ${formatLinearEq(eq1)}`}
        </text>
        <circle cx={12} cy={36} r="4.5" fill={valid2 ? '#b45309' : '#e11d48'} />
        <text x={24} y={40} className="fill-slate-900 text-[11px] font-bold">
          {valid2
            ? `L₂: ${formatLinearEq(eq2)}${sol.kind === 'coincident' ? ' (dashed)' : ''}`
            : `L₂: 0x + 0y = ${formatSigned(eq2.c)} (invalid)`}
        </text>
      </g>

      <line x1={PANEL_X} y1={98} x2={PANEL_X + PANEL_W} y2={98} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 106)`}>
        <text x={PANEL_W / 2} y={14} textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">
          Exact Ratio Comparison
        </text>
        <text x={40} y={34} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-bold">a₁/a₂</text>
        <text x={103} y={34} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-bold">b₁/b₂</text>
        <text x={166} y={34} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-bold">c₁/c₂</text>
        <text x={40} y={53} textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">{ratios.a1a2Text}</text>
        <text x={103} y={53} textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">{ratios.b1b2Text}</text>
        <text x={166} y={53} textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">{ratios.c1c2Text}</text>
        <text x={PANEL_W / 2} y={76} textAnchor="middle" className="fill-indigo-800 text-[10.5px] font-bold">
          {ratios.rule}
        </text>
      </g>

      <line x1={PANEL_X} y1={196} x2={PANEL_X + PANEL_W} y2={196} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 208)`} opacity={badgeReveal}>
        <StatusPill x={0} y={4} w={PANEL_W} h={26} label={shortKindLabel(sol)} tone={toneForKind(sol.kind)} />
        <text x={PANEL_W / 2} y={50} textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
          {consistencyLabel(sol)}
        </text>
        <text x={PANEL_W / 2} y={70} textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
          {solPointText}
        </text>
      </g>

      <Caption x={320} y={338}>
        {valid2
          ? `Exact solver (a₁b₂ − a₂b₁ = ${formatSigned(sol.det)}): ${sol.label}`
          : '0x + 0y = c does not define a straight line'}
      </Caption>
    </Stage>
  );
}

const SIM06_FIXED = {
  coincident: { eq1: { a: 2, b: 3, c: 8 }, eq2: { a: 4, b: 6, c: 16 }, note: 'Scaled by ×2: same line' },
  parallel: { eq1: { a: 2, b: 3, c: 8 }, eq2: { a: 4, b: 6, c: 12 }, note: 'a, b scaled ×2, c differs' },
  intersect: { eq1: { a: 2, b: 3, c: 8 }, eq2: { a: 1, b: 1, c: 3 }, note: 'a₁/a₂ ≠ b₁/b₂ → unique point' },
};

const SIM06_PRACTICE = [
  { label: 'Coincident', pill: 'Coincident', eq2: { a: 3, b: -3, c: 6 }, note: '3(x − y = 2) → 3x − 3y = 6' },
  { label: 'Parallel', pill: 'Parallel', eq2: { a: 1, b: -1, c: 5 }, note: 'Same (1, −1), new constant 5' },
  { label: 'Intersecting', pill: 'Intersect', eq2: { a: 1, b: 1, c: 4 }, note: 'Different ratio → meets at (3, 1)' },
];

const BOUNDS_06 = { xMin: -2, xMax: 7, yMin: -5, yMax: 5 };

export function Sim06BuildMatch({ preset = 'coincident', values = {} }) {
  const isBuild = preset === 'build';
  const isPractice = preset === 'practice';
  const progress = values.progress ?? 0;

  let eq1 = { a: 2, b: 3, c: 8 };
  let eq2;
  let hintNote = '';
  let practiceIdx = 0;

  if (isPractice) {
    eq1 = { a: 1, b: -1, c: 2 };
    practiceIdx = progress < 34 ? 0 : progress < 67 ? 1 : 2;
    eq2 = SIM06_PRACTICE[practiceIdx].eq2;
    hintNote = SIM06_PRACTICE[practiceIdx].note;
  } else if (isBuild) {
    eq2 = { a: values.a2 ?? 4, b: values.b2 ?? 6, c: values.c2 ?? 12 };
  } else {
    const sc = SIM06_FIXED[preset] || SIM06_FIXED.coincident;
    eq1 = sc.eq1;
    eq2 = sc.eq2;
    hintNote = sc.note;
  }

  const valid2 = isValidLine(eq2);
  const ratios = compareCoeffRatios(eq1, eq2);
  const sol = ratios.classification;

  if (isBuild) {
    if (!valid2) {
      hintNote = 'Invalid: set a₂ ≠ 0 or b₂ ≠ 0';
    } else if (sol.kind === 'coincident') {
      hintNote = 'Every (a₂, b₂, c₂) is the same multiple of L₁';
    } else if (sol.kind === 'parallel') {
      hintNote = 'a₁/a₂ = b₁/b₂; match c₂ to make coincident';
    } else {
      hintNote = `Meets L₁ at ${formatPointFrac(sol.xFrac, sol.yFrac)}`;
    }
  }

  const draw2 = isBuild || isPractice ? 1 : lerp(0.3, 1, span(progress, 20, 75));
  const inBounds = sol.status === 'unique'
    && sol.x >= BOUNDS_06.xMin
    && sol.x <= BOUNDS_06.xMax
    && sol.y >= BOUNDS_06.yMin
    && sol.y <= BOUNDS_06.yMax;

  return (
    <Stage
      title={valid2 ? shortKindLabel(sol) : 'Line 2 is not a real line'}
    >
      <LinearPlot
        {...PLOT_BOX}
        {...BOUNDS_06}
        xStep={1}
        yStep={1}
        xLabel="x"
        yLabel="y"
        autoCoincident
        lines={[
          { id: 'base', eq: eq1, color: '#0f766e', strokeWidth: 3, draw: 1, label: formatLinearEq(eq1) },
          ...(valid2
            ? [{ id: 'match', eq: eq2, color: '#b45309', strokeWidth: 2.5, draw: draw2, label: formatLinearEq(eq2) }]
            : []),
        ]}
        intersection={
          inBounds
            ? {
              x: sol.x,
              y: sol.y,
              label: formatPointFrac(sol.xFrac, sol.yFrac),
              color: '#4338ca',
              guides: true,
              opacity: isBuild || isPractice ? 1 : span(progress, 60, 90),
            }
            : null
        }
      />

      <line x1={412} y1={44} x2={412} y2={300} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 46)`}>
        <circle cx={10} cy={14} r="4.5" fill="#0f766e" />
        <text x={22} y={13} className="fill-teal-800 text-[9.5px] font-bold">Fixed Line 1</text>
        <text x={22} y={29} className="fill-slate-900 text-[12.5px] font-bold">{formatLinearEq(eq1)}</text>

        <circle cx={10} cy={52} r="4.5" fill={valid2 ? '#b45309' : '#e11d48'} />
        <text x={22} y={51} className={`text-[9.5px] font-bold ${valid2 ? 'fill-amber-800' : 'fill-rose-700'}`}>
          {isBuild ? 'Custom Line 2' : 'Matching Line 2'}
        </text>
        <text x={22} y={67} className="fill-slate-900 text-[12.5px] font-bold">
          {valid2 ? formatLinearEq(eq2) : `0x + 0y = ${formatSigned(eq2.c)}`}
        </text>
      </g>

      <line x1={PANEL_X} y1={124} x2={PANEL_X + PANEL_W} y2={124} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 134)`}>
        <StatusPill x={0} y={2} w={PANEL_W} h={24} label={shortKindLabel(sol)} tone={toneForKind(sol.kind)} />
        <text x={PANEL_W / 2} y={44} textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          {valid2 ? `Rule: ${ratios.rule}` : '0x + 0y = c is rejected'}
        </text>
        <text x={PANEL_W / 2} y={64} textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
          {hintNote}
        </text>
      </g>

      <line x1={PANEL_X} y1={214} x2={PANEL_X + PANEL_W} y2={214} stroke="#e2e8f0" strokeWidth="1" />

      {isPractice ? (
        <g transform={`translate(${PANEL_X}, 230)`}>
          <text x={PANEL_W / 2} y={12} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-bold">
            Practice Steps
          </text>
          {SIM06_PRACTICE.map((item, idx) => {
            const cx = 34 + idx * 69;
            const active = idx === practiceIdx;
            return (
              <g key={item.label}>
                <text
                  x={cx}
                  y={36}
                  textAnchor="middle"
                  className={`text-[10.5px] font-bold ${active ? 'fill-teal-800' : 'fill-slate-400'}`}
                >
                  {item.pill}
                </text>
                {active && <line x1={cx - 24} y1={43} x2={cx + 24} y2={43} stroke="#0f766e" strokeWidth="2" strokeLinecap="round" />}
              </g>
            );
          })}
        </g>
      ) : (
        <g transform={`translate(${PANEL_X}, 232)`}>
          <text x={PANEL_W / 2} y={14} textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
            {`Ratios: ${ratios.a1a2Text}  |  ${ratios.b1b2Text}  |  ${ratios.c1c2Text}`}
          </text>
          <text x={PANEL_W / 2} y={36} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">
            {sol.status === 'unique' ? `Solution ${formatPointFrac(sol.xFrac, sol.yFrac)}` : consistencyLabel(sol)}
          </text>
        </g>
      )}

      <Caption x={320} y={338}>
        {valid2
          ? (isPractice ? 'Use the steps below: same line, parallel, then crossing' : sol.label)
          : 'At least one of a₂ or b₂ must be nonzero to form a line'}
      </Caption>
    </Stage>
  );
}

const SIM07_SCENES = {
  ncert: {
    eq1: { a: 1, b: -1, c: -1 },
    eq2: { a: 3, b: 2, c: 12 },
    eq1Text: 'x − y + 1 = 0',
    eq2Text: '3x + 2y − 12 = 0',
  },
  symmetric: {
    eq1: { a: 1, b: -1, c: -2 },
    eq2: { a: 1, b: 1, c: 4 },
    eq1Text: 'y = x + 2',
    eq2Text: 'y = −x + 4',
  },
  nobound: {
    eq1: { a: 1, b: -1, c: -2 },
    eq2: { a: 1, b: -1, c: 2 },
    eq1Text: 'x − y = −2',
    eq2Text: 'x − y = 2',
  },
};

export function Sim07Triangle({ preset = 'ncert', values = {} }) {
  const scene = SIM07_SCENES[preset] || SIM07_SCENES.ncert;
  const { eq1, eq2, eq1Text, eq2Text } = scene;
  const progress = values.progress ?? 0;

  const draw1 = lerp(0.35, 1, span(progress, 0, 25));
  const draw2 = lerp(0.25, 1, span(progress, 15, 45));
  const intFade = lerp(0.4, 1, span(progress, 35, 65));
  const topFade = lerp(0.3, 1, span(progress, 55, 80));
  const polyOpacity = lerp(0.22, 1, span(progress, 65, 95));

  const tri = triangleWithXAxis(eq1, eq2);
  const i1 = lineIntercepts(eq1);
  const i2 = lineIntercepts(eq2);

  const xInts = [
    i1.xIntercept
      ? {
        key: 'xi1',
        x: i1.xNum,
        y: 0,
        label: `(${formatFrac(i1.xIntercept)}, 0)`,
        color: '#0f766e',
        r: 5.5,
        opacity: intFade,
      }
      : null,
    i2.xIntercept
      ? {
        key: 'xi2',
        x: i2.xNum,
        y: 0,
        label: `(${formatFrac(i2.xIntercept)}, 0)`,
        color: '#b45309',
        r: 5.5,
        opacity: intFade,
      }
      : null,
  ].filter(Boolean);

  const topVertex = tri.valid ? tri.vertices[2] : null;

  return (
    <Stage
      title={tri.valid ? `Triangle area ${formatFrac(tri.areaFrac)}` : 'No triangle: the lines never meet'}
    >
      <LinearPlot
        {...PLOT_BOX}
        xMin={-3}
        xMax={6}
        yMin={-2}
        yMax={6}
        xStep={1}
        yStep={1}
        xLabel="x"
        yLabel="y"
        polygon={
          tri.valid
            ? {
              points: tri.vertices,
              fill: 'rgba(15, 118, 110, 0.22)',
              stroke: '#0f766e',
              strokeWidth: 2,
              opacity: polyOpacity,
            }
            : null
        }
        lines={[
          { id: 't1', eq: eq1, color: '#0f766e', strokeWidth: 2.5, draw: draw1, label: eq1Text },
          { id: 't2', eq: eq2, color: '#b45309', strokeWidth: 2.5, draw: draw2, label: eq2Text },
        ]}
        intercepts={xInts}
        intersection={
          topVertex
            ? {
              x: topVertex.x,
              y: topVertex.y,
              label: formatPointFrac(topVertex.xFrac, topVertex.yFrac),
              color: '#4338ca',
              guides: true,
              r: 6,
              opacity: topFade,
            }
            : null
        }
      >
        {({ X, Y }) => (
          <g>
            {tri.valid && (
              <line
                x1={X(tri.vertices[0].x)}
                y1={Y(0)}
                x2={X(tri.vertices[1].x)}
                y2={Y(0)}
                stroke="#0f766e"
                strokeWidth="3.5"
                opacity={polyOpacity}
              />
            )}
            {!tri.valid && (
              <text x={X(2)} y={Y(2) + 3.5} textAnchor="middle" opacity={topFade} className="fill-rose-700 text-[10px] font-bold">
                Open strip · No 3rd vertex
              </text>
            )}
          </g>
        )}
      </LinearPlot>

      <line x1={412} y1={44} x2={412} y2={300} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 46)`}>
        <text x={8} y={14} className="fill-teal-800 text-[11px] font-bold">{`L₁: ${eq1Text}`}</text>
        <text x={8} y={32} className="fill-amber-800 text-[11px] font-bold">{`L₂: ${eq2Text}`}</text>
        <text x={8} y={50} className="fill-slate-500 text-[10px] font-semibold">Base line: x-axis (y = 0)</text>
      </g>

      <line x1={PANEL_X} y1={108} x2={PANEL_X + PANEL_W} y2={108} stroke="#e2e8f0" strokeWidth="1" />

      <g transform={`translate(${PANEL_X}, 116)`}>
        <text x={8} y={14} className="fill-slate-600 text-[10px] font-bold">Triangle Vertices</text>
        <text x={8} y={34} className="fill-teal-800 text-[11px] font-bold">
          {`L₁ ∩ x-axis: (${formatFrac(i1.xIntercept)}, 0)`}
        </text>
        <text x={8} y={54} className="fill-amber-800 text-[11px] font-bold">
          {`L₂ ∩ x-axis: (${formatFrac(i2.xIntercept)}, 0)`}
        </text>
        <text x={8} y={74} className={`text-[11px] font-bold ${tri.valid ? 'fill-indigo-800' : 'fill-rose-700'}`}>
          {tri.valid ? `L₁ ∩ L₂: ${formatPointFrac(topVertex.xFrac, topVertex.yFrac)}` : 'L₁ ∩ L₂: None (Parallel)'}
        </text>
      </g>

      <line x1={PANEL_X} y1={202} x2={PANEL_X + PANEL_W} y2={202} stroke="#e2e8f0" strokeWidth="1" />

      {tri.valid ? (
        <g transform={`translate(${PANEL_X}, 214)`}>
          <text x={PANEL_W / 2} y={16} textAnchor="middle" className="fill-teal-900 text-[10.5px] font-bold">
            Bounded Triangle
          </text>
          <text x={PANEL_W / 2} y={38} textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
            {`Base = ${formatFrac(tri.baseFrac)}  ·  Height = ${formatFrac(tri.heightFrac)}`}
          </text>
          <text x={PANEL_W / 2} y={60} textAnchor="middle" className="fill-teal-800 text-[12.5px] font-bold">
            {`Area = ${formatFrac(tri.areaFrac)} sq. units`}
          </text>
          <text x={PANEL_W / 2} y={79} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">
            3 distinct non-collinear vertices
          </text>
        </g>
      ) : (
        <g transform={`translate(${PANEL_X}, 214)`}>
          <StatusPill x={0} y={6} w={PANEL_W} h={24} label="No Bounded Triangle" tone="rose" />
          <text x={PANEL_W / 2} y={50} textAnchor="middle" className="fill-rose-900 text-[10.5px] font-bold">
            Lines never intersect
          </text>
          <text x={PANEL_W / 2} y={69} textAnchor="middle" className="fill-rose-700 text-[9.5px] font-semibold">
            Region stays open upward &amp; downward
          </text>
        </g>
      )}

      <Caption x={320} y={338} tone={tri.valid ? 'teal' : 'slate'}>
        {tri.valid
          ? `Vertices (${formatFrac(i1.xIntercept)}, 0), (${formatFrac(i2.xIntercept)}, 0), ${formatPointFrac(topVertex.xFrac, topVertex.yFrac)}`
          : 'Parallel lines with y = 0 leave an unbounded strip — no closed triangle'}
      </Caption>
    </Stage>
  );
}
