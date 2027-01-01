// Class 7 Maths Part 1 Chapter 2 — Distributivity, Applications & Equivalence (S25–S30)
import { LabCanvas, ExprBackdrop, StatusPill, NoteFooter } from './ExprPrimitives';
import { simulateSnail } from '../exprEngine';

/* S25 — Restaurant Combo Distribution */
export function Sim25ComboDist({ preset = 'tray' }) {
  const isTray = preset === 'tray';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#475569" fontSize="14.5" fontWeight="800">2 friends each order Cutlet (₹43) + Rasgulla (₹24)</text>
      <text x="320" y="198" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{isTray ? '2 × (43 + 24) = 2 × 67' : '2 × 43 + 2 × 24 = 86 + 48'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">= ₹134 ✓</text>
      <StatusPill x={320} y={42} text="pp. 38–40 — Distributive Property Over Addition" tone="amber" width={356} />
      <NoteFooter text="Multiply EVERY term inside brackets — never only the first!" y={346} />
    </LabCanvas>
  );
}

/* S26 — Parade & Array Distribution */
export function Sim26ArrayDist({ preset = 'add' }) {
  const isAdd = preset === 'add';
  const rows = 5;
  const cols = isAdd ? 7 : 9;
  const s = 26;
  const ox = 320 - (cols * s) / 2;
  const oy = 112;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const isTrim = !isAdd && c >= 7;
          const fill = isTrim ? '#fee2e2' : c < 4 ? '#0f766e' : '#f59e0b';
          return <circle key={`${r}-${c}`} cx={ox + c * s + s / 2} cy={oy + r * s + s / 2} r="9" fill={fill} stroke={isTrim ? '#e11d48' : 'none'} strokeWidth="1.5" strokeDasharray={isTrim ? '2 2' : 'none'} />;
        }),
      )}
      <text x="320" y="294" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">
        {isAdd ? '5 × (4 + 3) = 20 + 15 = 35 dots' : '5 × (9 − 2) = 45 − 10 = 35 dots'}
      </text>
      <StatusPill x={320} y={42} text="pp. 39–42 — Rectangular Array Proof of Distributivity" tone="teal" width={360} />
      <NoteFooter text="Splitting or trimming an array preserves total dot count cleanly." y={346} />
    </LabCanvas>
  );
}

/* S27 — Tinker Terms II & Fast Multiplication */
export function Sim27FastMult({ preset = 't2' }) {
  const map = {
    t1: ['63 × 18 = (53 + 10) × 18', '954 + 180 = 1,134'],
    t2: ['97 × 25 = (100 − 3) × 25', '2,500 − 75 = 2,425'],
    t3: ['104 × 15 = (100 + 4) × 15', '1,500 + 60 = 1,560'],
  };
  const [top, bot] = map[preset] || map.t2;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="158" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{top}</text>
      <text x="320" y="218" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">= {bot}</text>
      <StatusPill x={320} y={42} text="pp. 40–41 — Mental Products Near 100" tone="emerald" width={332} />
      <NoteFooter text="Distributing across 100 ± k turns awkward products into instant mental math." y={346} />
    </LabCanvas>
  );
}

/* S28 — Market & Monthly Savings */
export function Sim28MarketSavings({ preset = 'mango' }) {
  const isM = preset === 'mango';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800">{isM ? '7 Days of (9 kg + 11 kg) Mangoes' : '12 Months: ₹20,000 − (₹5,000 + ₹5,000 + ₹2,000)'}</text>
      <text x="320" y="206" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{isM ? '7 × (9 + 11) = 140 kg' : '12 × 8,000 = ₹96,000 / year'}</text>
      <StatusPill x={320} y={42} text="pp. 42–43 — Repeated Daily & Monthly Expressions" tone="sky" width={356} />
      <NoteFooter text="Keep mass (kg) and currency (₹) strictly separate in every term." y={346} />
    </LabCanvas>
  );
}

/* S29 — Snail Climb & Reading Calendar */
export function Sim29SnailReading({ preset = 'snail' }) {
  if (preset === 'read') {
    return (
      <LabCanvas showBench={false}>
        <ExprBackdrop />
        <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
        <text x="320" y="148" textAnchor="middle" fill="#475569" fontSize="14.5" fontWeight="800">8 weeks, skipping Tuesday & Saturday (5 reading days/wk)</text>
        <text x="320" y="196" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">8 × (7 − 2) = 40 stories</text>
        <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="20" fontWeight="900">40 × 2 pages = 80 pages total!</text>
        <StatusPill x={320} y={42} text="p. 43 Q2 — Melvin’s 8-Week Reading Calendar" tone="teal" width={344} />
        <NoteFooter text="Distinguish stories (40) from pages (80) — both (b) (7−2)×8 and (g) 7×8−2×8 match!" y={346} />
      </LabCanvas>
    );
  }
  const res = simulateSnail(10, 3, 2);
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <g transform="translate(66, 114)">
        {res.log.map((d, i) => (
          <g key={d.day} transform={`translate(${i * 64}, 0)`}>
            <rect x="0" y={136 - d.peak * 12} width="46" height={d.peak * 12} rx="5" fill={d.reached ? '#10b981' : '#0284c7'} />
            <text x="23" y={128 - d.peak * 12} textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="900">{d.peak} cm</text>
            <text x="23" y="156" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">D{d.day}</text>
          </g>
        ))}
        <line x1="0" y1="16" x2="512" y2="16" stroke="#e11d48" strokeWidth="2" strokeDasharray="5 4" />
        <text x="0" y="10" fill="#be123c" fontSize="10" fontWeight="900">10 cm top!</text>
      </g>
      <StatusPill x={320} y={42} text={`p. 43 Q1(c) — Snail Reaches Top on Day ${res.day} (No Final Slip!)`} tone="emerald" width={376} />
      <NoteFooter text="After 7 net days at 7 cm, Day 8 climbs +3 cm to reach 10 cm immediately!" y={346} />
    </LabCanvas>
  );
}

/* S30 — Expression Equivalence & Pattern Lab */
export function Sim30Equivalence({ preset = 'alt' }) {
  const map = {
    alt: ['1 − 2 + 3 − 4 + 5 − 6 + 7 − 8 + 9 − 10', '= 5 pairs × (−1) = −5'],
    zeros: ['1 − 1 + 1 − 1 + 1 − 1 + 1 − 1 + 1 − 1', '= 5 pairs × 0 = 0'],
    shift: ['83 − 37 − 12  vs  84 − 38 − 12', 'Both equal 34 (83−37 = 84−38 = 46)!'],
  };
  const [top, bot] = map[preset] || map.alt;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="158" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="900">{top}</text>
      <text x="320" y="218" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="900">{bot}</text>
      <StatusPill x={320} y={42} text="pp. 43–44 — Smart Pairing & Equivalence Review" tone="teal" width={348} />
      <NoteFooter text="Preserve signed terms whenever rearranging or pairing!" y={346} />
    </LabCanvas>
  );
}
