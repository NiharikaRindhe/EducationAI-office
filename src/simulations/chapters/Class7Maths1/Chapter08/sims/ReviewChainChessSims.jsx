// Class 7 Maths Part 1 — Chapter 8 Sims 36–46 (Review Q2–Q12 & Non-attacking Queens Extension)
import { LabCanvas, FracBackdrop, StatusPill, NoteFooter } from './FracPrimitives';
import { telescopingProduct, QUEENS_4, QUEENS_4_BAD, QUEENS_8 } from '../fracEngine';

// S36: Lace, Ribbon & Bread (Q2)
export function Sim36LaceRibbon({ preset }) {
  const cfg = {
    a: { title: 'Q2(a) Lace — Measurement Division', expr: '8 ÷ 1/4 = 32 bags', type: 'How many 1/4 m pieces fit in 8 m?' },
    b: { title: 'Q2(b) Ribbon — Sharing Division', expr: '1/2 ÷ 8 = 1/16 m', type: 'Length per badge when sharing 1/2 m among 8!' },
    c: { title: 'Q2(c) Bread — Measurement Division', expr: '5 ÷ 1/6 = 30 loaves', type: 'How many 1/6 kg loaves from 5 kg flour?' },
  }[preset] || { title: 'Q2(a) Lace — Measurement Division', expr: '8 ÷ 1/4 = 32 bags', type: 'How many 1/4 m pieces fit in 8 m?' };

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={cfg.title} color="#0f766e" />
      <g transform="translate(105, 114)">
        <rect x="0" y="0" width="430" height="154" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
        <text x="215" y="64" textAnchor="middle" fontSize="30" fontWeight="900" fill="#0f766e">{cfg.expr}</text>
        <text x="215" y="114" textAnchor="middle" fontSize="14" fontWeight="800" fill="#475569">{cfg.type}</text>
      </g>
      <NoteFooter text="All three match NCERT p. 196 Q2 options: (iii), (iv), (iii)." y={346} />
    </LabCanvas>
  );
}

// S37: Roti Flour Scaling (Q3: 1/8 kg for 6 rotis)
export function Sim37RotiFlour({ preset }) {
  const is6 = preset === 'r6';

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={450} text={is6 ? '6 rotis ⇒ 1/2 × 1/4 kg = 1/8 kg' : '12 rotis ⇒ 1/4 kg flour'} color="#b45309" />
      <g transform="translate(115, 128)">
        <rect x="0" y="0" width="410" height="72" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
        <rect x="0" y="0" width={is6 ? 205 : 410} height="72" rx="12" fill="#d97706" />
        <text x={is6 ? 102 : 205} y="43" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">{is6 ? '1/8 kg' : '1/4 kg'}</text>
      </g>
      <NoteFooter text="Half as many rotis (6 vs 12) need half as much flour (1/8 kg)." y={346} />
    </LabCanvas>
  );
}

// S38: Pāṭīgaṇita Reciprocal Sum (Q4: 6+10+13+9+2 = 40)
export function Sim38Patiganita() {
  const terms = [[6, '1 ÷ 1/6'], [10, '1 ÷ 1/10'], [13, '1 ÷ 1/13'], [9, '1 ÷ 1/9'], [2, '1 ÷ 1/2']];

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill x={320} y={42} w={460} text="6 + 10 + 13 + 9 + 2 = 40  (Śrīdharāchārya, 9th c.)" color="#6d28d9" />
      <g transform="translate(80, 118)">
        {terms.map(([v, lbl], i) => (
          <g key={lbl} transform={`translate(${i * 98}, 0)`}>
            <rect x="0" y="0" width="88" height="96" rx="12" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
            <text x="44" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#5b21b6">{lbl}</text>
            <text x="44" y="72" textAnchor="middle" fontSize="28" fontWeight="900" fill="#4c1d95">{v}</text>
          </g>
        ))}
      </g>
      <rect x="175" y="246" width="290" height="44" rx="12" fill="#6d28d9" />
      <text x="320" y="274" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffff">Sum = 40</text>
      <NoteFooter text="Dividing 1 by any unit fraction 1/n yields the integer n." y={346} />
    </LabCanvas>
  );
}

// S39: Novel Reading Tracker (Q5: 200 pages left)
export function Sim39NovelTracker() {
  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text="400 − (80 + 120) = 200 pages remaining!" color="#0369a1" />
      <g transform="translate(80, 134)">
        <rect x="0" y="0" width="96" height="84" rx="10" fill="#0ea5e9" />
        <text x="48" y="40" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffffff">80 p.</text>
        <text x="48" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e0f2fe">1/5</text>

        <rect x="100" y="0" width="144" height="84" rx="10" fill="#2563eb" />
        <text x="172" y="40" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffffff">120 p.</text>
        <text x="172" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dbeafe">3/10</text>

        <rect x="248" y="0" width="232" height="84" rx="10" fill="#10b981" />
        <text x="364" y="40" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffff">200 pages left</text>
        <text x="364" y="62" textAnchor="middle" fontSize="12" fontWeight="800" fill="#d1fae5">1/2 remaining</text>
      </g>
      <NoteFooter text="1/5 + 3/10 = 2/10 + 3/10 = 5/10 = 1/2 read ⇒ 200 pages left." y={346} />
    </LabCanvas>
  );
}

// S40: Petrol Distance (Q6: 16 × 2 3/4 = 44 km)
export function Sim40PetrolDist() {
  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={450} text="16 km/L × 2 3/4 L = 16 × 11/4 = 44 km" color="#047857" />
      <g transform="translate(88, 134)">
        <rect x="0" y="0" width="160" height="80" rx="12" fill="#059669" />
        <text x="80" y="46" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffff">16 km (1 L)</text>
        <rect x="168" y="0" width="160" height="80" rx="12" fill="#059669" />
        <text x="248" y="46" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffff">16 km (1 L)</text>
        <rect x="336" y="0" width="120" height="80" rx="12" fill="#10b981" />
        <text x="396" y="46" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffffff">12 km (3/4 L)</text>
      </g>
      <NoteFooter text="16 + 16 + 12 = 44 km total distance." y={346} />
    </LabCanvas>
  );
}

// S41: Train & Plane Time (Q7: 5 1/6 − 1/2 = 4 2/3 hr)
export function Sim41TrainPlane() {
  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text="5 1/6 − 1/2 = 31/6 − 3/6 = 28/6 = 4 2/3 hours saved" color="#0f766e" />
      <g transform="translate(95, 118)">
        <text x="0" y="28" fontSize="13" fontWeight="800">Train</text>
        <rect x="65" y="4" width="380" height="40" rx="10" fill="#64748b" />
        <text x="255" y="29" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">5 1/6 hr (31/6)</text>

        <text x="0" y="102" fontSize="13" fontWeight="800">Plane</text>
        <rect x="65" y="78" width="37" height="40" rx="8" fill="#0ea5e9" />
        <text x="115" y="103" fontSize="13" fontWeight="800" fill="#0369a1">1/2 hr (3/6)</text>
        <text x="255" y="156" textAnchor="middle" fontSize="22" fontWeight="900" fill="#047857">Saved = 4 2/3 hours!</text>
      </g>
      <NoteFooter text="Convert to sixths: 31/6 − 3/6 = 28/6 = 14/3 = 4 2/3 hours." y={346} />
    </LabCanvas>
  );
}

// S42: Cake Sharing (Q8: 1/5 ÷ 3 = 1/15)
export function Sim42CakeShare({ preset }) {
  const isShare = preset === 'share';

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#fff7ed" stroke="#fed7aa" />
      <StatusPill x={320} y={42} w={460} text={isShare ? '1/5 ÷ 3 = 1/15 of original cake each!' : 'After eating 4/5, only 1/5 of the cake remains'} color="#c2410c" />
      <g transform="translate(80, 128)">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={i * 96} y="0" width="90" height="84" rx="10" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
        ))}
        <rect x="384" y="0" width="96" height="84" rx="10" fill="#ea580c" stroke="#7c2d12" strokeWidth="2.5" />
        {isShare && (
          <>
            <line x1="416" y1="0" x2="416" y2="84" stroke="#ffffff" strokeWidth="2.5" />
            <line x1="448" y1="0" x2="448" y2="84" stroke="#ffffff" strokeWidth="2.5" />
          </>
        )}
        <text x="432" y="48" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">{isShare ? '1/15×3' : '1/5'}</text>
      </g>
      <NoteFooter text="Always report each friend's share relative to the ORIGINAL whole cake (1/15)." y={346} />
    </LabCanvas>
  );
}

// S43: Large Fraction Product Bounds (Q9: a, c, e)
export function Sim43LargeBounds() {
  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={460} text="565/465 > 1  AND  707/676 > 1  ⇒  Options (a), (c), (e)!" color="#047857" />
      <g transform="translate(95, 114)">
        <rect x="0" y="0" width="450" height="162" rx="16" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
        <text x="225" y="48" textAnchor="middle" fontSize="16" fontWeight="900" fill="#065f46">✓ (a) Product &gt; 565/465 (since 707/676 &gt; 1)</text>
        <text x="225" y="88" textAnchor="middle" fontSize="16" fontWeight="900" fill="#065f46">✓ (c) Product &gt; 707/676 (since 565/465 &gt; 1)</text>
        <text x="225" y="128" textAnchor="middle" fontSize="16" fontWeight="900" fill="#065f46">✓ (e) Product &gt; 1 (both factors &gt; 1)</text>
      </g>
      <NoteFooter text="No huge multiplication needed — compare each factor against 1!" y={346} />
    </LabCanvas>
  );
}

// S44: Ant Colony Branching (Fig. 8.7: Mango = 29/32, Sugarcane = 3/32)
export function Sim44AntColony({ preset }) {
  const isCane = preset === 'cane';

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill={isCane ? '#fffbeb' : '#ecfdf5'} stroke={isCane ? '#fde68a' : '#a7f3d0'} />
      <StatusPill x={320} y={42} w={470} text={isCane ? 'Sugarcane = 1/16 + 1/32 = 3/32' : 'Mango = 1/2 + 1/4 + 1/8 + 1/32 = 29/32'} color={isCane ? '#b45309' : '#047857'} />

      <g transform="translate(88, 108)">
        <rect x="0" y="0" width="464" height="162" rx="16" fill="#ffffff" stroke={isCane ? '#d97706' : '#059669'} strokeWidth="2.5" />
        <text x="232" y="48" textAnchor="middle" fontSize="22" fontWeight="900" fill="#047857">Mango: 16/32 + 8/32 + 4/32 + 1/32 = 29/32</text>
        <text x="232" y="96" textAnchor="middle" fontSize="22" fontWeight="900" fill="#b45309">Sugarcane: 2/32 + 1/32 = 3/32</text>
        <text x="232" y="138" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">Check total: 29/32 + 3/32 = 32/32 = 1 ✓</text>
      </g>

      <NoteFooter text="Exact split verified against NCERT Fig. 8.7 and answer key p. 198." y={346} />
    </LabCanvas>
  );
}

// S45: Telescoping Fraction Chain (Q12: product = 1/n)
export function Sim45Telescoping({ values }) {
  const n = values?.n ?? 5;
  const prod = telescopingProduct(n);
  const terms = Array.from({ length: n - 1 }, (_, i) => `${i + 1}/${i + 2}`);

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={460} text={`(1 − 1/2)…(1 − 1/${n}) = ${prod.n}/${prod.d}`} color="#1d4ed8" />

      <g transform="translate(80, 118)">
        <rect x="0" y="0" width="480" height="148" rx="16" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
        <text x="240" y="54" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f172a">{terms.join(' × ')}</text>
        <text x="240" y="110" textAnchor="middle" fontSize="28" fontWeight="900" fill="#047857">= 1 / {n}</text>
      </g>

      <NoteFooter text="Every intermediate numerator cancels the previous denominator, leaving just 1/n!" y={346} />
    </LabCanvas>
  );
}

// S46: Non-attacking Queens (p. 199 extension)
export function Sim46Queens({ preset }) {
  const mode = preset || 'bad4';
  const size = mode === 'ok8' ? 8 : 4;
  const queens = mode === 'ok8' ? QUEENS_8 : mode === 'ok4' ? QUEENS_4 : QUEENS_4_BAD;
  const isBad = mode === 'bad4';
  const cell = size === 8 ? 26 : 50;
  const ox = 320 - (size * cell) / 2;
  const oy = 90;

  return (
    <LabCanvas showBench={false}>
      <FracBackdrop fill={isBad ? '#fef2f2' : '#ecfdf5'} stroke={isBad ? '#fca5a5' : '#6ee7b7'} />
      <StatusPill x={320} y={42} w={460} text={isBad ? 'p. 199 Conflict: Same Diagonal!' : `Valid ${size}×${size} Solution: ${size} Non-attacking Queens!`} color={isBad ? '#b91c1c' : '#047857'} />

      <g transform={`translate(${ox}, ${oy})`}>
        {Array.from({ length: size }).map((_, r) =>
          Array.from({ length: size }).map((__, c) => {
            const dark = (r + c) % 2 === 1;
            const hasQ = queens.some(([qr, qc]) => qr === r && qc === c);
            return (
              <g key={`${r}-${c}`}>
                <rect x={c * cell} y={r * cell} width={cell} height={cell} fill={dark ? '#334155' : '#f8fafc'} stroke="#0f172a" strokeWidth="1" />
                {hasQ && (
                  <text x={c * cell + cell / 2} y={r * cell + cell / 2 + (size === 8 ? 5 : 9)} textAnchor="middle" fontSize={size === 8 ? 15 : 26} fontWeight="900" fill={isBad ? '#ef4444' : '#f59e0b'}>
                    ♕
                  </text>
                )}
              </g>
            );
          })
        )}
      </g>

      <NoteFooter text="Zero shared rows, zero shared columns, and zero shared diagonals (|Δr| ≠ |Δc|)." y={346} />
    </LabCanvas>
  );
}
