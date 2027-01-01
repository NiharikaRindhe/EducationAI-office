// Class 7 Maths Part 2 Chapter 2 — Carrom Number Line & Token Multiplication (S01–S10)
import { LabCanvas, MathBackdrop, Token, NumberLine, HopArrow, StatusPill, NoteFooter } from './IntPrimitives';
import { fmtSigned } from '../intMath';

/* S01 — Rakesh's Sum & Difference Puzzle */
export function Sim01RakeshPuzzle({ preset = 'p25_11', values = {} }) {
  const targets = { p25_11: [25, 11], p25_m11: [25, -11], p27_9: [27, 9], m7_m1: [-7, -1] };
  const [ts, td] = targets[preset] || [25, 11];
  const a = values.a ?? 18, b = values.b ?? 7;
  const s = a + b, d = a - b;
  const ok = s === ts && d === td;

  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(86, 86)">
        <rect x="0" y="0" width="214" height="106" rx="14" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
        <text x="107" y="28" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="800">TARGET PAIR</text>
        <text x="107" y="58" textAnchor="middle" fill="#0f766e" fontSize="16" fontWeight="900">a + b = {fmtSigned(ts)}</text>
        <text x="107" y="84" textAnchor="middle" fill="#0284c7" fontSize="16" fontWeight="900">a − b = {fmtSigned(td)}</text>

        <rect x="254" y="0" width="214" height="106" rx="14" fill={ok ? '#ecfdf5' : '#ffffff'} stroke={ok ? '#10b981' : '#cbd5e1'} strokeWidth="2" />
        <text x="361" y="28" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="800">YOUR PAIR ({fmtSigned(a)}, {fmtSigned(b)})</text>
        <text x="361" y="58" textAnchor="middle" fill={s === ts ? '#059669' : '#e11d48'} fontSize="16" fontWeight="900">a + b = {fmtSigned(s)} {s === ts ? '✓' : '✗'}</text>
        <text x="361" y="84" textAnchor="middle" fill={d === td ? '#059669' : '#e11d48'} fontSize="16" fontWeight="900">a − b = {fmtSigned(d)} {d === td ? '✓' : '✗'}</text>
      </g>

      <NumberLine min={-15} max={25} y={260} labelStep={5} />
      <circle cx={60 + ((a + 15) / 40) * 520} cy={260} r="8" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />
      <circle cx={60 + ((b + 15) / 40) * 520} cy={260} r="8" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />

      <StatusPill x={320} y={42} text={ok ? `EXACT MATCH! (${fmtSigned(a)}, ${fmtSigned(b)})` : 'Slide a and b to hit BOTH target Sum & Difference!'} tone={ok ? 'emerald' : 'amber'} width={344} />
      <NoteFooter text="Swapping a and b keeps sum a+b identical while reversing the sign of a−b!" y={346} />
    </LabCanvas>
  );
}

/* S02 — Carrom Coin One-Direction Strikes */
export function Sim02CarromOneDir({ preset = 'd43', values = {} }) {
  const a = values.a ?? (preset === 'd34' ? 3 : preset === 'd56' ? 5 : 4);
  const b = values.b ?? (preset === 'd34' ? 4 : preset === 'd56' ? 6 : 3);
  const toX = (v) => 60 + (v / 14) * 520;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <NumberLine min={0} max={14} y={214} labelStep={1} />
      <HopArrow x1={toX(0)} x2={toX(a)} y={208} arcH={48} color="#0f766e" label={`+${a}`} />
      <HopArrow x1={toX(a)} x2={toX(a + b)} y={208} arcH={48} color="#0284c7" label={`+${b}`} />
      <circle cx={toX(a + b)} cy={214} r="10" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
      <StatusPill x={320} y={42} text={`P = ${a} + ${b} = ${a + b}`} tone="emerald" width={260} />
      <NoteFooter text="Consecutive rightward strikes add their lengths directly along the carrom track." y={346} />
    </LabCanvas>
  );
}

/* S03 — Carrom Coin Signed Two-Strike Line */
export function Sim03CarromSigned({ preset = 'rl', values = {} }) {
  const a = values.a ?? (preset === 'rr' ? 5 : preset === 'll' ? -5 : preset === 'lr' ? -6 : 5);
  const b = values.b ?? (preset === 'rr' ? 3 : preset === 'll' ? -3 : preset === 'lr' ? 6 : -7);
  const p = a + b;
  const toX = (v) => 60 + ((Math.max(-12, Math.min(12, v)) + 12) / 24) * 520;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <NumberLine min={-12} max={12} y={214} labelStep={2} />
      <HopArrow x1={toX(0)} x2={toX(a)} y={208} arcH={46} color={a >= 0 ? '#0f766e' : '#e11d48'} label={a >= 0 ? `+${a}` : `−${Math.abs(a)}`} />
      <HopArrow x1={toX(a)} x2={toX(p)} y={208} arcH={78} color={b >= 0 ? '#0284c7' : '#f97316'} label={b >= 0 ? `+${b}` : `−${Math.abs(b)}`} />
      <circle cx={toX(p)} cy={214} r="10" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
      <StatusPill x={320} y={42} text={`P = (${fmtSigned(a)}) + (${fmtSigned(b)}) = ${fmtSigned(p)}`} tone={p >= 0 ? 'emerald' : 'rose'} width={316} />
      <NoteFooter text="One unified rule P = a + b works for ALL rightward (+) and leftward (−) strikes!" y={346} />
    </LabCanvas>
  );
}

/* S04 — Carrom Multi-Strike & Missing Move */
export function Sim04CarromMulti({ preset = 'missing', values = {} }) {
  const miss = values.miss ?? 9;
  const toX = (v) => 60 + ((Math.max(-8, Math.min(10, v)) + 8) / 18) * 520;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      {preset === 'missing' ? (
        <>
          <NumberLine min={-8} max={10} y={214} labelStep={2} />
          <HopArrow x1={toX(0)} x2={toX(-4)} y={208} arcH={40} color="#e11d48" label="−4" />
          <HopArrow x1={toX(-4)} x2={toX(-4 + miss)} y={208} arcH={66} color={-4 + miss === 5 ? '#10b981' : '#0284c7'} label={fmtSigned(miss)} />
          <circle cx={toX(5)} cy={214} r="9" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="3 2" />
          <circle cx={toX(-4 + miss)} cy={214} r="8" fill="#0f766e" />
          <StatusPill x={320} y={42} text={-4 + miss === 5 ? 'SOLVED! −4 + (+9) = +5' : `−4 + (${fmtSigned(miss)}) = ${fmtSigned(-4 + miss)} (Target: +5)`} tone={-4 + miss === 5 ? 'emerald' : 'amber'} width={334} />
        </>
      ) : (
        <>
          <text x="320" y="106" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">
            Alternating Strikes: 1 − 2 + 3 − 4 + 5 − 6 + 7 − 8 + 9 − 10
          </text>
          <g transform="translate(80, 146)">
            {['(1−2)', '(3−4)', '(5−6)', '(7−8)', '(9−10)'].map((pair, i) => (
              <g key={pair} transform={`translate(${i * 98}, 0)`}>
                <rect x="0" y="0" width="84" height="58" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
                <text x="42" y="24" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="800">{pair}</text>
                <text x="42" y="46" textAnchor="middle" fill="#e11d48" fontSize="15" fontWeight="900">= −1</text>
              </g>
            ))}
          </g>
          <text x="320" y="256" textAnchor="middle" fill="#0f766e" fontSize="16" fontWeight="900">
            5 × (−1) = −5 (Final Coin Position!)
          </text>
          <StatusPill x={320} y={42} text="10-Strike Alternating Chain Lands at −5" tone="teal" width={316} />
        </>
      )}
      <NoteFooter text="Grouping adjacent pairs exposes the hidden pattern immediately." y={346} />
    </LabCanvas>
  );
}

/* S05 — Magnitude vs Direction Decoder (p. 27 Try This) */
export function Sim05TryThisArrows({ preset = 'd1' }) {
  const info = {
    d1: { a: 5, b: -8, p: -3, rule: 'a > 0 (Right), b < 0 (Left), |b| > |a| → Lands at P < 0!' },
    d2: { a: 8, b: -5, p: 3, rule: 'a > 0 (Right), b < 0 (Left), |a| > |b| → Stays at P > 0!' },
    d3: { a: -6, b: 6, p: 0, rule: 'a < 0 (Left), b > 0 (Right), |a| = |b| → Returns to 0!' },
  }[preset] || { a: 5, b: -8, p: -3, rule: '' };
  const toX = (v) => 60 + ((v + 10) / 20) * 520;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <NumberLine min={-10} max={10} y={220} labelStep={5} />
      <HopArrow x1={toX(0)} x2={toX(info.a)} y={214} arcH={54} color="#0f766e" label="a" />
      <HopArrow x1={toX(info.a)} x2={toX(info.p)} y={214} arcH={92} color="#e11d48" label="b" />
      <circle cx={toX(info.p)} cy={220} r="10" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
      <text x={toX(info.p)} y={256} textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="900">P</text>
      <StatusPill x={320} y={42} text={info.rule} tone="sky" width={394} />
      <NoteFooter text="p. 27 Try This: Arrows alone reveal both direction (sign) and relative length (magnitude)." y={346} />
    </LabCanvas>
  );
}

/* S06 — Token Subtraction & Zero-Pair Bag */
export function Sim06TokenSub({ preset = 'p7_18' }) {
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      {preset === 'p7_18' && (
        <g transform="translate(86, 98)">
          <text x="234" y="0" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">7 − 18  =  7 + (−18)  =  −11</text>
          <text x="90" y="34" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="700">7 Green (+) Cancel 7 Red (−)</text>
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i}>
              <Token x={26 + i * 24} y={66} sign={1} r={9} crossed />
              <Token x={26 + i * 24} y={92} sign={-1} r={9} crossed />
            </g>
          ))}
          <text x="348" y="34" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="700">11 Red (−) Left Over = −11!</text>
          {Array.from({ length: 11 }, (_, i) => (
            <Token key={`r${i}`} x={256 + (i % 6) * 28} y={66 + Math.floor(i / 6) * 32} sign={-1} r={10} />
          ))}
        </g>
      )}
      {preset === 'p4_m12' && (
        <g transform="translate(86, 118)">
          <text x="234" y="0" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="900">4 − (−12)  =  4 + (+12)  =  +16</text>
          <text x="234" y="30" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700">Adding 12 zero pairs & removing 12 red (−) leaves 16 green (+)!</text>
          {Array.from({ length: 16 }, (_, i) => (
            <Token key={i} x={80 + (i % 8) * 44} y={76 + Math.floor(i / 8) * 42} sign={1} r={13} />
          ))}
        </g>
      )}
      {preset === 'zero' && (
        <g transform="translate(180, 128)">
          <text x="140" y="0" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">1 Green (+1) + 1 Red (−1) = 0</text>
          <Token x={84} y={62} sign={1} r={22} />
          <text x="140" y="68" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">+</text>
          <Token x={196} y={62} sign={-1} r={22} />
          <text x="140" y="122" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="800">Accessible: Green Circle (+) vs Red Square (−)</text>
        </g>
      )}
      <StatusPill x={320} y={42} text="Subtracting b = Adding the Additive Inverse (−b)" tone="emerald" width={356} />
      <NoteFooter text="Zero pairs never change the bag’s net value — they just unlock tokens to remove!" y={346} />
    </LabCanvas>
  );
}

/* S07 — Token Multiply: +a × (±b) */
export function Sim07TokenMulPos({ preset = 'p4_m2' }) {
  const cfg = { p4_2: [4, 2], p4_m2: [4, -2], p3_m5: [3, -5] }[preset] || [4, -2];
  const [groups, per] = cfg;
  const sign = per > 0 ? 1 : -1;
  const absP = Math.abs(per);
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(70, 96)">
        {Array.from({ length: groups }, (_, g) => (
          <g key={g} transform={`translate(${g * (500 / groups)}, 0)`}>
            <rect x="6" y="0" width={500 / groups - 18} height="156" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
            <text x={(500 / groups - 12) / 2} y="22" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="800">Group {g + 1}</text>
            {Array.from({ length: absP }, (_, t) => (
              <Token key={t} x={(500 / groups - 12) / 2} y={48 + t * (94 / Math.max(1, absP - 1 || 1))} sign={sign} r={absP > 3 ? 9 : 13} />
            ))}
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={`${groups} × (${fmtSigned(per)}) = ${fmtSigned(groups * per)}`} tone={groups * per >= 0 ? 'emerald' : 'rose'} width={260} />
      <NoteFooter text="Drop `a` identical groups of `b` tokens into an empty bag (0)." y={346} />
    </LabCanvas>
  );
}

/* S08 — Token Multiply: (−a) × (+b) Zero-Pair Removal */
export function Sim08TokenNegPos({ preset = 'remove' }) {
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <text x="320" y="92" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="900">
        (−4) × (+2): Remove 4 groups of +2 from ZERO
      </text>
      <g transform="translate(104, 118)">
        {Array.from({ length: 4 }, (_, g) => (
          <g key={g} transform={`translate(${g * 116}, 0)`}>
            <rect x="0" y="0" width="94" height="118" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
            {preset !== 'done' && (
              <>
                <Token x={28} y={36} sign={1} r={12} crossed={preset === 'remove'} />
                <Token x={66} y={36} sign={1} r={12} crossed={preset === 'remove'} />
              </>
            )}
            <Token x={28} y={82} sign={-1} r={12} />
            <Token x={66} y={82} sign={-1} r={12} />
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={preset === 'inject' ? 'Step 1: Inject 8 Zero Pairs (Net Value = 0)' : preset === 'remove' ? 'Step 2: Remove 4 Groups of +2 (Green Circles)' : 'Step 3: 8 Red Squares Left → (−4) × 2 = −8!'} tone="rose" width={356} />
      <NoteFooter text="Pulling positive tokens out of net zero leaves negative tokens behind." y={346} />
    </LabCanvas>
  );
}

/* S09 — Token Multiply: (−a) × (−b) = Positive */
export function Sim09TokenNegNeg({ preset = 'done' }) {
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <text x="320" y="92" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="900">
        (−4) × (−2): Remove 4 groups of −2 from ZERO
      </text>
      <g transform="translate(104, 118)">
        {Array.from({ length: 4 }, (_, g) => (
          <g key={g} transform={`translate(${g * 116}, 0)`}>
            <rect x="0" y="0" width="94" height="118" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
            <Token x={28} y={36} sign={1} r={12} />
            <Token x={66} y={36} sign={1} r={12} />
            {preset !== 'done' && (
              <>
                <Token x={28} y={82} sign={-1} r={12} crossed={preset === 'remove'} />
                <Token x={66} y={82} sign={-1} r={12} crossed={preset === 'remove'} />
              </>
            )}
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={preset === 'inject' ? 'Step 1: Inject 8 Zero Pairs (Net Value = 0)' : preset === 'remove' ? 'Step 2: Remove 4 Groups of −2 (Red Squares)' : 'Step 3: 8 Green Circles Left → (−4) × (−2) = +8!'} tone="emerald" width={366} />
      <NoteFooter text="Removing negative debt leaves positive fortune: (−a) × (−b) = +(a × b)!" y={346} />
    </LabCanvas>
  );
}

/* S10 — Equivalent Token Sets & Inverse-Add View */
export function Sim10EquivSets({ preset = 'net' }) {
  const trays = [
    { label: 'Tray A: 2 red', pos: 0, neg: 2 },
    { label: 'Tray B: 1+ & 3−', pos: 1, neg: 3 },
    { label: 'Tray C: 2+ & 4−', pos: 2, neg: 4 },
  ];
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(64, 96)">
        {trays.map((t, i) => (
          <g key={t.label} transform={`translate(${i * 176}, 0)`}>
            <rect x="0" y="0" width="156" height="164" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="1.8" />
            <text x="78" y="24" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="800">{t.label}</text>
            <text x="78" y="52" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Net = {fmtSigned(t.pos - t.neg)}</text>
            <text x="78" y="88" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="800">× 4 groups =</text>
            <text x="78" y="130" textAnchor="middle" fill="#e11d48" fontSize="22" fontWeight="900">−8</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={preset === 'addInv' ? 'Removing 4×(+2) = Adding 4×(−2) = −8!' : 'Extra Zero Pairs Never Change the Product (−8)!'} tone="teal" width={356} />
      <NoteFooter text="Product depends solely on the net value inside each tray." y={346} />
    </LabCanvas>
  );
}
