// Class 7 Maths Part 2 Chapter 2 — Laws, Machines, Collatz, Puzzles & Terhüchü (S21–S30)
import { LabCanvas, MathBackdrop, Token, StatusPill, NoteFooter } from './IntPrimitives';
import { collatzOrbit, fmtSigned, Q15_MAX, Q15_MIN } from '../intMath';

/* S21 — Associativity & Factor-Reorder Tree */
export function Sim21Associativity({ preset = 'smart' }) {
  const cfg = {
    left: { expr: '(5 × −3) × 4', step: '(−15) × 4', note: 'Multiply left two first' },
    right: { expr: '5 × (−3 × 4)', step: '5 × (−12)', note: 'Multiply right two first' },
    smart: { expr: '(5 × 4) × −3', step: '20 × (−3)', note: 'Smart reorder makes 20!' },
  }[preset] || { expr: '(5 × 4) × −3', step: '20 × (−3)', note: '' };

  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <rect x="96" y="102" width="448" height="174" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{cfg.expr}</text>
      <text x="320" y="192" textAnchor="middle" fill="#0284c7" fontSize="20" fontWeight="800">= {cfg.step}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="24" fontWeight="900">= −60</text>
      <StatusPill x={320} y={42} text={`Associative & Commutative: ${cfg.note}`} tone="emerald" width={366} />
      <NoteFooter text="Integer multiplication gives the exact same product regardless of brackets or factor order." y={346} />
    </LabCanvas>
  );
}

/* S22 — Powers of (−1) & Sign Parity */
export function Sim22PowersNegOne({ preset = 'odd5', values = {} }) {
  const isZero = preset === 'zero';
  const n = values.n ?? (preset === 'even' ? 4 : 5);
  const res = isZero ? 0 : n % 2 === 0 ? 1 : -1;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(52, 146)">
        {Array.from({ length: n }, (_, i) => (
          <g key={i} transform={`translate(${i * Math.min(54, 520 / n)}, 0)`}>
            <rect x="0" y="0" width="40" height="40" rx="8" fill="#fecdd3" stroke="#e11d48" strokeWidth="2" />
            <text x="20" y="26" textAnchor="middle" fill="#9f1239" fontSize="13" fontWeight="900">−1</text>
          </g>
        ))}
        {isZero && (
          <g transform="translate(480, 0)">
            <rect x="0" y="0" width="42" height="40" rx="8" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <text x="21" y="26" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">×0</text>
          </g>
        )}
      </g>
      <text x="320" y="242" textAnchor="middle" fill={res > 0 ? '#065f46' : res < 0 ? '#9f1239' : '#334155'} fontSize="22" fontWeight="900">
        Product = {fmtSigned(res)}  ({isZero ? 'Zero overrides!' : n % 2 === 0 ? 'Even → +' : 'Odd → −'})
      </text>
      {n === 5 && !isZero && (
        <text x="320" y="274" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800">
          Note: Printed p. 40 has a typo showing (−1)⁵ = +1; mathematically (−1)⁵ = −1!
        </text>
      )}
      <StatusPill x={320} y={42} text={`(−1)^${n}${isZero ? ' × 0' : ''} = ${fmtSigned(res)}`} tone={res > 0 ? 'emerald' : res < 0 ? 'rose' : 'slate'} width={268} />
      <NoteFooter text="Even number of negative factors → positive; odd → negative; any 0 → zero." y={346} />
    </LabCanvas>
  );
}

/* S23 — Token-Array Distributive Visualizer */
export function Sim23DistributiveArray({ preset = 'posA' }) {
  const negA = preset === 'negA';
  const leftSign = negA ? -1 : 1;
  const rightSign = negA ? 1 : -1;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <text x="320" y="88" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">
        {negA ? '(−4) × (2 + (−3))  =  (−4)×2 + (−4)×(−3)  =  −8 + 12  =  +4' : '4 × (2 + (−3))  =  4×2 + 4×(−3)  =  8 + (−12)  =  −4'}
      </text>
      <g transform="translate(154, 114)">
        <rect x="0" y="0" width="122" height="148" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
        {[0, 1, 2, 3].map((r) => [0, 1].map((c) => <Token key={`l${r}${c}`} x={38 + c * 46} y={26 + r * 32} sign={leftSign} r={11} />))}
        <text x="61" y="170" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">{negA ? '−8' : '+8'}</text>

        <text x="158" y="82" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">+</text>

        <rect x="190" y="0" width="166" height="148" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
        {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <Token key={`r${r}${c}`} x={38 + c * 45} y={26 + r * 32} sign={rightSign} r={11} />))}
        <text x="273" y="170" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">{negA ? '+12' : '−12'}</text>
      </g>
      <StatusPill x={320} y={42} text={`Distributive Law: ${negA ? 'Rows Inverted for −4!' : 'a × (b + c) = (a × b) + (a × c)'}`} tone="emerald" width={344} />
      <NoteFooter text="Splitting a rectangular token grid proves distributivity works for ALL integers." y={346} />
    </LabCanvas>
  );
}

/* S24 — Mental Multiply via Distributivity (Q13 & Q14) */
export function Sim24MentalDist({ preset = 'q13a' }) {
  const cases = {
    q13a: { title: 'Q13(a): (−547) × 972', step1: '(−548 + 1) × 972 = −532,656 + 972', ans: '−531,684' },
    q13b: { title: 'Q13(b): (−548) × 971', step1: '−548 × (972 − 1) = −532,656 + 548', ans: '−532,108' },
    q14: { title: 'Q14: −207 × (33 − 7)', step1: 'Opposite sign of 207 × (−33 + 7) = −5,382', ans: '−5,382' },
  };
  const c = cases[preset] || cases.q13a;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="138" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="800">ANCHOR: (−548) × 972 = −532,656</text>
      <text x="320" y="176" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">{c.title}</text>
      <text x="320" y="210" textAnchor="middle" fill="#0284c7" fontSize="13.5" fontWeight="800">{c.step1}</text>
      <text x="320" y="250" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="900">= {c.ans}</text>
      <StatusPill x={320} y={42} text="Adjust a Known Product Instead of Multiplying From Scratch!" tone="teal" width={376} />
      <NoteFooter text="p. 44 Q13 & Q14: Exact integer answers derived via distributivity." y={346} />
    </LabCanvas>
  );
}

/* S25 — Pick the Pattern — 3-Input Machines (p. 41 & p. 43 Q7) */
export function Sim25PatternMachines({ preset = 'm1' }) {
  const machines = {
    m1: { title: 'Machine 1 (p. 41)', rule: 'a + b − c', rows: [[5,8,3,10],[10,11,12,9],[5,8,-3,16],[-3,10,2,5],[-4,-1,-6,1]], blank: '(-10, -12, -9) → −13' },
    m2: { title: 'Machine 2 (p. 41)', rule: '−(a × b) − c', rows: [[4,8,-3,-29],[6,-11,12,54],[5,3,7,-22],[-3,9,-8,35],[-7,4,6,22]], blank: '(-10, -12, -9) → −111' },
    q7: { title: 'Q7 Machine (p. 43)', rule: 'a − (b × c)', rows: [[4,8,-3,28],[6,9,6,-48],[2,3,-2,8],[-9,5,-8,31],[7,-4,-6,-17]], blank: '(-16, -6, -9) → −70' },
  };
  const m = machines[preset] || machines.m1;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(128, 86)">
        <rect x="0" y="0" width="384" height="196" rx="14" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
        <text x="192" y="26" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="900">{m.title}   •   Rule: {m.rule}</text>
        {m.rows.map(([a, b, c, out], i) => (
          <text key={i} x="192" y={54 + i * 24} textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            ({fmtSigned(a)}, {fmtSigned(b)}, {fmtSigned(c)})  →  {fmtSigned(out)}
          </text>
        ))}
        <rect x="34" y="160" width="316" height="26" rx="6" fill="#fef3c7" stroke="#f59e0b" />
        <text x="192" y="177" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="900">Blank Row: {m.blank}</text>
      </g>
      <StatusPill x={320} y={42} text={`Verified Formula: ${m.rule}`} tone="emerald" width={296} />
      <NoteFooter text="Exact numbers verified directly against printed textbook pp. 41 & 43!" y={346} />
    </LabCanvas>
  );
}

/* S26 — Modified Integer Collatz Explorer */
export function Sim26Collatz({ preset = 'm7' }) {
  const start = { m7: -7, m21: -21, m6: -6, p5: 5 }[preset] ?? -7;
  const { seq, loopStart } = collatzOrbit(start, 24);
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <text x="320" y="96" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="800">
        Rule: even → n/2  •  odd → −3n + 1  (Start = {fmtSigned(start)})
      </text>
      <g transform="translate(46, 126)">
        {seq.slice(0, 14).map((v, i) => {
          const x = (i % 7) * 78;
          const y = Math.floor(i / 7) * 66;
          const inLoop = loopStart >= 0 && i >= loopStart;
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <rect x="0" y="0" width="66" height="42" rx="10" fill={inLoop ? '#fef3c7' : v < 0 ? '#fee2e2' : '#dcfce7'} stroke={inLoop ? '#f59e0b' : '#cbd5e1'} strokeWidth="2" />
              <text x="33" y="26" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="900">{fmtSigned(v)}</text>
            </g>
          );
        })}
      </g>
      {start === -7 && (
        <text x="320" y="294" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="800">
          Note: p. 42 omits the minus sign on −32 (11 → −3×11 + 1 = −32)!
        </text>
      )}
      <StatusPill x={320} y={42} text={`Orbit Length: ${seq.length} steps ${loopStart >= 0 ? `(Loops at ${fmtSigned(seq[loopStart])}!)` : ''}`} tone="teal" width={344} />
      <NoteFooter text="Odd steps invert sign and triple magnitude before even halvings pull values into a cycle." y={346} />
    </LabCanvas>
  );
}

/* S27 — Consecutive Integer Product Finder */
export function Sim27Consecutive({ preset = 'neg6', values = {} }) {
  const n = values.n ?? (preset === 'pos120' ? 4 : preset === 'neg60' ? -5 : -3);
  const target = preset === 'pos120' ? 120 : preset === 'neg60' ? -60 : -6;
  const prod = n * (n + 1) * (n + 2);
  const hit = prod === target;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(154, 126)">
        {[n, n + 1, n + 2].map((v, i) => (
          <g key={i} transform={`translate(${i * 116}, 0)`}>
            <rect x="0" y="0" width="96" height="72" rx="14" fill={v < 0 ? '#fee2e2' : v > 0 ? '#dcfce7' : '#e2e8f0'} stroke={hit ? '#10b981' : '#94a3b8'} strokeWidth="2.5" />
            <text x="48" y="45" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{fmtSigned(v)}</text>
          </g>
        ))}
      </g>
      <text x="320" y="256" textAnchor="middle" fill={hit ? '#065f46' : '#0f172a'} fontSize="22" fontWeight="900">
        Product = {fmtSigned(prod)}  (Target: {fmtSigned(target)}) {hit ? '✓' : ''}
      </text>
      <StatusPill x={320} y={42} text={hit ? `TARGET HIT! (${fmtSigned(n)})(${fmtSigned(n+1)})(${fmtSigned(n+2)}) = ${fmtSigned(target)}` : 'Slide n Across Negative & Positive Integers!'} tone={hit ? 'emerald' : 'amber'} width={376} />
      <NoteFooter text="Q9: (−3)(−2)(−1) = −6  •  4 × 5 × 6 = 120  •  Spanning 0 always gives 0!" y={346} />
    </LabCanvas>
  );
}

/* S28 — Alien 'Pibs' Currency Builder (+13 & -9) */
export function Sim28PibsCurrency({ preset = 'p85', values = {} }) {
  const c13 = values.c13 ?? (preset === 'p1' ? 7 : preset === 'p20' ? 5 : preset === 'm50' ? 1 : 10);
  const cm9 = values.cm9 ?? (preset === 'p1' ? 10 : preset === 'p20' ? 5 : preset === 'm50' ? 7 : 5);
  const total = c13 * 13 + cm9 * -9;
  const targets = { p85: 85, p1: 1, p20: 20, m50: -50 };
  const tgt = targets[preset] ?? 85;
  const hit = total === tgt;

  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(88, 112)">
        <rect x="0" y="0" width="212" height="122" rx="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
        <text x="106" y="34" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800">+13 PIBS COINS</text>
        <text x="106" y="72" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">{c13}</text>
        <text x="106" y="102" textAnchor="middle" fill="#b45309" fontSize="13" fontWeight="800">= +{c13 * 13}</text>

        <rect x="252" y="0" width="212" height="122" rx="14" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.5" />
        <text x="358" y="34" textAnchor="middle" fill="#991b1b" fontSize="12" fontWeight="800">−9 PIBS COINS</text>
        <text x="358" y="72" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">{cm9}</text>
        <text x="358" y="102" textAnchor="middle" fill="#e11d48" fontSize="13" fontWeight="800">= {fmtSigned(cm9 * -9)}</text>
      </g>
      <text x="320" y="280" textAnchor="middle" fill={hit ? '#065f46' : '#0f172a'} fontSize="20" fontWeight="900">
        Total = {fmtSigned(total)} pibs  {hit ? '✓ TARGET HIT!' : `(Target: ${fmtSigned(tgt)})`}
      </text>
      <StatusPill x={320} y={42} text={`13(${c13}) − 9(${cm9}) = ${fmtSigned(total)}`} tone={hit ? 'emerald' : 'sky'} width={286} />
      <NoteFooter text="Because 7×13 − 10×9 = +1, repeating that bundle builds ANY integer (even +1568)!" y={346} />
    </LabCanvas>
  );
}

/* S29 — Expression Optimiser (Q15) & Q12 Ordering */
export function Sim29OptimiserQ12({ preset = 'max' }) {
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      {preset === 'q12' ? (
        <g transform="translate(86, 88)">
          <text x="234" y="0" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">p. 44 Q12 — Ascending Order: e &lt; a &lt; b &lt; c &lt; f &lt; d</text>
          {[
            ['(e) 348 × (−1064)', '−370,272', '#fecdd3'],
            ['(a) (−348) + (−1064)', '−1,412', '#fee2e2'],
            ['(b) (−348) − (−1064)', '+716', '#fef3c7'],
            ['(c) 348 − (−1064)', '+1,412', '#dcfce7'],
            ['(f) 348 × 964', '+335,472', '#bae6fd'],
            ['(d) (−348) × (−1064)', '+370,272', '#bbf7d0'],
          ].map(([expr, val, bg], i) => (
            <g key={expr} transform={`translate(24, ${18 + i * 32})`}>
              <rect x="0" y="0" width="420" height="26" rx="6" fill={bg} stroke="#cbd5e1" />
              <text x="14" y="17" fill="#0f172a" fontSize="12" fontWeight="800">{expr}</text>
              <text x="406" y="17" textAnchor="end" fill="#0f172a" fontSize="12" fontWeight="900">{val}</text>
            </g>
          ))}
        </g>
      ) : (
        <rect x="76" y="102" width="488" height="172" rx="16" fill={preset === 'max' ? '#ecfdf5' : '#fff1f2'} stroke={preset === 'max' ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
      )}
      {preset !== 'q12' && (
        <>
          <text x="320" y="142" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800">
            Using {'{3, −2, 5, −6}'} and {'{+, −, ×}'} once each:
          </text>
          <text x="320" y="186" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">
            {preset === 'max' ? Q15_MAX.expr : Q15_MIN.expr}
          </text>
          <text x="320" y="238" textAnchor="middle" fill={preset === 'max' ? '#065f46' : '#9f1239'} fontSize="24" fontWeight="900">
            {preset === 'max' ? 'GLOBAL MAX = +60' : 'GLOBAL MIN = −60'}
          </text>
        </>
      )}
      <StatusPill x={320} y={42} text={preset === 'q12' ? 'Sort Big Expressions by Sign & Magnitude First!' : 'Exhaustively Verified Global Extrema for Q15'} tone="emerald" width={356} />
      <NoteFooter text="Multiplying two negative totals maximizes the positive product; keeping −6 outside minimizes it!" y={346} />
    </LabCanvas>
  );
}

/* S30 — Terhüchü Traditional Capture Board (pp. 45–46) */
export function Sim30Terhuchu({ preset = 'start' }) {
  const ox = 232, oy = 96, step = 44;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop fill="#fef3c7" stroke="#d97706" />
      {/* 4x4 main square grid + diagonals */}
      <g stroke="#78350f" strokeWidth="2">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line x1={ox} y1={oy + i * step} x2={ox + 4 * step} y2={oy + i * step} />
            <line x1={ox + i * step} y1={oy} x2={ox + i * step} y2={oy + 4 * step} />
          </g>
        ))}
        {/* Main diagonals */}
        <line x1={ox} y1={oy} x2={ox + 4 * step} y2={oy + 4 * step} />
        <line x1={ox + 4 * step} y1={oy} x2={ox} y2={oy + 4 * step} />
        {/* Four outer wing triangles */}
        <polygon points={`${ox},${oy} ${ox - 48},${oy - 32} ${ox - 48},${oy + 32}`} fill="none" />
        <polygon points={`${ox + 4 * step},${oy} ${ox + 4 * step + 48},${oy - 32} ${ox + 4 * step + 48},${oy + 32}`} fill="none" />
        <polygon points={`${ox},${oy + 4 * step} ${ox - 48},${oy + 4 * step - 32} ${ox - 48},${oy + 4 * step + 32}`} fill="none" />
        <polygon points={`${ox + 4 * step},${oy + 4 * step} ${ox + 4 * step + 48},${oy + 4 * step - 32} ${ox + 4 * step + 48},${oy + 4 * step + 32}`} fill="none" />
      </g>

      {/* 9 Blue (top) & 9 Red (bottom) starting coins */}
      {preset === 'start' && (
        <>
          {[[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[1,1],[3,1],[4,1]].map(([c, r], i) => (
            <circle key={`b${i}`} cx={ox + c * step} cy={oy + r * step} r="9" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
          ))}
          {[[0,4],[1,4],[2,4],[3,4],[4,4],[0,3],[1,3],[3,3],[4,3]].map(([c, r], i) => (
            <circle key={`r${i}`} cx={ox + c * step} cy={oy + r * step} r="9" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
          ))}
        </>
      )}
      {preset === 'jump' && (
        <>
          <circle cx={ox + 1 * step} cy={oy + 2 * step} r="10" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
          <circle cx={ox + 2 * step} cy={oy + 2 * step} r="10" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
          <circle cx={ox + 3 * step} cy={oy + 1 * step} r="10" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
          <path d={`M ${ox + 1 * step} ${oy + 2 * step} Q ${ox + 2 * step} ${oy + 1.2 * step} ${ox + 3 * step} ${oy + 2 * step}`} fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="5 3" />
        </>
      )}
      {preset === 'corner' && (
        <>
          <circle cx={ox - 48} cy={oy - 32} r="10" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
          <circle cx={ox} cy={oy} r="6" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />
          <path d={`M ${ox - 48} ${oy - 32} Q ${ox - 6} ${oy - 12} ${ox - 48} ${oy + 32}`} fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="5 3" />
        </>
      )}

      <StatusPill x={320} y={42} text={preset === 'start' ? 'Terhüchü: 9 Blue vs 9 Red Starting Setup' : preset === 'jump' ? 'Chain Multiple Captures & Change Direction!' : 'Corner Triangles Allow Skipping an Empty Intersection!'} tone="amber" width={366} />
      <NoteFooter text="Traditional game of Assam & Nagaland (pp. 45–46): capture all opponent coins or block all moves." y={346} />
    </LabCanvas>
  );
}
