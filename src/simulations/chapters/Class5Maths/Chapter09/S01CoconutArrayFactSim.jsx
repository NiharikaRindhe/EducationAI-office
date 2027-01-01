import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Grid3X3,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, CoconutDot } from './Ch09Art';
import { fmtIN, FACT_TRIANGLES, FACTOR_TARGETS } from './ch09Configs';

const TABS = [
  { id: 'array', label: 'Array & Triangles' },
  { id: 'scale', label: '÷10 Scaling & Stories' },
  { id: 'puzzle', label: 'Puzzle Corner' },
];

const ARRAY_MODES = [
  { id: 'whole', label: 'Whole (5 × 7)', eq: '5 × 7 = 35' },
  { id: 'rows', label: '5 Rows (÷5)', eq: '35 ÷ 5 = 7' },
  { id: 'cols', label: '7 Columns (÷7)', eq: '35 ÷ 7 = 5' },
  { id: 'one', label: '1 Tray (÷1)', eq: '35 ÷ 1 = 35' },
];

const PV_PRESETS = [
  { id: 'p40', label: '40 ÷ 10', dividend: 40, divisor: 10, quotient: 4, kind: 'ten', note: '4 tens → 4 ones = 4 (shift right, ÷10).' },
  { id: 'p400', label: '400 ÷ 10', dividend: 400, divisor: 10, quotient: 40, kind: 'ten', note: '4 hundreds → 4 tens = 40 (shift right, ÷10).' },
  { id: 'p4000', label: '4,000 ÷ 10', dividend: 4000, divisor: 10, quotient: 400, kind: 'ten', note: '4 thousands → 4 hundreds = 400 (shift right, ÷10).' },
  { id: 'p150', label: '150 ÷ 3', dividend: 150, divisor: 3, quotient: 50, kind: 'group', note: '15 tens ÷ 3 = 5 tens = 50.' },
  { id: 'p80', label: '80 ÷ 4', dividend: 80, divisor: 4, quotient: 20, kind: 'group', note: '8 tens ÷ 4 = 2 tens = 20.' },
  { id: 'p500', label: '500 ÷ 5', dividend: 500, divisor: 5, quotient: 100, kind: 'group', note: '5 hundreds ÷ 5 = 1 hundred = 100.' },
];

const STORIES = [
  { id: 'sabina', label: 'Sabina Cycling' },
  { id: 'seema', label: "Seema's Notes" },
  { id: 'diwali', label: 'Diwali Gift' },
  { id: 'blanks', label: 'Missing Blanks' },
];

const DIWALI_OPTIONS = [
  { id: 'd1', label: '₹5,500 ÷ 5', total: 5500, people: 5, each: 1100, note: '₹5,500 ÷ 5 = ₹1,100 each.' },
  { id: 'd2', label: '₹5,500 ÷ 10', total: 5500, people: 10, each: 550, note: 'Same pool, 2× people → share halves (₹550).' },
  { id: 'd3', label: '₹11,000 ÷ 10', total: 11000, people: 10, each: 1100, note: 'Both ×2 → same share (₹1,100).' },
];

const LOOP_SOL_1 = [6, 3, 2, 5, 4, 1, 7, 8];
const LOOP_SOL_2 = [8, 4, 2, 7, 3, 1, 5, 6];
const LOOP_START = [1, 2, 3, 4, 5, 6, 7, 8];

const LOOP_NODES = [
  { key: 'A', x: 86, y: 54 },
  { key: 'B', x: 210, y: 54 },
  { key: 'C', x: 334, y: 54 },
  { key: 'D', x: 86, y: 156 },
  { key: 'E', x: 334, y: 156 },
  { key: 'F', x: 86, y: 256 },
  { key: 'G', x: 210, y: 256 },
  { key: 'H', x: 334, y: 256 },
];

function hexPoints(cx, cy, r = 27) {
  const pts = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = ((60 * i - 30) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function getPlaceDigits(num) {
  const n = Math.trunc(num);
  return [
    Math.floor(n / 1000) % 10,
    Math.floor(n / 100) % 10,
    Math.floor(n / 10) % 10,
    n % 10,
  ];
}

function getAllFactorPairs(target) {
  const pairs = [];
  for (let i = 1; i * i <= target; i += 1) {
    if (target % i === 0) {
      pairs.push([i, target / i]);
    }
  }
  return pairs;
}

function ArrayAndTrianglesTab() {
  const [mode, setMode] = useState('whole');
  const [triId, setTriId] = useState(FACT_TRIANGLES[0].id);
  const [activeFactIdx, setActiveFactIdx] = useState(0);

  const activeMode = ARRAY_MODES.find((m) => m.id === mode) || ARRAY_MODES[0];
  const tri = FACT_TRIANGLES.find((t) => t.id === triId) || FACT_TRIANGLES[0];

  const facts = tri.equalFactors
    ? [
        { label: `${fmtIN(tri.a)} × ${fmtIN(tri.b)} = ${fmtIN(tri.p)}`, type: 'mul' },
        { label: `${fmtIN(tri.p)} ÷ ${fmtIN(tri.a)} = ${fmtIN(tri.b)}`, type: 'div' },
      ]
    : [
        { label: `${fmtIN(tri.a)} × ${fmtIN(tri.b)} = ${fmtIN(tri.p)}`, type: 'mul' },
        { label: `${fmtIN(tri.b)} × ${fmtIN(tri.a)} = ${fmtIN(tri.p)}`, type: 'mul' },
        { label: `${fmtIN(tri.p)} ÷ ${fmtIN(tri.a)} = ${fmtIN(tri.b)}`, type: 'div' },
        { label: `${fmtIN(tri.p)} ÷ ${fmtIN(tri.b)} = ${fmtIN(tri.a)}`, type: 'div' },
      ];

  const safeFactIdx = activeFactIdx < facts.length ? activeFactIdx : 0;

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {/* Left: 35 Coconuts Array */}
      <Scene className="flex flex-col gap-2.5 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <Grid3X3 className="h-4 w-4 text-teal-700" aria-hidden="true" />
            35 Coconuts Array
          </span>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-900">
            {activeMode.eq}
          </span>
        </div>

        <svg
          viewBox="0 0 392 232"
          className="w-full rounded-xl bg-amber-50/40"
          role="img"
          aria-label={`35 coconuts arranged in 5 rows and 7 columns showing ${activeMode.eq}`}
        >
          {/* Grouping trays */}
          {(mode === 'whole' || mode === 'one') && (
            <rect
              x="44"
              y="26"
              width="292"
              height="180"
              rx="18"
              fill={mode === 'one' ? '#ccfbf1' : '#fef3c7'}
              fillOpacity={mode === 'one' ? 0.55 : 0.45}
              stroke={mode === 'one' ? '#0f766e' : '#d97706'}
              strokeWidth="2.4"
              strokeDasharray={mode === 'one' ? '7 4' : undefined}
            />
          )}

          {mode === 'rows' &&
            [0, 1, 2, 3, 4].map((r) => {
              const cy = 44 + r * 36;
              const isTeal = r % 2 === 0;
              return (
                <g key={`row-tray-${r}`}>
                  <rect
                    x="44"
                    y={cy - 15}
                    width="292"
                    height="30"
                    rx="15"
                    fill={isTeal ? '#ccfbf1' : '#fef3c7'}
                    fillOpacity="0.8"
                    stroke={isTeal ? '#0f766e' : '#b45309'}
                    strokeWidth="1.8"
                  />
                  <text
                    x="22"
                    y={cy + 4}
                    textAnchor="middle"
                    className="fill-slate-700 font-mono text-[11px] font-bold"
                  >
                    R{r + 1}
                  </text>
                  <text
                    x="362"
                    y={cy + 4}
                    textAnchor="middle"
                    className="fill-teal-800 font-mono text-[11px] font-bold"
                  >
                    = 7
                  </text>
                </g>
              );
            })}

          {mode === 'cols' &&
            [0, 1, 2, 3, 4, 5, 6].map((c) => {
              const cx = 64 + c * 42;
              const isTeal = c % 2 === 0;
              return (
                <g key={`col-tray-${c}`}>
                  <rect
                    x={cx - 16}
                    y="26"
                    width="32"
                    height="180"
                    rx="16"
                    fill={isTeal ? '#ccfbf1' : '#fef3c7'}
                    fillOpacity="0.8"
                    stroke={isTeal ? '#0f766e' : '#b45309'}
                    strokeWidth="1.8"
                  />
                  <text
                    x={cx}
                    y="16"
                    textAnchor="middle"
                    className="fill-slate-700 font-mono text-[11px] font-bold"
                  >
                    C{c + 1}
                  </text>
                  <text
                    x={cx}
                    y="222"
                    textAnchor="middle"
                    className="fill-teal-800 font-mono text-[11px] font-bold"
                  >
                    =5
                  </text>
                </g>
              );
            })}

          {/* All 35 coconuts ALWAYS visible */}
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4, 5, 6].map((c) => {
              const cx = 64 + c * 42;
              const cy = 44 + r * 36;
              const isAlt =
                (mode === 'rows' && r % 2 === 0) ||
                (mode === 'cols' && c % 2 === 0);
              return (
                <CoconutDot
                  key={`c-${r}-${c}`}
                  cx={cx}
                  cy={cy}
                  r={11}
                  fill={isAlt ? '#b45309' : '#92400e'}
                  highlight={mode === 'one' || (mode === 'rows' && r === 0) || (mode === 'cols' && c === 0)}
                />
              );
            })
          )}

          {mode === 'whole' && (
            <text
              x="190"
              y="223"
              textAnchor="middle"
              className="fill-slate-700 font-mono text-[12px] font-bold"
            >
              5 rows × 7 columns = 35 coconuts
            </text>
          )}
          {mode === 'one' && (
            <text
              x="190"
              y="223"
              textAnchor="middle"
              className="fill-teal-800 font-mono text-[12px] font-bold"
            >
              1 giant tray holding all 35 coconuts
            </text>
          )}
        </svg>

        <div className="flex flex-wrap justify-center gap-1.5">
          {ARRAY_MODES.map((m) => (
            <Pill key={m.id} active={mode === m.id} onClick={() => setMode(m.id)}>
              {m.label}
            </Pill>
          ))}
        </div>
      </Scene>

      {/* Right: Fact-Family Triangles */}
      <Scene className="flex flex-col gap-2.5 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <Sparkles className="h-4 w-4 text-teal-700" aria-hidden="true" />
            Fact-Family Triangle
          </span>
          <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-900">
            {tri.equalFactors ? '2 unique facts' : '4 linked facts'}
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {FACT_TRIANGLES.map((t) => (
            <Pill
              key={t.id}
              active={tri.id === t.id}
              onClick={() => {
                setTriId(t.id);
                setActiveFactIdx(0);
              }}
            >
              {fmtIN(t.a)} × {fmtIN(t.b)}
            </Pill>
          ))}
        </div>

        <svg
          viewBox="0 0 320 206"
          className="w-full rounded-xl bg-teal-50/40"
          role="img"
          aria-label={`Fact-family triangle with product ${tri.p} at top, ${tri.a} bottom-left, ${tri.b} bottom-right`}
        >
          <polygon
            points="160,38 58,170 262,170"
            fill="#f0fdfa"
            stroke="#0f766e"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          <text
            x="160"
            y="18"
            textAnchor="middle"
            className="fill-amber-900 text-[10px] font-bold uppercase tracking-wide"
          >
            Product
          </text>

          {/* Operator clues */}
          <circle cx="96" cy="104" r="13" fill="#ffffff" stroke="#0f766e" strokeWidth="1.5" />
          <text x="96" y="109" textAnchor="middle" className="fill-teal-800 font-mono text-[15px] font-bold">
            ÷
          </text>
          <circle cx="224" cy="104" r="13" fill="#ffffff" stroke="#0f766e" strokeWidth="1.5" />
          <text x="224" y="109" textAnchor="middle" className="fill-teal-800 font-mono text-[15px] font-bold">
            ÷
          </text>
          <circle cx="160" cy="170" r="13" fill="#ffffff" stroke="#b45309" strokeWidth="1.5" />
          <text x="160" y="175" textAnchor="middle" className="fill-amber-900 font-mono text-[15px] font-bold">
            ×
          </text>

          {/* Center active fact */}
          <text
            x="160"
            y="126"
            textAnchor="middle"
            className="fill-slate-800 font-mono text-[12px] font-bold"
          >
            {facts[safeFactIdx].type === 'mul' ? '× together' : '÷ apart'}
          </text>

          {/* Top vertex badge */}
          <rect x="120" y="24" width="80" height="32" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
          <text x="160" y="45" textAnchor="middle" className="fill-amber-950 font-mono text-[15px] font-bold">
            {fmtIN(tri.p)}
          </text>

          {/* Bottom-left vertex badge */}
          <rect x="24" y="154" width="68" height="32" rx="16" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.2" />
          <text x="58" y="175" textAnchor="middle" className="fill-teal-950 font-mono text-[15px] font-bold">
            {fmtIN(tri.a)}
          </text>

          {/* Bottom-right vertex badge */}
          <rect x="228" y="154" width="68" height="32" rx="16" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.2" />
          <text x="262" y="175" textAnchor="middle" className="fill-teal-950 font-mono text-[15px] font-bold">
            {fmtIN(tri.b)}
          </text>
        </svg>

        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {facts.map((f, idx) => {
            const active = idx === safeFactIdx;
            return (
              <button
                key={f.label}
                type="button"
                onClick={() => setActiveFactIdx(idx)}
                className={`cursor-pointer rounded-xl border px-3 py-2 font-mono text-xs font-bold transition-all sm:text-[13px] ${
                  active
                    ? f.type === 'mul'
                      ? 'border-amber-500 bg-amber-100 text-amber-950 shadow-2xs'
                      : 'border-teal-700 bg-teal-700 text-white shadow-2xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {tri.equalFactors && (
          <CoachTip tone="aha" title="Twin Factors">
            30 × 30 → 1 division fact: <strong>900 ÷ 30 = 30</strong>
          </CoachTip>
        )}
      </Scene>
    </div>
  );
}

function ScalingAndStoriesTab() {
  const [subView, setSubView] = useState('mat');
  const [pvId, setPvId] = useState('p400');
  const [shifted, setShifted] = useState(false);

  const [storyId, setStoryId] = useState('sabina');
  const [days, setDays] = useState(20);
  const [seemaTrap, setSeemaTrap] = useState(false);
  const [diwaliId, setDiwaliId] = useState('d1');
  const [nAnswer, setNAnswer] = useState(null);
  const [dAnswer, setDAnswer] = useState(null);

  const preset = PV_PRESETS.find((p) => p.id === pvId) || PV_PRESETS[0];
  const displayVal = shifted ? preset.quotient : preset.dividend;
  const startDigits = getPlaceDigits(preset.dividend);
  const endDigits = getPlaceDigits(preset.quotient);
  const cols = ['Th', 'H', 'T', 'O'];
  const colNames = ['Thousands', 'Hundreds', 'Tens', 'Ones'];
  const colFills = ['#ede9fe', '#dbeafe', '#ccfbf1', '#fef3c7'];
  const colBorders = ['#7c3aed', '#2563eb', '#0f766e', '#d97706'];

  const diwali = DIWALI_OPTIONS.find((d) => d.id === diwaliId) || DIWALI_OPTIONS[0];
  const kmPerDay = 160 / days;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        <Pill active={subView === 'mat'} onClick={() => setSubView('mat')}>
          Place-Value Mat (÷10)
        </Pill>
        <Pill active={subView === 'stories'} onClick={() => setSubView('stories')}>
          Quick Stories
        </Pill>
      </div>

      {subView === 'mat' ? (
        <Scene className="flex flex-col gap-3 p-3 sm:p-4">
          <div className="flex flex-wrap justify-center gap-1.5">
            {PV_PRESETS.map((p) => (
              <Pill
                key={p.id}
                active={pvId === p.id}
                onClick={() => {
                  setPvId(p.id);
                  setShifted(false);
                }}
              >
                {p.label}
              </Pill>
            ))}
          </div>

          <svg
            viewBox="0 0 560 198"
            className="w-full rounded-xl bg-slate-50/80"
            role="img"
            aria-label={`Place value mat showing ${preset.label} equals ${preset.quotient}`}
          >
            {cols.map((abbr, i) => {
              const x = 36 + i * 124;
              return (
                <g key={abbr}>
                  <rect
                    x={x}
                    y="16"
                    width="112"
                    height="136"
                    rx="14"
                    fill={colFills[i]}
                    fillOpacity="0.45"
                    stroke={colBorders[i]}
                    strokeWidth="1.6"
                  />
                  <text
                    x={x + 56}
                    y="38"
                    textAnchor="middle"
                    className="fill-slate-800 font-mono text-[14px] font-bold"
                  >
                    {abbr}
                  </text>
                  <text
                    x={x + 56}
                    y="53"
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px] font-semibold"
                  >
                    {colNames[i]}
                  </text>
                </g>
              );
            })}

            {/* Shift arrow for ÷10 presets */}
            {preset.kind === 'ten' &&
              startDigits.map((d, i) => {
                if (i >= 3) return null;
                if (preset.dividend === 40 && i < 2) return null;
                if (preset.dividend === 400 && i < 1) return null;
                if (d === 0) return null;
                const fromX = 92 + i * 124;
                const toX = fromX + 124;
                return (
                  <g key={`arrow-${i}`}>
                    <path
                      d={`M ${fromX} 74 Q ${(fromX + toX) / 2} 54 ${toX - 8} 74`}
                      fill="none"
                      stroke="#0f766e"
                      strokeWidth="2.4"
                      strokeDasharray={shifted ? undefined : '5 3'}
                    />
                    <polygon points={`${toX - 10},68 ${toX},75 ${toX - 11},79`} fill="#0f766e" />
                    <text
                      x={(fromX + toX) / 2}
                      y="62"
                      textAnchor="middle"
                      className="fill-teal-800 font-mono text-[10px] font-bold"
                    >
                      ÷10
                    </text>
                  </g>
                );
              })}

            {/* Digit tiles */}
            {[0, 1, 2, 3].map((i) => {
              const digits = shifted ? endDigits : startDigits;
              const val = digits[i];
              const isLeadingZero = val === 0 && Number(String(displayVal)) < Math.pow(10, 3 - i);
              const x = 58 + i * 124;
              const isMain = !isLeadingZero && val > 0;
              return (
                <g key={`tile-${i}`}>
                  <rect
                    x={x}
                    y="80"
                    width="68"
                    height="56"
                    rx="12"
                    fill={isLeadingZero ? '#ffffff' : isMain ? '#0f766e' : '#ffffff'}
                    fillOpacity={isLeadingZero ? 0.45 : 1}
                    stroke={isLeadingZero ? '#cbd5e1' : colBorders[i]}
                    strokeWidth={isMain ? 2.6 : 1.4}
                  />
                  <text
                    x={x + 34}
                    y="117"
                    textAnchor="middle"
                    className={`font-mono text-[26px] font-bold ${
                      isLeadingZero
                        ? 'fill-slate-300'
                        : isMain
                        ? 'fill-white'
                        : 'fill-slate-700'
                    }`}
                  >
                    {isLeadingZero ? '·' : val}
                  </text>
                </g>
              );
            })}

            {/* Equation ribbon at bottom */}
            <rect x="55" y="162" width="450" height="28" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
            <text
              x="280"
              y="181"
              textAnchor="middle"
              className="fill-slate-800 font-mono text-[13px] font-bold"
            >
              {shifted
                ? `${fmtIN(preset.dividend)} ÷ ${preset.divisor} = ${fmtIN(preset.quotient)}`
                : `Start: ${fmtIN(preset.dividend)}`}
            </text>
          </svg>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={shifted} onClick={() => setShifted((v) => !v)}>
              <span className="inline-flex items-center gap-1.5">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                {shifted
                  ? `Reset to ${fmtIN(preset.dividend)}`
                  : preset.kind === 'ten'
                  ? 'Shift ÷10 Right'
                  : 'Share Equally'}
              </span>
            </Pill>
          </div>

          {shifted && (
            <CoachTip tone="aha" title={preset.kind === 'ten' ? 'Place Value' : 'Grouping'}>
              {preset.note}
            </CoachTip>
          )}
        </Scene>
      ) : (
        <Scene className="flex flex-col gap-3 p-3 sm:p-4">
          <div className="flex flex-wrap justify-center gap-1.5">
            {STORIES.map((s) => (
              <Pill key={s.id} active={storyId === s.id} onClick={() => setStoryId(s.id)}>
                {s.label}
              </Pill>
            ))}
          </div>

          {storyId === 'sabina' && (
            <div className="flex flex-col gap-3">
              <div className="flex justify-center gap-2">
                {[10, 20, 40].map((d) => (
                  <Pill key={d} active={days === d} onClick={() => setDays(d)}>
                    {d} days
                  </Pill>
                ))}
              </div>
              <svg viewBox="0 0 560 96" className="w-full rounded-xl bg-teal-50/40" role="img" aria-label={`160 km divided by ${days} days equals ${kmPerDay} km per day`}>
                <rect x="30" y="34" width="500" height="32" rx="10" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
                {Array.from({ length: days }).map((_, i) => {
                  const w = 500 / days;
                  return (
                    <rect
                      key={i}
                      x={30 + i * w}
                      y="34"
                      width={w}
                      height="32"
                      fill={i % 2 === 0 ? '#99f6e4' : '#fde68a'}
                      stroke="#0f766e"
                      strokeWidth="0.9"
                    />
                  );
                })}
                <text x="280" y="22" textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-bold">
                  160 km
                </text>
                <text x="280" y="84" textAnchor="middle" className="fill-teal-900 font-mono text-[13px] font-bold">
                  160 ÷ {days} = {kmPerDay} km/day
                </text>
              </svg>
              <CoachTip tone="aha" title="Pattern">
                160÷10 = 16 · 160÷20 = 8 · 160÷40 = 4 km/day.
              </CoachTip>
            </div>
          )}

          {storyId === 'seema' && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="rounded-xl border-2 border-emerald-600 bg-white px-4 py-2 font-mono text-lg font-bold text-emerald-900 shadow-2xs">
                  ₹4,200
                </div>
                <span className="font-mono text-lg font-bold text-slate-500">÷ ₹100 =</span>
                <div className="rounded-xl border-2 border-amber-500 bg-amber-100 px-4 py-2 font-mono text-lg font-bold text-amber-950 shadow-2xs">
                  42 notes
                </div>
              </div>
              <div className="flex justify-center gap-2">
                <Pill active={!seemaTrap} onClick={() => setSeemaTrap(false)}>
                  42 × ₹100 = ₹4,200
                </Pill>
                <Pill active={seemaTrap} onClick={() => setSeemaTrap(true)}>
                  ₹42?
                </Pill>
              </div>
              {seemaTrap ? (
                <CoachTip tone="oops" title="Units">
                  42 is the count of ₹100 notes, not ₹42.
                </CoachTip>
              ) : (
                <CoachTip tone="aha" title="OK">
                  42 notes × ₹100 = ₹4,200.
                </CoachTip>
              )}
            </div>
          )}

          {storyId === 'diwali' && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap justify-center gap-2">
                {DIWALI_OPTIONS.map((opt) => (
                  <Pill key={opt.id} active={diwaliId === opt.id} onClick={() => setDiwaliId(opt.id)}>
                    {opt.label}
                  </Pill>
                ))}
              </div>
              <svg viewBox="0 0 560 116" className="w-full rounded-xl bg-amber-50/40" role="img" aria-label={`${diwali.label} equals ₹${diwali.each} each`}>
                <text x="280" y="24" textAnchor="middle" className="fill-slate-800 font-mono text-[13px] font-bold">
                  Total pool: ₹{fmtIN(diwali.total)} split among {diwali.people} people
                </text>
                {Array.from({ length: diwali.people }).map((_, i) => {
                  const totalW = diwali.total === 11000 ? 500 : 320;
                  const x0 = (560 - totalW) / 2;
                  const w = totalW / diwali.people;
                  return (
                    <g key={i}>
                      <rect
                        x={x0 + i * w + 1}
                        y="38"
                        width={Math.max(4, w - 2)}
                        height="38"
                        rx="6"
                        fill={diwali.each === 1100 ? '#0f766e' : '#d97706'}
                      />
                    </g>
                  );
                })}
                <text x="280" y="100" textAnchor="middle" className="fill-teal-900 font-mono text-[14px] font-bold">
                  Each person gets: ₹{fmtIN(diwali.each)}
                </text>
              </svg>
              <CoachTip tone="aha" title="Compare">
                {diwali.note}
              </CoachTip>
            </div>
          )}

          {storyId === 'blanks' && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-3">
                <p className="text-center font-mono text-base font-bold text-slate-800">
                  N ÷ 18 = 100
                </p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {[180, 1800, 100].map((choice) => (
                    <Pill
                      key={choice}
                      active={nAnswer === choice}
                      onClick={() => setNAnswer(choice)}
                    >
                      N = {fmtIN(choice)}
                    </Pill>
                  ))}
                </div>
                {nAnswer === 1800 && (
                  <CoachTip tone="aha" title="OK">
                    100 × 18 = 1,800.
                  </CoachTip>
                )}
                {nAnswer && nAnswer !== 1800 && (
                  <CoachTip tone="oops" title="Nope">
                    100 × 18 = <strong>1,800</strong>.
                  </CoachTip>
                )}
              </div>

              <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-3">
                <p className="text-center font-mono text-base font-bold text-slate-800">
                  870 ÷ D = 87
                </p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {[10, 87].map((choice) => (
                    <Pill
                      key={choice}
                      active={dAnswer === choice}
                      onClick={() => setDAnswer(choice)}
                    >
                      D = {choice}
                    </Pill>
                  ))}
                  <Pill active={dAnswer === 0} onClick={() => setDAnswer(0)}>
                    D = 0?
                  </Pill>
                </div>
                {dAnswer === 10 && (
                  <CoachTip tone="aha" title="OK">
                    870 ÷ 10 = 87.
                  </CoachTip>
                )}
                {dAnswer === 0 && (
                  <CoachTip tone="oops" title="No ÷0">
                    Can&apos;t divide by 0.
                  </CoachTip>
                )}
                {dAnswer === 87 && (
                  <CoachTip tone="oops" title="Nope">
                    870 ÷ 87 = 10 — need D = <strong>10</strong>.
                  </CoachTip>
                )}
              </div>
            </div>
          )}
        </Scene>
      )}
    </div>
  );
}

function FactorPairsPuzzle() {
  const [target, setTarget] = useState(FACTOR_TARGETS[0]);
  const [aInput, setAInput] = useState('8');
  const [bInput, setBInput] = useState('9');
  const [found, setFound] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const allPairs = getAllFactorPairs(target);

  function selectTarget(val) {
    setTarget(val);
    setAInput('');
    setBInput('');
    setFound([]);
    setFeedback(null);
    setShowAll(false);
  }

  function handleCheck() {
    const a = Number(aInput);
    const b = Number(bInput);
    if (!Number.isInteger(a) || !Number.isInteger(b) || a <= 0 || b <= 0) {
      setFeedback({ tone: 'oops', text: 'Use positive whole numbers.' });
      return;
    }
    if (a * b === target) {
      const lo = Math.min(a, b);
      const hi = Math.max(a, b);
      const key = `${lo}×${hi}`;
      const isNew = !found.includes(key);
      if (isNew) {
        setFound((prev) => [...prev, key]);
      }
      setFeedback({
        tone: 'aha',
        text: isNew ? `${a} × ${b} = ${target}` : `Already found (${lo} × ${hi}).`,
      });
    } else {
      setFeedback({
        tone: 'oops',
        text: `${a} × ${b} = ${fmtIN(a * b)} ≠ ${target}.`,
      });
    }
  }

  return (
    <Scene className="flex flex-col gap-3 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <span className="mr-1 text-xs font-bold text-slate-600">Target:</span>
        {FACTOR_TARGETS.map((num) => (
          <Pill key={num} active={target === num} onClick={() => selectTarget(num)}>
            {num}
          </Pill>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
        <input
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          aria-label="First factor"
          value={aInput}
          onChange={(e) => setAInput(e.target.value)}
          placeholder="?"
          className="h-11 w-20 rounded-xl border-2 border-slate-300 text-center font-mono text-lg font-bold text-slate-900 focus:border-teal-600 focus:outline-none"
        />
        <span className="font-mono text-lg font-bold text-slate-500">×</span>
        <input
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          aria-label="Second factor"
          value={bInput}
          onChange={(e) => setBInput(e.target.value)}
          placeholder="?"
          className="h-11 w-20 rounded-xl border-2 border-slate-300 text-center font-mono text-lg font-bold text-slate-900 focus:border-teal-600 focus:outline-none"
        />
        <span className="font-mono text-lg font-bold text-slate-500">= {target}</span>
        <Pill active onClick={handleCheck} className="ml-1">
          Check Pair
        </Pill>
        <Pill active={showAll} onClick={() => setShowAll((v) => !v)}>
          {showAll ? 'Hide Pairs' : 'Show All'}
        </Pill>
      </div>

      {feedback && (
        <CoachTip tone={feedback.tone} title={feedback.tone === 'aha' ? 'Factor Pair!' : 'Try Again'}>
          {feedback.text}
        </CoachTip>
      )}

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <span className="text-xs font-semibold text-slate-500">
          Found ({found.length}/{allPairs.length}):
        </span>
        {found.map((k) => (
          <span
            key={k}
            className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-900"
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {k}
          </span>
        ))}
      </div>

      {showAll && (
        <div className="flex flex-wrap justify-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50/60 p-2.5">
          {allPairs.map(([x, y]) => (
            <span
              key={`${x}×${y}`}
              className="rounded-lg border border-teal-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-teal-900"
            >
              {x} × {y} = {target}
            </span>
          ))}
        </div>
      )}
    </Scene>
  );
}

function Loop18Puzzle() {
  const [vals, setVals] = useState(LOOP_START);
  const [selectedIdx, setSelectedIdx] = useState(null);

  const [A, B, C, D, E, F, G, H] = vals;
  const allUnique = new Set(vals).size === 8 && vals.every((v) => v >= 1 && v <= 8);
  const eq1 = B !== 0 && A % B === 0 && A / B === C;
  const eq2 = A - D === F;
  const eq3 = C * E === H;
  const eq4 = F + G === H;
  const solved = allUnique && eq1 && eq2 && eq3 && eq4;

  function tapSlot(idx) {
    if (selectedIdx === null) {
      setSelectedIdx(idx);
      return;
    }
    if (selectedIdx === idx) {
      setSelectedIdx(null);
      return;
    }
    setVals((prev) => {
      const next = [...prev];
      const tmp = next[selectedIdx];
      next[selectedIdx] = next[idx];
      next[idx] = tmp;
      return next;
    });
    setSelectedIdx(null);
  }

  return (
    <Scene className="flex flex-col gap-3 p-3 sm:p-4">
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill
          active={false}
          onClick={() => {
            setVals(LOOP_START);
            setSelectedIdx(null);
          }}
        >
          <span className="inline-flex items-center gap-1">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset 1–8
          </span>
        </Pill>
        <Pill
          active={vals.every((v, i) => v === LOOP_SOL_1[i])}
          onClick={() => {
            setVals(LOOP_SOL_1);
            setSelectedIdx(null);
          }}
        >
          Solution 1
        </Pill>
        <Pill
          active={vals.every((v, i) => v === LOOP_SOL_2[i])}
          onClick={() => {
            setVals(LOOP_SOL_2);
            setSelectedIdx(null);
          }}
        >
          Solution 2
        </Pill>
      </div>

      <svg
        viewBox="0 0 420 310"
        className="mx-auto w-full max-w-md rounded-xl bg-amber-50/35"
        role="img"
        aria-label="1 to 8 division loop puzzle"
      >
        {/* Top horizontal: A ÷ B = C */}
        <line x1="86" y1="54" x2="334" y2="54" stroke={eq1 ? '#059669' : '#94a3b8'} strokeWidth={eq1 ? 5 : 3} />
        {/* Left vertical: A − D = F */}
        <line x1="86" y1="54" x2="86" y2="256" stroke={eq2 ? '#059669' : '#94a3b8'} strokeWidth={eq2 ? 5 : 3} />
        {/* Right vertical: C × E = H */}
        <line x1="334" y1="54" x2="334" y2="256" stroke={eq3 ? '#059669' : '#94a3b8'} strokeWidth={eq3 ? 5 : 3} />
        {/* Bottom horizontal: F + G = H */}
        <line x1="86" y1="256" x2="334" y2="256" stroke={eq4 ? '#059669' : '#94a3b8'} strokeWidth={eq4 ? 5 : 3} />

        {/* Operator circles */}
        {[
          { x: 148, y: 54, op: '÷', ok: eq1 },
          { x: 272, y: 54, op: '=', ok: eq1 },
          { x: 86, y: 105, op: '−', ok: eq2 },
          { x: 86, y: 206, op: '=', ok: eq2 },
          { x: 334, y: 105, op: '×', ok: eq3 },
          { x: 334, y: 206, op: '=', ok: eq3 },
          { x: 148, y: 256, op: '+', ok: eq4 },
          { x: 272, y: 256, op: '=', ok: eq4 },
        ].map((o, idx) => (
          <g key={`op-${idx}`}>
            <circle cx={o.x} cy={o.y} r="13" fill={o.ok ? '#d1fae5' : '#ffffff'} stroke={o.ok ? '#059669' : '#64748b'} strokeWidth="1.6" />
            <text x={o.x} y={o.y + 5} textAnchor="middle" className={`font-mono text-[14px] font-bold ${o.ok ? 'fill-emerald-900' : 'fill-slate-700'}`}>
              {o.op}
            </text>
          </g>
        ))}

        {/* Center checklist */}
        <rect x="132" y="106" width="156" height="98" rx="14" fill="#ffffff" fillOpacity="0.92" stroke="#cbd5e1" strokeWidth="1.4" />
        {[
          { y: 128, txt: `${A} ÷ ${B} = ${C}`, ok: eq1 },
          { y: 148, txt: `${A} − ${D} = ${F}`, ok: eq2 },
          { y: 168, txt: `${C} × ${E} = ${H}`, ok: eq3 },
          { y: 188, txt: `${F} + ${G} = ${H}`, ok: eq4 },
        ].map((row) => (
          <text
            key={row.y}
            x="210"
            y={row.y}
            textAnchor="middle"
            className={`font-mono text-[12px] font-bold ${row.ok ? 'fill-emerald-700' : 'fill-slate-500'}`}
          >
            {row.ok ? '✓ ' : '· '}
            {row.txt}
          </text>
        ))}

        {/* 8 tappable hexagon nodes */}
        {LOOP_NODES.map((node, idx) => {
          const isSel = selectedIdx === idx;
          return (
            <g
              key={node.key}
              className="cursor-pointer"
              onClick={() => tapSlot(idx)}
              role="button"
              tabIndex={0}
              aria-label={`Slot ${node.key} holding ${vals[idx]}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  tapSlot(idx);
                }
              }}
            >
              <polygon
                points={hexPoints(node.x, node.y, 27)}
                fill={isSel ? '#0f766e' : solved ? '#d1fae5' : '#fef3c7'}
                stroke={isSel ? '#115e59' : solved ? '#059669' : '#b45309'}
                strokeWidth={isSel ? 3.2 : 2.2}
              />
              <text
                x={node.x}
                y={node.y + 7}
                textAnchor="middle"
                className={`font-mono text-[21px] font-bold ${
                  isSel ? 'fill-white' : solved ? 'fill-emerald-950' : 'fill-amber-950'
                }`}
              >
                {vals[idx]}
              </text>
            </g>
          );
        })}
      </svg>

      {solved && (
        <CoachTip tone="aha" title="Solved">
          All 4 sides valid (1–8 once each).
        </CoachTip>
      )}
    </Scene>
  );
}

export default function S01CoconutArrayFactSim() {
  const [tab, setTab] = useState('array');
  const [puzzleMode, setPuzzleMode] = useState('factors');

  return (
    <LabShell>
      <div className="flex flex-wrap justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'array' && <ArrayAndTrianglesTab />}
      {tab === 'scale' && <ScalingAndStoriesTab />}
      {tab === 'puzzle' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap justify-center gap-2">
            <Pill active={puzzleMode === 'factors'} onClick={() => setPuzzleMode('factors')}>
              Factor Pairs
            </Pill>
            <Pill active={puzzleMode === 'loop'} onClick={() => setPuzzleMode('loop')}>
              1–8 Loop
            </Pill>
          </div>
          {puzzleMode === 'factors' ? <FactorPairsPuzzle /> : <Loop18Puzzle />}
        </div>
      )}
    </LabShell>
  );
}
