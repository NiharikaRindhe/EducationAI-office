import {
  altitudeFoot,
  dist,
  formatFrac,
  formatNum,
  formatRatio,
  lerpPt,
  makeFrac,
  midpoint,
  rotatePt,
  span,
} from '../trMath';
import {
  AngleArc,
  Caption,
  ParallelTick,
  RightAngleMark,
  Stage,
  TriangleFigure,
} from './trKit';

function regularSquarePts(cx, cy, sidePx, rotDeg = 0) {
  const half = sidePx / 2;
  const center = { x: cx, y: cy };
  const raw = [
    { x: cx - half, y: cy + half },
    { x: cx + half, y: cy + half },
    { x: cx + half, y: cy - half },
    { x: cx - half, y: cy - half },
  ];
  return rotDeg ? raw.map((pt) => rotatePt(pt, center, rotDeg)) : raw;
}

function equilateralTriPts(cx, cy, sidePx, rotDeg = 0) {
  const h = (Math.sqrt(3) / 2) * sidePx;
  const center = { x: cx, y: cy };
  const raw = [
    { x: cx, y: cy - (2 / 3) * h },
    { x: cx - sidePx / 2, y: cy + (1 / 3) * h },
    { x: cx + sidePx / 2, y: cy + (1 / 3) * h },
  ];
  return rotDeg ? raw.map((pt) => rotatePt(pt, center, rotDeg)) : raw;
}

function ptsToStr(pts) {
  return pts.map((p) => `${p.x},${p.y}`).join(' ');
}

const SIM01_DEFAULTS = {
  circles24: { shapeIdx: 1, base: 2, k: 2, rot: 0 },
  squares33: { shapeIdx: 2, base: 3, k: 1, rot: 0 },
  triEq: { shapeIdx: 3, base: 3, k: 5 / 3, rot: 25 },
  explore: { shapeIdx: 2, base: 3, k: 1.5, rot: 30 },
};

function renderSim01Shape({ shapeIdx, cx, cy, sizePx, rotDeg, stroke, fill, dashed = false, showMarks = true }) {
  if (shapeIdx === 1) {
    return (
      <g>
        <circle
          cx={cx}
          cy={cy}
          r={sizePx}
          fill={fill}
          fillOpacity={dashed ? 0.08 : 0.22}
          stroke={stroke}
          strokeWidth={dashed ? 2 : 2.4}
          strokeDasharray={dashed ? '5 4' : undefined}
        />
        <circle cx={cx} cy={cy} r="2.6" fill={stroke} />
        {!dashed && (
          <line
            x1={cx}
            y1={cy}
            x2={cx + sizePx * Math.cos((rotDeg * Math.PI) / 180)}
            y2={cy + sizePx * Math.sin((rotDeg * Math.PI) / 180)}
            stroke={stroke}
            strokeWidth="1.6"
            strokeDasharray="3 2"
          />
        )}
      </g>
    );
  }

  if (shapeIdx === 2) {
    const pts = regularSquarePts(cx, cy, sizePx, rotDeg);
    return (
      <g>
        <polygon
          points={ptsToStr(pts)}
          fill={fill}
          fillOpacity={dashed ? 0.08 : 0.22}
          stroke={stroke}
          strokeWidth={dashed ? 2 : 2.4}
          strokeDasharray={dashed ? '5 4' : undefined}
          strokeLinejoin="round"
        />
        {showMarks && !dashed && (
          <>
            <RightAngleMark vertex={pts[0]} p1={pts[1]} p2={pts[3]} size={8} color={stroke} />
            <RightAngleMark vertex={pts[2]} p1={pts[3]} p2={pts[1]} size={8} color={stroke} />
          </>
        )}
      </g>
    );
  }

  const pts = equilateralTriPts(cx, cy, sizePx, rotDeg);
  return (
    <g>
      <polygon
        points={ptsToStr(pts)}
        fill={fill}
        fillOpacity={dashed ? 0.08 : 0.22}
        stroke={stroke}
        strokeWidth={dashed ? 2 : 2.4}
        strokeDasharray={dashed ? '5 4' : undefined}
        strokeLinejoin="round"
      />
      {showMarks && !dashed && (
        <>
          <AngleArc vertex={pts[0]} p1={pts[1]} p2={pts[2]} r={13} color={stroke} ticks={1} />
          <AngleArc vertex={pts[1]} p1={pts[2]} p2={pts[0]} r={13} color={stroke} ticks={1} />
          <AngleArc vertex={pts[2]} p1={pts[0]} p2={pts[1]} r={13} color={stroke} ticks={1} />
        </>
      )}
    </g>
  );
}

export function Sim01SimilarCongruent({ preset = 'circles24', values = {} }) {
  const def = SIM01_DEFAULTS[preset] || SIM01_DEFAULTS.circles24;
  const exploring = preset === 'explore';
  const progress = values.progress ?? 100;

  const shapeIdx = Math.round(values.shapeIdx ?? def.shapeIdx);
  const base = values.base ?? (exploring && shapeIdx === 1 ? 2 : def.base);
  const k = values.k ?? def.k;
  const rot = values.rot ?? def.rot;

  const copyFade = exploring ? 1 : 0.25 + 0.75 * span(progress, 0, 35);
  const overlayFade = exploring ? 1 : 0.25 + 0.75 * span(progress, 30, 70);
  const classifyFade = exploring ? 1 : 0.25 + 0.75 * span(progress, 65, 100);
  const overlayRot = exploring ? rot : rot * (1 - span(progress, 35, 80));

  const scaledVal = base * k;
  const maxMeasure = Math.max(base, scaledVal);
  const pxPerUnit = shapeIdx === 1
    ? Math.min(13.5, 56 / maxMeasure)
    : Math.min(16, 86 / maxMeasure);

  const refSizePx = base * pxPerUnit;
  const copySizePx = scaledVal * pxPerUnit;
  const isCongruent = Math.abs(k - 1) < 1e-6;
  const kFrac = makeFrac(k, 1);
  const kLabel = kFrac ? formatFrac(kFrac) : formatNum(k);
  const dimSymbol = shapeIdx === 1 ? 'r' : 's';
  const shapeName = shapeIdx === 1 ? 'Circles' : shapeIdx === 2 ? 'Squares' : 'Equilateral Δ';
  const angleNote = shapeIdx === 1 ? '360° circular symmetry' : shapeIdx === 2 ? 'All angles 90°' : 'All angles 60°';

  const stageTitle = isCongruent
    ? `${shapeName}: k = 1  ⇒  Same shape AND same size (Congruent)`
    : `${shapeName}: k = ${kLabel}  ⇒  Same shape, scaled size (Similar only)`;

  return (
    <Stage title={stageTitle}>
      <text x="102" y="54" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
        Reference (1×)
      </text>
      {renderSim01Shape({
        shapeIdx,
        cx: 102,
        cy: 152,
        sizePx: refSizePx,
        rotDeg: 0,
        stroke: '#0f766e',
        fill: '#0d9488',
      })}
      <text x="102" y="246" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {`${dimSymbol}₁ = ${formatNum(base)} cm`}
      </text>

      <line x1="196" y1="48" x2="196" y2="258" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={copyFade}>
        <text x="298" y="54" textAnchor="middle" className="fill-amber-800 text-[11px] font-bold">
          {`Copy (×${kLabel}, rot ${formatNum(rot, 0)}°)`}
        </text>
        {renderSim01Shape({
          shapeIdx,
          cx: 298,
          cy: 152,
          sizePx: copySizePx,
          rotDeg: rot,
          stroke: '#b45309',
          fill: '#f59e0b',
        })}
        <text x="298" y="246" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
          {`${dimSymbol}₂ = ${formatNum(scaledVal)} cm`}
        </text>
      </g>

      <line x1="404" y1="48" x2="404" y2="258" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={overlayFade}>
        <text x="516" y="54" textAnchor="middle" className="fill-indigo-800 text-[11px] font-bold">
          Dashed Overlay Alignment
        </text>
        {renderSim01Shape({
          shapeIdx,
          cx: 516,
          cy: 152,
          sizePx: copySizePx,
          rotDeg: overlayRot,
          stroke: '#b45309',
          fill: '#f59e0b',
          showMarks: false,
        })}
        {renderSim01Shape({
          shapeIdx,
          cx: 516,
          cy: 152,
          sizePx: refSizePx,
          rotDeg: 0,
          stroke: '#0f766e',
          fill: '#0d9488',
          dashed: true,
          showMarks: false,
        })}
        <text x="516" y="246" textAnchor="middle" className="fill-indigo-800 text-[10.5px] font-bold">
          {isCongruent ? 'Exact boundary overlap (k = 1)' : `Concentric match (${dimSymbol}₂/${dimSymbol}₁ = ${kLabel})`}
        </text>
      </g>

      <line x1="28" y1="268" x2="612" y2="268" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={classifyFade}>
        <text x="118" y="298" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          {`Scale k = ${kLabel}`}
        </text>
        <text x="314" y="298" textAnchor="middle" className="fill-teal-700 text-[11px] font-bold">
          {angleNote}
        </text>
        <text
          x="512"
          y="298"
          textAnchor="middle"
          className={`text-[11.5px] font-extrabold ${isCongruent ? 'fill-teal-700' : 'fill-amber-700'}`}
        >
          {isCongruent ? 'Similar & Congruent' : 'Similar Only (k ≠ 1)'}
        </text>
      </g>

      <Caption x={320} y={336} tone={isCongruent ? 'teal' : 'amber'}>
        {isCongruent
          ? 'Congruent figures always have scale factor k = 1, so they are automatically similar.'
          : 'Same shape with k ≠ 1 gives similarity without congruence.'}
      </Caption>
    </Stage>
  );
}

const SIM02_DEFAULTS = {
  uniform15: { w: 4, h: 6, kw: 1.5, kh: 1.5 },
  shrink05: { w: 8, h: 12, kw: 0.5, kh: 0.5 },
  distort: { w: 8, h: 12, kw: 0.5, kh: 2 / 3 },
  explore: { w: 4, h: 6, kw: 1.5, kh: 1.5 },
};

function PhotoFrame({ cx, cy, wPx, hPx, baseWPx, baseHPx, wVal, hVal, tag, accent = '#0f766e', opacity = 1 }) {
  const x = cx - wPx / 2;
  const y = cy - hPx / 2;
  const sx = wPx / baseWPx;
  const sy = hPx / baseHPx;
  const pTL = { x, y };
  const pTR = { x: x + wPx, y };
  const pBL = { x, y: y + hPx };
  const pBR = { x: x + wPx, y: y + hPx };

  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={wPx} height={hPx} fill="#e0f2fe" stroke={accent} strokeWidth="2.4" rx="2" />
      <g transform={`translate(${x}, ${y}) scale(${sx}, ${sy})`}>
        <circle cx={baseWPx * 0.72} cy={baseHPx * 0.25} r={Math.min(baseWPx, baseHPx) * 0.14} fill="#f59e0b" />
        <polygon
          points={`0,${baseHPx * 0.8} ${baseWPx * 0.36},${baseHPx * 0.36} ${baseWPx * 0.74},${baseHPx * 0.8}`}
          fill="#0f766e"
          opacity="0.88"
        />
        <polygon
          points={`${baseWPx * 0.42},${baseHPx * 0.8} ${baseWPx * 0.72},${baseHPx * 0.44} ${baseWPx},${baseHPx * 0.8}`}
          fill="#14b8a6"
          opacity="0.85"
        />
        <rect x="0" y={baseHPx * 0.78} width={baseWPx} height={baseHPx * 0.22} fill="#86efac" />
      </g>
      <rect x={x} y={y} width={wPx} height={hPx} fill="none" stroke={accent} strokeWidth="2.4" rx="2" />
      <RightAngleMark vertex={pTL} p1={pTR} p2={pBL} size={8} color="#0f172a" />
      <RightAngleMark vertex={pBR} p1={pBL} p2={pTR} size={8} color="#0f172a" />

      <text x={cx} y={y - 7} textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        {`${tag}W = ${formatNum(wVal)}`}
      </text>
      <text
        x={x - 10}
        y={cy}
        textAnchor="end"
        dominantBaseline="central"
        className="fill-slate-800 text-[10.5px] font-bold"
      >
        {`${tag}H = ${formatNum(hVal)}`}
      </text>
    </g>
  );
}

export function Sim02ScalingPhoto({ preset = 'uniform15', values = {} }) {
  const def = SIM02_DEFAULTS[preset] || SIM02_DEFAULTS.uniform15;
  const exploring = preset === 'explore';
  const progress = values.progress ?? 100;

  const w1 = values.w ?? def.w;
  const h1 = values.h ?? def.h;
  const kw = values.kw ?? def.kw;
  const kh = values.kh ?? def.kh;
  const w2 = w1 * kw;
  const h2 = h1 * kh;

  const resizeFade = exploring ? 1 : 0.25 + 0.75 * span(progress, 15, 55);
  const checkFade = exploring ? 1 : 0.25 + 0.75 * span(progress, 55, 100);

  const maxW = Math.max(w1, w2);
  const maxH = Math.max(h1, h2);
  const pxPerUnit = Math.min(13.5, 128 / maxW, 134 / maxH);

  const w1Px = w1 * pxPerUnit;
  const h1Px = h1 * pxPerUnit;
  const w2Px = w2 * pxPerUnit;
  const h2Px = h2 * pxPerUnit;

  const uniform = Math.abs(kw - kh) < 1e-6;
  const rwLabel = formatRatio(w2, w1);
  const rhLabel = formatRatio(h2, h1);

  return (
    <Stage title="Photo Scaling: W′/W must equal H′/H for similarity (angles stay 90°)">
      <text x="128" y="54" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
        {`Original (${formatNum(w1)} × ${formatNum(h1)})`}
      </text>
      <PhotoFrame
        cx={136}
        cy={166}
        wPx={w1Px}
        hPx={h1Px}
        baseWPx={w1Px}
        baseHPx={h1Px}
        wVal={w1}
        hVal={h1}
        tag=""
        accent="#0f766e"
      />

      <line x1="244" y1="48" x2="244" y2="260" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={checkFade}>
        <text x="318" y="54" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          Scale Factors
        </text>
        <text x="318" y="96" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
          Width ratio
        </text>
        <text x="318" y="114" textAnchor="middle" className="fill-teal-700 text-[11.5px] font-extrabold">
          {`W′/W = ${rwLabel}`}
        </text>

        <text x="318" y="150" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
          Height ratio
        </text>
        <text
          x="318"
          y="168"
          textAnchor="middle"
          className={`text-[11.5px] font-extrabold ${uniform ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {`H′/H = ${rhLabel}`}
        </text>

        <line x1="274" y1="192" x2="362" y2="192" stroke="#e2e8f0" strokeWidth="1" />
        <text
          x="318"
          y="216"
          textAnchor="middle"
          className={`text-[11.5px] font-extrabold ${uniform ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {uniform ? `${rwLabel} = ${rhLabel}` : `${rwLabel} ≠ ${rhLabel}`}
        </text>
        <text x="318" y="236" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
          {uniform ? 'Sun stays circular' : 'Sun stretches into oval'}
        </text>
      </g>

      <line x1="392" y1="48" x2="392" y2="260" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={resizeFade}>
        <text
          x="510"
          y="54"
          textAnchor="middle"
          className={`text-[11px] font-bold ${uniform ? 'fill-teal-800' : 'fill-rose-700'}`}
        >
          {`Resized (${formatNum(w2)} × ${formatNum(h2)})`}
        </text>
        <PhotoFrame
          cx={518}
          cy={166}
          wPx={w2Px}
          hPx={h2Px}
          baseWPx={w1Px}
          baseHPx={h1Px}
          wVal={w2}
          hVal={h2}
          tag=""
          accent={uniform ? '#0f766e' : '#e11d48'}
        />
      </g>

      <line x1="28" y1="270" x2="612" y2="270" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={checkFade}>
        <text x="120" y="298" textAnchor="middle" className="fill-teal-700 text-[11px] font-bold">
          Angles: All 90°
        </text>
        <text
          x="318"
          y="298"
          textAnchor="middle"
          className={`text-[11px] font-bold ${uniform ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {`W′/W = ${rwLabel}  |  H′/H = ${rhLabel}`}
        </text>
        <text
          x="518"
          y="298"
          textAnchor="middle"
          className={`text-[11.5px] font-extrabold ${uniform ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {uniform ? 'Uniform / Similar' : 'Distorted / Not Similar'}
        </text>
      </g>

      <Caption x={320} y={336} tone={uniform ? 'teal' : 'amber'}>
        {uniform
          ? 'Both width and height scale by the same k, keeping the photo undistorted and similar.'
          : 'Unequal scale factors keep 90° corners yet break proportionality, distorting the photo.'}
      </Caption>
    </Stage>
  );
}

const SIM03_DEFAULTS = {
  ex13: { dCard: 1, dTable: 3, edge: 2 },
  ex25: { dCard: 2, dTable: 5, edge: 4 },
  explore: { dCard: 1, dTable: 3, edge: 2 },
};

export function Sim03LightShadow({ preset = 'ex13', values = {} }) {
  const def = SIM03_DEFAULTS[preset] || SIM03_DEFAULTS.ex13;
  const exploring = preset === 'explore';
  const progress = values.progress ?? 100;

  const dTable = Math.max(1.5, values.dTable ?? def.dTable);
  const dCard = Math.max(0.4, Math.min(dTable - 0.4, values.dCard ?? def.dCard));
  const edge = values.edge ?? def.edge;

  const k = dTable / dCard;
  const shadowEdge = edge * k;
  const kFrac = makeFrac(dTable, dCard);
  const kStr = kFrac ? formatFrac(kFrac) : formatNum(k);

  const raysFade = exploring ? 1 : 0.2 + 0.8 * span(progress, 15, 55);
  const shadowFade = exploring ? 1 : 0.25 + 0.75 * span(progress, 55, 100);

  const bulb = { x: 242, y: 66 };
  const yTable = 252;
  const yCard = bulb.y + (dCard / dTable) * (yTable - bulb.y);

  const rawShadowHalf = shadowEdge * 6.5;
  const fitScale = rawShadowHalf > 114 ? 114 / rawShadowHalf : 1;
  const shadowHalfPx = Math.max(24, rawShadowHalf * fitScale);
  const cardHalfPx = shadowHalfPx / k;

  const cL = { x: bulb.x - cardHalfPx, y: yCard };
  const cR = { x: bulb.x + cardHalfPx, y: yCard };
  const sL = { x: bulb.x - shadowHalfPx, y: yTable };
  const sR = { x: bulb.x + shadowHalfPx, y: yTable };

  const topCenter = { x: 511, y: 152 };
  const rawTopShadow = Math.max(46, Math.min(130, 34 + shadowEdge * 6.5));
  const topShadowPx = rawTopShadow;
  const topCardPx = Math.max(12, topShadowPx / k);

  return (
    <Stage title={`Light Projection: k = d_table / d_card = ${formatNum(dTable)} / ${formatNum(dCard)} = ${kStr}`}>
      <text x="202" y="50" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
        Side View (Point Source & Parallel Planes)
      </text>

      <polygon
        points={`${bulb.x},${bulb.y} ${sL.x},${sL.y} ${sR.x},${sR.y}`}
        fill="#fef08a"
        opacity={0.28 * raysFade}
      />

      <g opacity={raysFade}>
        <line x1={bulb.x} y1={bulb.y} x2={sL.x} y2={sL.y} stroke="#d97706" strokeWidth="1.6" strokeDasharray="5 3" />
        <line x1={bulb.x} y1={bulb.y} x2={sR.x} y2={sR.y} stroke="#d97706" strokeWidth="1.6" strokeDasharray="5 3" />
        <line x1={bulb.x} y1={bulb.y} x2={bulb.x} y2={yTable} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
      </g>

      <line x1="60" y1={bulb.y} x2="60" y2={yTable} stroke="#475569" strokeWidth="1.4" />
      <line x1="55" y1={bulb.y} x2="65" y2={bulb.y} stroke="#475569" strokeWidth="1.4" />
      <line x1="55" y1={yTable} x2="65" y2={yTable} stroke="#475569" strokeWidth="1.4" />
      <text x="54" y={(bulb.y + yTable) / 2} textAnchor="end" dominantBaseline="central" className="fill-slate-700 text-[10px] font-bold">
        {`d₂=${formatNum(dTable)}m`}
      </text>

      <line x1="106" y1={bulb.y} x2="106" y2={yCard} stroke="#b45309" strokeWidth="1.4" />
      <line x1="101" y1={bulb.y} x2="111" y2={bulb.y} stroke="#b45309" strokeWidth="1.4" />
      <line x1="101" y1={yCard} x2="111" y2={yCard} stroke="#b45309" strokeWidth="1.4" />
      <text x="100" y={(bulb.y + yCard) / 2} textAnchor="end" dominantBaseline="central" className="fill-amber-800 text-[10px] font-bold">
        {`d₁=${formatNum(dCard)}m`}
      </text>

      <line x1="116" y1={yTable} x2="374" y2={yTable} stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1={sL.x} y1={yTable} x2={sR.x} y2={yTable} stroke="#0f172a" strokeWidth="6" strokeLinecap="round" opacity={shadowFade} />
      <ParallelTick p1={{ x: 332, y: yTable }} p2={{ x: 368, y: yTable }} count={1} color="#475569" />
      <text x="358" y={yTable - 8} textAnchor="end" className="fill-slate-600 text-[9.5px] font-bold">
        Table
      </text>

      <line x1={cL.x} y1={yCard} x2={cR.x} y2={yCard} stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
      <ParallelTick p1={cL} p2={cR} count={1} color="#0f766e" />
      <text x={cR.x + 8} y={yCard + 3} className="fill-amber-800 text-[10px] font-bold">
        {`Card (${formatNum(edge)} cm)`}
      </text>

      <circle cx={bulb.x} cy={bulb.y} r="12" fill="#fef08a" opacity="0.65" />
      <circle cx={bulb.x} cy={bulb.y} r="6.5" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
      <text x={bulb.x + 14} y={bulb.y + 3} className="fill-amber-900 text-[10px] font-bold">
        O (Bulb)
      </text>

      <text x={bulb.x} y={yTable + 16} textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold" opacity={shadowFade}>
        {`Shadow width = ${formatNum(shadowEdge)} cm`}
      </text>

      <line x1="394" y1="46" x2="394" y2="272" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={shadowFade}>
        <text x="511" y="50" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
          Top View (Similar Polygons)
        </text>
        <rect
          x={topCenter.x - topShadowPx / 2}
          y={topCenter.y - topShadowPx / 2}
          width={topShadowPx}
          height={topShadowPx}
          fill="#334155"
          fillOpacity="0.16"
          stroke="#334155"
          strokeWidth="2"
          strokeDasharray="5 3"
          rx="2"
        />
        <RightAngleMark
          vertex={{ x: topCenter.x - topShadowPx / 2, y: topCenter.y - topShadowPx / 2 }}
          p1={{ x: topCenter.x + topShadowPx / 2, y: topCenter.y - topShadowPx / 2 }}
          p2={{ x: topCenter.x - topShadowPx / 2, y: topCenter.y + topShadowPx / 2 }}
          size={8}
          color="#334155"
        />
        <rect
          x={topCenter.x - topCardPx / 2}
          y={topCenter.y - topCardPx / 2}
          width={topCardPx}
          height={topCardPx}
          fill="#f59e0b"
          fillOpacity="0.35"
          stroke="#b45309"
          strokeWidth="2"
          rx="1"
        />
        <text x={topCenter.x} y={topCenter.y + topShadowPx / 2 + 16} textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          {`Shadow edge: ${formatNum(shadowEdge)} cm`}
        </text>
        <text x={topCenter.x} y={topCenter.y + topShadowPx / 2 + 32} textAnchor="middle" className="fill-amber-800 text-[10px] font-bold">
          {`Card edge: ${formatNum(edge)} cm (90° preserved)`}
        </text>
      </g>

      <line x1="28" y1="278" x2="612" y2="278" stroke="#e2e8f0" strokeWidth="1" />

      <text x="122" y="304" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
        {`d₁ = ${formatNum(dCard)} m, d₂ = ${formatNum(dTable)} m`}
      </text>
      <text x="320" y="304" textAnchor="middle" className="fill-teal-700 text-[11.5px] font-extrabold" opacity={shadowFade}>
        {`Scale k = d₂/d₁ = ${kStr}`}
      </text>
      <text x="518" y="304" textAnchor="middle" className="fill-amber-800 text-[11.5px] font-extrabold" opacity={shadowFade}>
        {`Shadow = ${formatNum(shadowEdge)} cm`}
      </text>

      <Caption x={320} y={338} tone="teal">
        Ideal point source + parallel planes make the shadow similar to the cardboard with scale k = d_table / d_card.
      </Caption>
    </Stage>
  );
}

const SIM04_DEFAULTS = {
  sqVsRect: { w1: 4, h1: 4, angle1: 90, w2: 4, h2: 6, angle2: 90 },
  sqVsRhomb: { w1: 3, h1: 3, angle1: 90, w2: 3, h2: 3, angle2: 60 },
  rectSim: { w1: 2, h1: 3, angle1: 90, w2: 6, h2: 9, angle2: 90 },
  explore: { w1: 4, h1: 4, angle1: 90, w2: 4, h2: 4, angle2: 60 },
};

function buildQuadPts(cx, cy, w, h, angleDeg, pxPerUnit) {
  const rad = (angleDeg * Math.PI) / 180;
  const dx = h * pxPerUnit * Math.cos(rad);
  const dy = h * pxPerUnit * Math.sin(rad);
  const wPx = w * pxPerUnit;
  const totalW = wPx + dx;
  const x0 = cx - totalW / 2;
  const y0 = cy + dy / 2;

  const P0 = { x: x0, y: y0 };
  const P1 = { x: x0 + wPx, y: y0 };
  const P2 = { x: x0 + wPx + dx, y: y0 - dy };
  const P3 = { x: x0 + dx, y: y0 - dy };
  return [P0, P1, P2, P3];
}

function QuadCardFigure({ cx, cy, w, h, angleDeg, pxPerUnit, stroke, fill, labels, showAngles }) {
  const pts = buildQuadPts(cx, cy, w, h, angleDeg, pxPerUnit);
  const [P0, P1, P2, P3] = pts;
  const isRight = Math.abs(angleDeg - 90) < 1e-6;
  const botMid = midpoint(P0, P1);
  const leftMid = midpoint(P0, P3);

  return (
    <g>
      <polygon
        points={ptsToStr(pts)}
        fill={fill}
        fillOpacity="0.18"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {showAngles && (isRight ? (
        <>
          <RightAngleMark vertex={P0} p1={P1} p2={P3} size={9} color={stroke} />
          <RightAngleMark vertex={P1} p1={P0} p2={P2} size={9} color={stroke} />
          <RightAngleMark vertex={P2} p1={P3} p2={P1} size={9} color={stroke} />
          <RightAngleMark vertex={P3} p1={P2} p2={P0} size={9} color={stroke} />
        </>
      ) : (
        <>
          <AngleArc vertex={P0} p1={P1} p2={P3} r={16} color="#e11d48" ticks={1} label={`${formatNum(angleDeg, 0)}°`} />
          <AngleArc vertex={P2} p1={P3} p2={P1} r={16} color="#e11d48" ticks={1} />
          <AngleArc vertex={P1} p1={P2} p2={P0} r={14} color="#b45309" ticks={2} />
        </>
      ))}
      <text x={botMid.x} y={botMid.y + 15} textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        {formatNum(w)}
      </text>
      <text x={leftMid.x - 11} y={leftMid.y} textAnchor="end" dominantBaseline="central" className="fill-slate-800 text-[10.5px] font-bold">
        {formatNum(h)}
      </text>
      {pts.map((pt, idx) => (
        <g key={labels[idx]}>
          <circle cx={pt.x} cy={pt.y} r="3" fill={stroke} />
          <text
            x={pt.x + (idx === 0 || idx === 3 ? -8 : 8)}
            y={pt.y + (idx < 2 ? 12 : -9)}
            textAnchor="middle"
            className="fill-slate-700 text-[9.5px] font-bold"
          >
            {labels[idx]}
          </text>
        </g>
      ))}
    </g>
  );
}

export function Sim04PolygonDetective({ preset = 'sqVsRect', values = {} }) {
  const def = SIM04_DEFAULTS[preset] || SIM04_DEFAULTS.sqVsRect;
  const exploring = preset === 'explore';
  const progress = values.progress ?? 100;

  const w1 = values.w1 ?? def.w1;
  const h1 = values.h1 ?? def.h1;
  const angle1 = values.angle1 ?? def.angle1;
  const w2 = values.w2 ?? def.w2;
  const h2 = values.h2 ?? def.h2;
  const angle2 = values.angle2 ?? def.angle2;

  const angleFade = exploring ? 1 : 0.35 + 0.65 * span(progress, 0, 35);
  const ratioFade = exploring ? 1 : 0.25 + 0.75 * span(progress, 25, 65);
  const verdictFade = exploring ? 1 : 0.25 + 0.75 * span(progress, 60, 100);

  const anglesOk = Math.abs(angle1 - angle2) < 1e-6;
  const rW = makeFrac(w2, w1);
  const rH = makeFrac(h2, h1);
  const sidesOk = Math.abs(w2 / w1 - h2 / h1) < 1e-6;
  const isSimilar = anglesOk && sidesOk;

  const rad2 = (angle2 * Math.PI) / 180;
  const maxWidthUnits = Math.max(w1, w2 + h2 * Math.cos(rad2));
  const maxHeightUnits = Math.max(h1, h2 * Math.sin(rad2));
  const pxPerUnit = Math.min(16, 134 / maxWidthUnits, 128 / maxHeightUnits);

  const rwLabel = formatFrac(rW);
  const rhLabel = formatFrac(rH);

  return (
    <Stage title="Polygon Similarity: BOTH equal angles AND proportional sides are required">
      <text x="120" y="54" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
        {`Polygon 1 (${formatNum(w1)} × ${formatNum(h1)}, ${formatNum(angle1, 0)}°)`}
      </text>
      <QuadCardFigure
        cx={120}
        cy={158}
        w={w1}
        h={h1}
        angleDeg={angle1}
        pxPerUnit={pxPerUnit}
        stroke="#0f766e"
        fill="#0d9488"
        labels={['A', 'B', 'C', 'D']}
        showAngles
      />

      <line x1="224" y1="48" x2="224" y2="258" stroke="#e2e8f0" strokeWidth="1" />

      <text
        x="334"
        y="54"
        textAnchor="middle"
        className={`text-[11px] font-bold ${isSimilar ? 'fill-teal-800' : 'fill-rose-700'}`}
      >
        {`Polygon 2 (${formatNum(w2)} × ${formatNum(h2)}, ${formatNum(angle2, 0)}°)`}
      </text>
      <QuadCardFigure
        cx={334}
        cy={158}
        w={w2}
        h={h2}
        angleDeg={angle2}
        pxPerUnit={pxPerUnit}
        stroke={isSimilar ? '#0f766e' : '#e11d48'}
        fill={isSimilar ? '#0d9488' : '#e11d48'}
        labels={['P', 'Q', 'R', 'S']}
        showAngles
      />

      <line x1="438" y1="48" x2="438" y2="258" stroke="#e2e8f0" strokeWidth="1" />

      <text x="534" y="54" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
        Detective Checklist
      </text>

      <g opacity={angleFade}>
        <text x="534" y="88" textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">
          1. Corresponding Angles
        </text>
        <text
          x="534"
          y="108"
          textAnchor="middle"
          className={`text-[11px] font-extrabold ${anglesOk ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {anglesOk ? `${formatNum(angle1, 0)}° = ${formatNum(angle2, 0)}° (Equal)` : `${formatNum(angle1, 0)}° ≠ ${formatNum(angle2, 0)}°`}
        </text>
      </g>

      <g opacity={ratioFade}>
        <text x="534" y="142" textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">
          2. Side Ratios
        </text>
        <text x="534" y="160" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          {`PQ/AB = ${rwLabel}  |  QR/BC = ${rhLabel}`}
        </text>
        <text
          x="534"
          y="179"
          textAnchor="middle"
          className={`text-[11px] font-extrabold ${sidesOk ? 'fill-teal-700' : 'fill-rose-700'}`}
        >
          {sidesOk ? `${rwLabel} = ${rhLabel} (Proportional)` : `${rwLabel} ≠ ${rhLabel} (Not prop.)`}
        </text>
      </g>

      <line x1="464" y1="198" x2="604" y2="198" stroke="#e2e8f0" strokeWidth="1" />

      <text x="534" y="218" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold" opacity={verdictFade}>
        Rule: Need BOTH conditions
      </text>
      <text
        x="534"
        y="238"
        textAnchor="middle"
        className={`text-[11.5px] font-extrabold ${isSimilar ? 'fill-teal-700' : 'fill-rose-700'}`}
        opacity={verdictFade}
      >
        {isSimilar ? 'Both pass → SIMILAR' : !anglesOk && sidesOk ? 'Angles fail!' : anglesOk && !sidesOk ? 'Ratios fail!' : 'Both fail!'}
      </text>

      <line x1="28" y1="268" x2="612" y2="268" stroke="#e2e8f0" strokeWidth="1" />

      <text x="120" y="298" textAnchor="middle" className={`text-[11px] font-bold ${anglesOk ? 'fill-teal-700' : 'fill-rose-700'}`} opacity={angleFade}>
        {`Angles Equal? ${anglesOk ? 'Yes' : 'No'}`}
      </text>
      <text x="320" y="298" textAnchor="middle" className={`text-[11px] font-bold ${sidesOk ? 'fill-teal-700' : 'fill-rose-700'}`} opacity={ratioFade}>
        {`Sides Proportional? ${sidesOk ? 'Yes' : 'No'}`}
      </text>
      <text x="522" y="298" textAnchor="middle" className={`text-[11.5px] font-extrabold ${isSimilar ? 'fill-teal-700' : 'fill-rose-700'}`} opacity={verdictFade}>
        {isSimilar ? 'SIMILAR' : 'NOT SIMILAR'}
      </text>

      <Caption x={320} y={336} tone={isSimilar ? 'teal' : 'amber'}>
        {isSimilar
          ? 'Both equal corresponding angles and proportional sides hold, so the polygons are similar.'
          : 'A single matching condition is never enough for general polygons — check both angles and ratios.'}
      </Caption>
    </Stage>
  );
}

const SIM06_DEFAULTS = {
  ratio32: { t: 0.6, apexShift: -20, ab: 10, ac: 15 },
  ex3264: { t: 0.6, apexShift: 15, ab: 5, ac: 10 },
  mid: { t: 0.5, apexShift: 0, ab: 10, ac: 12 },
  explore: { t: 0.6, apexShift: 0, ab: 10, ac: 15 },
};

export function Sim06BptPlayground({ preset = 'ratio32', values = {} }) {
  const def = SIM06_DEFAULTS[preset] || SIM06_DEFAULTS.ratio32;
  const exploring = preset === 'explore';
  const progress = values.progress ?? 100;

  const t = Math.max(0.2, Math.min(0.8, values.t ?? def.t));
  const apexShift = values.apexShift ?? def.apexShift;
  const abLen = values.ab ?? def.ab;
  const acLen = values.ac ?? def.ac;

  const parallelFade = exploring ? 1 : 0.35 + 0.65 * span(progress, 0, 35);
  const measureFade = exploring ? 1 : 0.25 + 0.75 * span(progress, 30, 65);
  const ratioFade = exploring ? 1 : 0.25 + 0.75 * span(progress, 65, 100);

  const A = { x: 196 + apexShift, y: 74 };
  const B = { x: 64, y: 278 };
  const C = { x: 332, y: 278 };
  const D = lerpPt(A, B, t);
  const E = lerpPt(A, C, t);

  const ad = abLen * t;
  const db = abLen * (1 - t);
  const ae = acLen * t;
  const ec = acLen * (1 - t);

  const tPct = Math.round(t * 100);
  const ratioStr = formatRatio(tPct, 100 - tPct);
  const wholeRatioStr = formatRatio(tPct, 100);

  const midAD = midpoint(A, D);
  const midDB = midpoint(D, B);
  const midAE = midpoint(A, E);
  const midEC = midpoint(E, C);

  return (
    <Stage title={`Theorem 6.1 (BPT): DE ∥ BC  ⇒  AD / DB = AE / EC = ${ratioStr}`}>
      <text x="192" y="54" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
        Triangle ABC with DE ∥ BC
      </text>

      <TriangleFigure
        A={A}
        B={B}
        C={C}
        labels={['A', 'B', 'C']}
        fill="#f8fafc"
        stroke="#475569"
        strokeWidth={2}
      />

      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#0f766e" strokeWidth="3.2" opacity={measureFade} />
      <line x1={D.x} y1={D.y} x2={B.x} y2={B.y} stroke="#b45309" strokeWidth="3.2" opacity={measureFade} />
      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke="#0f766e" strokeWidth="3.2" opacity={measureFade} />
      <line x1={E.x} y1={E.y} x2={C.x} y2={C.y} stroke="#b45309" strokeWidth="3.2" opacity={measureFade} />

      <g opacity={parallelFade}>
        <line x1={D.x} y1={D.y} x2={E.x} y2={E.y} stroke="#0f766e" strokeWidth="2.8" />
        <ParallelTick p1={D} p2={E} count={2} color="#0f766e" />
        <ParallelTick p1={B} p2={C} count={2} color="#0f766e" />
        <AngleArc vertex={D} p1={E} p2={B} r={14} color="#0f766e" ticks={1} />
        <AngleArc vertex={B} p1={C} p2={D} r={14} color="#0f766e" ticks={1} />
      </g>

      <circle cx={D.x} cy={D.y} r="4.2" fill="#0f766e" stroke="#ffffff" strokeWidth="1.4" />
      <text
        x={D.x - 13}
        y={D.y + 3}
        textAnchor="end"
        stroke="#ffffff"
        strokeWidth="3"
        style={{ paintOrder: 'stroke' }}
        className="fill-slate-900 text-[11px] font-extrabold"
      >
        D
      </text>
      <circle cx={E.x} cy={E.y} r="4.2" fill="#0f766e" stroke="#ffffff" strokeWidth="1.4" />
      <text
        x={E.x + 13}
        y={E.y + 3}
        textAnchor="start"
        stroke="#ffffff"
        strokeWidth="3"
        style={{ paintOrder: 'stroke' }}
        className="fill-slate-900 text-[11px] font-extrabold"
      >
        E
      </text>

      <g opacity={measureFade}>
        <text x={midAD.x - 10} y={midAD.y - 4} textAnchor="end" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-teal-800 text-[10.5px] font-bold">
          {formatNum(ad)}
        </text>
        <text x={midDB.x - 10} y={midDB.y + 2} textAnchor="end" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-amber-800 text-[10.5px] font-bold">
          {formatNum(db)}
        </text>
        <text x={midAE.x + 10} y={midAE.y - 4} textAnchor="start" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-teal-800 text-[10.5px] font-bold">
          {formatNum(ae)}
        </text>
        <text x={midEC.x + 10} y={midEC.y + 2} textAnchor="start" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-amber-800 text-[10.5px] font-bold">
          {formatNum(ec)}
        </text>
      </g>

      <line x1="368" y1="48" x2="368" y2="306" stroke="#e2e8f0" strokeWidth="1" />

      <text x="499" y="54" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
        Live Division Ratios
      </text>

      <g opacity={measureFade}>
        <text x="392" y="82" className="fill-slate-700 text-[10px] font-bold">
          {`Side AB = ${formatNum(abLen)}  (AD = ${formatNum(ad)}, DB = ${formatNum(db)})`}
        </text>
        <rect x="392" y="90" width={214 * t} height="14" rx="3" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.2" />
        <rect x={392 + 214 * t} y="90" width={214 * (1 - t)} height="14" rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="1.2" />

        <text x="392" y="128" className="fill-slate-700 text-[10px] font-bold">
          {`Side AC = ${formatNum(acLen)}  (AE = ${formatNum(ae)}, EC = ${formatNum(ec)})`}
        </text>
        <rect x="392" y="136" width={214 * t} height="14" rx="3" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.2" />
        <rect x={392 + 214 * t} y="136" width={214 * (1 - t)} height="14" rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="1.2" />
      </g>

      <line x1="392" y1="168" x2="606" y2="168" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={ratioFade}>
        <text x="499" y="194" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">
          {`AD / DB = ${formatNum(ad)} / ${formatNum(db)} = ${ratioStr}`}
        </text>
        <text x="499" y="218" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">
          {`AE / EC = ${formatNum(ae)} / ${formatNum(ec)} = ${ratioStr}`}
        </text>
        <text x="499" y="242" textAnchor="middle" className="fill-indigo-800 text-[11px] font-bold">
          {`AD / AB = AE / AC = ${wholeRatioStr}`}
        </text>

        <line x1="420" y1="262" x2="578" y2="262" stroke="#e2e8f0" strokeWidth="1" />
        <text x="499" y="286" textAnchor="middle" className="fill-teal-700 text-[12.5px] font-extrabold">
          {`AD/DB = AE/EC = ${ratioStr}`}
        </text>
      </g>

      <Caption x={320} y={338} tone="teal">
        {`Parallel cut DE ∥ BC preserves division ratio (${ratioStr}) regardless of where apex A shifts.`}
      </Caption>
    </Stage>
  );
}

const SIM07_DEFAULTS = {
  standard: { t: 0.6, apexShift: -15, areaADE: 12, areaSide: 8 },
  obtuse: { t: 0.55, apexShift: -85, areaADE: 15, areaSide: 10 },
  ratio12_8: { t: 0.6, apexShift: 0, areaADE: 12, areaSide: 8 },
  explore: { t: 0.6, apexShift: 0, areaADE: 12, areaSide: 8 },
};

export function Sim07BptProof({ preset = 'standard', values = {} }) {
  const def = SIM07_DEFAULTS[preset] || SIM07_DEFAULTS.standard;
  const exploring = preset === 'explore';
  const progress = values.progress ?? 100;

  const t = Math.max(0.25, Math.min(0.75, values.t ?? def.t));
  const apexShift = values.apexShift ?? def.apexShift;

  const step1Fade = exploring ? 1 : 0.35 + 0.65 * span(progress, 0, 20);
  const step2Fade = exploring ? 1 : 0.25 + 0.75 * span(progress, 15, 45);
  const step3Fade = exploring ? 1 : 0.25 + 0.75 * span(progress, 45, 78);
  const step4Fade = exploring ? 1 : 0.25 + 0.75 * span(progress, 75, 100);

  const A = { x: 218 + apexShift, y: 90 };
  const B = { x: 168, y: 278 };
  const C = { x: 332, y: 278 };
  const D = lerpPt(A, B, t);
  const E = lerpPt(A, C, t);

  const N = altitudeFoot(E, A, B);
  const M = altitudeFoot(D, A, C);

  const nRef = dist(N, A) >= dist(N, B) ? A : B;
  const mRef = dist(M, A) >= dist(M, C) ? A : C;

  const abVecX = B.x - A.x;
  const abVecY = B.y - A.y;
  const sN = ((N.x - A.x) * abVecX + (N.y - A.y) * abVecY) / (abVecX * abVecX + abVecY * abVecY);
  const acVecX = C.x - A.x;
  const acVecY = C.y - A.y;
  const sM = ((M.x - A.x) * acVecX + (M.y - A.y) * acVecY) / (acVecX * acVecX + acVecY * acVecY);

  const nOutsideAD = sN < -0.02 || sN > t + 0.02;
  const mOutsideAE = sM < -0.02 || sM > t + 0.02;

  const tPct = Math.round(t * 100);
  const ratioFrac = makeFrac(tPct, 100 - tPct);
  const ratioStr = formatFrac(ratioFrac);
  const mult = ratioFrac && ratioFrac.n + ratioFrac.d <= 6 ? 4 : ratioFrac && ratioFrac.n + ratioFrac.d <= 10 ? 2 : 1;
  const areaADE = ratioFrac ? ratioFrac.n * mult : 12;
  const areaSide = ratioFrac ? ratioFrac.d * mult : 8;

  return (
    <Stage title="BPT Visual Proof: Area ratios with common heights + shared base DE">
      <text x="192" y="54" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
        Proof Construction (DE ∥ BC)
      </text>

      <polygon
        points={ptsToStr([A, D, E])}
        fill="#0d9488"
        fillOpacity={0.22 * step2Fade}
        stroke="none"
      />
      <polygon
        points={ptsToStr([B, D, E])}
        fill="#d97706"
        fillOpacity={0.22 * step2Fade}
        stroke="none"
      />
      <polygon
        points={ptsToStr([D, E, C])}
        fill="#4338ca"
        fillOpacity={0.2 * step3Fade}
        stroke="none"
      />

      {sN < 0 && <line x1={A.x} y1={A.y} x2={N.x} y2={N.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />}
      {sN > 1 && <line x1={B.x} y1={B.y} x2={N.x} y2={N.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />}
      {sM < 0 && <line x1={A.x} y1={A.y} x2={M.x} y2={M.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />}
      {sM > 1 && <line x1={C.x} y1={C.y} x2={M.x} y2={M.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />}

      <TriangleFigure A={A} B={B} C={C} labels={['A', 'B', 'C']} fill="none" stroke="#334155" strokeWidth={2.2} />

      <line x1={D.x} y1={D.y} x2={E.x} y2={E.y} stroke="#0f766e" strokeWidth="2.6" />
      <ParallelTick p1={D} p2={E} count={2} color="#0f766e" />
      <ParallelTick p1={B} p2={C} count={2} color="#0f766e" />

      <g opacity={step1Fade}>
        <line x1={B.x} y1={B.y} x2={E.x} y2={E.y} stroke="#b45309" strokeWidth="1.7" strokeDasharray="5 3" />
        <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke="#4338ca" strokeWidth="1.7" strokeDasharray="5 3" />

        <line x1={E.x} y1={E.y} x2={N.x} y2={N.y} stroke="#e11d48" strokeWidth="1.8" strokeDasharray="3 2" />
        <RightAngleMark vertex={N} p1={E} p2={nRef} size={7.5} color="#e11d48" />
        <circle cx={N.x} cy={N.y} r="2.8" fill="#e11d48" />
        <text x={N.x - 10} y={N.y + 3} textAnchor="end" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-rose-700 text-[10px] font-extrabold">
          N
        </text>

        <line x1={D.x} y1={D.y} x2={M.x} y2={M.y} stroke="#4338ca" strokeWidth="1.8" strokeDasharray="3 2" />
        <RightAngleMark vertex={M} p1={D} p2={mRef} size={7.5} color="#4338ca" />
        <circle cx={M.x} cy={M.y} r="2.8" fill="#4338ca" />
        <text x={M.x + 10} y={M.y - 2} textAnchor="start" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-indigo-700 text-[10px] font-extrabold">
          M
        </text>
      </g>

      <circle cx={D.x} cy={D.y} r="3.6" fill="#0f766e" stroke="#ffffff" strokeWidth="1.2" />
      <text x={D.x - 11} y={D.y - 2} textAnchor="end" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-900 text-[10.5px] font-extrabold">
        D
      </text>
      <circle cx={E.x} cy={E.y} r="3.6" fill="#0f766e" stroke="#ffffff" strokeWidth="1.2" />
      <text x={E.x + 11} y={E.y - 2} textAnchor="start" stroke="#ffffff" strokeWidth="3" style={{ paintOrder: 'stroke' }} className="fill-slate-900 text-[10.5px] font-extrabold">
        E
      </text>

      {(nOutsideAD || mOutsideAE) && (
        <text x="190" y="304" textAnchor="middle" className="fill-rose-700 text-[9.5px] font-bold">
          {nOutsideAD ? 'Altitude EN meets extended line AB (still valid!)' : 'Altitude DM meets extended line AC (still valid!)'}
        </text>
      )}

      <line x1="368" y1="48" x2="368" y2="306" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={step1Fade}>
        <text x="382" y="60" className="fill-slate-800 text-[10.5px] font-extrabold">
          1. Auxiliary Lines & Altitudes
        </text>
        <text x="382" y="77" className="fill-slate-700 text-[10px] font-semibold">
          Join BE, CD; draw EN ⊥ AB & DM ⊥ AC
        </text>
      </g>

      <line x1="382" y1="93" x2="618" y2="93" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={step2Fade}>
        <text x="382" y="112" className="fill-teal-700 text-[10.5px] font-extrabold">
          2. Common Altitude EN
        </text>
        <text x="382" y="129" className="fill-slate-800 text-[10px] font-bold">
          {`ar(ADE)/ar(BDE) = AD/DB = ${areaADE}/${areaSide} = ${ratioStr}`}
        </text>
      </g>

      <line x1="382" y1="145" x2="618" y2="145" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={step3Fade}>
        <text x="382" y="164" className="fill-indigo-700 text-[10.5px] font-extrabold">
          3. Common Altitude DM
        </text>
        <text x="382" y="181" className="fill-slate-800 text-[10px] font-bold">
          {`ar(ADE)/ar(DEC) = AE/EC = ${areaADE}/${areaSide} = ${ratioStr}`}
        </text>
      </g>

      <line x1="382" y1="197" x2="618" y2="197" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={step4Fade}>
        <text x="382" y="216" className="fill-amber-700 text-[10.5px] font-extrabold">
          4. Shared Base DE & DE ∥ BC
        </text>
        <text x="382" y="233" className="fill-slate-800 text-[10px] font-bold">
          {`ar(BDE) = ar(DEC) = ${areaSide}  ⇒  AD/DB = AE/EC`}
        </text>
        <text x="382" y="250" className="fill-amber-900 text-[9.5px] font-semibold">
          Same base DE between parallels ⇒ equal area.
        </text>
      </g>

      <Caption x={320} y={338} tone="teal">
        {`ar(ADE) = ${areaADE}, ar(BDE) = ar(DEC) = ${areaSide}  ⇒  AD/DB = AE/EC = ${ratioStr}`}
      </Caption>
    </Stage>
  );
}
