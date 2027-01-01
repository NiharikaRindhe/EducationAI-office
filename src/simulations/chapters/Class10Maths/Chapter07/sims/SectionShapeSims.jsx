import { useState } from 'react';
import {
  axisIntersection,
  circleOtherEnd,
  classifyQuad,
  dist,
  distSq,
  equalPartitions,
  findDivisionRatio,
  formatFrac,
  formatNum,
  isCollinear,
  makeFrac,
  midpoint,
  parallelogramD,
  perpBisector,
  rhombusArea,
  sectionPoint,
  simplifyRadical,
} from '../cgMath';
import { Caption, Chip, CoordGrid, Stage } from './cgKit';

function SideSection({ x = 386, y = 46, title, tone = 'slate', children }) {
  const titleCls = tone === 'teal'
    ? 'fill-teal-800'
    : tone === 'amber'
      ? 'fill-amber-800'
      : tone === 'rose'
        ? 'fill-rose-700'
        : tone === 'indigo'
          ? 'fill-indigo-800'
          : 'fill-slate-700';

  return (
    <g transform={`translate(${x}, ${y})`}>
      {title && (
        <text x="0" y="12" className={`text-[10px] font-extrabold uppercase tracking-wider ${titleCls}`}>
          {title}
        </text>
      )}
      {children}
    </g>
  );
}

function Hairline({ x = 0, y, w = 236 }) {
  return <line x1={x} y1={y} x2={x + w} y2={y} stroke="#e2e8f0" strokeWidth="1" />;
}

function PanelRow({ x = 0, y, label, value, tone = 'slate', mono = false }) {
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
      <text x={x} y={y} className="fill-slate-500 text-[9.5px] font-semibold">{label}</text>
      <text x={x} y={y + 14} className={`text-[10.5px] font-bold ${mono ? 'font-mono' : ''} ${valCls}`}>
        {value}
      </text>
    </g>
  );
}

function ptText(p) {
  return `(${formatNum(p.x, 2)}, ${formatNum(p.y, 2)})`;
}

function fracPair(xf, yf) {
  return `(${formatFrac(xf)}, ${formatFrac(yf)})`;
}

function inwardOffset(pt, bounds, baseDx = 8, baseDy = -8) {
  const midX = (bounds.xMin + bounds.xMax) / 2;
  const midY = (bounds.yMin + bounds.yMax) / 2;
  const dx = pt.x > midX + (bounds.xMax - bounds.xMin) * 0.2 ? -Math.abs(baseDx) : Math.abs(baseDx);
  const dy = pt.y > midY + (bounds.yMax - bounds.yMin) * 0.2 ? Math.abs(baseDy) + 4 : -Math.abs(baseDy);
  return { dx, dy, anchor: dx < 0 ? 'end' : 'start' };
}

function perpLabelOffset(pt, A, B, side = 1, mag = 10) {
  const len = dist(A, B) || 1;
  const ux = (B.x - A.x) / len;
  const uy = (B.y - A.y) / len;
  const nx = -uy * side;
  const ny = ux * side;
  const dx = Math.round(nx * mag);
  const dy = Math.round(-ny * mag);
  return { dx, dy: dy === 0 ? -8 : dy, anchor: dx < -2 ? 'end' : dx > 2 ? 'start' : 'middle' };
}

function RightAngleCorner({ vx, vy, ux, uy, wx, wy, size = 8, stroke = '#475569' }) {
  const lu = Math.hypot(ux, uy);
  const lw = Math.hypot(wx, wy);
  if (lu < 6 || lw < 6) return null;
  const ax = (ux / lu) * size;
  const ay = (uy / lu) * size;
  const bx = (wx / lw) * size;
  const by = (wy / lw) * size;
  const d = `M ${vx + ax} ${vy + ay} L ${vx + ax + bx} ${vy + ay + by} L ${vx + bx} ${vy + by}`;
  return <path d={d} fill="none" stroke={stroke} strokeWidth="1.4" />;
}

function drawExtendedLine(X, Y, A, B, bounds) {
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) return null;
  const spanMax = Math.max(bounds.xMax - bounds.xMin, bounds.yMax - bounds.yMin) * 2;
  const len = Math.hypot(dx, dy);
  const ux = (dx / len) * spanMax;
  const uy = (dy / len) * spanMax;
  return {
    x1: X(A.x - ux),
    y1: Y(A.y - uy),
    x2: X(A.x + ux),
    y2: Y(A.y + uy),
  };
}

const GRID_FRAME = { left: 38, right: 368, top: 42, bottom: 312 };

/* ============================================================================
 * CG-11: Section Formula Playground
 * ============================================================================ */

export function Sim11Section({ preset = 'exQ1', values = {} }) {
  const progress = values.progress ?? 100;
  const showSimTri = preset === 'explore' || progress >= 50;
  const showCoords = preset === 'explore' || progress >= 95;

  const unitLabel = values.unitLabel || (preset === 'towns' ? 'km' : 'units');
  const A = {
    x: values.ax ?? (preset === 'prac31' ? 4 : preset === 'towns' ? 0 : preset === 'explore' ? -2 : -1),
    y: values.ay ?? (preset === 'prac31' ? -3 : preset === 'towns' ? 0 : preset === 'explore' ? -2 : 7),
  };
  const B = {
    x: values.bx ?? (preset === 'prac31' ? 8 : preset === 'towns' ? 36 : preset === 'explore' ? 6 : 4),
    y: values.by ?? (preset === 'prac31' ? 5 : preset === 'towns' ? 15 : preset === 'explore' ? 6 : -3),
  };
  const m = Math.max(1, values.m ?? (preset === 'prac31' ? 3 : preset === 'towns' ? 1 : 2));
  const n = Math.max(1, values.n ?? (preset === 'prac31' ? 1 : preset === 'towns' ? 2 : 3));

  const P = sectionPoint(A, B, m, n) || A;
  const den = m + n;
  const xFrac = makeFrac(m * B.x + n * A.x, den);
  const yFrac = makeFrac(m * B.y + n * A.y, den);
  const ap = dist(A, P);
  const pb = dist(P, B);

  const bounds = preset === 'towns'
    ? { xMin: -4, xMax: 42, yMin: -4, yMax: 20, xStep: 8, yStep: 5 }
    : preset === 'prac31'
      ? { xMin: -1, xMax: 10, yMin: -5, yMax: 7, xStep: 2, yStep: 2 }
      : preset === 'explore'
        ? { xMin: -4, xMax: 10, yMin: -4, yMax: 8, xStep: 2, yStep: 2 }
        : { xMin: -3, xMax: 6, yMin: -5, yMax: 9, xStep: 1, yStep: 2 };

  const Q1 = { x: P.x, y: A.y };
  const Q2 = { x: B.x, y: P.y };

  const segments = [
    { from: A, to: P, stroke: '#0f766e', strokeWidth: 3.2, label: `m=${m}`, labelDy: -8 },
    { from: P, to: B, stroke: '#b45309', strokeWidth: 3.2, label: `n=${n}`, labelDy: -8 },
  ];
  if (showSimTri) {
    segments.push(
      { from: A, to: Q1, stroke: '#0f766e', strokeWidth: 1.6, dashed: true },
      { from: Q1, to: P, stroke: '#0f766e', strokeWidth: 1.6, dashed: true },
      { from: P, to: Q2, stroke: '#b45309', strokeWidth: 1.6, dashed: true },
      { from: Q2, to: B, stroke: '#b45309', strokeWidth: 1.6, dashed: true },
    );
  }

  const offA = inwardOffset(A, bounds, 8, 8);
  const offB = inwardOffset(B, bounds, 8, 8);
  const offP = perpLabelOffset(P, A, B, 1, 11);

  const points = [
    { x: A.x, y: A.y, color: '#0f766e', label: `A${ptText(A)}`, ...offA },
    { x: B.x, y: B.y, color: '#b45309', label: `B${ptText(B)}`, ...offB },
    { x: P.x, y: P.y, color: '#4338ca', r: 5, label: showCoords ? `P${fracPair(xFrac, yFrac)}` : 'P', ...offP },
  ];

  const barW = 216;
  const wM = (m / den) * barW;
  const wN = (n / den) * barW;

  return (
    <Stage title={`Section Formula: AP : PB = ${m} : ${n} divides AB internally`}>
      <CoordGrid {...GRID_FRAME} {...bounds} segments={segments} points={points}>
        {({ X, Y }) => (
          <g>
            {showSimTri && (
              <>
                <RightAngleCorner
                  vx={X(Q1.x)}
                  vy={Y(Q1.y)}
                  ux={X(A.x) - X(Q1.x)}
                  uy={0}
                  wx={0}
                  wy={Y(P.y) - Y(Q1.y)}
                  stroke="#0f766e"
                />
                <RightAngleCorner
                  vx={X(Q2.x)}
                  vy={Y(Q2.y)}
                  ux={X(P.x) - X(Q2.x)}
                  uy={0}
                  wx={0}
                  wy={Y(B.y) - Y(Q2.y)}
                  stroke="#b45309"
                />
              </>
            )}
          </g>
        )}
      </CoordGrid>

      <SideSection title="Opposite-Weight Derivation" tone={showCoords ? 'teal' : 'slate'}>
        <text x="0" y="32" className="fill-slate-600 text-[10px] font-semibold">
          Ratio bar (AP : PB = {m} : {n}, total {den} parts)
        </text>
        <g transform="translate(0, 40)">
          <rect width={wM} height="15" rx="3" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.3" />
          <text x={wM / 2} y="10.5" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">
            m = {m}
          </text>
          <rect x={wM} width={wN} height="15" rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="1.3" />
          <text x={wM + wN / 2} y="10.5" textAnchor="middle" className="fill-amber-900 text-[9.5px] font-bold">
            n = {n}
          </text>
        </g>

        <text x="0" y="74" className="fill-indigo-800 text-[10px] font-bold">
          Notice cross-weights: m·B + n·A
        </text>

        <Hairline y={84} />

        <PanelRow
          y={100}
          label="x = (m·x₂ + n·x₁) / (m + n)"
          value={showCoords
            ? `(${m}·${formatNum(B.x)} + ${n}·${formatNum(A.x)}) / ${den} = ${formatFrac(xFrac)}`
            : 'Reveal AA-similar triangles first'}
          tone="teal"
          mono={showCoords}
        />

        <PanelRow
          y={138}
          label="y = (m·y₂ + n·y₁) / (m + n)"
          value={showCoords
            ? `(${m}·${formatNum(B.y)} + ${n}·${formatNum(A.y)}) / ${den} = ${formatFrac(yFrac)}`
            : 'Proportional y-steps match m : n'}
          tone="amber"
          mono={showCoords}
        />

        <PanelRow
          y={176}
          label="Internal division point P"
          value={showCoords ? `P = ${fracPair(xFrac, yFrac)}` : 'On segment AB (0 < t < 1)'}
          tone="indigo"
        />

        <PanelRow
          y={214}
          label="Distance ratio check"
          value={`AP = ${formatNum(ap)} ${unitLabel}, PB = ${formatNum(pb)} ${unitLabel}`}
          tone="slate"
        />
      </SideSection>

      <Chip
        x={506}
        y={298}
        w={220}
        h={24}
        label={`AP : PB = ${m} : ${n}  ·  t = ${formatFrac(makeFrac(m, den))}`}
        tone="teal"
      />

      <Caption x={320} y={346} tone={showCoords ? 'teal' : 'slate'}>
        {showCoords
          ? `Weighted average gives P${fracPair(xFrac, yFrac)} with AP : PB = ${m} : ${n}`
          : 'Similar right triangles ΔAQ₁P ~ ΔPQ₂B force horizontal and vertical steps into ratio m : n'}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * CG-12: Midpoint and Sports Ground Simulator
 * ============================================================================ */

export function Sim12Midpoint({ preset = 'sports', values = {} }) {
  const progress = values.progress ?? 100;
  const showAvg = preset === 'explore' || progress >= 50;
  const showVerify = preset === 'explore' || progress >= 95;
  const groundMode = (values.groundMode ?? (preset === 'sports' ? 1 : 0)) === 1;

  const A = {
    x: values.ax ?? (preset === 'sports' ? 2 : preset === 'prac' ? -6 : -4),
    y: values.ay ?? (preset === 'sports' ? 25 : preset === 'prac' ? -1 : -2),
  };
  const B = {
    x: values.bx ?? (preset === 'sports' ? 8 : preset === 'prac' ? 6 : 4),
    y: values.by ?? (preset === 'sports' ? 20 : preset === 'prac' ? 7 : 6),
  };
  const t = values.t ?? 0.5;
  const offPerp = values.offPerp ?? 0;

  const M = midpoint(A, B);
  const segLen = dist(A, B) || 1;
  const nx = -(B.y - A.y) / segLen;
  const ny = (B.x - A.x) / segLen;

  const F = {
    x: Number((A.x + t * (B.x - A.x) + offPerp * nx).toFixed(2)),
    y: Number((A.y + t * (B.y - A.y) + offPerp * ny).toFixed(2)),
  };

  const dAF = dist(A, F);
  const dFB = dist(F, B);
  const dAB = dist(A, B);
  const onSegment = Math.abs(offPerp) < 1e-6;
  const equalDist = Math.abs(dAF - dFB) < 0.02;
  const isMidpoint = onSegment && equalDist;
  const bisector = perpBisector(A, B);

  const bounds = groundMode
    ? { xMin: 0, xMax: 10, yMin: 18, yMax: 28, xStep: 2, yStep: 2 }
    : preset === 'prac'
      ? { xMin: -8, xMax: 8, yMin: -3, yMax: 9, xStep: 2, yStep: 2 }
      : { xMin: -6, xMax: 6, yMin: -4, yMax: 8, xStep: 2, yStep: 2 };

  const segments = [
    { from: A, to: B, stroke: '#475569', strokeWidth: 2.5 },
  ];
  if (showVerify) {
    segments.push(
      { from: A, to: F, stroke: isMidpoint ? '#0f766e' : '#0284c7', strokeWidth: 2.2, dashed: !onSegment },
      { from: F, to: B, stroke: isMidpoint ? '#0f766e' : '#d97706', strokeWidth: 2.2, dashed: !onSegment },
    );
  }

  const points = [
    { x: A.x, y: A.y, color: '#15803d', r: 4.8, label: `${groundMode ? 'Green' : 'A'}${ptText(A)}`, ...inwardOffset(A, bounds) },
    { x: B.x, y: B.y, color: '#dc2626', r: 4.8, label: `${groundMode ? 'Red' : 'B'}${ptText(B)}`, ...inwardOffset(B, bounds) },
  ];
  if (showAvg) {
    if (!isMidpoint) {
      points.push({ x: M.x, y: M.y, color: '#64748b', r: 3.8, label: `M${ptText(M)}`, dx: 8, dy: 12 });
    }
    points.push({
      x: F.x,
      y: F.y,
      color: isMidpoint ? '#0f766e' : '#2563eb',
      r: 5.2,
      label: `${isMidpoint ? 'M' : 'Blue'}${ptText(F)}`,
      ...perpLabelOffset(F, A, B, -1, 11),
    });
  }

  let statusTone = 'teal';
  let statusTitle = 'True Midpoint (AM = MB = ½AB)';
  let statusNote = 'Equidistant AND collinear on AB';
  if (!isMidpoint) {
    if (equalDist && !onSegment) {
      statusTone = 'rose';
      statusTitle = 'Equidistant, NOT Midpoint!';
      statusNote = 'On perp. bisector, off segment AB';
    } else if (onSegment && !equalDist) {
      statusTone = 'amber';
      statusTitle = 'On Segment, Not Halfway';
      statusNote = `Ratio t = ${formatNum(t, 1)} ≠ 0.5`;
    } else {
      statusTone = 'rose';
      statusTitle = 'Neither Equal Nor On AB';
      statusNote = 'Move offPerp → 0 and t → 0.5';
    }
  }

  const xMidFrac = makeFrac(A.x + B.x, 2);
  const yMidFrac = makeFrac(A.y + B.y, 2);
  const unit = groundMode ? ' m' : '';

  return (
    <Stage title={groundMode ? 'Sports Ground: Midpoint of Flags at (2, 25) and (8, 20)' : 'Midpoint Formula: Halfway on Segment AB'}>
      <CoordGrid {...GRID_FRAME} {...bounds} segments={segments} points={points}>
        {({ X, Y, clipId }) => (
          <g clipPath={`url(#${clipId})`}>
            {groundMode && (
              <g opacity="0.22">
                {[0, 2, 4, 6, 8].map((gx) => (
                  <rect
                    key={`lane-${gx}`}
                    x={X(gx)}
                    y={Y(bounds.yMax)}
                    width={X(gx + 1) - X(gx)}
                    height={Y(bounds.yMin) - Y(bounds.yMax)}
                    fill="#bbf7d0"
                  />
                ))}
              </g>
            )}
            {preset === 'explore' && bisector.valid && (() => {
              const p1 = Math.abs(bisector.b) > 1e-6
                ? { x: bounds.xMin, y: (bisector.c - bisector.a * bounds.xMin) / bisector.b }
                : { x: bisector.c / bisector.a, y: bounds.yMin };
              const p2 = Math.abs(bisector.b) > 1e-6
                ? { x: bounds.xMax, y: (bisector.c - bisector.a * bounds.xMax) / bisector.b }
                : { x: bisector.c / bisector.a, y: bounds.yMax };
              const ext = drawExtendedLine(X, Y, p1, p2, bounds);
              return ext ? (
                <line
                  {...ext}
                  stroke="#94a3b8"
                  strokeWidth="1.3"
                  strokeDasharray="4 4"
                />
              ) : null;
            })()}
          </g>
        )}
      </CoordGrid>

      <SideSection title="Midpoint & Distance Check" tone={showVerify ? statusTone : 'slate'}>
        <PanelRow
          y={34}
          label="Midpoint M = ((x₁+x₂)/2, (y₁+y₂)/2)"
          value={showAvg ? `(${formatFrac(xMidFrac)}, ${formatFrac(yMidFrac)}) = ${ptText(M)}` : 'Average endpoints A and B'}
          tone="teal"
        />

        <PanelRow
          y={74}
          label="Distance AF (from A / Green)"
          value={`${formatNum(dAF, 2)}${unit}`}
          tone="teal"
        />

        <PanelRow
          y={112}
          label="Distance FB (to B / Red)"
          value={`${formatNum(dFB, 2)}${unit}`}
          tone="amber"
        />

        <PanelRow
          y={150}
          label="Path sum AF + FB vs AB"
          value={`${formatNum(dAF + dFB, 2)}${unit} vs AB = ${formatNum(dAB, 2)}${unit} (${simplifyRadical(distSq(A, B))})`}
          tone={onSegment ? 'teal' : 'rose'}
        />

        <Hairline y={182} />

        <text x="0" y="202" className={`text-[11px] font-bold ${statusTone === 'teal' ? 'fill-teal-800' : statusTone === 'amber' ? 'fill-amber-800' : 'fill-rose-700'}`}>
          {statusTitle}
        </text>
        <text x="0" y="218" className="fill-slate-600 text-[10px] font-semibold">
          {statusNote}
        </text>
      </SideSection>

      <Chip
        x={506}
        y={298}
        w={220}
        h={24}
        label={isMidpoint ? `Verified: M${ptText(M)}` : `Blue${ptText(F)} ≠ Midpoint M${ptText(M)}`}
        tone={statusTone}
      />

      <Caption x={320} y={346} tone={isMidpoint ? 'teal' : 'amber'}>
        {isMidpoint
          ? `Halfway point M${ptText(M)} lies ON segment AB with AM = MB = ½AB`
          : equalDist && !onSegment
            ? 'Every point on the perpendicular bisector has AF = FB, but only M lies ON AB!'
            : 'Midpoint requires BOTH equal distances (AM = MB) AND collinearity on segment AB'}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * CG-13: Find the Division Ratio
 * ============================================================================ */

export function Sim13FindRatio({ preset = 'ex7', values = {} }) {
  const progress = values.progress ?? 100;
  const showSolveT = preset === 'explore' || progress >= 50;
  const showRatio = preset === 'explore' || progress >= 95;

  const A = {
    x: values.ax ?? (preset === 'ex7' ? -6 : preset === 'explore' ? -4 : -3),
    y: values.ay ?? (preset === 'explore' ? 8 : 10),
  };
  const B = {
    x: values.bx ?? (preset === 'ex7' ? 3 : preset === 'explore' ? 4 : 6),
    y: values.by ?? (preset === 'explore' ? -4 : -8),
  };
  const P = {
    x: values.px ?? (preset === 'ex7' ? -4 : preset === 'q4' ? -1 : preset === 'offLine' ? 0 : -2),
    y: values.py ?? (preset === 'explore' ? 5 : 6),
  };

  const ratioRes = findDivisionRatio(A, B, P);
  const txFrac = B.x !== A.x ? makeFrac(P.x - A.x, B.x - A.x) : null;
  const tyFrac = B.y !== A.y ? makeFrac(P.y - A.y, B.y - A.y) : null;
  const col = isCollinear(A, B, P);

  const bounds = { xMin: -7, xMax: 7, yMin: -10, yMax: 12, xStep: 2, yStep: 2 };

  const segments = ratioRes.valid
    ? [
        { from: A, to: P, stroke: '#0f766e', strokeWidth: 3.2, label: `AP (${ratioRes.m})`, labelDy: -8 },
        { from: P, to: B, stroke: '#b45309', strokeWidth: 3.2, label: `PB (${ratioRes.n})`, labelDy: -8 },
      ]
    : [
        { from: A, to: B, stroke: '#64748b', strokeWidth: 2.5 },
        { from: A, to: P, stroke: '#e11d48', strokeWidth: 2, dashed: true },
        { from: P, to: B, stroke: '#e11d48', strokeWidth: 2, dashed: true },
      ];

  const points = [
    { x: A.x, y: A.y, color: '#0f766e', label: `A${ptText(A)}`, ...inwardOffset(A, bounds) },
    { x: B.x, y: B.y, color: '#b45309', label: `B${ptText(B)}`, ...inwardOffset(B, bounds) },
    {
      x: P.x,
      y: P.y,
      color: ratioRes.valid ? '#4338ca' : '#e11d48',
      r: 5,
      label: `P${ptText(P)}`,
      ...perpLabelOffset(P, A, B, 1, 11),
    },
  ];

  const txLabel = B.x !== A.x ? formatFrac(txFrac) : (P.x === A.x ? 'const x ok' : 'x mismatch');
  const tyLabel = B.y !== A.y ? formatFrac(tyFrac) : (P.y === A.y ? 'const y ok' : 'y mismatch');

  let statusTone = ratioRes.valid ? 'teal' : 'rose';
  let verdict = ratioRes.valid
    ? `Internal ratio AP : PB = ${ratioRes.ratioText}`
    : ratioRes.reason === 'not-collinear'
      ? 'Rejected: P is NOT collinear with AB'
      : ratioRes.reason === 'outside-segment'
        ? 'Rejected: t outside (0, 1) — external point'
        : 'Rejected: P sits at an endpoint';

  const dAP = simplifyRadical(distSq(A, P));
  const dPB = simplifyRadical(distSq(P, B));

  return (
    <Stage title="Inverse Problem: Recovering Ratio AP : PB from Coordinates">
      <CoordGrid {...GRID_FRAME} {...bounds} segments={segments} points={points}>
        {({ X, Y, clipId }) => {
          if (ratioRes.valid || col) {
            const ext = drawExtendedLine(X, Y, A, B, bounds);
            return ext ? (
              <g clipPath={`url(#${clipId})`}>
                <line {...ext} stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />
              </g>
            ) : null;
          }
          return null;
        }}
      </CoordGrid>

      <SideSection title="Both-Coordinate t Check" tone={showRatio ? statusTone : 'slate'}>
        <PanelRow
          y={34}
          label="Step 1: Collinearity check"
          value={col ? 'P lies on line AB (cross = 0)' : 'P is OFF line AB (cross ≠ 0)'}
          tone={col ? 'teal' : 'rose'}
        />

        <PanelRow
          y={74}
          label="x-check: t = (Px − Ax)/(Bx − Ax)"
          value={showSolveT
            ? (B.x !== A.x
                ? `(${P.x} − ${formatNum(A.x)})/(${B.x} − ${formatNum(A.x)}) = ${txLabel}`
                : txLabel)
            : 'Pending'}
          tone={col ? 'teal' : 'rose'}
          mono={showSolveT}
        />

        <PanelRow
          y={114}
          label="y-check: t = (Py − Ay)/(By − Ay)"
          value={showSolveT
            ? (B.y !== A.y
                ? `(${P.y} − ${formatNum(A.y)})/(${B.y} − ${formatNum(A.y)}) = ${tyLabel}`
                : tyLabel)
            : 'Pending'}
          tone={col ? 'amber' : 'rose'}
          mono={showSolveT}
        />

        <Hairline y={144} />

        <PanelRow
          y={162}
          label="Internal check (0 < t < 1)"
          value={ratioRes.valid
            ? `t = ${formatFrac(ratioRes.tFrac)}, 1 − t = ${formatFrac(makeFrac(ratioRes.n, ratioRes.m + ratioRes.n))}`
            : ratioRes.reason === 'not-collinear'
              ? 'P is NOT collinear with AB'
              : ratioRes.reason === 'outside-segment'
                ? 't outside (0, 1) — external point'
                : 'P coincides with an endpoint'}
          tone={ratioRes.valid ? 'indigo' : 'rose'}
        />

        <PanelRow
          y={202}
          label="Distances AP & PB"
          value={`AP = ${dAP}, PB = ${dPB}`}
          tone="slate"
        />
      </SideSection>

      <Chip
        x={506}
        y={298}
        w={220}
        h={24}
        label={showRatio
          ? (ratioRes.valid ? `Simplified Ratio  ${ratioRes.ratioText}` : 'Invalid Internal Ratio')
          : 'Solving t...'}
        tone={statusTone}
      />

      <Caption x={320} y={346} tone={statusTone}>
        {verdict}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * CG-14: Equal Segment Division and Axis Intersection
 * ============================================================================ */

const AXIS_EDGE_CASES = [
  { id: 'slider', label: 'Explore AB', A: { x: -4, y: -2 }, B: { x: 4, y: 6 } },
  { id: 'parallel', label: 'Parallel', A: { x: -4, y: 3 }, B: { x: 4, y: 3 } },
  { id: 'endpoint', label: 'Endpoint', A: { x: 0, y: -3 }, B: { x: 5, y: 4 } },
];

export function Sim14PartitionAxis({ preset = 'trisect', values = {} }) {
  const [edgeSample, setEdgeSample] = useState('slider');
  const modeIdx = values.modeIdx ?? (preset === 'yAxis' || preset === 'xAxis' ? 2 : 1);
  const k = Math.max(2, Math.min(5, Math.round(values.k ?? (preset === 'quadrisect' ? 4 : 3))));
  const axisIdx = values.axisIdx ?? (preset === 'yAxis' ? 2 : 1);
  const axis = axisIdx === 1 ? 'x' : 'y';

  const activeEdge = preset === 'explore' && modeIdx === 2
    ? AXIS_EDGE_CASES.find((c) => c.id === edgeSample) || AXIS_EDGE_CASES[0]
    : null;

  const A = activeEdge && activeEdge.id !== 'slider'
    ? activeEdge.A
    : {
        x: values.ax ?? (preset === 'trisect' ? 2 : preset === 'quadrisect' ? -2 : preset === 'yAxis' ? 5 : preset === 'xAxis' ? 1 : -4),
        y: values.ay ?? (preset === 'trisect' ? -2 : preset === 'quadrisect' ? 2 : preset === 'yAxis' ? -6 : preset === 'xAxis' ? -5 : -2),
      };
  const B = activeEdge && activeEdge.id !== 'slider'
    ? activeEdge.B
    : {
        x: values.bx ?? (preset === 'trisect' ? -7 : preset === 'quadrisect' ? 2 : preset === 'yAxis' ? -1 : preset === 'xAxis' ? -4 : 4),
        y: values.by ?? (preset === 'trisect' ? 4 : preset === 'quadrisect' ? 8 : preset === 'yAxis' ? -4 : preset === 'xAxis' ? 5 : 6),
      };

  const bounds = preset === 'trisect'
    ? { xMin: -9, xMax: 4, yMin: -4, yMax: 6, xStep: 2, yStep: 2 }
    : preset === 'quadrisect'
      ? { xMin: -4, xMax: 4, yMin: 0, yMax: 10, xStep: 1, yStep: 2 }
      : preset === 'yAxis'
        ? { xMin: -3, xMax: 7, yMin: -8, yMax: 2, xStep: 2, yStep: 2 }
        : preset === 'xAxis'
          ? { xMin: -6, xMax: 4, yMin: -7, yMax: 7, xStep: 2, yStep: 2 }
          : { xMin: -6, xMax: 6, yMin: -5, yMax: 8, xStep: 2, yStep: 2 };

  if (modeIdx === 1) {
    const parts = equalPartitions(A, B, k);
    const segColors = ['#0f766e', '#b45309', '#4338ca', '#0284c7', '#be185d'];
    const segPts = [A, ...parts, B];
    const segments = [];
    for (let i = 0; i < segPts.length - 1; i += 1) {
      segments.push({
        from: segPts[i],
        to: segPts[i + 1],
        stroke: segColors[i % segColors.length],
        strokeWidth: 3.2,
      });
    }

    const points = [
      { x: A.x, y: A.y, color: '#0f172a', label: `A${ptText(A)}`, ...inwardOffset(A, bounds) },
      { x: B.x, y: B.y, color: '#0f172a', label: `B${ptText(B)}`, ...inwardOffset(B, bounds) },
      ...parts.map((pt, i) => ({
        x: pt.x,
        y: pt.y,
        color: '#4338ca',
        r: 4.5,
        label: `P${i + 1}`,
        ...perpLabelOffset(pt, A, B, i % 2 === 0 ? 1 : -1, 11),
      })),
    ];

    return (
      <Stage title={`Equal Segment Division: ${k} equal pieces → ${k - 1} interior point${k - 1 > 1 ? 's' : ''}`}>
        <CoordGrid {...GRID_FRAME} {...bounds} segments={segments} points={points} />

        <SideSection title={`${k} Equal Parts (${k - 1} Points)`} tone="teal">
          <text x="0" y="32" className="fill-slate-600 text-[10px] font-semibold">
            Pⱼ = A + (j/{k})(B − A),  j = 1 … {k - 1}
          </text>
          <Hairline y={42} />

          {parts.map((pt, idx) => {
            const ry = 58 + idx * 42;
            return (
              <g key={`part-${pt.j}`} transform={`translate(0, ${ry})`}>
                <text x="0" y="0" className="fill-indigo-800 text-[10px] font-bold">
                  P{pt.j}  (ratio {pt.j}:{k - pt.j}{pt.m !== pt.j ? ` = ${pt.ratioText}` : ''})
                </text>
                <text x="0" y="14" className="fill-slate-900 text-[10.5px] font-bold font-mono">
                  {fracPair(pt.xFrac, pt.yFrac)}
                </text>
                {idx < parts.length - 1 && <Hairline y={24} />}
              </g>
            );
          })}
        </SideSection>

        <Chip
          x={506}
          y={298}
          w={220}
          h={24}
          label={`${k} pieces need ${k - 1} cut point${k - 1 > 1 ? 's' : ''}`}
          tone="indigo"
        />

        <Caption x={320} y={346} tone="teal">
          {`${k} equal pieces require ${k - 1} internal points dividing AB in ratios 1:${k - 1} through ${k - 1}:1`}
        </Caption>
      </Stage>
    );
  }

  const axRes = axisIntersection(A, B, axis);
  const axisHighlight = axis === 'x'
    ? { from: { x: bounds.xMin, y: 0 }, to: { x: bounds.xMax, y: 0 }, stroke: '#4338ca', strokeWidth: 2.2, dashed: true }
    : { from: { x: 0, y: bounds.yMin }, to: { x: 0, y: bounds.yMax }, stroke: '#4338ca', strokeWidth: 2.2, dashed: true };

  const segments = [
    axisHighlight,
    { from: A, to: B, stroke: axRes.internal ? '#0f766e' : '#b45309', strokeWidth: 3 },
  ];

  const points = [
    { x: A.x, y: A.y, color: '#0f766e', label: `A${ptText(A)}`, ...inwardOffset(A, bounds) },
    { x: B.x, y: B.y, color: '#b45309', label: `B${ptText(B)}`, ...inwardOffset(B, bounds) },
  ];
  if (axRes.point && axRes.intersects) {
    points.push({
      x: axRes.point.x,
      y: axRes.point.y,
      color: axRes.internal ? '#4338ca' : '#e11d48',
      r: 5.2,
      label: `P${fracPair(axRes.xFrac, axRes.yFrac)}`,
      ...perpLabelOffset(axRes.point, A, B, 1, 12),
    });
  }

  const statusTone = axRes.internal ? 'teal' : axRes.status === 'endpoint' ? 'amber' : 'rose';
  const statusSummary = axRes.internal
    ? `Internal ${axRes.ratioText} at ${fracPair(axRes.xFrac, axRes.yFrac)}`
    : axRes.status === 'parallel'
      ? `Parallel to ${axis}-axis — no intersection`
      : axRes.status === 'endpoint'
        ? `Endpoint on ${axis}-axis (t = ${axRes.t}) — not strict internal`
        : axRes.status === 'on-axis'
          ? `Entire segment lies on ${axis}-axis`
          : `Crosses ${axis}-axis outside segment AB`;

  return (
    <Stage title={`Axis Intersection: Where AB Crosses the ${axis}-axis (${axis === 'x' ? 'y = 0' : 'x = 0'})`}>
      <CoordGrid {...GRID_FRAME} {...bounds} segments={segments} points={points} />

      <SideSection title={`${axis}-Axis Crossing`} tone={statusTone}>
        {preset === 'explore' && (
          <g transform="translate(0, 24)">
            {AXIS_EDGE_CASES.map((item, idx) => {
              const active = edgeSample === item.id;
              return (
                <g
                  key={item.id}
                  transform={`translate(${idx * 78}, 0)`}
                  onClick={() => setEdgeSample(item.id)}
                  style={{ cursor: 'pointer', pointerEvents: 'bounding-box' }}
                >
                  <text
                    x="34"
                    y="12"
                    textAnchor="middle"
                    className={`text-[9.5px] font-bold ${active ? 'fill-indigo-700' : 'fill-slate-500'}`}
                  >
                    {item.label}
                  </text>
                  <line
                    x1="8"
                    y1="16"
                    x2="60"
                    y2="16"
                    stroke={active ? '#4338ca' : '#e2e8f0'}
                    strokeWidth={active ? 2 : 1}
                  />
                </g>
              );
            })}
          </g>
        )}

        <PanelRow
          y={preset === 'explore' ? 58 : 34}
          label={`Condition on ${axis}-axis`}
          value={axis === 'x' ? 'Set y = 0  ⇒  m·y₂ + n·y₁ = 0' : 'Set x = 0  ⇒  m·x₂ + n·x₁ = 0'}
          tone="indigo"
        />

        <PanelRow
          y={preset === 'explore' ? 98 : 76}
          label="Parameter t & ratio"
          value={axRes.internal
            ? `t = ${formatFrac(axRes.tFrac)}  ⇒  AP : PB = ${axRes.ratioText}`
            : `Status: ${axRes.status} (${axRes.ratioText})`}
          tone={statusTone}
        />

        <PanelRow
          y={preset === 'explore' ? 138 : 118}
          label="Intersection coordinates"
          value={axRes.point && axRes.intersects
            ? `P = ${fracPair(axRes.xFrac, axRes.yFrac)}`
            : 'No internal crossing point'}
          tone={statusTone}
          mono
        />

        <Hairline y={preset === 'explore' ? 168 : 148} />

        <PanelRow
          y={preset === 'explore' ? 186 : 166}
          label="Edge-case rule"
          value={axRes.status === 'parallel'
            ? 'Equal coord ⇒ denominator = 0'
            : axRes.status === 'endpoint'
              ? 't = 0 or 1 is NOT internal'
              : '0 < t < 1 gives strict m : n'}
          tone="slate"
        />
      </SideSection>

      <Chip
        x={506}
        y={298}
        w={220}
        h={24}
        label={axRes.internal ? `Ratio ${axRes.ratioText} · ${fracPair(axRes.xFrac, axRes.yFrac)}` : axRes.status.toUpperCase()}
        tone={statusTone}
      />

      <Caption x={320} y={346} tone={statusTone}>
        {statusSummary}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * CG-15: Parallelogram and Circle Constructor
 * ============================================================================ */

export function Sim15ParaCircle({ preset = 'pgram', values = {} }) {
  const progress = values.progress ?? 100;
  const showMid = preset === 'explore' || progress >= 50;
  const showSolve = preset === 'explore' || progress >= 95;
  const modeIdx = values.modeIdx ?? (preset === 'circle' ? 2 : 1);

  if (modeIdx === 2) {
    const O = {
      x: values.ox ?? (preset === 'circle' ? 2 : 1),
      y: values.oy ?? (preset === 'circle' ? -3 : -1),
    };
    const B = preset === 'explore'
      ? { x: values.cx ?? 5, y: values.cy ?? 4 }
      : { x: values.bx ?? 1, y: values.by ?? 4 };

    const res = circleOtherEnd(O, B);
    const A = res.valid ? res.A : O;
    const radStr = res.valid ? simplifyRadical(res.radiusSq) : '0';

    const bounds = preset === 'circle'
      ? { xMin: -6, xMax: 10, yMin: -11, yMax: 5, xStep: 2, yStep: 2 }
      : { xMin: -8, xMax: 10, yMin: -9, yMax: 7, xStep: 2, yStep: 2 };

    const circles = res.valid
      ? [{ cx: O.x, cy: O.y, r: res.radius, stroke: '#0f766e', fill: '#ccfbf1', fillOpacity: 0.14, strokeWidth: 2 }]
      : [];
    const segments = res.valid
      ? [
          { from: B, to: O, stroke: '#b45309', strokeWidth: 2.6, label: `r=${radStr}`, labelDy: -8 },
          ...(showSolve ? [{ from: O, to: A, stroke: '#0f766e', strokeWidth: 2.6, dashed: !showSolve, label: `r=${radStr}`, labelDy: -8 }] : []),
        ]
      : [];
    const points = [
      { x: O.x, y: O.y, color: '#4338ca', r: 4.8, label: `O${ptText(O)}`, dx: 8, dy: -8 },
      { x: B.x, y: B.y, color: '#b45309', r: 4.8, label: `B${ptText(B)}`, ...inwardOffset(B, bounds) },
    ];
    if (res.valid && showSolve) {
      points.push({ x: A.x, y: A.y, color: '#0f766e', r: 5, label: `A${ptText(A)}`, ...inwardOffset(A, bounds) });
    }

    return (
      <Stage title="Diameter Endpoints: Center O is Midpoint of Diameter AB">
        <CoordGrid {...GRID_FRAME} {...bounds} circles={circles} segments={segments} points={points} />

        <SideSection title="Circle Diameter Midpoint" tone={res.valid ? 'teal' : 'rose'}>
          <PanelRow
            y={34}
            label="Given center O & endpoint B"
            value={`O${ptText(O)},  B${ptText(B)}`}
            tone="indigo"
          />

          <PanelRow
            y={74}
            label="Midpoint condition: (A + B)/2 = O"
            value={res.valid ? `A = 2·O − B   (radius r = ${radStr})` : 'B = O: radius must be > 0!'}
            tone={res.valid ? 'teal' : 'rose'}
          />

          <PanelRow
            y={114}
            label="Solve x and y coordinates"
            value={res.valid && showSolve
              ? `x = 2(${formatNum(O.x)})−${formatNum(B.x)} = ${formatNum(A.x)}, y = 2(${formatNum(O.y)})−${formatNum(B.y)} = ${formatNum(A.y)}`
              : 'Double O and subtract B'}
            tone="teal"
          />

          <Hairline y={144} />

          <PanelRow
            y={162}
            label="Recovered endpoint A"
            value={res.valid && showSolve ? `A${ptText(A)}` : 'Pending'}
            tone="indigo"
          />

          <PanelRow
            y={202}
            label="Equal radii verification"
            value={res.valid ? `OA = OB = ${radStr}` : 'Degenerate circle'}
            tone="slate"
          />
        </SideSection>

        <Chip
          x={506}
          y={298}
          w={220}
          h={24}
          label={res.valid ? `A = 2O − B = ${ptText(A)}` : 'Invalid: B coincides with O'}
          tone={res.valid ? 'teal' : 'rose'}
        />

        <Caption x={320} y={346} tone={res.valid ? 'teal' : 'rose'}>
          {res.valid
            ? `Center O${ptText(O)} is the midpoint of diameter AB, giving A${ptText(A)} with OA = OB = ${radStr}`
            : 'Endpoint B cannot coincide with center O (radius must be positive)'}
        </Caption>
      </Stage>
    );
  }

  const A = {
    x: values.ax ?? (preset === 'pgram' ? 6 : preset === 'q6' ? 1 : 0),
    y: values.ay ?? (preset === 'pgram' ? 1 : preset === 'q6' ? 2 : 0),
  };
  const B = {
    x: values.bx ?? (preset === 'pgram' ? 8 : preset === 'q6' ? 4 : 4),
    y: values.by ?? (preset === 'pgram' ? 2 : preset === 'q6' ? 3 : 1),
  };
  const C = {
    x: values.cx ?? (preset === 'pgram' ? 9 : preset === 'q6' ? 6 : 5),
    y: values.cy ?? (preset === 'pgram' ? 4 : preset === 'q6' ? 6 : 4),
  };

  const pRes = parallelogramD(A, B, C);
  const D = pRes.valid ? pRes.D : A;
  const M = pRes.valid ? pRes.mid : midpoint(A, C);
  const mxFrac = makeFrac(A.x + C.x, 2);
  const myFrac = makeFrac(A.y + C.y, 2);

  const bounds = preset === 'pgram'
    ? { xMin: 4, xMax: 11, yMin: -1, yMax: 6, xStep: 1, yStep: 1 }
    : preset === 'q6'
      ? { xMin: -1, xMax: 8, yMin: 0, yMax: 8, xStep: 1, yStep: 1 }
      : { xMin: -7, xMax: 9, yMin: -4, yMax: 8, xStep: 2, yStep: 2 };

  const polygons = pRes.valid && showSolve
    ? [{ points: [A, B, C, D], fill: '#ccfbf1', fillOpacity: 0.25, stroke: '#0f766e', strokeWidth: 2.2 }]
    : [];
  const segments = pRes.valid
    ? [
        { from: A, to: B, stroke: '#334155', strokeWidth: 2 },
        { from: B, to: C, stroke: '#334155', strokeWidth: 2 },
        ...(showMid ? [{ from: A, to: C, stroke: '#0f766e', strokeWidth: 1.8, dashed: true }] : []),
        ...(showSolve ? [{ from: B, to: D, stroke: '#b45309', strokeWidth: 1.8, dashed: true }] : []),
      ]
    : [
        { from: A, to: B, stroke: '#e11d48', strokeWidth: 2.4 },
        { from: B, to: C, stroke: '#e11d48', strokeWidth: 2.4 },
      ];

  const isQ6 = preset === 'q6';
  const points = [
    { x: A.x, y: A.y, color: '#0f766e', label: `A${ptText(A)}`, ...inwardOffset(A, bounds) },
    { x: B.x, y: B.y, color: '#b45309', label: isQ6 ? 'B(4, y=3)' : `B${ptText(B)}`, ...inwardOffset(B, bounds) },
    { x: C.x, y: C.y, color: '#0f766e', label: isQ6 ? 'C(x=6, 6)' : `C${ptText(C)}`, ...inwardOffset(C, bounds) },
  ];
  if (pRes.valid && showMid) {
    points.push({ x: M.x, y: M.y, color: '#4338ca', r: 4.2, label: `M${fracPair(mxFrac, myFrac)}`, dx: 6, dy: 12 });
  }
  if (pRes.valid && showSolve) {
    points.push({ x: D.x, y: D.y, color: '#b45309', r: 5, label: `D${ptText(D)}`, ...inwardOffset(D, bounds) });
  }

  return (
    <Stage title={isQ6 ? 'Parallelogram Unknowns: Equal Diagonal Midpoints Solve x & y' : 'Parallelogram Constructor: Diagonals AC and BD Bisect Each Other'}>
      <CoordGrid {...GRID_FRAME} {...bounds} polygons={polygons} segments={segments} points={points} />

      <SideSection title="Diagonal Bisection Proof" tone={pRes.valid ? 'teal' : 'rose'}>
        <PanelRow
          y={34}
          label="Property of parallelogram ABCD"
          value="midpoint(AC) = midpoint(BD)"
          tone="indigo"
        />

        <PanelRow
          y={74}
          label="Shared midpoint M of AC"
          value={pRes.valid && showMid
            ? (isQ6 ? 'mid(AC) = mid(BD) = (7/2, 4)' : `M = ${fracPair(mxFrac, myFrac)}`)
            : 'Collinear points — invalid!'}
          tone={pRes.valid ? 'teal' : 'rose'}
        />

        <PanelRow
          y={114}
          label={isQ6 ? 'Equate x and y midpoints' : 'Solve D = A + C − B'}
          value={pRes.valid && showSolve
            ? (isQ6
                ? '1 + x = 7 ⇒ x = 6,  y + 5 = 8 ⇒ y = 3'
                : `Dx = ${A.x}+${C.x}−${B.x} = ${D.x}, Dy = ${A.y}+${C.y}−${B.y} = ${D.y}`)
            : 'Requires non-collinear A, B, C'}
          tone={pRes.valid ? 'amber' : 'rose'}
        />

        <Hairline y={144} />

        <PanelRow
          y={162}
          label={isQ6 ? 'Solved unknowns' : 'Recovered 4th vertex D'}
          value={pRes.valid && showSolve
            ? (isQ6 ? 'x = 6, y = 3  (M = (7/2, 4))' : `D${ptText(D)}`)
            : 'Cannot form parallelogram'}
          tone={pRes.valid ? 'indigo' : 'rose'}
        />

        <PanelRow
          y={202}
          label="Opposite side verification"
          value={pRes.valid ? `AB = CD = ${simplifyRadical(distSq(A, B))}` : 'Degenerate'}
          tone="slate"
        />
      </SideSection>

      <Chip
        x={506}
        y={298}
        w={220}
        h={24}
        label={pRes.valid ? (isQ6 ? 'x = 6, y = 3 verified' : `D = A + C − B = ${ptText(D)}`) : 'Collinear A, B, C rejected'}
        tone={pRes.valid ? 'teal' : 'rose'}
      />

      <Caption x={320} y={346} tone={pRes.valid ? 'teal' : 'rose'}>
        {pRes.valid
          ? (isQ6
              ? 'Equating midpoints of diagonals AC and BD gives x = 6 and y = 3'
              : `Diagonals AC and BD share midpoint M${fracPair(mxFrac, myFrac)}, locating D${ptText(D)}`)
          : 'A, B, C are collinear — move C off line AB to construct a parallelogram'}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * CG-16: Rhombus Area and Geometry Mission
 * ============================================================================ */

export function Sim16RhombusArea({ preset = 'q10', values = {} }) {
  const progress = values.progress ?? 100;
  const showDiags = preset === 'explore' || progress >= 50;
  const showArea = preset === 'explore' || progress >= 95;

  const d1 = values.d1 ?? 6;
  const d2 = values.d2 ?? 8;

  let A;
  let B;
  let C;
  let D;
  if (preset === 'explore') {
    A = { x: 0, y: d1 / 2 };
    B = { x: d2 / 2, y: 0 };
    C = { x: 0, y: -d1 / 2 };
    D = { x: -d2 / 2, y: 0 };
  } else {
    A = {
      x: values.ax ?? (preset === 'q10' ? 3 : preset === 'nonRh' ? -2 : 0),
      y: values.ay ?? (preset === 'q10' ? 0 : preset === 'nonRh' ? -1 : 3),
    };
    B = {
      x: values.bx ?? (preset === 'q10' ? 4 : preset === 'nonRh' ? 3 : 4),
      y: values.by ?? (preset === 'q10' ? 5 : preset === 'nonRh' ? -1 : 0),
    };
    C = {
      x: values.cx ?? (preset === 'q10' ? -1 : preset === 'nonRh' ? 3 : 0),
      y: values.cy ?? (preset === 'q10' ? 4 : preset === 'nonRh' ? 2 : -3),
    };
    D = {
      x: values.dx ?? (preset === 'q10' ? -2 : preset === 'nonRh' ? -2 : -4),
      y: values.dy ?? (preset === 'q10' ? -1 : preset === 'nonRh' ? 2 : 0),
    };
  }

  const quad = classifyQuad(A, B, C, D);
  const rArea = rhombusArea(A, B, C, D);
  const M = midpoint(A, C);

  const bounds = preset === 'q10'
    ? { xMin: -4, xMax: 6, yMin: -3, yMax: 7, xStep: 2, yStep: 2 }
    : preset === 'nonRh'
      ? { xMin: -4, xMax: 5, yMin: -3, yMax: 4, xStep: 1, yStep: 1 }
      : { xMin: -6, xMax: 6, yMin: -6, yMax: 6, xStep: 2, yStep: 2 };

  const polygons = [];
  if (quad.isRhombus && showDiags) {
    polygons.push(
      { points: [A, B, M], fill: '#ccfbf1', fillOpacity: 0.45, stroke: '#0f766e', strokeWidth: 1.5 },
      { points: [B, C, M], fill: '#e0e7ff', fillOpacity: 0.45, stroke: '#0f766e', strokeWidth: 1.5 },
      { points: [C, D, M], fill: '#ccfbf1', fillOpacity: 0.45, stroke: '#0f766e', strokeWidth: 1.5 },
      { points: [D, A, M], fill: '#e0e7ff', fillOpacity: 0.45, stroke: '#0f766e', strokeWidth: 1.5 },
    );
  } else {
    polygons.push({
      points: [A, B, C, D],
      fill: quad.isRhombus ? '#ccfbf1' : '#ffe4e6',
      fillOpacity: 0.35,
      stroke: quad.isRhombus ? '#0f766e' : '#e11d48',
      strokeWidth: 2.2,
    });
  }

  const segments = showDiags
    ? [
        { from: A, to: C, stroke: quad.isRhombus ? '#0f766e' : '#e11d48', strokeWidth: 2.2, dashed: true },
        { from: B, to: D, stroke: quad.isRhombus ? '#b45309' : '#e11d48', strokeWidth: 2.2, dashed: true },
      ]
    : [];

  const points = [
    { x: A.x, y: A.y, color: '#0f766e', label: `A${ptText(A)}`, ...inwardOffset(A, bounds) },
    { x: B.x, y: B.y, color: '#0f766e', label: `B${ptText(B)}`, ...inwardOffset(B, bounds) },
    { x: C.x, y: C.y, color: '#0f766e', label: `C${ptText(C)}`, ...inwardOffset(C, bounds) },
    { x: D.x, y: D.y, color: '#0f766e', label: `D${ptText(D)}`, ...inwardOffset(D, bounds) },
  ];

  const acRad = simplifyRadical(quad.diagonalsSq?.AC ?? 0);
  const bdRad = simplifyRadical(quad.diagonalsSq?.BD ?? 0);
  const sAB = simplifyRadical(quad.sidesSq?.AB ?? 0);
  const sBC = simplifyRadical(quad.sidesSq?.BC ?? 0);

  const halfProd = 0.5 * Math.sqrt((quad.diagonalsSq?.AC ?? 0) * (quad.diagonalsSq?.BD ?? 0));
  const actualRectArea = quad.isRectangle ? (quad.sides.AB * quad.sides.BC) : null;

  return (
    <Stage title={quad.isRhombus ? 'Rhombus Area = ½ · AC · BD (4 Congruent Right Triangles)' : 'Warning: ½ · AC · BD Only Holds When Diagonals Are Perpendicular'}>
      <CoordGrid {...GRID_FRAME} {...bounds} polygons={polygons} segments={segments} points={points}>
        {({ X, Y }) => (
          <g>
            {quad.isRhombus && showDiags && (
              <RightAngleCorner
                vx={X(M.x)}
                vy={Y(M.y)}
                ux={X(A.x) - X(M.x)}
                uy={Y(A.y) - Y(M.y)}
                wx={X(B.x) - X(M.x)}
                wy={Y(B.y) - Y(M.y)}
                size={9}
                stroke="#0f766e"
              />
            )}
          </g>
        )}
      </CoordGrid>

      <SideSection title="Rhombus & Area Audit" tone={quad.isRhombus ? 'teal' : 'rose'}>
        <PanelRow
          y={34}
          label="Step 1: Equal sides check"
          value={quad.isRhombus
            ? `AB = BC = CD = DA = ${sAB}  (${quad.type})`
            : `AB = ${sAB} ≠ BC = ${sBC}  (${quad.type})`}
          tone={quad.isRhombus ? 'teal' : 'rose'}
        />

        <PanelRow
          y={74}
          label="Step 2: Diagonal lengths"
          value={showDiags
            ? `AC = ${acRad},  BD = ${bdRad}`
            : 'Draw diagonals AC and BD'}
          tone="indigo"
        />

        <PanelRow
          y={114}
          label="Perpendicularity (4 right Δs)"
          value={quad.isRhombus
            ? 'AC ⊥ BD at M  ⇒  4 congruent right Δs'
            : 'Diagonals NOT perpendicular!'}
          tone={quad.isRhombus ? 'teal' : 'rose'}
        />

        <Hairline y={144} />

        <PanelRow
          y={162}
          label="Step 3: Half-product formula"
          value={showArea
            ? (quad.isRhombus
                ? `½ · (${acRad}) · (${bdRad}) = ${rArea.area} sq. units`
                : `½·AC·BD = ${formatNum(halfProd, 2)} ≠ ${formatNum(actualRectArea, 2)} (actual)`)
            : 'Pending area calculation'}
          tone={quad.isRhombus ? 'teal' : 'rose'}
        />

        <PanelRow
          y={202}
          label="Why 4 right triangles sum to ½·AC·BD"
          value="4 × ½(AC/2)(BD/2) = ½ · AC · BD"
          tone="slate"
        />
      </SideSection>

      <Chip
        x={506}
        y={298}
        w={220}
        h={24}
        label={quad.isRhombus
          ? `Area = ${rArea.area} sq. units`
          : 'Formula Invalid (Not a Rhombus)'}
        tone={quad.isRhombus ? 'teal' : 'rose'}
      />

      <Caption x={320} y={346} tone={quad.isRhombus ? 'teal' : 'rose'}>
        {quad.isRhombus
          ? `All 4 sides equal (${sAB}) and AC ⊥ BD ⇒ Area = ½ × ${acRad} × ${bdRad} = ${rArea.area} sq. units`
          : `Rectangle ${sAB} × ${sBC} has unequal sides & non-perp. diagonals: ½·AC·BD (${formatNum(halfProd, 2)}) ≠ ${formatNum(actualRectArea, 2)}`}
      </Caption>
    </Stage>
  );
}
