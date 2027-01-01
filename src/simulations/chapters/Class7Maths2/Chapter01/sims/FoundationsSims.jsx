// Class 7 Maths Part 2 Chapter 1 — Foundations of Congruence (S01–S05)
import {
  LabCanvas,
  GeoGrid,
  VertexDot,
  TickMarks,
  AngleArc,
  RightAngleBox,
  SegmentLengthLabel,
  StatusPill,
  NoteFooter,
} from './GeoPrimitives';
import { degToRad } from '../gtMath';

/* S01 — Signboard Replica Explorer */
export function Sim01Signboard({ preset = 'free', values = {} }) {
  const angle = preset === 'exact' || preset === 'overlay' ? 80 : values.angle ?? 55;
  const showOverlay = preset === 'overlay';
  // B is vertex, BA = 4 cm (scaled 20 px/cm = 80), BC = 8 cm (160)
  const makeCheck = (bx, by, deg, scale = 18) => {
    const rad = degToRad(deg);
    const A = { x: bx - 4 * scale * 0.45, y: by - 4 * scale * 0.89 };
    // Rotate arm BC relative to BA direction
    const baAng = Math.atan2(A.y - by, A.x - bx);
    const bcAng = baAng + rad;
    const C = { x: bx + Math.cos(bcAng) * 8 * scale, y: by + Math.sin(bcAng) * 8 * scale };
    return { A, B: { x: bx, y: by }, C };
  };

  const target = makeCheck(showOverlay ? 280 : 172, 232, 80, 17);
  const student = makeCheck(showOverlay ? 280 : 418, 232, angle, 17);
  const isMatch = angle === 80;

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      {/* Target signboard */}
      <g>
        <text x={showOverlay ? 280 : 172} y="82" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="800">
          {showOverlay ? 'Target (80°) + Your Copy Overlaid' : 'TARGET SIGNBOARD (∠B = 80°)'}
        </text>
        <polyline points={`${target.A.x},${target.A.y} ${target.B.x},${target.B.y} ${target.C.x},${target.C.y}`} fill="none" stroke="#0f766e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <AngleArc vertex={target.B} p1={target.A} p2={target.C} r={26} color="#0f766e" label="80°" />
        <VertexDot {...target.A} label="A" dy={-10} color="#0f766e" />
        <VertexDot {...target.B} label="B" dy={18} color="#0f766e" />
        <VertexDot {...target.C} label="C" dx={12} dy={-8} color="#0f766e" />
        <SegmentLengthLabel a={target.A} b={target.B} text="4 cm" offset={-18} color="#0f766e" />
        <SegmentLengthLabel a={target.B} b={target.C} text="8 cm" offset={16} color="#0f766e" />
      </g>

      {/* Movable / adjustable student copy */}
      <g opacity={showOverlay ? 0.85 : 1}>
        {!showOverlay && (
          <text x="418" y="82" textAnchor="middle" fill={isMatch ? '#059669' : '#e11d48'} fontSize="11" fontWeight="800">
            YOUR COPY (∠B = {angle}°)
          </text>
        )}
        <polyline points={`${student.A.x},${student.A.y} ${student.B.x},${student.B.y} ${student.C.x},${student.C.y}`} fill="none" stroke={isMatch ? '#10b981' : '#e11d48'} strokeWidth={showOverlay ? 3.5 : 6} strokeDasharray={showOverlay && !isMatch ? '6 4' : undefined} strokeLinecap="round" strokeLinejoin="round" />
        {!showOverlay && (
          <>
            <AngleArc vertex={student.B} p1={student.A} p2={student.C} r={26} color={isMatch ? '#10b981' : '#e11d48'} label={`${angle}°`} />
            <VertexDot {...student.A} label="A" dy={-10} color={isMatch ? '#10b981' : '#e11d48'} />
            <VertexDot {...student.B} label="B" dy={18} color={isMatch ? '#10b981' : '#e11d48'} />
            <VertexDot {...student.C} label="C" dx={12} dy={-8} color={isMatch ? '#10b981' : '#e11d48'} />
            <SegmentLengthLabel a={student.A} b={student.B} text="4 cm" offset={-18} />
            <SegmentLengthLabel a={student.B} b={student.C} text="8 cm" offset={16} />
          </>
        )}
      </g>

      <StatusPill
        x={320}
        y={42}
        text={isMatch ? 'Exact Replica! AB=4, BC=8 & ∠ABC=80° Match!' : `Same Lengths (4 & 8 cm), Different Angle (${angle}° ≠ 80°)`}
        tone={isMatch ? 'emerald' : 'rose'}
        width={356}
      />
      <NoteFooter text="Fixing two lengths AND the included angle guarantees congruent replicas." y={346} />
    </LabCanvas>
  );
}

/* S02 — Superimpose, Rotate & Flip Studio */
export function Sim02SuperimposeStudio({ preset = 'notch', values = {} }) {
  const slide = values.slide ?? 25;
  const rot = values.rot ?? 0;
  const k = slide / 100;
  const xTarget = 240;
  const xCopy = 415 - k * (415 - xTarget);

  const drawShape = (kind, cx, cy, stroke, fill, angle = 0) => (
    <g transform={`translate(${cx}, ${cy}) rotate(${angle})`}>
      {kind === 'notch' && (
        <path d="M 0 -46 A 46 46 0 1 0 46 0 L 0 0 Z" fill={fill} stroke={stroke} strokeWidth="3" />
      )}
      {kind === 'lShape' && (
        <path d="M -34 -42 L 34 -42 L 34 42 L 16 42 L 16 -24 L -34 -24 Z" fill={fill} stroke={stroke} strokeWidth="3" />
      )}
      {kind === 'leaf' && (
        <path d="M -36 32 Q -38 -28 36 -32 Q 38 28 -36 32 Z" fill={fill} stroke={stroke} strokeWidth="3" />
      )}
      {kind === 'cloud' && (
        <path d="M -38 14 Q -46 -12 -20 -16 Q -8 -38 18 -24 Q 44 -20 40 14 Z" fill={fill} stroke={stroke} strokeWidth="3" />
      )}
    </g>
  );

  const isDecoy = preset === 'cloud';
  const copyScale = isDecoy ? 0.72 : 1;

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      {drawShape(preset, xTarget, 184, '#0f766e', 'rgba(15, 118, 110, 0.16)', 0)}
      <g transform={`translate(${xCopy}, 184) scale(${copyScale}) translate(${-xCopy}, -184)`}>
        {drawShape(preset, xCopy, 184, isDecoy ? '#e11d48' : '#0284c7', isDecoy ? 'rgba(225, 29, 72, 0.18)' : 'rgba(2, 132, 199, 0.18)', rot)}
      </g>

      <StatusPill
        x={320}
        y={42}
        text={
          isDecoy
            ? 'Cloud Pair: Same Shape, Smaller Size → NOT Congruent!'
            : slide >= 95 && rot === 0
              ? 'Exact Edge-to-Edge Overlap → CONGRUENT!'
              : `Slide ${slide}% • Rotate ${rot}° — Align onto Target!`
        }
        tone={isDecoy ? 'rose' : slide >= 95 && rot === 0 ? 'emerald' : 'sky'}
        width={356}
      />
      <NoteFooter text="Rotation and flipping are rigid motions — they preserve size and shape completely." y={346} />
    </LabCanvas>
  );
}

/* S03 — Circle Congruence Checker */
export function Sim03CircleChecker({ preset = 'diff', values = {} }) {
  const r1 = values.r1 ?? 45;
  const r2 = preset === 'same' || preset === 'overlay' ? r1 : values.r2 ?? 35;
  const overlay = preset === 'overlay';
  const match = r1 === r2;

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <g transform={`translate(${overlay ? 320 : 210}, 184)`}>
        <circle cx="0" cy="0" r={r1} fill="#0f766e" fillOpacity="0.14" stroke="#0f766e" strokeWidth="3" />
        <line x1="0" y1="0" x2={r1} y2="0" stroke="#0f766e" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="4" fill="#0f766e" />
        <text x={r1 / 2} y="-8" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="800">r₁ = {r1} mm</text>
      </g>

      <g transform={`translate(${overlay ? 320 : 430}, 184)`}>
        <circle cx="0" cy="0" r={r2} fill={match ? '#10b981' : '#e11d48'} fillOpacity="0.14" stroke={match ? '#10b981' : '#e11d48'} strokeWidth="3" strokeDasharray={overlay ? '6 4' : undefined} />
        <line x1="0" y1="0" x2={-r2} y2="0" stroke={match ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
        <circle cx="0" cy="0" r="4" fill={match ? '#10b981' : '#e11d48'} />
        <text x={-r2 / 2} y="18" textAnchor="middle" fill={match ? '#059669' : '#be123c'} fontSize="11" fontWeight="800">r₂ = {r2} mm</text>
      </g>

      <StatusPill
        x={320}
        y={42}
        text={match ? `r₁ = r₂ = ${r1} mm → Circles Are CONGRUENT!` : `r₁ (${r1}) ≠ r₂ (${r2}) → Gap of ${Math.abs(r1 - r2)} mm (NOT Congruent)`}
        tone={match ? 'emerald' : 'rose'}
        width={356}
      />
      <NoteFooter text="Q3a & Q4a: One measurement (radius or diameter) completely determines circle congruence." y={346} />
    </LabCanvas>
  );
}

/* S04 — Rectangle Congruence Checker */
export function Sim04RectangleChecker({ preset = 'rot90' }) {
  const cases = {
    rot90: { w1: 6, h1: 4, w2: 4, h2: 6, cong: true, msg: '4×6 vs 6×4 (Rotated 90°) → CONGRUENT!' },
    sameArea: { w1: 6, h1: 4, w2: 8, h2: 3, cong: false, msg: 'Both Area = 24, Different Sides → NOT Congruent!' },
    samePerim: { w1: 6, h1: 4, w2: 5, h2: 5, cong: false, msg: 'Both Perimeter = 20, Different Sides → NOT Congruent!' },
  };
  const c = cases[preset] || cases.rot90;
  const s = 22;

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <g transform={`translate(185, 184)`}>
        <rect x={(-c.w1 * s) / 2} y={(-c.h1 * s) / 2} width={c.w1 * s} height={c.h1 * s} rx="4" fill="#0f766e" fillOpacity="0.18" stroke="#0f766e" strokeWidth="3" />
        <text x="0" y="5" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="900">{c.w1} × {c.h1}</text>
        <text x="0" y={(c.h1 * s) / 2 + 22} textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">
          Area = {c.w1 * c.h1} • P = {2 * (c.w1 + c.h1)}
        </text>
      </g>

      <g transform={`translate(455, 184)`}>
        <rect x={(-c.w2 * s) / 2} y={(-c.h2 * s) / 2} width={c.w2 * s} height={c.h2 * s} rx="4" fill={c.cong ? '#10b981' : '#e11d48'} fillOpacity="0.18" stroke={c.cong ? '#10b981' : '#e11d48'} strokeWidth="3" />
        <text x="0" y="5" textAnchor="middle" fill={c.cong ? '#065f46' : '#9f1239'} fontSize="13" fontWeight="900">{c.w2} × {c.h2}</text>
        <text x="0" y={(c.h2 * s) / 2 + 22} textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">
          Area = {c.w2 * c.h2} • P = {2 * (c.w2 + c.h2)}
        </text>
      </g>

      <StatusPill x={320} y={42} text={c.msg} tone={c.cong ? 'emerald' : 'rose'} width={376} />
      <NoteFooter text="Q3b & Q4b: Both adjacent side lengths (length and breadth) must match to prove rectangle congruence." y={346} />
    </LabCanvas>
  );
}

/* S05 — Composite Figure Congruence Checker (p. 4 Q4 Y-shape) */
export function Sim05CompositeY({ preset = 'match' }) {
  const renderY = (cx, cy, spreadDeg, armLen, stemLen, color, label) => {
    const rad = degToRad(spreadDeg);
    const J = { x: cx, y: cy };
    const L = { x: cx - Math.sin(rad) * armLen, y: cy - Math.cos(rad) * armLen };
    const R = { x: cx + Math.sin(rad) * armLen, y: cy - Math.cos(rad) * armLen };
    const B = { x: cx, y: cy + stemLen };
    return (
      <g>
        <line x1={B.x} y1={B.y} x2={J.x} y2={J.y} stroke={color} strokeWidth="6" strokeLinecap="round" />
        <line x1={J.x} y1={J.y} x2={L.x} y2={L.y} stroke={color} strokeWidth="6" strokeLinecap="round" />
        <line x1={J.x} y1={J.y} x2={R.x} y2={R.y} stroke={color} strokeWidth="6" strokeLinecap="round" />
        <AngleArc vertex={J} p1={L} p2={R} r={24} color={color} label={`${spreadDeg * 2}°`} />
        <TickMarks a={J} b={L} count={1} color="#0f172a" />
        <TickMarks a={J} b={R} count={1} color="#0f172a" />
        <text x={cx} y={cy + stemLen + 26} textAnchor="middle" fill={color} fontSize="11" fontWeight="800">{label}</text>
      </g>
    );
  };

  const rightAngle = preset === 'angleDiff' ? 50 : 34;
  const rightArm = preset === 'armDiff' ? 50 : 72;
  const cong = preset === 'match';

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      {renderY(190, 188, 34, 72, 64, '#0f766e', 'Reference Y (68°)')}
      {renderY(450, 188, rightAngle, rightArm, 64, cong ? '#10b981' : '#e11d48', preset === 'angleDiff' ? 'Altered Angle (100°)' : preset === 'armDiff' ? 'Shorter Upper Arms' : 'Twin Y (68°)')}
      <StatusPill
        x={320}
        y={42}
        text={cong ? 'All 3 Lengths + All Junction Angles Match → CONGRUENT!' : preset === 'angleDiff' ? 'Same Arm Lengths, Different Angle → NOT Congruent!' : 'Same Angle, Different Arm Length → NOT Congruent!'}
        tone={cong ? 'emerald' : 'rose'}
        width={388}
      />
      <NoteFooter text="p. 4 Q4: Measure every segment AND every angle at the junction to confirm Y-figure congruence." y={346} />
    </LabCanvas>
  );
}
