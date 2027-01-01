// Class 7 Maths Part 1 Chapter 1 — Real-Life Apps, Digit Puzzles, Ribbon & Toothpicks (S21–S30)
import { LabCanvas, NumBackdrop, StatusPill, NoteFooter } from './NumPrimitives';
import { fmtIndian, digitAtPosition, countSticks } from '../largeNumbers';

/* S21 — Mumbai Bus & Ship Capacity */
export function Sim21MumbaiCap({ preset = 'bus' }) {
  const isBus = preset === 'bus';
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={isBus ? '#fff1f2' : '#ecfdf5'} stroke={isBus ? '#e11d48' : '#10b981'} strokeWidth="2.5" />
      <text x="320" y="144" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">{isBus ? '1,00,000 Buses × 50 Seats' : '5,000 Titanic Ships × 2,500 Seats'}</text>
      <text x="320" y="196" textAnchor="middle" fill={isBus ? '#be123c' : '#059669'} fontSize="28" fontWeight="900">{isBus ? '50,00,000 (50 Lakh)' : '1,25,00,000 (1.25 Crore)'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="800">vs Mumbai (2011): 1,24,42,373 → {isBus ? 'DOES NOT FIT ✗' : 'JUST FITS! ✓'}</text>
      <StatusPill x={320} y={42} text="pp. 18–19 — Can Mumbai Fit Into Buses or Ships?" tone={isBus ? 'rose' : 'emerald'} width={356} />
      <NoteFooter text="Stage large products cleanly: 5,000 × 2,500 = 125 × 1,00,000 = 1.25 crore!" y={346} />
    </LabCanvas>
  );
}

/* S22 — Journey to the Moon & Sun */
export function Sim22MoonSun({ preset = 'moon', values = {} }) {
  const kmDay = preset === 'hit' ? 110 : values.kmDay ?? 100;
  const years = values.years ?? 10;
  const dist = kmDay * 365 * years;
  const moon = 384400;
  const pct = Math.min(100, (dist / moon) * 100);
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="128" width="468" height="36" rx="18" fill="#e2e8f0" />
      <rect x="86" y="128" width={(pct / 100) * 468} height="36" rx="18" fill={dist >= moon ? '#10b981' : '#0284c7'} />
      <text x="320" y="210" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{kmDay} km/day × 365 × {years} yr = {fmtIndian(dist)} km</text>
      <text x="320" y="248" textAnchor="middle" fill={dist >= moon ? '#059669' : '#b45309'} fontSize="15" fontWeight="900">
        {dist >= moon ? `Reached the Moon (3,84,400 km)!` : `${fmtIndian(moon - dist)} km short of the Moon (3,84,400 km)!`}
      </text>
      <StatusPill x={320} y={42} text="p. 19 — Model Travel Distance to the Moon" tone={dist >= moon ? 'emerald' : 'sky'} width={332} />
      <NoteFooter text="At 100 km/day for 10 model years (365 days/yr), you cover 3,65,000 km." y={346} />
    </LabCanvas>
  );
}

/* S23 — One Lakh Sheets of Paper */
export function Sim23PaperSheets({ preset = 's100k' }) {
  const sheets = preset === 's1k' ? 1000 : 100000;
  const kg = (sheets * 5) / 1000;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="800">{fmtIndian(sheets)} sheets × 5 g (assumed)</text>
      <text x="320" y="208" textAnchor="middle" fill="#b45309" fontSize="34" fontWeight="900">{fmtIndian(kg)} kg!</text>
      <StatusPill x={320} y={42} text="p. 19 — Could You Lift 1,00,000 Sheets of Paper?" tone="amber" width={348} />
      <NoteFooter text="1,00,000 × 5 g = 5,00,000 g = 500 kg (half a metric tonne — too heavy to lift!)." y={346} />
    </LabCanvas>
  );
}

/* S24 — Million Coin Counting Machine */
export function Sim24CoinCount({ preset = 'r1' }) {
  const rate = preset === 'r5' ? 5 : 1;
  const secs = 1000000 / rate;
  const days = secs / 86400;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#0369a1" fontSize="18" fontWeight="800">10,00,000 coins ÷ {rate} coin/sec = {fmtIndian(secs)} s</text>
      <text x="320" y="210" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="900">≈ {days.toFixed(2)} days non-stop!</text>
      <StatusPill x={320} y={42} text="p. 19 — Counting One Million Coins Without Sleeping" tone="sky" width={360} />
      <NoteFooter text="1 day = 86,400 seconds — so at 1 coin/sec you need ~11.57 full days!" y={346} />
    </LabCanvas>
  );
}

/* S25 — Largest & Smallest 10-Digit Builder */
export function Sim25MinMax10({ preset = 'max5' }) {
  const isMax = preset === 'max5';
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="146" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="800">{isMax ? 'Largest 10-Digit Multiple of 5 (0–9 once)' : 'Smallest 10-Digit Even Number (0–9 once, no leading 0)'}</text>
      <text x="320" y="212" textAnchor="middle" fill="#0f172a" fontSize="32" fontWeight="900" fontFamily="ui-monospace, monospace">{isMax ? '9,87,65,43,210' : '1,02,34,56,798'}</text>
      <StatusPill x={320} y={42} text="pp. 19–20 Q1 — Using Every Digit 0–9 Exactly Once" tone="emerald" width={356} />
      <NoteFooter text="Smallest even swaps final 8 & 9 so the last digit is even (8) while keeping 10234567 minimal!" y={346} />
    </LabCanvas>
  );
}

/* S26 — Number Digit Removal Puzzle */
export function Sim26DigitRemove({ preset = 'best' }) {
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="64" y="102" width="512" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="800">{preset === 'orig' ? 'Original 20-Digit String (Remove 10 Digits)' : 'Optimal Largest 10-Digit Remainder (Order Preserved)'}</text>
      <text x="320" y="212" textAnchor="middle" fill="#0f766e" fontSize={preset === 'orig' ? 24 : 34} fontWeight="900" fontFamily="ui-monospace, monospace">
        {preset === 'orig' ? '12345123451234512345' : '5534512345'}
      </text>
      <StatusPill x={320} y={42} text="p. 20 Q4 — Greedy Left-to-Right Digit Elimination" tone="teal" width={356} />
      <NoteFooter text="Drop the first 1,2,3,4, then 1,2,3,4, then 1,2 (10 dropped) → 5534512345!" y={346} />
    </LabCanvas>
  );
}

/* S27 — Infinite Number Ribbon */
export function Sim27InfiniteRibbon({ preset = 'p1000' }) {
  const pos = { p10: 10, p11: 11, p1000: 1000, p1m: 1000000 }[preset] ?? 1000;
  const info = digitAtPosition(pos);
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="144" textAnchor="middle" fill="#64748b" fontSize="13.5" fontWeight="800">12345678910111213…  Position #{fmtIndian(pos)}</text>
      <text x="320" y="200" textAnchor="middle" fill="#0284c7" fontSize="36" fontWeight="900">Digit = ‘{info.digit}’</text>
      <text x="320" y="238" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">Inside number {fmtIndian(info.number)} (digit #{info.digitIndex})</text>
      <StatusPill x={320} y={42} text="p. 20 Q6 — Infinite Concatenated Number Ribbon" tone="sky" width={348} />
      <NoteFooter text="Block sizes: 9 (1-digit) + 180 (2-digit) + 2700 (3-digit) + … locate any position!" y={346} />
    </LabCanvas>
  );
}

/* S28 — Number Card Calculation Workshop */
export function Sim28NumberCards({ preset = 'exact' }) {
  const isBook = preset === 'book';
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="142" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800">Cards: 4000, 13000, 300, 70000, 150000, 20, 5 (Target: 1,10,000)</text>
      <text x="320" y="190" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="900">{isBook ? '4000 × (20 + 5) + 13000' : '70000 + 150000 ÷ 5 + 13000 − 4000 + 300'}</text>
      <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="24" fontWeight="900">{isBook ? '= 1,13,000 (off by +3,000)' : '= 1,09,300 (only −700 off!)'}</text>
      <StatusPill x={320} y={42} text="pp. 20–21 Q10 — Each Card Used Once Toward 1,10,000" tone="emerald" width={368} />
      <NoteFooter text="Applying BODMAS precedence keeps every intermediate calculation exact." y={346} />
    </LabCanvas>
  );
}

/* S29 — Migrating Birds Journey */
export function Sim29Birds({ preset = 'alba' }) {
  const isAlba = preset === 'alba';
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="146" textAnchor="middle" fill="#0369a1" fontSize="18" fontWeight="900">{isAlba ? 'Grey-Headed Albatross' : 'Bar-Tailed Godwit (2022 Record)'}</text>
      <text x="320" y="196" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{isAlba ? '12,000 km ÷ 1,000 km/day = 12 days' : '13,560 km ÷ 11 days ≈ 1,233 km/day'}</text>
      <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="16" fontWeight="800">{isAlba ? 'Crosses the Pacific Ocean!' : '≈ 51.4 km/hour non-stop Alaska → Australia!'}</text>
      <StatusPill x={320} y={42} text="pp. 21–22 Q12–Q13 — Incredible Bird Migrations" tone="sky" width={344} />
      <NoteFooter text="Dividing total distance by days & 24 hours reveals continuous cruising speed." y={346} />
    </LabCanvas>
  );
}

/* S30 — Toothpick Digit Laboratory */
export function Sim30Toothpicks({ preset = 'max24' }) {
  const map = { n42019: '42019', n42078: '42078', n63890: '63890', max24: '111111111111' };
  const str = map[preset] ?? '42019';
  const sticks = countSticks(str);
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="64" y="102" width="512" height="172" rx="16" fill="#0f172a" stroke="#0f766e" strokeWidth="3" />
      <text x="320" y="192" textAnchor="middle" fill="#34d399" fontSize={str.length > 8 ? 32 : 44} fontWeight="900" fontFamily="ui-monospace, monospace" letterSpacing="4">
        {str}
      </text>
      <text x="320" y="242" textAnchor="middle" fill="#cbd5e1" fontSize="16" fontWeight="800">
        Exact 7-Segment Stick Count = {sticks} sticks
      </text>
      <StatusPill x={320} y={42} text="p. 23 Puzzle — 7-Segment Toothpick Digits Lab" tone="emerald" width={340} />
      <NoteFooter text="Stick costs: 1→2, 7→3, 4→4, (2,3,5)→5, (0,6,9)→6, 8→7. Max with 24 sticks = twelve 1s!" y={346} />
    </LabCanvas>
  );
}
