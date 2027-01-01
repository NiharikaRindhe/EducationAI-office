// Class 7 Maths Part 2 Chapter 6 — Eyes, Perpendicular Bisector, Rope & Angle Bisector (S01–S10)
import { LabCanvas, DraftBackdrop, StatusPill, NoteFooter, RightAngleMark, PointDot } from './EuclidPrimitives';
import { circleIntersections, angleDeg, dist } from '../euclidEngine';

/* S01 — Symmetrical Eyes Arc Constructor */
export function Sim01EyesArc({ preset = 'narrow', values = {} }) {
  const r = preset === 'wide' ? 95 : values.r ?? 120;
  const X = { x: 240, y: 186 };
  const Y = { x: 400, y: 186 };
  const [A, B] = circleIntersections(X, r, Y, r);
  const top = A.y < B.y ? A : B;
  const bot = A.y < B.y ? B : A;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1="160" y1="186" x2="480" y2="186" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="6 4" />
      <circle cx={X.x} cy={X.y} r={r} fill="none" stroke="#bae6fd" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx={Y.x} cy={Y.y} r={r} fill="none" stroke="#bae6fd" strokeWidth="1.2" strokeDasharray="4 4" />
      {/* Symmetrical eye arcs */}
      <path d={`M ${X.x} ${X.y} A ${r} ${r} 0 0 1 ${Y.x} ${Y.y}`} fill="#ccfbf1" fillOpacity="0.45" stroke="#0f766e" strokeWidth="3" />
      <path d={`M ${X.x} ${X.y} A ${r} ${r} 0 0 0 ${Y.x} ${Y.y}`} fill="#ccfbf1" fillOpacity="0.45" stroke="#0f766e" strokeWidth="3" />
      {preset === 'free' && (
        <path d="M 240 186 Q 312 132 400 186 Q 332 222 240 186" fill="none" stroke="#e11d48" strokeWidth="2.2" strokeDasharray="5 3" />
      )}
      <circle cx="320" cy="186" r="14" fill="#0f172a" />
      <circle cx="325" cy="181" r="4" fill="#ffffff" />
      <PointDot x={X.x} y={X.y} label="X" dx={-14} dy={4} color="#0f766e" />
      <PointDot x={Y.x} y={Y.y} label="Y" dx={14} dy={4} color="#0f766e" />
      <PointDot x={top.x} y={top.y} label="A" dy={-10} color="#0284c7" />
      <PointDot x={bot.x} y={bot.y} label="B" dy={18} color="#0284c7" />
      <StatusPill x={320} y={42} text={`Equal Radii r = ${r} px → AX = AY = BX = BY`} tone="teal" width={320} />
      <NoteFooter text={preset === 'free' ? 'Dashed red freehand curve wobbles; equal compass radii lock mirror symmetry!' : 'Both arcs share identical radius r > XY/2 across supporting line XY.'} y={346} />
    </LabCanvas>
  );
}

/* S02 — Perpendicular Bisector Two-Stage Proof */
export function Sim02BisectorProof({ preset = 's3' }) {
  const X = { x: 210, y: 186 };
  const Y = { x: 430, y: 186 };
  const A = { x: 320, y: 92 };
  const B = { x: 320, y: 280 };
  const O = { x: 320, y: 186 };
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {preset === 's1' && (
        <>
          <polygon points="320,92 320,280 210,186" fill="#ccfbf1" fillOpacity="0.65" stroke="#0f766e" strokeWidth="2.2" />
          <polygon points="320,92 320,280 430,186" fill="#e0f2fe" fillOpacity="0.65" stroke="#0284c7" strokeWidth="2.2" />
        </>
      )}
      {preset !== 's1' && (
        <>
          <polygon points="320,92 320,186 210,186" fill="#fef3c7" fillOpacity="0.7" stroke="#d97706" strokeWidth="2.2" />
          <polygon points="320,92 320,186 430,186" fill="#fce7f3" fillOpacity="0.7" stroke="#db2777" strokeWidth="2.2" />
        </>
      )}
      <line x1={X.x} y1={X.y} x2={Y.x} y2={Y.y} stroke="#0f172a" strokeWidth="2.4" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0f172a" strokeWidth="2.4" />
      <line x1={A.x} y1={A.y} x2={X.x} y2={X.y} stroke="#475569" strokeWidth="1.6" />
      <line x1={A.x} y1={A.y} x2={Y.x} y2={Y.y} stroke="#475569" strokeWidth="1.6" />
      <line x1={B.x} y1={B.y} x2={X.x} y2={X.y} stroke="#475569" strokeWidth="1.6" />
      <line x1={B.x} y1={B.y} x2={Y.x} y2={Y.y} stroke="#475569" strokeWidth="1.6" />
      {preset === 's3' && <RightAngleMark x={O.x} y={O.y} size={14} />}
      <PointDot x={X.x} y={X.y} label="X" dx={-14} dy={4} />
      <PointDot x={Y.x} y={Y.y} label="Y" dx={14} dy={4} />
      <PointDot x={A.x} y={A.y} label="A" dy={-10} />
      <PointDot x={B.x} y={B.y} label="B" dy={18} />
      <PointDot x={O.x} y={O.y} label="O" dx={-12} dy={16} color="#e11d48" />
      <StatusPill
        x={320}
        y={42}
        text={preset === 's1' ? 'Stage 1: ∆ABX ≅ ∆ABY (SSS) ⇒ ∠XAO = ∠YAO' : preset === 's2' ? 'Stage 2: ∆AOX ≅ ∆AOY (SAS) ⇒ OX = OY' : 'Linear Pair: ∠AOX = ∠AOY = 180° ÷ 2 = 90°!'}
        tone={preset === 's3' ? 'emerald' : 'teal'}
        width={356}
      />
      <NoteFooter text="Every point equidistant from X and Y lies on the unique perpendicular bisector AB." y={346} />
    </LabCanvas>
  );
}

/* S03 — Different Eye Shapes Along Same Bisector */
export function Sim03EyeShapes({ preset = 'nested' }) {
  const X = { x: 220, y: 186 };
  const Y = { x: 420, y: 186 };
  const pairs = preset === 'round' ? [115] : preset === 'almond' ? [185] : [115, 145, 185];
  const cols = ['#0f766e', '#0284c7', '#d97706'];
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1="320" y1="70" x2="320" y2="304" stroke="#e11d48" strokeWidth="2.2" strokeDasharray="6 4" />
      <line x1="160" y1="186" x2="480" y2="186" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
      {pairs.map((r, i) => {
        const [p1, p2] = circleIntersections(X, r, Y, r);
        const top = p1.y < p2.y ? p1 : p2;
        const bot = p1.y < p2.y ? p2 : p1;
        return (
          <g key={r}>
            <path d={`M ${X.x} ${X.y} A ${r} ${r} 0 0 1 ${Y.x} ${Y.y}`} fill="none" stroke={cols[i]} strokeWidth="2.6" />
            <path d={`M ${X.x} ${X.y} A ${r} ${r} 0 0 0 ${Y.x} ${Y.y}`} fill="none" stroke={cols[i]} strokeWidth="2.6" />
            <PointDot x={top.x} y={top.y} label={i === 0 ? 'A' : 'C'} dx={14} dy={4} color={cols[i]} r={4} />
            <PointDot x={bot.x} y={bot.y} label={i === 0 ? 'B' : 'D'} dx={14} dy={4} color={cols[i]} r={4} />
          </g>
        );
      })}
      <PointDot x={X.x} y={X.y} label="X" dx={-14} dy={4} />
      <PointDot x={Y.x} y={Y.y} label="Y" dx={14} dy={4} />
      <StatusPill x={320} y={42} text="All Centres (A, B, C, D) Slide Along One Perpendicular Bisector!" tone="teal" width={376} />
      <NoteFooter text="Pull centres further apart for sleek almond eyes or closer for round wide eyes." y={346} />
    </LabCanvas>
  );
}

/* S04 — Ruler & Compass Perpendicular Bisector */
export function Sim04CompassBisector({ preset = 's3' }) {
  const X = { x: 200, y: 204 };
  const Y = { x: 430, y: 164 };
  const r = 150;
  const [A, B] = circleIntersections(X, r, Y, r);
  const top = A.y < B.y ? A : B;
  const bot = A.y < B.y ? B : A;
  const O = { x: (X.x + Y.x) / 2, y: (X.y + Y.y) / 2 };
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1={X.x} y1={X.y} x2={Y.x} y2={Y.y} stroke="#0f172a" strokeWidth="3" />
      <circle cx={X.x} cy={X.y} r={r} fill="none" stroke="#93c5fd" strokeWidth="1.4" strokeDasharray="4 4" />
      <circle cx={Y.x} cy={Y.y} r={r} fill="none" stroke="#93c5fd" strokeWidth="1.4" strokeDasharray="4 4" />
      {preset !== 's1' && <PointDot x={bot.x} y={bot.y} label="B" dx={14} dy={6} color="#0284c7" />}
      {preset === 's3' && (
        <>
          <line x1={top.x} y1={top.y} x2={bot.x} y2={bot.y} stroke="#e11d48" strokeWidth="2.6" />
          <PointDot x={O.x} y={O.y} label="O (90°)" dx={28} dy={14} color="#e11d48" />
        </>
      )}
      <PointDot x={top.x} y={top.y} label="A" dx={14} dy={-4} color="#0284c7" />
      <PointDot x={X.x} y={X.y} label="X" dx={-14} dy={8} />
      <PointDot x={Y.x} y={Y.y} label="Y" dx={14} dy={-4} />
      <StatusPill x={320} y={42} text={`Tilted XY — OX = ${dist(O, X).toFixed(1)} = OY = ${dist(O, Y).toFixed(1)}, ∠AOX = 90.0°`} tone="emerald" width={368} />
      <NoteFooter text="Unmarked straightedge + fixed compass radius bisects ANY orientation cleanly." y={346} />
    </LabCanvas>
  );
}

/* S05 — Bisector Variation Experiments (Q1–Q3) */
export function Sim05BisectorVars({ preset = 'q1' }) {
  const X = { x: 220, y: 196 };
  const Y = { x: 420, y: 196 };
  const cfg = {
    q1: { rx1: 128, ry1: 128, rx2: 158, ry2: 158, sameSide: false, ok: true, msg: 'Q1: r₁=128 ≠ r₂=158 — WORKS! Exact 90° Bisector!' },
    q2: { rx1: 118, ry1: 118, rx2: 162, ry2: 162, sameSide: true, ok: true, msg: 'Q2: Both Pairs Above XY — WORKS! Collinear on Bisector!' },
    q3: { rx1: 120, ry1: 162, rx2: 162, ry2: 120, sameSide: false, ok: false, msg: 'Q3: AX ≠ AY — FAILS! Tilted Line Misses Midpoint & 90°!' },
  }[preset] || {};
  const [t1, t2] = circleIntersections(X, cfg.rx1, Y, cfg.ry1);
  const [b1, b2] = circleIntersections(X, cfg.rx2, Y, cfg.ry2);
  const A = t1.y < t2.y ? t1 : t2;
  const B = cfg.sameSide ? (b1.y < b2.y ? b1 : b2) : b1.y > b2.y ? b1 : b2;
  const ang = angleDeg(A, { x: 320, y: 196 }, Y);
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1="160" y1="196" x2="480" y2="196" stroke="#0f172a" strokeWidth="2.8" />
      <circle cx={X.x} cy={X.y} r={cfg.rx1} fill="none" stroke="#93c5fd" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx={Y.x} cy={Y.y} r={cfg.ry1} fill="none" stroke="#93c5fd" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={cfg.ok ? '#059669' : '#e11d48'} strokeWidth="2.8" />
      {cfg.ok && <RightAngleMark x={320} y={196} size={13} color="#059669" />}
      <PointDot x={A.x} y={A.y} label="A" dy={-10} color={cfg.ok ? '#059669' : '#e11d48'} />
      <PointDot x={B.x} y={B.y} label="B" dy={cfg.sameSide ? -10 : 18} color={cfg.ok ? '#059669' : '#e11d48'} />
      <PointDot x={X.x} y={X.y} label="X" dx={-14} dy={4} />
      <PointDot x={Y.x} y={Y.y} label="Y" dx={14} dy={4} />
      <StatusPill x={320} y={42} text={cfg.msg} tone={cfg.ok ? 'emerald' : 'rose'} width={380} />
      <NoteFooter text={cfg.ok ? 'Each intersection only needs equal distance to BOTH X and Y.' : `∠AOY ≈ ${ang.toFixed(1)}° ≠ 90° — mismatched radii break symmetry!`} y={346} />
    </LabCanvas>
  );
}

/* S06 — Compass-Arc Motif Design Studio (Q4) */
export function Sim06MotifQ4({ preset = 'guides' }) {
  const showG = preset === 'guides';
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {showG && (
        <g stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" fill="none">
          <line x1="120" y1="186" x2="520" y2="186" />
          <line x1="320" y1="68" x2="320" y2="304" />
          <circle cx="240" cy="186" r="80" />
          <circle cx="400" cy="186" r="80" />
          <circle cx="320" cy="106" r="80" />
          <circle cx="320" cy="266" r="80" />
        </g>
      )}
      <g fill="#ccfbf1" fillOpacity="0.6" stroke="#0f766e" strokeWidth="2.8">
        <path d="M 240 186 A 80 80 0 0 1 320 106 A 80 80 0 0 1 400 186 A 80 80 0 0 1 320 266 A 80 80 0 0 1 240 186 Z" />
        <path d="M 240 186 A 80 80 0 0 1 400 186 A 80 80 0 0 1 240 186 Z" fill="#fef3c7" fillOpacity="0.55" stroke="#d97706" />
      </g>
      <circle cx="320" cy="186" r="10" fill="#0f766e" />
      <StatusPill x={320} y={42} text="p. 140 Q4 — Symmetrical Compass-Arc Motif Studio" tone="teal" width={344} />
      <NoteFooter text="Toggle supporting bisectors and construction circles on/off to see clean final art." y={346} />
    </LabCanvas>
  );
}

/* S07 — 90° Angle at a Point on a Line */
export function Sim07PerpOnLine({ preset = 's3' }) {
  const O = { x: 320, y: 236 };
  const X = { x: 240, y: 236 };
  const Y = { x: 400, y: 236 };
  const [p1, p2] = circleIntersections(X, 128, Y, 128);
  const A = p1.y < p2.y ? p1 : p2;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1="120" y1="236" x2="520" y2="236" stroke="#0f172a" strokeWidth="2.8" />
      <circle cx={O.x} cy={O.y} r="80" fill="none" stroke="#99f6e4" strokeWidth="1.8" strokeDasharray="4 4" />
      {preset !== 's1' && (
        <>
          <circle cx={X.x} cy={X.y} r="128" fill="none" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx={Y.x} cy={Y.y} r="128" fill="none" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="4 4" />
          <PointDot x={A.x} y={A.y} label="A" dy={-10} color="#0284c7" />
        </>
      )}
      {preset === 's3' && (
        <>
          <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke="#e11d48" strokeWidth="3" />
          <RightAngleMark x={O.x} y={O.y} size={14} />
        </>
      )}
      <PointDot x={O.x} y={O.y} label="O" dy={20} color="#0f766e" />
      <PointDot x={X.x} y={X.y} label="X" dx={-10} dy={20} />
      <PointDot x={Y.x} y={Y.y} label="Y" dx={10} dy={20} />
      <StatusPill x={320} y={42} text="Figs. 6.2–6.3 — Only ONE Arc Pair Above O Needed!" tone="teal" width={348} />
      <NoteFooter text="O is already equidistant from X and Y — joining OA gives exact 90°." y={346} />
    </LabCanvas>
  );
}

/* S08 — Śulba-Sūtra Rope Bisector Simulator */
export function Sim08SulbaRope({ preset = 'taut', values = {} }) {
  const X = { x: 220, y: 186 };
  const Y = { x: 420, y: 186 };
  const dXY = 200;
  const L = preset === 'short' ? 180 : values.L ?? 260;
  const half = L / 2;
  const ok = L > dXY;
  const pts = ok ? circleIntersections(X, half, Y, half) : [];
  const top = ok ? (pts[0].y < pts[1].y ? pts[0] : pts[1]) : null;
  const bot = ok ? (pts[0].y > pts[1].y ? pts[0] : pts[1]) : null;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop fill="#fefce8" stroke="#fde047" />
      <line x1={X.x} y1={X.y} x2={Y.x} y2={Y.y} stroke="#78350f" strokeWidth="3" />
      {ok ? (
        <>
          <polyline points={`${X.x},${X.y} ${top.x},${top.y} ${Y.x},${Y.y}`} fill="none" stroke="#b45309" strokeWidth="2.8" />
          <polyline points={`${X.x},${X.y} ${bot.x},${bot.y} ${Y.x},${Y.y}`} fill="none" stroke="#d97706" strokeWidth="2.4" strokeDasharray="5 4" />
          <line x1={top.x} y1={top.y} x2={bot.x} y2={bot.y} stroke="#0f766e" strokeWidth="2.6" />
          <RightAngleMark x={320} y={186} size={13} color="#0f766e" />
          <PointDot x={top.x} y={top.y} label="A (knot)" dy={-10} color="#b45309" />
          <PointDot x={bot.x} y={bot.y} label="B (knot)" dy={18} color="#b45309" />
        </>
      ) : (
        <text x="320" y="142" textAnchor="middle" fill="#be123c" fontSize="15" fontWeight="900">Rope L = {L} &lt; XY = 200 — Cannot Reach Both Pegs!</text>
      )}
      <PointDot x={X.x} y={X.y} label="Peg X" dx={-26} dy={4} color="#78350f" r={6} />
      <PointDot x={Y.x} y={Y.y} label="Peg Y" dx={26} dy={4} color="#78350f" r={6} />
      <StatusPill x={320} y={42} text={`Kātyāyana-Śulbasūtra (1.2) — Rope L = ${L} px (half = ${half})`} tone={ok ? 'amber' : 'rose'} width={376} />
      <NoteFooter text="Folding the rope guarantees AX = AY = BX = BY = L/2 — exact 90° fire-altar axis!" y={346} />
    </LabCanvas>
  );
}

/* S09 — Angle Bisector Constructor & SSS Proof */
export function Sim09AngleBisector({ preset = 'obtuse', values = {} }) {
  const ang = preset === 'acute' ? 60 : preset === 'right' ? 90 : values.ang ?? 80;
  const O = { x: 180, y: 248 };
  const len = 240;
  const rad = (ang * Math.PI) / 180;
  const A = { x: O.x + 110, y: O.y };
  const B = { x: O.x + 110 * Math.cos(rad), y: O.y - 110 * Math.sin(rad) };
  const half = rad / 2;
  const C = { x: O.x + 185 * Math.cos(half), y: O.y - 185 * Math.sin(half) };
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1={O.x} y1={O.y} x2={O.x + len} y2={O.y} stroke="#0f172a" strokeWidth="2.8" />
      <line x1={O.x} y1={O.y} x2={O.x + len * Math.cos(rad)} y2={O.y - len * Math.sin(rad)} stroke="#0f172a" strokeWidth="2.8" />
      <line x1={O.x} y1={O.y} x2={O.x + (len + 10) * Math.cos(half)} y2={O.y - (len + 10) * Math.sin(half)} stroke="#0f766e" strokeWidth="2.8" />
      <polygon points={`${O.x},${O.y} ${A.x},${A.y} ${C.x},${C.y}`} fill="#ccfbf1" fillOpacity="0.45" stroke="#0f766e" strokeWidth="1.2" />
      <polygon points={`${O.x},${O.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#e0f2fe" fillOpacity="0.45" stroke="#0284c7" strokeWidth="1.2" />
      <PointDot x={O.x} y={O.y} label="O" dx={-14} dy={14} />
      <PointDot x={A.x} y={A.y} label="A" dy={18} color="#0f766e" />
      <PointDot x={B.x} y={B.y} label="B" dx={-14} dy={-4} color="#0284c7" />
      <PointDot x={C.x} y={C.y} label="C" dx={12} dy={-6} color="#e11d48" />
      <StatusPill x={320} y={42} text={`∠XOY = ${ang}° → Bisected into Two Exact ${(ang / 2).toFixed(1)}° Angles (SSS)!`} tone="teal" width={376} />
      <NoteFooter text="OA = OB, AC = BC, shared OC ⇒ ∆OAC ≅ ∆OBC ⇒ ∠AOC = ∠BOC." y={346} />
    </LabCanvas>
  );
}

/* S10 — Angle Bisector Inverted-Arc Test (Q3) */
export function Sim10InvertedBisector({ preset = 'std' }) {
  const O = { x: 240, y: 210 };
  const A = { x: 350, y: 210 };
  const rad = (70 * Math.PI) / 180;
  const B = { x: O.x + 110 * Math.cos(rad), y: O.y - 110 * Math.sin(rad) };
  const C = preset === 'std' ? { x: O.x + 170 * Math.cos(rad / 2), y: O.y - 170 * Math.sin(rad / 2) } : preset === 'inv' ? { x: O.x - 50 * Math.cos(rad / 2), y: O.y + 50 * Math.sin(rad / 2) } : O;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1={O.x} y1={O.y} x2={O.x + 210} y2={O.y} stroke="#0f172a" strokeWidth="2.6" />
      <line x1={O.x} y1={O.y} x2={O.x + 210 * Math.cos(rad)} y2={O.y - 210 * Math.sin(rad)} stroke="#0f172a" strokeWidth="2.6" />
      <line x1={O.x - 80 * Math.cos(rad / 2)} y1={O.y + 80 * Math.sin(rad / 2)} x2={O.x + 210 * Math.cos(rad / 2)} y2={O.y - 210 * Math.sin(rad / 2)} stroke="#0f766e" strokeWidth="2" strokeDasharray="6 4" />
      {preset !== 'deg' && (
        <>
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#0284c7" strokeWidth="1.8" />
          <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0284c7" strokeWidth="1.8" />
        </>
      )}
      <PointDot x={O.x} y={O.y} label="O" dx={-14} dy={16} />
      <PointDot x={A.x} y={A.y} label="A" dy={18} />
      <PointDot x={B.x} y={B.y} label="B" dx={-14} dy={-4} />
      <PointDot x={C.x} y={C.y} label={preset === 'deg' ? 'C = O!' : 'C'} dx={12} dy={-10} color={preset === 'deg' ? '#e11d48' : '#059669'} r={6} />
      <StatusPill x={320} y={42} text={preset === 'deg' ? 'Degenerate: r = OA Forces C = O (No Direction!)' : preset === 'inv' ? 'Inverted Arcs Work Too — C Stays on Bisector Line!' : 'Standard Side: C Lies Safely Beyond Chord AB'} tone={preset === 'deg' ? 'rose' : 'emerald'} width={368} />
      <NoteFooter text="Any point equidistant from A and B defines the symmetry ray — except vertex O itself!" y={346} />
    </LabCanvas>
  );
}
