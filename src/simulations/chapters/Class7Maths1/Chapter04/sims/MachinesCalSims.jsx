// Class 7 Maths Part 1 — Chapter 4 Sims 21–30 (Machines, Calendars & Patterns)
import { LabCanvas, LetBackdrop, StatusPill, NoteFooter } from './AlgLetPrimitives';

// S21: Expression Equivalence Tester (≠ vs ≡)
export function Sim21Equivalence({ preset }) {
  const cases = {
    p1: { lhs: '5u', rhs: '5 + u', eq: false, rows: [[1, 5, 6], [2, 10, 7], [5, 25, 10]], v: 'u', msg: 'Counterexample at u = 1: 5 ≠ 6!' },
    p2: { lhs: '10y − 3', rhs: '10(y − 3)', eq: false, rows: [[3, 27, 0], [5, 47, 20], [10, 97, 70]], v: 'y', msg: '10(y − 3) = 10y − 30 ≠ 10y − 3!' },
    p3: { lhs: '4(x+y) − y', rhs: '4x + 3y', eq: true, rows: [['(1,2)', 10, 10], ['(2,3)', 17, 17], ['(5,1)', 23, 23]], v: '(x,y)', msg: 'Always identical by distribution!' },
  };
  const c = cases[preset] || cases.p1;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill={c.eq ? '#ecfdf5' : '#fef2f2'} stroke={c.eq ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={460} text={`${c.lhs}  ${c.eq ? '≡' : '≠'}  ${c.rhs}`} color={c.eq ? '#047857' : '#b91c1c'} />

      <g transform="translate(88, 92)">
        <rect x="0" y="0" width="464" height="162" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="0" y="0" width="464" height="40" rx="12" fill="#0f172a" />
        <text x="80" y="25" textAnchor="middle" fontSize="13" fontWeight="800" fill="#e2e8f0">{c.v}</text>
        <text x="200" y="25" textAnchor="middle" fontSize="13" fontWeight="800" fill="#7dd3fc">{c.lhs}</text>
        <text x="320" y="25" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fcd34d">{c.rhs}</text>
        <text x="418" y="25" textAnchor="middle" fontSize="13" fontWeight="800" fill="#e2e8f0">Match?</text>

        {c.rows.map(([v, l, r], i) => (
          <g key={String(v)} transform={`translate(0, ${42 + i * 40})`}>
            <line x1="0" y1="0" x2="464" y2="0" stroke="#e2e8f0" strokeWidth="1" />
            <text x="80" y="26" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">{v}</text>
            <text x="200" y="26" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0369a1">{l}</text>
            <text x="320" y="26" textAnchor="middle" fontSize="14" fontWeight="900" fill="#b45309">{r}</text>
            <text x="418" y="26" textAnchor="middle" fontSize="15" fontWeight="900" fill={l === r ? '#059669' : '#dc2626'}>{l === r ? '✓' : '✗'}</text>
          </g>
        ))}
      </g>

      <g transform="translate(95, 272)">
        <rect x="0" y="0" width="450" height="40" rx="10" fill="#ffffff" stroke={c.eq ? '#10b981' : '#f87171'} strokeWidth="2" />
        <text x="225" y="25" textAnchor="middle" fontSize="13" fontWeight="800" fill={c.eq ? '#065f46' : '#991b1b'}>{c.msg}</text>
      </g>

      <NoteFooter text="One counterexample disproves equivalence; algebra proves it for ALL values." y={346} />
    </LabCanvas>
  );
}

// S22: Equivalent Sum Paths (2r + 2s + 24)
export function Sim22SumPaths({ preset }) {
  const isVal = preset === 'val';

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={isVal ? 'At r = 2, s = 3:  2(2) + 2(3) + 24 = 34' : 'All Paths Simplify to  2r + 2s + 24'} color="#0369a1" />

      <g transform="translate(75, 92)">
        {[
          { label: 'Path A', expr: '(r + s + 12) + (r + s + 12)', val: isVal ? '17 + 17 = 34' : '2r + 2s + 24', c: '#0284c7' },
          { label: 'Path B', expr: '2(r + 12) + 2s', val: isVal ? '28 + 6 = 34' : '2r + 24 + 2s', c: '#0d9488' },
          { label: 'Path C', expr: '(2r + 2s) + 24', val: isVal ? '10 + 24 = 34' : '2r + 2s + 24', c: '#7c3aed' },
        ].map((p, i) => (
          <g key={p.label} transform={`translate(0, ${i * 68})`}>
            <rect x="0" y="0" width="490" height="54" rx="12" fill="#ffffff" stroke={p.c} strokeWidth="2" />
            <rect x="10" y="10" width="76" height="34" rx="8" fill={p.c} />
            <text x="48" y="32" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffffff">{p.label}</text>
            <text x="235" y="32" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">{p.expr}</text>
            <text x="422" y="32" textAnchor="middle" fontSize="13" fontWeight="900" fill={p.c}>= {p.val}</text>
          </g>
        ))}
      </g>

      <NoteFooter text="Rearranging signed terms never changes the total value of the expression." y={346} />
    </LabCanvas>
  );
}

// S23: Mistake Repair Workshop
export function Sim23MistakeRepair({ preset }) {
  const cases = {
    e1: { bad: '3a + 2b = 5', why: 'Cannot add unlike terms or drop letters!', good: '3a + 2b stays 3a + 2b' },
    e2: { bad: '6(p + 2) = 6p + 8', why: 'Forgot to multiply 6 × 2 = 12!', good: '6(p + 2) = 6p + 12' },
    e3: { bad: '(4x+3y)−(3x+4y) = x+7y', why: 'Forgot minus hits +4y too!', good: '4x+3y−3x−4y = x − y' },
  };
  const c = cases[preset] || cases.e1;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={450} text="Spot the Error & Apply the Exact Repair" color="#be123c" />

      <g transform="translate(80, 96)">
        <rect x="0" y="0" width="480" height="72" rx="14" fill="#fef2f2" stroke="#ef4444" strokeWidth="2.5" />
        <text x="24" y="28" fontSize="12" fontWeight="900" fill="#b91c1c">✗ COMMON MISTAKE</text>
        <text x="240" y="54" textAnchor="middle" fontSize="20" fontWeight="900" fill="#7f1d1d">{c.bad}</text>

        <rect x="40" y="86" width="400" height="36" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="240" y="109" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#92400e">Why wrong: {c.why}</text>

        <rect x="0" y="136" width="480" height="76" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
        <text x="24" y="164" fontSize="12" fontWeight="900" fill="#047857">✓ EXACT REPAIR</text>
        <text x="240" y="192" textAnchor="middle" fontSize="21" fontWeight="900" fill="#065f46">{c.good}</text>
      </g>

      <NoteFooter text="Checking with a quick test number catches sign and distribution errors immediately." y={346} />
    </LabCanvas>
  );
}

// S24: Formula Detective (Y-Machine)
export function Sim24YMachine({ preset, values }) {
  const a = values?.a ?? 5;
  const b = values?.b ?? 2;
  const rules = {
    r1: { label: '2a − b', out: 2 * a - b, note: `2(${a}) − ${b} = ${2 * a - b}  (swap: ${2 * b - a})` },
    r2: { label: 'a + b − 2', out: a + b - 2, note: `${a} + ${b} − 2 = ${a + b - 2}` },
    r3: { label: 'ab + 1', out: a * b + 1, note: `(${a}×${b}) + 1 = ${a * b + 1}` },
  };
  const r = rules[preset] || rules.r1;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill x={320} y={42} w={440} text={`Rule: ${r.label}  at (${a}, ${b})  ⇒  ${r.out}`} color="#4338ca" />

      {/* Y-Machine diagram */}
      <g transform="translate(105, 86)">
        {/* Input A */}
        <circle cx="52" cy="40" r="28" fill="#0ea5e9" />
        <text x="52" y="36" textAnchor="middle" fontSize="10" fontWeight="800" fill="#e0f2fe">a</text>
        <text x="52" y="54" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffff">{a}</text>

        {/* Input B */}
        <circle cx="52" cy="144" r="28" fill="#f59e0b" />
        <text x="52" y="140" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fef3c7">b</text>
        <text x="52" y="158" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffff">{b}</text>

        {/* Converging Y pipes */}
        <path d="M 80 40 L 160 92" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
        <path d="M 80 144 L 160 92" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />

        {/* Central rule box */}
        <rect x="155" y="46" width="144" height="92" rx="16" fill="#4338ca" />
        <text x="227" y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="#c7d2fe">Y-MACHINE</text>
        <text x="227" y="110" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">{r.label}</text>

        {/* Output pipe */}
        <line x1="299" y1="92" x2="345" y2="92" stroke="#059669" strokeWidth="6" />
        <polygon points="342,82 362,92 342,102" fill="#059669" />

        {/* Output circle */}
        <circle cx="398" cy="92" r="34" fill="#10b981" />
        <text x="398" y="84" textAnchor="middle" fontSize="10" fontWeight="800" fill="#d1fae5">OUT</text>
        <text x="398" y="106" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">{r.out}</text>
      </g>

      <g transform="translate(115, 282)">
        <rect x="0" y="0" width="410" height="36" rx="10" fill="#ffffff" stroke="#a5b4fc" strokeWidth="1.5" />
        <text x="205" y="23" textAnchor="middle" fontSize="13" fontWeight="800" fill="#312e81">{r.note}</text>
      </g>

      <NoteFooter text="Input order matters whenever a and b are not symmetric (like 2a − b)." y={346} />
    </LabCanvas>
  );
}

// S25: Repeating Border Designs (A, B, C mod 3)
export function Sim25BorderABC({ preset }) {
  const posMap = { p99: 99, p122: 122, p148: 148, p300: 300 };
  const pos = posMap[preset] || 99;
  const rem = pos % 3;
  const letter = rem === 1 ? 'A' : rem === 2 ? 'B' : 'C';
  const colorMap = { A: '#ef4444', B: '#3b82f6', C: '#10b981' };
  const q = Math.floor(pos / 3);

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={450} text={`Position ${pos}:  ${pos} mod 3 = ${rem}  ⇒  Tile ${letter}`} color={colorMap[letter]} />

      {/* Repeating pattern preview */}
      <g transform="translate(68, 102)">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => {
          const r = k % 3;
          const ch = r === 1 ? 'A' : r === 2 ? 'B' : 'C';
          const active = r === rem;
          return (
            <g key={k} transform={`translate(${(k - 1) * 56}, 0)`}>
              <rect x="0" y="0" width="48" height="60" rx="10" fill={colorMap[ch]} opacity={active ? 1 : 0.35} stroke={active ? '#0f172a' : 'none'} strokeWidth="2.5" />
              <text x="24" y="34" textAnchor="middle" fontSize="20" fontWeight="900" fill="#ffffff">{ch}</text>
              <text x="24" y="52" textAnchor="middle" fontSize="10" fontWeight="800" fill="#f8fafc">#{k}</text>
            </g>
          );
        })}
      </g>

      {/* Rule mapping cards */}
      <g transform="translate(88, 198)">
        {[
          { rem: '1', ch: 'A', ex: '1, 4, 7, 3n−2', bg: '#fef2f2', bd: '#ef4444', tx: '#991b1b', x: 0 },
          { rem: '2', ch: 'B', ex: '2, 5, 8, 3n−1', bg: '#eff6ff', bd: '#3b82f6', tx: '#1e40af', x: 162 },
          { rem: '0', ch: 'C', ex: '3, 6, 9, 3n', bg: '#ecfdf5', bd: '#10b981', tx: '#065f46', x: 324 },
        ].map((item) => {
          const active = String(rem) === item.rem;
          return (
            <g key={item.ch} transform={`translate(${item.x}, 0)`}>
              <rect x="0" y="0" width="140" height="84" rx="12" fill={item.bg} stroke={item.bd} strokeWidth={active ? 3.5 : 1.5} />
              <text x="70" y="26" textAnchor="middle" fontSize="12" fontWeight="800" fill={item.tx}>Rem {item.rem} → {item.ch}</text>
              <text x="70" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">{item.ex}</text>
              {active && <text x="70" y="72" textAnchor="middle" fontSize="10" fontWeight="900" fill={item.tx}>{pos} = 3({q}) + {rem}</text>}
            </g>
          );
        })}
      </g>

      <NoteFooter text="In a 3-tile cycle, the remainder on dividing by 3 maps 1→A, 2→B, 0→C." y={346} />
    </LabCanvas>
  );
}

// S26: Calendar Diagonal Proof (2x2 square = 2a + 8)
export function Sim26CalDiagonal({ preset }) {
  const isNum = preset === 'a12';
  const a = 12;
  const cells = [
    { x: 0, y: 0, sym: 'a', num: a, diag: 'd1' },
    { x: 1, y: 0, sym: 'a + 1', num: a + 1, diag: 'd2' },
    { x: 0, y: 1, sym: 'a + 7', num: a + 7, diag: 'd2' },
    { x: 1, y: 1, sym: 'a + 8', num: a + 8, diag: 'd1' },
  ];

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={450} text={isNum ? 'a = 12:  12 + 20 = 32  AND  13 + 19 = 32' : 'Both Diagonals Equal  2a + 8'} color="#0f766e" />

      <g transform="translate(88, 92)">
        {cells.map((c) => (
          <g key={c.sym} transform={`translate(${c.x * 116}, ${c.y * 92})`}>
            <rect x="0" y="0" width="106" height="82" rx="12" fill={c.diag === 'd1' ? '#dbeafe' : '#fef3c7'} stroke={c.diag === 'd1' ? '#2563eb' : '#d97706'} strokeWidth="2.5" />
            <text x="53" y="42" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a">{isNum ? c.num : c.sym}</text>
            <text x="53" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">{isNum ? c.sym : c.diag === 'd1' ? 'Diag 1' : 'Diag 2'}</text>
          </g>
        ))}
      </g>

      <g transform="translate(340, 102)">
        <rect x="0" y="0" width="235" height="72" rx="12" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
        <text x="117" y="26" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e40af">DIAGONAL 1 (↘)</text>
        <text x="117" y="54" textAnchor="middle" fontSize="16" fontWeight="900" fill="#1e3a8a">
          {isNum ? '12 + 20 = 32' : 'a + (a+8) = 2a + 8'}
        </text>

        <rect x="0" y="92" width="235" height="72" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text x="117" y="118" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">DIAGONAL 2 (↙)</text>
        <text x="117" y="146" textAnchor="middle" fontSize="16" fontWeight="900" fill="#78350f">
          {isNum ? '13 + 19 = 32' : '(a+1) + (a+7) = 2a + 8'}
        </text>
      </g>

      <NoteFooter text="Algebra proves the two diagonal sums match in EVERY month, for EVERY date a." y={346} />
    </LabCanvas>
  );
}

// S27: Calendar Cross Sum (5a)
export function Sim27CalCross({ preset }) {
  const isNum = preset === 'a15';
  const a = 15;
  const cells = [
    { gx: 1, gy: 0, sym: 'a − 7', num: a - 7 },
    { gx: 0, gy: 1, sym: 'a − 1', num: a - 1 },
    { gx: 1, gy: 1, sym: 'a', num: a, center: true },
    { gx: 2, gy: 1, sym: 'a + 1', num: a + 1 },
    { gx: 1, gy: 2, sym: 'a + 7', num: a + 7 },
  ];

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={450} text={isNum ? 'Centre a = 15  ⇒  Cross Sum = 5 × 15 = 75' : '5-Cell Cross Sum  =  5a'} color="#b45309" />

      <g transform="translate(88, 76)">
        {cells.map((c) => (
          <g key={c.sym} transform={`translate(${c.gx * 78}, ${c.gy * 72})`}>
            <rect x="0" y="0" width="70" height="64" rx="10" fill={c.center ? '#f59e0b' : '#ffffff'} stroke={c.center ? '#b45309' : '#94a3b8'} strokeWidth={c.center ? 3 : 2} />
            <text x="35" y="34" textAnchor="middle" fontSize="16" fontWeight="900" fill={c.center ? '#ffffff' : '#0f172a'}>{isNum ? c.num : c.sym}</text>
            {isNum && <text x="35" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={c.center ? '#fef3c7' : '#64748b'}>{c.sym}</text>}
          </g>
        ))}
      </g>

      <g transform="translate(348, 102)">
        <rect x="0" y="0" width="228" height="162" rx="14" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
        <text x="114" y="28" textAnchor="middle" fontSize="12" fontWeight="900" fill="#92400e">OPPOSITES CANCEL!</text>
        <text x="114" y="62" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369a1">−7 and +7 → 0</text>
        <text x="114" y="88" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">−1 and +1 → 0</text>
        <line x1="24" y1="106" x2="204" y2="106" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="114" y="138" textAnchor="middle" fontSize="22" fontWeight="900" fill="#b45309">
          {isNum ? '8+14+15+16+22 = 75' : 'Total = 5a'}
        </text>
      </g>

      <NoteFooter text="Every pair of opposite arms cancels out, leaving exactly 5 times the centre." y={346} />
    </LabCanvas>
  );
}

// S28: Growing Matchstick Triangles (2y + 1)
export function Sim28MatchTriangles({ preset, values }) {
  const isBig = preset === 'y33';
  const y = isBig ? 33 : (values?.y ?? 5);
  const sticks = 2 * y + 1;
  const drawN = Math.min(y, 10);
  const stepW = 46;
  const ox = 320 - (drawN * stepW) / 2;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#fff7ed" stroke="#fed7aa" />
      <StatusPill x={320} y={42} w={450} text={`y = ${y} triangles  ⇒  2(${y}) + 1 = ${sticks} matchsticks`} color="#c2410c" />

      <g transform={`translate(${ox}, 116)`}>
        {Array.from({ length: drawN }).map((_, i) => {
          const x0 = i * stepW;
          const xm = x0 + stepW / 2;
          const x1 = x0 + stepW;
          const up = i % 2 === 0;
          return (
            <g key={i}>
              {up ? (
                <>
                  <line x1={x0} y1="74" x2={x1} y2="74" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
                  <line x1={x0} y1="74" x2={xm} y2="12" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" />
                  <line x1={xm} y1="12" x2={x1} y2="74" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <line x1={x0} y1="12" x2={x1} y2="12" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
                  <line x1={x0} y1="12" x2={xm} y2="74" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" />
                  <line x1={xm} y1="74" x2={x1} y2="12" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" />
                </>
              )}
              <circle cx={x0} cy={up ? 74 : 12} r="4.5" fill="#dc2626" />
              <circle cx={xm} cy={up ? 12 : 74} r="4.5" fill="#dc2626" />
            </g>
          );
        })}
      </g>

      {isBig && (
        <text x="320" y="218" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9a3412">
          (Showing first 10 of 33 triangles — formula scales directly to 2(33) + 1 = 67!)
        </text>
      )}

      <g transform="translate(105, 244)">
        <rect x="0" y="0" width="430" height="52" rx="12" fill="#ffffff" stroke="#fb923c" strokeWidth="2" />
        <text x="215" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#7c2d12">
          Start with 3 sticks + 2 sticks for each extra triangle
        </text>
        <text x="215" y="42" textAnchor="middle" fontSize="13" fontWeight="900" fill="#c2410c">
          3 + 2(y − 1)  =  2y + 1  =  {sticks}
        </text>
      </g>

      <NoteFooter text="Adjacent triangles share an edge, so each new triangle only needs 2 new sticks." y={346} />
    </LabCanvas>
  );
}

// S29: Restaurant Revenue (Q1: 30x + 20y)
export function Sim29RestaurantQ1({ preset }) {
  const isBad = preset === 'bad';
  const x = 3;
  const y = 2;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill={isBad ? '#fef2f2' : '#ecfdf5'} stroke={isBad ? '#fca5a5' : '#6ee7b7'} />
      <StatusPill
        x={320}
        y={42}
        w={460}
        text={isBad ? 'Trap: (30+20)(x+y) = 50(5) = ₹250 ≠ ₹130!' : 'Correct: 30x + 20y  at (3,2) = ₹90 + ₹40 = ₹130'}
        color={isBad ? '#b91c1c' : '#047857'}
      />

      <g transform="translate(75, 96)">
        <rect x="0" y="0" width="225" height="162" rx="14" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
        <text x="112" y="30" textAnchor="middle" fontSize="13" fontWeight="900" fill="#047857">✓ OPTION (a)</text>
        <text x="112" y="70" textAnchor="middle" fontSize="24" fontWeight="900" fill="#065f46">30x + 20y</text>
        <text x="112" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">3 rotis × ₹30 = ₹90</text>
        <text x="112" y="128" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">2 pulaos × ₹20 = ₹40</text>
        <text x="112" y="150" textAnchor="middle" fontSize="15" fontWeight="900" fill="#047857">Total = ₹130</text>

        <rect x="265" y="0" width="225" height="162" rx="14" fill="#fff1f2" stroke="#f43f5e" strokeWidth={isBad ? 3.5 : 1.5} />
        <text x="377" y="30" textAnchor="middle" fontSize="13" fontWeight="900" fill="#be123c">✗ DISTRACTOR</text>
        <text x="377" y="70" textAnchor="middle" fontSize="19" fontWeight="900" fill="#9f1239">(30+20)(x+y)</text>
        <text x="377" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">Charges ₹50 for</text>
        <text x="377" y="128" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">EVERY single plate!</text>
        <text x="377" y="150" textAnchor="middle" fontSize="15" fontWeight="900" fill="#be123c">Wrong = ₹250</text>
      </g>

      <NoteFooter text="Multiply each item count by its own price before adding." y={346} />
    </LabCanvas>
  );
}

// S30: Flower Customer Flags (Q2: p + q + r)
export function Sim30FlowerFlags({ preset }) {
  const isNum = preset === 'num';

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={450} text={isNum ? '3 only C + 4 only M + 2 both = 9 flags' : 'Unique Customers = p + q + r (NOT p + q + 2r)'} color="#0f766e" />

      {/* Venn diagram */}
      <g transform="translate(150, 82)">
        <circle cx="115" cy="108" r="88" fill="#fde68a" opacity="0.65" stroke="#d97706" strokeWidth="3" />
        <circle cx="225" cy="108" r="88" fill="#fed7aa" opacity="0.65" stroke="#ea580c" strokeWidth="3" />

        <text x="72" y="100" textAnchor="middle" fontSize="24" fontWeight="900" fill="#92400e">{isNum ? '3' : 'p'}</text>
        <text x="72" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350f">Only Champak</text>

        <text x="170" y="100" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0f766e">{isNum ? '2' : 'r'}</text>
        <text x="170" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">BOTH</text>
        <text x="170" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">(1 flag each)</text>

        <text x="268" y="100" textAnchor="middle" fontSize="24" fontWeight="900" fill="#9a3412">{isNum ? '4' : 'q'}</text>
        <text x="268" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7c2d12">Only Marigold</text>
      </g>

      <g transform="translate(125, 276)">
        <rect x="0" y="0" width="390" height="40" rx="10" fill="#0f766e" />
        <text x="195" y="25" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">
          {isNum ? 'Total flags = 3 + 4 + 2 = 9 flags' : 'Total flags = p + q + r'}
        </text>
      </g>

      <NoteFooter text="Disjoint customer groups add cleanly: each person receives only one flag." y={346} />
    </LabCanvas>
  );
}
