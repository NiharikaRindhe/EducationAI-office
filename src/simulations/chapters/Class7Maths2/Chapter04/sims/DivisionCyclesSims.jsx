// Class 7 Maths Part 2 Chapter 4 — Decimal Division, Cycles & Duality (S14–S24)
import { LabCanvas, DecBackdrop, StatusPill, NoteFooter } from './DecPrimitives';
import { longDivCycle, invPow2, invPow5 } from '../exactDecimal';

/* S14 — Ribbon Cutter Equivalent Fraction Decimalisation */
export function Sim14RibbonCutter({ preset = 'r4' }) {
  const cases = {
    r2: { title: '29 m ÷ 2 friends', rem: '14 + 1/2 = 14 + 5/10', ans: '14.5 m' },
    r4: { title: '29 m ÷ 4 friends', rem: '7 + 1/4 = 7 + 25/100', ans: '7.25 m' },
    j8: { title: '3 L ÷ 8 friends', rem: '3/8 × 125/125 = 375/1000', ans: '0.375 L (375 mL)' },
  };
  const c = cases[preset] || cases.r4;
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="144" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="900">{c.title}</text>
      <text x="320" y="186" textAnchor="middle" fill="#0284c7" fontSize="15.5" fontWeight="800">{c.rem}</text>
      <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="24" fontWeight="900">{c.ans}</text>
      <StatusPill x={320} y={42} text="Scale Leftover Denominators of 2 & 5 to Powers of 10!" tone="teal" width={366} />
      <NoteFooter text="Ex 7: 1/2 = 5/10, 1/4 = 25/100, and 1/8 = 125/1000." y={346} />
    </LabCanvas>
  );
}

/* S15 — Place-Value Long Division: Whole (1324 ÷ 4) */
export function Sim15LongDivWhole({ preset = 's3' }) {
  const steps = {
    s1: ['1 Th → 10 H  (13 H total)', '13 H ÷ 4 = 3 H, rem 1 H'],
    s2: ['1 H → 10 T  (12 T total)', '12 T ÷ 4 = 3 T, rem 0 T'],
    s3: ['4 O ÷ 4 = 1 O, rem 0', 'Quotient = 331 (Exact!)'],
  };
  const [line1, line2] = steps[preset] || steps.s3;
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="146" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="800">1324 ÷ 4</text>
      <text x="320" y="188" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">{line1}</text>
      <text x="320" y="232" textAnchor="middle" fill="#059669" fontSize="20" fontWeight="900">{line2}</text>
      <StatusPill x={320} y={42} text="Ex 8: Top-Down Place-Value Regrouping (1324 ÷ 4 = 331)" tone="emerald" width={366} />
      <NoteFooter text="Long division shares each place equally and regroups leftovers ×10 into the next column." y={346} />
    </LabCanvas>
  );
}

/* S16 — Place-Value Long Division: Decimal (1325 ÷ 4) */
export function Sim16LongDivDec({ preset = 'hundredths' }) {
  const steps = {
    ones: ['After 331, 1 One remains!', 'Cannot share 1 One among 4 equally…'],
    tenths: ['Regroup 1 One → 10 Tenths (Drop “.”!)', '10 t ÷ 4 = 2 t (.2), rem 2 t'],
    hundredths: ['Regroup 2 Tenths → 20 Hundredths', '20 h ÷ 4 = 5 h → 331.25!'],
  };
  const [l1, l2] = steps[preset] || steps.hundredths;
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="2.4" />
      <text x="320" y="144" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="800">1325 ÷ 4  (= 33125 / 100)</text>
      <text x="320" y="186" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="900">{l1}</text>
      <text x="320" y="232" textAnchor="middle" fill="#0284c7" fontSize="20" fontWeight="900">{l2}</text>
      <StatusPill x={320} y={42} text="Decimal Point Marks the Exact Ones → Tenths Boundary!" tone="sky" width={366} />
      <NoteFooter text="Notice 1325 ÷ 4 is just 1/4 (= 0.25) more than 1324 ÷ 4 = 331!" y={346} />
    </LabCanvas>
  );
}

/* S17 — Multi-Step Decimal Long Division (237 ÷ 8) */
export function Sim17LongDiv8({ preset = 'steps' }) {
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="96" width="468" height="184" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      {preset === 'check' ? (
        <>
          <text x="320" y="164" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">29.625 × 8 = 237.000 ✓</text>
          <text x="320" y="216" textAnchor="middle" fill="#059669" fontSize="14" fontWeight="800">Exact remainder 0 reached at Thousandths (3 dp)!</text>
        </>
      ) : (
        <>
          <text x="320" y="132" textAnchor="middle" fill="#0f766e" fontSize="15" fontWeight="900">237 ÷ 8  =  29.625</text>
          <text x="320" y="166" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">237 ÷ 8 = 29 rem 5</text>
          <text x="320" y="194" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">50 t ÷ 8 = 6 t rem 2 t</text>
          <text x="320" y="222" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">20 h ÷ 8 = 2 h rem 4 h</text>
          <text x="320" y="250" textAnchor="middle" fill="#059669" fontSize="13.5" fontWeight="900">40 th ÷ 8 = 5 th rem 0 ✓</text>
        </>
      )}
      <StatusPill x={320} y={42} text="Ex 9: Dividing by 8 = 2³ Terminates in ≤ 3 Decimal Places" tone="emerald" width={366} />
      <NoteFooter text="Remainders march down cleanly: 5 → 2 → 4 → 0." y={346} />
    </LabCanvas>
  );
}

/* S18 — Decimal Dividend & Zero-Placeholder */
export function Sim18PlaceholderZero({ preset = 'ex11' }) {
  const cases = {
    ex10: { q: '9.5 ÷ 4 = 2.375', note: 'Decimal point lines straight up above dividend point.', tone: 'emerald' },
    ex11: { q: '0.06 ÷ 5 = 0.012', note: '0 Ones → 0 • 0 Tenths → 0 • 6 h → 1 h r 1 • 10 th → 2 th!', tone: 'emerald' },
    err: { q: '0.12 × 5 = 0.60  (≠ 0.06!)', note: 'Skipping the tenths placeholder zero makes the answer 10× too big!', tone: 'rose' },
  };
  const c = cases[preset] || cases.ex11;
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke={c.tone === 'rose' ? '#e11d48' : '#10b981'} strokeWidth="2.4" />
      <text x="320" y="166" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{c.q}</text>
      <text x="320" y="218" textAnchor="middle" fill={c.tone === 'rose' ? '#be123c' : '#065f46'} fontSize="13" fontWeight="800">{c.note}</text>
      <StatusPill x={320} y={42} text="Ex 10–11: Never Skip Placeholder Zeroes!" tone={c.tone} width={334} />
      <NoteFooter text="Always verify by multiplying back: 0.012 × 5 = 0.060 = 0.06 ✓" y={346} />
    </LabCanvas>
  );
}

/* S19 — Decimal-Shift Quotient Family */
export function Sim19ShiftFamily({ preset = 'f4' }) {
  const rows =
    preset === 'f8'
      ? [['126 ÷ 8', '15.75'], ['12.6 ÷ 8', '1.575'], ['1.26 ÷ 8', '0.1575'], ['0.126 ÷ 8', '0.01575'], ['0.0126 ÷ 8', '0.001575']]
      : [['132 ÷ 4', '33'], ['13.2 ÷ 4', '3.3'], ['1.32 ÷ 4', '0.33'], ['0.132 ÷ 4', '0.033']];
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <g transform="translate(106, 86)">
        {rows.map(([ex, ans], i) => (
          <g key={ex} transform={`translate(0, ${i * 44})`}>
            <rect x="0" y="0" width="428" height="34" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="20" y="22" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">{ex}</text>
            <text x="408" y="22" textAnchor="end" fill="#0284c7" fontSize="14.5" fontWeight="900" fontFamily="ui-monospace, monospace">{ans}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={`p. 83 ${preset === 'f8' ? 'Q4 (÷8)' : 'Q3 (÷4)'}: Shifting Dividend Shifts Quotient Identically!`} tone="sky" width={388} />
      <NoteFooter text="The core digits stay completely unchanged — only the decimal point hops left." y={346} />
    </LabCanvas>
  );
}

/* S20 — Decimal Divisor Scaler */
export function Sim20DivisorScaler({ preset = 'p468' }) {
  const cases = {
    p126: { orig: '126 ÷ 2.5', scale: '×10 / ×10', scaled: '1260 ÷ 25', ans: '50.4' },
    p468: { orig: '4.68 ÷ 0.13', scale: '×100 / ×100', scaled: '468 ÷ 13', ans: '36' },
    p246: { orig: '2.46 ÷ 0.15', scale: '×100 / ×100', scaled: '246 ÷ 15', ans: '16.4' },
  };
  const c = cases[preset] || cases.p468;
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="144" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{c.orig}</text>
      <text x="320" y="186" textAnchor="middle" fill="#0284c7" fontSize="15.5" fontWeight="800">Scale {c.scale}  →  {c.scaled}</text>
      <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">= {c.ans}</text>
      <StatusPill x={320} y={42} text="Multiply Top & Bottom by Same 10^k to Clear Decimal Divisor!" tone="emerald" width={388} />
      <NoteFooter text="Ex 12–13: Equivalent scaling never changes the value of the quotient." y={346} />
    </LabCanvas>
  );
}

/* S21 — Non-Terminating Remainder Loop */
export function Sim21RemainderLoop({ preset = 'd11' }) {
  const [a, b] = preset === 'd3' ? [10, 3] : preset === 'd9' ? [10, 9] : [100, 11];
  const res = longDivCycle(a, b, 12);
  const nonRep = res.frac.slice(0, res.repeatStart);
  const rep = res.frac.slice(res.repeatStart);
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="2.4" />
      <text x="320" y="146" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{a} ÷ {b}</text>
      <text x="320" y="196" textAnchor="middle" fill="#0284c7" fontSize="26" fontWeight="900" fontFamily="ui-monospace, monospace">
        {res.intPart}.{nonRep}({rep})…
      </text>
      <text x="320" y="238" textAnchor="middle" fill="#be123c" fontSize="13.5" fontWeight="800">
        Repeating block “{rep}” (length {res.cycleLen}) loops forever!
      </text>
      <StatusPill x={320} y={42} text="Repeating Remainders Create Non-Terminating Periodic Decimals" tone="amber" width={394} />
      <NoteFooter text="Only (divisor − 1) nonzero remainders exist, so a cycle MUST appear eventually." y={346} />
    </LabCanvas>
  );
}

/* S22 — Magic Cyclic Number 142857 Lab */
export function Sim22Cyclic142857({ preset = 'k1', values = {} }) {
  const k = values.k ?? (preset === 'k3' ? 3 : preset === 'k7' ? 7 : 1);
  const prod = 142857 * k;
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={k === 7 ? '#fef3c7' : '#ffffff'} stroke={k === 7 ? '#f59e0b' : '#0f766e'} strokeWidth="2.5" />
      <text x="320" y="142" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="800">1 ÷ 7 = 0.(142857)…   (6-state cycle: 1→3→2→6→4→5→1)</text>
      <text x="320" y="196" textAnchor="middle" fill={k === 7 ? '#b45309' : '#0f766e'} fontSize="28" fontWeight="900" fontFamily="ui-monospace, monospace">
        142857 × {k} = {prod}
      </text>
      <text x="320" y="240" textAnchor="middle" fill="#0284c7" fontSize="13.5" fontWeight="800">
        {k === 7 ? 'BOOM! 7 × 0.(142857)… = 0.(999999)… = 1!' : 'Exact same 6 digits, just rotated cyclically!'}
      </text>
      <StatusPill x={320} y={42} text={`Cyclic Shift for k = ${k}: ${prod}`} tone={k === 7 ? 'amber' : 'emerald'} width={300} />
      <NoteFooter text="Notice 1÷7 cycles 6 digits; 1÷17 repeats a giant 16-digit cycle!" y={346} />
    </LabCanvas>
  );
}

/* S23 — Quotient Magnitude Explorer & p. 95 Q11 */
export function Sim23QuotientMagnitude({ preset = 'cmp' }) {
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      {preset === 'cmp' ? (
        <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      ) : (
        <g transform="translate(86, 86)">
          {[
            ['(f) 7.9682', 'smallest'],
            ['(c) 245.05 ÷ 7.9682', '≈ 30.75'],
            ['(a) 245.05 × 0.942368', '≈ 230.93'],
            ['(e) 245.05', 'anchor'],
            ['(d) 245.05 ÷ 0.942368', '≈ 260.04'],
            ['(b) 245.05 × 7.9682', '≈ 1952.61'],
          ].map(([e, v], i) => (
            <g key={e} transform={`translate(18, ${i * 34})`}>
              <rect x="0" y="0" width="432" height="27" rx="6" fill={i % 2 === 0 ? '#ecfdf5' : '#e0f2fe'} stroke="#cbd5e1" />
              <text x="14" y="18" fill="#0f172a" fontSize="12" fontWeight="800">{e}</text>
              <text x="418" y="18" textAnchor="end" fill="#0f766e" fontSize="12" fontWeight="900">{v}</text>
            </g>
          ))}
        </g>
      )}
      {preset === 'cmp' && (
        <>
          <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">128 ÷ 4 = 32  (smaller than 128)</text>
          <text x="320" y="206" textAnchor="middle" fill="#059669" fontSize="20" fontWeight="900">128 ÷ 0.4 = 320  (BIGGER than 128!)</text>
        </>
      )}
      <StatusPill x={320} y={42} text={preset === 'q11' ? 'p. 95 Q11 Order: f < c < a < e < d < b' : 'Dividing by 0 < b < 1 Makes a Positive Number Grow!'} tone="emerald" width={366} />
      <NoteFooter text="For a > 0: b > 1 shrinks quotient; 0 < b < 1 enlarges quotient!" y={346} />
    </LabCanvas>
  );
}

/* S24 — Powers of 1/2 and 1/5 Mirror Table */
export function Sim24Pow2Pow5({ preset = 'k6' }) {
  const maxK = preset === 'k4' ? 4 : 6;
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <g transform="translate(96, 86)">
        <text x="108" y="0" textAnchor="middle" fill="#0f766e" fontSize="12.5" fontWeight="900">1 / 2^k  (digits of 5^k)</text>
        <text x="340" y="0" textAnchor="middle" fill="#0284c7" fontSize="12.5" fontWeight="900">1 / 5^k  (digits of 2^k)</text>
        {Array.from({ length: maxK }, (_, i) => {
          const k = i + 1;
          return (
            <g key={k} transform={`translate(0, ${14 + i * 32})`}>
              <rect x="0" y="0" width="214" height="26" rx="6" fill="#ecfdf5" stroke="#10b981" />
              <text x="107" y="17" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">1/2^{k} = {invPow2(k)}</text>
              <rect x="234" y="0" width="214" height="26" rx="6" fill="#e0f2fe" stroke="#0284c7" />
              <text x="341" y="17" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">1/5^{k} = {invPow5(k)}</text>
            </g>
          );
        })}
      </g>
      <StatusPill x={320} y={42} text="2^k × 5^k = 10^k → Exact BigInt Duality Table!" tone="teal" width={344} />
      <NoteFooter text="Because 2 × 5 = 10, every 1/2^k and 1/5^k terminates in exactly k decimal places." y={346} />
    </LabCanvas>
  );
}
