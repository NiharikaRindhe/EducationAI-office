import { useState } from 'react';
import {
  GitBranch,
  Minus,
  Plus,
  RotateCcw,
  Scissors,
} from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch09Art';
import { fmtIN } from './ch09Configs';

const TABS = [
  { id: 'add', label: 'Split & Add' },
  { id: 'sub', label: 'Split & Subtract' },
  { id: 'halve', label: 'Keep Halving' },
  { id: 'twin', label: 'Twin Scaling Bars' },
];

const SPLIT_ADD_PRESETS = [
  {
    id: 'p1248',
    label: '1,248 ÷ 6',
    dividend: 1248,
    divisor: 6,
    quotient: 208,
    splits: [
      { id: 'a', label: '1,200 + 48', p1: 1200, p2: 48, q1: 200, q2: 8 },
      { id: 'b', label: '600 + 648', p1: 600, p2: 648, q1: 100, q2: 108 },
    ],
  },
  {
    id: 'p265',
    label: '265 ÷ 5',
    dividend: 265,
    divisor: 5,
    quotient: 53,
    splits: [
      { id: 'a', label: '250 + 15', p1: 250, p2: 15, q1: 50, q2: 3 },
      { id: 'b', label: '200 + 65', p1: 200, p2: 65, q1: 40, q2: 13 },
    ],
  },
  {
    id: 'p4824',
    label: '4,824 ÷ 24',
    dividend: 4824,
    divisor: 24,
    quotient: 201,
    splits: [
      { id: 'a', label: '4,800 + 24', p1: 4800, p2: 24, q1: 200, q2: 1 },
      { id: 'b', label: '2,400 + 2,424', p1: 2400, p2: 2424, q1: 100, q2: 101 },
    ],
  },
  {
    id: 'p775',
    label: '775 ÷ 25',
    dividend: 775,
    divisor: 25,
    quotient: 31,
    splits: [
      { id: 'a', label: '750 + 25', p1: 750, p2: 25, q1: 30, q2: 1 },
      { id: 'b', label: '500 + 275', p1: 500, p2: 275, q1: 20, q2: 11 },
    ],
  },
  {
    id: 'p9648',
    label: '9,648 ÷ 48',
    dividend: 9648,
    divisor: 48,
    quotient: 201,
    splits: [
      { id: 'a', label: '9,600 + 48', p1: 9600, p2: 48, q1: 200, q2: 1 },
      { id: 'b', label: '4,800 + 4,848', p1: 4800, p2: 4848, q1: 100, q2: 101 },
    ],
  },
];

const SPLIT_SUB_PRESETS = [
  {
    id: 's1992',
    label: '1,992 ÷ 4',
    dividend: 1992,
    divisor: 4,
    roundUp: 2000,
    extra: 8,
    qRound: 500,
    qExtra: 2,
    quotient: 498,
    wrong: 502,
    oopsText: 'Subtract extra shares: 500 − 2 = 498.',
  },
  {
    id: 's1560',
    label: '1,560 ÷ 8',
    dividend: 1560,
    divisor: 8,
    roundUp: 1600,
    extra: 40,
    qRound: 200,
    qExtra: 5,
    quotient: 195,
    wrong: 205,
    oopsText: 'Subtract extra shares: 200 − 5 = 195.',
  },
];

const HALVE_PRESETS = [
  { id: 'h128', label: '128 ÷ 4', start: 128, divisor: 4, maxSteps: 2, note: '÷4 = halve twice: 128 → 64 → 32.' },
  { id: 'h168', label: '168 ÷ 8', start: 168, divisor: 8, maxSteps: 3, note: '÷8 = halve 3 times: 168 → 84 → 42 → 21.' },
  { id: 'h144', label: '144 ÷ 4', start: 144, divisor: 4, maxSteps: 2, note: '÷4 = halve twice: 144 → 72 → 36.' },
];

const TWIN_PRESETS = [
  { id: 't1', label: '340 ÷ 34', dividend: 340, divisor: 34 },
  { id: 't2', label: '340 ÷ 17', dividend: 340, divisor: 17 },
  { id: 't3', label: '680 ÷ 34', dividend: 680, divisor: 34 },
  { id: 't4', label: '680 ÷ 17', dividend: 680, divisor: 17 },
  { id: 't5', label: '170 ÷ 17', dividend: 170, divisor: 17 },
  { id: 't6', label: '680 ÷ 68', dividend: 680, divisor: 68 },
];

function SplitAddTab() {
  const [presetId, setPresetId] = useState(SPLIT_ADD_PRESETS[0].id);
  const [splitIdx, setSplitIdx] = useState(0);
  const [chopped, setChopped] = useState(true);

  const preset = SPLIT_ADD_PRESETS.find((p) => p.id === presetId) || SPLIT_ADD_PRESETS[0];
  const split = preset.splits[splitIdx] || preset.splits[0];

  const totalBarW = 496;
  const rawW1 = Math.round((split.p1 / preset.dividend) * totalBarW);
  const w1 = Math.max(150, Math.min(346, rawW1));
  const w2 = totalBarW - w1;
  const startX = (600 - totalBarW) / 2;
  const shift = chopped ? 12 : 0;
  const c1 = startX + w1 / 2 - shift;
  const c2 = startX + w1 + w2 / 2 + shift;

  return (
    <Scene className="flex flex-col gap-3 p-3 sm:p-4">
      <div className="flex flex-wrap justify-center gap-1.5">
        {SPLIT_ADD_PRESETS.map((p) => (
          <Pill
            key={p.id}
            active={presetId === p.id}
            onClick={() => {
              setPresetId(p.id);
              setSplitIdx(0);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-bold text-slate-500">Split:</span>
        {preset.splits.map((s, idx) => (
          <Pill key={s.id} active={splitIdx === idx} onClick={() => setSplitIdx(idx)}>
            {s.label}
          </Pill>
        ))}
        <Pill active={chopped} onClick={() => setChopped((v) => !v)}>
          <span className="inline-flex items-center gap-1">
            <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
            {chopped ? 'Join Bar' : 'Chop & Divide'}
          </span>
        </Pill>
      </div>

      <svg
        viewBox="0 0 600 218"
        className="w-full rounded-xl bg-amber-50/35"
        role="img"
        aria-label={`${fmtIN(preset.dividend)} split into ${fmtIN(split.p1)} and ${fmtIN(split.p2)}, divided by ${preset.divisor} gives ${fmtIN(preset.quotient)}`}
      >
        <text x="300" y="24" textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-bold">
          {fmtIN(preset.dividend)} ÷ {preset.divisor} = ({fmtIN(split.p1)} + {fmtIN(split.p2)}) ÷ {preset.divisor}
        </text>

        {/* Left tray */}
        <g style={{ transform: `translateX(-${shift}px)`, transition: 'transform 350ms ease' }}>
          <rect
            x={startX}
            y="42"
            width={w1}
            height="54"
            rx="12"
            fill="#fde68a"
            stroke="#b45309"
            strokeWidth="2.4"
          />
          <text x={startX + w1 / 2} y="75" textAnchor="middle" className="fill-amber-950 font-mono text-[17px] font-bold">
            {fmtIN(split.p1)}
          </text>
        </g>

        {/* Right tray */}
        <g style={{ transform: `translateX(${shift}px)`, transition: 'transform 350ms ease' }}>
          <rect
            x={startX + w1}
            y="42"
            width={w2}
            height="54"
            rx="12"
            fill="#99f6e4"
            stroke="#0f766e"
            strokeWidth="2.4"
          />
          <text x={startX + w1 + w2 / 2} y="75" textAnchor="middle" className="fill-teal-950 font-mono text-[17px] font-bold">
            {fmtIN(split.p2)}
          </text>
        </g>

        {/* Division steps when chopped */}
        {chopped && (
          <g>
            {/* Divide arrows */}
            <line x1={c1} y1="98" x2={c1} y2="122" stroke="#b45309" strokeWidth="2.2" />
            <polygon points={`${c1 - 5},118 ${c1},126 ${c1 + 5},118`} fill="#b45309" />
            <text x={c1 + 8} y="114" className="fill-amber-900 font-mono text-[11px] font-bold">
              ÷ {preset.divisor}
            </text>

            <line x1={c2} y1="98" x2={c2} y2="122" stroke="#0f766e" strokeWidth="2.2" />
            <polygon points={`${c2 - 5},118 ${c2},126 ${c2 + 5},118`} fill="#0f766e" />
            <text x={c2 + 8} y="114" className="fill-teal-900 font-mono text-[11px] font-bold">
              ÷ {preset.divisor}
            </text>

            {/* Partial quotient pills */}
            <rect x={c1 - 52} y="128" width="104" height="34" rx="17" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x={c1} y="150" textAnchor="middle" className="fill-amber-950 font-mono text-[15px] font-bold">
              {fmtIN(split.q1)}
            </text>

            <text x="300" y="151" textAnchor="middle" className="fill-slate-600 font-mono text-[18px] font-bold">
              +
            </text>

            <rect x={c2 - 52} y="128" width="104" height="34" rx="17" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
            <text x={c2} y="150" textAnchor="middle" className="fill-teal-950 font-mono text-[15px] font-bold">
              {fmtIN(split.q2)}
            </text>

            {/* Final sum */}
            <rect x="200" y="176" width="200" height="32" rx="16" fill="#0f766e" />
            <text x="300" y="197" textAnchor="middle" className="fill-white font-mono text-[15px] font-bold">
              {fmtIN(split.q1)} + {fmtIN(split.q2)} = {fmtIN(preset.quotient)}
            </text>
          </g>
        )}
      </svg>

      <CoachTip tone="aha" title="Same Answer">
        Both splits = <strong>{fmtIN(preset.quotient)}</strong>.
      </CoachTip>
    </Scene>
  );
}

function SplitSubTab() {
  const [presetId, setPresetId] = useState(SPLIT_SUB_PRESETS[0].id);
  const [showOops, setShowOops] = useState(false);

  const p = SPLIT_SUB_PRESETS.find((x) => x.id === presetId) || SPLIT_SUB_PRESETS[0];

  return (
    <Scene className="flex flex-col gap-3 p-3 sm:p-4">
      <div className="flex flex-wrap justify-center gap-2">
        {SPLIT_SUB_PRESETS.map((item) => (
          <Pill
            key={item.id}
            active={presetId === item.id}
            onClick={() => {
              setPresetId(item.id);
              setShowOops(false);
            }}
          >
            {item.label}
          </Pill>
        ))}
      </div>

      <svg
        viewBox="0 0 600 206"
        className="w-full rounded-xl bg-slate-50/80"
        role="img"
        aria-label={`${fmtIN(p.dividend)} equals ${fmtIN(p.roundUp)} minus ${p.extra}. Divided by ${p.divisor} gives ${fmtIN(p.quotient)}`}
      >
        {/* Top brace for roundUp */}
        <path d="M 62 38 L 62 28 L 538 28 L 538 38" fill="none" stroke="#475569" strokeWidth="1.8" />
        <rect x="215" y="14" width="170" height="22" rx="11" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="300" y="29" textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
          Round up: {fmtIN(p.roundUp)}
        </text>

        {/* Real bar */}
        <rect x="62" y="46" width="388" height="54" rx="12" fill="#fde68a" stroke="#b45309" strokeWidth="2.4" />
        <text x="256" y="79" textAnchor="middle" className="fill-amber-950 font-mono text-[18px] font-bold">
          Real: {fmtIN(p.dividend)}
        </text>

        {/* Dashed overshoot bar */}
        <rect
          x="456"
          y="46"
          width="82"
          height="54"
          rx="10"
          fill="#fecaca"
          fillOpacity="0.65"
          stroke="#b91c1c"
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />
        <text x="497" y="69" textAnchor="middle" className="fill-rose-900 font-mono text-[13px] font-bold">
          +{p.extra}
        </text>
        <text x="497" y="87" textAnchor="middle" className="fill-rose-800 text-[10px] font-bold">
          extra
        </text>

        {/* Division row */}
        <rect x="86" y="118" width="190" height="36" rx="12" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.8" />
        <text x="181" y="141" textAnchor="middle" className="fill-teal-950 font-mono text-[13px] font-bold">
          {fmtIN(p.roundUp)} ÷ {p.divisor} = {fmtIN(p.qRound)}
        </text>

        <text x="300" y="142" textAnchor="middle" className={`font-mono text-[20px] font-bold ${showOops ? 'fill-rose-700' : 'fill-teal-900'}`}>
          {showOops ? '+' : '−'}
        </text>

        <rect x="324" y="118" width="190" height="36" rx="12" fill="#fee2e2" stroke="#b91c1c" strokeWidth="1.8" />
        <text x="419" y="141" textAnchor="middle" className="fill-rose-950 font-mono text-[13px] font-bold">
          {p.extra} ÷ {p.divisor} = {p.qExtra}
        </text>

        {/* Result ribbon */}
        <rect
          x="170"
          y="166"
          width="260"
          height="30"
          rx="15"
          fill={showOops ? '#b91c1c' : '#0f766e'}
        />
        <text x="300" y="186" textAnchor="middle" className="fill-white font-mono text-[14px] font-bold">
          {showOops
            ? `Oops! ${fmtIN(p.qRound)} + ${p.qExtra} = ${fmtIN(p.wrong)}?`
            : `${fmtIN(p.qRound)} − ${p.qExtra} = ${fmtIN(p.quotient)}`}
        </text>
      </svg>

      <div className="flex flex-wrap justify-center gap-2">
        <Pill active={!showOops} onClick={() => setShowOops(false)}>
          <span className="inline-flex items-center gap-1">
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            Subtract: {fmtIN(p.qRound)} − {p.qExtra} = {fmtIN(p.quotient)}
          </span>
        </Pill>
        <Pill active={showOops} onClick={() => setShowOops(true)}>
          <span className="inline-flex items-center gap-1">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Oops: {fmtIN(p.qRound)} + {p.qExtra} = {fmtIN(p.wrong)}?
          </span>
        </Pill>
      </div>

      {showOops ? (
        <CoachTip tone="oops" title="Subtract">
          {p.oopsText}
        </CoachTip>
      ) : (
        <CoachTip tone="aha" title="Overshoot">
          {fmtIN(p.qRound)} − {p.qExtra} = <strong>{fmtIN(p.quotient)}</strong>.
        </CoachTip>
      )}
    </Scene>
  );
}

function KeepHalvingTab() {
  const [presetId, setPresetId] = useState(HALVE_PRESETS[1].id);
  const [level, setLevel] = useState(0);

  const p = HALVE_PRESETS.find((x) => x.id === presetId) || HALVE_PRESETS[0];

  const rows = [];
  for (let l = 0; l <= p.maxSteps; l += 1) {
    const count = 2 ** l;
    const val = p.start / count;
    rows.push({ level: l, count, val });
  }

  const yPos = [34, 96, 158, 218];
  const nodeCenters = (count) => {
    const left = 46;
    const right = 554;
    const span = right - left;
    return Array.from({ length: count }).map((_, i) => left + (span * (i + 0.5)) / count);
  };

  return (
    <Scene className="flex flex-col gap-3 p-3 sm:p-4">
      <div className="flex flex-wrap justify-center gap-2">
        {HALVE_PRESETS.map((item) => (
          <Pill
            key={item.id}
            active={presetId === item.id}
            onClick={() => {
              setPresetId(item.id);
              setLevel(0);
            }}
          >
            {item.label}
          </Pill>
        ))}
      </div>

      <svg
        viewBox="0 0 600 248"
        className="w-full rounded-xl bg-teal-50/35"
        role="img"
        aria-label={`Halving tree for ${p.label}`}
      >
        {/* Draw edges up to current level */}
        {rows.slice(0, level).map((row) => {
          const parents = nodeCenters(row.count);
          const children = nodeCenters(row.count * 2);
          const py = yPos[row.level];
          const cy = yPos[row.level + 1];
          return (
            <g key={`edges-${row.level}`}>
              {parents.map((px, i) => (
                <g key={`e-${row.level}-${i}`}>
                  <line x1={px} y1={py + 18} x2={children[2 * i]} y2={cy - 18} stroke="#0f766e" strokeWidth="2" />
                  <line x1={px} y1={py + 18} x2={children[2 * i + 1]} y2={cy - 18} stroke="#0f766e" strokeWidth="2" />
                </g>
              ))}
              <text x="18" y={(py + cy) / 2 + 4} className="fill-teal-800 font-mono text-[11px] font-bold">
                ÷2
              </text>
            </g>
          );
        })}

        {/* Draw nodes up to current level */}
        {rows.slice(0, level + 1).map((row) => {
          const xs = nodeCenters(row.count);
          const cy = yPos[row.level];
          const isLeaf = row.level === level;
          const isFinal = row.level === p.maxSteps && isLeaf;
          const pillW = row.count === 8 ? 44 : row.count === 4 ? 62 : 76;
          return (
            <g key={`nodes-${row.level}`}>
              {xs.map((cx, i) => (
                <g key={`n-${row.level}-${i}`}>
                  <rect
                    x={cx - pillW / 2}
                    y={cy - 17}
                    width={pillW}
                    height="34"
                    rx="12"
                    fill={isFinal ? '#0f766e' : isLeaf ? '#fef3c7' : '#ffffff'}
                    stroke={isFinal ? '#115e59' : isLeaf ? '#d97706' : '#94a3b8'}
                    strokeWidth={isLeaf ? 2.4 : 1.5}
                  />
                  <text
                    x={cx}
                    y={cy + 6}
                    textAnchor="middle"
                    className={`font-mono font-bold ${row.count === 8 ? 'text-[14px]' : 'text-[16px]'} ${
                      isFinal ? 'fill-white' : isLeaf ? 'fill-amber-950' : 'fill-slate-700'
                    }`}
                  >
                    {row.val}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill
          active={level < p.maxSteps}
          disabled={level >= p.maxSteps}
          onClick={() => setLevel((l) => Math.min(p.maxSteps, l + 1))}
        >
          <span className="inline-flex items-center gap-1">
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            {level < p.maxSteps ? `Halve (÷2) — Step ${level + 1} of ${p.maxSteps}` : 'All Halved!'}
          </span>
        </Pill>
        <Pill active={false} onClick={() => setLevel(0)}>
          <span className="inline-flex items-center gap-1">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Tree
          </span>
        </Pill>
      </div>

      {level === p.maxSteps && (
        <CoachTip tone="aha" title={`÷${p.divisor}`}>
          {p.note}
        </CoachTip>
      )}
    </Scene>
  );
}

function TwinScalingTab() {
  const [dividend, setDividend] = useState(340);
  const [divisor, setDivisor] = useState(17);

  const quotient = dividend / divisor;
  const isTwinTwenty = quotient === 20;

  // Map valid exact integer divisor options for the slider/buttons
  const barMax = Math.max(680, dividend);
  const barWidth = Math.round((dividend / barMax) * 480);
  const xStart = (600 - barWidth) / 2;
  const chunkW = barWidth / quotient;

  function canScale(nextDividend, nextDivisor) {
    return (
      nextDividend >= 170 &&
      nextDividend <= 1360 &&
      nextDivisor >= 17 &&
      nextDivisor <= 68 &&
      Number.isInteger(nextDividend / nextDivisor)
    );
  }

  return (
    <Scene className="flex flex-col gap-3 p-3 sm:p-4">
      <div className="flex flex-wrap justify-center gap-1.5">
        {TWIN_PRESETS.map((p) => (
          <Pill
            key={p.id}
            active={dividend === p.dividend && divisor === p.divisor}
            onClick={() => {
              setDividend(p.dividend);
              setDivisor(p.divisor);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>

      <svg
        viewBox="0 0 600 184"
        className="w-full rounded-xl bg-slate-50/80"
        role="img"
        aria-label={`${dividend} divided by ${divisor} equals ${quotient}`}
      >
        <text x="300" y="24" textAnchor="middle" className="fill-slate-800 font-mono text-[14px] font-bold">
          {fmtIN(dividend)} ÷ {divisor} = {quotient} equal groups
        </text>

        {/* Dividend bar */}
        <text x="300" y="47" textAnchor="middle" className="fill-amber-900 text-[11px] font-bold">
          Dividend: {fmtIN(dividend)}
        </text>
        <rect
          x={xStart}
          y="54"
          width={barWidth}
          height="36"
          rx="9"
          fill="#fde68a"
          stroke="#b45309"
          strokeWidth="2.2"
        />
        <text x={xStart + barWidth / 2} y="77" textAnchor="middle" className="fill-amber-950 font-mono text-[15px] font-bold">
          {fmtIN(dividend)}
        </text>

        {/* Divisor chunk bar */}
        <text x="300" y="114" textAnchor="middle" className="fill-teal-900 text-[11px] font-bold">
          Divisor chunks of {divisor} ({quotient} chunks fit!)
        </text>
        {Array.from({ length: quotient }).map((_, i) => (
          <rect
            key={i}
            x={xStart + i * chunkW}
            y="122"
            width={chunkW}
            height="34"
            fill={i % 2 === 0 ? '#0f766e' : '#14b8a6'}
            stroke="#ffffff"
            strokeWidth={quotient > 25 ? 0.6 : 1.1}
          />
        ))}
        <rect
          x={xStart}
          y="122"
          width={barWidth}
          height="34"
          rx="4"
          fill="none"
          stroke="#115e59"
          strokeWidth="1.6"
        />
        {/* Clean non-overlapping bracket label under first chunk */}
        <text x="300" y="174" textAnchor="middle" className="fill-teal-900 font-mono text-[12px] font-bold">
          {quotient} × {divisor} = {fmtIN(dividend)}
        </text>
      </svg>

      {/* Clear scaling controls */}
      <div className="flex flex-wrap justify-center gap-2">
        <Pill
          active={false}
          disabled={!canScale(dividend * 2, divisor * 2)}
          onClick={() => {
            setDividend(dividend * 2);
            setDivisor(divisor * 2);
          }}
        >
          Both ×2 (Same!)
        </Pill>
        <Pill
          active={false}
          disabled={!canScale(dividend / 2, divisor / 2)}
          onClick={() => {
            setDividend(dividend / 2);
            setDivisor(divisor / 2);
          }}
        >
          Both ÷2 (Same!)
        </Pill>
        <Pill
          active={false}
          disabled={!canScale(dividend * 2, divisor)}
          onClick={() => setDividend(dividend * 2)}
        >
          Only Dividend ×2
        </Pill>
        <Pill
          active={false}
          disabled={!canScale(dividend, divisor * 2)}
          onClick={() => setDivisor(divisor * 2)}
        >
          Only Divisor ×2
        </Pill>
      </div>

      <SliderControl
        label="Divisor"
        min={0}
        max={2}
        step={1}
        value={[17, 34, 68].indexOf(divisor) >= 0 ? [17, 34, 68].indexOf(divisor) : 1}
        displayValue={`${divisor}`}
        onChange={(idx) => {
          const nextD = [17, 34, 68][idx];
          if (Number.isInteger(dividend / nextD)) {
            setDivisor(nextD);
          } else {
            setDividend(Math.max(dividend, nextD * 10));
            setDivisor(nextD);
          }
        }}
      />

      {isTwinTwenty && (
        <CoachTip tone="aha" title="Twin = 20">
          340 ÷ 17 = 680 ÷ 34 = <strong>20</strong> (both ×2).
        </CoachTip>
      )}
    </Scene>
  );
}

export default function S02SmartSplitDivSim() {
  const [tab, setTab] = useState('add');

  return (
    <LabShell>
      <div className="flex flex-wrap justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'add' && <SplitAddTab />}
      {tab === 'sub' && <SplitSubTab />}
      {tab === 'halve' && <KeepHalvingTab />}
      {tab === 'twin' && <TwinScalingTab />}
    </LabShell>
  );
}
