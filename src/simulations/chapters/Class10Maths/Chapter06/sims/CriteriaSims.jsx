import {
  angleDegAt,
  dist,
  formatNum,
  formatRatio,
  lerpPt,
  midpoint,
  rotatePt,
  solveAAS,
  solveSAS,
  solveSSS,
  span,
} from '../trMath';
import {
  AngleArc,
  Caption,
  ParallelTick,
  Stage,
  TriangleFigure,
} from './trKit';

function boundsOf(pts) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  pts.forEach((p) => {
    if (!p) return;
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  });
  return {
    minX,
    maxX,
    minY,
    maxY,
    w: Math.max(1e-6, maxX - minX),
    h: Math.max(1e-6, maxY - minY),
  };
}

function placeTriangleInBox(tri, scale, box) {
  const b = boundsOf([tri.A, tri.B, tri.C]);
  const cx = (b.minX + b.maxX) / 2;
  const cy = (b.minY + b.maxY) / 2;
  const tx = box.x + box.w / 2;
  const ty = box.y + box.h / 2;
  const mapPt = (p) => ({
    x: tx + (p.x - cx) * scale,
    y: ty + (p.y - cy) * scale,
  });
  return {
    A: mapPt(tri.A),
    B: mapPt(tri.B),
    C: mapPt(tri.C),
  };
}

function fitTwoTriangles(tri1, tri2, box1, box2, maxPxPerUnit = 32) {
  const b1 = boundsOf([tri1.A, tri1.B, tri1.C]);
  const b2 = boundsOf([tri2.A, tri2.B, tri2.C]);
  const s1 = Math.min(box1.w / b1.w, box1.h / b1.h);
  const s2 = Math.min(box2.w / b2.w, box2.h / b2.h);
  const scale = Math.min(s1, s2, maxPxPerUnit);

  return {
    scale,
    p1: placeTriangleInBox(tri1, scale, box1),
    p2: placeTriangleInBox(tri2, scale, box2),
  };
}

function fitSingleTriangle(tri, box, maxPxPerUnit = 28) {
  const b = boundsOf([tri.A, tri.B, tri.C]);
  const scale = Math.min(box.w / b.w, box.h / b.h, maxPxPerUnit);
  return placeTriangleInBox(tri, scale, box);
}

function SegmentTicks({ p1, p2, count = 1, color = '#0f766e' }) {
  if (!p1 || !p2) return null;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return null;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const n = Math.max(1, Math.min(3, count));

  return (
    <g>
      {Array.from({ length: n }, (_, idx) => {
        const shift = (idx - (n - 1) / 2) * 4.5;
        const cx = mx + shift * tx;
        const cy = my + shift * ty;
        return (
          <line
            key={`tick-${idx}`}
            x1={cx - 5 * nx}
            y1={cy - 5 * ny}
            x2={cx + 5 * nx}
            y2={cy + 5 * ny}
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

function EdgeLabel({ p1, p2, centroid, text, color = '#334155', offset = 15 }) {
  if (!p1 || !p2 || !text) return null;
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return null;
  let nx = -dy / len;
  let ny = dx / len;
  if (centroid && (mx - centroid.x) * nx + (my - centroid.y) * ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  const x = mx + nx * offset;
  const y = my + ny * offset;
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fill={color}
      stroke="#ffffff"
      strokeWidth="3"
      style={{ paintOrder: 'stroke' }}
      className="text-[10.5px] font-bold"
    >
      {text}
    </text>
  );
}

function VertexHighlight({ pt, color, r = 5.5 }) {
  if (!pt) return null;
  return <circle cx={pt.x} cy={pt.y} r={r} fill={color} stroke="#ffffff" strokeWidth="1.6" />;
}

export function Sim05Correspondence({ preset = 'abcDef', values = {} }) {
  const isRqp = preset === 'abcRqp' || values.mode === 'rqp';
  const rot = values.rot ?? (preset === 'abcRqp' ? 20 : preset === 'explore' ? 45 : 0);
  const k = values.k ?? (preset === 'abcRqp' ? 1.5 : 2);
  const flip = Boolean(values.flip ?? (preset === 'abcRqp' ? 1 : 0));
  const progress = values.progress ?? 100;

  const showLinks = 0.25 + 0.5 * span(progress, 0, 50);
  const showSides = 0.35 + 0.65 * span(progress, 35, 80);
  const showOrder = 0.4 + 0.6 * span(progress, 70, 100);

  // Base 3-4-5 triangle: AB = 3, BC = 4, CA = 5
  const base = solveSSS(4, 5, 3, { x: 0, y: 0 }, 0);
  const baseCentroid = {
    x: (base.A.x + base.B.x + base.C.x) / 3,
    y: (base.A.y + base.B.y + base.C.y) / 3,
  };

  const unitLeft = 14;
  const leftCenter = { x: 145, y: 148 };
  const mapLeft = (pt) => ({
    x: leftCenter.x + (pt.x - baseCentroid.x) * unitLeft,
    y: leftCenter.y + (pt.y - baseCentroid.y) * unitLeft,
  });
  const A = mapLeft(base.A);
  const B = mapLeft(base.B);
  const C = mapLeft(base.C);

  const unitRight = 12.5 * k;
  const rightCenter = { x: 445, y: 148 };
  const mapRight = (pt) => {
    const centered = {
      x: (pt.x - baseCentroid.x) * unitRight * (flip ? -1 : 1),
      y: (pt.y - baseCentroid.y) * unitRight,
    };
    const rotated = rotatePt(centered, { x: 0, y: 0 }, rot);
    return {
      x: rightCenter.x + rotated.x,
      y: rightCenter.y + rotated.y,
    };
  };
  const P1 = mapRight(base.A);
  const P2 = mapRight(base.B);
  const P3 = mapRight(base.C);

  const labels2 = isRqp ? ['R', 'Q', 'P'] : ['D', 'E', 'F'];
  const colors = ['#0f766e', '#b45309', '#4338ca'];
  const arcs = [
    { ticks: 1, color: colors[0], r: 16 },
    { ticks: 2, color: colors[1], r: 16 },
    { ticks: 3, color: colors[2], r: 16 },
  ];

  const ab2 = formatNum(3 * k, 1);
  const bc2 = formatNum(4 * k, 1);
  const ca2 = formatNum(5 * k, 1);
  const ratioTxt = formatRatio(1, k);
  const statement = isRqp ? '△ABC ~ △RQP' : '△ABC ~ △DEF';
  const ratioEq = isRqp
    ? `AB/RQ = 3/${ab2} = BC/QP = 4/${bc2} = CA/PR = 5/${ca2} = ${ratioTxt}`
    : `AB/DE = 3/${ab2} = BC/EF = 4/${bc2} = CA/FD = 5/${ca2} = ${ratioTxt}`;

  return (
    <Stage title={`${statement}   |   Match equal angles to order corresponding vertices`}>
      <g opacity={showLinks}>
        <line x1={A.x} y1={A.y} x2={P1.x} y2={P1.y} stroke={colors[0]} strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1={B.x} y1={B.y} x2={P2.x} y2={P2.y} stroke={colors[1]} strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1={C.x} y1={C.y} x2={P3.x} y2={P3.y} stroke={colors[2]} strokeWidth="1.5" strokeDasharray="4 4" />
      </g>

      <TriangleFigure
        A={A}
        B={B}
        C={C}
        labels={['A', 'B', 'C']}
        fill="#f0fdfa"
        stroke="#0f766e"
        angleArcs={arcs}
        sideLabels={showSides > 0.4 ? { AB: '3', BC: '4', CA: '5' } : undefined}
      />

      <TriangleFigure
        A={P1}
        B={P2}
        C={P3}
        labels={labels2}
        fill="#fffbeb"
        stroke="#0f766e"
        angleArcs={arcs}
        sideLabels={showSides > 0.4 ? [ab2, bc2, ca2] : undefined}
      />

      <VertexHighlight pt={A} color={colors[0]} />
      <VertexHighlight pt={B} color={colors[1]} />
      <VertexHighlight pt={C} color={colors[2]} />
      <VertexHighlight pt={P1} color={colors[0]} />
      <VertexHighlight pt={P2} color={colors[1]} />
      <VertexHighlight pt={P3} color={colors[2]} />

      <line x1="48" y1="246" x2="592" y2="246" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={showOrder}>
        <text x="108" y="276" textAnchor="middle" className="fill-teal-700 text-[11.5px] font-extrabold">
          {`A ↔ ${labels2[0]}`}
        </text>
        <text x="192" y="276" textAnchor="middle" className="fill-amber-700 text-[11.5px] font-extrabold">
          {`B ↔ ${labels2[1]}`}
        </text>
        <text x="276" y="276" textAnchor="middle" className="fill-indigo-700 text-[11.5px] font-extrabold">
          {`C ↔ ${labels2[2]}`}
        </text>
        <text x="466" y="276" textAnchor="middle" className="fill-teal-800 text-[12px] font-extrabold">
          {`${statement}  (k = ${formatNum(k, 1)}${flip ? ', reflected' : ''})`}
        </text>

        <Caption x={320} y={320} tone="slate">
          {ratioEq}
        </Caption>
      </g>
    </Stage>
  );
}

export function Sim08ConverseBpt({ preset = 'parallel46', values = {} }) {
  const tD = values.tD ?? (preset === 'skew39' ? 3.9 / 6.9 : 0.4);
  const tE = values.tE ?? (preset === 'skew39' ? 3.6 / 6 : preset === 'explore' ? 0.6 : 0.4);
  const progress = values.progress ?? 100;

  const isParallel = Math.abs(tD - tE) < 1e-4;
  const showRefLine = span(progress, 35, 75);
  const showVerdict = 0.35 + 0.65 * span(progress, 65, 100);

  const A = { x: 190, y: 56 };
  const B = { x: 64, y: 274 };
  const C = { x: 342, y: 274 };
  const D = lerpPt(A, B, tD);
  const E = lerpPt(A, C, tE);
  const EPrime = lerpPt(A, C, tD);

  const ad = preset === 'parallel46' ? 4 : preset === 'skew39' ? 3.9 : 10 * tD;
  const db = preset === 'parallel46' ? 6 : preset === 'skew39' ? 3 : 10 * (1 - tD);
  const ae = preset === 'parallel46' ? 8 : preset === 'skew39' ? 3.6 : 10 * tE;
  const ec = preset === 'parallel46' ? 12 : preset === 'skew39' ? 2.4 : 10 * (1 - tE);

  const ratioLeft = ad / db;
  const ratioRight = ae / ec;
  const ratioLeftStr = preset === 'skew39' ? formatNum(ratioLeft, 2) : formatRatio(ad, db);
  const ratioRightStr = preset === 'skew39' ? formatNum(ratioRight, 2) : formatRatio(ae, ec);
  const angD = angleDegAt(D, A, E);
  const angB = angleDegAt(B, A, C);

  const midAD = midpoint(A, D);
  const midDB = midpoint(D, B);
  const midAE = midpoint(A, E);
  const midEC = midpoint(E, C);
  const ePrimeOffsetY = Math.abs(tD - tE) < 0.08 ? (tD < tE ? -11 : 11) : 0;

  return (
    <Stage title="Converse of BPT: Equal division ratios force DE ∥ BC">
      <TriangleFigure A={A} B={B} C={C} labels={['A', 'B', 'C']} fill="#f8fafc" stroke="#334155" />

      {!isParallel && showRefLine > 0.05 && (
        <g opacity={showRefLine}>
          <line
            x1={D.x}
            y1={D.y}
            x2={EPrime.x}
            y2={EPrime.y}
            stroke="#0f766e"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <ParallelTick p1={D} p2={EPrime} count={1} color="#0f766e" />
          <circle cx={EPrime.x} cy={EPrime.y} r="4" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
          <text x={EPrime.x + 14} y={EPrime.y + ePrimeOffsetY + 3} className="fill-teal-800 text-[11px] font-extrabold">
            E′
          </text>
        </g>
      )}

      <line
        x1={D.x}
        y1={D.y}
        x2={E.x}
        y2={E.y}
        stroke={isParallel ? '#0f766e' : '#e11d48'}
        strokeWidth="2.8"
      />
      {isParallel && (
        <g>
          <ParallelTick p1={D} p2={E} count={1} color="#0f766e" />
          <ParallelTick p1={B} p2={C} count={1} color="#0f766e" />
        </g>
      )}
      {!isParallel && showRefLine > 0.05 && (
        <g opacity={showRefLine}>
          <ParallelTick p1={B} p2={C} count={1} color="#0f766e" />
        </g>
      )}

      <AngleArc vertex={D} p1={A} p2={E} r={17} color={isParallel ? '#0f766e' : '#b45309'} ticks={1} />
      <AngleArc vertex={B} p1={A} p2={C} r={19} color="#0f766e" ticks={1} />

      <circle cx={D.x} cy={D.y} r="4.2" fill={isParallel ? '#0f766e' : '#e11d48'} stroke="#ffffff" strokeWidth="1.4" />
      <circle cx={E.x} cy={E.y} r="4.2" fill={isParallel ? '#0f766e' : '#e11d48'} stroke="#ffffff" strokeWidth="1.4" />
      <text x={D.x - 14} y={D.y + 3} textAnchor="end" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-900 text-[11px] font-extrabold">D</text>
      <text x={E.x + 14} y={E.y + 3} textAnchor="start" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-900 text-[11px] font-extrabold">E</text>

      <text x={midAD.x - 10} y={midAD.y - 2} textAnchor="end" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-700 text-[10px] font-bold">
        {formatNum(ad, 2)}
      </text>
      <text x={midDB.x - 10} y={midDB.y + 4} textAnchor="end" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-700 text-[10px] font-bold">
        {formatNum(db, 2)}
      </text>
      <text x={midAE.x + 10} y={midAE.y - 2} textAnchor="start" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-700 text-[10px] font-bold">
        {formatNum(ae, 2)}
      </text>
      <text x={midEC.x + 10} y={midEC.y + 4} textAnchor="start" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-700 text-[10px] font-bold">
        {formatNum(ec, 2)}
      </text>

      <line x1="368" y1="52" x2="368" y2="320" stroke="#e2e8f0" strokeWidth="1" />

      {/* Right analysis */}
      <g transform="translate(382, 56)">
        <text x="118" y="16" textAnchor="middle" className="fill-slate-800 text-[11px] font-extrabold">
          1. Compare Division Ratios
        </text>
        <text x="118" y="38" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          {`AD / DB = ${formatNum(ad, 2)} / ${formatNum(db, 2)} = ${ratioLeftStr}`}
        </text>
        <text x="118" y="57" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          {`AE / EC = ${formatNum(ae, 2)} / ${formatNum(ec, 2)} = ${ratioRightStr}`}
        </text>
        <text
          x="118"
          y="77"
          textAnchor="middle"
          className={`text-[11px] font-extrabold ${isParallel ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {isParallel ? `Equal: ${ratioLeftStr} = ${ratioRightStr}` : `Unequal: ${ratioLeftStr} ≠ ${ratioRightStr}`}
        </text>
      </g>

      <line x1="396" y1="150" x2="604" y2="150" stroke="#e2e8f0" strokeWidth="1" />

      <g transform="translate(382, 162)">
        <text x="118" y="16" textAnchor="middle" className="fill-slate-800 text-[11px] font-extrabold">
          2. Corresponding Angles & DE′
        </text>
        <text x="118" y="38" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          {`∠ADE = ${formatNum(angD, 1)}°   |   ∠ABC = ${formatNum(angB, 1)}°`}
        </text>
        <text
          x="118"
          y="60"
          textAnchor="middle"
          className={`text-[11px] font-bold ${isParallel ? 'fill-teal-700' : 'fill-amber-700'}`}
        >
          {isParallel ? 'E coincides with parallel E′' : 'E ≠ E′ (dashed DE′ ∥ BC)'}
        </text>
      </g>

      <line x1="396" y1="240" x2="604" y2="240" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={showVerdict}>
        <text
          x="500"
          y="270"
          textAnchor="middle"
          className={`text-[12px] font-extrabold ${isParallel ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {isParallel ? 'DE ∥ BC  (Converse of BPT)' : 'Not Parallel  (DE ∦ BC)'}
        </text>
        <Caption x={500} y={302} tone={isParallel ? 'teal' : 'slate'}>
          {`AD·EC = ${formatNum(ad * ec, 2)}  ${isParallel ? '=' : '≠'}  AE·DB = ${formatNum(ae * db, 2)}`}
        </Caption>
      </g>
    </Stage>
  );
}

export function Sim09Midpoint({ preset = 'forward', values = {} }) {
  const mode = values.mode ?? (preset === 'converse' ? 'converse' : preset === 'explore' ? 'explore' : 'forward');
  const tD = values.tD ?? 0.5;
  const tE = values.tE ?? 0.5;
  const ab = values.ab ?? (preset === 'converse' ? 12 : 10);
  const ac = values.ac ?? (preset === 'converse' ? 18 : 14);
  const bc = preset === 'converse' ? 16 : 12;
  const progress = values.progress ?? 100;

  const isDMid = Math.abs(tD - 0.5) < 1e-4;
  const isEMid = Math.abs(tE - 0.5) < 1e-4;
  const isParallel = Math.abs(tD - tE) < 1e-4;
  const bothMid = isDMid && isEMid;

  const showTheorem = 0.3 + 0.7 * span(progress, 35, 75);
  const showResult = 0.3 + 0.7 * span(progress, 70, 100);

  const A = { x: 185, y: 56 };
  const B = { x: 64, y: 278 };
  const C = { x: 334, y: 278 };
  const D = lerpPt(A, B, tD);
  const E = lerpPt(A, C, tE);

  const ad = ab * tD;
  const db = ab * (1 - tD);
  const ae = ac * tE;
  const ec = ac * (1 - tE);
  const de = isParallel ? bc * tD : null;

  const midAD = midpoint(A, D);
  const midDB = midpoint(D, B);
  const midAE = midpoint(A, E);
  const midEC = midpoint(E, C);
  const midDE = midpoint(D, E);
  const midBC = midpoint(B, C);

  const givenText1 = mode === 'converse'
    ? `D midpoint: AD = DB = ${formatNum(ad, 1)}`
    : mode === 'forward'
      ? `D midpoint: AD = DB = ${formatNum(ad, 1)}`
      : `AD = ${formatNum(ad, 1)}, DB = ${formatNum(db, 1)}`;
  const givenText2 = mode === 'converse'
    ? `E midpoint: AE = EC = ${formatNum(ae, 1)}`
    : mode === 'forward'
      ? 'Parallel line: DE ∥ BC'
      : `AE = ${formatNum(ae, 1)}, EC = ${formatNum(ec, 1)}`;

  const theoremText = mode === 'forward'
    ? 'By BPT: AE/EC = AD/DB = 1'
    : mode === 'converse'
      ? 'AD/DB = 1 = AE/EC'
      : isParallel
        ? `AD/DB = AE/EC = ${formatRatio(tD, 1 - tD)}`
        : `AD/DB ≠ AE/EC (${formatNum(tD / (1 - tD), 2)} ≠ ${formatNum(tE / (1 - tE), 2)})`;

  const resultText = mode === 'forward'
    ? `⇒ AE = EC = ${formatNum(ae, 1)} (E is midpoint)`
    : mode === 'converse'
      ? '⇒ DE ∥ BC (Converse of BPT)'
      : bothMid
        ? 'Both midpoints ⇒ DE ∥ BC & DE = ½BC'
        : isParallel
          ? 'DE ∥ BC (Move both to 0.5 for midpoint)'
          : 'Not parallel (Align D and E)';

  const badgeLabel = bothMid
    ? 'Midpoint Theorem: DE ∥ BC & DE = ½BC'
    : isParallel
      ? 'DE ∥ BC (Proportional Segments)'
      : 'Skew Segment (DE ∦ BC)';
  const badgeTone = bothMid ? 'teal' : isParallel ? 'indigo' : 'rose';

  return (
    <Stage title="Midpoint Theorem: BPT & Converse link midpoints to DE ∥ BC">
      <TriangleFigure A={A} B={B} C={C} labels={['A', 'B', 'C']} fill="#f8fafc" stroke="#334155" />

      <line
        x1={D.x}
        y1={D.y}
        x2={E.x}
        y2={E.y}
        stroke={isParallel ? '#0f766e' : '#e11d48'}
        strokeWidth="2.8"
      />

      {isDMid && (
        <g>
          <SegmentTicks p1={A} p2={D} count={1} color="#0f766e" />
          <SegmentTicks p1={D} p2={B} count={1} color="#0f766e" />
        </g>
      )}
      {isEMid && (mode !== 'forward' || progress >= 75) && (
        <g>
          <SegmentTicks p1={A} p2={E} count={2} color="#4338ca" />
          <SegmentTicks p1={E} p2={C} count={2} color="#4338ca" />
        </g>
      )}
      {isParallel && (mode !== 'converse' || progress >= 55) && (
        <g>
          <ParallelTick p1={D} p2={E} count={1} color="#0f766e" />
          <ParallelTick p1={B} p2={C} count={1} color="#0f766e" />
        </g>
      )}

      <circle cx={D.x} cy={D.y} r="4.2" fill={isDMid ? '#0f766e' : '#b45309'} stroke="#ffffff" strokeWidth="1.4" />
      <circle cx={E.x} cy={E.y} r="4.2" fill={isEMid ? '#4338ca' : '#b45309'} stroke="#ffffff" strokeWidth="1.4" />
      <text x={D.x - 14} y={D.y + 3} textAnchor="end" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-900 text-[11px] font-extrabold">D</text>
      <text x={E.x + 14} y={E.y + 3} textAnchor="start" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-900 text-[11px] font-extrabold">E</text>

      <text x={midAD.x - 12} y={midAD.y - 2} textAnchor="end" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-700 text-[10px] font-bold">
        {formatNum(ad, 1)}
      </text>
      <text x={midDB.x - 12} y={midDB.y + 4} textAnchor="end" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-700 text-[10px] font-bold">
        {formatNum(db, 1)}
      </text>
      <text x={midAE.x + 12} y={midAE.y - 2} textAnchor="start" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-700 text-[10px] font-bold">
        {formatNum(ae, 1)}
      </text>
      <text x={midEC.x + 12} y={midEC.y + 4} textAnchor="start" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-700 text-[10px] font-bold">
        {formatNum(ec, 1)}
      </text>
      {de !== null && (
        <text x={midDE.x} y={midDE.y - 10} textAnchor="middle" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-teal-800 text-[10px] font-bold">
          {`DE = ${formatNum(de, 1)}`}
        </text>
      )}
      <text x={midBC.x} y={midBC.y + 16} textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
        {`BC = ${bc}`}
      </text>

      <line x1="364" y1="52" x2="364" y2="316" stroke="#e2e8f0" strokeWidth="1" />

      {/* Right borderless layout */}
      <g transform="translate(372, 58)">
        <text x="123" y="16" textAnchor="middle" className="fill-amber-800 text-[11px] font-extrabold">
          {mode === 'explore' ? 'Current Positions' : 'Given Facts'}
        </text>
        <text x="123" y="38" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">{givenText1}</text>
        <text x="123" y="57" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">{givenText2}</text>
      </g>

      <line x1="390" y1="132" x2="600" y2="132" stroke="#e2e8f0" strokeWidth="1" />

      <g transform="translate(372, 144)" opacity={showTheorem}>
        <text x="123" y="16" textAnchor="middle" className="fill-teal-800 text-[11px] font-extrabold">
          Theorem Step
        </text>
        <text x="123" y="38" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">{theoremText}</text>
        <text x="123" y="59" textAnchor="middle" className="fill-teal-800 text-[11px] font-extrabold" opacity={showResult}>
          {resultText}
        </text>
      </g>

      <line x1="390" y1="222" x2="600" y2="222" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={showResult}>
        <text
          x="495"
          y="252"
          textAnchor="middle"
          className={`text-[11.5px] font-extrabold ${badgeTone === 'teal' ? 'fill-teal-700' : badgeTone === 'indigo' ? 'fill-indigo-700' : 'fill-rose-700'}`}
        >
          {badgeLabel}
        </text>
        <Caption x={495} y={284} tone={bothMid ? 'teal' : 'slate'}>
          {bothMid ? `DE = ½ BC  (${bc / 2} = ½ × ${bc})` : `tD = ${formatNum(tD, 2)},  tE = ${formatNum(tE, 2)}`}
        </Caption>
      </g>
    </Stage>
  );
}

export function Sim10AaLab({ preset = 'ang60_40', values = {} }) {
  const base1 = values.base1 ?? (preset === 'ang35_75' ? 4 : 3);
  const base2 = values.base2 ?? (preset === 'ang35_75' ? 10 : 5);
  const degA = values.degA ?? (preset === 'ang35_75' ? 35 : 60);
  const degB = values.degB ?? (preset === 'ang35_75' ? 75 : 40);
  const degD = degA;
  const degE = preset === 'mismatch' ? (values.degE ?? 55) : degB;
  const progress = values.progress ?? 100;

  const showThird = 0.25 + 0.75 * span(progress, 35, 70);
  const showRatios = 0.25 + 0.75 * span(progress, 70, 100);

  const tri1 = solveAAS(base1, degA, degB, { x: 0, y: 0 });
  const tri2 = solveAAS(base2, degD, degE, { x: 0, y: 0 });
  const invalidSum = !tri1.valid || !tri2.valid;

  if (invalidSum) {
    const sum = degA + degB;
    const radA = (degA * Math.PI) / 180;
    const radB = (degB * Math.PI) / 180;
    const ax = 200;
    const ay = 225;
    const bx = 420;
    const by = 225;
    const rayLen = 135;
    const pA = { x: ax + rayLen * Math.cos(radA), y: ay - rayLen * Math.sin(radA) };
    const pB = { x: bx - rayLen * Math.cos(radB), y: by - rayLen * Math.sin(radB) };

    return (
      <Stage title={`Invalid angle sum: ∠A + ∠B = ${sum}° ≥ 180°`}>
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#334155" strokeWidth="2.8" />
        <line x1={ax} y1={ay} x2={pA.x} y2={pA.y} stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
        <line x1={bx} y1={by} x2={pB.x} y2={pB.y} stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
        <AngleArc vertex={{ x: ax, y: ay }} p1={{ x: bx, y: by }} p2={pA} r={24} color="#e11d48" ticks={1} label={`${degA}°`} />
        <AngleArc vertex={{ x: bx, y: by }} p1={{ x: ax, y: ay }} p2={pB} r={24} color="#e11d48" ticks={2} label={`${degB}°`} />
        <circle cx={ax} cy={ay} r="4" fill="#334155" />
        <circle cx={bx} cy={by} r="4" fill="#334155" />
        <text x={ax - 14} y={ay + 14} className="fill-slate-900 text-[12px] font-extrabold">A</text>
        <text x={bx + 10} y={by + 14} className="fill-slate-900 text-[12px] font-extrabold">B</text>
        <text x={320} y={276} textAnchor="middle" className="fill-rose-700 text-[12px] font-extrabold">
          {`Rays diverge or stay parallel (${degA}° + ${degB}° = ${sum}° ≥ 180°)`}
        </text>
        <Caption x={320} y={316} tone="amber">Reduce ∠A or ∠B so that ∠A + ∠B &lt; 180°</Caption>
      </Stage>
    );
  }

  const anglesMatch = Math.abs(degA - degD) < 1e-6 && Math.abs(degB - degE) < 1e-6;
  const { p1, p2 } = fitTwoTriangles(
    tri1,
    tri2,
    { x: 46, y: 52, w: 230, h: 162 },
    { x: 334, y: 52, w: 256, h: 162 },
    34,
  );

  const ratioBase = formatRatio(base1, base2);
  const ratioBC = formatNum(tri1.sides.BC / tri2.sides.BC, 2);
  const ratioCA = formatNum(tri1.sides.CA / tri2.sides.CA, 2);

  return (
    <Stage title={anglesMatch ? 'AA Similarity: Two equal angles force the third angle equal' : 'Angle Mismatch: Third angles differ, triangles are NOT similar'}>
      <TriangleFigure
        A={p1.A}
        B={p1.B}
        C={p1.C}
        labels={['A', 'B', 'C']}
        fill="#f0fdfa"
        stroke="#0f766e"
        angleArcs={[
          { ticks: 1, color: '#0f766e', r: 17, label: `${degA}°` },
          { ticks: 2, color: '#b45309', r: 17, label: `${degB}°` },
          showThird > 0.4 ? { ticks: 3, color: '#4338ca', r: 17, label: `${formatNum(tri1.degC, 0)}°` } : null,
        ]}
        sideLabels={{
          AB: formatNum(tri1.sides.AB, 1),
          BC: formatNum(tri1.sides.BC, 1),
          CA: formatNum(tri1.sides.CA, 1),
        }}
      />

      <TriangleFigure
        A={p2.A}
        B={p2.B}
        C={p2.C}
        labels={['D', 'E', 'F']}
        fill={anglesMatch ? '#fffbeb' : '#fff1f2'}
        stroke={anglesMatch ? '#0f766e' : '#e11d48'}
        angleArcs={[
          { ticks: 1, color: '#0f766e', r: 17, label: `${degD}°` },
          { ticks: 2, color: anglesMatch ? '#b45309' : '#e11d48', r: 17, label: `${degE}°` },
          showThird > 0.4
            ? { ticks: 3, color: anglesMatch ? '#4338ca' : '#e11d48', r: 17, label: `${formatNum(tri2.degC, 0)}°` }
            : null,
        ]}
        sideLabels={[
          formatNum(tri2.sides.AB, 1),
          formatNum(tri2.sides.BC, 1),
          formatNum(tri2.sides.CA, 1),
        ]}
      />

      <line x1="48" y1="238" x2="592" y2="238" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={showThird}>
        <text x="175" y="266" textAnchor="middle" className="fill-indigo-700 text-[11.5px] font-bold">
          {`∠C = 180° − ${degA}° − ${degB}° = ${formatNum(tri1.degC, 0)}°`}
        </text>
        <text
          x="465"
          y="266"
          textAnchor="middle"
          className={`text-[11.5px] font-bold ${anglesMatch ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {anglesMatch
            ? `∠F = ${formatNum(tri2.degC, 0)}° = ∠C  (AAA holds)`
            : `∠E = ${degE}° ≠ ${degB}°  ⇒  ∠F = ${formatNum(tri2.degC, 0)}° ≠ ∠C`}
        </text>
      </g>

      <g opacity={showRatios}>
        <text x="320" y="300" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-bold">
          {anglesMatch
            ? `AB/DE = BC/EF = CA/FD = ${ratioBase}`
            : `AB/DE = ${ratioBase}, BC/EF = ${ratioBC}, CA/FD = ${ratioCA}`}
        </text>
        <Caption x={320} y={334} tone={anglesMatch ? 'teal' : 'amber'}>
          {anglesMatch ? 'Similar by AA (AAA)' : 'Not Similar — corresponding angles do not match'}
        </Caption>
      </g>
    </Stage>
  );
}

export function Sim11SssLab({ preset = 'sim368', values = {} }) {
  const defaults = {
    sim368: { a1: 3, b1: 6, c1: 8, a2: 4.5, b2: 9, c2: 12 },
    sim456: { a1: 4, b1: 5, c1: 6, a2: 8, b2: 10, c2: 12 },
    degen: { a1: 2, b1: 3, c1: 5, a2: 4, b2: 6, c2: 10 },
    explore: { a1: 4, b1: 5, c1: 6 },
  };
  const cfg = defaults[preset] || defaults.sim368;
  const a1 = values.a1 ?? cfg.a1;
  const b1 = values.b1 ?? cfg.b1;
  const c1 = values.c1 ?? cfg.c1;
  const k = values.k ?? (preset === 'sim456' || preset === 'degen' ? 2 : 1.5);
  const a2 = preset === 'explore' ? a1 * k : (values.a2 ?? a1 * k);
  const b2 = preset === 'explore' ? b1 * k : (values.b2 ?? b1 * k);
  const c2 = preset === 'explore' ? (values.c2Override ?? c1 * k) : (values.c2 ?? c1 * k);
  const progress = values.progress ?? 100;

  const showRatios = 0.25 + 0.75 * span(progress, 35, 70);
  const showAngles = 0.25 + 0.75 * span(progress, 70, 100);

  const tri1 = solveSSS(a1, b1, c1, { x: 0, y: 0 }, 0);
  const tri2 = solveSSS(a2, b2, c2, { x: 0, y: 0 }, 0);

  if (!tri1.valid || !tri2.valid) {
    const fail1 = !tri1.valid;
    const fail2 = !tri2.valid;
    const sum1 = a1 + b1;
    const sum2 = a2 + b2;
    const validLeftPts = tri1.valid
      ? fitSingleTriangle(tri1, { x: 48, y: 52, w: 224, h: 158 }, 24)
      : null;
    const validRightPts = tri2.valid
      ? fitSingleTriangle(tri2, { x: 338, y: 52, w: 252, h: 158 }, 24)
      : null;

    return (
      <Stage title="Triangle Inequality Check: Any two sides must sum strictly greater than the third">
        {validLeftPts ? (
          <TriangleFigure
            A={validLeftPts.A}
            B={validLeftPts.B}
            C={validLeftPts.C}
            labels={['A', 'B', 'C']}
            fill="#f0fdfa"
            stroke="#0f766e"
            sideLabels={{ AB: formatNum(c1, 1), BC: formatNum(a1, 1), CA: formatNum(b1, 1) }}
            angleArcs={[
              { ticks: 1, color: '#0f766e', r: 16, label: `${formatNum(tri1.angles.A, 1)}°` },
              { ticks: 2, color: '#b45309', r: 16, label: `${formatNum(tri1.angles.B, 1)}°` },
              { ticks: 3, color: '#4338ca', r: 16, label: `${formatNum(tri1.angles.C, 1)}°` },
            ]}
          />
        ) : (
          <g transform="translate(55, 138)">
            <line x1="0" y1="0" x2="210" y2="0" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="0" y1="-6" x2={Math.min(210, (b1 / c1) * 210)} y2="-6" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
            <line x1={Math.max(0, 210 - (a1 / c1) * 210)} y1="-6" x2="210" y2="-6" stroke="#4338ca" strokeWidth="3" strokeLinecap="round" />
            <circle cx="0" cy="0" r="4.5" fill="#0f172a" />
            <circle cx={(b1 / c1) * 210} cy="-6" r="4" fill="#e11d48" />
            <circle cx="210" cy="0" r="4.5" fill="#0f172a" />
            <text x="0" y="18" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold">A</text>
            <text x="210" y="18" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold">B</text>
            <text x={(b1 / c1) * 210} y="-28" textAnchor="middle" className="fill-rose-700 text-[11px] font-extrabold">C (flat)</text>
            <text x="105" y="22" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">{`AB = ${formatNum(c1, 1)}`}</text>
            <text x={Math.min(210, (b1 / c1) * 210) / 2} y="-14" textAnchor="middle" className="fill-amber-800 text-[10px] font-bold">{formatNum(b1, 1)}</text>
            <text x={(Math.max(0, 210 - (a1 / c1) * 210) + 210) / 2} y="-14" textAnchor="middle" className="fill-indigo-800 text-[10px] font-bold">{formatNum(a1, 1)}</text>
          </g>
        )}

        {validRightPts ? (
          <TriangleFigure
            A={validRightPts.A}
            B={validRightPts.B}
            C={validRightPts.C}
            labels={['D', 'E', 'F']}
            fill="#fffbeb"
            stroke="#0f766e"
            sideLabels={[formatNum(c2, 1), formatNum(a2, 1), formatNum(b2, 1)]}
          />
        ) : (
          <g transform="translate(345, 138)">
            <line x1="0" y1="0" x2="240" y2="0" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="0" y1="-6" x2={Math.min(240, (b2 / c2) * 240)} y2="-6" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
            <line x1={Math.max(0, 240 - (a2 / c2) * 240)} y1="-6" x2="240" y2="-6" stroke="#4338ca" strokeWidth="3" strokeLinecap="round" />
            <circle cx="0" cy="0" r="4.5" fill="#0f172a" />
            <circle cx="240" cy="0" r="4.5" fill="#0f172a" />
            <text x="0" y="18" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold">D</text>
            <text x="240" y="18" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold">E</text>
            <text x="120" y="-28" textAnchor="middle" className="fill-rose-700 text-[11px] font-extrabold">
              {`F cannot close (${formatNum(a2, 1)} + ${formatNum(b2, 1)} ≤ ${formatNum(c2, 1)})`}
            </text>
            <text x="120" y="22" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">{`DE = ${formatNum(c2, 1)}`}</text>
            <text x={Math.min(240, (b2 / c2) * 240) / 2} y="-14" textAnchor="middle" className="fill-amber-800 text-[10px] font-bold">{formatNum(b2, 1)}</text>
            <text x={(Math.max(0, 240 - (a2 / c2) * 240) + 240) / 2} y="-14" textAnchor="middle" className="fill-indigo-800 text-[10px] font-bold">{formatNum(a2, 1)}</text>
          </g>
        )}

        <line x1="48" y1="226" x2="592" y2="226" stroke="#e2e8f0" strokeWidth="1" />

        <text
          x="175"
          y="258"
          textAnchor="middle"
          className={`text-[11px] font-bold ${fail1 ? 'fill-rose-700' : 'fill-teal-700'}`}
        >
          {fail1 ? `Check: ${a1} + ${b1} = ${sum1} ≯ ${c1} (area = 0)` : `△ABC valid (${a1}, ${b1}, ${c1})`}
        </text>
        <text
          x="465"
          y="258"
          textAnchor="middle"
          className={`text-[11px] font-bold ${fail2 ? 'fill-rose-700' : 'fill-teal-700'}`}
        >
          {fail2 ? `Check: ${formatNum(a2, 1)} + ${formatNum(b2, 1)} = ${formatNum(sum2, 1)} ≤ ${formatNum(c2, 1)}` : `△DEF valid (${formatNum(a2, 1)}, ${formatNum(b2, 1)}, ${formatNum(c2, 1)})`}
        </text>
        <Caption x={320} y={306} tone="amber">
          Invalid / Degenerate: Triangle inequality fails — cannot close △
        </Caption>
      </Stage>
    );
  }

  const r1 = c1 / c2;
  const r2 = a1 / a2;
  const r3 = b1 / b2;
  const allEqual = Math.abs(r1 - r2) < 1e-3 && Math.abs(r2 - r3) < 1e-3;

  const { p1, p2 } = fitTwoTriangles(
    tri1,
    tri2,
    { x: 48, y: 52, w: 224, h: 158 },
    { x: 338, y: 52, w: 252, h: 158 },
    24,
  );

  return (
    <Stage title={allEqual ? 'SSS Similarity: Equal 3 side ratios force all 3 angles equal' : 'Side Ratios Mismatch: Triangles are NOT similar'}>
      <TriangleFigure
        A={p1.A}
        B={p1.B}
        C={p1.C}
        labels={['A', 'B', 'C']}
        fill="#f0fdfa"
        stroke="#0f766e"
        sideLabels={{ AB: formatNum(c1, 1), BC: formatNum(a1, 1), CA: formatNum(b1, 1) }}
        angleArcs={
          showAngles > 0.4
            ? [
                { ticks: 1, color: '#0f766e', r: 16, label: `${formatNum(tri1.angles.A, 1)}°` },
                { ticks: 2, color: '#b45309', r: 16, label: `${formatNum(tri1.angles.B, 1)}°` },
                { ticks: 3, color: '#4338ca', r: 16, label: `${formatNum(tri1.angles.C, 1)}°` },
              ]
            : undefined
        }
      />

      <TriangleFigure
        A={p2.A}
        B={p2.B}
        C={p2.C}
        labels={['D', 'E', 'F']}
        fill={allEqual ? '#fffbeb' : '#fff1f2'}
        stroke={allEqual ? '#0f766e' : '#e11d48'}
        sideLabels={[formatNum(c2, 1), formatNum(a2, 1), formatNum(b2, 1)]}
        angleArcs={
          showAngles > 0.4
            ? [
                { ticks: 1, color: allEqual ? '#0f766e' : '#e11d48', r: 16, label: `${formatNum(tri2.angles.A, 1)}°` },
                { ticks: 2, color: allEqual ? '#b45309' : '#e11d48', r: 16, label: `${formatNum(tri2.angles.B, 1)}°` },
                { ticks: 3, color: allEqual ? '#4338ca' : '#e11d48', r: 16, label: `${formatNum(tri2.angles.C, 1)}°` },
              ]
            : undefined
        }
      />

      <line x1="48" y1="238" x2="592" y2="238" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={showRatios}>
        <text
          x="120"
          y="264"
          textAnchor="middle"
          className={`text-[11px] font-bold ${allEqual ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {`AB/DE = ${formatNum(c1, 1)}/${formatNum(c2, 1)} = ${formatRatio(c1, c2)}`}
        </text>
        <text x="320" y="264" textAnchor="middle" className="fill-teal-700 text-[11px] font-bold">
          {`BC/EF = ${formatNum(a1, 1)}/${formatNum(a2, 1)} = ${formatRatio(a1, a2)}`}
        </text>
        <text x="520" y="264" textAnchor="middle" className="fill-teal-700 text-[11px] font-bold">
          {`CA/FD = ${formatNum(b1, 1)}/${formatNum(b2, 1)} = ${formatRatio(b1, b2)}`}
        </text>
      </g>

      <g opacity={showAngles}>
        <text
          x="320"
          y="298"
          textAnchor="middle"
          className={`text-[11.5px] font-bold ${allEqual ? 'fill-indigo-700' : 'fill-amber-700'}`}
        >
          {allEqual ? 'All 3 angles match automatically!' : `DE ratio (${formatNum(r1, 2)}) ≠ BC/EF (${formatNum(r2, 2)})`}
        </text>
        <Caption x={320} y={334} tone={allEqual ? 'teal' : 'amber'}>
          {allEqual ? 'Similar by SSS' : 'Not Similar (Ratios ≠)'}
        </Caption>
      </g>
    </Stage>
  );
}

export function Sim12SasLab({ preset = 'sas2450', values = {} }) {
  const defaults = {
    sas2450: { ab: 2, ac: 4, de: 3, df: 6, degA: 50, degD: 50 },
    sas3540: { ab: 3, ac: 5, de: 6, df: 10, degA: 40, degD: 40 },
    mismatch60: { ab: 3, ac: 5, de: 6, df: 10, degA: 40, degD: 60 },
    explore: { ab: 2, ac: 4, degA: 50, degD: 50 },
  };
  const cfg = defaults[preset] || defaults.sas2450;
  const ab = values.ab ?? cfg.ab;
  const ac = values.ac ?? cfg.ac;
  const k = values.k ?? (preset === 'sas3540' || preset === 'mismatch60' ? 2 : 1.5);
  const de = preset === 'explore' ? ab * k : (values.de ?? ab * k);
  const df = preset === 'explore' ? ac * k : (values.df ?? ac * k);
  const degA = values.degA ?? cfg.degA;
  const degD = values.degD ?? cfg.degD;
  const progress = values.progress ?? 100;

  const showIncluded = 0.25 + 0.75 * span(progress, 30, 65);
  const showClose = span(progress, 65, 100);

  const tri1 = solveSAS(ab, degA, ac, { x: 0, y: 0 });
  const tri2 = solveSAS(de, degD, df, { x: 0, y: 0 });

  if (!tri1.valid || !tri2.valid) {
    return (
      <Stage title="SAS Similarity Constructor">
        <Caption x={320} y={180} tone="amber">Invalid arm length or included angle (0° &lt; ∠ &lt; 180°)</Caption>
      </Stage>
    );
  }

  const anglesEqual = Math.abs(degA - degD) < 1e-4;
  const ratiosEqual = Math.abs(ab / de - ac / df) < 1e-4;
  const isSimilar = anglesEqual && ratiosEqual;

  const { p1, p2 } = fitTwoTriangles(
    tri1,
    tri2,
    { x: 48, y: 52, w: 224, h: 162 },
    { x: 338, y: 52, w: 252, h: 162 },
    26,
  );

  const c1 = { x: (p1.A.x + p1.B.x + p1.C.x) / 3, y: (p1.A.y + p1.B.y + p1.C.y) / 3 };
  const c2 = { x: (p2.A.x + p2.B.x + p2.C.x) / 3, y: (p2.A.y + p2.B.y + p2.C.y) / 3 };

  const labelPos = (pt, cen) => {
    const dx = pt.x - cen.x;
    const dy = pt.y - cen.y;
    const len = Math.hypot(dx, dy) || 1;
    return { x: pt.x + (dx / len) * 14, y: pt.y + (dy / len) * 14 };
  };

  return (
    <Stage title={isSimilar ? 'SAS Similarity: Proportional arms & equal included angle' : 'Included Angles Differ: SAS condition fails'}>
      {/* Left triangle △ABC */}
      <polygon
        points={`${p1.A.x},${p1.A.y} ${p1.B.x},${p1.B.y} ${p1.C.x},${p1.C.y}`}
        fill="#f0fdfa"
        fillOpacity={0.25 + 0.45 * showClose}
        stroke="none"
      />
      <line
        x1={p1.B.x}
        y1={p1.B.y}
        x2={p1.C.x}
        y2={p1.C.y}
        stroke="#64748b"
        strokeWidth="2"
        strokeDasharray={showClose < 0.8 ? '5 4' : undefined}
        opacity={0.35 + 0.65 * showClose}
      />
      <line x1={p1.A.x} y1={p1.A.y} x2={p1.B.x} y2={p1.B.y} stroke="#0f766e" strokeWidth="3.2" strokeLinecap="round" />
      <line x1={p1.A.x} y1={p1.A.y} x2={p1.C.x} y2={p1.C.y} stroke="#4338ca" strokeWidth="3.2" strokeLinecap="round" />

      <g opacity={showIncluded}>
        <AngleArc vertex={p1.A} p1={p1.B} p2={p1.C} r={22} color="#0f766e" ticks={1} label={`${degA}°`} />
      </g>

      <EdgeLabel p1={p1.A} p2={p1.B} centroid={c1} text={formatNum(ab, 1)} color="#0f766e" />
      <EdgeLabel p1={p1.A} p2={p1.C} centroid={c1} text={formatNum(ac, 1)} color="#4338ca" />
      {showClose > 0.5 && (
        <EdgeLabel p1={p1.B} p2={p1.C} centroid={c1} text={formatNum(dist(tri1.B, tri1.C), 2)} color="#475569" />
      )}

      {[
        { pt: p1.A, lbl: 'A', col: '#0f766e', r: 5 },
        { pt: p1.B, lbl: 'B', col: '#0f766e', r: 3.6 },
        { pt: p1.C, lbl: 'C', col: '#4338ca', r: 3.6 },
      ].map(({ pt, lbl, col, r }) => {
        const lp = labelPos(pt, c1);
        return (
          <g key={`l-${lbl}`}>
            <circle cx={pt.x} cy={pt.y} r={r} fill={col} stroke="#ffffff" strokeWidth="1.4" />
            <text x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="central" className="fill-slate-900 text-[11px] font-extrabold">
              {lbl}
            </text>
          </g>
        );
      })}

      {/* Right triangle △DEF */}
      <polygon
        points={`${p2.A.x},${p2.A.y} ${p2.B.x},${p2.B.y} ${p2.C.x},${p2.C.y}`}
        fill={isSimilar ? '#fffbeb' : '#fff1f2'}
        fillOpacity={0.25 + 0.45 * showClose}
        stroke="none"
      />
      <line
        x1={p2.B.x}
        y1={p2.B.y}
        x2={p2.C.x}
        y2={p2.C.y}
        stroke={isSimilar ? '#64748b' : '#e11d48'}
        strokeWidth="2"
        strokeDasharray={showClose < 0.8 ? '5 4' : undefined}
        opacity={0.35 + 0.65 * showClose}
      />
      <line x1={p2.A.x} y1={p2.A.y} x2={p2.B.x} y2={p2.B.y} stroke="#0f766e" strokeWidth="3.2" strokeLinecap="round" />
      <line x1={p2.A.x} y1={p2.A.y} x2={p2.C.x} y2={p2.C.y} stroke="#4338ca" strokeWidth="3.2" strokeLinecap="round" />

      <g opacity={showIncluded}>
        <AngleArc
          vertex={p2.A}
          p1={p2.B}
          p2={p2.C}
          r={22}
          color={anglesEqual ? '#0f766e' : '#e11d48'}
          ticks={1}
          label={`${degD}°`}
        />
      </g>

      <EdgeLabel p1={p2.A} p2={p2.B} centroid={c2} text={formatNum(de, 1)} color="#0f766e" />
      <EdgeLabel p1={p2.A} p2={p2.C} centroid={c2} text={formatNum(df, 1)} color="#4338ca" />
      {showClose > 0.5 && (
        <EdgeLabel p1={p2.B} p2={p2.C} centroid={c2} text={formatNum(dist(tri2.B, tri2.C), 2)} color={isSimilar ? '#475569' : '#e11d48'} />
      )}

      {[
        { pt: p2.A, lbl: 'D', col: anglesEqual ? '#0f766e' : '#e11d48', r: 5 },
        { pt: p2.B, lbl: 'E', col: '#0f766e', r: 3.6 },
        { pt: p2.C, lbl: 'F', col: '#4338ca', r: 3.6 },
      ].map(({ pt, lbl, col, r }) => {
        const lp = labelPos(pt, c2);
        return (
          <g key={`r-${lbl}`}>
            <circle cx={pt.x} cy={pt.y} r={r} fill={col} stroke="#ffffff" strokeWidth="1.4" />
            <text x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="central" className="fill-slate-900 text-[11px] font-extrabold">
              {lbl}
            </text>
          </g>
        );
      })}

      <line x1="48" y1="238" x2="592" y2="238" stroke="#e2e8f0" strokeWidth="1" />

      <text x="175" y="264" textAnchor="middle" className="fill-teal-700 text-[11.5px] font-bold">
        {`AB/DE = ${formatRatio(ab, de)}  &  AC/DF = ${formatRatio(ac, df)}`}
      </text>
      <g opacity={showIncluded}>
        <text
          x="465"
          y="264"
          textAnchor="middle"
          className={`text-[11.5px] font-bold ${anglesEqual ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {`Included ∠A = ${degA}°  ${anglesEqual ? '=' : '≠'}  ∠D = ${degD}°`}
        </text>
      </g>

      <g opacity={0.35 + 0.65 * showClose}>
        <text x="320" y="298" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-bold">
          {`Closing ratio BC/EF = ${formatNum(tri1.thirdSide / tri2.thirdSide, 2)}`}
        </text>
        <Caption x={320} y={334} tone={isSimilar ? 'teal' : 'amber'}>
          {isSimilar ? 'Similar by SAS' : 'Included Angles Differ — Not Similar'}
        </Caption>
      </g>
    </Stage>
  );
}
