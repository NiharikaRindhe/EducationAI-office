// Class 7 Maths Part 2 Chapter 3 — Combined Ladders, Theorems, Word Problems & Mystery Colours (S21–S29)
import { LabCanvas, FcBackdrop, MysteryCircle, StatusPill, NoteFooter } from './FcPrimitives';
import { gcd, lcm, MAHAVIRA_TERMS, MAHAVIRA_LCM } from '../numberTheory';

/* S21 — Combined HCF & LCM Division Ladder */
export function Sim21CombinedLadder({ preset = 'p84_180' }) {
  const rows =
    preset === 'p630_770'
      ? [[2, 630, 770], [5, 315, 385], [7, 63, 77], ['STOP', 9, 11]]
      : [[2, 84, 180], [2, 42, 90], [3, 21, 45], ['STOP', 7, 15]];
  const hcf = preset === 'p630_770' ? 70 : 12;
  const L = preset === 'p630_770' ? 6930 : 1260;

  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <g transform="translate(178, 86)">
        {rows.map(([d, x, y], i) => (
          <g key={i} transform={`translate(0, ${i * 42})`}>
            <rect x="0" y="0" width="54" height="32" rx="6" fill={d === 'STOP' ? '#fef3c7' : '#dcfce7'} stroke={d === 'STOP' ? '#d97706' : '#0f766e'} strokeWidth="2" />
            <text x="27" y="21" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="900">{d}</text>
            <rect x="66" y="0" width="218" height="32" rx="6" fill={d === 'STOP' ? '#e0f2fe' : '#ffffff'} stroke={d === 'STOP' ? '#0284c7' : '#cbd5e1'} strokeWidth="1.5" />
            <text x="175" y="21" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">{x}    ,    {y}</text>
          </g>
        ))}
      </g>
      <text x="320" y="284" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="900">
        HCF = Left Column = {hcf}   •   LCM = Full L-Shape = {L.toLocaleString('en-IN')}
      </text>
      <StatusPill x={320} y={42} text="One Combined Ladder Gives BOTH HCF & LCM!" tone="emerald" width={344} />
      <NoteFooter text="Stop when the bottom pair is coprime — multiply left column for HCF, L-shape for LCM." y={346} />
    </LabCanvas>
  );
}

/* S22 — Composite-Factor Shortcut Ladder */
export function Sim22CompositeShortcut({ preset = 'p630_770' }) {
  const is300 = preset === 'p300_150';
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <g transform="translate(68, 102)">
        <rect x="0" y="0" width="234" height="162" rx="14" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
        <text x="117" y="28" textAnchor="middle" fill="#0f766e" fontSize="12.5" fontWeight="900">PRIME-ONLY STEPS</text>
        <text x="117" y="68" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">{is300 ? '÷2, ÷3, ÷5, ÷5' : '÷2, ÷5, ÷7'}</text>
        <text x="117" y="106" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">HCF = {is300 ? 150 : 70}</text>
        <text x="117" y="136" textAnchor="middle" fill="#0284c7" fontSize="14" fontWeight="900">LCM = {is300 ? 300 : '6,930'}</text>

        <rect x="270" y="0" width="234" height="162" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
        <text x="387" y="28" textAnchor="middle" fill="#065f46" fontSize="12.5" fontWeight="900">COMPOSITE SHORTCUT</text>
        <text x="387" y="68" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="900">{is300 ? '÷50, then ÷3!' : '÷10, then ÷7!'}</text>
        <text x="387" y="106" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">HCF = {is300 ? 150 : 70}</text>
        <text x="387" y="136" textAnchor="middle" fill="#0284c7" fontSize="14" fontWeight="900">LCM = {is300 ? 300 : '6,930'}</text>
      </g>
      <StatusPill x={320} y={42} text="Composite Common Factors Give the Exact Same HCF & LCM Faster!" tone="emerald" width={394} />
      <NoteFooter text="Dividing both numbers by 10 or 50 bundles prime steps cleanly without changing the result." y={346} />
    </LabCanvas>
  );
}

/* S23 — HCF × LCM = Product Proof & 3-Number Test */
export function Sim23HcfLcmProduct({ preset = 'p45_105' }) {
  if (preset === 'fail3') {
    return (
      <LabCanvas showBench={false}>
        <FcBackdrop />
        <rect x="86" y="102" width="468" height="174" rx="16" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.5" />
        <text x="320" y="142" textAnchor="middle" fill="#9f1239" fontSize="16" fontWeight="900">3-Number Test: (4, 6, 8)</text>
        <text x="320" y="184" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">HCF(4,6,8) × LCM(4,6,8) = 2 × 24 = 48</text>
        <text x="320" y="222" textAnchor="middle" fill="#be123c" fontSize="18" fontWeight="900">4 × 6 × 8 = 192   (48 ≠ 192!)</text>
        <StatusPill x={320} y={42} text="Property FAILS for 3 Numbers Unless Pairwise Coprime!" tone="rose" width={376} />
        <NoteFooter text="For 3 numbers, min + max drops the middle exponent of shared primes." y={346} />
      </LabCanvas>
    );
  }
  const [a, b] = preset === 'p105_95' ? [105, 95] : [45, 105];
  const h = gcd(a, b), L = lcm(a, b);
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <rect x="86" y="102" width="468" height="174" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="142" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="900">Pair ({a}, {b})</text>
      <text x="320" y="184" textAnchor="middle" fill="#0f172a" fontSize="15.5" fontWeight="800">HCF ({h}) × LCM ({L}) = {(h * L).toLocaleString('en-IN')}</text>
      <text x="320" y="224" textAnchor="middle" fill="#059669" fontSize="17" fontWeight="900">{a} × {b} = {(a * b).toLocaleString('en-IN')}   ✓ IDENTICAL!</text>
      <StatusPill x={320} y={42} text="HCF(a, b) × LCM(a, b) = a × b (Always True for 2 Numbers!)" tone="emerald" width={388} />
      <NoteFooter text="Every prime’s min exponent goes to HCF and max exponent goes to LCM (min + max = p + q)." y={346} />
    </LabCanvas>
  );
}

/* S24 — Cowherd Crossing Gates (p. 63 Q5) */
export function Sim24Cowherd({ preset = 'all' }) {
  const f3 = preset === 'g3' || preset === 'g35' || preset === 'all';
  const f5 = preset === 'g35' || preset === 'all';
  const f7 = preset === 'all';
  const survivors = [];
  for (let n = 1; n < 200; n++) {
    if ((!f3 || n % 3 === 0) && (!f5 || n % 5 === 0) && (!f7 || n % 7 === 0)) survivors.push(n);
  }
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <g transform="translate(86, 108)">
        <rect x="0" y="0" width="468" height="162" rx="14" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
        <text x="234" y="34" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800">
          Active Gates: {[f3 && '÷3', f5 && '÷5', f7 && '÷7'].filter(Boolean).join(' AND ') || 'None (All 1–199)'}
        </text>
        <text x="234" y="96" textAnchor="middle" fill={f7 ? '#059669' : '#0f172a'} fontSize={f7 ? '42' : '22'} fontWeight="900">
          {f7 ? '105 cows!' : `${survivors.length} candidates (< 200)`}
        </text>
        {!f7 && <text x="234" y="132" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700">First few: {survivors.slice(0, 8).join(', ')}...</text>}
      </g>
      <StatusPill x={320} y={42} text={f7 ? 'SOLVED! LCM(3, 5, 7) = 105 Cows!' : 'Filter 1–199 by 3, 5, and 7 Gates'} tone={f7 ? 'emerald' : 'amber'} width={316} />
      <NoteFooter text="p. 63 Q5 (Karnataka folklore): Passing 3, 5, and 7 gates requires a multiple of 105." y={346} />
    </LabCanvas>
  );
}

/* S25 — Cube-in-Box 3D Packer (12 × 18 × 36 cm) */
export function Sim25CubeInBox({ preset = 'c6' }) {
  const c = Number(preset.replace('c', '')) || 6;
  const dims = [12, 18, 36];
  const ok = dims.every((d) => d % c === 0);
  const count = ok ? (12 / c) * (18 / c) * (36 / c) : 0;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <rect x="86" y="102" width="468" height="174" rx="16" fill={ok ? '#ecfdf5' : '#fff1f2'} stroke={ok ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
      <text x="320" y="140" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">Box: 12 × 18 × 36 cm   •   Cube Edge: {c} cm</text>
      <g transform="translate(116, 166)">
        {dims.map((d, i) => (
          <text key={d} x={i * 150 + 54} y="20" textAnchor="middle" fill={d % c === 0 ? '#065f46' : '#be123c'} fontSize="13.5" fontWeight="900">
            {d} ÷ {c} = {Math.floor(d / c)} r {d % c} {d % c === 0 ? '✓' : '✗'}
          </text>
        ))}
      </g>
      <text x="320" y="240" textAnchor="middle" fill={ok ? '#059669' : '#9f1239'} fontSize="18" fontWeight="900">
        {ok ? `EXACT 3D FIT! (${count} cubes total)` : 'Leaves a Gap Along At Least One Edge!'}
      </text>
      <StatusPill x={320} y={42} text={`Cube Edge ${c} cm ${ok ? 'Packs Perfectly!' : 'Does NOT Fit'} (HCF = 6 cm)`} tone={ok ? 'emerald' : 'rose'} width={356} />
      <NoteFooter text="p. 64 Q6: Largest cube edge dividing 12, 18, and 36 cm simultaneously is 6 cm." y={346} />
    </LabCanvas>
  );
}

/* S26 — Remainder LCM (Q8) & Fire-in-the-Mountain (Q9) */
export function Sim26RemainderQ8Q9({ preset = 'q8', values = {} }) {
  const k = values.k ?? 5;
  const val = 420 * k;
  const rem = val % 11;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      {preset === 'q8' ? (
        <rect x="86" y="102" width="468" height="174" rx="16" fill={rem === 10 ? '#ecfdf5' : '#ffffff'} stroke={rem === 10 ? '#10b981' : '#cbd5e1'} strokeWidth="2.5" />
      ) : (
        <g transform="translate(86, 108)">
          <text x="234" y="0" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="900">Q9: Divisible by 6 &amp; 9, NOT by 10</text>
          {[[72, true], [90, false], [45, false], [3, false], [36, true]].map(([n, ok], i) => (
            <g key={n} transform={`translate(${i * 94}, 32)`}>
              <rect x="0" y="0" width="80" height="62" rx="10" fill={ok ? '#bbf7d0' : '#fecdd3'} stroke={ok ? '#10b981' : '#e11d48'} strokeWidth="2" />
              <text x="40" y="30" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">{n}</text>
              <text x="40" y="50" textAnchor="middle" fill={ok ? '#065f46' : '#9f1239'} fontSize="10" fontWeight="800">{ok ? 'WORKS ✓' : 'FAILS ✗'}</text>
            </g>
          ))}
        </g>
      )}
      {preset === 'q8' && (
        <>
          <text x="320" y="144" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="800">LCM(3, 4, 5, 7) = 420</text>
          <text x="320" y="190" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{k} × 420 = {val.toLocaleString('en-IN')}</text>
          <text x="320" y="236" textAnchor="middle" fill={rem === 10 ? '#059669' : '#0284c7'} fontSize="18" fontWeight="900">
            {val} mod 11 = {rem} {rem === 10 ? '✓ TARGET!' : '(need 10)'}
          </text>
        </>
      )}
      <StatusPill x={320} y={42} text={preset === 'q8' ? `Q8: Smallest Match Is 5 × 420 = 2,100!` : 'Q9: 36 & 72 Pass (90 Fails ÷10!)'} tone="emerald" width={344} />
      <NoteFooter text="Combine exact divisibility via LCM first, then check extra remainder rules." y={346} />
    </LabCanvas>
  );
}

/* S27 — Dog & Rabbit Chase Number Line (p. 64 Q11) */
export function Sim27DogRabbit({ preset = 'l75', values = {} }) {
  const leap = values.leap ?? (preset === 'l0' ? 0 : preset === 'l40' ? 40 : 75);
  const dog = 9 * leap;
  const rab = 150 + 7 * leap;
  const gap = rab - dog;
  const toX = (ft) => 60 + (ft / 700) * 520;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <line x1="60" y1="210" x2="580" y2="210" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx={toX(dog)} cy={200} r="11" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
      <text x={toX(dog)} y={180} textAnchor="middle" fill="#0284c7" fontSize="10.5" fontWeight="800">Dog {dog} ft</text>
      <circle cx={toX(rab)} cy={222} r="11" fill="#f97316" stroke="#ffffff" strokeWidth="2" />
      <text x={toX(rab)} y={252} textAnchor="middle" fill="#c2410c" fontSize="10.5" fontWeight="800">Rabbit {rab} ft</text>
      <StatusPill x={320} y={42} text={gap === 0 ? `CAUGHT at Leap 75 (${dog} ft)!` : `Leap ${leap}: Gap Remaining = ${gap} ft (Closes 2 ft/leap)`} tone={gap === 0 ? 'emerald' : 'amber'} width={376} />
      <NoteFooter text="p. 64 Q11: 9 − 7 = 2 ft gained per leap → 150 ÷ 2 = 75 leaps to catch up!" y={346} />
    </LabCanvas>
  );
}

/* S28 — Mahaviracharya Fraction-LCM Adder (p. 64 Q13) */
export function Sim28Mahavira({ preset = 'sum' }) {
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      <text x="320" y="96" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="900">
        LCM(15, 20, 36, 63, 21) = {MAHAVIRA_LCM}
      </text>
      <g transform="translate(86, 120)">
        {MAHAVIRA_TERMS.map((t, i) => (
          <g key={t.den} transform={`translate(${i * 96}, 0)`}>
            <rect x="0" y="0" width="84" height="84" rx="10" fill="#ffffff" stroke="#0f766e" strokeWidth="1.8" />
            <text x="42" y="34" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">{t.num}/{t.den}</text>
            <text x="42" y="64" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="800">= {t.scaled}/1260</text>
          </g>
        ))}
      </g>
      <text x="320" y="254" textAnchor="middle" fill="#059669" fontSize="16" fontWeight="900">
        {preset === 'sum' ? '672 + 63 + 245 + 220 + 60 = 1260  →  1260 / 1260 = 1!' : 'Sum numerators over shared denominator 1260'}
      </text>
      <StatusPill x={320} y={42} text="Ancient Indian Fraction Addition Using LCM = 1260" tone="emerald" width={366} />
      <NoteFooter text="p. 64 Q13 (Mahaviracharya): LCM keeps the common denominator minimal and exact." y={346} />
    </LabCanvas>
  );
}

/* S29 — Mystery Colours — 1 to 100 & 101–110 Circles (p. 66 exact palette!) */
export function Sim29MysteryColours({ preset = 'sample' }) {
  const nums = preset === 'ext' ? [101, 102, 103, 104, 105, 106, 107, 108, 109, 110] : Array.from({ length: 20 }, (_, i) => i + 1);
  const cols = preset === 'ext' ? 5 : 10;
  return (
    <LabCanvas showBench={false}>
      <FcBackdrop />
      {/* Colour Legend */}
      <text x="320" y="84" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">
        2 = Green  •  3 = Purple  •  5 = Yellow  •  7 = Blue  •  Primes ≥ 11 = Red
      </text>
      {nums.map((n, i) => {
        const r = Math.floor(i / cols), c = i % cols;
        const cx = preset === 'ext' ? 140 + c * 90 : 95 + c * 50;
        const cy = preset === 'ext' ? 148 + r * 86 : 138 + r * 66;
        return <MysteryCircle key={n} cx={cx} cy={cy} r={preset === 'ext' ? 24 : 18} n={n} />;
      })}
      <StatusPill x={320} y={42} text={preset === 'ext' ? 'Predicted Mystery Colour Rings for 101–110!' : 'Decoded p. 66 Prime-Factorisation Colour Rings (1–20)'} tone="teal" width={376} />
      <NoteFooter text="Each ring splits into equal arcs matching its prime factors (with multiplicity)." y={346} />
    </LabCanvas>
  );
}
