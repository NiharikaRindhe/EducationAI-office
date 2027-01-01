import {
  classifyQuad,
  classifyTriangle,
  cross2D,
  distSq,
  formatNum,
  isCollinear,
  midpoint,
  perpBisector,
  segmentsCross,
  simplifyRadical,
  solveMissingCoord,
} from '../cgMath';
import { CG_SIMS } from '../cgConfigs';
import { Caption, Chip, CoordGrid, Stage } from './cgKit';

const EPS = 1e-9;

function getPresetBase(simId, preset) {
  const sim = CG_SIMS.find((item) => item.id === simId);
  if (!sim) return {};
  return sim.presetValues[preset] || sim.presetValues[sim.defaultPreset] || {};
}

function fmtPt(pt) {
  return `(${formatNum(pt.x, 1)}, ${formatNum(pt.y, 1)})`;
}

function fmtRadWithEq(sq) {
  const rad = simplifyRadical(sq);
  const rounded = Math.round(sq);
  if (Math.abs(sq - rounded) < EPS && rounded > 0) {
    const root = Math.sqrt(rounded);
    if (!Number.isInteger(root) && rad !== `√${rounded}`) {
      return `√${rounded} = ${rad}`;
    }
  }
  return rad;
}

function smartOffset(pt, refPt, frame, X, Y, distPx = 15) {
  const sx = X(pt.x);
  const sy = Y(pt.y);
  const rx = X(refPt.x);
  const ry = Y(refPt.y);
  let vx = sx - rx;
  let vy = sy - ry;
  const len = Math.hypot(vx, vy);
  if (len < 1e-4) {
    vx = 0;
    vy = -1;
  } else {
    vx /= len;
    vy /= len;
  }
  let dx = Math.round(vx * distPx);
  let dy = Math.round(vy * distPx);
  if (sx + dx > frame.right - 34) dx = -Math.abs(dx || 10);
  if (sx + dx < frame.left + 34) dx = Math.abs(dx || 10);
  if (sy + dy < frame.top + 14) dy = Math.abs(dy || 14);
  if (sy + dy > frame.bottom - 10) dy = -Math.abs(dy || 12);
  const anchor = dx < -3 ? 'end' : dx > 3 ? 'start' : 'middle';
  return { dx, dy, anchor };
}

const LABEL_HALO = {
  paintOrder: 'stroke',
  stroke: '#ffffff',
  strokeWidth: 3,
  strokeLinejoin: 'round',
};

function Hairline({ x = 408, y, w = 216 }) {
  return <line x1={x} y1={y} x2={x + w} y2={y} stroke="#e2e8f0" strokeWidth="1" />;
}

function SectionTitle({ x = 408, y, children }) {
  return (
    <text x={x} y={y} className="fill-slate-500 text-[9.5px] font-extrabold uppercase tracking-wider">
      {children}
    </text>
  );
}

function DataRow({ x = 408, y, w = 216, label, value, tone = 'slate', hot = false }) {
  const valCls = tone === 'teal'
    ? 'fill-teal-800'
    : tone === 'amber'
      ? 'fill-amber-800'
      : tone === 'rose'
        ? 'fill-rose-700'
        : tone === 'indigo'
          ? 'fill-indigo-800'
          : 'fill-slate-900';

  return (
    <g>
      <text x={x} y={y} className="fill-slate-500 text-[10px] font-semibold">
        {label}
      </text>
      <text x={x + w} y={y} textAnchor="end" className={`${valCls} text-[10.5px] ${hot ? 'font-extrabold' : 'font-bold'}`}>
        {value}
      </text>
    </g>
  );
}

function VerdictNote({ x = 408, y, tone = 'slate', line1, line2 }) {
  const titleCls = {
    teal: 'fill-teal-800',
    amber: 'fill-amber-800',
    rose: 'fill-rose-700',
    indigo: 'fill-indigo-800',
    slate: 'fill-slate-800',
  }[tone] || 'fill-slate-800';

  return (
    <g>
      <text x={x} y={y} className={`${titleCls} text-[11px] font-extrabold`}>
        {line1}
      </text>
      {line2 && (
        <text x={x} y={y + 16} className="fill-slate-600 text-[9.5px] font-semibold">
          {line2}
        </text>
      )}
    </g>
  );
}

function RightAngleMarker({ vertex, p1, p2, X, Y, color = '#b45309', size = 11 }) {
  const vx = X(vertex.x);
  const vy = Y(vertex.y);
  const ux0 = X(p1.x) - vx;
  const uy0 = Y(p1.y) - vy;
  const wx0 = X(p2.x) - vx;
  const wy0 = Y(p2.y) - vy;
  const len1 = Math.hypot(ux0, uy0);
  const len2 = Math.hypot(wx0, wy0);
  if (len1 < 4 || len2 < 4) return null;

  const s = Math.min(size, 0.35 * Math.min(len1, len2));
  const ux = (ux0 / len1) * s;
  const uy = (uy0 / len1) * s;
  const wx = (wx0 / len2) * s;
  const wy = (wy0 / len2) * s;

  const pts = `${vx + ux},${vy + uy} ${vx + ux + wx},${vy + uy + wy} ${vx + wx},${vy + wy}`;
  return <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />;
}

function EqualSideTick({ p1, p2, X, Y, color = '#0f766e', count = 1 }) {
  const x1 = X(p1.x);
  const y1 = Y(p1.y);
  const x2 = X(p2.x);
  const y2 = Y(p2.y);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 8) return null;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const offsets = count === 2 ? [-2.5, 2.5] : [0];
  return (
    <g>
      {offsets.map((off, idx) => (
        <line
          key={`tick-${idx}`}
          x1={mx + tx * off - nx * 5}
          y1={my + ty * off - ny * 5}
          x2={mx + tx * off + nx * 5}
          y2={my + ty * off + ny * 5}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

function lineBoundsIntersection(a, b, c, xMin, xMax, yMin, yMax) {
  const hits = [];
  const addIfInside = (x, y) => {
    if (x < xMin - 1e-6 || x > xMax + 1e-6 || y < yMin - 1e-6 || y > yMax + 1e-6) return;
    if (!hits.some((p) => Math.hypot(p.x - x, p.y - y) < 1e-5)) {
      hits.push({ x, y });
    }
  };
  if (Math.abs(b) > EPS) {
    addIfInside(xMin, (c - a * xMin) / b);
    addIfInside(xMax, (c - a * xMax) / b);
  }
  if (Math.abs(a) > EPS) {
    addIfInside((c - b * yMin) / a, yMin);
    addIfInside((c - b * yMax) / a, yMax);
  }
  return hits.length >= 2 ? [hits[0], hits[1]] : null;
}

function segmentIntersectionPoint(A, B, C, D) {
  const den = (A.x - B.x) * (C.y - D.y) - (A.y - B.y) * (C.x - D.x);
  if (Math.abs(den) < EPS) return null;
  const px = ((A.x * B.y - A.y * B.x) * (C.x - D.x) - (A.x - B.x) * (C.x * D.y - C.y * D.x)) / den;
  const py = ((A.x * B.y - A.y * B.x) * (C.y - D.y) - (A.y - B.y) * (C.x * D.y - C.y * D.x)) / den;
  return { x: px, y: py };
}

export function Sim06TriangleClass({ preset = 'rightScal', values = {} }) {
  const base = getPresetBase('CG-06', preset);
  const A = { x: values.ax ?? base.ax ?? 3, y: values.ay ?? base.ay ?? 2 };
  const B = { x: values.bx ?? base.bx ?? -2, y: values.by ?? base.by ?? -3 };
  const C = { x: values.cx ?? base.cx ?? 2, y: values.cy ?? base.cy ?? 3 };
  const progress = values.progress ?? 100;
  const showSides = progress >= 45;
  const showClassify = progress >= 90;

  const isPQR = preset === 'rightScal';
  const [nA, nB, nC] = isPQR ? ['P', 'Q', 'R'] : ['A', 'B', 'C'];
  const tri = classifyTriangle(A, B, C);
  const abSq = tri.sidesSq.AB;
  const bcSq = tri.sidesSq.BC;
  const caSq = tri.sidesSq.CA;

  const eqAB_BC = tri.valid && Math.abs(abSq - bcSq) < EPS;
  const eqBC_CA = tri.valid && Math.abs(bcSq - caSq) < EPS;
  const eqCA_AB = tri.valid && Math.abs(caSq - abSq) < EPS;

  const sortedSq = [
    { name: `${nA}${nB}`, sq: abSq },
    { name: `${nB}${nC}`, sq: bcSq },
    { name: `${nC}${nA}`, sq: caSq },
  ].sort((u, v) => u.sq - v.sq);

  const legSumSq = sortedSq[0].sq + sortedSq[1].sq;
  const hypSq = sortedSq[2].sq;
  const rightName = tri.rightVertex === 'A' ? nA : tri.rightVertex === 'B' ? nB : nC;

  const stageTitle = !tri.valid
    ? `${nA}${fmtPt(A)}, ${nB}${fmtPt(B)}, ${nC}${fmtPt(C)} — ${tri.type}`
    : `${tri.type}${tri.isRight ? ` (∠${rightName} = 90°)` : ''}: ${nA}${nB}²=${abSq}, ${nB}${nC}²=${bcSq}, ${nC}${nA}²=${caSq}`;

  const centroid = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
  const gridFrame = { xMin: -5, xMax: 8, yMin: -5, yMax: 7 };

  const statusTone = !tri.valid ? 'rose' : tri.isRight ? 'amber' : 'teal';
  const statusLabel = !tri.valid
    ? (tri.type.includes('coincident') ? 'Invalid: Coincident Pts' : 'Degenerate: Collinear')
    : tri.isRight
      ? `${tri.type} (at ${rightName})`
      : `${tri.type} Triangle`;

  const segments = [
    { from: A, to: B, stroke: tri.valid ? '#0f766e' : '#e11d48', strokeWidth: 2.3, dashed: !tri.valid },
    { from: B, to: C, stroke: tri.valid ? '#0f766e' : '#e11d48', strokeWidth: 2.3, dashed: !tri.valid },
    { from: C, to: A, stroke: tri.valid ? '#0f766e' : '#e11d48', strokeWidth: 2.3, dashed: !tri.valid },
  ];

  const polygons = tri.valid
    ? [{ points: [A, B, C], fill: tri.isRight ? '#fef3c7' : '#ccfbf1', fillOpacity: 0.32, stroke: 'none' }]
    : [];

  return (
    <Stage title={stageTitle}>
      <CoordGrid
        xMin={gridFrame.xMin}
        xMax={gridFrame.xMax}
        yMin={gridFrame.yMin}
        yMax={gridFrame.yMax}
        left={44}
        right={392}
        top={42}
        bottom={312}
        xStep={2}
        yStep={2}
        polygons={polygons}
        segments={segments}
      >
        {({ X, Y, frame }) => {
          const verts = [
            { name: nA, pt: A, color: '#0f766e' },
            { name: nB, pt: B, color: '#4338ca' },
            { name: nC, pt: C, color: '#b45309' },
          ];
          const rightV = tri.rightVertex === 'A'
            ? { v: A, p1: B, p2: C }
            : tri.rightVertex === 'B'
              ? { v: B, p1: A, p2: C }
              : tri.rightVertex === 'C'
                ? { v: C, p1: A, p2: B }
                : null;

          return (
            <g>
              {showClassify && rightV && (
                <RightAngleMarker vertex={rightV.v} p1={rightV.p1} p2={rightV.p2} X={X} Y={Y} />
              )}
              {showClassify && eqAB_BC && <EqualSideTick p1={A} p2={B} X={X} Y={Y} />}
              {showClassify && (eqAB_BC || eqBC_CA) && <EqualSideTick p1={B} p2={C} X={X} Y={Y} />}
              {showClassify && (eqBC_CA || eqCA_AB) && <EqualSideTick p1={C} p2={A} X={X} Y={Y} />}
              {showClassify && eqCA_AB && !eqAB_BC && <EqualSideTick p1={A} p2={B} X={X} Y={Y} />}

              {verts.map((item) => {
                const off = tri.valid
                  ? smartOffset(item.pt, centroid, frame, X, Y, 15)
                  : { dx: 10, dy: -8, anchor: 'start' };
                const sx = X(item.pt.x);
                const sy = Y(item.pt.y);
                return (
                  <g key={item.name}>
                    <circle
                      cx={sx}
                      cy={sy}
                      r="4.5"
                      fill={tri.valid ? item.color : '#e11d48'}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <text
                      x={sx + off.dx}
                      y={sy + off.dy}
                      textAnchor={off.anchor}
                      className="fill-slate-900 text-[10px] font-extrabold"
                      style={LABEL_HALO}
                    >
                      {`${item.name}${fmtPt(item.pt)}`}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        }}
      </CoordGrid>

      <Chip
        x={516}
        y={56}
        w={204}
        h={24}
        label={showClassify ? statusLabel : 'Step 1: Plot 3 vertices'}
        tone={showClassify ? statusTone : 'slate'}
      />

      <SectionTitle y={88}>Squared Sides & Exact Lengths</SectionTitle>
      {showSides ? (
        <g>
          <DataRow y={108} label={`${nA}${nB}² = ${formatNum(abSq, 2)}`} value={`${nA}${nB} = ${simplifyRadical(abSq)}`} tone={eqAB_BC || eqCA_AB ? 'teal' : 'slate'} hot={showClassify && (eqAB_BC || eqCA_AB)} />
          <DataRow y={128} label={`${nB}${nC}² = ${formatNum(bcSq, 2)}`} value={`${nB}${nC} = ${simplifyRadical(bcSq)}`} tone={eqAB_BC || eqBC_CA ? 'teal' : 'slate'} hot={showClassify && (eqAB_BC || eqBC_CA)} />
          <DataRow y={148} label={`${nC}${nA}² = ${formatNum(caSq, 2)}`} value={`${nC}${nA} = ${simplifyRadical(caSq)}`} tone={eqBC_CA || eqCA_AB ? 'teal' : 'slate'} hot={showClassify && (eqBC_CA || eqCA_AB)} />
        </g>
      ) : (
        <VerdictNote y={112} tone="slate" line1="Compare AB², BC², CA²" line2="Advance to reveal exact squares" />
      )}

      <Hairline y={164} />

      <SectionTitle y={182}>Collinearity & Pythagoras</SectionTitle>
      {showClassify ? (
        tri.valid ? (
          <g>
            <DataRow
              y={202}
              label={`${sortedSq[0].name}² + ${sortedSq[1].name}²`}
              value={`${formatNum(sortedSq[0].sq, 0)} + ${formatNum(sortedSq[1].sq, 0)} = ${formatNum(legSumSq, 0)}`}
              tone={tri.isRight ? 'amber' : 'slate'}
              hot={tri.isRight}
            />
            <DataRow
              y={222}
              label={`Longest ${sortedSq[2].name}²`}
              value={tri.isRight ? `${formatNum(hypSq, 0)} (90° at ${rightName})` : `${formatNum(hypSq, 0)} (≠ ${formatNum(legSumSq, 0)})`}
              tone={tri.isRight ? 'amber' : 'slate'}
              hot={tri.isRight}
            />
            <Hairline y={238} />
            <VerdictNote
              y={258}
              tone={tri.isRight ? 'amber' : 'teal'}
              line1={`${tri.type} Triangle`}
              line2={
                tri.isRight
                  ? `${sortedSq[0].name}² + ${sortedSq[1].name}² = ${sortedSq[2].name}² ⇒ ∠${rightName} = 90°`
                  : tri.sideType === 'Isosceles'
                    ? 'Two equal sides found'
                    : tri.sideType === 'Equilateral'
                      ? 'All 3 sides equal'
                      : 'All 3 sides distinct'
              }
            />
          </g>
        ) : (
          <g>
            <DataRow
              y={202}
              label="Exact cross2D"
              value={`${formatNum(cross2D(A, B, C), 2)} (= 0)`}
              tone="rose"
              hot
            />
            <DataRow
              y={222}
              label="Triangle check"
              value={abSq > EPS && bcSq > EPS && caSq > EPS && isCollinear(A, B, C) ? `${sortedSq[0].name} + ${sortedSq[1].name} = ${sortedSq[2].name}` : 'Coincident points'}
              tone="rose"
            />
            <Hairline y={238} />
            <VerdictNote
              y={258}
              tone="rose"
              line1="NOT a valid triangle"
              line2="Collinear / coincident pts rejected"
            />
          </g>
        )
      ) : (
        <VerdictNote y={208} tone="slate" line1="Checking collinearity & sides..." line2="Reject collinear before classifying" />
      )}

      <Caption x={320} y={346} tone={!tri.valid ? 'amber' : 'teal'}>
        {tri.valid
          ? `Valid triangle: area ≠ 0, side type = ${tri.sideType}`
          : tri.type.includes('coincident')
            ? 'Two vertices coincide — need 3 distinct non-collinear points'
            : 'Collinear points lie on one line — no interior area'}
      </Caption>
    </Stage>
  );
}

export function Sim07QuadDetective({ preset = 'exSquare', values = {} }) {
  const base = getPresetBase('CG-07', preset);
  const A = { x: values.ax ?? base.ax ?? 1, y: values.ay ?? base.ay ?? 7 };
  const B = { x: values.bx ?? base.bx ?? 4, y: values.by ?? base.by ?? 2 };
  const C = { x: values.cx ?? base.cx ?? -1, y: values.cy ?? base.cy ?? -1 };
  const D = { x: values.dx ?? base.dx ?? -4, y: values.dy ?? base.dy ?? 4 };
  const progress = values.progress ?? 100;
  const showSides = progress >= 45;
  const showDiags = progress >= 90;

  const quad = classifyQuad(A, B, C, D);
  const boundsByPreset = {
    exSquare: { xMin: -5, xMax: 6, yMin: -2, yMax: 8 },
    champa: { xMin: -4, xMax: 3, yMin: -3, yMax: 3 },
    rhombus: { xMin: -4, xMax: 4, yMin: -5, yMax: 5 },
    crossed: { xMin: -3, xMax: 3, yMin: -3, yMax: 3 },
    explore: { xMin: -5, xMax: 6, yMin: -3, yMax: 6 },
  };
  const gridFrame = boundsByPreset[preset] || boundsByPreset.explore;

  const isCrossed = !quad.valid && quad.type.includes('Self-intersecting');
  const crossPt = isCrossed
    ? (segmentsCross(A, B, C, D)
        ? segmentIntersectionPoint(A, B, C, D)
        : segmentIntersectionPoint(B, C, D, A))
    : null;

  const sSq = quad.sidesSq;
  const dSq = quad.diagonalsSq;
  const abSq = sSq ? sSq.AB : distSq(A, B);
  const bcSq = sSq ? sSq.BC : distSq(B, C);
  const cdSq = sSq ? sSq.CD : distSq(C, D);
  const daSq = sSq ? sSq.DA : distSq(D, A);
  const acSq = dSq ? dSq.AC : distSq(A, C);
  const bdSq = dSq ? dSq.BD : distSq(B, D);

  const chipTone = !quad.valid
    ? 'rose'
    : quad.isSquare
      ? 'teal'
      : quad.isRhombus
        ? 'amber'
        : quad.isRectangle || quad.isParallelogram
          ? 'indigo'
          : 'slate';

  const chipLabel = !quad.valid
    ? (isCrossed ? 'Invalid: Crossed Order' : 'Invalid: Degenerate')
    : quad.type;

  const stageTitle = !quad.valid
    ? `A${fmtPt(A)}, B${fmtPt(B)}, C${fmtPt(C)}, D${fmtPt(D)} — ${quad.type}`
    : `${quad.type}: sides ${fmtRadWithEq(abSq)}${quad.isSquare || quad.isRhombus ? '' : `, ${fmtRadWithEq(bcSq)}`} | AC=${fmtRadWithEq(acSq)}, BD=${fmtRadWithEq(bdSq)}`;

  const edgeColor = !quad.valid ? '#e11d48' : quad.isSquare ? '#0f766e' : quad.isRhombus ? '#b45309' : '#4338ca';
  const segments = [
    { from: A, to: B, stroke: edgeColor, strokeWidth: 2.3 },
    { from: B, to: C, stroke: edgeColor, strokeWidth: 2.3 },
    { from: C, to: D, stroke: edgeColor, strokeWidth: 2.3 },
    { from: D, to: A, stroke: edgeColor, strokeWidth: 2.3 },
  ];
  if (showDiags && quad.valid) {
    const diagColor = Math.abs(acSq - bdSq) < EPS ? '#0f766e' : '#b45309';
    segments.push(
      { from: A, to: C, stroke: diagColor, strokeWidth: 1.7, dashed: true },
      { from: B, to: D, stroke: diagColor, strokeWidth: 1.7, dashed: true },
    );
  }

  const polygons = quad.valid
    ? [{ points: [A, B, C, D], fill: quad.isSquare ? '#ccfbf1' : quad.isRhombus ? '#fef3c7' : '#e0e7ff', fillOpacity: 0.3, stroke: 'none' }]
    : isCrossed
      ? [{ points: [A, B, C, D], fill: '#ffe4e6', fillOpacity: 0.25, stroke: 'none' }]
      : [];

  const centroid = { x: (A.x + B.x + C.x + D.x) / 4, y: (A.y + B.y + C.y + D.y) / 4 };
  const allEqualSides = quad.valid && (quad.isSquare || quad.isRhombus);

  return (
    <Stage title={stageTitle}>
      <CoordGrid
        xMin={gridFrame.xMin}
        xMax={gridFrame.xMax}
        yMin={gridFrame.yMin}
        yMax={gridFrame.yMax}
        left={44}
        right={392}
        top={42}
        bottom={312}
        xStep={2}
        yStep={2}
        polygons={polygons}
        segments={segments}
      >
        {({ X, Y, frame }) => {
          const verts = [
            { name: 'A', pt: A },
            { name: 'B', pt: B },
            { name: 'C', pt: C },
            { name: 'D', pt: D },
          ];
          return (
            <g>
              {showDiags && (quad.isSquare || quad.isRectangle) && (
                <RightAngleMarker vertex={A} p1={B} p2={D} X={X} Y={Y} color="#0f766e" size={10} />
              )}
              {showSides && allEqualSides && (
                <g>
                  <EqualSideTick p1={A} p2={B} X={X} Y={Y} color={edgeColor} />
                  <EqualSideTick p1={B} p2={C} X={X} Y={Y} color={edgeColor} />
                  <EqualSideTick p1={C} p2={D} X={X} Y={Y} color={edgeColor} />
                  <EqualSideTick p1={D} p2={A} X={X} Y={Y} color={edgeColor} />
                </g>
              )}
              {crossPt && (
                <g transform={`translate(${X(crossPt.x)}, ${Y(crossPt.y)})`}>
                  <circle r="9" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.6" />
                  <line x1="-4" y1="-4" x2="4" y2="4" stroke="#e11d48" strokeWidth="2" />
                  <line x1="4" y1="-4" x2="-4" y2="4" stroke="#e11d48" strokeWidth="2" />
                </g>
              )}
              {verts.map((item) => {
                const off = smartOffset(item.pt, centroid, frame, X, Y, 15);
                const sx = X(item.pt.x);
                const sy = Y(item.pt.y);
                return (
                  <g key={item.name}>
                    <circle cx={sx} cy={sy} r="4.3" fill={edgeColor} stroke="#ffffff" strokeWidth="1.5" />
                    <text
                      x={sx + off.dx}
                      y={sy + off.dy}
                      textAnchor={off.anchor}
                      className="fill-slate-900 text-[9.5px] font-extrabold"
                      style={LABEL_HALO}
                    >
                      {`${item.name}${fmtPt(item.pt)}`}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        }}
      </CoordGrid>

      <Chip
        x={516}
        y={56}
        w={204}
        h={24}
        label={showDiags ? chipLabel : 'Step 1: Ordered A→B→C→D'}
        tone={showDiags || !quad.valid ? chipTone : 'slate'}
      />

      <SectionTitle y={86}>Four Sides</SectionTitle>
      {showSides ? (
        <g>
          <DataRow y={106} label={`AB  (s²=${formatNum(abSq, 0)})`} value={fmtRadWithEq(abSq)} tone={allEqualSides ? 'teal' : 'slate'} />
          <DataRow y={124} label={`BC  (s²=${formatNum(bcSq, 0)})`} value={fmtRadWithEq(bcSq)} tone={allEqualSides ? 'teal' : 'slate'} />
          <DataRow y={142} label={`CD  (s²=${formatNum(cdSq, 0)})`} value={fmtRadWithEq(cdSq)} tone={allEqualSides ? 'teal' : 'slate'} />
          <DataRow y={160} label={`DA  (s²=${formatNum(daSq, 0)})`} value={fmtRadWithEq(daSq)} tone={allEqualSides ? 'teal' : 'slate'} />
        </g>
      ) : (
        <VerdictNote y={110} tone="slate" line1="Verify simple closed order" line2="Check AB, BC, CD, DA next" />
      )}

      <Hairline y={174} />

      <SectionTitle y={192}>Diagonals (AC vs BD)</SectionTitle>
      {showDiags ? (
        quad.valid ? (
          <g>
            <DataRow y={212} label={`AC  (d²=${formatNum(acSq, 0)})`} value={fmtRadWithEq(acSq)} tone={Math.abs(acSq - bdSq) < EPS ? 'teal' : 'amber'} hot />
            <DataRow y={230} label={`BD  (d²=${formatNum(bdSq, 0)})`} value={fmtRadWithEq(bdSq)} tone={Math.abs(acSq - bdSq) < EPS ? 'teal' : 'amber'} hot />
            <Hairline y={244} />
            <VerdictNote
              y={264}
              tone={chipTone}
              line1={
                quad.isSquare
                  ? '4 equal sides & AC = BD ⇒ Square'
                  : quad.isRhombus
                    ? '4 equal sides, AC ≠ BD ⇒ Rhombus'
                    : quad.isRectangle
                      ? 'Opp. sides equal, AC = BD ⇒ Rect.'
                      : quad.isParallelogram
                        ? 'Opp. sides equal, mid(AC)=mid(BD)'
                        : 'General Quadrilateral'
              }
              line2={
                quad.isSquare
                  ? 'Also satisfies rhombus & rectangle'
                  : quad.isRhombus
                    ? 'Not a square (unequal diagonals)'
                    : 'Check sides + diagonal lengths'
              }
            />
          </g>
        ) : (
          <VerdictNote
            y={216}
            tone="rose"
            line1={isCrossed ? 'Edges intersect (crossed!)' : '3 vertices collinear / equal'}
            line2={isCrossed ? 'Swap C and D to uncross polygon' : 'Cannot form a 4-sided polygon'}
          />
        )
      ) : (
        <VerdictNote y={216} tone="slate" line1="Compare diagonals AC & BD" line2="Equal diagonals distinguish Square" />
      )}

      <Caption x={320} y={346} tone={!quad.valid ? 'amber' : 'teal'}>
        {!quad.valid
          ? 'Self-crossing or collinear vertex order is NOT a valid quadrilateral'
          : 'Always check both 4 side lengths AND diagonals AC, BD'}
      </Caption>
    </Stage>
  );
}

export function Sim08Collinear({ preset = 'seating', values = {} }) {
  const base = getPresetBase('CG-08', preset);
  const A = { x: values.ax ?? base.ax ?? 3, y: values.ay ?? base.ay ?? 1 };
  const B = { x: values.bx ?? base.bx ?? 6, y: values.by ?? base.by ?? 4 };
  const C = { x: values.cx ?? base.cx ?? 8, y: values.cy ?? base.cy ?? 6 };
  const progress = values.progress ?? 100;
  const showLengths = progress >= 45;
  const showCheck = progress >= 90;

  const abSq = distSq(A, B);
  const bcSq = distSq(B, C);
  const acSq = distSq(A, C);
  const coincident = abSq <= EPS || bcSq <= EPS || acSq <= EPS;
  const collinear = !coincident && isCollinear(A, B, C);
  const crossVal = cross2D(A, B, C);

  const segList = [
    { id: 'AB', p1: A, p2: B, sq: abSq, len: Math.sqrt(abSq) },
    { id: 'BC', p1: B, p2: C, sq: bcSq, len: Math.sqrt(bcSq) },
    { id: 'AC', p1: A, p2: C, sq: acSq, len: Math.sqrt(acSq) },
  ].sort((u, v) => u.sq - v.sq);

  const s1 = segList[0];
  const s2 = segList[1];
  const longest = segList[2];
  const sumShorter = s1.len + s2.len;

  const bounds = preset === 'nonCol'
    ? { xMin: -5, xMax: 5, yMin: -12, yMax: 7 }
    : preset === 'seating'
      ? { xMin: 0, xMax: 10, yMin: 0, yMax: 8 }
      : { xMin: 0, xMax: 9, yMin: 0, yMax: 9 };

  const isDeskMode = preset === 'seating' || preset === 'explore';
  const statusTone = coincident ? 'rose' : collinear ? 'teal' : 'amber';
  const statusLabel = coincident
    ? 'Coincident Points'
    : collinear
      ? 'Collinear (Straight Line)'
      : 'Not Collinear (Bent Gap)';

  const stageTitle = coincident
    ? 'Two desks occupy the same coordinates'
    : collinear
      ? `${s1.id} + ${s2.id} = ${simplifyRadical(s1.sq)} + ${simplifyRadical(s2.sq)} = ${simplifyRadical(longest.sq)} = ${longest.id} → Collinear!`
      : `${s1.id} + ${s2.id} ≈ ${formatNum(sumShorter, 2)} > ${longest.id} ≈ ${formatNum(longest.len, 2)} → Not collinear`;

  const polygons = !coincident && !collinear
    ? [{ points: [A, B, C], fill: '#fef3c7', fillOpacity: 0.42, stroke: 'none' }]
    : [];

  const segments = collinear
    ? [{ from: longest.p1, to: longest.p2, stroke: '#0f766e', strokeWidth: 2.8 }]
    : [
        { from: s1.p1, to: s1.p2, stroke: '#b45309', strokeWidth: 2.3 },
        { from: s2.p1, to: s2.p2, stroke: '#4338ca', strokeWidth: 2.3 },
        { from: longest.p1, to: longest.p2, stroke: '#e11d48', strokeWidth: 1.8, dashed: true },
      ];

  const centroid = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };

  return (
    <Stage title={stageTitle}>
      <CoordGrid
        xMin={bounds.xMin}
        xMax={bounds.xMax}
        yMin={bounds.yMin}
        yMax={bounds.yMax}
        left={44}
        right={392}
        top={42}
        bottom={312}
        xStep={preset === 'nonCol' ? 2 : 1}
        yStep={preset === 'nonCol' ? 2 : 1}
        polygons={polygons}
        segments={segments}
      >
        {({ X, Y, frame }) => {
          const desks = [
            { name: 'A', pt: A, color: '#0f766e' },
            { name: 'B', pt: B, color: '#b45309' },
            { name: 'C', pt: C, color: '#4338ca' },
          ];
          return (
            <g>
              {desks.map((d, idx) => {
                const sx = X(d.pt.x);
                const sy = Y(d.pt.y);
                const off = collinear
                  ? { dx: idx === 1 ? -10 : 9, dy: idx === 1 ? -10 : 12, anchor: idx === 1 ? 'end' : 'start' }
                  : smartOffset(d.pt, centroid, frame, X, Y, 14);
                return (
                  <g key={d.name}>
                    {isDeskMode && (
                      <rect
                        x={sx - 8}
                        y={sy - 8}
                        width="16"
                        height="16"
                        rx="3.5"
                        fill="#ffffff"
                        stroke={d.color}
                        strokeWidth="1.6"
                      />
                    )}
                    <circle cx={sx} cy={sy} r={isDeskMode ? 3.5 : 4.4} fill={d.color} stroke="#ffffff" strokeWidth="1.2" />
                    <text
                      x={sx + off.dx}
                      y={sy + off.dy}
                      textAnchor={off.anchor}
                      className="fill-slate-900 text-[9.5px] font-extrabold"
                      style={LABEL_HALO}
                    >
                      {`${d.name}${fmtPt(d.pt)}`}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        }}
      </CoordGrid>

      <Chip
        x={516}
        y={56}
        w={204}
        h={24}
        label={showCheck ? statusLabel : 'Step 1: Plot 3 points'}
        tone={showCheck ? statusTone : 'slate'}
      />

      <SectionTitle y={86}>Pairwise Segment Lengths</SectionTitle>
      {showLengths ? (
        <g>
          <DataRow y={106} label={`AB  (√${formatNum(abSq, 0)})`} value={`${simplifyRadical(abSq)} (≈ ${formatNum(Math.sqrt(abSq), 2)})`} tone={collinear ? 'teal' : 'slate'} />
          <DataRow y={126} label={`BC  (√${formatNum(bcSq, 0)})`} value={`${simplifyRadical(bcSq)} (≈ ${formatNum(Math.sqrt(bcSq), 2)})`} tone={collinear ? 'teal' : 'slate'} />
          <DataRow y={146} label={`AC  (√${formatNum(acSq, 0)})`} value={`${simplifyRadical(acSq)} (≈ ${formatNum(Math.sqrt(acSq), 2)})`} tone={collinear ? 'teal' : 'slate'} />
        </g>
      ) : (
        <VerdictNote y={110} tone="slate" line1="Compute AB, BC, AC" line2="Compare longest vs sum of other two" />
      )}

      <Hairline y={162} />

      <SectionTitle y={180}>Sum & Exact Cross-Product</SectionTitle>
      {showCheck ? (
        <g>
          <DataRow
            y={200}
            label={`${s1.id} + ${s2.id}`}
            value={collinear ? `${simplifyRadical(longest.sq)} (≈ ${formatNum(sumShorter, 2)})` : `≈ ${formatNum(sumShorter, 2)}`}
            tone={collinear ? 'teal' : 'amber'}
            hot
          />
          <DataRow
            y={220}
            label={`Longest ${longest.id}`}
            value={collinear ? `${simplifyRadical(longest.sq)} (Equal!)` : `≈ ${formatNum(longest.len, 2)} (< sum)`}
            tone={collinear ? 'teal' : 'amber'}
            hot
          />
          <DataRow
            y={240}
            label="Exact cross2D"
            value={collinear ? '0 (Exact zero)' : `${formatNum(crossVal, 0)} (≠ 0)`}
            tone={collinear ? 'teal' : 'amber'}
          />
          <Hairline y={254} />
          <VerdictNote
            y={274}
            tone={statusTone}
            line1={collinear ? `${s1.id} + ${s2.id} = ${longest.id} ⇒ Seated in 1 line` : `${s1.id} + ${s2.id} > ${longest.id} ⇒ Bent gap`}
            line2={collinear ? 'Middle point lies cleanly on segment' : 'Triangle inequality strictly holds'}
          />
        </g>
      ) : (
        <VerdictNote y={206} tone="slate" line1="Testing all middle-point orders..." line2="Longest = sum of two ⇔ collinear" />
      )}

      <Caption x={320} y={346} tone={collinear ? 'teal' : 'amber'}>
        {collinear
          ? 'Exact cross product = 0 confirms zero bend along the line'
          : 'Shaded triangle shows the gap where B deviates from line AC'}
      </Caption>
    </Stage>
  );
}

export function Sim09Equidistant({ preset = 'ex4', values = {} }) {
  const base = getPresetBase('CG-09', preset);
  const A = { x: values.ax ?? base.ax ?? 7, y: values.ay ?? base.ay ?? 1 };
  const B = { x: values.bx ?? base.bx ?? 3, y: values.by ?? base.by ?? 5 };
  const lockMode = Math.round(values.lockMode ?? base.lockMode ?? 0);
  const rawPx = values.px ?? base.px ?? 4;
  const rawPy = values.py ?? base.py ?? 2;
  const P = {
    x: lockMode === 2 ? 0 : rawPx,
    y: lockMode === 1 ? 0 : rawPy,
  };
  const progress = values.progress ?? 100;
  const showSegments = progress >= 45;
  const showLocus = progress >= 90;

  const paSq = distSq(P, A);
  const pbSq = distSq(P, B);
  const isEq = Math.abs(paSq - pbSq) < EPS;
  const bis = perpBisector(A, B);

  const boundsByPreset = {
    ex4: { xMin: -1, xMax: 9, yMin: -1, yMax: 7 },
    ex5: { xMin: -6, xMax: 8, yMin: -1, yMax: 11 },
    exQ10: { xMin: -5, xMax: 5, yMin: -1, yMax: 8 },
    explore: { xMin: -3, xMax: 9, yMin: -3, yMax: 9 },
  };
  const gridFrame = boundsByPreset[preset] || boundsByPreset.explore;

  const bisLine = showLocus && bis.valid
    ? lineBoundsIntersection(bis.a, bis.b, bis.c, gridFrame.xMin, gridFrame.xMax, gridFrame.yMin, gridFrame.yMax)
    : null;

  const lockLabel = lockMode === 1 ? 'x-axis (y = 0)' : lockMode === 2 ? 'y-axis (x = 0)' : 'Free (x, y)';
  const axisHit = lockMode === 1 ? bis.xIntercept : lockMode === 2 ? bis.yIntercept : null;

  const stageTitle = isEq
    ? `PA² = PB² = ${formatNum(paSq, 2)} at P${fmtPt(P)}  ⇒  Locus: ${bis.equation}`
    : `PA² = ${formatNum(paSq, 2)} vs PB² = ${formatNum(pbSq, 2)} at P${fmtPt(P)}  (Target: ${bis.equation})`;

  const segments = [
    { from: A, to: B, stroke: '#94a3b8', strokeWidth: 1.6, dashed: true },
  ];
  if (bisLine) {
    segments.push({ from: bisLine[0], to: bisLine[1], stroke: '#4338ca', strokeWidth: 2.2 });
  }
  if (showSegments) {
    const radColor = isEq ? '#0f766e' : '#b45309';
    segments.push(
      { from: P, to: A, stroke: radColor, strokeWidth: 2.2 },
      { from: P, to: B, stroke: radColor, strokeWidth: 2.2 },
    );
  }

  return (
    <Stage title={stageTitle}>
      <CoordGrid
        xMin={gridFrame.xMin}
        xMax={gridFrame.xMax}
        yMin={gridFrame.yMin}
        yMax={gridFrame.yMax}
        left={44}
        right={392}
        top={42}
        bottom={312}
        xStep={2}
        yStep={2}
        segments={segments}
      >
        {({ X, Y, frame }) => {
          const midPt = bis.mid || midpoint(A, B);
          const locusRef = bisLine ? bisLine[0] : { x: midPt.x + (B.y - A.y), y: midPt.y - (B.x - A.x) };
          const pOff = smartOffset(P, midPt, frame, X, Y, 15);
          const aOff = smartOffset(A, B, frame, X, Y, 15);
          const bOff = smartOffset(B, A, frame, X, Y, 15);
          return (
            <g>
              {lockMode === 1 && (
                <line x1={frame.left} y1={Y(0)} x2={frame.right} y2={Y(0)} stroke="#4338ca" strokeWidth="2.4" strokeOpacity="0.45" />
              )}
              {lockMode === 2 && (
                <line x1={X(0)} y1={frame.top} x2={X(0)} y2={frame.bottom} stroke="#4338ca" strokeWidth="2.4" strokeOpacity="0.45" />
              )}
              {showLocus && bis.valid && (
                <g>
                  <RightAngleMarker vertex={midPt} p1={A} p2={locusRef} X={X} Y={Y} color="#4338ca" size={9} />
                  <circle cx={X(midPt.x)} cy={Y(midPt.y)} r="3.4" fill="#4338ca" stroke="#ffffff" strokeWidth="1.2" />
                </g>
              )}
              {showLocus && axisHit && lockMode !== 0 && (
                <circle cx={X(axisHit.x)} cy={Y(axisHit.y)} r="6.5" fill="none" stroke="#0f766e" strokeWidth="2" />
              )}
              <circle cx={X(A.x)} cy={Y(A.y)} r="4.3" fill="#4338ca" stroke="#ffffff" strokeWidth="1.5" />
              <text x={X(A.x) + aOff.dx} y={Y(A.y) + aOff.dy} textAnchor={aOff.anchor} className="fill-slate-900 text-[9.5px] font-extrabold" style={LABEL_HALO}>
                {`A${fmtPt(A)}`}
              </text>
              <circle cx={X(B.x)} cy={Y(B.y)} r="4.3" fill="#4338ca" stroke="#ffffff" strokeWidth="1.5" />
              <text x={X(B.x) + bOff.dx} y={Y(B.y) + bOff.dy} textAnchor={bOff.anchor} className="fill-slate-900 text-[9.5px] font-extrabold" style={LABEL_HALO}>
                {`B${fmtPt(B)}`}
              </text>
              <circle cx={X(P.x)} cy={Y(P.y)} r="4.8" fill={isEq ? '#0f766e' : '#b45309'} stroke="#ffffff" strokeWidth="1.5" />
              <text x={X(P.x) + pOff.dx} y={Y(P.y) + pOff.dy} textAnchor={pOff.anchor} className="fill-slate-900 text-[9.5px] font-extrabold" style={LABEL_HALO}>
                {`P${fmtPt(P)}`}
              </text>
            </g>
          );
        }}
      </CoordGrid>

      <Chip
        x={516}
        y={56}
        w={204}
        h={24}
        label={isEq ? 'Equidistant: PA = PB' : 'Not Equidistant (PA ≠ PB)'}
        tone={isEq ? 'teal' : 'amber'}
      />

      <SectionTitle y={86}>Radial Segments from P</SectionTitle>
      {showSegments ? (
        <g>
          <DataRow y={106} label={`PA² = ${formatNum(paSq, 2)}`} value={`PA = ${simplifyRadical(paSq)}`} tone={isEq ? 'teal' : 'amber'} hot={isEq} />
          <DataRow y={126} label={`PB² = ${formatNum(pbSq, 2)}`} value={`PB = ${simplifyRadical(pbSq)}`} tone={isEq ? 'teal' : 'amber'} hot={isEq} />
          <DataRow y={146} label="|PA² − PB²|" value={isEq ? '0 (Matched!)' : formatNum(Math.abs(paSq - pbSq), 2)} tone={isEq ? 'teal' : 'slate'} />
        </g>
      ) : (
        <VerdictNote y={110} tone="slate" line1={`Anchors A${fmtPt(A)}, B${fmtPt(B)}`} line2="Compare PA² and PB² next" />
      )}

      <Hairline y={162} />

      <SectionTitle y={180}>Perpendicular Bisector Locus</SectionTitle>
      {showLocus ? (
        <g>
          <DataRow y={200} label="Locus eqn" value={bis.equation} tone="indigo" hot />
          <DataRow y={220} label="Midpoint M" value={fmtPt(bis.mid)} tone="slate" />
          <DataRow y={240} label="Constraint" value={lockLabel} tone={lockMode === 0 ? 'slate' : 'indigo'} />
          <Hairline y={254} />
          <VerdictNote
            y={274}
            tone={isEq ? 'teal' : 'indigo'}
            line1={
              lockMode !== 0
                ? (axisHit ? `Axis hit: ${fmtPt(axisHit)}` : 'Parallel to axis (no hit)')
                : `PA² = PB² ⇔ ${bis.equation}`
            }
            line2={isEq ? `P${fmtPt(P)} lies on the bisector` : `Move P onto ${bis.equation}`}
          />
        </g>
      ) : (
        <VerdictNote y={206} tone="slate" line1="Equating PA² = PB²..." line2="Reveals perpendicular bisector" />
      )}

      <Caption x={320} y={346} tone={isEq ? 'teal' : 'slate'}>
        {lockMode === 2
          ? 'y-axis lock (x = 0) pins P onto the vertical axis'
          : lockMode === 1
            ? 'x-axis lock (y = 0) pins P onto the horizontal axis'
            : 'Every point on the perpendicular bisector satisfies PA = PB'}
      </Caption>
    </Stage>
  );
}

export function Sim10MissingCoord({ preset = 'q8', values = {} }) {
  const base = getPresetBase('CG-10', preset);
  const P = { x: values.px ?? base.px ?? 2, y: values.py ?? base.py ?? -3 };
  const fixedVal = values.fixedVal ?? base.fixedVal ?? 10;
  const r = values.r ?? base.r ?? 10;
  const testY = values.testY ?? base.testY ?? 3;
  const progress = values.progress ?? 100;
  const showEqn = progress >= 45;
  const showRoots = progress >= 90;

  const solved = solveMissingCoord(P, fixedVal, r, 'y');
  const dx = fixedVal - P.x;
  const testQ = { x: fixedVal, y: testY };
  const testDistSq = distSq(P, testQ);
  const testMatches = Math.abs(testDistSq - r * r) < EPS;

  const boundsByPreset = {
    q8: { xMin: -9, xMax: 13, yMin: -14, yMax: 8, step: 4 },
    twoSol: { xMin: -6, xMax: 6, yMin: -6, yMax: 6, step: 2 },
    noSol: { xMin: -6, xMax: 6, yMin: -6, yMax: 6, step: 2 },
    explore: { xMin: -8, xMax: 8, yMin: -8, yMax: 8, step: 2 },
  };
  const gridFrame = boundsByPreset[preset] || boundsByPreset.explore;

  const circleColor = solved.count === 2 ? '#0f766e' : solved.count === 1 ? '#4338ca' : '#e11d48';
  const statusTone = solved.count === 2 ? 'teal' : solved.count === 1 ? 'indigo' : 'rose';
  const statusLabel = solved.count === 2
    ? '2 Solutions (2 Cuts)'
    : solved.count === 1
      ? '1 Solution (Tangent)'
      : '0 Real Solutions (Misses)';

  const yTerm = P.y === 0
    ? 'y²'
    : P.y > 0
      ? `(y − ${formatNum(P.y, 1)})²`
      : `(y + ${formatNum(-P.y, 1)})²`;

  const rootText = solved.count === 0
    ? 'None (RHS < 0)'
    : solved.count === 1
      ? `y = ${formatNum(solved.values[0], 2)}`
      : Number.isInteger(Math.round(solved.rhs)) && Math.abs(Math.sqrt(solved.rhs) - Math.round(Math.sqrt(solved.rhs))) < EPS
        ? `y = ${formatNum(solved.values[0], 1)}, ${formatNum(solved.values[1], 1)}`
        : P.y === 0
          ? `y = ±${simplifyRadical(solved.rhs)}`
          : `y = ${formatNum(P.y, 1)} ± ${simplifyRadical(solved.rhs)}`;

  const stageTitle = solved.count === 0
    ? `P${fmtPt(P)}, x = ${fixedVal}, r = ${r}: ${yTerm} = ${formatNum(solved.rhs, 1)} < 0  ⇒  No real solution`
    : `P${fmtPt(P)}, x = ${fixedVal}, r = ${r}: ${yTerm} = ${formatNum(solved.rhs, 1)}  ⇒  ${rootText}`;

  const segments = [
    { from: { x: fixedVal, y: gridFrame.yMin }, to: { x: fixedVal, y: gridFrame.yMax }, stroke: '#4338ca', strokeWidth: 2, dashed: true },
    { from: P, to: { x: fixedVal, y: P.y }, stroke: '#94a3b8', strokeWidth: 1.5, dashed: true },
    { from: P, to: testQ, stroke: testMatches ? '#0f766e' : '#b45309', strokeWidth: 2.1 },
  ];

  const circles = [
    { cx: P.x, cy: P.y, r, fill: circleColor, fillOpacity: 0.08, stroke: circleColor, strokeWidth: 2.2 },
  ];

  return (
    <Stage title={stageTitle}>
      <CoordGrid
        xMin={gridFrame.xMin}
        xMax={gridFrame.xMax}
        yMin={gridFrame.yMin}
        yMax={gridFrame.yMax}
        left={44}
        right={392}
        top={42}
        bottom={312}
        xStep={gridFrame.step}
        yStep={gridFrame.step}
        circles={circles}
        segments={segments}
      >
        {({ X, Y, frame }) => {
          const solPts = showRoots
            ? solved.values.map((val, idx) => ({
                label: solved.count === 1 ? `Q${fmtPt({ x: fixedVal, y: val })}` : `Q${idx + 1}${fmtPt({ x: fixedVal, y: val })}`,
                x: fixedVal,
                y: val,
                dy: idx === 0 ? -10 : 14,
              }))
            : [];
          const pOff = smartOffset(P, testQ, frame, X, Y, 14);
          const qOff = smartOffset(testQ, P, frame, X, Y, 14);

          return (
            <g>
              <text
                x={Math.min(frame.right - 44, Math.max(frame.left + 24, X(fixedVal) + 6))}
                y={frame.top + 14}
                className="fill-indigo-700 text-[10px] font-extrabold"
                style={LABEL_HALO}
              >
                {`x = ${formatNum(fixedVal, 1)}`}
              </text>

              {solPts.map((sp, idx) => {
                const placeLeft = X(sp.x) + 62 > frame.right;
                return (
                  <g key={`sol-${idx}`}>
                    <circle cx={X(sp.x)} cy={Y(sp.y)} r="6.5" fill="none" stroke={circleColor} strokeWidth="2" />
                    <circle cx={X(sp.x)} cy={Y(sp.y)} r="3.4" fill={circleColor} />
                    <text
                      x={X(sp.x) + (placeLeft ? -8 : 8)}
                      y={Y(sp.y) + sp.dy}
                      textAnchor={placeLeft ? 'end' : 'start'}
                      className="fill-slate-900 text-[9.5px] font-extrabold"
                      style={LABEL_HALO}
                    >
                      {sp.label}
                    </text>
                  </g>
                );
              })}

              <circle cx={X(P.x)} cy={Y(P.y)} r="4.4" fill="#4338ca" stroke="#ffffff" strokeWidth="1.5" />
              <text x={X(P.x) + pOff.dx} y={Y(P.y) + pOff.dy} textAnchor={pOff.anchor} className="fill-slate-900 text-[9.5px] font-extrabold" style={LABEL_HALO}>
                {`P${fmtPt(P)}`}
              </text>

              <circle cx={X(testQ.x)} cy={Y(testQ.y)} r="4.3" fill={testMatches ? '#0f766e' : '#b45309'} stroke="#ffffff" strokeWidth="1.5" />
              {!solPts.some((sp) => Math.abs(sp.y - testQ.y) < 0.25) && (
                <text x={X(testQ.x) + qOff.dx} y={Y(testQ.y) + qOff.dy} textAnchor={qOff.anchor} className="fill-slate-800 text-[9.5px] font-bold" style={LABEL_HALO}>
                  {`Q${fmtPt(testQ)}`}
                </text>
              )}
            </g>
          );
        }}
      </CoordGrid>

      <Chip
        x={516}
        y={56}
        w={204}
        h={24}
        label={showRoots ? statusLabel : `Step 1: Circle r = ${r}`}
        tone={showRoots ? statusTone : 'slate'}
      />

      <SectionTitle y={86}>Constraint & Live Test</SectionTitle>
      <DataRow y={106} label={`Fixed P${fmtPt(P)}`} value={`Line x = ${formatNum(fixedVal, 1)}`} tone="indigo" />
      <DataRow y={126} label={`Test Q${fmtPt(testQ)}`} value={`PQ = ${simplifyRadical(testDistSq)} (r=${r})`} tone={testMatches ? 'teal' : 'amber'} hot={testMatches} />

      <Hairline y={142} />

      <SectionTitle y={160}>Squared Distance Equation</SectionTitle>
      {showEqn ? (
        <g>
          <DataRow
            y={180}
            label={`${yTerm}`}
            value={`${r}² − (${formatNum(dx, 1)})²`}
            tone="slate"
          />
          <DataRow
            y={200}
            label="RHS = r² − Δx²"
            value={`${r * r} − ${dx * dx} = ${formatNum(solved.rhs, 1)}`}
            tone={statusTone}
            hot
          />
        </g>
      ) : (
        <VerdictNote y={182} tone="slate" line1="Set PQ² = r²" line2="Isolate (y − y₁)² = r² − Δx²" />
      )}

      <Hairline y={216} />

      <SectionTitle y={234}>Roots & Geometric Outcome</SectionTitle>
      {showRoots ? (
        <g>
          <DataRow y={254} label="Root count" value={String(solved.count)} tone={statusTone} />
          <VerdictNote
            y={278}
            tone={statusTone}
            line1={rootText}
            line2={
              solved.count === 2
                ? 'Both ± branches satisfy PQ = r'
                : solved.count === 1
                  ? `Circle touches x = ${fixedVal} at 1 point`
                  : `r = ${r} < |Δx| = ${Math.abs(dx)} (gap too wide)`
            }
          />
        </g>
      ) : (
        <VerdictNote y={258} tone="slate" line1="Check sign of RHS" line2=">0: 2 roots | =0: 1 | <0: 0" />
      )}

      <Caption x={320} y={346} tone={solved.count === 0 ? 'amber' : 'teal'}>
        {solved.count === 0
          ? `Circle of radius ${r} cannot reach vertical line x = ${fixedVal}`
          : 'Equal-scale axes keep the distance circle geometrically true'}
      </Caption>
    </Stage>
  );
}
