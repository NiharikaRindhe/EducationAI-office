// Class 7 Maths Part 2 Chapter 5 — Data Detective, Axis Literacy, Sudoku & Lock Puzzle (S25–S29)
import { LabCanvas, StatBackdrop, StatusPill, NoteFooter, DotPlotSVG } from './DotPrimitives';
import { SCHOOL_AB, INDIA_HEIGHTS, SUDOKU_TIMES, ESTIMATE_ITEMS, LOCK_CLUES } from '../datasets';
import { statsSummary, fmtNum } from '../statsEngine';

/* S25 — School A vs School B Height Means */
export function Sim25SchoolAB({ preset = 'all' }) {
  const toX = (v) => 126 + ((v - 130) / 32) * 440;
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(0, 82)">
        {[130, 140, 150, 160].map((v) => (
          <g key={v}>
            <line x1={toX(v)} y1="0" x2={toX(v)} y2="196" stroke="#e2e8f0" strokeWidth="1" />
            <text x={toX(v)} y="212" textAnchor="middle" fill="#64748b" fontSize="9.5" fontWeight="700">{v} cm</text>
          </g>
        ))}
        {SCHOOL_AB.map((row, i) => {
          const y = i * 32 + 16;
          return (
            <g key={row.label}>
              <text x="114" y={y + 4} textAnchor="end" fill="#0f172a" fontSize="11" fontWeight="800">{row.label}</text>
              <line x1={toX(row.A)} y1={y} x2={toX(row.B)} y2={y} stroke="#94a3b8" strokeWidth="2.5" />
              <circle cx={toX(row.A)} cy={y} r="6.5" fill="#0284c7" />
              <circle cx={toX(row.B)} cy={y} r="6.5" fill="#f59e0b" />
              <text x={toX(row.A) - 10} y={y + 3.5} textAnchor="end" fill="#0369a1" fontSize="9.5" fontWeight="900">{row.A}</text>
              <text x={toX(row.B) + 10} y={y + 3.5} fill="#b45309" fontSize="9.5" fontWeight="900">{row.B}</text>
              {preset === 'gap' && (
                <text x={(toX(row.A) + toX(row.B)) / 2} y={y - 7} textAnchor="middle" fill="#059669" fontSize="8.8" fontWeight="900">+{(row.B - row.A).toFixed(1)}</text>
              )}
            </g>
          );
        })}
      </g>
      <text x="320" y="316" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">● School A (blue)   ● School B (amber) — exact p. 126 means (cm)</text>
      <StatusPill x={320} y={42} text="pp. 125–126 — School B Averages Taller Across All 6 Cohorts" tone="sky" width={368} />
      <NoteFooter text="Two schools alone cannot be generalised to every school nationwide." y={346} />
    </LabCanvas>
  );
}

/* S26 — India Height Trends Explorer (1989–2019) */
export function Sim26IndiaHeights({ preset = 'abs' }) {
  if (preset === 'delta') {
    const diffs = INDIA_HEIGHTS.slice(1).map((r, i) => ({
      age: `${INDIA_HEIGHTS[i][0]}→${r[0]}`,
      b: Number((r[7] - INDIA_HEIGHTS[i][7]).toFixed(1)),
      g: Number((r[8] - INDIA_HEIGHTS[i][8]).toFixed(1)),
    }));
    return (
      <LabCanvas showBench={false}>
        <StatBackdrop />
        <g transform="translate(56, 86)">
          {diffs.map((d, i) => {
            const gx = i * 37 + 8;
            return (
              <g key={d.age}>
                <rect x={gx} y={168 - d.b * 21} width="13" height={d.b * 21} fill="#0284c7" rx="2" />
                <rect x={gx + 14} y={168 - d.g * 21} width="13" height={d.g * 21} fill="#db2777" rx="2" />
                <text x={gx + 14} y="182" textAnchor="middle" fill="#334155" fontSize="7.5" fontWeight="800">{d.age}</text>
              </g>
            );
          })}
          <line x1="0" y1="168" x2="528" y2="168" stroke="#475569" strokeWidth="2" />
        </g>
        <text x="320" y="302" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="900">Peak 2019 Spurts: Boys 12→13 (+6.2 cm)  •  Girls 10→11 (+5.8 cm)</text>
        <StatusPill x={320} y={42} text="p. 127 — Year-on-Year Growth Spurts (2019)" tone="rose" width={320} />
        <NoteFooter text="Girls hit their growth spurt ~2 years earlier than boys." y={346} />
      </LabCanvas>
    );
  }
  const toX = (age) => 66 + ((age - 5) / 14) * 504;
  const toY = (cm) => 256 - ((cm - 95) / 76) * 168;
  const poly = (idx) => INDIA_HEIGHTS.map((r) => `${toX(r[0])},${toY(r[idx])}`).join(' ');
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      {[100, 120, 140, 160].map((cm) => (
        <g key={cm}>
          <line x1="66" y1={toY(cm)} x2="570" y2={toY(cm)} stroke="#e2e8f0" strokeWidth="1" />
          <text x="58" y={toY(cm) + 4} textAnchor="end" fill="#64748b" fontSize="9.5" fontWeight="700">{cm}</text>
        </g>
      ))}
      <polyline points={poly(1)} fill="none" stroke="#93c5fd" strokeWidth="2" strokeDasharray="4 3" />
      <polyline points={poly(2)} fill="none" stroke="#f9a8d4" strokeWidth="2" strokeDasharray="4 3" />
      <polyline points={poly(7)} fill="none" stroke="#0284c7" strokeWidth="2.8" />
      <polyline points={poly(8)} fill="none" stroke="#db2777" strokeWidth="2.8" />
      {[5, 10, 12, 15, 19].map((a) => (
        <text key={a} x={toX(a)} y="274" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="800">{a}y</text>
      ))}
      <text x="320" y="302" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">
        Solid: 2019 (Boys blue, Girls pink)  •  Dashed: 1989 — Girls lead ages 10–12!
      </text>
      <StatusPill x={320} y={42} text="p. 127 — India Mean Heights 1989 vs 2019 (Ages 5–19)" tone="sky" width={356} />
      <NoteFooter text="Claim 4 (‘ALL girls 13 > ALL girls 11’) is FALSE — averages never guarantee individuals!" y={346} />
    </LabCanvas>
  );
}

/* S27 — Zoomed Axis (145 cm) & Mean-Door Trap */
export function Sim27ZoomDoor({ preset = 'axis', values = {} }) {
  if (preset === 'door') {
    const scale = 180 / 260;
    const baseY = 278;
    const people = [
      ['Shortest (63 cm)', 63, '#0284c7'],
      ['Mean Door (157 cm)', 157, '#d97706'],
      ['Tallest (251 cm)', 251, '#e11d48'],
    ];
    return (
      <LabCanvas showBench={false}>
        <StatBackdrop />
        <rect x="240" y={baseY - 157 * scale} width="160" height={157 * scale} fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
        <text x="320" y={baseY - 157 * scale - 8} textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="900">Mean Door = 157 cm</text>
        {people.map(([label, h, col], i) => {
          const x = 140 + i * 180;
          return (
            <g key={label}>
              <rect x={x - 16} y={baseY - h * scale} width="32" height={h * scale} fill={col} rx="6" opacity="0.88" />
              <text x={x} y={baseY + 18} textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">{label}</text>
            </g>
          );
        })}
        <line x1="70" y1={baseY} x2="570" y2={baseY} stroke="#475569" strokeWidth="2.5" />
        <StatusPill x={320} y={42} text="p. 129 — Why Doors Must Respect Extremes, NOT the Mean!" tone="rose" width={368} />
        <NoteFooter text="Building a 157 cm door from the mean leaves a 251 cm person hitting the top frame!" y={346} />
      </LabCanvas>
    );
  }
  const base = values.base ?? 0;
  const max = 172;
  const span = Math.max(10, max - base);
  const bars = [
    ['1989 Girls', 151.9, '#f9a8d4'],
    ['2019 Girls', 155.2, '#db2777'],
    ['1989 Boys', 163.5, '#93c5fd'],
    ['2019 Boys', 166.5, '#0284c7'],
  ];
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(96, 86)">
        {bars.map(([label, val, col], i) => {
          const h = Math.max(2, ((val - base) / span) * 162);
          return (
            <g key={label} transform={`translate(${i * 116 + 18}, 0)`}>
              <rect x="0" y={172 - h} width="64" height={h} fill={col} rx="5" />
              <text x="32" y={165 - h} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="900">{val}</text>
              <text x="32" y="188" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">{label}</text>
            </g>
          );
        })}
        <line x1="0" y1="172" x2="464" y2="172" stroke={base > 0 ? '#e11d48' : '#475569'} strokeWidth="2.5" />
      </g>
      <StatusPill x={320} y={42} text={base > 0 ? `⚠ AXIS STARTS AT ${base} cm — Visual Ratios Magnified!` : 'True Scale: Axis Starts at 0 cm'} tone={base > 0 ? 'amber' : 'emerald'} width={368} />
      <NoteFooter text="Drag Axis Baseline from 0 to 145 cm to see how truncation dramatises small gaps." y={346} />
    </LabCanvas>
  );
}

/* S28 — Sudoku Weeks 1–2 & Estimate-vs-Measure Graph */
export function Sim28SudokuEst({ preset = 'sudoku' }) {
  if (preset === 'est') {
    const absDiffs = ESTIMATE_ITEMS.map((it) => Math.abs(it.est - it.meas));
    const avgErr = absDiffs.reduce((a, b) => a + b, 0) / absDiffs.length;
    return (
      <LabCanvas showBench={false}>
        <StatBackdrop />
        <g transform="translate(80, 92)">
          {ESTIMATE_ITEMS.map((it, i) => {
            const gx = i * 96 + 14;
            return (
              <g key={it.name}>
                <rect x={gx} y={164 - it.est * 5.2} width="24" height={it.est * 5.2} fill="#0284c7" rx="3" />
                <rect x={gx + 26} y={164 - it.meas * 5.2} width="24" height={it.meas * 5.2} fill="#0f766e" rx="3" />
                <text x={gx + 25} y="180" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">{it.name}</text>
              </g>
            );
          })}
          <line x1="0" y1="164" x2="480" y2="164" stroke="#475569" strokeWidth="2" />
        </g>
        <text x="320" y="302" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="900">
          Sample Estimate (blue) vs Measured (teal)  •  Mean |Error| = {fmtNum(avgErr)} cm
        </text>
        <StatusPill x={320} y={42} text="p. 131–132 Q9 — Estimate vs Actual Length Double-Bar" tone="sky" width={360} />
        <NoteFooter text="Absolute differences prevent positive & negative errors from cancelling out." y={346} />
      </LabCanvas>
    );
  }
  const w1 = statsSummary(SUDOKU_TIMES.week1);
  const w2 = statsSummary(SUDOKU_TIMES.week2);
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <DotPlotSVG x={66} y={154} width={508} min={200} max={420} step={40} values={SUDOKU_TIMES.week1} color="#e11d48" label={`Week 1 Solve Times (n=${w1.n}, seconds)`} mean={w1.mean} median={w1.median} />
      <DotPlotSVG x={66} y={266} width={508} min={200} max={420} step={40} values={SUDOKU_TIMES.week2} color="#10b981" label={`Week 2 Solve Times (n=${w2.n}, seconds)`} mean={w2.mean} median={w2.median} />
      <StatusPill x={320} y={42} text="p. 132 Q10 — Aditi Improved by ~81 s/puzzle (360 → 278.75 s)!" tone="emerald" width={380} />
      <NoteFooter text="Week 1: mean 360 s, med 360 s • Week 2: mean 278.75 s, med 275 s." y={346} />
    </LabCanvas>
  );
}

/* S29 — 3-Digit Number Lock Logic Deduction (Unique Solution: 4-1-5) */
function evalClue(guess, clue) {
  let exact = 0;
  let wrongPos = 0;
  for (let i = 0; i < 3; i++) {
    if (guess[i] === clue.digits[i]) exact++;
    else if (guess.includes(clue.digits[i])) wrongPos++;
  }
  return exact === clue.exact && wrongPos === clue.wrongPos;
}

export function Sim29DigitLock({ preset = 'try', values = {} }) {
  const guess = [values.d1 ?? 2, values.d2 ?? 6, values.d3 ?? 5];
  const results = LOCK_CLUES.map((c) => evalClue(guess, c));
  const allOk = results.every(Boolean);
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      {/* 3 Dials */}
      <g transform="translate(210, 74)">
        {guess.map((d, i) => (
          <g key={i} transform={`translate(${i * 78}, 0)`}>
            <rect x="0" y="0" width="64" height="62" rx="12" fill={allOk ? '#ecfdf5' : '#ffffff'} stroke={allOk ? '#10b981' : '#0f766e'} strokeWidth="2.8" />
            <text x="32" y="42" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900" fontFamily="ui-monospace, monospace">{d}</text>
          </g>
        ))}
      </g>
      {/* 5 Clue Cards */}
      <g transform="translate(56, 152)">
        {LOCK_CLUES.map((c, i) => {
          const ok = results[i];
          return (
            <g key={i} transform={`translate(0, ${i * 31})`}>
              <rect x="0" y="0" width="528" height="26" rx="6" fill={ok ? '#ecfdf5' : '#fff1f2'} stroke={ok ? '#10b981' : '#f43f5e'} strokeWidth="1.4" />
              <text x="14" y="17" fill="#0f172a" fontSize="11.5" fontWeight="900" fontFamily="ui-monospace, monospace">{c.digits.join(' ')}</text>
              <text x="72" y="17" fill="#334155" fontSize="10.5" fontWeight="700">{c.text}</text>
              <text x="514" y="17" textAnchor="end" fill={ok ? '#059669' : '#be123c'} fontSize="11" fontWeight="900">{ok ? '✓ MATCH' : '✗'}</text>
            </g>
          );
        })}
      </g>
      <StatusPill x={320} y={42} text={allOk ? 'UNLOCKED! 4 – 1 – 5 Satisfies All 5 Clues!' : preset === 'hint' ? 'Clue 4 drops 0,3,6; Clues 1 & 2 drop 2 → 5 is last!' : 'p. 135 — Spin Dials to Crack the 3-Digit Lock'} tone={allOk ? 'emerald' : 'amber'} width={356} />
      <NoteFooter text="Unique code among all 1,000 possibilities (000–999) is 4–1–5." y={346} />
    </LabCanvas>
  );
}
