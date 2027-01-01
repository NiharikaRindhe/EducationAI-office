// Class 7 Maths Part 2 Chapter 5 — Questions, Means, Dot Plots, Outliers & Skewness (S01–S09)
import { LabCanvas, StatBackdrop, StatusPill, NoteFooter, DotPlotSVG } from './DotPrimitives';
import {
  CRICKET_S1,
  CRICKET_S2,
  FAIR_SHARE_PRESETS,
  RACE_100M,
  SCHOOL_ENROLMENT,
  ONIONS,
  FAMILY_HEIGHTS,
  BOOKWORM_STORIES,
  NEWSPAPER_PAGES,
} from '../datasets';
import { statsSummary, skewnessLabel, fmtNum } from '../statsEngine';

/* S01 — Statistical vs Non-Statistical Question Sorter */
const STAT_CARDS = [
  { q: '(b) How old are the dogs on this street?', type: 'stat', why: 'Ages vary across dogs → collect data.' },
  { q: '(c) What fraction of class likes hill walks?', type: 'stat', why: 'Responses vary across students.' },
  { q: '(e) Approx. how many bricks in this wall?', type: 'stat', why: 'Estimation / sampling varies.' },
  { q: '(g) Rainfall pattern in Barmer last year?', type: 'stat', why: 'Daily rainfall varies over time.' },
  { q: '(a) Price of a tennis ball in India?', type: 'nonstat', why: 'Borderline: fixed sticker price or brand-dependent.' },
  { q: '(d) Do you like reading?', type: 'nonstat', why: 'One person’s yes/no — no group variability.' },
  { q: '(f) Who was the best bowler yesterday?', type: 'nonstat', why: 'Subjective opinion unless defined by a metric.' },
];

export function Sim01StatSort({ preset = 'all' }) {
  const shown = preset === 'all' ? STAT_CARDS : STAT_CARDS.filter((c) => c.type === preset);
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(46, 74)">
        {shown.map((card, i) => {
          const isStat = card.type === 'stat';
          const y = i * 36;
          return (
            <g key={card.q} transform={`translate(0, ${y})`}>
              <rect x="0" y="0" width="548" height="30" rx="8" fill={isStat ? '#ecfdf5' : '#fff1f2'} stroke={isStat ? '#10b981' : '#f43f5e'} strokeWidth="1.5" />
              <rect x="8" y="6" width="58" height="18" rx="9" fill={isStat ? '#059669' : '#e11d48'} />
              <text x="37" y="18.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="800">
                {isStat ? 'DATA' : 'NO DATA'}
              </text>
              <text x="76" y="19" fill="#0f172a" fontSize="10.5" fontWeight="800">{card.q}</text>
              <text x="538" y="19" textAnchor="end" fill="#475569" fontSize="9" fontWeight="700">{card.why}</text>
            </g>
          );
        })}
      </g>
      <StatusPill x={320} y={42} text="p. 98 Math Talk — Statistical vs Non-Statistical Questions" tone="teal" width={360} />
      <NoteFooter text="Statistical questions expect variability across a group and need data collection." y={346} />
    </LabCanvas>
  );
}

/* S02 — Cricket Series 1 Comparator */
export function Sim02CricketS1({ preset = 'all' }) {
  const s = statsSummary(CRICKET_S1.shubman);
  const y = statsSummary(CRICKET_S1.yashasvi);
  const maxRun = 100;
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(64, 92)">
        {CRICKET_S1.shubman.map((val, i) => {
          const yVal = CRICKET_S1.yashasvi[i];
          const gx = i * 116 + 30;
          return (
            <g key={i}>
              <rect x={gx} y={136 - (val / maxRun) * 116} width="30" height={Math.max(4, (val / maxRun) * 116)} rx="4" fill="#0f766e" />
              <text x={gx + 15} y={130 - (val / maxRun) * 116} textAnchor="middle" fill="#0f766e" fontSize="10" fontWeight="900">{val}</text>
              <rect x={gx + 34} y={136 - (yVal / maxRun) * 116} width="30" height={Math.max(4, (yVal / maxRun) * 116)} rx="4" fill="#f59e0b" />
              <text x={gx + 49} y={130 - (yVal / maxRun) * 116} textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="900">{yVal}</text>
              <text x={gx + 32} y={154} textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="800">Match {i + 1}</text>
            </g>
          );
        })}
        <line x1="0" y1="136" x2="512" y2="136" stroke="#475569" strokeWidth="2" />
      </g>
      <g transform="translate(64, 266)">
        <rect x="0" y="0" width="246" height="50" rx="10" fill="#ecfdf5" stroke="#0f766e" strokeWidth="1.8" />
        <text x="123" y="20" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="900">Shubman (teal)</text>
        <text x="123" y="38" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="800">
          {preset === 'range' ? `Min 0 • Max 90 • Range ${s.range}` : `Max ${s.max} • Total ${s.sum} • Mean ${fmtNum(s.mean)}`}
        </text>
        <rect x="266" y="0" width="246" height="50" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.8" />
        <text x="389" y="20" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="900">Yashasvi (amber)</text>
        <text x="389" y="38" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="800">
          {preset === 'range' ? `Min 18 • Max 67 • Range ${y.range} ✓` : `Max ${y.max} • Total ${y.sum} ✓ • Mean ${fmtNum(y.mean)}`}
        </text>
      </g>
      <StatusPill x={320} y={42} text={preset === 'peak' ? 'Peak: Shubman (90) vs Total: Yashasvi (175)' : preset === 'range' ? 'Consistency: Yashasvi Range 49 < Shubman 90!' : 'Series 1 — Multi-Metric Cricket Comparison'} tone="teal" width={356} />
      <NoteFooter text="Different summary numbers highlight different strengths: peak vs total vs consistency." y={346} />
    </LabCanvas>
  );
}

/* S03 — Cricket Series 2 (Unequal Matches & Mean) */
export function Sim03CricketS2({ preset = 'mean' }) {
  const s = statsSummary(CRICKET_S2.shubman);
  const y = statsSummary(CRICKET_S2.yashasvi);
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(62, 84)">
        <rect x="0" y="0" width="516" height="72" rx="12" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2" />
        <text x="18" y="26" fill="#0f766e" fontSize="12.5" fontWeight="900">Shubman ({s.n} matches)</text>
        {CRICKET_S2.shubman.map((r, i) => (
          <g key={i} transform={`translate(${18 + i * 54}, 34)`}>
            <rect x="0" y="0" width="44" height="28" rx="6" fill="#0f766e" />
            <text x="22" y="18.5" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">{r}</text>
          </g>
        ))}
        <text x="500" y="34" textAnchor="end" fill="#0f172a" fontSize="15" fontWeight="900">
          {preset === 'mean' ? `${s.sum} ÷ ${s.n} = ${fmtNum(s.mean)}` : `Total = ${s.sum} runs`}
        </text>
        <text x="500" y="56" textAnchor="end" fill="#be123c" fontSize="9.5" fontWeight="800">
          Exact mean = 22 (p. 99 prints 21 typo!)
        </text>

        <rect x="0" y="92" width="516" height="72" rx="12" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
        <text x="18" y="118" fill="#b45309" fontSize="12.5" fontWeight="900">Yashasvi ({y.n} matches, 1 DNP)</text>
        {CRICKET_S2.yashasvi.map((r, i) => (
          <g key={i} transform={`translate(${18 + i * 54}, 126)`}>
            <rect x="0" y="0" width="44" height="28" rx="6" fill={r === null ? '#e2e8f0' : '#f59e0b'} stroke={r === null ? '#94a3b8' : 'none'} strokeDasharray={r === null ? '3 2' : 'none'} />
            <text x="22" y="18.5" textAnchor="middle" fill={r === null ? '#64748b' : '#ffffff'} fontSize="12" fontWeight="900">{r === null ? 'DNP' : r}</text>
          </g>
        ))}
        <text x="500" y="128" textAnchor="end" fill="#0f172a" fontSize="15" fontWeight="900">
          {preset === 'mean' ? `${y.sum} ÷ ${y.n} = ${fmtNum(y.mean)} ✓` : `Total = ${y.sum} runs`}
        </text>
        <text x="500" y="150" textAnchor="end" fill="#065f46" fontSize="9.5" fontWeight="800">
          DNP excluded from denominator!
        </text>
      </g>
      <rect x="86" y="274" width="468" height="40" rx="10" fill={preset === 'mean' ? '#ecfdf5' : '#fef3c7'} stroke={preset === 'mean' ? '#10b981' : '#f59e0b'} strokeWidth="1.8" />
      <text x="320" y="299" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="900">
        {preset === 'mean' ? 'Fair Comparison: Yashasvi leads 24.0 vs 22.0 runs/match!' : 'Raw Total Misleads: Shubman played 1 extra match (5 vs 4)!'}
      </text>
      <StatusPill x={320} y={42} text="p. 99 Series 2 — Why Mean Beats Total for Unequal Counts" tone="amber" width={368} />
      <NoteFooter text="Discloses NCERT p. 99 printed typo (110 ÷ 5 = 21 → true exact value is 22)." y={346} />
    </LabCanvas>
  );
}

/* S04 — Fair-Share Guava Leveller */
export function Sim04FairShare({ preset = 'shreyas', values = {} }) {
  const data = FAIR_SHARE_PRESETS[preset] || FAIR_SHARE_PRESETS.shreyas;
  const s = statsSummary(data.values);
  const t = (values.level ?? 0) / 100;
  const colW = Math.min(54, 420 / data.values.length);
  const gap = 12;
  const totalW = data.values.length * (colW + gap) - gap;
  const ox = 320 - totalW / 2;
  const baseY = 266;
  const unitH = 15;
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <line x1="60" y1={baseY - s.mean * unitH} x2="580" y2={baseY - s.mean * unitH} stroke="#e11d48" strokeWidth="2" strokeDasharray="6 4" />
      <text x="580" y={baseY - s.mean * unitH - 6} textAnchor="end" fill="#be123c" fontSize="10.5" fontWeight="900">Mean = {fmtNum(s.mean)}</text>
      {data.values.map((raw, i) => {
        const cur = raw + (s.mean - raw) * t;
        const h = cur * unitH;
        return (
          <g key={i}>
            <rect x={ox + i * (colW + gap)} y={baseY - h} width={colW} height={h} rx="6" fill={t > 0.9 ? '#10b981' : '#0f766e'} stroke="#0f172a" strokeWidth="1" />
            <text x={ox + i * (colW + gap) + colW / 2} y={baseY - h - 7} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="900">
              {fmtNum(cur, 1)}
            </text>
            <text x={ox + i * (colW + gap) + colW / 2} y={baseY + 18} textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="800">#{i + 1}</text>
          </g>
        );
      })}
      <line x1="60" y1={baseY} x2="580" y2={baseY} stroke="#475569" strokeWidth="2" />
      <text x="320" y="308" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="900">
        Sum = {s.sum}  ÷  Count = {s.n}  →  Fair Share (Mean) = {fmtNum(s.mean)}
      </text>
      <StatusPill x={320} y={42} text={`${data.label} — Samamiti / Equal-Share Levelling`} tone="emerald" width={348} />
      <NoteFooter text="Slide Level Progress to 100% to pour tall stacks into short ones equally." y={346} />
    </LabCanvas>
  );
}

/* S05 — 100 m Race Time & School Enrolment Mean */
export function Sim05RaceSchool({ preset = 'race' }) {
  if (preset === 'school') {
    const s = statsSummary(SCHOOL_ENROLMENT.values);
    return (
      <LabCanvas showBench={false}>
        <StatBackdrop />
        <g transform="translate(80, 96)">
          {SCHOOL_ENROLMENT.values.map((v, i) => {
            const h = (v / 2300) * 140;
            return (
              <g key={i} transform={`translate(${i * 80}, 0)`}>
                <rect x="8" y={150 - h} width="52" height={h} rx="6" fill="#0284c7" />
                <text x="34" y={143 - h} textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="900">{v}</text>
                <text x="34" y="168" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="800">{SCHOOL_ENROLMENT.years[i]}</text>
              </g>
            );
          })}
          <line x1="0" y1={150 - (s.mean / 2300) * 140} x2="480" y2={150 - (s.mean / 2300) * 140} stroke="#e11d48" strokeWidth="2.2" strokeDasharray="6 4" />
          <text x="480" y={144 - (s.mean / 2300) * 140} textAnchor="end" fill="#be123c" fontSize="10.5" fontWeight="900">Mean = {s.mean}</text>
          <line x1="0" y1="150" x2="480" y2="150" stroke="#475569" strokeWidth="2" />
        </g>
        <text x="320" y="300" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">Total = {s.sum.toLocaleString('en-IN')} ÷ 6 years = {s.mean.toLocaleString('en-IN')} students/yr</text>
        <StatusPill x={320} y={42} text="p. 101 Q5 — 6-Year School Enrolment Mean" tone="sky" width={320} />
        <NoteFooter text="Exact integer sum 11,154 divides evenly by 6 → 1,859 students/year." y={346} />
      </LabCanvas>
    );
  }
  const nk = statsSummary(RACE_100M.nikhil);
  const sn = statsSummary(RACE_100M.sunil);
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <DotPlotSVG x={70} y={154} width={500} min={15} max={21} step={1} values={RACE_100M.nikhil} color="#0f766e" label={`Nikhil (sum ${nk.sum} s, range ${nk.range} s)`} mean={nk.mean} />
      <DotPlotSVG x={70} y={266} width={500} min={15} max={21} step={1} values={RACE_100M.sunil} color="#f59e0b" label={`Sunil (sum ${sn.sum} s, range ${sn.range} s)`} mean={sn.mean} />
      <StatusPill x={320} y={42} text="p. 101 Q4 — Both Runners Tie at 122 ÷ 7 ≈ 17.43 s!" tone="teal" width={348} />
      <NoteFooter text="For race times lower is faster — Nikhil is slightly more consistent (range 3 vs 4 s)." y={346} />
    </LabCanvas>
  );
}

/* S06 — Know Your Onions Dot Plot Lab */
export function Sim06OnionsDot({ preset = 'both' }) {
  const yh = statsSummary(ONIONS.yahapur);
  const wh = statsSummary(ONIONS.wahapur);
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      {preset === 'range' && (
        <>
          <rect x={70 + ((yh.min - 15) / 50) * 500} y="138" width={((yh.max - yh.min) / 50) * 500} height="16" rx="4" fill="#ccfbf1" />
          <rect x={70 + ((wh.min - 15) / 50) * 500} y="250" width={((wh.max - wh.min) / 50) * 500} height="16" rx="4" fill="#fef3c7" />
        </>
      )}
      <DotPlotSVG x={70} y={154} width={500} min={15} max={65} step={5} values={ONIONS.yahapur} color="#0f766e" label={`Yahapur Onion Prices ₹/kg (sum ${yh.sum}, range ${yh.range})`} mean={yh.mean} median={yh.median} />
      <DotPlotSVG x={70} y={266} width={500} min={15} max={65} step={5} values={ONIONS.wahapur} color="#d97706" label={`Wahapur Onion Prices ₹/kg (sum ${wh.sum}, range ${wh.range})`} mean={wh.mean} median={wh.median} />
      <StatusPill x={320} y={42} text="pp. 101–104 — Yahapur (₹38.17) vs Wahapur (₹37.50) Dot Plots" tone="teal" width={376} />
      <NoteFooter text="Wahapur has the wider spread (₹60 − ₹17 = ₹43 vs Yahapur ₹59 − ₹24 = ₹35)." y={346} />
    </LabCanvas>
  );
}

/* S07 — Family Heights Outlier & Median */
export function Sim07FamilyHeights({ preset = 'with', values = {} }) {
  const child = values.child ?? 118;
  const poovizhi = preset === 'without' ? FAMILY_HEIGHTS.poovizhi.filter((v) => v !== 118) : FAMILY_HEIGHTS.poovizhi.map((v) => (v === 118 ? child : v));
  const yS = statsSummary(FAMILY_HEIGHTS.yaangba);
  const pS = statsSummary(poovizhi);
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <DotPlotSVG x={70} y={154} width={500} min={110} max={180} step={10} values={FAMILY_HEIGHTS.yaangba} color="#0284c7" label={`Yaangba's Family (n=${yS.n})`} mean={yS.mean} median={yS.median} />
      <DotPlotSVG x={70} y={266} width={500} min={110} max={180} step={10} values={poovizhi} color="#d97706" label={`Poovizhi's Family (n=${pS.n}${preset === 'without' ? ', outlier excluded' : ''})`} mean={pS.mean} median={pS.median} highlightVal={preset === 'with' ? child : null} />
      <StatusPill x={320} y={42} text={`Poovizhi Mean = ${fmtNum(pS.mean)} cm  vs  Median = ${fmtNum(pS.median)} cm`} tone="amber" width={356} />
      <NoteFooter text="Exclude 118 cm (or drag child height upward) to watch mean leap toward 170+!" y={346} />
    </LabCanvas>
  );
}

/* S08 — Bookworm Stories High-Outlier Plot */
export function Sim08Bookworm({ preset = 'with' }) {
  const arr = preset === 'without' ? BOOKWORM_STORIES.filter((v) => v !== 40) : BOOKWORM_STORIES;
  const s = statsSummary(arr);
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <DotPlotSVG x={64} y={214} width={512} min={0} max={42} step={6} values={arr} color="#0f766e" label={`Bookworm Short Stories Read (n=${s.n}, sum=${s.sum})`} mean={s.mean} median={s.median} highlightVal={preset === 'with' ? 40 : null} />
      <text x="320" y="286" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">
        Mean = {fmtNum(s.mean)}   •   Median = {fmtNum(s.median)}   •   {skewnessLabel(s.mean, s.median)}
      </text>
      <StatusPill x={320} y={42} text={preset === 'with' ? 'High Outlier (40) Drags Mean Right Above Median (6)!' : 'Without Outlier 40: Mean Drops Close to Median!'} tone={preset === 'with' ? 'rose' : 'emerald'} width={376} />
      <NoteFooter text="p. 107 verbatim 15 slips: [0,0,1,2,3,5,5,6,7,8,8,10,12,15,40]." y={346} />
    </LabCanvas>
  );
}

/* S09 — Newspaper Pages & Dual-Outlier Skew */
export function Sim09NewspaperSkew({ preset = 'news' }) {
  const datasets = {
    news: { title: 'Newspaper Pages (p. 108)', arr: NEWSPAPER_PAGES },
    low: { title: 'With Low Outlier (2)', arr: [2, ...NEWSPAPER_PAGES] },
    high: { title: 'With High Outlier (40)', arr: [...NEWSPAPER_PAGES, 40] },
    dual: { title: 'Balanced Dual Outliers (2 & 34)', arr: [2, ...NEWSPAPER_PAGES, 34] },
  };
  const { title, arr } = datasets[preset] || datasets.news;
  const s = statsSummary(arr);
  const toX = (v) => 64 + (v / 42) * 512;
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <rect x={toX(s.min)} y="198" width={toX(s.max) - toX(s.min)} height="18" rx="4" fill="#e0f2fe" />
      <DotPlotSVG x={64} y={214} width={512} min={0} max={42} step={6} values={arr} color="#0284c7" label={`${title} — Shaded [min, max] = [${s.min}, ${s.max}]`} mean={s.mean} median={s.median} />
      <rect x="96" y="264" width="448" height="44" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="320" y="291" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="900">
        Mean {fmtNum(s.mean)}  •  Median {fmtNum(s.median)}  •  {skewnessLabel(s.mean, s.median, 0.5)}
      </text>
      <StatusPill x={320} y={42} text="Mean & Median Always Lie Inside [min, max]!" tone="sky" width={340} />
      <NoteFooter text="Opposite outliers pull in opposite directions and can offset each other." y={346} />
    </LabCanvas>
  );
}
