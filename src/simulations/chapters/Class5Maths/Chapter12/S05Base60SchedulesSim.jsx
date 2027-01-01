import { useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch12Art';
import { fmt12, fmt24, fmtDurHM, fmtDurMS, SCHEDULE_STORIES } from './ch12Configs';

const HM_CALLOUTS = new Set([1, 2, 4, 7, 8, 9, 11, 12]);
const HM_CHIPS = [
  { id: 'h1', label: '1 h 10 m = 70', totalMin: 70, dir: 'hm' },
  { id: 'h2', label: '2 h 45 m = 165', totalMin: 165, dir: 'hm' },
  { id: 'h3', label: '3 h 15 m = 195', totalMin: 195, dir: 'hm' },
  { id: 'h4', label: '4 h 20 m = 260', totalMin: 260, dir: 'hm' },
  { id: 'm1', label: '75 → 1 h 15', totalMin: 75, dir: 'mh' },
  { id: 'm2', label: '150 → 2 h 30', totalMin: 150, dir: 'mh' },
  { id: 'm3', label: '220 → 3 h 40', totalMin: 220, dir: 'mh' },
  { id: 'm4', label: '390 → 6 h 30', totalMin: 390, dir: 'mh' },
];

const MS_CALLOUTS = new Set([1, 2, 5, 10, 15, 20, 25]);
const MS_CHIPS = [
  { id: 's1', label: '320 → 5:20', totalSec: 320, dir: 'sm' },
  { id: 's2', label: '225 → 3:45', totalSec: 225, dir: 'sm' },
  { id: 's3', label: '700 → 11:40', totalSec: 700, dir: 'sm' },
  { id: 's4', label: '1,000 → 16:40', totalSec: 1000, dir: 'sm' },
  { id: 'c1', label: '10 m 13 s = 613 s', totalSec: 613, dir: 'ms' },
  { id: 'c2', label: '4 m 8 s = 248 s', totalSec: 248, dir: 'ms' },
  { id: 'c3', label: '15 m 40 s = 940 s', totalSec: 940, dir: 'ms' },
];

function fmtColon(totalSec) {
  const safe = Math.max(0, Math.trunc(totalSec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function fmtNum(n) {
  return n.toLocaleString('en-US');
}

function DoubleLineHM({ totalMin, bundled }) {
  const x0 = 56;
  const x1 = 644;
  const span = x1 - x0;
  const maxMin = 720;
  const toX = (m) => x0 + (Math.min(maxMin, Math.max(0, m)) / maxMin) * span;

  const hFull = Math.floor(totalMin / 60);
  const rem = totalMin % 60;
  const activeX = toX(totalMin);

  const barX = 56;
  const barW = span;
  const segW = hFull > 0 || rem > 0 ? barW / Math.max(1, hFull + (rem > 0 ? rem / 60 : 0)) : 0;
  const unitW = Math.min(segW, 88);
  const remW = (rem / 60) * unitW;
  const totalDrawW = hFull * unitW + remW;
  const startDrawX = barX + (barW - totalDrawW) / 2;

  return (
    <svg viewBox="0 0 700 220" className="h-auto w-full select-none" aria-label="Hours to minutes number line">
      {/* Proportional highlight between 0 and active value */}
      <rect x={x0} y={38} width={Math.max(0, activeX - x0)} height={66} rx="8" fill="#14b8a6" opacity="0.1" />

      {/* Top line: Hours */}
      <text x={32} y={46} fontSize="11" fontWeight="700" fill="#0f766e" textAnchor="end">h</text>
      <line x1={x0} y1={42} x2={x1} y2={42} stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Bottom line: Minutes */}
      <text x={32} y={104} fontSize="11" fontWeight="700" fill="#475569" textAnchor="end">min</text>
      <line x1={x0} y1={100} x2={x1} y2={100} stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Ticks 0..12 h */}
      {Array.from({ length: 13 }, (_, h) => {
        const tx = toX(h * 60);
        const callout = h === 0 || HM_CALLOUTS.has(h);
        return (
          <g key={h}>
            <line x1={tx} y1={callout ? 34 : 38} x2={tx} y2={callout ? 50 : 46} stroke={callout ? '#0f766e' : '#cbd5e1'} strokeWidth={callout ? 2 : 1.2} />
            <line x1={tx} y1={callout ? 92 : 96} x2={tx} y2={callout ? 108 : 104} stroke={callout ? '#475569' : '#cbd5e1'} strokeWidth={callout ? 2 : 1.2} />
            {callout ? (
              <>
                <line x1={tx} y1={50} x2={tx} y2={92} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
                <text x={tx} y={24} fontSize="11" fontWeight="700" fill="#0f172a" textAnchor="middle">{h}</text>
                <text x={tx} y={124} fontSize="10.5" fontWeight="600" fill="#475569" textAnchor="middle">{h * 60}</text>
              </>
            ) : null}
          </g>
        );
      })}

      {/* Active connector marker */}
      <line x1={activeX} y1={32} x2={activeX} y2={110} stroke="#0f766e" strokeWidth="2.5" />
      <circle cx={activeX} cy={42} r="5.5" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />
      <circle cx={activeX} cy={100} r="5.5" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />

      {/* Ratio badge */}
      <rect x={312} y={59} width={76} height={22} rx="11" fill="#ffffff" stroke="#99f6e4" strokeWidth="1.5" />
      <text x={350} y={74} fontSize="10.5" fontWeight="700" fill="#0f766e" textAnchor="middle">×60 / ÷60</text>

      {/* Bundle / Unbundle visual strip */}
      <line x1={x0} y1={142} x2={x1} y2={142} stroke="#e2e8f0" strokeWidth="1" />
      {bundled ? (
        <g>
          {Array.from({ length: hFull }, (_, i) => {
            const bx = startDrawX + i * unitW + 2;
            const bw = Math.max(8, unitW - 4);
            return (
              <g key={i}>
                <rect x={bx} y={154} width={bw} height={28} rx="7" fill="#0f766e" />
                {bw >= 30 ? (
                  <text x={bx + bw / 2} y={172} fontSize="10.5" fontWeight="700" fill="#ffffff" textAnchor="middle">60</text>
                ) : null}
              </g>
            );
          })}
          {rem > 0 ? (
            <g>
              <rect x={startDrawX + hFull * unitW + 2} y={154} width={Math.max(12, remW - 4)} height={28} rx="7" fill="#f59e0b" />
              {remW >= 24 ? (
                <text x={startDrawX + hFull * unitW + Math.max(12, remW - 4) / 2 + 2} y={172} fontSize="10.5" fontWeight="700" fill="#ffffff" textAnchor="middle">{rem}</text>
              ) : null}
            </g>
          ) : null}
          <text x={350} y={204} fontSize="12" fontWeight="700" fill="#0f172a" textAnchor="middle">
            {fmtDurHM(totalMin)} = {hFull} × 60 + {rem} = {totalMin} min · rem {rem} (0–59)
          </text>
        </g>
      ) : (
        <g>
          <rect x={startDrawX} y={154} width={Math.max(16, totalDrawW)} height={28} rx="7" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.8" />
          {Array.from({ length: hFull }, (_, i) => {
            if (i === 0) return null;
            const cutX = startDrawX + i * unitW;
            return <line key={i} x1={cutX} y1={154} x2={cutX} y2={182} stroke="#0f766e" strokeWidth="1.2" strokeDasharray="3 2" />;
          })}
          {rem > 0 && hFull > 0 ? (
            <line x1={startDrawX + hFull * unitW} y1={154} x2={startDrawX + hFull * unitW} y2={182} stroke="#d97706" strokeWidth="1.8" strokeDasharray="3 2" />
          ) : null}
          <text x={startDrawX + Math.max(16, totalDrawW) / 2} y={172} fontSize="11.5" fontWeight="700" fill="#0f766e" textAnchor="middle">
            {totalMin} min
          </text>
          <text x={350} y={204} fontSize="12" fontWeight="700" fill="#0f172a" textAnchor="middle">
            {totalMin} min ÷ 60 → {hFull} h r {rem} min (0–59)
          </text>
        </g>
      )}
    </svg>
  );
}

function DoubleLineMS({ totalSec, showTrap }) {
  const x0 = 56;
  const x1 = 648;
  const span = x1 - x0;
  const maxSec = 1500;
  const toX = (s) => x0 + (Math.min(maxSec, Math.max(0, s)) / maxSec) * span;

  const mFull = Math.floor(totalSec / 60);
  const rem = totalSec % 60;
  const activeX = toX(totalSec);

  const barMax = 560;
  const pct = Math.min(1, totalSec / maxSec);
  const filledW = Math.max(20, pct * barMax);
  const remFrac = totalSec > 0 ? rem / totalSec : 0;
  const remW = rem > 0 ? Math.max(8, remFrac * filledW) : 0;
  const mainW = Math.max(0, filledW - remW);
  const bx = (700 - barMax) / 2;

  return (
    <svg viewBox="0 0 700 220" className="h-auto w-full select-none" aria-label="Minutes to seconds number line">
      <rect x={x0} y={38} width={Math.max(0, activeX - x0)} height={66} rx="8" fill={showTrap ? '#f59e0b' : '#14b8a6'} opacity={showTrap ? '0.16' : '0.1'} />

      {/* Top line: Minutes */}
      <text x={32} y={46} fontSize="11" fontWeight="700" fill="#0f766e" textAnchor="end">min</text>
      <line x1={x0} y1={42} x2={x1} y2={42} stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Bottom line: Seconds */}
      <text x={32} y={104} fontSize="11" fontWeight="700" fill="#475569" textAnchor="end">s</text>
      <line x1={x0} y1={100} x2={x1} y2={100} stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Ticks 0..25 min */}
      {Array.from({ length: 26 }, (_, m) => {
        const tx = toX(m * 60);
        const callout = m === 0 || MS_CALLOUTS.has(m);
        const secLabelY = m === 1 ? 132 : 121;
        return (
          <g key={m}>
            <line x1={tx} y1={callout ? 34 : 38} x2={tx} y2={callout ? 50 : 46} stroke={callout ? '#0f766e' : '#cbd5e1'} strokeWidth={callout ? 2 : 1.1} />
            <line x1={tx} y1={callout ? 92 : 96} x2={tx} y2={callout ? 108 : 104} stroke={callout ? '#475569' : '#cbd5e1'} strokeWidth={callout ? 2 : 1.1} />
            {callout ? (
              <>
                <line x1={tx} y1={50} x2={tx} y2={92} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
                <text x={tx} y={24} fontSize="10.5" fontWeight="700" fill="#0f172a" textAnchor="middle">{m}</text>
                {m === 1 ? <line x1={tx} y1={108} x2={tx} y2={122} stroke="#cbd5e1" strokeWidth="1" /> : null}
                <text x={tx} y={secLabelY} fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
                  {fmtNum(m * 60)}
                </text>
              </>
            ) : null}
          </g>
        );
      })}

      {/* Active connector */}
      <line x1={activeX} y1={32} x2={activeX} y2={110} stroke={showTrap ? '#d97706' : '#0f766e'} strokeWidth="2.5" />
      <circle cx={activeX} cy={42} r="5.5" fill={showTrap ? '#d97706' : '#0f766e'} stroke="#ffffff" strokeWidth="2" />
      <circle cx={activeX} cy={100} r="5.5" fill={showTrap ? '#d97706' : '#0f766e'} stroke="#ffffff" strokeWidth="2" />

      {/* Ratio badge */}
      <rect x={312} y={59} width={76} height={22} rx="11" fill="#ffffff" stroke="#99f6e4" strokeWidth="1.5" />
      <text x={350} y={74} fontSize="10.5" fontWeight="700" fill="#0f766e" textAnchor="middle">×60 / ÷60</text>

      {/* Proportional seconds bar */}
      <line x1={x0} y1={144} x2={x1} y2={144} stroke="#e2e8f0" strokeWidth="1" />
      <rect x={bx} y={156} width={barMax} height={24} rx="8" fill="#f1f5f9" />
      {mainW > 0 ? <rect x={bx} y={156} width={mainW} height={24} rx="8" fill={showTrap ? '#0f766e' : '#0f766e'} /> : null}
      {remW > 0 ? <rect x={bx + mainW - 2} y={156} width={remW + 2} height={24} rx="6" fill="#f59e0b" /> : null}

      <text x={bx + barMax / 2} y={202} fontSize="12" fontWeight="700" fill="#0f172a" textAnchor="middle">
        {fmtNum(totalSec)} s = {mFull} × 60 + {rem} = {fmtDurMS(totalSec)} ({fmtColon(totalSec)}) · rem {rem} s
      </text>
    </svg>
  );
}

function ScheduleTimeline({ story, studyBreak }) {
  const x0 = 42;
  const x1 = 658;
  const span = x1 - x0;
  const toX = (m) => x0 + (Math.min(2880, Math.max(0, m)) / 2880) * span;

  const isStudy = story.id === 'study';
  const isMidnight = story.id === 'midnight';
  const isBack = story.dir < 0;

  const extraBreak = isStudy && studyBreak ? 10 : 0;
  const scheduleDelta = story.deltaMin + extraBreak;
  const rawEnd = story.startMin + story.dir * scheduleDelta;
  const crossesNextDay = rawEnd >= 1440;

  const loMin = Math.min(story.startMin, rawEnd);
  const hiMin = Math.max(story.startMin, rawEnd);
  const startX = toX(story.startMin);
  const endX = toX(rawEnd);
  const loX = toX(loMin);
  const barW = Math.max(6, toX(hiMin) - loX);

  const narrow = Math.abs(endX - startX) < 120;
  const startAnchor = narrow ? (isBack ? 'start' : 'end') : 'middle';
  const endAnchor = narrow ? (isBack ? 'end' : 'start') : 'middle';
  const startLblX = narrow ? (isBack ? startX + 4 : startX - 4) : startX;
  const endLblX = narrow ? (isBack ? endX - 4 : endX + 4) : endX;

  const midnightX = toX(1440);
  const barY = 72;
  const barH = 26;
  const barColor = isBack ? '#e11d48' : '#0f766e';
  const barFill = isBack ? '#ffe4e6' : '#ccfbf1';

  const readoutPrimary = isMidnight
    ? `${fmt12(story.startMin)} + ${fmtDurHM(scheduleDelta)} = ${fmt12(rawEnd)} +1 day · ${scheduleDelta} min`
    : `${fmt12(story.startMin)} ${isBack ? '−' : '+'} ${fmtDurHM(scheduleDelta)} = ${fmt12(rawEnd)}${crossesNextDay ? ' +1 day' : ''}`;
  const readout24 = `24-hr: ${fmt24(story.startMin)} → ${fmt24(rawEnd)}${crossesNextDay ? ' (+1 day)' : ''} · ${scheduleDelta} min`;

  return (
    <svg viewBox="0 0 700 220" className="h-auto w-full select-none" aria-label="Two-day schedule timeline">
      {/* Two-day backdrop */}
      <rect x={x0} y={28} width={span / 2} height={116} rx="8" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
      <rect x={midnightX} y={28} width={span / 2} height={116} rx="8" fill="#eef2ff" stroke="#e2e8f0" strokeWidth="1" />

      {/* Day labels */}
      <text x={x0 + span / 4} y={21} fontSize="10.5" fontWeight="700" fill="#475569" textAnchor="middle">Day 1</text>
      <text x={midnightX + span / 4} y={21} fontSize="10.5" fontWeight="700" fill="#4338ca" textAnchor="middle">Day 2 (+1 day)</text>

      {/* Midnight divider */}
      <line x1={midnightX} y1={28} x2={midnightX} y2={148} stroke={crossesNextDay ? '#4f46e5' : '#94a3b8'} strokeWidth={crossesNextDay ? 2 : 1.5} strokeDasharray="4 3" />

      {/* Axis */}
      <line x1={x0} y1={124} x2={x1} y2={124} stroke="#64748b" strokeWidth="2" />
      {[0, 360, 720, 1080, 1440, 1800, 2160, 2520, 2880].map((m) => {
        const tx = toX(m);
        const hr = (m % 1440) / 60;
        const lbl = m === 1440 ? '00:00' : m === 2880 ? '24:00' : `${String(hr).padStart(2, '0')}:00`;
        return (
          <g key={m}>
            <line x1={tx} y1={119} x2={tx} y2={129} stroke="#64748b" strokeWidth="1.5" />
            <text x={tx} y={142} fontSize="9.5" fontWeight="600" fill="#64748b" textAnchor="middle">{lbl}</text>
          </g>
        );
      })}

      {/* Shaded jump block */}
      {isStudy ? (
        <g>
          {[0, 1].map((idx) => {
            const sx = toX(story.startMin + idx * 50);
            const sw = Math.max(4, toX(story.startMin + (idx + 1) * 50) - sx - 1);
            return <rect key={idx} x={sx} y={barY} width={sw} height={barH} rx="4" fill="#0f766e" opacity="0.88" />;
          })}
          {studyBreak ? (
            <rect
              x={toX(story.startMin + 100)}
              y={barY + 3}
              width={Math.max(3, toX(story.startMin + 110) - toX(story.startMin + 100))}
              height={barH - 6}
              rx="2"
              fill="#f59e0b"
            />
          ) : null}
          {[2, 3].map((idx) => {
            const offset = studyBreak ? 10 : 0;
            const sx = toX(story.startMin + idx * 50 + offset);
            const sw = Math.max(4, toX(story.startMin + (idx + 1) * 50 + offset) - sx - 1);
            return <rect key={idx} x={sx} y={barY} width={sw} height={barH} rx="4" fill="#0f766e" opacity="0.88" />;
          })}
          <text x={loX + barW / 2} y={barY - 6} fontSize="10" fontWeight="700" fill="#0f766e" textAnchor="middle">
            {studyBreak ? '4×50 + 10 break' : '4×50 min'}
          </text>
        </g>
      ) : (
        <g>
          <rect x={loX} y={barY} width={barW} height={barH} rx="6" fill={barFill} stroke={barColor} strokeWidth="2" />
          <text x={loX + barW / 2} y={barY + 17} fontSize="9.5" fontWeight="700" fill={barColor} textAnchor="middle">
            {barW >= 46 ? `${isBack ? '−' : '+'}${fmtDurHM(scheduleDelta)}` : ''}
          </text>
        </g>
      )}

      {/* Direction arrow above bar */}
      {!isStudy && Math.abs(endX - startX) >= 24 ? (
        <g>
          <line x1={startX} y1={62} x2={endX} y2={62} stroke={barColor} strokeWidth="1.8" />
          <polygon
            points={isBack ? `${endX},${62} ${endX + 7},${58} ${endX + 7},${66}` : `${endX},${62} ${endX - 7},${58} ${endX - 7},${66}`}
            fill={barColor}
          />
        </g>
      ) : null}

      {/* Start marker */}
      <line x1={startX} y1={52} x2={startX} y2={124} stroke="#334155" strokeWidth="1.8" />
      <circle cx={startX} cy={124} r="5" fill="#334155" stroke="#ffffff" strokeWidth="1.8" />
      <text x={startLblX} y={47} fontSize="10" fontWeight="700" fill="#334155" textAnchor={startAnchor}>
        {fmt12(story.startMin)}
      </text>

      {/* End marker */}
      <line x1={endX} y1={58} x2={endX} y2={124} stroke={barColor} strokeWidth="2.2" />
      <circle cx={endX} cy={124} r="5.5" fill={barColor} stroke="#ffffff" strokeWidth="1.8" />
      <text x={endLblX} y={113} fontSize="10" fontWeight="700" fill={barColor} textAnchor={endAnchor}>
        {fmt12(rawEnd)}
      </text>

      {/* +1 day badge on midnight rollover */}
      {crossesNextDay ? (
        <g>
          <rect x={endX - 24} y={36} width={48} height={18} rx="9" fill="#4f46e5" />
          <text x={endX} y={48.5} fontSize="9.5" fontWeight="700" fill="#ffffff" textAnchor="middle">+1 day</text>
        </g>
      ) : null}

      {/* Crisp bottom readout box */}
      <rect x={42} y={156} width={616} height={54} rx="12" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />
      <text x={350} y={178} fontSize="12.5" fontWeight="700" fill="#0f172a" textAnchor="middle">
        {readoutPrimary}
      </text>
      <text x={350} y={198} fontSize="10.5" fontWeight="600" fill="#475569" textAnchor="middle">
        {isStudy && studyBreak ? `Study: 3 h 20 min · Schedule: 3 h 30 min · ${readout24}` : readout24}
      </text>
    </svg>
  );
}

export default function S05Base60SchedulesSim() {
  const [tab, setTab] = useState('hm');
  const [hmTotalMin, setHmTotalMin] = useState(120);
  const [hmBundled, setHmBundled] = useState(true);
  const [hmChipId, setHmChipId] = useState(null);

  const [msTotalSec, setMsTotalSec] = useState(300);
  const [msChipId, setMsChipId] = useState(null);
  const [trapActive, setTrapActive] = useState(false);

  const [storyId, setStoryId] = useState(SCHEDULE_STORIES[0].id);
  const [studyBreak, setStudyBreak] = useState(false);

  const [tip, setTip] = useState(null);

  const activeStory = SCHEDULE_STORIES.find((s) => s.id === storyId) || SCHEDULE_STORIES[0];
  const sliderH = Math.max(1, Math.min(12, Math.round(hmTotalMin / 60)));
  const sliderM = Math.max(1, Math.min(25, Math.round(msTotalSec / 60)));

  function switchTab(next) {
    setTab(next);
    setTip(null);
    setTrapActive(false);
  }

  function selectHmChip(chip) {
    setHmChipId(chip.id);
    setHmTotalMin(chip.totalMin);
    const h = Math.floor(chip.totalMin / 60);
    const r = chip.totalMin % 60;
    setTip({
      tone: 'aha',
      title: 'Base 60',
      text: `${chip.totalMin} min = ${h} h ${r} min · rem ${r} (0–59)`,
    });
  }

  function toggleBundle() {
    const next = !hmBundled;
    setHmBundled(next);
    const h = Math.floor(hmTotalMin / 60);
    const r = hmTotalMin % 60;
    setTip({
      tone: 'info',
      title: next ? 'Bundle 60' : 'Unbundle',
      text: next ? `${h} × 60 + ${r} min · rem strictly 0–59` : `${hmTotalMin} min ÷ 60 → ${h} h r ${r}`,
    });
  }

  function selectMsChip(chip) {
    setMsChipId(chip.id);
    setTrapActive(false);
    setMsTotalSec(chip.totalSec);
    const m = Math.floor(chip.totalSec / 60);
    const s = chip.totalSec % 60;
    setTip({
      tone: 'aha',
      title: 'Base 60',
      text: `${fmtNum(chip.totalSec)} s = ${m} m ${s} s (${fmtColon(chip.totalSec)})`,
    });
  }

  function triggerTrap() {
    setMsChipId(null);
    setMsTotalSec(320);
    setTrapActive(true);
    setTip({
      tone: 'oops',
      title: 'Oops',
      text: 'No — 60 s/min, not 100',
    });
  }

  function selectStory(s) {
    setStoryId(s.id);
    if (s.id === 'midnight') {
      setTip({
        tone: 'info',
        title: '+1 day',
        text: '08:35 p.m. + 8 h 25 min = 05:00 a.m. +1 day · 505 min',
      });
    } else if (s.id === 'ragini') {
      setTip({
        tone: 'info',
        title: 'Count back',
        text: '09:40 p.m. − 1 h 10 min = 08:30 p.m.',
      });
    } else {
      setTip(null);
    }
  }

  function toggleStudyBreak() {
    const next = !studyBreak;
    setStudyBreak(next);
    setTip({
      tone: 'info',
      title: next ? 'Break ON' : 'Break OFF',
      text: next ? 'Study 3 h 20 min · Schedule 3 h 30 min' : 'Study 3 h 20 min · Schedule 3 h 20 min',
    });
  }

  return (
    <LabShell>
      {/* 1 tab bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'hm'} onClick={() => switchTab('hm')}>h ↔ min</Pill>
        <Pill active={tab === 'ms'} onClick={() => switchTab('ms')}>min ↔ s</Pill>
        <Pill active={tab === 'sched'} onClick={() => switchTab('sched')}>Schedules</Pill>
      </div>

      {/* 1 visual SVG canvas */}
      <Scene className="p-2.5 sm:p-4">
        {tab === 'hm' ? <DoubleLineHM totalMin={hmTotalMin} bundled={hmBundled} /> : null}
        {tab === 'ms' ? <DoubleLineMS totalSec={msTotalSec} showTrap={trapActive} /> : null}
        {tab === 'sched' ? <ScheduleTimeline story={activeStory} studyBreak={studyBreak} /> : null}
      </Scene>

      {/* Compact controls */}
      {tab === 'hm' ? (
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
            <SliderControl
              label="Hours"
              value={sliderH}
              min={1}
              max={12}
              onChange={(h) => {
                setHmChipId(null);
                setHmTotalMin(h * 60);
              }}
              displayValue={`${hmTotalMin} min`}
            />
            <Pill active={hmBundled} onClick={toggleBundle} className="whitespace-nowrap">
              {hmBundled ? 'Bundle 60' : 'Unbundle'}
            </Pill>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {HM_CHIPS.map((c) => (
              <Pill key={c.id} active={hmChipId === c.id} onClick={() => selectHmChip(c)} className="px-2.5 py-1 text-[11px]">
                {c.label}
              </Pill>
            ))}
          </div>
        </div>
      ) : null}

      {tab === 'ms' ? (
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
            <SliderControl
              label="Minutes"
              value={sliderM}
              min={1}
              max={25}
              onChange={(m) => {
                setMsChipId(null);
                setTrapActive(false);
                setMsTotalSec(m * 60);
              }}
              displayValue={`${fmtNum(msTotalSec)} s`}
            />
            <button
              type="button"
              onClick={triggerTrap}
              className={`cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                trapActive
                  ? 'border-amber-500 bg-amber-500 text-white shadow-xs'
                  : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
              }`}
            >
              5:20 = 5.20 min?
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {MS_CHIPS.map((c) => (
              <Pill key={c.id} active={msChipId === c.id} onClick={() => selectMsChip(c)} className="px-2.5 py-1 text-[11px]">
                {c.label}
              </Pill>
            ))}
          </div>
        </div>
      ) : null}

      {tab === 'sched' ? (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {SCHEDULE_STORIES.map((s) => (
              <Pill key={s.id} active={storyId === s.id} onClick={() => selectStory(s)} className="px-3 py-1 text-[11px]">
                {s.label}
              </Pill>
            ))}
          </div>
          {activeStory.id === 'study' ? (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Pill active={studyBreak} onClick={toggleStudyBreak}>
                Optional 10-min break
              </Pill>
              <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-900">
                Study: 3 h 20 min
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-700">
                Schedule: {studyBreak ? '3 h 30 min' : '3 h 20 min'}
              </span>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* 1-line feedback ONLY when triggered */}
      {tip ? <CoachTip tone={tip.tone} title={tip.title}>{tip.text}</CoachTip> : null}
    </LabShell>
  );
}
