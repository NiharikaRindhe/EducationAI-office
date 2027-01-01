import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  FastForward,
  RotateCcw,
  Scissors,
  Sparkles,
  Trophy,
  Plus,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, CoinChestIcon } from './Ch06Art';
import { fmtIN, P90_GRID } from './ch06Configs';

const TABS = [
  { id: 'coins', label: 'King’s Coins' },
  { id: 'patterns', label: 'Pattern Cards' },
  { id: 'grid', label: '3×3 Pair Grid' },
  { id: 'strips', label: 'Nearby Strips' },
];

const SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷'];

function powInt(base, exp) {
  let out = 1;
  for (let i = 0; i < exp; i += 1) out *= base;
  return out;
}

function sumGeom(start, mult, day) {
  let total = 0;
  for (let d = 0; d <= day; d += 1) {
    total += start * powInt(mult, d);
  }
  return total;
}

const CHESTS = [
  {
    id: 'A',
    name: 'Chest A',
    start: 5,
    mult: 2,
    fill: '#0d9488',
    stroke: '#115e59',
    lid: '#2dd4bf',
    chestBody: '#0f766e',
    text: 'text-teal-800',
    badge: 'bg-teal-100 text-teal-900',
  },
  {
    id: 'B',
    name: 'Chest B',
    start: 3,
    mult: 3,
    fill: '#d97706',
    stroke: '#92400e',
    lid: '#fbbf24',
    chestBody: '#b45309',
    text: 'text-amber-800',
    badge: 'bg-amber-100 text-amber-900',
  },
  {
    id: 'C',
    name: 'Chest C',
    start: 1,
    mult: 5,
    fill: '#e11d48',
    stroke: '#9f1239',
    lid: '#fb7185',
    chestBody: '#be123c',
    text: 'text-rose-800',
    badge: 'bg-rose-100 text-rose-900',
  },
];

/* -------------------------------------------------------------------------- */
/* Tab 1: King's Coins (pp. 88–89)                                            */
/* -------------------------------------------------------------------------- */
function KingsCoinsTab() {
  const [day, setDay] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [trapOpen, setTrapOpen] = useState(false);

  const values = CHESTS.map((c) => c.start * powInt(c.mult, day));
  const maxVal = Math.max(...values, 5);
  const chestCCumulative = sumGeom(1, 5, day);

  function barHeight(val) {
    const maxH = 114;
    if (zoomed) {
      return Math.max(12, Math.round((Math.log10(val + 1) / Math.log10(maxVal + 1)) * maxH));
    }
    return Math.max(6, Math.round((val / maxVal) * maxH));
  }

  function changeDay(next) {
    setDay(Math.max(0, Math.min(7, next)));
    setTrapOpen(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-3 sm:p-4">
        {/* Mandatory Rule Label + View Scale Toggle */}
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold text-teal-900">
            <Sparkles className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            <span>Day {day} holdings (not sum)</span>
          </div>
          <div className="inline-flex rounded-full border border-slate-200 bg-white p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setZoomed(false)}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                !zoomed ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              True Scale
            </button>
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                zoomed ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Zoomed View
            </button>
          </div>
        </div>

        <svg
          viewBox="0 0 640 278"
          className="mx-auto block w-full max-w-[640px]"
          role="img"
          aria-label={`Three rival coin chests on Day ${day}`}
        >
          {/* Ground shelf */}
          <rect x="24" y="218" width="592" height="10" rx="5" fill="#e2e8f0" />
          <line x1="24" y1="184" x2="616" y2="184" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Scale subtitle */}
          <text x="320" y="18" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
            {zoomed
              ? 'Zoomed View: heights stretched so small piles stay visible — check exact numbers!'
              : 'True Scale: bar heights match real coin counts on the table.'}
          </text>

          {CHESTS.map((chest, idx) => {
            const val = values[idx];
            const cx = 120 + idx * 200;
            const h = barHeight(val);
            const barTop = 184 - h;
            const stripeCount = Math.min(10, Math.max(1, Math.floor(h / 13)));
            const isLeader = val === Math.max(...values);

            return (
              <g key={chest.id}>
                {/* Subtle lane card */}
                <rect
                  x={cx - 82}
                  y="28"
                  width="164"
                  height="242"
                  rx="14"
                  fill={isLeader && day >= 2 ? '#fff1f2' : '#f8fafc'}
                  stroke={isLeader && day >= 2 ? '#fda4af' : '#e2e8f0'}
                  strokeWidth="1.2"
                  opacity="0.7"
                />

                {/* Exact coin bar (grouped stack, never thousands of dots) */}
                <rect
                  x={cx - 32}
                  y={barTop}
                  width="64"
                  height={h}
                  rx="6"
                  fill={chest.fill}
                  stroke={chest.stroke}
                  strokeWidth="1.5"
                />
                {Array.from({ length: stripeCount }).map((_, si) => {
                  const sy = 184 - ((si + 1) * h) / (stripeCount + 0.4);
                  return (
                    <line
                      key={si}
                      x1={cx - 28}
                      y1={sy}
                      x2={cx + 28}
                      y2={sy}
                      stroke="#ffffff"
                      strokeOpacity="0.45"
                      strokeWidth="1.4"
                    />
                  );
                })}

                {/* Value label right above bar */}
                <text
                  x={cx}
                  y={barTop - 10}
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="800"
                  fill="#0f172a"
                >
                  {fmtIN(val)}
                </text>
                {day === 7 && chest.id === 'C' && (
                  <text
                    x={cx}
                    y={barTop - 27}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#be123c"
                  >
                    WINNER!
                  </text>
                )}

                {/* Chest icon sitting on shelf */}
                <CoinChestIcon
                  x={cx}
                  y={218}
                  color={chest.chestBody}
                  lid={chest.lid}
                  label={`${chest.name}: ${fmtIN(val)} coins`}
                />

                {/* Name, rule, formula */}
                <text x={cx} y="238" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
                  {chest.name}
                </text>
                <text x={cx} y="253" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
                  Starts {chest.start} · ×{chest.mult}/day
                </text>
                <text x={cx} y="267" textAnchor="middle" fontSize="11" fontWeight="700" fill={chest.stroke}>
                  {day === 0 ? `${chest.start} coins` : `${chest.start} × ${chest.mult}${SUP[day]}`}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Step dots 0..7 */}
        <div className="mt-2 flex items-center justify-center gap-1.5">
          {Array.from({ length: 8 }).map((_, d) => (
            <button
              key={d}
              type="button"
              onClick={() => changeDay(d)}
              aria-label={`Go to Day ${d}`}
              className={`h-7 min-w-[2rem] cursor-pointer rounded-full border text-xs font-bold tabular-nums transition-colors ${
                d === day
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              D{d}
            </button>
          ))}
        </div>
      </Scene>

      {/* Controls: max 4 main buttons + playful trap */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          disabled={day === 0}
          onClick={() => changeDay(day - 1)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Prev Day
        </button>
        <button
          type="button"
          disabled={day === 7}
          onClick={() => changeDay(day + 1)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-teal-700 bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next Day <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => changeDay(7)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-900 hover:bg-rose-100"
        >
          <FastForward className="h-3.5 w-3.5" aria-hidden="true" /> Jump to Day 7
        </button>
        <button
          type="button"
          onClick={() => changeDay(0)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
        </button>
        <button
          type="button"
          onClick={() => setTrapOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
        >
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Wait — add all days?
        </button>
      </div>

      {trapOpen ? (
        <CoachTip tone="oops" title="Oops">
          Day {day} only: <strong>{fmtIN(values[2])}</strong> coins (not sum {fmtIN(chestCCumulative)}).
        </CoachTip>
      ) : day === 7 ? (
        <CoachTip tone="aha" title="Day 7">
          C: <strong>78,125</strong> · B: 6,561 · A: 640
        </CoachTip>
      ) : day === 2 ? (
        <CoachTip tone="aha" title="Overtake">
          B (27) &amp; C (25) pass A (20)
        </CoachTip>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tab 2: Pattern Cards (p. 90)                                               */
/* -------------------------------------------------------------------------- */
const PATTERN_CARDS = [
  { id: 'ones', label: 'Repeated Ones' },
  { id: 'ends5', label: 'Ends in 5' },
  { id: 'x11', label: '×11 Machine' },
  { id: 'nine', label: '9-Times Ladder' },
];

const ONES_ROWS = [
  { expr: '1 × 1', ans: '1', note: 'Peak at 1' },
  { expr: '11 × 11', ans: '121', note: 'Up to 2, then back' },
  { expr: '111 × 111', ans: '12,321', note: 'Up to 3, then back' },
  { expr: '1,111 × 1,111', ans: '1,234,321', note: 'Up to 4, then back!' },
];

const ENDS5_ROWS = [
  { n: 5, tens: 0, next: 1, left: '0', ans: '25' },
  { n: 15, tens: 1, next: 2, left: '2', ans: '225' },
  { n: 25, tens: 2, next: 3, left: '6', ans: '625' },
  { n: 35, tens: 3, next: 4, left: '12', ans: '1,225' },
  { n: 45, tens: 4, next: 5, left: '20', ans: '2,025' },
  { n: 55, tens: 5, next: 6, left: '30', ans: '3,025' },
];

const NINE_ROWS = [
  { expr: '1 × 9 + 1', ans: '10', ones: 1 },
  { expr: '12 × 9 + 2', ans: '110', ones: 2 },
  { expr: '123 × 9 + 3', ans: '1,110', ones: 3 },
  { expr: '1,234 × 9 + 4', ans: '11,110', ones: 4 },
];

const X11_CHOICES = [12, 34, 54, 56, 78, 82];

function PatternCardsTab() {
  const [card, setCard] = useState('ones');
  const [onesShown, setOnesShown] = useState(3);
  const [ends5Shown, setEnds5Shown] = useState(4);
  const [nineShown, setNineShown] = useState(3);
  const [x11Num, setX11Num] = useState(56);
  const [x11Stage, setX11Stage] = useState(0); // 0=ready, 1=split, 2=sum, 3=carried
  const [x11Trap, setX11Trap] = useState(false);

  const tens = Math.floor(x11Num / 10);
  const ones = x11Num % 10;
  const midSum = tens + ones;
  const needsCarry = midSum >= 10;
  const carry = needsCarry ? 1 : 0;
  const midDigit = midSum % 10;
  const product = x11Num * 11;

  function pickX11(n) {
    setX11Num(n);
    setX11Stage(1);
    setX11Trap(false);
  }

  return (
    <div className="flex flex-col gap-3">
      {/* 4 clean card selector pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {PATTERN_CARDS.map((p) => (
          <Pill key={p.id} active={card === p.id} onClick={() => setCard(p.id)}>
            {p.label}
          </Pill>
        ))}
      </div>

      {/* Card 1: Repeated Ones */}
      {card === 'ones' && (
        <>
          <Scene className="p-4">
            <div className="mx-auto flex max-w-lg flex-col gap-2">
              {ONES_ROWS.map((row, idx) => {
                const visible = idx < onesShown;
                return (
                  <div
                    key={row.expr}
                    className={`flex items-center justify-between rounded-xl border px-4 py-2.5 transition-all ${
                      visible
                        ? idx === 3
                          ? 'border-emerald-300 bg-emerald-50'
                          : 'border-slate-200 bg-white'
                        : 'border-dashed border-slate-300 bg-slate-50/70'
                    }`}
                  >
                    <span className="font-mono text-sm font-bold text-slate-800 sm:text-base">{row.expr}</span>
                    <span className="font-mono text-base font-extrabold tabular-nums text-teal-800 sm:text-lg">
                      = {visible ? row.ans : '?'}
                    </span>
                    <span className="hidden text-xs font-semibold text-slate-500 sm:inline">
                      {visible ? row.note : 'Predict first!'}
                    </span>
                  </div>
                );
              })}
            </div>
          </Scene>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={onesShown >= ONES_ROWS.length}
              onClick={() => setOnesShown((n) => Math.min(ONES_ROWS.length, n + 1))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800 disabled:opacity-40"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Reveal 1,111 × 1,111
            </button>
            <button
              type="button"
              onClick={() => setOnesShown(3)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Hide Last
            </button>
          </div>
          {onesShown === 4 && (
            <CoachTip tone="aha">1–2–3–4–3–2–1</CoachTip>
          )}
        </>
      )}

      {/* Card 2: Ends in 5 */}
      {card === 'ends5' && (
        <>
          <Scene className="p-4">
            <div className="mx-auto flex max-w-xl flex-col gap-2">
              <div className="mb-1 text-center text-xs font-bold text-slate-600">
                Shortcut: <span className="rounded bg-teal-100 px-1.5 py-0.5 text-teal-900">tens × (tens + 1)</span>{' '}
                then stick <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-900">25</span> at the end!
              </div>
              {ENDS5_ROWS.map((row, idx) => {
                const visible = idx < ends5Shown;
                return (
                  <div
                    key={row.n}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2 ${
                      visible
                        ? idx >= 4
                          ? 'border-emerald-300 bg-emerald-50'
                          : 'border-slate-200 bg-white'
                        : 'border-dashed border-slate-300 bg-slate-50/70'
                    }`}
                  >
                    <span className="font-mono text-sm font-bold text-slate-800 sm:text-base">
                      {row.n} × {row.n}
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-600">
                      <span className="text-teal-800">
                        {row.tens} × {row.next} = {visible ? row.left : '?'}
                      </span>{' '}
                      + <span className="text-amber-800">25</span>
                    </span>
                    <span className="font-mono text-base font-extrabold tabular-nums text-slate-900">
                      = {visible ? row.ans : '?'}
                    </span>
                  </div>
                );
              })}
            </div>
          </Scene>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={ends5Shown >= ENDS5_ROWS.length}
              onClick={() => setEnds5Shown((n) => Math.min(ENDS5_ROWS.length, n + 1))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800 disabled:opacity-40"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />{' '}
              {ends5Shown === 4 ? 'Reveal 45 × 45' : ends5Shown === 5 ? 'Reveal 55 × 55' : 'All Revealed'}
            </button>
            <button
              type="button"
              onClick={() => setEnds5Shown(4)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Hide 45 &amp; 55
            </button>
          </div>
          {ends5Shown === 6 && (
            <CoachTip tone="aha">4×5=20 → <strong>2,025</strong> · 5×6=30 → <strong>3,025</strong></CoachTip>
          )}
        </>
      )}

      {/* Card 3: ×11 Machine */}
      {card === 'x11' && (
        <>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {X11_CHOICES.map((n) => (
              <Pill key={n} active={x11Num === n} onClick={() => pickX11(n)}>
                {n} × 11
              </Pill>
            ))}
          </div>

          <Scene className="p-3 sm:p-4">
            <svg
              viewBox="0 0 600 198"
              className="mx-auto block w-full max-w-[600px]"
              role="img"
              aria-label={`Times eleven machine for ${x11Num}`}
            >
              {/* Title */}
              <text x="300" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
                {x11Num} × 11 ={' '}
                {x11Stage >= (needsCarry ? 3 : 2) ? fmtIN(product) : '?'}
              </text>

              {/* Place-value headers */}
              <text x="190" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                HUNDREDS
              </text>
              <text x="300" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                TENS (sum)
              </text>
              <text x="410" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                ONES
              </text>

              {/* Carry curved arrow when sum >= 10 and stage >= 2 */}
              {needsCarry && x11Stage >= 2 && (
                <g>
                  <path
                    d="M 282 76 Q 245 36 205 72"
                    fill="none"
                    stroke={x11Stage >= 3 ? '#d97706' : '#cbd5e1'}
                    strokeWidth="2.8"
                    strokeDasharray={x11Stage >= 3 ? 'none' : '5 4'}
                  />
                  <polygon
                    points="200,76 212,73 205,64"
                    fill={x11Stage >= 3 ? '#d97706' : '#cbd5e1'}
                  />
                  <rect x="224" y="30" width="42" height="19" rx="9" fill="#fef3c7" stroke="#f59e0b" />
                  <text x="245" y="43" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400e">
                    +1
                  </text>
                </g>
              )}

              {/* Hundreds box */}
              <rect
                x="150"
                y="78"
                width="80"
                height="72"
                rx="14"
                fill={x11Stage >= 3 && needsCarry ? '#fef3c7' : '#f0fdfa'}
                stroke={x11Stage >= 3 && needsCarry ? '#d97706' : '#0f766e'}
                strokeWidth="2"
              />
              <text x="190" y="124" textAnchor="middle" fontSize="34" fontWeight="800" fill="#0f172a">
                {x11Stage >= 3 && needsCarry ? tens + carry : tens}
              </text>
              {x11Stage >= 3 && needsCarry && (
                <text x="190" y="143" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">
                  {tens} + 1 carry
                </text>
              )}

              {/* Tens (Middle) box */}
              <rect
                x="260"
                y="78"
                width="80"
                height="72"
                rx="14"
                fill={
                  x11Stage < 2
                    ? '#f8fafc'
                    : needsCarry && x11Stage === 2
                    ? '#fef2f2'
                    : '#ecfdf5'
                }
                stroke={
                  x11Stage < 2
                    ? '#94a3b8'
                    : needsCarry && x11Stage === 2
                    ? '#e11d48'
                    : '#059669'
                }
                strokeWidth="2"
                strokeDasharray={x11Stage < 2 ? '5 4' : 'none'}
              />
              <text
                x="300"
                y={x11Stage === 2 && needsCarry ? '119' : '124'}
                textAnchor="middle"
                fontSize={x11Stage === 2 && needsCarry ? '28' : '34'}
                fontWeight="800"
                fill={x11Stage < 2 ? '#94a3b8' : x11Stage === 2 && needsCarry ? '#be123c' : '#0f172a'}
              >
                {x11Stage < 2 ? '?' : x11Stage === 2 ? midSum : midDigit}
              </text>
              {x11Stage === 2 && needsCarry && (
                <text x="300" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be123c">
                  Too wide!
                </text>
              )}
              {x11Stage >= 3 && needsCarry && (
                <text x="300" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">
                  Keep {midDigit}
                </text>
              )}

              {/* Ones box */}
              <rect
                x="370"
                y="78"
                width="80"
                height="72"
                rx="14"
                fill="#f0fdfa"
                stroke="#0f766e"
                strokeWidth="2"
              />
              <text x="410" y="124" textAnchor="middle" fontSize="34" fontWeight="800" fill="#0f172a">
                {ones}
              </text>

              {/* Step caption below */}
              <text x="300" y="178" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
                {x11Stage <= 1
                  ? `Step 1: Split ${tens} and ${ones} apart with an empty slot.`
                  : x11Stage === 2
                  ? `Step 2: Drop their sum (${tens} + ${ones} = ${midSum}) into the middle box!`
                  : needsCarry
                  ? `Step 3: Carry 1 left into Hundreds → ${tens}+1=${tens + 1}, keep ${midDigit}, end ${ones} → ${fmtIN(product)}!`
                  : `Single digit fits right in → ${fmtIN(product)}!`}
              </text>
            </svg>
          </Scene>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setX11Trap(false);
                setX11Stage((s) => {
                  const cap = needsCarry ? 3 : 2;
                  return s < 1 ? 2 : s < cap ? s + 1 : cap;
                });
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              {x11Stage < 2
                ? `Drop ${tens} + ${ones} in Middle`
                : needsCarry && x11Stage === 2
                ? 'Carry 1 Left!'
                : 'Done!'}
            </button>
            <button
              type="button"
              onClick={() => {
                setX11Stage(1);
                setX11Trap(false);
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
            </button>
            {needsCarry && (
              <button
                type="button"
                onClick={() => setX11Trap((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
              >
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Write{' '}
                {fmtIN(Number(`${tens}${midSum}${ones}`))}?
              </button>
            )}
          </div>

          {x11Trap && needsCarry ? (
            <CoachTip tone="oops" title="Oops">
              Carry 1 left: <strong>{fmtIN(product)}</strong> (not {fmtIN(Number(`${tens}${midSum}${ones}`))}).
            </CoachTip>
          ) : x11Stage >= (needsCarry ? 3 : 2) ? (
            <CoachTip tone="aha">
              {x11Num} × 11 = <strong>{fmtIN(product)}</strong>
            </CoachTip>
          ) : null}
        </>
      )}

      {/* Card 4: 9-Times Ladder */}
      {card === 'nine' && (
        <>
          <Scene className="p-4">
            <div className="mx-auto flex max-w-lg flex-col gap-2">
              {NINE_ROWS.map((row, idx) => {
                const visible = idx < nineShown;
                return (
                  <div
                    key={row.expr}
                    className={`flex items-center justify-between rounded-xl border px-4 py-2.5 ${
                      visible
                        ? idx === 3
                          ? 'border-emerald-300 bg-emerald-50'
                          : 'border-slate-200 bg-white'
                        : 'border-dashed border-slate-300 bg-slate-50/70'
                    }`}
                  >
                    <span className="font-mono text-sm font-bold text-slate-800 sm:text-base">{row.expr}</span>
                    <span className="font-mono text-base font-extrabold tabular-nums text-teal-800 sm:text-lg">
                      = {visible ? row.ans : '?'}
                    </span>
                    <span className="hidden rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800 sm:inline">
                      {visible ? `${row.ones} one${row.ones > 1 ? 's' : ''} + 0` : 'Your guess?'}
                    </span>
                  </div>
                );
              })}
            </div>
          </Scene>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={nineShown >= NINE_ROWS.length}
              onClick={() => setNineShown((n) => Math.min(NINE_ROWS.length, n + 1))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800 disabled:opacity-40"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Reveal 1,234 × 9 + 4
            </button>
            <button
              type="button"
              onClick={() => setNineShown(3)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Hide Last
            </button>
          </div>
          {nineShown === 4 && (
            <CoachTip tone="aha">1,234 × 9 + 4 = <strong>11,110</strong></CoachTip>
          )}
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tab 3: 3×3 Pair Grid (p. 90 — exact P90_GRID)                              */
/* -------------------------------------------------------------------------- */
function pairKey(r1, c1, r2, c2) {
  const a = r1 * 3 + c1;
  const b = r2 * 3 + c2;
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

function PairGridTab() {
  const [selected, setSelected] = useState(null); // { r, c }
  const [found, setFound] = useState({}); // key -> { a, b, prod, cells }
  const [lastPair, setLastPair] = useState(null);
  const [diagOops, setDiagOops] = useState(false);

  const foundList = Object.values(found);
  const minPair = foundList.reduce((best, p) => (!best || p.prod < best.prod ? p : best), null);
  const maxPair = foundList.reduce((best, p) => (!best || p.prod > best.prod ? p : best), null);

  function tapTile(r, c) {
    setDiagOops(false);
    if (!selected) {
      setSelected({ r, c });
      return;
    }
    if (selected.r === r && selected.c === c) {
      setSelected(null);
      return;
    }
    const dist = Math.abs(selected.r - r) + Math.abs(selected.c - c);
    if (dist !== 1) {
      setDiagOops(true);
      setSelected({ r, c });
      return;
    }
    const a = P90_GRID[selected.r][selected.c];
    const b = P90_GRID[r][c];
    const prod = a * b;
    const key = pairKey(selected.r, selected.c, r, c);
    const entry = {
      key,
      a: Math.min(a, b),
      b: Math.max(a, b),
      prod,
      cells: [selected.r * 3 + selected.c, r * 3 + c],
    };
    setFound((prev) => ({ ...prev, [key]: entry }));
    setLastPair(entry);
    setSelected(null);
  }

  function revealMinMax() {
    setDiagOops(false);
    const minEntry = { key: pairKey(2, 1, 2, 2), a: 11, b: 14, prod: 154, cells: [7, 8] };
    const maxEntry = { key: pairKey(0, 1, 0, 2), a: 35, b: 75, prod: 2625, cells: [1, 2] };
    setFound((prev) => ({ ...prev, [minEntry.key]: minEntry, [maxEntry.key]: maxEntry }));
    setLastPair(maxEntry);
    setSelected(null);
  }

  function resetGrid() {
    setSelected(null);
    setFound({});
    setLastPair(null);
    setDiagOops(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-4">
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:items-start">
          {/* 3×3 Tile Grid */}
          <div className="grid grid-cols-3 gap-2.5">
            {P90_GRID.map((row, r) =>
              row.map((num, c) => {
                const idx = r * 3 + c;
                const isSelected = selected && selected.r === r && selected.c === c;
                const inLast = lastPair && lastPair.cells.includes(idx);
                const isMinCell = minPair && minPair.prod === 154 && minPair.cells.includes(idx);
                const isMaxCell = maxPair && maxPair.prod === 2625 && maxPair.cells.includes(idx);
                const canConnect =
                  selected && Math.abs(selected.r - r) + Math.abs(selected.c - c) === 1;

                let tileStyle = 'border-slate-200 bg-white text-slate-900 hover:border-teal-400';
                if (isSelected) tileStyle = 'border-teal-700 bg-teal-700 text-white scale-105 shadow-md';
                else if (isMaxCell) tileStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                else if (isMinCell) tileStyle = 'border-sky-400 bg-sky-50 text-sky-950';
                else if (inLast) tileStyle = 'border-emerald-400 bg-emerald-50 text-emerald-950';
                else if (canConnect) tileStyle = 'border-teal-300 border-dashed bg-teal-50/70 text-teal-900';

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => tapTile(r, c)}
                    aria-label={`Tile ${num}`}
                    className={`relative flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 text-lg font-extrabold tabular-nums transition-all sm:h-20 sm:w-20 sm:text-xl ${tileStyle}`}
                  >
                    <span>{num}</span>
                    {isMinCell && !isSelected && (
                      <span className="text-[9px] font-bold uppercase tracking-wide text-sky-700">MIN</span>
                    )}
                    {isMaxCell && !isSelected && (
                      <span className="text-[9px] font-bold uppercase tracking-wide text-rose-700">MAX</span>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Discovery Readouts */}
          <div className="flex w-full max-w-[260px] flex-col gap-2">
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-center">
              <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Pairs Checked ({foundList.length} / 12)
              </div>
              <div className="mt-0.5 font-mono text-base font-extrabold tabular-nums text-teal-800">
                {lastPair ? `${lastPair.a} × ${lastPair.b} = ${fmtIN(lastPair.prod)}` : 'Tap 2 neighbour tiles'}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-sky-200 bg-sky-50 px-2.5 py-2 text-center">
                <div className="text-[10px] font-bold uppercase text-sky-800">Smallest</div>
                <div className="font-mono text-sm font-extrabold tabular-nums text-sky-950">
                  {minPair ? fmtIN(minPair.prod) : '?'}
                </div>
                <div className="text-[10px] font-semibold text-sky-700">
                  {minPair ? `${minPair.a} × ${minPair.b}` : 'keep hunting'}
                </div>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-2 text-center">
                <div className="text-[10px] font-bold uppercase text-rose-800">Largest</div>
                <div className="font-mono text-sm font-extrabold tabular-nums text-rose-950">
                  {maxPair ? fmtIN(maxPair.prod) : '?'}
                </div>
                <div className="text-[10px] font-semibold text-rose-700">
                  {maxPair ? `${maxPair.a} × ${maxPair.b}` : 'keep hunting'}
                </div>
              </div>
            </div>

            {foundList.length > 0 && (
              <div className="flex max-h-20 flex-wrap gap-1 overflow-y-auto rounded-xl border border-slate-100 bg-slate-50 p-1.5">
                {[...foundList]
                  .sort((x, y) => x.prod - y.prod)
                  .map((p) => (
                    <span
                      key={p.key}
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                        p.prod === 154
                          ? 'bg-sky-200 text-sky-950'
                          : p.prod === 2625
                          ? 'bg-rose-200 text-rose-950'
                          : 'bg-white text-slate-700'
                      }`}
                    >
                      {p.a}×{p.b}={fmtIN(p.prod)}
                    </span>
                  ))}
              </div>
            )}
          </div>
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={revealMinMax}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
        >
          <Trophy className="h-3.5 w-3.5" aria-hidden="true" /> Reveal Min &amp; Max
        </button>
        <button
          type="button"
          onClick={resetGrid}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset Grid
        </button>
      </div>

      {diagOops ? (
        <CoachTip tone="oops" title="Oops">
          Edge neighbours only (no diagonals).
        </CoachTip>
      ) : minPair?.prod === 154 && maxPair?.prod === 2625 ? (
        <CoachTip tone="aha" title="Min & Max">
          Min: <strong>11 × 14 = 154</strong> · Max: <strong>35 × 75 = 2,625</strong>
        </CoachTip>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tab 4: Nearby Strips (p. 91)                                               */
/* -------------------------------------------------------------------------- */
function NearbyStripsTab() {
  const [mode, setMode] = useState('add'); // 'add' => 67×68, 'sub' => 99×99
  const [applied, setApplied] = useState(false);
  const [trapOpen, setTrapOpen] = useState(false);

  function switchMode(next) {
    setMode(next);
    setApplied(false);
    setTrapOpen(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'add'} onClick={() => switchMode('add')}>
          67 × 68 (from 67 × 67)
        </Pill>
        <Pill active={mode === 'sub'} onClick={() => switchMode('sub')}>
          99 × 99 (from 99 × 100)
        </Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        {mode === 'add' ? (
          <svg
            viewBox="0 0 600 220"
            className="mx-auto block w-full max-w-[600px]"
            role="img"
            aria-label="Visual strip builder showing 67 times 68 from 67 times 67 plus one strip of 67"
          >
            {/* Top brace label */}
            <text x={applied ? 286 : 265} y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
              {applied ? '68 columns (67 + 1)' : '67 columns'}
            </text>
            <line x1="160" y1="32" x2={applied ? 412 : 370} y2="32" stroke="#64748b" strokeWidth="1.5" />

            {/* Left height label */}
            <text x="148" y="114" textAnchor="end" fontSize="13" fontWeight="800" fill="#0f172a">
              67
            </text>
            <text x="148" y="130" textAnchor="end" fontSize="10" fontWeight="600" fill="#64748b">
              rows
            </text>

            {/* Main 67×67 square */}
            <rect x="160" y="42" width="210" height="145" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
            {[75, 110, 145].map((y) => (
              <line key={y} x1="168" y1={y} x2="362" y2={y} stroke="#0f766e" strokeOpacity="0.16" strokeWidth="1" />
            ))}
            {[202, 244, 286, 328].map((x) => (
              <line key={x} x1={x} y1="50" x2={x} y2="179" stroke="#0f766e" strokeOpacity="0.16" strokeWidth="1" />
            ))}
            <text x="265" y="108" textAnchor="middle" fontSize="15" fontWeight="800" fill="#134e4a">
              67 × 67
            </text>
            <text x="265" y="130" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0f766e">
              = 4,489
            </text>

            {/* Extra +1 strip of 67 */}
            <g transform={applied ? 'translate(0, 0)' : 'translate(34, 0)'}>
              <rect
                x="376"
                y="42"
                width="36"
                height="145"
                rx="6"
                fill={applied ? '#a7f3d0' : '#f8fafc'}
                stroke={applied ? '#059669' : '#94a3b8'}
                strokeWidth="2"
                strokeDasharray={applied ? 'none' : '5 4'}
              />
              <text x="394" y="108" textAnchor="middle" fontSize="11" fontWeight="800" fill={applied ? '#065f46' : '#475569'}>
                +1
              </text>
              <text x="394" y="124" textAnchor="middle" fontSize="12" fontWeight="800" fill={applied ? '#065f46' : '#475569'}>
                67
              </text>
              {!applied && (
                <text x="394" y="142" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">
                  strip
                </text>
              )}
            </g>

            {/* Live Equation bar */}
            <text x="300" y="210" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">
              {applied ? '4,489 + 67 = 4,556' : 'Known: 67 × 67 = 4,489  →  snap +1 strip of 67!'}
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 600 220"
            className="mx-auto block w-full max-w-[600px]"
            role="img"
            aria-label="Visual strip builder showing 99 times 99 from 99 times 100 minus one strip of 99"
          >
            {/* Top brace label */}
            <text x={applied ? 266 : 292} y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
              {applied ? '99 columns left (100 − 1)' : '100 columns'}
            </text>
            <line x1="150" y1="32" x2={applied ? 382 : 434} y2="32" stroke="#64748b" strokeWidth="1.5" />

            {/* Left height label */}
            <text x="138" y="114" textAnchor="end" fontSize="13" fontWeight="800" fill="#0f172a">
              99
            </text>
            <text x="138" y="130" textAnchor="end" fontSize="10" fontWeight="600" fill="#64748b">
              rows
            </text>

            {/* Remaining 99×99 rectangle */}
            <rect x="150" y="42" width="234" height="145" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            {[75, 110, 145].map((y) => (
              <line key={y} x1="158" y1={y} x2="376" y2={y} stroke="#b45309" strokeOpacity="0.16" strokeWidth="1" />
            ))}
            {[196, 242, 288, 334].map((x) => (
              <line key={x} x1={x} y1="50" x2={x} y2="179" stroke="#b45309" strokeOpacity="0.16" strokeWidth="1" />
            ))}
            <text x="267" y="108" textAnchor="middle" fontSize="15" fontWeight="800" fill="#78350f">
              {applied ? '99 × 99' : '99 × 100'}
            </text>
            <text x="267" y="130" textAnchor="middle" fontSize="20" fontWeight="800" fill="#b45309">
              {applied ? '= 9,801' : '= 9,900'}
            </text>

            {/* Snipped -1 strip of 99 */}
            <g transform={applied ? 'translate(28, 8) rotate(3 410 115)' : 'translate(0, 0)'}>
              <rect
                x="388"
                y="42"
                width="44"
                height="145"
                rx="6"
                fill={applied ? '#ffe4e6' : '#fef3c7'}
                stroke={applied ? '#e11d48' : '#d97706'}
                strokeWidth="2"
                strokeDasharray={applied ? '6 4' : 'none'}
              />
              <text x="410" y="108" textAnchor="middle" fontSize="11" fontWeight="800" fill={applied ? '#9f1239' : '#78350f'}>
                {applied ? '−1' : '100th'}
              </text>
              <text x="410" y="124" textAnchor="middle" fontSize="12" fontWeight="800" fill={applied ? '#9f1239' : '#78350f'}>
                99
              </text>
            </g>

            {/* Scissors cut line */}
            <line x1="386" y1="36" x2="386" y2="193" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="4 4" />

            {/* Live Equation bar */}
            <text x="300" y="210" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">
              {applied ? '9,900 − 99 = 9,801' : 'Known: 99 × 100 = 9,900  →  snip −1 strip of 99!'}
            </text>
          </svg>
        )}
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            setApplied((v) => !v);
            setTrapOpen(false);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
        >
          {mode === 'add' ? (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />{' '}
              {applied ? 'Remove Strip' : 'Snap +1 Strip of 67'}
            </>
          ) : (
            <>
              <Scissors className="h-3.5 w-3.5" aria-hidden="true" />{' '}
              {applied ? 'Restore Strip' : 'Snip −1 Strip of 99'}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => setTrapOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
        >
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />{' '}
          {mode === 'add' ? 'Add 68 instead?' : 'Subtract 100 instead?'}
        </button>
      </div>

      {trapOpen ? (
        <CoachTip tone="oops" title="Oops">
          {mode === 'add' ? 'Strip = 67 (not 68) → 4,489 + 67 = 4,556.' : 'Strip = 99 (not 100) → 9,900 − 99 = 9,801.'}
        </CoachTip>
      ) : applied ? (
        <CoachTip tone="aha">
          {mode === 'add' ? '67 × 68 = 4,489 + 67 = 4,556' : '99 × 99 = 9,900 − 99 = 9,801'}
        </CoachTip>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Root Component                                                             */
/* -------------------------------------------------------------------------- */
export default function S05KingsCoinsPatternsSim() {
  const [tab, setTab] = useState('coins');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'coins' && <KingsCoinsTab />}
      {tab === 'patterns' && <PatternCardsTab />}
      {tab === 'grid' && <PairGridTab />}
      {tab === 'strips' && <NearbyStripsTab />}
    </LabShell>
  );
}
