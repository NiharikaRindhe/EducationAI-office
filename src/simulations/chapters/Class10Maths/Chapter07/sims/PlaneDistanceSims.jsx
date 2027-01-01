import {
  formatNum,
  quadrantOf,
  simplifyRadical,
  span,
} from '../cgMath';
import { Caption, CoordGrid, Stage } from './cgKit';

const SECTION_TONES = {
  slate: '#475569',
  teal: '#0f766e',
  amber: '#b45309',
  indigo: '#4338ca',
  rose: '#be123c',
};

function SideSection({ x = 412, y, title, tone = 'slate', opacity = 1, children }) {
  const titleColor = SECTION_TONES[tone] || SECTION_TONES.slate;
  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      <text x="0" y="12" fill={titleColor} className="text-[10px] font-extrabold uppercase tracking-wider">
        {title}
      </text>
      {children}
    </g>
  );
}

function Hairline({ x = 412, y, w = 212 }) {
  return <line x1={x} y1={y} x2={x + w} y2={y} stroke="#e2e8f0" strokeWidth="1" />;
}

function GridLabel({ x, y, text, color = '#0f172a', anchor = 'middle' }) {
  return (
    <text
      x={x}
      y={y + 3}
      textAnchor={anchor}
      fill={color}
      className="text-[10px] font-extrabold"
      style={{ paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 3, strokeLinejoin: 'round' }}
    >
      {text}
    </text>
  );
}

function RightAngleCorner({ vx, vy, ux, uy, vx2, vy2, size = 8, stroke = '#475569' }) {
  const p1x = vx + ux * size;
  const p1y = vy + uy * size;
  const p2x = p1x + vx2 * size;
  const p2y = p1y + vy2 * size;
  const p3x = vx + vx2 * size;
  const p3y = vy + vy2 * size;
  return (
    <polyline
      points={`${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}`}
      fill="none"
      stroke={stroke}
      strokeWidth="1.4"
    />
  );
}

function signedWrap(val) {
  const str = formatNum(val, 0);
  return val < 0 ? `(${str})` : str;
}

function formatSignedDelta(delta) {
  if (delta > 0) return `+${formatNum(delta, 0)}`;
  return formatNum(delta, 0);
}

/* ============================================================================
 * CG-01: Coordinate Plane Explorer
 * ========================================================================== */
export function Sim01Plane({ preset = 'q2', values = {} }) {
  const defaultX = preset === 'q4' ? 2 : preset === 'axisY' ? 0 : preset === 'origin' ? 0 : -3;
  const defaultY = preset === 'q4' ? -5 : preset === 'axisY' ? -3 : preset === 'origin' ? 0 : 4;
  const x = values.x ?? defaultX;
  const y = values.y ?? defaultY;
  const progress = values.progress ?? 100;

  const projFade = span(progress, 20, 55);
  const badgeFade = span(progress, 65, 100);
  const ptName = preset === 'q4' ? 'Q' : preset === 'axisY' ? 'R' : preset === 'origin' ? 'O' : 'P';
  const loc = quadrantOf(x, y);
  const isOrigin = x === 0 && y === 0;
  const onAxis = (x === 0 || y === 0) && !isOrigin;
  const chipTone = isOrigin ? 'amber' : onAxis ? 'rose' : 'teal';

  const ptLabelDx = x >= 0 ? 10 : -10;
  const ptLabelDy = y >= 0 ? -14 : 16;
  const ptAnchor = x >= 0 ? 'start' : 'end';

  const segments = [];
  if (projFade > 0.05) {
    if (x !== 0 && y !== 0) {
      segments.push({ from: { x, y }, to: { x, y: 0 }, stroke: '#0f766e', strokeWidth: 2, dashed: true });
      segments.push({ from: { x, y }, to: { x: 0, y }, stroke: '#b45309', strokeWidth: 2, dashed: true });
    } else if (x === 0 && y !== 0) {
      segments.push({ from: { x: 0, y: 0 }, to: { x: 0, y }, stroke: '#0f766e', strokeWidth: 3.2 });
    } else if (y === 0 && x !== 0) {
      segments.push({ from: { x: 0, y: 0 }, to: { x, y: 0 }, stroke: '#b45309', strokeWidth: 3.2 });
    }
  }

  const points = [
    { x, y, color: '#4338ca', r: 5.2 },
  ];
  if (projFade > 0.05 && x !== 0 && y !== 0) {
    points.push({ x, y: 0, color: '#0f766e', r: 3.4 });
    points.push({ x: 0, y, color: '#b45309', r: 3.4 });
  }

  const absX = Math.abs(x);
  const absY = Math.abs(y);

  return (
    <Stage title={`${ptName}(${formatNum(x, 0)}, ${formatNum(y, 0)}) → ${loc}  |  dist to y-axis = ${absX}, x-axis = ${absY}`}>
      <CoordGrid
        xMin={-6.5}
        xMax={6.5}
        yMin={-6.5}
        yMax={6.5}
        left={38}
        right={398}
        top={42}
        bottom={312}
        xStep={1}
        yStep={1}
        showQuadrants
        segments={segments}
        points={points}
      >
        {({ X, Y, axisX, axisY }) => (
          <g>
            {projFade > 0.05 && x !== 0 && y !== 0 && (
              <g opacity={projFade}>
                <RightAngleCorner
                  vx={X(x)}
                  vy={axisY}
                  ux={x > 0 ? -1 : 1}
                  uy={0}
                  vx2={0}
                  vy2={y > 0 ? -1 : 1}
                  size={7}
                  stroke="#0f766e"
                />
                <RightAngleCorner
                  vx={axisX}
                  vy={Y(y)}
                  ux={x > 0 ? 1 : -1}
                  uy={0}
                  vx2={0}
                  vy2={y > 0 ? 1 : -1}
                  size={7}
                  stroke="#b45309"
                />
                <GridLabel
                  x={X(x) + (x > 0 ? 8 : -8)}
                  y={Y(y / 2)}
                  text={`|y|=${absY}`}
                  color="#0f766e"
                  anchor={x > 0 ? 'start' : 'end'}
                />
                <GridLabel
                  x={X(x / 2)}
                  y={Y(y) + (y > 0 ? 13 : -13)}
                  text={`|x|=${absX}`}
                  color="#b45309"
                  anchor="middle"
                />
              </g>
            )}
            {projFade > 0.05 && x === 0 && y !== 0 && (
              <g opacity={projFade}>
                <GridLabel
                  x={axisX + 10}
                  y={Y(y / 2)}
                  text={`|y|=${absY}`}
                  color="#0f766e"
                  anchor="start"
                />
              </g>
            )}
            {projFade > 0.05 && y === 0 && x !== 0 && (
              <g opacity={projFade}>
                <GridLabel
                  x={X(x / 2)}
                  y={axisY - 12}
                  text={`|x|=${absX}`}
                  color="#b45309"
                  anchor="middle"
                />
              </g>
            )}
            <GridLabel
              x={X(x) + ptLabelDx}
              y={Y(y) + ptLabelDy}
              text={`${ptName}(${formatNum(x, 0)}, ${formatNum(y, 0)})`}
              color="#312e81"
              anchor={ptAnchor}
            />
          </g>
        )}
      </CoordGrid>

      <SideSection y={46} title="Location Classification" tone={chipTone} opacity={0.35 + 0.65 * badgeFade}>
        <text x="0" y="32" className="fill-slate-900 text-[12px] font-extrabold">
          {`${ptName}(${formatNum(x, 0)}, ${formatNum(y, 0)})`}
        </text>
        <text
          x="0"
          y="50"
          fill={isOrigin ? '#b45309' : onAxis ? '#be123c' : '#0f766e'}
          className="text-[11.5px] font-extrabold"
        >
          {loc}
        </text>
        <text x="0" y="67" className="fill-slate-600 text-[9.5px] font-semibold">
          {isOrigin
            ? 'Zero distance to both axes'
            : onAxis
              ? 'On axis → belongs to NO quadrant'
              : 'Both x ≠ 0 and y ≠ 0'}
        </text>
      </SideSection>

      <Hairline y={128} />

      <SideSection y={142} title="Signed Coordinates" tone="indigo">
        <text x="0" y="32" className="fill-slate-800 text-[11px] font-bold">
          {`Abscissa (x) = ${formatNum(x, 0)}`}
        </text>
        <text x="0" y="48" className="fill-slate-500 text-[9.5px] font-semibold">
          Signed position left/right of y-axis
        </text>
        <text x="0" y="66" className="fill-slate-800 text-[11px] font-bold">
          {`Ordinate (y) = ${formatNum(y, 0)}`}
        </text>
      </SideSection>

      <Hairline y={222} />

      <SideSection y={236} title="Axis Distances (≥ 0)" tone="slate" opacity={0.35 + 0.65 * projFade}>
        <text x="0" y="32" className="fill-amber-800 text-[11px] font-bold">
          {`Dist. to y-axis = |x| = ${absX}`}
        </text>
        <text x="0" y="50" className="fill-teal-800 text-[11px] font-bold">
          {`Dist. to x-axis = |y| = ${absY}`}
        </text>
        <text x="0" y="68" className="fill-slate-500 text-[9.5px] font-semibold">
          {x === y
            ? 'x = y here, so swapped pair matches'
            : `Swapped (${formatNum(y, 0)}, ${formatNum(x, 0)}) is a different point`}
        </text>
      </SideSection>

      <Caption x={320} y={344} tone={onAxis || isOrigin ? 'amber' : 'teal'}>
        {onAxis
          ? `Points on an axis lie in NO quadrant (${loc})`
          : isOrigin
            ? 'Origin O(0, 0) is the intersection of both axes'
            : `${loc}: x is ${x > 0 ? 'positive' : 'negative'}, y is ${y > 0 ? 'positive' : 'negative'}`}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * CG-02: Coordinate Picture Builder
 * ========================================================================== */
const CAT_STEPS = [
  { name: 'A', x: 4, y: 8, group: 'Outline', dx: 2, dy: 12 },
  { name: 'B', x: 3, y: 9, group: 'Outline', dx: -8, dy: -6 },
  { name: 'C', x: 3, y: 8, group: 'Outline', dx: -9, dy: 2 },
  { name: 'D', x: 1, y: 6, group: 'Outline', dx: -9, dy: -4 },
  { name: 'E', x: 1, y: 5, group: 'Outline', dx: -9, dy: 10 },
  { name: 'F', x: 3, y: 3, group: 'Outline', dx: -8, dy: 12 },
  { name: 'G', x: 6, y: 3, group: 'Outline', dx: 8, dy: 12 },
  { name: 'H', x: 8, y: 5, group: 'Outline', dx: 9, dy: 10 },
  { name: 'I', x: 8, y: 6, group: 'Outline', dx: 9, dy: -4 },
  { name: 'J', x: 6, y: 8, group: 'Outline', dx: 9, dy: 2 },
  { name: 'K', x: 6, y: 9, group: 'Outline', dx: 8, dy: -6 },
  { name: 'L', x: 5, y: 8, group: 'Outline', dx: -2, dy: 12 },
  { name: 'P', x: 3.5, y: 7, group: 'Left eye ΔPQR', dx: -4, dy: -7 },
  { name: 'Q', x: 3, y: 6, group: 'Left eye ΔPQR', dx: -8, dy: 9 },
  { name: 'R', x: 4, y: 6, group: 'Left eye ΔPQR', dx: 6, dy: 9 },
  { name: 'X', x: 5.5, y: 7, group: 'Right eye ΔXYZ', dx: 4, dy: -7 },
  { name: 'Y', x: 5, y: 6, group: 'Right eye ΔXYZ', dx: -6, dy: 9 },
  { name: 'Z', x: 6, y: 6, group: 'Right eye ΔXYZ', dx: 8, dy: 9 },
  { name: 'S', x: 4, y: 5, group: 'Nose ΔSTU', dx: -7, dy: -6 },
  { name: 'T', x: 4.5, y: 4, group: 'Nose ΔSTU', dx: 0, dy: 12 },
  { name: 'U', x: 5, y: 5, group: 'Nose ΔSTU', dx: 7, dy: -6 },
  { name: 'W₁', x: 0, y: 5, group: 'Whisker S–(0,5)', dx: 6, dy: 10 },
  { name: 'W₂', x: 0, y: 6, group: 'Whisker S–(0,6)', dx: 6, dy: -6 },
  { name: 'W₃', x: 9, y: 5, group: 'Whisker U–(9,5)', dx: -6, dy: 10 },
  { name: 'W₄', x: 9, y: 6, group: 'Whisker U–(9,6)', dx: -6, dy: -6 },
];

const RECT_PTS = [
  { name: 'A', x: 0, y: 0, dx: -10, dy: -8 },
  { name: 'B', x: 4, y: 0, dx: 10, dy: -8 },
  { name: 'C', x: 4, y: 3, dx: 8, dy: -8 },
  { name: 'D', x: 0, y: 3, dx: -8, dy: -8 },
];

function isHalfUnit(val) {
  return Math.abs(Math.abs(val % 1) - 0.5) < 1e-6;
}

function arrayRange(arr, start, end) {
  const out = [];
  const hi = Math.min(arr.length, end);
  for (let i = Math.max(0, start); i < hi; i += 1) {
    out.push(arr[i]);
  }
  return out;
}
function buildChainSegments(pts, count, startIdx, endIdx, closeLoop, stroke, strokeWidth = 2.2) {
  const segs = [];
  const limit = Math.min(count - 1, endIdx);
  for (let i = startIdx; i < limit; i += 1) {
    segs.push({ from: pts[i], to: pts[i + 1], stroke, strokeWidth });
  }
  if (closeLoop && count > endIdx) {
    segs.push({ from: pts[endIdx], to: pts[startIdx], stroke, strokeWidth });
  }
  return segs;
}

export function Sim02Picture({ preset = 'cat', values = {} }) {
  const isRect = preset === 'rect';
  const isExplore = preset === 'explore';
  const progress = values.progress ?? 100;
  const stepCount = Math.min(25, Math.max(1, Math.round(values.stepCount ?? (isExplore ? 12 : 25))));
  const halfX = values.halfX ?? 3.5;
  const halfY = values.halfY ?? 7;

  if (isRect) {
    const showEdges = progress >= 40;
    const showMeasure = progress >= 80;
    const segments = showEdges ? buildChainSegments(RECT_PTS, 4, 0, 3, true, '#0f766e', 2.6) : [];
    const polygons = showMeasure
      ? [{ points: RECT_PTS, fill: '#ccfbf1', fillOpacity: 0.35, stroke: '#0f766e', strokeWidth: 2.5 }]
      : [];
    const points = RECT_PTS.map((pt) => ({
      x: pt.x,
      y: pt.y,
      color: '#0f766e',
      r: 4.5,
      label: `(${pt.x},${pt.y})`,
      dx: pt.dx,
      dy: pt.dy,
    }));

    return (
      <Stage title="Plot (0,0) → (4,0) → (4,3) → (0,3) → (0,0)  ⇒  4 × 3 rectangle">
        <CoordGrid
          xMin={-1}
          xMax={5.5}
          yMin={-1}
          yMax={4.5}
          left={38}
          right={398}
          top={42}
          bottom={308}
          xStep={1}
          yStep={1}
          polygons={polygons}
          segments={segments}
          points={points}
        >
          {({ X, Y }) => (
            <g>
              {showMeasure && (
                <g>
                  <RightAngleCorner vx={X(0)} vy={Y(0)} ux={1} uy={0} vx2={0} vy2={-1} size={9} stroke="#0f766e" />
                  <RightAngleCorner vx={X(4)} vy={Y(0)} ux={-1} uy={0} vx2={0} vy2={-1} size={9} stroke="#0f766e" />
                  <GridLabel x={X(2)} y={Y(0) - 14} text="width = 4" color="#0f766e" />
                  <GridLabel x={X(4) + 8} y={Y(1.5)} text="height = 3" color="#b45309" anchor="start" />
                </g>
              )}
            </g>
          )}
        </CoordGrid>

        <SideSection y={48} title="Ordered Vertices" tone="teal">
          <text x="0" y="32" className="fill-slate-800 text-[11px] font-bold">1. (0, 0) → (4, 0)  [horiz +4]</text>
          <text x="0" y="50" className="fill-slate-800 text-[11px] font-bold">2. (4, 0) → (4, 3)  [vert +3]</text>
          <text x="0" y="68" className="fill-slate-800 text-[11px] font-bold">3. (4, 3) → (0, 3)  [horiz −4]</text>
          <text x="0" y="86" className="fill-slate-800 text-[11px] font-bold">4. (0, 3) → (0, 0)  [close path]</text>
        </SideSection>

        <Hairline y={152} />

        <SideSection y={170} title="Rectangle Properties" tone="indigo" opacity={showMeasure ? 1 : 0.4}>
          <text x="0" y="32" className="fill-slate-800 text-[11px] font-bold">Base = |4 − 0| = 4 units</text>
          <text x="0" y="50" className="fill-slate-800 text-[11px] font-bold">Height = |3 − 0| = 3 units</text>
          <text x="0" y="70" className="fill-indigo-800 text-[11px] font-extrabold">Perimeter = 14  |  Area = 12</text>
        </SideSection>

        <Caption x={320} y={344} tone="teal">
          Close the path back to (0, 0) — axes-aligned sides meet at 90°
        </Caption>
      </Stage>
    );
  }

  // Cat figure or explore mode
  const effectiveCount = isExplore
    ? stepCount
    : progress < 40
      ? 12
      : progress < 80
        ? 12
        : 25;
  const connectOutline = isExplore ? true : progress >= 40;
  const showFeatures = isExplore ? effectiveCount > 12 : progress >= 80;

  const segments = [];
  if (connectOutline) {
    segments.push(...buildChainSegments(CAT_STEPS, Math.min(effectiveCount, 12), 0, 11, true, '#0f766e', 2.4));
  }
  if (showFeatures) {
    segments.push(...buildChainSegments(CAT_STEPS, effectiveCount, 12, 14, true, '#4338ca', 2));
    segments.push(...buildChainSegments(CAT_STEPS, effectiveCount, 15, 17, true, '#4338ca', 2));
    segments.push(...buildChainSegments(CAT_STEPS, effectiveCount, 18, 20, true, '#b45309', 2));
    if (effectiveCount >= 22) segments.push({ from: CAT_STEPS[18], to: CAT_STEPS[21], stroke: '#64748b', strokeWidth: 1.8 });
    if (effectiveCount >= 23) segments.push({ from: CAT_STEPS[18], to: CAT_STEPS[22], stroke: '#64748b', strokeWidth: 1.8 });
    if (effectiveCount >= 24) segments.push({ from: CAT_STEPS[20], to: CAT_STEPS[23], stroke: '#64748b', strokeWidth: 1.8 });
    if (effectiveCount >= 25) segments.push({ from: CAT_STEPS[20], to: CAT_STEPS[24], stroke: '#64748b', strokeWidth: 1.8 });
  }

  const polygons = [];
  if (connectOutline && effectiveCount >= 12) {
    polygons.push({
      points: arrayRange(CAT_STEPS, 0, 12),
      fill: '#f0fdfa',
      fillOpacity: 0.45,
      stroke: 'none',
    });
  }
  if (showFeatures && effectiveCount >= 15) {
    polygons.push({ points: arrayRange(CAT_STEPS, 12, 15), fill: '#e0e7ff', fillOpacity: 0.55, stroke: 'none' });
  }
  if (showFeatures && effectiveCount >= 18) {
    polygons.push({ points: arrayRange(CAT_STEPS, 15, 18), fill: '#e0e7ff', fillOpacity: 0.55, stroke: 'none' });
  }
  if (showFeatures && effectiveCount >= 21) {
    polygons.push({ points: arrayRange(CAT_STEPS, 18, 21), fill: '#fef3c7', fillOpacity: 0.65, stroke: 'none' });
  }

  const visiblePts = arrayRange(CAT_STEPS, 0, effectiveCount);
  const points = visiblePts.map((pt, idx) => {
    const isHalf = isHalfUnit(pt.x) || isHalfUnit(pt.y);
    const isCurrent = isExplore && idx === effectiveCount - 1;
    return {
      x: pt.x,
      y: pt.y,
      color: isCurrent ? '#e11d48' : isHalf ? '#b45309' : idx < 12 ? '#0f766e' : '#4338ca',
      r: isCurrent ? 5.2 : isHalf ? 4.4 : 3.4,
      label: idx < 21 ? pt.name : undefined,
      dx: pt.dx,
      dy: pt.dy,
      anchor: pt.dx < 0 ? 'end' : pt.dx > 0 ? 'start' : 'middle',
    };
  });

  if (isExplore) {
    points.push({
      x: halfX,
      y: halfY,
      color: '#e11d48',
      r: 5,
    });
  }

  const activePt = CAT_STEPS[effectiveCount - 1];
  const halfXFrac = isHalfUnit(halfX);
  const halfYFrac = isHalfUnit(halfY);
  const anyInspectHalf = halfXFrac || halfYFrac;

  const halfGridTicksX = [];
  for (let gx = 0.5; gx <= 8.5; gx += 1) halfGridTicksX.push(gx);
  const halfGridTicksY = [];
  for (let gy = 2.5; gy <= 9.5; gy += 1) halfGridTicksY.push(gy);

  return (
    <Stage
      title={isExplore
        ? `Step ${effectiveCount}/25: ${activePt.name}(${formatNum(activePt.x, 1)}, ${formatNum(activePt.y, 1)})  |  Inspect (${formatNum(halfX, 1)}, ${formatNum(halfY, 1)})`
        : 'Outline A(4,8)..L(5,8)..A + separate Δ eyes, nose & whiskers'}
    >
      <CoordGrid
        xMin={-0.7}
        xMax={9.7}
        yMin={2.1}
        yMax={9.7}
        left={38}
        right={398}
        top={42}
        bottom={306}
        xStep={1}
        yStep={1}
        polygons={polygons}
        segments={segments}
        points={points}
      >
        {({ X, Y, frame, clipId }) => (
          <g>
            <g clipPath={`url(#${clipId})`}>
              {halfGridTicksX.map((hx) => (
                <line
                  key={`hx-${hx}`}
                  x1={X(hx)}
                  y1={frame.top}
                  x2={X(hx)}
                  y2={frame.bottom}
                  stroke="#f1f5f9"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
              ))}
              {halfGridTicksY.map((hy) => (
                <line
                  key={`hy-${hy}`}
                  x1={frame.left}
                  y1={Y(hy)}
                  x2={frame.right}
                  y2={Y(hy)}
                  stroke="#f1f5f9"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
              ))}
              {isExplore && (
                <g>
                  <line
                    x1={X(halfX)}
                    y1={frame.bottom}
                    x2={X(halfX)}
                    y2={Y(halfY)}
                    stroke="#e11d48"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <line
                    x1={frame.left}
                    y1={Y(halfY)}
                    x2={X(halfX)}
                    y2={Y(halfY)}
                    stroke="#e11d48"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                </g>
              )}
            </g>
            {isExplore && (
              <GridLabel
                x={X(halfX) + (halfX > 6 ? -8 : 8)}
                y={Y(halfY) + (halfY > 8.5 ? 14 : -12)}
                text={`(${formatNum(halfX, 1)}, ${formatNum(halfY, 1)})`}
                color="#be123c"
                anchor={halfX > 6 ? 'end' : 'start'}
              />
            )}
          </g>
        )}
      </CoordGrid>

      {isExplore ? (
        <>
          <SideSection y={48} title={`Vertex ${effectiveCount} of 25`} tone="teal">
            <text x="0" y="32" className="fill-slate-900 text-[12px] font-extrabold">
              {`${activePt.name}(${formatNum(activePt.x, 1)}, ${formatNum(activePt.y, 1)})`}
            </text>
            <text x="0" y="50" className="fill-teal-800 text-[10.5px] font-bold">
              {`Path: ${activePt.group}`}
            </text>
            <text x="0" y="67" className="fill-slate-600 text-[9.5px] font-semibold">
              {isHalfUnit(activePt.x) || isHalfUnit(activePt.y)
                ? 'Half-unit coordinate (.5 midway)'
                : 'Integer grid intersection'}
            </text>
          </SideSection>

          <Hairline y={130} />

          <SideSection y={144} title="Half-Unit Inspector" tone={anyInspectHalf ? 'amber' : 'slate'}>
            <text x="0" y="32" className="fill-rose-700 text-[12px] font-extrabold">
              {`Inspect: (${formatNum(halfX, 1)}, ${formatNum(halfY, 1)})`}
            </text>
            <text
              x="0"
              y="50"
              fill={anyInspectHalf ? '#b45309' : '#334155'}
              className="text-[10.5px] font-bold"
            >
              {anyInspectHalf ? 'Half-unit (.5) precision' : 'Integer coordinates'}
            </text>
            <text x="0" y="67" className="fill-slate-600 text-[9.5px] font-semibold">
              {`${halfXFrac ? 'x is .5' : 'x integer'}  |  ${halfYFrac ? 'y is .5' : 'y integer'}`}
            </text>
          </SideSection>

          <Hairline y={226} />

          <SideSection y={240} title="Separate Sub-Paths" tone="indigo">
            <text x="0" y="30" className="fill-slate-700 text-[10px] font-bold">
              1–12: Outline  |  13–21: 3 Δ features
            </text>
            <text x="0" y="48" className="fill-slate-700 text-[10px] font-bold">
              22–25: Whiskers from S &amp; U only
            </text>
          </SideSection>
        </>
      ) : (
        <>
          <SideSection y={48} title="Separate Path Groups" tone="teal">
            <text x="0" y="30" className="fill-teal-800 text-[10.5px] font-bold">
              Outline: A(4,8)..L(5,8) → A
            </text>
            <text x="0" y="48" className="fill-indigo-800 text-[10.5px] font-bold">
              Eyes: ΔPQR &amp; ΔXYZ (separate)
            </text>
            <text x="0" y="66" className="fill-amber-800 text-[10.5px] font-bold">
              Nose: ΔSTU + 4 whiskers
            </text>
          </SideSection>

          <Hairline y={128} />

          <SideSection y={142} title="Half-Unit Coordinates (.5)" tone="amber">
            <text x="0" y="30" className="fill-slate-800 text-[11px] font-bold">
              P(3.5, 7) — left eye peak
            </text>
            <text x="0" y="48" className="fill-slate-800 text-[11px] font-bold">
              X(5.5, 7) — right eye peak
            </text>
            <text x="0" y="66" className="fill-slate-800 text-[11px] font-bold">
              T(4.5, 4) — nose tip
            </text>
            <text x="0" y="83" className="fill-amber-800 text-[9.5px] font-semibold">
              Midway between grid lines (0.5)
            </text>
          </SideSection>

          <Hairline y={238} />

          <SideSection y={252} title="Whisker Connections" tone="slate">
            <text x="0" y="30" className="fill-slate-700 text-[10.5px] font-bold">
              Join S(4, 5) to (0, 5) and (0, 6)
            </text>
            <text x="0" y="48" className="fill-slate-700 text-[10.5px] font-bold">
              Join U(5, 5) to (9, 5) and (9, 6)
            </text>
          </SideSection>
        </>
      )}

      <Caption x={320} y={344} tone="slate">
        {isExplore
          ? 'Dashed sub-grid marks 0.5 units — never join separate features together'
          : 'Plot x horizontally, y vertically; close each feature separately'}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * CG-03: Horizontal and Vertical Distance Lab
 * ========================================================================== */
export function Sim03AxisDist({ preset = 'horiz', values = {} }) {
  const defaultAxis = preset === 'vert' || preset === 'crossY' ? 2 : 1;
  const defaultFixed = preset === 'horiz' || preset === 'vert' ? 0 : 2;
  const defaultP1 = preset === 'horiz' ? 4 : preset === 'vert' ? 3 : preset === 'crossX' ? -4 : preset === 'crossY' ? -5 : -4;
  const defaultP2 = preset === 'horiz' ? 6 : preset === 'vert' ? 8 : preset === 'crossX' ? 3 : preset === 'crossY' ? 1 : 3;

  const axis = values.axis ?? defaultAxis;
  const fixed = values.fixed ?? defaultFixed;
  const p1 = values.p1 ?? defaultP1;
  const p2 = values.p2 ?? defaultP2;
  const progress = values.progress ?? 100;

  const isHoriz = axis === 1;
  const pt1 = isHoriz ? { x: p1, y: fixed } : { x: fixed, y: p1 };
  const pt2 = isHoriz ? { x: p2, y: fixed } : { x: fixed, y: p2 };

  const delta = p2 - p1;
  const distVal = Math.abs(delta);
  const coincident = distVal === 0;

  const name1 = preset === 'horiz' ? 'A' : preset === 'vert' ? 'C' : 'P₁';
  const name2 = preset === 'horiz' ? 'B' : preset === 'vert' ? 'D' : 'P₂';
  const coordVar = isHoriz ? 'x' : 'y';

  const diffFade = span(progress, 25, 55);
  const distFade = span(progress, 65, 100);

  const lo = Math.min(p1, p2);
  const hi = Math.max(p1, p2);
  const rulerTicks = [];
  for (let t = lo; t <= hi; t += 1) rulerTicks.push(t);

  const segments = [];
  if (isHoriz) {
    segments.push({ from: { x: -7, y: fixed }, to: { x: 9, y: fixed }, stroke: '#cbd5e1', strokeWidth: 1.4, dashed: true });
  } else {
    segments.push({ from: { x: fixed, y: -7 }, to: { x: fixed, y: 9 }, stroke: '#cbd5e1', strokeWidth: 1.4, dashed: true });
  }
  if (!coincident) {
    segments.push({ from: pt1, to: pt2, stroke: '#0f766e', strokeWidth: 4 });
  }

  const points = coincident
    ? [{ x: pt1.x, y: pt1.y, color: '#b45309', r: 5.5 }]
    : [
        { x: pt1.x, y: pt1.y, color: '#0f766e', r: 5 },
        { x: pt2.x, y: pt2.y, color: '#4338ca', r: 5 },
      ];

  const dirSign = delta >= 0 ? 1 : -1;
  const arrowTone = delta < 0 ? '#e11d48' : '#4338ca';

  return (
    <Stage
      title={coincident
        ? `Coincident points (${pt1.x}, ${pt1.y})  ⇒  Δ = 0,  d = 0`
        : `${name1}(${pt1.x}, ${pt1.y}) to ${name2}(${pt2.x}, ${pt2.y}): Δ${coordVar} = ${formatSignedDelta(delta)},  d = |${formatNum(delta, 0)}| = ${distVal}`}
    >
      <CoordGrid
        xMin={isHoriz ? -7 : -5}
        xMax={isHoriz ? 9 : 6}
        yMin={isHoriz ? -4 : -7}
        yMax={isHoriz ? 6 : 9}
        left={38}
        right={398}
        top={42}
        bottom={310}
        xStep={isHoriz ? 1 : 1}
        yStep={isHoriz ? 1 : 2}
        segments={segments}
        points={points}
      >
        {({ X, Y }) => (
          <g>
            {/* Unit ruler ticks along the segment */}
            {diffFade > 0.05 && !coincident && (
              <g opacity={diffFade}>
                {rulerTicks.map((t) => (
                  isHoriz ? (
                    <line
                      key={`rt-${t}`}
                      x1={X(t)}
                      y1={Y(fixed) - 6}
                      x2={X(t)}
                      y2={Y(fixed) + 6}
                      stroke="#0f766e"
                      strokeWidth="1.8"
                    />
                  ) : (
                    <line
                      key={`rt-${t}`}
                      x1={X(fixed) - 6}
                      y1={Y(t)}
                      x2={X(fixed) + 6}
                      y2={Y(t)}
                      stroke="#0f766e"
                      strokeWidth="1.8"
                    />
                  )
                ))}
                {/* Directed displacement arrow */}
                {isHoriz ? (
                  <g>
                    <line
                      x1={X(p1)}
                      y1={Y(fixed) - 20}
                      x2={X(p2) - dirSign * 6}
                      y2={Y(fixed) - 20}
                      stroke={arrowTone}
                      strokeWidth="2.2"
                    />
                    <polygon
                      points={`${X(p2)},${Y(fixed) - 20} ${X(p2) - dirSign * 8},${Y(fixed) - 24} ${X(p2) - dirSign * 8},${Y(fixed) - 16}`}
                      fill={arrowTone}
                    />
                    <GridLabel
                      x={X((p1 + p2) / 2)}
                      y={Y(fixed) - 32}
                      text={`Δx = ${formatSignedDelta(delta)}`}
                      color={arrowTone}
                    />
                  </g>
                ) : (
                  <g>
                    <line
                      x1={X(fixed) + 20}
                      y1={Y(p1)}
                      x2={X(fixed) + 20}
                      y2={Y(p2) + dirSign * 6}
                      stroke={arrowTone}
                      strokeWidth="2.2"
                    />
                    <polygon
                      points={`${X(fixed) + 20},${Y(p2)} ${X(fixed) + 16},${Y(p2) + dirSign * 8} ${X(fixed) + 24},${Y(p2) + dirSign * 8}`}
                      fill={arrowTone}
                    />
                    <GridLabel
                      x={X(fixed) + 28}
                      y={Y((p1 + p2) / 2)}
                      text={`Δy = ${formatSignedDelta(delta)}`}
                      color={arrowTone}
                      anchor="start"
                    />
                  </g>
                )}
              </g>
            )}

            {/* Point labels */}
            {coincident ? (
              <GridLabel
                x={X(pt1.x) + (isHoriz ? 0 : -16)}
                y={Y(pt1.y) + (isHoriz ? 22 : 0)}
                text={`${name1} = ${name2}(${pt1.x},${pt1.y})`}
                color="#b45309"
                anchor={isHoriz ? 'middle' : 'end'}
              />
            ) : (
              <>
                <GridLabel
                  x={X(pt1.x) + (isHoriz ? (p1 <= p2 ? -6 : 6) : -16)}
                  y={Y(pt1.y) + (isHoriz ? 22 : (distVal <= 1 ? (p1 < p2 ? 8 : -8) : 0))}
                  text={`${name1}(${pt1.x},${pt1.y})`}
                  color="#0f766e"
                  anchor={isHoriz ? (p1 <= p2 ? 'end' : 'start') : 'end'}
                />
                <GridLabel
                  x={X(pt2.x) + (isHoriz ? (p2 >= p1 ? 6 : -6) : -16)}
                  y={Y(pt2.y) + (isHoriz ? 22 : (distVal <= 1 ? (p2 > p1 ? -8 : 8) : 0))}
                  text={`${name2}(${pt2.x},${pt2.y})`}
                  color="#4338ca"
                  anchor={isHoriz ? (p2 >= p1 ? 'start' : 'end') : 'end'}
                />
              </>
            )}

            {/* Distance bracket */}
            {distFade > 0.05 && !coincident && (
              <g opacity={distFade}>
                <GridLabel
                  x={isHoriz ? X((p1 + p2) / 2) : X(fixed) + 28}
                  y={isHoriz ? Y(fixed) + (distVal <= 1 ? 38 : 22) : Y((p1 + p2) / 2) + 18}
                  text={`d = ${distVal}`}
                  color="#0f766e"
                  anchor={isHoriz ? 'middle' : 'start'}
                />
              </g>
            )}
          </g>
        )}
      </CoordGrid>

      <SideSection y={48} title="Axis Alignment" tone="slate">
        <text x="0" y="32" className="fill-slate-900 text-[11px] font-extrabold">
          {isHoriz ? `Horizontal line: y = ${fixed}` : `Vertical line: x = ${fixed}`}
        </text>
        <text x="0" y="50" className="fill-teal-800 text-[10.5px] font-bold">
          {`${name1}(${pt1.x}, ${pt1.y})  →  ${name2}(${pt2.x}, ${pt2.y})`}
        </text>
        <text x="0" y="66" className="fill-slate-500 text-[9.5px] font-semibold">
          {isHoriz ? 'Shared y means only x changes' : 'Shared x means only y changes'}
        </text>
      </SideSection>

      <Hairline y={128} />

      <SideSection y={142} title="Signed Displacement Δ" tone={delta < 0 ? 'rose' : 'indigo'} opacity={0.35 + 0.65 * diffFade}>
        <text x="0" y="32" className="fill-slate-800 text-[11px] font-bold">
          {`Δ${coordVar} = ${coordVar}₂ − ${coordVar}₁`}
        </text>
        <text x="0" y="52" fill={arrowTone} className="text-[12px] font-extrabold">
          {`= ${formatNum(p2, 0)} − ${signedWrap(p1)} = ${formatSignedDelta(delta)}`}
        </text>
        <text x="0" y="70" className="fill-slate-600 text-[9.5px] font-semibold">
          {delta < 0
            ? 'Negative sign gives direction, not length'
            : delta === 0
              ? 'Zero displacement: endpoints match'
              : 'Positive direction along axis'}
        </text>
      </SideSection>

      <Hairline y={226} />

      <SideSection y={240} title="Nonnegative Distance |Δ|" tone={coincident ? 'amber' : 'teal'} opacity={0.35 + 0.65 * distFade}>
        <text x="0" y="32" className="fill-slate-900 text-[12px] font-extrabold">
          {`d = |${formatNum(delta, 0)}| = ${distVal} ${distVal === 1 ? 'unit' : 'units'}`}
        </text>
        <text
          x="0"
          y="50"
          fill={coincident ? '#b45309' : '#0f766e'}
          className="text-[10.5px] font-bold"
        >
          {coincident ? 'Coincident → d = 0' : `Counted ${distVal} unit intervals`}
        </text>
      </SideSection>

      <Caption x={320} y={344} tone={delta < 0 ? 'amber' : 'teal'}>
        {coincident
          ? 'Identical coordinates always have distance 0'
          : `Swapping ${name1} and ${name2} flips sign of Δ${coordVar}, keeps |Δ${coordVar}| = ${distVal}`}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * CG-04: Distance Formula Playground
 * ========================================================================== */
export function Sim04DistFormula({ preset = 'ex2341', values = {} }) {
  const defaults = preset === 'pq170'
    ? { x1: 6, y1: 4, x2: -5, y2: -3, scaleMode: 'unit' }
    : preset === 'towns'
      ? { x1: 0, y1: 0, x2: 36, y2: 15, scaleMode: 'km' }
      : preset === 'explore'
        ? { x1: -2, y1: -1, x2: 4, y2: 3, scaleMode: 'unit' }
        : { x1: 2, y1: 3, x2: 4, y2: 1, scaleMode: 'unit' };

  const x1 = values.x1 ?? defaults.x1;
  const y1 = values.y1 ?? defaults.y1;
  const x2 = values.x2 ?? defaults.x2;
  const y2 = values.y2 ?? defaults.y2;
  const isKm = preset === 'towns' || values.scaleMode === 'km';
  const unitSuffix = isKm ? ' km' : '';
  const unitWord = isKm ? 'km' : 'units';
  const progress = values.progress ?? 100;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const absDx = Math.abs(dx);
  const absDy = Math.abs(dy);
  const dxSq = dx * dx;
  const dySq = dy * dy;
  const dSq = dxSq + dySq;
  const approx = Math.sqrt(dSq);
  const exact = simplifyRadical(dSq);
  const isInt = Number.isInteger(Math.round(approx)) && Math.abs(approx - Math.round(approx)) < 1e-9;

  const P = { x: x1, y: y1 };
  const Q = { x: x2, y: y2 };
  const T = { x: x2, y: y1 };
  const hasTriangle = absDx > 0 && absDy > 0;
  const coincident = absDx === 0 && absDy === 0;

  const legsFade = span(progress, 0, 30);
  const squaresFade = span(progress, 30, 55);
  const rootFade = span(progress, 65, 100);

  const bounds = isKm
    ? { xMin: -4, xMax: 42, yMin: -4, yMax: 22, step: 5 }
    : preset === 'pq170'
      ? { xMin: -8, xMax: 8, yMin: -5, yMax: 6, step: 2 }
      : preset === 'ex2341'
        ? { xMin: -1, xMax: 7, yMin: -1, yMax: 6.5, step: 1 }
        : { xMin: -7.5, xMax: 7.5, yMin: -6.5, yMax: 7.5, step: 2 };

  const polygons = [];
  if (hasTriangle && legsFade > 0.05) {
    polygons.push({
      points: [P, T, Q],
      fill: '#eef2ff',
      fillOpacity: 0.6,
      stroke: 'none',
    });
  }

  const segments = [];
  if (hasTriangle) {
    segments.push({ from: P, to: T, stroke: '#0f766e', strokeWidth: 2.2, dashed: true });
    segments.push({ from: T, to: Q, stroke: '#b45309', strokeWidth: 2.2, dashed: true });
  }
  if (!coincident) {
    segments.push({ from: P, to: Q, stroke: '#4338ca', strokeWidth: 2.8 });
  }

  const points = coincident
    ? [{ x: P.x, y: P.y, color: '#4338ca', r: 5.5 }]
    : [
        { x: P.x, y: P.y, color: '#0f766e', r: 4.8 },
        { x: Q.x, y: Q.y, color: '#4338ca', r: 4.8 },
        ...(hasTriangle ? [{ x: T.x, y: T.y, color: '#b45309', r: 3.8 }] : []),
      ];

  // Visual proportional block sizes for the squared-leg diagram
  const maxLeg = Math.max(1, absDx, absDy);
  const blockW1 = absDx === 0 ? 10 : Math.max(14, Math.round((absDx / maxLeg) * 34));
  const blockW2 = absDy === 0 ? 10 : Math.max(14, Math.round((absDy / maxLeg) * 34));

  // Outward leg squares on grid when they fit comfortably inside bounds
  const dirX = dx >= 0 ? 1 : -1;
  const dirY = dy >= 0 ? 1 : -1;
  const hSqY0 = y1 - dirY * absDx;
  const vSqX0 = x2 + dirX * absDy;
  const canDrawGridSquares = hasTriangle
    && squaresFade > 0.05
    && absDx <= 4
    && absDy <= 4
    && Math.min(x1, x2) >= bounds.xMin
    && Math.max(x1, x2) <= bounds.xMax
    && Math.min(y1, hSqY0) >= bounds.yMin
    && Math.max(y1, hSqY0) <= bounds.yMax
    && Math.min(x2, vSqX0) >= bounds.xMin
    && Math.max(x2, vSqX0) <= bounds.xMax;

  return (
    <Stage
      title={coincident
        ? `Coincident points (${x1}, ${y1})  ⇒  PQ = 0`
        : `P(${x1}, ${y1}) to Q(${x2}, ${y2}): √(${dxSq} + ${dySq}) = √${dSq} = ${exact}${unitSuffix}`}
    >
      <CoordGrid
        xMin={bounds.xMin}
        xMax={bounds.xMax}
        yMin={bounds.yMin}
        yMax={bounds.yMax}
        left={38}
        right={398}
        top={42}
        bottom={310}
        xStep={bounds.step}
        yStep={bounds.step}
        polygons={polygons}
        segments={segments}
        points={points}
      >
        {({ X, Y, unitPx, clipId }) => (
          <g>
            {canDrawGridSquares && (
              <g clipPath={`url(#${clipId})`} opacity={0.35 * squaresFade}>
                <rect
                  x={X(Math.min(x1, x2))}
                  y={Y(Math.max(y1, hSqY0))}
                  width={absDx * unitPx}
                  height={absDx * unitPx}
                  fill="#5eead4"
                  stroke="#0f766e"
                  strokeWidth="1.2"
                />
                <rect
                  x={X(Math.min(x2, vSqX0))}
                  y={Y(Math.max(y1, y2))}
                  width={absDy * unitPx}
                  height={absDy * unitPx}
                  fill="#fcd34d"
                  stroke="#b45309"
                  strokeWidth="1.2"
                />
              </g>
            )}
            {hasTriangle && (
              <g>
                <RightAngleCorner
                  vx={X(T.x)}
                  vy={Y(T.y)}
                  ux={dx > 0 ? -1 : 1}
                  uy={0}
                  vx2={0}
                  vy2={dy > 0 ? -1 : 1}
                  size={8}
                  stroke="#b45309"
                />
                <GridLabel
                  x={X((x1 + x2) / 2)}
                  y={Y(y1) + (dy > 0 ? 15 : -13)}
                  text={`|Δx|=${absDx}`}
                  color="#0f766e"
                />
                <GridLabel
                  x={X(x2) + (dx > 0 ? 8 : -8)}
                  y={Y((y1 + y2) / 2)}
                  text={`|Δy|=${absDy}`}
                  color="#b45309"
                  anchor={dx > 0 ? 'start' : 'end'}
                />
                <GridLabel
                  x={X(T.x) + (dx > 0 ? 8 : -8)}
                  y={Y(T.y) + (dy > 0 ? 14 : -11)}
                  text={`T(${x2},${y1})`}
                  color="#92400e"
                  anchor={dx > 0 ? 'start' : 'end'}
                />
              </g>
            )}
            <GridLabel
              x={X(P.x) + (dx >= 0 ? -8 : 8)}
              y={Y(P.y) + (dy >= 0 ? 14 : -12)}
              text={`${isKm ? 'A' : 'P'}(${x1},${y1})`}
              color="#0f766e"
              anchor={dx >= 0 ? 'end' : 'start'}
            />
            {!coincident && (
              <GridLabel
                x={X(Q.x) + (dx >= 0 ? 8 : -8)}
                y={Y(Q.y) + (dy >= 0 ? -12 : 14)}
                text={`${isKm ? 'B' : 'Q'}(${x2},${y2})`}
                color="#312e81"
                anchor={dx >= 0 ? 'start' : 'end'}
              />
            )}
          </g>
        )}
      </CoordGrid>

      <SideSection y={48} title="Right-Triangle Legs" tone="slate">
        <text x="0" y="32" className="fill-teal-800 text-[10.5px] font-bold">
          {`Δx = ${x2} − ${signedWrap(x1)} = ${formatNum(dx, 0)}  (|Δx| = ${absDx})`}
        </text>
        <text x="0" y="50" className="fill-amber-800 text-[10.5px] font-bold">
          {`Δy = ${y2} − ${signedWrap(y1)} = ${formatNum(dy, 0)}  (|Δy| = ${absDy})`}
        </text>
        <text x="0" y="66" className="fill-slate-500 text-[9.5px] font-semibold">
          {hasTriangle ? `Right angle at T(${x2}, ${y1})` : 'Axis-aligned: one leg is 0'}
        </text>
      </SideSection>

      <Hairline y={126} />

      <SideSection y={138} title="Squared Legs: Δx² + Δy² = d²" tone="amber" opacity={0.35 + 0.65 * squaresFade}>
        <g transform="translate(2, 22)">
          <rect x="0" y={32 - blockW1} width={blockW1} height={blockW1} rx="3" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.5" />
          <text x={blockW1 / 2} y="46" textAnchor="middle" className="fill-teal-800 text-[9.5px] font-extrabold">
            {dxSq}
          </text>
          <text x={blockW1 + 12} y="22" textAnchor="middle" className="fill-slate-700 text-[12px] font-extrabold">+</text>
          <rect x={blockW1 + 24} y={32 - blockW2} width={blockW2} height={blockW2} rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
          <text x={blockW1 + 24 + blockW2 / 2} y="46" textAnchor="middle" className="fill-amber-800 text-[9.5px] font-extrabold">
            {dySq}
          </text>
          <text x={blockW1 + blockW2 + 38} y="22" textAnchor="middle" className="fill-slate-700 text-[12px] font-extrabold">=</text>
          <text x={blockW1 + blockW2 + 52} y="23" className="fill-indigo-900 text-[12px] font-extrabold">
            {`${dSq} (d²)`}
          </text>
        </g>
        <text x="0" y="84" className="fill-slate-600 text-[9.5px] font-semibold">
          {`(${formatNum(dx, 0)})² + (${formatNum(dy, 0)})² = ${dxSq} + ${dySq} = ${dSq}`}
        </text>
      </SideSection>

      <Hairline y={232} />

      <SideSection y={244} title="Exact Radical & Decimal" tone="indigo" opacity={0.35 + 0.65 * rootFade}>
        <text x="0" y="32" className="fill-indigo-950 text-[12.5px] font-extrabold">
          {`${isKm ? 'AB' : 'PQ'} = √${dSq} = ${exact}${unitSuffix}`}
        </text>
        <text x="0" y="50" className="fill-slate-700 text-[10.5px] font-bold">
          {isInt
            ? `Exact integer (${exact} ${unitWord})`
            : `Decimal ≈ ${formatNum(approx, 2)} ${unitWord}`}
        </text>
        <text x="0" y="66" className="fill-slate-500 text-[9.5px] font-semibold">
          Distance is always nonnegative (≥ 0)
        </text>
      </SideSection>

      <Caption x={320} y={344} tone="indigo">
        PQ = √((x₂ − x₁)² + (y₂ − y₁)²) — swapping P and Q gives the same d²
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * CG-05: Distance from Origin Explorer
 * ========================================================================== */
export function Sim05OriginDist({ preset = 'p34', values = {} }) {
  const defaultX = preset === 'p86' ? 8 : -3;
  const defaultY = preset === 'p86' ? -6 : 4;
  const defaultReflect = preset === 'p34' ? 0 : 1;

  const x = values.x ?? defaultX;
  const y = values.y ?? defaultY;
  const reflect = (values.reflect ?? defaultReflect) >= 1;
  const progress = values.progress ?? 100;

  const rSq = x * x + y * y;
  const r = Math.sqrt(rSq);
  const exactR = simplifyRadical(rSq);
  const isInt = Number.isInteger(Math.round(r)) && Math.abs(r - Math.round(r)) < 1e-9;
  const atOrigin = x === 0 && y === 0;
  const hasTriangle = x !== 0 && y !== 0;

  const legsFade = span(progress, 30, 55);
  const circleFade = span(progress, 65, 100);

  const bound = preset === 'p34' && r <= 5.5 ? 6.5 : 12;
  const step = bound === 6.5 ? 1 : 2;

  const rawMirrors = [
    { x: -x, y },
    { x, y: -y },
    { x: -x, y: -y },
  ];
  const mirrors = [];
  if (reflect && !atOrigin) {
    rawMirrors.forEach((m) => {
      const isMain = m.x === x && m.y === y;
      const dup = mirrors.some((prev) => prev.x === m.x && prev.y === m.y);
      if (!isMain && !dup) mirrors.push(m);
    });
  }

  const segments = [];
  if (!atOrigin) {
    segments.push({ from: { x: 0, y: 0 }, to: { x, y }, stroke: '#0f766e', strokeWidth: 2.8 });
  }
  if (hasTriangle && legsFade > 0.05) {
    segments.push({ from: { x: 0, y: 0 }, to: { x, y: 0 }, stroke: '#b45309', strokeWidth: 2, dashed: true });
    segments.push({ from: { x, y: 0 }, to: { x, y }, stroke: '#0f766e', strokeWidth: 2, dashed: true });
  }
  mirrors.forEach((m) => {
    segments.push({ from: { x: 0, y: 0 }, to: m, stroke: '#94a3b8', strokeWidth: 1.6, dashed: true });
  });

  const polygons = hasTriangle && legsFade > 0.05
    ? [{
        points: [{ x: 0, y: 0 }, { x, y: 0 }, { x, y }],
        fill: '#ccfbf1',
        fillOpacity: 0.35 * legsFade,
        stroke: 'none',
      }]
    : [];

  const points = [
    { x: 0, y: 0, color: '#334155', r: 4.2 },
    ...mirrors.map((m) => ({ x: m.x, y: m.y, color: '#b45309', r: 4.2 })),
    { x, y, color: '#0f766e', r: 5.2 },
  ];

  return (
    <Stage
      title={atOrigin
        ? 'P(0, 0) = Origin  ⇒  OP = 0'
        : `P(${x}, ${y}) from O(0, 0): OP = √(${x * x} + ${y * y}) = ${exactR}`}
    >
      <CoordGrid
        xMin={-bound}
        xMax={bound}
        yMin={-bound}
        yMax={bound}
        left={38}
        right={398}
        top={42}
        bottom={310}
        xStep={step}
        yStep={step}
        polygons={polygons}
        segments={segments}
        points={points}
      >
        {({ X, Y, unitPx, clipId }) => (
          <g>
            {r > 0 && circleFade > 0.05 && (
              <g clipPath={`url(#${clipId})`} opacity={circleFade}>
                <circle
                  cx={X(0)}
                  cy={Y(0)}
                  r={r * unitPx}
                  fill="none"
                  stroke="#4338ca"
                  strokeWidth="1.8"
                  strokeDasharray="5 4"
                />
              </g>
            )}

            {hasTriangle && legsFade > 0.05 && (
              <g opacity={legsFade}>
                <RightAngleCorner
                  vx={X(x)}
                  vy={Y(0)}
                  ux={x > 0 ? -1 : 1}
                  uy={0}
                  vx2={0}
                  vy2={y > 0 ? -1 : 1}
                  size={7}
                  stroke="#b45309"
                />
                <GridLabel
                  x={X(x / 2)}
                  y={Y(0) + (y > 0 ? 15 : -13)}
                  text={`|x|=${Math.abs(x)}`}
                  color="#b45309"
                />
                <GridLabel
                  x={X(x) + (x > 0 ? 8 : -8)}
                  y={Y(y / 2)}
                  text={`|y|=${Math.abs(y)}`}
                  color="#0f766e"
                  anchor={x > 0 ? 'start' : 'end'}
                />
              </g>
            )}

            {mirrors.map((m, idx) => {
              const anchor = m.x > bound * 0.55 ? 'end' : m.x < -bound * 0.55 ? 'start' : m.x >= 0 ? 'start' : 'end';
              const dx = anchor === 'start' ? 8 : -8;
              return (
                <GridLabel
                  key={`mp-${idx}`}
                  x={X(m.x) + dx}
                  y={Y(m.y) + (m.y >= 0 ? -12 : 14)}
                  text={`(${m.x},${m.y})`}
                  color="#92400e"
                  anchor={anchor}
                />
              );
            })}

            {(() => {
              const anchor = x > bound * 0.55 ? 'end' : x < -bound * 0.55 ? 'start' : x >= 0 ? 'start' : 'end';
              const dx = anchor === 'start' ? 8 : -8;
              return (
                <GridLabel
                  x={X(x) + dx}
                  y={Y(y) + (y >= 0 ? -12 : 14)}
                  text={`P(${x},${y})`}
                  color="#0f766e"
                  anchor={anchor}
                />
              );
            })()}
          </g>
        )}
      </CoordGrid>

      <SideSection y={48} title="Origin Distance Formula" tone="teal">
        <text x="0" y="32" className="fill-slate-800 text-[11px] font-bold">
          OP = √(x² + y²)
        </text>
        <text x="0" y="50" className="fill-slate-800 text-[10.5px] font-bold">
          {`= √(${signedWrap(x)}² + ${signedWrap(y)}²)`}
        </text>
        <text x="0" y="69" className="fill-teal-800 text-[11.5px] font-extrabold">
          {`= √(${x * x} + ${y * y}) = √${rSq}`}
        </text>
      </SideSection>

      <Hairline y={130} />

      <SideSection y={144} title="Radius from Origin" tone="indigo" opacity={0.35 + 0.65 * circleFade}>
        <text
          x="0"
          y="34"
          fill={atOrigin ? '#b45309' : '#312e81'}
          className="text-[12.5px] font-extrabold"
        >
          {atOrigin ? 'OP = 0 (at Origin)' : `OP = ${exactR}${!isInt ? ` ≈ ${formatNum(r, 2)}` : ''} units`}
        </text>
      </SideSection>

      <Hairline y={194} />

      <SideSection y={208} title="Equal-Distance Mirrors" tone="amber">
        <text x="0" y="32" className="fill-slate-800 text-[10.5px] font-bold">
          {`Reflections: ${reflect ? 'Shown on circle' : 'Hidden (toggle reflect)'}`}
        </text>
        <text x="0" y="50" className="fill-amber-800 text-[10px] font-bold">
          {atOrigin
            ? 'Origin reflects onto itself (0, 0)'
            : `(±${Math.abs(x)}, ±${Math.abs(y)}) all give √${rSq} = ${exactR}`}
        </text>
        <text x="0" y="68" className="fill-slate-600 text-[9.5px] font-semibold">
          {`Also swapped (${y}, ${x}) lies on r = ${exactR}`}
        </text>
        <text x="0" y="84" className="fill-slate-500 text-[9.5px] font-semibold">
          OP = √(x² + y²) ≠ axis distance |x| or |y|
        </text>
      </SideSection>

      <Caption x={320} y={344} tone="indigo">
        {reflect && !atOrigin
          ? `Equal-scale circle r = ${exactR} passes through P and all reflections`
          : 'OP = √(x² + y²) is the distance formula with one endpoint at O(0, 0)'}
      </Caption>
    </Stage>
  );
}
