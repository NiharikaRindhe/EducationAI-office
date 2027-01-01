// Class 7 Maths Part 1 — Chapter 7 Sims 01–10 (Vertices, Compass Constructions & Triangle Inequality)
import { LabCanvas, TriBackdrop, StatusPill, NoteFooter } from './TriPrimitives';
import { circleIntersect, polarPt, triangleAnglesFromSides } from '../triEngine';

// S01: Triangle Vertex Explorer
export function Sim01VertexExplorer({ preset }) {
  const isCol = preset === 'col';
  const isYzx = preset === 'yzx';
  const pts = isCol
    ? { p1: [160, 195, 'A'], p2: [320, 195, 'B'], p3: [480, 195, 'C'] }
    : isYzx
    ? { p1: [320, 108, 'X'], p2: [185, 250, 'Y'], p3: [455, 250, 'Z'] }
    : { p1: [275, 104, 'A'], p2: [180, 258, 'B'], p3: [430, 258, 'C'] };

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={isCol ? '#fef2f2' : '#f0fdfa'} stroke={isCol ? '#fca5a5' : '#99f6e4'} />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={isCol ? 'Collinear Points A, B, C — NO Triangle Formed!' : isYzx ? 'ΔYZX = ΔXYZ = ΔZYX (Same Triangle!)' : 'ΔABC = ΔBCA = ΔCAB (Any Vertex Order!)'}
        color={isCol ? '#b91c1c' : '#0f766e'}
      />

      {!isCol ? (
        <polygon points={`${pts.p1[0]},${pts.p1[1]} ${pts.p2[0]},${pts.p2[1]} ${pts.p3[0]},${pts.p3[1]}`} fill="#ccfbf1" stroke="#0f766e" strokeWidth="4" strokeLinejoin="round" />
      ) : (
        <line x1="140" y1="195" x2="500" y2="195" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
      )}
      {Object.values(pts).map(([x, y, lbl]) => (
        <g key={lbl}>
          <circle cx={x} cy={y} r="7" fill={isCol ? '#b91c1c' : '#0f172a'} stroke="#ffffff" strokeWidth="2" />
          <text x={x} y={y - 14} textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">{lbl}</text>
        </g>
      ))}

      <NoteFooter text="Three non-collinear points define a triangle; vertices may be named in any order." y={346} />
    </LabCanvas>
  );
}

// S02: Equilateral Ruler Trial (4 cm)
export function Sim02EquilateralTrial({ values }) {
  const theta = values?.theta ?? 60;
  const scale = 32;
  const ax = 240;
  const ay = 252;
  const bx = ax + 4 * scale;
  const by = ay;
  const c = polarPt(ax, ay, 4 * scale, -theta);
  const bc = Math.hypot(c.x - bx, c.y - by) / scale;
  const isEq = Math.abs(bc - 4) < 0.05;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={isEq ? '#ecfdf5' : '#f8fafc'} stroke={isEq ? '#6ee7b7' : '#cbd5e1'} />
      <StatusPill x={320} y={42} w={470} text={`AB = 4 cm, AC = 4 cm, BC = ${bc.toFixed(2)} cm  ${isEq ? '⇒ EQUILATERAL!' : '(Not equal yet)'}`} color={isEq ? '#047857' : '#0369a1'} />

      <circle cx={ax} cy={ay} r={4 * scale} fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />
      <polygon points={`${ax},${ay} ${bx},${by} ${c.x},${c.y}`} fill={isEq ? '#d1fae5' : '#dbeafe'} stroke={isEq ? '#059669' : '#2563eb'} strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx={ax} cy={ay} r="6" fill="#0f172a" />
      <circle cx={bx} cy={by} r="6" fill="#0f172a" />
      <circle cx={c.x} cy={c.y} r="7" fill={isEq ? '#059669' : '#e11d48'} />
      <text x={ax - 12} y={ay + 18} textAnchor="end" fontSize="13" fontWeight="900">A</text>
      <text x={bx + 12} y={by + 18} fontSize="13" fontWeight="900">B</text>
      <text x={c.x} y={c.y - 12} textAnchor="middle" fontSize="13" fontWeight="900" fill={isEq ? '#047857' : '#be123c'}>C</text>

      <NoteFooter text="Sliding C around circle(A, 4 cm) hits BC = 4.00 cm only at θ = 60°." y={346} />
    </LabCanvas>
  );
}

// S03: Equilateral Compass Builder (upper & lower mirror intersections)
export function Sim03CompassEquilateral({ preset }) {
  const mode = preset || 'up';
  const scale = 30;
  const ax = 260;
  const ay = 192;
  const bx = ax + 4 * scale;
  const by = ay;
  const hit = circleIntersect(4, 4, 4);
  const cu = { x: ax + hit.x * scale, y: ay - hit.y * scale };
  const cd = { x: ax + hit.x * scale, y: ay + hit.y * scale };
  const showArcs = mode !== 's1';
  const showUp = mode === 'up';
  const showDn = mode === 'dn';

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={mode === 's1' ? 'Step 1: Draw Base AB = 4 cm' : mode === 's2' ? 'Step 2: Draw Two 4 cm Compass Arcs' : showUp ? 'Step 3: Upper Intersection C (4, 4, 4 cm!)' : 'Step 3: Mirror Intersection C′ (Also Valid 4, 4, 4 cm!)'}
        color="#0369a1"
      />

      {showArcs && (
        <>
          <circle cx={ax} cy={ay} r={4 * scale} fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx={bx} cy={by} r={4 * scale} fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="6 4" />
        </>
      )}
      {showUp && <polygon points={`${ax},${ay} ${bx},${by} ${cu.x},${cu.y}`} fill="#bfdbfe" fillOpacity="0.65" stroke="#1d4ed8" strokeWidth="3.5" />}
      {showDn && <polygon points={`${ax},${ay} ${bx},${by} ${cd.x},${cd.y}`} fill="#bbf7d0" fillOpacity="0.65" stroke="#047857" strokeWidth="3.5" />}

      <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#0f172a" strokeWidth="4" />
      <circle cx={ax} cy={ay} r="6" fill="#0f172a" />
      <circle cx={bx} cy={by} r="6" fill="#0f172a" />
      {showArcs && <circle cx={cu.x} cy={cu.y} r="6" fill={showUp ? '#1d4ed8' : '#64748b'} />}
      {showArcs && <circle cx={cd.x} cy={cd.y} r="6" fill={showDn ? '#047857' : '#64748b'} />}
      <text x={ax - 12} y={ay + 5} textAnchor="end" fontSize="13" fontWeight="900">A</text>
      <text x={bx + 12} y={by + 5} fontSize="13" fontWeight="900">B</text>
      {showArcs && <text x={cu.x} y={cu.y - 12} textAnchor="middle" fontSize="12" fontWeight="900">C</text>}
      {showArcs && <text x={cd.x} y={cd.y + 20} textAnchor="middle" fontSize="12" fontWeight="900">C′</text>}

      <NoteFooter text="Both arc intersections C and C′ are valid mirror equilateral triangles!" y={346} />
    </LabCanvas>
  );
}

// S04: Three Side Compass Construction (4, 5, 6)
export function Sim04SSS456({ preset }) {
  const step = preset === 's1' ? 1 : preset === 's2' ? 2 : 3;
  const scale = 26;
  const ax = 265;
  const ay = 248;
  const bx = ax + 4 * scale;
  const by = ay;
  const hit = circleIntersect(4, 5, 6);
  const c = { x: ax + hit.x * scale, y: ay - hit.y * scale };

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={step === 1 ? 'Step 1: Base AB = 4 cm' : step === 2 ? 'Step 2: Arc(A, 5 cm) & Arc(B, 6 cm)' : 'Step 3: Exact ΔABC (AB=4, AC=5, BC=6 cm)'} color="#0f766e" />

      {step >= 2 && (
        <>
          <circle cx={ax} cy={ay} r={5 * scale} fill="none" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="6 4" />
          <circle cx={bx} cy={by} r={6 * scale} fill="none" stroke="#d97706" strokeWidth="1.8" strokeDasharray="6 4" />
        </>
      )}
      {step >= 3 && (
        <>
          <polygon points={`${ax},${ay} ${bx},${by} ${c.x},${c.y}`} fill="#ccfbf1" fillOpacity="0.7" stroke="#0f766e" strokeWidth="3.5" />
          <text x={(ax + c.x) / 2 - 22} y={(ay + c.y) / 2} fontSize="12" fontWeight="900" fill="#0369a1">AC=5</text>
          <text x={(bx + c.x) / 2 + 12} y={(by + c.y) / 2} fontSize="12" fontWeight="900" fill="#b45309">BC=6</text>
        </>
      )}
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#0f172a" strokeWidth="4" />
      <circle cx={ax} cy={ay} r="6" fill="#0f172a" />
      <circle cx={bx} cy={by} r="6" fill="#0f172a" />
      {step >= 2 && <circle cx={c.x} cy={c.y} r="6.5" fill="#dc2626" />}
      <text x={ax} y={ay + 20} textAnchor="middle" fontSize="13" fontWeight="900">A</text>
      <text x={bx} y={by + 20} textAnchor="middle" fontSize="13" fontWeight="900">B</text>
      <text x={(ax + bx) / 2} y={ay + 20} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">4 cm</text>
      {step >= 2 && <text x={c.x} y={c.y - 12} textAnchor="middle" fontSize="13" fontWeight="900" fill="#b91c1c">C</text>}

      <NoteFooter text="Intersection computed directly via circle-circle geometry (exact x, y)." y={346} />
    </LabCanvas>
  );
}

// S05: Triangle Construction Gallery (5 textbook SSS triples)
export function Sim05SSSGallery({ preset }) {
  const triples = {
    p1: [4, 4, 6], p2: [3, 4, 5], p3: [1, 5, 5], p4: [4, 6, 8], p5: [3.5, 3.5, 3.5],
  };
  const [r, s, d] = triples[preset] || triples.p1;
  const scale = Math.min(42, 260 / d);
  const ax = 320 - (d * scale) / 2;
  const ay = 264;
  const bx = ax + d * scale;
  const hit = circleIntersect(d, r, s);
  const c = { x: ax + hit.x * scale, y: ay - hit.y * scale };
  const ang = triangleAnglesFromSides(s, r, d);

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill x={320} y={42} w={470} text={`Sides (${r}, ${s}, ${d} cm)  •  Angles ≈ ${ang.A.toFixed(0)}°, ${ang.B.toFixed(0)}°, ${ang.C.toFixed(0)}°`} color="#4338ca" />

      <polygon points={`${ax},${ay} ${bx},${ay} ${c.x},${c.y}`} fill="#c7d2fe" stroke="#4338ca" strokeWidth="4" strokeLinejoin="round" />
      <text x={(ax + bx) / 2} y={ay + 22} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e1b4b">{d} cm</text>
      <text x={(ax + c.x) / 2 - 18} y={(ay + c.y) / 2 - 4} textAnchor="end" fontSize="13" fontWeight="900" fill="#0369a1">{r} cm</text>
      <text x={(bx + c.x) / 2 + 18} y={(ay + c.y) / 2 - 4} fontSize="13" fontWeight="900" fill="#047857">{s} cm</text>

      <NoteFooter text="All five NCERT p. 150 triples satisfy strict triangle inequality and draw accurately to scale." y={346} />
    </LabCanvas>
  );
}

// S06: Isosceles Circle Explorer
export function Sim06IsoscelesCircle({ values }) {
  const ang = values?.ang ?? 70;
  const cx = 320;
  const cy = 192;
  const r = 96;
  const A = polarPt(cx, cy, r, -20);
  const B = polarPt(cx, cy, r, -20 - ang);

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={`OA = OB = Radius  ⇒  Always Isosceles!  (∠AOB = ${ang}°)`} color="#0f766e" />

      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
      <polygon points={`${cx},${cy} ${A.x},${A.y} ${B.x},${B.y}`} fill="#ccfbf1" stroke="#0f766e" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r="6" fill="#0f172a" />
      <circle cx={A.x} cy={A.y} r="6" fill="#0284c7" />
      <circle cx={B.x} cy={B.y} r="6" fill="#0284c7" />
      <text x={cx} y={cy + 20} textAnchor="middle" fontSize="12" fontWeight="900">O</text>
      <text x={A.x + 12} y={A.y + 4} fontSize="13" fontWeight="900">A</text>
      <text x={B.x - 14} y={B.y - 6} fontSize="13" fontWeight="900">B</text>

      <NoteFooter text="Any two non-collinear radii of a circle automatically form an isosceles triangle!" y={346} />
    </LabCanvas>
  );
}

// S07: Equal Circle Triangle Finder
export function Sim07EqualCircles({ preset }) {
  const isEq = preset !== 'iso';
  const r = 82;
  const ax = 279;
  const ay = 192;
  const bx = ax + r;
  const c = isEq ? { x: (ax + bx) / 2, y: ay - (r * Math.sqrt(3)) / 2 } : polarPt(ax, ay, r, -110);

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={460} text={isEq ? 'AB = AC = BC = Radius r  ⇒  EQUILATERAL!' : 'AC = AB = r, BC ≠ r  ⇒  ISOSCELES!'} color="#1d4ed8" />

      <circle cx={ax} cy={ay} r={r} fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx={bx} cy={ay} r={r} fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="5 4" />
      <polygon points={`${ax},${ay} ${bx},${ay} ${c.x},${c.y}`} fill="#bfdbfe" fillOpacity="0.6" stroke="#1d4ed8" strokeWidth="3.5" />
      <circle cx={ax} cy={ay} r="6" fill="#0f172a" />
      <circle cx={bx} cy={ay} r="6" fill="#0f172a" />
      <circle cx={c.x} cy={c.y} r="6" fill="#dc2626" />
      <text x={ax - 12} y={ay + 5} textAnchor="end" fontSize="13" fontWeight="900">A</text>
      <text x={bx + 12} y={ay + 5} fontSize="13" fontWeight="900">B</text>
      <text x={c.x} y={c.y - 12} textAnchor="middle" fontSize="13" fontWeight="900" fill="#b91c1c">C</text>

      <NoteFooter text="Two equal circles passing through each other's centres guarantee an equilateral ΔABC at their crossing!" y={346} />
    </LabCanvas>
  );
}

// S08: Impossible Triangle Workshop (NO fake closed triangle!)
export function Sim08ImpossibleTri({ preset }) {
  const is236 = preset === 'p236';
  const r = is236 ? 2 : 3;
  const s = is236 ? 3 : 4;
  const d = is236 ? 6 : 8;
  const scale = is236 ? 56 : 44;
  const ax = 320 - (d * scale) / 2;
  const bx = ax + d * scale;
  const ay = 198;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#fef2f2" stroke="#fca5a5" />
      <StatusPill x={320} y={42} w={470} text={`(${r}, ${s}, ${d} cm):  ${r} + ${s} = ${r + s} < ${d}  ⇒  GAP = ${d - r - s} cm!`} color="#b91c1c" />

      <circle cx={ax} cy={ay} r={r * scale} fill="#fee2e2" fillOpacity="0.45" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 4" />
      <circle cx={bx} cy={ay} r={s * scale} fill="#fee2e2" fillOpacity="0.45" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 4" />
      <line x1={ax} y1={ay} x2={bx} y2={ay} stroke="#0f172a" strokeWidth="4" />
      {/* Highlight gap */}
      <line x1={ax + r * scale} y1={ay} x2={bx - s * scale} y2={ay} stroke="#b91c1c" strokeWidth="7" />
      <text x={(ax + r * scale + bx - s * scale) / 2} y={ay - 16} textAnchor="middle" fontSize="13" fontWeight="900" fill="#991b1b">Gap = {d - r - s} cm</text>

      <NoteFooter text="Circles never meet — NO fake closed triangle is drawn!" y={346} />
    </LabCanvas>
  );
}

// S09: Tent, Tree & Pole Paths
export function Sim09TentTreePole({ values }) {
  const h = values?.h ?? 65;
  const t1 = { x: 145, y: 244 };
  const t2 = { x: 495, y: 244 };
  const p = { x: 320, y: 244 - h };
  const direct = (t2.x - t1.x) / 35;
  const detour = (Math.hypot(p.x - t1.x, p.y - t1.y) + Math.hypot(t2.x - p.x, t2.y - p.y)) / 35;

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={470} text={`Direct = ${direct.toFixed(1)} m  ${h === 0 ? '=' : '<'}  Via Pole = ${detour.toFixed(2)} m`} color={h === 0 ? '#0369a1' : '#047857'} />

      <line x1={t1.x} y1={t1.y} x2={t2.x} y2={t2.y} stroke="#059669" strokeWidth="5" />
      <polyline points={`${t1.x},${t1.y} ${p.x},${p.y} ${t2.x},${t2.y}`} fill="none" stroke="#ea580c" strokeWidth="4" strokeDasharray="7 5" />
      <circle cx={t1.x} cy={t1.y} r="9" fill="#0f766e" />
      <circle cx={t2.x} cy={t2.y} r="9" fill="#0f766e" />
      <circle cx={p.x} cy={p.y} r="9" fill="#ea580c" />
      <text x={t1.x} y={t1.y + 26} textAnchor="middle" fontSize="13" fontWeight="900">Tent</text>
      <text x={t2.x} y={t2.y + 26} textAnchor="middle" fontSize="13" fontWeight="900">Tree</text>
      <text x={p.x} y={p.y - 16} textAnchor="middle" fontSize="13" fontWeight="900" fill="#c2410c">Pole</text>

      <NoteFooter text="A straight line is always shorter than a two-leg detour (equality only when pole lies on the line)." y={346} />
    </LabCanvas>
  );
}

// S10: Three Route Comparison (10, 15, 30 — schematic!)
export function Sim10RouteCompare({ preset }) {
  const cfg = {
    r1: { txt: '10 + 15 = 25 < 30  ⇒  FAILS!', ok: false },
    r2: { txt: '10 + 30 = 40 > 15  ⇒  OK', ok: true },
    r3: { txt: '15 + 30 = 45 > 10  ⇒  OK', ok: true },
  }[preset] || { txt: '10 + 15 = 25 < 30  ⇒  FAILS!', ok: false };

  return (
    <LabCanvas showBench={false}>
      <TriBackdrop fill={cfg.ok ? '#ecfdf5' : '#fef2f2'} stroke={cfg.ok ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={460} text={`Lengths 10, 15, 30 (Schematic):  ${cfg.txt}`} color={cfg.ok ? '#047857' : '#b91c1c'} />

      <g transform="translate(105, 108)">
        <rect x="0" y="0" width="430" height="162" rx="16" fill="#ffffff" stroke={cfg.ok ? '#059669' : '#e11d48'} strokeWidth="2.5" />
        <text x="215" y="42" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">Schematic Check Only (NOT a valid scaled Δ!)</text>
        <text x="215" y="92" textAnchor="middle" fontSize="24" fontWeight="900" fill={cfg.ok ? '#047857' : '#b91c1c'}>{cfg.txt}</text>
        <text x="215" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">ALL three checks must pass — 10, 15, 30 fails because 25 &lt; 30!</text>
      </g>

      <NoteFooter text="Never draw a misleading closed triangle for impossible lengths like 10, 15, 30." y={346} />
    </LabCanvas>
  );
}
