// Class 7 Maths Part 1 — Chapter 4 Sims 01–10 (Foundations of Letter-Numbers)
import { LabCanvas, LetBackdrop, StatusPill, NoteFooter } from './AlgLetPrimitives';

// S01: Age Difference Explorer (s = a + 3, a = s - 3)
export function Sim01AgeDiff({ preset, values }) {
  const isRev = preset === 'rev';
  const a = isRev ? 17 : (values?.a ?? 18);
  const s = a + 3;
  const maxBar = 320;
  const scale = maxBar / 45;
  const aW = Math.max(12, a * scale);
  const diffW = 3 * scale;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill
        x={320}
        y={42}
        w={430}
        text={isRev ? 'Reverse: s = 20  ⇒  a = s − 3 = 17 yrs' : `s = a + 3  ⇒  ${a} + 3 = ${s} yrs`}
        color={isRev ? '#0f766e' : '#0369a1'}
      />

      {/* Timeline comparison bars */}
      <g transform="translate(80, 96)">
        <text x="0" y="0" fontSize="13" fontWeight="800" fill="#334155">Aftab (a)</text>
        <rect x="115" y="-17" width={aW} height="28" rx="8" fill="#0ea5e9" />
        <text x={115 + aW / 2} y="2" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">{a}</text>

        <text x="0" y="54" fontSize="13" fontWeight="800" fill="#334155">Shabnam (s)</text>
        <rect x="115" y="37" width={aW} height="28" rx="8" fill="#0d9488" />
        <text x={115 + aW / 2} y="56" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">{a}</text>
        <rect x={115 + aW + 2} y="37" width={diffW + 18} height="28" rx="8" fill="#f59e0b" />
        <text x={115 + aW + 2 + (diffW + 18) / 2} y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">+3</text>
        <text x={115 + aW + diffW + 30} y="56" fontSize="13" fontWeight="800" fill="#0f766e">= {s} yrs</text>

        {/* Bracket showing constant +3 gap */}
        <line x1={115 + aW} y1="16" x2={115 + aW} y2="33" stroke="#d97706" strokeWidth="2" strokeDasharray="3 2" />
        <text x={115 + aW + 8} y="28" fontSize="10" fontWeight="700" fill="#b45309">Constant gap = 3 yrs</text>
      </g>

      {/* Live table of key values */}
      <g transform="translate(88, 198)">
        <rect x="0" y="0" width="464" height="96" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <line x1="0" y1="32" x2="464" y2="32" stroke="#e2e8f0" strokeWidth="1.5" />
        <line x1="0" y1="64" x2="464" y2="64" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="58" y="21" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369a1">Aftab (a)</text>
        <text x="58" y="53" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">Shabnam (a + 3)</text>
        <text x="58" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">Difference</text>
        {[10, 17, 18, 23].map((val, i) => {
          const cx = 160 + i * 82;
          const active = val === a;
          return (
            <g key={val}>
              {active && <rect x={cx - 32} y="4" width="64" height="88" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />}
              <text x={cx} y="21" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">{val}</text>
              <text x={cx} y="53" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">{val + 3}</text>
              <text x={cx} y="85" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">3</text>
            </g>
          );
        })}
      </g>

      <NoteFooter text={isRev ? 'Working backwards flips +3 into −3: a = s − 3.' : 'As a changes, s changes too, keeping s − a = 3 always.'} y={346} />
    </LabCanvas>
  );
}

// S02: Matchstick L Builder (2n)
export function Sim02MatchstickL({ preset, values }) {
  const isGrouped = preset === 'n45';
  const n = isGrouped ? 45 : (values?.n ?? 7);
  const total = 2 * n;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill
        x={320}
        y={42}
        w={430}
        text={`n = ${n} L-shapes  ⇒  2 × ${n} = ${total} matchsticks`}
        color="#b45309"
      />

      {!isGrouped ? (
        <g transform={`translate(${320 - (n * 50) / 2}, 115)`}>
          {Array.from({ length: n }).map((_, i) => (
            <g key={i} transform={`translate(${i * 50 + 8}, 0)`}>
              {/* Vertical matchstick */}
              <line x1="8" y1="10" x2="8" y2="76" stroke="#c2410c" strokeWidth="6" strokeLinecap="round" />
              <circle cx="8" cy="10" r="6" fill="#dc2626" />
              {/* Horizontal matchstick */}
              <line x1="12" y1="84" x2="40" y2="84" stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
              <circle cx="40" cy="84" r="6" fill="#dc2626" />
              <text x="22" y="114" textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350f">L{i + 1}</text>
              <text x="22" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">+2</text>
            </g>
          ))}
        </g>
      ) : (
        <g transform="translate(75, 102)">
          <rect x="0" y="0" width="490" height="145" rx="14" fill="#ffffff" stroke="#fcd34d" strokeWidth="2" />
          <text x="245" y="28" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">9 groups of 5 L-shapes = 45 separate Ls</text>
          {Array.from({ length: 9 }).map((_, gi) => {
            const gx = 24 + gi * 50;
            return (
              <g key={gi} transform={`translate(${gx}, 46)`}>
                <rect x="0" y="0" width="40" height="62" rx="7" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
                {/* mini L icon */}
                <path d="M 14 14 L 14 34 L 29 34" fill="none" stroke="#b45309" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <text x="20" y="52" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400e">5 Ls</text>
                <text x="20" y="78" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b45309">10</text>
              </g>
            );
          })}
        </g>
      )}

      {/* Formula bar */}
      <g transform="translate(105, 260)">
        <rect x="0" y="0" width="430" height="44" rx="12" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
        <text x="215" y="27" textAnchor="middle" fontSize="15" fontWeight="800" fill="#78350f">
          Formula: 2n  =  2 × {n}  =  {total} sticks
        </text>
      </g>

      <NoteFooter text="Each separate L uses 1 vertical + 1 horizontal matchstick = 2 sticks per L." y={346} />
    </LabCanvas>
  );
}

// S03: Coconut & Jaggery Shop (35c + 60j)
export function Sim03ShopBill({ values }) {
  const c = values?.c ?? 7;
  const j = values?.j ?? 4;
  const cocCost = 35 * c;
  const jagCost = 60 * j;
  const total = cocCost + jagCost;
  const maxCost = 1425;
  const cocW = (cocCost / maxCost) * 320;
  const jagW = (jagCost / maxCost) * 320;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={460}
        text={`Bill = 35(${c}) + 60(${j}) = ₹${cocCost} + ₹${jagCost} = ₹${total}`}
        color="#0f766e"
      />

      {/* Item cards */}
      <g transform="translate(65, 84)">
        <rect x="0" y="0" width="235" height="106" rx="14" fill="#ecfdf5" stroke="#34d399" strokeWidth="2" />
        <circle cx="52" cy="53" r="28" fill="#10b981" />
        <circle cx="44" cy="45" r="4" fill="#064e3b" />
        <circle cx="58" cy="45" r="4" fill="#064e3b" />
        <circle cx="51" cy="56" r="4" fill="#064e3b" />
        <text x="152" y="34" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065f46">Coconuts (c)</text>
        <text x="152" y="57" textAnchor="middle" fontSize="13" fontWeight="700" fill="#047857">{c} × ₹35</text>
        <text x="152" y="84" textAnchor="middle" fontSize="18" fontWeight="900" fill="#065f46">₹{cocCost}</text>
      </g>

      <text x="320" y="144" textAnchor="middle" fontSize="24" fontWeight="900" fill="#64748b">+</text>

      <g transform="translate(340, 84)">
        <rect x="0" y="0" width="235" height="106" rx="14" fill="#fffbeb" stroke="#fbbf24" strokeWidth="2" />
        <rect x="24" y="28" width="54" height="48" rx="8" fill="#d97706" />
        <rect x="30" y="34" width="42" height="12" rx="4" fill="#f59e0b" />
        <text x="152" y="34" textAnchor="middle" fontSize="14" fontWeight="800" fill="#92400e">Jaggery (j kg)</text>
        <text x="152" y="57" textAnchor="middle" fontSize="13" fontWeight="700" fill="#b45309">{j} × ₹60</text>
        <text x="152" y="84" textAnchor="middle" fontSize="18" fontWeight="900" fill="#92400e">₹{jagCost}</text>
      </g>

      {/* Stacked bar visual */}
      <g transform="translate(80, 222)">
        <text x="0" y="0" fontSize="12" fontWeight="800" fill="#475569">Total Bill Breakdown (35c + 60j)</text>
        <rect x="0" y="12" width="480" height="36" rx="10" fill="#e2e8f0" />
        {cocCost > 0 && <rect x="0" y="12" width={Math.max(10, cocW)} height="36" rx="10" fill="#10b981" />}
        {jagCost > 0 && <rect x={cocW} y="12" width={Math.max(10, jagW)} height="36" rx="10" fill="#f59e0b" />}
        <text x="240" y="35" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">
          ₹{total}
        </text>
        <text x="0" y="72" fontSize="12" fontWeight="700" fill="#047857">■ Coconut term: 35c = ₹{cocCost}</text>
        <text x="245" y="72" fontSize="12" fontWeight="700" fill="#b45309">■ Jaggery term: 60j = ₹{jagCost}</text>
      </g>

      <NoteFooter text="Two different quantities need two different letter-numbers: c and j." y={346} />
    </LabCanvas>
  );
}

// S04: Regular Polygon Perimeter (3q–6q)
export function Sim04PolygonPerim({ preset, values }) {
  const map = { tri: { n: 3, name: 'Triangle' }, sq: { n: 4, name: 'Square' }, pent: { n: 5, name: 'Pentagon' }, hex: { n: 6, name: 'Hexagon' } };
  const cfg = map[preset] || map.tri;
  const q = values?.q ?? 7;
  const p = cfg.n * q;
  const cx = 200;
  const cy = 192;
  const r = 82;
  const pts = Array.from({ length: cfg.n }).map((_, i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / cfg.n;
    return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  });
  const ptsStr = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill
        x={320}
        y={42}
        w={440}
        text={`Regular ${cfg.name}:  P = ${cfg.n}q = ${cfg.n} × ${q} = ${p} cm`}
        color="#4338ca"
      />

      <polygon points={ptsStr} fill="#c7d2fe" stroke="#4338ca" strokeWidth="4" strokeLinejoin="round" />
      {pts.map(([x, y], i) => {
        const [nx, ny] = pts[(i + 1) % cfg.n];
        const mx = (x + nx) / 2;
        const my = (y + ny) / 2;
        const dx = mx - cx;
        const dy = my - cy;
        const len = Math.hypot(dx, dy) || 1;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill="#312e81" />
            <text x={mx + (dx / len) * 20} y={my + (dy / len) * 20 + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#3730a3">q</text>
          </g>
        );
      })}
      <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" fontWeight="900" fill="#1e1b4b">{cfg.n} equal sides</text>

      {/* Right panel showing expansion */}
      <g transform="translate(345, 98)">
        <rect x="0" y="0" width="240" height="190" rx="14" fill="#ffffff" stroke="#a5b4fc" strokeWidth="2" />
        <text x="120" y="30" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4338ca">Repeated Addition = Product</text>
        <text x="120" y="64" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1e293b">
          {Array(cfg.n).fill('q').join(' + ')}
        </text>
        <text x="120" y="96" textAnchor="middle" fontSize="18" fontWeight="900" fill="#4338ca">= {cfg.n}q</text>
        <line x1="24" y1="116" x2="216" y2="116" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="120" y="142" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">With q = {q} cm:</text>
        <text x="120" y="170" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f766e">{p} cm</text>
      </g>

      <NoteFooter text="Every side has equal length q, so perimeter is simply (number of sides) × q." y={346} />
    </LabCanvas>
  );
}

// S05: Garden Pipe Joiner (20 + k)
export function Sim05GardenPipe({ values }) {
  const k = values?.k ?? 8;
  const total = 20 + k;
  const scale = 10;
  const w20 = 20 * scale;
  const wk = k * scale;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={420} text={`Total Length = 20 + k = 20 + ${k} = ${total} m`} color="#047857" />

      <g transform="translate(80, 130)">
        {/* Fixed 20 m pipe */}
        <rect x="0" y="18" width={w20} height="36" rx="6" fill="#0d9488" stroke="#0f766e" strokeWidth="2" />
        <text x={w20 / 2} y="41" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">20 m (fixed)</text>

        {/* Connector collar */}
        <rect x={w20 - 5} y="12" width="12" height="48" rx="4" fill="#334155" />

        {/* Variable k m pipe */}
        <rect x={w20 + 7} y="18" width={wk} height="36" rx="6" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
        <text x={w20 + 7 + wk / 2} y="41" textAnchor="middle" fontSize={k >= 5 ? 13 : 10} fontWeight="900" fill="#ffffff">
          {k >= 5 ? `${k} m` : `${k}`}
        </text>

        {/* Total bracket below */}
        <path d={`M 0 76 L 0 88 L ${w20 + 7 + wk} 88 L ${w20 + 7 + wk} 76`} fill="none" stroke="#065f46" strokeWidth="2.5" />
        <text x={(w20 + 7 + wk) / 2} y="112" textAnchor="middle" fontSize="15" fontWeight="900" fill="#065f46">
          20 + {k} = {total} m
        </text>

        {/* Tick labels */}
        <text x="0" y="8" fontSize="11" fontWeight="700" fill="#64748b">0 m</text>
        <text x={w20} y="8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">20 m</text>
        <text x={w20 + 7 + wk} y="8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">{total} m</text>
      </g>

      {/* Summary card */}
      <g transform="translate(150, 268)">
        <rect x="0" y="0" width="340" height="42" rx="10" fill="#ffffff" stroke="#6ee7b7" strokeWidth="1.5" />
        <text x="170" y="26" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065f46">
          Constant (20) + Variable (k) = {total} m
        </text>
      </g>

      <NoteFooter text="Letter-number k stands in for ANY unknown extension length." y={346} />
    </LabCanvas>
  );
}

// S06: Banknote Counter (100x + 20y + 5z)
export function Sim06Banknotes({ preset }) {
  const isB = preset === 'b';
  const x = isB ? 6 : 3;
  const y = isB ? 4 : 5;
  const z = isB ? 3 : 6;
  const t100 = 100 * x;
  const t20 = 20 * y;
  const t5 = 5 * z;
  const total = t100 + t20 + t5;

  const stacks = [
    { label: '₹100 notes (x)', count: x, val: t100, fill: '#0ea5e9', stroke: '#0369a1', bg: '#e0f2fe', sx: 68 },
    { label: '₹20 notes (y)', count: y, val: t20, fill: '#10b981', stroke: '#047857', bg: '#d1fae5', sx: 238 },
    { label: '₹5 notes (z)', count: z, val: t5, fill: '#f59e0b', stroke: '#b45309', bg: '#fef3c7', sx: 408 },
  ];

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={`100(${x}) + 20(${y}) + 5(${z}) = ₹${total}`} color="#0f766e" />

      {stacks.map((st) => (
        <g key={st.label} transform={`translate(${st.sx}, 86)`}>
          <rect x="0" y="0" width="154" height="175" rx="14" fill={st.bg} stroke={st.fill} strokeWidth="2" />
          <text x="77" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill={st.stroke}>{st.label}</text>
          {/* Stacked bills */}
          {Array.from({ length: st.count }).map((_, i) => (
            <rect key={i} x={32 + i * 3} y={96 - i * 8} width="84" height="36" rx="5" fill={st.fill} stroke="#ffffff" strokeWidth="1.5" />
          ))}
          <text x="77" y="148" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">{st.count} notes</text>
          <text x="77" y="166" textAnchor="middle" fontSize="15" fontWeight="900" fill={st.stroke}>₹{st.val}</text>
        </g>
      ))}

      <g transform="translate(105, 276)">
        <rect x="0" y="0" width="430" height="38" rx="10" fill="#0f172a" />
        <text x="215" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">
          ₹{t100} + ₹{t20} + ₹{t5} = ₹{total}
        </text>
      </g>

      <NoteFooter text="Expression 100x + 20y + 5z works for every combination of ₹100, ₹20, ₹5 notes." y={346} />
    </LabCanvas>
  );
}

// S07: Flour Mill Timer (10 + 8y)
export function Sim07FlourMill({ values }) {
  const y = values?.y ?? 5;
  const grind = 8 * y;
  const total = 10 + grind;
  const maxS = 90;
  const barW = 440;
  const startW = (10 / maxS) * barW;
  const grindW = (grind / maxS) * barW;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={440} text={`Time = 10 + 8y = 10 + 8(${y}) = ${total} s`} color="#0369a1" />

      {/* Mill visual icon */}
      <g transform="translate(100, 96)">
        <rect x="0" y="20" width="90" height="72" rx="10" fill="#0284c7" />
        <polygon points="10,20 80,20 62,-6 28,-6" fill="#f59e0b" />
        <circle cx="45" cy="56" r="20" fill="#e0f2fe" stroke="#0369a1" strokeWidth="3" />
        <text x="45" y="61" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0369a1">{y} kg</text>
        <text x="45" y="112" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0c4a6e">Flour Mill</text>
      </g>

      {/* Breakdown cards */}
      <g transform="translate(230, 96)">
        <rect x="0" y="0" width="140" height="88" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
        <text x="70" y="26" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">STARTUP (once)</text>
        <text x="70" y="58" textAnchor="middle" fontSize="24" fontWeight="900" fill="#b45309">10 s</text>
        <text x="70" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">Fixed term</text>

        <text x="158" y="52" textAnchor="middle" fontSize="22" fontWeight="900" fill="#64748b">+</text>

        <rect x="176" y="0" width="150" height="88" rx="12" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
        <text x="251" y="26" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e40af">GRINDING (8 × y)</text>
        <text x="251" y="58" textAnchor="middle" fontSize="24" fontWeight="900" fill="#1d4ed8">{grind} s</text>
        <text x="251" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e40af">8 s/kg × {y} kg</text>
      </g>

      {/* Timeline bar */}
      <g transform="translate(100, 232)">
        <text x="0" y="0" fontSize="12" fontWeight="800" fill="#334155">Total Mill Time Timeline (0 to 90 s)</text>
        <rect x="0" y="14" width={barW} height="34" rx="10" fill="#e2e8f0" />
        <rect x="0" y="14" width={startW} height="34" rx="8" fill="#f59e0b" />
        <rect x={startW + 2} y="14" width={grindW} height="34" rx="8" fill="#0284c7" />
        <text x={startW / 2} y="36" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff">10</text>
        <text x={startW + 2 + grindW / 2} y="36" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffffff">{grind} s</text>
        <text x={Math.min(barW - 22, startW + grindW + 20)} y="36" fontSize="12" fontWeight="900" fill="#0f172a">{total} s</text>
      </g>

      <NoteFooter text="Fixed startup time (10 s) is added only ONCE, no matter how many kg are ground." y={346} />
    </LabCanvas>
  );
}

// S08: Words to Expressions (13x - 2 vs 2x - 13)
export function Sim08WordsOrder({ preset }) {
  const isB = preset === 'b';
  const x = 5;
  const valA = 13 * x - 2;
  const valB = 2 * x - 13;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill
        x={320}
        y={42}
        w={460}
        text={isB ? '“13 less than 2 times x”  ⇒  2x − 13' : '“2 less than 13 times x”  ⇒  13x − 2'}
        color={isB ? '#be123c' : '#6d28d9'}
      />

      {/* Side-by-side comparison cards */}
      <g transform="translate(55, 92)">
        <rect x="0" y="0" width="248" height="175" rx="14" fill={!isB ? '#ede9fe' : '#ffffff'} stroke={!isB ? '#7c3aed' : '#cbd5e1'} strokeWidth={!isB ? 3 : 1.5} />
        <text x="124" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6d28d9">EXPRESSION A</text>
        <text x="124" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">“2 less than 13 times x”</text>
        <rect x="44" y="72" width="160" height="44" rx="10" fill="#7c3aed" />
        <text x="124" y="101" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">13x − 2</text>
        <text x="124" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">At x = {x}: 13({x}) − 2</text>
        <text x="124" y="162" textAnchor="middle" fontSize="16" fontWeight="900" fill="#5b21b6">= {valA}</text>
      </g>

      <text x="320" y="185" textAnchor="middle" fontSize="26" fontWeight="900" fill="#dc2626">≠</text>

      <g transform="translate(337, 92)">
        <rect x="0" y="0" width="248" height="175" rx="14" fill={isB ? '#ffe4e6' : '#ffffff'} stroke={isB ? '#e11d48' : '#cbd5e1'} strokeWidth={isB ? 3 : 1.5} />
        <text x="124" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#be123c">EXPRESSION B</text>
        <text x="124" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">“13 less than 2 times x”</text>
        <rect x="44" y="72" width="160" height="44" rx="10" fill="#e11d48" />
        <text x="124" y="101" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">2x − 13</text>
        <text x="124" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">At x = {x}: 2({x}) − 13</text>
        <text x="124" y="162" textAnchor="middle" fontSize="16" fontWeight="900" fill="#9f1239">= {valB}</text>
      </g>

      <g transform="translate(115, 282)">
        <rect x="0" y="0" width="410" height="36" rx="10" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
        <text x="205" y="23" textAnchor="middle" fontSize="12" fontWeight="800" fill="#991b1b">
          “A less than B” ALWAYS translates to B − A (NOT A − B)!
        </text>
      </g>

      <NoteFooter text="Subtraction is NOT commutative — swapping operands flips the sign and value." y={346} />
    </LabCanvas>
  );
}

// S09: Calendar Date Builder (2x3 Grid around bottom-middle w)
export function Sim09Calendar2x3({ preset }) {
  const isNum = preset === 'w15';
  const w = 15;
  const cells = [
    [{ sym: 'w − 8', num: w - 8 }, { sym: 'w − 7', num: w - 7 }, { sym: 'w − 6', num: w - 6 }],
    [{ sym: 'w − 1', num: w - 1 }, { sym: 'w', num: w, anchor: true }, { sym: 'w + 1', num: w + 1 }],
  ];

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={430}
        text={isNum ? '2×3 Calendar Window with w = 15' : '2×3 Calendar Window anchored at bottom-middle w'}
        color="#0f766e"
      />

      <g transform="translate(155, 86)">
        <rect x="0" y="0" width="330" height="32" rx="8" fill="#0f766e" />
        {['Day 1', 'Day 2', 'Day 3'].map((d, i) => (
          <text key={d} x={55 + i * 110} y="21" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">{d}</text>
        ))}

        {cells.map((row, r) => (
          <g key={r} transform={`translate(0, ${38 + r * 76})`}>
            {row.map((c, ci) => (
              <g key={c.sym} transform={`translate(${ci * 110}, 0)`}>
                <rect
                  x="2"
                  y="2"
                  width="106"
                  height="68"
                  rx="10"
                  fill={c.anchor ? '#fef3c7' : '#ffffff'}
                  stroke={c.anchor ? '#f59e0b' : '#94a3b8'}
                  strokeWidth={c.anchor ? 3 : 1.5}
                />
                <text x="55" y="34" textAnchor="middle" fontSize="18" fontWeight="900" fill={c.anchor ? '#b45309' : '#0f172a'}>
                  {isNum ? c.num : c.sym}
                </text>
                <text x="55" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                  {isNum ? c.sym : c.anchor ? 'Anchor' : r === 0 ? '1 week up' : 'same week'}
                </text>
              </g>
            ))}
          </g>
        ))}
      </g>

      <g transform="translate(115, 282)">
        <rect x="0" y="0" width="410" height="36" rx="10" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.5" />
        <text x="205" y="23" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">
          Up 1 row = −7 days   •   Left = −1 day   •   Right = +1 day
        </text>
      </g>

      <NoteFooter text="Every date in the 2×3 box shifts cleanly from the anchor cell w." y={346} />
    </LabCanvas>
  );
}

// S10: Arithmetic Refresher
export function Sim10ArithRefresher({ preset }) {
  const examples = {
    e1: {
      title: '23 − 10 × 2',
      steps: ['23 − 10 × 2', '= 23 − (10 × 2)', '= 23 − 20', '= 3'],
      rule: 'Multiply BEFORE subtracting! (Common trap: (23−10)×2 = 26 is WRONG)',
      ans: '3',
      color: '#0369a1',
    },
    e2: {
      title: '83 + 28 − 13 + 32',
      steps: ['(83 − 13) + (28 + 32)', '= 70 + 60', '= 130'],
      rule: 'Reorder signed terms together so mental sums make friendly tens!',
      ans: '130',
      color: '#047857',
    },
    e3: {
      title: '68 − (18 + 13)',
      steps: ['68 − 18 − 13', '= 50 − 13', '= 37'],
      rule: 'Subtracting a sum subtracts BOTH terms: −(18 + 13) = −18 − 13.',
      ans: '37',
      color: '#7c3aed',
    },
  };
  const ex = examples[preset] || examples.e1;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={420} text={`${ex.title}  =  ${ex.ans}`} color={ex.color} />

      <g transform="translate(115, 88)">
        {ex.steps.map((st, i) => {
          const isLast = i === ex.steps.length - 1;
          return (
            <g key={st} transform={`translate(0, ${i * 46})`}>
              <rect
                x={isLast ? 85 : 0}
                y="0"
                width={isLast ? 240 : 410}
                height="36"
                rx="10"
                fill={isLast ? ex.color : '#ffffff'}
                stroke={isLast ? ex.color : '#cbd5e1'}
                strokeWidth="1.5"
              />
              <text
                x="205"
                y="23"
                textAnchor="middle"
                fontSize="16"
                fontWeight="900"
                fill={isLast ? '#ffffff' : '#0f172a'}
              >
                {st}
              </text>
            </g>
          );
        })}
      </g>

      <g transform="translate(80, 278)">
        <rect x="0" y="0" width="480" height="38" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="240" y="24" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e">
          {ex.rule}
        </text>
      </g>

      <NoteFooter text="Arithmetic precedence and signed-term grouping carry straight into algebra." y={346} />
    </LabCanvas>
  );
}
