// Class 7 Maths Part 1 Chapter 3 — Precision, Tenths & Hundredths (S01–S12)
import { LabCanvas, PeekBackdrop, StatusPill, NoteFooter } from './PeekPrimitives';

/* S01 — Precision Screw Ruler */
export function Sim01ScrewRuler({ preset = 'tenth' }) {
  const ticks = preset === 'whole' ? 4 : preset === 'half' ? 8 : 40;
  const x0 = 90, w = 460;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x={x0} y="190" width={w} height="56" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      {Array.from({ length: ticks + 1 }, (_, i) => {
        const x = x0 + (i / ticks) * w;
        const val = (i / ticks) * 4;
        const major = Math.abs(val - Math.round(val)) < 1e-6;
        return (
          <g key={i}>
            <line x1={x} y1="190" x2={x} y2={major ? 218 : 204} stroke="#0f172a" strokeWidth={major ? 2.2 : 1} />
            {major && <text x={x} y="236" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="900">{Math.round(val)}</text>}
          </g>
        );
      })}
      {/* Two screws */}
      <rect x={x0} y="122" width={(2.7 / 4) * w} height="22" rx="4" fill="#0f766e" />
      <text x={x0 + (2.7 / 4) * w + 8} y="137" fill="#0f766e" fontSize="11.5" fontWeight="900">2.7 cm</text>
      <rect x={x0} y="154" width={(2.8 / 4) * w} height="22" rx="4" fill="#0284c7" />
      <text x={x0 + (2.8 / 4) * w + 8} y="169" fill="#0284c7" fontSize="11.5" fontWeight="900">2.8 cm</text>
      <StatusPill x={320} y={42} text={`Ruler Resolution: ${preset === 'whole' ? '1 cm (Whole)' : preset === 'half' ? '0.5 cm (Half)' : '0.1 cm (Tenth / mm)!'}`} tone="teal" width={344} />
      <NoteFooter text="Tenth-centimetre marks cleanly separate the 2.7 cm and 2.8 cm screws!" y={346} />
    </LabCanvas>
  );
}

/* S02 — Everyday Object Measurement */
export function Sim02Objects({ preset = 'sharp' }) {
  const len = preset === 'pen' ? 6.3 : 4.8;
  const w = (len / 8) * 460;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="90" y="134" width={w} height="34" rx="8" fill={preset === 'pen' ? '#0284c7' : '#d97706'} />
      <line x1="90" y1="196" x2="550" y2="196" stroke="#0f172a" strokeWidth="3" />
      {[0, 2, 4, 6, 8].map((v) => (
        <g key={v}>
          <line x1={90 + (v / 8) * 460} y1="196" x2={90 + (v / 8) * 460} y2="212" stroke="#0f172a" strokeWidth="2" />
          <text x={90 + (v / 8) * 460} y="230" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="800">{v} cm</text>
        </g>
      ))}
      <text x="320" y="282" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{len} cm = {Math.floor(len)} whole + {Math.round((len % 1) * 10)}/10 cm</text>
      <StatusPill x={320} y={42} text={`pp. 47–48 — Zero-Aligned Measurement (${len} cm)`} tone="sky" width={344} />
      <NoteFooter text="Illustrative model dimensions aligned exactly at 0 cm." y={346} />
    </LabCanvas>
  );
}

/* S03 — Tenths Strip Builder */
export function Sim03TenthsStrip({ preset = 't34', values = {} }) {
  const t = preset === 't41' ? 41 : values.t ?? 34;
  const wholes = Math.floor(t / 10);
  const rem = t % 10;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <g transform="translate(86, 108)">
        {Array.from({ length: wholes }, (_, w) => (
          <rect key={w} x="0" y={w * 34} width="260" height="26" rx="5" fill="#0f766e" />
        ))}
        {rem > 0 && (
          <rect x="0" y={wholes * 34} width={rem * 26} height="26" rx="5" fill="#f59e0b" />
        )}
        <text x="290" y="64" fill="#0f172a" fontSize="18" fontWeight="900">{wholes} wholes</text>
        <text x="290" y="96" fill="#d97706" fontSize="18" fontWeight="900">+ {rem}/10</text>
        <text x="290" y="136" fill="#059669" fontSize="26" fontWeight="900">= {(t / 10).toFixed(1)}</text>
      </g>
      <StatusPill x={320} y={42} text={`${t} Tenths = ${wholes} + ${rem}/10 = ${(t / 10).toFixed(1)}`} tone="emerald" width={320} />
      <NoteFooter text="Every 10 tenths regroup cleanly into 1 full whole unit." y={346} />
    </LabCanvas>
  );
}

/* S04 — Two Ways to Write a Length */
export function Sim04TwoWays({ preset = 'l48' }) {
  const is48 = preset === 'l48';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{is48 ? '4 + 8/10' : '13 + 1/10'}</text>
      <text x="320" y="194" textAnchor="middle" fill="#0284c7" fontSize="24" fontWeight="800">{is48 ? '= 48/10' : '= 131/10'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="28" fontWeight="900">{is48 ? '= 4.8' : '= 13.1'}</text>
      <StatusPill x={320} y={42} text="pp. 49–50 — Equivalent Mixed, Fraction & Decimal Forms" tone="teal" width={368} />
      <NoteFooter text="Same numerical length expressed in three identical ways." y={346} />
    </LabCanvas>
  );
}

/* S05 — Tenths Length Sorting */
export function Sim05TenthsSort({ preset = 'g1' }) {
  const items = preset === 'g1' ? [['9/10', 0.9], ['1 + 7/10', 1.7], ['130/10', 13.0]] : [['4/10', 0.4], ['41/10', 4.1]];
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <g transform={`translate(${preset === 'g1' ? 86 : 166}, 126)`}>
        {items.map(([lbl, val], i) => (
          <g key={lbl} transform={`translate(${i * 164}, 0)`}>
            <rect x="0" y="0" width="136" height="106" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.4" />
            <text x="68" y="42" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{lbl}</text>
            <text x="68" y="78" textAnchor="middle" fill="#059669" fontSize="18" fontWeight="900">= {val}</text>
            {i < items.length - 1 && <text x="150" y="60" textAnchor="middle" fill="#0f766e" fontSize="22" fontWeight="900">&lt;</text>}
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="pp. 49–50 — Ordering Tenths on a Common Scale" tone="emerald" width={344} />
      <NoteFooter text="Converting everything to tenths or decimals removes comparison traps." y={346} />
    </LabCanvas>
  );
}

/* S06 — Arm & Honeybee Length Joiner */
export function Sim06ArmBee({ preset = 'arm' }) {
  const isArm = preset === 'arm';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
      <text x="320" y="150" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="800">{isArm ? 'Arm Segments (model units)' : 'Honeybee Segments (model units)'}</text>
      <text x="320" y="196" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{isArm ? '2.7 + 3.6' : '2.3 + 5.4 + 7.5'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="28" fontWeight="900">{isArm ? '= 6.3 units (13t → 1.3)' : '= 15.2 units'}</text>
      <StatusPill x={320} y={42} text="pp. 50–51 — Regrouping Tenths in Addition" tone="amber" width={332} />
      <NoteFooter text="Every 10 tenths carry as +1 whole unit." y={346} />
    </LabCanvas>
  );
}

/* S07 — Hand & Fish Difference Lab */
export function Sim07HandFish({ preset = 'hand' }) {
  const isHand = preset === 'hand';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{isHand ? '12.4 − 6.7' : '2.4 cm − 0.9 cm'}</text>
      <text x="320" y="194" textAnchor="middle" fill="#0369a1" fontSize="17" fontWeight="800">{isHand ? 'Borrow 1 whole: 11 + 14/10 − (6 + 7/10)' : 'Borrow 1 whole: 1 + 14/10 − 9/10'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="28" fontWeight="900">{isHand ? '= 5.7 units' : '= 1.5 cm'}</text>
      <StatusPill x={320} y={42} text="pp. 51–52 — Exchanging 1 Whole for 10 Tenths" tone="sky" width={348} />
      <NoteFooter text="Exchanging preserves value while making subtraction straightforward." y={346} />
    </LabCanvas>
  );
}

/* S08 — Fold the Paper (Hundredths) */
export function Sim08FoldPaper({ preset = 'f89' }) {
  const full = preset === 'f67' ? 6.7 : 8.9;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="110" y="132" width="420" height="36" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
      <rect x="110" y="182" width="210" height="36" rx="8" fill="#0f766e" />
      <line x1="320" y1="118" x2="320" y2="232" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="5 4" />
      <text x="320" y="276" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{full} ÷ 2 = {(full / 2).toFixed(2)}</text>
      <StatusPill x={320} y={42} text="pp. 52–53 — Folding Halfway Needs Hundredths!" tone="teal" width={348} />
      <NoteFooter text={`Midpoint falls strictly between ${(Math.floor((full / 2) * 10) / 10).toFixed(1)} and ${(Math.ceil((full / 2) * 10) / 10).toFixed(1)}!`} y={346} />
    </LabCanvas>
  );
}

/* S09 — Hundredths Grid (10 × 10) */
export function Sim09HundredthsGrid({ preset = 'c45', values = {} }) {
  const cells = preset === 'c10' ? 10 : preset === 'c100' ? 100 : values.cells ?? 45;
  const s = 18;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <g transform="translate(130, 96)">
        {Array.from({ length: 100 }, (_, i) => {
          const r = Math.floor(i / 10);
          const c = i % 10;
          return <rect key={i} x={c * s} y={r * s} width={s - 1} height={s - 1} rx="2" fill={i < cells ? '#0f766e' : '#e2e8f0'} />;
        })}
      </g>
      <text x="430" y="168" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="900">{cells}/100</text>
      <text x="430" y="208" textAnchor="middle" fill="#059669" fontSize="30" fontWeight="900">= {(cells / 100).toFixed(2)}</text>
      <StatusPill x={320} y={42} text="pp. 53–54 — 10 Hundredths = 1 Tenth; 100 = 1 Whole" tone="teal" width={360} />
      <NoteFooter text="Each shaded square is 1/100 (0.01) of the whole 10×10 grid." y={346} />
    </LabCanvas>
  );
}

/* S10 — Wire Representation Converter */
export function Sim10WireConvert({ preset = 'w114' }) {
  const is114 = preset === 'w114';
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{is114 ? '1 + 1/10 + 4/100' : '2 + 3/10 + 6/100'}</text>
      <text x="320" y="192" textAnchor="middle" fill="#0284c7" fontSize="22" fontWeight="800">{is114 ? '= 1 + 14/100' : '= 2 + 36/100'}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="26" fontWeight="900">{is114 ? '= 114/100 = 1.14' : '= 236/100 = 2.36'}</text>
      <StatusPill x={320} y={42} text="pp. 54–55 — Three Exact Forms of One Wire Length" tone="teal" width={360} />
      <NoteFooter text="All three fractional/decimal expressions represent the exact same length." y={346} />
    </LabCanvas>
  );
}

/* S11 — Fractional Length Comparator */
export function Sim11FracCompare({ preset = 'g1' }) {
  const bars = preset === 'g1' ? [['3/100', 0.03], ['3/10', 0.3], ['33/100', 0.33]] : [['4/10', 0.4], ['45/100', 0.45]];
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <g transform="translate(132, 114)">
        {bars.map(([lbl, val], i) => (
          <g key={lbl} transform={`translate(0, ${i * 58})`}>
            <text x="-12" y="24" textAnchor="end" fill="#0f172a" fontSize="13.5" fontWeight="900">{lbl}</text>
            <rect x="0" y="6" width={val * 700} height="28" rx="6" fill={i === bars.length - 1 ? '#0f766e' : '#0284c7'} />
            <text x={val * 700 + 10} y="24" fill="#334155" fontSize="13" fontWeight="900">{val.toFixed(2)}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="pp. 55–56 — Why 3 Tenths (0.30) > 3 Hundredths (0.03)" tone="sky" width={368} />
      <NoteFooter text="Compare on the same scale — never compare numerators alone!" y={346} />
    </LabCanvas>
  );
}

/* S12 — Hundredths Addition & Difference */
export function Sim12HundredthsOps({ preset = 'add' }) {
  const map = {
    add: ['0.68 + 0.34', '= 1.02 (12h → 1t 2h; 10t → 1.0)'],
    rev: ['1.02 − 0.34', '= 0.68 (exact inverse!)'],
    c2: ['1.05 − 0.28', '= 0.77 (borrow across zero!)'],
  };
  const [eq, note] = map[preset] || map.add;
  return (
    <LabCanvas showBench={false}>
      <PeekBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="162" textAnchor="middle" fill="#0f172a" fontSize="32" fontWeight="900">{eq}</text>
      <text x="320" y="218" textAnchor="middle" fill="#059669" fontSize="18" fontWeight="900">{note}</text>
      <StatusPill x={320} y={42} text="pp. 56–58 — Carrying & Borrowing Across Hundredths" tone="emerald" width={368} />
      <NoteFooter text="Regrouping 10 hundredths ↔ 1 tenth keeps column values exact." y={346} />
    </LabCanvas>
  );
}
