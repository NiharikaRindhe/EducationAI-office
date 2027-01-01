// Class 7 Maths Part 1 Chapter 1 — One Lakh, Place Value & Special Calculators (S01–S10)
import { LabCanvas, NumBackdrop, StatusPill, NoteFooter } from './NumPrimitives';
import { fmtIndian, indianWords } from '../largeNumbers';

/* S01 — Journey to One Lakh */
export function Sim01OneLakh({ preset = 'p100000' }) {
  const val = preset === 'p99999' ? 99999 : 100000;
  const digits = val === 99999 ? [' ', '9', '9', '9', '9', '9'] : ['1', '0', '0', '0', '0', '0'];
  const labels = ['L', 'TTh', 'Th', 'H', 'T', 'O'];
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <g transform="translate(86, 114)">
        {digits.map((d, i) => (
          <g key={i} transform={`translate(${i * 78}, 0)`}>
            <rect x="0" y="0" width="66" height="84" rx="12" fill={i === 0 && val === 100000 ? '#ecfdf5' : '#ffffff'} stroke={i === 0 && val === 100000 ? '#10b981' : '#0f766e'} strokeWidth="2.8" />
            <text x="33" y="54" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="900" fontFamily="ui-monospace, monospace">{d}</text>
            <text x="33" y="106" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="900">{labels[i]}</text>
          </g>
        ))}
      </g>
      <text x="320" y="274" textAnchor="middle" fill="#0f766e" fontSize="20" fontWeight="900">{fmtIndian(val)} — {indianWords(val)}</text>
      <StatusPill x={320} y={42} text={val === 100000 ? 'Smallest 6-Digit Number: One Lakh (1,00,000)!' : 'Largest 5-Digit Number: 99,999'} tone={val === 100000 ? 'emerald' : 'teal'} width={356} />
      <NoteFooter text="Adding +1 cascades a carry across every 9 into the new Lakhs column." y={346} />
    </LabCanvas>
  );
}

/* S02 — Rice Variety Lifetime Explorer */
export function Sim02RiceLifetime({ preset = 'd3', values = {} }) {
  const perDay = preset === 'd1' ? 1 : values.perDay ?? 3;
  const years = values.years ?? 100;
  const total = perDay * 365 * years;
  const pct = Math.min(100, (total / 100000) * 100);
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="114" width="468" height="44" rx="10" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
      <rect x="86" y="114" width={(pct / 100) * 468} height="44" rx="8" fill={total >= 100000 ? '#10b981' : '#0284c7'} />
      <text x="320" y="141" textAnchor="middle" fill={pct > 45 ? '#ffffff' : '#0f172a'} fontSize="14" fontWeight="900">{fmtIndian(total)} / 1,00,000 varieties</text>
      <text x="320" y="216" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{perDay}/day × 365 days × {years} yrs = {fmtIndian(total)}</text>
      <text x="320" y="256" textAnchor="middle" fill={total >= 100000 ? '#059669' : '#b45309'} fontSize="15" fontWeight="900">
        {total >= 100000 ? `Exceeds 1 lakh by ${fmtIndian(total - 100000)}!` : `Short of 1 lakh by ${fmtIndian(100000 - total)}.`}
      </text>
      <StatusPill x={320} y={42} text="pp. 1–3 — Can You Taste 1 Lakh Rice Varieties?" tone={total >= 100000 ? 'emerald' : 'sky'} width={344} />
      <NoteFooter text="Uses 365-day model year: 3/day × 100 years = 1,09,500 opportunities." y={346} />
    </LabCanvas>
  );
}

/* S03 — Population Around One Lakh */
export function Sim03PopAroundLakh({ preset = 'both' }) {
  const toX = (n) => 76 + ((n - 60000) / 60000) * 488;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <line x1="76" y1="196" x2="564" y2="196" stroke="#334155" strokeWidth="3" />
      {[60000, 80000, 100000, 120000].map((v) => (
        <g key={v}>
          <line x1={toX(v)} y1="186" x2={toX(v)} y2="206" stroke="#334155" strokeWidth="2" />
          <text x={toX(v)} y="226" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="800">{fmtIndian(v)}</text>
        </g>
      ))}
      <circle cx={toX(75000)} cy="196" r="9" fill="#0284c7" />
      <text x={toX(75000)} y="172" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="900">75,000</text>
      <circle cx={toX(100000)} cy="196" r="10" fill="#0f766e" />
      <text x={toX(100000)} y="148" textAnchor="middle" fill="#0f766e" fontSize="12.5" fontWeight="900">1,00,000</text>
      <circle cx={toX(106000)} cy="196" r="9" fill="#d97706" />
      <text x={toX(106000)} y="172" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="900">1,06,000</text>
      {preset === 'diff' && (
        <>
          <text x={(toX(75000) + toX(100000)) / 2} y="266" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="900">−25,000 below</text>
          <text x={toX(103000) + 42} y="266" textAnchor="middle" fill="#b45309" fontSize="13" fontWeight="900">+6,000 above</text>
        </>
      )}
      <StatusPill x={320} y={42} text="p. 3 — Comparing Towns Around One Lakh (1,00,000)" tone="teal" width={356} />
      <NoteFooter text="75,000 sits 25,000 below one lakh; 1,06,000 sits 6,000 above one lakh." y={346} />
    </LabCanvas>
  );
}

/* S04 — Building & Monument Height Explorer */
export function Sim04BuildingHeight({ preset = 'f45', values = {} }) {
  const floors = preset === 'f10' ? 10 : values.floors ?? 45;
  const h = floors * 4;
  const pxH = Math.min(180, (h / 240) * 180);
  const statueH = (182 / 240) * 180;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <line x1="90" y1="276" x2="550" y2="276" stroke="#334155" strokeWidth="3" />
      <rect x="176" y={276 - pxH} width="84" height={pxH} rx="4" fill="#0284c7" />
      <text x="218" y={266 - pxH} textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="900">{floors} floors ({h} m)</text>
      <rect x="376" y={276 - statueH} width="54" height={statueH} rx="4" fill="#d97706" />
      <text x="403" y={266 - statueH} textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="900">Statue of Unity (182 m)</text>
      <StatusPill x={320} y={42} text={`Assumed 4 m/floor: ${floors} Floors = ${h} m!`} tone="sky" width={316} />
      <NoteFooter text="45 floors × 4 m = 180 m — nearly matching the 182 m Statue of Unity!" y={346} />
    </LabCanvas>
  );
}

/* S05 — One Lakh People Line */
export function Sim05PeopleLine({ preset = 'n100k' }) {
  const n = preset === 'n1k' ? 1000 : 100000;
  const km = (n * 0.38) / 1000;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="146" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="800">Queue of {fmtIndian(n)} people @ 0.38 m/person</text>
      <text x="320" y="206" textAnchor="middle" fill="#0f766e" fontSize="34" fontWeight="900">{km.toFixed(2)} km long!</text>
      <StatusPill x={320} y={42} text="p. 4 — Visualising One Lakh People Standing in a Line" tone="emerald" width={360} />
      <NoteFooter text="1,00,000 × 0.38 m = 38,000 m = 38 km (longer than a city marathon? close — 42.2 km!)." y={346} />
    </LabCanvas>
  );
}

/* S06 — Large Number Place Value Builder */
export function Sim06PlaceValue({ preset = 'n1' }) {
  const val = preset === 'n2' ? 1575000 : 1278830;
  const digits = String(val).padStart(7, '0').split('');
  const cols = ['TL', 'L', 'TTh', 'Th', 'H', 'T', 'O'];
  const vals = [1000000, 100000, 10000, 1000, 100, 10, 1];
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <g transform="translate(56, 108)">
        {digits.map((d, i) => (
          <g key={i} transform={`translate(${i * 76}, 0)`}>
            <rect x="0" y="0" width="68" height="72" rx="10" fill={i === 1 ? '#fef3c7' : '#ffffff'} stroke={i === 1 ? '#d97706' : '#0f766e'} strokeWidth="2.4" />
            <text x="34" y="46" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="900">{d}</text>
            <text x="34" y="92" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="900">{cols[i]}</text>
            <text x="34" y="116" textAnchor="middle" fill="#0f766e" fontSize="8.8" fontWeight="800">{fmtIndian(Number(d) * vals[i])}</text>
          </g>
        ))}
      </g>
      <text x="320" y="280" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="900">
        {preset === 'n1' ? 'In 12,78,830, digit 2 stands for 2,00,000 (2 lakhs)!' : 'In 15,75,000, digit 5 stands for 5,00,000 (5 lakhs)!'}
      </text>
      <StatusPill x={320} y={42} text={`Indian Place-Value Board: ${fmtIndian(val)}`} tone="teal" width={332} />
      <NoteFooter text="Each column to the left multiplies place value by 10." y={346} />
    </LabCanvas>
  );
}

/* S07 — Number-to-Words Machine */
export function Sim07WordsMachine({ preset = 'a' }) {
  const map = { a: 1575000, b: 1278830, c: 67285183 };
  const n = map[preset] ?? 1575000;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="64" y="102" width="512" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="156" textAnchor="middle" fill="#0f766e" fontSize="34" fontWeight="900" fontFamily="ui-monospace, monospace">{fmtIndian(n)}</text>
      <text x="320" y="218" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="800">{indianWords(n)}</text>
      <StatusPill x={320} y={42} text="pp. 4–5 — Indian 3–2–2 Grouping to Words" tone="teal" width={320} />
      <NoteFooter text="Group from the right: 3 digits (Ones), then 2 (Thousands), 2 (Lakhs), remaining (Crores)." y={346} />
    </LabCanvas>
  );
}

/* S08 — Land of Tens Calculator */
export function Sim08LandOfTens({ preset = 'b1000' }) {
  const cfg = { b1000: [1000, 100], b100: [100, 1000], b10: [10, 10000] }[preset] || [1000, 100];
  const [step, clicks] = cfg;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="152" textAnchor="middle" fill="#0369a1" fontSize="26" fontWeight="900">Button: +{fmtIndian(step)}</text>
      <text x="320" y="206" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{fmtIndian(clicks)} clicks = 1,00,000!</text>
      <StatusPill x={320} y={42} text="pp. 5–6 — One Lakh in Thousands, Hundreds & Tens" tone="sky" width={356} />
      <NoteFooter text="1,00,000 = 100 thousands = 1,000 hundreds = 10,000 tens!" y={346} />
    </LabCanvas>
  );
}

/* S09 — Creative Chitti Calculator */
export function Sim09Chitti({ preset = 'h50' }) {
  const map = {
    std: { expr: '5×1000 + 7×10 + 2', clicks: 14 },
    h50: { expr: '50×100 + 7×10 + 2', clicks: 59 },
    t507: { expr: '507×10 + 2', clicks: 509 },
  };
  const c = map[preset] || map.h50;
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
      <text x="320" y="156" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{c.expr}</text>
      <text x="320" y="212" textAnchor="middle" fill="#b45309" fontSize="24" fontWeight="900">= 5,072 ({c.clicks} clicks)</text>
      <StatusPill x={320} y={42} text="pp. 6–7 — Creative Ways to Build 5,072" tone="amber" width={320} />
      <NoteFooter text="Regrouping 1,000 into 10 hundreds or 100 tens preserves the exact same number!" y={346} />
    </LabCanvas>
  );
}

/* S10 — Systematic Sippy Calculator */
export function Sim10Sippy({ preset = 'min' }) {
  const isMin = preset === 'min';
  return (
    <LabCanvas showBench={false}>
      <NumBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill={isMin ? '#ecfdf5' : '#fff1f2'} stroke={isMin ? '#10b981' : '#e11d48'} strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{isMin ? '5(1000) + 0(100) + 7(10) + 2(1)' : '50(100) + 7(10) + 2(1)'}</text>
      <text x="320" y="210" textAnchor="middle" fill={isMin ? '#059669' : '#be123c'} fontSize="28" fontWeight="900">{isMin ? '14 presses (MINIMUM!)' : '59 presses'}</text>
      <StatusPill x={320} y={42} text="pp. 7–8 — Exchanging 10 Lower Units Saves Presses!" tone={isMin ? 'emerald' : 'rose'} width={356} />
      <NoteFooter text="Always use the largest place-value buttons first to minimise total clicks." y={346} />
    </LabCanvas>
  );
}
