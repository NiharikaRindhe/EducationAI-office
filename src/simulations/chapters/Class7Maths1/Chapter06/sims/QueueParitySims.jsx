// Class 7 Maths Part 1 — Chapter 6 Sims 01–11 (Height Queues & Parity Foundations)
import { LabCanvas, PlayBackdrop, StatusPill, NoteFooter } from './PlayPrimitives';
import { tallerAheadCounts, permutationFromCounts, parity } from '../numPlayEngine';

function DrawQueue({ heights, counts, highlightTallest = false }) {
  const maxH = Math.max(...heights);
  const startX = 320 - (heights.length * 64) / 2;
  return (
    <g transform={`translate(${startX}, 270)`}>
      <line x1="-10" y1="0" x2={heights.length * 64 + 10} y2="0" stroke="#475569" strokeWidth="3" />
      {heights.map((h, i) => {
        const bh = h * 18;
        const isMax = highlightTallest && h === maxH;
        const fill = isMax ? '#f59e0b' : h >= 5 ? '#0d9488' : h >= 3 ? '#0ea5e9' : '#6366f1';
        return (
          <g key={i} transform={`translate(${i * 64 + 8}, 0)`}>
            <rect x="4" y={-bh} width="40" height={bh} rx="8" fill={fill} />
            <circle cx="24" cy={-bh - 14} r="11" fill={fill} />
            <circle cx="24" cy={-bh - 42} r="14" fill="#ffffff" stroke={fill} strokeWidth="2.5" />
            <text x="24" y={-bh - 37} textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">{counts[i]}</text>
            <text x="24" y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">h={h}</text>
          </g>
        );
      })}
    </g>
  );
}

// S01: Height Queue Explorer
export function Sim01HeightQueue({ preset }) {
  const map = {
    asc: [1, 2, 3, 4, 5, 6, 7],
    desc: [7, 6, 5, 4, 3, 2, 1],
    mix: [4, 7, 3, 5, 1, 6, 2],
  };
  const heights = map[preset] || map.asc;
  const counts = tallerAheadCounts(heights);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={`Sequence: [ ${counts.join(', ')} ]`} color="#0f766e" />
      <text x="320" y="76" textAnchor="middle" fontSize="12" fontWeight="800" fill="#475569">← Front of queue (each bubble = taller children ahead)</text>
      <DrawQueue heights={heights} counts={counts} />
      <NoteFooter text="First child always says 0. Ascending gives all 0s; descending gives 0, 1, 2, 3, 4, 5, 6." y={346} />
    </LabCanvas>
  );
}

// S02: Target Height Sequence
export function Sim02TargetQueue({ preset }) {
  const targets = {
    a: [0, 1, 1, 2, 4, 1, 5],
    b: [0, 0, 0, 0, 0, 0, 0],
    c: [0, 1, 2, 3, 4, 5, 6],
    d: [0, 1, 0, 1, 0, 1, 0],
    e: [0, 1, 1, 1, 1, 1, 1],
    f: [0, 0, 0, 3, 3, 3, 3],
  };
  const tgt = targets[preset] || targets.a;
  const heights = permutationFromCounts(tgt);
  const actual = tallerAheadCounts(heights);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={470} text={`Target (${preset || 'a'}): [ ${tgt.join(', ')} ]  —  Exact Match!`} color="#1d4ed8" />
      <DrawQueue heights={heights} counts={actual} />
      <NoteFooter text="Reconstructed strictly from right to left so every bubble matches its target count." y={346} />
    </LabCanvas>
  );
}

// S03: Height Statement Lab
export function Sim03HeightStatements({ preset }) {
  const data = {
    a: { title: '(a) “Says 0 ⇒ Tallest?”', verdict: 'SOMETIMES TRUE', col: '#d97706', h: [3, 5, 2, 7, 4], note: 'First person (h=3) says 0 even though h=7 is taller!' },
    b: { title: '(b) “Tallest ⇒ Says 0?”', verdict: 'ALWAYS TRUE', col: '#059669', h: [3, 5, 7, 2, 4], note: 'Nobody can be strictly taller than the tallest child!' },
    c: { title: '(c) “First person says 0?”', verdict: 'ALWAYS TRUE', col: '#059669', h: [2, 6, 4, 5, 1], note: 'Zero people stand in front of the first child.' },
    e: { title: '(e) “Largest count ⇒ Shortest?”', verdict: 'SOMETIMES TRUE', col: '#d97706', h: [7, 6, 5, 3, 1, 4], note: 'Here h=1 says 4, while h=4 only says 3 — try [7,6,5,1,4] too!' },
    f: { title: '(f) Max count in 8 children', verdict: 'MAX = 7', col: '#1d4ed8', h: [8, 7, 6, 5, 4, 3, 2, 1], note: 'In descending order, the last (8th) child sees 7 taller ahead!' },
  }[preset] || { title: '(a) “Says 0 ⇒ Tallest?”', verdict: 'SOMETIMES TRUE', col: '#d97706', h: [3, 5, 2, 7, 4], note: 'First person (h=3) says 0 even though h=7 is taller!' };
  const counts = tallerAheadCounts(data.h);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={470} text={`${data.title}  →  ${data.verdict}`} color={data.col} />
      <DrawQueue heights={data.h} counts={counts} highlightTallest />
      <NoteFooter text={data.note} y={346} />
    </LabCanvas>
  );
}

// S04: Pairing Counter
export function Sim04PairingCounter({ values }) {
  const n = values?.n ?? 8;
  const pairs = Math.floor(n / 2);
  const rem = parity(n);
  const ox = 320 - ((pairs + rem) * 52) / 2;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={rem === 0 ? '#ecfdf5' : '#fffbeb'} stroke={rem === 0 ? '#6ee7b7' : '#fde68a'} />
      <StatusPill x={320} y={42} w={440} text={`${n} counters  =  ${pairs} pair${pairs === 1 ? '' : 's'} + ${rem} leftover  ⇒  ${rem === 0 ? 'EVEN' : 'ODD'}`} color={rem === 0 ? '#047857' : '#b45309'} />

      <g transform={`translate(${ox}, 126)`}>
        {Array.from({ length: pairs }).map((_, i) => (
          <g key={i} transform={`translate(${i * 52}, 0)`}>
            <rect x="4" y="0" width="40" height="92" rx="14" fill="#d1fae5" stroke="#059669" strokeWidth="2.5" />
            <circle cx="24" cy="28" r="12" fill="#059669" />
            <circle cx="24" cy="64" r="12" fill="#059669" />
          </g>
        ))}
        {rem === 1 && (
          <g transform={`translate(${pairs * 52}, 0)`}>
            <rect x="4" y="42" width="40" height="50" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" strokeDasharray="4 3" />
            <circle cx="24" cy="67" r="12" fill="#d97706" />
            <text x="24" y="114" textAnchor="middle" fontSize="11" fontWeight="900" fill="#b45309">Leftover!</text>
          </g>
        )}
      </g>

      <NoteFooter text="Even numbers pair cleanly with 0 leftover; odd numbers always leave 1 counter alone." y={346} />
    </LabCanvas>
  );
}

// S05: Even Sum Builder
export function Sim05EvenSum({ preset }) {
  const groups = preset === 'e4' ? [2, 4, 6, 8] : [2, 4, 6];
  const total = groups.reduce((a, b) => a + b, 0);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={450} text={`${groups.join(' + ')} = ${total}  (All pairs → EVEN!)`} color="#047857" />

      <g transform="translate(80, 108)">
        {groups.map((g, i) => (
          <g key={g} transform={`translate(${i * (480 / groups.length)}, 0)`}>
            <rect x="6" y="0" width={480 / groups.length - 12} height="132" rx="14" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
            <text x={(480 / groups.length) / 2} y="32" textAnchor="middle" fontSize="22" fontWeight="900" fill="#065f46">{g}</text>
            <text x={(480 / groups.length) / 2} y="62" textAnchor="middle" fontSize="12" fontWeight="800" fill="#047857">{g / 2} full pairs</text>
            <text x={(480 / groups.length) / 2} y="96" textAnchor="middle" fontSize="13" fontWeight="900" fill="#10b981">0 leftover</text>
          </g>
        ))}
      </g>

      <rect x="145" y="264" width="350" height="44" rx="12" fill="#047857" />
      <text x="320" y="291" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffffff">Total = {total / 2} pairs + 0 = EVEN</text>
      <NoteFooter text="Any sum of even integers has zero leftovers — so the result is ALWAYS even." y={346} />
    </LabCanvas>
  );
}

// S06: Odd Sum Builder
export function Sim06OddSum({ preset }) {
  const k = preset === 'k4' ? 4 : preset === 'k5' ? 5 : 3;
  const nums = Array.from({ length: k }, (_, i) => 2 * i + 3); // 3,5,7,9,11
  const sum = nums.reduce((a, b) => a + b, 0);
  const rem = k % 2;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={rem === 0 ? '#ecfdf5' : '#fffbeb'} stroke={rem === 0 ? '#6ee7b7' : '#fde68a'} />
      <StatusPill x={320} y={42} w={470} text={`${k} Odd Terms: ${nums.join(' + ')} = ${sum}  ⇒  ${rem === 0 ? 'EVEN' : 'ODD'}`} color={rem === 0 ? '#047857' : '#b45309'} />

      <g transform={`translate(${320 - (k * 86) / 2}, 106)`}>
        {nums.map((v, i) => (
          <g key={i} transform={`translate(${i * 86}, 0)`}>
            <rect x="4" y="0" width="76" height="104" rx="12" fill="#ffffff" stroke="#d97706" strokeWidth="2" />
            <text x="42" y="34" textAnchor="middle" fontSize="20" fontWeight="900" fill="#78350f">{v}</text>
            <text x="42" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">pair +</text>
            <circle cx="42" cy="82" r="11" fill="#f59e0b" />
            <text x="42" y="86" textAnchor="middle" fontSize="10" fontWeight="900" fill="#ffffff">1</text>
          </g>
        ))}
      </g>

      <rect x="115" y="236" width="410" height="58" rx="14" fill={rem === 0 ? '#047857' : '#b45309'} />
      <text x="320" y="261" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">{k} leftover dots pair into {Math.floor(k / 2)} pair{Math.floor(k / 2) === 1 ? '' : 's'} + {rem} leftover</text>
      <text x="320" y="283" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fef3c7">Sum parity = {rem === 0 ? 'EVEN' : 'ODD'}</text>
      <NoteFooter text="Pair up the 1s: an even count of odds gives EVEN; an odd count of odds gives ODD." y={346} />
    </LabCanvas>
  );
}

// S07: Five Odd Cards Puzzle (cannot sum to 30)
export function Sim07FiveOdds({ preset }) {
  const cards = preset === 'p2' ? [3, 5, 7, 7, 9] : [1, 3, 5, 7, 9];
  const sum = cards.reduce((a, b) => a + b, 0);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#fef2f2" stroke="#fca5a5" />
      <StatusPill x={320} y={42} w={470} text={`5 Odd Cards: ${cards.join(' + ')} = ${sum}  (ODD ≠ 30!)`} color="#b91c1c" />

      <g transform="translate(88, 102)">
        {cards.map((v, i) => (
          <g key={i} transform={`translate(${i * 94}, 0)`}>
            <rect x="0" y="0" width="80" height="106" rx="12" fill="#ffffff" stroke="#e11d48" strokeWidth="2.5" />
            <text x="40" y="54" textAnchor="middle" fontSize="28" fontWeight="900" fill="#be123c">{v}</text>
            <text x="40" y="84" textAnchor="middle" fontSize="11" fontWeight="800" fill="#64748b">Odd (+1)</text>
          </g>
        ))}
      </g>

      <rect x="105" y="238" width="430" height="62" rx="14" fill="#991b1b" />
      <text x="320" y="264" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffffff">5 leftovers = 2 pairs + 1 leftover ⇒ ALWAYS ODD</text>
      <text x="320" y="286" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#fecaca">So reaching 30 (EVEN) is mathematically impossible!</text>
      <NoteFooter text="Parity proves impossibility instantly — no need to test all card combinations!" y={346} />
    </LabCanvas>
  );
}

// S08: Sibling Age Explorer
export function Sim08SiblingAge({ values }) {
  const age = values?.age ?? 51;
  const older = age + 1;
  const total = age + older;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={`Ages ${age} & ${older}:  ${age} + ${older} = ${total}  (ALWAYS ODD!)`} color="#0369a1" />

      <g transform="translate(88, 108)">
        <rect x="0" y="0" width="170" height="106" rx="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.5" />
        <text x="85" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e40af">Younger (n)</text>
        <text x="85" y="72" textAnchor="middle" fontSize="30" fontWeight="900" fill="#1e3a8a">{age}</text>

        <text x="200" y="60" textAnchor="middle" fontSize="26" fontWeight="900" fill="#475569">+</text>

        <rect x="230" y="0" width="170" height="106" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
        <text x="315" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">Older (n + 1)</text>
        <text x="315" y="72" textAnchor="middle" fontSize="30" fontWeight="900" fill="#78350f">{older}</text>
      </g>

      <rect x="115" y="242" width="410" height="58" rx="14" fill="#0f766e" />
      <text x="320" y="267" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffffff">n + (n + 1) = 2n + 1 = {total} (ODD)</text>
      <text x="320" y="288" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ccfbf1">112 is EVEN — so no two consecutive ages sum to 112!</text>
      <NoteFooter text="One consecutive integer is always even and the other odd: Even + Odd = Odd." y={346} />
    </LabCanvas>
  );
}

// S09: Mixed Parity Addition
export function Sim09MixedParity({ preset }) {
  const isEven = preset !== 'o3e2';
  const odds = isEven ? 2 : 3;
  const evens = isEven ? 3 : 2;
  const tokens = [...Array(odds).fill('O'), ...Array(evens).fill('E')];

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={isEven ? '#ecfdf5' : '#fffbeb'} stroke={isEven ? '#6ee7b7' : '#fde68a'} />
      <StatusPill x={320} y={42} w={460} text={`${odds} Odd + ${evens} Even  ⇒  Sum is ${isEven ? 'EVEN' : 'ODD'}`} color={isEven ? '#047857' : '#b45309'} />

      <g transform="translate(105, 114)">
        {tokens.map((t, i) => (
          <g key={i} transform={`translate(${i * 90}, 0)`}>
            <rect x="0" y="0" width="72" height="92" rx="14" fill={t === 'O' ? '#f59e0b' : '#10b981'} />
            <text x="36" y="48" textAnchor="middle" fontSize="28" fontWeight="900" fill="#ffffff">{t}</text>
            <text x="36" y="76" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fefce8">{t === 'O' ? '+1 left' : '0 left'}</text>
          </g>
        ))}
      </g>

      <rect x="125" y="238" width="390" height="54" rx="12" fill="#0f172a" />
      <text x="320" y="271" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffffff">Even groups add 0 leftovers — only {odds} O’s matter!</text>
      <NoteFooter text="To predict parity of ANY sum, simply count how many terms are odd." y={346} />
    </LabCanvas>
  );
}

// S10: Piggy Bank Parity
export function Sim10PiggyBank({ preset }) {
  const isEx2 = preset === 'ex2';
  const c1 = isEx2 ? 5 : 3;
  const c5 = isEx2 ? 7 : 5;
  const c10 = isEx2 ? 16 : 17;
  const total = c1 + c5 * 5 + c10 * 10;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#fef2f2" stroke="#fca5a5" />
      <StatusPill x={320} y={42} w={470} text={`${c1}×₹1 + ${c5}×₹5 + ${c10}×₹10 = ₹${total}  (EVEN ≠ ₹205!)`} color="#be123c" />

      <g transform="translate(75, 102)">
        {[
          { lbl: '₹1 coins', sub: `${c1} (Odd)`, val: `₹${c1}`, par: 'ODD', fill: '#f59e0b', x: 0 },
          { lbl: '₹5 coins', sub: `${c5} (Odd)`, val: `₹${c5 * 5}`, par: 'ODD', fill: '#ea580c', x: 170 },
          { lbl: '₹10 coins', sub: `${c10} (Any)`, val: `₹${c10 * 10}`, par: 'EVEN', fill: '#0284c7', x: 340 },
        ].map((b) => (
          <g key={b.lbl} transform={`translate(${b.x}, 0)`}>
            <rect x="0" y="0" width="150" height="132" rx="14" fill="#ffffff" stroke={b.fill} strokeWidth="2.5" />
            <text x="75" y="28" textAnchor="middle" fontSize="13" fontWeight="900" fill={b.fill}>{b.lbl}</text>
            <text x="75" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">{b.sub}</text>
            <text x="75" y="88" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a">{b.val}</text>
            <text x="75" y="114" textAnchor="middle" fontSize="12" fontWeight="900" fill={b.fill}>{b.par}</text>
          </g>
        ))}
      </g>

      <rect x="105" y="256" width="430" height="48" rx="12" fill="#991b1b" />
      <text x="320" y="286" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#ffffff">ODD + ODD + EVEN = ALWAYS EVEN  ⇒  ₹205 Impossible!</text>
      <NoteFooter text="Odd × ₹1 is odd; odd × ₹5 is odd; any × ₹10 is even — their sum is always even." y={346} />
    </LabCanvas>
  );
}

// S11: Parity Subtraction
export function Sim11ParitySub({ preset }) {
  const cfg = {
    neg: { a: 3, b: 8, d: -5, txt: 'Odd − Even = Odd (even when negative!)' },
    oo: { a: 9, b: 3, d: 6, txt: 'Odd − Odd = Even (same parity)' },
    ee: { a: 12, b: 4, d: 8, txt: 'Even − Even = Even (same parity)' },
  }[preset] || { a: 3, b: 8, d: -5, txt: 'Odd − Even = Odd (even when negative!)' };

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={`${cfg.a} − ${cfg.b} = ${cfg.d < 0 ? `−${Math.abs(cfg.d)}` : cfg.d}  (${parity(cfg.d) === 0 ? 'EVEN' : 'ODD'})`} color="#0f766e" />

      <g transform="translate(88, 114)">
        <rect x="0" y="0" width="464" height="148" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
        <text x="232" y="54" textAnchor="middle" fontSize="34" fontWeight="900" fill="#0f172a">
          {cfg.a} − {cfg.b} = {cfg.d < 0 ? `−${Math.abs(cfg.d)}` : cfg.d}
        </text>
        <text x="232" y="94" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0369a1">
          {parity(cfg.a) === 0 ? 'Even' : 'Odd'} − {parity(cfg.b) === 0 ? 'Even' : 'Odd'} = {parity(cfg.d) === 0 ? 'EVEN' : 'ODD'}
        </text>
        <text x="232" y="126" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">{cfg.txt}</text>
      </g>

      <NoteFooter text="Same parity always produces an even difference; different parity gives an odd difference." y={346} />
    </LabCanvas>
  );
}
