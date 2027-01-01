import { useState } from 'react';
import { CheckCircle2, RotateCcw, Scissors, Sparkles, Truck } from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, ShirtGlyph } from './Ch05Art';
import { fmtIN, fmtMixedLength } from './ch05Configs';

const TABS = [
  { id: 'shirts', label: 'Shirt Roll' },
  { id: 'price', label: 'Cloth Price' },
  { id: 'sari', label: 'Sari Thread' },
  { id: 'road', label: '6-Day Road' },
];

const PER_SHIRT_CM = 180;
const MAX_SHIRTS = 20;

const RATE_PER_M = 20;
const PRICE_JUMPS = [1, 5, 10, 20, 40];

const SARI_SECTIONS = 10;
const SECTION_CM = 50;
const THREAD_COST_PER_M = 50;

const ROAD_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TOTAL_ROAD_M = 12600;

function ShirtRollTab() {
  const [count, setCount] = useState(4);
  const [showCmFocus, setShowCmFocus] = useState(false);
  const [trapOpen, setTrapOpen] = useState(false);

  const totalCm = count * PER_SHIRT_CM;
  const rollAngle = count * 36;
  const rollRadius = 52 - count * 1.15;
  const stripWidth = 34 + (count / MAX_SHIRTS) * 44;

  function addShirts(n) {
    setTrapOpen(false);
    setCount((prev) => Math.min(MAX_SHIRTS, prev + n));
  }

  function reset() {
    setTrapOpen(false);
    setCount(0);
  }

  return (
    <LabShell note="Ignores waste">
      <Scene className="p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-slate-700 sm:text-sm">
          <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-teal-900">
            1 shirt ={' '}
            <span className="font-mono font-bold">
              {showCmFocus ? '180 cm (= 1 m 80 cm)' : '1 m 80 cm (= 180 cm)'}
            </span>
          </span>
          <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-800">
            {count} × 180 cm ={' '}
            <span className="font-mono font-bold text-teal-800">
              {showCmFocus
                ? `${fmtIN(totalCm)} cm (${fmtMixedLength(totalCm, 100, 'm', 'cm')})`
                : `${fmtMixedLength(totalCm, 100, 'm', 'cm')} (${fmtIN(totalCm)} cm)`}
            </span>
          </span>
        </div>

        <svg viewBox="0 0 680 228" className="block w-full" role="img" aria-label="Fabric roll unrolling to cut up to 20 shirts">
          {/* Subtle floor/table */}
          <rect x="16" y="16" width="648" height="196" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />

          {/* Unrolling fabric ribbon behind cutting board */}
          <rect
            x={96}
            y="84"
            width={stripWidth + 56}
            height="48"
            rx="4"
            fill="#99f6e4"
            stroke="#0f766e"
            strokeWidth="1.5"
          />
          <line x1="100" y1="96" x2={96 + stripWidth + 52} y2="96" stroke="#14b8a6" strokeWidth="1.2" strokeDasharray="5 4" />
          <line x1="100" y1="120" x2={96 + stripWidth + 52} y2="120" stroke="#14b8a6" strokeWidth="1.2" strokeDasharray="5 4" />

          {/* Spinning fabric roll */}
          <g transform={`translate(96, 108)`}>
            <circle cx="0" cy="0" r={rollRadius + 6} fill="#0f766e" />
            <circle cx="0" cy="0" r={rollRadius} fill="#ccfbf1" stroke="#115e59" strokeWidth="2" />
            <g transform={`rotate(${rollAngle})`}>
              <path
                d={`M 0 -${rollRadius - 5} A ${rollRadius - 5} ${rollRadius - 5} 0 0 1 ${rollRadius - 5} 0`}
                fill="none"
                stroke="#0d9488"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d={`M 0 ${rollRadius - 5} A ${rollRadius - 5} ${rollRadius - 5} 0 0 1 -${rollRadius - 5} 0`}
                fill="none"
                stroke="#14b8a6"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line x1="0" y1="-10" x2="0" y2="10" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
              <line x1="-10" y1="0" x2="10" y2="0" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
            </g>
            {/* Cardboard core */}
            <circle cx="0" cy="0" r="14" fill="#fde68a" stroke="#92400e" strokeWidth="2" />
            <circle cx="0" cy="0" r="6" fill="#78350f" />
          </g>

          <text x="96" y="182" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
            Cloth Roll
          </text>
          <text x="96" y="198" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
            {MAX_SHIRTS - count} shirts left
          </text>

          {/* Shirt cutting rack */}
          <rect x="206" y="28" width="442" height="172" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
          <text x="427" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
            Shirts Cut: {count} / {MAX_SHIRTS} (1 m 80 cm each)
          </text>

          {Array.from({ length: MAX_SHIRTS }, (_, idx) => {
            const num = idx + 1;
            const col = idx % 5;
            const row = Math.floor(idx / 5);
            const sx = 234 + col * 82;
            const sy = 56 + row * 35;
            const active = num <= count;
            if (active) {
              return (
                <ShirtGlyph
                  key={num}
                  x={sx}
                  y={sy}
                  size={34}
                  color={num % 2 === 0 ? '#0f766e' : '#0d9488'}
                  stroke="#115e59"
                  number={num}
                />
              );
            }
            return (
              <g key={num} transform={`translate(${sx}, ${sy})`}>
                <rect
                  x="4"
                  y="4"
                  width="26"
                  height="26"
                  rx="6"
                  fill="#f8fafc"
                  stroke="#cbd5e1"
                  strokeWidth="1.3"
                  strokeDasharray="3 2"
                />
                <text
                  x="17"
                  y="21"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#94a3b8"
                  fontFamily="ui-monospace, monospace"
                >
                  {num}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <Pill active={false} disabled={count >= MAX_SHIRTS} onClick={() => addShirts(1)}>
            <span className="inline-flex items-center gap-1">
              <Scissors className="h-3.5 w-3.5" aria-hidden="true" /> +1 Shirt
            </span>
          </Pill>
          <Pill active={false} disabled={count >= MAX_SHIRTS} onClick={() => addShirts(5)}>
            +5 Shirts
          </Pill>
          <Pill
            active={count === MAX_SHIRTS}
            onClick={() => {
              setTrapOpen(false);
              setCount(MAX_SHIRTS);
            }}
          >
            Cut All 20
          </Pill>
          <Pill active={showCmFocus} onClick={() => setShowCmFocus((v) => !v)}>
            cm ↔ m
          </Pill>
          <Pill active={false} onClick={reset}>
            <span className="inline-flex items-center gap-1">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
            </span>
          </Pill>
          <Pill
            active={trapOpen}
            onClick={() => setTrapOpen((v) => !v)}
            className={trapOpen ? '!border-amber-600 !bg-amber-600 !text-white' : '!border-amber-300 !bg-amber-50 !text-amber-900'}
          >
            Just 20 m + 80 cm?
          </Pill>
        </div>

        <div className="mt-2.5">
          {trapOpen ? (
            <CoachTip tone="oops">
              20 × 80 cm = 16 m extra → 20 m + 16 m = <strong>36 m</strong>.
            </CoachTip>
          ) : count === MAX_SHIRTS ? (
            <CoachTip tone="aha">
              20 × 180 cm = <strong>3,600 cm = 36 m</strong>
            </CoachTip>
          ) : null}
        </div>
      </Scene>
    </LabShell>
  );
}

function ClothPriceTab() {
  const [meters, setMeters] = useState(5);

  const cost = meters * RATE_PER_M;
  const lineStart = 72;
  const lineEnd = 628;
  const lineSpan = lineEnd - lineStart;
  const xForM = (m) => lineStart + (m / 40) * lineSpan;

  const activeX = xForM(meters);
  const ticks = [0, 5, 10, 15, 20, 25, 30, 35, 40];

  return (
    <LabShell note="₹20/m constant">
      <Scene className="p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:text-sm">
          <span className="rounded-lg bg-teal-50 px-3 py-1 text-teal-900">
            <span className="font-mono font-bold">{meters} m</span> cloth
          </span>
          <span className="text-slate-400">× ₹20/m =</span>
          <span className="rounded-lg bg-amber-50 px-3 py-1 text-amber-950 border border-amber-200">
            <span className="font-mono font-bold">₹{fmtIN(cost)}</span>
          </span>
        </div>

        <svg viewBox="0 0 680 218" className="block w-full" role="img" aria-label="Twin double number line linking cloth length in metres to cost in rupees">
          <rect x="16" y="12" width="648" height="194" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />

          {/* Doubling arcs above top line */}
          <path
            d={`M ${xForM(10)} 68 Q ${(xForM(10) + xForM(20)) / 2} 28 ${xForM(20)} 68`}
            fill="none"
            stroke="#d97706"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <rect x={(xForM(10) + xForM(20)) / 2 - 18} y="30" width="36" height="16" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" />
          <text x={(xForM(10) + xForM(20)) / 2} y="41.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">
            ×2
          </text>

          <path
            d={`M ${xForM(20)} 68 Q ${(xForM(20) + xForM(40)) / 2} 18 ${xForM(40)} 68`}
            fill="none"
            stroke="#d97706"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <rect x={(xForM(20) + xForM(40)) / 2 - 18} y="24" width="36" height="16" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" />
          <text x={(xForM(20) + xForM(40)) / 2} y="35.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">
            ×2
          </text>

          {/* Active vertical connecting band */}
          <rect x={activeX - 18} y="66" width="36" height="114" rx="8" fill="#0d9488" opacity="0.12" />
          <line x1={activeX} y1="78" x2={activeX} y2="162" stroke="#0f766e" strokeWidth="3" strokeDasharray="4 2" />

          {/* Top line: metres */}
          <text x="26" y="88" fontSize="11.5" fontWeight="800" fill="#0f766e">
            Length
          </text>
          <text x="26" y="101" fontSize="10" fontWeight="600" fill="#64748b">
            (m)
          </text>
          <line x1={lineStart} y1="88" x2={lineEnd} y2="88" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />

          {/* Bottom line: rupees */}
          <text x="26" y="156" fontSize="11.5" fontWeight="800" fill="#b45309">
            Cost
          </text>
          <text x="26" y="169" fontSize="10" fontWeight="600" fill="#64748b">
            (₹)
          </text>
          <line x1={lineStart} y1="156" x2={lineEnd} y2="156" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />

          {/* Tiny 1 m marker */}
          <line x1={xForM(1)} y1="82" x2={xForM(1)} y2="94" stroke="#0f766e" strokeWidth="1.4" />
          <line x1={xForM(1)} y1="150" x2={xForM(1)} y2="162" stroke="#d97706" strokeWidth="1.4" />

          {/* Major ticks */}
          {ticks.map((m) => {
            const tx = xForM(m);
            const isDouble = m === 10 || m === 20 || m === 40;
            return (
              <g key={m}>
                <line x1={tx} y1="80" x2={tx} y2="96" stroke={isDouble ? '#0f766e' : '#64748b'} strokeWidth={isDouble ? 2.4 : 1.5} />
                <text x={tx} y="112" textAnchor="middle" fontSize={isDouble ? '11' : '10'} fontWeight={isDouble ? '800' : '600'} fill={isDouble ? '#0f766e' : '#475569'} fontFamily="ui-monospace, monospace">
                  {m}
                </text>
                <line x1={tx} y1="148" x2={tx} y2="164" stroke={isDouble ? '#b45309' : '#64748b'} strokeWidth={isDouble ? 2.4 : 1.5} />
                <text x={tx} y="182" textAnchor="middle" fontSize={isDouble ? '10.5' : '9.5'} fontWeight={isDouble ? '800' : '600'} fill={isDouble ? '#92400e' : '#475569'} fontFamily="ui-monospace, monospace">
                  ₹{m * RATE_PER_M}
                </text>
              </g>
            );
          })}

          {/* Active markers */}
          <circle cx={activeX} cy="88" r="8" fill="#0f766e" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx={activeX} cy="156" r="8" fill="#d97706" stroke="#ffffff" strokeWidth="2.5" />

          {/* Active floating readout badges */}
          <text x={activeX} y="73" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
            {meters} m
          </text>
          <text x={activeX} y="198" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#92400e" fontFamily="ui-monospace, monospace">
            ₹{fmtIN(cost)}
          </text>
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {PRICE_JUMPS.map((m) => (
            <Pill key={m} active={meters === m} onClick={() => setMeters(m)}>
              {m} m (₹{fmtIN(m * RATE_PER_M)})
            </Pill>
          ))}
        </div>

        <div className="mt-2.5">
          <SliderControl
            label="Cloth length"
            value={meters}
            min={1}
            max={40}
            step={1}
            onChange={setMeters}
            displayValue={`${meters} m`}
          />
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs font-semibold text-amber-950">
          <span className="mr-1 text-amber-800">Doubling pattern:</span>
          {[
            { m: 10, c: 200 },
            { m: 20, c: 400 },
            { m: 40, c: 800 },
          ].map((pair, idx) => (
            <span key={pair.m} className="inline-flex items-center gap-1.5">
              {idx > 0 && <span className="text-amber-600">→</span>}
              <span
                className={`rounded-md px-2 py-0.5 font-mono tabular-nums ${
                  meters === pair.m
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-white text-amber-900 border border-amber-200'
                }`}
              >
                {pair.m} m = ₹{pair.c}
              </span>
            </span>
          ))}
        </div>
      </Scene>
    </LabShell>
  );
}

function SariThreadTab() {
  const [stamped, setStamped] = useState(2);
  const [trapOpen, setTrapOpen] = useState(false);

  const threadM = stamped;
  const totalCost = threadM * THREAD_COST_PER_M;

  function stampOne() {
    setTrapOpen(false);
    setStamped((prev) => Math.min(SARI_SECTIONS, prev + 1));
  }

  function stampAll() {
    setTrapOpen(false);
    setStamped(SARI_SECTIONS);
  }

  function reset() {
    setTrapOpen(false);
    setStamped(0);
  }

  return (
    <LabShell>
      <Scene className="p-3 sm:p-4">
        {/* Mandatory explicit Step 1 conversion banner */}
        <div className="mb-2.5 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50/80 px-3 py-2 text-xs font-bold text-teal-950 sm:text-[13px]">
          <span className="rounded-full bg-teal-700 px-2 py-0.5 text-[11px] font-bold text-white">
            Step 1: Convert
          </span>
          <span className="font-mono">5 m → 500 cm</span>
          <span className="text-teal-500">→</span>
          <span className="font-mono">500 cm ÷ 50 cm = 10 sections</span>
        </div>

        <svg viewBox="0 0 680 198" className="block w-full" role="img" aria-label="500 cm sari border divided into ten 50 cm flower-stitched sections">
          <rect x="16" y="12" width="648" height="174" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />

          {/* Sari border base fabric */}
          <rect x="38" y="42" width="604" height="72" rx="6" fill="#115e59" stroke="#0f172a" strokeWidth="1.4" />
          {/* Gold top & bottom selvedge trims */}
          <rect x="38" y="46" width="604" height="6" fill="#f59e0b" opacity="0.9" />
          <rect x="38" y="104" width="604" height="6" fill="#f59e0b" opacity="0.9" />

          <text x="340" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
            5 m (= 500 cm) Sari Border · {stamped} / {SARI_SECTIONS} sections stamped
          </text>

          {/* 10 clickable 50 cm sections */}
          {Array.from({ length: SARI_SECTIONS }, (_, i) => {
            const x = 40 + i * 60;
            const cx = x + 30;
            const cy = 78;
            const done = i < stamped;
            return (
              <g
                key={i}
                onClick={() => {
                  setTrapOpen(false);
                  setStamped(i + 1);
                }}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={x + 1}
                  y="54"
                  width="58"
                  height="48"
                  rx="3"
                  fill={done ? '#701a75' : '#134e4a'}
                  stroke={done ? '#fbbf24' : '#5eead4'}
                  strokeWidth={done ? 1.8 : 1}
                  strokeDasharray={done ? undefined : '3 2'}
                />
                {done ? (
                  <g>
                    {/* Embroidered gold & magenta flower */}
                    {[0, 60, 120, 180, 240, 300].map((deg) => (
                      <ellipse
                        key={deg}
                        cx={cx}
                        cy={cy - 9}
                        rx="4.2"
                        ry="6.5"
                        fill="#fbbf24"
                        transform={`rotate(${deg} ${cx} ${cy})`}
                      />
                    ))}
                    <circle cx={cx} cy={cy} r="5.5" fill="#f43f5e" stroke="#fef08a" strokeWidth="1.5" />
                    <circle cx={cx} cy={cy} r="2.2" fill="#fef08a" />
                  </g>
                ) : (
                  <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#99f6e4" fontFamily="ui-monospace, monospace">
                    #{i + 1}
                  </text>
                )}

                {/* Section tick below border */}
                <line x1={x} y1="118" x2={x} y2="128" stroke="#64748b" strokeWidth="1.4" />
                {done && (
                  <g>
                    <rect x={x + 6} y="144" width="48" height="24" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.2" />
                    <text x={cx} y="159.5" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#92400e" fontFamily="ui-monospace, monospace">
                      1m·₹50
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          {/* Final right-end tick */}
          <line x1="640" y1="118" x2="640" y2="128" stroke="#64748b" strokeWidth="1.4" />

          {/* Ruler cm labels (every 100 cm to stay super crisp & unclipped) */}
          {[0, 100, 200, 300, 400, 500].map((cm) => {
            const tx = 40 + (cm / 500) * 600;
            return (
              <text key={cm} x={tx} y="139" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569" fontFamily="ui-monospace, monospace">
                {cm} cm
              </text>
            );
          })}
        </svg>

        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:text-sm">
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-slate-800">
            Border stitched: <span className="font-mono font-bold text-teal-800">{stamped * SECTION_CM} cm</span>
          </span>
          <span className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1 text-amber-950">
            Gold thread: <span className="font-mono font-bold">{threadM} m</span>
          </span>
          <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-950">
            Cost: <span className="font-mono font-bold">₹{fmtIN(totalCost)}</span>
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <Pill active={false} disabled={stamped >= SARI_SECTIONS} onClick={stampOne}>
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Stamp +1 (50 cm)
            </span>
          </Pill>
          <Pill active={stamped === SARI_SECTIONS} onClick={stampAll}>
            Stamp All 10
          </Pill>
          <Pill active={false} onClick={reset}>
            <span className="inline-flex items-center gap-1">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
            </span>
          </Pill>
          <Pill
            active={trapOpen}
            onClick={() => setTrapOpen((v) => !v)}
            className={trapOpen ? '!border-amber-600 !bg-amber-600 !text-white' : '!border-amber-300 !bg-amber-50 !text-amber-900'}
          >
            Oops: 5 ÷ 50?
          </Pill>
        </div>

        <div className="mt-2.5">
          {trapOpen ? (
            <CoachTip tone="oops">
              Convert <strong>5 m → 500 cm</strong> first: 500 ÷ 50 = <strong>10 sections</strong>.
            </CoachTip>
          ) : stamped === SARI_SECTIONS ? (
            <CoachTip tone="aha">
              10 × 1 m = <strong>10 m</strong> × ₹50 = <strong>₹500</strong>
            </CoachTip>
          ) : null}
        </div>
      </Scene>
    </LabShell>
  );
}

function SixDayRoadTab() {
  const [kmDealt, setKmDealt] = useState(false);
  const [mDealt, setMDealt] = useState(false);
  const [trapOpen, setTrapOpen] = useState(false);

  const perDayM = (kmDealt ? 2000 : 0) + (mDealt ? 100 : 0);
  const remainingM = TOTAL_ROAD_M - perDayM * 6;
  const allDone = kmDealt && mDealt;

  function dealKm() {
    setTrapOpen(false);
    setKmDealt(true);
  }

  function dealM() {
    setTrapOpen(false);
    setMDealt(true);
  }

  function shareAll() {
    setTrapOpen(false);
    setKmDealt(true);
    setMDealt(true);
  }

  function reset() {
    setTrapOpen(false);
    setKmDealt(false);
    setMDealt(false);
  }

  return (
    <LabShell>
      <Scene className="p-3 sm:p-4">
        <svg viewBox="0 0 680 232" className="block w-full" role="img" aria-label="12 km 600 m road supply divided equally into 6 day buckets from Monday to Saturday">
          <rect x="16" y="12" width="648" height="208" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />

          {/* Road Supply Bank */}
          <text x="340" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
            Total Road to Share: 12 km 600 m (= 12,600 m) · Left to deal: {fmtIN(remainingM)} m
          </text>

          {/* 12 km block = 6 chunks */}
          <rect
            x="40"
            y="44"
            width="386"
            height="40"
            rx="8"
            fill={kmDealt ? '#f1f5f9' : '#0f766e'}
            stroke={kmDealt ? '#94a3b8' : '#115e59'}
            strokeWidth="1.6"
            strokeDasharray={kmDealt ? '5 3' : undefined}
          />
          {kmDealt ? (
            <text x="233" y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#64748b">
              12 km dealt (2 km to each day) ✓
            </text>
          ) : (
            <g>
              {ROAD_DAYS.map((d, i) => (
                <g key={d}>
                  {i > 0 && <line x1={40 + i * 64.3} y1="48" x2={40 + i * 64.3} y2="80" stroke="#5eead4" strokeWidth="1.2" strokeDasharray="3 2" />}
                  <text x={40 + i * 64.3 + 32} y="68" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
                    2 km
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* 600 m block = 6 chunks */}
          <rect
            x="442"
            y="44"
            width="198"
            height="40"
            rx="8"
            fill={mDealt ? '#f1f5f9' : '#d97706'}
            stroke={mDealt ? '#94a3b8' : '#92400e'}
            strokeWidth="1.6"
            strokeDasharray={mDealt ? '5 3' : undefined}
          />
          {mDealt ? (
            <text x="541" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">
              600 m dealt (100 m each) ✓
            </text>
          ) : (
            <g>
              {ROAD_DAYS.map((d, i) => (
                <g key={d}>
                  {i > 0 && <line x1={442 + i * 33} y1="48" x2={442 + i * 33} y2="80" stroke="#fde68a" strokeWidth="1.1" strokeDasharray="2 2" />}
                  <text x={442 + i * 33 + 16.5} y="68" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
                    100
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* Arrow strip */}
          <text x="340" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
            ↓ Divide equally into 6 days ↓
          </text>

          {/* 6 Day Paving Buckets */}
          {ROAD_DAYS.map((day, idx) => {
            const bx = 40 + idx * 102;
            return (
              <g key={day}>
                <rect x={bx} y="112" width="90" height="94" rx="10" fill="#ffffff" stroke={allDone ? '#059669' : '#cbd5e1'} strokeWidth={allDone ? 1.8 : 1.4} />
                <text x={bx + 45} y="128" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">
                  {day}
                </text>

                {/* 2 km asphalt slot */}
                <rect
                  x={bx + 8}
                  y="136"
                  width="74"
                  height="22"
                  rx="5"
                  fill={kmDealt ? '#0f766e' : '#f1f5f9'}
                  stroke={kmDealt ? '#115e59' : '#cbd5e1'}
                  strokeWidth="1"
                  strokeDasharray={kmDealt ? undefined : '3 2'}
                />
                <text x={bx + 45} y="151" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={kmDealt ? '#ffffff' : '#94a3b8'} fontFamily="ui-monospace, monospace">
                  {kmDealt ? '2 km' : '— km'}
                </text>

                {/* 100 m curb slot */}
                <rect
                  x={bx + 8}
                  y="162"
                  width="74"
                  height="20"
                  rx="5"
                  fill={mDealt ? '#d97706' : '#f1f5f9'}
                  stroke={mDealt ? '#92400e' : '#cbd5e1'}
                  strokeWidth="1"
                  strokeDasharray={mDealt ? undefined : '3 2'}
                />
                <text x={bx + 45} y="175.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={mDealt ? '#ffffff' : '#94a3b8'} fontFamily="ui-monospace, monospace">
                  {mDealt ? '100 m' : '— m'}
                </text>

                {/* Day total */}
                <text x={bx + 45} y="198" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={allDone ? '#047857' : '#334155'} fontFamily="ui-monospace, monospace">
                  {fmtIN(perDayM)} m
                </text>
              </g>
            );
          })}
        </svg>

        {/* Live sum check */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 sm:text-[13px]">
          <CheckCircle2
            className={`h-4 w-4 ${allDone ? 'text-emerald-600' : 'text-slate-400'}`}
            aria-hidden="true"
          />
          <span className="font-mono">
            Check: 6 × {fmtIN(perDayM)} m = {fmtIN(perDayM * 6)} m
            {remainingM > 0 ? ` (+ ${fmtIN(remainingM)} m left = 12,600 m)` : ' = 12 km 600 m ✓'}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <Pill active={kmDealt} disabled={kmDealt} onClick={dealKm}>
            <span className="inline-flex items-center gap-1">
              <Truck className="h-3.5 w-3.5" aria-hidden="true" /> Deal 12 km (2 km each)
            </span>
          </Pill>
          <Pill active={mDealt} disabled={mDealt} onClick={dealM}>
            Deal 600 m (100 m each)
          </Pill>
          <Pill active={allDone} onClick={shareAll}>
            Share All
          </Pill>
          <Pill active={false} onClick={reset}>
            <span className="inline-flex items-center gap-1">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
            </span>
          </Pill>
          <Pill
            active={trapOpen}
            onClick={() => setTrapOpen((v) => !v)}
            className={trapOpen ? '!border-amber-600 !bg-amber-600 !text-white' : '!border-amber-300 !bg-amber-50 !text-amber-900'}
          >
            2 km 600 m each?
          </Pill>
        </div>

        <div className="mt-2.5">
          {trapOpen ? (
            <CoachTip tone="oops">
              6 × 2,600 m = <strong>15,600 m</strong> (too much) — 600 ÷ 6 = <strong>100 m</strong>/day.
            </CoachTip>
          ) : allDone ? (
            <CoachTip tone="aha">
              <strong>2 km 100 m (2,100 m)</strong>/day · 6 × 2,100 m = <strong>12,600 m</strong>
            </CoachTip>
          ) : null}
        </div>
      </Scene>
    </LabShell>
  );
}

export default function S05ClothRoadShopSim() {
  const [tab, setTab] = useState('shirts');

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Cloth shop and road sharing tabs">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'shirts' && <ShirtRollTab />}
      {tab === 'price' && <ClothPriceTab />}
      {tab === 'sari' && <SariThreadTab />}
      {tab === 'road' && <SixDayRoadTab />}
    </div>
  );
}
