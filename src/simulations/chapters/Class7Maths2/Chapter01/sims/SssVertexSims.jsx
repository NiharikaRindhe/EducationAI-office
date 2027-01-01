// Class 7 Maths Part 2 Chapter 1 — SSS & Vertex Correspondence (S06–S12)
import {
  LabCanvas,
  GeoGrid,
  VertexDot,
  TickMarks,
  AngleArc,
  SegmentLengthLabel,
  StatusPill,
  NoteFooter,
} from './GeoPrimitives';
import { circleCircleIntersections, isValidTriangle } from '../gtMath';

/* S06 — SSS Circle-Intersection Constructor (∆ABE & ∆ABF) */
export function Sim06SssCompass({ preset = 'arcs', values = {} }) {
  const ab = 6;
  const ae = preset === 'fail' ? 2 : values.ae ?? 4;
  const be = preset === 'fail' ? 3 : values.be ?? 8;
  const scale = 22;
  const A = { x: 256, y: 192 };
  const B = { x: A.x + ab * scale, y: 192 };
  const valid = isValidTriangle(ab, ae, be);
  const hits = valid ? circleCircleIntersections(A, ae * scale, B, be * scale) : [];
  const E = hits.find((p) => p.y < A.y) || hits[0];
  const F = hits.find((p) => p.y > A.y) || hits[1];

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      {/* Compass circles */}
      <circle cx={A.x} cy={A.y} r={ae * scale} fill="none" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="5 4" opacity="0.7" />
      <circle cx={B.x} cy={B.y} r={be * scale} fill="none" stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="5 4" opacity="0.7" />

      {/* Base AB */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0f172a" strokeWidth="3.2" />
      <SegmentLengthLabel a={A} b={B} text="AB = 6 cm" offset={16} />

      {valid && E && F && (
        <>
          <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${E.x},${E.y}`} fill="#0f766e" fillOpacity="0.18" stroke="#0f766e" strokeWidth="2.5" />
          <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${F.x},${F.y}`} fill={preset === 'flip' ? '#10b981' : '#0284c7'} fillOpacity="0.16" stroke={preset === 'flip' ? '#10b981' : '#0284c7'} strokeWidth="2.5" strokeDasharray={preset === 'flip' ? '6 4' : undefined} />
          <VertexDot x={E.x} y={E.y} label="E" dy={-10} color="#0f766e" />
          <VertexDot x={F.x} y={F.y} label="F" dy={18} color="#0284c7" />
        </>
      )}

      <VertexDot x={A.x} y={A.y} label="A" dx={-14} dy={4} color="#0f172a" />
      <VertexDot x={B.x} y={B.y} label="B" dx={14} dy={4} color="#0f172a" />

      <StatusPill
        x={320}
        y={42}
        text={!valid ? `Triangle Inequality Failed! (${ae} + ${be} ≤ 6)` : preset === 'flip' ? 'Reflect ∆ABF Over AB → Exact Match With ∆ABE!' : `SSS Construction: ∆ABE ≅ ∆ABF (${ae}, ${be}, 6 cm)`}
        tone={!valid ? 'rose' : 'emerald'}
        width={376}
      />
      <NoteFooter text="Reflection symmetry across line AB guarantees both intersection triangles are congruent (SSS)." y={346} />
    </LabCanvas>
  );
}

/* S07 — Corresponding Vertex Matcher (∆ABC ≅ ∆XYZ) */
export function Sim07VertexMatcher({ preset = 'valid1' }) {
  const isBad = preset === 'invalid';
  const stmt = preset === 'valid1' ? '∆ABC ≅ ∆XYZ' : preset === 'valid2' ? '∆ACB ≅ ∆XZY' : '∆ACB ≅ ∆XYZ';
  const pairs =
    preset === 'valid1'
      ? [['A', 'X', '#e11d48', true], ['B', 'Y', '#0284c7', true], ['C', 'Z', '#059669', true]]
      : preset === 'valid2'
        ? [['A', 'X', '#e11d48', true], ['C', 'Z', '#059669', true], ['B', 'Y', '#0284c7', true]]
        : [['A', 'X', '#e11d48', true], ['C', 'Y', '#e11d48', false], ['B', 'Z', '#e11d48', false]];

  const A = { x: 140, y: 218 }, B = { x: 256, y: 218 }, C = { x: 174, y: 120 };
  const X = { x: 400, y: 126 }, Y = { x: 378, y: 222 }, Z = { x: 498, y: 162 };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#0f766e" fillOpacity="0.14" stroke="#0f766e" strokeWidth="2.5" />
      <polygon points={`${X.x},${X.y} ${Y.x},${Y.y} ${Z.x},${Z.y}`} fill="#0284c7" fillOpacity="0.14" stroke="#0284c7" strokeWidth="2.5" />
      <TickMarks a={A} b={B} count={1} /><TickMarks a={X} b={Y} count={1} />
      <TickMarks a={A} b={C} count={2} /><TickMarks a={X} b={Z} count={2} />
      <TickMarks a={B} b={C} count={3} /><TickMarks a={Y} b={Z} count={3} />

      <VertexDot {...A} label="A" dy={18} color="#e11d48" />
      <VertexDot {...B} label="B" dy={18} color="#0284c7" />
      <VertexDot {...C} label="C" dy={-10} color="#059669" />
      <VertexDot {...X} label="X" dy={-10} color="#e11d48" />
      <VertexDot {...Y} label="Y" dy={18} color="#0284c7" />
      <VertexDot {...Z} label="Z" dx={12} dy={4} color="#059669" />

      {/* Mapping pill box */}
      <g transform="translate(150, 254)">
        <rect x="0" y="0" width="340" height="46" rx="10" fill="#ffffff" stroke={isBad ? '#e11d48' : '#10b981'} strokeWidth="2" />
        <text x="170" y="18" textAnchor="middle" fill={isBad ? '#be123c' : '#065f46'} fontSize="13" fontWeight="900">{stmt}</text>
        <text x="170" y="36" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">
          {pairs.map(([l, r, , ok]) => `${l}↔${r}${ok ? '✓' : '✗'}`).join('   •   ')}
        </text>
      </g>

      <StatusPill x={320} y={42} text={isBad ? 'INVALID Order: C↔Y & B↔Z Mismatch Side Lengths!' : 'VALID Order: Equal Sides & Angles Line Up!'} tone={isBad ? 'rose' : 'emerald'} width={356} />
      <NoteFooter text="Always match corresponding vertices in exact 1st–2nd–3rd order." y={346} />
    </LabCanvas>
  );
}

/* S08 — Congruence Permutation Explorer (∆HEN ≅ ∆BIG) */
export function Sim08Permutations({ preset = 'p0' }) {
  const perms = [
    ['HEN', 'BIG'], ['HNE', 'BGI'], ['EHN', 'IBG'],
    ['ENH', 'IGB'], ['NHE', 'GBI'], ['NEH', 'GIB'],
  ];
  const idx = Number(preset.replace('p', '')) || 0;
  const [L, R] = perms[idx];
  const colors = { H: '#e11d48', B: '#e11d48', E: '#0284c7', I: '#0284c7', N: '#059669', G: '#059669' };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <text x="320" y="96" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">
        Active Statement ({idx + 1} / 6):
      </text>
      <g transform="translate(320, 152)">
        {L.split('').map((ch, i) => (
          <g key={`l${i}`} transform={`translate(${-130 + i * 44}, 0)`}>
            <circle cx="0" cy="0" r="18" fill={colors[ch]} />
            <text x="0" y="6" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="900">{ch}</text>
          </g>
        ))}
        <text x="0" y="8" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">≅</text>
        {R.split('').map((ch, i) => (
          <g key={`r${i}`} transform={`translate(${42 + i * 44}, 0)`}>
            <circle cx="0" cy="0" r="18" fill={colors[ch]} />
            <text x="0" y="6" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="900">{ch}</text>
          </g>
        ))}
      </g>

      {/* Checklist of all 6 permutations */}
      <g transform="translate(76, 214)">
        {perms.map(([a, b], i) => {
          const x = (i % 3) * 168;
          const y = Math.floor(i / 3) * 40;
          const active = i === idx;
          return (
            <g key={a} transform={`translate(${x}, ${y})`}>
              <rect x="0" y="0" width="152" height="30" rx="8" fill={active ? '#0f766e' : '#ffffff'} stroke={active ? '#0f766e' : '#cbd5e1'} strokeWidth="1.5" />
              <text x="76" y="19" textAnchor="middle" fill={active ? '#ffffff' : '#334155'} fontSize="11.5" fontWeight="800">
                ∆{a} ≅ ∆{b}
              </text>
            </g>
          );
        })}
      </g>

      <StatusPill x={320} y={42} text="All 6 Valid Permutations of ∆HEN ≅ ∆BIG (3! = 6)" tone="emerald" width={344} />
      <NoteFooter text="p. 8 Q1: Permute both sides identically so H↔B, E↔I and N↔G stay paired." y={346} />
    </LabCanvas>
  );
}

/* S09 — Rectangle Diagonal Split (Fig. 1.1) */
export function Sim09RectDiagonal({ preset = 'split' }) {
  const isSq = preset === 'square';
  const w = isSq ? 128 : 192;
  const h = 112;
  const x0 = 320 - w / 2, y0 = 184 - h / 2;
  const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w, y: y0 + h }, D = { x: x0, y: y0 + h };
  const sep = preset === 'split' ? 18 : 0;

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <polygon points={`${A.x - sep},${A.y - sep} ${B.x - sep},${B.y - sep} ${D.x - sep},${D.y - sep}`} fill="#0f766e" fillOpacity="0.2" stroke="#0f766e" strokeWidth="2.5" />
      <polygon points={`${C.x + sep},${C.y + sep} ${D.x + sep},${D.y + sep} ${B.x + sep},${B.y + sep}`} fill={preset === 'wrong' ? '#e11d48' : '#0284c7'} fillOpacity="0.2" stroke={preset === 'wrong' ? '#e11d48' : '#0284c7'} strokeWidth="2.5" />

      <VertexDot x={A.x - sep} y={A.y - sep} label="A" dy={-10} color="#0f766e" />
      <VertexDot x={B.x - sep} y={B.y - sep} label="B" dy={-10} color="#0f766e" />
      <VertexDot x={D.x - sep} y={D.y - sep} label="D" dy={18} color="#0f766e" />
      <VertexDot x={C.x + sep} y={C.y + sep} label="C" dy={18} color="#0284c7" />

      <StatusPill
        x={320}
        y={42}
        text={preset === 'wrong' ? 'WRONG: ∆ABD ≅ ∆CBD Lays Long Side AB on Short Side CB!' : preset === 'square' ? 'Square: AB = BC, So BOTH ∆CDB & ∆CBD Match!' : 'CORRECT: Rotate 180° → ∆ABD ≅ ∆CDB (SSS)!'}
        tone={preset === 'wrong' ? 'rose' : 'emerald'}
        width={388}
      />
      <NoteFooter text="Fig. 1.1: Common diagonal BD + equal opposite sides give ∆ABD ≅ ∆CDB." y={346} />
    </LabCanvas>
  );
}

/* S10 — SSS Triangle Check (∆RED vs ∆JAM, p. 8 Q2) */
export function Sim10RedJam({ preset = 'sides' }) {
  const overlay = preset === 'overlay';
  const showColors = preset === 'sides' || preset === 'statement';
  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <g transform="translate(0, 12)">
        {/* ∆RED */}
        <polygon points="148,242 296,242 148,136" fill="#0f766e" fillOpacity="0.16" stroke="#0f766e" strokeWidth="2.5" />
        <VertexDot x={148} y={136} label="R" dy={-10} color="#0f766e" />
        <VertexDot x={148} y={242} label="E" dx={-12} dy={14} color="#0f766e" />
        <VertexDot x={296} y={242} label="D" dx={12} dy={14} color="#0f766e" />
        <text x="122" y="192" textAnchor="end" fill={showColors ? '#e11d48' : '#334155'} fontSize="10.5" fontWeight="800">3.5 cm</text>
        <text x="222" y="262" textAnchor="middle" fill={showColors ? '#0284c7' : '#334155'} fontSize="10.5" fontWeight="800">5 cm</text>
        <text x="234" y="180" fill={showColors ? '#059669' : '#334155'} fontSize="10.5" fontWeight="800">6 cm</text>

        {/* ∆JAM */}
        <g transform={overlay ? 'translate(-240, 0)' : undefined} opacity={overlay ? 0.72 : 1}>
          <polygon points="388,242 536,242 388,136" fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.5" strokeDasharray={overlay ? '6 4' : undefined} />
          {!overlay && (
            <>
              <VertexDot x={388} y={136} label="J" dy={-10} color="#0284c7" />
              <VertexDot x={388} y={242} label="A" dx={-12} dy={14} color="#0284c7" />
              <VertexDot x={536} y={242} label="M" dx={12} dy={14} color="#0284c7" />
              <text x="366" y="192" textAnchor="end" fill={showColors ? '#e11d48' : '#334155'} fontSize="10.5" fontWeight="800">3.5 cm</text>
              <text x="462" y="262" textAnchor="middle" fill={showColors ? '#0284c7' : '#334155'} fontSize="10.5" fontWeight="800">5 cm</text>
              <text x="472" y="180" fill={showColors ? '#059669' : '#334155'} fontSize="10.5" fontWeight="800">6 cm</text>
            </>
          )}
        </g>
      </g>
      <StatusPill x={320} y={42} text="RE=JA (3.5), ED=AM (5), RD=JM (6) → ∆RED ≅ ∆JAM (SSS)" tone="emerald" width={366} />
      <NoteFooter text="p. 8 Q2: Orientation does not matter — equal triples guarantee SSS congruence." y={346} />
    </LabCanvas>
  );
}

/* S11 — Kite Diagonal Bisection Proof (p. 9 Q3) */
export function Sim11KiteProof({ preset = 'given' }) {
  const A = { x: 320, y: 82 }, C = { x: 320, y: 274 }, B = { x: 224, y: 176 }, D = { x: 416, y: 176 };
  const fold = preset === 'fold';
  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#0f766e" fillOpacity={fold ? 0.34 : 0.16} stroke="#0f766e" strokeWidth="2.5" />
      <polygon points={`${A.x},${A.y} ${D.x},${D.y} ${C.x},${C.y}`} fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.5" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="6 4" />
      <TickMarks a={A} b={B} count={1} /><TickMarks a={A} b={D} count={1} />
      <TickMarks a={B} b={C} count={2} /><TickMarks a={D} b={C} count={2} />

      {preset === 'angles' && (
        <>
          <AngleArc vertex={A} p1={B} p2={C} r={24} color="#e11d48" label="α" />
          <AngleArc vertex={A} p1={C} p2={D} r={24} color="#e11d48" label="α" />
          <AngleArc vertex={C} p1={A} p2={B} r={24} color="#0284c7" label="β" />
          <AngleArc vertex={C} p1={D} p2={A} r={24} color="#0284c7" label="β" />
        </>
      )}

      <VertexDot {...A} label="A" dy={-10} /><VertexDot {...C} label="C" dy={18} />
      <VertexDot {...B} label="B" dx={-14} dy={4} /><VertexDot {...D} label="D" dx={14} dy={4} />

      <StatusPill x={320} y={42} text={preset === 'angles' ? 'CPCT: ∠BAC = ∠DAC & ∠BCA = ∠DCA → AC Bisects Both!' : 'SSS: AB=AD, CB=CD & Shared Side AC → ∆ABC ≅ ∆ADC'} tone="emerald" width={376} />
      <NoteFooter text="p. 9 Q3: Folding along diagonal AC proves both opposite angles are cut in half." y={346} />
    </LabCanvas>
  );
}

/* S12 — Crossed-Edge SSS Proof (∆DFE & ∆DGE, p. 9 Q4) */
export function Sim12CrossedEdgeSss({ preset = 'joined', values = {} }) {
  const sep = values.sep ?? (preset === 'explode' ? 52 : 0);
  const D = { x: 320, y: 96 }, E = { x: 320, y: 264 }, F = { x: 196, y: 264 }, G = { x: 444, y: 264 };

  return (
    <LabCanvas showBench={false}>
      <GeoGrid />
      <g transform={`translate(${-sep}, 0)`}>
        <polygon points={`${D.x},${D.y} ${F.x},${F.y} ${E.x},${E.y}`} fill="#0f766e" fillOpacity="0.18" stroke="#0f766e" strokeWidth="2.5" />
        <TickMarks a={D} b={F} count={1} /><TickMarks a={F} b={E} count={2} />
        <VertexDot {...D} label="D" dy={-10} /><VertexDot {...F} label="F" dx={-14} dy={4} /><VertexDot {...E} label="E" dy={18} />
      </g>
      <g transform={`translate(${sep}, 0)`}>
        <polygon points={`${D.x},${D.y} ${G.x},${G.y} ${E.x},${E.y}`} fill="#0284c7" fillOpacity="0.18" stroke="#0284c7" strokeWidth="2.5" />
        <TickMarks a={D} b={G} count={1} /><TickMarks a={G} b={E} count={2} />
        <VertexDot {...D} label="D" dy={-10} color="#0284c7" /><VertexDot {...G} label="G" dx={14} dy={4} color="#0284c7" /><VertexDot {...E} label="E" dy={18} color="#0284c7" />
      </g>

      <StatusPill x={320} y={42} text={preset === 'order' ? 'Order: ∆DFE ≅ ∆DGE (D↔D, F↔G, E↔E — Shared DE!)' : 'Pull Apart to Expose Shared Edge DE!'} tone="teal" width={366} />
      <NoteFooter text="p. 9 Q4: DF=DG, FE=GE and common side DE establish SSS congruence." y={346} />
    </LabCanvas>
  );
}
