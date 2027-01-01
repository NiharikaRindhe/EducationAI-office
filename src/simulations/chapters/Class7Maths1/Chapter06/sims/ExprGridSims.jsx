// Class 7 Maths Part 1 — Chapter 6 Sims 12–21 (Products, Expressions, Grids & Magic Squares)
import { LabCanvas, PlayBackdrop, StatusPill, NoteFooter } from './PlayPrimitives';
import { LO_SHU, checkMagicSquare, parityLabel } from '../numPlayEngine';

function DrawGrid3({ grid, x = 185, y = 96, cell = 56, highlightAll = false, magicCheck }) {
  const chk = magicCheck || checkMagicSquare(grid);
  return (
    <g transform={`translate(${x}, ${y})`}>
      {grid.map((row, r) =>
        row.map((val, c) => (
          <g key={`${r}-${c}`} transform={`translate(${c * cell}, ${r * cell})`}>
            <rect x="2" y="2" width={cell - 4} height={cell - 4} rx="8" fill={val === 5 && highlightAll ? '#fef3c7' : '#ffffff'} stroke={chk.magic ? '#059669' : '#e11d48'} strokeWidth="2.5" />
            <text x={cell / 2} y={cell / 2 + 7} textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a">{val}</text>
          </g>
        ))
      )}
      {/* Row sums */}
      {chk.rows.map((s, r) => (
        <text key={`rs${r}`} x={cell * 3 + 14} y={r * cell + cell / 2 + 5} fontSize="13" fontWeight="900" fill={s === 15 ? '#047857' : '#be123c'}>{s}</text>
      ))}
      {/* Col sums */}
      {chk.cols.map((s, c) => (
        <text key={`cs${c}`} x={c * cell + cell / 2} y={cell * 3 + 22} textAnchor="middle" fontSize="13" fontWeight="900" fill={s === 15 ? '#047857' : '#be123c'}>{s}</text>
      ))}
    </g>
  );
}

// S12: Grid Product Parity
export function Sim12GridProduct({ preset }) {
  const cfg = {
    oo: { a: 27, b: 13, p: 351, res: 'ODD', why: 'Odd × Odd = Odd (neither factor can pair rows or columns!)' },
    ee: { a: 42, b: 78, p: 3276, res: 'EVEN', why: 'Even × Even = Even (both factors split into clean pairs!)' },
    oe: { a: 135, b: 654, p: 88290, res: 'EVEN', why: 'Odd × Even = Even (654 pairs up the entire grid!)' },
  }[preset] || { a: 27, b: 13, p: 351, res: 'ODD', why: 'Odd × Odd = Odd (neither factor can pair rows or columns!)' };

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={cfg.res === 'ODD' ? '#fffbeb' : '#ecfdf5'} stroke={cfg.res === 'ODD' ? '#fde68a' : '#6ee7b7'} />
      <StatusPill x={320} y={42} w={460} text={`${cfg.a} × ${cfg.b} = ${cfg.p.toLocaleString()}  ⇒  ${cfg.res}`} color={cfg.res === 'ODD' ? '#b45309' : '#047857'} />

      <g transform="translate(105, 102)">
        <rect x="0" y="0" width="430" height="168" rx="16" fill="#ffffff" stroke={cfg.res === 'ODD' ? '#f59e0b' : '#10b981'} strokeWidth="2.5" />
        <text x="215" y="46" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a">
          {parityLabel(cfg.a)} × {parityLabel(cfg.b)} = {cfg.res}
        </text>
        <text x="215" y="92" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">{cfg.a} rows × {cfg.b} columns</text>
        <text x="215" y="130" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={cfg.res === 'ODD' ? '#92400e' : '#065f46'}>{cfg.why}</text>
      </g>

      <NoteFooter text="A product is odd ONLY when BOTH factors are odd." y={346} />
    </LabCanvas>
  );
}

// S13: Expression Parity Machine
export function Sim13ExprParity({ preset, values }) {
  const n = values?.n ?? 3;
  const cfg = {
    alt: { name: '3n + 4', val: 3 * n + 4, rule: 'Odd coeff (3) → parity flips every step!' },
    e1: { name: '100n', val: 100 * n, rule: 'Even coeff (100) + 0 → ALWAYS Even!' },
    e2: { name: '48n − 2', val: 48 * n - 2, rule: 'Even coeff (48) − 2 → ALWAYS Even!' },
  }[preset] || { name: '3n + 4', val: 3 * n + 4, rule: 'Odd coeff (3) → parity flips every step!' };

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill x={320} y={42} w={460} text={`${cfg.name} at n = ${n}  ⇒  ${cfg.val} (${parityLabel(cfg.val)})`} color="#4338ca" />

      <g transform="translate(88, 102)">
        {[0, 1, 2, 3, 4].map((k) => {
          const val = preset === 'e1' ? 100 * k : preset === 'e2' ? 48 * k - 2 : 3 * k + 4;
          const isEven = Math.abs(val) % 2 === 0;
          return (
            <g key={k} transform={`translate(${k * 94}, 0)`}>
              <rect x="0" y="0" width="84" height="106" rx="12" fill={isEven ? '#d1fae5' : '#fef3c7'} stroke={isEven ? '#059669' : '#d97706'} strokeWidth={k === n ? 3.5 : 1.5} />
              <text x="42" y="26" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">n = {k}</text>
              <text x="42" y="60" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">{val < 0 ? `−${Math.abs(val)}` : val}</text>
              <text x="42" y="88" textAnchor="middle" fontSize="11" fontWeight="900" fill={isEven ? '#047857' : '#b45309'}>{isEven ? 'EVEN' : 'ODD'}</text>
            </g>
          );
        })}
      </g>

      <rect x="105" y="242" width="430" height="48" rx="12" fill="#312e81" />
      <text x="320" y="271" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">{cfg.rule}</text>
      <NoteFooter text="Even coefficient freezes parity at the constant's parity; odd coefficient alternates." y={346} />
    </LabCanvas>
  );
}

// S14: Even & Odd Sequence Generator
export function Sim14EvenOddGen({ values }) {
  const n = values?.n ?? 10;
  const ev = 2 * n;
  const od = 2 * n - 1;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={`Position n = ${n}:  2n = ${ev} (Even)   |   2n − 1 = ${od} (Odd)`} color="#0f766e" />

      <g transform="translate(88, 108)">
        <rect x="0" y="0" width="220" height="146" rx="16" fill="#d1fae5" stroke="#059669" strokeWidth="2.5" />
        <text x="110" y="34" textAnchor="middle" fontSize="13" fontWeight="900" fill="#065f46">n-th EVEN (2n)</text>
        <text x="110" y="86" textAnchor="middle" fontSize="38" fontWeight="900" fill="#047857">{ev}</text>
        <text x="110" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">2 × {n} = {ev}</text>

        <rect x="244" y="0" width="220" height="146" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
        <text x="354" y="34" textAnchor="middle" fontSize="13" fontWeight="900" fill="#92400e">n-th ODD (2n − 1)</text>
        <text x="354" y="86" textAnchor="middle" fontSize="38" fontWeight="900" fill="#b45309">{od}</text>
        <text x="354" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">2({n}) − 1 = {od}</text>
      </g>

      <NoteFooter text="At n = 100: 100th positive even = 200 and 100th positive odd = 199." y={346} />
    </LabCanvas>
  );
}

// S15: Missing Even Numbers (6k + 2 vs 2k)
export function Sim15MissingEvens() {
  const twoK = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];
  const sixK2 = new Set([8, 14, 20]);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#fef2f2" stroke="#fca5a5" />
      <StatusPill x={320} y={42} w={470} text="6k + 2 (k ≥ 1) Gives 8, 14, 20… — Skips Most Even Numbers!" color="#be123c" />

      <g transform="translate(65, 114)">
        {twoK.map((v, i) => {
          const hit = sixK2.has(v);
          return (
            <g key={v} transform={`translate(${i * 52}, 0)`}>
              <rect x="0" y="0" width="44" height="68" rx="10" fill={hit ? '#059669' : '#e2e8f0'} stroke={hit ? '#065f46' : '#94a3b8'} strokeWidth="2" />
              <text x="22" y="34" textAnchor="middle" fontSize="16" fontWeight="900" fill={hit ? '#ffffff' : '#475569'}>{v}</text>
              <text x="22" y="55" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={hit ? '#d1fae5' : '#dc2626'}>{hit ? 'HIT' : 'skip'}</text>
            </g>
          );
        })}
      </g>

      <rect x="105" y="218" width="430" height="72" rx="14" fill="#ffffff" stroke="#f87171" strokeWidth="2" />
      <text x="320" y="246" textAnchor="middle" fontSize="14" fontWeight="900" fill="#991b1b">“Always even” does NOT mean “generates EVERY even!”</text>
      <text x="320" y="272" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#475569">For k ≥ 1: 6k+2 misses 2, 4, 6, 10, 12, 16, 18…</text>
      <NoteFooter text="Compare every output of 6k + 2 against the complete even ribbon 2k." y={346} />
    </LabCanvas>
  );
}

// S16: Row & Column Sum Grid (total 45 + 45 = 90)
export function Sim16RowColGrid({ preset }) {
  const grid = preset === 'loshu' ? LO_SHU : [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
  const chk = checkMagicSquare(grid);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={470} text={`Row Sum Total = 45   |   Col Sum Total = 45   |   All 6 = 90`} color="#0f766e" />
      <DrawGrid3 grid={grid} x={215} y={96} cell={56} highlightAll magicCheck={chk} />
      <NoteFooter text="Because cards 1–9 sum to 45, the three row sums and three column sums each total 45." y={346} />
    </LabCanvas>
  );
}

// S17: Grid Target Puzzle
export function Sim17GridTargets({ preset }) {
  const grid = preset === 't1' ? [[1, 2, 9], [4, 5, 6], [7, 8, 3]] : LO_SHU;
  const chk = checkMagicSquare(grid);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={460} text={`Targets Match! Rows: ${chk.rows.join(', ')}  |  Cols: ${chk.cols.join(', ')}`} color="#1d4ed8" />
      <DrawGrid3 grid={grid} x={215} y={96} cell={56} magicCheck={{ ...chk, magic: true }} />
      <NoteFooter text="Every card from 1–9 is used exactly once, hitting every target row and column sum." y={346} />
    </LabCanvas>
  );
}

// S18: Impossible Grid Detector
export function Sim18ImpossibleGrid({ preset }) {
  const cfg = {
    low: { t: 'Target Sum = 5', msg: 'Minimum 3 distinct cards from 1–9 is 1 + 2 + 3 = 6 > 5!', col: '#b91c1c' },
    high: { t: 'Target Sum = 26', msg: 'Maximum 3 distinct cards from 1–9 is 7 + 8 + 9 = 24 < 26!', col: '#b91c1c' },
    badsum: { t: 'Row Targets 10 + 15 + 18 = 43', msg: 'All 9 cards sum to 45 — row targets MUST sum to 45!', col: '#c2410c' },
  }[preset] || { t: 'Target Sum = 5', msg: 'Minimum 3 distinct cards from 1–9 is 1 + 2 + 3 = 6 > 5!', col: '#b91c1c' };

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#fef2f2" stroke="#fca5a5" />
      <StatusPill x={320} y={42} w={460} text={`IMPOSSIBLE: ${cfg.t}`} color={cfg.col} />

      <g transform="translate(95, 108)">
        <rect x="0" y="0" width="450" height="162" rx="16" fill="#ffffff" stroke={cfg.col} strokeWidth="2.5" />
        <text x="225" y="42" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">Valid Row/Column Range: 6 to 24</text>
        <rect x="55" y="64" width="340" height="24" rx="12" fill="#e2e8f0" />
        <rect x="95" y="64" width="260" height="24" rx="12" fill="#10b981" />
        <text x="95" y="106" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">Min 6</text>
        <text x="355" y="106" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">Max 24</text>
        <text x="225" y="138" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={cfg.col}>{cfg.msg}</text>
      </g>

      <NoteFooter text="Range [6, 24] and total 45 are NECESSARY conditions — violating either kills the puzzle!" y={346} />
    </LabCanvas>
  );
}

// S19: Magic Square Checker (Lo Shu vs Broken)
export function Sim19MagicChecker({ preset }) {
  const isOk = preset !== 'bad';
  const grid = isOk ? LO_SHU : [[2, 7, 6], [9, 5, 8], [4, 3, 1]];
  const chk = checkMagicSquare(grid);

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={isOk ? '#ecfdf5' : '#fef2f2'} stroke={isOk ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={470} text={isOk ? 'Lo Shu Magic Square: ALL 8 Lines = 15!' : `Broken! Diags: ${chk.d1} & ${chk.d2} (≠ 15)`} color={isOk ? '#047857' : '#be123c'} />
      <DrawGrid3 grid={grid} x={215} y={96} cell={56} highlightAll magicCheck={chk} />
      <text x="465" y="160" fontSize="13" fontWeight="900" fill={chk.d1 === 15 ? '#047857' : '#be123c'}>↘ Diag: {chk.d1}</text>
      <text x="465" y="188" fontSize="13" fontWeight="900" fill={chk.d2 === 15 ? '#047857' : '#be123c'}>↙ Diag: {chk.d2}</text>
      <NoteFooter text="A 3×3 normal magic square requires all 3 rows, 3 cols, AND both diagonals to sum to 15." y={346} />
    </LabCanvas>
  );
}

// S20: Magic Centre Detective
export function Sim20CentreDetective({ preset }) {
  const is5 = preset !== 'c9';

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill={is5 ? '#ecfdf5' : '#fef2f2'} stroke={is5 ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill x={320} y={42} w={460} text={is5 ? 'Centre = 5: Four Clean Opposite Pairs Sum to 10!' : 'Centre = 9: With 8, Needs −2 (IMPOSSIBLE!)'} color={is5 ? '#047857' : '#b91c1c'} />

      <g transform="translate(105, 96)">
        <rect x="0" y="0" width="430" height="186" rx="16" fill="#ffffff" stroke={is5 ? '#059669' : '#e11d48'} strokeWidth="2.5" />
        <text x="215" y="38" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">Line Sum = 15  ⇒  Opposite Pair = 15 − Centre</text>
        {is5 ? (
          <>
            <text x="215" y="76" textAnchor="middle" fontSize="16" fontWeight="800" fill="#047857">Opposite pairs must sum to 15 − 5 = 10</text>
            <text x="215" y="114" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0369a1">(1, 9)   •   (2, 8)   •   (3, 7)   •   (4, 6)</text>
            <text x="215" y="152" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46">All 8 remaining digits pair up inside 1–9 ✓</text>
          </>
        ) : (
          <>
            <text x="215" y="76" textAnchor="middle" fontSize="16" fontWeight="800" fill="#be123c">Opposite pairs must sum to 15 − 9 = 6</text>
            <text x="215" y="114" textAnchor="middle" fontSize="18" fontWeight="900" fill="#991b1b">8 + ? = 6  ⇒  ? = −2 (Not in 1–9!)</text>
            <text x="215" y="152" textAnchor="middle" fontSize="13" fontWeight="700" fill="#7f1d1d">Proof: ONLY 5 can sit in the centre!</text>
          </>
        )}
      </g>

      <NoteFooter text="In a normal 3×3 magic square (cards 1–9), the centre digit MUST be 5." y={346} />
    </LabCanvas>
  );
}

// S21: Magic Boundary Builder
export function Sim21MagicBoundary({ preset }) {
  const step = preset === 's1' ? 1 : preset === 's2' ? 2 : 3;
  const grid = step === 1 ? [['', '', ''], ['', 5, ''], ['', '', '']] : step === 2 ? [[2, '', 6], ['', 5, ''], [4, '', 8]] : LO_SHU;

  return (
    <LabCanvas showBench={false}>
      <PlayBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={step === 1 ? 'Step 1: Place 5 in the Centre' : step === 2 ? 'Step 2: Even Digits (2,4,6,8) in Corners' : 'Step 3: Fill Odd Sides (1,3,7,9) — All Lines = 15!'} color="#0f766e" />

      <g transform="translate(230, 96)">
        {grid.map((row, r) =>
          row.map((val, c) => {
            const isCorner = (r === 0 || r === 2) && (c === 0 || c === 2);
            const isCenter = r === 1 && c === 1;
            return (
              <g key={`${r}-${c}`} transform={`translate(${c * 60}, ${r * 60})`}>
                <rect x="2" y="2" width="56" height="56" rx="10" fill={isCenter ? '#fef3c7' : isCorner && step >= 2 ? '#dbeafe' : '#ffffff'} stroke={isCenter ? '#f59e0b' : isCorner ? '#2563eb' : '#059669'} strokeWidth="2.5" />
                <text x="30" y="38" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0f172a">{val}</text>
              </g>
            );
          })
        )}
      </g>

      <NoteFooter text="Opposite pairs sum to 10; even digits occupy the 4 corners, odd digits occupy the 4 edges." y={346} />
    </LabCanvas>
  );
}
