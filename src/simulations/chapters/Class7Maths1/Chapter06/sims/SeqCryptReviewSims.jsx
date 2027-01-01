// Class 7 Maths Part 1 — Chapter 6 Sims 32–42 (Flowers, Stairs, Cryptarithms & Review Apps)
import { LabCanvas, PlayBackdrop, StatusPill, NoteFooter } from './PlayPrimitives';
import { CRYPT_GALLERY, enumerateRhythms } from '../numPlayEngine';

// S32: Flower Petal Counter (13, 21, 34)
export function Sim32Flowers({ preset }) {
  const count = preset === 'p21' ? 21 : preset === 'p34' ? 34 : 13;
  const cx = 320;
  const cy = 190;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={450} text={`Schematic Daisy:  ${count} Petals (Virahāṅka Number!)`} color="#b45309" />

      {Array.from({ length: count }).map((_, i) => {
        const ang = (i * 360) / count;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy - 62}
            rx={count === 34 ? 5.5 : count === 21 ? 8 : 12}
            ry="34"
            fill={i % 2 === 0 ? '#fde047' : '#facc15'}
            stroke="#ca8a04"
            strokeWidth="1.2"
            transform={`rotate(${ang}, ${cx}, ${cy})`}
          />
        );
      })}
      <circle cx={cx} cy={cy} r="32" fill="#92400e" stroke="#78350f" strokeWidth="3" />
      <text x={cx} y={cy + 7} textAnchor="middle" fontSize="22" fontWeight="900" fill="#fef3c7">{count}</text>

      <NoteFooter text="Many daisies have 13, 21, or 34 petals — though not every flower species follows the sequence." y={346} />
    </LabCanvas>
  );
}

// S33: Staircase Paths (Q8: 8 steps → 34 ways)
export function Sim33Stairs({ values }) {
  const s = values?.s ?? 8;
  const ways = enumerateRhythms(s).length;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={460} text={`Climb ${s} Steps (1 or 2 at a time)  ⇒  ${ways} Distinct Ways!`} color="#1d4ed8" />

      <g transform="translate(120, 268)">
        {Array.from({ length: s }).map((_, i) => {
          const h = (i + 1) * 18;
          const x = i * 48;
          return (
            <g key={i}>
              <rect x={x} y={-h} width="48" height={h} fill={i === s - 1 ? '#1d4ed8' : '#93c5fd'} stroke="#1e3a8a" strokeWidth="2" />
              <text x={x + 24} y={-h - 8} textAnchor="middle" fontSize="11" fontWeight="900" fill="#1e3a8a">#{i + 1}</text>
            </g>
          );
        })}
      </g>

      <NoteFooter text="Exact same Virahāṅka recurrence as rhythms: step 8 has 34 valid climbing paths." y={346} />
    </LabCanvas>
  );
}

// S34: Sequence Forward & Backward (Q7: 987, 1597)
export function Sim34SeqBidirectional({ preset }) {
  const isFwd = preset === 'fwd';
  const terms = [377, 610, 987, 1597, 2584, 4181];

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill x={320} y={42} w={470} text={isFwd ? 'Forward (+): 987+1597 = 2584  •  1597+2584 = 4181' : 'Backward (−): 1597−987 = 610  •  987−610 = 377'} color="#6d28d9" />

      <g transform="translate(65, 118)">
        {terms.map((v, i) => {
          const isGiven = i === 2 || i === 3;
          const isHi = isFwd ? i >= 4 : i <= 1;
          return (
            <g key={v} transform={`translate(${i * 86}, 0)`}>
              <rect x="0" y="0" width="76" height="68" rx="12" fill={isGiven ? '#6d28d9' : isHi ? '#fef3c7' : '#ffffff'} stroke={isGiven ? '#4c1d95' : isHi ? '#f59e0b' : '#cbd5e1'} strokeWidth="2.5" />
              <text x="38" y="40" textAnchor="middle" fontSize="18" fontWeight="900" fill={isGiven ? '#ffffff' : '#0f172a'}>{v}</text>
              <text x="38" y="88" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#64748b">{isGiven ? 'Given' : i < 2 ? 'Prev' : 'Next'}</text>
            </g>
          );
        })}
      </g>

      <NoteFooter text="Add consecutive terms to step forward; subtract consecutive terms to step backward!" y={346} />
    </LabCanvas>
  );
}

// S35: Cryptarithm Column Lab (T + T + T = UT → T=5, U=1)
export function Sim35CryptT({ values }) {
  const t = values?.t ?? 5;
  const sum = 3 * t;
  const solved = t === 5;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={solved ? '#ecfdf5' : '#f8fafc'} stroke={solved ? '#6ee7b7' : '#cbd5e1'} />
      <StatusPill x={320} y={42} w={450} text={solved ? 'SOLVED! T = 5, U = 1  (5 + 5 + 5 = 15)' : `Try T = ${t}:  ${t} + ${t} + ${t} = ${sum}  (Units ≠ ${t})`} color={solved ? '#047857' : '#475569'} />

      <g transform="translate(220, 102)">
        <rect x="0" y="0" width="200" height="186" rx="16" fill="#ffffff" stroke={solved ? '#059669' : '#94a3b8'} strokeWidth="2.5" />
        <text x="140" y="46" textAnchor="end" fontSize="28" fontWeight="900" fontFamily="monospace" fill="#0f172a">{t}</text>
        <text x="140" y="82" textAnchor="end" fontSize="28" fontWeight="900" fontFamily="monospace" fill="#0f172a">{t}</text>
        <text x="140" y="118" textAnchor="end" fontSize="28" fontWeight="900" fontFamily="monospace" fill="#0f172a">+ {t}</text>
        <line x1="40" y1="130" x2="154" y2="130" stroke="#0f172a" strokeWidth="3" />
        <text x="140" y="166" textAnchor="end" fontSize="30" fontWeight="900" fontFamily="monospace" fill={solved ? '#047857' : '#dc2626'}>{sum}</text>
      </g>

      <NoteFooter text="T + T + T = UT requires units digit of 3T to equal T — unique solution T = 5, U = 1!" y={346} />
    </LabCanvas>
  );
}

// S36: Cryptarithm Carry Workshop (K2 + K2 = HMM → 72+72=144)
export function Sim36CryptK2({ values }) {
  const k = values?.k ?? 7;
  const num = k * 10 + 2;
  const sum = 2 * num;
  const solved = k === 7;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={solved ? '#ecfdf5' : '#f8fafc'} stroke={solved ? '#6ee7b7' : '#cbd5e1'} />
      <StatusPill x={320} y={42} w={460} text={solved ? 'SOLVED! K = 7, H = 1, M = 4  (72 + 72 = 144)' : `Try K = ${k}:  ${num} + ${num} = ${sum}  (Tens ≠ Units)`} color={solved ? '#047857' : '#475569'} />

      <g transform="translate(215, 102)">
        <rect x="0" y="0" width="210" height="176" rx="16" fill="#ffffff" stroke={solved ? '#059669' : '#94a3b8'} strokeWidth="2.5" />
        <text x="155" y="54" textAnchor="end" fontSize="30" fontWeight="900" fontFamily="monospace" fill="#0f172a">{num}</text>
        <text x="155" y="96" textAnchor="end" fontSize="30" fontWeight="900" fontFamily="monospace" fill="#0f172a">+ {num}</text>
        <line x1="40" y1="112" x2="165" y2="112" stroke="#0f172a" strokeWidth="3" />
        <text x="155" y="152" textAnchor="end" fontSize="32" fontWeight="900" fontFamily="monospace" fill={solved ? '#047857' : '#dc2626'}>{sum}</text>
      </g>

      <NoteFooter text="Units: 2 + 2 = 4 ⇒ M = 4. So HMM = 144 ⇒ 2 × K2 = 144 ⇒ K = 7!" y={346} />
    </LabCanvas>
  );
}

// S37: Cryptarithm Puzzle Gallery (5 unique verified solutions)
export function Sim37CryptGallery({ preset }) {
  const item = CRYPT_GALLERY.find((c) => c.id === preset) || CRYPT_GALLERY[0];

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill x={320} y={42} w={470} text={`${item.title}   ⇒   ${item.eq}  (${item.map})`} color="#4338ca" />

      <g transform="translate(95, 102)">
        <rect x="0" y="0" width="205" height="182" rx="14" fill="#ffffff" stroke="#818cf8" strokeWidth="2" />
        <text x="102" y="28" textAnchor="middle" fontSize="12" fontWeight="800" fill="#4338ca">PUZZLE</text>
        {item.lines.map((ln, i) => (
          <text key={i} x="148" y={68 + i * 32} textAnchor="end" fontSize="24" fontWeight="900" fontFamily="monospace" fill="#0f172a">{ln}</text>
        ))}

        <rect x="245" y="0" width="205" height="182" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
        <text x="347" y="28" textAnchor="middle" fontSize="12" fontWeight="800" fill="#047857">VERIFIED UNIQUE</text>
        {item.nums.map((ln, i) => (
          <text key={i} x="394" y={68 + i * 32} textAnchor="end" fontSize="24" fontWeight="900" fontFamily="monospace" fill="#065f46">{ln}</text>
        ))}
      </g>

      <NoteFooter text="Exhaustive search over all distinct digit assignments confirmed every solution is UNIQUE." y={346} />
    </LabCanvas>
  );
}

// S38: Light Switch Parity (Q1: 77 toggles from ON → OFF)
export function Sim38LightSwitch({ values }) {
  const toggles = values?.toggles ?? 77;
  const isOn = toggles % 2 === 0;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={isOn ? '#fefce8' : '#0f172a'} stroke={isOn ? '#fde047' : '#334155'} />
      <StatusPill x={320} y={42} w={450} text={`${toggles} toggles from ON  ⇒  Bulb is ${isOn ? 'ON (Even)' : 'OFF (Odd)'}`} color={isOn ? '#ca8a04' : '#475569'} />

      <circle cx="320" cy="176" r="64" fill={isOn ? '#fde047' : '#334155'} stroke={isOn ? '#ca8a04' : '#64748b'} strokeWidth="5" />
      <text x="320" y="185" textAnchor="middle" fontSize="28" fontWeight="900" fill={isOn ? '#713f12' : '#94a3b8'}>{isOn ? 'ON' : 'OFF'}</text>
      <rect x="292" y="242" width="56" height="28" rx="6" fill="#64748b" />

      <NoteFooter text="77 is odd, so toggling 77 times from ON reverses the state to OFF." y={346} />
    </LabCanvas>
  );
}

// S39: Loose Book Sheets (Q2: mod 4 proof)
export function Sim39BookSheets({ preset }) {
  const isMod4 = preset !== 'mod2';

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={isMod4 ? '#fef2f2' : '#fffbeb'} stroke={isMod4 ? '#fca5a5' : '#fde68a'} />
      <StatusPill x={320} y={42} w={480} text={isMod4 ? 'mod 4 Proof:  50 × 3 = 150 ≡ 2 mod 4  ≠  6000 (0 mod 4)!' : 'mod 2 Check:  50 × Odd = EVEN  (6000 is even — INCONCLUSIVE!)'} color={isMod4 ? '#b91c1c' : '#b45309'} />

      <g transform="translate(88, 102)">
        <rect x="0" y="0" width="464" height="176" rx="16" fill="#ffffff" stroke={isMod4 ? '#e11d48' : '#f59e0b'} strokeWidth="2.5" />
        <text x="232" y="38" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#0f172a">Standard double-sided sheet: (2k − 1, 2k)</text>
        <text x="232" y="74" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369a1">Sheet examples: (1,2)→3, (3,4)→7, (5,6)→11…</text>
        <text x="232" y="114" textAnchor="middle" fontSize="17" fontWeight="900" fill={isMod4 ? '#be123c' : '#b45309'}>
          {isMod4 ? 'Each sum ≡ 3 mod 4  ⇒  50 sums ≡ 2 mod 4' : 'Parity alone (50 odd = even) CANNOT rule out 6000!'}
        </text>
        <text x="232" y="148" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">
          {isMod4 ? '6000 is divisible by 4 (≡ 0 mod 4) — IMPOSSIBLE!' : 'Click “Check mod 4” for the true proof!'}
        </text>
      </g>

      <NoteFooter text="Checking modulo 4 catches what parity (modulo 2) alone misses!" y={346} />
    </LabCanvas>
  );
}

// S40: Parity Grid Puzzle (Q3: 2×3 grid, rows O/E, cols E/E/O)
export function Sim40ParityGrid({ preset }) {
  const isOk = preset !== 'try';
  const g = isOk ? [['O', 'E', 'E'], ['O', 'E', 'O']] : [['O', 'O', 'E'], ['E', 'E', 'O']];
  const rT = ['O', 'E'];
  const cT = ['E', 'E', 'O'];

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={isOk ? '#ecfdf5' : '#fef2f2'} stroke={isOk ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={460} text={isOk ? 'Solved: 3 O & 3 E Match Rows (O,E) & Cols (E,E,O)!' : 'Broken Example: Check Col 1 (O+E=O ≠ E)!'} color={isOk ? '#047857' : '#b91c1c'} />

      <g transform="translate(205, 102)">
        {g.map((row, r) =>
          row.map((ch, c) => (
            <g key={`${r}-${c}`} transform={`translate(${c * 68}, ${r * 68})`}>
              <rect x="2" y="2" width="60" height="60" rx="12" fill={ch === 'O' ? '#f59e0b' : '#10b981'} />
              <text x="32" y="40" textAnchor="middle" fontSize="24" fontWeight="900" fill="#ffffff">{ch}</text>
            </g>
          ))
        )}
        {rT.map((t, r) => (
          <circle key={`r${r}`} cx="232" cy={r * 68 + 32} r="18" fill="#0f172a" />
        ))}
        {rT.map((t, r) => (
          <text key={`rt${r}`} x="232" y={r * 68 + 37} textAnchor="middle" fontSize="14" fontWeight="900" fill="#fde047">{t}</text>
        ))}
        {cT.map((t, c) => (
          <g key={`c${c}`}>
            <circle cx={c * 68 + 32} cy="164" r="18" fill="#0f172a" />
            <text x={c * 68 + 32} y="169" textAnchor="middle" fontSize="14" fontWeight="900" fill="#fde047">{t}</text>
          </g>
        ))}
      </g>

      <NoteFooter text="Row 1: O+E+E = O • Row 2: O+E+O = E • Cols: O+O=E, E+E=E, E+O=O." y={346} />
    </LabCanvas>
  );
}

// S41: Sum 1 to 100 (Q6: 5050, Even)
export function Sim41Sum100({ preset }) {
  const isPar = preset === 'par';

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={460} text="1 + 2 + … + 100 = 5050  (EVEN)" color="#047857" />

      <g transform="translate(88, 104)">
        <rect x="0" y="0" width="464" height="176" rx="16" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
        {isPar ? (
          <>
            <text x="232" y="48" textAnchor="middle" fontSize="18" fontWeight="900" fill="#065f46">50 Odd Numbers + 50 Even Numbers</text>
            <text x="232" y="92" textAnchor="middle" fontSize="16" fontWeight="800" fill="#047857">Even count (50) of odd summands ⇒ EVEN sum!</text>
            <text x="232" y="138" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a">Total = 5050</text>
          </>
        ) : (
          <>
            <text x="232" y="48" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0369a1">(1+100) + (2+99) + … + (50+51)</text>
            <text x="232" y="92" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">= 50 pairs × 101</text>
            <text x="232" y="138" textAnchor="middle" fontSize="28" fontWeight="900" fill="#047857">= 5050 (EVEN)</text>
          </>
        )}
      </g>

      <NoteFooter text="Both Gauss pairing and odd-term counting independently prove the sum is even (5050)." y={346} />
    </LabCanvas>
  );
}

// S42: Expression Statement Explorer (Q10)
export function Sim42StatementsQ10({ preset }) {
  const data = {
    a: { st: '(a) 4m − 1 always gives odd numbers', ok: true, why: '4m is always even; subtracting 1 always leaves odd (e.g., −1, 3, 7, 11…).' },
    b: { st: '(b) All even numbers = 6j − 4', ok: false, why: '6j − 4 gives …, −4, 2, 8, 14… — skips 0, 4, 6, 10, 12!' },
    c: { st: '(c) Both 2p + 1 and 2q − 1 describe all odds', ok: true, why: 'For integers p, q both sweep every odd integer (…, −3, −1, 1, 3, 5…).' },
    d: { st: '(d) 2f + 3 gives both even and odd numbers', ok: false, why: '2f is always even, so 2f + 3 is ALWAYS odd — never even!' },
  }[preset] || { st: '(a) 4m − 1 always gives odd numbers', ok: true, why: '4m is always even; subtracting 1 always leaves odd.' };

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={data.ok ? '#ecfdf5' : '#fef2f2'} stroke={data.ok ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={460} text={data.ok ? 'TRUE Statement ✓' : 'FALSE Statement ✗'} color={data.ok ? '#047857' : '#b91c1c'} />

      <g transform="translate(88, 108)">
        <rect x="0" y="0" width="464" height="162" rx="16" fill="#ffffff" stroke={data.ok ? '#059669' : '#e11d48'} strokeWidth="2.5" />
        <text x="232" y="52" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f172a">{data.st}</text>
        <text x="232" y="108" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={data.ok ? '#065f46' : '#991b1b'}>{data.why}</text>
      </g>

      <NoteFooter text="Distinguish “always produces odd/even” from “generates ALL odd/even integers”." y={346} />
    </LabCanvas>
  );
}
