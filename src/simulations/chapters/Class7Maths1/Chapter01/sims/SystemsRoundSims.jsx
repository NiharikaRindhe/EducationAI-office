// Class 7 Maths Part 1 Chapter 1 — Number Systems, Rounding, Census & Products (S11–S20)
import { LabCanvas, NumBackdrop, StatusPill, NoteFooter } from './NumPrimitives';
import { fmtIndian, fmtIntl, roundNearest, CITY_POPS } from '../largeNumbers';

/* S11 — Power of Ten Elevator */
export function Sim11Elevator({ preset = 'crore' }) {
  const levels = [
    ['lakh', '1 Lakh = 10⁵', '1,00,000'],
    ['crore', '1 Crore = 10⁷ = 100 Lakhs', '1,00,00,000'],
    ['arab', '1 Arab = 10⁹ = 100 Crores', '1,00,00,00,000'],
  ];
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <g transform="translate(86, 102)">
        {levels.map(([id, name, val], i) => {
          const active = preset === id;
          return (
            <g key={id} transform={`translate(0, ${i * 64})`}>
              <rect x="0" y="0" width="468" height="48" rx="12" fill={active ? '#0f766e' : '#ffffff'} stroke="#0f766e" strokeWidth="2" />
              <text x="18" y="30" fill={active ? '#ffffff' : '#0f172a'} fontSize="14.5" fontWeight="900">{name}</text>
              <text x="450" y="30" textAnchor="end" fill={active ? '#99f6e4' : '#0f766e'} fontSize="14" fontWeight="900" fontFamily="ui-monospace, monospace">{val}</text>
            </g>
          );
        })}
      </g>
      <StatusPill x={320} y={42} text="pp. 8–9 — Climbing Powers of 10: Lakh → Crore → Arab" tone="teal" width={360} />
      <NoteFooter text="Every two steps up multiplies by 100 (100 lakhs = 1 crore; 100 crores = 1 arab)." y={346} />
    </LabCanvas>
  );
}

/* S12 — Indian vs International Number System */
export function Sim12Systems({ preset = 'c1' }) {
  const map = {
    c1: { n: 10000000, ind: '1 Crore', intl: '10 Million' },
    b1: { n: 1000000000, ind: '1 Arab (100 Crore)', intl: '1 Billion' },
    city: { n: 12442373, ind: '1.24 Crore', intl: '12.44 Million' },
  };
  const c = map[preset] || map.c1;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <g transform="translate(86, 102)">
        <rect x="0" y="0" width="468" height="72" rx="12" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.4" />
        <text x="20" y="28" fill="#0f766e" fontSize="12" fontWeight="900">INDIAN (3–2–2): {c.ind}</text>
        <text x="20" y="56" fill="#0f172a" fontSize="26" fontWeight="900" fontFamily="ui-monospace, monospace">{fmtIndian(c.n)}</text>
        <rect x="0" y="96" width="468" height="72" rx="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.4" />
        <text x="20" y="124" fill="#0284c7" fontSize="12" fontWeight="900">INTERNATIONAL (3–3–3): {c.intl}</text>
        <text x="20" y="152" fill="#0f172a" fontSize="26" fontWeight="900" fontFamily="ui-monospace, monospace">{fmtIntl(c.n)}</text>
      </g>
      <StatusPill x={320} y={42} text="pp. 8–9 — Same Value, Different Comma Grouping!" tone="sky" width={348} />
      <NoteFooter text="1 crore = 10 million; 1 arab = 100 crore = 1 billion!" y={346} />
    </LabCanvas>
  );
}

/* S13 — Exact or Approximate? */
export function Sim13ExactApprox({ preset = 'approx' }) {
  const rows = preset === 'approx'
    ? [['City population', '≈ 1.24 crore OK'], ['Distance to Moon', '≈ 3,84,400 km OK'], ['Crowd at stadium', '≈ 50,000 OK']]
    : [['Mobile phone number', 'Must be 100% exact!'], ['Bank OTP / PIN code', 'Must be 100% exact!'], ['Train ticket PNR', 'Must be 100% exact!']];
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <g transform="translate(86, 102)">
        {rows.map(([a, b], i) => (
          <g key={a} transform={`translate(0, ${i * 64})`}>
            <rect x="0" y="0" width="468" height="48" rx="12" fill={preset === 'approx' ? '#ecfdf5' : '#fff1f2'} stroke={preset === 'approx' ? '#10b981' : '#e11d48'} strokeWidth="2" />
            <text x="18" y="30" fill="#0f172a" fontSize="14.5" fontWeight="900">{a}</text>
            <text x="450" y="30" textAnchor="end" fill={preset === 'approx' ? '#059669' : '#be123c'} fontSize="13.5" fontWeight="900">{b}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="pp. 9–10 — When Rounding Works vs Must Stay Exact" tone={preset === 'approx' ? 'emerald' : 'rose'} width={356} />
      <NoteFooter text="Identifiers lose all meaning when rounded — quantities often benefit from approximation." y={346} />
    </LabCanvas>
  );
}

/* S14 — School Sweet Distribution */
export function Sim14Sweets({ preset = 'o750', values = {} }) {
  const att = values.att ?? 732;
  const order = preset === 'o700' ? 700 : 750;
  const diff = order - att;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={diff >= 0 ? '#ecfdf5' : '#fff1f2'} stroke={diff >= 0 ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#334155" fontSize="16" fontWeight="800">Attendance = {att}  •  Order = {order} sweets</text>
      <text x="320" y="210" textAnchor="middle" fill={diff >= 0 ? '#059669' : '#be123c'} fontSize="28" fontWeight="900">
        {diff >= 0 ? `Surplus: +${diff} sweets ✓` : `Shortage: ${diff} sweets ✗`}
      </text>
      <StatusPill x={320} y={42} text="p. 10 — Why Practical Rounding Often Rounds UP!" tone={diff >= 0 ? 'emerald' : 'rose'} width={348} />
      <NoteFooter text="For 732 students: ordering 700 leaves 32 without sweets; 750 leaves 18 spare!" y={346} />
    </LabCanvas>
  );
}

/* S15 — Nearest Neighbour Number Line */
export function Sim15NearestRound({ preset = '100000' }) {
  const val = 67285183;
  const place = Number(preset);
  const rounded = roundNearest(val, place);
  const lo = Math.floor(val / place) * place;
  const hi = lo + place;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <line x1="90" y1="192" x2="550" y2="192" stroke="#334155" strokeWidth="3" />
      <circle cx="90" cy="192" r="7" fill="#64748b" />
      <text x="90" y="220" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="800">{fmtIndian(lo)}</text>
      <circle cx="550" cy="192" r="7" fill="#64748b" />
      <text x="550" y="220" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="800">{fmtIndian(hi)}</text>
      <circle cx={90 + ((val - lo) / place) * 460} cy="192" r="10" fill="#0f766e" />
      <text x={90 + ((val - lo) / place) * 460} y="166" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="900">{fmtIndian(val)}</text>
      <text x="320" y="278" textAnchor="middle" fill="#059669" fontSize="20" fontWeight="900">Rounded → {fmtIndian(rounded)}</text>
      <StatusPill x={320} y={42} text={`p. 11 — Rounding 6,72,85,183 to Nearest ${fmtIndian(place)}`} tone="teal" width={368} />
      <NoteFooter text="Midpoint ties round upward; to the nearest lakh → 6,73,00,000!" y={346} />
    </LabCanvas>
  );
}

/* S16 — Estimate the Calculation */
export function Sim16EstimateCalc({ preset = 'add' }) {
  const isAdd = preset === 'add';
  const exact = isAdd ? 463128 + 419682 : 1463128 - 490020;
  const est = isAdd ? 500000 + 400000 : 1500000 - 500000;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="144" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{isAdd ? '4,63,128 + 4,19,682' : '14,63,128 − 4,90,020'}</text>
      <text x="320" y="190" textAnchor="middle" fill="#0f766e" fontSize="20" fontWeight="900">Exact = {fmtIndian(exact)}</text>
      <text x="320" y="232" textAnchor="middle" fill="#d97706" fontSize="18" fontWeight="900">Nearest-Lakh Estimate = {fmtIndian(est)} (Δ = {fmtIndian(Math.abs(est - exact))})</text>
      <StatusPill x={320} y={42} text="pp. 11–12 — Exact vs Nearest-Lakh Operand Estimate" tone="amber" width={360} />
      <NoteFooter text="Quick rounding checks catch misplaced digits before accepting exact answers!" y={346} />
    </LabCanvas>
  );
}

/* S17 — Indian City Population Explorer */
export function Sim17CityPops({ preset = 'top' }) {
  const rows = preset === 'top'
    ? CITY_POPS.slice(0, 6)
    : [...CITY_POPS].sort((a, b) => (b.p2011 - b.p2001) / b.p2001 - (a.p2011 - a.p2001) / a.p2001).slice(0, 6);
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <g transform="translate(132, 84)">
        {rows.map((c, i) => {
          const pct = Math.round(((c.p2011 - c.p2001) / c.p2001) * 100);
          const w = preset === 'top' ? (c.p2011 / 13000000) * 380 : (pct / 120) * 380;
          return (
            <g key={c.city} transform={`translate(0, ${i * 38})`}>
              <text x="-10" y="18" textAnchor="end" fill="#0f172a" fontSize="11.5" fontWeight="800">{c.city}</text>
              <rect x="0" y="4" width={w} height="22" rx="5" fill={preset === 'top' ? '#0f766e' : '#f59e0b'} />
              <text x={w + 8} y="19" fill="#334155" fontSize="10.5" fontWeight="900">{preset === 'top' ? fmtIndian(c.p2011) : `+${pct}%`}</text>
            </g>
          );
        })}
      </g>
      <StatusPill x={320} y={42} text="pp. 12–13 — Textbook Historical Census Data (2001 vs 2011)" tone="teal" width={376} />
      <NoteFooter text="Historical 2001/2011 data from textbook — Bengaluru (+96%), Vadodara (+110%) & Surat (+84%) boomed!" y={346} />
    </LabCanvas>
  );
}

/* S18 — Multiplication Regrouping Lab */
export function Sim18MultRegroup({ preset = 'p25' }) {
  const is5 = preset === 'p5';
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{is5 ? '116 × 5' : '824 × 25'}</text>
      <text x="320" y="192" textAnchor="middle" fill="#0284c7" fontSize="18" fontWeight="800">{is5 ? '= 58 × (2 × 5) = 58 × 10' : '= 206 × (4 × 25) = 206 × 100'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="28" fontWeight="900">{is5 ? '= 580!' : '= 20,600!'}</text>
      <StatusPill x={320} y={42} text="pp. 13–14 — Mental Multiplication via Factor Regrouping" tone="emerald" width={368} />
      <NoteFooter text="Pair 2×5 = 10 or 4×25 = 100 to multiply mentally in one step!" y={346} />
    </LabCanvas>
  );
}

/* S19 — Product Digit Explorer */
export function Sim19ProductDigits({ preset = 'p22', values = {} }) {
  const m = preset === 'p32' ? 3 : preset === 'p33' ? 3 : values.m ?? 2;
  const n = preset === 'p32' ? 2 : preset === 'p33' ? 3 : values.n ?? 2;
  const minA = 10 ** (m - 1), maxA = 10 ** m - 1;
  const minB = 10 ** (n - 1), maxB = 10 ** n - 1;
  const lo = minA * minB, hi = maxA * maxB;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="2.4" />
      <text x="320" y="144" textAnchor="middle" fill="#0284c7" fontSize="18" fontWeight="900">{m}-digit × {n}-digit Positive Integers</text>
      <text x="320" y="190" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">Min: {fmtIndian(minA)} × {fmtIndian(minB)} = {fmtIndian(lo)} ({String(lo).length} digits)</text>
      <text x="320" y="232" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">Max: {fmtIndian(maxA)} × {fmtIndian(maxB)} = {fmtIndian(hi)} ({String(hi).length} digits)</text>
      <StatusPill x={320} y={42} text={`Product ALWAYS Has ${m + n - 1} or ${m + n} Digits!`} tone="sky" width={332} />
      <NoteFooter text="Checking digit count catches dropped zeroes or decimal mistakes immediately." y={346} />
    </LabCanvas>
  );
}

/* S20 — Fascinating Large Number Facts */
export function Sim20Facts({ preset = 'moon' }) {
  const map = {
    moon: { title: 'Earth to Moon Distance', val: '3,84,400 km', note: 'About 30 Earth diameters placed side by side!' },
    sun: { title: 'Earth to Sun Distance', val: '15,00,00,000 km', note: '15 crore km — ~390 times farther than the Moon!' },
    heart: { title: 'Human Heartbeats per Year', val: '≈ 3,67,92,000 beats', note: 'At 70 beats/min × 60 × 24 × 365 ≈ 3.68 crore!' },
  };
  const c = map[preset] || map.moon;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="800">{c.title}</text>
      <text x="320" y="206" textAnchor="middle" fill="#0f766e" fontSize="30" fontWeight="900">{c.val}</text>
      <StatusPill x={320} y={42} text="pp. 16–18 — Fascinating Astronomical & Biological Scales" tone="teal" width={368} />
      <NoteFooter text={c.note} y={346} />
    </LabCanvas>
  );
}
