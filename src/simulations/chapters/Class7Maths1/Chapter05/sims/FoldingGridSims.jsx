// Class 7 Maths Part 1 — Chapter 5 Sims 10–18 (Everyday Parallels, Folding, Notation & Dot Grids)
import { LabCanvas, GeomBackdrop, StatusPill, NoteFooter, RightAngleSquare, ParallelMark } from './GeomPrimitives';
import { foldTotalLines, foldInteriorCreases } from '../geomEngine';

// S10: Parallel Lines Around Us
export function Sim10ParallelAround({ preset }) {
  const mode = preset || 'note';

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={mode === 'rail' ? 'Railway Track (Perspective makes parallel rails seem to meet!)' : mode === 'win' ? 'Window Frame: Opposite Edges Are Coplanar & Parallel' : 'Notebook Ruled Lines: Equidistant Parallel Family'}
        color={mode === 'rail' ? '#b45309' : '#0f766e'}
      />

      {mode === 'note' && (
        <g transform="translate(145, 92)">
          <rect x="0" y="0" width="350" height="200" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="48" y1="0" x2="48" y2="200" stroke="#ef4444" strokeWidth="2" />
          {[36, 68, 100, 132, 164].map((y) => (
            <g key={y}>
              <line x1="0" y1={y} x2="350" y2={y} stroke="#0284c7" strokeWidth="2.5" />
              <ParallelMark x="295" y={y} color="#0369a1" size={5} />
            </g>
          ))}
        </g>
      )}

      {mode === 'win' && (
        <g transform="translate(190, 96)">
          <rect x="0" y="0" width="260" height="192" rx="6" fill="#e0f2fe" stroke="#0f766e" strokeWidth="8" />
          <line x1="130" y1="0" x2="130" y2="192" stroke="#0f766e" strokeWidth="7" />
          <line x1="0" y1="96" x2="260" y2="96" stroke="#0f766e" strokeWidth="7" />
          <ParallelMark x="65" y="0" color="#be123c" />
          <ParallelMark x="65" y="192" color="#be123c" />
          <ParallelMark x="0" y="48" angleDeg={90} count={2} color="#1d4ed8" />
          <ParallelMark x="260" y="48" angleDeg={90} count={2} color="#1d4ed8" />
        </g>
      )}

      {mode === 'rail' && (
        <g transform="translate(80, 92)">
          <rect x="0" y="0" width="480" height="200" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
          <line x1="120" y1="196" x2="230" y2="16" stroke="#475569" strokeWidth="6" />
          <line x1="360" y1="196" x2="250" y2="16" stroke="#475569" strokeWidth="6" />
          {[36, 62, 92, 128, 168].map((y) => {
            const t = (y - 16) / 180;
            const lx = 230 - t * 110;
            const rx = 250 + t * 110;
            return <line key={y} x1={lx - 12} y1={y} x2={rx + 12} y2={y} stroke="#92400e" strokeWidth={3 + t * 5} strokeLinecap="round" />;
          })}
          <text x="240" y="185" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#78350f">Real tracks stay parallel in 3D plane — vanishing point is perspective!</text>
        </g>
      )}

      <NoteFooter text="Parallel lines lie in the same plane and maintain the exact same direction." y={346} />
    </LabCanvas>
  );
}

// S11: Artwork Parallel Family Finder (Fig. 5.6)
export function Sim11ArtworkFamilies({ preset }) {
  const f = preset || 'all';
  const showH = f === 'all' || f === 'h';
  const showD = f === 'all' || f === 'd';
  const showV = f === 'all' || f === 'v';

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={440} text={`Showing: ${f === 'all' ? 'All 3 Parallel Families' : f === 'h' ? 'Horizontal Family (0°)' : f === 'd' ? 'Diagonal Family (45°)' : 'Vertical Family (90°)'}`} color="#0f766e" />

      <g transform="translate(150, 88)">
        <rect x="0" y="0" width="340" height="204" rx="12" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        {/* Horizontal family */}
        {[34, 68, 102, 136, 170].map((y) => (
          <line key={`h${y}`} x1="16" y1={y} x2="324" y2={y} stroke="#0284c7" strokeWidth={showH ? 3.5 : 1.5} opacity={showH ? 1 : 0.15} />
        ))}
        {/* Vertical family */}
        {[50, 110, 170, 230, 290].map((x) => (
          <line key={`v${x}`} x1={x} y1="16" x2={x} y2="188" stroke="#059669" strokeWidth={showV ? 3.5 : 1.5} opacity={showV ? 1 : 0.15} />
        ))}
        {/* Diagonal family */}
        {[-60, 0, 60, 120, 180].map((ox) => (
          <line key={`d${ox}`} x1={Math.max(16, ox + 16)} y1={ox < 0 ? 16 - ox : 16} x2={Math.min(324, ox + 188)} y2={ox + 188 > 324 ? 16 + (324 - ox - 16) : 188} stroke="#e11d48" strokeWidth={showD ? 3.5 : 1.5} opacity={showD ? 1 : 0.15} />
        ))}
      </g>

      <NoteFooter text="Artists layer multiple parallel families at different angles to create shading." y={346} />
    </LabCanvas>
  );
}

// S12: Horizontal Paper Folding (Activity 2: 2^n + 1 lines!)
export function Sim12HorizFold({ values }) {
  const n = values?.n ?? 2;
  const total = foldTotalLines(n);
  const creases = foldInteriorCreases(n);
  const segments = 2 ** n;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={480} text={`n = ${n} folds  ⇒  ${creases} creases + 2 edges = ${total} parallel lines!`} color="#b45309" />

      <g transform="translate(150, 88)">
        <rect x="0" y="0" width="340" height="176" rx="4" fill="#ffffff" stroke="#0f766e" strokeWidth="4" />
        {Array.from({ length: creases }).map((_, i) => {
          const y = ((i + 1) / segments) * 176;
          return <line key={i} x1="0" y1={y} x2="340" y2={y} stroke="#dc2626" strokeWidth={n === 4 ? 1.8 : 2.5} strokeDasharray="6 4" />;
        })}
        <text x="-12" y="6" textAnchor="end" fontSize="10" fontWeight="800" fill="#0f766e">Edge</text>
        <text x="-12" y="178" textAnchor="end" fontSize="10" fontWeight="800" fill="#0f766e">Edge</text>
        <text x="352" y="92" fontSize="12" fontWeight="900" fill="#b45309">{segments} strips</text>
      </g>

      <g transform="translate(100, 278)">
        <rect x="0" y="0" width="440" height="38" rx="10" fill="#ffffff" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="220" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill="#78350f">
          2ⁿ + 1:  3, 5, 9, 17   (PDF answer sheet prints 2n+1 — inconsistent with 3, 5, 9!)
        </text>
      </g>

      <NoteFooter text="Each half-fold doubles the number of strips: 2ⁿ strips ⇒ 2ⁿ − 1 creases ⇒ 2ⁿ + 1 total lines." y={346} />
    </LabCanvas>
  );
}

// S13: Vertical & Diagonal Folds
export function Sim13VertDiagFolds({ preset }) {
  const mode = preset || 'hv';

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={mode === 'hv' ? 'Vertical Crease ⊥ Horizontal Crease (90°)' : mode === 'diag' ? 'Main Diagonal Splits Square at 45°' : 'Offset Diagonal Crease ∥ Main Diagonal'}
        color="#0f766e"
      />

      <g transform="translate(220, 92)">
        <rect x="0" y="0" width="200" height="200" rx="4" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
        {mode === 'hv' && (
          <>
            <line x1="0" y1="100" x2="200" y2="100" stroke="#0284c7" strokeWidth="3.5" strokeDasharray="7 4" />
            <line x1="100" y1="0" x2="100" y2="200" stroke="#059669" strokeWidth="3.5" strokeDasharray="7 4" />
            <RightAngleSquare x={100} y={100} size={18} dx={1} dy={-1} />
            <text x="128" y="84" fontSize="12" fontWeight="900" fill="#065f46">90°</text>
          </>
        )}
        {mode === 'diag' && (
          <>
            <line x1="0" y1="200" x2="200" y2="0" stroke="#e11d48" strokeWidth="3.5" strokeDasharray="7 4" />
            <text x="58" y="185" fontSize="12" fontWeight="900" fill="#be123c">45°</text>
          </>
        )}
        {mode === 'off' && (
          <>
            <line x1="0" y1="200" x2="200" y2="0" stroke="#e11d48" strokeWidth="3.5" strokeDasharray="7 4" />
            <line x1="0" y1="110" x2="110" y2="0" stroke="#7c3aed" strokeWidth="3.5" strokeDasharray="7 4" />
            <ParallelMark x="100" y="100" angleDeg={-45} color="#be123c" />
            <ParallelMark x="55" y="55" angleDeg={-45} color="#6d28d9" />
            <text x="135" y="138" fontSize="11" fontWeight="900" fill="#4c1d95">Parallel!</text>
          </>
        )}
      </g>

      <NoteFooter text="Equal-direction folds stay parallel; horizontal and vertical folds meet at 90°." y={346} />
    </LabCanvas>
  );
}

// S14: Corner Triangle Folding (Fig. 5.8: a∥p, b∥q, c∥r)
export function Sim14CornerFold({ preset }) {
  const pair = preset || 'ap';

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill x={320} y={42} w={450} text={`Symmetric Corner Folds:  ${pair === 'ap' ? 'a ∥ p' : pair === 'bq' ? 'b ∥ q' : 'c ∥ r'}`} color="#4338ca" />

      <g transform="translate(215, 92)">
        <rect x="0" y="0" width="210" height="210" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
        {/* Quarter reference lines */}
        <line x1="52" y1="0" x2="52" y2="210" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="158" y1="0" x2="158" y2="210" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Pair a, p (diagonal outer creases) */}
        <line x1="0" y1="52" x2="52" y2="0" stroke={pair === 'ap' ? '#e11d48' : '#94a3b8'} strokeWidth={pair === 'ap' ? 4.5 : 2} />
        <line x1="158" y1="210" x2="210" y2="158" stroke={pair === 'ap' ? '#e11d48' : '#94a3b8'} strokeWidth={pair === 'ap' ? 4.5 : 2} />
        <text x="16" y="20" fontSize="13" fontWeight="900" fill={pair === 'ap' ? '#be123c' : '#64748b'}>a</text>
        <text x="194" y="198" fontSize="13" fontWeight="900" fill={pair === 'ap' ? '#be123c' : '#64748b'}>p</text>

        {/* Pair b, q (horizontal quarter segments) */}
        <line x1="0" y1="52" x2="52" y2="52" stroke={pair === 'bq' ? '#0284c7' : '#94a3b8'} strokeWidth={pair === 'bq' ? 4.5 : 2} />
        <line x1="158" y1="158" x2="210" y2="158" stroke={pair === 'bq' ? '#0284c7' : '#94a3b8'} strokeWidth={pair === 'bq' ? 4.5 : 2} />
        <text x="26" y="68" textAnchor="middle" fontSize="13" fontWeight="900" fill={pair === 'bq' ? '#0369a1' : '#64748b'}>b</text>
        <text x="184" y="148" textAnchor="middle" fontSize="13" fontWeight="900" fill={pair === 'bq' ? '#0369a1' : '#64748b'}>q</text>

        {/* Pair c, r (vertical quarter segments) */}
        <line x1="52" y1="0" x2="52" y2="52" stroke={pair === 'cr' ? '#059669' : '#94a3b8'} strokeWidth={pair === 'cr' ? 4.5 : 2} />
        <line x1="158" y1="158" x2="158" y2="210" stroke={pair === 'cr' ? '#059669' : '#94a3b8'} strokeWidth={pair === 'cr' ? 4.5 : 2} />
        <text x="64" y="30" fontSize="13" fontWeight="900" fill={pair === 'cr' ? '#047857' : '#64748b'}>c</text>
        <text x="144" y="188" textAnchor="end" fontSize="13" fontWeight="900" fill={pair === 'cr' ? '#047857' : '#64748b'}>r</text>
      </g>

      <NoteFooter text="Opposite symmetric corner folds yield three pairs of parallel segments: a∥p, b∥q, c∥r." y={346} />
    </LabCanvas>
  );
}

// S15: Geometry Notation Workshop (Figs. 5.9, 5.11)
export function Sim15Notation({ preset }) {
  const mode = preset || 'p1';

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={460}
        text={mode === 'p1' ? 'Single Arrow (>) Marks 1st Parallel Family (l ∥ m)' : mode === 'p2' ? 'Double Arrow (>>) Marks 2nd Parallel Family (p ∥ q)' : 'Square Corner (∟) Marks Perpendicular Lines (a ⊥ b)'}
        color={mode === 'perp' ? '#047857' : '#0369a1'}
      />

      <g transform="translate(150, 96)">
        <line x1="0" y1="40" x2="340" y2="40" stroke={mode === 'p1' ? '#0284c7' : '#64748b'} strokeWidth="4" />
        <line x1="0" y1="145" x2="340" y2="145" stroke={mode === 'p1' ? '#0284c7' : '#64748b'} strokeWidth="4" />
        <line x1="80" y1="0" x2="80" y2="185" stroke={mode === 'p2' || mode === 'perp' ? '#059669' : '#64748b'} strokeWidth="4" />
        <line x1="260" y1="0" x2="260" y2="185" stroke={mode === 'p2' ? '#059669' : '#64748b'} strokeWidth="4" />

        <ParallelMark x="170" y="40" count={1} color={mode === 'p1' ? '#0284c7' : '#64748b'} size={8} />
        <ParallelMark x="170" y="145" count={1} color={mode === 'p1' ? '#0284c7' : '#64748b'} size={8} />
        <ParallelMark x="80" y="92" angleDeg={90} count={2} color={mode === 'p2' ? '#059669' : '#64748b'} size={7} />
        <ParallelMark x="260" y="92" angleDeg={90} count={2} color={mode === 'p2' ? '#059669' : '#64748b'} size={7} />
        {mode === 'perp' && (
          <>
            <RightAngleSquare x={80} y={40} size={18} dx={1} dy={1} />
            <RightAngleSquare x={80} y={145} size={18} dx={1} dy={-1} />
          </>
        )}
      </g>

      <NoteFooter text="Never reuse the same arrow count for two different parallel directions." y={346} />
    </LabCanvas>
  );
}

// S16: Dot Grid Perpendicular Drawing (Fig. 5.10)
export function Sim16DotPerp({ preset }) {
  const cfg = {
    hv: { p: [2, 2], u: [3, 0], v: [0, 3], lbl: '(3,0) · (0,3) = 0' },
    d1: { p: [2, 2], u: [2, 2], v: [2, -2], lbl: '(2,2) · (2,−2) = 0' },
    ob: { p: [2, 2], u: [2, 1], v: [-1, 2], lbl: '(2,1) · (−1,2) = 0' },
  }[preset] || { p: [2, 2], u: [3, 0], v: [0, 3], lbl: '(3,0) · (0,3) = 0' };

  const ox = 175;
  const oy = 96;
  const step = 36;
  const px = ox + cfg.p[0] * step;
  const py = oy + cfg.p[1] * step;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={`Exact 90° on Dot Grid:  ${cfg.lbl}`} color="#0369a1" />

      <g>
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 7 }).map((__, c) => (
            <circle key={`${r}-${c}`} cx={ox + c * step} cy={oy + r * step} r="3" fill="#94a3b8" />
          ))
        )}
        <line x1={px} y1={py} x2={px + cfg.u[0] * step} y2={py + cfg.u[1] * step} stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <line x1={px} y1={py} x2={px + cfg.v[0] * step} y2={py + cfg.v[1] * step} stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        <circle cx={px} cy={py} r="6" fill="#0f172a" />
      </g>

      <NoteFooter text="Quarter-turn rule: (dx, dy) rotated by 90° becomes (−dy, dx), so dot product is ALWAYS 0!" y={346} />
    </LabCanvas>
  );
}

// S17: Dot Grid Parallel Drawing
export function Sim17DotParallel({ preset }) {
  const cfg = {
    same: { a: [[1, 1], [4, 1]], b: [[1, 3], [4, 3]], txt: 'Same direction, same length (3 vs 3)' },
    diff: { a: [[1, 1], [3, 1]], b: [[1, 3], [6, 3]], txt: 'Same direction, DIFFERENT length (2 vs 5) — still ∥!' },
    ob: { a: [[1, 4], [2, 2]], b: [[3, 5], [5, 1]], txt: 'Slope 2/1: (1,−2) and (2,−4) → parallel!' },
  }[preset] || { a: [[1, 1], [4, 1]], b: [[1, 3], [4, 3]], txt: 'Same direction, same length (3 vs 3)' };

  const ox = 165;
  const oy = 96;
  const step = 36;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={470} text={cfg.txt} color="#047857" />

      <g>
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 8 }).map((__, c) => (
            <circle key={`${r}-${c}`} cx={ox + c * step} cy={oy + r * step} r="3" fill="#94a3b8" />
          ))
        )}
        <line x1={ox + cfg.a[0][0] * step} y1={oy + cfg.a[0][1] * step} x2={ox + cfg.a[1][0] * step} y2={oy + cfg.a[1][1] * step} stroke="#059669" strokeWidth="5.5" strokeLinecap="round" />
        <line x1={ox + cfg.b[0][0] * step} y1={oy + cfg.b[0][1] * step} x2={ox + cfg.b[1][0] * step} y2={oy + cfg.b[1][1] * step} stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
      </g>

      <NoteFooter text="Cross product = 0 guarantees parallel directions — length can differ freely." y={346} />
    </LabCanvas>
  );
}

// S18: Oblique Parallel Comparator (Fig. 5.13)
export function Sim18ObliqueComp({ preset, values }) {
  const checkC = preset !== 'b';
  const t = (values?.pos ?? 45) / 100;
  // Reference line a: y = 160 - 0.25*(x - 100)
  // Parallel line c: y = 240 - 0.25*(x - 100) (constant vertical shift 80 → perp gap = 80/sqrt(1.0625) = 77.6 px)
  // Nonparallel line b: tilts slowly closer! y = 115 + 0.02*(x - 100)
  const gx = 120 + t * 380;
  const ay = 160 - 0.25 * (gx - 100);
  const by = 110 + 0.02 * (gx - 100);
  const cy = 240 - 0.25 * (gx - 100);
  const targetY = checkC ? cy : by;
  const gap = Math.abs(targetY - ay) / Math.hypot(1, -0.25);

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={checkC ? `Line c ∥ Line a:  Perp gap = ${gap.toFixed(1)} px (CONSTANT!)` : `Line b ∦ Line a:  Perp gap = ${gap.toFixed(1)} px (CHANGES!)`}
        color={checkC ? '#047857' : '#be123c'}
      />

      {/* Lines */}
      <line x1="90" y1="162.5" x2="550" y2="47.5" stroke="#0f172a" strokeWidth="4" />
      <line x1="90" y1="109.8" x2="550" y2="119" stroke="#e11d48" strokeWidth={checkC ? 2.5 : 4} opacity={checkC ? 0.45 : 1} />
      <line x1="90" y1="242.5" x2="550" y2="127.5" stroke="#059669" strokeWidth={checkC ? 4 : 2.5} opacity={checkC ? 1 : 0.45} />

      <text x="82" y="168" textAnchor="end" fontSize="13" fontWeight="900" fill="#0f172a">a</text>
      <text x="82" y="114" textAnchor="end" fontSize="13" fontWeight="900" fill="#e11d48">b</text>
      <text x="82" y="248" textAnchor="end" fontSize="13" fontWeight="900" fill="#059669">c</text>

      {/* Sliding guide */}
      <line x1={gx} y1={ay} x2={gx} y2={targetY} stroke={checkC ? '#059669' : '#e11d48'} strokeWidth="3" strokeDasharray="5 3" />
      <circle cx={gx} cy={ay} r="5" fill="#0f172a" />
      <circle cx={gx} cy={targetY} r="5" fill={checkC ? '#059669' : '#e11d48'} />

      <NoteFooter text="In Fig. 5.13, line c stays equidistant from line a — so line c is parallel to line a." y={346} />
    </LabCanvas>
  );
}
