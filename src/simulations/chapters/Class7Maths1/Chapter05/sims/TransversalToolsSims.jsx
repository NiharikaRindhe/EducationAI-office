// Class 7 Maths Part 1 — Chapter 5 Sims 19–27 (Transversals, Instruments & Alternate Angle Proof)
import { LabCanvas, GeomBackdrop, StatusPill, NoteFooter, AngleSector, RightAngleSquare, ParallelMark } from './GeomPrimitives';
import { polarPt } from '../geomEngine';

// S19: Transversal Eight Angle Explorer (Fig. 5.14)
export function Sim19Transversal8({ preset, values }) {
  const isPar = preset === 'par';
  const tAng = values?.tAng ?? 72;
  const x1 = 320;
  const y1 = 132;
  const x2 = 320 - Math.cos((tAng * Math.PI) / 180) * 116;
  const y2 = 248;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={isPar ? 'Parallel Lines: Only 2 Distinct Angle Measures!' : 'Nonparallel Lines: 4 Distinct Measures (Never 5 or 8!)'}
        color={isPar ? '#047857' : '#0369a1'}
      />

      {/* Lines l and m */}
      <line x1="115" y1={y1} x2="525" y2={y1} stroke="#0f172a" strokeWidth="3.5" />
      <line x1="115" y1={isPar ? y2 : y2 - 22} x2="525" y2={isPar ? y2 : y2 + 22} stroke="#0f172a" strokeWidth="3.5" />
      {isPar && (
        <>
          <ParallelMark x="160" y={y1} color="#059669" />
          <ParallelMark x="160" y={y2} color="#059669" />
        </>
      )}

      {/* Transversal t */}
      <line x1={x1 + 52} y1="76" x2={x2 - 36} y2="306" stroke="#7c3aed" strokeWidth="3.5" />
      <text x="536" y={y1 + 4} fontSize="13" fontWeight="900" fill="#0f172a">l</text>
      <text x="536" y={(isPar ? y2 : y2 + 22) + 4} fontSize="13" fontWeight="900" fill="#0f172a">m</text>
      <text x={x2 - 50} y="314" fontSize="13" fontWeight="900" fill="#6d28d9">t</text>

      {/* Number labels 1-4 and 5-8 matching Fig. 5.14 */}
      {[
        { n: '1', x: x1 - 24, y: y1 - 14 }, { n: '2', x: x1 + 24, y: y1 - 14 },
        { n: '3', x: x1 + 18, y: y1 + 22 }, { n: '4', x: x1 - 26, y: y1 + 22 },
        { n: '5', x: x2 - 24, y: y2 - 14 }, { n: '6', x: x2 + 24, y: y2 - 14 },
        { n: '7', x: x2 + 18, y: y2 + 22 }, { n: '8', x: x2 - 26, y: y2 + 22 },
      ].map((lb) => (
        <text key={lb.n} x={lb.x} y={lb.y} textAnchor="middle" fontSize="13" fontWeight="900" fill={['1', '3'].includes(lb.n) ? '#1d4ed8' : ['2', '4'].includes(lb.n) ? '#b45309' : isPar ? (['5', '7'].includes(lb.n) ? '#1d4ed8' : '#b45309') : (['5', '7'].includes(lb.n) ? '#047857' : '#be123c')}>
          {lb.n}
        </text>
      ))}

      <NoteFooter text="Vertically opposite pairs (1=3, 2=4, 5=7, 6=8) cap distinct angles at 4 maximum!" y={346} />
    </LabCanvas>
  );
}

// S20: Corresponding Position Matcher (Fig. 5.14)
export function Sim20Corresponding({ preset }) {
  const pairMap = { p15: ['1', '5', 'Top-Left'], p26: ['2', '6', 'Top-Right'], p37: ['3', '7', 'Bottom-Right'], p48: ['4', '8', 'Bottom-Left'] };
  const [a, b, pos] = pairMap[preset] || pairMap.p15;
  const cx1 = 336;
  const cy1 = 132;
  const cx2 = 294;
  const cy2 = 248;

  const arcPos = {
    '1': [cx1, cy1, 180, 290], '2': [cx1, cy1, 290, 360], '3': [cx1, cy1, 0, 110], '4': [cx1, cy1, 110, 180],
    '5': [cx2, cy2, 180, 290], '6': [cx2, cy2, 290, 360], '7': [cx2, cy2, 0, 110], '8': [cx2, cy2, 110, 180],
  };

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={460} text={`Corresponding Pair:  ∠${a} & ∠${b}  (Both ${pos})`} color="#1d4ed8" />

      {[a, b].map((id) => {
        const [x, y, s, e] = arcPos[id];
        return <AngleSector key={id} cx={x} cy={y} r={40} startDeg={s} endDeg={e} fill="#f59e0b" stroke="#b45309" label={id} textColor="#ffffff" fontSize={14} opacity={0.9} />;
      })}

      <line x1="130" y1={cy1} x2="510" y2={cy1} stroke="#0f172a" strokeWidth="3.5" />
      <line x1="130" y1={cy2 - 14} x2="510" y2={cy2 + 14} stroke="#0f172a" strokeWidth="3.5" />
      <line x1={cx1 + 26} y1="74" x2={cx2 - 22} y2="306" stroke="#1d4ed8" strokeWidth="3.5" />

      <NoteFooter text="Corresponding means same corner position — it does NOT require the lines to be parallel." y={346} />
    </LabCanvas>
  );
}

// S21: Construct Parallel Lines by Equal Angles (Activity 3: 60°)
export function Sim21ConstructPar({ values }) {
  const b = values?.b ?? 60;
  const isPar = b === 60;
  const x1 = 320;
  const y1 = 136;
  const x2 = 258;
  const y2 = 244;
  const pR = polarPt(x2, y2, 170, -(b - 60));
  const pL = polarPt(x2, y2, 170, 180 - (b - 60));

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill={isPar ? '#ecfdf5' : '#fef2f2'} stroke={isPar ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={470} text={isPar ? '∠a = ∠b = 60°  ⇒  l ∥ m (Parallel!)' : `∠a = 60° ≠ ∠b = ${b}°  ⇒  Lines NOT Parallel`} color={isPar ? '#047857' : '#be123c'} />

      <AngleSector cx={x1} cy={y1} r={38} startDeg={300} endDeg={360} fill="#93c5fd" stroke="#1d4ed8" label="60°" textColor="#1e3a8a" />
      <AngleSector cx={x2} cy={y2} r={38} startDeg={300} endDeg={360 - (b - 60)} fill={isPar ? '#6ee7b7' : '#fecdd3'} stroke={isPar ? '#059669' : '#e11d48'} label={`${b}°`} textColor="#0f172a" />

      <line x1="120" y1={y1} x2="520" y2={y1} stroke="#0f172a" strokeWidth="3.5" />
      <line x1={pL.x} y1={pL.y} x2={pR.x} y2={pR.y} stroke={isPar ? '#059669' : '#e11d48'} strokeWidth="3.5" />
      <line x1={x1 + 38} y1="70" x2={x2 - 36} y2="306" stroke="#334155" strokeWidth="3.5" />

      <text x="530" y={y1 + 4} fontSize="13" fontWeight="900" fill="#0f172a">l</text>
      <text x={pR.x + 8} y={pR.y + 4} fontSize="13" fontWeight="900" fill={isPar ? '#047857' : '#be123c'}>m</text>

      <NoteFooter text="Copying a 60° corresponding angle along a transversal guarantees line m ∥ line l." y={346} />
    </LabCanvas>
  );
}

// S22: Tracing Paper Angle Overlay (Activity 4)
export function Sim22TracingOverlay({ values }) {
  const s = (values?.slide ?? 50) / 100;
  const cx1 = 338;
  const cy1 = 132;
  const cx2 = 278;
  const cy2 = 236;
  const curX = cx1 + (cx2 - cx1) * s;
  const curY = cy1 + (cy2 - cy1) * s;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={s >= 0.98 ? 'EXACT FIT! Corresponding Angles Coincide (l ∥ m)' : `Sliding Traced ∠a Down Transversal (${Math.round(s * 100)}%)`} color="#0f766e" />

      <line x1="120" y1={cy1} x2="520" y2={cy1} stroke="#0f172a" strokeWidth="3.5" />
      <line x1="120" y1={cy2} x2="520" y2={cy2} stroke="#0f172a" strokeWidth="3.5" />
      <line x1={cx1 + 36} y1="70" x2={cx2 - 36} y2="298" stroke="#0f766e" strokeWidth="3.5" />
      <ParallelMark x="160" y={cy1} color="#059669" />
      <ParallelMark x="160" y={cy2} color="#059669" />

      {/* Target angle b */}
      <AngleSector cx={cx2} cy={cy2} r={42} startDeg={300} endDeg={360} fill="#fef3c7" stroke="#d97706" label="b" textColor="#92400e" />

      {/* Sliding traced angle a (translated without resizing or flipping) */}
      <g transform={`translate(${curX - cx1}, ${curY - cy1})`}>
        <AngleSector cx={cx1} cy={cy1} r={42} startDeg={300} endDeg={360} fill="#38bdf8" stroke="#0369a1" label="a" textColor="#ffffff" opacity={0.78} />
      </g>

      <NoteFooter text="Pure translation (no resizing or flipping) drops ∠a squarely onto ∠b." y={346} />
    </LabCanvas>
  );
}

// S23: Nonparallel Transversal Challenge (Activity 5)
export function Sim23NonparChallenge({ values }) {
  const tAng = values?.tAng ?? 75;
  const slopeDiff = 18;
  const angA = tAng;
  const angB = tAng - slopeDiff;
  const cx1 = 320;
  const cy1 = 132;
  const cx2 = 285;
  const cy2 = 244;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#fef2f2" stroke="#fca5a5" />
      <StatusPill x={320} y={42} w={470} text={`∠a = ${angA}° vs ∠b = ${angB}°  (Gap = ${Math.abs(angA - angB)}° ALWAYS!)`} color="#b91c1c" />

      <AngleSector cx={cx1} cy={cy1} r={38} startDeg={360 - angA} endDeg={360} fill="#93c5fd" stroke="#1d4ed8" label={`${angA}°`} textColor="#1e3a8a" />
      <AngleSector cx={cx2} cy={cy2} r={38} startDeg={360 - angB} endDeg={360 + slopeDiff} fill="#fecdd3" stroke="#e11d48" label={`${angB}°`} textColor="#9f1239" />

      <line x1="120" y1={cy1} x2="520" y2={cy1} stroke="#0f172a" strokeWidth="3.5" />
      <line x1="120" y1={cy2 - 36} x2="520" y2={cy2 + 36} stroke="#be123c" strokeWidth="3.5" />
      <line x1={cx1 + 40 * Math.cos((tAng * Math.PI) / 180) + 12} y1="74" x2={cx2 - 30} y2="306" stroke="#334155" strokeWidth="3.5" />

      <NoteFooter text="Rotating the transversal shifts both angles equally — the 18° gap never vanishes!" y={346} />
    </LabCanvas>
  );
}

// S24: Sliding Set Square (Figs. 5.21–5.22)
export function Sim24SetSquare({ values }) {
  const s = (values?.slide ?? 45) / 100;
  const x = 180 + s * 220;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={450} text="Fixed Ruler Locks Angle → Sliding Set Square Draws Parallel Lines" color="#b45309" />

      {/* Locked horizontal ruler */}
      <rect x="95" y="232" width="450" height="34" rx="4" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
      {Array.from({ length: 15 }).map((_, i) => (
        <line key={i} x1={120 + i * 28} y1="232" x2={120 + i * 28} y2={i % 2 === 0 ? 245 : 240} stroke="#78350f" strokeWidth="1.5" />
      ))}

      {/* Previously drawn parallel line */}
      <line x1="180" y1="232" x2="180" y2="96" stroke="#94a3b8" strokeWidth="3" strokeDasharray="6 4" />
      <line x1="280" y1="232" x2="280" y2="96" stroke="#94a3b8" strokeWidth="3" strokeDasharray="6 4" />

      {/* Sliding triangular set square */}
      <polygon points={`${x},232 ${x + 92},232 ${x},106`} fill="#93c5fd" fillOpacity="0.65" stroke="#1d4ed8" strokeWidth="3" />
      <RightAngleSquare x={x} y={232} size={16} dx={1} dy={-1} stroke="#1d4ed8" fill="#dbeafe" />
      <line x1={x} y1="232" x2={x} y2="88" stroke="#059669" strokeWidth="4" />

      <NoteFooter text="Because the ruler never moves, every drawn edge shares the exact same orientation." y={346} />
    </LabCanvas>
  );
}

// S25: Parallel Through Point A (Fig. 5.23)
export function Sim25ParThroughA({ values }) {
  const s = values?.slide ?? 100;
  const y = 240 - (s / 100) * 100;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={s >= 98 ? 'Unique Line m ∥ l Drawn Through Point A!' : 'Slide Set Square Along Ruler Until Edge Hits Point A'} color="#0369a1" />

      {/* Vertical locked ruler */}
      <rect x="130" y="84" width="32" height="210" rx="4" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />

      {/* Reference line l */}
      <line x1="162" y1="240" x2="515" y2="240" stroke="#0f172a" strokeWidth="4" />
      <text x="526" y="244" fontSize="14" fontWeight="900" fill="#0f172a">l</text>

      {/* Sliding set square */}
      <polygon points={`162,${y} 310,${y} 162,${y + 52}`} fill="#93c5fd" fillOpacity="0.6" stroke="#1d4ed8" strokeWidth="2.5" />

      {/* Point A */}
      <circle cx="410" cy="140" r="7" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
      <text x="410" y="124" textAnchor="middle" fontSize="14" fontWeight="900" fill="#b91c1c">A</text>

      {s >= 98 && (
        <>
          <line x1="162" y1="140" x2="515" y2="140" stroke="#059669" strokeWidth="4" />
          <ParallelMark x="300" y="140" color="#047857" />
          <ParallelMark x="300" y="240" color="#0f172a" />
          <text x="526" y="144" fontSize="14" fontWeight="900" fill="#047857">m</text>
        </>
      )}

      <NoteFooter text="Through any point A not on line l, there is EXACTLY ONE line parallel to l." y={346} />
    </LabCanvas>
  );
}

// S26: Double Perpendicular Paper Fold (Fig. 5.24)
export function Sim26DoublePerp({ preset }) {
  const step = preset === 's1' ? 1 : preset === 's2' ? 2 : 3;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={step === 1 ? 'Step 1: Reference Line l and Point A' : step === 2 ? 'Step 2: Fold t ⊥ l Through A (90°)' : 'Step 3: Fold m ⊥ t Through A  ⇒  m ∥ l!'}
        color="#047857"
      />

      <rect x="170" y="92" width="300" height="200" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
      <line x1="170" y1="226" x2="470" y2="226" stroke="#0f172a" strokeWidth="3.5" strokeDasharray="7 4" />
      <text x="482" y="230" fontSize="13" fontWeight="900" fill="#0f172a">l</text>
      <circle cx="320" cy="148" r="6" fill="#dc2626" />
      <text x="334" y="142" fontSize="13" fontWeight="900" fill="#dc2626">A</text>

      {step >= 2 && (
        <>
          <line x1="320" y1="92" x2="320" y2="292" stroke="#0284c7" strokeWidth="3.5" strokeDasharray="7 4" />
          <RightAngleSquare x={320} y={226} size={18} dx={1} dy={-1} stroke="#0284c7" fill="#dbeafe" />
          <text x="320" y="84" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0284c7">t</text>
        </>
      )}

      {step >= 3 && (
        <>
          <line x1="170" y1="148" x2="470" y2="148" stroke="#059669" strokeWidth="3.5" strokeDasharray="7 4" />
          <RightAngleSquare x={320} y={148} size={18} dx={1} dy={-1} stroke="#059669" fill="#d1fae5" />
          <ParallelMark x="220" y="148" color="#059669" />
          <ParallelMark x="220" y="226" color="#059669" />
          <text x="482" y="152" fontSize="13" fontWeight="900" fill="#059669">m</text>
        </>
      )}

      <NoteFooter text="Two distinct lines both perpendicular to t have equal 90° corresponding angles, so m ∥ l!" y={346} />
    </LabCanvas>
  );
}

// S27: Alternate Angle Proof Path (Fig. 5.25: f -> b -> d)
export function Sim27AltProof({ preset }) {
  const step = preset === 's1' ? 1 : preset === 's2' ? 2 : 3;
  const x1 = 292;
  const y1 = 132;
  const x2 = 342;
  const y2 = 248;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={step === 1 ? 'Step 1: ∠f = ∠b (Corresponding Angles)' : step === 2 ? 'Step 2: ∠b = ∠d (Vertically Opposite)' : 'Result: ∠f = ∠d  (Alternate Angles Equal!)'}
        color="#6d28d9"
      />

      <AngleSector cx={x2} cy={y2} r={40} startDeg={245} endDeg={360} fill="#3b82f6" stroke="#1d4ed8" label="f" textColor="#ffffff" fontSize={14} opacity={0.85} />
      <AngleSector cx={x1} cy={y1} r={40} startDeg={245} endDeg={360} fill="#f59e0b" stroke="#b45309" label="b" textColor="#ffffff" fontSize={14} opacity={step <= 2 ? 0.85 : 0.25} />
      <AngleSector cx={x1} cy={y1} r={40} startDeg={65} endDeg={180} fill="#10b981" stroke="#047857" label="d" textColor="#ffffff" fontSize={14} opacity={step >= 2 ? 0.85 : 0.2} />

      <line x1="120" y1={y1} x2="520" y2={y1} stroke="#0f172a" strokeWidth="3.5" />
      <line x1="120" y1={y2} x2="520" y2={y2} stroke="#0f172a" strokeWidth="3.5" />
      <line x1={x1 - 24} y1="76" x2={x2 + 24} y2="304" stroke="#6d28d9" strokeWidth="3.5" />
      <ParallelMark x="160" y={y1} color="#6d28d9" />
      <ParallelMark x="160" y={y2} color="#6d28d9" />

      <NoteFooter text="Because l ∥ m: f = b (corresponding) and b = d (vertically opposite) ⇒ f = d." y={346} />
    </LabCanvas>
  );
}
