// Class 7 Maths Part 1 — Chapter 8 Sims 01–12 (Repeated Fractions & Multiplication Visuals)
import { LabCanvas, FracBackdrop, StatusPill, NoteFooter } from './FracPrimitives';
import { reduceFrac, fmtFrac, toMixedString } from '../fracEngine';

// S01: Walking Distance Repeater (h × 1/4 km)
export function Sim01WalkRepeat({ values }) {
  const h = values?.h ?? 3;
  const r = reduceFrac(h, 4);
  const seg = 64;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={`${h} × 1/4 km = ${h}/4 km  (= ${toMixedString(r)} km)`} color="#0f766e" />

      <g transform="translate(88, 134)">
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} transform={`translate(${i * seg + Math.floor(i / 4) * 16}, 0)`}>
            <rect x="0" y="0" width={seg - 4} height="74" rx="10" fill={i < h ? '#0d9488' : '#e2e8f0'} stroke={i < h ? '#115e59' : '#94a3b8'} strokeWidth="2" />
            <text x={(seg - 4) / 2} y="34" textAnchor="middle" fontSize="15" fontWeight="900" fill={i < h ? '#ffffff' : '#64748b'}>1/4</text>
            <text x={(seg - 4) / 2} y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill={i < h ? '#ccfbf1' : '#94a3b8'}>hr {i + 1}</text>
          </g>
        ))}
        <line x1="0" y1="98" x2={seg * 4 - 4} y2="98" stroke="#0f766e" strokeWidth="3" />
        <text x={seg * 2} y="118" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0f766e">1 whole km (4 quarters)</text>
      </g>

      <NoteFooter text="Adding 1/4 km for h hours gives h/4 km — 4 quarters make 1 full kilometre." y={346} />
    </LabCanvas>
  );
}

// S02: Fractional Walking Time (k/5 × 3 km)
export function Sim02FracTime({ preset }) {
  const k = preset === 't1' ? 1 : preset === 't3' ? 3 : 2;
  const r = reduceFrac(k * 3, 5);

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={460} text={`${k}/5 × 3 km = ${fmtFrac(r)} km  (= ${toMixedString(r)} km)`} color="#1d4ed8" />

      <g transform="translate(88, 134)">
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 92}, 0)`}>
            <rect x="0" y="0" width="84" height="78" rx="10" fill={i < k ? '#2563eb' : '#e2e8f0'} stroke={i < k ? '#1e3a8a' : '#94a3b8'} strokeWidth="2" />
            <text x="42" y="36" textAnchor="middle" fontSize="16" fontWeight="900" fill={i < k ? '#ffffff' : '#64748b'}>3/5</text>
            <text x="42" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={i < k ? '#dbeafe' : '#94a3b8'}>km</text>
          </g>
        ))}
        <path d="M 0 96 L 0 108 L 452 108 L 452 96" fill="none" stroke="#1e3a8a" strokeWidth="2.5" />
        <text x="226" y="130" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e3a8a">Whole 1-hour walk = 3 km (5 equal pieces of 3/5 km)</text>
      </g>

      <NoteFooter text="Multiply numerator by the whole: (k × 3) ÷ 5 = 3k/5 km." y={346} />
    </LabCanvas>
  );
}

// S03: Grandchildren Land Shares (n × 2/3)
export function Sim03LandShares({ values }) {
  const n = values?.n ?? 5;
  const r = reduceFrac(n * 2, 3);

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={460} text={`${n} × 2/3 = ${n * 2}/3  (= ${toMixedString(r)} units)`} color="#047857" />

      <g transform={`translate(${320 - (n * 92) / 2}, 134)`}>
        {Array.from({ length: n }).map((_, i) => (
          <g key={i} transform={`translate(${i * 92}, 0)`}>
            <rect x="4" y="0" width="80" height="86" rx="12" fill="#d1fae5" stroke="#059669" strokeWidth="2.5" />
            <text x="44" y="38" textAnchor="middle" fontSize="22" fontWeight="900" fill="#065f46">2/3</text>
            <text x="44" y="66" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">Child {i + 1}</text>
          </g>
        ))}
      </g>

      <NoteFooter text="Repeated addition of 2/3 five times gives 10/3 = 3 1/3 land units." y={346} />
    </LabCanvas>
  );
}

// S04: Internet Time Cost (mixed × ₹8)
export function Sim04InternetCost({ preset }) {
  const isP2 = preset === 'p2';
  const label = isP2 ? '2 1/2 hr = 5/2 hr  ⇒  (5/2) × ₹8 = ₹20' : '1 1/4 hr = 5/4 hr  ⇒  (5/4) × ₹8 = ₹10';
  const parts = isP2 ? ['₹8 (1 hr)', '₹8 (1 hr)', '₹4 (1/2 hr)'] : ['₹8 (1 hr)', '₹2 (1/4 hr)'];

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={470} text={label} color="#b45309" />

      <g transform="translate(95, 118)">
        {parts.map((p, i) => (
          <g key={p + i} transform={`translate(${i * (450 / parts.length)}, 0)`}>
            <rect x="6" y="0" width={450 / parts.length - 12} height="96" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
            <text x={(450 / parts.length) / 2} y="54" textAnchor="middle" fontSize="18" fontWeight="900" fill="#92400e">{p}</text>
          </g>
        ))}
      </g>

      <rect x="145" y="246" width="350" height="48" rx="12" fill="#b45309" />
      <text x="320" y="276" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffff">Total Cost = {isP2 ? '₹20' : '₹10'}</text>
      <NoteFooter text="Convert mixed numbers to improper fractions before multiplying!" y={346} />
    </LabCanvas>
  );
}

// S05: Milk Calendar (1/2 glass/day)
export function Sim05MilkCal({ preset }) {
  const isJan = preset === 'jan';
  const days = isJan ? 31 : 7;
  const r = reduceFrac(days, 2);

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={`${days} days × 1/2 glass = ${days}/2  (= ${toMixedString(r)} glasses)`} color="#0369a1" />

      <g transform="translate(105, 114)">
        <rect x="0" y="0" width="430" height="162" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
        <text x="215" y="54" textAnchor="middle" fontSize="28" fontWeight="900" fill="#0369a1">{days} × 1/2 = {days}/2</text>
        <text x="215" y="100" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f766e">= {toMixedString(r)} glasses</text>
        <text x="215" y="136" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">{isJan ? 'January has 31 days (15 full pairs + 1 half!)' : '1 week has 7 days (3 full pairs + 1 half!)'}</text>
      </g>

      <NoteFooter text="Two half glasses equal one full glass of milk." y={346} />
    </LabCanvas>
  );
}

// S06: Canal Construction (d/8 km)
export function Sim06Canal({ values }) {
  const d = values?.d ?? 5;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={`${d} days × 1/8 km/day = ${d}/8 km  (= ${fmtFrac(reduceFrac(d, 8))} km)`} color="#0f766e" />

      <g transform="translate(80, 144)">
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 60}, 0)`}>
            <rect x="2" y="0" width="54" height="68" rx="8" fill={i < d ? '#0d9488' : '#e2e8f0'} stroke={i < d ? '#115e59' : '#94a3b8'} strokeWidth="2" />
            <text x="29" y="34" textAnchor="middle" fontSize="13" fontWeight="900" fill={i < d ? '#ffffff' : '#64748b'}>1/8</text>
            <text x="29" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill={i < d ? '#ccfbf1' : '#94a3b8'}>D{i + 1}</text>
          </g>
        ))}
      </g>

      <NoteFooter text="Eight days of 1/8 km per day completes exactly 1 km of canal." y={346} />
    </LabCanvas>
  );
}

// S07: Oil Sharing (w × 5/3 L)
export function Sim07OilSharing({ values }) {
  const w = values?.w ?? 4;
  const r = reduceFrac(w * 5, 3);

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={470} text={`${w} week${w > 1 ? 's' : ''} × (5/3 L) = ${w * 5}/3 L  (= ${toMixedString(r)} L/family)`} color="#b45309" />

      <g transform={`translate(${320 - (w * 112) / 2}, 134)`}>
        {Array.from({ length: w }).map((_, i) => (
          <g key={i} transform={`translate(${i * 112}, 0)`}>
            <rect x="4" y="0" width="98" height="96" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
            <text x="53" y="42" textAnchor="middle" fontSize="22" fontWeight="900" fill="#92400e">5/3 L</text>
            <text x="53" y="72" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">Week {i + 1}</text>
          </g>
        ))}
      </g>

      <NoteFooter text="Sharing 5 L among 3 families gives 5/3 L per family each week — 20/3 L over 4 weeks." y={346} />
    </LabCanvas>
  );
}

// S08: Moon Setting Clock (50 min = 5/6 hr per day)
export function Sim08MoonClock({ preset }) {
  const d = preset === 'd1' ? 1 : preset === 'd2' ? 2 : preset === 'd3' ? 3 : 0;
  const labels = ['Mon — 10:00 pm (+0 min)', 'Tue — 10:50 pm (+5/6 hr)', 'Wed — 11:40 pm (+1 2/3 hr)', 'Thu — 12:30 am (+2 1/2 hr)'];

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill x={320} y={42} w={460} text={labels[d]} color="#4338ca" />

      <g transform="translate(88, 120)">
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${i * 118}, 0)`}>
            <rect x="0" y="0" width="106" height="114" rx="14" fill={i <= d ? '#4338ca' : '#e2e8f0'} />
            <text x="53" y="34" textAnchor="middle" fontSize="13" fontWeight="900" fill={i <= d ? '#e0e7ff' : '#475569'}>{['Mon', 'Tue', 'Wed', 'Thu'][i]}</text>
            <text x="53" y="68" textAnchor="middle" fontSize="14" fontWeight="900" fill={i <= d ? '#ffffff' : '#64748b'}>{['10:00 pm', '10:50 pm', '11:40 pm', '12:30 am'][i]}</text>
            <text x="53" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill={i <= d ? '#c7d2fe' : '#94a3b8'}>+{i * 50} min</text>
          </g>
        ))}
      </g>

      <NoteFooter text="Simplified textbook model: 3 × 50 min = 150 min = 2 1/2 hours later on Thursday." y={346} />
    </LabCanvas>
  );
}

// S09: Mixed Fraction Converter (7 × 3/5 = 21/5 = 4 1/5)
export function Sim09MixedConvert({ preset }) {
  const isP2 = preset === 'p2';
  const count = isP2 ? 5 : 7;
  const num = isP2 ? 2 : 3;
  const den = isP2 ? 3 : 5;
  const r = reduceFrac(count * num, den);

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={`${count} × ${num}/${den}  =  ${count * num}/${den}  =  ${toMixedString(r)}`} color="#0f766e" />

      <g transform="translate(105, 118)">
        <rect x="0" y="0" width="430" height="154" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
        <text x="215" y="56" textAnchor="middle" fontSize="30" fontWeight="900" fill="#0f172a">{count * num}/{den}  =  {toMixedString(r)}</text>
        <text x="215" y="106" textAnchor="middle" fontSize="15" fontWeight="800" fill="#047857">
          {Math.floor((count * num) / den)} full wholes ({Math.floor((count * num) / den) * den}/{den}) + {(count * num) % den}/{den} leftover
        </text>
      </g>

      <NoteFooter text="Divide numerator by denominator: quotient = whole part, remainder = fractional part." y={346} />
    </LabCanvas>
  );
}

// S10: Tortoise Half Hour (1/2 × 1/4 = 1/8)
export function Sim10TortoiseHalf({ preset }) {
  const half = preset === 'h';

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={460} text={half ? '1/2 of 1/4 km = 1/2 × 1/4 = 1/8 km' : 'In 1 hour, tortoise walks 1/4 km'} color="#047857" />

      <g transform="translate(80, 128)">
        {Array.from({ length: 4 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 120}, 0)`}>
            <rect x="0" y="0" width="114" height="90" rx="10" fill={i === 0 ? (half ? '#d1fae5' : '#059669') : '#e2e8f0'} stroke="#065f46" strokeWidth="2" />
            {i === 0 && half && (
              <rect x="0" y="0" width="57" height="90" rx="8" fill="#059669" />
            )}
            <text x="57" y="52" textAnchor="middle" fontSize="16" fontWeight="900" fill={i === 0 ? '#ffffff' : '#64748b'}>
              {i === 0 && half ? '1/8  |  1/8' : '1/4 km'}
            </text>
          </g>
        ))}
      </g>

      <NoteFooter text="Half of one quarter creates eight equal parts of the whole: 1/8 km." y={346} />
    </LabCanvas>
  );
}

// S11: Two Direction Fraction Grid (3/5 × 2/3 = 2/5)
export function Sim11TwoDirGrid({ preset }) {
  const isP2 = preset === 'p2';
  const rows = isP2 ? 4 : 3;
  const cols = 5;
  const rShade = isP2 ? 3 : 2;
  const cShade = isP2 ? 2 : 3;
  const res = reduceFrac(rShade * cShade, rows * cols);
  const cw = 300 / cols;
  const ch = 168 / rows;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={`${cShade}/${cols} × ${rShade}/${rows} = ${rShade * cShade}/${rows * cols} = ${fmtFrac(res)}`} color="#1d4ed8" />

      <g transform="translate(170, 96)">
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => {
            const inR = r < rShade;
            const inC = c < cShade;
            const fill = inR && inC ? '#1d4ed8' : inR ? '#bfdbfe' : inC ? '#fde68a' : '#ffffff';
            return <rect key={`${r}-${c}`} x={c * cw} y={r * ch} width={cw} height={ch} fill={fill} stroke="#334155" strokeWidth="2" />;
          })
        )}
      </g>
      <text x="320" y="294" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">
        Overlap = {rShade * cShade} dark-blue cells out of {rows * cols} total = {fmtFrac(res)}
      </text>

      <NoteFooter text="Overlapping row-shaded and column-shaded regions directly compute the product!" y={346} />
    </LabCanvas>
  );
}

// S12: Fraction Rectangle Area (1/4 × 1/5 = 1/20)
export function Sim12FracArea({ preset }) {
  const isM = preset === 'm';
  const rS = isM ? 2 : 1;
  const cS = isM ? 3 : 1;
  const res = reduceFrac(rS * cS, 20);

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={`Area = ${rS}/4 × ${cS}/5 = ${rS * cS}/20  (= ${fmtFrac(res)} sq unit)`} color="#0369a1" />

      <g transform="translate(195, 94)">
        {Array.from({ length: 4 }).map((_, r) =>
          Array.from({ length: 5 }).map((__, c) => (
            <rect key={`${r}-${c}`} x={c * 50} y={r * 42} width="50" height="42" fill={r < rS && c < cS ? '#0284c7' : '#ffffff'} stroke="#334155" strokeWidth="1.8" />
          ))
        )}
      </g>

      <NoteFooter text="Inside a 1×1 unit square, 4 × 5 = 20 tiny rectangles each have area 1/20 sq unit." y={346} />
    </LabCanvas>
  );
}
