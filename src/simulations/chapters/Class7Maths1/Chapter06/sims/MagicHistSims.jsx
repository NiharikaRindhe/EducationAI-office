// Class 7 Maths Part 1 — Chapter 6 Sims 22–31 (Symmetries, Historical Squares, Rhythms & Virahāṅka)
import { LabCanvas, PlayBackdrop, StatusPill, NoteFooter } from './PlayPrimitives';
import { LO_SHU, KUBERA, CHAUTISA, rotateCW, reflectH, generalisedMagic, checkMagicSquare, enumerateRhythms, virahanka } from '../numPlayEngine';

function MiniGrid({ grid, x = 228, y = 96, cell = 56, accent = '#059669', hi = () => false }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {grid.map((row, r) =>
        row.map((val, c) => (
          <g key={`${r}-${c}`} transform={`translate(${c * cell}, ${r * cell})`}>
            <rect x="2" y="2" width={cell - 4} height={cell - 4} rx="8" fill={hi(r, c) ? '#fef3c7' : '#ffffff'} stroke={hi(r, c) ? '#d97706' : accent} strokeWidth="2.5" />
            <text x={cell / 2} y={cell / 2 + 7} textAnchor="middle" fontSize={cell < 48 ? 16 : 21} fontWeight="900" fill="#0f172a">{val}</text>
          </g>
        ))
      )}
    </g>
  );
}

// S22: Rotate & Reflect Magic Square (8 symmetries)
export function Sim22Symmetries({ preset }) {
  let g = LO_SHU;
  let lbl = '0° Rotation (Base Lo Shu)';
  if (preset === 'r90') { g = rotateCW(LO_SHU); lbl = '90° Clockwise Rotation'; }
  if (preset === 'r180') { g = rotateCW(rotateCW(LO_SHU)); lbl = '180° Rotation'; }
  if (preset === 'r270') { g = rotateCW(rotateCW(rotateCW(LO_SHU))); lbl = '270° Clockwise Rotation'; }
  if (preset === 'mir') { g = reflectH(LO_SHU); lbl = 'Horizontal Mirror Reflection'; }

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={450} text={`${lbl}  —  All 8 Sums Still 15!`} color="#1d4ed8" />
      <MiniGrid grid={g} x={236} y={102} cell={56} accent="#2563eb" />
      <NoteFooter text="4 rotations + 4 reflected rotations = 8 distinct normal 3×3 magic squares." y={346} />
    </LabCanvas>
  );
}

// S23: Magic Square Transformation (+1 → 18, ×2 → 30)
export function Sim23Transform({ preset }) {
  const g = preset === 'add1' ? LO_SHU.map((r) => r.map((v) => v + 1)) : preset === 'mul2' ? LO_SHU.map((r) => r.map((v) => v * 2)) : LO_SHU;
  const chk = checkMagicSquare(g);
  const lbl = preset === 'add1' ? 'Add +1 to every cell (2–10): 15 + 3(1) = 18' : preset === 'mul2' ? 'Double every cell (×2): 15 × 2 = 30' : 'Base Lo Shu (1–9): Magic Sum = 15';

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={470} text={lbl} color="#0f766e" />
      <MiniGrid grid={g} x={236} y={102} cell={56} accent="#0f766e" />
      <text x="320" y="294" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f766e">Verified all 8 line sums = {chk.target}</text>
      <NoteFooter text="Adding c shifts sum by 3c; multiplying by k scales sum by k." y={346} />
    </LabCanvas>
  );
}

// S24: Generalised Magic Square (3m)
export function Sim24Generalised({ values }) {
  const m = values?.m ?? 25;
  const g = generalisedMagic(m);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill x={320} y={42} w={460} text={`Centre m = ${m}  ⇒  Magic Sum = 3m = ${3 * m}`} color="#4338ca" />
      <MiniGrid grid={g} x={236} y={102} cell={56} accent="#4338ca" hi={(r, c) => r === 1 && c === 1} />
      <NoteFooter text="Adding Lo Shu offsets (−4 to +4) to any centre m gives magic sum 3m." y={346} />
    </LabCanvas>
  );
}

// S25: Zero & Nonconsecutive Magic Squares
export function Sim25ZeroNoncon({ preset }) {
  const isNoncon = preset === 'noncon';
  const g = isNoncon ? generalisedMagic(0, 3) : generalisedMagic(0, 1);
  const lbl = isNoncon ? 'Non-consecutive (Scale ×3, Centre 0): Sum = 0!' : 'Zero Magic Square (Offsets −4 to +4): Sum = 0!';

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill x={320} y={42} w={460} text={lbl} color="#6d28d9" />
      <MiniGrid grid={g.map((r) => r.map((v) => (v < 0 ? `−${Math.abs(v)}` : String(v))))} x={236} y={102} cell={56} accent="#7c3aed" hi={(r, c) => r === 1 && c === 1} />
      <NoteFooter text="Any nonzero scaling preserves distinctness and the magic property." y={346} />
    </LabCanvas>
  );
}

// S26: Chautisa Yantra Explorer (4×4, sum 34)
export function Sim26Chautisa({ preset }) {
  const hi = (r, c) => {
    if (preset === 'cols') return c === 0;
    if (preset === 'diag') return r === c || r + c === 3;
    if (preset === 'corn') return (r === 0 || r === 3) && (c === 0 || c === 3);
    return r === 0;
  };
  const label = { rows: 'Row 1: 7+12+1+14 = 34', cols: 'Col 1: 7+2+16+9 = 34', diag: 'Diagonals: 7+13+10+4 = 34', corn: '4 Corners: 7+14+9+4 = 34' }[preset] || 'Row 1: 7+12+1+14 = 34';

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={460} text={`Chautisa Yantra (Khajuraho, c. 10th c.): ${label}`} color="#b45309" />
      <MiniGrid grid={CHAUTISA} x={232} y={92} cell={46} accent="#b45309" hi={hi} />
      <text x="320" y="302" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#78350f">“Chautis” means 34 — every row, column, diagonal & corner quad sums to 34!</text>
      <NoteFooter text="Exact inscription grid from NCERT Ganita Prakash p. 137." y={346} />
    </LabCanvas>
  );
}

// S27: Magic Squares in Culture (Lo Shu vs Kubera)
export function Sim27CultureSquares({ preset }) {
  const isKub = preset === 'kubera';
  const g = isKub ? KUBERA : LO_SHU;
  const sum = isKub ? 72 : 15;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={isKub ? 'Indian Kubera Square (20–28): Sum = 72' : 'Chinese Lo Shu Square (1–9): Sum = 15'} color="#0f766e" />
      <MiniGrid grid={g} x={236} y={102} cell={56} accent={isKub ? '#b45309' : '#0f766e'} />
      <text x="320" y="294" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#334155">
        {isKub ? 'Notice: Kubera = Lo Shu + 19 in every cell (15 + 3×19 = 72)!' : 'Recorded over 2,000 years ago on the legendary Lo River turtle shell.'}
      </text>
      <NoteFooter text={`All 3 rows, 3 columns, and 2 diagonals equal ${sum}.`} y={346} />
    </LabCanvas>
  );
}

// S28: Short & Long Rhythm Builder (8 beats)
export function Sim28RhythmBuilder({ preset }) {
  const beats = preset === 'r2' ? [2, 2, 2, 2] : preset === 'r3' ? [1, 1, 2, 1, 2, 1] : [1, 2, 2, 1, 2];
  let cx = 100;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#fff7ed" stroke="#fed7aa" />
      <StatusPill x={320} y={42} w={450} text={`8-Beat Rhythm:  ${beats.join(' + ')} = 8`} color="#c2410c" />

      <g transform="translate(0, 134)">
        {beats.map((b, i) => {
          const w = b * 52;
          const x = cx;
          cx += w + 6;
          return (
            <g key={i} transform={`translate(${x}, 0)`}>
              <rect x="0" y="0" width={w} height="76" rx="12" fill={b === 2 ? '#ea580c' : '#0ea5e9'} />
              <text x={w / 2} y="38" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">{b}</text>
              <text x={w / 2} y="60" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">{b === 2 ? 'LONG' : 'SHORT'}</text>
            </g>
          );
        })}
      </g>

      <NoteFooter text="Order matters in poetry and music: 1 + 2 and 2 + 1 are two distinct 3-beat rhythms." y={346} />
    </LabCanvas>
  );
}

// S29: Rhythm Enumeration (n = 1..8)
export function Sim29RhythmEnum({ values }) {
  const n = values?.n ?? 5;
  const list = enumerateRhythms(n);
  const shown = list.slice(0, 12);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={460} text={`n = ${n} beats  ⇒  ${list.length} distinct ordered rhythms!`} color="#0369a1" />

      <g transform="translate(75, 92)">
        {shown.map((r, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          return (
            <g key={i} transform={`translate(${col * 168}, ${row * 44})`}>
              <rect x="0" y="0" width="154" height="34" rx="8" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="77" y="22" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">{r.join(' + ')}</text>
            </g>
          );
        })}
      </g>
      {list.length > 12 && (
        <text x="320" y="286" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369a1">
          Showing first 12 of {list.length} total rhythms (Counts: 1, 2, 3, 5, 8, 13, 21, 34)
        </text>
      )}

      <NoteFooter text="Prefix 1 to (n−1)-beat rhythms and 2 to (n−2)-beat rhythms ⇒ count(n) = count(n−1) + count(n−2)." y={346} />
    </LabCanvas>
  );
}

// S30: Virahāṅka Sequence Machine
export function Sim30Virahanka({ preset }) {
  const idx = preset === 't6' ? 6 : preset === 't8' ? 8 : 10;
  const seq = virahanka(idx);
  const a = seq[seq.length - 3];
  const b = seq[seq.length - 2];
  const c = seq[seq.length - 1];

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill x={320} y={42} w={460} text={`Term ${idx}:  ${a} + ${b} = ${c}`} color="#6d28d9" />

      <g transform={`translate(${320 - (seq.length * 54) / 2}, 116)`}>
        {seq.map((v, i) => {
          const isOp = i === seq.length - 3 || i === seq.length - 2;
          const isOut = i === seq.length - 1;
          return (
            <g key={i} transform={`translate(${i * 54}, 0)`}>
              <rect x="0" y="0" width="46" height="58" rx="10" fill={isOut ? '#6d28d9' : isOp ? '#fef3c7' : '#ffffff'} stroke={isOut ? '#4c1d95' : isOp ? '#f59e0b' : '#cbd5e1'} strokeWidth="2" />
              <text x="23" y="34" textAnchor="middle" fontSize="16" fontWeight="900" fill={isOut ? '#ffffff' : '#0f172a'}>{v}</text>
              <text x="23" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">#{i + 1}</text>
            </g>
          );
        })}
      </g>

      <rect x="115" y="228" width="410" height="58" rx="14" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
      <text x="320" y="262" textAnchor="middle" fontSize="22" fontWeight="900" fill="#4c1d95">{a} + {b} = {c}</text>
      <NoteFooter text="Virahāṅka (c. 700 CE) described this sequence ~500 years before Fibonacci (1202 CE)." y={346} />
    </LabCanvas>
  );
}

// S31: Sequence Parity Ribbon
export function Sim31SeqParity({ preset }) {
  const is20 = preset === 't20';
  const seq = virahanka(10);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={is20 ? '20th Term:  20 mod 3 = 2  ⇒  EVEN!' : 'Parity Cycle Repeats:  Odd, Even, Odd, Odd, Even, Odd…'} color="#0f766e" />

      <g transform="translate(65, 114)">
        {seq.map((v, i) => {
          const isEven = v % 2 === 0;
          return (
            <g key={i} transform={`translate(${i * 52}, 0)`}>
              <rect x="0" y="0" width="44" height="72" rx="10" fill={isEven ? '#10b981' : '#f59e0b'} />
              <text x="22" y="24" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">#{i + 1}</text>
              <text x="22" y="45" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">{v}</text>
              <text x="22" y="64" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fefce8">{isEven ? 'E' : 'O'}</text>
            </g>
          );
        })}
      </g>

      <rect x="105" y="222" width="430" height="58" rx="14" fill="#0f172a" />
      <text x="320" y="248" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">Positions 2, 5, 8, 11, 14, 17, 20 are ALL Even!</text>
      <text x="320" y="269" textAnchor="middle" fontSize="12" fontWeight="700" fill="#99f6e4">(Textbook indexing starts at 1, 2, 3, 5, 8…)</text>
      <NoteFooter text="Because O+E=O, E+O=O, O+O=E, the parity cycle ALWAYS repeats every 3 terms." y={346} />
    </LabCanvas>
  );
}
