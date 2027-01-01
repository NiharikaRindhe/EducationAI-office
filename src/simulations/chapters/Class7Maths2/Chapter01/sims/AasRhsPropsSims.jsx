// Class 7 Maths Part 2 Chapter 1 — AAS, RHS, Properties, Real-Life & p.23 Puzzle (S22–S28)
import { useState } from 'react';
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
import { degToRad, checkPuzzleRegions, VERIFIED_L_SOLUTION } from '../gtMath';

/* S22 — AAS Angle-Sum Reduction Lab (Fig. 1.2) */
export function Sim22AasReduction({ preset = 'aas' }) {
  const showThird = preset === 'compute' || preset === 'asa';
  const A = { x: 196, y: 112 }, B = { x: 138, y: 244 }, C = { x: 266, y: 244 };
  const X = { x: 438, y: 112 }, Y = { x: 380, y: 244 }, Z = { x: 508, y: 244 };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#0f766e" fillOpacity="0.16" stroke="#0f766e" strokeWidth="2.5" />
      <polygon points={`${X.x},${X.y} ${Y.x},${Y.y} ${Z.x},${Z.y}`} fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.5" />

      <AngleArc vertex={A} p1={B} p2={C} r={20} color="#e11d48" label="35°" />
      <AngleArc vertex={C} p1={B} p2={A} r={20} color="#0284c7" label="75°" />
      <AngleArc vertex={X} p1={Y} p2={Z} r={20} color="#e11d48" label="35°" />
      <AngleArc vertex={Z} p1={Y} p2={X} r={20} color="#0284c7" label="75°" />

      {showThird && (
        <>
          <AngleArc vertex={B} p1={A} p2={C} r={22} color="#10b981" label="70°" />
          <AngleArc vertex={Y} p1={X} p2={Z} r={22} color="#10b981" label="70°" />
        </>
      )}
      <SegmentLengthLabel a={B} b={C} text="4 cm" offset={16} />
      <SegmentLengthLabel a={Y} b={Z} text="4 cm" offset={16} />

      <VertexDot {...A} label="A" dy={-10} /><VertexDot {...B} label="B" dx={-12} dy={14} /><VertexDot {...C} label="C" dx={12} dy={14} />
      <VertexDot {...X} label="X" dy={-10} color="#0284c7" /><VertexDot {...Y} label="Y" dx={-12} dy={14} color="#0284c7" /><VertexDot {...Z} label="Z" dx={12} dy={14} color="#0284c7" />

      <StatusPill
        x={320}
        y={42}
        text={preset === 'aas' ? 'Given AAS: ∠A=∠X=35°, ∠C=∠Z=75°, BC=YZ=4 cm' : preset === 'compute' ? 'Angle Sum: 180° − (35° + 75°) = 70° at B & Y!' : 'Reduced to ASA: ∠B=70°, BC=4 cm, ∠C=75° → ∆ABC ≅ ∆XYZ!'}
        tone="emerald"
        width={394}
      />
      <NoteFooter text="Fig. 1.2: Knowing two angles always locks the third, so AAS guarantees congruence just like ASA!" y={346} />
    </LabCanvas>
  );
}

/* S23 — RHS Right-Triangle Constructor */
export function Sim23RhsConstructor({ preset = 'both', values = {} }) {
  const hyp = preset === 'fail' ? 3 : values.hyp ?? 5;
  const leg = 4;
  const scale = 28;
  const Q = { x: 244, y: 186 };
  const R = { x: Q.x + leg * scale, y: 186 };
  const valid = hyp > leg;
  const pH = valid ? Math.sqrt(hyp * hyp - leg * leg) * scale : 0;
  const P1 = { x: Q.x, y: Q.y - pH };
  const P2 = { x: Q.x, y: Q.y + pH };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <line x1={Q.x} y1={72} x2={Q.x} y2={300} stroke="#64748b" strokeWidth="1.8" strokeDasharray="5 4" />
      <line x1={Q.x} y1={Q.y} x2={R.x} y2={R.y} stroke="#0f172a" strokeWidth="3" />
      <circle cx={R.x} cy={R.y} r={hyp * scale} fill="none" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="6 4" opacity="0.7" />
      <SegmentLengthLabel a={Q} b={R} text="4 cm" offset={16} />

      {valid && (
        <>
          <polygon points={`${Q.x},${Q.y} ${R.x},${R.y} ${P1.x},${P1.y}`} fill="#0f766e" fillOpacity="0.18" stroke="#0f766e" strokeWidth="2.5" />
          <polygon points={`${Q.x},${Q.y} ${R.x},${R.y} ${P2.x},${P2.y}`} fill="#10b981" fillOpacity="0.16" stroke="#10b981" strokeWidth="2.5" strokeDasharray={preset === 'reflect' ? '6 4' : undefined} />
          <RightAngleBox vertex={Q} p1={P1} p2={R} size={12} />
          <VertexDot {...P1} label="P" dx={-14} dy={4} />
          <VertexDot {...P2} label="P′" dx={-14} dy={4} color="#10b981" />
        </>
      )}
      <VertexDot {...Q} label="Q" dx={-14} dy={14} color="#0f172a" />
      <VertexDot {...R} label="R" dx={14} dy={14} color="#0f172a" />

      <StatusPill
        x={320}
        y={42}
        text={!valid ? `Hypotenuse (${hyp} cm) ≤ Leg (4 cm) → No Right Triangle!` : `RHS: Both ∆PQR & ∆P′QR Are Exact Mirror Twins (leg = ${Math.sqrt(hyp * hyp - leg * leg).toFixed(2)} cm)`}
        tone={!valid ? 'rose' : 'emerald'}
        width={400}
      />
      <NoteFooter text="The 90° angle resolves SSA ambiguity — both upper and lower intersections are congruent!" y={346} />
    </LabCanvas>
  );
}

/* S24 — Congruence Condition Classifier (p. 20 Q2 a–e) */
const Q2_CASES = {
  a: { given: 'AB = DE,  BC = EF,  CA = DF', rule: 'SSS', ok: true, stmt: '∆ABC ≅ ∆DEF', why: 'All three pairs of corresponding sides match.' },
  b: { given: 'AB = EF,  ∠A = ∠E,  AC = ED', rule: 'SAS', ok: true, stmt: '∆ABC ≅ ∆EFD', why: 'Included angle ∠A = ∠E lies between the two given sides.' },
  c: { given: 'AB = DF,  ∠B = ∠D = 90°,  AC = FE', rule: 'RHS', ok: true, stmt: '∆ABC ≅ ∆FDE', why: 'Right angle + hypotenuse (AC=FE) + leg (AB=DF).' },
  d: { given: '∠A = ∠D,  ∠B = ∠E,  AC = DF', rule: 'AAS', ok: true, stmt: '∆ABC ≅ ∆DEF', why: 'Two angles and a non-included corresponding side match.' },
  e: { given: 'AB = DF,  ∠B = ∠F,  AC = DE', rule: 'SSA (NOT Sufficient!)', ok: false, stmt: 'Cannot guarantee ≅', why: 'Non-included angle ∠B is NOT 90° — ambiguous SSA trap!' },
};

export function Sim24ClassifierQ2({ preset = 'a' }) {
  const c = Q2_CASES[preset] || Q2_CASES.a;
  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <rect x="86" y="88" width="468" height="196" rx="16" fill="#ffffff" stroke={c.ok ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
      <text x="320" y="122" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="800">
        p. 20 Q2({preset}) — GIVEN MEASUREMENTS
      </text>
      <text x="320" y="158" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">
        {c.given}
      </text>
      <rect x="176" y="182" width="288" height="42" rx="12" fill={c.ok ? '#ecfdf5' : '#fff1f2'} stroke={c.ok ? '#10b981' : '#e11d48'} strokeWidth="2" />
      <text x="320" y="208" textAnchor="middle" fill={c.ok ? '#065f46' : '#9f1239'} fontSize="15" fontWeight="900">
        {c.rule}  •  {c.stmt}
      </text>
      <text x="320" y="256" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">
        {c.why}
      </text>

      <StatusPill x={320} y={42} text={`Q2(${preset}) Verdict: ${c.ok ? 'CONGRUENT (' + c.rule + ')' : 'NOT GUARANTEED (SSA Trap!)'}`} tone={c.ok ? 'emerald' : 'rose'} width={320} />
      <NoteFooter text="Check vertex incidence carefully: is the angle INCLUDED (SAS), RIGHT (RHS), or non-included (SSA)?" y={346} />
    </LabCanvas>
  );
}

/* S25 — Isosceles Triangle Altitude Proof & Circle Q5 */
export function Sim25IsoscelesProof({ preset = 'alt80', values = {} }) {
  const apex = preset === 'circle120' ? 120 : preset === 'alt80' ? 80 : values.apex ?? 80;
  const baseAng = (180 - apex) / 2;
  const r = 98;
  const A = { x: 320, y: preset === 'circle120' ? 176 : 106 };
  const halfRad = degToRad(apex / 2);
  const B = { x: A.x - Math.sin(halfRad) * r, y: A.y + Math.cos(halfRad) * r };
  const C = { x: A.x + Math.sin(halfRad) * r, y: A.y + Math.cos(halfRad) * r };
  const D = { x: A.x, y: B.y };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      {preset === 'circle120' && (
        <circle cx={A.x} cy={A.y} r={r} fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="6 4" />
      )}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#0f766e" fillOpacity="0.16" stroke="#0f766e" strokeWidth="2.5" />
      {/* Altitude AD */}
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="5 4" />
      <RightAngleBox vertex={D} p1={A} p2={C} size={11} color="#f59e0b" />
      <TickMarks a={A} b={B} count={1} /><TickMarks a={A} b={C} count={1} />

      <AngleArc vertex={A} p1={B} p2={C} r={22} color="#e11d48" label={`${apex}°`} />
      <AngleArc vertex={B} p1={A} p2={C} r={22} color="#0284c7" label={`${baseAng}°`} />
      <AngleArc vertex={C} p1={B} p2={A} r={22} color="#0284c7" label={`${baseAng}°`} />

      <VertexDot {...A} label="A" dy={-10} /><VertexDot {...B} label="B" dx={-12} dy={14} /><VertexDot {...C} label="C" dx={12} dy={14} />
      <VertexDot {...D} label="D" dy={18} color="#f59e0b" />

      <StatusPill x={320} y={42} text={`AB = AC (RHS Altitude AD) → ∠B = ∠C = (180° − ${apex}°) / 2 = ${baseAng}°`} tone="emerald" width={394} />
      <NoteFooter text={preset === 'circle120' ? 'p. 21 Q5: Any two radii of a circle are equal, so ∆ABC is isosceles!' : 'Angles opposite equal sides of an isosceles triangle are always equal.'} y={346} />
    </LabCanvas>
  );
}

/* S26 — Equilateral Triangle 60° & 6-Way Symmetry */
export function Sim26EquilateralSym({ preset = 'deduce' }) {
  const cx = 320, cy = 192;
  if (preset === 'squareQ4') {
    return (
      <LabCanvas showBench={false}>
        <GeoGrid />
        <rect x="240" y="108" width="160" height="160" fill="#0f766e" fillOpacity="0.14" stroke="#0f766e" strokeWidth="2.8" />
        <line x1="240" y1="108" x2="400" y2="268" stroke="#f59e0b" strokeWidth="2.8" />
        <VertexDot x={240} y={108} label="A" dx={-12} dy={-8} />
        <VertexDot x={400} y={108} label="B" dx={12} dy={-8} />
        <VertexDot x={400} y={268} label="C" dx={12} dy={14} />
        <VertexDot x={240} y={268} label="D" dx={-12} dy={14} />
        <StatusPill x={320} y={42} text="Square Q4: 2 Ways! ∆ABC ≅ ∆ADC AND ∆ABC ≅ ∆CDA" tone="emerald" width={356} />
        <NoteFooter text="p. 21 Q4: An isosceles right triangle matches another in 2 ways; an equilateral matches in 6 ways!" y={346} />
      </LabCanvas>
    );
  }
  const r = 82;
  const A = { x: cx, y: cy - r }, B = { x: cx - r * 0.866, y: cy + r * 0.5 }, C = { x: cx + r * 0.866, y: cy + r * 0.5 };
  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#0f766e" fillOpacity="0.16" stroke="#0f766e" strokeWidth="3" />
      <TickMarks a={A} b={B} count={1} /><TickMarks a={B} b={C} count={1} /><TickMarks a={C} b={A} count={1} />
      <AngleArc vertex={A} p1={B} p2={C} r={22} color="#e11d48" label="60°" />
      <AngleArc vertex={B} p1={C} p2={A} r={22} color="#e11d48" label="60°" />
      <AngleArc vertex={C} p1={A} p2={B} r={22} color="#e11d48" label="60°" />
      <VertexDot {...A} label="A" dy={-12} /><VertexDot {...B} label="B" dx={-14} dy={10} /><VertexDot {...C} label="C" dx={14} dy={10} />
      <StatusPill
        x={320}
        y={42}
        text={preset === 'sym6' ? 'Equilateral Triangle: 6 Self-Congruences (3 Rotations + 3 Flips)!' : 'AB=BC=CA → ∠A=∠B=∠C = 180° ÷ 3 = 60° Each!'}
        tone="emerald"
        width={394}
      />
      <NoteFooter text="Every equilateral triangle has three 60° angles and full 6-way D3 symmetry." y={346} />
    </LabCanvas>
  );
}

/* S27 — Real-Life Architecture & p. 21 Q6 Missing-Angle Diagram */
export function Sim27ArchitectureQ6({ preset = 'q6' }) {
  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      {preset === 'louvre' && (
        <g transform="translate(320, 240)">
          <polygon points="-160,0 0,-150 160,0" fill="#bae6fd" fillOpacity="0.55" stroke="#0369a1" strokeWidth="3" />
          {[-120, -80, -40, 0, 40, 80, 120].map((x) => (
            <line key={x} x1={x} y1="0" x2={x / 2} y2={-75 + Math.abs(x) * 0.45} stroke="#0369a1" strokeWidth="1.8" />
          ))}
          <text x="0" y="34" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">Glass Pyramid Truss — Congruent Triangular Panes</text>
        </g>
      )}
      {preset === 'bridge' && (
        <g transform="translate(320, 232)">
          <line x1="-220" y1="0" x2="220" y2="0" stroke="#334155" strokeWidth="5" />
          {[-200, -120, -40, 40, 120].map((x) => (
            <polygon key={x} points={`${x},0 ${x + 40},-82 ${x + 80},0`} fill="#0f766e" fillOpacity="0.22" stroke="#0f766e" strokeWidth="2.8" />
          ))}
          <text x="0" y="38" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">Howrah-Style Bridge Truss — Identical Rigid Triangles</text>
        </g>
      )}
      {preset === 'rangoli' && (
        <g transform="translate(320, 184)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
            <polygon key={deg} points="0,0 24,-24 0,-92 -24,-24" transform={`rotate(${deg})`} fill={i % 2 === 0 ? '#0f766e' : '#e11d48'} fillOpacity="0.72" stroke="#ffffff" strokeWidth="2" />
          ))}
          <text x="0" y="116" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800">Traditional 8-Point Star Rangoli — Congruent Petals</text>
        </g>
      )}
      {preset === 'q6' && (
        <g transform="translate(170, 74)">
          <rect x="0" y="0" width="300" height="214" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
          <line x1="94" y1="0" x2="152" y2="108" stroke="#0f766e" strokeWidth="2" />
          <line x1="208" y1="0" x2="152" y2="108" stroke="#0f766e" strokeWidth="2" />
          <line x1="300" y1="84" x2="152" y2="108" stroke="#0284c7" strokeWidth="2" />
          <line x1="0" y1="126" x2="152" y2="108" stroke="#0284c7" strokeWidth="2" />
          <line x1="94" y1="214" x2="152" y2="108" stroke="#e11d48" strokeWidth="2" />
          <line x1="208" y1="214" x2="152" y2="108" stroke="#e11d48" strokeWidth="2" />
          {/* Solved known angles from p.21 Q6 */}
          <text x="-10" y="10" fontSize="11" fontWeight="800">C</text>
          <text x="94" y="-6" textAnchor="middle" fontSize="11" fontWeight="800">R</text>
          <text x="208" y="-6" textAnchor="middle" fontSize="11" fontWeight="800">V</text>
          <text x="310" y="10" fontSize="11" fontWeight="800">D</text>
          <text x="-10" y="218" fontSize="11" fontWeight="800">A</text>
          <text x="94" y="230" textAnchor="middle" fontSize="11" fontWeight="800">K</text>
          <text x="208" y="230" textAnchor="middle" fontSize="11" fontWeight="800">L</text>
          <text x="310" y="218" fontSize="11" fontWeight="800">B</text>
          <text x="152" y="100" textAnchor="middle" fill="#e11d48" fontSize="10" fontWeight="800">44° / 46° / 90°</text>
          <text x="108" y="34" fill="#0f766e" fontSize="10" fontWeight="800">34°</text>
          <text x="196" y="30" fill="#0f766e" fontSize="10" fontWeight="800">68°</text>
          <text x="268" y="76" fill="#0284c7" fontSize="10" fontWeight="800">98°</text>
          <text x="26" y="204" fill="#e11d48" fontSize="10" fontWeight="800">34° / 56°</text>
          <text x="166" y="160" fill="#e11d48" fontSize="10" fontWeight="800">30° / 56°</text>
        </g>
      )}
      <StatusPill x={320} y={40} text={preset === 'q6' ? 'p. 21 Q6: Tick Marks Unlock Congruent & Isosceles Angles!' : 'Congruent Triangles Give Strength, Balance & Symmetry!'} tone="teal" width={366} />
      <NoteFooter text="Architects and artists reuse congruent triangles to distribute loads and build crisp repeating patterns." y={346} />
    </LabCanvas>
  );
}

/* S28 — Expression Engineer (p. 23 Puzzle: 5×5 minus center → 6 congruent L-tetrominoes!) */
const REGION_COLORS = ['#0f766e', '#0284c7', '#e11d48', '#f59e0b', '#7c3aed', '#ea580c'];

export function Sim28ExpressionEngineer({ preset = 'play' }) {
  const [brush, setBrush] = useState(0);
  const [grid, setGrid] = useState(() =>
    Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => (r === 2 && c === 2 ? 9 : -1))),
  );

  const activeGrid = preset === 'solution' ? VERIFIED_L_SOLUTION : grid;
  const check = checkPuzzleRegions(activeGrid);

  function paintCell(r, c) {
    if (preset === 'solution' || (r === 2 && c === 2)) return;
    setGrid((old) => old.map((row, ri) => (ri === r ? row.map((val, ci) => (ci === c ? brush : val)) : row)));
  }

  const size = 44;
  const ox = 210, oy = 74;

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      {/* 5x5 interactive grid */}
      {activeGrid.map((row, r) =>
        row.map((val, c) => {
          const fill = val === 9 ? '#16a34a' : val >= 0 ? REGION_COLORS[val] : '#ffffff';
          return (
            <rect
              key={`${r}-${c}`}
              x={ox + c * size}
              y={oy + r * size}
              width={size}
              height={size}
              fill={fill}
              fillOpacity={val === 9 || val < 0 ? 1 : 0.85}
              stroke="#0f172a"
              strokeWidth="1.6"
              style={{ cursor: val === 9 || preset === 'solution' ? 'default' : 'pointer' }}
              onClick={() => paintCell(r, c)}
            />
          );
        }),
      )}

      {/* Brush palette on left */}
      {preset !== 'solution' && (
        <g transform="translate(86, 108)">
          <text x="20" y="-12" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">BRUSH</text>
          {REGION_COLORS.map((col, i) => (
            <rect
              key={col}
              x="0"
              y={i * 30}
              width="40"
              height="24"
              rx="6"
              fill={col}
              stroke={brush === i ? '#0f172a' : '#ffffff'}
              strokeWidth={brush === i ? 3 : 1}
              style={{ cursor: 'pointer' }}
              onClick={() => setBrush(i)}
            />
          ))}
        </g>
      )}

      <text x="320" y="314" textAnchor="middle" fill={check.congruent ? '#065f46' : '#334155'} fontSize="11" fontWeight="800">
        {preset === 'hint' ? 'Hint: 24 white squares ÷ 6 regions = 4 squares each (try L-shapes!)' : check.message}
      </text>

      <StatusPill
        x={320}
        y={42}
        text={check.congruent ? 'SOLVED! 6 Congruent L-Tetrominoes Tile the Frame!' : 'Click Squares to Paint 6 Congruent 4-Square Regions'}
        tone={check.congruent ? 'emerald' : 'amber'}
        width={356}
      />
      <NoteFooter text="p. 23 Expression Engineer: Verified under all 8 rotations & flips of D4 symmetry!" y={346} />
    </LabCanvas>
  );
}
