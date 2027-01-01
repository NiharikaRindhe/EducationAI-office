import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  RotateCcw,
  RotateCw,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, MilkPouchIcon } from './Ch06Art';
import { FARM_PRESETS, FIVE_WAYS_90, P71_CLUES, fmtIN } from './ch06Configs';

const TABS = [
  { id: 'pack', label: 'Pack & Flip' },
  { id: 'slice', label: 'Slice & Trim' },
  { id: 'ways', label: '5 Ways & Farm' },
  { id: 'puzzles', label: 'Bonus Puzzles' },
];

const PACK_PRESETS = [
  { id: '30x2', rows: 30, cols: 2, kind: 'pouch', item: 'buttermilk pouches' },
  { id: '15x4', rows: 15, cols: 4, kind: 'pouch', item: 'buttermilk pouches' },
  { id: '10x6', rows: 10, cols: 6, kind: 'pouch', item: 'buttermilk pouches' },
  { id: '6x13', rows: 6, cols: 13, kind: 'butter', item: 'butter packs' },
];

const SLICE_PRESETS = [
  {
    id: '3x18',
    label: '3 × 18',
    total: 54,
    steps: [
      { r: 3, c: 18, cut: 'col', note: 'Slice 18 in half → 9, double 3 → 6.' },
      { r: 6, c: 9, cut: null, note: '6 × 9 = 54 — friendly times table!' },
    ],
  },
  {
    id: '12x17',
    label: '12 × 17',
    total: 204,
    steps: [
      { r: 12, c: 17, cut: 'row', note: 'Slice 12 in half → 6, double 17 → 34.' },
      { r: 6, c: 34, cut: null, note: '6 × 34 = (6 × 30) + (6 × 4) = 180 + 24 = 204!' },
    ],
  },
  {
    id: '16x25',
    label: '16 × 25',
    total: 400,
    steps: [
      { r: 16, c: 25, cut: 'row', note: 'Slice 16 → 8, double 25 → 50.' },
      { r: 8, c: 50, cut: 'row', note: 'Slice 8 → 4, double 50 → 100!' },
      { r: 4, c: 100, cut: null, note: '4 × 100 = 400 in one glance!' },
    ],
  },
  {
    id: '12x125',
    label: '12 × 125',
    total: 1500,
    steps: [
      { r: 12, c: 125, cut: 'row', note: 'Slice 12 → 6, double 125 → 250.' },
      { r: 6, c: 250, cut: 'row', note: 'Slice 6 → 3, double 250 → 500!' },
      { r: 3, c: 500, cut: null, note: '3 × 500 = 1,500 — super clean!' },
    ],
  },
];

const NEAR_100 = [
  { id: '35x2', expr: '35 × 2', val: 70, gap: 30, side: 'below' },
  { id: '23x5', expr: '23 × 5', val: 115, gap: 15, side: 'above', best: true },
  { id: '25x3', expr: '25 × 3', val: 75, gap: 25, side: 'below' },
  { id: '32x5', expr: '32 × 5', val: 160, gap: 60, side: 'above' },
];

const HUNDRED_NUMS = Array.from({ length: 100 }, (_, i) => i);

function PackAndFlipTab() {
  const [presetId, setPresetId] = useState('10x6');
  const [flipped, setFlipped] = useState(false);

  const preset = PACK_PRESETS.find((p) => p.id === presetId) ?? PACK_PRESETS[2];
  const rows = flipped ? preset.cols : preset.rows;
  const cols = flipped ? preset.rows : preset.cols;
  const total = rows * cols;

  // Layout inside 680 x 330 SVG
  const padLeft = 92;
  const padRight = 36;
  const padTop = 58;
  const padBottom = 34;
  const availW = 680 - padLeft - padRight;
  const availH = 330 - padTop - padBottom;
  const gap = Math.max(2, Math.min(5, Math.floor(140 / Math.max(rows, cols))));
  const rawCellW = (availW - gap * (cols - 1)) / cols;
  const rawCellH = (availH - gap * (rows - 1)) / rows;
  const cellW = Math.min(rawCellW, preset.kind === 'pouch' ? 46 : 48);
  const cellH = Math.min(rawCellH, preset.kind === 'pouch' ? 54 : 44);
  const gridW = cols * cellW + (cols - 1) * gap;
  const gridH = rows * cellH + (rows - 1) * gap;
  const startX = padLeft + (availW - gridW) / 2;
  const startY = padTop + (availH - gridH) / 2;
  const usePouchIcon = preset.kind === 'pouch' && cellW >= 20 && cellH >= 24;
  const useButterDetail = preset.kind === 'butter' && cellW >= 22 && cellH >= 20;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {PACK_PRESETS.map((p) => (
          <Pill
            key={p.id}
            active={presetId === p.id}
            onClick={() => {
              setPresetId(p.id);
              setFlipped(false);
            }}
          >
            {p.rows} × {p.cols}
            <span className="ml-1.5 opacity-75">({p.rows * p.cols})</span>
          </Pill>
        ))}
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-400 bg-amber-100 px-4 py-1.5 text-xs font-bold text-amber-950 shadow-2xs transition hover:bg-amber-200"
        >
          <RotateCw className={`h-3.5 w-3.5 transition-transform duration-300 ${flipped ? 'rotate-90' : ''}`} />
          Flip 90°
        </button>
      </div>

      <Scene className="bg-gradient-to-b from-sky-50/70 via-white to-amber-50/40 p-2 sm:p-3">
        <svg viewBox="0 0 680 330" className="h-auto w-full select-none" role="img" aria-label={`${rows} rows by ${cols} columns equals ${total} ${preset.item}`}>
          {/* Soft tray frame */}
          <rect
            x={startX - 10}
            y={startY - 10}
            width={gridW + 20}
            height={gridH + 20}
            rx="12"
            fill={preset.kind === 'butter' ? '#fef9c3' : '#f0f9ff'}
            stroke={preset.kind === 'butter' ? '#ca8a04' : '#0284c7'}
            strokeWidth="1.8"
            opacity="0.7"
          />

          {/* Top column label & bracket */}
          <line x1={startX} y1={startY - 22} x2={startX + gridW} y2={startY - 22} stroke="#0369a1" strokeWidth="2" strokeLinecap="round" />
          <line x1={startX} y1={startY - 26} x2={startX} y2={startY - 18} stroke="#0369a1" strokeWidth="2" />
          <line x1={startX + gridW} y1={startY - 26} x2={startX + gridW} y2={startY - 18} stroke="#0369a1" strokeWidth="2" />
          <text x={startX + gridW / 2} y={startY - 32} textAnchor="middle" className="fill-sky-800 text-[13px] font-bold">
            {cols} across (columns)
          </text>

          {/* Left row label & bracket */}
          <line x1={startX - 22} y1={startY} x2={startX - 22} y2={startY + gridH} stroke="#0f766e" strokeWidth="2" strokeLinecap="round" />
          <line x1={startX - 26} y1={startY} x2={startX - 18} y2={startY} stroke="#0f766e" strokeWidth="2" />
          <line x1={startX - 26} y1={startY + gridH} x2={startX - 18} y2={startY + gridH} stroke="#0f766e" strokeWidth="2" />
          <text x={startX - 30} y={startY + gridH / 2 - 4} textAnchor="end" className="fill-teal-800 text-[13px] font-bold">
            {rows}
          </text>
          <text x={startX - 30} y={startY + gridH / 2 + 12} textAnchor="end" className="fill-teal-700 text-[11px] font-semibold">
            rows
          </text>

          {/* Subtle skip-count ticks every 5 columns */}
          {cols >= 10 &&
            Array.from({ length: Math.floor(cols / 5) }, (_, idx) => {
              const colNum = (idx + 1) * 5;
              const tx = startX + colNum * cellW + (colNum - 0.5) * gap;
              return (
                <g key={`c-${colNum}`}>
                  <line x1={tx} y1={startY - 16} x2={tx} y2={startY + gridH + 12} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
                  <text x={tx - cellW / 2} y={startY + gridH + 25} textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">
                    {colNum}
                  </text>
                </g>
              );
            })}

          {/* Subtle skip-count ticks every 5 rows */}
          {rows >= 15 &&
            Array.from({ length: Math.floor(rows / 5) }, (_, idx) => {
              const rowNum = (idx + 1) * 5;
              const ty = startY + rowNum * cellH + (rowNum - 0.5) * gap;
              return (
                <line
                  key={`r-${rowNum}`}
                  x1={startX - 14}
                  y1={ty}
                  x2={startX + gridW + 12}
                  y2={ty}
                  stroke="#94a3b8"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  opacity="0.55"
                />
              );
            })}

          {/* Array items */}
          {Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => {
              const x = startX + c * (cellW + gap);
              const y = startY + r * (cellH + gap);
              if (usePouchIcon) {
                return (
                  <MilkPouchIcon
                    key={`${r}-${c}`}
                    x={x}
                    y={y}
                    w={cellW}
                    h={cellH}
                    fill={r % 2 === 0 ? '#e0f2fe' : '#ccfbf1'}
                    stroke={r % 2 === 0 ? '#0284c7' : '#0f766e'}
                  />
                );
              }
              if (useButterDetail) {
                return (
                  <g key={`${r}-${c}`}>
                    <rect x={x} y={y} width={cellW} height={cellH} rx="5" fill="#fde047" stroke="#ca8a04" strokeWidth="1.2" />
                    <rect x={x + 4} y={y + 4} width={cellW - 8} height={Math.max(4, cellH - 12)} rx="2" fill="#fef9c3" opacity="0.8" />
                  </g>
                );
              }
              return (
                <rect
                  key={`${r}-${c}`}
                  x={x}
                  y={y}
                  width={Math.max(3, cellW)}
                  height={Math.max(3, cellH)}
                  rx={Math.min(4, Math.min(cellW, cellH) / 3)}
                  fill={preset.kind === 'butter' ? '#facc15' : (Math.floor(r / 5) + Math.floor(c / 5)) % 2 === 0 ? '#38bdf8' : '#2dd4bf'}
                  stroke={preset.kind === 'butter' ? '#a16207' : '#0f766e'}
                  strokeWidth="0.7"
                />
              );
            })
          )}
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800">
        <span className="rounded-lg bg-teal-50 px-2.5 py-1 font-mono text-teal-800 tabular-nums">
          {rows} rows
        </span>
        <span>×</span>
        <span className="rounded-lg bg-sky-50 px-2.5 py-1 font-mono text-sky-800 tabular-nums">
          {cols} cols
        </span>
        <span>=</span>
        <span className="rounded-lg bg-emerald-100 px-3 py-1 font-mono text-emerald-900 tabular-nums">
          {fmtIN(total)} {preset.item}
        </span>
      </div>

      {flipped && (
        <CoachTip tone="aha" title="Same total">
          <strong>
            {preset.rows} × {preset.cols} = {cols} × {rows} = {fmtIN(total)}
          </strong>
        </CoachTip>
      )}
    </div>
  );
}

function SliceAndDoubleView() {
  const [presetId, setPresetId] = useState('16x25');
  const [stepIdx, setStepIdx] = useState(0);
  const [oddWarning, setOddWarning] = useState(null);

  const preset = SLICE_PRESETS.find((p) => p.id === presetId) ?? SLICE_PRESETS[2];
  const step = preset.steps[stepIdx];
  const hasNext = stepIdx < preset.steps.length - 1;
  const nextStep = hasNext ? preset.steps[stepIdx + 1] : null;
  const isRowCut = step.cut === 'row';

  const handleHalveAttempt = (side) => {
    const val = side === 'row' ? step.r : step.c;
    if (val % 2 !== 0) {
      setOddWarning(
        `Can't slice ${val} in half cleanly — ${val} is ODD! Slice the even side instead.`
      );
      return;
    }
    if (!hasNext) {
      setOddWarning(
        `You already reached the friendliest whole-number form (${step.r} × ${step.c} = ${fmtIN(preset.total)})!`
      );
      return;
    }
    setOddWarning(null);
    if (side === step.cut) {
      setStepIdx((i) => i + 1);
    } else {
      setOddWarning(
        `Try slicing ${isRowCut ? step.r : step.c} to make the other side a super-friendly number!`
      );
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {SLICE_PRESETS.map((p) => (
          <Pill
            key={p.id}
            active={presetId === p.id}
            onClick={() => {
              setPresetId(p.id);
              setStepIdx(0);
              setOddWarning(null);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>

      {/* Step trail */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {preset.steps.map((s, idx) => (
          <div key={`${s.r}x${s.c}`} className="flex items-center gap-1.5">
            {idx > 0 && <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
            <button
              type="button"
              onClick={() => {
                setStepIdx(idx);
                setOddWarning(null);
              }}
              className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs font-bold tabular-nums transition ${
                idx === stepIdx
                  ? 'border-teal-700 bg-teal-700 text-white shadow-2xs'
                  : idx < stepIdx
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
              }`}
            >
              {s.r} × {s.c}
            </button>
          </div>
        ))}
        <span className="ml-1 rounded-lg bg-emerald-100 px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-emerald-900">
          = {fmtIN(preset.total)}
        </span>
      </div>

      <Scene className="bg-gradient-to-b from-teal-50/40 to-white p-2 sm:p-3">
        <svg viewBox="0 0 680 260" className="h-auto w-full select-none" role="img" aria-label={`Slice and double diagram for ${step.r} times ${step.c}`}>
          {/* Left: current tray with cut line */}
          {hasNext && (
            <text x="165" y="28" textAnchor="middle" className="fill-slate-700 text-[13px] font-bold">
              Now: {step.r} × {step.c} = {fmtIN(preset.total)}
            </text>
          )}

          {hasNext ? (
            isRowCut ? (
              <g>
                {/* Top half (teal) */}
                <rect x="65" y="52" width="200" height="72" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
                <text x="165" y="84" textAnchor="middle" className="fill-teal-900 text-[13px] font-bold">
                  Half A: {step.r / 2} × {step.c}
                </text>
                <text x="165" y="104" textAnchor="middle" className="fill-teal-700 text-[11px] font-semibold">
                  = {fmtIN((step.r / 2) * step.c)}
                </text>
                {/* Bottom half (amber) */}
                <rect x="65" y="136" width="200" height="72" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
                <text x="165" y="168" textAnchor="middle" className="fill-amber-900 text-[13px] font-bold">
                  Half B: {step.r / 2} × {step.c}
                </text>
                <text x="165" y="188" textAnchor="middle" className="fill-amber-800 text-[11px] font-semibold">
                  = {fmtIN((step.r / 2) * step.c)}
                </text>
                {/* Cut line */}
                <line x1="48" y1="130" x2="282" y2="130" stroke="#e11d48" strokeWidth="2.2" strokeDasharray="6 4" />
                <text x="48" y="122" className="fill-rose-700 text-[10px] font-bold">
                  CUT {step.r} ÷ 2
                </text>
              </g>
            ) : (
              <g>
                {/* Left half (teal) */}
                <rect x="60" y="64" width="98" height="128" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
                <text x="109" y="122" textAnchor="middle" className="fill-teal-900 text-[13px] font-bold">
                  Half A
                </text>
                <text x="109" y="142" textAnchor="middle" className="fill-teal-800 text-[11px] font-semibold">
                  {step.r} × {step.c / 2}
                </text>
                <text x="109" y="160" textAnchor="middle" className="fill-teal-700 text-[11px] font-semibold">
                  = {fmtIN(step.r * (step.c / 2))}
                </text>
                {/* Right half (amber) */}
                <rect x="172" y="64" width="98" height="128" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
                <text x="221" y="122" textAnchor="middle" className="fill-amber-900 text-[13px] font-bold">
                  Half B
                </text>
                <text x="221" y="142" textAnchor="middle" className="fill-amber-800 text-[11px] font-semibold">
                  {step.r} × {step.c / 2}
                </text>
                <text x="221" y="160" textAnchor="middle" className="fill-amber-700 text-[11px] font-semibold">
                  = {fmtIN(step.r * (step.c / 2))}
                </text>
                {/* Cut line */}
                <line x1="165" y1="48" x2="165" y2="210" stroke="#e11d48" strokeWidth="2.2" strokeDasharray="6 4" />
                <text x="165" y="226" textAnchor="middle" className="fill-rose-700 text-[10px] font-bold">
                  CUT {step.c} ÷ 2
                </text>
              </g>
            )
          ) : (
            <g>
              <text x="340" y="34" textAnchor="middle" className="fill-emerald-800 text-[13px] font-bold">
                Final friendly form:
              </text>
              <rect x="130" y="54" width="420" height="148" rx="14" fill="#d1fae5" stroke="#059669" strokeWidth="2.4" />
              <text x="340" y="118" textAnchor="middle" className="fill-emerald-950 text-[28px] font-extrabold">
                {step.r} × {step.c} = {fmtIN(preset.total)}
              </text>
              <text x="340" y="152" textAnchor="middle" className="fill-emerald-800 text-[13px] font-semibold">
                Same total, way easier to multiply in your head!
              </text>
            </g>
          )}

          {/* Arrow & restacked preview */}
          {hasNext && nextStep && (
            <g>
              <path d="M 294 128 L 340 128" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
              <polygon points="338,120 352,128 338,136" fill="#0f766e" />
              <text x="322" y="112" textAnchor="middle" className="fill-teal-800 text-[10px] font-bold">
                Restack
              </text>
              <text x="505" y="28" textAnchor="middle" className="fill-emerald-800 text-[13px] font-bold">
                Next: {nextStep.r} × {nextStep.c} = {fmtIN(preset.total)}
              </text>

              {isRowCut ? (
                <g>
                  <rect x="366" y="92" width="136" height="78" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
                  <text x="434" y="128" textAnchor="middle" className="fill-teal-900 text-[12px] font-bold">
                    Half A
                  </text>
                  <text x="434" y="146" textAnchor="middle" className="fill-teal-700 text-[11px] font-semibold">
                    {nextStep.r} × {step.c}
                  </text>
                  <rect x="506" y="92" width="136" height="78" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
                  <text x="574" y="128" textAnchor="middle" className="fill-amber-900 text-[12px] font-bold">
                    Half B
                  </text>
                  <text x="574" y="146" textAnchor="middle" className="fill-amber-800 text-[11px] font-semibold">
                    {nextStep.r} × {step.c}
                  </text>
                  <text x="504" y="196" textAnchor="middle" className="fill-slate-700 text-[12px] font-bold">
                    {nextStep.r} tall × {nextStep.c} wide (same area!)
                  </text>
                </g>
              ) : (
                <g>
                  <rect x="404" y="54" width="200" height="76" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
                  <text x="504" y="88" textAnchor="middle" className="fill-teal-900 text-[12px] font-bold">
                    Half A ({step.r} × {nextStep.c})
                  </text>
                  <text x="504" y="106" textAnchor="middle" className="fill-teal-700 text-[11px] font-semibold">
                    = {fmtIN(step.r * nextStep.c)}
                  </text>
                  <rect x="404" y="134" width="200" height="76" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
                  <text x="504" y="168" textAnchor="middle" className="fill-amber-900 text-[12px] font-bold">
                    Half B ({step.r} × {nextStep.c})
                  </text>
                  <text x="504" y="186" textAnchor="middle" className="fill-amber-800 text-[11px] font-semibold">
                    = {fmtIN(step.r * nextStep.c)}
                  </text>
                  <text x="504" y="232" textAnchor="middle" className="fill-slate-700 text-[12px] font-bold">
                    {nextStep.r} tall × {nextStep.c} wide (same area!)
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => handleHalveAttempt('row')}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-teal-300 bg-teal-50 px-3.5 py-1.5 text-xs font-bold text-teal-900 hover:bg-teal-100"
        >
          <Scissors className="h-3.5 w-3.5" />
          Halve {step.r} ({step.r % 2 === 0 ? 'even' : 'odd'})
        </button>
        <button
          type="button"
          onClick={() => handleHalveAttempt('col')}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
        >
          <Scissors className="h-3.5 w-3.5" />
          Halve {step.c} ({step.c % 2 === 0 ? 'even' : 'odd'})
        </button>
        {hasNext ? (
          <button
            type="button"
            onClick={() => {
              setOddWarning(null);
              setStepIdx((i) => i + 1);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-teal-700 bg-teal-700 px-4 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-teal-800"
          >
            Slice &amp; Double →
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setOddWarning(null);
              setStepIdx(0);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay
          </button>
        )}
      </div>

      {(oddWarning || !hasNext) && (
        <CoachTip
          tone={oddWarning ? 'oops' : 'aha'}
          title={oddWarning ? 'Odd' : 'Done'}
        >
          {oddWarning ?? `${step.r} × ${step.c} = ${fmtIN(preset.total)}`}
        </CoachTip>
      )}
    </div>
  );
}

function EdgeColumnView() {
  const [presetId, setPresetId] = useState('4x19');
  const [snipped, setSnipped] = useState(true);
  const [added14, setAdded14] = useState(true);
  const [edge17, setEdge17] = useState('col'); // 'none' | 'col' | 'row' | 'trap'

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={presetId === '4x19'} onClick={() => setPresetId('4x19')}>
          4 × 19 (snip −4)
        </Pill>
        <Pill active={presetId === '14x21'} onClick={() => setPresetId('14x21')}>
          14 × 21 (snap +14)
        </Pill>
        <Pill active={presetId === '17x23'} onClick={() => setPresetId('17x23')}>
          17 × 23 (+1 col or row)
        </Pill>
      </div>

      {presetId === '4x19' && (
        <>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setSnipped((s) => !s)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-400 bg-amber-100 px-4 py-1.5 text-xs font-bold text-amber-950 hover:bg-amber-200"
            >
              <Scissors className="h-3.5 w-3.5" />
              {snipped ? 'Put dotted column back (+4)' : 'Snip dotted column (−4)'}
            </button>
          </div>
          <Scene className="bg-gradient-to-b from-slate-50 to-white p-2 sm:p-3">
            <svg viewBox="0 0 680 250" className="h-auto w-full select-none" role="img" aria-label="4 times 19 equals 4 times 20 minus 4">
              <text x="340" y="28" textAnchor="middle" className="fill-slate-700 text-[13px] font-bold">
                {snipped ? '4 × 19 = (4 × 20) − 4 = 80 − 4 = 76' : 'Full friendly block: 4 × 20 = 80'}
              </text>
              {/* Main 4 x 19 block */}
              <rect x="80" y="54" width="460" height="142" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.2" />
              <text x="310" y="116" textAnchor="middle" className="fill-teal-950 text-[22px] font-extrabold">
                4 × 19 = 76
              </text>
              <text x="310" y="142" textAnchor="middle" className="fill-teal-800 text-[12px] font-semibold">
                19 columns × 4 rows
              </text>
              {/* 4 mini row dividers */}
              {[1, 2, 3].map((i) => (
                <line key={i} x1="80" y1={54 + i * 35.5} x2="540" y2={54 + i * 35.5} stroke="#0f766e" strokeWidth="0.9" opacity="0.25" />
              ))}
              {/* Dotted column of 4 */}
              <g transform={snipped ? 'translate(22, 0)' : 'translate(0, 0)'} opacity={snipped ? 0.85 : 1}>
                <rect
                  x="544"
                  y="54"
                  width="36"
                  height="142"
                  rx="6"
                  fill={snipped ? '#fef3c7' : '#fde68a'}
                  stroke="#d97706"
                  strokeWidth="2"
                  strokeDasharray={snipped ? '5 4' : 'none'}
                />
                {[0, 1, 2, 3].map((i) => (
                  <g key={i}>
                    <rect x="550" y={62 + i * 33} width="24" height="25" rx="4" fill="#fbbf24" opacity={snipped ? 0.55 : 0.9} />
                    <text x="562" y={79 + i * 33} textAnchor="middle" className="fill-amber-950 text-[10px] font-bold">
                      1
                    </text>
                  </g>
                ))}
                <text x="562" y="216" textAnchor="middle" className="fill-amber-800 text-[11px] font-bold">
                  {snipped ? '−4 snipped' : '+4 inside'}
                </text>
              </g>
              <text x="310" y="218" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
                19 cols (1 shy of 20!)
              </text>
            </svg>
          </Scene>
          <CoachTip tone="aha" title="Friendly 20">
            4 × 20 − 4 = 80 − 4 = <strong>76</strong>
          </CoachTip>
        </>
      )}

      {presetId === '14x21' && (
        <>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setAdded14((a) => !a)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-400 bg-emerald-100 px-4 py-1.5 text-xs font-bold text-emerald-950 hover:bg-emerald-200"
            >
              {added14 ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {added14 ? 'Remove green column (−14)' : 'Snap green column (+14)'}
            </button>
          </div>
          <Scene className="bg-gradient-to-b from-slate-50 to-white p-2 sm:p-3">
            <svg viewBox="0 0 680 250" className="h-auto w-full select-none" role="img" aria-label="14 times 21 equals 14 times 20 plus 14">
              <text x="340" y="28" textAnchor="middle" className="fill-slate-700 text-[13px] font-bold">
                {added14 ? '14 × 21 = (14 × 20) + 14 = 280 + 14 = 294' : 'Start with friendly block: 14 × 20 = 280'}
              </text>
              <rect x="86" y="54" width="460" height="148" rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.2" />
              <text x="316" y="118" textAnchor="middle" className="fill-sky-950 text-[22px] font-extrabold">
                14 × 20 = 280
              </text>
              <text x="316" y="144" textAnchor="middle" className="fill-sky-800 text-[12px] font-semibold">
                14 rows × 20 friendly columns
              </text>
              {/* Extra green column */}
              <g opacity={added14 ? 1 : 0.28}>
                <rect
                  x="552"
                  y="54"
                  width="46"
                  height="148"
                  rx="6"
                  fill="#a7f3d0"
                  stroke="#059669"
                  strokeWidth="2"
                  strokeDasharray={added14 ? 'none' : '5 4'}
                />
                <text x="575" y="122" textAnchor="middle" className="fill-emerald-950 text-[13px] font-extrabold">
                  +14
                </text>
                <text x="575" y="140" textAnchor="middle" className="fill-emerald-800 text-[10px] font-bold">
                  1 col
                </text>
                <text x="575" y="220" textAnchor="middle" className="fill-emerald-800 text-[11px] font-bold">
                  14 × 1
                </text>
              </g>
              <text x="64" y="132" textAnchor="end" className="fill-sky-800 text-[12px] font-bold">
                14
              </text>
              <text x="316" y="220" textAnchor="middle" className="fill-sky-800 text-[12px] font-bold">
                20 cols
              </text>
            </svg>
          </Scene>
          <CoachTip tone="aha" title="+14">
            14 × 20 + 14 = 280 + 14 = <strong>294</strong>
          </CoachTip>
        </>
      )}

      {presetId === '17x23' && (
        <>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={edge17 === 'col'} onClick={() => setEdge17('col')}>
              +1 col (+17 → 17 × 24 = 408)
            </Pill>
            <Pill active={edge17 === 'row'} onClick={() => setEdge17('row')}>
              +1 row (+23 → 18 × 23 = 414)
            </Pill>
            <button
              type="button"
              onClick={() => setEdge17('trap')}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                edge17 === 'trap'
                  ? 'border-amber-500 bg-amber-200 text-amber-950'
                  : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
              }`}
            >
              Add 23 for 17 × 24?
            </button>
          </div>
          <Scene className="bg-gradient-to-b from-slate-50 to-white p-2 sm:p-3">
            <svg viewBox="0 0 680 265" className="h-auto w-full select-none" role="img" aria-label="17 times 23 edge column versus edge row">
              <text x="340" y="26" textAnchor="middle" className="fill-slate-700 text-[13px] font-bold">
                {edge17 === 'row'
                  ? '18 × 23 = 391 + 23 = 414'
                  : edge17 === 'trap'
                  ? 'WAIT! Look at how tall the new column is → only 17 boxes!'
                  : '17 × 24 = 391 + 17 = 408'}
              </text>
              {/* Base 17 x 23 */}
              <rect x="130" y="50" width="380" height="145" rx="8" fill="#f1f5f9" stroke="#334155" strokeWidth="2" />
              <text x="320" y="114" textAnchor="middle" className="fill-slate-900 text-[22px] font-extrabold">
                17 × 23 = 391
              </text>
              <text x="320" y="140" textAnchor="middle" className="fill-slate-600 text-[12px] font-semibold">
                17 rows tall × 23 boxes wide
              </text>
              <text x="116" y="128" textAnchor="end" className="fill-emerald-800 text-[13px] font-bold">
                17
              </text>
              <text x="320" y="43" textAnchor="middle" className="fill-sky-800 text-[12px] font-bold">
                23 wide
              </text>

              {/* +1 col (17 tall) */}
              {(edge17 === 'col' || edge17 === 'trap') && (
                <g>
                  <rect
                    x="516"
                    y="50"
                    width="54"
                    height="145"
                    rx="6"
                    fill={edge17 === 'trap' ? '#fde68a' : '#a7f3d0'}
                    stroke={edge17 === 'trap' ? '#d97706' : '#059669'}
                    strokeWidth="2.4"
                  />
                  <text x="543" y="118" textAnchor="middle" className="fill-slate-900 text-[13px] font-extrabold">
                    +17
                  </text>
                  <text x="543" y="138" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
                    not 23!
                  </text>
                  <text x="543" y="214" textAnchor="middle" className="fill-emerald-800 text-[11px] font-bold">
                    17 × 1 col
                  </text>
                </g>
              )}

              {/* +1 row (23 wide) */}
              {edge17 === 'row' && (
                <g>
                  <rect x="130" y="201" width="380" height="42" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.4" />
                  <text x="320" y="227" textAnchor="middle" className="fill-sky-950 text-[13px] font-extrabold">
                    +23 boxes (1 new wide row!)
                  </text>
                </g>
              )}
            </svg>
          </Scene>
          {edge17 === 'trap' ? (
            <CoachTip tone="oops" title="Oops">
              Column height is <strong>17</strong> (not 23) → 391 + 17 = <strong>408</strong>.
            </CoachTip>
          ) : edge17 === 'row' ? (
            <CoachTip tone="aha" title="+1 row">
              391 + 23 = <strong>414</strong>
            </CoachTip>
          ) : (
            <CoachTip tone="aha" title="+1 col">
              391 + 17 = <strong>408</strong>
            </CoachTip>
          )}
        </>
      )}
    </div>
  );
}

function SliceAndTrimTab() {
  const [mode, setMode] = useState('slice');
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-center gap-2">
        <Pill active={mode === 'slice'} onClick={() => setMode('slice')}>
          Slice &amp; Double
        </Pill>
        <Pill active={mode === 'edge'} onClick={() => setMode('edge')}>
          Edge Column (±1)
        </Pill>
      </div>
      {mode === 'slice' ? <SliceAndDoubleView /> : <EdgeColumnView />}
    </div>
  );
}

function FiveWaysAndFarmTab() {
  const [mode, setMode] = useState('five');
  const [wayId, setWayId] = useState('w1');
  const [farmId, setFarmId] = useState('milk');

  const way = FIVE_WAYS_90.find((w) => w.id === wayId) ?? FIVE_WAYS_90[0];
  const farm = FARM_PRESETS.find((f) => f.id === farmId) ?? FARM_PRESETS[0];

  // Draw 5 rows x 18 cols tray for 18 x 5 = 90
  const cols = way.id === 'w5' ? 20 : 18;
  const rows = 5;
  const tileW = way.id === 'w5' ? 26 : 28;
  const tileH = 26;
  const gap = 3;
  const gridW = cols * tileW + (cols - 1) * gap;
  const startX = (680 - gridW) / 2;
  const startY = 66;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-center gap-2">
        <Pill active={mode === 'five'} onClick={() => setMode('five')}>
          5 Ways for 18 × 5 = 90
        </Pill>
        <Pill active={mode === 'farm'} onClick={() => setMode('farm')}>
          Farm &amp; School
        </Pill>
      </div>

      {mode === 'five' ? (
        <>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {FIVE_WAYS_90.map((w) => {
              const active = w.id === wayId;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setWayId(w.id)}
                  className={`cursor-pointer rounded-xl border px-2 py-2 text-center transition ${
                    active
                      ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-mono text-xs font-extrabold tabular-nums">{w.expr}</div>
                </button>
              );
            })}
          </div>

          <Scene className="bg-gradient-to-b from-slate-50 to-white p-2 sm:p-3">
            <svg viewBox="0 0 680 265" className="h-auto w-full select-none" role="img" aria-label={`18 times 5 visual split: ${way.expr}`}>
              <text x="340" y="28" textAnchor="middle" className="fill-slate-800 text-[15px] font-extrabold">
                {way.expr}
              </text>
              <text x="340" y="48" textAnchor="middle" className="fill-slate-600 text-[12px] font-semibold">
                {way.note}
              </text>

              {Array.from({ length: rows }, (_, r) =>
                Array.from({ length: cols }, (_, c) => {
                  let fill = '#99f6e4';
                  let stroke = '#0f766e';
                  let dashed = false;
                  let opacity = 1;

                  if (way.id === 'w1' && c >= 9) {
                    fill = '#fde68a';
                    stroke = '#d97706';
                  } else if (way.id === 'w2' && r >= 4) {
                    fill = '#fde68a';
                    stroke = '#d97706';
                  } else if (way.id === 'w3' && c >= 8) {
                    fill = '#fde68a';
                    stroke = '#d97706';
                  } else if (way.id === 'w4' && c >= 9) {
                    fill = '#fde68a';
                    stroke = '#d97706';
                  } else if (way.id === 'w5' && c >= 18) {
                    fill = '#fecdd3';
                    stroke = '#e11d48';
                    dashed = true;
                    opacity = 0.7;
                  }

                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={startX + c * (tileW + gap)}
                      y={startY + r * (tileH + gap)}
                      width={tileW}
                      height={tileH}
                      rx="4"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth="1.2"
                      strokeDasharray={dashed ? '3 2' : 'none'}
                      opacity={opacity}
                    />
                  );
                })
              )}

              {/* Bottom annotations */}
              {way.id === 'w1' && (
                <>
                  <text x={startX + 4.5 * (tileW + gap)} y={232} textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">
                    9 × 5 = 45
                  </text>
                  <text x={startX + 13.5 * (tileW + gap)} y={232} textAnchor="middle" className="fill-amber-800 text-[13px] font-bold">
                    9 × 5 = 45
                  </text>
                </>
              )}
              {way.id === 'w2' && (
                <>
                  <text x={340} y={232} textAnchor="middle" className="fill-slate-800 text-[13px] font-bold">
                    <tspan className="fill-teal-800">Top 4 rows = 72</tspan>
                    {'  +  '}
                    <tspan className="fill-amber-800">Bottom 1 row = 18</tspan>
                  </text>
                </>
              )}
              {way.id === 'w3' && (
                <>
                  <text x={startX + 4 * (tileW + gap)} y={232} textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">
                    8 × 5 = 40
                  </text>
                  <text x={startX + 13 * (tileW + gap)} y={232} textAnchor="middle" className="fill-amber-800 text-[13px] font-bold">
                    10 × 5 = 50
                  </text>
                </>
              )}
              {way.id === 'w4' && (
                <>
                  <text x={340} y={232} textAnchor="middle" className="fill-slate-800 text-[13px] font-bold">
                    Stack the amber 9×5 under the teal 9×5 → 9 across × 10 tall = 90!
                  </text>
                </>
              )}
              {way.id === 'w5' && (
                <>
                  <text x={startX + 9 * (tileW + gap)} y={232} textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">
                    Keep 18 × 5 = 90
                  </text>
                  <text x={startX + 19 * (tileW + gap)} y={232} textAnchor="middle" className="fill-rose-700 text-[13px] font-bold">
                    −10
                  </text>
                </>
              )}
            </svg>
          </Scene>
          <CoachTip tone="info" title="Same 90">
            All 5 splits = <strong>90</strong>
          </CoachTip>
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {FARM_PRESETS.map((f) => (
              <Pill key={f.id} active={f.id === farmId} onClick={() => setFarmId(f.id)}>
                {f.title} ({f.a} × {f.b})
              </Pill>
            ))}
          </div>

          <Scene className="bg-gradient-to-b from-emerald-50/40 to-white p-2 sm:p-3">
            <svg viewBox="0 0 680 245" className="h-auto w-full select-none" role="img" aria-label={farm.story}>
              <text x="340" y="28" textAnchor="middle" className="fill-slate-800 text-[14px] font-bold">
                {farm.story}
              </text>

              {farm.id === 'milk' && (
                <g>
                  <rect x="88" y="60" width="440" height="118" rx="10" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.2" />
                  <text x="308" y="114" textAnchor="middle" className="fill-teal-950 text-[24px] font-extrabold">
                    29 × 5 = 145 L
                  </text>
                  <text x="308" y="140" textAnchor="middle" className="fill-teal-800 text-[12px] font-semibold">
                    150 L − 5 L = 145 L
                  </text>
                  <rect x="534" y="60" width="58" height="118" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" />
                  <text x="563" y="118" textAnchor="middle" className="fill-amber-900 text-[14px] font-extrabold">
                    −5 L
                  </text>
                  <text x="563" y="138" textAnchor="middle" className="fill-amber-800 text-[10px] font-bold">
                    1 cow
                  </text>
                </g>
              )}

              {farm.id === 'seats' && (
                <g>
                  <rect x="70" y="62" width="190" height="116" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                  <text x="165" y="114" textAnchor="middle" className="fill-sky-950 text-[18px] font-extrabold">
                    35 × 42
                  </text>
                  <text x="165" y="138" textAnchor="middle" className="fill-sky-800 text-[12px] font-semibold">
                    Double 35, Halve 42
                  </text>
                  <path d="M 278 120 L 328 120" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
                  <polygon points="326,112 340,120 326,128" fill="#0f766e" />
                  <rect x="358" y="62" width="252" height="116" rx="10" fill="#d1fae5" stroke="#059669" strokeWidth="2.2" />
                  <text x="484" y="114" textAnchor="middle" className="fill-emerald-950 text-[22px] font-extrabold">
                    70 × 21 = 1,470
                  </text>
                  <text x="484" y="138" textAnchor="middle" className="fill-emerald-800 text-[12px] font-semibold">
                    seats (same auditorium!)
                  </text>
                </g>
              )}

              {farm.id === 'books' && (
                <g>
                  <rect x="72" y="60" width="448" height="118" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.2" />
                  <text x="296" y="114" textAnchor="middle" className="fill-sky-950 text-[24px] font-extrabold">
                    297 × 18 = 5,346 kg
                  </text>
                  <text x="296" y="140" textAnchor="middle" className="fill-sky-800 text-[12px] font-semibold">
                    300 × 18 = 5,400 kg  −  3 × 18 = 54 kg
                  </text>
                  <rect x="526" y="60" width="84" height="118" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" />
                  <text x="568" y="116" textAnchor="middle" className="fill-amber-900 text-[15px] font-extrabold">
                    −54 kg
                  </text>
                  <text x="568" y="136" textAnchor="middle" className="fill-amber-800 text-[10px] font-bold">
                    3 boxes
                  </text>
                </g>
              )}

              <text x="340" y="216" textAnchor="middle" className="fill-slate-700 text-[13px] font-bold">
                Friendly shortcut: {farm.hint} = {fmtIN(farm.total)} {farm.unit}
              </text>
            </svg>
          </Scene>

          <CoachTip tone="aha" title="Total">
            <strong>{fmtIN(farm.total)} {farm.unit}</strong>
          </CoachTip>
        </>
      )}
    </div>
  );
}

function BonusPuzzlesTab() {
  const [sub, setSub] = useState('clues');
  const [activeClues, setActiveClues] = useState(['a', 'b', 'c', 'd', 'e', 'f']);
  const [nearId, setNearId] = useState('23x5');
  const [triVal, setTriVal] = useState(3);
  const [sqVal, setSqVal] = useState(4);
  const [numA, setNumA] = useState(4);
  const [numB, setNumB] = useState(2);

  const toggleClue = (id) => {
    setActiveClues((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const matchingNums = useMemo(() => {
    const chosen = P71_CLUES.filter((c) => activeClues.includes(c.id));
    return HUNDRED_NUMS.filter((n) => chosen.every((c) => c.test(n)));
  }, [activeClues]);

  const hasDandG = activeClues.includes('d') && activeClues.includes('g');
  const hasHConflict =
    !hasDandG &&
    activeClues.includes('h') &&
    matchingNums.length === 0 &&
    activeClues.includes('c') &&
    activeClues.includes('d') &&
    activeClues.includes('f');

  const activeNear = NEAR_100.find((x) => x.id === nearId) ?? NEAR_100[1];
  const shapeOk = triVal * sqVal === 12 && triVal + triVal === 6;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={sub === 'clues'} onClick={() => setSub('clues')}>
          0–99 Clue Filter
        </Pill>
        <Pill active={sub === 'near'} onClick={() => setSub('near')}>
          2, 5, 3 Near 100
        </Pill>
        <Pill active={sub === 'pairs'} onClick={() => setSub('pairs')}>
          Quick Pairs
        </Pill>
      </div>

      {sub === 'clues' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {P71_CLUES.map((c) => {
              const on = activeClues.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggleClue(c.id)}
                  className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                    on
                      ? c.conflict
                        ? 'border-amber-500 bg-amber-200 text-amber-950'
                        : 'border-teal-700 bg-teal-700 text-white'
                      : c.conflict
                      ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              Matches: <span className="font-mono text-teal-800">{matchingNums.length}</span>
              {matchingNums.length > 0 && matchingNums.length <= 6 && (
                <span className="ml-1.5 font-mono text-emerald-700">
                  ({matchingNums.join(', ')})
                </span>
              )}
            </span>
            <button
              type="button"
              onClick={() => setActiveClues(['a', 'b', 'c', 'd', 'e', 'f'])}
              className="cursor-pointer rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
            >
              Clues a–f
            </button>
            <button
              type="button"
              onClick={() => setActiveClues(['a', 'b', 'c', 'd', 'e', 'f', 'h'])}
              className="cursor-pointer rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
            >
              a–f + h
            </button>
            <button
              type="button"
              onClick={() => setActiveClues([])}
              className="cursor-pointer rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
            >
              Clear
            </button>
          </div>

          <Scene className="p-2 sm:p-3">
            <div className="mx-auto grid max-w-md grid-cols-10 gap-1">
              {HUNDRED_NUMS.map((n) => {
                const match = matchingNums.includes(n);
                return (
                  <div
                    key={n}
                    className={`flex aspect-square items-center justify-center rounded-md border font-mono text-[11px] font-bold tabular-nums transition ${
                      match
                        ? 'border-teal-700 bg-teal-600 text-white shadow-2xs'
                        : 'border-slate-100 bg-slate-50 text-slate-300'
                    }`}
                  >
                    {n}
                  </div>
                );
              })}
            </div>
          </Scene>

          {hasDandG ? (
            <CoachTip tone="oops" title="Conflict">
              p. 71 conflict: (d) odd vs (g) even
            </CoachTip>
          ) : hasHConflict ? (
            <CoachTip tone="oops" title="0 matches">
              9, 27, 45 all have even tens — uncheck (d), turn on (g) + (h) → <strong>18</strong>.
            </CoachTip>
          ) : matchingNums.length === 1 ? (
            <CoachTip tone="aha" title="Found">
              Only <strong>{matchingNums[0]}</strong> matches.
            </CoachTip>
          ) : null}
        </div>
      )}

      {sub === 'near' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {NEAR_100.map((item) => (
              <Pill key={item.id} active={nearId === item.id} onClick={() => setNearId(item.id)}>
                {item.expr} = {item.val}
              </Pill>
            ))}
          </div>

          <Scene className="bg-gradient-to-b from-sky-50/40 to-white p-2 sm:p-3">
            <svg viewBox="0 0 680 205" className="h-auto w-full select-none" role="img" aria-label="Number line comparing distance from 100">
              {/* Target 100 line */}
              {(() => {
                const toX = (v) => 56 + ((v - 55) / 115) * 568;
                const x100 = toX(100);
                const xAct = toX(activeNear.val);
                return (
                  <>
                    <line x1={x100} y1="24" x2={x100} y2="162" stroke="#059669" strokeWidth="2.5" strokeDasharray="5 4" />
                    <text x={x100} y="18" textAnchor="middle" className="fill-emerald-800 text-[12px] font-extrabold">
                      GOAL: 100
                    </text>

                    {/* Base axis */}
                    <line x1="48" y1="132" x2="632" y2="132" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
                    {[60, 80, 100, 120, 140, 160].map((tick) => (
                      <g key={tick}>
                        <line x1={toX(tick)} y1="126" x2={toX(tick)} y2="138" stroke="#334155" strokeWidth="2" />
                        <text x={toX(tick)} y="156" textAnchor="middle" className="fill-slate-600 text-[11px] font-bold">
                          {tick}
                        </text>
                      </g>
                    ))}

                    {/* Distance bracket for active */}
                    <line x1={x100} y1="86" x2={xAct} y2="86" stroke={activeNear.best ? '#059669' : '#d97706'} strokeWidth="4" strokeLinecap="round" />
                    <text
                      x={(x100 + xAct) / 2}
                      y="74"
                      textAnchor="middle"
                      className={`${activeNear.best ? 'fill-emerald-800' : 'fill-amber-900'} text-[13px] font-extrabold`}
                    >
                      gap = {activeNear.gap}
                    </text>

                    {/* All pins */}
                    {NEAR_100.map((p) => {
                      const px = toX(p.val);
                      const isSel = p.id === nearId;
                      return (
                        <g key={p.id}>
                          <circle
                            cx={px}
                            cy="132"
                            r={isSel ? 9 : 6}
                            fill={p.best ? '#10b981' : isSel ? '#f59e0b' : '#94a3b8'}
                            stroke="#ffffff"
                            strokeWidth="2"
                          />
                          <text
                            x={px}
                            y={p.val === 75 ? 186 : 176}
                            textAnchor="middle"
                            className={`text-[11px] font-bold ${isSel ? 'fill-slate-900' : 'fill-slate-400'}`}
                          >
                            {p.val}
                          </text>
                        </g>
                      );
                    })}
                  </>
                );
              })()}
            </svg>
          </Scene>

          <CoachTip tone={activeNear.best ? 'aha' : 'info'} title={activeNear.best ? 'Closest' : `Gap: ${activeNear.gap}`}>
            {activeNear.best ? (
              <><strong>23 × 5 = 115</strong> (gap 15)</>
            ) : (
              <><strong>{activeNear.expr} = {activeNear.val}</strong> (gap {activeNear.gap})</>
            )}
          </CoachTip>
        </div>
      )}

      {sub === 'pairs' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {/* Shape clue */}
          <Scene className="flex flex-col gap-3 p-4">
            <div className="text-center text-xs font-bold uppercase tracking-wide text-teal-800">
              Shape Clue (Same Shape = Same Value)
            </div>
            <div className="flex flex-col items-center gap-1.5 rounded-xl bg-teal-50/70 py-2.5 font-mono text-sm font-extrabold text-teal-950">
              <div>▲ × ■ = 12</div>
              <div>▲ + ▲ = 6</div>
            </div>
            <div className="flex items-center justify-around gap-2 text-xs font-bold">
              <label className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                <span className="text-teal-700">▲ =</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={triVal}
                  onChange={(e) => setTriVal(Math.max(1, Math.min(12, Math.trunc(Number(e.target.value) || 1))))}
                  className="w-12 rounded border border-slate-200 px-1.5 py-0.5 text-center font-mono text-sm"
                />
              </label>
              <label className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                <span className="text-amber-700">■ =</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={sqVal}
                  onChange={(e) => setSqVal(Math.max(1, Math.min(12, Math.trunc(Number(e.target.value) || 1))))}
                  className="w-12 rounded border border-slate-200 px-1.5 py-0.5 text-center font-mono text-sm"
                />
              </label>
            </div>
            <div
              className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                shapeOk ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-50 text-amber-900'
              }`}
            >
              {shapeOk ? (
                <>
                  <Check className="h-3.5 w-3.5" />3 × 4 = 12 &amp; 3 + 3 = 6!
                </>
              ) : (
                <>
                  Now: {triVal}×{sqVal}={triVal * sqVal}, {triVal}+{triVal}={triVal * 2}
                </>
              )}
            </div>
          </Scene>

          {/* Make Your Own Numbers */}
          <Scene className="flex flex-col gap-3 p-4">
            <div className="text-center text-xs font-bold uppercase tracking-wide text-sky-800">
              Make Your Own Numbers
            </div>
            <div className="flex items-center justify-center gap-3 text-xs font-bold">
              <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1">
                <button type="button" aria-label="Decrease A" onClick={() => setNumA((v) => Math.max(0, v - 1))} className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-slate-100">
                  <Minus className="h-3 w-3" />
                </button>
                <span className="min-w-[2.5rem] text-center font-mono text-sm text-sky-900">A={numA}</span>
                <button type="button" aria-label="Increase A" onClick={() => setNumA((v) => Math.min(20, v + 1))} className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-slate-100">
                  <Plus className="h-3 w-3" />
                </button>
              </div>
              <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1">
                <button type="button" aria-label="Decrease B" onClick={() => setNumB((v) => Math.max(0, v - 1))} className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-slate-100">
                  <Minus className="h-3 w-3" />
                </button>
                <span className="min-w-[2.5rem] text-center font-mono text-sm text-amber-900">B={numB}</span>
                <button type="button" aria-label="Increase B" onClick={() => setNumB((v) => Math.min(12, v + 1))} className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-slate-100">
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 font-mono text-xs font-bold tabular-nums">
              <div className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-center text-slate-800">
                {numA} + {numB} = {numA + numB}
              </div>
              <div className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-center text-slate-800">
                {numA} − {numB} = {numA - numB}
              </div>
              <div className="rounded-lg bg-sky-50 px-2.5 py-1.5 text-center text-sky-900">
                {numA} × {numB} = {numA * numB}
              </div>
              <div className={`rounded-lg px-2.5 py-1.5 text-center ${numB === 0 ? 'bg-amber-100 text-amber-900' : 'bg-emerald-50 text-emerald-900'}`}>
                {numB === 0
                  ? "Can't ÷ by 0!"
                  : numA % numB === 0
                  ? `${numA} ÷ ${numB} = ${numA / numB}`
                  : `${numA} ÷ ${numB} = ${Math.floor(numA / numB)} R${numA % numB}`}
              </div>
            </div>
            <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-slate-500">
              <Sparkles className="h-3 w-3 text-teal-600" />
              B = 0 checks ÷0 guard
            </div>
          </Scene>
        </div>
      )}
    </div>
  );
}

export default function S01DairyArraySim() {
  const [tab, setTab] = useState('pack');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'pack' && <PackAndFlipTab />}
      {tab === 'slice' && <SliceAndTrimTab />}
      {tab === 'ways' && <FiveWaysAndFarmTab />}
      {tab === 'puzzles' && <BonusPuzzlesTab />}
    </LabShell>
  );
}
