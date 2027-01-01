// Class 7 Maths Part 2 Chapter 1 — AAA, SAS, SSA & ASA (S13–S21)
import {
  LabCanvas,
  GeoGrid,
  VertexDot,
  TickMarks,
  AngleArc,
  ParallelArrow,
  SegmentLengthLabel,
  StatusPill,
  NoteFooter,
} from './GeoPrimitives';
import { circleRayIntersections, degToRad } from '../gtMath';

/* S13 — AAA Scaling Counterexample Lab */
export function Sim13AaaLab({ preset = 'big', values = {} }) {
  const scale = values.scale ?? (preset === 'small' ? 0.6 : preset === 'same' ? 1 : 1.35);
  const bx = 220, by = 248;
  const makeTri = (s) => {
    const B = { x: bx, y: by };
    const C = { x: bx + 150 * s, y: by };
    // ∠B=30°, ∠C=70° => ∠A=80°
    const tA = (150 * s * Math.sin(degToRad(70))) / Math.sin(degToRad(80));
    const A = { x: B.x + Math.cos(degToRad(30)) * tA, y: B.y - Math.sin(degToRad(30)) * tA };
    return { A, B, C };
  };
  const base = makeTri(1);
  const scaled = makeTri(scale);
  const isCong = Math.abs(scale - 1) < 0.01;

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <polygon points={`${scaled.A.x},${scaled.A.y} ${scaled.B.x},${scaled.B.y} ${scaled.C.x},${scaled.C.y}`} fill={isCong ? '#10b981' : '#e11d48'} fillOpacity="0.14" stroke={isCong ? '#10b981' : '#e11d48'} strokeWidth="2.5" strokeDasharray={isCong ? undefined : '6 4'} />
      <polygon points={`${base.A.x},${base.A.y} ${base.B.x},${base.B.y} ${base.C.x},${base.C.y}`} fill="#0f766e" fillOpacity="0.16" stroke="#0f766e" strokeWidth="2.6" />

      <AngleArc vertex={base.B} p1={base.A} p2={base.C} r={24} color="#0f766e" label="30°" />
      <AngleArc vertex={base.C} p1={base.B} p2={base.A} r={20} color="#0f766e" label="70°" />
      <AngleArc vertex={base.A} p1={base.B} p2={base.C} r={18} color="#0f766e" label="80°" />

      <StatusPill
        x={320}
        y={42}
        text={isCong ? 'Scale 1.0× → Identical Size (Congruent)' : `Scale ${scale.toFixed(2)}× → Same Angles (30°, 70°, 80°), NOT Congruent!`}
        tone={isCong ? 'emerald' : 'rose'}
        width={388}
      />
      <NoteFooter text="AAA keeps the same shape (similar triangles) but does NOT fix side lengths." y={346} />
    </LabCanvas>
  );
}

/* S14 — SAS Included-Angle Constructor */
export function Sim14SasConstructor({ preset = 'textbook', values = {} }) {
  const ang = values.ang ?? (preset === 'right' ? 90 : preset === 'obtuse' ? 115 : 30);
  const ab = 6, ac = 5;
  const bc = Math.sqrt(ab * ab + ac * ac - 2 * ab * ac * Math.cos(degToRad(ang)));
  const s = 18;
  const drawTri = (ax, ay, color, title) => {
    const A = { x: ax, y: ay };
    const B = { x: ax + ab * s, y: ay };
    const C = { x: ax + Math.cos(degToRad(ang)) * ac * s, y: ay - Math.sin(degToRad(ang)) * ac * s };
    return (
      <g>
        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2.5" />
        <AngleArc vertex={A} p1={B} p2={C} r={22} color="#e11d48" label={`${ang}°`} />
        <VertexDot {...A} label="A" dx={-10} dy={14} color={color} />
        <VertexDot {...B} label="B" dx={10} dy={14} color={color} />
        <VertexDot {...C} label="C" dy={-10} color={color} />
        <SegmentLengthLabel a={A} b={B} text="6 cm" offset={16} />
        <SegmentLengthLabel a={A} b={C} text="5 cm" offset={-16} />
        <SegmentLengthLabel a={B} b={C} text={`${bc.toFixed(1)} cm`} offset={16} color={color} />
        <text x={ax + 54} y="92" textAnchor="middle" fill={color} fontSize="10.5" fontWeight="800">{title}</text>
      </g>
    );
  };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      {drawTri(132, 232, '#0f766e', '∆ABC (6, 5, included ∠A)')}
      {drawTri(388, 232, '#0284c7', 'Twin ∆XYZ (identical!)')}
      <StatusPill x={320} y={42} text={`SAS Locked: Third Side BC = YZ = ${bc.toFixed(2)} cm!`} tone="emerald" width={334} />
      <NoteFooter text="Fixing two sides and the angle BETWEEN them uniquely fixes the third side (SAS)." y={346} />
    </LabCanvas>
  );
}

/* S15 — SAS Congruence Check (7 cm, 5 cm, 47°, p. 13 Q1) */
export function Sim15SasCheckQ1({ preset = 'compare' }) {
  const overlay = preset === 'overlay';
  const showAng = preset === 'highlight' || preset === 'overlay';
  const B = { x: 148, y: 238 }, C = { x: 256, y: 238 };
  const A = { x: B.x + Math.cos(degToRad(47)) * 132, y: B.y - Math.sin(degToRad(47)) * 132 };
  const Z = { x: overlay ? B.x : 408, y: 238 }, Y = { x: overlay ? C.x : 516, y: 238 };
  const X = { x: Z.x + Math.cos(degToRad(47)) * 132, y: Z.y - Math.sin(degToRad(47)) * 132 };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#0f766e" fillOpacity="0.16" stroke="#0f766e" strokeWidth="2.6" />
      <polygon points={`${X.x},${X.y} ${Y.x},${Y.y} ${Z.x},${Z.y}`} fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.6" strokeDasharray={overlay ? '6 4' : undefined} />
      {showAng && (
        <>
          <AngleArc vertex={B} p1={A} p2={C} r={24} color="#e11d48" label="47°" />
          {!overlay && <AngleArc vertex={Z} p1={X} p2={Y} r={24} color="#e11d48" label="47°" />}
        </>
      )}
      <VertexDot {...A} label="A" dy={-10} /><VertexDot {...B} label="B" dx={-12} dy={14} /><VertexDot {...C} label="C" dx={12} dy={14} />
      <SegmentLengthLabel a={A} b={B} text="7 cm" offset={-18} /><SegmentLengthLabel a={B} b={C} text="5 cm" offset={16} />
      {!overlay && (
        <>
          <VertexDot {...X} label="X" dy={-10} color="#0284c7" /><VertexDot {...Z} label="Z" dx={-12} dy={14} color="#0284c7" /><VertexDot {...Y} label="Y" dx={12} dy={14} color="#0284c7" />
          <SegmentLengthLabel a={X} b={Z} text="7 cm" offset={-18} /><SegmentLengthLabel a={Z} b={Y} text="5 cm" offset={16} />
        </>
      )}
      <StatusPill x={320} y={42} text="AB=XZ (7), ∠B=∠Z (47°), BC=ZY (5) → ∆ABC ≅ ∆XZY (SAS)" tone="emerald" width={388} />
      <NoteFooter text="p. 13 Q1: In both triangles, 47° lies right BETWEEN the 7 cm and 5 cm sides." y={346} />
    </LabCanvas>
  );
}

/* S16 — SSA Ambiguous-Case Arc Explorer */
export function Sim16SsaArc({ preset = 'two', values = {} }) {
  const rCm = values.r ?? (preset === 'one' ? 3 : preset === 'none' ? 2 : preset === 'single' ? 6.5 : 4);
  const scale = 28;
  const P = { x: 162, y: 244 };
  const Q = { x: P.x + 6 * scale, y: 244 };
  const rayEnd = { x: P.x + Math.cos(degToRad(30)) * 310, y: P.y - Math.sin(degToRad(30)) * 310 };
  const hits = circleRayIntersections(P, 30, Q, rCm * scale);

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      {/* Base PQ */}
      <line x1={P.x} y1={P.y} x2={Q.x} y2={Q.y} stroke="#0f172a" strokeWidth="3" />
      <SegmentLengthLabel a={P} b={Q} text="PQ = 6 cm" offset={16} />
      {/* Ray at 30° */}
      <line x1={P.x} y1={P.y} x2={rayEnd.x} y2={rayEnd.y} stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" />
      <AngleArc vertex={P} p1={rayEnd} p2={Q} r={32} color="#e11d48" label="30°" />

      {/* Compass circle around Q */}
      <circle cx={Q.x} cy={Q.y} r={rCm * scale} fill="none" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="6 4" opacity="0.7" />

      {/* Resulting triangle(s) */}
      {hits.map((pt, i) => (
        <g key={i}>
          <polygon points={`${P.x},${P.y} ${Q.x},${Q.y} ${pt.x},${pt.y}`} fill={i === 0 ? '#0f766e' : '#e11d48'} fillOpacity="0.16" stroke={i === 0 ? '#0f766e' : '#e11d48'} strokeWidth="2.5" />
          <VertexDot x={pt.x} y={pt.y} label={i === 0 ? 'R' : 'S'} dy={-12} color={i === 0 ? '#0f766e' : '#e11d48'} />
        </g>
      ))}
      <VertexDot {...P} label="P" dx={-12} dy={14} color="#0f172a" />
      <VertexDot {...Q} label="Q" dx={12} dy={14} color="#0f172a" />

      <StatusPill
        x={320}
        y={42}
        text={
          hits.length === 0
            ? `r = ${rCm} cm: 0 Intersections (No Triangle!)`
            : hits.length === 1
              ? `r = ${rCm} cm: 1 Unique Triangle (${Math.abs(rCm - 3) < 0.05 ? 'Right Tangent!' : 'r ≥ PQ'})`
              : `r = ${rCm} cm: 2 DIFFERENT Triangles (∆PQR & ∆PQS) → SSA Fails!`
        }
        tone={hits.length === 2 ? 'rose' : hits.length === 0 ? 'slate' : 'emerald'}
        width={400}
      />
      <NoteFooter text="SSA is ambiguous because the compass arc can slice the 30° ray at TWO different points!" y={346} />
    </LabCanvas>
  );
}

/* S17 — ASA Included-Side Constructor */
export function Sim17AsaConstructor({ preset = 'textbook', values = {} }) {
  const bAng = values.bAng ?? (preset === 'steep' ? 65 : preset === 'parallel' ? 100 : 50);
  const cAng = values.cAng ?? (preset === 'steep' ? 55 : preset === 'parallel' ? 80 : 30);
  const sum = bAng + cAng;
  const B = { x: 220, y: 244 }, C = { x: 420, y: 244 };
  const valid = sum < 179;
  let A = null;
  if (valid) {
    const aAng = 180 - sum;
    const abLen = (200 * Math.sin(degToRad(cAng))) / Math.sin(degToRad(aAng));
    A = { x: B.x + Math.cos(degToRad(bAng)) * abLen, y: B.y - Math.sin(degToRad(bAng)) * abLen };
  }

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0f172a" strokeWidth="3" />
      <SegmentLengthLabel a={B} b={C} text="BC = 5 cm" offset={16} />
      {valid && A ? (
        <>
          <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#0f766e" fillOpacity="0.16" stroke="#0f766e" strokeWidth="2.5" />
          <VertexDot x={A.x} y={Math.max(66, A.y)} label="A" dy={-10} />
        </>
      ) : (
        <>
          <line x1={B.x} y1={B.y} x2={B.x + Math.cos(degToRad(bAng)) * 180} y2={B.y - Math.sin(degToRad(bAng)) * 180} stroke="#e11d48" strokeWidth="2.4" strokeDasharray="6 4" />
          <line x1={C.x} y1={C.y} x2={C.x - Math.cos(degToRad(cAng)) * 180} y2={C.y - Math.sin(degToRad(cAng)) * 180} stroke="#e11d48" strokeWidth="2.4" strokeDasharray="6 4" />
        </>
      )}
      <AngleArc vertex={B} p1={{ x: B.x + Math.cos(degToRad(bAng)) * 80, y: B.y - Math.sin(degToRad(bAng)) * 80 }} p2={C} r={24} color="#0284c7" label={`${bAng}°`} />
      <AngleArc vertex={C} p1={B} p2={{ x: C.x - Math.cos(degToRad(cAng)) * 80, y: C.y - Math.sin(degToRad(cAng)) * 80 }} r={24} color="#0284c7" label={`${cAng}°`} />
      <VertexDot {...B} label="B" dx={-12} dy={14} color="#0f172a" />
      <VertexDot {...C} label="C" dx={12} dy={14} color="#0f172a" />

      <StatusPill
        x={320}
        y={42}
        text={valid ? `Unique Apex A (∠A = ${180 - sum}°) → Guaranteed by ASA!` : `∠B + ∠C = ${sum}° ≥ 180° — Rays Do Not Meet!`}
        tone={valid ? 'emerald' : 'rose'}
        width={356}
      />
      <NoteFooter text="Two non-parallel rays from endpoints of BC meet at exactly one point (ASA)." y={346} />
    </LabCanvas>
  );
}

/* S18 — Midpoint Cross & Vertically Opposite SAS */
export function Sim18MidpointCross({ preset = 'given' }) {
  const O = { x: 320, y: 184 };
  const A = { x: 204, y: 120 }, D = { x: 436, y: 248 };
  const B = { x: 234, y: 254 }, C = { x: 406, y: 114 };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${O.x},${O.y}`} fill="#0f766e" fillOpacity={preset === 'rotate' ? 0.34 : 0.16} stroke="#0f766e" strokeWidth="2.5" />
      <polygon points={`${D.x},${D.y} ${C.x},${C.y} ${O.x},${O.y}`} fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.5" />
      <TickMarks a={A} b={O} count={1} /><TickMarks a={O} b={D} count={1} />
      <TickMarks a={B} b={O} count={2} /><TickMarks a={O} b={C} count={2} />
      {(preset === 'vopp' || preset === 'rotate') && (
        <>
          <AngleArc vertex={O} p1={A} p2={B} r={24} color="#e11d48" label="θ" />
          <AngleArc vertex={O} p1={D} p2={C} r={24} color="#e11d48" label="θ" />
        </>
      )}
      <VertexDot {...A} label="A" dy={-10} /><VertexDot {...B} label="B" dy={18} />
      <VertexDot {...C} label="C" dy={-10} color="#0284c7" /><VertexDot {...D} label="D" dy={18} color="#0284c7" />
      <VertexDot {...O} label="O" dy={-12} color="#f59e0b" />

      <StatusPill x={320} y={42} text="AO=OD, BO=OC & ∠AOB=∠DOC → ∆AOB ≅ ∆DOC (SAS), so AB = DC!" tone="emerald" width={394} />
      <NoteFooter text="Rotating ∆AOB by 180° around midpoint O lands it squarely on ∆DOC." y={346} />
    </LabCanvas>
  );
}

/* S19 — Parallel-Line Alternate-Angle Proof (p. 13–14 Q2) */
export function Sim19ParallelBowtie({ preset = 'given' }) {
  const A = { x: 224, y: 264 }, B = { x: 416, y: 264 };
  const D = { x: 224, y: 108 }, C = { x: 416, y: 108 };
  const O = { x: 320, y: 186 };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${O.x},${O.y}`} fill="#0f766e" fillOpacity="0.16" stroke="#0f766e" strokeWidth="2.5" />
      <polygon points={`${C.x},${C.y} ${D.x},${D.y} ${O.x},${O.y}`} fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.5" />
      <ParallelArrow a={A} b={B} color="#0f766e" /><ParallelArrow a={D} b={C} color="#0284c7" />
      <TickMarks a={A} b={B} count={1} /><TickMarks a={D} b={C} count={1} />

      {(preset === 'alt' || preset === 'proven') && (
        <>
          <AngleArc vertex={A} p1={O} p2={B} r={22} color="#e11d48" label="α" />
          <AngleArc vertex={C} p1={D} p2={O} r={22} color="#e11d48" label="α" />
          <AngleArc vertex={B} p1={A} p2={O} r={22} color="#f59e0b" label="β" />
          <AngleArc vertex={D} p1={O} p2={C} r={22} color="#f59e0b" label="β" />
        </>
      )}
      {preset === 'proven' && (
        <>
          <TickMarks a={A} b={O} count={2} color="#e11d48" /><TickMarks a={O} b={C} count={2} color="#e11d48" />
          <TickMarks a={B} b={O} count={3} color="#f59e0b" /><TickMarks a={O} b={D} count={3} color="#f59e0b" />
        </>
      )}

      <VertexDot {...A} label="A" dx={-12} dy={14} /><VertexDot {...B} label="B" dx={12} dy={14} />
      <VertexDot {...D} label="D" dx={-12} dy={-8} color="#0284c7" /><VertexDot {...C} label="C" dx={12} dy={-8} color="#0284c7" />
      <VertexDot {...O} label="O" dx={14} dy={4} color="#f59e0b" />

      <StatusPill x={320} y={42} text={preset === 'proven' ? 'ASA Proven: ∆AOB ≅ ∆COD → OA = OC & OB = OD!' : 'Alternate Angles + AB = CD → ∆AOB ≅ ∆COD (ASA)'} tone="emerald" width={366} />
      <NoteFooter text="p. 13–14 Q2: Parallel lines create equal alternate interior angles at both ends." y={346} />
    </LabCanvas>
  );
}

/* S20 — Shared-Base ASA Proof (p. 14 Q3) */
export function Sim20SharedBaseAsa({ preset = 'given' }) {
  const B = { x: 184, y: 184 }, C = { x: 456, y: 184 };
  const A = { x: 320, y: 98 }, D = { x: 320, y: 270 };
  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#0f766e" fillOpacity={preset === 'fold' ? 0.34 : 0.16} stroke="#0f766e" strokeWidth="2.5" />
      <polygon points={`${D.x},${D.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.5" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#f59e0b" strokeWidth="3.2" />

      <AngleArc vertex={B} p1={A} p2={C} r={26} color="#e11d48" label="α" />
      <AngleArc vertex={B} p1={C} p2={D} r={26} color="#e11d48" label="α" />
      <AngleArc vertex={C} p1={B} p2={A} r={26} color="#0284c7" label="β" />
      <AngleArc vertex={C} p1={D} p2={B} r={26} color="#0284c7" label="β" />

      {preset === 'proven' && (
        <>
          <AngleArc vertex={A} p1={B} p2={C} r={22} color="#10b981" label="γ" />
          <AngleArc vertex={D} p1={C} p2={B} r={22} color="#10b981" label="γ" />
        </>
      )}

      <VertexDot {...A} label="A" dy={-10} /><VertexDot {...D} label="D" dy={18} color="#0284c7" />
      <VertexDot {...B} label="B" dx={-14} dy={4} color="#0f172a" /><VertexDot {...C} label="C" dx={14} dy={4} color="#0f172a" />

      <StatusPill x={320} y={42} text="ASA with Shared Base BC → ∆ABC ≅ ∆DBC, so ∠BAC = ∠BDC!" tone="emerald" width={376} />
      <NoteFooter text="p. 14 Q3: Flipping ∆DBC across common side BC aligns apex D directly onto apex A." y={346} />
    </LabCanvas>
  );
}

/* S21 — Overlapping Triangles Equal-Parts Proof (p. 14 Q4) */
export function Sim21OverlappingQ4({ preset = 'joined', values = {} }) {
  const sep = values.sep ?? (preset === 'apart' ? 68 : 0);
  const B = { x: 224, y: 248 }, C = { x: 416, y: 248 };
  const A = { x: 188, y: 112 }, D = { x: 452, y: 112 };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <g transform={`translate(${-sep}, 0)`}>
        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#0f766e" fillOpacity="0.18" stroke="#0f766e" strokeWidth="2.5" />
        <VertexDot {...A} label="A" dy={-10} /><VertexDot {...B} label="B" dx={-12} dy={14} /><VertexDot {...C} label="C" dx={12} dy={14} />
      </g>
      <g transform={`translate(${sep}, 0)`}>
        <polygon points={`${D.x},${D.y} ${C.x},${C.y} ${B.x},${B.y}`} fill="#0284c7" fillOpacity="0.18" stroke="#0284c7" strokeWidth="2.5" />
        <VertexDot {...D} label="D" dy={-10} color="#0284c7" /><VertexDot {...B} label="B" dx={-12} dy={14} color="#0284c7" /><VertexDot {...C} label="C" dx={12} dy={14} color="#0284c7" />
      </g>

      <StatusPill
        x={320}
        y={42}
        text={sep > 20 ? 'Separated! Shared BC + Equal Added Angles → ∆ABC ≅ ∆DCB (ASA)' : 'Slide Apart to Untangle Overlapping ∆ABC & ∆DCB!'}
        tone="teal"
        width={396}
      />
      <NoteFooter text="p. 14 Q4: Common side BC + equal angles give AB=DC, AC=DB and ∠A=∠D." y={346} />
    </LabCanvas>
  );
}
