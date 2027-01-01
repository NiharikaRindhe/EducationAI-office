// Class 7 Maths Part 2 Chapter 2 — Sign Patterns, Identity, Applied Contexts & Division (S11–S20)
import { useState } from 'react';
import { LabCanvas, MathBackdrop, NumberLine, StatusPill, NoteFooter } from './IntPrimitives';
import { fmtSigned, formatINR, MAGIC_GRID_TEXTBOOK } from '../intMath';

/* S11 — Stepping Multiplication Pattern Ladder */
export function Sim11PatternLadder({ preset = 'bm3' }) {
  const b = preset === 'b3' ? 3 : preset === 'bm5' ? -5 : -3;
  const rows = [3, 2, 1, 0, -1, -2, -3];
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(178, 72)">
        {rows.map((m, i) => {
          const prod = m * b;
          const isNegPos = m < 0 && b < 0;
          return (
            <g key={m} transform={`translate(0, ${i * 34})`}>
              <rect x="0" y="0" width="284" height="27" rx="7" fill={isNegPos ? '#ecfdf5' : m === 0 ? '#fef3c7' : '#ffffff'} stroke={isNegPos ? '#10b981' : '#cbd5e1'} />
              <text x="142" y="18" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
                ({fmtSigned(m)}) × ({fmtSigned(b)}) = {fmtSigned(prod)}
              </text>
              {i < rows.length - 1 && (
                <text x="308" y="29" fill="#0284c7" fontSize="10" fontWeight="800">
                  {b < 0 ? `+${Math.abs(b)}` : `−${b}`}
                </text>
              )}
            </g>
          );
        })}
      </g>
      <StatusPill x={320} y={42} text={`Constant Step ${b < 0 ? `+${Math.abs(b)}` : `−${b}`} Forces (−) × (−) = (+)!`} tone="emerald" width={334} />
      <NoteFooter text="Continuing the exact same step past zero leaves only one consistent answer." y={346} />
    </LabCanvas>
  );
}

/* S12 — Four-Quadrant Signed Multiplication Table */
export function Sim12SignMatrix({ preset = 'full' }) {
  const vals = [-3, -2, -1, 0, 1, 2, 3];
  const cell = 31;
  const ox = 320 - (vals.length * cell) / 2;
  const oy = 84;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      {/* Headers */}
      {vals.map((v, i) => (
        <g key={`h${v}`}>
          <text x={ox + i * cell + cell / 2} y={oy - 8} textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="900">{fmtSigned(v)}</text>
          <text x={ox - 12} y={oy + i * cell + cell / 2 + 4} textAnchor="end" fill="#0f172a" fontSize="10" fontWeight="900">{fmtSigned(v)}</text>
        </g>
      ))}
      {vals.map((r, ri) =>
        vals.map((c, ci) => {
          const p = r * c;
          const bg = p > 0 ? '#bbf7d0' : p < 0 ? '#fecdd3' : '#e2e8f0';
          const txt = preset === 'signs' ? (p > 0 ? '+' : p < 0 ? '−' : '0') : fmtSigned(p);
          return (
            <g key={`${ri}-${ci}`}>
              <rect x={ox + ci * cell} y={oy + ri * cell} width={cell} height={cell} fill={bg} stroke="#ffffff" strokeWidth="1.5" />
              <text x={ox + ci * cell + cell / 2} y={oy + ri * cell + cell / 2 + 4} textAnchor="middle" fill={p > 0 ? '#065f46' : p < 0 ? '#9f1239' : '#475569'} fontSize="10.5" fontWeight="800">
                {txt}
              </text>
            </g>
          );
        }),
      )}
      <StatusPill x={320} y={42} text="Quadrants I & III: Positive (+)  |  II & IV: Negative (−)" tone="teal" width={366} />
      <NoteFooter text="Zero row and column stay neutral (0), splitting the matrix into 4 symmetric sign quadrants." y={346} />
    </LabCanvas>
  );
}

/* S13 — Identity & Negation Mirror */
export function Sim13MirrorNegation({ preset = 'neg', values = {} }) {
  const a = values.a ?? 18;
  const mult = preset === 'id' ? 1 : -1;
  const res = a * mult;
  const toX = (v) => 60 + ((v + 30) / 60) * 520;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <NumberLine min={-30} max={30} y={222} step={5} labelStep={10} />
      <circle cx={toX(a)} cy={222} r="9" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />
      <circle cx={toX(res)} cy={222} r="9" fill={mult === 1 ? '#0f766e' : '#e11d48'} stroke="#ffffff" strokeWidth="2" />
      {mult === -1 && a !== 0 && (
        <path d={`M ${toX(a)} 214 Q 320 98 ${toX(res)} 214`} fill="none" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
      )}
      <StatusPill x={320} y={42} text={`(${fmtSigned(mult)}) × (${fmtSigned(a)}) = ${fmtSigned(res)}`} tone={mult === 1 ? 'emerald' : 'rose'} width={268} />
      <NoteFooter text="×1 leaves every number unchanged; ×(−1) reflects it across 0 to its additive inverse." y={346} />
    </LabCanvas>
  );
}

/* S14 — Commutativity & Brahmagupta Sign Rules */
export function Sim14Brahmagupta({ preset = 'np' }) {
  const pairs = {
    pp: [3, 4, 'Fortune × Fortune = Fortune'],
    pn: [3, -4, 'Fortune × Debt = Debt'],
    np: [-30, 12, 'Debt × Fortune = Debt'],
    nn: [-15, -8, 'Debt × Debt = Fortune'],
  };
  const [a, b, rule] = pairs[preset] || pairs.np;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(86, 102)">
        <rect x="0" y="0" width="212" height="122" rx="14" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
        <text x="106" y="44" textAnchor="middle" fill="#0f766e" fontSize="18" fontWeight="900">({fmtSigned(a)}) × ({fmtSigned(b)})</text>
        <text x="106" y="92" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">= {fmtSigned(a * b)}</text>

        <text x="234" y="68" textAnchor="middle" fill="#64748b" fontSize="24" fontWeight="900">=</text>

        <rect x="256" y="0" width="212" height="122" rx="14" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
        <text x="362" y="44" textAnchor="middle" fill="#0284c7" fontSize="18" fontWeight="900">({fmtSigned(b)}) × ({fmtSigned(a)})</text>
        <text x="362" y="92" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">= {fmtSigned(b * a)}</text>
      </g>
      <text x="320" y="274" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800">
        Brahmagupta (628 CE): “{rule}”
      </text>
      <StatusPill x={320} y={42} text="Commutative: a × b = b × a for ALL Integers" tone="amber" width={334} />
      <NoteFooter text="Swapping factors preserves both magnitude and sign in every quadrant." y={346} />
    </LabCanvas>
  );
}

/* S15 — Exam Marking Scheme Simulator */
export function Sim15ExamScore({ preset = 'mala', values = {} }) {
  const m = preset === 'mala' ? 5 : 4;
  const p = -2;
  const c = values.correct ?? (preset === 'anita' ? 15 : preset === 'anil' ? 5 : 30);
  const w = values.wrong ?? (preset === 'anita' ? 10 : preset === 'anil' ? 15 : 20);
  const pos = c * m;
  const neg = w * p;
  const total = pos + neg;

  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <text x="320" y="98" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">
        (+{m} correct, −2 wrong):   {c}×(+{m}) + {w}×(−2) = {fmtSigned(total)}
      </text>
      {/* Stacked bar */}
      <g transform="translate(86, 134)">
        <rect x="0" y="0" width="468" height="36" rx="8" fill="#e2e8f0" />
        <rect x="0" y="0" width={Math.min(468, (pos / 180) * 468)} height="36" rx="8" fill="#10b981" />
        <text x="12" y="23" fill="#064e3b" fontSize="12" fontWeight="900">Earned: +{pos}</text>
      </g>
      <g transform="translate(86, 184)">
        <rect x="0" y="0" width="468" height="36" rx="8" fill="#e2e8f0" />
        <rect x="0" y="0" width={Math.min(468, (Math.abs(neg) / 180) * 468)} height="36" rx="8" fill="#ef4444" />
        <text x="12" y="23" fill="#7f1d1d" fontSize="12" fontWeight="900">Penalty: {fmtSigned(neg)}</text>
      </g>
      <text x="320" y="274" textAnchor="middle" fill={total >= 0 ? '#065f46' : '#9f1239'} fontSize="22" fontWeight="900">
        Final Score: {fmtSigned(total)} marks
      </text>
      <StatusPill x={320} y={42} text={`Score = ${pos} + (${fmtSigned(neg)}) = ${fmtSigned(total)}`} tone={total >= 0 ? 'emerald' : 'rose'} width={296} />
      <NoteFooter text="Q6: Anita (15 right, 10 wrong → 40) • Anil (5 right, 15 wrong → −10)!" y={346} />
    </LabCanvas>
  );
}

/* S16 — Mining Shaft Elevator Motion Lab */
export function Sim16MineElevator({ preset = 'ex2b', values = {} }) {
  const start = preset === 'ex2b' ? 15 : 0;
  const vel = preset === 'up' ? 3 : -3;
  const mins = values.mins ?? (preset === 'ex2a' ? 60 : 45);
  const pos = start + vel * mins;
  // Map +50..-200 to y=88..286
  const toY = (m) => 88 + ((50 - Math.max(-200, Math.min(50, m))) / 250) * 198;

  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      {/* Shaft */}
      <rect x="260" y="74" width="120" height="226" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
      {/* Ground line 0 m */}
      <line x1="88" y1={toY(0)} x2="552" y2={toY(0)} stroke="#10b981" strokeWidth="3.5" />
      <text x="104" y={toY(0) - 8} fill="#065f46" fontSize="11" fontWeight="800">Ground (0 m)</text>
      {/* Cage */}
      <rect x="284" y={toY(pos) - 16} width="72" height="32" rx="6" fill="#f59e0b" stroke="#fef08a" strokeWidth="2" />
      <text x="320" y={toY(pos) + 5} textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="900">{fmtSigned(pos)} m</text>
      <text x="480" y="196" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800">
        {start} + {mins}×({fmtSigned(vel)}) = {fmtSigned(pos)} m
      </text>
      <StatusPill x={320} y={42} text={`Depth After ${mins} min: ${fmtSigned(pos)} m`} tone={pos >= 0 ? 'emerald' : 'sky'} width={296} />
      <NoteFooter text="Ex 2b: Both 15 − 135 and 15 + 45×(−3) land at −120 m (120 m below ground)!" y={346} />
    </LabCanvas>
  );
}

/* S17 — Magic Grid of Integers (Row-Column Strikeout) */
export function Sim17MagicGrid({ preset = 'play' }) {
  const [picks, setPicks] = useState([]);
  const struckR = new Set(picks.map((p) => p.r));
  const struckC = new Set(picks.map((p) => p.c));
  const product = picks.reduce((acc, p) => acc * MAGIC_GRID_TEXTBOOK[p.r][p.c], 1);
  const rowF = [2, -7, 3, 5];
  const colF = [4, -2, 6, -3];

  function toggleCell(r, c) {
    if (struckR.has(r) || struckC.has(c)) return;
    setPicks((old) => [...old, { r, c }]);
  }

  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(184, 88)">
        {preset === 'factors' && colF.map((f, c) => (
          <text key={`cf${c}`} x={c * 68 + 34} y={-10} textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="900">×{fmtSigned(f)}</text>
        ))}
        {MAGIC_GRID_TEXTBOOK.map((row, r) => (
          <g key={r}>
            {preset === 'factors' && (
              <text x={-14} y={r * 44 + 27} textAnchor="end" fill="#0f766e" fontSize="11" fontWeight="900">×{fmtSigned(rowF[r])}</text>
            )}
            {row.map((val, c) => {
              const picked = picks.some((p) => p.r === r && p.c === c);
              const blocked = !picked && (struckR.has(r) || struckC.has(c));
              return (
                <g key={c} onClick={() => toggleCell(r, c)} style={{ cursor: blocked || picked ? 'default' : 'pointer' }}>
                  <rect x={c * 68} y={r * 44} width="64" height="40" rx="6" fill={picked ? '#0f766e' : blocked ? '#e2e8f0' : '#ffffff'} stroke={picked ? '#064e3b' : '#cbd5e1'} strokeWidth="1.5" />
                  <text x={c * 68 + 32} y={r * 44 + 25} textAnchor="middle" fill={picked ? '#ffffff' : blocked ? '#94a3b8' : '#0f172a'} fontSize="13" fontWeight="800">
                    {fmtSigned(val)}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
      </g>
      <text x="320" y="294" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">
        {picks.length === 0 ? 'Click cells to pick 4 (one per row & column)!' : `Picked ${picks.length}/4 → Running Product = ${fmtSigned(product)}`}
      </text>
      <StatusPill x={320} y={42} text={picks.length === 4 ? `COMPLETE! Every Valid Pick = ${fmtSigned(product)}!` : 'Magic Grid: Every Valid Transversal Multiplies to −30,240'} tone="emerald" width={388} />
      <NoteFooter text="Because entry (i,j) = rowᵢ × colⱼ, every pick multiplies all 8 border factors once!" y={346} />
    </LabCanvas>
  );
}

/* S18 — Integer Division Missing-Factor Machine */
export function Sim18DivisionMachine({ preset = 'np' }) {
  const cases = {
    np: { a: -100, b: 25, q: '−4', rule: '(−) ÷ (+) = (−)' },
    pn: { a: 84, b: -4, q: '−21', rule: '(+) ÷ (−) = (−)' },
    nn: { a: -56, b: -2, q: '+28', rule: '(−) ÷ (−) = (+)' },
    div0: { a: 12, b: 0, q: 'UNDEFINED', rule: 'No number × 0 equals 12!' },
  };
  const c = cases[preset] || cases.np;
  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <rect x="86" y="102" width="468" height="164" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">
        ({fmtSigned(c.a)}) ÷ ({fmtSigned(c.b)}) = {c.q}
      </text>
      <text x="320" y="198" textAnchor="middle" fill="#0284c7" fontSize="18" fontWeight="800">
        Same as: ({fmtSigned(c.b)}) × [{c.b === 0 ? ' ? ' : c.q}] = {fmtSigned(c.a)}
      </text>
      <text x="320" y="240" textAnchor="middle" fill={c.b === 0 ? '#be123c' : '#065f46'} fontSize="12.5" fontWeight="800">
        {c.rule}
      </text>
      <StatusPill x={320} y={42} text="Rewrite Division as a Missing-Factor Multiplication!" tone="teal" width={344} />
      <NoteFooter text="Like signs → positive quotient; opposite signs → negative quotient; divisor 0 is undefined." y={346} />
    </LabCanvas>
  );
}

/* S19 — Freezing Room Temperature Timeline */
export function Sim19FreezingRoom({ preset = 'q2', values = {} }) {
  const t0 = preset === 'q8' ? 8 : 32;
  const hrs = values.hrs ?? (preset === 'q8' ? 4 : 10);
  const temp = t0 - 5 * hrs;
  const toY = (c) => 92 + ((40 - Math.max(-25, Math.min(40, c))) / 65) * 184;

  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      {/* Thermometer */}
      <rect x="190" y="84" width="28" height="202" rx="14" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
      <rect x="194" y={toY(temp)} width="20" height={282 - toY(temp)} rx="10" fill={temp < 0 ? '#38bdf8' : '#ef4444'} />
      <line x1="176" y1={toY(0)} x2="232" y2={toY(0)} stroke="#0f766e" strokeWidth="2" strokeDasharray="4 3" />
      <text x="168" y={toY(0) + 4} textAnchor="end" fill="#0f766e" fontSize="10.5" fontWeight="800">0°C</text>

      <text x="412" y="168" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">
        {temp}°C
      </text>
      <text x="412" y="198" textAnchor="middle" fill="#475569" fontSize="12.5" fontWeight="700">
        {t0}°C + {hrs} × (−5°C) = {temp}°C
      </text>
      <StatusPill x={320} y={42} text={`After ${hrs} h at −5°C/h → ${temp}°C`} tone={temp < 0 ? 'sky' : 'amber'} width={296} />
      <NoteFooter text="Q2 (32°C, 10 h) → −18°C  •  Q8 (8°C, 4 h) → −12°C!" y={346} />
    </LabCanvas>
  );
}

/* S20 — Cement Profit-Loss & Break-Even */
export function Sim20CementLedger({ preset = 'q3a', values = {} }) {
  const white = values.white ?? (preset === 'q3b' ? 4000 : 3000);
  const grey = values.grey ?? (preset === 'q3b' ? 6400 : 5000);
  const profit = white * 8;
  const loss = grey * -5;
  const net = profit + loss;

  return (
    <LabCanvas showBench={false}>
      <MathBackdrop />
      <g transform="translate(86, 108)">
        <rect x="0" y="0" width="212" height="106" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
        <text x="106" y="34" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="800">WHITE BAGS (+₹8)</text>
        <text x="106" y="62" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="900">{white.toLocaleString('en-IN')} bags</text>
        <text x="106" y="88" textAnchor="middle" fill="#059669" fontSize="15" fontWeight="900">+{formatINR(profit)}</text>

        <rect x="256" y="0" width="212" height="106" rx="14" fill="#fff1f2" stroke="#ef4444" strokeWidth="2" />
        <text x="362" y="34" textAnchor="middle" fill="#9f1239" fontSize="11.5" fontWeight="800">GREY BAGS (−₹5)</text>
        <text x="362" y="62" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="900">{grey.toLocaleString('en-IN')} bags</text>
        <text x="362" y="88" textAnchor="middle" fill="#e11d48" fontSize="15" fontWeight="900">{formatINR(loss)}</text>
      </g>
      <text x="320" y="274" textAnchor="middle" fill={net === 0 ? '#0f766e' : net > 0 ? '#065f46' : '#9f1239'} fontSize="22" fontWeight="900">
        Net: {formatINR(net)} ({net === 0 ? 'BREAK-EVEN!' : net > 0 ? 'PROFIT' : 'LOSS'})
      </text>
      <StatusPill x={320} y={42} text={`8(${white}) + (−5)(${grey}) = ${net}`} tone={net === 0 ? 'teal' : net > 0 ? 'emerald' : 'rose'} width={316} />
      <NoteFooter text="Q3a: −₹1,000 loss • Q3b: 4,000 white bags balance 6,400 grey bags exactly at ₹0!" y={346} />
    </LabCanvas>
  );
}
