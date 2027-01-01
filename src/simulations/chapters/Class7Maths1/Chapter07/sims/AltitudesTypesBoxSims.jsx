// Class 7 Maths Part 1 — Chapter 7 Sims 31–40 (Altitudes, Classifications, Exercises & Box Net)
import { LabCanvas, TriBackdrop, StatusPill, NoteFooter, RightAngleSquare } from './TriPrimitives';
import { altitudeFoot, boxSurfacePaths, polarPt } from '../triEngine';

// S31: Three Altitudes Explorer
export function Sim31ThreeAltitudes({ preset }) {
  const mode = preset || 'all';
  const A = { x: 295, y: 102 };
  const B = { x: 185, y: 256 };
  const C = { x: 455, y: 256 };
  const fA = altitudeFoot(A, B, C).foot;
  const fB = altitudeFoot(B, A, C).foot;
  const fC = altitudeFoot(C, A, B).foot;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={mode === 'all' ? 'All 3 Altitudes Meet at One Point (Orthocentre)!' : `Showing Altitude from Vertex ${mode.toUpperCase()}`} color="#0369a1" />

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#e0f2fe" stroke="#0f172a" strokeWidth="3.5" />
      {(mode === 'a' || mode === 'all') && <line x1={A.x} y1={A.y} x2={fA.x} y2={fA.y} stroke="#dc2626" strokeWidth="3" />}
      {(mode === 'b' || mode === 'all') && <line x1={B.x} y1={B.y} x2={fB.x} y2={fB.y} stroke="#059669" strokeWidth="3" />}
      {(mode === 'c' || mode === 'all') && <line x1={C.x} y1={C.y} x2={fC.x} y2={fC.y} stroke="#7c3aed" strokeWidth="3" />}
      <text x={A.x} y={A.y - 10} textAnchor="middle" fontSize="13" fontWeight="900">A</text>
      <text x={B.x - 14} y={B.y + 16} fontSize="13" fontWeight="900">B</text>
      <text x={C.x + 14} y={C.y + 16} fontSize="13" fontWeight="900">C</text>

      <NoteFooter text="Every triangle has 3 altitudes — one perpendicular from each vertex to its opposite side." y={346} />
    </LabCanvas>
  );
}

// S32: Paper Fold Altitude
export function Sim32FoldAltitude({ preset }) {
  const folded = preset === 'fold';

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={460} text={folded ? 'Folded Crease AD ⊥ BC (90° + 90° = 180°)' : 'Step 1: Unfolded Paper Triangle ABC'} color="#047857" />

      <polygon points="300,104 185,258 455,258" fill="#d1fae5" stroke="#047857" strokeWidth="3.5" />
      {folded && (
        <>
          <line x1="300" y1="104" x2="300" y2="258" stroke="#dc2626" strokeWidth="3.5" strokeDasharray="6 4" />
          <RightAngleSquare x={300} y={258} size={18} dx={1} dy={-1} stroke="#dc2626" fill="#fecdd3" />
          <text x="300" y="280" textAnchor="middle" fontSize="13" fontWeight="900" fill="#b91c1c">D (90°)</text>
        </>
      )}

      <NoteFooter text="Folding base BC onto itself through vertex A forces both adjacent angles at D to be 90°." y={346} />
    </LabCanvas>
  );
}

// S33: Sliding Set Square Altitude
export function Sim33SetSquareAlt({ values }) {
  const s = (values?.slide ?? 100) / 100;
  const x = 195 + s * 115;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={460} text={s >= 0.98 ? 'Edge Aligned at Vertex A → Drop Exact Altitude AD!' : 'Slide Set Square Along Ruler Toward Vertex A'} color="#b45309" />

      <rect x="130" y="248" width="380" height="28" rx="4" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
      <polygon points="310,112 185,248 455,248" fill="#fef3c7" stroke="#0f172a" strokeWidth="3.5" />
      <polygon points={`${x},248 ${x + 84},248 ${x},126`} fill="#93c5fd" fillOpacity="0.58" stroke="#1d4ed8" strokeWidth="2.5" />
      {s >= 0.98 && <line x1="310" y1="112" x2="310" y2="248" stroke="#dc2626" strokeWidth="4" />}

      <NoteFooter text="Keeping the ruler aligned with BC maintains an exact 90° angle as you slide to vertex A." y={346} />
    </LabCanvas>
  );
}

// S34: Right Triangle Side as Altitude
export function Sim34RightAlt({ preset }) {
  const mode = preset || 'bc';
  const B = { x: 205, y: 248 };
  const A = { x: 205, y: 118 };
  const C = { x: 435, y: 248 };
  const fB = altitudeFoot(B, A, C).foot;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={mode === 'bc' ? 'Base BC ⇒ Side AB IS the Altitude!' : mode === 'ab' ? 'Base AB ⇒ Side BC IS the Altitude!' : 'Base AC (Hypotenuse) ⇒ Altitude Lies INSIDE!'}
        color="#0f766e"
      />

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#ccfbf1" stroke="#0f172a" strokeWidth="3.5" />
      <RightAngleSquare x={B.x} y={B.y} size={18} dx={1} dy={-1} />
      {mode === 'bc' && <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#dc2626" strokeWidth="6" />}
      {mode === 'ab' && <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#dc2626" strokeWidth="6" />}
      {mode === 'ac' && <line x1={B.x} y1={B.y} x2={fB.x} y2={fB.y} stroke="#dc2626" strokeWidth="5" />}

      <NoteFooter text="The two perpendicular legs serve as each other's altitudes; hypotenuse AC has an inside altitude." y={346} />
    </LabCanvas>
  );
}

// S35: Triangle Side Classifier
export function Sim35SideClassifier({ preset }) {
  const cfg = {
    eq: { name: 'Equilateral', pts: '320,104 225,260 415,260', lbl: '5, 5, 5 cm (All 3 equal)' },
    iso: { name: 'Isosceles', pts: '320,100 245,260 395,260', lbl: '5, 5, 4 cm (2 equal sides)' },
    sca: { name: 'Scalene', pts: '280,112 185,260 455,260', lbl: '3, 5, 6 cm (All different)' },
  }[preset] || { name: 'Equilateral', pts: '320,104 225,260 415,260', lbl: '5, 5, 5 cm (All 3 equal)' };

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill x={320} y={42} w={450} text={`${cfg.name} Triangle — ${cfg.lbl}`} color="#4338ca" />
      <polygon points={cfg.pts} fill="#c7d2fe" stroke="#4338ca" strokeWidth="4" strokeLinejoin="round" />
      <NoteFooter text="By side lengths: Equilateral (3 equal), Isosceles (2 equal), Scalene (0 equal)." y={346} />
    </LabCanvas>
  );
}

// S36: Triangle Angle Classifier
export function Sim36AngleClassifier({ preset }) {
  const cfg = {
    ac: { name: 'Acute-angled', pts: '310,104 210,256 425,256', max: '65° (< 90°)' },
    rt: { name: 'Right-angled', pts: '205,108 205,256 435,256', max: '90° (Exact!)' },
    ob: { name: 'Obtuse-angled', pts: '150,140 245,256 465,256', max: '120° (> 90°)' },
  }[preset] || { name: 'Acute-angled', pts: '310,104 210,256 425,256', max: '65° (< 90°)' };

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill x={320} y={42} w={450} text={`${cfg.name} Triangle  •  Largest ∠ = ${cfg.max}`} color="#6d28d9" />
      <polygon points={cfg.pts} fill="#ede9fe" stroke="#6d28d9" strokeWidth="4" strokeLinejoin="round" />
      <NoteFooter text="Acute requires ALL three angles < 90°; right has one 90°; obtuse has one > 90°." y={346} />
    </LabCanvas>
  );
}

// S37: Altitude Construction Exercises (p. 170: Q1 inside, Q2 140° outside)
export function Sim37AltExercises({ preset }) {
  const isQ2 = preset === 'q2';

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={isQ2 ? '#fffbeb' : '#ecfdf5'} stroke={isQ2 ? '#fde68a' : '#6ee7b7'} />
      <StatusPill x={320} y={42} w={470} text={isQ2 ? 'Q2 (RY=4, TR=7, ∠R=140°): Altitude Drops OUTSIDE RY!' : 'Q1 (BC=5, AB=6, CA=5): Altitude Lies INSIDE ΔABC!'} color={isQ2 ? '#b45309' : '#047857'} />

      {!isQ2 ? (
        <g>
          <polygon points="348,108 210,254 420,254" fill="#d1fae5" stroke="#047857" strokeWidth="3.5" />
          <line x1="348" y1="108" x2="348" y2="254" stroke="#dc2626" strokeWidth="3.5" strokeDasharray="6 4" />
          <RightAngleSquare x={348} y={254} size={14} dx={1} dy={-1} stroke="#dc2626" fill="#fecdd3" />
          <text x="348" y="98" textAnchor="middle" fontSize="13" fontWeight="900">A</text>
          <text x="200" y="272" fontSize="13" fontWeight="900">B</text>
          <text x="424" y="272" fontSize="13" fontWeight="900">C</text>
        </g>
      ) : (
        <g>
          <line x1="120" y1="254" x2="480" y2="254" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="180,144 310,254 450,254" fill="#fef3c7" stroke="#b45309" strokeWidth="3.5" />
          <line x1="180" y1="144" x2="180" y2="254" stroke="#dc2626" strokeWidth="3.5" strokeDasharray="6 4" />
          <RightAngleSquare x={180} y={254} size={14} dx={1} dy={-1} stroke="#dc2626" fill="#fecdd3" />
          <text x="180" y="132" textAnchor="middle" fontSize="13" fontWeight="900">T</text>
          <text x="310" y="274" textAnchor="middle" fontSize="13" fontWeight="900">R (140°)</text>
          <text x="450" y="274" textAnchor="middle" fontSize="13" fontWeight="900">Y</text>
        </g>
      )}

      <NoteFooter text="Textbook p. 170 Q2 requires extending base RY to locate the perpendicular foot." y={346} />
    </LabCanvas>
  );
}

// S38: Fixed Hypotenuse Right Triangles (AC = 5, semicircle locus)
export function Sim38FixedHyp({ values }) {
  const A = values?.A ?? 35;
  const C = 90 - A;
  const r = 110;
  const cx = 320;
  const cy = 246;
  const B = polarPt(cx, cy, r, -(180 - 2 * A));

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={`Hypotenuse AC = 5 cm  |  ∠A = ${A}°, ∠B = 90°, ∠C = ${C}°`} color="#0369a1" />

      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 4" />
      <polygon points={`${cx - r},${cy} ${cx + r},${cy} ${B.x},${B.y}`} fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3.5" />
      <circle cx={B.x} cy={B.y} r="7" fill="#dc2626" />
      <text x={cx - r - 12} y={cy + 6} textAnchor="end" fontSize="13" fontWeight="900">A</text>
      <text x={cx + r + 12} y={cy + 6} fontSize="13" fontWeight="900">C</text>
      <text x={B.x} y={B.y - 12} textAnchor="middle" fontSize="13" fontWeight="900" fill="#b91c1c">B (90°)</text>

      <NoteFooter text="Infinitely many right triangles share hypotenuse AC = 5 cm — vertex B sweeps a semicircle!" y={346} />
    </LabCanvas>
  );
}

// S39: Combined Triangle Type Explorer
export function Sim39CombinedTypes({ preset }) {
  const cfg = {
    eq: { title: 'Equilateral (60°, 60°, 60°)', res: 'Acute ONLY! (Cannot be Right or Obtuse)', pts: '320,104 225,260 415,260', col: '#047857' },
    isoA: { title: 'Isosceles Acute (70°, 70°, 40°)', res: '2 equal sides + all angles < 90°', pts: '320,98 250,260 390,260', col: '#0369a1' },
    isoR: { title: 'Isosceles Right (90°, 45°, 45°)', res: '2 equal legs + one 90° angle!', pts: '230,112 230,260 378,260', col: '#6d28d9' },
    isoO: { title: 'Isosceles Obtuse (120°, 30°, 30°)', res: '2 equal sides + one 120° angle!', pts: '320,178 180,256 460,256', col: '#b45309' },
  }[preset] || { title: 'Equilateral (60°, 60°, 60°)', res: 'Acute ONLY!', pts: '320,104 225,260 415,260', col: '#047857' };

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={470} text={cfg.title} color={cfg.col} />
      <polygon points={cfg.pts} fill="#e2e8f0" stroke={cfg.col} strokeWidth="4" strokeLinejoin="round" />
      <text x="320" y="298" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={cfg.col}>{cfg.res}</text>
      <NoteFooter text="Equilateral can only be acute; isosceles can be acute, right, OR obtuse!" y={346} />
    </LabCanvas>
  );
}

// S40: Shortest Path in a Box (l=4, w=3, h=2)
export function Sim40BoxNet({ preset }) {
  const paths = boxSurfacePaths(4, 3, 2);
  const idx = preset === 'n2' ? 1 : preset === 'n3' ? 2 : 0;
  const active = paths[idx];

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={active.shortest ? '#ecfdf5' : '#f8fafc'} stroke={active.shortest ? '#6ee7b7' : '#cbd5e1'} />
      <StatusPill x={320} y={42} w={470} text={`Box (4×3×2) — ${active.name}:  ${active.len.toFixed(2)} units ${active.shortest ? '★ SHORTEST!' : ''}`} color={active.shortest ? '#047857' : '#0369a1'} />

      <g transform="translate(95, 96)">
        {paths.map((p, i) => (
          <g key={p.name} transform={`translate(${i * 156}, 0)`}>
            <rect x="0" y="0" width="142" height="170" rx="14" fill={i === idx ? (p.shortest ? '#d1fae5' : '#dbeafe') : '#ffffff'} stroke={p.shortest ? '#059669' : '#94a3b8'} strokeWidth={i === idx ? 3.5 : 1.5} />
            <text x="71" y="34" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">{p.name}</text>
            <line x1="22" y1="126" x2="120" y2="62" stroke={p.shortest ? '#059669' : '#475569'} strokeWidth="4" strokeDasharray={i === idx ? 'none' : '5 4'} />
            <circle cx="22" cy="126" r="5" fill="#dc2626" />
            <circle cx="120" cy="62" r="5" fill="#0f766e" />
            <text x="71" y="152" textAnchor="middle" fontSize="16" fontWeight="900" fill={p.shortest ? '#047857' : '#0f172a'}>{p.len.toFixed(2)}</text>
          </g>
        ))}
      </g>

      <NoteFooter text="Unfolding adjacent faces turns a 3D surface route into a straight line on the 2D net!" y={346} />
    </LabCanvas>
  );
}
