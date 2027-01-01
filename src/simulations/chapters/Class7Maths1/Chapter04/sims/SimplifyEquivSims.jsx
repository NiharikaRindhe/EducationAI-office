// Class 7 Maths Part 1 — Chapter 4 Sims 11–20 (Simplifying & Equivalence)
import { LabCanvas, LetBackdrop, StatusPill, NoteFooter } from './AlgLetPrimitives';

// S11: Multiples of Four Machine (4n)
export function Sim11MultiplesFour({ preset }) {
  const nMap = { n3: 3, n29: 29, n50: 50 };
  const n = nMap[preset] || 3;
  const out = 4 * n;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={420} text={`4n at n = ${n}  ⇒  4 × ${n} = ${out}`} color="#1d4ed8" />

      {/* Input → Machine → Output */}
      <g transform="translate(75, 110)">
        <rect x="0" y="20" width="110" height="72" rx="14" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2.5" />
        <text x="55" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e40af">INPUT n</text>
        <text x="55" y="75" textAnchor="middle" fontSize="24" fontWeight="900" fill="#1e3a8a">{n}</text>

        <line x1="112" y1="56" x2="156" y2="56" stroke="#1d4ed8" strokeWidth="4" />
        <polygon points="154,48 170,56 154,64" fill="#1d4ed8" />

        <rect x="172" y="6" width="146" height="100" rx="18" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="2.5" />
        <text x="245" y="38" textAnchor="middle" fontSize="11" fontWeight="800" fill="#bfdbfe">RULE MACHINE</text>
        <text x="245" y="68" textAnchor="middle" fontSize="28" fontWeight="900" fill="#ffffff">4n</text>
        <text x="245" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dbeafe">means 4 × n</text>

        <line x1="320" y1="56" x2="364" y2="56" stroke="#0f766e" strokeWidth="4" />
        <polygon points="362,48 378,56 362,64" fill="#0f766e" />

        <rect x="380" y="20" width="110" height="72" rx="14" fill="#d1fae5" stroke="#10b981" strokeWidth="2.5" />
        <text x="435" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">OUTPUT</text>
        <text x="435" y="75" textAnchor="middle" fontSize="24" fontWeight="900" fill="#065f46">{out}</text>
      </g>

      {/* Sequence strip */}
      <g transform="translate(80, 246)">
        {[1, 2, 3, 29, 50].map((v, i) => {
          const active = v === n;
          return (
            <g key={v} transform={`translate(${i * 98}, 0)`}>
              <rect x="0" y="0" width="84" height="58" rx="10" fill={active ? '#fef3c7' : '#ffffff'} stroke={active ? '#f59e0b' : '#cbd5e1'} strokeWidth={active ? 2.5 : 1.5} />
              <text x="42" y="21" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">n = {v}</text>
              <text x="42" y="45" textAnchor="middle" fontSize="17" fontWeight="900" fill={active ? '#b45309' : '#0f172a'}>{4 * v}</text>
            </g>
          );
        })}
      </g>

      <NoteFooter text="Algebra omits the multiplication sign: 4 × n is written simply as 4n." y={346} />
    </LabCanvas>
  );
}

// S12: Hidden Multiplication Decoder
export function Sim12HiddenMult({ preset }) {
  const cases = {
    k4: { expr: '7k', sub: 'k = 4', trap: '74', right: '7 × 4', ans: '28' },
    m2: { expr: '5m + 3', sub: 'm = 2', trap: '52 + 3 = 55', right: '5 × 2 + 3', ans: '13' },
    d6: { expr: '3d', sub: 'd = 6', trap: '36', right: '3 × 6', ans: '18' },
  };
  const c = cases[preset] || cases.k4;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={420} text={`${c.expr} at ${c.sub}  =  ${c.right}  =  ${c.ans}`} color="#0f766e" />

      {/* Wrong trap */}
      <g transform="translate(65, 96)">
        <rect x="0" y="0" width="235" height="175" rx="14" fill="#fef2f2" stroke="#f87171" strokeWidth="2.5" />
        <text x="117" y="30" textAnchor="middle" fontSize="12" fontWeight="900" fill="#b91c1c">✗ WRONG (glued digits)</text>
        <text x="117" y="72" textAnchor="middle" fontSize="22" fontWeight="900" fill="#7f1d1d">{c.expr} → {c.trap}</text>
        <text x="117" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#991b1b">Putting digits side by side</text>
        <text x="117" y="134" textAnchor="middle" fontSize="12" fontWeight="700" fill="#991b1b">changes place value!</text>
      </g>

      {/* Correct multiplication */}
      <g transform="translate(340, 96)">
        <rect x="0" y="0" width="235" height="175" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
        <text x="117" y="30" textAnchor="middle" fontSize="12" fontWeight="900" fill="#047857">✓ RIGHT (hidden ×)</text>
        <text x="117" y="72" textAnchor="middle" fontSize="22" fontWeight="900" fill="#065f46">{c.right}</text>
        <rect x="64" y="96" width="106" height="44" rx="10" fill="#059669" />
        <text x="117" y="125" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">= {c.ans}</text>
      </g>

      <NoteFooter text="Whenever a number sits next to a letter-number, insert × before substituting." y={346} />
    </LabCanvas>
  );
}

// S13: Signed Substitution Repair (negative values in brackets)
export function Sim13SignedSub({ preset }) {
  const cases = {
    a: { title: '10 − a   at   a = −4', trap: '10 − 4 = 6', step1: '10 − (−4)', step2: '= 10 + 4', ans: '14' },
    m: { title: '3(m + 1)   at   m = −6', trap: '3(6 + 1) = 21', step1: '3(−6 + 1)', step2: '= 3(−5)', ans: '−15' },
    hn: { title: 'h − (3 − n)   at   h = 5, n = 6', trap: '5 − 3 − 6 = −4', step1: '5 − (3 − 6)', step2: '= 5 − (−3) = 5 + 3', ans: '8' },
  };
  const c = cases[preset] || cases.a;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#fff7ed" stroke="#fed7aa" />
      <StatusPill x={320} y={42} w={460} text={c.title} color="#c2410c" />

      <g transform="translate(80, 96)">
        <rect x="0" y="0" width="480" height="58" rx="12" fill="#fef2f2" stroke="#fca5a5" strokeWidth="2" />
        <text x="24" y="34" fontSize="13" fontWeight="800" fill="#b91c1c">✗ Missing brackets / sign slip:</text>
        <text x="456" y="34" textAnchor="end" fontSize="16" fontWeight="900" fill="#991b1b">{c.trap}</text>

        <g transform="translate(0, 80)">
          <rect x="0" y="0" width="480" height="122" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
          <text x="240" y="28" textAnchor="middle" fontSize="12" fontWeight="900" fill="#047857">✓ Wrap negative inputs in parentheses</text>
          <text x="240" y="60" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">{c.step1}</text>
          <text x="240" y="90" textAnchor="middle" fontSize="17" fontWeight="800" fill="#047857">{c.step2}  =  {c.ans}</text>
        </g>
      </g>

      <NoteFooter text="Always wrap negative substituted values inside parentheses so signs never clash." y={346} />
    </LabCanvas>
  );
}

// S14: Rectangle Perimeter Simplifier (2l + 2b)
export function Sim14RectPerim({ values }) {
  const l = values?.l ?? 4;
  const b = values?.b ?? 3;
  const p = 2 * l + 2 * b;
  const scale = 18;
  const rw = Math.min(260, Math.max(46, l * scale));
  const rh = Math.min(130, Math.max(36, b * scale));
  const rx = 200 - rw / 2;
  const ry = 186 - rh / 2;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={450} text={`P = 2l + 2b = 2(${l}) + 2(${b}) = ${p}`} color="#0f766e" />

      <rect x={rx} y={ry} width={rw} height={rh} rx="4" fill="#ccfbf1" stroke="#0f766e" strokeWidth="4" />
      <text x={200} y={ry - 10} textAnchor="middle" fontSize="13" fontWeight="900" fill="#0369a1">l = {l}</text>
      <text x={200} y={ry + rh + 20} textAnchor="middle" fontSize="13" fontWeight="900" fill="#0369a1">l = {l}</text>
      <text x={rx - 14} y={190} textAnchor="end" fontSize="13" fontWeight="900" fill="#b45309">b = {b}</text>
      <text x={rx + rw + 14} y={190} fontSize="13" fontWeight="900" fill="#b45309">b = {b}</text>

      <g transform="translate(365, 96)">
        <rect x="0" y="0" width="228" height="184" rx="14" fill="#ffffff" stroke="#5eead4" strokeWidth="2" />
        <text x="114" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">EQUIVALENT FORMS</text>
        <text x="114" y="64" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">l + b + l + b = {l + b + l + b}</text>
        <text x="114" y="96" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0369a1">2l + 2b = {2 * l + 2 * b}</text>
        <text x="114" y="128" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f766e">2(l + b) = {2 * (l + b)}</text>
        <text x="114" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">Perimeter ≠ area (l × b = {l * b})</text>
      </g>

      <NoteFooter text="Combine like sides: l + l = 2l and b + b = 2b." y={346} />
    </LabCanvas>
  );
}

// S15: Pencil & Eraser Sales (Like Terms: 18c + 11d)
export function Sim15PencilEraser({ preset }) {
  const isRev = preset === 'rev';

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={460}
        text={isRev ? 'Pencil Revenue at c = ₹50:  18 × 50 = ₹900' : '5c + 3c + 10c + 4d + 7d  =  18c + 11d'}
        color={isRev ? '#047857' : '#0369a1'}
      />

      {/* Pencil group */}
      <g transform="translate(65, 96)">
        <rect x="0" y="0" width="242" height="156" rx="14" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2.5" />
        <text x="121" y="28" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e40af">PENCIL TERMS (c)</text>
        <text x="121" y="64" textAnchor="middle" fontSize="17" fontWeight="800" fill="#1e3a8a">5c + 3c + 10c</text>
        <rect x="56" y="84" width="130" height="44" rx="10" fill="#2563eb" />
        <text x="121" y="113" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">= 18c</text>
      </g>

      <text x="320" y="182" textAnchor="middle" fontSize="24" fontWeight="900" fill="#64748b">+</text>

      {/* Eraser group */}
      <g transform="translate(333, 96)">
        <rect x="0" y="0" width="242" height="156" rx="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
        <text x="121" y="28" textAnchor="middle" fontSize="13" fontWeight="900" fill="#92400e">ERASER TERMS (d)</text>
        <text x="121" y="64" textAnchor="middle" fontSize="17" fontWeight="800" fill="#78350f">4d + 7d</text>
        <rect x="56" y="84" width="130" height="44" rx="10" fill="#d97706" />
        <text x="121" y="113" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">= 11d</text>
      </g>

      <g transform="translate(95, 272)">
        <rect x="0" y="0" width="450" height="42" rx="10" fill={isRev ? '#ecfdf5' : '#fef2f2'} stroke={isRev ? '#10b981' : '#fca5a5'} strokeWidth="1.5" />
        <text x="225" y="26" textAnchor="middle" fontSize="13" fontWeight="800" fill={isRev ? '#065f46' : '#991b1b'}>
          {isRev ? '18(50) = ₹900 from pencils (+ 11d still depends on eraser price d)' : 'STOP! 18c + 11d cannot merge into 29cd (unlike terms!)'}
        </text>
      </g>

      <NoteFooter text="Only terms with the exact same letter-number part can be combined." y={346} />
    </LabCanvas>
  );
}

// S16: Rectangle Area Tiles (4v + 3v = 7v, 12n - 4n = 8n)
export function Sim16AreaTiles({ preset }) {
  const isSub = preset === 'sub';

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill
        x={320}
        y={42}
        w={430}
        text={isSub ? '12n − 4n = (12 − 4)n = 8n' : '4v + 3v = (4 + 3)v = 7v'}
        color={isSub ? '#be123c' : '#4338ca'}
      />

      {!isSub ? (
        <g transform="translate(95, 118)">
          <text x="-18" y="64" textAnchor="end" fontSize="16" fontWeight="900" fill="#312e81">v</text>
          <rect x="0" y="0" width="256" height="116" rx="8" fill="#6366f1" stroke="#312e81" strokeWidth="2.5" />
          <text x="128" y="54" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">4v</text>
          <text x="128" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#e0e7ff">width 4</text>

          <rect x="260" y="0" width="192" height="116" rx="8" fill="#10b981" stroke="#065f46" strokeWidth="2.5" />
          <text x="356" y="54" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">3v</text>
          <text x="356" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#d1fae5">width 3</text>

          <path d="M 0 132 L 0 146 L 452 146 L 452 132" fill="none" stroke="#1e293b" strokeWidth="2.5" />
          <text x="226" y="172" textAnchor="middle" fontSize="16" fontWeight="900" fill="#1e293b">Combined area = (4 + 3)v = 7v</text>
        </g>
      ) : (
        <g transform="translate(95, 118)">
          <text x="-18" y="64" textAnchor="end" fontSize="16" fontWeight="900" fill="#312e81">n</text>
          <rect x="0" y="0" width="300" height="116" rx="8" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.5" />
          <text x="150" y="54" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">8n left</text>
          <text x="150" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#e0f2fe">width 8</text>

          <rect x="304" y="0" width="150" height="116" rx="8" fill="#fecdd3" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="379" y="54" textAnchor="middle" fontSize="20" fontWeight="900" fill="#be123c">−4n</text>
          <text x="379" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9f1239">trimmed</text>

          <path d="M 0 132 L 0 146 L 454 146 L 454 132" fill="none" stroke="#334155" strokeWidth="2.5" />
          <text x="227" y="172" textAnchor="middle" fontSize="16" fontWeight="900" fill="#334155">12n − 4n = (12 − 4)n = 8n</text>
        </g>
      )}

      <NoteFooter text="Because both strips share the same height, we simply add or subtract their widths." y={346} />
    </LabCanvas>
  );
}

// S17: Signed Algebra Tile Sorter
export function Sim17TileSorter({ preset }) {
  const isZero = preset === 'zero';

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={490}
        text={isZero ? '3b − 2b − b  =  (3 − 2 − 1)b  =  0' : '3a + 9b − 6 + 8a − 4b − 7a + 16  =  4a + 5b + 10'}
        color={isZero ? '#0f766e' : '#6d28d9'}
      />

      {!isZero ? (
        <g transform="translate(65, 92)">
          {[
            { head: 'a-terms', raw: '3a + 8a − 7a', res: '4a', bg: '#dbeafe', bd: '#3b82f6', tx: '#1e40af', x: 0 },
            { head: 'b-terms', raw: '9b − 4b', res: '+5b', bg: '#d1fae5', bd: '#10b981', tx: '#047857', x: 176 },
            { head: 'Constants', raw: '−6 + 16', res: '+10', bg: '#fef3c7', bd: '#f59e0b', tx: '#b45309', x: 352 },
          ].map((col) => (
            <g key={col.head} transform={`translate(${col.x}, 0)`}>
              <rect x="0" y="0" width="158" height="162" rx="14" fill={col.bg} stroke={col.bd} strokeWidth="2.5" />
              <text x="79" y="28" textAnchor="middle" fontSize="13" fontWeight="900" fill={col.tx}>{col.head}</text>
              <text x="79" y="74" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">{col.raw}</text>
              <rect x="34" y="102" width="90" height="40" rx="10" fill={col.bd} />
              <text x="79" y="128" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffff">{col.res}</text>
            </g>
          ))}
          <g transform="translate(65, 182)">
            <rect x="0" y="0" width="380" height="42" rx="12" fill="#0f172a" />
            <text x="190" y="26" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffffff">Final:  4a + 5b + 10</text>
          </g>
        </g>
      ) : (
        <g transform="translate(115, 114)">
          <rect x="0" y="0" width="410" height="164" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
          <text x="205" y="42" textAnchor="middle" fontSize="22" fontWeight="900" fill="#065f46">+3b  −  2b  −  1b</text>
          <text x="205" y="84" textAnchor="middle" fontSize="18" fontWeight="800" fill="#047857">3 positive tiles cancel 3 negative tiles!</text>
          <rect x="145" y="104" width="120" height="42" rx="10" fill="#059669" />
          <text x="205" y="131" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">= 0</text>
        </g>
      )}

      <NoteFooter text="Sort into a-terms, b-terms, and constants before adding signed coefficients." y={346} />
    </LabCanvas>
  );
}

// S18: Chair & Table Rental Refund
export function Sim18RentalRefund({ preset }) {
  const isEval = preset === 'eval';

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={isEval ? 'At x = 2, y = 3:  34(2) + 65(3) = 68 + 195 = ₹263' : '(40x + 75y) − (6x + 10y)  =  34x + 65y'}
        color="#0f766e"
      />

      <g transform="translate(65, 92)">
        <rect x="0" y="0" width="510" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <text x="24" y="32" fontSize="14" fontWeight="800" fill="#0c4a6e">Original Bill:</text>
        <text x="486" y="32" textAnchor="end" fontSize="18" fontWeight="900" fill="#0369a1">40x + 75y</text>

        <rect x="0" y="66" width="510" height="52" rx="12" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2" />
        <text x="24" y="98" fontSize="14" fontWeight="800" fill="#9f1239">Refund Subtracted:</text>
        <text x="486" y="98" textAnchor="end" fontSize="18" fontWeight="900" fill="#be123c">− 6x − 10y</text>

        <line x1="0" y1="132" x2="510" y2="132" stroke="#0f172a" strokeWidth="2.5" />

        <rect x="0" y="146" width="510" height="62" rx="12" fill="#d1fae5" stroke="#059669" strokeWidth="2.5" />
        <text x="24" y="182" fontSize="15" fontWeight="800" fill="#065f46">Net Rental Bill:</text>
        <text x="486" y="184" textAnchor="end" fontSize="22" fontWeight="900" fill="#065f46">
          {isEval ? '₹263 (68 + 195)' : '34x + 65y'}
        </text>
      </g>

      <NoteFooter text="Subtract BOTH refunded parts: −(6x + 10y) flips to −6x − 10y." y={346} />
    </LabCanvas>
  );
}

// S19: Quiz Score Combiner (3 rounds)
export function Sim19QuizScore({ preset }) {
  const isDiff = preset === 'diff';

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={isDiff ? 'Gap: (23p − 7q) − (21p − 9q) = 2p + 2q' : 'Total = (7p−3q) + (8p−4q) + (6p−2q) = 21p − 9q'}
        color={isDiff ? '#b45309' : '#6d28d9'}
      />

      {!isDiff ? (
        <g transform="translate(80, 96)">
          {[
            { label: 'Round 1', expr: '7p − 3q', x: 0 },
            { label: 'Round 2', expr: '8p − 4q', x: 168 },
            { label: 'Round 3', expr: '6p − 2q', x: 336 },
          ].map((r) => (
            <g key={r.label} transform={`translate(${r.x}, 0)`}>
              <rect x="0" y="0" width="144" height="92" rx="12" fill="#ffffff" stroke="#a78bfa" strokeWidth="2" />
              <text x="72" y="28" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6d28d9">{r.label}</text>
              <text x="72" y="62" textAnchor="middle" fontSize="18" fontWeight="900" fill="#1e1b4b">{r.expr}</text>
            </g>
          ))}
          <rect x="65" y="118" width="350" height="80" rx="14" fill="#6d28d9" />
          <text x="240" y="146" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ddd6fe">p: 7+8+6 = 21   •   q: −3−4−2 = −9</text>
          <text x="240" y="180" textAnchor="middle" fontSize="24" fontWeight="900" fill="#ffffff">21p − 9q</text>
        </g>
      ) : (
        <g transform="translate(90, 102)">
          <rect x="0" y="0" width="460" height="178" rx="16" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="230" y="38" textAnchor="middle" fontSize="16" fontWeight="900" fill="#92400e">(23p − 7q) − (21p − 9q)</text>
          <text x="230" y="76" textAnchor="middle" fontSize="16" fontWeight="800" fill="#78350f">= 23p − 7q − 21p + 9q</text>
          <text x="230" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="#b45309">(Notice −(−9q) flips to +9q!)</text>
          <rect x="145" y="122" width="170" height="40" rx="10" fill="#d97706" />
          <text x="230" y="148" textAnchor="middle" fontSize="20" fontWeight="900" fill="#ffffff">= 2p + 2q</text>
        </g>
      )}

      <NoteFooter text="Always flip EVERY sign inside brackets preceded by a minus sign." y={346} />
    </LabCanvas>
  );
}

// S20: Distributive Group Builder
export function Sim20Distributive({ preset }) {
  const isB = preset === 'b';

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f0fdf4" stroke="#bbf7d0" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={isB ? '2(2x − 3) + 8x + 12  =  12x + 6' : '4(x + y) − y  =  4x + 3y'}
        color="#15803d"
      />

      {!isB ? (
        <g transform="translate(80, 96)">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${i * 124}, 0)`}>
              <rect x="0" y="0" width="108" height="100" rx="12" fill="#ffffff" stroke="#22c55e" strokeWidth="2" />
              <text x="54" y="24" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803d">Group {i + 1}</text>
              <rect x="14" y="38" width="36" height="44" rx="7" fill="#3b82f6" />
              <text x="32" y="65" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffffff">x</text>
              <rect x="58" y="38" width="36" height="44" rx="7" fill={i === 3 ? '#fecdd3' : '#f59e0b'} stroke={i === 3 ? '#e11d48' : 'none'} strokeWidth="2" strokeDasharray={i === 3 ? '4 2' : 'none'} />
              <text x="76" y="65" textAnchor="middle" fontSize="16" fontWeight="900" fill={i === 3 ? '#be123c' : '#ffffff'}>{i === 3 ? '−y' : 'y'}</text>
            </g>
          ))}
          <rect x="65" y="130" width="350" height="66" rx="14" fill="#15803d" />
          <text x="240" y="156" textAnchor="middle" fontSize="13" fontWeight="800" fill="#dcfce7">4x + 4y − y  (one y removed)</text>
          <text x="240" y="182" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">= 4x + 3y</text>
        </g>
      ) : (
        <g transform="translate(80, 96)">
          <rect x="0" y="0" width="480" height="58" rx="12" fill="#ffffff" stroke="#22c55e" strokeWidth="2" />
          <text x="240" y="35" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0f172a">2(2x − 3) + 8x + 12</text>

          <rect x="0" y="72" width="480" height="58" rx="12" fill="#dcfce7" stroke="#22c55e" strokeWidth="2" />
          <text x="240" y="107" textAnchor="middle" fontSize="18" fontWeight="900" fill="#14532d">= 4x − 6 + 8x + 12</text>

          <rect x="65" y="146" width="350" height="56" rx="14" fill="#15803d" />
          <text x="240" y="181" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">= 12x + 6</text>
        </g>
      )}

      <NoteFooter text="Distribute the outside multiplier to EVERY term inside the brackets." y={346} />
    </LabCanvas>
  );
}
