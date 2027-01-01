// Class 7 Maths Part 1 — Chapter 7 Sims 11–20 (Inequality Rules, SAS & ASA)
import { LabCanvas, TriBackdrop, StatusPill, NoteFooter } from './TriPrimitives';
import { circleIntersect, isValidTriangleSides, isDegenerateTriangleSides, sasTriangle, thirdSideRange, asaCheck } from '../triEngine';

// S11: Triangle Inequality Checker
export function Sim11InequalityCheck({ values }) {
  const a = 3;
  const b = 4;
  const c = values?.c ?? 5;
  const valid = isValidTriangleSides(a, b, c);
  const flat = isDegenerateTriangleSides(a, b, c);

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={valid ? '#ecfdf5' : flat ? '#fffbeb' : '#fef2f2'} stroke={valid ? '#6ee7b7' : flat ? '#fde68a' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={460} text={`(3, 4, ${c}):  ${valid ? 'VALID TRIANGLE ✓' : flat ? 'FLAT / DEGENERATE (=)' : 'IMPOSSIBLE ✗'}`} color={valid ? '#047857' : flat ? '#b45309' : '#b91c1c'} />

      <g transform="translate(105, 98)">
        {[
          { lbl: `3 + 4 > ${c}`, ok: 3 + 4 > c, val: `7 vs ${c}` },
          { lbl: `3 + ${c} > 4`, ok: 3 + c > 4, val: `${3 + c} vs 4` },
          { lbl: `4 + ${c} > 3`, ok: 4 + c > 3, val: `${4 + c} vs 3` },
        ].map((row, i) => (
          <g key={row.lbl} transform={`translate(0, ${i * 60})`}>
            <rect x="0" y="0" width="430" height="48" rx="12" fill="#ffffff" stroke={row.ok ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
            <text x="24" y="30" fontSize="16" fontWeight="900" fill="#0f172a">{row.lbl}</text>
            <text x="280" y="30" fontSize="14" fontWeight="800" fill="#475569">({row.val})</text>
            <text x="406" y="30" textAnchor="end" fontSize="18" fontWeight="900" fill={row.ok ? '#059669' : '#dc2626'}>{row.ok ? '✓' : '✗'}</text>
          </g>
        ))}
      </g>

      <NoteFooter text="All three strict inequalities must hold simultaneously (7 = 7 is flat, not a triangle!)." y={346} />
    </LabCanvas>
  );
}

// S12: Longest Side Shortcut
export function Sim12LongestShortcut({ preset }) {
  const triples = { ok: [4, 6, 9], flat: [3, 6, 9], bad: [2, 5, 8] };
  const [a, b, c] = triples[preset] || triples.ok;
  const sum = a + b;
  const status = sum > c ? 'VALID ✓' : sum === c ? 'FLAT (=)' : 'IMPOSSIBLE ✗';
  const col = sum > c ? '#047857' : sum === c ? '#b45309' : '#b91c1c';

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={`Sorted: (${a}, ${b}, ${c})  ⇒  ${a} + ${b} = ${sum} vs ${c}  →  ${status}`} color={col} />

      <g transform="translate(105, 114)">
        <rect x="0" y="0" width={sum * 38} height="48" rx="10" fill="#0ea5e9" />
        <text x={(sum * 38) / 2} y="30" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffffff">{a} + {b} = {sum}</text>
        <rect x="0" y="68" width={c * 38} height="48" rx="10" fill={col} />
        <text x={(c * 38) / 2} y="98" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffffff">Longest = {c}</text>
      </g>

      <NoteFooter text="If the two smaller sides beat the longest side, the other two inequalities hold automatically!" y={346} />
    </LabCanvas>
  );
}

// S13: Circle Intersection Cases
export function Sim13CircleCases({ values }) {
  const d = 8;
  const r1 = 4;
  const r2 = values?.r2 ?? 6;
  const hit = circleIntersect(d, r1, r2);
  const scale = 34;
  const ax = 320 - (d * scale) / 2;
  const bx = ax + d * scale;
  const ay = 198;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={hit.status === 'two' ? '#ecfdf5' : hit.status === 'tangent' ? '#fffbeb' : '#fef2f2'} stroke={hit.status === 'two' ? '#6ee7b7' : hit.status === 'tangent' ? '#fde68a' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={470} text={`d = 8, r₁ = 4, r₂ = ${r2}  ⇒  ${hit.status === 'two' ? '2 INTERSECTIONS (Valid Δ!)' : hit.status === 'tangent' ? 'TANGENT (Flat, 1 Point)' : 'SEPARATE (0 Points)'}`} color={hit.status === 'two' ? '#047857' : hit.status === 'tangent' ? '#b45309' : '#b91c1c'} />

      <circle cx={ax} cy={ay} r={r1 * scale} fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 4" />
      <circle cx={bx} cy={ay} r={r2 * scale} fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="5 4" />
      <line x1={ax} y1={ay} x2={bx} y2={ay} stroke="#0f172a" strokeWidth="4" />
      {hit.status === 'two' && (
        <>
          <circle cx={ax + hit.x * scale} cy={ay - hit.y * scale} r="7" fill="#059669" />
          <circle cx={ax + hit.x * scale} cy={ay + hit.y * scale} r="7" fill="#059669" />
        </>
      )}
      {hit.status === 'tangent' && <circle cx={ax + r1 * scale} cy={ay} r="7" fill="#d97706" />}

      <NoteFooter text="Tangency (r₁ + r₂ = d) is degenerate — a real triangle requires two distinct crossings!" y={346} />
    </LabCanvas>
  );
}

// S14: Third Side Range Slider
export function Sim14ThirdSideRange({ preset }) {
  const pairs = { p1: [1, 100], p2: [5, 5], p3: [3, 7] };
  const [a, b] = pairs[preset] || pairs.p1;
  const rng = thirdSideRange(a, b);

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={`Fixed Sides (${a}, ${b})  ⇒  ${rng.min} < c < ${rng.max}`} color="#0369a1" />

      <g transform="translate(88, 134)">
        <line x1="0" y1="40" x2="464" y2="40" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
        <line x1="90" y1="40" x2="374" y2="40" stroke="#059669" strokeWidth="10" />
        <circle cx="90" cy="40" r="10" fill="#ffffff" stroke="#dc2626" strokeWidth="3.5" />
        <circle cx="374" cy="40" r="10" fill="#ffffff" stroke="#dc2626" strokeWidth="3.5" />
        <text x="90" y="76" textAnchor="middle" fontSize="14" fontWeight="900" fill="#b91c1c">{rng.min} (excl.)</text>
        <text x="374" y="76" textAnchor="middle" fontSize="14" fontWeight="900" fill="#b91c1c">{rng.max} (excl.)</text>
        <text x="232" y="18" textAnchor="middle" fontSize="15" fontWeight="900" fill="#047857">Valid open interval ({rng.min}, {rng.max})</text>
      </g>

      <NoteFooter text="Open endpoints |a − b| and a + b are excluded — for (1, 100), c = 100 is valid!" y={346} />
    </LabCanvas>
  );
}

// S15: Equilateral Any Size
export function Sim15EquilateralAny({ values }) {
  const s = values?.s ?? 15;
  const px = 60 + s * 2.2;
  const cx = 320;
  const cy = 264;
  const h = (px * Math.sqrt(3)) / 2;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={460} text={`Side s = ${s} cm:  ${s} + ${s} = ${2 * s} > ${s}  ⇒  ALWAYS VALID!`} color="#047857" />

      <polygon points={`${cx - px / 2},${cy} ${cx + px / 2},${cy} ${cx},${cy - h}`} fill="#a7f3d0" stroke="#047857" strokeWidth="4" strokeLinejoin="round" />
      <text x={cx} y={cy + 22} textAnchor="middle" fontSize="13" fontWeight="900" fill="#065f46">{s} cm (each side)</text>

      <NoteFooter text="Because 2s > s for every positive number s, equilateral triangles exist at ANY size!" y={346} />
    </LabCanvas>
  );
}

// S16: Included Angle Finder
export function Sim16IncludedAngle({ preset }) {
  const v = preset || 'A';
  const pts = { A: [230, 248], B: [430, 248], C: [305, 114] };
  const activeSides = v === 'A' ? [['A', 'B'], ['A', 'C']] : v === 'B' ? [['B', 'A'], ['B', 'C']] : [['C', 'A'], ['C', 'B']];

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill x={320} y={42} w={450} text={`Shared Vertex:  ${v}  ⇒  Included Angle = ∠${v}`} color="#6d28d9" />

      <polygon points={`${pts.A[0]},${pts.A[1]} ${pts.B[0]},${pts.B[1]} ${pts.C[0]},${pts.C[1]}`} fill="#f3e8ff" stroke="#cbd5e1" strokeWidth="3" />
      {activeSides.map(([p, q]) => (
        <line key={`${p}${q}`} x1={pts[p][0]} y1={pts[p][1]} x2={pts[q][0]} y2={pts[q][1]} stroke="#6d28d9" strokeWidth="5" strokeLinecap="round" />
      ))}
      <circle cx={pts[v][0]} cy={pts[v][1]} r="13" fill="#f59e0b" />
      <text x={pts[v][0]} y={pts[v][1] + 5} textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">{v}</text>

      <NoteFooter text="The included angle always sits at the endpoint shared by the two given sides." y={346} />
    </LabCanvas>
  );
}

// S17: Two Sides & Included Angle Builder (SAS: AB=5, ∠A=45°, AC=4)
export function Sim17SASBuilder({ preset }) {
  const step = preset === 's1' ? 1 : preset === 's2' ? 2 : preset === 's3' ? 3 : 4;
  const sas = sasTriangle(4, 5, 45);
  const scale = 36;
  const ax = 225;
  const ay = 252;
  const bx = ax + 5 * scale;
  const cx = ax + sas.Cx * scale;
  const cy = ay - sas.Cy * scale;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={470} text={`SAS (AB=5, ∠A=45°, AC=4)  ⇒  BC ≈ ${sas.a.toFixed(2)} cm`} color="#0f766e" />

      <line x1={ax} y1={ay} x2={bx} y2={ay} stroke="#0f172a" strokeWidth="4" />
      {step >= 2 && <line x1={ax} y1={ay} x2={cx + 30} y2={cy - 30} stroke="#0284c7" strokeWidth="2.5" strokeDasharray="6 4" />}
      {step >= 3 && <line x1={ax} y1={ay} x2={cx} y2={cy} stroke="#0284c7" strokeWidth="4" />}
      {step >= 4 && <line x1={bx} y1={ay} x2={cx} y2={cy} stroke="#059669" strokeWidth="4" />}
      <circle cx={ax} cy={ay} r="6" fill="#0f172a" />
      <circle cx={bx} cy={ay} r="6" fill="#0f172a" />
      {step >= 3 && <circle cx={cx} cy={cy} r="6" fill="#0284c7" />}
      <text x={ax - 12} y={ay + 18} fontSize="13" fontWeight="900">A (45°)</text>
      <text x={bx + 8} y={ay + 18} fontSize="13" fontWeight="900">B</text>
      {step >= 3 && <text x={cx - 6} y={cy - 12} textAnchor="middle" fontSize="13" fontWeight="900">C</text>}

      <NoteFooter text="Base + included angle + adjacent side uniquely determines the triangle." y={346} />
    </LabCanvas>
  );
}

// S18: SAS Construction Gallery
export function Sim18SASGallery({ preset }) {
  const map = { g1: [3, 75, 7], g2: [6, 25, 3], g3: [3, 120, 8] };
  const [b, ang, c] = map[preset] || map.g1;
  const sas = sasTriangle(b, c, ang);
  const scale = 28;
  const ax = 260;
  const ay = 256;
  const bx = ax + c * scale;
  const cx = ax + sas.Cx * scale;
  const cy = ay - sas.Cy * scale;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={470} text={`SAS (${b} cm, ${ang}°, ${c} cm)  ⇒  Third side ≈ ${sas.a.toFixed(2)} cm`} color="#1d4ed8" />

      <polygon points={`${ax},${ay} ${bx},${ay} ${cx},${cy}`} fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="3.5" strokeLinejoin="round" />
      <text x={(ax + bx) / 2} y={ay + 20} textAnchor="middle" fontSize="12" fontWeight="900">{c} cm</text>
      <text x={ax} y={ay + 20} textAnchor="end" fontSize="12" fontWeight="900" fill="#b45309">{ang}°</text>

      <NoteFooter text="Every SAS preset uses positive sides and strictly interior included angles (0° < ∠ < 180°)." y={346} />
    </LabCanvas>
  );
}

// S19: Included Angle Boundary Lab (0°, 60°, 180°, 210°)
export function Sim19SASBoundary({ preset }) {
  const a = preset === 'a0' ? 0 : preset === 'a180' ? 180 : preset === 'a210' ? 210 : 60;
  const valid = a > 0 && a < 180;
  const ax = 320;
  const ay = 210;
  const rad = (a * Math.PI) / 180;
  const cx = ax + 110 * Math.cos(rad);
  const cy = ay - 110 * Math.sin(rad);

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={valid ? '#ecfdf5' : '#fef2f2'} stroke={valid ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={470} text={`Included Angle = ${a}°  ⇒  ${valid ? 'VALID INTERIOR ANGLE ✓' : a === 210 ? 'REFLEX ANGLE (INVALID ✗)' : 'DEGENERATE / FLAT (INVALID ✗)'}`} color={valid ? '#047857' : '#b91c1c'} />

      <line x1={ax} y1={ay} x2={ax + 130} y2={ay} stroke="#0f172a" strokeWidth="4" />
      <line x1={ax} y1={ay} x2={cx} y2={cy} stroke={valid ? '#059669' : '#dc2626'} strokeWidth="4" />
      <circle cx={ax} cy={ay} r="6" fill="#0f172a" />
      <text x={ax} y={ay + 24} textAnchor="middle" fontSize="13" fontWeight="900">A ({a}°)</text>

      <NoteFooter text="Only angles strictly between 0° and 180° can be interior angles of a triangle." y={346} />
    </LabCanvas>
  );
}

// S20: Two Angles & Included Side Builder (ASA)
export function Sim20ASABuilder({ values }) {
  const A = values?.A ?? 50;
  const B = values?.B ?? 60;
  const chk = asaCheck(A, B);
  const ax = 195;
  const bx = 445;
  const ay = 256;
  const rA = (A * Math.PI) / 180;
  const rB = (B * Math.PI) / 180;

  let C = null;
  if (chk.valid) {
    const t = ((bx - ax) * Math.sin(rB)) / Math.sin(rA + rB);
    C = { x: ax + t * Math.cos(rA), y: ay - t * Math.sin(rA) };
  }

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={chk.valid ? '#ecfdf5' : '#fef2f2'} stroke={chk.valid ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={470} text={chk.valid ? `∠A=${A}°, ∠B=${B}°  ⇒  ∠C = 180° − ${A + B}° = ${chk.C}°` : chk.reason} color={chk.valid ? '#047857' : '#b91c1c'} />

      <line x1={ax} y1={ay} x2={bx} y2={ay} stroke="#0f172a" strokeWidth="4" />
      {chk.valid && C && C.y > 70 ? (
        <polygon points={`${ax},${ay} ${bx},${ay} ${C.x},${C.y}`} fill="#a7f3d0" stroke="#047857" strokeWidth="3.5" />
      ) : (
        <>
          <line x1={ax} y1={ay} x2={ax + 190 * Math.cos(rA)} y2={ay - 190 * Math.sin(rA)} stroke="#dc2626" strokeWidth="3.5" strokeDasharray="6 4" />
          <line x1={bx} y1={ay} x2={bx - 190 * Math.cos(rB)} y2={ay - 190 * Math.sin(rB)} stroke="#dc2626" strokeWidth="3.5" strokeDasharray="6 4" />
        </>
      )}

      <NoteFooter text="Two inward rays meet at a unique vertex C whenever ∠A + ∠B < 180°." y={346} />
    </LabCanvas>
  );
}
