// Class 7 Maths Part 2 Chapter 6 — Lotus, Angle Tree, Copy Angle, Parallels, Arches & Gap Angle (S11–S20)
import { LabCanvas, DraftBackdrop, StatusPill, NoteFooter, PointDot } from './EuclidPrimitives';
import { isBinaryMultiple } from '../euclidEngine';

/* S11 — 8-Petalled Lotus Design (Fig. 6.5) */
export function Sim11Lotus8({ preset = 's3' }) {
  const cx = 320, cy = 186, r = 92;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1={cx - r - 20} y1={cy} x2={cx + r + 20} y2={cy} stroke="#94a3b8" strokeWidth="1.5" />
      <line x1={cx} y1={cy - r - 20} x2={cx} y2={cy + r + 20} stroke="#94a3b8" strokeWidth="1.5" />
      {preset !== 's1' && (
        <>
          <line x1={cx - 80} y1={cy - 80} x2={cx + 80} y2={cy + 80} stroke="#0284c7" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1={cx + 80} y1={cy - 80} x2={cx - 80} y2={cy + 80} stroke="#0284c7" strokeWidth="1.5" strokeDasharray="5 4" />
        </>
      )}
      {preset === 's3' &&
        Array.from({ length: 8 }, (_, i) => (
          <ellipse
            key={i}
            cx={cx + 50 * Math.cos((i * Math.PI) / 4)}
            cy={cy + 50 * Math.sin((i * Math.PI) / 4)}
            rx="40"
            ry="17"
            transform={`rotate(${i * 45} ${cx + 50 * Math.cos((i * Math.PI) / 4)} ${cy + 50 * Math.sin((i * Math.PI) / 4)})`}
            fill="#fbcfe8"
            fillOpacity="0.72"
            stroke="#db2777"
            strokeWidth="2"
          />
        ))}
      <circle cx={cx} cy={cy} r="10" fill="#f59e0b" />
      <StatusPill x={320} y={42} text="Fig. 6.5 — 8 Exact 45° Sectors Build the Lotus!" tone="rose" width={332} />
      <NoteFooter text="Bisecting two perpendicular lines yields eight equal 45° rays (360° ÷ 8 = 45°)." y={346} />
    </LabCanvas>
  );
}

/* S12 — Maximal 4-Petal Square Design (Q6) */
export function Sim12FourPetalSquare({ preset = 'guides' }) {
  const s = 180, x = 230, y = 96;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <rect x={x} y={y} width={s} height={s} fill="#ffffff" stroke="#0f172a" strokeWidth="2.8" />
      {preset === 'guides' && (
        <g stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4">
          <line x1={x} y1={y} x2={x + s} y2={y + s} />
          <line x1={x + s} y1={y} x2={x} y2={y + s} />
          <line x1={x + s / 2} y1={y} x2={x + s / 2} y2={y + s} />
          <line x1={x} y1={y + s / 2} x2={x + s} y2={y + s / 2} />
        </g>
      )}
      <path d={`M ${x} ${y} A 90 90 0 0 1 ${x + s} ${y}`} fill="#ccfbf1" fillOpacity="0.55" stroke="#0f766e" strokeWidth="2.2" />
      <path d={`M ${x + s} ${y} A 90 90 0 0 1 ${x + s} ${y + s}`} fill="#ccfbf1" fillOpacity="0.55" stroke="#0f766e" strokeWidth="2.2" />
      <path d={`M ${x + s} ${y + s} A 90 90 0 0 1 ${x} ${y + s}`} fill="#ccfbf1" fillOpacity="0.55" stroke="#0f766e" strokeWidth="2.2" />
      <path d={`M ${x} ${y + s} A 90 90 0 0 1 ${x} ${y}`} fill="#ccfbf1" fillOpacity="0.55" stroke="#0f766e" strokeWidth="2.2" />
      <StatusPill x={320} y={42} text="p. 145 Q6 — Maximal 4-Petal Rosette (r = side / 2)" tone="teal" width={344} />
      <NoteFooter text="Centres sit at the 4 side midpoints so every semicircle fits tangentially inside the square." y={346} />
    </LabCanvas>
  );
}

/* S13 — Bisection Angle Tree (90°→… vs 65.5°) */
export function Sim13AngleTree({ preset = 'a655' }) {
  const map = { a675: 67.5, a3375: 33.75, a225: 22.5, a655: 65.5 };
  const target = map[preset] ?? 65.5;
  const res = isBinaryMultiple(target, 90, 8);
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <rect x="86" y="98" width="468" height="178" rx="16" fill={res.ok ? '#ecfdf5' : '#fff1f2'} stroke={res.ok ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
      <text x="320" y="138" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="800">Target Angle: {target}° (by halving 90°)</text>
      <text x="320" y="188" textAnchor="middle" fill={res.ok ? '#059669' : '#be123c'} fontSize="24" fontWeight="900">
        {res.ok ? `CONSTRUCTIBLE! (${res.expr})` : `UNREACHABLE! Trapped Between`}
      </text>
      <text x="320" y="228" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">
        {res.ok ? `Step size at depth ${res.depth}: ${res.step}°` : `${res.lo.toFixed(4)}°  <  ${target}°  <  ${res.hi.toFixed(4)}°  (depth ${res.depth})`}
      </text>
      <StatusPill x={320} y={42} text="p. 144 Q4 — Repeated Bisection Binary Tree" tone={res.ok ? 'emerald' : 'rose'} width={332} />
      <NoteFooter text="90° → 45° → 22.5° → 11.25°… never lands cleanly on 65.5° (= 131/2°)!" y={346} />
    </LabCanvas>
  );
}

/* S14 — Copy an Angle via Isosceles Arc (SSS) */
export function Sim14CopyAngle({ preset = 's3' }) {
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {/* Source ∠BAC */}
      <g transform="translate(86, 236)">
        <line x1="0" y1="0" x2="170" y2="0" stroke="#0f172a" strokeWidth="2.6" />
        <line x1="0" y1="0" x2="130" y2="-100" stroke="#0f172a" strokeWidth="2.6" />
        <path d="M 90 0 A 90 90 0 0 0 71 -55" fill="none" stroke="#0f766e" strokeWidth="2" />
        {preset !== 's1' && <line x1="90" y1="0" x2="71" y2="-55" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="4 3" />}
        <PointDot x={0} y={0} label="A" dy={18} />
        <PointDot x={90} y={0} label="B" dy={18} color="#0f766e" />
        <PointDot x={71} y={-55} label="C" dx={-12} dy={-4} color="#0f766e" />
      </g>
      {/* Copied ∠YXZ */}
      <g transform="translate(366, 224) rotate(-14)">
        <line x1="0" y1="0" x2="170" y2="0" stroke="#0f172a" strokeWidth="2.6" />
        <path d="M 90 0 A 90 90 0 0 0 71 -55" fill="none" stroke="#0284c7" strokeWidth="2" />
        {preset !== 's1' && <line x1="90" y1="0" x2="71" y2="-55" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="4 3" />}
        {preset === 's3' && <line x1="0" y1="0" x2="130" y2="-100" stroke="#0284c7" strokeWidth="2.6" />}
        <PointDot x={0} y={0} label="X" dy={18} />
        <PointDot x={90} y={0} label="Y" dy={18} color="#0284c7" />
        {preset !== 's1' && <PointDot x={71} y={-55} label="Z" dx={-12} dy={-4} color="#0284c7" />}
      </g>
      <StatusPill x={320} y={42} text="SSS Copy: Same Radius + Same Chord BC = YZ ⇒ ∠X = ∠A!" tone="sky" width={368} />
      <NoteFooter text="Works cleanly for any rotated destination ray XZ without using a protractor." y={346} />
    </LabCanvas>
  );
}

/* S15 — Repeating-Unit Pattern Builder (Fig. 6.6) */
export function Sim15RepeatUnit({ preset = 'exact' }) {
  const units = [0, 1, 2, 3, 4];
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <g transform="translate(82, 220)">
        {units.map((i) => {
          const drift = preset === 'drift' ? i * 7 : 0;
          return (
            <g key={i} transform={`translate(${i * 92}, ${drift}) rotate(${preset === 'drift' ? i * 4 : 0})`}>
              <polyline points="0,0 46,-74 92,0" fill="none" stroke={preset === 'exact' ? '#0f766e' : '#e11d48'} strokeWidth="3.2" strokeLinejoin="round" />
              <circle cx="46" cy="-74" r="4" fill={preset === 'exact' ? '#0f766e' : '#e11d48'} />
            </g>
          );
        })}
      </g>
      <StatusPill x={320} y={42} text={preset === 'exact' ? 'Fig. 6.6 — Exact Compass Copying Prevents Drift!' : 'Freehand Drift Compounds Errors Quickly!'} tone={preset === 'exact' ? 'emerald' : 'rose'} width={356} />
      <NoteFooter text="Copying exact arm lengths & angles guarantees every motif aligns identically." y={346} />
    </LabCanvas>
  );
}

/* S16 — Parallel Line Constructor (Figs. 6.7–6.10) */
export function Sim16ParallelLine({ preset = 's3' }) {
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1="110" y1="240" x2="530" y2="240" stroke="#0f172a" strokeWidth="2.8" />
      <line x1="180" y1="290" x2="400" y2="78" stroke="#475569" strokeWidth="2.2" />
      <path d="M 272 240 A 40 40 0 0 0 261 212" fill="none" stroke="#0f766e" strokeWidth="2.4" />
      {preset !== 's1' && <path d="M 372 140 A 40 40 0 0 0 361 112" fill="none" stroke="#0284c7" strokeWidth="2.4" />}
      {preset === 's3' && <line x1="110" y1="140" x2="530" y2="140" stroke="#0284c7" strokeWidth="3" />}
      <PointDot x={232} y={240} label="A (on m)" dx={-28} dy={16} color="#0f766e" />
      <PointDot x={332} y={140} label="B (on n)" dx={-28} dy={-8} color="#0284c7" />
      <StatusPill x={320} y={42} text="Figs. 6.7–6.10 — Equal Corresponding Angles ⇒ m ∥ n!" tone="sky" width={360} />
      <NoteFooter text="Perpendicular separation stays constant across the entire line pair." y={346} />
    </LabCanvas>
  );
}

/* S17 — Multi-Parallel Octagon-Star Construction (p. 148 Q2) */
export function Sim17ParallelOctagon({ preset = 'all' }) {
  const cx = 320, cy = 186, r = 96;
  const hiH = preset === 'h' || preset === 'all';
  const hiD = preset === 'd' || preset === 'all';
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill="none" stroke={hiH ? '#0f766e' : '#cbd5e1'} strokeWidth={hiH ? 3 : 1.5} />
      <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill="none" stroke={hiD ? '#d97706' : '#cbd5e1'} strokeWidth={hiD ? 3 : 1.5} transform={`rotate(45 ${cx} ${cy})`} />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={hiH ? '#0f766e' : '#cbd5e1'} strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke={hiH ? '#0f766e' : '#cbd5e1'} strokeWidth="1.5" strokeDasharray="4 4" />
      <StatusPill x={320} y={42} text="p. 148 Q2 — Parallel Edge Families Form Octagon Star" tone="teal" width={356} />
      <NoteFooter text="Horizontal/vertical and ±45° parallel families lock together seamlessly." y={346} />
    </LabCanvas>
  );
}

/* S18 — Trefoil Arch Designer */
export function Sim18TrefoilArch({ preset = 'redfort' }) {
  const h = preset === 'redfort' ? 140 : 100;
  const baseY = 278;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1="320" y1="74" x2="320" y2="292" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />
      <path
        d={`M 200 ${baseY} L 200 ${baseY - h} A 48 48 0 0 1 272 ${baseY - h - 30} A 54 54 0 0 1 368 ${baseY - h - 30} A 48 48 0 0 1 440 ${baseY - h} L 440 ${baseY}`}
        fill="#fef3c7"
        fillOpacity="0.6"
        stroke="#b45309"
        strokeWidth="3.2"
      />
      <line x1="160" y1={baseY} x2="480" y2={baseY} stroke="#0f172a" strokeWidth="2.4" />
      <StatusPill x={320} y={42} text={preset === 'redfort' ? 'Tall Trefoil Arch (Red Fort Proportion)' : 'Wide Trefoil Arch (Central Park Proportion)'} tone="amber" width={332} />
      <NoteFooter text="AB = CD and ∠BAD = ∠CDA keep all 3 lobe arcs perfectly balanced." y={346} />
    </LabCanvas>
  );
}

/* S19 — Pointed Arch Support-Line Constructor (Fig. 6.11) */
export function Sim19PointedArch({ preset = 'eq', values = {} }) {
  const rad = preset === 'lancet' ? 185 : values.rad ?? 130;
  const drawArch = (cx, baseY, span, r) => (
    <g key={cx}>
      <path d={`M ${cx - span / 2} ${baseY} A ${r} ${r} 0 0 1 ${cx} ${baseY - Math.sqrt(Math.max(0, r * r - (span / 2) * (span / 2))) - 24} A ${r} ${r} 0 0 1 ${cx + span / 2} ${baseY}`} fill="#e0f2fe" fillOpacity="0.55" stroke="#0284c7" strokeWidth="3" />
    </g>
  );
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {preset === 'arcade' ? [180, 320, 460].map((cx) => drawArch(cx, 266, 120, 110)) : drawArch(320, 274, 180, rad)}
      <line x1="100" y1={preset === 'arcade' ? 266 : 274} x2="540" y2={preset === 'arcade' ? 266 : 274} stroke="#0f172a" strokeWidth="2.4" />
      <StatusPill x={320} y={42} text={preset === 'arcade' ? 'p. 151 Q2 — Tiled 3-Arch Courtyard Arcade' : `Fig. 6.11 — Pointed Arch (Radius = ${rad} px)`} tone="sky" width={332} />
      <NoteFooter text="Larger radii produce steeper, taller lancet peaks; smaller radii soften the curve." y={346} />
    </LabCanvas>
  );
}

/* S20 — 360° Gap-Angle Checker (70° vs 50°) */
export function Sim20GapAngle({ preset = 'w70' }) {
  const testAng = preset === 'w70' ? 70 : 50;
  const wedges = [40, 60, 50, 30, 40, 90, testAng];
  const cols = ['#0f766e', '#0284c7', '#7c3aed', '#db2777', '#d97706', '#64748b', preset === 'w70' ? '#e11d48' : '#10b981'];
  let a = 0;
  const cx = 320, cy = 192, r = 92;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {wedges.map((deg, i) => {
        const s = (a * Math.PI) / 180;
        const e = ((a + deg) * Math.PI) / 180;
        a += deg;
        const x1 = cx + r * Math.cos(s), y1 = cy + r * Math.sin(s);
        const x2 = cx + r * Math.cos(e), y2 = cy + r * Math.sin(e);
        return <path key={i} d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`} fill={cols[i]} fillOpacity="0.72" stroke="#ffffff" strokeWidth="1.8" />;
      })}
      <circle cx={cx} cy={cy} r="5" fill="#0f172a" />
      <text x="320" y="314" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">
        40° + 60° + 50° + 30° + 40° + 90° = 310°  →  + {testAng}° = {310 + testAng}° {testAng === 70 ? '(+20° OVERLAP!)' : '✓ FLUSH FIT!'}
      </text>
      <StatusPill x={320} y={42} text={testAng === 70 ? '70° Wedge Overflows the 50° Gap by 20°!' : 'Exact 50° Wedge Closes the 360° Circle Cleanly!'} tone={testAng === 70 ? 'rose' : 'emerald'} width={356} />
      <NoteFooter text="Wedges fit around point O with zero gaps or overlaps iff they sum to exactly 360°." y={346} />
    </LabCanvas>
  );
}
