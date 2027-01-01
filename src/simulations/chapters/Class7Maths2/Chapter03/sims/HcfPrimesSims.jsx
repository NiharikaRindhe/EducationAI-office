// Class 7 Maths Part 2 Chapter 3 — Visual HCF, Primes & Venn (S01–S11)
import { LabCanvas, FcBackdrop, PrimeChip, StatusPill, NoteFooter } from './FcPrimitives';
import { gcd, isPrime, primeFactorsList, formatPrimePower, allDivisors } from '../numberTheory';

/* S01 — Room Floor Square-Tile Packer (12 × 16 ft) */
export function Sim01FloorTiles({ preset = 't4', values = {} }) {
  const tile = values.tile ?? (preset === 't2' ? 2 : preset === 't3' ? 3 : preset === 't6' ? 6 : 4);
  const W = 16, H = 12;
  const fitW = W % tile === 0, fitH = H % tile === 0;
  const exact = fitW && fitH;
  const scale = 18;
  const ox = 320 - (W * scale) / 2, oy = 186 - (H * scale) / 2;
  const cols = Math.ceil(W / tile), rows = Math.ceil(H / tile);

  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <rect x={ox} y={oy} width={W * scale} height={H * scale} fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.5" />
      <clipPath id="c7m3-s01"><rect x={ox} y={oy} width={W * scale} height={H * scale} /></clipPath>
      <g clipPath="url(#c7m3-s01)">
        {Array.from({ length: rows }, (_, r) =>
          Array.from({ length: cols }, (_, c) => {
            const overhang = (c + 1) * tile > W || (r + 1) * tile > H;
            return (
              <rect
                key={`${r}-${c}`}
                x={ox + c * tile * scale}
                y={oy + r * tile * scale}
                width={tile * scale - 1.5}
                height={tile * scale - 1.5}
                fill={overhang ? '#fca5a5' : exact ? '#5eead4' : '#fde68a'}
                stroke={overhang ? '#e11d48' : '#0f766e'}
                strokeWidth="1.2"
              />
            );
          }),
        )}
      </g>
      <text x="320" y={oy - 10} textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">16 ft</text>
      <text x={ox - 12} y={oy + (H * scale) / 2} textAnchor="end" fill="#0f172a" fontSize="11" fontWeight="800">12 ft</text>
      <StatusPill
        x={320}
        y={42}
        text={exact ? `${tile}×${tile} ft Fits EXACTLY! (${(W / tile) * (H / tile)} tiles)${tile === 4 ? ' — HCF!' : ''}` : `${tile}×${tile} ft Leaves Gaps/Overhang (rem: ${W % tile}, ${H % tile})`}
        tone={exact ? (tile === 4 ? 'emerald' : 'teal') : 'rose'}
        width={376}
      />
      <NoteFooter text="Common factors 1, 2, 4 fit exactly; HCF(12, 16) = 4 ft minimizes total tile count (12)." y={346} />
    </LabCanvas>
  );
}

/* S02 — Equal-Weight Rice Bag Packer (84 & 108 kg) */
export function Sim02RiceBags({ preset = 'w12', values = {} }) {
  const w = values.w ?? (preset === 'w6' ? 6 : preset === 'w8' ? 8 : 12);
  const b1 = Math.floor(84 / w), r1 = 84 % w;
  const b2 = Math.floor(108 / w), r2 = 108 % w;
  const ok = r1 === 0 && r2 === 0;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <g transform="translate(86, 98)">
        <rect x="0" y="0" width="212" height="174" rx="14" fill={r1 === 0 ? '#ecfdf5' : '#fff1f2'} stroke={r1 === 0 ? '#10b981' : '#e11d48'} strokeWidth="2" />
        <text x="106" y="34" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">84 kg Silo</text>
        <text x="106" y="88" textAnchor="middle" fill="#0f766e" fontSize="24" fontWeight="900">{b1} bags</text>
        <text x="106" y="122" textAnchor="middle" fill={r1 === 0 ? '#065f46' : '#be123c'} fontSize="12.5" fontWeight="800">
          {r1 === 0 ? '0 kg leftover ✓' : `${r1} kg leftover ✗`}
        </text>

        <rect x="256" y="0" width="212" height="174" rx="14" fill={r2 === 0 ? '#ecfdf5' : '#fff1f2'} stroke={r2 === 0 ? '#10b981' : '#e11d48'} strokeWidth="2" />
        <text x="362" y="34" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">108 kg Silo</text>
        <text x="362" y="88" textAnchor="middle" fill="#0284c7" fontSize="24" fontWeight="900">{b2} bags</text>
        <text x="362" y="122" textAnchor="middle" fill={r2 === 0 ? '#065f46' : '#be123c'} fontSize="12.5" fontWeight="800">
          {r2 === 0 ? '0 kg leftover ✓' : `${r2} kg leftover ✗`}
        </text>
      </g>
      <StatusPill x={320} y={42} text={ok ? `w = ${w} kg Packs Both Exactly! (Total: ${b1 + b2} bags)${w === 12 ? ' — HCF!' : ''}` : `w = ${w} kg Leaves Grain Behind!`} tone={ok ? 'emerald' : 'rose'} width={376} />
      <NoteFooter text="HCF(84, 108) = 12 kg yields the heaviest equal sack (7 + 9 = 16 sacks total)." y={346} />
    </LabCanvas>
  );
}

/* S03 — Jump Jackpot Number-Line Game */
export function Sim03JumpJackpot({ preset = 'p30_50' }) {
  const pairs = { p14_30: [14, 30], p7_11: [7, 11], p30_50: [30, 50], p28_42: [28, 42] };
  const [a, b] = pairs[preset] || [30, 50];
  const j = gcd(a, b);
  const max = Math.max(a, b) + 4;
  const toX = (v) => 60 + (v / max) * 520;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <line x1="56" y1="218" x2="584" y2="218" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx={toX(a)} cy={218} r="8" fill="#0f766e" /><text x={toX(a)} y={244} textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="800">{a}</text>
      <circle cx={toX(b)} cy={218} r="8" fill="#e11d48" /><text x={toX(b)} y={244} textAnchor="middle" fill="#e11d48" fontSize="11" fontWeight="800">{b}</text>
      <text x={toX(0)} y={244} textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">0</text>
      {Array.from({ length: Math.min(18, Math.floor(b / j)) }, (_, i) => {
        const x1 = toX(i * j), x2 = toX((i + 1) * j);
        return <path key={i} d={`M ${x1} 214 Q ${(x1 + x2) / 2} 174 ${x2} 214`} fill="none" stroke="#0284c7" strokeWidth="2.2" />;
      })}
      <StatusPill x={320} y={42} text={`Treasures (${a}, ${b}) → Max Jump Size = HCF = ${j}${j === 1 ? ' (Coprime!)' : ''}`} tone="emerald" width={366} />
      <NoteFooter text="The largest equal jump from 0 landing squarely on both flags is always HCF(a, b)." y={346} />
    </LabCanvas>
  );
}

/* S04 — Sieve of Eratosthenes Prime Recap (1–100) */
export function Sim04Sieve({ preset = 's7' }) {
  const cutMax = preset === 'raw' ? 0 : preset === 's2' ? 2 : preset === 's3' ? 3 : 7;
  const struck = (n) => {
    if (n === 1) return true;
    for (const p of [2, 3, 5, 7]) {
      if (p <= cutMax && n > p && n % p === 0) return true;
    }
    return false;
  };
  const cellW = 46, cellH = 22, ox = 90, oy = 78;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      {Array.from({ length: 100 }, (_, i) => {
        const n = i + 1;
        const r = Math.floor(i / 10), c = i % 10;
        const isCut = struck(n);
        const primeHighlight = cutMax === 7 && isPrime(n);
        return (
          <g key={n}>
            <rect x={ox + c * cellW} y={oy + r * cellH} width={cellW - 2} height={cellH - 2} rx="4" fill={n === 1 ? '#e2e8f0' : primeHighlight ? '#4ade80' : isCut ? '#fecdd3' : '#ffffff'} stroke="#cbd5e1" />
            <text x={ox + c * cellW + cellW / 2 - 1} y={oy + r * cellH + 14} textAnchor="middle" fill={isCut ? '#94a3b8' : '#0f172a'} fontSize="10" fontWeight="800" textDecoration={isCut && n !== 1 ? 'line-through' : undefined}>
              {n}
            </text>
          </g>
        );
      })}
      <StatusPill x={320} y={42} text={cutMax === 7 ? '25 Primes Survive Below 100! (1 Is Neither)' : `Sieving Multiples up to ${cutMax}`} tone="emerald" width={334} />
      <NoteFooter text="Crossing multiples of 2, 3, 5, and 7 removes every composite number under 100." y={346} />
    </LabCanvas>
  );
}

/* S05 — Division-Method Prime Factoriser */
export function Sim05PrimeLadder({ preset = 'n105' }) {
  const n = Number(preset.replace('n', '')) || 105;
  const factors = primeFactorsList(n);
  const steps = [];
  let cur = n;
  for (let i = 0; i < factors.length - 1; i++) {
    steps.push([factors[i], cur]);
    cur /= factors[i];
  }
  steps.push([cur, cur]);

  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <g transform="translate(230, 82)">
        {steps.map(([p, q], i) => (
          <g key={i} transform={`translate(0, ${i * 34})`}>
            <PrimeChip x={20} y={14} p={p} size={24} />
            <line x1="42" y1="0" x2="42" y2="28" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="42" y1="28" x2="148" y2="28" stroke="#0f172a" strokeWidth="2" />
            <text x="95" y="19" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">{q}</text>
          </g>
        ))}
      </g>
      <text x="320" y="302" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="900">
        {n} = {factors.join(' × ')} ({formatPrimePower(n)})
      </text>
      <StatusPill x={320} y={42} text={`Division-Method Prime Factorisation of ${n}`} tone="teal" width={334} />
      <NoteFooter text="Divide systematically by smallest primes until the final quotient is prime." y={346} />
    </LabCanvas>
  );
}

/* S06 — Factor-Order Uniqueness Comparator */
export function Sim06UniquenessTrees({ preset = 'n90' }) {
  const n = preset === 'n60' ? 60 : 90;
  const splits = n === 90 ? [['3 × 30', '3 × 3 × 10'], ['2 × 45', '2 × 5 × 9'], ['9 × 10', '3×3 × 2×5']] : [['2 × 30', '2 × 3 × 10'], ['4 × 15', '2×2 × 3×5'], ['6 × 10', '2×3 × 2×5']];
  const sorted = primeFactorsList(n);
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <g transform="translate(56, 98)">
        {splits.map(([s1, s2], i) => (
          <g key={s1} transform={`translate(${i * 182}, 0)`}>
            <rect x="0" y="0" width="160" height="148" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
            <text x="80" y="28" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">{n}</text>
            <text x="80" y="64" textAnchor="middle" fill="#0284c7" fontSize="12.5" fontWeight="800">{s1}</text>
            <text x="80" y="96" textAnchor="middle" fill="#64748b" fontSize="11.5" fontWeight="700">{s2}</text>
            <text x="80" y="130" textAnchor="middle" fill="#065f46" fontSize="12.5" fontWeight="900">{sorted.join(' × ')}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={`All 3 Trees of ${n} End at Exact Same Primes: {${sorted.join(', ')}}`} tone="emerald" width={388} />
      <NoteFooter text="Intermediate branches differ, never the final prime factorisation!" y={346} />
    </LabCanvas>
  );
}

/* S07 — Subpart Factor Generator */
export function Sim07SubpartFactors({ preset = 'n225' }) {
  const n = Number(preset.replace('n', '')) || 225;
  const divs = allDivisors(n);
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <text x="320" y="94" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="900">
        {n} = {primeFactorsList(n).join(' × ')}  →  {divs.length} Factors Total:
      </text>
      <g transform="translate(86, 128)">
        {divs.map((d, i) => (
          <g key={d} transform={`translate(${(i % 6) * 80}, ${Math.floor(i / 6) * 44})`}>
            <rect x="0" y="0" width="68" height="34" rx="8" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
            <text x="34" y="22" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="900">{d}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={`Prime Subparts Generate All ${divs.length} Divisors of ${n}!`} tone="emerald" width={344} />
      <NoteFooter text="Multiplying any subset of prime chips produces a factor of the number." y={346} />
    </LabCanvas>
  );
}

/* S08 — Conjecture vs Counterexample Lab (96 vs 121) */
export function Sim08ConjectureLab({ preset = 'pair' }) {
  const items = preset === 'rec' ? [[96, 6], [121, 2], [128, 7]] : [[96, 6], [121, 2]];
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <g transform="translate(110, 102)">
        {items.map(([num, len], i) => (
          <g key={num} transform={`translate(${i * (420 / items.length)}, 0)`}>
            <rect x="0" y={150 - len * 20} width="88" height={len * 20} rx="8" fill={num === 121 ? '#f43f5e' : '#0f766e'} />
            <text x="44" y={140 - len * 20} textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="900">{len} primes</text>
            <text x="44" y="174" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">{num}</text>
            <text x="44" y="192" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">{formatPrimePower(num)}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="Counterexample! 121 > 96, Yet 121 Has Only 2 Primes vs 6 for 96!" tone="rose" width={394} />
      <NoteFooter text="A bigger number does NOT necessarily have a longer prime factorisation!" y={346} />
    </LabCanvas>
  );
}

/* S09 — Composite-Factorisation Trap (72 vs 144) */
export function Sim09CompositeTrap({ preset = 'primes' }) {
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      {preset === 'comp' ? (
        <g transform="translate(96, 128)">
          <rect x="0" y="0" width="196" height="96" rx="12" fill="#fee2e2" stroke="#e11d48" strokeWidth="2" />
          <text x="98" y="38" textAnchor="middle" fill="#9f1239" fontSize="14" fontWeight="900">72 = 6 × 12</text>
          <text x="98" y="68" textAnchor="middle" fill="#7f1d1d" fontSize="11" fontWeight="700">Looks disjoint!</text>
          <rect x="252" y="0" width="196" height="96" rx="12" fill="#fee2e2" stroke="#e11d48" strokeWidth="2" />
          <text x="350" y="38" textAnchor="middle" fill="#9f1239" fontSize="14" fontWeight="900">144 = 8 × 18</text>
          <text x="350" y="68" textAnchor="middle" fill="#7f1d48" fontSize="11" fontWeight="700">Hides shared primes!</text>
        </g>
      ) : (
        <g transform="translate(86, 118)">
          <text x="234" y="0" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="900">72 = 2×2×2×3×3  (Sits COMPLETELY inside 144!)</text>
          {[2, 2, 2, 3, 3].map((p, i) => <PrimeChip key={`a${i}`} x={144 + i * 44} y={38} p={p} size={32} />)}
          <text x="234" y="92" textAnchor="middle" fill="#0284c7" fontSize="13" fontWeight="900">144 = 2×2×2×3×3 × 2</text>
          {[2, 2, 2, 3, 3, 2].map((p, i) => <PrimeChip key={`b${i}`} x={122 + i * 44} y={130} p={p} size={32} dim={i === 5} />)}
        </g>
      )}
      <StatusPill x={320} y={42} text="Crack Composites to Primes → True HCF(72, 144) = 72!" tone="emerald" width={366} />
      <NoteFooter text="p. 54 Q2: Composite splits hide shared primes; always factor down to primes." y={346} />
    </LabCanvas>
  );
}

/* S10 — Common-Subpart HCF Venn Builder */
export function Sim10HcfVenn({ preset = 'p45_75' }) {
  const pairs = { p45_75: [45, 75, [3], [3, 5], [5]], p112_84: [112, 84, [2, 2], [2, 2, 7], [3]], p96_275: [96, 275, [2, 2, 2, 2, 2, 3], [], [5, 5, 11]] };
  const [a, b, onlyA, both, onlyB] = pairs[preset] || pairs.p45_75;
  const h = gcd(a, b);
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <circle cx="248" cy="186" r="96" fill="#0f766e" fillOpacity="0.12" stroke="#0f766e" strokeWidth="2.5" />
      <circle cx="392" cy="186" r="96" fill="#0284c7" fillOpacity="0.12" stroke="#0284c7" strokeWidth="2.5" />
      <text x="200" y="106" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="900">{a}</text>
      <text x="440" y="106" textAnchor="middle" fill="#0284c7" fontSize="13" fontWeight="900">{b}</text>
      {onlyA.slice(0, 4).map((p, i) => <PrimeChip key={`a${i}`} x={198} y={140 + i * 30} p={p} size={24} />)}
      {both.map((p, i) => <PrimeChip key={`m${i}`} x={320} y={150 + i * 34} p={p} size={28} />)}
      {both.length === 0 && <text x="320" y="190" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="800">Empty (1)</text>}
      {onlyB.slice(0, 4).map((p, i) => <PrimeChip key={`b${i}`} x={442} y={140 + i * 30} p={p} size={24} />)}
      <StatusPill x={320} y={42} text={`Shared Overlap Multiplies to HCF(${a}, ${b}) = ${h}${h === 1 ? ' (Coprime!)' : ''}`} tone="emerald" width={366} />
      <NoteFooter text="Every subpart of the center overlap is a common factor; the full overlap is the HCF." y={346} />
    </LabCanvas>
  );
}

/* S11 — Minimum-Exponent HCF Explorer */
export function Sim11MinExpHcf({ preset = 'p3' }) {
  const cases = {
    p30_72: { nums: [30, 72], ans: 6, expr: '2¹ × 3¹ = 6' },
    p225_750: { nums: [225, 750], ans: 75, expr: '3¹ × 5² = 75' },
    p3: { nums: [42, 75, 24], ans: 3, expr: '3¹ = 3 (2, 5, 7 missing in a row!)' },
  };
  const c = cases[preset] || cases.p3;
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
      <text x="320" y="294" textAnchor="middle" fill="#065f46" fontSize="14.5" fontWeight="900">
        Minimum Common Exponents → HCF = {c.expr}
      </text>
      <StatusPill x={320} y={42} text={`HCF(${c.nums.join(', ')}) = ${c.ans}`} tone="emerald" width={296} />
      <NoteFooter text="Take the smallest exponent of every prime appearing in ALL rows." y={346} />
    </LabCanvas>
  );
}
