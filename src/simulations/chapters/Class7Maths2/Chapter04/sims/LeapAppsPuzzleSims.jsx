// Class 7 Maths Part 2 Chapter 4 — Leap Years, Applications, Matrix, Optimiser & Hidato (S25–S32)
import { LabCanvas, DecBackdrop, StatusPill, NoteFooter } from './DecPrimitives';
import { gregorianDrift, isLeapYear, Q10_BEST } from '../exactDecimal';

/* S25 — Earth-Orbit Drift & ÷4 Leap-Year Rule */
export function Sim25OrbitDrift({ preset = 'div4' }) {
  const s = gregorianDrift(100, preset === 'none' ? 'none' : 'div4');
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="142" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="800">100 Tropical Earth Years = {s.earthDays.toFixed(2)} days</text>
      <text x="320" y="184" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">Calendar ({preset === 'none' ? 'No Leap Day' : '÷4 Only'}): {s.calDays.toLocaleString('en-IN')} days</text>
      <text x="320" y="232" textAnchor="middle" fill={Math.abs(s.diff) < 1 ? '#b45309' : '#be123c'} fontSize="20" fontWeight="900">
        Drift = {s.diff >= 0 ? `+${s.diff.toFixed(2)}` : s.diff.toFixed(2)} days / century
      </text>
      <StatusPill x={320} y={42} text={preset === 'none' ? 'No Leap Day Drifts 24.22 Days Behind!' : '÷4 Rule Slightly Overshoots by +0.78 Days / 100 yrs'} tone="amber" width={366} />
      <NoteFooter text="Uses exact 365.2422 days/year (note printed p. 93 typo showing 364.2422)." y={346} />
    </LabCanvas>
  );
}

/* S26 — Gregorian ÷100 & ÷400 Rule Refinement */
export function Sim26Gregorian({ preset = 'y1000' }) {
  if (preset === 'y1000') {
    const s = gregorianDrift(1000, 'div400');
    return (
      <LabCanvas showBench={false}>
        <DecBackdrop />
        <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
        <text x="320" y="144" textAnchor="middle" fill="#065f46" fontSize="14" fontWeight="800">1,000-Year Gregorian Comparison</text>
        <text x="320" y="186" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="900">Calendar: {s.calDays.toLocaleString('en-IN')}  vs  Earth: {s.earthDays.toLocaleString('en-IN')}</text>
        <text x="320" y="232" textAnchor="middle" fill="#059669" fontSize="20" fontWeight="900">Residual Drift: only {s.diff.toFixed(1)} days / 1,000 yrs!</text>
        <StatusPill x={320} y={42} text="Gregorian (÷4, skip ÷100, keep ÷400) Tracks Earth Super Closely!" tone="emerald" width={394} />
        <NoteFooter text="Over 10,000 years, the gap is only ~2 days!" y={346} />
      </LabCanvas>
    );
  }
  const yr = preset === 'y1900' ? 1900 : 2000;
  const leap = isLeapYear(yr);
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={leap ? '#ecfdf5' : '#fff1f2'} stroke={leap ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">Year {yr}</text>
      <text x="320" y="192" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="800">÷4? YES  •  ÷100? YES  •  ÷400? {yr % 400 === 0 ? 'YES ✓' : 'NO ✗'}</text>
      <text x="320" y="236" textAnchor="middle" fill={leap ? '#065f46' : '#9f1239'} fontSize="22" fontWeight="900">{leap ? 'LEAP YEAR (366 days)' : 'COMMON YEAR (365 days)'}</text>
      <StatusPill x={320} y={42} text={`Gregorian Flowchart Result for ${yr}`} tone={leap ? 'emerald' : 'rose'} width={316} />
      <NoteFooter text="Century years are leap years ONLY when divisible by 400!" y={346} />
    </LabCanvas>
  );
}

/* S27 — Best-Buy Unit Price & Banana Profit */
export function Sim27BestBuy({ preset = 'buy' }) {
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      {preset === 'buy' ? (
        <g transform="translate(86, 102)">
          <rect x="0" y="0" width="212" height="164" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <text x="106" y="34" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900">Chikki (210 g)</text>
          <text x="106" y="72" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="800">₹70.50</text>
          <text x="106" y="118" textAnchor="middle" fill="#be123c" fontSize="17" fontWeight="900">≈ ₹33.57 / 100 g</text>

          <rect x="256" y="0" width="212" height="164" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
          <text x="362" y="34" textAnchor="middle" fill="#065f46" fontSize="14" fontWeight="900">Chips (110 g) ✓</text>
          <text x="362" y="72" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800">₹33.25</text>
          <text x="362" y="118" textAnchor="middle" fill="#059669" fontSize="17" fontWeight="900">≈ ₹30.23 / 100 g</text>
        </g>
      ) : (
        <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.4" />
      )}
      {preset === 'banana' && (
        <>
          <text x="320" y="144" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">Cost: 3 kg × ₹30 = ₹90   •   Revenue: 35 × ₹5 = ₹175</text>
          <text x="320" y="210" textAnchor="middle" fill="#059669" fontSize="28" fontWeight="900">Profit = ₹85!</text>
        </>
      )}
      <StatusPill x={320} y={42} text={preset === 'buy' ? 'p. 93 Q1: Chips Are Better Value per 100 g!' : 'p. 93 Q3: Shyamala’s Banana Profit = ₹85'} tone="emerald" width={344} />
      <NoteFooter text="Unit rates allow fair comparisons across unequal pack weights." y={346} />
    </LabCanvas>
  );
}

/* S28 — Bookshelf Packing (160 ÷ 2.5) */
export function Sim28Bookshelf({ preset = 'b25', values = {} }) {
  const thick = values.thick ?? (preset === 'b27' ? 2.7 : 2.5);
  const shelf = 160;
  const count = Math.floor(shelf / thick);
  const gap = Math.max(0, shelf - count * thick);
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      {/* Shelf bar */}
      <rect x="80" y="156" width="480" height="44" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
      <rect x="80" y="156" width={(count * thick / shelf) * 480} height="44" rx="4" fill="#0f766e" />
      <text x="320" y="183" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="900">{count} books packed ({(count * thick).toFixed(1)} cm)</text>
      <text x="320" y="242" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="900">Leftover Gap: {gap.toFixed(1)} cm</text>
      <StatusPill x={320} y={42} text={`160 cm ÷ ${thick.toFixed(1)} cm → ${count} Books Fit (Gap ${gap.toFixed(1)} cm)`} tone="teal" width={344} />
      <NoteFooter text="p. 93 Q4: At 2.5 cm thick, 64 books fit cleanly (16 of 80 left outside)!" y={346} />
    </LabCanvas>
  );
}

/* S29 — Metric Unit Stairs & Decimal Line */
export function Sim29MetricStairs({ preset = 'stairs' }) {
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      {preset === 'stairs' ? (
        <g transform="translate(86, 86)">
          {[
            ['5.5 km → m', '5,500 m (×1000)'],
            ['35 cm → m', '0.35 m (÷100)'],
            ['14.5 cm → mm', '145 mm (×10)'],
            ['68 g → kg', '0.068 kg (÷1000)'],
            ['9.02 m → cm', '902 cm (×100)'],
            ['125.5 mL → L', '0.1255 L (÷1000)'],
          ].map(([q, a], i) => (
            <g key={q} transform={`translate(18, ${i * 34})`}>
              <rect x="0" y="0" width="432" height="27" rx="6" fill="#ffffff" stroke="#cbd5e1" />
              <text x="16" y="18" fill="#0f172a" fontSize="12.5" fontWeight="800">{q}</text>
              <text x="416" y="18" textAnchor="end" fill="#0284c7" fontSize="12.5" fontWeight="900">{a}</text>
            </g>
          ))}
        </g>
      ) : (
        <g transform="translate(64, 174)">
          <line x1="0" y1="0" x2="512" y2="0" stroke="#0f172a" strokeWidth="3" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <g key={i}>
              <line x1={i * 51.2} y1="-10" x2={i * 51.2} y2="10" stroke="#0f766e" strokeWidth={i % 5 === 0 ? 3 : 1.5} />
              {(i === 0 || i === 5 || i === 10) && (
                <text x={i * 51.2} y="28" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800">3.1{i === 10 ? '' : i}</text>
              )}
            </g>
          ))}
          <text x="256" y="-28" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="800">Each tiny tick between 3.10 and 3.20 = 0.01 (one hundredth)!</text>
        </g>
      )}
      <StatusPill x={320} y={42} text={preset === 'stairs' ? 'p. 93–94 Q5: Metric Unit Conversions' : 'p. 93 Q2: Zoomed Decimal Number Line'} tone="sky" width={316} />
      <NoteFooter text="Metric prefixes align directly with base-10 powers of 10, 100, and 1000." y={346} />
    </LabCanvas>
  );
}

/* S30 — Division Grid Pattern (1517 ÷ 37 = 41) */
export function Sim30DivGrid({ preset = 'diag' }) {
  const nums = ['1517', '151.7', '15.17', '1.517'];
  const dens = ['37', '3.7', '0.37', '0.037'];
  const shift = (r, c) => {
    const net = c - r; // +1 means 10x larger
    return net === 0 ? '41' : net > 0 ? String(41 * 10 ** net) : (41 / 10 ** -net).toFixed(-net);
  };
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <g transform="translate(154, 102)">
        {dens.map((d, c) => <text key={d} x={c * 88 + 40} y="-12" textAnchor="middle" fill="#0284c7" fontSize="10.5" fontWeight="900">÷ {d}</text>)}
        {nums.map((n, r) => (
          <g key={n}>
            <text x="-10" y={r * 44 + 26} textAnchor="end" fill="#0f766e" fontSize="10.5" fontWeight="900">{n}</text>
            {dens.map((d, c) => {
              const isDiag = r === c;
              return (
                <g key={`${r}-${c}`}>
                  <rect x={c * 88} y={r * 44} width="82" height="38" rx="6" fill={isDiag && preset === 'diag' ? '#bbf7d0' : '#ffffff'} stroke={isDiag ? '#10b981' : '#cbd5e1'} strokeWidth={isDiag ? 2 : 1.2} />
                  <text x={c * 88 + 41} y={r * 44 + 24} textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="900">{shift(r, c)}</text>
                </g>
              );
            })}
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="p. 94 Q9: Equal Shifts Cancel Out Along Every Diagonal (= 41)!" tone="emerald" width={388} />
      <NoteFooter text="Moving right multiplies quotient by 10; moving down divides by 10." y={346} />
    </LabCanvas>
  );
}

/* S31 — Digit-Box Product Optimiser */
export function Sim31DigitOptimiser({ preset = 'max' }) {
  const key = preset === 'n100' ? 'near100' : preset === 'n5' ? 'near5' : preset;
  const info = Q10_BEST[key] || Q10_BEST.max;
  const labels = { max: 'GLOBAL MAXIMUM', min: 'GLOBAL MINIMUM', near100: 'NEAREST TO 100', near5: 'NEAREST TO 5' };
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="140" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="800">{labels[key]} — ALL 120 PERMUTATIONS CHECKED</text>
      <text x="320" y="190" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900" fontFamily="ui-monospace, monospace">{info.expr}</text>
      <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="28" fontWeight="900">= {info.val}</text>
      <StatusPill x={320} y={42} text="p. 94–95 Q10: Exact Optimal Placement of {2, 4, 5, 8, 0}" tone="emerald" width={366} />
      <NoteFooter text="Exhaustively verified over all 5! = 120 arrangements in [ ][ ].[ ] × [ ].[ ]." y={346} />
    </LabCanvas>
  );
}

/* S32 — Hidato Consecutive-Path Puzzle (p. 95 solved example; corrects 2 printed typos: 39→29 and 16→6) */
const HIDATO_SOL = [
  [32, 33, 35, 36, 37, 0, 0, 0],
  [31, 34, 24, 22, 38, 0, 0, 0],
  [30, 25, 23, 21, 12, 39, 0, 0],
  [29, 26, 20, 13, 40, 11, 0, 0],
  [27, 28, 14, 19, 9, 10, 1, 0],
  [0, 0, 15, 16, 18, 8, 2, 0],
  [0, 0, 0, 0, 17, 7, 6, 3],
  [0, 0, 0, 0, 0, 5, 4, 0],
];
const HIDATO_CLUES = new Set([1, 5, 7, 9, 11, 13, 18, 21, 22, 24, 26, 27, 33, 35, 40]);

export function Sim32Hidato({ preset = 'solution' }) {
  const showAll = preset === 'solution';
  const cell = 28, ox = 208, oy = 78;
  const coords = {};
  HIDATO_SOL.forEach((row, r) =>
    row.forEach((val, c) => {
      if (val > 0) coords[val] = [ox + c * cell + cell / 2, oy + r * cell + cell / 2];
    }),
  );
  const pathPoints = Array.from({ length: 40 }, (_, i) => coords[i + 1]).filter(Boolean).map(([x, y]) => `${x},${y}`).join(' ');
  return (
    <LabCanvas showBench={false}>
      <DecBackdrop />
      {HIDATO_SOL.map((row, r) =>
        row.map((val, c) => {
          if (val === 0) return null;
          const isClue = HIDATO_CLUES.has(val);
          const isEnd = val === 1 || val === 40;
          return (
            <g key={`${r}-${c}`}>
              <rect x={ox + c * cell} y={oy + r * cell} width={cell - 1} height={cell - 1} rx="4" fill={isEnd ? '#fbcfe8' : isClue ? '#ccfbf1' : '#ffffff'} stroke={isEnd ? '#db2777' : '#0f172a'} strokeWidth={isEnd ? 2 : 1} />
              {(showAll || isClue) && (
                <text x={ox + c * cell + cell / 2} y={oy + r * cell + 18} textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight={isClue ? '900' : '700'}>
                  {val}
                </text>
              )}
            </g>
          );
        }),
      )}
      {showAll && (
        <polyline points={pathPoints} fill="none" stroke="#0d9488" strokeWidth="2.2" strokeOpacity="0.28" strokeLinecap="round" strokeLinejoin="round" />
      )}
      <StatusPill x={320} y={42} text={showAll ? 'Hidato Solved Path (1 → 40, Orthogonal & Diagonal!)' : 'p. 95 Hidato Clues — Connect 1 to 40!'} tone="teal" width={366} />
      <NoteFooter text="Adjacent steps move orthogonally or diagonally. (Fixes p. 95 printed typos: 39→29 and 16→6.)" y={346} />
    </LabCanvas>
  );
}
