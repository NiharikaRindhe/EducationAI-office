import { useState } from 'react';
import {
  Bus,
  CheckCircle2,
  Package,
  RotateCcw,
  Sparkles,
  Users,
  AlertTriangle,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, CoconutDot } from './Ch09Art';
import { fmtIN } from './ch09Configs';

const SCOOP_OPTIONS = [
  { size: 10, hint: '' },
  { size: 20, hint: 'Susie' },
  { size: 50, hint: '' },
  { size: 90, hint: 'Sunitha' },
  { size: 7, hint: '' },
  { size: 1, hint: '' },
];

const SUSIE_DEMO = [20, 20, 20, 20, 10, 7];
const SUNITHA_DEMO = [90, 7];

const CHUNK_COLORS = {
  90: 'bg-emerald-600 text-white border-emerald-700',
  50: 'bg-teal-600 text-white border-teal-700',
  20: 'bg-sky-600 text-white border-sky-700',
  10: 'bg-indigo-500 text-white border-indigo-600',
  7: 'bg-amber-500 text-amber-950 border-amber-600',
  1: 'bg-rose-500 text-white border-rose-600',
};

const BAR_COLORS = {
  90: 'bg-emerald-500',
  50: 'bg-teal-500',
  20: 'bg-sky-500',
  10: 'bg-indigo-400',
  7: 'bg-amber-400',
  1: 'bg-rose-400',
};

function sumList(arr) {
  return arr.reduce((acc, n) => acc + n, 0);
}

const GROUP_SCENARIOS = {
  bags: {
    id: 'bags',
    label: 'Coconut Bags (535 ÷ 25)',
    total: 535,
    capacity: 25,
    fullCount: 21,
    leftover: 10,
    totalNeeded: 22,
    unit: 'bag',
    units: 'bags',
    itemLabel: 'coconuts',
    trapLabel: 'Stop at 21 bags?',
    trapMsg: '10 coconuts left over — need 22 bags (max 25/bag).',
    doneMsg: '21 full (525) + 1 extra (10) = 22 bags.',
  },
  buses: {
    id: 'buses',
    label: 'School Buses (342 ÷ 41)',
    total: 342,
    capacity: 41,
    fullCount: 8,
    leftover: 14,
    totalNeeded: 9,
    unit: 'bus',
    units: 'buses',
    itemLabel: 'students',
    trapLabel: 'Stop at 8 buses?',
    trapMsg: '14 students left at gate — need 9 buses (max 41/bus).',
    doneMsg: '8 full (328) + 1 extra (14) = 9 buses.',
  },
};

const REMAINDER_PRESETS = [
  { id: 'r1', n: 726, d: 4, q: 181, r: 2, label: '726 ÷ 4 = 181 R2' },
  { id: 'r2', n: 902, d: 16, q: 56, r: 6, label: '902 ÷ 16 = 56 R6' },
  { id: 'r3', n: 887, d: 3, q: 295, r: 2, label: '887 ÷ 3 = 295 R2' },
];

function SusieSunithaTab() {
  const TOTAL = 582;
  const DIVISOR = 6;
  const [active, setActive] = useState('susie');
  const [susieSteps, setSusieSteps] = useState([]);
  const [sunithaSteps, setSunithaSteps] = useState([]);

  const susieQ = sumList(susieSteps);
  const susieRem = TOTAL - susieQ * DIVISOR;
  const sunithaQ = sumList(sunithaSteps);
  const sunithaRem = TOTAL - sunithaQ * DIVISOR;

  const activeSteps = active === 'susie' ? susieSteps : sunithaSteps;
  const activeQ = active === 'susie' ? susieQ : sunithaQ;
  const activeRem = active === 'susie' ? susieRem : sunithaRem;

  function scoop(size) {
    if (size * DIVISOR > activeRem) return;
    if (active === 'susie') {
      setSusieSteps((prev) => [...prev, size]);
    } else {
      setSunithaSteps((prev) => [...prev, size]);
    }
  }

  function resetAll() {
    setSusieSteps([]);
    setSunithaSteps([]);
  }

  const bothDone = susieRem === 0 && sunithaRem === 0;
  const activeDone = activeRem === 0;

  return (
    <div className="flex flex-col gap-3">
      {/* Side-by-side trackers */}
      <div className="grid gap-3 md:grid-cols-2">
        {[
          {
            key: 'susie',
            name: 'Susie',
            tagline: 'Steady scoops',
            steps: susieSteps,
            q: susieQ,
            rem: susieRem,
            demo: SUSIE_DEMO,
            accent: 'border-sky-600 ring-2 ring-sky-200',
            badge: 'bg-sky-100 text-sky-900',
            headerBg: 'bg-sky-50',
          },
          {
            key: 'sunitha',
            name: 'Sunitha',
            tagline: 'Giant scoops',
            steps: sunithaSteps,
            q: sunithaQ,
            rem: sunithaRem,
            demo: SUNITHA_DEMO,
            accent: 'border-emerald-600 ring-2 ring-emerald-200',
            badge: 'bg-emerald-100 text-emerald-900',
            headerBg: 'bg-emerald-50',
          },
        ].map((person) => {
          const isSelected = active === person.key;
          const done = person.rem === 0;
          return (
            <div
              key={person.key}
              role="button"
              tabIndex={0}
              onClick={() => setActive(person.key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActive(person.key);
                }
              }}
              className={`cursor-pointer overflow-hidden rounded-2xl border bg-white shadow-xs transition-all ${
                isSelected ? person.accent : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className={`flex items-center justify-between gap-2 border-b border-slate-100 px-3.5 py-2.5 ${person.headerBg}`}>
                <div className="flex items-center gap-2">
                  <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
                    <CoconutDot cx={14} cy={14} r={11} highlight={isSelected} />
                  </svg>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                      {person.name}
                      {isSelected ? (
                        <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-white">
                          Scooping
                        </span>
                      ) : null}
                    </div>
                    <p className="text-[11px] font-medium text-slate-600">{person.tagline}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActive(person.key);
                    if (person.key === 'susie') setSusieSteps(person.demo);
                    else setSunithaSteps(person.demo);
                  }}
                  className="cursor-pointer rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Show {person.name}&rsquo;s path
                </button>
              </div>

              <div className="flex flex-col gap-2.5 p-3.5">
                {/* Progress bar out of 582 */}
                <div className="flex h-7 w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                  {person.steps.map((s, idx) => {
                    const widthPct = ((s * DIVISOR) / TOTAL) * 100;
                    return (
                      <div
                        key={idx}
                        title={`+${s} each (${s * DIVISOR} coconuts)`}
                        style={{ width: `${widthPct}%` }}
                        className={`flex items-center justify-center border-r border-white/60 font-mono text-[10px] font-bold text-white ${BAR_COLORS[s] || 'bg-teal-500'}`}
                      >
                        {s >= 10 ? `+${s}` : s}
                      </div>
                    );
                  })}
                  {person.rem > 0 ? (
                    <div className="flex flex-1 items-center justify-center text-[10px] font-semibold text-slate-500">
                      {person.rem} left
                    </div>
                  ) : null}
                </div>

                {/* Big KPI row */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-slate-50 px-2 py-1.5">
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      Each Gets (Q)
                    </div>
                    <div className="font-mono text-lg font-extrabold tabular-nums text-teal-800">
                      {person.q}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 px-2 py-1.5">
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      Left (R)
                    </div>
                    <div
                      className={`font-mono text-lg font-extrabold tabular-nums ${
                        done ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {person.rem}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 px-2 py-1.5">
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      Steps
                    </div>
                    <div className="font-mono text-lg font-extrabold tabular-nums text-slate-800">
                      {person.steps.length}
                    </div>
                  </div>
                </div>

                {/* Step chips */}
                <div className="flex min-h-[2rem] flex-wrap items-center gap-1.5">
                  {person.steps.length === 0 ? (
                    <span className="text-xs text-slate-400">—</span>
                  ) : (
                    person.steps.map((s, idx) => (
                      <span
                        key={idx}
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[11px] font-bold ${CHUNK_COLORS[s]}`}
                      >
                        +{s}
                        <span className="opacity-80">({s * DIVISOR})</span>
                      </span>
                    ))
                  )}
                  {done ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-900">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      97 each!
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <Scene className="p-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {SCOOP_OPTIONS.map((opt) => {
            const cost = opt.size * DIVISOR;
            const disabled = cost > activeRem;
            return (
              <button
                key={opt.size}
                type="button"
                disabled={disabled}
                onClick={() => scoop(opt.size)}
                className="flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-teal-700/20 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 shadow-2xs transition-all hover:border-teal-600 hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-35 sm:text-sm"
              >
                <span className="font-mono text-teal-800">Scoop +{opt.size}</span>
                {opt.hint ? (
                  <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                    {opt.hint}
                  </span>
                ) : null}
                <span className="font-mono text-[11px] font-medium text-slate-400">
                  −{cost}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={resetAll}
            className="flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 sm:text-sm"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        {/* Running N = D * Q + R strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-bold tabular-nums text-slate-800 sm:text-sm">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            {active === 'susie' ? 'Susie' : 'Sunitha'} check:
          </span>
          <span className="rounded-md bg-white px-2 py-0.5 text-slate-900 shadow-2xs">{TOTAL}</span>
          <span>=</span>
          <span className="rounded-md bg-sky-100 px-2 py-0.5 text-sky-900">{DIVISOR}</span>
          <span>×</span>
          <span className="rounded-md bg-teal-100 px-2 py-0.5 text-teal-900">{activeQ}</span>
          <span>+</span>
          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-amber-900">{activeRem}</span>
          {activeSteps.length > 0 ? (
            <span className="font-sans text-xs font-semibold text-emerald-700">
              ({activeQ} × 6 = {activeQ * DIVISOR})
            </span>
          ) : null}
        </div>
      </Scene>

      {bothDone ? (
        <CoachTip tone="aha" title="Same Answer">
          Both = <strong>97</strong> (R0) · Susie: {susieSteps.length} steps, Sunitha: {sunithaSteps.length} steps.
        </CoachTip>
      ) : activeDone ? (
        <CoachTip tone="aha" title="Done">
          {active === 'susie' ? 'Susie' : 'Sunitha'}: <strong>97</strong> in {activeSteps.length} steps.
        </CoachTip>
      ) : null}
    </div>
  );
}

function BagsAndBusTab() {
  const [scenarioId, setScenarioId] = useState('buses');
  const [filledFull, setFilledFull] = useState(0);
  const [extraAdded, setExtraAdded] = useState(false);
  const [trapShown, setTrapShown] = useState(false);

  const sc = GROUP_SCENARIOS[scenarioId];
  const allFullDone = filledFull >= sc.fullCount;
  const packedItems = filledFull * sc.capacity + (extraAdded ? sc.leftover : 0);
  const waitingItems = sc.total - packedItems;
  const totalVehicles = filledFull + (extraAdded ? 1 : 0);

  function switchScenario(nextId) {
    setScenarioId(nextId);
    setFilledFull(0);
    setExtraAdded(false);
    setTrapShown(false);
  }

  function fillOne() {
    setTrapShown(false);
    setFilledFull((prev) => Math.min(sc.fullCount, prev + 1));
  }

  function fillAllFull() {
    setTrapShown(false);
    setFilledFull(sc.fullCount);
  }

  function addExtra() {
    if (!allFullDone || extraAdded) return;
    setTrapShown(false);
    setExtraAdded(true);
  }

  function resetScenario() {
    setFilledFull(0);
    setExtraAdded(false);
    setTrapShown(false);
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Scenario Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={scenarioId === 'bags'} onClick={() => switchScenario('bags')}>
          <span className="inline-flex items-center gap-1.5">
            <Package className="h-3.5 w-3.5" aria-hidden="true" />
            Coconut Bags (535 ÷ 25)
          </span>
        </Pill>
        <Pill active={scenarioId === 'buses'} onClick={() => switchScenario('buses')}>
          <span className="inline-flex items-center gap-1.5">
            <Bus className="h-3.5 w-3.5" aria-hidden="true" />
            School Buses (342 ÷ 41)
          </span>
        </Pill>
      </div>

      {/* SVG Scene */}
      <Scene className="p-2 sm:p-3">
        <svg
          viewBox="0 0 680 236"
          className="h-auto w-full select-none"
          role="img"
          aria-label={`${sc.label}: ${totalVehicles} ${sc.units} used, ${waitingItems} ${sc.itemLabel} waiting`}
        >
          {/* Soft ground band */}
          <rect x="0" y="196" width="680" height="40" fill="#e2e8f0" opacity="0.55" />
          <line x1="0" y1="196" x2="680" y2="196" stroke="#cbd5e1" strokeWidth="2" />

          {/* Gate divider */}
          <line x1="488" y1="16" x2="488" y2="196" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="6 5" />
          <rect x="462" y="12" width="52" height="22" rx="6" fill="#0f766e" />
          <text x="488" y="27" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
            GATE
          </text>

          {/* Left side header */}
          <text x="20" y="26" fill="#0f172a" fontSize="13" fontWeight="700">
            {sc.id === 'buses' ? 'Buses Loaded (max 41 seats each)' : 'Bags Packed (max 25 coconuts each)'}
          </text>

          {/* Draw Buses (up to 9) or Bags (up to 22) */}
          {sc.id === 'buses'
            ? Array.from({ length: sc.totalNeeded }, (_, idx) => {
                const isExtra = idx === sc.fullCount;
                const col = idx % 3;
                const row = Math.floor(idx / 3);
                const x = 22 + col * 148;
                const y = 44 + row * 50;
                const active = isExtra ? extraAdded : idx < filledFull;
                const count = isExtra ? sc.leftover : sc.capacity;
                return (
                  <g key={idx}>
                    {/* Bus body */}
                    <rect
                      x={x}
                      y={y}
                      width="132"
                      height="36"
                      rx="8"
                      fill={active ? (isExtra ? '#f59e0b' : '#0d9488') : '#f1f5f9'}
                      stroke={active ? (isExtra ? '#b45309' : '#0f766e') : '#cbd5e1'}
                      strokeWidth="1.8"
                      strokeDasharray={active ? 'none' : '4 3'}
                    />
                    {/* Windshield */}
                    <rect
                      x={x + 104}
                      y={y + 6}
                      width="20"
                      height="14"
                      rx="3"
                      fill={active ? '#e0f2fe' : '#e2e8f0'}
                    />
                    {/* Label inside bus */}
                    <text
                      x={x + 54}
                      y={y + 22}
                      textAnchor="middle"
                      fill={active ? (isExtra ? '#451a03' : '#ffffff') : '#64748b'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      {active ? `Bus ${idx + 1}: ${count}/41` : `Bus ${idx + 1}: empty`}
                    </text>
                    {/* Wheels */}
                    <circle cx={x + 28} cy={y + 37} r="6" fill={active ? '#1e293b' : '#94a3b8'} />
                    <circle cx={x + 98} cy={y + 37} r="6" fill={active ? '#1e293b' : '#94a3b8'} />
                    {isExtra && active ? (
                      <text x={x + 66} y={y - 3} textAnchor="middle" fill="#b45309" fontSize="9.5" fontWeight="800">
                        EXTRA!
                      </text>
                    ) : null}
                  </g>
                );
              })
            : Array.from({ length: sc.totalNeeded }, (_, idx) => {
                const isExtra = idx === sc.fullCount;
                const col = idx % 8;
                const row = Math.floor(idx / 8);
                const x = 22 + col * 56;
                const y = 44 + row * 49;
                const active = isExtra ? extraAdded : idx < filledFull;
                const count = isExtra ? sc.leftover : sc.capacity;
                return (
                  <g key={idx}>
                    {/* Woven sack shape */}
                    <rect
                      x={x}
                      y={y + 8}
                      width="46"
                      height="32"
                      rx="10"
                      fill={active ? (isExtra ? '#f59e0b' : '#92400e') : '#f1f5f9'}
                      stroke={active ? (isExtra ? '#b45309' : '#451a03') : '#cbd5e1'}
                      strokeWidth="1.6"
                      strokeDasharray={active ? 'none' : '4 3'}
                    />
                    {/* Sack tie top */}
                    <rect
                      x={x + 15}
                      y={y + 2}
                      width="16"
                      height="7"
                      rx="3"
                      fill={active ? (isExtra ? '#d97706' : '#78350f') : '#cbd5e1'}
                    />
                    <text
                      x={x + 23}
                      y={y + 28}
                      textAnchor="middle"
                      fill={active ? '#fef3c7' : '#64748b'}
                      fontSize="12"
                      fontWeight="800"
                    >
                      {active ? count : '·'}
                    </text>
                    {isExtra && active ? (
                      <text x={x + 23} y={y + 47} textAnchor="middle" fill="#b45309" fontSize="8.5" fontWeight="800">
                        EXTRA
                      </text>
                    ) : null}
                  </g>
                );
              })}

          {/* Right side: Leftovers beside the gate */}
          <text x="584" y="54" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="700">
            Waiting at Gate
          </text>
          {waitingItems === 0 ? (
            <g>
              <circle cx="584" cy="116" r="30" fill="#d1fae5" stroke="#059669" strokeWidth="2.5" />
              <text x="584" y="114" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="800">
                0 Left
              </text>
              <text x="584" y="130" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="600">
                All safe!
              </text>
            </g>
          ) : (
            <g>
              {/* Show exact stranded icons if allFullDone, else summary badge */}
              {allFullDone ? (
                <g>
                  {sc.id === 'buses'
                    ? Array.from({ length: sc.leftover }, (_, i) => {
                        const c = i % 5;
                        const r = Math.floor(i / 5);
                        const px = 532 + c * 26;
                        const py = 78 + r * 30;
                        return (
                          <g key={i}>
                            <circle cx={px} cy={py} r="7" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
                            <rect x={px - 6} y={py + 8} width="12" height="10" rx="4" fill="#0f766e" />
                          </g>
                        );
                      })
                    : Array.from({ length: sc.leftover }, (_, i) => {
                        const c = i % 5;
                        const r = Math.floor(i / 5);
                        const px = 534 + c * 25;
                        const py = 92 + r * 28;
                        return <CoconutDot key={i} cx={px} cy={py} r={9.5} highlight />;
                      })}
                  <rect x="518" y="160" width="132" height="24" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="584" y="176" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800">
                    {sc.leftover} {sc.itemLabel} left!
                  </text>
                </g>
              ) : (
                <g>
                  <circle cx="584" cy="116" r="36" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
                  <text x="584" y="114" textAnchor="middle" fill="#92400e" fontSize="18" fontWeight="800">
                    {fmtIN(waitingItems)}
                  </text>
                  <text x="584" y="132" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="700">
                    {sc.itemLabel}
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Ground summary */}
          <text x="340" y="220" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="700">
            {fmtIN(sc.total)} ÷ {sc.capacity} = {sc.fullCount} full {sc.units} ({fmtIN(sc.fullCount * sc.capacity)}) + {sc.leftover} left → Round UP to {sc.totalNeeded} {sc.units}!
          </text>
        </svg>
      </Scene>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          disabled={allFullDone}
          onClick={fillOne}
          className="min-h-[42px] cursor-pointer rounded-xl border border-teal-700 bg-white px-4 py-2 text-xs font-bold text-teal-800 shadow-2xs hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          Fill 1 {sc.unit}
        </button>
        <button
          type="button"
          disabled={allFullDone}
          onClick={fillAllFull}
          className="min-h-[42px] cursor-pointer rounded-xl border border-teal-700 bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-2xs hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          Fill All Full ({sc.fullCount})
        </button>
        <button
          type="button"
          disabled={!allFullDone || extraAdded}
          onClick={addExtra}
          className="min-h-[42px] cursor-pointer rounded-xl border border-amber-600 bg-amber-500 px-4 py-2 text-xs font-bold text-amber-950 shadow-2xs hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          +1 Extra for Leftovers
        </button>
        <button
          type="button"
          onClick={() => {
            setFilledFull(sc.fullCount);
            setExtraAdded(false);
            setTrapShown(true);
          }}
          className="min-h-[42px] cursor-pointer rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 sm:text-sm"
        >
          {sc.trapLabel}
        </button>
        <button
          type="button"
          onClick={resetScenario}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Live readout */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-2">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            Full {sc.units}
          </div>
          <div className="font-mono text-base font-extrabold tabular-nums text-teal-800 sm:text-lg">
            {filledFull} / {sc.fullCount}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-2">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            Waiting
          </div>
          <div
            className={`font-mono text-base font-extrabold tabular-nums sm:text-lg ${
              waitingItems === 0 ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            {waitingItems}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-2">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            Total {sc.units}
          </div>
          <div className="font-mono text-base font-extrabold tabular-nums text-slate-900 sm:text-lg">
            {totalVehicles}
          </div>
        </div>
      </div>

      {trapShown ? (
        <CoachTip tone="oops" title="Leftovers">
          {sc.trapMsg}
        </CoachTip>
      ) : extraAdded ? (
        <CoachTip tone="aha" title="Rounded Up">
          {sc.doneMsg}
        </CoachTip>
      ) : allFullDone ? (
        <CoachTip tone="oops" title="Leftovers">
          {sc.leftover} {sc.itemLabel} left — add +1 extra {sc.unit}.
        </CoachTip>
      ) : null}
    </div>
  );
}

function SamosaAndCheckTab() {
  const [goal, setGoal] = useState('lessFood');
  const [presetId, setPresetId] = useState('r1');
  const [earlyStop, setEarlyStop] = useState(false);

  const preset = REMAINDER_PRESETS.find((p) => p.id === presetId) || REMAINDER_PRESETS[0];
  const shownQ = earlyStop ? preset.q - 1 : preset.q;
  const shownR = earlyStop ? preset.r + preset.d : preset.r;
  const remValid = shownR >= 0 && shownR < preset.d;

  return (
    <div className="flex flex-col gap-3.5">
      {/* Card 1: 250 Guests Samosa Packs */}
      <Scene className="p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4.5 w-4.5 text-teal-700" aria-hidden="true" />
            <h3 className="text-sm font-bold text-slate-900">
              250 Guests: Which Samosa Pack Should We Order?
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Pill active={goal === 'lessFood'} onClick={() => setGoal('lessFood')}>
              Goal: Less Leftover Food
            </Pill>
            <Pill active={goal === 'fewerBoxes'} onClick={() => setGoal('fewerBoxes')}>
              Goal: Fewer Boxes
            </Pill>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            {
              key: 'lessFood',
              packSize: 6,
              packs: 42,
              total: 42 * 6,
              extra: 42 * 6 - 250,
              note: '250 ÷ 6 = 41 R4 → order 42 packs',
              reason: 'Only 2 extra samosas — least leftover food!',
            },
            {
              key: 'fewerBoxes',
              packSize: 8,
              packs: 32,
              total: 32 * 8,
              extra: 32 * 8 - 250,
              note: '250 ÷ 8 = 31 R2 → order 32 packs',
              reason: 'Only 32 boxes to carry — 10 fewer boxes!',
            },
          ].map((opt) => {
            const picked = goal === opt.key;
            return (
              <div
                key={opt.key}
                className={`rounded-2xl border p-3 transition-all ${
                  picked
                    ? 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-200'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-slate-900">
                    Packs of {opt.packSize}
                  </span>
                  {picked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Wins Goal
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 font-mono text-xs text-slate-500">{opt.note}</p>
                <div className="mt-2.5 flex items-baseline justify-between gap-2 font-mono">
                  <span className="text-lg font-extrabold text-teal-800">
                    {opt.packs} × {opt.packSize} = {opt.total}
                  </span>
                  <span className="rounded-lg bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">
                    {opt.extra} extra
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-medium text-slate-700">{opt.reason}</p>
              </div>
            );
          })}
        </div>

        <CoachTip tone="info" title="Criteria" className="mt-3">
          Fewer boxes: <strong>8s (32)</strong> · Less leftover: <strong>6s (2 extra)</strong>.
        </CoachTip>
      </Scene>

      {/* Card 2: Remainder Check Equation */}
      <Scene className="p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900">
            <span className="font-mono text-teal-800">N = D × Q + R</span>,{' '}
            <span className="font-mono text-teal-800">0 ≤ R &lt; D</span>
          </h3>
          <div className="flex flex-wrap items-center gap-1.5">
            {REMAINDER_PRESETS.map((p) => (
              <Pill
                key={p.id}
                active={presetId === p.id}
                onClick={() => {
                  setPresetId(p.id);
                  setEarlyStop(false);
                }}
              >
                {p.label}
              </Pill>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-mono text-sm font-extrabold tabular-nums sm:text-lg">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-900">
            {preset.n}
          </span>
          <span>=</span>
          <span className="rounded-lg bg-sky-100 px-2.5 py-1 text-sky-900">
            {preset.d}
          </span>
          <span>×</span>
          <span className="rounded-lg bg-teal-100 px-2.5 py-1 text-teal-900">
            {shownQ}
          </span>
          <span>+</span>
          <span
            className={`rounded-lg px-2.5 py-1 ${
              remValid
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-amber-200 text-amber-950 ring-2 ring-amber-400'
            }`}
          >
            {shownR}
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-slate-700">
            Check sum: {preset.d * shownQ} + {shownR} = {preset.d * shownQ + shownR} ✓
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono ${
              remValid
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-amber-100 text-amber-900'
            }`}
          >
            {remValid ? (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            0 ≤ {shownR} {remValid ? '<' : '≥'} {preset.d}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {!earlyStop ? (
            <button
              type="button"
              onClick={() => setEarlyStop(true)}
              className="min-h-[40px] cursor-pointer rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 sm:text-sm"
            >
              Stop early with R ≥ D?
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setEarlyStop(false)}
              className="min-h-[40px] cursor-pointer rounded-xl border border-emerald-600 bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 sm:text-sm"
            >
              Take 1 more group of {preset.d}!
            </button>
          )}
        </div>

        {earlyStop ? (
          <CoachTip tone="oops" title="R ≥ D" className="mt-3">
            {shownR} ≥ {preset.d} — make 1 more group → Q={preset.q}, R={preset.r}.
          </CoachTip>
        ) : (
          <CoachTip tone="aha" title="Valid" className="mt-3">
            {preset.d} × {preset.q} + {preset.r} = {preset.n} · 0 ≤ {preset.r} &lt; {preset.d}.
          </CoachTip>
        )}
      </Scene>
    </div>
  );
}

export default function S03ChunkDividerBusSim() {
  const [tab, setTab] = useState('susie');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'susie'} onClick={() => setTab('susie')}>
          Susie vs Sunitha (582÷6)
        </Pill>
        <Pill active={tab === 'bags'} onClick={() => setTab('bags')}>
          Bags &amp; Extra Bus
        </Pill>
        <Pill active={tab === 'samosa'} onClick={() => setTab('samosa')}>
          Samosa Packs &amp; Check
        </Pill>
      </div>

      {tab === 'susie' ? (
        <SusieSunithaTab />
      ) : tab === 'bags' ? (
        <BagsAndBusTab />
      ) : (
        <SamosaAndCheckTab />
      )}
    </LabShell>
  );
}
