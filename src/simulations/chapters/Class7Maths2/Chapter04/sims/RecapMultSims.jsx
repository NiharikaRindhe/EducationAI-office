// Class 7 Maths Part 2 Chapter 4 — Recap & Decimal Multiplication (S01–S13)
import { LabCanvas, DecBackdrop, StatusPill, NoteFooter } from './DecPrimitives';
import { shiftDecimal } from '../exactDecimal';

/* S01 — Spice Mass Converter (g ↔ kg) */
export function Sim01SpiceMass({ preset = 'g50', values = {} }) {
  const g = values.g ?? (preset === 'g100' ? 100 : preset === 'g25' ? 25 : preset === 'g250' ? 250 : 50);
  const kg = shiftDecimal(String(g), -3);
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="96" y="102" width="448" height="174" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">{g} g</text>
      <text x="320" y="192" textAnchor="middle" fill="#0284c7" fontSize="20" fontWeight="800">= {g} / 1000 kg</text>
      <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="24" fontWeight="900">= {kg} kg</text>
      <StatusPill x={320} y={42} text={`1 g = 0.001 kg  →  ${g} g = ${kg} kg`} tone="emerald" width={316} />
      <NoteFooter text="Leading zeroes keep empty tenths and hundredths places aligned accurately." y={346} />
    </LabCanvas>
  );
}

/* S02 — Expanded Decimal Place-Value Table */
export function Sim02ExpandedPV({ preset = 'p254' }) {
  const info = {
    p254: { frac: '254 / 1000', exp: '2/10 + 5/100 + 4/1000', cols: ['0', '.', '2', '5', '4', '0'] },
    p847: { frac: '847 / 10000', exp: '8/100 + 4/1000 + 7/10000', cols: ['0', '.', '0', '8', '4', '7'] },
    p173: { frac: '173 / 100', exp: '1 + 7/10 + 3/100', cols: ['1', '.', '7', '3', '0', '0'] },
    p23: { frac: '23 / 1000', exp: '2/100 + 3/1000', cols: ['0', '.', '0', '2', '3', '0'] },
  }[preset] || { frac: '254 / 1000', exp: '', cols: ['0', '.', '2', '5', '4', '0'] };
  const hdr = ['O', '.', 't', 'h', 'th', 'tth'];
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <text x="320" y="96" textAnchor="middle" fill="#0f766e" fontSize="18" fontWeight="900">{info.frac} = {info.exp}</text>
      <g transform="translate(128, 134)">
        {hdr.map((h, i) => (
          <g key={h} transform={`translate(${i * 64}, 0)`}>
            <rect x="0" y="0" width="58" height="36" rx="6" fill="#0f766e" />
            <text x="29" y="23" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="900">{h}</text>
            <rect x="0" y="42" width="58" height="58" rx="8" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
            <text x="29" y="80" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{info.cols[i]}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={`Expanded Form of ${info.frac}`} tone="teal" width={296} />
      <NoteFooter text="Place-value columns O . t h th tth map directly to 1, 1/10, 1/100, 1/1000, 1/10000." y={346} />
    </LabCanvas>
  );
}

/* S03 — Dividing by 10, 100, 1000 Slider */
export function Sim03DivPow10({ preset = 'd2' }) {
  const k = Number(preset.replace('d', '')) || 2;
  const div = 10 ** k;
  const samples = ['123', '12', '18.7', '0.13', '0.0058'];
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <g transform="translate(96, 86)">
        {samples.map((s, i) => (
          <g key={s} transform={`translate(0, ${i * 44})`}>
            <rect x="0" y="0" width="448" height="34" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="16" y="22" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">{s} ÷ {div}</text>
            <text x="432" y="22" textAnchor="end" fill="#0284c7" fontSize="14.5" fontWeight="900" fontFamily="ui-monospace, monospace">{shiftDecimal(s, -k)}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={`÷ ${div} Shifts Decimal Point ${k} Place${k > 1 ? 's' : ''} LEFT ←`} tone="sky" width={344} />
      <NoteFooter text="Exact digit-string shifting inserts leading zeroes cleanly with zero rounding drift." y={346} />
    </LabCanvas>
  );
}

/* S04 — Multiplying by 10, 100, 1000 Table */
export function Sim04MulPow10({ preset = 'm2' }) {
  const k = Number(preset.replace('m', '')) || 2;
  const mul = 10 ** k;
  const samples = ['5.7', '23.02', '0.92', '0.306', '24.67'];
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <g transform="translate(96, 86)">
        {samples.map((s, i) => (
          <g key={s} transform={`translate(0, ${i * 44})`}>
            <rect x="0" y="0" width="448" height="34" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="16" y="22" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">{s} × {mul}</text>
            <text x="432" y="22" textAnchor="end" fill="#059669" fontSize="14.5" fontWeight="900" fontFamily="ui-monospace, monospace">{shiftDecimal(s, k)}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={`× ${mul} Shifts Decimal Point ${k} Place${k > 1 ? 's' : ''} RIGHT →`} tone="emerald" width={344} />
      <NoteFooter text="When digits run out on the right, trailing zeroes pad the whole-number places." y={346} />
    </LabCanvas>
  );
}

/* S05 — Decimal × Whole Repeated Strips (Arshad Pens) */
export function Sim05PenStrips({ preset = 'n5', values = {} }) {
  const count = values.count ?? (preset === 'n8' ? 8 : 5);
  const totalTenths = 95 * count;
  const totalStr = shiftDecimal(String(totalTenths), -1);
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <g transform="translate(64, 96)">
        {Array.from({ length: count }, (_, i) => (
          <g key={i} transform={`translate(${(i % 5) * 102}, ${Math.floor(i / 5) * 54})`}>
            <rect x="0" y="0" width="90" height="42" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="45" y="26" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="900">₹9.50</text>
          </g>
        ))}
      </g>
      <text x="320" y="246" textAnchor="middle" fill="#0f766e" fontSize="16" fontWeight="900">
        {count} × (95/10) = {totalTenths}/10 = ₹{totalStr}
      </text>
      <StatusPill x={320} y={42} text={`${count} Pens × ₹9.50 = ₹${totalStr}`} tone="amber" width={296} />
      <NoteFooter text="Ex 1: Repeated addition and fraction multiplication give the exact same bill!" y={346} />
    </LabCanvas>
  );
}

/* S06 — Fuel Distance Fraction Bridge */
export function Sim06FuelBridge({ preset = 'ex2' }) {
  const isWhole = preset === 'whole';
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="144" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">
        {isWhole ? '2.5 × 4.0' : '12.5 × 7.5'}
      </text>
      <text x="320" y="188" textAnchor="middle" fill="#0284c7" fontSize="16" fontWeight="800">
        {isWhole ? '= (25/10) × (40/10) = 1000 / 100' : '= (125/10) × (75/10) = 9375 / 100'}
      </text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="24" fontWeight="900">
        {isWhole ? '= 10 (Exact whole number!)' : '= 93.75 km'}
      </text>
      <StatusPill x={320} y={42} text="Tenths × Tenths = Hundredths (/100)" tone="emerald" width={316} />
      <NoteFooter text="Ex 2: Convert decimals to fractions, multiply tops & bottoms, then place the point!" y={346} />
    </LabCanvas>
  );
}

/* S07 — School Walk Weekly Accumulator */
export function Sim07SchoolWalk({ preset = 'd6', values = {} }) {
  const days = values.days ?? (preset === 'd1' ? 1 : 6);
  const dailyM = 827 * 2;
  const totalM = dailyM * days;
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="140" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="800">One-way: 827 m = 0.827 km   •   Round trip: {dailyM} m = 1.654 km/day</text>
      <text x="320" y="196" textAnchor="middle" fill="#0f766e" fontSize="24" fontWeight="900">{days} day{days > 1 ? 's' : ''} = {shiftDecimal(String(totalM), -3)} km</text>
      <text x="320" y="234" textAnchor="middle" fill="#0284c7" fontSize="15" fontWeight="800">(= {totalM.toLocaleString('en-IN')} metres)</text>
      <StatusPill x={320} y={42} text={`Weekly School Walk (${days} d): ${shiftDecimal(String(totalM), -3)} km`} tone="teal" width={334} />
      <NoteFooter text="Ex 3: 0.827 × 2 × 6 = 9.924 km — exact integer metres keep thousandths drift-free." y={346} />
    </LabCanvas>
  );
}

/* S08 — Rectangle Area Decimal Multiplier */
export function Sim08AreaDecimal({ preset = 'ex4' }) {
  const isEx4 = preset === 'ex4';
  const blocks = isEx4
    ? [['5 × 13', '65'], ['5 × 0.3', '1.5'], ['0.7 × 13', '9.1'], ['0.7 × 0.3', '0.21']]
    : [['12 × 7', '84'], ['12 × 0.5', '6.0'], ['0.5 × 7', '3.5'], ['0.5 × 0.5', '0.25']];
  const tot = isEx4 ? '75.81' : '93.75';
  const title = isEx4 ? '5.7 × 13.3' : '12.5 × 7.5';
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <g transform="translate(120, 96)">
        {blocks.map(([lbl, val], i) => {
          const x = (i % 2) * 204, y = Math.floor(i / 2) * 86;
          const colors = ['#ccfbf1', '#e0f2fe', '#fef3c7', '#fecdd3'];
          return (
            <g key={lbl} transform={`translate(${x}, ${y})`}>
              <rect x="0" y="0" width="192" height="74" rx="10" fill={colors[i]} stroke="#0f172a" strokeWidth="1.6" />
              <text x="96" y="30" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">{lbl}</text>
              <text x="96" y="56" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{val}</text>
            </g>
          );
        })}
      </g>
      <text x="320" y="294" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="900">{title} = {tot} sq cm</text>
      <StatusPill x={320} y={42} text={`Partial-Area Breakdown of ${title} = ${tot}`} tone="emerald" width={344} />
      <NoteFooter text="Ex 4: Whole×Whole, Whole×Tenth, Tenth×Whole, and Tenth×Tenth sum cleanly!" y={346} />
    </LabCanvas>
  );
}

/* S09 — Decimal-Place Counting Machine */
export function Sim09PlaceCounter({ preset = 'a' }) {
  const cases = {
    a: { expr: '5.96 × 24.8', dp: '2 + 1 = 3 dp', base: '596 × 248 = 147808', out: '147.808' },
    b: { expr: '5.8 × 1.24', dp: '1 + 2 = 3 dp', base: '58 × 124 = 7192', out: '7.192' },
    c: { expr: '0.018 × 0.012', dp: '3 + 3 = 6 dp', base: '18 × 12 = 216', out: '0.000216' },
  };
  const c = cases[preset] || cases.a;
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="140" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="800">Base Whole Product: {c.base}</text>
      <text x="320" y="180" textAnchor="middle" fill="#0284c7" fontSize="16" fontWeight="900">{c.expr}   →   ({c.dp})</text>
      <text x="320" y="234" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900" fontFamily="ui-monospace, monospace">{c.out}</text>
      <StatusPill x={320} y={42} text={`Add Decimal Places: ${c.dp}`} tone="teal" width={296} />
      <NoteFooter text="Because 10^p₁ × 10^p₂ = 10^(p₁+p₂), count decimal digits from the right!" y={346} />
    </LabCanvas>
  );
}

/* S10 — Trailing-Zero Equivalence Lab */
export function Sim10TrailingZero({ preset = 'pad' }) {
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">
        {preset === 'pad' ? '56.50 × 2.250 = 127.12500' : '56.5 × 2.25 = 127.125'}
      </text>
      <text x="320" y="192" textAnchor="middle" fill="#0284c7" fontSize="14" fontWeight="800">
        {preset === 'pad' ? 'Trailing zeroes cancel out (×100 / 100)' : 'Same exact value — cleaner shorter digits!'}
      </text>
      <text x="320" y="238" textAnchor="middle" fill="#be123c" fontSize="12" fontWeight="800">
        NEVER drop interior zeroes like 2.05 → 2.5!
      </text>
      <StatusPill x={320} y={42} text="56.50 × 2.250 = 56.5 × 2.25 = 127.125" tone="emerald" width={334} />
      <NoteFooter text="p. 73 Q6: Only trailing zeroes after the decimal point may be trimmed." y={346} />
    </LabCanvas>
  );
}

/* S11 — Product Size Explorer */
export function Sim11ProductSize({ preset = 'straddle' }) {
  const cases = {
    bothBig: { a: 3.4, b: 6.5, p: 22.1, rule: 'Both > 1 → Product is BIGGER than both!' },
    straddle: { a: 0.75, b: 5, p: 3.75, rule: 'One < 1, one > 1 → Product sits BETWEEN both!' },
    bothSmall: { a: 0.75, b: 0.4, p: 0.3, rule: 'Both < 1 → Product is SMALLER than both!' },
  };
  const c = cases[preset] || cases.straddle;
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="152" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{c.a} × {c.b} = {c.p}</text>
      <text x="320" y="206" textAnchor="middle" fill="#0284c7" fontSize="15" fontWeight="800">{c.rule}</text>
      <StatusPill x={320} y={42} text={c.rule} tone="sky" width={376} />
      <NoteFooter text="Multiplying by < 1 shrinks a positive number; multiplying by > 1 enlarges it." y={346} />
    </LabCanvas>
  );
}

/* S12 — Cloth Length & Stationery Bill */
export function Sim12ClothBill({ preset = 'bill' }) {
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="96" y="96" width="448" height="184" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      {preset === 'cloth' ? (
        <>
          <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">3 Shirts × 1.65 m each</text>
          <text x="320" y="198" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">= 4.95 m total cloth</text>
        </>
      ) : (
        <>
          <text x="320" y="138" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">4 Notebooks × ₹15.50  =  ₹62.00</text>
          <text x="320" y="176" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">3 Erasers × ₹2.75     =   ₹8.25</text>
          <line x1="154" y1="196" x2="486" y2="196" stroke="#0f172a" strokeWidth="2" />
          <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="24" fontWeight="900">Total Bill = ₹70.25</text>
        </>
      )}
      <StatusPill x={320} y={42} text={preset === 'cloth' ? 'p. 73 Q3: Total Shirt Cloth = 4.95 m' : 'p. 73 Q4: Meenu’s Bill = ₹70.25'} tone="emerald" width={316} />
      <NoteFooter text="Line up decimal points column-by-column whenever adding currency subtotals!" y={346} />
    </LabCanvas>
  );
}

/* S13 — Coin-Stack Height & Notebook Profit */
export function Sim13CoinProfit({ preset = 'coins' }) {
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="96" y="102" width="448" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      {preset === 'coins' ? (
        <>
          <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="900">36 coins × 1.45 mm = 52.2 mm</text>
          <text x="320" y="206" textAnchor="middle" fill="#0284c7" fontSize="26" fontWeight="900">= 5.22 cm tall!</text>
        </>
      ) : (
        <>
          <text x="320" y="144" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">Profit per notebook: ₹30.00 − ₹23.60 = ₹6.40</text>
          <text x="320" y="204" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">50 × ₹6.40 = ₹320.00 profit!</text>
        </>
      )}
      <StatusPill x={320} y={42} text={preset === 'coins' ? 'p. 73 Q5: Divide mm by 10 → cm' : 'p. 73 Q7: Dwarakanath’s Weekly Profit'} tone="emerald" width={334} />
      <NoteFooter text="Subtracting per-item cost first simplifies total profit calculations dramatically." y={346} />
    </LabCanvas>
  );
}
