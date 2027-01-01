// Class 7 Maths Part 1 Chapter 2 — Everyday Models & Removing Brackets I (S13–S24)
import { LabCanvas, ExprBackdrop, StatusPill, NoteFooter } from './ExprPrimitives';

/* S13 — Dosa Bill & Fixed Tip */
export function Sim13DosaBill({ preset = 'n4', values = {} }) {
  const n = preset === 'n7' ? 7 : values.n ?? 4;
  const total = n * 23 + 5;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="800">{n} dosa plates @ ₹23 + ONE fixed ₹5 tip</text>
      <text x="320" y="204" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">{n} × 23 + 5 = ₹{total}</text>
      <StatusPill x={320} y={42} text="p. 32 — Repeated Cost + Fixed Charge" tone="amber" width={316} />
      <NoteFooter text="Never multiply the fixed ₹5 tip by the number of diners!" y={346} />
    </LabCanvas>
  );
}

/* S14 — Fire in the Mountain Grouping Game */
export function Sim14FireMountain({ preset = 'g4' }) {
  const g = { g4: 4, g5: 5, g7: 7 }[preset] ?? 4;
  const q = Math.floor(33 / g);
  const r = 33 % g;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <g transform="translate(86, 120)">
        {Array.from({ length: q }, (_, i) => (
          <g key={i} transform={`translate(${(i % 4) * 116}, ${Math.floor(i / 4) * 58})`}>
            <rect x="0" y="0" width="102" height="44" rx="10" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
            <text x="51" y="27" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="900">Group ({g})</text>
          </g>
        ))}
      </g>
      <text x="320" y="280" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">33 = {q} × {g} + {r} leftovers</text>
      <StatusPill x={320} y={42} text={`pp. 32–33 — 33 Students in Groups of ${g}`} tone="teal" width={320} />
      <NoteFooter text="Leftover count is always nonnegative and strictly less than group size." y={346} />
    </LabCanvas>
  );
}

/* S15 — Rice Packet Packing */
export function Sim15RicePack({ preset = 'k100' }) {
  const kg = preset === 'k80' ? 80 : 100;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="800">4 existing packets + {kg} kg packed into 2 kg packets</text>
      <text x="320" y="206" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">4 + {kg} ÷ 2 = {4 + kg / 2} packets!</text>
      <StatusPill x={320} y={42} text="p. 33 — Division Forms an Independent Term" tone="teal" width={344} />
      <NoteFooter text="Division evaluates before addition: 4 + 50 = 54 packets." y={346} />
    </LabCanvas>
  );
}

/* S16 — Pay ₹432 in Different Ways */
export function Sim16Pay432({ preset = 'w1' }) {
  const is1 = preset === 'w1';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#065f46" fontSize="14" fontWeight="800">{is1 ? 'Option A: Using ₹100 Notes' : 'Option B: Using ₹50 & ₹5 Notes'}</text>
      <text x="320" y="198" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{is1 ? '4×100 + 20 + 10 + 2×1' : '8×50 + 10 + 4×5 + 2×1'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="24" fontWeight="900">= ₹432 ✓</text>
      <StatusPill x={320} y={42} text="p. 33 — Multiple Currency Expressions for ₹432" tone="emerald" width={356} />
      <NoteFooter text="Every combination of quantity × denomination totals exactly ₹432." y={346} />
    </LabCanvas>
  );
}

/* S17 — Coloured Square Arrangement */
export function Sim17Squares({ preset = 'a13' }) {
  const is13 = preset === 'a13';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={is13 ? '#e0f2fe' : '#fef3c7'} stroke={is13 ? '#0284c7' : '#d97706'} strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">{is13 ? '5 × 2 + 3 = 13' : '2 × (5 + 3) = 16'}</text>
      <text x="320" y="206" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="800">
        {is13 ? 'Two groups of 5 squares + 3 loose extra squares' : 'Two complete groups, EACH containing 5 + 3 squares'}
      </text>
      <StatusPill x={320} y={42} text="pp. 33–34 — Visual Meaning of Brackets" tone={is13 ? 'sky' : 'amber'} width={332} />
      <NoteFooter text="Brackets decide whether the 3 extra squares are repeated in every group!" y={346} />
    </LabCanvas>
  );
}

/* S18 — Everyday Expression Stories */
export function Sim18Stories({ preset = 'coins' }) {
  const map = {
    coins: { title: 'Gold Coins Story', expr: '2 × 100 + 100 ÷ 2', val: '250 coins' },
    metro: { title: 'Metro Ticket Bill', expr: '4 × 40 + 3 × 20', val: '₹220' },
    grp: { title: '2 Groups of 3 Adults', expr: '2 × 3 × 40', val: '₹240' },
  };
  const c = map[preset] || map.coins;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="800">{c.title}</text>
      <text x="320" y="196" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{c.expr}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="24" fontWeight="900">= {c.val}</text>
      <StatusPill x={320} y={42} text="pp. 34–35 — Turning Everyday Stories into Expressions" tone="teal" width={360} />
      <NoteFooter text="Keep units consistent across every term in the expression." y={346} />
    </LabCanvas>
  );
}

/* S19 — Subtract a Sum */
export function Sim19SubSum({ preset = 'p200' }) {
  const is200 = preset === 'p200';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{is200 ? '200 − (40 + 3)' : '100 − (15 + 56)'}</text>
      <text x="320" y="194" textAnchor="middle" fill="#be123c" fontSize="20" fontWeight="800">{is200 ? '= 200 − 40 − 3' : '= 100 − 15 − 56'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">{is200 ? '= 157' : '= 29'}</text>
      <StatusPill x={320} y={42} text="pp. 35–36 — Subtracting a Sum Flips Both Signs" tone="rose" width={356} />
      <NoteFooter text="Negate EVERY additive term inside brackets preceded by minus." y={346} />
    </LabCanvas>
  );
}

/* S20 — Subtract a Difference */
export function Sim20SubDiff({ preset = 'p500' }) {
  const is500 = preset === 'p500';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{is500 ? '500 − (250 − 100)' : '14 − (12 − 10)'}</text>
      <text x="320" y="194" textAnchor="middle" fill="#b45309" fontSize="20" fontWeight="800">{is500 ? '= 500 − 250 + 100' : '= 14 − 12 + 10'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">{is500 ? '= 350' : '= 12'}</text>
      <StatusPill x={320} y={42} text="p. 36 — Subtracting a Negative Restores Value (+b)" tone="amber" width={356} />
      <NoteFooter text="Removing 250 and restoring 100 is identical to removing 150!" y={346} />
    </LabCanvas>
  );
}

/* S21 — Add a Bracketed Expression */
export function Sim21AddBracket({ preset = 'plus' }) {
  const isPlus = preset === 'plus';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={isPlus ? '#ecfdf5' : '#fff1f2'} stroke={isPlus ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{isPlus ? '28 + (35 − 10)' : '28 − (35 − 10)'}</text>
      <text x="320" y="194" textAnchor="middle" fill="#334155" fontSize="20" fontWeight="800">{isPlus ? '= 28 + 35 − 10  (signs stay!)' : '= 28 − 35 + 10  (signs flip!)'}</text>
      <text x="320" y="238" textAnchor="middle" fill={isPlus ? '#059669' : '#be123c'} fontSize="26" fontWeight="900">{isPlus ? '= 53' : '= 3'}</text>
      <StatusPill x={320} y={42} text="pp. 36–37 — Plus Brackets Keep Signs Unchanged" tone={isPlus ? 'emerald' : 'rose'} width={356} />
      <NoteFooter text="Compare + before brackets vs − before brackets on the exact same inside terms." y={346} />
    </LabCanvas>
  );
}

/* S22 — Tinker the Terms I */
export function Sim22TinkerI({ preset = 'base' }) {
  const map = {
    base: ['53 − 16', 37, 'Starting expression'],
    u1: ['54 − 16', 38, '+1 to first term → +1 total'],
    u2: ['53 − 15', 38, '−1 to subtracted amount → +1 total'],
    d1: ['52 − 16', 36, '−1 to first term → −1 total'],
  };
  const [expr, val, note] = map[preset] || map.base;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="152" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800">{note}</text>
      <text x="320" y="212" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="900">{expr} = {val}</text>
      <StatusPill x={320} y={42} text="pp. 36–38 — How Nudging Signed Terms Shifts Total" tone="sky" width={356} />
      <NoteFooter text="Compensating changes (54 − 17 = 53 − 16 = 37) leave the result unchanged!" y={346} />
    </LabCanvas>
  );
}

/* S23 — Bracket Placement Workshop */
export function Sim23BracketPlace({ preset = 'b' }) {
  const map = {
    a: ['34 − 9 + 12', 37, 'Evaluated left-to-right: 25 + 12'],
    b: ['34 − (9 + 12)', 13, 'Bracket groups sum: 34 − 21'],
    c: ['3 − (5 − 2)', 0, 'Inner bracket first: 3 − 3'],
  };
  const [expr, val, note] = map[preset] || map.b;
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="152" textAnchor="middle" fill="#475569" fontSize="14.5" fontWeight="800">{note}</text>
      <text x="320" y="210" textAnchor="middle" fill="#0f172a" fontSize="32" fontWeight="900">{expr} = {val}</text>
      <StatusPill x={320} y={42} text="pp. 37–38 — Moving Brackets Changes Evaluation" tone="teal" width={348} />
      <NoteFooter text="Try making 34 from 56 − 14 − 8 mentally: 56 − (14 + 8) = 34!" y={346} />
    </LabCanvas>
  );
}

/* S24 — Mental Subtraction Shortcut */
export function Sim24MentalSub({ preset = 's9' }) {
  const is9 = preset === 's9';
  return (
    <LabCanvas showBench={false}>
      <ExprBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{is9 ? '36 − 9 = 36 − (10 − 1)' : '55 − 8 = 55 − (10 − 2)'}</text>
      <text x="320" y="196" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="800">{is9 ? '= 36 − 10 + 1 = 27' : '= 55 − 10 + 2 = 47'}</text>
      <StatusPill x={320} y={42} text="p. 38 — Round-Ten Jump + Bounce Back!" tone="emerald" width={320} />
      <NoteFooter text="Subtracting 10 overshoots by 1 (for 9) or 2 (for 8), so add it right back!" y={346} />
    </LabCanvas>
  );
}
