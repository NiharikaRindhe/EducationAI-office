import { useEffect, useMemo, useRef, useState } from 'react';
import {
  altitudeFoot,
  angleBisectorFoot,
  clamp01,
  dist,
  formatNum,
  formatRatio,
  lampShadow,
  lerpPt,
  lineIntersect,
  midpoint,
  solveAAS,
  solveSAS,
  solveSSS,
  towerHeight,
} from '../trMath';
import {
  AngleArc,
  Caption,
  ParallelTick,
  RightAngleMark,
  Stage,
  TriangleFigure,
} from './trKit';

/* ============================================================================
 * TR-13: Similarity Criteria Challenge
 * ============================================================================ */

const CRITERIA_OPTIONS = [
  { id: 'AA', label: 'AA' },
  { id: 'SSS', label: 'SSS' },
  { id: 'SAS', label: 'SAS' },
  { id: 'INSUFF', label: 'Insufficient' },
];

export function Sim13CriteriaQuiz({ preset = 'caseAA', values = {} }) {
  const progress = values.progress ?? 100;
  const showTest = progress >= 50;
  const showReveal = progress >= 90;
  const [picks, setPicks] = useState({});
  const picked = picks[preset] ?? null;

  const scenario = useMemo(() => {
    if (preset === 'caseSSS') {
      const t1 = solveSSS(4, 5, 3, { x: 0, y: 0 }, 0);
      const t2 = solveSSS(8, 10, 6, { x: 0, y: 0 }, 0);
      const scalePt = (pt, ox, oy, px) => ({ x: ox + pt.x * px, y: oy + pt.y * px });
      return {
        answer: 'SSS',
        title: 'Case 2: Three side pairs given (3, 4, 5 and 6, 8, 10)',
        tri1: {
          A: scalePt(t1.A, 105, 206, 18),
          B: scalePt(t1.B, 105, 206, 18),
          C: scalePt(t1.C, 105, 206, 18),
          labels: ['A', 'B', 'C'],
          givenSides: { AB: '3', BC: '4', CA: '5' },
          givenArcs: null,
          revealArcs: {
            A: { ticks: 1, color: '#0f766e', label: `${formatNum(t1.angles.A, 0)}°` },
            B: { ticks: 2, color: '#b45309', label: `${formatNum(t1.angles.B, 0)}°` },
            C: { ticks: 3, color: '#4338ca', label: `${formatNum(t1.angles.C, 0)}°` },
          },
          revealSides: { AB: '3', BC: '4', CA: '5' },
        },
        tri2: {
          A: scalePt(t2.A, 385, 206, 18),
          B: scalePt(t2.B, 385, 206, 18),
          C: scalePt(t2.C, 385, 206, 18),
          labels: ['D', 'E', 'F'],
          givenSides: { AB: '6', BC: '8', CA: '10' },
          givenArcs: null,
          revealArcs: {
            A: { ticks: 1, color: '#0f766e', label: `${formatNum(t2.angles.A, 0)}°` },
            B: { ticks: 2, color: '#b45309', label: `${formatNum(t2.angles.B, 0)}°` },
            C: { ticks: 3, color: '#4338ca', label: `${formatNum(t2.angles.C, 0)}°` },
          },
          revealSides: { AB: '6', BC: '8', CA: '10' },
        },
        cluesText: 'Given: AB = 3, BC = 4, CA = 5  |  DE = 6, EF = 8, FD = 10  (no angles marked)',
        testText: '3/6 = 4/8 = 5/10 = 1/2  →  All 3 side ratios match (SSS)',
        revealText: 'SSS confirmed: ΔABC ~ ΔDEF  ⇒  angles also match (90°, 53°, 37°)',
        checks: { AA: false, SSS: true, SAS: false },
      };
    }

    if (preset === 'caseSAS') {
      const t1 = solveSAS(2.5, 70, 5, { x: 0, y: 0 });
      const t2 = solveSAS(5, 70, 10, { x: 0, y: 0 });
      const scalePt = (pt, ox, oy, px) => ({ x: ox + pt.x * px, y: oy + pt.y * px });
      return {
        answer: 'SAS',
        title: 'Case 3: Two sides & included angle (2.5, 5, ∠70° and 5, 10, ∠70°)',
        tri1: {
          A: scalePt(t1.A, 118, 206, 16),
          B: scalePt(t1.B, 118, 206, 16),
          C: scalePt(t1.C, 118, 206, 16),
          labels: ['A', 'B', 'C'],
          givenSides: { AB: '2.5', CA: '5' },
          givenArcs: { A: { ticks: 1, color: '#0f766e', label: '70°' } },
          revealArcs: {
            A: { ticks: 1, color: '#0f766e', label: '70°' },
            B: { ticks: 2, color: '#b45309', label: `${formatNum(t1.angles.B, 0)}°` },
            C: { ticks: 3, color: '#4338ca', label: `${formatNum(t1.angles.C, 0)}°` },
          },
          revealSides: { AB: '2.5', BC: formatNum(t1.thirdSide, 1), CA: '5' },
        },
        tri2: {
          A: scalePt(t2.A, 395, 206, 16),
          B: scalePt(t2.B, 395, 206, 16),
          C: scalePt(t2.C, 395, 206, 16),
          labels: ['D', 'E', 'F'],
          givenSides: { AB: '5', CA: '10' },
          givenArcs: { A: { ticks: 1, color: '#0f766e', label: '70°' } },
          revealArcs: {
            A: { ticks: 1, color: '#0f766e', label: '70°' },
            B: { ticks: 2, color: '#b45309', label: `${formatNum(t2.angles.B, 0)}°` },
            C: { ticks: 3, color: '#4338ca', label: `${formatNum(t2.angles.C, 0)}°` },
          },
          revealSides: { AB: '5', BC: formatNum(t2.thirdSide, 1), CA: '10' },
        },
        cluesText: 'Given: AB = 2.5, AC = 5, ∠A = 70°  |  DE = 5, DF = 10, ∠D = 70°',
        testText: 'AB/DE = 2.5/5 = 1/2 = AC/DF = 5/10  &  included ∠A = ∠D = 70° (SAS)',
        revealText: 'SAS confirmed: ΔABC ~ ΔDEF  ⇒  BC/EF = 1/2 and ∠B = ∠E, ∠C = ∠F',
        checks: { AA: false, SSS: false, SAS: true },
      };
    }

    if (preset === 'caseInsuff') {
      const t1 = solveSAS(3, 52, 4, { x: 0, y: 0 });
      const t2 = solveSAS(6, 74, 8, { x: 0, y: 0 });
      const scalePt = (pt, ox, oy, px) => ({ x: ox + pt.x * px, y: oy + pt.y * px });
      return {
        answer: 'INSUFF',
        title: 'Case 4: Two proportional sides with NO angle info — visual look ≠ proof',
        tri1: {
          A: scalePt(t1.A, 105, 206, 20),
          B: scalePt(t1.B, 105, 206, 20),
          C: scalePt(t1.C, 105, 206, 20),
          labels: ['A', 'B', 'C'],
          givenSides: { AB: '3', BC: '?', CA: '4' },
          givenArcs: null,
          revealArcs: {
            A: { ticks: 1, color: '#e11d48', label: '52°' },
          },
          revealSides: { AB: '3', BC: formatNum(t1.thirdSide, 2), CA: '4' },
        },
        tri2: {
          A: scalePt(t2.A, 385, 206, 15),
          B: scalePt(t2.B, 385, 206, 15),
          C: scalePt(t2.C, 385, 206, 15),
          labels: ['D', 'E', 'F'],
          givenSides: { AB: '6', BC: '?', CA: '8' },
          givenArcs: null,
          revealArcs: {
            A: { ticks: 2, color: '#e11d48', label: '74°' },
          },
          revealSides: { AB: '6', BC: formatNum(t2.thirdSide, 2), CA: '8' },
        },
        cluesText: 'Given: AB = 3, AC = 4  |  DE = 6, DF = 8  (NO angle & NO 3rd side given)',
        testText: 'AA needs 2 ∠s  ✗  |  SSS needs 3rd side  ✗  |  SAS needs included ∠  ✗',
        revealText: 'Visual appearance is NOT proof! Hidden ∠A = 52° ≠ ∠D = 74° ⇒ NOT similar',
        checks: { AA: false, SSS: false, SAS: false },
      };
    }

    const t1 = solveAAS(4, 40, 70, { x: 0, y: 0 });
    const t2 = solveAAS(6, 40, 70, { x: 0, y: 0 });
    const scalePt = (pt, ox, oy, px) => ({ x: ox + pt.x * px, y: oy + pt.y * px });
    return {
      answer: 'AA',
      title: 'Case 1: Two angle pairs equal (40° and 70°)',
      tri1: {
        A: scalePt(t1.A, 96, 206, 22),
        B: scalePt(t1.B, 96, 206, 22),
        C: scalePt(t1.C, 96, 206, 22),
        labels: ['A', 'B', 'C'],
        givenSides: null,
        givenArcs: {
          A: { ticks: 1, color: '#0f766e', label: '40°' },
          B: { ticks: 2, color: '#b45309', label: '70°' },
        },
        revealArcs: {
          A: { ticks: 1, color: '#0f766e', label: '40°' },
          B: { ticks: 2, color: '#b45309', label: '70°' },
          C: { ticks: 3, color: '#4338ca', label: '70°' },
        },
        revealSides: { AB: '4', BC: formatNum(t1.sides.BC, 1), CA: formatNum(t1.sides.CA, 1) },
      },
      tri2: {
        A: scalePt(t2.A, 375, 206, 22),
        B: scalePt(t2.B, 375, 206, 22),
        C: scalePt(t2.C, 375, 206, 22),
        labels: ['D', 'E', 'F'],
        givenSides: null,
        givenArcs: {
          A: { ticks: 1, color: '#0f766e', label: '40°' },
          B: { ticks: 2, color: '#b45309', label: '70°' },
        },
        revealArcs: {
          A: { ticks: 1, color: '#0f766e', label: '40°' },
          B: { ticks: 2, color: '#b45309', label: '70°' },
          C: { ticks: 3, color: '#4338ca', label: '70°' },
        },
        revealSides: { AB: '6', BC: formatNum(t2.sides.BC, 1), CA: formatNum(t2.sides.CA, 1) },
      },
      cluesText: 'Given: ∠A = ∠D = 40° and ∠B = ∠E = 70°  (no side lengths marked)',
      testText: 'Two pairs of equal angles match  →  ∠C = ∠F = 70°  →  Similar by AA',
      revealText: 'AA confirmed: ΔABC ~ ΔDEF  ⇒  all sides scale by k = 1.5 (AB/DE = 2/3)',
      checks: { AA: true, SSS: false, SAS: false },
    };
  }, [preset]);

  const isInsuff = scenario.answer === 'INSUFF';
  const tri2Stroke = showReveal && isInsuff ? '#e11d48' : '#b45309';
  const tri2Fill = showReveal && isInsuff ? '#fff1f2' : '#fffbeb';

  const statusTone = picked
    ? (picked === scenario.answer ? 'teal' : 'rose')
    : (showReveal ? (isInsuff ? 'rose' : 'teal') : 'slate');

  const feedbackMsg = picked
    ? (picked === scenario.answer
      ? `Correct: ${scenario.answer === 'INSUFF' ? 'Insufficient evidence' : `${scenario.answer} similarity`}`
      : 'Not supported by the marked clues — inspect the given marks again')
    : (showReveal
      ? `Answer: ${scenario.answer === 'INSUFF' ? 'Insufficient evidence (do not guess from looks)' : `Similar by ${scenario.answer}`}`
      : 'Click a criterion card below to classify from the marked clues');

  return (
    <Stage title={scenario.title}>
      <TriangleFigure
        A={scenario.tri1.A}
        B={scenario.tri1.B}
        C={scenario.tri1.C}
        labels={scenario.tri1.labels}
        fill="#f0fdfa"
        stroke="#0f766e"
        sideLabels={showReveal ? scenario.tri1.revealSides : scenario.tri1.givenSides}
        angleArcs={showReveal ? scenario.tri1.revealArcs : scenario.tri1.givenArcs}
      />

      <text
        x="278"
        y="150"
        textAnchor="middle"
        className={`text-[12px] font-extrabold ${showReveal ? (isInsuff ? 'fill-rose-700' : 'fill-teal-700') : 'fill-slate-500'}`}
      >
        {showReveal ? (isInsuff ? 'NOT ~' : `~ (${scenario.answer})`) : 'vs'}
      </text>

      <TriangleFigure
        A={scenario.tri2.A}
        B={scenario.tri2.B}
        C={scenario.tri2.C}
        labels={scenario.tri2.labels}
        fill={tri2Fill}
        stroke={tri2Stroke}
        sideLabels={showReveal ? scenario.tri2.revealSides : scenario.tri2.givenSides}
        angleArcs={showReveal ? scenario.tri2.revealArcs : scenario.tri2.givenArcs}
      />

      <line x1="28" y1="228" x2="612" y2="228" stroke="#e2e8f0" strokeWidth="1" />

      <text
        x="320"
        y="246"
        textAnchor="middle"
        className={`text-[10px] font-bold uppercase tracking-wide ${statusTone === 'teal' ? 'fill-teal-800' : statusTone === 'rose' ? 'fill-rose-700' : 'fill-slate-600'}`}
      >
        {showReveal ? 'Verdict & Revealed Measurements' : showTest ? 'Criterion Test' : 'Marked Evidence Only'}
      </text>
      <text x="320" y="265" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
        {showReveal ? scenario.revealText : showTest ? scenario.testText : scenario.cluesText}
      </text>
      <text x="320" y="283" textAnchor="middle" className="fill-slate-600 text-[10.5px] font-bold">
        {showTest
          ? `AA: ${scenario.checks.AA ? '✓' : '✗'}   |   SSS: ${scenario.checks.SSS ? '✓' : '✗'}   |   SAS: ${scenario.checks.SAS ? '✓' : '✗'}`
          : 'Rule: Never rely on visual appearance — use only explicitly marked angles and sides'}
      </text>

      {CRITERIA_OPTIONS.map((opt, idx) => {
        const cx = 104 + idx * 144;
        const isPicked = picked === opt.id;
        const isAnswer = showReveal && opt.id === scenario.answer;
        const tone = isPicked
          ? (opt.id === scenario.answer ? 'teal' : 'rose')
          : isAnswer
            ? (opt.id === 'INSUFF' ? 'rose' : 'teal')
            : 'slate';
        const btnStyle = tone === 'teal'
          ? { fill: '#ccfbf1', stroke: '#0f766e', text: 'fill-teal-900' }
          : tone === 'rose'
            ? { fill: '#ffe4e6', stroke: '#e11d48', text: 'fill-rose-900' }
            : { fill: '#f8fafc', stroke: '#94a3b8', text: 'fill-slate-800' };
        return (
          <g
            key={opt.id}
            transform={`translate(${cx}, 312)`}
            onClick={() => setPicks((prev) => ({ ...prev, [preset]: opt.id }))}
            style={{ cursor: 'pointer' }}
          >
            <rect x="-54" y="-12" width="108" height="24" rx="12" fill={btnStyle.fill} stroke={btnStyle.stroke} strokeWidth="1.5" />
            <text y="3.5" textAnchor="middle" className={`text-[11px] font-bold ${btnStyle.text}`}>
              {opt.label}
            </text>
          </g>
        );
      })}

      <Caption x={320} y={346} tone={statusTone === 'slate' ? 'slate' : statusTone === 'rose' ? 'amber' : 'teal'}>
        {feedbackMsg}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * TR-14: Unknown Side and Angle Finder
 * ============================================================================ */

export function Sim14UnknownParts({ preset = 'ex48', values = {} }) {
  const isEx48 = preset === 'ex48';
  const isExplore = preset === 'explore';
  const progress = isExplore ? 100 : (values.progress ?? 100);

  const ab = isEx48 ? 4 : 5;
  const knownSecondSide = isEx48 ? 8 : 7;
  const k = isEx48 ? 1.5 : preset === 'ex515' ? 3 : (values.k ?? 2);
  const degA = isEx48 ? 80 : preset === 'ex515' ? 50 : (values.degA ?? 50);
  const degB = isEx48 ? 60 : preset === 'ex515' ? 60 : (values.degB ?? 60);
  const degC = 180 - degA - degB;

  const targetSideVal = knownSecondSide * k;
  const secondLabels = isEx48 ? ['D', 'E', 'F'] : ['P', 'Q', 'R'];
  const s2A = secondLabels[0];
  const s2B = secondLabels[1];
  const s2C = secondLabels[2];

  const geom = useMemo(() => {
    const unit1 = solveAAS(1, degA, degB, { x: 0, y: 0 });
    const unit2 = solveAAS(k, degA, degB, { x: 0, y: 0 });
    if (!unit1.valid || !unit2.valid) return null;

    const minX2 = Math.min(unit2.A.x, unit2.B.x, unit2.C.x);
    const maxX2 = Math.max(unit2.A.x, unit2.B.x, unit2.C.x);
    const minY2 = Math.min(unit2.A.y, unit2.B.y, unit2.C.y);
    const maxY2 = Math.max(unit2.A.y, unit2.B.y, unit2.C.y);
    const spanX2 = Math.max(0.5, maxX2 - minX2);
    const spanY2 = Math.max(0.5, maxY2 - minY2);

    const visualScale2 = Math.min(188 / spanX2, 128 / spanY2);
    const visualFactor = 1 + (k - 1) * 0.42;
    const scale1 = (visualScale2 * k) / visualFactor;
    const scale2 = visualScale2;

    const place = (tri, s, ox, oy) => {
      const pts = [tri.A, tri.B, tri.C];
      const cx = (Math.min(...pts.map((p) => p.x)) + Math.max(...pts.map((p) => p.x))) / 2;
      const maxY = Math.max(...pts.map((p) => p.y));
      const mapPt = (p) => ({
        x: ox + (p.x - cx) * s,
        y: oy + (p.y - maxY) * s,
      });
      return { A: mapPt(tri.A), B: mapPt(tri.B), C: mapPt(tri.C) };
    };

    return {
      tri1: place(unit1, scale1, 148, 196),
      tri2: place(unit2, scale2, 466, 196),
    };
  }, [degA, degB, k]);

  const showRatio = progress >= 50;
  const showSolve = progress >= 90;

  const side1Labels = isEx48
    ? { AB: '4', BC: '8', CA: null }
    : { AB: '5', BC: null, CA: '7' };

  const side2Labels = isEx48
    ? { AB: '6', BC: showSolve ? 'EF = 12' : 'EF = ?', CA: null }
    : {
      AB: `${formatNum(ab * k, 1)}`,
      BC: null,
      CA: showSolve ? `${s2A}${s2C} = ${formatNum(targetSideVal, 1)}` : `${s2A}${s2C} = ?`,
    };

  const arc1 = {
    A: { ticks: 1, color: '#0f766e', label: `${degA}°` },
    B: { ticks: 2, color: '#b45309', label: `${degB}°` },
    C: showSolve ? { ticks: 3, color: '#4338ca', label: `${degC}°` } : { ticks: 3, color: '#4338ca', label: '?' },
  };

  const arc2 = {
    A: { ticks: 1, color: '#0f766e', label: `${degA}°` },
    B: { ticks: 2, color: '#b45309', label: `${degB}°` },
    C: showSolve ? { ticks: 3, color: '#4338ca', label: `${degC}°` } : { ticks: 3, color: '#4338ca', label: '?' },
  };

  const titleText = isEx48
    ? `ΔABC ~ ΔDEF: AB = 4, DE = 6, BC = 8  →  EF = 12, ∠C = 40°`
    : `ΔABC ~ Δ${s2A}${s2B}${s2C}: AB = 5, ${s2A}${s2B} = ${formatNum(5 * k, 1)}, AC = 7  →  ${s2A}${s2C} = ${formatNum(targetSideVal, 1)}, ∠${s2C} = ${degC}°`;

  return (
    <Stage title={titleText}>
      {geom && (
        <>
          <TriangleFigure
            A={geom.tri1.A}
            B={geom.tri1.B}
            C={geom.tri1.C}
            labels={['A', 'B', 'C']}
            fill="#f0fdfa"
            stroke="#0f766e"
            sideLabels={side1Labels}
            angleArcs={arc1}
          />

          <text x="294" y="142" textAnchor="middle" className="fill-teal-700 text-[12px] font-extrabold">
            {`~ (×${formatNum(k, 1)})`}
          </text>

          <TriangleFigure
            A={geom.tri2.A}
            B={geom.tri2.B}
            C={geom.tri2.C}
            labels={secondLabels}
            fill="#fffbeb"
            stroke="#b45309"
            sideLabels={side2Labels}
            angleArcs={arc2}
          />
        </>
      )}

      <line x1="28" y1="226" x2="612" y2="226" stroke="#e2e8f0" strokeWidth="1" />
      <line x1="216" y1="234" x2="216" y2="338" stroke="#e2e8f0" strokeWidth="1" />
      <line x1="426" y1="234" x2="426" y2="338" stroke="#e2e8f0" strokeWidth="1" />

      <g transform="translate(30, 234)">
        <text x="0" y="14" className="fill-slate-600 text-[10px] font-bold uppercase tracking-wide">
          1. Match Vertices
        </text>
        <text x="0" y="38" className="fill-slate-900 text-[12px] font-bold">
          {`ΔABC ~ Δ${s2A}${s2B}${s2C}`}
        </text>
        <text x="0" y="60" className="fill-teal-800 text-[11px] font-semibold">
          {`A ↔ ${s2A},  B ↔ ${s2B},  C ↔ ${s2C}`}
        </text>
        <text x="0" y="80" className="fill-slate-600 text-[10.5px] font-semibold">
          {isEx48 ? 'AB ↔ DE,  BC ↔ EF' : `AB ↔ ${s2A}${s2B},  AC ↔ ${s2A}${s2C}`}
        </text>
        <text x="0" y="98" className="fill-slate-500 text-[10px] font-semibold">
          Same order = valid ratios
        </text>
      </g>

      <g transform="translate(230, 234)">
        <text x="0" y="14" className={`text-[10px] font-bold uppercase tracking-wide ${showSolve ? 'fill-teal-800' : 'fill-slate-600'}`}>
          2. Solve Unknown Side
        </text>
        {showRatio ? (
          <>
            <text x="0" y="38" className="fill-slate-800 text-[11px] font-bold">
              {isEx48 ? 'AB / DE = BC / EF' : `AB / ${s2A}${s2B} = AC / ${s2A}${s2C}`}
            </text>
            <text x="0" y="60" className="fill-slate-700 text-[11px] font-semibold">
              {isEx48
                ? '4 / 6 = 8 / EF'
                : `5 / ${formatNum(5 * k, 1)} = 7 / ${s2A}${s2C}`}
            </text>
            <text x="0" y="88" className={showSolve ? 'fill-teal-800 text-[13px] font-extrabold' : 'fill-amber-700 text-[12px] font-bold'}>
              {showSolve
                ? (isEx48 ? 'EF = 8 × 6 / 4 = 12' : `${s2A}${s2C} = 7 × ${formatNum(k, 1)} = ${formatNum(targetSideVal, 1)}`)
                : 'Cross-multiply to solve...'}
            </text>
          </>
        ) : (
          <text x="0" y="54" className="fill-slate-500 text-[11px] font-semibold">
            Advance to step 2 to build ratio
          </text>
        )}
      </g>

      <g transform="translate(440, 234)">
        <text x="0" y="14" className={`text-[10px] font-bold uppercase tracking-wide ${showSolve ? 'fill-amber-800' : 'fill-slate-600'}`}>
          3. Angle Sum Check
        </text>
        <text x="0" y="38" className="fill-slate-800 text-[11px] font-bold">
          {`∠${s2A} = ∠A = ${degA}°,  ∠${s2B} = ∠B = ${degB}°`}
        </text>
        <text x="0" y="60" className="fill-slate-700 text-[11px] font-semibold">
          {`∠${s2C} = ∠C = 180° − ${degA}° − ${degB}°`}
        </text>
        <text x="0" y="88" className={showSolve ? 'fill-amber-800 text-[13px] font-extrabold' : 'fill-slate-500 text-[11px] font-semibold'}>
          {showSolve ? `∠C = ∠${s2C} = ${degC}°` : 'Step 3 solves remaining angle'}
        </text>
      </g>
    </Stage>
  );
}

/* ============================================================================
 * TR-15: Trapezium and Diagonal Explorer
 * ============================================================================ */

export function Sim15Trapezium({ preset = 'ex69', values = {} }) {
  const isExplore = preset === 'explore';
  const progress = isExplore ? 100 : (values.progress ?? 100);

  const ab = preset === 'ex69' ? 6 : preset === 'ex3648' ? 5 : (values.ab ?? 6);
  const dc = preset === 'ex69' ? 9 : preset === 'ex3648' ? 10 : (values.dc ?? 9);
  const tEF = preset === 'ex69' ? 0.5 : preset === 'ex3648' ? 0.4 : (values.tEF ?? 0.5);

  const showDiags = progress >= 50;
  const showSim = progress >= 90;

  const pxPerUnit = 18;
  const cx = 192;
  const yTop = 78;
  const yBot = 244;
  const wTop = ab * pxPerUnit;
  const wBot = dc * pxPerUnit;
  const skew = 16;

  const A = { x: cx - wTop / 2 - skew, y: yTop };
  const B = { x: cx + wTop / 2 - skew, y: yTop };
  const C = { x: cx + wBot / 2, y: yBot };
  const D = { x: cx - wBot / 2, y: yBot };

  const E = lerpPt(A, D, tEF);
  const F = lerpPt(B, C, tEF);
  const O = lineIntersect(A, C, B, D) || midpoint(A, C);
  const G = lineIntersect(E, F, A, C);

  const baseRatio = formatRatio(ab, dc);
  const efRatio = formatRatio(Math.round(tEF * 10), Math.round((1 - tEF) * 10));

  const titleText = preset === 'ex69'
    ? 'Trapezium ABCD (AB = 6, DC = 9): ΔAOB ~ ΔCOD ⇒ OA/OC = OB/OD = 2/3'
    : preset === 'ex3648'
      ? 'Trapezium ABCD: OA = 3, OC = 6, OB = 4 ⇒ OD = 8'
      : `Trapezium ABCD (AB = ${ab}, DC = ${dc}, t = ${formatNum(tEF, 1)}): AB/DC = ${baseRatio}`;

  return (
    <Stage title={titleText}>
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="#f8fafc"
        stroke="#334155"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {showDiags && (
        <>
          <polygon
            points={`${A.x},${A.y} ${B.x},${B.y} ${O.x},${O.y}`}
            fill="#ccfbf1"
            fillOpacity="0.65"
          />
          <polygon
            points={`${C.x},${C.y} ${D.x},${D.y} ${O.x},${O.y}`}
            fill="#fef3c7"
            fillOpacity="0.7"
          />
        </>
      )}

      <line x1={E.x} y1={E.y} x2={F.x} y2={F.y} stroke="#4338ca" strokeWidth="2.2" strokeDasharray="5 3" />
      <ParallelTick p1={A} p2={B} count={1} color="#0f766e" />
      <ParallelTick p1={E} p2={F} count={1} color="#4338ca" />
      <ParallelTick p1={D} p2={C} count={1} color="#b45309" />

      {showDiags && (
        <>
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#0f766e" strokeWidth="2" />
          <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#b45309" strokeWidth="2" />
          <circle cx={O.x} cy={O.y} r="4.2" fill="#0f172a" stroke="#ffffff" strokeWidth="1.2" />
          <text x={O.x + 11} y={O.y + 3} className="fill-slate-900 text-[11px] font-extrabold">O</text>
        </>
      )}

      {showSim && (
        <>
          <AngleArc vertex={A} p1={B} p2={C} r={16} color="#0f766e" ticks={1} />
          <AngleArc vertex={C} p1={D} p2={A} r={16} color="#0f766e" ticks={1} />
          <AngleArc vertex={B} p1={A} p2={D} r={16} color="#b45309" ticks={2} />
          <AngleArc vertex={D} p1={C} p2={B} r={16} color="#b45309" ticks={2} />
          <AngleArc vertex={O} p1={A} p2={B} r={14} color="#4338ca" ticks={3} />
          <AngleArc vertex={O} p1={C} p2={D} r={14} color="#4338ca" ticks={3} />
        </>
      )}

      {G && (
        <circle cx={G.x} cy={G.y} r="2.8" fill="#4338ca" />
      )}

      {[
        { pt: A, lbl: 'A', dx: -12, dy: -8 },
        { pt: B, lbl: 'B', dx: 12, dy: -8 },
        { pt: C, lbl: 'C', dx: 12, dy: 12 },
        { pt: D, lbl: 'D', dx: -12, dy: 12 },
        { pt: E, lbl: 'E', dx: -13, dy: 3 },
        { pt: F, lbl: 'F', dx: 13, dy: 3 },
      ].map((item) => (
        <g key={item.lbl}>
          <circle cx={item.pt.x} cy={item.pt.y} r="3.4" fill="#0f172a" stroke="#ffffff" strokeWidth="1.2" />
          <text
            x={item.pt.x + item.dx}
            y={item.pt.y + item.dy}
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-slate-900 text-[11px] font-extrabold"
          >
            {item.lbl}
          </text>
        </g>
      ))}

      <text x={(A.x + B.x) / 2} y={A.y - 12} textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
        {`AB = ${ab}`}
      </text>
      <text x={(D.x + C.x) / 2} y={D.y + 16} textAnchor="middle" className="fill-amber-800 text-[11px] font-bold">
        {`DC = ${dc}`}
      </text>

      <line x1="28" y1="274" x2="352" y2="274" stroke="#e2e8f0" strokeWidth="1" />
      <g transform="translate(28, 280)">
        <text x="0" y="14" className="fill-slate-700 text-[10px] font-bold uppercase tracking-wide">
          Parallel Transversal Property
        </text>
        <text x="0" y="34" className="fill-indigo-800 text-[11px] font-bold">
          {`EF ∥ AB ∥ DC  ⇒  AE / ED = BF / FC = ${efRatio}`}
        </text>
        <text x="0" y="53" className="fill-slate-600 text-[10px] font-semibold">
          Join AC: BPT in ΔADC & ΔCBA gives AE/ED = AG/GC = BF/FC
        </text>
      </g>

      <line x1="364" y1="50" x2="364" y2="338" stroke="#e2e8f0" strokeWidth="1" />

      <g transform="translate(378, 52)">
        <text x="0" y="14" className={`text-[10px] font-bold uppercase tracking-wide ${showSim ? 'fill-teal-800' : 'fill-slate-700'}`}>
          Diagonal Similarity Proof
        </text>
        <text x="0" y="38" className="fill-slate-800 text-[11px] font-bold">
          1. Parallel bases: AB ∥ DC
        </text>
        <text x="0" y="56" className="fill-slate-600 text-[10.5px] font-semibold">
          Diagonals AC, BD intersect at O
        </text>

        <line x1="0" y1="70" x2="232" y2="70" stroke="#e2e8f0" strokeWidth="1" />

        <text x="0" y="90" className="fill-slate-800 text-[11px] font-bold">
          2. Equal Angles in ΔAOB & ΔCOD
        </text>
        {showSim ? (
          <>
            <text x="0" y="110" className="fill-teal-800 text-[10.5px] font-semibold">
              ∠OAB = ∠OCD  (alternate interior)
            </text>
            <text x="0" y="128" className="fill-amber-800 text-[10.5px] font-semibold">
              ∠OBA = ∠ODC  (alternate interior)
            </text>
            <text x="0" y="146" className="fill-indigo-800 text-[10.5px] font-semibold">
              ∠AOB = ∠COD  (vertically opposite)
            </text>
            <text x="0" y="168" className="fill-teal-900 text-[11.5px] font-extrabold">
              ⇒  ΔAOB ~ ΔCOD  (AA)
            </text>
          </>
        ) : (
          <text x="0" y="118" className="fill-slate-500 text-[10.5px] font-semibold">
            {showDiags ? 'Advance to inspect angle pairs' : 'Advance to draw diagonals AC & BD'}
          </text>
        )}

        <line x1="0" y1="184" x2="232" y2="184" stroke="#e2e8f0" strokeWidth="1" />

        <text x="0" y="206" className="fill-slate-800 text-[11px] font-bold">
          3. Proportional Diagonals
        </text>
        <text x="0" y="226" className="fill-slate-700 text-[11px] font-semibold">
          OA / OC = OB / OD = AB / DC
        </text>
        <text x="0" y="248" className="fill-teal-800 text-[12px] font-extrabold">
          {preset === 'ex69'
            ? 'OA/OC = 4/6 = 2/3,  OB/OD = 2/3'
            : preset === 'ex3648'
              ? '3 / 6 = 4 / OD  ⇒  OD = 8'
              : `OA / OC = OB / OD = ${baseRatio}`}
        </text>
        <text x="0" y="270" className="fill-slate-600 text-[10px] font-semibold">
          Equivalently: AO / BO = CO / DO
        </text>
      </g>
    </Stage>
  );
}

/* ============================================================================
 * TR-16: Medians, Altitudes and Angle Bisectors Lab
 * ============================================================================ */

export function Sim16MediansAltitudes({ preset = 'median', values = {} }) {
  const isExplore = preset === 'explore';
  const progress = isExplore ? 100 : (values.progress ?? 100);

  const kindIdx = preset === 'median'
    ? 1
    : preset === 'altitude'
      ? 2
      : preset === 'bisector'
        ? 3
        : (values.kindIdx ?? 1);

  const k = preset === 'median'
    ? 1.5
    : preset === 'altitude'
      ? 2
      : preset === 'bisector'
        ? 1.5
        : (values.k ?? 1.5);

  const apexShift = preset === 'median'
    ? -15
    : preset === 'altitude'
      ? -20
      : preset === 'bisector'
        ? -15
        : (values.apexShift ?? -15);

  const showSub = progress >= 50;
  const showRatio = progress >= 90;

  const base1Px = 72;
  const h1Px = 62;
  const A = { x: 84, y: 222 };
  const B = { x: 84 + base1Px, y: 222 };
  const C = { x: 84 + base1Px / 2 + apexShift * 0.65, y: 222 - h1Px };

  const P = { x: 348, y: 222 };
  const Q = { x: 348 + base1Px * k, y: 222 };
  const R = { x: 348 + (base1Px / 2 + apexShift * 0.65) * k, y: 222 - h1Px * k };

  const findFoot = (X, Y, Z) => {
    if (kindIdx === 1) return midpoint(X, Y);
    if (kindIdx === 2) return altitudeFoot(Z, X, Y);
    return angleBisectorFoot(Z, X, Y);
  };

  const M = findFoot(A, B, C);
  const N = findFoot(P, Q, R);

  const mOutsideLeft = M.x < A.x - 1;
  const mOutsideRight = M.x > B.x + 1;
  const nOutsideLeft = N.x < P.x - 1;
  const nOutsideRight = N.x > Q.x + 1;
  const isObtuseExtension = kindIdx === 2 && (mOutsideLeft || mOutsideRight || nOutsideLeft || nOutsideRight);

  const kindName = kindIdx === 1 ? 'Medians' : kindIdx === 2 ? 'Altitudes' : 'Angle Bisectors';
  const subRule = kindIdx === 1
    ? 'SAS: AM/PN = AC/PR & ∠A = ∠P'
    : kindIdx === 2
      ? 'AA: ∠A = ∠P & ∠CMA = ∠RNP = 90°'
      : 'AA: ∠A = ∠P & ∠ACM = ∠PRN = ½∠C';

  const seg1Num = preset === 'median'
    ? 4
    : preset === 'altitude'
      ? 3
      : preset === 'bisector'
        ? 4
        : dist(C, M) / 15;
  const seg2Num = seg1Num * k;

  const titleText = `${kindName} in ΔABC ~ ΔPQR (k = ${formatNum(k, 1)}): CM = ${formatNum(seg1Num, 1)} → RN = ${formatNum(seg2Num, 1)}`;

  return (
    <Stage title={titleText}>
      {isObtuseExtension && (
        <>
          {mOutsideLeft && <line x1={M.x} y1={M.y} x2={A.x} y2={A.y} stroke="#64748b" strokeWidth="1.8" strokeDasharray="4 3" />}
          {mOutsideRight && <line x1={B.x} y1={B.y} x2={M.x} y2={M.y} stroke="#64748b" strokeWidth="1.8" strokeDasharray="4 3" />}
          {nOutsideLeft && <line x1={N.x} y1={N.y} x2={P.x} y2={P.y} stroke="#64748b" strokeWidth="1.8" strokeDasharray="4 3" />}
          {nOutsideRight && <line x1={Q.x} y1={Q.y} x2={N.x} y2={N.y} stroke="#64748b" strokeWidth="1.8" strokeDasharray="4 3" />}
        </>
      )}

      <TriangleFigure A={A} B={B} C={C} labels={['A', 'B', 'C']} fill="#f8fafc" stroke="#0f766e" />
      <TriangleFigure A={P} B={Q} C={R} labels={['P', 'Q', 'R']} fill="#f8fafc" stroke="#b45309" />

      {showSub && (
        <>
          <polygon points={`${A.x},${A.y} ${M.x},${M.y} ${C.x},${C.y}`} fill="#ccfbf1" fillOpacity="0.65" />
          <polygon points={`${P.x},${P.y} ${N.x},${N.y} ${R.x},${R.y}`} fill="#fef3c7" fillOpacity="0.7" />
        </>
      )}

      <line x1={C.x} y1={C.y} x2={M.x} y2={M.y} stroke="#4338ca" strokeWidth="2.4" />
      <line x1={R.x} y1={R.y} x2={N.x} y2={N.y} stroke="#4338ca" strokeWidth="2.4" />

      <circle cx={M.x} cy={M.y} r="3.4" fill="#4338ca" stroke="#ffffff" strokeWidth="1.2" />
      <text
        x={mOutsideLeft ? M.x - 12 : mOutsideRight ? M.x + 12 : M.x}
        y={mOutsideLeft || mOutsideRight ? M.y - 5 : M.y + 15}
        textAnchor="middle"
        className="fill-indigo-900 text-[11px] font-extrabold"
      >
        M
      </text>

      <circle cx={N.x} cy={N.y} r="3.4" fill="#4338ca" stroke="#ffffff" strokeWidth="1.2" />
      <text
        x={nOutsideLeft ? N.x - 12 : nOutsideRight ? N.x + 12 : N.x}
        y={nOutsideLeft || nOutsideRight ? N.y - 5 : N.y + 15}
        textAnchor="middle"
        className="fill-indigo-900 text-[11px] font-extrabold"
      >
        N
      </text>

      {kindIdx === 1 && (
        <>
          <line x1={(A.x + M.x) / 2} y1={A.y - 4} x2={(A.x + M.x) / 2} y2={A.y + 4} stroke="#0f766e" strokeWidth="2" />
          <line x1={(M.x + B.x) / 2} y1={B.y - 4} x2={(M.x + B.x) / 2} y2={B.y + 4} stroke="#0f766e" strokeWidth="2" />
          <line x1={(P.x + N.x) / 2} y1={P.y - 4} x2={(P.x + N.x) / 2} y2={P.y + 4} stroke="#b45309" strokeWidth="2" />
          <line x1={(N.x + Q.x) / 2} y1={Q.y - 4} x2={(N.x + Q.x) / 2} y2={Q.y + 4} stroke="#b45309" strokeWidth="2" />
        </>
      )}

      {kindIdx === 2 && (
        <>
          <RightAngleMark vertex={M} p1={C} p2={mOutsideLeft ? B : A} size={9} color="#4338ca" />
          <RightAngleMark vertex={N} p1={R} p2={nOutsideLeft ? Q : P} size={10} color="#4338ca" />
        </>
      )}

      {kindIdx === 3 && (
        <>
          <AngleArc vertex={C} p1={A} p2={M} r={16} color="#4338ca" ticks={1} />
          <AngleArc vertex={C} p1={M} p2={B} r={19} color="#4338ca" ticks={1} />
          <AngleArc vertex={R} p1={P} p2={N} r={20} color="#4338ca" ticks={1} />
          <AngleArc vertex={R} p1={N} p2={Q} r={23} color="#4338ca" ticks={1} />
        </>
      )}

      <AngleArc vertex={A} p1={B} p2={C} r={15} color="#0f766e" ticks={2} />
      <AngleArc vertex={P} p1={Q} p2={R} r={18} color="#b45309" ticks={2} />

      <text x="252" y="156" textAnchor="middle" className="fill-indigo-700 text-[12px] font-extrabold">
        {`~ (×${formatNum(k, 1)})`}
      </text>

      {isObtuseExtension && (
        <text
          x="180"
          y="62"
          textAnchor="middle"
          stroke="#ffffff"
          strokeWidth="3"
          style={{ paintOrder: 'stroke' }}
          className="fill-amber-800 text-[10.5px] font-bold"
        >
          Obtuse Δ: foot on extended base
        </text>
      )}

      <line x1="28" y1="250" x2="612" y2="250" stroke="#e2e8f0" strokeWidth="1" />

      <text x="320" y="268" textAnchor="middle" className={`text-[10px] font-bold uppercase tracking-wide ${showRatio ? 'fill-teal-800' : 'fill-slate-600'}`}>
        {`${kindName} & Similar Sub-Triangles`}
      </text>
      <text x="320" y="288" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {kindIdx === 1
          ? 'Construction: M, N are midpoints (AM = MB, PN = NQ)'
          : kindIdx === 2
            ? 'Construction: CM ⊥ line AB  &  RN ⊥ line PQ (right angles at M, N)'
            : 'Construction: ∠ACM = ∠BCM = ½∠C  &  ∠PRN = ∠QRN = ½∠R'}
      </text>
      <text x="320" y="308" textAnchor="middle" className="fill-indigo-800 text-[11px] font-bold">
        {showSub ? `Sub-triangles: ΔAMC ~ ΔPNR  (${subRule})` : 'Advance to step 2 to identify similar sub-triangles'}
      </text>
      <Caption x={320} y={336} tone={showRatio ? 'teal' : 'slate'}>
        {showRatio
          ? `Ratio check: CM / RN = ${formatNum(seg1Num, 1)} / ${formatNum(seg2Num, 1)} = 1 / ${formatNum(k, 1)} = AB / PQ`
          : 'Step 3 verifies CM / RN matches side scale k'}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * TR-17: Moving Person and Lamp-Post Shadow
 * ============================================================================ */

export function Sim17LampShadow({ preset = 'ncert', values = {} }) {
  const isPractice = preset === 'practice';
  const isMove = preset === 'move';
  const progress = isMove ? 100 : (values.progress ?? 100);

  const H = isPractice ? 4 : preset === 'ncert' ? 3.6 : (values.H ?? 3.6);
  const h = isPractice ? 1 : 0.9;
  const v = isPractice ? 1.5 : preset === 'ncert' ? 1.2 : (values.v ?? 1.2);
  const targetT = isPractice ? 6 : preset === 'ncert' ? 4 : (values.t ?? 4);

  const simKey = `${preset}-${H}-${h}-${v}-${targetT}`;
  const [animState, setAnimState] = useState({ key: simKey, t: targetT, playing: false });
  const isPlaying = animState.key === simKey ? animState.playing : false;
  const animT = animState.key === simKey ? animState.t : targetT;
  const animTRef = useRef(animT);

  useEffect(() => {
    animTRef.current = animT;
  }, [animT]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    let rafId = 0;
    let startTime = null;
    const durationMs = 3600;
    const endT = Math.max(0.5, targetT);
    const startOffset = (clamp01(animTRef.current / endT)) * durationMs;

    const tick = (now) => {
      if (startTime === null) startTime = now - startOffset;
      const elapsed = now - startTime;
      if (elapsed >= durationMs) {
        setAnimState({ key: simKey, t: endT, playing: false });
        return;
      }
      const nextT = (elapsed / durationMs) * endT;
      setAnimState({ key: simKey, t: nextT, playing: true });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [simKey, targetT, isPlaying]);

  const effectiveT = progress <= 5 ? 0 : isPlaying ? animT : targetT;
  const res = lampShadow(H, h, v, effectiveT);
  const targetRes = lampShadow(H, h, v, targetT);

  const maxTipM = Math.max(7.5, targetRes.valid ? targetRes.tipX : 8, res.valid ? res.tipX : 8);
  const pxPerMX = Math.min(48, 460 / maxTipM);
  const pxPerMY = 34;

  const groundY = 236;
  const lampX = 86;
  const lampTopY = groundY - H * pxPerMY;
  const L = res.valid ? res.L : 0;
  const s = res.valid ? res.s : 0;
  const personX = lampX + L * pxPerMX;
  const headY = groundY - h * pxPerMY;
  const tipX = lampX + (L + s) * pxPerMX;

  const showWalk = progress >= 50;
  const showAA = progress >= 90;

  const A = { x: lampX, y: lampTopY };
  const B = { x: lampX, y: groundY };
  const C = { x: personX, y: headY };
  const D = { x: personX, y: groundY };
  const E = { x: tipX, y: groundY };

  const togglePlay = () => {
    if (isPlaying) {
      setAnimState({ key: simKey, t: animT, playing: false });
      return;
    }
    const restartFrom = animT >= targetT - 0.05 ? 0 : animT;
    animTRef.current = restartFrom;
    setAnimState({ key: simKey, t: restartFrom, playing: true });
  };

  const titleText = `Lamp H = ${formatNum(H, 1)} m, person h = ${formatNum(h, 1)} m, t = ${formatNum(effectiveT, 1)} s  →  L = ${formatNum(L, 2)} m, shadow s = ${formatNum(s, 2)} m`;

  return (
    <Stage title={titleText}>
      <line x1="36" y1={groundY} x2="604" y2={groundY} stroke="#475569" strokeWidth="3" strokeLinecap="round" />

      {showAA && res.valid && L > 0.05 && (
        <>
          <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${E.x},${E.y}`} fill="#fef9c3" fillOpacity="0.45" />
          <polygon points={`${C.x},${C.y} ${D.x},${D.y} ${E.x},${E.y}`} fill="#ccfbf1" fillOpacity="0.55" />
        </>
      )}

      <rect x={lampX - 4} y={lampTopY} width="8" height={H * pxPerMY} rx="2" fill="#334155" />
      <path d={`M ${lampX - 4} ${lampTopY + 4} Q ${lampX + 8} ${lampTopY - 8} ${lampX + 18} ${lampTopY + 2}`} fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <circle cx={lampX} cy={lampTopY} r="7" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />

      {showWalk && (
        <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke="#eab308" strokeWidth="2" strokeDasharray="5 3" />
      )}

      {s > 0.02 && (
        <line x1={D.x} y1={groundY} x2={E.x} y2={groundY} stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
      )}

      <g>
        <line x1={personX} y1={groundY} x2={personX - 4} y2={groundY - h * pxPerMY * 0.42} stroke="#0f766e" strokeWidth="2.6" strokeLinecap="round" />
        <line x1={personX} y1={groundY} x2={personX + 4} y2={groundY - h * pxPerMY * 0.42} stroke="#0f766e" strokeWidth="2.6" strokeLinecap="round" />
        <line x1={personX} y1={groundY - h * pxPerMY * 0.42} x2={personX} y2={headY + 6} stroke="#0f766e" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx={personX} cy={headY + 3.5} r="4.2" fill="#0f766e" />
      </g>

      <RightAngleMark vertex={B} p1={A} p2={E} size={10} color="#334155" />
      {L > 0.1 && <RightAngleMark vertex={D} p1={C} p2={E} size={8} color="#0f766e" />}
      {showAA && s > 0.08 && <AngleArc vertex={E} p1={D} p2={C} r={18} color="#b45309" ticks={1} />}

      <text x={lampX - 16} y={lampTopY} textAnchor="end" className="fill-slate-900 text-[11px] font-extrabold">A</text>
      <text x={lampX - 16} y={groundY - 4} textAnchor="end" className="fill-slate-900 text-[11px] font-extrabold">B</text>
      <text x={lampX - 14} y={(lampTopY + groundY) / 2} textAnchor="end" className="fill-amber-800 text-[10.5px] font-bold">
        {`H=${formatNum(H, 1)}m`}
      </text>

      {L > 0.1 && (
        <>
          <text x={personX} y={headY - 10} textAnchor="middle" className="fill-teal-900 text-[11px] font-extrabold">C</text>
          <text x={personX} y={groundY + 14} textAnchor="middle" className="fill-teal-900 text-[11px] font-extrabold">D</text>
          <text
            x={L < 1.5 ? personX + 10 : personX - 10}
            y={(headY + groundY) / 2}
            textAnchor={L < 1.5 ? 'start' : 'end'}
            className="fill-teal-800 text-[10px] font-bold"
          >
            {`h=${formatNum(h, 1)}m`}
          </text>
        </>
      )}

      {s > 0.05 && (
        <text x={tipX + 6} y={groundY + 14} textAnchor="start" className="fill-slate-900 text-[11px] font-extrabold">E</text>
      )}

      {L > 0.25 && s > 0.2 && ((personX + tipX) / 2 - (lampX + personX) / 2) >= 68 ? (
        <>
          <text x={(lampX + personX) / 2} y={groundY + 26} textAnchor="middle" className="fill-slate-700 text-[10.5px] font-bold">
            {`L = ${formatNum(L, 2)} m`}
          </text>
          <text x={(personX + tipX) / 2} y={groundY + 26} textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
            {`s = ${formatNum(s, 2)} m`}
          </text>
        </>
      ) : (L > 0.05 || s > 0.05) && (
        <text x={lampX} y={groundY + 26} textAnchor="start" className="fill-slate-700 text-[10.5px] font-bold">
          {`L = ${formatNum(L, 2)} m,  s = ${formatNum(s, 2)} m`}
        </text>
      )}

      {targetT > 0 && (
        <g transform="translate(552, 56)" onClick={togglePlay} style={{ cursor: 'pointer' }}>
          <rect
            x="-54"
            y="-12"
            width="108"
            height="24"
            rx="12"
            fill={isPlaying ? '#fef3c7' : '#ccfbf1'}
            stroke={isPlaying ? '#b45309' : '#0f766e'}
            strokeWidth="1.5"
          />
          <text y="3.5" textAnchor="middle" className={`text-[10.5px] font-bold ${isPlaying ? 'fill-amber-900' : 'fill-teal-900'}`}>
            {isPlaying ? 'Pause Walk' : animT >= targetT - 0.05 ? 'Replay Walk' : 'Play Walk'}
          </text>
        </g>
      )}

      <line x1="28" y1="278" x2="612" y2="278" stroke="#e2e8f0" strokeWidth="1" />
      <text x="320" y="296" textAnchor="middle" className={`text-[10px] font-bold uppercase tracking-wide ${showAA ? 'fill-teal-800' : 'fill-slate-600'}`}>
        Nested Right Triangles (AA Similarity)
      </text>
      <text x="320" y="316" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {`∠B = ∠D = 90°  &  common ∠E  ⇒  ΔABE ~ ΔCDE (AA)  ⇒  (L + s) / s = H / h`}
      </text>
      <Caption x={320} y={340} tone={showAA ? 'teal' : 'slate'}>
        {`s = h·L / (H − h) = (${formatNum(h, 1)} × ${formatNum(L, 2)}) / (${formatNum(H, 1)} − ${formatNum(h, 1)}) = ${formatNum(s, 2)} m`}
      </Caption>
    </Stage>
  );
}

/* ============================================================================
 * TR-18: Tower Height Measurement Mission
 * ============================================================================ */

function MeasuringTape({ x1, x2, y, label }) {
  const len = Math.max(0, x2 - x1);
  const tickCount = Math.max(3, Math.min(14, Math.floor(len / 14)));
  return (
    <g>
      <rect x={x1} y={y} width={len} height="9" rx="2" fill="#fde68a" stroke="#b45309" strokeWidth="1.2" />
      {Array.from({ length: tickCount + 1 }, (_, i) => {
        const tx = x1 + (len * i) / tickCount;
        return (
          <line
            key={`tape-${i}`}
            x1={tx}
            y1={y}
            x2={tx}
            y2={y + (i % 2 === 0 ? 6 : 3.5)}
            stroke="#92400e"
            strokeWidth="1"
          />
        );
      })}
      <text x={(x1 + x2) / 2} y={y + 21} textAnchor="middle" className="fill-amber-900 text-[10.5px] font-extrabold">
        {label}
      </text>
    </g>
  );
}

export function Sim18TowerShadow({ preset = 'ex15', values = {} }) {
  const isTree = preset === 'tree';
  const isExplore = preset === 'explore';
  const progress = isExplore ? 100 : (values.progress ?? 100);

  const hPole = preset === 'ex15' ? 6 : isTree ? 2 : (values.hPole ?? 6);
  const sPole = preset === 'ex15' ? 4 : isTree ? 1.5 : (values.sPole ?? 4);
  const sTower = preset === 'ex15' ? 28 : isTree ? 9 : (values.sTower ?? 28);

  const res = towerHeight(hPole, sPole, sTower);
  const H = res.valid ? res.H : 0;
  const sunRad = Math.atan2(hPole, sPole);
  const sunDeg = (sunRad * 180) / Math.PI;
  const tanTheta = hPole / sPole;

  const showRays = progress >= 50;
  const showSolve = progress >= 90;

  const groundY = 226;

  // Keep exact same sun elevation angle θ in both triangles while preventing clipping
  const poleH = Math.min(72, Math.max(38, 128 * Math.min(1, tanTheta * 0.55)));
  const poleS = Math.min(126, poleH / tanTheta);
  const adjPoleH = poleS * tanTheta;

  const maxTowerS = 240;
  const maxTowerH = 152;
  const rawTowerH = Math.max(adjPoleH * 1.45, Math.min(maxTowerH, adjPoleH * Math.min(3.4, Math.max(1.5, sTower / sPole))));
  const towerS = Math.min(maxTowerS, rawTowerH / tanTheta);
  const towerH = towerS * tanTheta;

  const B = { x: 96, y: groundY };
  const A = { x: 96, y: groundY - adjPoleH };
  const C = { x: 96 + poleS, y: groundY };

  const Q = { x: 320, y: groundY };
  const P = { x: 320, y: groundY - towerH };
  const R = { x: 320 + towerS, y: groundY };

  const rayStart1 = { x: A.x - 24 * Math.cos(sunRad), y: A.y - 24 * Math.sin(sunRad) };
  const rayStart2 = { x: P.x - 24 * Math.cos(sunRad), y: P.y - 24 * Math.sin(sunRad) };

  const targetName = isTree ? 'Tree' : 'Tower';
  const titleText = `Pole ${formatNum(hPole, 1)} m (shadow ${formatNum(sPole, 1)} m) & ${targetName} shadow ${formatNum(sTower, 1)} m  →  H = ${formatNum(H, 1)} m`;

  return (
    <Stage title={titleText}>
      <g transform="translate(56, 62)">
        <circle r="15" fill="#fde047" stroke="#eab308" strokeWidth="2" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={`sunray-${deg}`}
              x1={18 * Math.cos(rad)}
              y1={18 * Math.sin(rad)}
              x2={23 * Math.cos(rad)}
              y2={23 * Math.sin(rad)}
              stroke="#eab308"
              strokeWidth="2"
              strokeLinecap="round"
            />
          );
        })}
      </g>

      <line x1="34" y1={groundY} x2="606" y2={groundY} stroke="#475569" strokeWidth="3" strokeLinecap="round" />

      {showRays && (
        <>
          <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#ccfbf1" fillOpacity="0.45" />
          <polygon points={`${P.x},${P.y} ${Q.x},${Q.y} ${R.x},${R.y}`} fill="#fef3c7" fillOpacity="0.5" />
        </>
      )}

      {/* Vertical Pole */}
      <rect x={B.x - 4} y={A.y} width="8" height={adjPoleH} rx="2" fill="#0f766e" />
      <rect x={B.x - 4} y={A.y + adjPoleH * 0.25} width="8" height={adjPoleH * 0.2} fill="#ffffff" opacity="0.85" />
      <rect x={B.x - 4} y={A.y + adjPoleH * 0.65} width="8" height={adjPoleH * 0.2} fill="#ffffff" opacity="0.85" />

      {/* Tower or Tree */}
      {isTree ? (
        <g>
          <rect x={Q.x - 6} y={P.y + towerH * 0.52} width="12" height={towerH * 0.48} rx="2" fill="#92400e" />
          <circle cx={Q.x} cy={P.y + towerH * 0.34} r={Math.min(34, towerH * 0.34)} fill="#15803d" opacity="0.92" />
          <circle cx={Q.x - 14} cy={P.y + towerH * 0.44} r={Math.min(24, towerH * 0.24)} fill="#16a34a" opacity="0.9" />
          <circle cx={Q.x + 14} cy={P.y + towerH * 0.44} r={Math.min(24, towerH * 0.24)} fill="#16a34a" opacity="0.9" />
        </g>
      ) : (
        <g>
          <polygon
            points={`${Q.x - 14},${Q.y} ${Q.x + 14},${Q.y} ${Q.x + 6},${P.y + 12} ${Q.x - 6},${P.y + 12}`}
            fill="#cbd5e1"
            stroke="#334155"
            strokeWidth="2"
          />
          <rect x={Q.x - 8} y={P.y} width="16" height="14" rx="2" fill="#475569" />
          <line x1={Q.x} y1={P.y} x2={Q.x} y2={P.y - 10} stroke="#334155" strokeWidth="2.5" />
        </g>
      )}

      {showRays && (
        <>
          <line x1={rayStart1.x} y1={rayStart1.y} x2={C.x} y2={C.y} stroke="#eab308" strokeWidth="2.2" />
          <line x1={rayStart2.x} y1={rayStart2.y} x2={R.x} y2={R.y} stroke="#eab308" strokeWidth="2.2" />
          <ParallelTick p1={A} p2={C} count={1} color="#ca8a04" />
          <ParallelTick p1={P} p2={R} count={1} color="#ca8a04" />
        </>
      )}

      <RightAngleMark vertex={B} p1={A} p2={C} size={9} color="#0f766e" />
      <RightAngleMark vertex={Q} p1={P} p2={R} size={10} color="#b45309" />
      {showRays && (
        <>
          <AngleArc vertex={C} p1={B} p2={A} r={18} color="#ca8a04" ticks={1} label="θ" />
          <AngleArc vertex={R} p1={Q} p2={P} r={20} color="#ca8a04" ticks={1} label="θ" />
        </>
      )}

      <MeasuringTape x1={B.x} x2={C.x} y={groundY + 5} label={`s₁ = ${formatNum(sPole, 1)} m`} />
      <MeasuringTape x1={Q.x} x2={R.x} y={groundY + 5} label={`s₂ = ${formatNum(sTower, 1)} m`} />

      <text x={B.x - 10} y={A.y + adjPoleH / 2} textAnchor="end" className="fill-teal-900 text-[10.5px] font-extrabold">
        {`h = ${formatNum(hPole, 1)} m`}
      </text>
      <text x={Q.x - 18} y={P.y + towerH / 2} textAnchor="end" className="fill-slate-900 text-[11px] font-extrabold">
        {showSolve ? `H = ${formatNum(H, 1)} m` : 'H = ?'}
      </text>

      {[
        { pt: A, lbl: 'A', dx: 0, dy: -10 },
        { pt: B, lbl: 'B', dx: -12, dy: -3 },
        { pt: C, lbl: 'C', dx: 8, dy: -8 },
        { pt: P, lbl: 'P', dx: 0, dy: -16 },
        { pt: Q, lbl: 'Q', dx: -22, dy: -3 },
        { pt: R, lbl: 'R', dx: 8, dy: -8 },
      ].map((item) => (
        <text
          key={item.lbl}
          x={item.pt.x + item.dx}
          y={item.pt.y + item.dy}
          textAnchor="middle"
          className="fill-slate-800 text-[10.5px] font-extrabold"
        >
          {item.lbl}
        </text>
      ))}

      <line x1="28" y1="268" x2="612" y2="268" stroke="#e2e8f0" strokeWidth="1" />
      <text x="320" y="286" textAnchor="middle" className={`text-[10px] font-bold uppercase tracking-wide ${showSolve ? 'fill-teal-800' : 'fill-slate-600'}`}>
        Simultaneous Shadow Similarity
      </text>
      <text x="320" y="305" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {`Same sun elevation θ ≈ ${formatNum(sunDeg, 1)}° & vertical 90°  ⇒  ΔABC ~ ΔPQR (AA)`}
      </text>
      <text x="320" y="323" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold">
        {`H / h = s₂ / s₁  ⇒  H = ${formatNum(hPole, 1)} × (${formatNum(sTower, 1)} / ${formatNum(sPole, 1)})`}
      </text>
      <Caption x={320} y={344} tone={showSolve ? 'teal' : 'amber'}>
        {showSolve
          ? `${targetName} height H = ${formatNum(H, 2)} m  (shadow scale = ×${formatNum(res.scale, 2)})`
          : 'Advance to solve the inaccessible height'}
      </Caption>
    </Stage>
  );
}
