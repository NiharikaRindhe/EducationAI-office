// Class 7 Maths Part 1 — Chapter 8 Sims 24–35 (Division, Reciprocals, Nested Area & History)
import { LabCanvas, FracBackdrop, StatusPill, NoteFooter } from './FracPrimitives';
import { Q1_DIV_PRACTICE } from '../fracEngine';

// S24: Fraction Division by Whole (1/2 ÷ n = 1/2n)
export function Sim24DivByWhole({ values }) {
  const n = values?.n ?? 2;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={450} text={`1/2 ÷ ${n} = 1/${2 * n} of the whole`} color="#0f766e" />

      <g transform="translate(80, 128)">
        <rect x="0" y="0" width="240" height="84" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
        {Array.from({ length: n }).map((_, i) => (
          <g key={i}>
            <rect x={(i * 240) / n} y="0" width={240 / n} height="84" fill={i === 0 ? '#0d9488' : 'none'} stroke="#0f766e" strokeWidth="2" />
            <text x={(i * 240) / n + 120 / n} y="48" textAnchor="middle" fontSize="14" fontWeight="900" fill={i === 0 ? '#ffffff' : '#0f766e'}>1/{2 * n}</text>
          </g>
        ))}
        <rect x="240" y="0" width="240" height="84" rx="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
        <text x="360" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">Unused other 1/2</text>
      </g>

      <NoteFooter text="Sharing 1/2 among n equal shares gives 1/(2n) of the original whole." y={346} />
    </LabCanvas>
  );
}

// S25: Reciprocal Builder (a/b × b/a = 1)
export function Sim25Reciprocal({ preset }) {
  const map = { p1: [3, 5], p2: [7, 4], p3: [1, 9] };
  const [a, b] = map[preset] || map.p1;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={450} text={`Reciprocal of ${a}/${b} is ${b}/${a}  ⇒  ${a}/${b} × ${b}/${a} = 1`} color="#047857" />

      <g transform="translate(105, 114)">
        <rect x="0" y="0" width="430" height="154" rx="16" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
        <text x="215" y="66" textAnchor="middle" fontSize="34" fontWeight="900" fill="#065f46">{a}/{b} × {b}/{a} = 1</text>
        <text x="215" y="114" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">({a * b} ÷ {a * b} = 1 exact multiplicative identity!)</text>
      </g>

      <NoteFooter text="Swapping numerator and denominator produces the reciprocal (nonzero fractions only)." y={346} />
    </LabCanvas>
  );
}

// S26: Fraction Division Machine + ALL 10 Q1 Practice Answers (p. 196)
export function Sim26DivMachine({ preset }) {
  const showGrid = preset === 'grid';

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={460} text={showGrid ? 'All 10 Verified NCERT p. 196 Q1 Division Answers' : '2/3 ÷ 3/5 = 2/3 × 5/3 = 10/9'} color="#1d4ed8" />

      {!showGrid ? (
        <g transform="translate(95, 108)">
          <rect x="0" y="0" width="450" height="172" rx="16" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
          <text x="225" y="54" textAnchor="middle" fontSize="26" fontWeight="900" fill="#0f172a">2/3  ÷  3/5</text>
          <text x="225" y="96" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1d4ed8">=  2/3  ×  5/3  (flip divisor!)</text>
          <text x="225" y="140" textAnchor="middle" fontSize="28" fontWeight="900" fill="#047857">=  10/9</text>
        </g>
      ) : (
        <g transform="translate(56, 86)">
          {Q1_DIV_PRACTICE.map((q, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            return (
              <g key={q.expr} transform={`translate(${col * 268}, ${row * 44})`}>
                <rect x="0" y="0" width="256" height="36" rx="8" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.5" />
                <text x="12" y="23" fontSize="12.5" fontWeight="800" fill="#0f172a">{q.expr}</text>
                <text x="244" y="23" textAnchor="end" fontSize="12.5" fontWeight="900" fill="#047857">= {q.ans}</text>
              </g>
            );
          })}
        </g>
      )}

      <NoteFooter text="Keep dividend, change ÷ to ×, flip ONLY the divisor!" y={346} />
    </LabCanvas>
  );
}

// S27: Quotient Size Comparator (6 ÷ 1/2 = 12, 6 ÷ 1 = 6, 6 ÷ 3 = 2)
export function Sim27QuotientSize({ preset }) {
  const cfg = {
    lt: { d: '1/2', q: 12, msg: 'Divisor < 1 makes quotient BIGGER (12 > 6)!', c: '#047857' },
    eq: { d: '1', q: 6, msg: 'Divisor = 1 leaves dividend unchanged (6 = 6)!', c: '#475569' },
    gt: { d: '3', q: 2, msg: 'Divisor > 1 shrinks quotient (2 < 6)!', c: '#be123c' },
  }[preset] || { d: '1/2', q: 12, msg: 'Divisor < 1 makes quotient BIGGER (12 > 6)!', c: '#047857' };

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={`6 ÷ ${cfg.d} = ${cfg.q}  —  ${cfg.msg}`} color={cfg.c} />

      <g transform="translate(95, 118)">
        <text x="0" y="28" fontSize="13" fontWeight="800">Dividend</text>
        <rect x="85" y="4" width="180" height="40" rx="10" fill="#94a3b8" />
        <text x="175" y="29" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">6</text>

        <text x="0" y="102" fontSize="13" fontWeight="800">Quotient</text>
        <rect x="85" y="78" width={(cfg.q / 12) * 360} height="40" rx="10" fill={cfg.c} />
        <text x={85 + ((cfg.q / 12) * 360) / 2} y="103" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">{cfg.q}</text>
      </g>

      <NoteFooter text="Twelve halves fit inside 6 — dividing by a number between 0 and 1 boosts the quotient!" y={346} />
    </LabCanvas>
  );
}

// S28: Tea Cup Sharing (1/4 ÷ 5 = 1/20 L)
export function Sim28TeaCups() {
  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={450} text="1/4 L ÷ 5 cups = 1/4 × 1/5 = 1/20 L per cup" color="#b45309" />

      <g transform="translate(95, 128)">
        {[1, 2, 3, 4, 5].map((c, i) => (
          <g key={c} transform={`translate(${i * 92}, 0)`}>
            <rect x="4" y="0" width="76" height="88" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
            <rect x="8" y="48" width="68" height="36" rx="8" fill="#d97706" />
            <text x="42" y="72" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">1/20 L</text>
            <text x="42" y="108" textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350f">Cup {c}</text>
          </g>
        ))}
      </g>

      <NoteFooter text="Check: 5 × 1/20 = 5/20 = 1/4 litre total." y={346} />
    </LabCanvas>
  );
}

// S29: Ancient Brick Tiling (7 1/2 ÷ (1/5 × 1/5) = 375/2)
export function Sim29AncientBrick() {
  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#fff7ed" stroke="#fed7aa" />
      <StatusPill x={320} y={42} w={470} text="7 1/2 ÷ (1/25) = 15/2 × 25 = 375/2 = 187.5 tile-area equiv." color="#c2410c" />

      <g transform="translate(105, 114)">
        <rect x="0" y="0" width="430" height="162" rx="16" fill="#ffffff" stroke="#ea580c" strokeWidth="2.5" />
        <text x="215" y="46" textAnchor="middle" fontSize="16" fontWeight="800" fill="#475569">Each square tile has side 1/5 ⇒ area 1/25 sq unit</text>
        <text x="215" y="96" textAnchor="middle" fontSize="26" fontWeight="900" fill="#c2410c">15/2 × 25 = 375/2 (187.5)</text>
        <text x="215" y="134" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b91c1c">Area equivalent — NOT 187 intact whole bricks!</text>
      </g>

      <NoteFooter text="Dividing total area by single-tile area yields exact area equivalents." y={346} />
    </LabCanvas>
  );
}

// S30: Four Fountain Cistern (1 + 2 + 4 + 5 = 12 tanks/day → 1/12 day = 2 hr)
export function Sim30Fountains({ preset }) {
  const isAll = preset !== 'f12';
  const rate = isAll ? 12 : 3;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={470} text={`Combined Rate = ${rate} tanks/day  ⇒  1/${rate} day = ${24 / rate} hours!`} color="#0369a1" />

      <g transform="translate(95, 114)">
        {[
          { lbl: 'F1', r: '1/day', on: true },
          { lbl: 'F2', r: '2/day', on: true },
          { lbl: 'F3', r: '4/day', on: isAll },
          { lbl: 'F4', r: '5/day', on: isAll },
        ].map((f, i) => (
          <g key={f.lbl} transform={`translate(${i * 116}, 0)`}>
            <rect x="0" y="0" width="102" height="106" rx="14" fill={f.on ? '#0284c7' : '#e2e8f0'} />
            <text x="51" y="42" textAnchor="middle" fontSize="18" fontWeight="900" fill={f.on ? '#ffffff' : '#64748b'}>{f.lbl}</text>
            <text x="51" y="74" textAnchor="middle" fontSize="14" fontWeight="800" fill={f.on ? '#e0f2fe' : '#94a3b8'}>{f.r}</text>
          </g>
        ))}
      </g>

      <rect x="125" y="248" width="390" height="44" rx="12" fill="#0f766e" />
      <text x="320" y="275" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffffff">Time = 1 ÷ {rate} day = {24 / rate} hours</text>
      <NoteFooter text="Add daily fill rates first, then take the reciprocal for time to fill 1 cistern." y={346} />
    </LabCanvas>
  );
}

// S31: Nested Shaded Square (1/4 × 1/2 × 3/4 = 3/32)
export function Sim31NestedSquare({ preset }) {
  const step = preset === 'l1' ? 1 : preset === 'l2' ? 2 : 3;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={step === 1 ? '1. Quadrant = 1/4 of whole' : step === 2 ? '2. Triangle = 1/2 of 1/4 = 1/8' : '3. Shaded = 3/4 of 1/8 = 3/32!'} color="#b45309" />

      <g transform="translate(220, 96)">
        <rect x="0" y="0" width="200" height="200" fill="#ffffff" stroke="#0f172a" strokeWidth="3.5" />
        <line x1="100" y1="0" x2="100" y2="200" stroke="#0f172a" strokeWidth="2.5" />
        <line x1="0" y1="100" x2="200" y2="100" stroke="#0f172a" strokeWidth="2.5" />
        <rect x="100" y="100" width="100" height="100" fill={step >= 1 ? '#fef3c7' : 'none'} stroke="#0f172a" strokeWidth="2" />
        {step >= 2 && <polygon points="100,200 200,200 200,100" fill="#fde047" stroke="#b45309" strokeWidth="2.5" />}
        {step >= 3 && <polygon points="125,200 200,200 200,125 125,175" fill="#ea580c" fillOpacity="0.85" stroke="#7c2d12" strokeWidth="2" />}
      </g>

      <NoteFooter text="Multiply fractions along nested layers: 1/4 × 1/2 × 3/4 = 3/32." y={346} />
    </LabCanvas>
  );
}

// S32: Shaded Figure Gallery (p.193: 3/8, 1/16; Q10: 3/32)
export function Sim32ShadedGallery({ preset }) {
  const cfg = {
    a: { title: 'p. 193 Fig (a) — 3/8 of Whole Square', ans: '3/8', sub: '1/4 + 1/8 = 3/8 (matches NCERT answer key!)' },
    b: { title: 'p. 193 Fig (b) — 1/16 of Whole Square', ans: '1/16', sub: '1/4 × 1/4 = 1/16 (matches NCERT answer key!)' },
    q10: { title: 'p. 197 Q10 — 3/32 of Whole Square', ans: '3/32', sub: '3/4 of 1/8 = 3/32 (matches NCERT answer key!)' },
  }[preset] || { title: 'p. 193 Fig (a) — 3/8 of Whole Square', ans: '3/8', sub: '1/4 + 1/8 = 3/8' };

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={460} text={cfg.title} color="#b45309" />
      <g transform="translate(115, 114)">
        <rect x="0" y="0" width="410" height="156" rx="16" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" />
        <text x="205" y="68" textAnchor="middle" fontSize="42" fontWeight="900" fill="#b45309">{cfg.ans}</text>
        <text x="205" y="118" textAnchor="middle" fontSize="14" fontWeight="800" fill="#475569">{cfg.sub}</text>
      </g>
      <NoteFooter text="All three area fractions verified verbatim against NCERT appended answers." y={346} />
    </LabCanvas>
  );
}

// S33: Dramma Donation (Bhāskarāchārya's Līlāvatī, 1/1280)
export function Sim33Dramma() {
  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill x={320} y={42} w={470} text="1/2 × 2/3 × 3/4 × 1/5 × 1/16 × 1/4 = 1/1280 dramma" color="#6d28d9" />
      <g transform="translate(95, 114)">
        <rect x="0" y="0" width="450" height="162" rx="16" fill="#ffffff" stroke="#7c3aed" strokeWidth="2.5" />
        <text x="225" y="54" textAnchor="middle" fontSize="18" fontWeight="900" fill="#4c1d95">Cancel 2s &amp; 3s:  (1/2 × 1/2) × (1/4 × 1/16 × 1/5)</text>
        <text x="225" y="102" textAnchor="middle" fontSize="28" fontWeight="900" fill="#6d28d9">= 1 / 1280 dramma</text>
        <text x="225" y="138" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#475569">= 1 cowrie shell (under Līlāvatī story rate: 1 dramma = 1280 cowries)</text>
      </g>
      <NoteFooter text="From Bhāskarāchārya's Līlāvatī (1150 CE) — classic chain multiplication." y={346} />
    </LabCanvas>
  );
}

// S34: Historical Coin Converter (1/1440 dinar)
export function Sim34CoinConvert() {
  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text="Assumed Chain Rate:  1 cowrie = 1/1440 dinar" color="#0f766e" />
      <g transform="translate(80, 128)">
        {['Dinar', 'Dramma', 'Pana', 'Cowrie'].map((c, i) => (
          <g key={c} transform={`translate(${i * 124}, 0)`}>
            <rect x="0" y="0" width="102" height="74" rx="14" fill="#0f766e" />
            <text x="51" y="42" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffffff">{c}</text>
            {i < 3 && <text x="113" y="42" textAnchor="middle" fontSize="20" fontWeight="900" fill="#475569">→</text>}
          </g>
        ))}
      </g>
      <text x="320" y="250" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">Separate textbook assumed conversion chain gives 1 cowrie = 1/1440 dinar.</text>
      <NoteFooter text="Note: this uses different assumed rates than the Līlāvatī donation story (1/1280)." y={346} />
    </LabCanvas>
  );
}

// S35: Historical Fraction Rule Cards
export function Sim35HistoryCards({ preset }) {
  const cfg = {
    mult: { title: 'Brahmagupta — Multiplication (628 CE)', formula: 'a/b × c/d = (a × c) / (b × d)' },
    div: { title: 'Brahmagupta — Division (628 CE)', formula: 'a/b ÷ c/d = (a × d) / (b × c)' },
    grid: { title: 'Bhāskara I — Visual Grid (629 CE)', formula: '1/5 × 1/4 = 1/20' },
  }[preset] || { title: 'Brahmagupta — Multiplication (628 CE)', formula: 'a/b × c/d = (a × c) / (b × d)' };

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={460} text={cfg.title} color="#b45309" />
      <g transform="translate(105, 118)">
        <rect x="0" y="0" width="430" height="148" rx="16" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" />
        <text x="215" y="84" textAnchor="middle" fontSize="28" fontWeight="900" fill="#92400e">{cfg.formula}</text>
      </g>
      <NoteFooter text="Modern fraction multiplication and division rules originated in classical Indian mathematics." y={346} />
    </LabCanvas>
  );
}
