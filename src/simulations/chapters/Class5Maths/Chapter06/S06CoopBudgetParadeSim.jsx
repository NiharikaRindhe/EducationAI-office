import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Coins,
  Eye,
  FolderOpen,
  Gift,
  RotateCcw,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, CowSilhouette } from './Ch06Art';
import { ANANYA_SEATING, fmtIN } from './ch06Configs';

const TABS = [
  { id: 'dairy', label: 'Dairy Co-op' },
  { id: 'books', label: 'Book Fair' },
  { id: 'match', label: 'Football Match' },
  { id: 'parade', label: 'Parade Grid' },
];

/* -------------------------------------------------------------------------- */
/* Tab 1: Dairy Co-op (p. 81)                                                 */
/* -------------------------------------------------------------------------- */
function DairyCoopTab() {
  const [showSplit, setShowSplit] = useState(false);
  const [trapOpen, setTrapOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-3 sm:p-4">
        {/* Mandatory Minimum Label */}
        <div className="mb-2 flex justify-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-300 bg-teal-50 px-3.5 py-1 text-xs font-extrabold text-teal-900">
            <Sparkles className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            <span>≥ 1,072 min (not exact)</span>
          </div>
        </div>

        <svg
          viewBox="0 0 640 220"
          className="mx-auto block w-full max-w-[640px]"
          role="img"
          aria-label="268 villagers each owning at least 4 milk-giving cows"
        >
          {/* 4+ Gate Badge */}
          <rect x="260" y="10" width="120" height="30" rx="15" fill="#0f766e" />
          <text x="320" y="29" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
            At least 4+ cows
          </text>

          {/* 3 sample villager pens */}
          {[
            { title: 'Villager 1', x: 34 },
            { title: 'Villager 2', x: 230 },
            { title: 'Villager 268', x: 426 },
          ].map((pen, idx) => (
            <g key={pen.title}>
              <rect
                x={pen.x}
                y="54"
                width="180"
                height="104"
                rx="14"
                fill="#f8fafc"
                stroke="#cbd5e1"
                strokeWidth="1.6"
              />
              <text x={pen.x + 90} y="73" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">
                {pen.title}
              </text>
              {/* 4 grouped cows */}
              <CowSilhouette x={pen.x + 42} y={118} scale={0.72} />
              <CowSilhouette x={pen.x + 104} y={118} scale={0.72} />
              <CowSilhouette x={pen.x + 42} y={148} scale={0.72} />
              <CowSilhouette x={pen.x + 104} y={148} scale={0.72} />
              {/* +? badge meaning could have more than 4 */}
              <rect x={pen.x + 132} y={102} width="38" height="32" rx="8" fill="#fef3c7" stroke="#f59e0b" />
              <text x={pen.x + 151} y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">
                + ?
              </text>
              {idx === 1 && (
                <text x="418" y="112" textAnchor="middle" fontSize="15" fontWeight="800" fill="#64748b">
                  …
                </text>
              )}
            </g>
          ))}

          {/* Bottom Multiplication Bar */}
          <rect x="44" y="170" width="552" height="42" rx="12" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.5" />
          <text x="320" y="196" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">
            {showSplit
              ? '268 × 4 = (200×4) + (60×4) + (8×4) = 800 + 240 + 32 = 1,072+ cows'
              : '268 villagers × at least 4 cows each = ≥ 1,072 cows'}
          </text>
        </svg>

        {showSplit && (
          <div className="mx-auto mt-2 grid max-w-lg grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-teal-200 bg-teal-50 px-2 py-2">
              <div className="text-[11px] font-bold text-teal-800">200 × 4</div>
              <div className="font-mono text-base font-extrabold text-teal-950">800</div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-2 py-2">
              <div className="text-[11px] font-bold text-amber-800">60 × 4</div>
              <div className="font-mono text-base font-extrabold text-amber-950">240</div>
            </div>
            <div className="rounded-xl border border-sky-200 bg-sky-50 px-2 py-2">
              <div className="text-[11px] font-bold text-sky-800">8 × 4</div>
              <div className="font-mono text-base font-extrabold text-sky-950">32</div>
            </div>
          </div>
        )}
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            setShowSplit((v) => !v);
            setTrapOpen(false);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />{' '}
          {showSplit ? 'Hide Split' : 'Show Place-Value Split'}
        </button>
        <button
          type="button"
          onClick={() => setTrapOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
        >
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Is 1,072 the exact total?
        </button>
      </div>

      {trapOpen && (
        <CoachTip tone="oops" title="Minimum">
          Some may own 5+ cows — <strong>1,072</strong> is minimum (≥ 1,072).
        </CoachTip>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tab 2: Book Fair (p. 91 — Mala)                                            */
/* -------------------------------------------------------------------------- */
function BookFairTab() {
  const [step, setStep] = useState(0); // 0=18 books, 1=6 bundles, 2=priced ₹900, 3=+₹20 = ₹920
  const [trapOpen, setTrapOpen] = useState(false);

  const bookColors = ['#0ea5e9', '#14b8a6', '#f59e0b'];

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-3 sm:p-4">
        <svg
          viewBox="0 0 640 205"
          className="mx-auto block w-full max-w-[640px]"
          role="img"
          aria-label="Mala's 18 books grouped into 6 bundles of 3 at 150 rupees each plus 20 rupees leftover"
        >
          {/* Wooden shelf */}
          <rect x="24" y="138" width="592" height="12" rx="4" fill="#d97706" stroke="#92400e" strokeWidth="1.4" />

          {/* Subtitle */}
          <text x="320" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">
            {step === 0 && 'Mala bought 18 books (sold in sets of 3 for ₹150) and had ₹20 left.'}
            {step === 1 && 'Step 1: 18 books ÷ 3 per set = 6 ribbon-tied bundles!'}
            {step === 2 && 'Step 2: 6 bundles × ₹150 = ₹900 spent on books!'}
            {step === 3 && 'Step 3: ₹900 spent + ₹20 leftover = ₹920 starting money!'}
          </text>

          {/* 6 groups of 3 books */}
          {Array.from({ length: 6 }).map((_, bi) => {
            const gx = step >= 1 ? 38 + bi * 80 : 48 + bi * 74;
            return (
              <g key={bi}>
                {/* 3 books inside bundle */}
                {[0, 1, 2].map((j) => (
                  <rect
                    key={j}
                    x={gx + j * 16}
                    y={step >= 1 ? 76 : 82}
                    width="14"
                    height={step >= 1 ? 62 : 56}
                    rx="2.5"
                    fill={bookColors[j]}
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                ))}

                {/* Ribbon tying the bundle when step >= 1 */}
                {step >= 1 && (
                  <g>
                    <rect x={gx - 3} y="101" width="52" height="8" rx="3" fill="#e11d48" opacity="0.9" />
                    <circle cx={gx + 23} cy="105" r="4.5" fill="#fda4af" stroke="#9f1239" strokeWidth="1" />
                    <text x={gx + 23} y="66" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">
                      Set {bi + 1}
                    </text>
                  </g>
                )}

                {/* ₹150 price tag when step >= 2 */}
                {step >= 2 && (
                  <g>
                    <rect
                      x={gx + 1}
                      y="38"
                      width="44"
                      height="20"
                      rx="6"
                      fill="#ecfdf5"
                      stroke="#059669"
                      strokeWidth="1.4"
                    />
                    <text x={gx + 23} y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">
                      ₹150
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Leftover ₹20 coin pouch */}
          <g transform="translate(560, 114)">
            <circle
              cx="0"
              cy="0"
              r="24"
              fill={step >= 3 ? '#fef08a' : '#f1f5f9'}
              stroke={step >= 3 ? '#d97706' : '#94a3b8'}
              strokeWidth="2"
              strokeDasharray={step >= 3 ? 'none' : '4 3'}
            />
            <text x="0" y="-2" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
              ₹20
            </text>
            <text x="0" y="11" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">
              leftover
            </text>
          </g>

          {/* Summary Bar */}
          <rect x="44" y="160" width="552" height="36" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
          <text x="320" y="183" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
            {step === 0 && '18 loose books + ₹20 leftover — tie them into sets of 3 first!'}
            {step === 1 && '6 bundles of 3 books  (18 ÷ 3 = 6)'}
            {step === 2 && '6 × ₹150 = ₹900 spent  (+ ₹20 still in Mala’s pocket)'}
            {step === 3 && '₹900 + ₹20 = ₹920 starting money!'}
          </text>
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            setTrapOpen(false);
            setStep(1);
          }}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
            step === 0
              ? 'bg-teal-700 text-white hover:bg-teal-800'
              : 'border border-teal-200 bg-teal-50 text-teal-900'
          }`}
        >
          <Gift className="h-3.5 w-3.5" aria-hidden="true" /> Tie 3-Book Bundles
        </button>
        <button
          type="button"
          disabled={step < 1}
          onClick={() => {
            setTrapOpen(false);
            setStep(2);
          }}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-xs font-bold transition-colors disabled:opacity-40 ${
            step === 1
              ? 'bg-teal-700 text-white hover:bg-teal-800'
              : 'border border-teal-200 bg-teal-50 text-teal-900'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Price Bundles
        </button>
        <button
          type="button"
          disabled={step < 2}
          onClick={() => {
            setTrapOpen(false);
            setStep(3);
          }}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-xs font-bold transition-colors disabled:opacity-40 ${
            step === 2
              ? 'bg-teal-700 text-white hover:bg-teal-800'
              : 'border border-teal-200 bg-teal-50 text-teal-900'
          }`}
        >
          <Coins className="h-3.5 w-3.5" aria-hidden="true" /> Add Leftover ₹20
        </button>
        <button
          type="button"
          onClick={() => {
            setStep(0);
            setTrapOpen(false);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
        </button>
        <button
          type="button"
          onClick={() => setTrapOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
        >
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> 18 × ₹150?
        </button>
      </div>

      {trapOpen ? (
        <CoachTip tone="oops" title="Oops">
          ₹150 buys <strong>3 books</strong> → 6 × ₹150 = <strong>₹900</strong> (not 18 × ₹150).
        </CoachTip>
      ) : step === 3 ? (
        <CoachTip tone="aha">
          ₹900 + ₹20 = <strong>₹920</strong>
        </CoachTip>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tab 3: Football Match (p. 91)                                              */
/* -------------------------------------------------------------------------- */
function FootballMatchTab() {
  const [showTickets, setShowTickets] = useState(false);
  const [showFees, setShowFees] = useState(false);
  const [showTotals, setShowTotals] = useState(false);

  const ticketTotal = 57 * 115; // 6555
  const feeTotal = 3 * 1599; // 4797
  const incomeTotal = ticketTotal + feeTotal; // 11352
  const expenseTotal = 1750 + 1129; // 2879

  function resetAll() {
    setShowTickets(false);
    setShowFees(false);
    setShowTotals(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-3 sm:p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Folder 1: Income (strictly separate) */}
          <div className="flex flex-col gap-2 rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-3.5">
            <div className="flex items-center gap-2 border-b border-emerald-200 pb-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <FolderOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-extrabold text-emerald-950">Income Folder</div>
                <div className="text-[11px] font-semibold text-emerald-800">Money coming IN</div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-emerald-100 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
              <span>57 tickets × ₹115</span>
              <span className="font-mono text-sm font-extrabold tabular-nums text-emerald-800">
                {showTickets ? `₹${fmtIN(ticketTotal)}` : '?'}
              </span>
            </div>
            {showTickets && (
              <div className="px-1 text-[11px] font-medium text-emerald-900">
                57 × 100 (5,700) + 57 × 10 (570) + 57 × 5 (285)
              </div>
            )}

            <div className="flex items-center justify-between rounded-xl border border-emerald-100 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
              <span>3 team fees × ₹1,599</span>
              <span className="font-mono text-sm font-extrabold tabular-nums text-emerald-800">
                {showFees ? `₹${fmtIN(feeTotal)}` : '?'}
              </span>
            </div>
            {showFees && (
              <div className="px-1 text-[11px] font-medium text-emerald-900">
                Shortcut: 3 × ₹1,600 − 3 = ₹4,800 − ₹3
              </div>
            )}

            <div className="mt-auto flex items-center justify-between rounded-xl border-2 border-emerald-300 bg-emerald-100 px-3 py-2 text-xs font-extrabold text-emerald-950">
              <span>Total Income</span>
              <span className="font-mono text-base tabular-nums">
                {showTotals ? `₹${fmtIN(incomeTotal)}` : '?'}
              </span>
            </div>
          </div>

          {/* Folder 2: Expenses (verbatim wording, strictly separate) */}
          <div className="flex flex-col gap-2 rounded-2xl border-2 border-amber-200 bg-amber-50/50 p-3.5">
            <div className="flex items-center gap-2 border-b border-amber-200 pb-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-amber-600 text-white">
                <FolderOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-extrabold text-amber-950">Expenses Folder</div>
                <div className="text-[11px] font-semibold text-amber-800">Money going OUT</div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-amber-100 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
              <span>Ground rent</span>
              <span className="font-mono text-sm font-extrabold tabular-nums text-amber-900">₹1,750</span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-amber-100 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
              <span>Food &amp; water</span>
              <span className="font-mono text-sm font-extrabold tabular-nums text-amber-900">₹1,129</span>
            </div>

            <div className="px-1 text-[11px] font-medium text-amber-900">
              As given (no extra costs)
            </div>

            <div className="mt-auto flex items-center justify-between rounded-xl border-2 border-amber-300 bg-amber-100 px-3 py-2 text-xs font-extrabold text-amber-950">
              <span>Total Expenses</span>
              <span className="font-mono text-base tabular-nums">
                {showTotals ? `₹${fmtIN(expenseTotal)}` : '?'}
              </span>
            </div>
          </div>
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setShowTickets(true)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Reveal 57 × ₹115
        </button>
        <button
          type="button"
          onClick={() => setShowFees(true)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Reveal 3 × ₹1,599
        </button>
        <button
          type="button"
          onClick={() => {
            setShowTickets(true);
            setShowFees(true);
            setShowTotals(true);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
        >
          <Coins className="h-3.5 w-3.5" aria-hidden="true" /> Reveal Totals
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
        </button>
      </div>

      {showTotals && (
        <CoachTip tone="aha">
          Income: <strong>₹11,352</strong> · Expenses: <strong>₹2,879</strong>
        </CoachTip>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tab 4: Parade Grid (p. 91 — Ananya, using ANANYA_SEATING)                  */
/* -------------------------------------------------------------------------- */
function ParadeGridTab() {
  const [showRows, setShowRows] = useState(false);
  const [showCols, setShowCols] = useState(false);
  const [showTotal, setShowTotal] = useState(false);
  const [trap, setTrap] = useState(null); // null | 'forget' | 'double'

  const { front, behind, left, right, totalRows, totalCols, totalStudents } = ANANYA_SEATING;

  // Schematic rectangle dimensions (not 1,230 dots!)
  // x: 110..530 (width 420), y: 42..222 (height 180)
  // Ananya center band: width 36, height 28; remaining split proportionally
  const rectX = 110;
  const rectY = 42;
  const rectW = 420;
  const rectH = 180;
  const bandW = 36;
  const bandH = 28;
  const leftW = Math.round(((rectW - bandW) * left) / (left + right));
  const rightW = rectW - bandW - leftW;
  const frontH = Math.round(((rectH - bandH) * front) / (front + behind));
  const behindH = rectH - bandH - frontH;
  const ax = rectX + leftW;
  const ay = rectY + frontH;

  const zoomActive = trap === 'forget' || trap === 'double';

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-3 sm:p-4">
        {/* Assumption pill */}
        <div className="mb-1.5 flex justify-center">
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-3 py-0.5 text-[11px] font-bold text-slate-700">
            <Users className="h-3 w-3 text-slate-500" aria-hidden="true" />
            Assumption: rectangular seating
          </span>
        </div>

        <svg
          viewBox="0 0 640 264"
          className="mx-auto block w-full max-w-[640px]"
          role="img"
          aria-label="Schematic cross diagram of Ananya's Republic Day parade seating"
        >
          {/* Top width header */}
          <text x={rectX + rectW / 2} y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f766e">
            {showCols ? `${left} left + 1 (Ananya) + ${right} right = ${totalCols} students in her row` : 'Row width: 22 left + Ananya + 18 right'}
          </text>
          <line x1={rectX} y1="33" x2={rectX + rectW} y2="33" stroke="#0f766e" strokeWidth="1.5" />

          {/* Outer complete seating rectangle */}
          <rect
            x={rectX}
            y={rectY}
            width={rectW}
            height={rectH}
            rx="10"
            fill="#f1f5f9"
            stroke="#64748b"
            strokeWidth="2"
          />

          {/* Subtle shaded corners */}
          <rect x={rectX} y={rectY} width={leftW} height={frontH} fill="#e2e8f0" opacity="0.55" />
          <rect x={ax + bandW} y={rectY} width={rightW} height={frontH} fill="#e2e8f0" opacity="0.55" />
          <rect x={rectX} y={ay + bandH} width={leftW} height={behindH} fill="#e2e8f0" opacity="0.55" />
          <rect x={ax + bandW} y={ay + bandH} width={rightW} height={behindH} fill="#e2e8f0" opacity="0.55" />

          {/* Highlighted vertical column (Ananya's column) */}
          <rect
            x={ax}
            y={rectY}
            width={bandW}
            height={rectH}
            fill={showRows ? '#ccfbf1' : '#e0f2fe'}
            stroke={showRows ? '#0f766e' : '#38bdf8'}
            strokeWidth="1.6"
          />

          {/* Highlighted horizontal row (Ananya's row) */}
          <rect
            x={rectX}
            y={ay}
            width={rectW}
            height={bandH}
            fill={showCols ? '#fef3c7' : '#e0f2fe'}
            stroke={showCols ? '#d97706' : '#38bdf8'}
            strokeWidth="1.6"
          />

          {/* Ananya's crossing seat! */}
          <rect
            x={ax}
            y={ay}
            width={bandW}
            height={bandH}
            rx="4"
            fill={zoomActive ? '#fde047' : '#0f766e'}
            stroke={zoomActive ? '#e11d48' : '#115e59'}
            strokeWidth={zoomActive ? 3 : 2}
          />
          {zoomActive && (
            <circle
              cx={ax + bandW / 2}
              cy={ay + bandH / 2}
              r="28"
              fill="none"
              stroke="#e11d48"
              strokeWidth="2.5"
              strokeDasharray="5 4"
            />
          )}
          <text
            x={ax + bandW / 2}
            y={ay + bandH / 2 + 5}
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill={zoomActive ? '#be123c' : '#fef08a'}
          >
            ★
          </text>

          {/* Labels inside the 4 arms */}
          <text x={ax + bandW / 2} y={rectY + frontH / 2 - 2} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
            {front}
          </text>
          <text x={ax + bandW / 2} y={rectY + frontH / 2 + 12} textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">
            front
          </text>

          <text x={ax + bandW / 2} y={ay + bandH + behindH / 2 - 2} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
            {behind}
          </text>
          <text x={ax + bandW / 2} y={ay + bandH + behindH / 2 + 12} textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">
            behind
          </text>

          <text x={rectX + leftW / 2} y={ay + bandH / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
            {left} left
          </text>
          <text x={ax + bandW + rightW / 2} y={ay + bandH / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
            {right} right
          </text>

          {/* Right-side total rows label */}
          <line x1="544" y1={rectY} x2="544" y2={rectY + rectH} stroke="#0f766e" strokeWidth="1.5" />
          <text x="554" y={rectY + rectH / 2 - 10} fontSize="12" fontWeight="800" fill="#0f766e">
            {showRows ? `${totalRows} rows` : '? rows'}
          </text>
          <text x="554" y={rectY + rectH / 2 + 6} fontSize="10" fontWeight="600" fill="#475569">
            {front} + 1 + {behind}
          </text>

          {/* Left-side Ananya label */}
          <text x="98" y={ay + bandH / 2 - 3} textAnchor="end" fontSize="11" fontWeight="800" fill="#0f172a">
            Ananya’s
          </text>
          <text x="98" y={ay + bandH / 2 + 11} textAnchor="end" fontSize="11" fontWeight="700" fill="#b45309">
            row (1)
          </text>

          {/* Bottom live multiplication */}
          <text x="320" y="250" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">
            {showTotal
              ? `${totalRows} rows × ${totalCols} per row = ${fmtIN(totalStudents)} students!`
              : 'Count Ananya’s row (1) and her column (1) — then multiply!'}
          </text>
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            setShowRows(true);
            setTrap(null);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-800"
        >
          <Star className="h-3.5 w-3.5" aria-hidden="true" /> Count Rows (30)
        </button>
        <button
          type="button"
          onClick={() => {
            setShowCols(true);
            setTrap(null);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-800"
        >
          <Users className="h-3.5 w-3.5" aria-hidden="true" /> Count Width (41)
        </button>
        <button
          type="button"
          onClick={() => {
            setShowRows(true);
            setShowCols(true);
            setShowTotal(true);
            setTrap(null);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Multiply 30 × 41
        </button>
        <button
          type="button"
          onClick={() => setTrap((t) => (t === 'forget' ? null : 'forget'))}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
        >
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Forget Ananya? (29 × 40)
        </button>
        <button
          type="button"
          onClick={() => setTrap((t) => (t === 'double' ? null : 'double'))}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-900 hover:bg-rose-100"
        >
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Count her twice? (31 × 42)
        </button>
      </div>

      {trap === 'forget' ? (
        <CoachTip tone="oops" title="Oops">
          Add Ananya (+1 row, +1 seat): <strong>30 × 41 = 1,230</strong> (not 1,160).
        </CoachTip>
      ) : trap === 'double' ? (
        <CoachTip tone="oops" title="Oops">
          Count Ananya once (+1, not +2): <strong>30 × 41 = 1,230</strong> (not 1,302).
        </CoachTip>
      ) : showTotal ? (
        <CoachTip tone="aha">
          <strong>30 × 41 = 1,230</strong>
        </CoachTip>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Root Component                                                             */
/* -------------------------------------------------------------------------- */
export default function S06CoopBudgetParadeSim() {
  const [tab, setTab] = useState('dairy');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'dairy' && <DairyCoopTab />}
      {tab === 'books' && <BookFairTab />}
      {tab === 'match' && <FootballMatchTab />}
      {tab === 'parade' && <ParadeGridTab />}
    </LabShell>
  );
}
