// Class 7 Maths Part 2 Chapter 5 — Accessible Clustered Column & Bar Graphs (S17–S24)
import { LabCanvas, StatBackdrop, StatusPill, NoteFooter, BarPatternsDefs } from './DotPrimitives';
import {
  MONTHS,
  MONTH_DAYS,
  ONIONS,
  ROCKET_LAUNCHES,
  DAYLIGHT_DAILY_HRS,
  CRICKET_OVERS,
  ANIMAL_SPEEDS,
  SUPERPOWERS,
  JODHPUR_TEMPS,
  EV_DATA,
} from '../datasets';

/* S17 — Clustered Column Graph Combiner (Onions) */
export function Sim17OnionsClustered({ preset = 'color' }) {
  const bw = preset === 'bw';
  const yFill = bw ? 'url(#patBwDiag)' : 'url(#patDiag)';
  const wFill = bw ? 'url(#patBwDots)' : 'url(#patDots)';
  return (
    <LabCanvas showBench={false}>
      <BarPatternsDefs />
      <StatBackdrop />
      <g transform="translate(56, 86)">
        {[0, 20, 40, 60].map((tick) => {
          const gy = 176 - (tick / 65) * 160;
          return (
            <g key={tick}>
              <line x1="0" y1={gy} x2="528" y2={gy} stroke="#e2e8f0" strokeWidth="1" />
              <text x="-8" y={gy + 4} textAnchor="end" fill="#64748b" fontSize="9.5" fontWeight="700">{tick}</text>
            </g>
          );
        })}
        {MONTHS.map((m, i) => {
          const gx = i * 43 + 10;
          const yh = (ONIONS.yahapur[i] / 65) * 160;
          const wh = (ONIONS.wahapur[i] / 65) * 160;
          return (
            <g key={m}>
              <rect x={gx} y={176 - yh} width="15" height={yh} fill={yFill} stroke="#0f172a" strokeWidth="0.7" />
              <rect x={gx + 17} y={176 - wh} width="15" height={wh} fill={wFill} stroke="#0f172a" strokeWidth="0.7" />
              <text x={gx + 16} y="191" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="800">{m}</text>
            </g>
          );
        })}
        <line x1="0" y1="176" x2="528" y2="176" stroke="#475569" strokeWidth="2" />
      </g>
      <g transform="translate(185, 294)">
        <rect x="0" y="0" width="16" height="12" fill={yFill} stroke="#0f172a" strokeWidth="0.8" />
        <text x="22" y="10" fill="#0f172a" fontSize="11" fontWeight="800">Yahapur</text>
        <rect x="112" y="0" width="16" height="12" fill={wFill} stroke="#0f172a" strokeWidth="0.8" />
        <text x="134" y="10" fill="#0f172a" fontSize="11" fontWeight="800">Wahapur (₹/kg)</text>
      </g>
      <StatusPill x={320} y={42} text={bw ? 'Greyscale Print Mode — Hatching Keeps Both Series Clear!' : 'pp. 114–115 — Accessible Clustered Onion Column Chart'} tone="teal" width={368} />
      <NoteFooter text="Pairing colours with diagonal/dotted SVG patterns supports colourblind & B/W print reading." y={346} />
    </LabCanvas>
  );
}

/* S18 — Rocket Launches 2-Step Graph Reader */
export function Sim18Rockets({ preset = 'all' }) {
  const rows = preset === 'growth' ? ROCKET_LAUNCHES.filter((r) => r.y2023 > r.y2021) : ROCKET_LAUNCHES;
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(116, 78)">
        {[0, 20, 40, 60, 80, 100].map((v) => (
          <g key={v}>
            <line x1={(v / 100) * 440} y1="0" x2={(v / 100) * 440} y2={rows.length * 32} stroke="#e2e8f0" strokeWidth="1" />
            <text x={(v / 100) * 440} y={rows.length * 32 + 14} textAnchor="middle" fill="#64748b" fontSize="9.5" fontWeight="700">{v}</text>
          </g>
        ))}
        {rows.map((r, i) => {
          const gy = i * 32 + 4;
          return (
            <g key={r.org}>
              <text x="-10" y={gy + 15} textAnchor="end" fill="#0f172a" fontSize="10.5" fontWeight="800">{r.org}</text>
              <rect x="0" y={gy} width={(r.y2021 / 100) * 440} height="7" fill="#94a3b8" rx="2" />
              <rect x="0" y={gy + 8} width={(r.y2022 / 100) * 440} height="7" fill="#0284c7" rx="2" />
              <rect x="0" y={gy + 16} width={(r.y2023 / 100) * 440} height="7" fill="#0f766e" rx="2" />
            </g>
          );
        })}
      </g>
      <text x="320" y="318" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="800">■ 2021 (grey)   ■ 2022 (blue)   ■ 2023 (teal) — approx. chart reads</text>
      <StatusPill x={320} y={42} text="pp. 115–118 — Horizontal Triple-Bar Rocket Launches" tone="sky" width={356} />
      <NoteFooter text="Values digitized from artwork are approximate. Notice SpaceX & ISRO steady growth!" y={346} />
    </LabCanvas>
  );
}

/* S19 — Helsinki vs Wellington Daylight Cycles */
export function Sim19Daylight({ preset = 'daily', values = {} }) {
  const sel = (values.month ?? 6) - 1;
  const isDaily = preset === 'daily';
  const maxVal = isDaily ? 24 : 600;
  const hel = DAYLIGHT_DAILY_HRS.helsinki.map((d, i) => (isDaily ? d : Math.round(d * MONTH_DAYS[i])));
  const wel = DAYLIGHT_DAILY_HRS.wellington.map((d, i) => (isDaily ? d : Math.round(d * MONTH_DAYS[i])));
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(56, 86)">
        {MONTHS.map((m, i) => {
          const gx = i * 43 + 8;
          const isSel = i === sel;
          const hh = (hel[i] / maxVal) * 162;
          const wh = (wel[i] / maxVal) * 162;
          return (
            <g key={m}>
              {isSel && <rect x={gx - 3} y="0" width="40" height="174" fill="#fef3c7" rx="4" />}
              <rect x={gx} y={172 - hh} width="15" height={hh} fill="#0284c7" rx="2" />
              <rect x={gx + 17} y={172 - wh} width="15" height={wh} fill="#f59e0b" rx="2" />
              <text x={gx + 16} y="187" textAnchor="middle" fill={isSel ? '#b45309' : '#334155'} fontSize="9" fontWeight={isSel ? '900' : '700'}>{m}</text>
            </g>
          );
        })}
        <line x1="0" y1="172" x2="528" y2="172" stroke="#475569" strokeWidth="2" />
      </g>
      <text x="320" y="302" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">
        {MONTHS[sel]}: Helsinki (N) {hel[sel]} {isDaily ? 'h/day' : 'h'}  vs  Wellington (S) {wel[sel]} {isDaily ? 'h/day' : 'h'}
      </text>
      <StatusPill x={320} y={42} text="pp. 118–120 — Opposite Hemispheres Flip Daylight Peaks!" tone="amber" width={368} />
      <NoteFooter text="Earth’s axial tilt gives Helsinki peak light in June while Wellington peaks in December." y={346} />
    </LabCanvas>
  );
}

/* S20 — Cricket Overs Double-Bar & Wickets */
export function Sim20CricketOvers({ preset = 'bars' }) {
  const bCum = CRICKET_OVERS.blue.reduce((acc, v, i) => [...acc, (acc[i - 1] || 0) + v], []);
  const rCum = CRICKET_OVERS.red.reduce((acc, v, i) => [...acc, (acc[i - 1] || 0) + v], []);
  const bPts = bCum.map((v, i) => `${i * 26 + 13},${168 - (v / 220) * 150}`).join(' ');
  const rPts = rCum.map((v, i) => `${i * 26 + 13},${168 - (v / 220) * 150}`).join(' ');
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(58, 92)">
        {CRICKET_OVERS.blue.map((bv, i) => {
          const rv = CRICKET_OVERS.red[i];
          const gx = i * 26 + 2;
          return (
            <g key={i} opacity={preset === 'cum' ? 0.25 : 1}>
              <rect x={gx} y={168 - bv * 8} width="10" height={bv * 8} fill="#0284c7" rx="1.5" />
              <rect x={gx + 11} y={168 - rv * 8} width="10" height={rv * 8} fill="#e11d48" rx="1.5" />
              {CRICKET_OVERS.blueWickets.includes(i + 1) && <circle cx={gx + 5} cy={160 - bv * 8} r="3" fill="#0f172a" />}
              {CRICKET_OVERS.redWickets.includes(i + 1) && <circle cx={gx + 16} cy={160 - rv * 8} r="3" fill="#7f1d1d" />}
              {(i + 1) % 2 === 0 && <text x={gx + 11} y="182" textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">{i + 1}</text>}
            </g>
          );
        })}
        {preset === 'cum' && (
          <>
            <polyline points={bPts} fill="none" stroke="#0284c7" strokeWidth="3" />
            <polyline points={rPts} fill="none" stroke="#e11d48" strokeWidth="3" />
          </>
        )}
        <line x1="0" y1="168" x2="524" y2="168" stroke="#475569" strokeWidth="2" />
      </g>
      <text x="320" y="302" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="900">
        {preset === 'cum' ? `Cumulative Totals — Blue: ${bCum[19]} vs Red: ${rCum[19]} runs` : 'Dots mark wickets • Overs 1–20 representative values (approx.)'}
      </text>
      <StatusPill x={320} y={42} text="pp. 121–122 — 20-Over Double-Bar & Cumulative Overlay" tone="sky" width={360} />
      <NoteFooter text="Per-over bars alone cannot tell who batted first without extra match context." y={346} />
    </LabCanvas>
  );
}

/* S21 — Animal Speeds Infographic Scale Reader */
export function Sim21AnimalSpeeds({ preset = 'All' }) {
  const list = preset === 'All' ? ANIMAL_SPEEDS.slice(0, 10) : ANIMAL_SPEEDS.filter((a) => a.habitat === preset);
  const colors = { Air: '#0284c7', Land: '#d97706', Water: '#0f766e' };
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(166, 76)">
        {list.map((a, i) => {
          const y = i * 24;
          const w = (a.speed / 340) * 390;
          return (
            <g key={a.name}>
              <text x="-10" y={y + 13} textAnchor="end" fill="#0f172a" fontSize="10" fontWeight="800">{a.name}</text>
              <rect x="0" y={y + 2} width={w} height="15" rx="4" fill={colors[a.habitat]} />
              <text x={w + 6} y={y + 13} fill="#334155" fontSize="9.5" fontWeight="900">{a.speed} kph</text>
            </g>
          );
        })}
      </g>
      <StatusPill x={320} y={42} text="pp. 122–123 Q1 — Animal Speeds (kph) by Habitat" tone="teal" width={340} />
      <NoteFooter text="Sailfish (109) ≈ 4× Humpback Whale (26) — but chart omits unshown ocean species!" y={346} />
    </LabCanvas>
  );
}

/* S22 — Superpower Survey Tally & Double-Bar Builder */
export function Sim22Superpowers({ preset = 'count' }) {
  const cats = [
    ['w', 'Water'],
    ['a', 'Aerial'],
    ['s', 'Space'],
    ['n', 'None'],
  ];
  const isPct = preset === 'pct';
  const maxV = isPct ? 60 : 15;
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(96, 94)">
        {cats.map(([k, label], i) => {
          const v5 = isPct ? (SUPERPOWERS.g5[k] / 25) * 100 : SUPERPOWERS.g5[k];
          const v9 = isPct ? (SUPERPOWERS.g9[k] / 25) * 100 : SUPERPOWERS.g9[k];
          const gx = i * 116 + 16;
          return (
            <g key={k}>
              <rect x={gx} y={160 - (v5 / maxV) * 145} width="32" height={(v5 / maxV) * 145} fill="#0f766e" rx="4" />
              <text x={gx + 16} y={154 - (v5 / maxV) * 145} textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="900">{v5}{isPct ? '%' : ''}</text>
              <rect x={gx + 36} y={160 - (v9 / maxV) * 145} width="32" height={(v9 / maxV) * 145} fill="#f59e0b" rx="4" />
              <text x={gx + 52} y={154 - (v9 / maxV) * 145} textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="900">{v9}{isPct ? '%' : ''}</text>
              <text x={gx + 34} y="178" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800">{label}</text>
            </g>
          );
        })}
        <line x1="0" y1="160" x2="448" y2="160" stroke="#475569" strokeWidth="2" />
      </g>
      <text x="320" y="302" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800">■ Grade 5 (teal, n=25)   ■ Grade 9 (amber, n=25)</text>
      <StatusPill x={320} y={42} text="p. 124 Q2 — Superpower Survey (Exact Tallies Sum to 25 Each)" tone="emerald" width={376} />
      <NoteFooter text="G5 loves Aerial (13/25 = 52%), while G9 prefers Space (9/25 = 36%) and Aerial (8/25 = 32%)." y={346} />
    </LabCanvas>
  );
}

/* S23 — Jodhpur Two-Day Temperature Double-Bar Lab */
export function Sim23Jodhpur({ preset = 'bars' }) {
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(64, 86)">
        {[0, 12, 24, 36, 48].map((t) => {
          const gy = 172 - (t / 48) * 156;
          return (
            <g key={t}>
              <line x1="0" y1={gy} x2="512" y2={gy} stroke="#e2e8f0" strokeWidth="1" />
              <text x="-8" y={gy + 4} textAnchor="end" fill="#64748b" fontSize="9.5" fontWeight="700">{t}°C</text>
            </g>
          );
        })}
        {JODHPUR_TEMPS.times.map((tm, i) => {
          const d1 = JODHPUR_TEMPS.day1[i];
          const d2 = JODHPUR_TEMPS.day2[i];
          const gx = i * 62 + 12;
          return (
            <g key={tm}>
              <rect x={gx} y={172 - (d1 / 48) * 156} width="18" height={(d1 / 48) * 156} fill="#0284c7" rx="3" />
              <rect x={gx + 20} y={172 - (d2 / 48) * 156} width="18" height={(d2 / 48) * 156} fill="#e11d48" rx="3" />
              {preset === 'gap' && (
                <text x={gx + 19} y={165 - (d2 / 48) * 156} textAnchor="middle" fill="#b45309" fontSize="9" fontWeight="900">+{d2 - d1}°</text>
              )}
              <text x={gx + 19} y="187" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="800">{tm}</text>
            </g>
          );
        })}
        <line x1="0" y1="172" x2="512" y2="172" stroke="#475569" strokeWidth="2" />
      </g>
      <text x="320" y="302" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800">■ Day 1: 16–34°C (Winter/Spring)   ■ Day 2: 30–43°C (Peak Summer)</text>
      <StatusPill x={320} y={42} text="p. 124 Q3 — Jodhpur Two-Day Diurnal Temperature Cycle" tone="rose" width={360} />
      <NoteFooter text="Both days hit their minimum at 6 am and peak at 3 pm — shifted by season!" y={346} />
    </LabCanvas>
  );
}

/* S24 — EV Registrations Clustered-Bar Lab */
export function Sim24EvClustered({ preset = 'abs' }) {
  const isPct = preset === 'pct';
  return (
    <LabCanvas showBench={false}>
      <StatBackdrop />
      <g transform="translate(56, 86)">
        {EV_DATA.map((d, i) => {
          const gx = i * 74 + 10;
          if (isPct) {
            const pct = Math.round(((d.y2024 - d.y2022) / d.y2022) * 100);
            const h = (pct / 340) * 156;
            return (
              <g key={d.state}>
                <rect x={gx + 12} y={172 - h} width="32" height={h} fill="#10b981" rx="4" />
                <text x={gx + 28} y={166 - h} textAnchor="middle" fill="#065f46" fontSize="10" fontWeight="900">+{pct}%</text>
                <text x={gx + 28} y="187" textAnchor="middle" fill="#334155" fontSize="8.8" fontWeight="800">{d.state}</text>
              </g>
            );
          }
          return (
            <g key={d.state}>
              <rect x={gx} y={172 - (d.y2022 / 100) * 156} width="15" height={(d.y2022 / 100) * 156} fill="#94a3b8" rx="2" />
              <rect x={gx + 17} y={172 - (d.y2023 / 100) * 156} width="15" height={(d.y2023 / 100) * 156} fill="#0284c7" rx="2" />
              <rect x={gx + 34} y={172 - (d.y2024 / 100) * 156} width="15" height={(d.y2024 / 100) * 156} fill="#0f766e" rx="2" />
              <text x={gx + 25} y="187" textAnchor="middle" fill="#334155" fontSize="8.8" fontWeight="800">{d.state}</text>
            </g>
          );
        })}
        <line x1="0" y1="172" x2="528" y2="172" stroke="#475569" strokeWidth="2" />
      </g>
      <text x="320" y="302" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">
        {isPct ? 'W. Bengal surged +310% (over 4×!) despite smaller bar height on the 100k scale!' : '■ 2022  ■ 2023  ■ 2024 (in thousands; *Gujarat & Delhi from table, others approx.)'}
      </text>
      <StatusPill x={320} y={42} text="pp. 124–125 Q4 — EV Registrations: Absolute vs % Growth" tone="emerald" width={368} />
      <NoteFooter text="Large shared scales compress small totals visually while hiding huge relative multipliers." y={346} />
    </LabCanvas>
  );
}
