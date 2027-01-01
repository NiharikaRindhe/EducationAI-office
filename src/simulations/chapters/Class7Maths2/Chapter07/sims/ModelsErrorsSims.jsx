// Class 7 Maths Part 2 Chapter 7 — Word Models, Chains, Puzzles & Mistake Debugger (S11–S20)
import { LabCanvas, AlgBackdrop, StatusPill, NoteFooter } from './AlgPrimitives';

/* S11 — Madhubanti's Snack Party (Ex 8) */
export function Sim11SnackParty({ preset = 'mahesh' }) {
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(64, 140)">
        <rect x="0" y="0" width="52" height="54" rx="6" fill="#64748b" />
        <text x="26" y="32" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">₹50</text>
        <rect x="56" y="0" width="128" height="54" rx="6" fill="#0284c7" />
        <text x="120" y="32" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="900">5 Family = ₹125</text>
        <rect x="188" y="0" width="324" height="54" rx="6" fill="#0f766e" />
        <text x="350" y="32" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="900">13 Friends × ₹25 = ₹325</text>
      </g>
      <text x="320" y="246" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">
        {preset === 'mahesh' ? 'Mahesh: 25p + 50 = 500 → p = 18 total → 18 − 5 = 13 friends!' : 'Srikanth: 25(f + 5) = 450 → f + 5 = 18 → f = 13 friends!'}
      </text>
      <StatusPill x={320} y={42} text="Ex 8 — ₹500 Party Budget Yields 13 Friends" tone="emerald" width={344} />
      <NoteFooter text="Different unknowns (total people p vs friends f) always agree on the real answer." y={346} />
    </LabCanvas>
  );
}

/* S12 — Jahnavi & Sunita Savings Crossover Graph */
export function Sim12SavingsGraph({ preset = 'm7', values = {} }) {
  const m = preset === 'm0' ? 0 : preset === 'm12' ? 12 : values.m ?? 7;
  const J = (t) => 4000 + 650 * t;
  const S = (t) => 5050 + 500 * t;
  const toX = (t) => 76 + (t / 12) * 488;
  const toY = (rs) => 262 - ((rs - 3500) / 9000) * 166;
  const jPts = Array.from({ length: 13 }, (_, t) => `${toX(t)},${toY(J(t))}`).join(' ');
  const sPts = Array.from({ length: 13 }, (_, t) => `${toX(t)},${toY(S(t))}`).join(' ');
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <polyline points={jPts} fill="none" stroke="#0f766e" strokeWidth="3" />
      <polyline points={sPts} fill="none" stroke="#d97706" strokeWidth="3" />
      <circle cx={toX(7)} cy={toY(8550)} r="7" fill="#e11d48" />
      <text x={toX(7)} y={toY(8550) - 12} textAnchor="middle" fill="#be123c" fontSize="10.5" fontWeight="900">(7, ₹8,550)</text>
      <line x1={toX(m)} y1="86" x2={toX(m)} y2="262" stroke="#64748b" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="76" y1="262" x2="564" y2="262" stroke="#475569" strokeWidth="2" />
      <text x="320" y="302" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="900">
        Month {m}: Jahnavi = ₹{J(m).toLocaleString('en-IN')}  •  Sunita = ₹{S(m).toLocaleString('en-IN')}
      </text>
      <StatusPill x={320} y={42} text="Ex 9 — Savings Meet Exactly at Month 7 (₹8,550)!" tone="teal" width={356} />
      <NoteFooter text="Closing a ₹1,050 deficit by ₹150/month takes 1,050 ÷ 150 = 7 months." y={346} />
    </LabCanvas>
  );
}

/* S13 — Three Paths to Solve 28(x + 4) + 300 = 1000 */
export function Sim13ThreePaths({ preset = 'p1' }) {
  const paths = {
    p1: ['28(x + 4) + 300 = 1000', '28(x + 4) = 700   (−300)', 'x + 4 = 25   (÷28)', 'x = 21 ✓  (cleanest!)'],
    p2: ['28(x + 4) + 300 = 1000', '7(x + 4) + 75 = 250   (÷4 all terms)', '7(x + 4) = 175   (−75)', 'x + 4 = 25 → x = 21 ✓'],
    p3: ['28(x + 4) + 300 = 1000', '28x + 112 + 300 = 1000   (expand)', '28x = 588   (−412)', 'x = 588 / 28 = 21 ✓'],
  }[preset] || [];
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(86, 92)">
        {paths.map((l, i) => (
          <g key={i} transform={`translate(0, ${i * 54})`}>
            <rect x="0" y="0" width="468" height="42" rx="10" fill={i === 3 ? '#ecfdf5' : '#ffffff'} stroke={i === 3 ? '#10b981' : '#cbd5e1'} strokeWidth="2" />
            <text x="234" y="26" textAnchor="middle" fill={i === 3 ? '#065f46' : '#0f172a'} fontSize="14.5" fontWeight="900">{l}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="Ex 10 — All Three Valid Paths Converge on x = 21!" tone="emerald" width={356} />
      <NoteFooter text="Spotting structure first (Strategy 1) keeps intermediate arithmetic smallest." y={346} />
    </LabCanvas>
  );
}

/* S14 — Riyaz's Number Trick Pipeline */
export function Sim14RiyazPipeline({ preset = 'fwd' }) {
  const stages = preset === 'fwd' ? ['x', 'x − 3', '4(x − 3)', '4x − 4 = 24'] : ['24', '16 (−8)', '4 (÷4)', 'x = 7 (+3)'];
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(56, 150)">
        {stages.map((txt, i) => (
          <g key={i} transform={`translate(${i * 134}, 0)`}>
            <rect x="0" y="0" width="118" height="68" rx="12" fill={preset === 'rev' ? '#ecfdf5' : '#e0f2fe'} stroke={preset === 'rev' ? '#10b981' : '#0284c7'} strokeWidth="2.2" />
            <text x="59" y="40" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="900">{txt}</text>
            {i < 3 && <text x="126" y="40" textAnchor="middle" fill="#64748b" fontSize="16" fontWeight="900">→</text>}
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={preset === 'rev' ? 'LIFO Reverse Pipeline Recovers x = 7!' : 'Ex 11 — Forward Symbolic Pipeline (4x − 4)'} tone={preset === 'rev' ? 'emerald' : 'sky'} width={344} />
      <NoteFooter text="Reversing any chain undoes the LAST operation first: −8, then ÷4, then +3." y={346} />
    </LabCanvas>
  );
}

/* S15 — Ramesh & Suresh Bar-Model */
export function Sim15BarModel({ preset = 'ex12' }) {
  const isEx12 = preset === 'ex12';
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      {isEx12 ? (
        <g transform="translate(86, 114)">
          <text x="0" y="18" fill="#0f172a" fontSize="12.5" fontWeight="900">Suresh (y = 15)</text>
          <rect x="130" y="0" width="110" height="36" rx="8" fill="#0284c7" />
          <text x="0" y="76" fill="#0f172a" fontSize="12.5" fontWeight="900">Ramesh (y + 30 = 45)</text>
          <rect x="130" y="58" width="110" height="36" rx="8" fill="#0284c7" />
          <rect x="244" y="58" width="180" height="36" rx="8" fill="#f59e0b" />
          <text x="334" y="81" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">+30 extra</text>
          <text x="234" y="148" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">2y + 30 = 60 → 2y = 30 → y = 15, x = 45!</text>
        </g>
      ) : (
        <g transform="translate(86, 114)">
          <text x="0" y="18" fill="#0f172a" fontSize="12.5" fontWeight="900">Smaller (y = 19)</text>
          <rect x="130" y="0" width="84" height="36" rx="8" fill="#0f766e" />
          <text x="0" y="76" fill="#0f172a" fontSize="12.5" fontWeight="900">Larger (3y = 57)</text>
          <rect x="130" y="58" width="256" height="36" rx="8" fill="#14b8a6" />
          <text x="234" y="148" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">y + 3y = 76 → 4y = 76 → y = 19, 3y = 57!</text>
        </g>
      )}
      <StatusPill x={320} y={42} text={isEx12 ? 'Ex 12 — Slice Overhang +30 to Solve 2 Unknowns!' : 'p. 187 Q7 — Expressing 2 Unknowns Using 1 Variable'} tone="teal" width={360} />
      <NoteFooter text="Substitution turns two linked unknowns into one simple linear equation." y={346} />
    </LabCanvas>
  );
}

/* S16 — Equation-Chain Generator */
export function Sim16EqChain({ preset = 'y5' }) {
  const chains = {
    y5: ['y = 5', '3y = 15  (×3)', '3y + 6 = 21  (+6)', 'y + 2 = 7  (÷3)', 'y = 5  (−2)'],
    xm2: ['x = −2', '4x = −8  (×4)', '4x + 5 = −3  (+5)', '4x + 5 = x − 1  (equiv.)', 'Check x = −2: −3 = −3 ✓'],
    u6: ['u = 6', '2u = 12  (×2)', '2u − 5 = 7  (−5)', '2(u − 1) = 10  (check u=6)', 'Check u = 6: 10 = 10 ✓'],
  };
  const list = chains[preset] || chains.y5;
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(86, 86)">
        {list.map((t, i) => (
          <g key={i} transform={`translate(0, ${i * 46})`}>
            <rect x="0" y="0" width="468" height="36" rx="8" fill={i === 0 ? '#ccfbf1' : '#ffffff'} stroke={i === 0 ? '#0f766e' : '#cbd5e1'} strokeWidth="1.8" />
            <text x="234" y="23" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="900">{t}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="pp. 179–181 — Equivalent Equation Chains" tone="teal" width={332} />
      <NoteFooter text="Note on x=−2: 4(−2)+5 = −3 = (−2)−1 — exact equivalence preserved!" y={346} />
    </LabCanvas>
  );
}

/* S17 — Real-Life Story Builder */
export function Sim17StoryBuilder({ preset = 'snack' }) {
  const isSnack = preset === 'snack';
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="2.4" />
      <text x="320" y="146" textAnchor="middle" fill="#0284c7" fontSize="22" fontWeight="900" fontFamily="ui-monospace, monospace">{isSnack ? '100x + 75 = 250' : '800 + 20k = 2200'}</text>
      <text x="320" y="190" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="800">
        {isSnack ? 'Fixed Fee = ₹75  •  100 items @ ₹x each  •  Total = ₹250' : 'Fixed Daily Fee = ₹800  •  ₹20 per km  •  Total = ₹2,200'}
      </text>
      <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="900">{isSnack ? 'x = ₹1.75 per item!' : 'k = 70 km travelled!'}</text>
      <StatusPill x={320} y={42} text={isSnack ? 'Ex 13 — Fixed Fee + Variable Unit Cost' : 'p. 186 Q6 — Taxi Fare Linear Model'} tone="sky" width={332} />
      <NoteFooter text="Additive constants model fixed fees; coefficients model per-unit rates." y={346} />
    </LabCanvas>
  );
}

/* S18 — Brick, Giraffe, Quarter-Number & 3-Digit Puzzles */
export function Sim18ClassicPuzzles({ preset = 'brick' }) {
  const map = {
    brick: { eq: 'b = 1 + b/2  ⇒  b/2 = 1', ans: 'Brick = 2 kg!' },
    giraffe: { eq: 'g = 2.5 + g/2  ⇒  g/2 = 2.5', ans: 'Giraffe = 5 m!' },
    qtr: { eq: 'n/4 + 9 = n  ⇒  3n/4 = 9', ans: 'Number n = 12!' },
    d3: { eq: '(d − 3) + d + (d + 3) = 15  ⇒  3d = 15', ans: 'd = 5 → Digits: 2, 5, 8 (258!)' },
  };
  const c = map[preset] || map.brick;
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#fefce8" stroke="#d97706" strokeWidth="2.4" />
      <text x="320" y="160" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{c.eq}</text>
      <text x="320" y="220" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">{c.ans}</text>
      <StatusPill x={320} y={42} text="pp. 181 & 188 — Classic Self-Referential Algebra Puzzles" tone="amber" width={368} />
      <NoteFooter text="Remove the matching half from both sides to isolate the unknown cleanly." y={346} />
    </LabCanvas>
  );
}

/* S19 — Mind the Mistake Cases 1–5 */
export function Sim19Mistakes15({ preset = 'c1' }) {
  const cases = {
    c1: { eq: '4x + 6 = 10', bad: '4x = 10 + 6 = 16 (wrong sign!)', good: '4x = 10 − 6 = 4 → x = 1' },
    c2: { eq: '7 − 8z = 5', bad: '−8z = −2 → z = 4 (flipped!)', good: 'z = (−2)/(−8) = 1/4' },
    c3: { eq: '2v − 4 = 6', bad: 'v − 4 = 3 → v = 7 (partial ÷2!)', good: '2v = 10 → v = 5' },
    c4: { eq: '5z + 2 = 3z − 4', bad: '8z = −2 → z = −1/4 (added 3z!)', good: '2z = −6 → z = −3' },
    c5: { eq: '15w − 4w = 26', bad: '11w = 26 → w = 2 (rounded!)', good: 'Exact w = 26/11' },
  };
  const c = cases[preset] || cases.c1;
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(76, 98)">
        <rect x="0" y="0" width="488" height="44" rx="10" fill="#f1f5f9" stroke="#94a3b8" />
        <text x="244" y="28" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">{c.eq}</text>
        <rect x="0" y="60" width="488" height="52" rx="10" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
        <text x="244" y="92" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="900">✗ Mistake: {c.bad}</text>
        <rect x="0" y="128" width="488" height="52" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
        <text x="244" y="160" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="900">✓ Fix: {c.good}</text>
      </g>
      <StatusPill x={320} y={42} text="p. 181 — Mind the Mistake, Mend the Mistake (Cases 1–5)" tone="rose" width={368} />
      <NoteFooter text="Substitute the final answer back into the ORIGINAL equation to expose any slip!" y={346} />
    </LabCanvas>
  );
}

/* S20 — Mind the Mistake Cases 6–9 & Q11 */
export function Sim20Mistakes69({ preset = 'c8' }) {
  const cases = {
    c6: { eq: '3x + 1 = −12', bad: 'x + 1 = −4 (didn’t divide +1 by 3!)', good: '3x = −13 → x = −13/3' },
    c8: { eq: '−2(3 − 4x) = 14', bad: '−6 − 8x = 14 (forgot − × − = +!)', good: '−6 + 8x = 14 → 8x = 20 → x = 2.5' },
    q11b: { eq: '14y + 24 = 36', bad: 'No mistake — this step IS valid!', good: '14y = 12 → y = 6/7 ✓' },
    q11c: { eq: '−5x = 3', bad: 'x = −5/3 (inverted fraction!)', good: 'x = −3/5' },
  };
  const c = cases[preset] || cases.c8;
  const isValid = preset === 'q11b';
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(76, 98)">
        <rect x="0" y="0" width="488" height="44" rx="10" fill="#f1f5f9" stroke="#94a3b8" />
        <text x="244" y="28" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">{c.eq}</text>
        <rect x="0" y="60" width="488" height="52" rx="10" fill={isValid ? '#ecfdf5' : '#fff1f2'} stroke={isValid ? '#10b981' : '#e11d48'} strokeWidth="2" />
        <text x="244" y="92" textAnchor="middle" fill={isValid ? '#065f46' : '#be123c'} fontSize="14.5" fontWeight="900">{isValid ? '✓ ' : '✗ '}{c.bad}</text>
        <rect x="0" y="128" width="488" height="52" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
        <text x="244" y="160" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="900">✓ Correct: {c.good}</text>
      </g>
      <StatusPill x={320} y={42} text="pp. 182 & 187 — Bracket, Distribution & Division Checks" tone={isValid ? 'emerald' : 'rose'} width={368} />
      <NoteFooter text="Division and negative multiplication MUST apply to every term in brackets." y={346} />
    </LabCanvas>
  );
}
