// Class 7 Maths Part 1 Chapter 3 — Arithmetic, Everyday & Non-Decimal Notation (S25–S36)
import { LabCanvas, PeekBackdrop, StatusPill, NoteFooter } from './PeekPrimitives';
import { cricketBalls, decimalHoursToClock } from '../decEngine';

/* S25 — Decimal Digit Arrangement */
export function Sim25DigitArrange({ preset = 'best' }) {
  const isBest = preset === 'best';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={isBest ? '#ecfdf5' : '#fef3c7'} stroke={isBest ? '#10b981' : '#d97706'} strokeWidth="2.5" />
      <text x="320" y="144" textAnchor="middle" fill="#475569" fontSize="14.5" fontWeight="800">Digits {'{4, 1, 8, 2, 5}'} once each • Target = 25</text>
      <text x="320" y="198" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="900" fontFamily="ui-monospace, monospace">{isBest ? '25.148' : '24.851'}</text>
      <text x="320" y="236" textAnchor="middle" fill={isBest ? '#059669' : '#b45309'} fontSize="16" fontWeight="900">Distance = {isBest ? '0.148 (OPTIMAL!)' : '0.149 (0.001 farther)'}</text>
      <StatusPill x={320} y={42} text="pp. 73, 79–80 — Optimal Decimal Placement Near 25" tone={isBest ? 'emerald' : 'amber'} width={356} />
      <NoteFooter text="Exhaustively verified across all 5! × 4 dot placements!" y={346} />
    </LabCanvas>
  );
}

/* S26 — Cloth Addition & Carrying */
export function Sim26ClothAdd({ preset = 'c1' }) {
  const is1 = preset === 'c1';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="158" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{is1 ? '2.7 m + 3.5 m' : '75.345 + 86.691'}</text>
      <text x="320" y="218" textAnchor="middle" fill="#059669" fontSize="28" fontWeight="900">{is1 ? '= 6.2 m (12t → 1.2)' : '= 162.036'}</text>
      <StatusPill x={320} y={42} text="pp. 74–75 — Aligned Decimal Column Addition" tone="emerald" width={348} />
      <NoteFooter text="Always align decimal points vertically before adding right-to-left." y={346} />
    </LabCanvas>
  );
}

/* S27 — Cloth Subtraction & Borrowing */
export function Sim27ClothSub({ preset = 's3' }) {
  const map = {
    s1: ['3.5 m − 2.7 m', '= 0.8 m'],
    s2: ['84.691 − 77.345', '= 7.346'],
    s3: ['17.000 − 16.198', '= 0.802'],
  };
  const [a, b] = map[preset] || map.s1;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="158" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{a}</text>
      <text x="320" y="218" textAnchor="middle" fill="#0369a1" fontSize="28" fontWeight="900">{b}</text>
      <StatusPill x={320} y={42} text="pp. 74–75 — Borrowing Across Decimal Columns & Zeros" tone="sky" width={368} />
      <NoteFooter text="Write 17 as 17.000 so every fractional column aligns cleanly." y={346} />
    </LabCanvas>
  );
}

/* S28 — Decimal Sequence Machine */
export function Sim28SeqMachine({ preset = 'up' }) {
  const map = {
    up: ['+0.4 each step', '4.4,  4.8,  5.2,  5.6,  6.0  →  6.4'],
    dn: ['−0.05 each step', '5.00,  4.95,  4.90,  4.85  →  4.80'],
    alt: ['Alternating +0.9, −0.01', '7.28,  8.18,  8.17  →  9.07,  9.06'],
  };
  const [rule, seq] = map[preset] || map.up;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="64" y="102" width="512" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f766e" fontSize="18" fontWeight="900">{rule}</text>
      <text x="320" y="210" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{seq}</text>
      <StatusPill x={320} y={42} text="pp. 75–76 — Decimal Stepping Sequences" tone="teal" width={332} />
      <NoteFooter text="Exact decimal increments prevent drifting totals." y={346} />
    </LabCanvas>
  );
}

/* S29 — Vegetable Basket & Milk Dairy */
export function Sim29VegMilk({ preset = 'veg' }) {
  const isV = preset === 'veg';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">{isV ? '0.25 + 0.3 + 0.5 + 0.2 + 0.05 kg' : '25 L − (3.79 + 4.2 + 4.25) L'}</text>
      <text x="320" y="212" textAnchor="middle" fill="#059669" fontSize="30" fontWeight="900">{isV ? '= 1.30 kg total' : '= 12.76 L remaining'}</text>
      <StatusPill x={320} y={42} text="p. 79 — Everyday Decimal Basket & Dairy Ledger" tone="emerald" width={356} />
      <NoteFooter text="Keep mass (kg) and volume (L) units cleanly separated." y={346} />
    </LabCanvas>
  );
}

/* S30 — Weight Change Tracker */
export function Sim30WeightChange({ preset = 'loss' }) {
  const isL = preset === 'loss';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="152" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{isL ? 'Jan: 35.75 kg  →  Feb: 34.50 kg' : '34.5 kg  →  35.0 kg'}</text>
      <text x="320" y="214" textAnchor="middle" fill={isL ? '#be123c' : '#059669'} fontSize="28" fontWeight="900">{isL ? 'Loss: 1.25 kg' : 'Gain: +0.5 kg'}</text>
      <StatusPill x={320} y={42} text="p. 79 — Measuring Change by Subtracting Decimals" tone="teal" width={356} />
      <NoteFooter text="Textbook fictional readings illustrating decimal subtraction." y={346} />
    </LabCanvas>
  );
}

/* S31 — Decimal Error & Unit Safety Lab */
export function Sim31ErrorSafety({ preset = 'pay' }) {
  const isP = preset === 'pay';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.5" />
      <text x="320" y="152" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{isP ? '1.8 million  vs  180 million' : '22,300 lb × 0.453 kg/lb'}</text>
      <text x="320" y="212" textAnchor="middle" fill="#be123c" fontSize="26" fontWeight="900">{isP ? '100× Error from 2-Place Shift!' : '≈ 10,101.9 kg (unit mix-up!)'}</text>
      <StatusPill x={320} y={42} text="pp. 76–77 — Why Decimal Points & Units Matter" tone="rose" width={348} />
      <NoteFooter text="Always verify decimal placement and unit labels together." y={346} />
    </LabCanvas>
  );
}

/* S32 — Decimal Hours Clock */
export function Sim32DecimalHours({ preset = 'h45' }) {
  const hrs = preset === 'h225' ? 2.25 : 4.5;
  const info = decimalHoursToClock(hrs);
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
      <text x="320" y="156" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">{hrs} hours  =  {info.text}</text>
      <text x="320" y="212" textAnchor="middle" fill="#b45309" fontSize="16" fontWeight="800">
        {hrs === 4.5 ? 'NOT 4 h 50 min! (0.5 × 60 min = 30 min → 4:30 pm after noon)' : '0.25 × 60 min = 15 min! (1 h = 60 min, NOT 100)'}
      </text>
      <StatusPill x={320} y={42} text="p. 77 — Base-60 Time vs Base-10 Decimals" tone="amber" width={332} />
      <NoteFooter text="0.1 hour equals 6 minutes because 60 ÷ 10 = 6." y={346} />
    </LabCanvas>
  );
}

/* S33 — Carpenter Door Fit */
export function Sim33DoorFit({ preset = 'door' }) {
  const isD = preset === 'door';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={isD ? '#fff1f2' : '#ecfdf5'} stroke={isD ? '#e11d48' : '#10b981'} strokeWidth="2.5" />
      <text x="320" y="152" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{isD ? 'Door 2.5 ft (30 in)  vs  Opening 2 ft 5 in (29 in)' : '3.25 ft  =  3 ft + 0.25 × 12 in'}</text>
      <text x="320" y="212" textAnchor="middle" fill={isD ? '#be123c' : '#059669'} fontSize="24" fontWeight="900">{isD ? '1 inch TOO WIDE — Does Not Fit!' : '= 3 ft 3 in (39 in exact!)'}</text>
      <StatusPill x={320} y={42} text="p. 77 — Base-12 Feet & Inches vs Decimals" tone={isD ? 'rose' : 'emerald'} width={344} />
      <NoteFooter text="1 foot = 12 inches, so 0.5 ft = 6 inches (not 5 inches!)." y={346} />
    </LabCanvas>
  );
}

/* S34 — Cricket Overs Notation */
export function Sim34CricketOvers({ preset = 'o55' }) {
  const nota = preset === 'o23' ? '2.3' : '5.5';
  const legal = cricketBalls(nota);
  const mathBalls = Number(nota) * 6;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="152" textAnchor="middle" fill="#0369a1" fontSize="28" fontWeight="900">{nota} overs = {legal} legal balls!</text>
      <text x="320" y="210" textAnchor="middle" fill="#334155" fontSize="16" fontWeight="800">(NOT {mathBalls} balls! Scoreboard suffix only runs 0–5.)</text>
      <StatusPill x={320} y={42} text="p. 78 — Why Cricket Overs Are Base-6 Notation" tone="sky" width={348} />
      <NoteFooter text="After 5.5 overs, 1 more legal ball rolls straight to 6.0 overs (36 balls)!" y={346} />
    </LabCanvas>
  );
}

/* S35 — Decimal Notation Through History */
export function Sim35History({ preset = 'conv' }) {
  const isC = preset === 'conv';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="156" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{isC ? '1,000.5  ≡  1 000,5' : '0.36  =  36/100'}</text>
      <text x="320" y="212" textAnchor="middle" fill="#0f766e" fontSize="15.5" fontWeight="800">{isC ? 'Same quantity written with decimal point vs decimal comma!' : 'Early scholars coloured fractional digits instead of using a dot!'}</text>
      <StatusPill x={320} y={42} text="p. 78 — Global & Historical Decimal Conventions" tone="teal" width={348} />
      <NoteFooter text="Never mix point and comma decimal separators within a single number." y={346} />
    </LabCanvas>
  );
}

/* S36 — Railway Insurance Counter */
export function Sim36Insurance({ preset = 'p100k' }) {
  const n = preset === 'p1k' ? 1000 : 100000;
  const rs = (n * 45) / 100;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="800">{n.toLocaleString('en-IN')} passengers × ₹0.45 (45 paise)</text>
      <text x="320" y="212" textAnchor="middle" fill="#059669" fontSize="34" fontWeight="900">= ₹{rs.toLocaleString('en-IN')}!</text>
      <StatusPill x={320} y={42} text="p. 79 — Tiny Paise Fees Accumulate Big at Scale!" tone="emerald" width={356} />
      <NoteFooter text="Calculated using exact integer paise (45p × n ÷ 100)." y={346} />
    </LabCanvas>
  );
}
