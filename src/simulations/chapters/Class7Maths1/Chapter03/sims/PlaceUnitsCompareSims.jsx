// Class 7 Maths Part 1 Chapter 3 — Place Value, Units, Number Lines & Comparison (S13–S24)
import { LabCanvas, PeekBackdrop, StatusPill, NoteFooter } from './PeekPrimitives';
import { closestToTarget } from '../decEngine';

/* S13 — Decimal Place Value Zoom */
export function Sim13PVZoom({ preset = 'z3' }) {
  const map = {
    z1: ['1 ÷ 10 = 1/10 = 0.1', '10 tenths = 1 whole'],
    z2: ['1 ÷ 100 = 1/100 = 0.01', '10 hundredths = 1 tenth'],
    z3: ['1 ÷ 1000 = 1/1000 = 0.001', '10 thousandths = 1 hundredth'],
  };
  const [eq, note] = map[preset] || map.z3;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="162" textAnchor="middle" fill="#0f766e" fontSize="26" fontWeight="900">{eq}</text>
      <text x="320" y="216" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">{note}</text>
      <StatusPill x={320} y={42} text="pp. 58–60 — Repeatedly Dividing a Unit by 10" tone="teal" width={348} />
      <NoteFooter text="Each zoom step divides the previous sub-unit into 10 equal parts." y={346} />
    </LabCanvas>
  );
}

/* S14 — Decimal Point & Digit Board */
export function Sim14PointBoard({ preset = 'c' }) {
  const map = { a: '705', b: '70.5', c: '7.05', d: '0.705' };
  const s = map[preset] || '7.05';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="182" textAnchor="middle" fill="#0f172a" fontSize="48" fontWeight="900" fontFamily="ui-monospace, monospace">{s}</text>
      <text x="320" y="236" textAnchor="middle" fill="#0284c7" fontSize="15" fontWeight="800">Decimal point always sits between Ones and Tenths!</text>
      <StatusPill x={320} y={42} text="pp. 60–63 — Same Digits (7,0,5), Different Place Values" tone="sky" width={368} />
      <NoteFooter text="Each shift of the decimal point changes the value by a factor of 10." y={346} />
    </LabCanvas>
  );
}

/* S15 — Regroup Fractional Units */
export function Sim15RegroupUnits({ preset = 'p1' }) {
  const map = {
    p1: ['234 tenths', '= 23 + 4/10 = 23.4'],
    p2: ['234 hundredths', '= 2 + 34/100 = 2.34'],
    p3: ['87 ones + 5t + 60h', '= 87 + 0.5 + 0.6 = 88.1'],
  };
  const [lhs, rhs] = map[preset] || map.p1;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="156" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{lhs}</text>
      <text x="320" y="216" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">{rhs}</text>
      <StatusPill x={320} y={42} text="pp. 63–64 — Canonical Decimal Regrouping" tone="emerald" width={332} />
      <NoteFooter text="Exchange every group of 10 lower units into 1 unit of the next higher column." y={346} />
    </LabCanvas>
  );
}

/* S16 — Fraction-to-Decimal Workshop */
export function Sim16FracToDec({ preset = 'f2' }) {
  const map = {
    f1: ['1/2', '5/10', '0.5'],
    f2: ['3/4', '75/100', '0.75'],
    f3: ['4/5', '8/10', '0.8'],
    f4: ['16/1000', '16/1000', '0.016'],
  };
  const [a, b, c] = map[preset] || map.f2;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="168" textAnchor="middle" fill="#0f172a" fontSize="30" fontWeight="900">{a}  =  {b}  =  {c}</text>
      <text x="320" y="220" textAnchor="middle" fill="#059669" fontSize="15" fontWeight="800">Scale denominator to 10, 100, or 1000 for exact decimals!</text>
      <StatusPill x={320} y={42} text="pp. 78–80 — Terminating Fraction → Decimal Conversion" tone="teal" width={368} />
      <NoteFooter text="Preserves exact numerical equivalence across all forms." y={346} />
    </LabCanvas>
  );
}

/* S17 — Millimetre–Centimetre Ruler */
export function Sim17MmCm({ preset = 'm56', values = {} }) {
  const mm = preset === 'm134' ? 134 : values.mm ?? 56;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="162" textAnchor="middle" fill="#0369a1" fontSize="30" fontWeight="900">{mm} mm  =  {(mm / 10).toFixed(1)} cm</text>
      <text x="320" y="216" textAnchor="middle" fill="#334155" fontSize="15.5" fontWeight="800">1 cm = 10 mm  •  1 mm = 0.1 cm</text>
      <StatusPill x={320} y={42} text="pp. 64–65 — Converting Millimetres ↔ Centimetres" tone="sky" width={348} />
      <NoteFooter text="Slide length from 10 mm to 150 mm to check exact decimal cm." y={346} />
    </LabCanvas>
  );
}

/* S18 — Metre–Centimetre–Millimetre Lab */
export function Sim18MetricLab({ preset = 'cm15' }) {
  const map = {
    cm15: ['15 cm', '0.15 m (÷ 100)'],
    mm1: ['1 mm', '0.001 m (÷ 1000)'],
    cm203: ['203.6 cm', '2.036 m (÷ 100)'],
    km: ['1 km', '10,00,000 mm (× 1000 × 1000)'],
  };
  const [a, b] = map[preset] || map.cm15;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="162" textAnchor="middle" fill="#0f172a" fontSize="30" fontWeight="900">{a} = {b}</text>
      <text x="320" y="216" textAnchor="middle" fill="#475569" fontSize="14.5" fontWeight="800">1 km = 1000 m • 1 m = 100 cm = 1000 mm</text>
      <StatusPill x={320} y={42} text="pp. 65–67 — Metric Length Unit Ladder" tone="teal" width={320} />
      <NoteFooter text="Metric conversions move the decimal point cleanly by powers of 10." y={346} />
    </LabCanvas>
  );
}

/* S19 — Rice Heap Weight Explorer */
export function Sim19RiceWeight({ preset = 'g254' }) {
  const g = { g1: 1, g254: 254, g1560: 1560 }[preset] ?? 254;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
      <text x="320" y="162" textAnchor="middle" fill="#0f172a" fontSize="30" fontWeight="900">{g.toLocaleString('en-IN')} g  =  {(g / 1000).toFixed(3)} kg</text>
      <text x="320" y="216" textAnchor="middle" fill="#b45309" fontSize="16" fontWeight="800">1,000 g = 1 kg  •  1 g = 0.001 kg</text>
      <StatusPill x={320} y={42} text="pp. 67–68 — Grams to Kilograms Converter" tone="amber" width={320} />
      <NoteFooter text="Mass is conserved — only the measurement unit shifts by ÷1000." y={346} />
    </LabCanvas>
  );
}

/* S20 — Rupee & Paise Counter */
export function Sim20RupeePaise({ preset = 'p250', values = {} }) {
  const p = preset === 'p36' ? 36 : preset === 'p100' ? 100 : values.p ?? 250;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="162" textAnchor="middle" fill="#0f172a" fontSize="32" fontWeight="900">{p} paise  =  ₹{(p / 100).toFixed(2)}</text>
      <text x="320" y="216" textAnchor="middle" fill="#059669" fontSize="16" fontWeight="800">100 paise = ₹1.00  •  1 paisa = ₹0.01</text>
      <StatusPill x={320} y={42} text="pp. 68–69 — Integer Paise ↔ Decimal Rupees" tone="emerald" width={332} />
      <NoteFooter text="Using integer paise keeps money calculations 100% exact." y={346} />
    </LabCanvas>
  );
}

/* S21 — Decimal Number Line Microscope */
export function Sim21Microscope({ preset = 'b' }) {
  const cfg = {
    a: { lo: 1, hi: 2, val: 1.4, label: '1.4 lies between 1 and 2 (tenths)' },
    b: { lo: 1.0, hi: 1.1, val: 1.07, label: '1.07 lies between 1.0 and 1.1 (hundredths)' },
    c: { lo: 9.87, hi: 9.88, val: 9.876, label: '9.876 lies between 9.87 and 9.88 (thousandths)' },
  }[preset] || {};
  const frac = (cfg.val - cfg.lo) / (cfg.hi - cfg.lo);
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <line x1="90" y1="196" x2="550" y2="196" stroke="#334155" strokeWidth="3" />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={90 + i * 46} y1="186" x2={90 + i * 46} y2="206" stroke="#475569" strokeWidth={i % 5 === 0 ? 2.5 : 1.2} />
      ))}
      <text x="90" y="232" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="900">{cfg.lo}</text>
      <text x="550" y="232" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="900">{cfg.hi}</text>
      <circle cx={90 + frac * 460} cy="196" r="10" fill="#e11d48" />
      <text x={90 + frac * 460} y="168" textAnchor="middle" fill="#be123c" fontSize="16" fontWeight="900">{cfg.val}</text>
      <StatusPill x={320} y={42} text={cfg.label} tone="sky" width={368} />
      <NoteFooter text="Every interval divides cleanly into 10 equal sub-intervals when zoomed." y={346} />
    </LabCanvas>
  );
}

/* S22 — Equivalent Decimals & Zeros */
export function Sim22TrailingZeros({ preset = 'eq' }) {
  const isEq = preset === 'eq';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={isEq ? '#ecfdf5' : '#fef3c7'} stroke={isEq ? '#10b981' : '#d97706'} strokeWidth="2.5" />
      <text x="320" y="166" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">{isEq ? '0.2  =  0.20  =  0.200' : '0.2  >  0.02  >  0.002'}</text>
      <text x="320" y="220" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="800">{isEq ? 'Trailing zeros after the decimal point preserve value!' : 'Interior zeros shift digits 10× smaller each step!'}</text>
      <StatusPill x={320} y={42} text="p. 71 — Trailing Zeros vs Interior Placeholder Zeros" tone={isEq ? 'emerald' : 'amber'} width={368} />
      <NoteFooter text="Never drop an interior zero like 0.02 — only trailing fractional zeros are equal." y={346} />
    </LabCanvas>
  );
}

/* S23 — Decimal Comparison & Sorting */
export function Sim23DecCompare({ preset = 'p1' }) {
  const map = {
    p1: ['1.23  <  1.32', 'First differing place: Tenths (2 < 3)'],
    p2: ['1.009  <  1.090', 'First differing place: Hundredths (0 < 9)'],
    sort: ['2.499 < 2.567 < 2.675 < 2.698 < 2.768', 'Sorted ascending left-to-right!'],
  };
  const [a, b] = map[preset] || map.p1;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="64" y="102" width="512" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="164" textAnchor="middle" fill="#0f172a" fontSize={preset === 'sort' ? 19 : 30} fontWeight="900">{a}</text>
      <text x="320" y="218" textAnchor="middle" fill="#0f766e" fontSize="15.5" fontWeight="800">{b}</text>
      <StatusPill x={320} y={42} text="pp. 72–73 — Left-to-Right Decimal Comparison" tone="teal" width={348} />
      <NoteFooter text="Pad trailing zeros mentally so every column aligns." y={346} />
    </LabCanvas>
  );
}

/* S24 — Closest Decimal Target */
export function Sim24Closest({ preset = 't109' }) {
  const target = preset === 't109' ? 1.09 : 4;
  const cands = preset === 't109' ? [0.9, 1.1, 1.01, 1.11] : [3.56, 3.65, 3.099];
  const best = closestToTarget(target, cands);
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="144" textAnchor="middle" fill="#475569" fontSize="14.5" fontWeight="800">Target: {target}  •  Candidates: [{cands.join(', ')}]</text>
      <text x="320" y="198" textAnchor="middle" fill="#059669" fontSize="28" fontWeight="900">Closest: {best.val}</text>
      <text x="320" y="236" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">Distance = |{best.val} − {target}| = {best.dist}</text>
      <StatusPill x={320} y={42} text="p. 73 — Distance Beats Matching Prefix Digits!" tone="emerald" width={348} />
      <NoteFooter text="1.1 is only 0.01 from 1.09 — much closer than 1.01 (0.08 away)!" y={346} />
    </LabCanvas>
  );
}
