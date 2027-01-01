// Class 7 Maths Part 2 Chapter 3 — Visual LCM, Patterns & Scaling (S12–S20)
import { LabCanvas, FcBackdrop, PrimeChip, StatusPill, NoteFooter } from './FcPrimitives';
import { gcd, lcm, formatPrimePower } from '../numberTheory';

/* S12 — Cloth Toran Strip Aligner */
export function Sim12ToranAlign({ preset = 'p6_8', values = {} }) {
  const a = values.a ?? (preset === 'p5_7' ? 5 : preset === 'p4_10' ? 4 : 6);
  const b = values.b ?? (preset === 'p5_7' ? 7 : preset === 'p4_10' ? 10 : 8);
  const L = lcm(a, b);
  const maxRuler = Math.max(24, L);
  const toX = (v) => 60 + (v / maxRuler) * 520;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      {/* Rail A */}
      {Array.from({ length: Math.floor(maxRuler / a) }, (_, i) => (
        <rect key={`a${i}`} x={toX(i * a)} y={120} width={Math.max(4, toX(a) - toX(0) - 2)} height={34} rx="5" fill="#0f766e" />
      ))}
      <text x="60" y="110" fill="#0f766e" fontSize="11" fontWeight="800">Strip A ({a} cm)</text>

      {/* Rail B */}
      {Array.from({ length: Math.floor(maxRuler / b) }, (_, i) => (
        <rect key={`b${i}`} x={toX(i * b)} y={180} width={Math.max(4, toX(b) - toX(0) - 2)} height={34} rx="5" fill="#0284c7" />
      ))}
      <text x="60" y="172" fill="#0284c7" fontSize="11" fontWeight="800">Strip B ({b} cm)</text>

      {/* Alignment pin at LCM */}
      <line x1={toX(L)} y1={108} x2={toX(L)} y2={236} stroke="#e11d48" strokeWidth="3" strokeDasharray="5 3" />
      <text x={toX(L)} y={254} textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="900">Match: {L} cm</text>

      <StatusPill x={320} y={42} text={`First Alignment = LCM(${a}, ${b}) = ${L} cm`} tone="emerald" width={316} />
      <NoteFooter text="Strips align again forever at 2×LCM, 3×LCM, ... (no largest common multiple!)." y={346} />
    </LabCanvas>
  );
}

/* S13 — Free Gajak Calendar Coincidence */
export function Sim13GajakCalendar({ preset = 'p7_10' }) {
  const [d1, d2] = preset === 'p6_9' ? [6, 9] : [7, 10];
  const L = lcm(d1, d2);
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <rect x="64" y="114" width="512" height="142" rx="14" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
      <text x="320" y="150" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="900">Event A every {d1} days:  {d1}, {d1 * 2}, {d1 * 3}, ... , {L}</text>
      <text x="320" y="186" textAnchor="middle" fill="#0284c7" fontSize="14" fontWeight="900">Event B every {d2} days:  {d2}, {d2 * 2}, {d2 * 3}, ... , {L}</text>
      <text x="320" y="232" textAnchor="middle" fill="#e11d48" fontSize="18" fontWeight="900">Next Coincidence: Day {L}!</text>
      <StatusPill x={320} y={42} text={`LCM(${d1}, ${d2}) = Day ${L}`} tone="amber" width={260} />
      <NoteFooter text="Notice (6, 9) coincides at Day 18 — NOT 6×9 = 54 — because they share factor 3!" y={346} />
    </LabCanvas>
  );
}

/* S14 — Idli-Vada Multiples Grid */
export function Sim14IdliVada({ preset = 'p4_6' }) {
  const [a, b] = preset === 'p7_11' ? [7, 11] : preset === 'p6_8' ? [6, 8] : [4, 6];
  const L = lcm(a, b);
  const items = Array.from({ length: 12 }, (_, i) => (i + 1) * a).slice(0, 8);
  const bSet = Array.from({ length: 12 }, (_, i) => (i + 1) * b).slice(0, 8);
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <g transform="translate(64, 112)">
        <text x="0" y="0" fill="#0f766e" fontSize="12" fontWeight="900">IDLI (×{a}):</text>
        {items.map((v, i) => (
          <g key={v} transform={`translate(${i * 62}, 14)`}>
            <rect x="0" y="0" width="54" height="36" rx="8" fill={v === L ? '#facc15' : '#ccfbf1'} stroke={v === L ? '#ca8a04' : '#0f766e'} strokeWidth="2" />
            <text x="27" y="23" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">{v}</text>
          </g>
        ))}
        <text x="0" y="96" fill="#0284c7" fontSize="12" fontWeight="900">VADA (×{b}):</text>
        {bSet.map((v, i) => (
          <g key={v} transform={`translate(${i * 62}, 110)`}>
            <rect x="0" y="0" width="54" height="36" rx="8" fill={v === L ? '#facc15' : '#e0f2fe'} stroke={v === L ? '#ca8a04' : '#0284c7'} strokeWidth="2" />
            <text x="27" y="23" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">{v}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={`First “Idli-Vada!” Match = LCM(${a}, ${b}) = ${L}!`} tone="emerald" width={344} />
      <NoteFooter text="Common multiples light up in both rows — the earliest match is always LCM." y={346} />
    </LabCanvas>
  );
}

/* S15 — Multiple-Contains-Factor Prime View */
export function Sim15MultipleContains({ preset = 'p36' }) {
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      {preset === 'p36' ? (
        <g transform="translate(86, 118)">
          <text x="234" y="0" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="900">36 = 2 × 2 × 3 × 3</text>
          {[2, 2, 3, 3].map((p, i) => <PrimeChip key={`a${i}`} x={166 + i * 44} y={38} p={p} size={32} />)}
          <text x="234" y="96" textAnchor="middle" fill="#0284c7" fontSize="14" fontWeight="900">648 = (2 × 2 × 3 × 3) × (2 × 3 × 3)</text>
          {[2, 2, 3, 3, 2, 3, 3].map((p, i) => <PrimeChip key={`b${i}`} x={100 + i * 44} y={134} p={p} size={32} dim={i >= 4} />)}
        </g>
      ) : (
        <g transform="translate(86, 128)">
          <text x="234" y="0" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">14 = 2 × 7  •  35 = 5 × 7  →  LCM = 2 × 5 × 7 = 70</text>
          <PrimeChip x={188} y={56} p={2} size={36} /><PrimeChip x={234} y={56} p={5} size={36} /><PrimeChip x={280} y={56} p={7} size={36} />
          <text x="234" y="114" textAnchor="middle" fill="#be123c" fontSize="12" fontWeight="800">Drop 2 → fails 14 • Drop 5 → fails 35 • Drop 7 → fails BOTH!</text>
        </g>
      )}
      <StatusPill x={320} y={42} text="Every Multiple Contains the Base Number’s Primes!" tone="teal" width={356} />
      <NoteFooter text="LCM holds the bare minimum primes needed to stay divisible by both numbers." y={346} />
    </LabCanvas>
  );
}

/* S16 — Maximum-Exponent LCM Builder */
export function Sim16MaxExpLcm({ preset = 'p96_360' }) {
  const cases = {
    p96_360: { nums: [96, 360], ans: 1440, expr: '2⁵ × 3² × 5 = 1440' },
    p14_35: { nums: [14, 35], ans: 70, expr: '2 × 5 × 7 = 70' },
    p3: { nums: [105, 195, 65], ans: 1365, expr: '3 × 5 × 7 × 13 = 1365' },
  };
  const c = cases[preset] || cases.p96_360;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <g transform="translate(106, 98)">
        {c.nums.map((n, i) => (
          <g key={n} transform={`translate(0, ${i * 56})`}>
            <rect x="0" y="0" width="428" height="42" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="18" y="26" fill="#0f172a" fontSize="14" fontWeight="900">{n} = {formatPrimePower(n)}</text>
          </g>
        ))}
      </g>
      <text x="320" y="294" textAnchor="middle" fill="#0284c7" fontSize="14.5" fontWeight="900">Maximum Exponents → LCM = {c.expr}</text>
      <StatusPill x={320} y={42} text={`LCM(${c.nums.join(', ')}) = ${c.ans}`} tone="sky" width={296} />
      <NoteFooter text="Take the tallest stack (maximum exponent) of every prime appearing in ANY row." y={346} />
    </LabCanvas>
  );
}

/* S17 — Repeating Blue Stars Pattern (p. 63 Q1 — verified periods 6 & 4!) */
export function Sim17BlueStars({ preset = 'p16' }) {
  const cols = preset === 'p28' ? 28 : 16;
  const r1 = ['#facc15', '#22c55e', '#f97316', '#3b82f6', '#ec4899', '#94a3b8']; // period 6 (blue at idx 3 -> col 4,10,16...)
  const r2 = ['#22c55e', '#f97316', '#facc15', '#3b82f6']; // period 4 (blue at idx 3 -> col 4,8,12,16...)
  const step = Math.min(30, 520 / cols);
  const ox = 320 - (cols * step) / 2 + step / 2;

  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      {Array.from({ length: cols }, (_, i) => {
        const col = i + 1;
        const c1 = r1[i % 6], c2 = r2[i % 4];
        const hit = c1 === '#3b82f6' && c2 === '#3b82f6';
        return (
          <g key={col}>
            {hit && <rect x={ox + i * step - step / 2} y="114" width={step} height="132" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />}
            <circle cx={ox + i * step} cy="146" r={step * 0.34} fill={c1} stroke="#0f172a" strokeWidth="0.8" />
            <circle cx={ox + i * step} cy="210" r={step * 0.34} fill={c2} stroke="#0f172a" strokeWidth="0.8" />
            {(col % 4 === 0 || col === 1) && (
              <text x={ox + i * step} y="264" textAnchor="middle" fill={hit ? '#1d4ed8' : '#475569'} fontSize="9.5" fontWeight="900">{col}</text>
            )}
          </g>
        );
      })}
      <StatusPill x={320} y={42} text="Row 1 (Period 6) & Row 2 (Period 4) → Blue Meets at 4, 16, 28!" tone="sky" width={388} />
      <NoteFooter text="p. 63 Q1: LCM(6, 4) = 12 steps between consecutive blue-star alignments!" y={346} />
    </LabCanvas>
  );
}

/* S18 — Algebraic Generaliser */
export function Sim18AlgebraGeneral({ preset = 'consec' }) {
  const info = {
    consec: { title: 'Consecutive Integers: n & n+1', hcf: 'Always 1 (Coprime)', lcm: 'Always n(n+1)', ex: '(7,8): HCF 1, LCM 56' },
    even: { title: 'Consecutive Even: 2n & 2n+2', hcf: 'Always 2', lcm: 'Always 2n(n+1)', ex: '(10,12): HCF 2, LCM 60' },
    mult: { title: 'Factor–Multiple Pair: n & kn', hcf: 'Always n', lcm: 'Always kn', ex: '(6,24): HCF 6, LCM 24' },
  }[preset] || { title: '', hcf: '', lcm: '', ex: '' };
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <rect x="86" y="102" width="468" height="174" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="142" textAnchor="middle" fill="#0f766e" fontSize="16" fontWeight="900">{info.title}</text>
      <text x="320" y="182" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800">HCF = {info.hcf}</text>
      <text x="320" y="214" textAnchor="middle" fill="#0284c7" fontSize="14.5" fontWeight="800">LCM = {info.lcm}</text>
      <text x="320" y="250" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="700">Example: {info.ex}</text>
      <StatusPill x={320} y={42} text="Algebraic Families Hold for ALL Positive Integers n!" tone="emerald" width={356} />
      <NoteFooter text="Writing pairs algebraically proves the rule forever — beyond just checking examples." y={346} />
    </LabCanvas>
  );
}

/* S19 — Doubling & HCF Scaling Lab */
export function Sim19ScalingLab({ preset = 'k2', values = {} }) {
  const k = values.k ?? (preset === 'k1' ? 1 : preset === 'k5' ? 5 : 2);
  const a = 270 * k, b = 50 * k;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <rect x="86" y="102" width="468" height="174" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="144" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">
        Base: HCF(270, 50) = 10   •   LCM = 1,350
      </text>
      <text x="320" y="192" textAnchor="middle" fill="#0f766e" fontSize="18" fontWeight="900">
        Scaled (×{k}): HCF({a}, {b}) = {gcd(a, b)}
      </text>
      <text x="320" y="232" textAnchor="middle" fill="#0284c7" fontSize="16" fontWeight="800">
        LCM({a}, {b}) = {lcm(a, b).toLocaleString('en-IN')}
      </text>
      <StatusPill x={320} y={42} text={`Scaling Both by ${k}× Multiplies HCF & LCM by ${k}×!`} tone="teal" width={356} />
      <NoteFooter text="HCF(ka, kb) = k × HCF(a, b) and LCM(ka, kb) = k × LCM(a, b)." y={346} />
    </LabCanvas>
  );
}

/* S20 — Common-Multiplier Coprime Condition */
export function Sim20CoprimeMult({ preset = 'extra' }) {
  const cases = {
    extra: { k: 14, a: 6, b: 9, extra: 3, ok: false },
    cop: { k: 10, a: 38, b: 21, extra: 1, ok: true },
    extra2: { k: 18, a: 10, b: 15, extra: 5, ok: false },
  };
  const c = cases[preset] || cases.extra;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <rect x="86" y="102" width="468" height="174" rx="16" fill="#ffffff" stroke={c.ok ? '#10b981' : '#e11d48'} strokeWidth="2.4" />
      <text x="320" y="146" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">
        ({c.k} × {c.a},  {c.k} × {c.b})
      </text>
      <text x="320" y="188" textAnchor="middle" fill={c.ok ? '#065f46' : '#be123c'} fontSize="15" fontWeight="800">
        HCF({c.a}, {c.b}) = {c.extra} {c.ok ? '(Coprime ✓)' : '(Extra Shared Factor!)'}
      </text>
      <text x="320" y="232" textAnchor="middle" fill="#0284c7" fontSize="20" fontWeight="900">
        HCF = {c.k} × {c.extra} = {c.k * c.extra}
      </text>
      <StatusPill x={320} y={42} text={c.ok ? 'Coprime Remainder → HCF Equals k Exactly!' : `Extra Shared ${c.extra} Raises HCF Above ${c.k}!`} tone={c.ok ? 'emerald' : 'rose'} width={356} />
      <NoteFooter text="HCF(ka, kb) = k happens if and only if a and b are coprime." y={346} />
    </LabCanvas>
  );
}
