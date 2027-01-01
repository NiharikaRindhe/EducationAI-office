// Class 7 Maths Part 1 — Chapter 8 Sims 13–23 (General Rule, Cancellation, Applied Mult & Inverse)
import { LabCanvas, FracBackdrop, StatusPill, NoteFooter } from './FracPrimitives';

// S13: Unit Fraction Grid (1/m × 1/n)
export function Sim13UnitGrid({ preset }) {
  const isBig = preset === 'b';
  const m = isBig ? 18 : 4;
  const n = isBig ? 12 : 5;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill x={320} y={42} w={460} text={`1/${m} × 1/${n} = 1/(${m} × ${n}) = 1/${m * n}`} color="#4338ca" />
      <g transform="translate(115, 114)">
        <rect x="0" y="0" width="410" height="154" rx="16" fill="#ffffff" stroke="#4338ca" strokeWidth="2.5" />
        <text x="205" y="56" textAnchor="middle" fontSize="30" fontWeight="900" fill="#312e81">1/{m} × 1/{n} = 1/{m * n}</text>
        <text x="205" y="106" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="#475569">{m} rows × {n} columns = {m * n} equal cells in 1 unit square</text>
      </g>
      <NoteFooter text="Multiplying two unit fractions multiplies their denominators directly." y={346} />
    </LabCanvas>
  );
}

// S14: Numerator Denominator Machine (5/12 × 7/18 = 35/216)
export function Sim14NumDenMachine({ preset }) {
  const isP2 = preset === 'p2';
  const [a, b, c, d] = isP2 ? [3, 7, 4, 5] : [5, 12, 7, 18];

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={`${a}/${b} × ${c}/${d} = (${a}×${c}) / (${b}×${d}) = ${a * c}/${b * d}`} color="#0f766e" />
      <g transform="translate(105, 108)">
        <rect x="0" y="0" width="430" height="162" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
        <text x="215" y="52" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0369a1">Top:  {a} × {c} = {a * c}</text>
        <line x1="85" y1="78" x2="345" y2="78" stroke="#0f172a" strokeWidth="3.5" />
        <text x="215" y="114" textAnchor="middle" fontSize="18" fontWeight="900" fill="#b45309">Bottom:  {b} × {d} = {b * d}</text>
        <text x="215" y="144" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857">Result = {a * c}/{b * d}</text>
      </g>
      <NoteFooter text="General rule: multiply numerators together and denominators together." y={346} />
    </LabCanvas>
  );
}

// S15: Cross Cancellation Workshop (12/7 × 5/12 = 5/7)
export function Sim15CrossCancel({ preset }) {
  const cut = preset === 'cut';

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill={cut ? '#ecfdf5' : '#f8fafc'} stroke={cut ? '#6ee7b7' : '#cbd5e1'} />
      <StatusPill x={320} y={42} w={460} text={cut ? 'Cancel 12 ÷ 12 = 1  ⇒  1/7 × 5/1 = 5/7!' : 'Without cancelling: 60/84 (= 5/7 after reducing)'} color={cut ? '#047857' : '#475569'} />

      <g transform="translate(105, 114)">
        <rect x="0" y="0" width="430" height="154" rx="16" fill="#ffffff" stroke={cut ? '#059669' : '#94a3b8'} strokeWidth="2.5" />
        <text x="215" y="64" textAnchor="middle" fontSize="30" fontWeight="900" fill="#0f172a">
          {cut ? '1/7 × 5/1 = 5/7' : '12/7 × 5/12 = 60/84'}
        </text>
        <text x="215" y="114" textAnchor="middle" fontSize="14" fontWeight="800" fill={cut ? '#047857' : '#64748b'}>
          {cut ? 'Cancelling common factor 12 BEFORE multiplying keeps numbers tiny!' : '60 ÷ 12 = 5, 84 ÷ 12 = 7 → same reduced answer 5/7'}
        </text>
      </g>

      <NoteFooter text="Cross-cancelling divides one numerator and one denominator by the same common factor." y={346} />
    </LabCanvas>
  );
}

// S16: Water Tank Filling (7/10 tank/hr)
export function Sim16WaterTank({ preset }) {
  const map = { t1: ['1/3', '7/30', 7 / 30], t2: ['2/3', '7/15', 7 / 15], t3: ['3/4', '21/40', 21 / 40], full: ['10/7', '1 (FULL)', 1] };
  const [tLbl, ans, fill] = map[preset] || map.t3;
  const fh = Math.round(fill * 172);

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={`(7/10) × (${tLbl} hr) = ${ans}`} color="#0369a1" />

      <g transform="translate(240, 102)">
        <rect x="0" y="0" width="160" height="176" rx="14" fill="#e2e8f0" stroke="#0f172a" strokeWidth="3.5" />
        <rect x="3" y={173 - fh} width="154" height={fh} rx="10" fill="#0ea5e9" />
        <text x="80" y="96" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a">{ans}</text>
      </g>

      <NoteFooter text="Rate × Time = Tank Filled. At 10/7 hours (reciprocal of 7/10), the tank is 100% full!" y={346} />
    </LabCanvas>
  );
}

// S17: Somu Land Distribution (1/6, 5/12, 5/18, 5/36)
export function Sim17SomuLand({ preset }) {
  const step = preset === 's1' ? 1 : preset === 's2' ? 2 : preset === 's3' ? 3 : 4;
  const segs = [
    { lbl: 'Road 1/6', f: 6 / 36, c: '#64748b' },
    { lbl: 'Daughter 5/12', f: 15 / 36, c: '#0ea5e9' },
    { lbl: 'Son 5/18', f: 10 / 36, c: '#10b981' },
    { lbl: 'Left 5/36', f: 5 / 36, c: '#f59e0b' },
  ];
  let x = 0;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={480} text="1/6 + 5/12 + 5/18 + 5/36 = (6+15+10+5)/36 = 36/36 = 1" color="#0f766e" />

      <g transform="translate(80, 126)">
        {segs.map((s, i) => {
          const w = s.f * 480;
          const sx = x;
          x += w;
          const on = i < step;
          return (
            <g key={s.lbl}>
              <rect x={sx} y="0" width={w - 2} height="86" rx="8" fill={on ? s.c : '#e2e8f0'} stroke="#ffffff" strokeWidth="2" />
              <text x={sx + w / 2} y="48" textAnchor="middle" fontSize="11" fontWeight="900" fill={on ? '#ffffff' : '#64748b'}>{s.lbl.split(' ')[1]}</text>
              <text x={sx + w / 2} y="110" textAnchor="middle" fontSize="11" fontWeight="800" fill={on ? s.c : '#94a3b8'}>{s.lbl.split(' ')[0]}</text>
            </g>
          );
        })}
      </g>

      <NoteFooter text="Each share is a fraction of the REMAINING land — convert back to the original whole!" y={346} />
    </LabCanvas>
  );
}

// S18: Mixed Side Rectangle (3 3/4 × 9 3/5 = 36 sq ft)
export function Sim18MixedRect({ preset }) {
  const isGrid = preset === 'grid';

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={460} text="3 3/4 ft × 9 3/5 ft = (15/4) × (48/5) = 36 sq ft" color="#047857" />

      {!isGrid ? (
        <g transform="translate(105, 114)">
          <rect x="0" y="0" width="430" height="154" rx="16" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
          <text x="215" y="56" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0f172a">15/4 × 48/5 = 3 × 12 = 36</text>
          <text x="215" y="106" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">Cross-cancel: 15÷5 = 3 and 48÷4 = 12 ⇒ 36 sq ft!</text>
        </g>
      ) : (
        <g transform="translate(155, 108)">
          <rect x="0" y="0" width="240" height="108" fill="#6ee7b7" stroke="#065f46" strokeWidth="2" />
          <rect x="240" y="0" width="90" height="108" fill="#bae6fd" stroke="#065f46" strokeWidth="2" />
          <rect x="0" y="108" width="240" height="45" fill="#fde68a" stroke="#065f46" strokeWidth="2" />
          <rect x="240" y="108" width="90" height="45" fill="#fecdd3" stroke="#065f46" strokeWidth="2" />
          <text x="120" y="60" textAnchor="middle" fontSize="16" fontWeight="900">3×9 = 27</text>
          <text x="285" y="60" textAnchor="middle" fontSize="13" fontWeight="900">3×3/5=9/5</text>
          <text x="120" y="136" textAnchor="middle" fontSize="13" fontWeight="900">3/4×9=27/4</text>
          <text x="285" y="136" textAnchor="middle" fontSize="12" fontWeight="900">9/20</text>
        </g>
      )}

      <NoteFooter text="Both improper fraction multiplication and 4-part area sum give exact 36 sq ft." y={346} />
    </LabCanvas>
  );
}

// S19: Sapling Spacing (n trees → n-1 gaps)
export function Sim19Saplings({ values }) {
  const n = values?.n ?? 4;
  const gaps = n - 1;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0fdf4" stroke="#bbf7d0" />
      <StatusPill x={320} y={42} w={460} text={`${n} saplings ⇒ ${gaps} gap${gaps > 1 ? 's' : ''} × 3/4 m = ${gaps * 3}/4 m`} color="#15803d" />

      <g transform={`translate(${320 - (gaps * 120) / 2}, 168)`}>
        <line x1="0" y1="30" x2={gaps * 120} y2="30" stroke="#15803d" strokeWidth="5" />
        {Array.from({ length: n }).map((_, i) => (
          <g key={i} transform={`translate(${i * 120}, 0)`}>
            <line x1="0" y1="30" x2="0" y2="-16" stroke="#78350f" strokeWidth="7" />
            <circle cx="0" cy="-28" r="22" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" />
            <text x="0" y="56" textAnchor="middle" fontSize="12" fontWeight="900">T{i + 1}</text>
            {i < gaps && <text x="60" y="16" textAnchor="middle" fontSize="12" fontWeight="900" fill="#15803d">3/4 m</text>}
          </g>
        ))}
      </g>

      <NoteFooter text="Always count GAPS between trees, not trees themselves: 4 saplings = 3 gaps = 9/4 m!" y={346} />
    </LabCanvas>
  );
}

// S20: Weight Comparison (2/5 kg vs 3/5 kg)
export function Sim20WeightComp() {
  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={450} text="2/5 kg = 400 g   <   3/5 kg = 600 g" color="#0f766e" />

      <g transform="translate(95, 118)">
        <text x="0" y="28" fontSize="14" fontWeight="900" fill="#0369a1">2/5 kg</text>
        <rect x="75" y="4" width="160" height="42" rx="10" fill="#0284c7" />
        <text x="155" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffffff">400 g</text>

        <text x="0" y="102" fontSize="14" fontWeight="900" fill="#047857">3/5 kg</text>
        <rect x="75" y="78" width="240" height="42" rx="10" fill="#059669" />
        <text x="195" y="104" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffffff">600 g</text>
      </g>

      <NoteFooter text="Since 1 kg = 1000 g: 2/5 × 1000 = 400 g and 3/5 × 1000 = 600 g." y={346} />
    </LabCanvas>
  );
}

// S21: Product Size Explorer
export function Sim21ProductSize({ preset }) {
  const cfg = {
    lt: { f: '1/2', out: 5, txt: 'Factor < 1 shrinks 10 → 5', c: '#be123c' },
    eq: { f: '1', out: 10, txt: 'Factor = 1 keeps 10 → 10', c: '#475569' },
    gt: { f: '3/2', out: 15, txt: 'Factor > 1 grows 10 → 15', c: '#047857' },
  }[preset] || { f: '1/2', out: 5, txt: 'Factor < 1 shrinks 10 → 5', c: '#be123c' };

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={450} text={`10 × ${cfg.f} = ${cfg.out}  (${cfg.txt})`} color={cfg.c} />

      <g transform="translate(95, 118)">
        <text x="0" y="28" fontSize="13" fontWeight="800">Base 10</text>
        <rect x="85" y="4" width="240" height="40" rx="10" fill="#94a3b8" />
        <text x="205" y="29" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">10</text>

        <text x="0" y="102" fontSize="13" fontWeight="800">Result</text>
        <rect x="85" y="78" width={(cfg.out / 10) * 240} height="40" rx="10" fill={cfg.c} />
        <text x={85 + ((cfg.out / 10) * 240) / 2} y="103" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">{cfg.out}</text>
      </g>

      <NoteFooter text="Multiplying a positive number by a fraction < 1 makes it SMALLER!" y={346} />
    </LabCanvas>
  );
}

// S22: Swap the Factors (Commutativity)
export function Sim22SwapFactors({ preset }) {
  const swapped = preset === 'b';
  const rows = swapped ? 5 : 3;
  const cols = swapped ? 3 : 5;
  const rS = swapped ? 4 : 2;
  const cS = swapped ? 2 : 4;
  const cw = 200 / cols;
  const ch = 160 / rows;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={450} text={swapped ? '4/5 × 2/3 = 8/15 (Same Area!)' : '2/3 × 4/5 = 8/15'} color="#1d4ed8" />

      <g transform="translate(220, 102)">
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => (
            <rect key={`${r}-${c}`} x={c * cw} y={r * ch} width={cw} height={ch} fill={r < rS && c < cS ? '#2563eb' : '#ffffff'} stroke="#1e293b" strokeWidth="1.8" />
          ))
        )}
      </g>

      <NoteFooter text="Swapping factors rotates the rectangle 90° without changing its 8/15 area." y={346} />
    </LabCanvas>
  );
}

// S23: Division as Missing Factor
export function Sim23MissingFactor({ preset }) {
  const isF = preset === 'f';

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill x={320} y={42} w={460} text={isF ? '3/4 ÷ 1/4 = 3   ⇔   (1/4) × 3 = 3/4' : '12 ÷ 4 = 3   ⇔   4 × 3 = 12'} color="#6d28d9" />

      <g transform="translate(105, 114)">
        <rect x="0" y="0" width="430" height="154" rx="16" fill="#ffffff" stroke="#7c3aed" strokeWidth="2.5" />
        <text x="215" y="56" textAnchor="middle" fontSize="28" fontWeight="900" fill="#4c1d95">
          {isF ? '1/4 × ? = 3/4  ⇒  ? = 3' : '4 × ? = 12  ⇒  ? = 3'}
        </text>
        <text x="215" y="108" textAnchor="middle" fontSize="14" fontWeight="700" fill="#475569">Division is simply the inverse question of multiplication!</text>
      </g>

      <NoteFooter text="a ÷ b asks: “What number multiplied by b equals a?”" y={346} />
    </LabCanvas>
  );
}
