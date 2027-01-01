// Class 7 Maths Part 1 — Chapter 5 Sims 01–09 (Crossings, Angle Pairs & Perpendicularity)
import { LabCanvas, GeomBackdrop, StatusPill, NoteFooter, AngleSector, RightAngleSquare, ParallelMark } from './GeomPrimitives';
import { polarPt } from '../geomEngine';

// S01: Crease Line Explorer
export function Sim01CreaseLines({ preset }) {
  const mode = preset || 'inter';
  const labels = {
    inter: { title: 'Intersecting Creases — Meet Once Inside Paper', c: '#0369a1' },
    ext: { title: 'Nonparallel Creases — Meet Outside When Extended!', c: '#c2410c' },
    par: { title: 'Parallel Creases — Constant Gap, Never Meet', c: '#047857' },
    coinc: { title: 'Coincident Creases — Same Line (Infinitely Many Points)', c: '#6d28d9' },
  }[mode];

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={490} text={labels.title} color={labels.c} />

      {/* Square paper */}
      <rect x="210" y="96" width="180" height="180" rx="4" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
      <text x="300" y="298" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">Folded square paper</text>

      {mode === 'inter' && (
        <>
          <line x1="160" y1="126" x2="450" y2="246" stroke="#0284c7" strokeWidth="3.5" strokeDasharray="8 5" />
          <line x1="185" y1="246" x2="425" y2="116" stroke="#e11d48" strokeWidth="3.5" strokeDasharray="8 5" />
          <circle cx="301" cy="184" r="7" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
          <text x="301" y="168" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0f172a">1 intersection</text>
        </>
      )}

      {mode === 'ext' && (
        <>
          <line x1="210" y1="140" x2="390" y2="158" stroke="#0284c7" strokeWidth="3.5" />
          <line x1="210" y1="226" x2="390" y2="208" stroke="#e11d48" strokeWidth="3.5" />
          <line x1="390" y1="158" x2="560" y2="175" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1="390" y1="208" x2="560" y2="191" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="640" cy="183" r="0" />
          <text x="488" y="148" textAnchor="middle" fontSize="11" fontWeight="900" fill="#c2410c">Converging →</text>
          <text x="488" y="228" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9a3412">Meets at x ≈ 640</text>
        </>
      )}

      {mode === 'par' && (
        <>
          <line x1="130" y1="148" x2="470" y2="148" stroke="#059669" strokeWidth="3.5" />
          <line x1="130" y1="220" x2="470" y2="220" stroke="#059669" strokeWidth="3.5" />
          <ParallelMark x="300" y="148" color="#065f46" />
          <ParallelMark x="300" y="220" color="#065f46" />
          <line x1="420" y1="148" x2="420" y2="220" stroke="#0f766e" strokeWidth="2" strokeDasharray="3 3" />
          <text x="430" y="188" fontSize="11" fontWeight="800" fill="#065f46">Same gap</text>
        </>
      )}

      {mode === 'coinc' && (
        <>
          <line x1="130" y1="186" x2="470" y2="186" stroke="#7c3aed" strokeWidth="7" strokeOpacity="0.4" />
          <line x1="130" y1="186" x2="470" y2="186" stroke="#4c1d95" strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="300" y="170" textAnchor="middle" fontSize="12" fontWeight="900" fill="#4c1d95">Line l = Line m (identical!)</text>
        </>
      )}

      <NoteFooter text="Always distinguish coincident creases from two distinct intersecting or parallel lines." y={346} />
    </LabCanvas>
  );
}

// S02: Four Angles at a Crossing
export function Sim02FourAngles({ values }) {
  const a = values?.a ?? 120;
  const b = 180 - a;
  const cx = 290;
  const cy = 192;
  const r = 112;
  const p1 = polarPt(cx, cy, r, -a);
  const p2 = polarPt(cx, cy, r, 180 - a);

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={`∠a = ${a}°, ∠b = ${b}°, ∠c = ${a}°, ∠d = ${b}°  (Sum = 360°)`} color="#0369a1" />

      {/* Sectors in Fig. 5.2 style: a (top-left), b (top-right), c (bottom-right), d (bottom-left) */}
      <AngleSector cx={cx} cy={cy} r={46} startDeg={180} endDeg={360 - a} fill="#bfdbfe" stroke="#2563eb" label={`${a}°`} textColor="#1e3a8a" />
      <AngleSector cx={cx} cy={cy} r={46} startDeg={360 - a} endDeg={360} fill="#fde68a" stroke="#d97706" label={`${b}°`} textColor="#92400e" />
      <AngleSector cx={cx} cy={cy} r={46} startDeg={0} endDeg={180 - a} fill="#bfdbfe" stroke="#2563eb" label={`${a}°`} textColor="#1e3a8a" />
      <AngleSector cx={cx} cy={cy} r={46} startDeg={180 - a} endDeg={180} fill="#fde68a" stroke="#d97706" label={`${b}°`} textColor="#92400e" />

      {/* Horizontal line l & tilted line m */}
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
      <line x1={p2.x} y1={p2.y} x2={p1.x} y2={p1.y} stroke="#0f766e" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="5" fill="#0f172a" />
      <text x={cx + r + 14} y={cy + 4} fontSize="13" fontWeight="900" fill="#0f172a">l</text>
      <text x={p1.x + 12} y={p1.y + 4} fontSize="13" fontWeight="900" fill="#0f766e">m</text>

      {/* Summary card */}
      <g transform="translate(450, 108)">
        <rect x="0" y="0" width="142" height="162" rx="14" fill="#ffffff" stroke="#93c5fd" strokeWidth="2" />
        <text x="71" y="28" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1e40af">CYCLIC SUM</text>
        <text x="71" y="60" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1d4ed8">a = c = {a}°</text>
        <text x="71" y="88" textAnchor="middle" fontSize="14" fontWeight="800" fill="#b45309">b = d = {b}°</text>
        <line x1="20" y1="108" x2="122" y2="108" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="71" y="138" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">{a + b + a + b}° = 360°</text>
      </g>

      <NoteFooter text="Opposite sectors are always equal; adjacent sectors always add to 180°." y={346} />
    </LabCanvas>
  );
}

// S03: Linear Pair Builder (180°)
export function Sim03LinearPair({ values }) {
  const theta = values?.theta ?? 60;
  const supp = 180 - theta;
  const cx = 320;
  const cy = 248;
  const r = 132;
  const ray = polarPt(cx, cy, r, -theta);

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={440} text={`Linear Pair:  ${theta}° + ${supp}° = 180° (Straight Angle)`} color="#0f766e" />

      <AngleSector cx={cx} cy={cy} r={88} startDeg={180} endDeg={360 - theta} fill="#bfdbfe" stroke="#2563eb" label={`∠a = ${supp}°`} labelR={58} textColor="#1e3a8a" fontSize={13} />
      <AngleSector cx={cx} cy={cy} r={88} startDeg={360 - theta} endDeg={360} fill="#fef08a" stroke="#ca8a04" label={`∠b = ${theta}°`} labelR={58} textColor="#854d0e" fontSize={13} />

      <line x1={cx - 185} y1={cy} x2={cx + 185} y2={cy} stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={ray.x} y2={ray.y} stroke="#0f766e" strokeWidth="4" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="6" fill="#0f172a" />

      <text x={cx - 196} y={cy + 4} textAnchor="end" fontSize="13" fontWeight="900" fill="#0f172a">O</text>
      <text x={cx + 196} y={cy + 4} fontSize="13" fontWeight="900" fill="#0f172a">P</text>
      <text x={ray.x + 8} y={ray.y - 6} fontSize="13" fontWeight="900" fill="#0f766e">Q</text>

      <NoteFooter text="Opposite nonshared rays form a straight line — so adjacent angles always total 180°." y={346} />
    </LabCanvas>
  );
}

// S04: Vertically Opposite Angle Proof
export function Sim04VOAProof({ preset, values }) {
  const step = preset === 's3' ? 3 : preset === 's2' ? 2 : 1;
  const a = values?.a ?? 120;
  const b = 180 - a;
  const cx = 205;
  const cy = 194;
  const r = 100;
  const p1 = polarPt(cx, cy, r, -a);
  const p2 = polarPt(cx, cy, r, 180 - a);

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={step === 1 ? 'Step 1: a + b = 180° (Linear Pair)' : step === 2 ? 'Step 2: b + c = 180° (Linear Pair)' : 'Step 3: a + b = b + c  ⇒  a = c  (Proven!)'}
        color="#6d28d9"
      />

      <AngleSector cx={cx} cy={cy} r={46} startDeg={180} endDeg={360 - a} fill="#bfdbfe" stroke="#2563eb" label="a" textColor="#1e3a8a" opacity={step !== 2 ? 0.85 : 0.25} />
      <AngleSector cx={cx} cy={cy} r={46} startDeg={360 - a} endDeg={360} fill="#fde68a" stroke="#d97706" label="b" textColor="#92400e" opacity={step !== 3 ? 0.85 : 0.25} />
      <AngleSector cx={cx} cy={cy} r={46} startDeg={0} endDeg={180 - a} fill="#bbf7d0" stroke="#16a34a" label="c" textColor="#14532d" opacity={step !== 1 ? 0.85 : 0.25} />

      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke="#0f172a" strokeWidth="3.5" />
      <line x1={p2.x} y1={p2.y} x2={p1.x} y2={p1.y} stroke="#6d28d9" strokeWidth="3.5" />
      <circle cx={cx} cy={cy} r="5" fill="#0f172a" />

      <g transform="translate(345, 96)">
        {[
          { n: 1, text: `a + b = 180°`, sub: `${a}° + ${b}° = 180°`, active: step >= 1 },
          { n: 2, text: `b + c = 180°`, sub: `${b}° + ${a}° = 180°`, active: step >= 2 },
          { n: 3, text: `∴  a = c`, sub: 'Subtract shared b!', active: step >= 3 },
        ].map((st, i) => (
          <g key={st.n} transform={`translate(0, ${i * 66})`}>
            <rect x="0" y="0" width="235" height="54" rx="12" fill={st.active ? '#ede9fe' : '#f1f5f9'} stroke={st.active ? '#7c3aed' : '#cbd5e1'} strokeWidth={st.active ? 2.5 : 1.5} />
            <text x="117" y="24" textAnchor="middle" fontSize="16" fontWeight="900" fill={st.active ? '#4c1d95' : '#94a3b8'}>{st.text}</text>
            <text x="117" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill={st.active ? '#6d28d9' : '#94a3b8'}>{st.sub}</text>
          </g>
        ))}
      </g>

      <NoteFooter text="Proof works for ANY angle measure — measurements only illustrate the identity." y={346} />
    </LabCanvas>
  );
}

// S05: Angle Pair Classifier (Fig. 5.3)
export function Sim05AngleClassifier({ preset }) {
  const pair = preset || 'ab';
  const info = {
    ab: { hi: ['a', 'b'], type: 'Linear Pair (Adjacent)', sum: '180°', col: '#0369a1' },
    bc: { hi: ['b', 'c'], type: 'Linear Pair (Adjacent)', sum: '180°', col: '#0369a1' },
    ac: { hi: ['a', 'c'], type: 'Vertically Opposite Pair', sum: 'Equal!', col: '#047857' },
    bd: { hi: ['b', 'd'], type: 'Vertically Opposite Pair', sum: 'Equal!', col: '#047857' },
  }[pair];

  const cx = 215;
  const cy = 188;
  const active = (lbl) => info.hi.includes(lbl);

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={`∠${info.hi[0]} & ∠${info.hi[1]}  →  ${info.type} (${info.sum})`} color={info.col} />

      <AngleSector cx={cx} cy={cy} r={54} startDeg={115} endDeg={245} fill={active('a') ? '#3b82f6' : '#e2e8f0'} stroke={active('a') ? '#1d4ed8' : '#94a3b8'} label="a" textColor={active('a') ? '#ffffff' : '#475569'} fontSize={14} opacity={0.85} />
      <AngleSector cx={cx} cy={cy} r={54} startDeg={245} endDeg={295} fill={active('b') ? '#f59e0b' : '#e2e8f0'} stroke={active('b') ? '#b45309' : '#94a3b8'} label="b" textColor={active('b') ? '#ffffff' : '#475569'} fontSize={14} opacity={0.85} />
      <AngleSector cx={cx} cy={cy} r={54} startDeg={295} endDeg={425} fill={active('c') ? '#3b82f6' : '#e2e8f0'} stroke={active('c') ? '#1d4ed8' : '#94a3b8'} label="c" textColor={active('c') ? '#ffffff' : '#475569'} fontSize={14} opacity={0.85} />
      <AngleSector cx={cx} cy={cy} r={54} startDeg={65} endDeg={115} fill={active('d') ? '#f59e0b' : '#e2e8f0'} stroke={active('d') ? '#b45309' : '#94a3b8'} label="d" textColor={active('d') ? '#ffffff' : '#475569'} fontSize={14} opacity={0.85} />

      <line x1={cx - 48} y1={cy - 103} x2={cx + 48} y2={cy + 103} stroke="#0f172a" strokeWidth="3.5" />
      <line x1={cx + 48} y1={cy - 103} x2={cx - 48} y2={cy + 103} stroke="#0f172a" strokeWidth="3.5" />
      <text x={cx + 56} y={cy + 108} fontSize="13" fontWeight="900" fill="#0f172a">l</text>
      <text x={cx - 64} y={cy + 108} fontSize="13" fontWeight="900" fill="#0f172a">m</text>

      <g transform="translate(345, 96)">
        <rect x="0" y="0" width="236" height="84" rx="12" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
        <text x="118" y="26" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1e40af">4 LINEAR PAIRS (sum 180°)</text>
        <text x="118" y="54" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">(a,b)  (b,c)  (c,d)  (d,a)</text>

        <rect x="0" y="102" width="236" height="84" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
        <text x="118" y="128" textAnchor="middle" fontSize="12" fontWeight="900" fill="#047857">2 OPPOSITE PAIRS (equal)</text>
        <text x="118" y="158" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">(a, c)   and   (b, d)</text>
      </g>

      <NoteFooter text="Fig. 5.3 crossing has 4 adjacent linear pairs and 2 vertically opposite pairs." y={346} />
    </LabCanvas>
  );
}

// S06: Protractor Measurement Lab
export function Sim06ProtractorError({ preset, values }) {
  const isThick = preset === 'thick';
  const offset = values?.offset ?? 0;
  const exact = 60;
  const measured = exact + offset;
  const cx = 320;
  const cy = 248;
  const ray = polarPt(cx, cy, 130, -exact);

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={460} text={`Exact = ${exact}°  |  Measured = ${measured}°  |  Drift = ${offset >= 0 ? '+' : ''}${offset}°`} color={offset === 0 ? '#047857' : '#b45309'} />

      {/* Virtual Protractor semicircle */}
      <g transform={`rotate(${-offset}, ${cx}, ${cy})`}>
        <path d={`M ${cx - 140} ${cy} A 140 140 0 0 1 ${cx + 140} ${cy} Z`} fill="#e0f2fe" fillOpacity="0.45" stroke="#0284c7" strokeWidth="2" />
        {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
          const pIn = polarPt(cx, cy, 126, -deg);
          const pOut = polarPt(cx, cy, 140, -deg);
          const pLbl = polarPt(cx, cy, 112, -deg);
          return (
            <g key={deg}>
              <line x1={pIn.x} y1={pIn.y} x2={pOut.x} y2={pOut.y} stroke="#0369a1" strokeWidth="2" />
              <text x={pLbl.x} y={pLbl.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#0369a1">{deg}°</text>
            </g>
          );
        })}
      </g>

      {/* Drawn lines (thick ink when toggled) */}
      <line x1={cx - 160} y1={cy} x2={cx + 160} y2={cy} stroke="#0f172a" strokeWidth={isThick ? 10 : 3} strokeLinecap="round" strokeOpacity={isThick ? 0.55 : 1} />
      <line x1={cx} y1={cy} x2={ray.x} y2={ray.y} stroke="#dc2626" strokeWidth={isThick ? 10 : 3} strokeLinecap="round" strokeOpacity={isThick ? 0.55 : 1} />
      <circle cx={cx} cy={cy} r="5" fill="#0f172a" />

      <NoteFooter text={isThick ? 'Thick ink lines create a reading band of several degrees — ideal lines have zero width!' : 'Even a small protractor tilt shifts the measured value away from the exact angle.'} y={346} />
    </LabCanvas>
  );
}

// S07: Perpendicular Line Maker (90°)
export function Sim07Perpendicular({ values }) {
  const angle = values?.angle ?? 70;
  const isPerp = angle === 90;
  const cx = 320;
  const cy = 192;
  const r = 110;
  const p1 = polarPt(cx, cy, r, -angle);
  const p2 = polarPt(cx, cy, r, 180 - angle);

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill={isPerp ? '#ecfdf5' : '#f8fafc'} stroke={isPerp ? '#6ee7b7' : '#cbd5e1'} />
      <StatusPill
        x={320}
        y={42}
        w={460}
        text={isPerp ? 'PERPENDICULAR (l ⊥ m): All four angles = 90°!' : `Angle = ${angle}° & ${180 - angle}°  (Not perpendicular)`}
        color={isPerp ? '#047857' : '#475569'}
      />

      {isPerp ? (
        <>
          <RightAngleSquare x={cx} y={cy} size={22} dx={1} dy={-1} />
          <RightAngleSquare x={cx} y={cy} size={22} dx={-1} dy={-1} />
          <RightAngleSquare x={cx} y={cy} size={22} dx={1} dy={1} />
          <RightAngleSquare x={cx} y={cy} size={22} dx={-1} dy={1} />
          <text x={cx + 38} y={cy - 32} fontSize="13" fontWeight="900" fill="#047857">90°</text>
          <text x={cx - 38} y={cy - 32} textAnchor="end" fontSize="13" fontWeight="900" fill="#047857">90°</text>
          <text x={cx + 38} y={cy + 42} fontSize="13" fontWeight="900" fill="#047857">90°</text>
          <text x={cx - 38} y={cy + 42} textAnchor="end" fontSize="13" fontWeight="900" fill="#047857">90°</text>
        </>
      ) : (
        <>
          <AngleSector cx={cx} cy={cy} r={46} startDeg={360 - angle} endDeg={360} fill="#bfdbfe" stroke="#2563eb" label={`${angle}°`} textColor="#1e3a8a" />
          <AngleSector cx={cx} cy={cy} r={46} startDeg={180} endDeg={360 - angle} fill="#fde68a" stroke="#d97706" label={`${180 - angle}°`} textColor="#92400e" />
        </>
      )}

      <line x1={cx - 140} y1={cy} x2={cx + 140} y2={cy} stroke="#0f172a" strokeWidth="4" />
      <line x1={p2.x} y1={p2.y} x2={p1.x} y2={p1.y} stroke={isPerp ? '#059669' : '#2563eb'} strokeWidth="4" />
      <circle cx={cx} cy={cy} r="5" fill="#0f172a" />

      <NoteFooter text="Two lines are perpendicular (⊥) ONLY when all four angles equal 90°." y={346} />
    </LabCanvas>
  );
}

// S08: Endpoint & Midpoint Explorer (Fig. 5.5)
export function Sim08EndpointMidpoint({ preset }) {
  const mode = preset || 'end';
  const titles = {
    end: 'Segments Meet at a Common Endpoint',
    mid: 'Crossing at the Exact Midpoint (Equal Halves)',
    int: 'Interior Intersection (NOT the Midpoint!)',
    gap: 'Disjoint Segments — Supporting Lines Still Meet!',
  };

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={470} text={titles[mode]} color="#0369a1" />

      {mode === 'end' && (
        <g transform="translate(180, 120)">
          <line x1="0" y1="120" x2="140" y2="120" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
          <line x1="140" y1="120" x2="260" y2="18" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" />
          <circle cx="140" cy="120" r="8" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
          <text x="140" y="148" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0f172a">Shared Endpoint</text>
        </g>
      )}

      {mode === 'mid' && (
        <g transform="translate(160, 120)">
          <line x1="0" y1="74" x2="320" y2="74" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
          <line x1="160" y1="0" x2="160" y2="148" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
          <line x1="78" y1="66" x2="78" y2="82" stroke="#0369a1" strokeWidth="2.5" />
          <line x1="242" y1="66" x2="242" y2="82" stroke="#0369a1" strokeWidth="2.5" />
          <circle cx="160" cy="74" r="8" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
          <text x="160" y="172" textAnchor="middle" fontSize="12" fontWeight="900" fill="#065f46">Exact Midpoint (160 | 160)</text>
        </g>
      )}

      {mode === 'int' && (
        <g transform="translate(160, 120)">
          <line x1="0" y1="74" x2="320" y2="74" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
          <line x1="100" y1="0" x2="100" y2="148" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
          <circle cx="100" cy="74" r="8" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
          <text x="50" y="60" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369a1">100 px</text>
          <text x="210" y="60" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369a1">220 px</text>
          <text x="160" y="172" textAnchor="middle" fontSize="12" fontWeight="900" fill="#b45309">Interior point ≠ Midpoint!</text>
        </g>
      )}

      {mode === 'gap' && (
        <g transform="translate(115, 118)">
          <line x1="0" y1="20" x2="190" y2="54" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
          <line x1="190" y1="54" x2="380" y2="88" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1="0" y1="146" x2="190" y2="112" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" />
          <line x1="190" y1="112" x2="380" y2="78" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="352" cy="83" r="8" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
          <text x="352" y="114" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0f172a">Lines meet here!</text>
        </g>
      )}

      <NoteFooter text="Intersection of finite segments differs from intersection of their infinite supporting lines." y={346} />
    </LabCanvas>
  );
}

// S09: Will the Lines Meet?
export function Sim09WillMeet({ preset }) {
  const mode = preset || 'short';

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={460}
        text={mode === 'par' ? 'Equal Slopes → Truly Parallel (Never Meet!)' : mode === 'ext' ? 'Extended Beyond Paper → Nonparallel Lines Meet!' : 'Cropped View: Look Almost Parallel — Wait!'}
        color={mode === 'par' ? '#047857' : mode === 'ext' ? '#be123c' : '#b45309'}
      />

      {/* Visible paper box */}
      <rect x="85" y="110" width="210" height="150" rx="8" fill="#fffbeb" stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" />
      <text x="190" y="278" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">Original paper viewport</text>

      {mode === 'short' && (
        <>
          <line x1="100" y1="150" x2="280" y2="165" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="100" y1="220" x2="280" y2="205" stroke="#e11d48" strokeWidth="4.5" strokeLinecap="round" />
          <text x="435" y="190" textAnchor="middle" fontSize="14" fontWeight="800" fill="#64748b">Click “Extend” to check →</text>
        </>
      )}

      {mode === 'ext' && (
        <>
          <line x1="100" y1="150" x2="280" y2="165" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="280" y1="165" x2="540" y2="186.6" stroke="#0284c7" strokeWidth="3" strokeDasharray="7 5" />
          <line x1="100" y1="220" x2="280" y2="205" stroke="#e11d48" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="280" y1="205" x2="540" y2="183.4" stroke="#e11d48" strokeWidth="3" strokeDasharray="7 5" />
          <circle cx="520" cy="185" r="8" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
          <text x="520" y="166" textAnchor="middle" fontSize="12" fontWeight="900" fill="#b91c1c">MEET!</text>
        </>
      )}

      {mode === 'par' && (
        <>
          <line x1="100" y1="152" x2="540" y2="152" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="100" y1="218" x2="540" y2="218" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" />
          <ParallelMark x="390" y="152" color="#065f46" />
          <ParallelMark x="390" y="218" color="#065f46" />
          <text x="450" y="190" textAnchor="middle" fontSize="13" fontWeight="900" fill="#065f46">Gap = 66 px forever</text>
        </>
      )}

      <NoteFooter text="Never conclude two lines are parallel just because they don't cross inside the frame!" y={346} />
    </LabCanvas>
  );
}
