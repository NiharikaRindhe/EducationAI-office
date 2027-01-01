// Class 7 Maths Part 1 Chapter 2 — Simple Expressions, Balance & Signed Terms (S01–S12)
import { LabCanvas, ExprBackdrop, StatusPill, NoteFooter } from './ExprPrimitives';
import { evalExpr } from '../exprEngine';

/* S01 — Expression Builder */
export function Sim01ExprBuilder({ preset = 'add' }) {
  const map = {
    add: { expr: '13 + 2', desc: 'Sum of 13 and 2' },
    sub: { expr: '20 − 4', desc: 'Difference of 20 and 4' },
    mul: { expr: '12 × 5', desc: 'Product of 12 and 5' },
    div: { expr: '18 ÷ 3', desc: 'Quotient of 18 divided by 3' },
  };
  const c = map[preset] || map.add;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="152" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="800">{c.desc}</text>
      <text x="320" y="210" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="900">{c.expr} = {evalExpr(c.expr)}</text>
      <StatusPill x={320} y={42} text="p. 24 — Building & Evaluating Simple Expressions" tone="teal" width={348} />
      <NoteFooter text="Every arithmetic expression evaluates to a single number linked by “=”." y={346} />
    </LabCanvas>
  );
}

/* S02 — Same Value, Different Expressions */
export function Sim02SameValue({ preset = 't12' }) {
  const is12 = preset === 't12';
  const cards = is12 ? ['10 + 2', '15 − 3', '3 × 4', '24 ÷ 2'] : ['20 + 6', '30 − 4', '2 × 13', '52 ÷ 2'];
  const target = is12 ? 12 : 26;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <circle cx="320" cy="126" r="38" fill="#0f766e" />
      <text x="320" y="135" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900">{target}</text>
      <g transform="translate(64, 196)">
        {cards.map((expr, i) => (
          <g key={expr} transform={`translate(${i * 132}, 0)`}>
            <rect x="0" y="0" width="116" height="68" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
            <text x="58" y="34" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="900">{expr}</text>
            <text x="58" y="54" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="800">= {evalExpr(expr)} ✓</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={`pp. 24–25 — Four Expressions, One Value (${target})!`} tone="emerald" width={344} />
      <NoteFooter text="Equality compares numerical values, not visual appearance." y={346} />
    </LabCanvas>
  );
}

/* S03 — Balance the Equation */
export function Sim03Balance({ preset = 'bal', values = {} }) {
  const box = preset === 'off' ? 9 : values.box ?? 11;
  const lhs = 17;
  const rhs = box + 6;
  const tilt = Math.max(-14, Math.min(14, (rhs - lhs) * 2.5));
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <g transform="translate(320, 206)">
        <polygon points="0,-6 -24,62 24,62" fill="#475569" />
        <g transform={`rotate(${tilt})`}>
          <line x1="-180" y1="0" x2="180" y2="0" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <rect x="-226" y="-82" width="126" height="52" rx="10" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.4" />
          <text x="-163" y="-50" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">13 + 4 = {lhs}</text>
          <rect x="100" y="-82" width="126" height="52" rx="10" fill={lhs === rhs ? '#ecfdf5' : '#fff1f2'} stroke={lhs === rhs ? '#10b981' : '#e11d48'} strokeWidth="2.4" />
          <text x="163" y="-50" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">{box} + 6 = {rhs}</text>
        </g>
      </g>
      <StatusPill x={320} y={42} text={lhs === rhs ? 'BALANCED! □ = 11 Makes Both Sides 17!' : `Tilted: 17 vs ${rhs} (Try □ = 11)`} tone={lhs === rhs ? 'emerald' : 'amber'} width={344} />
      <NoteFooter text="Balance depends on evaluated values — try 8 × □ = 64 ÷ 2 (□ = 4) mentally!" y={346} />
    </LabCanvas>
  );
}

/* S04 — Expression Sorting & Comparison */
export function Sim04SortCompare({ preset = 'sorted' }) {
  const items = [
    ['120 ÷ 3', 40],
    ['67 − 20', 47],
    ['67 − 19', 48],
    ['5 × 11', 55],
    ['35 + 25', 60],
  ];
  const shown = preset === 'unsorted' ? [items[2], items[4], items[0], items[3], items[1]] : items;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <g transform="translate(56, 134)">
        {shown.map(([expr, val], i) => (
          <g key={expr} transform={`translate(${i * 108}, 0)`}>
            <rect x="0" y="0" width="96" height="84" rx="12" fill={preset === 'sorted' ? '#ecfdf5' : '#ffffff'} stroke={preset === 'sorted' ? '#10b981' : '#0284c7'} strokeWidth="2" />
            <text x="48" y="34" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="900">{expr}</text>
            <text x="48" y="62" textAnchor="middle" fill="#059669" fontSize="14" fontWeight="900">{preset === 'sorted' ? `= ${val}` : '?'}</text>
            {preset === 'sorted' && i < 4 && <text x="102" y="46" textAnchor="middle" fill="#0f766e" fontSize="15" fontWeight="900">&lt;</text>}
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="pp. 25–26 — Ordering Arithmetic Expressions by Value" tone="teal" width={356} />
      <NoteFooter text="120÷3 (40) < 67−20 (47) < 67−19 (48) < 5×11 (55) < 35+25 (60)." y={346} />
    </LabCanvas>
  );
}

/* S05 — Marble Collection Comparison */
export function Sim05MarbleCompare({ preset = 'add' }) {
  const isAdd = preset === 'add';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{isAdd ? '1023 + 125   vs   1022 + 128' : '113 − 25   vs   112 − 24'}</text>
      <text x="320" y="194" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="800">{isAdd ? 'Cancel shared (1022 + 125) → compare 1 vs 3' : 'Both shift by −1 → exact same gap!'}</text>
      <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="900">{isAdd ? '1148 < 1150 (by 2!)' : '88 = 88!'}</text>
      <StatusPill x={320} y={42} text="pp. 25–26 — Cancel Shared Parts to Compare Quickly!" tone="emerald" width={360} />
      <NoteFooter text="Small changes at the end tell you the winner without adding giant numbers." y={346} />
    </LabCanvas>
  );
}

/* S06 — Marble Bags & Operation Order */
export function Sim06MarbleBags({ preset = 'ok' }) {
  const ok = preset === 'ok';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={ok ? '#ecfdf5' : '#fff1f2'} stroke={ok ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
      <text x="320" y="146" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="800">30 loose marbles + 5 bags of 4 marbles</text>
      <text x="320" y="196" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">{ok ? '30 + (5 × 4) = 50 ✓' : '(30 + 5) × 4 = 140 ✗'}</text>
      <text x="320" y="236" textAnchor="middle" fill={ok ? '#059669' : '#be123c'} fontSize="14.5" fontWeight="900">{ok ? 'Multiply FIRST so 5 bags of 4 stay grouped!' : 'Wrong grouping turns 30 loose marbles into 30 bags!'}</text>
      <StatusPill x={320} y={42} text="pp. 26–27 — Why Multiplication Beats Addition" tone={ok ? 'emerald' : 'rose'} width={348} />
      <NoteFooter text="Standard convention evaluates × and ÷ before + and −." y={346} />
    </LabCanvas>
  );
}

/* S07 — Shopping Change & Brackets */
export function Sim07ShopChange({ preset = 'ok' }) {
  const ok = preset === 'ok';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={ok ? '#ecfdf5' : '#fff1f2'} stroke={ok ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
      <text x="320" y="146" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="800">Pay ₹100 for Biscuits (₹15) + Dal (₹56)</text>
      <text x="320" y="198" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{ok ? '100 − (15 + 56) = ₹29 ✓' : '100 − 15 + 56 = ₹141 ✗'}</text>
      <text x="320" y="236" textAnchor="middle" fill={ok ? '#059669' : '#be123c'} fontSize="14" fontWeight="800">{ok ? 'Total cost ₹71 subtracted from ₹100' : 'Missing brackets accidentally ADDED ₹56 back!'}</text>
      <StatusPill x={320} y={42} text="pp. 27, 35 — Grouping Total Cost With Brackets" tone={ok ? 'emerald' : 'rose'} width={348} />
      <NoteFooter text="Always bracket a combined sum when subtracting it from a payment." y={346} />
    </LabCanvas>
  );
}

/* S08 — Signed Term Highlighter */
export function Sim08SignedTerms({ preset = 'e1' }) {
  const cfg = preset === 'e1'
    ? { expr: '2 − 10 + 4 × 6', terms: ['+2', '−10', '+(4 × 6) = +24'], val: 16 }
    : { expr: '48 − 10 × 2 + 16 ÷ 2', terms: ['+48', '−(10 × 2) = −20', '+(16 ÷ 2) = +8'], val: 36 };
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <text x="320" y="128" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{cfg.expr} = {cfg.val}</text>
      <g transform="translate(64, 166)">
        {cfg.terms.map((t, i) => (
          <g key={t} transform={`translate(${i * 176}, 0)`}>
            <rect x="0" y="0" width="160" height="62" rx="12" fill={i === 1 ? '#fee2e2' : '#ccfbf1'} stroke={i === 1 ? '#e11d48' : '#0f766e'} strokeWidth="2" />
            <text x="80" y="36" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">{t}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="pp. 28–29 — Identifying Complete Signed Terms" tone="teal" width={348} />
      <NoteFooter text="Never split a product or quotient at internal signs — keep complete terms together!" y={346} />
    </LabCanvas>
  );
}

/* S09 — Integer Token Cancellation */
export function Sim09Tokens({ preset = 'm1' }) {
  const is1 = preset === 'm1';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{is1 ? '3 − 5 = 3 + (−5)' : '3 − (−2) = 3 + (+2)'}</text>
      <text x="320" y="196" textAnchor="middle" fill="#0284c7" fontSize="16" fontWeight="800">{is1 ? '3 zero-pairs cancel → 2 negative left!' : 'Remove 2 negatives via zero-pairs → 5 positive!'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">{is1 ? '= −2' : '= +5'}</text>
      <StatusPill x={320} y={42} text="pp. 28–30 — Subtracting Equals Adding the Opposite" tone="teal" width={360} />
      <NoteFooter text="Each (+1) + (−1) zero pair cancels without changing value." y={346} />
    </LabCanvas>
  );
}

/* S10 — Drone Movement & Swapping */
export function Sim10Drone({ preset = 'ab' }) {
  const isAb = preset === 'ab';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <line x1="120" y1="226" x2="520" y2="226" stroke="#334155" strokeWidth="3" />
      <text x="110" y="230" textAnchor="end" fill="#475569" fontSize="11" fontWeight="800">0 m</text>
      <circle cx="220" cy={isAb ? 106 : 266} r="10" fill="#0284c7" />
      <text x="220" y={isAb ? 90 : 292} textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="900">{isAb ? 'Step 1: +6 m' : 'Step 1: −4 m'}</text>
      <circle cx="420" cy="186" r="12" fill="#10b981" />
      <text x="420" y="166" textAnchor="middle" fill="#065f46" fontSize="14" fontWeight="900">Final: +2 m!</text>
      <StatusPill x={320} y={42} text="pp. 29–30 — Swapping Signed Terms Keeps Final Height (+2 m)!" tone="emerald" width={380} />
      <NoteFooter text="(+6) + (−4) = (−4) + (+6) = +2 m above the terrace." y={346} />
    </LabCanvas>
  );
}

/* S11 — Grouping Signed Terms */
export function Sim11Grouping({ preset = 'left' }) {
  const isL = preset === 'left';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{isL ? '(−7 + 10) + (−11)' : '−7 + (10 + (−11))'}</text>
      <text x="320" y="196" textAnchor="middle" fill="#0284c7" fontSize="20" fontWeight="800">{isL ? '= (+3) + (−11)' : '= −7 + (−1)'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">= −8 ✓</text>
      <StatusPill x={320} y={42} text="pp. 30–31 — Associativity of Signed Addition" tone="sky" width={344} />
      <NoteFooter text="Both groupings yield exact −8 (associativity applies to addition of signed terms!)." y={346} />
    </LabCanvas>
  );
}

/* S12 — Order Matters in Everyday Life */
export function Sim12OrderLife({ preset = 'socks' }) {
  const isHat = preset === 'hat';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={isHat ? '#ecfdf5' : '#fef3c7'} stroke={isHat ? '#10b981' : '#d97706'} strokeWidth="2.5" />
      <text x="320" y="152" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{isHat ? 'Hat + Shoes  =  Shoes + Hat' : 'Socks → Shoes  ≠  Shoes → Socks!'}</text>
      <text x="320" y="208" textAnchor="middle" fill={isHat ? '#059669' : '#b45309'} fontSize="16" fontWeight="800">
        {isHat ? 'Independent actions commute freely!' : 'Shoes over socks works; socks over shoes fails!'}
      </text>
      <StatusPill x={320} y={42} text="pp. 31–32 — Everyday Analogy for Order & Commutativity" tone={isHat ? 'emerald' : 'amber'} width={368} />
      <NoteFooter text="Analogy only — arithmetic commutativity applies specifically to signed addition & multiplication." y={346} />
    </LabCanvas>
  );
}
