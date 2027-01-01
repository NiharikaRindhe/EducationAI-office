// Class 7 Maths Part 1 — Chapter 7 Sims 21–30 (ASA Boundaries, Angle Sum Proof, Exterior Angles & Heights)
import { LabCanvas, TriBackdrop, StatusPill, NoteFooter, RightAngleSquare } from './TriPrimitives';
import { asaCheck, altitudeFoot } from '../triEngine';

// S21: Parallel Ray Boundary (40° + ∠B around 140°)
export function Sim21ParallelRay({ preset }) {
  const B = preset === 'p140' ? 140 : preset === 'd155' ? 155 : 120;
  const A = 40;
  const chk = asaCheck(A, B);
  const ax = 220;
  const bx = 370;
  const ay = 258;
  const rA = (A * Math.PI) / 180;
  const rB = (B * Math.PI) / 180;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={chk.valid ? '#ecfdf5' : '#fef2f2'} stroke={chk.valid ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={470} text={`∠A = 40°, ∠B = ${B}°  ⇒  ${chk.valid ? `MEET! (∠C = ${chk.C}°)` : B === 140 ? 'PARALLEL RAYS (Sum = 180°)' : 'RAYS DIVERGE (Sum = 195°)'}`} color={chk.valid ? '#047857' : '#b91c1c'} />

      <line x1={ax} y1={ay} x2={bx} y2={ay} stroke="#0f172a" strokeWidth="4" />
      <line x1={ax} y1={ay} x2={ax + 220 * Math.cos(rA)} y2={ay - 220 * Math.sin(rA)} stroke="#0284c7" strokeWidth="3.5" />
      <line x1={bx} y1={ay} x2={bx - 220 * Math.cos(rB)} y2={ay - 220 * Math.sin(rB)} stroke={chk.valid ? '#059669' : '#dc2626'} strokeWidth="3.5" />
      <text x={ax} y={ay + 20} textAnchor="middle" fontSize="12" fontWeight="900">40°</text>
      <text x={bx} y={ay + 20} textAnchor="middle" fontSize="12" fontWeight="900">{B}°</text>

      <NoteFooter text="At ∠A + ∠B = 180°, the two rays run strictly parallel — no finite triangle!" y={346} />
    </LabCanvas>
  );
}

// S22: Angle Pair Checker
export function Sim22AnglePairCheck({ preset }) {
  const map = { ok: [45, 65], eq: [90, 90], over: [100, 95], zero: [0, 60] };
  const [A, B] = map[preset] || map.ok;
  const chk = asaCheck(A, B);

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={chk.valid ? '#ecfdf5' : '#fef2f2'} stroke={chk.valid ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={460} text={chk.valid ? `(${A}°, ${B}°)  ⇒  VALID! Third ∠ = ${chk.C}°` : `(${A}°, ${B}°)  ⇒  INVALID (${chk.reason})`} color={chk.valid ? '#047857' : '#b91c1c'} />

      <g transform="translate(105, 114)">
        <rect x="0" y="0" width="430" height="148" rx="16" fill="#ffffff" stroke={chk.valid ? '#059669' : '#e11d48'} strokeWidth="2.5" />
        <text x="215" y="54" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0f172a">{A}° + {B}° = {A + B}°</text>
        <text x="215" y="106" textAnchor="middle" fontSize="16" fontWeight="800" fill={chk.valid ? '#047857' : '#b91c1c'}>
          {chk.valid ? `Remaining ∠C = 180° − ${A + B}° = ${chk.C}° ✓` : chk.reason}
        </text>
      </g>

      <NoteFooter text="Domain safeguard: both angles must be strictly > 0° AND sum strictly < 180°." y={346} />
    </LabCanvas>
  );
}

// S23: Same Angles, Different Base (60°, 70°, 50°)
export function Sim23SameAngles({ preset }) {
  const base = preset === 'b7' ? 7 : 5;
  const scale = 32;
  const ax = 320 - (base * scale) / 2;
  const bx = ax + base * scale;
  const ay = 262;
  const rA = (60 * Math.PI) / 180;
  const t = ((bx - ax) * Math.sin((70 * Math.PI) / 180)) / Math.sin((130 * Math.PI) / 180);
  const C = { x: ax + t * Math.cos(rA), y: ay - t * Math.sin(rA) };

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={460} text={`Base = ${base} cm  |  Angles ALWAYS 60°, 70°, 50°!`} color="#1d4ed8" />

      <polygon points={`${ax},${ay} ${bx},${ay} ${C.x},${C.y}`} fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="3.5" />
      <text x={(ax + bx) / 2} y={ay + 22} textAnchor="middle" fontSize="13" fontWeight="900">Base = {base} cm</text>
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e3a8a">50°</text>
      <text x={ax + 24} y={ay - 10} fontSize="11" fontWeight="900">60°</text>
      <text x={bx - 24} y={ay - 10} textAnchor="end" fontSize="11" fontWeight="900">70°</text>

      <NoteFooter text="Changing base scales all side lengths proportionally while keeping all 3 angles identical!" y={346} />
    </LabCanvas>
  );
}

// S24: Parallel Line Third Angle (B=50°, C=70° → A=60°)
export function Sim24ParallelThirdAngle({ preset }) {
  const showPar = preset === 'par';
  const A = [310, 118];
  const B = [175, 256];
  const C = [430, 256];

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={showPar ? '50° + ∠A + 70° = 180°  ⇒  ∠A = 60°!' : 'Given ∠B = 50°, ∠C = 70° — Find ∠A'} color="#0f766e" />

      {showPar && (
        <>
          <line x1="120" y1={A[1]} x2="520" y2={A[1]} stroke="#e11d48" strokeWidth="3" strokeDasharray="7 4" />
          <text x={A[0] - 58} y={A[1] + 22} fontSize="13" fontWeight="900" fill="#be123c">50°</text>
          <text x={A[0] + 58} y={A[1] + 22} fontSize="13" fontWeight="900" fill="#be123c">70°</text>
        </>
      )}
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill="#ccfbf1" stroke="#0f766e" strokeWidth="3.5" />
      <text x={B[0] + 28} y={B[1] - 10} fontSize="13" fontWeight="900">50°</text>
      <text x={C[0] - 28} y={C[1] - 10} textAnchor="end" fontSize="13" fontWeight="900">70°</text>
      <text x={A[0]} y={A[1] + 36} textAnchor="middle" fontSize="14" fontWeight="900" fill="#047857">{showPar ? '60°' : '?'}</text>

      <NoteFooter text="Alternate interior angles copy ∠B and ∠C right beside ∠A on a 180° straight line." y={346} />
    </LabCanvas>
  );
}

// S25: Triangle Angle Sum Proof
export function Sim25AngleSumProof({ values }) {
  const B = values?.B ?? 55;
  const C = 65;
  const A = 180 - B - C;
  const bx = 180;
  const cx = 460;
  const by = 258;
  const ax = 300 + (55 - B) * 1.4;
  const ay = 122;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill x={320} y={42} w={460} text={`∠A (${A}°) + ∠B (${B}°) + ∠C (${C}°) = 180°`} color="#6d28d9" />

      <line x1="115" y1={ay} x2="525" y2={ay} stroke="#e11d48" strokeWidth="3" strokeDasharray="6 4" />
      <polygon points={`${ax},${ay} ${bx},${by} ${cx},${by}`} fill="#ede9fe" stroke="#6d28d9" strokeWidth="3.5" />
      <text x={ax - 54} y={ay + 22} fontSize="12" fontWeight="900" fill="#0369a1">{B}°</text>
      <text x={ax} y={ay + 36} textAnchor="middle" fontSize="13" fontWeight="900" fill="#6d28d9">{A}°</text>
      <text x={ax + 54} y={ay + 22} fontSize="12" fontWeight="900" fill="#047857">{C}°</text>
      <text x={bx + 26} y={by - 10} fontSize="12" fontWeight="900" fill="#0369a1">{B}°</text>
      <text x={cx - 26} y={by - 10} textAnchor="end" fontSize="12" fontWeight="900" fill="#047857">{C}°</text>

      <NoteFooter text="As ∠B changes, the three angles along the parallel top line ALWAYS sum to 180°." y={346} />
    </LabCanvas>
  );
}

// S26: Paper Folding Angle Sum (180°)
export function Sim26FoldAngleSum({ preset }) {
  const step = preset === 's1' ? 1 : preset === 's2' ? 2 : 3;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={460} text={step === 1 ? 'Step 1: Triangle Cutout (A, B, C)' : step === 2 ? 'Step 2: Fold Top Vertex A to Base' : 'Step 3: Fold B & C — Straight Line = 180°!'} color="#b45309" />

      <g transform="translate(170, 108)">
        {step === 1 && <polygon points="150,0 0,152 300,152" fill="#fde68a" stroke="#b45309" strokeWidth="3.5" />}
        {step === 2 && (
          <>
            <polygon points="75,76 225,76 300,152 0,152" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
            <polygon points="75,76 225,76 150,152" fill="#fb923c" stroke="#9a3412" strokeWidth="2.5" />
          </>
        )}
        {step === 3 && (
          <>
            <rect x="75" y="76" width="150" height="76" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
            <polygon points="75,76 150,152 75,152" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2" />
            <polygon points="75,76 225,76 150,152" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
            <polygon points="225,76 150,152 225,152" fill="#34d399" stroke="#047857" strokeWidth="2" />
            <text x="150" y="182" textAnchor="middle" fontSize="14" fontWeight="900" fill="#78350f">∠B + ∠A + ∠C = 180°</text>
          </>
        )}
      </g>

      <NoteFooter text="Paper folding preserves all three corner angles and aligns them along one straight edge." y={346} />
    </LabCanvas>
  );
}

// S27: Equal Angle Explorer
export function Sim27EqualAngles({ preset }) {
  const cfg = {
    two70: { txt: '70° + 70° + 40° = 180°  ✓ (Isosceles)', ok: true },
    all60: { txt: '60° + 60° + 60° = 180°  ✓ (Equilateral)', ok: true },
    bad70: { txt: '70° + 70° + 70° = 210°  ✗ (Impossible!)', ok: false },
  }[preset] || { txt: '70° + 70° + 40° = 180°  ✓ (Isosceles)', ok: true };

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={cfg.ok ? '#ecfdf5' : '#fef2f2'} stroke={cfg.ok ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={460} text={cfg.txt} color={cfg.ok ? '#047857' : '#b91c1c'} />
      <g transform="translate(105, 114)">
        <rect x="0" y="0" width="430" height="148" rx="16" fill="#ffffff" stroke={cfg.ok ? '#059669' : '#e11d48'} strokeWidth="2.5" />
        <text x="215" y="66" textAnchor="middle" fontSize="24" fontWeight="900" fill={cfg.ok ? '#047857' : '#b91c1c'}>{cfg.txt}</text>
        <text x="215" y="114" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#475569">Only three 60° angles work for an equiangular triangle!</text>
      </g>
      <NoteFooter text="Three equal angles must each be 180° ÷ 3 = 60° — never 70°." y={346} />
    </LabCanvas>
  );
}

// S28: Equal Base Angles ((180 - apex)/2)
export function Sim28EqualBase({ values }) {
  const apex = values?.apex ?? 50;
  const base = (180 - apex) / 2;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={`Apex = ${apex}°  ⇒  Base Angles = (180° − ${apex}°) ÷ 2 = ${base}° each`} color="#0369a1" />

      <polygon points="320,104 205,260 435,260" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3.5" />
      <text x="320" y="150" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1e3a8a">{apex}°</text>
      <text x="236" y="248" fontSize="14" fontWeight="900" fill="#047857">{base}°</text>
      <text x="404" y="248" textAnchor="end" fontSize="14" fontWeight="900" fill="#047857">{base}°</text>

      <NoteFooter text="Equal base angles share whatever remains from 180° after subtracting the apex angle." y={346} />
    </LabCanvas>
  );
}

// S29: Exterior Angle Explorer
export function Sim29ExteriorAngle({ preset }) {
  const map = { ex1: [50, 60], ex2: [40, 80], ex3: [45, 45] };
  const [A, B] = map[preset] || map.ex1;
  const C = 180 - A - B;
  const ext = A + B;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#fff7ed" stroke="#fed7aa" />
      <StatusPill x={320} y={42} w={460} text={`Exterior ∠ACD = ∠A (${A}°) + ∠B (${B}°) = ${ext}°`} color="#c2410c" />

      <line x1="160" y1="256" x2="530" y2="256" stroke="#0f172a" strokeWidth="4" />
      <polygon points="275,118 160,256 385,256" fill="#ffedd5" stroke="#c2410c" strokeWidth="3.5" />
      <text x="275" y="160" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0369a1">{A}°</text>
      <text x="195" y="246" fontSize="13" fontWeight="900" fill="#047857">{B}°</text>
      <text x="355" y="246" textAnchor="end" fontSize="13" fontWeight="800" fill="#475569">{C}°</text>
      <text x="415" y="244" fontSize="16" fontWeight="900" fill="#be123c">Ext = {ext}°</text>

      <NoteFooter text="Because ∠C + ext = 180° and ∠A + ∠B + ∠C = 180°, the exterior angle always equals ∠A + ∠B!" y={346} />
    </LabCanvas>
  );
}

// S30: Height & Perpendicular Foot
export function Sim30HeightFoot({ values }) {
  const ax = values?.ax ?? 310;
  const A = { x: ax, y: 118 };
  const B = { x: 215, y: 248 };
  const C = { x: 405, y: 248 };
  const { foot, outside } = altitudeFoot(A, B, C);

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={outside ? '#fffbeb' : '#f0fdfa'} stroke={outside ? '#fde68a' : '#99f6e4'} />
      <StatusPill x={320} y={42} w={460} text={outside ? 'Obtuse Corner: Perpendicular Foot D Lies OUTSIDE BC!' : 'Perpendicular Foot D Lies on Base BC'} color={outside ? '#b45309' : '#0f766e'} />

      <line x1="90" y1="248" x2="550" y2="248" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#ccfbf1" stroke="#0f766e" strokeWidth="3.5" />
      <line x1={A.x} y1={A.y} x2={foot.x} y2={foot.y} stroke="#dc2626" strokeWidth="3.5" strokeDasharray="6 4" />
      <RightAngleSquare x={foot.x} y={foot.y} size={14} dx={1} dy={-1} stroke="#dc2626" fill="#fecdd3" />
      <circle cx={foot.x} cy={foot.y} r="6" fill="#dc2626" />
      <text x={A.x} y={A.y - 10} textAnchor="middle" fontSize="13" fontWeight="900">A</text>
      <text x={B.x} y={B.y + 20} textAnchor="middle" fontSize="13" fontWeight="900">B</text>
      <text x={C.x} y={C.y + 20} textAnchor="middle" fontSize="13" fontWeight="900">C</text>
      <text x={foot.x} y={foot.y + 20} textAnchor="middle" fontSize="13" fontWeight="900" fill="#b91c1c">D</text>

      <NoteFooter text="Slide vertex A left or right to watch foot D move onto the extended base line!" y={346} />
    </LabCanvas>
  );
}
