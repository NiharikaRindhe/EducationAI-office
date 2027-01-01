// Class 7 Maths Part 2 Chapter 5 — Subgroups, Blind Timer, DNP, Mean Foot & Builders (S10–S16)
import { LabCanvas, StatBackdrop, StatusPill, NoteFooter, DotPlotSVG } from './DotPrimitives';
import {
  GRADE5_SEC1,
  GRADE5_SEC2_SUMMARY,
  MINUTE_ESTIMATES,
  PLAYERS_Q2,
  MANGO_MONTHS,
  DATE_PALMS,
  NEWBORN_WEIGHTS,
  STUDENT_HEIGHTS_17,
  POCKETS_Q1,
  SUMO_BALLET,
} from '../datasets';
import { statsSummary, fmtNum, sorted } from '../statsEngine';

/* S10 — Grade 5 Heights Whole vs Subgroups */
export function Sim10Grade5Subgroups({ preset = 'sec1' }) {
  if (preset === 'sec2') {
    return (
      <LabCanvas showBench={false}>
        <StatBackdrop />
        <g transform="translate(86, 100)">
          {[
            ['Section 2 Whole', GRADE5_SEC2_SUMMARY.whole.mean, GRADE5_SEC2_SUMMARY.whole.median, '#475569'],
            ['Section 2 Boys', GRADE5_SEC2_SUMMARY.boys.mean, GRADE5_SEC2_SUMMARY.boys.median, '#0284c7'],
            ['Section 2 Girls', GRADE5_SEC2_SUMMARY.girls.mean, GRADE5_SEC2_SUMMARY.girls.median, '#db2777'],
          ].map(([label, mu, med, col], i) => (
            <g key={label} transform={`translate(0, ${i * 64})`}>
              <rect x="0" y="0" width="468" height="48" rx="10" fill="#ffffff" stroke={col} strokeWidth="2" />
              <text x="18" y="29" fill={col} fontSize="13.5" fontWeight="900">{label}</text>
              <text x="450" y="29" textAnchor="end" fill="#0f172a" fontSize="14" fontWeight="900">Mean {mu} cm  •  Median {med} cm</text>
            </g>
          ))}
        </g>
        <StatusPill x={320} y={42} text="p. 113 Q6 — Section 2 Reverses Section 1 (Boys > Girls)!" tone="amber" width={376} />
        <NoteFooter text="In Sec 1 girls average taller (146.9 vs 142.9); in Sec 2 boys average taller (142.1 vs 140.1)." y={346} />
      </LabCanvas>
    );
  }
  const b = statsSummary(GRADE5_SEC1.boys);
  const g = statsSummary(GRADE5_SEC1.girls);
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <DotPlotSVG x={66} y={154} width={508} min={125} max={160} step={5} values={GRADE5_SEC1.boys} color="#0284c7" label={`Section 1 Boys (n=${b.n}, min=${b.min}, max=${b.max})`} mean={b.mean} median={b.median} dotR={4.2} />
      <DotPlotSVG x={66} y={266} width={508} min={125} max={160} step={5} values={GRADE5_SEC1.girls} color="#db2777" label={`Section 1 Girls (n=${g.n}, min=${g.min}, max=${g.max})`} mean={g.mean} median={g.median} dotR={4.2} />
      <StatusPill x={320} y={42} text="Girls Average Higher (146.9), Yet Tallest (158) & Shortest (128) Are Boys!" tone="teal" width={400} />
      <NoteFooter text="A higher group mean never guarantees every individual beats every member of the other group." y={346} />
    </LabCanvas>
  );
}

/* S11 — How Long Is a Minute? Groups A & B */
export function Sim11BlindMinute({ preset = 'both' }) {
  const a = statsSummary(MINUTE_ESTIMATES.groupA);
  const b = statsSummary(MINUTE_ESTIMATES.groupB);
  const toX = (v) => 64 + ((v - 40) / 32) * 512;
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      {preset === 'target' && <rect x={toX(57)} y="76" width={toX(63) - toX(57)} height="218" fill="#fef3c7" rx="8" />}
      <line x1={toX(60)} y1="76" x2={toX(60)} y2="294" stroke="#059669" strokeWidth="2.5" strokeDasharray="6 4" />
      <text x={toX(60)} y="308" textAnchor="middle" fill="#065f46" fontSize="10.5" fontWeight="900">60 s Target</text>
      <DotPlotSVG x={64} y={158} width={512} min={40} max={72} step={4} values={MINUTE_ESTIMATES.groupA} color="#0f766e" label={`Group A (n=${a.n}, range=${a.range} s)`} mean={a.mean} median={a.median} dotR={3.8} />
      <DotPlotSVG x={64} y={266} width={512} min={40} max={72} step={4} values={MINUTE_ESTIMATES.groupB} color="#7c3aed" label={`Group B (n=${b.n}, range=${b.range} s)`} mean={b.mean} median={b.median} dotR={3.8} />
      <StatusPill x={320} y={42} text="p. 110 — Blind 1-Minute Estimates: Group A vs Group B" tone="teal" width={348} />
      <NoteFooter text="Both mean and spread matter when judging accuracy around 60 s." y={346} />
    </LabCanvas>
  );
}

/* S12 — Zero vs Missing (DNP) & 407/10 Zero-Median Puzzle */
export function Sim12ZeroVsDnp({ preset = 'players' }) {
  if (preset === 'mango') {
    const all = statsSummary(MANGO_MONTHS);
    const active = statsSummary(MANGO_MONTHS.filter((v) => v > 0));
    return (
      <LabCanvas showBench={false}>
        <StatBackdrop />
        <g transform="translate(86, 102)">
          <rect x="0" y="0" width="468" height="72" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <text x="234" y="28" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="800">All 12 Calendar Months (includes seven 0s)</text>
          <text x="234" y="54" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{all.sum} ÷ 12 = {fmtNum(all.mean)} mangoes/month</text>
          <rect x="0" y="96" width="468" height="72" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          <text x="234" y="124" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="800">5 Bearing Months Only (Apr–Aug)</text>
          <text x="234" y="150" textAnchor="middle" fill="#059669" fontSize="20" fontWeight="900">{active.sum} ÷ 5 = {fmtNum(active.mean)} mangoes/bearing month</text>
        </g>
        <StatusPill x={320} y={42} text="Sita’s Mango Tree — Context Changes the Denominator!" tone="emerald" width={356} />
        <NoteFooter text="Both statements are valid as long as you state which denominator (12 vs 5) is used." y={346} />
      </LabCanvas>
    );
  }
  if (preset === 'zeroMed') {
    const scores = [0, 0, 0, 0, 0, 0, 48, 62, 78, 95, 105];
    const s = statsSummary(scores);
    return (
      <LabCanvas showBench={false}>
        <StatBackdrop />
        <g transform="translate(56, 118)">
          {scores.map((v, i) => (
            <g key={i} transform={`translate(${i * 48}, 0)`}>
              <rect x="0" y="0" width="42" height="58" rx="8" fill={i === 5 ? '#fef3c7' : v === 0 ? '#fee2e2' : '#ccfbf1'} stroke={i === 5 ? '#d97706' : '#0f172a'} strokeWidth={i === 5 ? 2.5 : 1.2} />
              <text x="21" y="34" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="900">{v}</text>
              <text x="21" y="76" textAnchor="middle" fill="#64748b" fontSize="9.5" fontWeight="800">#{i + 1}</text>
            </g>
          ))}
        </g>
        <text x="320" y="250" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">Batsmen = {s.sum}  +  Extras = 19  →  Team Total = 407 / 10!</text>
        <text x="320" y="284" textAnchor="middle" fill="#b45309" fontSize="15" fontWeight="900">6th (Middle) Value = MEDIAN = 0!</text>
        <StatusPill x={320} y={42} text="p. 111 Puzzle — Can a 407/10 Team Score Have Median 0?" tone="amber" width={360} />
        <NoteFooter text="Yes! Six ducks occupy sorted positions 1–6, forcing the middle (6th) score to be 0." y={346} />
      </LabCanvas>
    );
  }
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(64, 88)">
        {[
          ['Player A', PLAYERS_Q2.A, '4 played (14, 16, 10, 10)', '#0f766e'],
          ['Player B', PLAYERS_Q2.B, '4 played — real 0 KEPT! (0, 8, 6, 4)', '#d97706'],
          ['Player C', PLAYERS_Q2.C, '3 played — DNP skipped! (8, 11, —, 13)', '#0284c7'],
        ].map(([name, arr, note, col], i) => {
          const s = statsSummary(arr);
          return (
            <g key={name} transform={`translate(0, ${i * 74})`}>
              <rect x="0" y="0" width="512" height="60" rx="12" fill="#ffffff" stroke={col} strokeWidth="2" />
              <text x="18" y="25" fill={col} fontSize="13.5" fontWeight="900">{name}</text>
              <text x="18" y="45" fill="#475569" fontSize="10.5" fontWeight="700">{note}</text>
              <text x="494" y="36" textAnchor="end" fill="#0f172a" fontSize="16" fontWeight="900">{s.sum} ÷ {s.n} = {fmtNum(s.mean)}</text>
            </g>
          );
        })}
      </g>
      <StatusPill x={320} y={42} text="p. 129 Q2 — Player A Wins (12.5), C = 10.67, B = 4.5!" tone="teal" width={360} />
      <NoteFooter text="Never drop a genuine 0 from n, and never count a DNP (—) as a played game!" y={346} />
    </LabCanvas>
  );
}

/* S13 — A Mean Foot (16-Person Rod) */
const FEET_16 = [23, 25, 27, 22, 26, 28, 24, 25, 29, 26, 23, 27, 24, 28, 25, 26];
export function Sim13MeanFoot({ preset = 'raw' }) {
  const s = statsSummary(FEET_16);
  const scale = 520 / s.sum;
  let x = 60;
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <text x="320" y="128" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">
        {preset === 'raw' ? '16 Unequal Adult Feet Laid Toe-to-Heel' : 'Same Rod Sliced into 16 Equal Mean Feet'}
      </text>
      {FEET_16.map((f, i) => {
        const w = (preset === 'sliced' ? s.mean : f) * scale;
        const curX = x;
        x += w;
        return (
          <g key={i}>
            <rect x={curX} y="152" width={Math.max(1, w - 1)} height="46" rx="3" fill={i % 2 === 0 ? '#0f766e' : '#14b8a6'} stroke="#ffffff" strokeWidth="1" />
            <text x={curX + w / 2} y="180" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="900">
              {preset === 'sliced' ? fmtNum(s.mean, 1) : f}
            </text>
          </g>
        );
      })}
      <text x="320" y="246" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="900">
        Total Rod = {s.sum} cm  ÷  16  =  {fmtNum(s.mean)} cm per foot
      </text>
      <StatusPill x={320} y={42} text="p. 112 — Historical 16-Foot Rod = Arithmetic Mean!" tone="teal" width={348} />
      <NoteFooter text="Slicing preserves total length while making every segment identical." y={346} />
    </LabCanvas>
  );
}

/* S14 — Date-Palm Trees Dot-Plot Builder */
export function Sim14DatePalms({ preset = 'zoom' }) {
  const s = statsSummary(DATE_PALMS);
  const below = DATE_PALMS.filter((v) => v < s.mean).length;
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <DotPlotSVG
        x={60}
        y={224}
        width={520}
        min={preset === 'full' ? 0 : 40}
        max={preset === 'full' ? 80 : 70}
        step={preset === 'full' ? 10 : 5}
        values={DATE_PALMS}
        color="#0f766e"
        label={`29 Date-Palm Heights in feet (sum=${s.sum}, range=${s.range})`}
        mean={s.mean}
        median={s.median}
        dotR={4.2}
      />
      <text x="320" y="288" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="900">
        Assumed Mean: 55 + (26 ÷ 29) = {fmtNum(s.mean)} ft  •  {below} trees shorter than mean!
      </text>
      <StatusPill x={320} y={42} text={`p. 112 Q3 — Mean ${fmtNum(s.mean)} ft, Median ${s.median} ft`} tone="emerald" width={320} />
      <NoteFooter text="Compare the full 0–80 ft view with the zoomed 40–70 ft view to see clustering." y={346} />
    </LabCanvas>
  );
}

/* S15 — Newborns & 17-Student Median Split */
export function Sim15NewbornsSplit({ preset = 'split', values = {} }) {
  if (preset === 'newborn') {
    const b = statsSummary(NEWBORN_WEIGHTS.boys);
    const g = statsSummary(NEWBORN_WEIGHTS.girls);
    return (
      <LabCanvas showBench={false}>
        <StatBackdrop />
        <DotPlotSVG x={70} y={154} width={500} min={2.0} max={4.5} step={0.5} values={NEWBORN_WEIGHTS.boys} color="#0284c7" label={`Newborn Boys (n=${b.n}, kg)`} mean={b.mean} median={b.median} />
        <DotPlotSVG x={70} y={266} width={500} min={2.0} max={4.5} step={0.5} values={NEWBORN_WEIGHTS.girls} color="#db2777" label={`Newborn Girls (n=${g.n}, kg)`} mean={g.mean} median={g.median} />
        <StatusPill x={320} y={42} text={`p. 113 Q5 — Boys Avg ${fmtNum(b.mean)} kg vs Girls Avg ${fmtNum(g.mean)} kg`} tone="sky" width={356} />
        <NoteFooter text="Decimal dot plots cleanly compare small continuous measurements like birth weight." y={346} />
      </LabCanvas>
    );
  }
  const cut = values.cut ?? 115;
  const lt = STUDENT_HEIGHTS_17.filter((v) => v < cut).length;
  const eq = STUDENT_HEIGHTS_17.filter((v) => v === cut).length;
  const gt = STUDENT_HEIGHTS_17.filter((v) => v > cut).length;
  const toX = (v) => 64 + ((v - 100) / 26) * 512;
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <DotPlotSVG x={64} y={214} width={512} min={100} max={126} step={2} values={STUDENT_HEIGHTS_17} color="#0f766e" label="17 Student Heights (cm) — Median = 115 cm (≈ Age 6–7 in India Table)" dotR={4.5} highlightVal={cut} />
      <line x1={toX(cut)} y1="120" x2={toX(cut)} y2="230" stroke="#e11d48" strokeWidth="2.4" strokeDasharray="5 3" />
      <text x="320" y="286" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="900">
        &lt; {cut} cm: {lt}   •   = {cut} cm: {eq} tied   •   &gt; {cut} cm: {gt}
      </text>
      <StatusPill x={320} y={42} text={`Divider at ${cut} cm — Watch the 5 Ties at 115 cm!`} tone="rose" width={344} />
      <NoteFooter text={`Sorted 17 heights: [${sorted(STUDENT_HEIGHTS_17).slice(0, 8).join(', ')} | 115 | ...]`} y={346} />
    </LabCanvas>
  );
}

/* S16 — Pockets Dot Plot & Sumo vs Ballet Ratio */
export function Sim16PocketsSumo({ preset = 'pockets' }) {
  if (preset === 'sumo') {
    const su = statsSummary(SUMO_BALLET.sumo);
    const ba = statsSummary(SUMO_BALLET.ballet);
    const ratio = su.mean / ba.mean;
    return (
      <LabCanvas showBench={false}>
        <StatBackdrop />
        <g transform="translate(80, 114)">
          <text x="0" y="20" fill="#0f172a" fontSize="13" fontWeight="900">Mean Sumo Wrestler ({su.n}): {fmtNum(su.mean)} kg</text>
          <rect x="0" y="32" width="460" height="36" rx="8" fill="#0f766e" />
          <text x="0" y="106" fill="#0f172a" fontSize="13" fontWeight="900">Mean Ballet Dancer ({ba.n}): {fmtNum(ba.mean)} kg</text>
          <rect x="0" y="118" width={(ba.mean / su.mean) * 460} height="36" rx="8" fill="#db2777" />
          <text x="240" y="196" textAnchor="middle" fill="#b45309" fontSize="18" fontWeight="900">
            Ratio = {fmtNum(su.mean)} ÷ {fmtNum(ba.mean)} ≈ {fmtNum(ratio)}× heavier!
          </text>
        </g>
        <StatusPill x={320} y={42} text="p. 113 Q7 — About 6 Ballet Dancers Match 1 Sumo Wrestler" tone="amber" width={368} />
        <NoteFooter text="Exact sums: Sumo 1201.9 ÷ 5 = 240.38 kg • Ballet 254.5 ÷ 6 = 42.42 kg." y={346} />
      </LabCanvas>
    );
  }
  const b = statsSummary(POCKETS_Q1.boys);
  const g = statsSummary(POCKETS_Q1.girls);
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <DotPlotSVG x={70} y={150} width={500} min={0} max={7} step={1} values={POCKETS_Q1.boys} color="#0284c7" label={`Boys Pockets (n=${b.n}, range=${b.range})`} mean={b.mean} median={b.median} />
      <DotPlotSVG x={70} y={248} width={500} min={0} max={7} step={1} values={POCKETS_Q1.girls} color="#db2777" label={`Girls Pockets (n=${g.n}, range=${g.range})`} mean={g.mean} median={g.median} />
      <text x="320" y="302" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="900">
        (a) Boys vary more: FALSE (4&lt;6)  •  (b) Boys Med &gt; Girls: TRUE (5&gt;4)  •  (c) Girls Mean &gt; Boys: FALSE  •  (d) Max: TIE (7)
      </text>
      <StatusPill x={320} y={42} text="p. 129 Q1 — Evaluating Pocket Dot-Plot Statements" tone="sky" width={356} />
      <NoteFooter text="Range measures variability; median splits the sorted middle; check exact ties!" y={346} />
    </LabCanvas>
  );
}
