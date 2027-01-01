import { useState } from 'react';
import { CheckCircle2, Wrench, Eye, RotateCcw, ArrowRight, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch06Art';
import { fmtIN, BROKEN_HOMEWORK, ESTIMATE_PAIRS } from './ch06Configs';

const TABS = [
  { id: 'traps', label: 'Zero Traps' },
  { id: 'homework', label: 'Broken Homework' },
  { id: 'estimate', label: 'Estimate vs Exact' },
  { id: 'mystery', label: 'Digit Mystery' },
];

function ZeroTrapsTab() {
  const [caseId, setCaseId] = useState('internal');
  const [step, setStep] = useState(0);
  const [trapOn, setTrapOn] = useState(false);

  const isInternal = caseId === 'internal';

  function switchCase(id) {
    setCaseId(id);
    setStep(0);
    setTrapOn(false);
  }

  function triggerTrap() {
    setTrapOn(true);
    setStep(3);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={isInternal} onClick={() => switchCase('internal')}>
          806 × 9 (Internal 0)
        </Pill>
        <Pill active={!isInternal} onClick={() => switchCase('multiplier')}>
          143 × 208 (Multiplier 0)
        </Pill>
      </div>

      {isInternal ? (
        <Scene className="p-3 sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-extrabold text-slate-800">Internal Zero Carry</p>
            <span className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-sm font-black tabular-nums text-teal-900">
              806 × 9
            </span>
          </div>

          <div className="mx-auto max-w-[420px]">
            <div className="grid grid-cols-4 gap-1.5 text-center">
              {['Th', 'H', 'T', 'O'].map((c) => (
                <div key={c} className="rounded-md bg-slate-100 py-0.5 text-[10px] font-extrabold text-slate-500">
                  {c}
                </div>
              ))}

              {/* Carry row */}
              <div className="h-7" />
              <div className="h-7" />
              <div
                className={`flex h-7 items-center justify-center rounded-full font-mono text-xs font-black transition-all ${
                  trapOn
                    ? 'animate-pulse border-2 border-amber-500 bg-amber-200 text-amber-950'
                    : step >= 1
                    ? 'border border-amber-400 bg-amber-100 text-amber-900'
                    : 'text-transparent'
                }`}
              >
                {trapOn ? 'skip?' : '+5'}
              </div>
              <div className="h-7" />

              {/* Top factor: 806 */}
              <div className="flex h-10 items-center justify-center font-mono text-xl font-bold text-slate-300" />
              <div className="flex h-10 items-center justify-center rounded-lg bg-slate-50 font-mono text-xl font-black text-slate-900">8</div>
              <div
                className={`flex h-10 items-center justify-center rounded-lg font-mono text-xl font-black ${
                  step >= 2 || trapOn ? 'border-2 border-amber-400 bg-amber-100 text-amber-950' : 'bg-slate-50 text-slate-900'
                }`}
              >
                0
              </div>
              <div className="flex h-10 items-center justify-center rounded-lg bg-slate-50 font-mono text-xl font-black text-slate-900">6</div>

              {/* Multiplier row */}
              <div className="flex h-10 items-center justify-center font-mono text-lg font-black text-teal-700">×</div>
              <div className="h-10" />
              <div className="h-10" />
              <div className="flex h-10 items-center justify-center rounded-lg bg-teal-50 font-mono text-xl font-black text-teal-900">9</div>

              {/* Divider */}
              <div className="col-span-4 my-0.5 h-0.5 bg-slate-300" />

              {/* Answer row */}
              <div
                className={`flex h-12 items-center justify-center rounded-xl border-2 font-mono text-2xl font-black ${
                  step >= 3 ? 'border-emerald-400 bg-emerald-50 text-emerald-950' : 'border-dashed border-slate-200 text-slate-300'
                }`}
              >
                {step >= 3 ? '7' : '·'}
              </div>
              <div
                className={`flex h-12 items-center justify-center rounded-xl border-2 font-mono text-2xl font-black ${
                  step >= 3 ? 'border-emerald-400 bg-emerald-50 text-emerald-950' : 'border-dashed border-slate-200 text-slate-300'
                }`}
              >
                {step >= 3 ? '2' : '·'}
              </div>
              <div
                className={`flex h-12 items-center justify-center rounded-xl border-2 font-mono text-2xl font-black ${
                  trapOn
                    ? 'animate-pulse border-amber-500 bg-amber-200 text-amber-950'
                    : step >= 2
                    ? 'border-emerald-400 bg-emerald-100 text-emerald-950'
                    : 'border-dashed border-slate-200 text-slate-300'
                }`}
              >
                {trapOn ? '0' : step >= 2 ? '5' : '·'}
              </div>
              <div
                className={`flex h-12 items-center justify-center rounded-xl border-2 font-mono text-2xl font-black ${
                  step >= 1 ? 'border-sky-400 bg-sky-50 text-sky-950' : 'border-dashed border-slate-200 text-slate-300'
                }`}
              >
                {step >= 1 ? '4' : '·'}
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-1.5 text-xs font-semibold">
              <div className={`rounded-lg px-3 py-1.5 ${step >= 1 ? 'bg-sky-50 text-sky-950' : 'bg-slate-50 text-slate-400'}`}>
                Step 1 · Ones: 6 × 9 = <strong>54</strong> → write <strong>4</strong>, carry <strong>+5</strong> to Tens!
              </div>
              <div className={`rounded-lg px-3 py-1.5 ${trapOn ? 'bg-amber-100 text-amber-950' : step >= 2 ? 'bg-emerald-50 text-emerald-950' : 'bg-slate-50 text-slate-400'}`}>
                Step 2 · Tens: 0 × 9 + 5 = <strong>5</strong> (NOT 0!)
              </div>
              <div className={`rounded-lg px-3 py-1.5 ${step >= 3 ? 'bg-teal-50 text-teal-950' : 'bg-slate-50 text-slate-400'}`}>
                Step 3 · Hundreds: 8 × 9 = <strong>72</strong> → final answer <strong>7,254</strong>
              </div>
            </div>
          </div>
        </Scene>
      ) : (
        <Scene className="p-3 sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-extrabold text-slate-800">Multiplier Zero Shift</p>
            <span className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-sm font-black tabular-nums text-teal-900">
              143 × 208
            </span>
          </div>

          <div className="mx-auto max-w-[540px] space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-32 shrink-0 text-[10px] font-bold uppercase tracking-wide text-slate-400 sm:w-40">Row</div>
              <div className="grid flex-1 grid-cols-5 gap-1 text-center">
                {['TTh', 'Th', 'H', 'T', 'O'].map((c) => (
                  <span key={c} className="rounded-md bg-slate-100 py-0.5 text-[10px] font-extrabold text-slate-500">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Row 1: Ones */}
            <div className={`flex items-center gap-2 rounded-xl border p-2 ${step >= 1 ? 'border-sky-300 bg-sky-50' : 'border-dashed border-slate-200 bg-slate-50/70 opacity-60'}`}>
              <div className="w-32 shrink-0 text-xs font-extrabold text-sky-950 sm:w-40">Ones (143 × 8)</div>
              <div className="grid flex-1 grid-cols-5 gap-1 text-center font-mono text-base font-black">
                {['', '1', '1', '4', '4'].map((d, i) => (
                  <span key={i} className={`flex h-9 items-center justify-center rounded-lg ${d && step >= 1 ? 'bg-white text-slate-900' : ''}`}>
                    {step >= 1 ? d : d ? '·' : ''}
                  </span>
                ))}
              </div>
            </div>

            {/* Row 2: Tens = 0 */}
            <div className={`flex items-center gap-2 rounded-xl border p-2 ${step >= 2 ? 'border-amber-300 bg-amber-50' : 'border-dashed border-slate-200 bg-slate-50/70 opacity-60'}`}>
              <div className="w-32 shrink-0 text-xs font-extrabold text-amber-950 sm:w-40">Tens (143 × 0)</div>
              <div className="grid flex-1 grid-cols-5 gap-1 text-center font-mono text-base font-black">
                {['', '', '', '0', '0'].map((d, i) => (
                  <span
                    key={i}
                    className={`flex h-9 items-center justify-center rounded-lg ${
                      step >= 2 && i === 3
                        ? 'border-2 border-amber-500 bg-amber-300 text-amber-950'
                        : step >= 2 && i === 4
                        ? 'bg-amber-100 text-amber-800'
                        : ''
                    }`}
                  >
                    {step >= 2 ? (i === 3 ? '0' : i === 4 ? '0' : '') : i === 3 ? '·' : ''}
                  </span>
                ))}
              </div>
            </div>

            {/* Row 3: Hundreds */}
            <div
              className={`flex items-center gap-2 rounded-xl border p-2 ${
                trapOn
                  ? 'animate-pulse border-2 border-amber-500 bg-amber-100'
                  : step >= 3
                  ? 'border-teal-400 bg-teal-50'
                  : 'border-dashed border-slate-200 bg-slate-50/70 opacity-60'
              }`}
            >
              <div className="w-32 shrink-0 text-xs font-extrabold text-teal-950 sm:w-40">
                {trapOn ? 'WRONG (×20)' : 'Hundreds (143 × 200)'}
              </div>
              <div className="grid flex-1 grid-cols-5 gap-1 text-center font-mono text-base font-black">
                {(trapOn ? ['', '2', '8', '6', '0'] : ['2', '8', '6', '0', '0']).map((d, i) => {
                  const isShiftZero = step >= 3 && ((!trapOn && i >= 3) || (trapOn && i === 4));
                  return (
                    <span
                      key={i}
                      className={`flex h-9 items-center justify-center rounded-lg ${
                        step >= 3 && isShiftZero
                          ? 'border-2 border-amber-500 bg-amber-300 text-amber-950'
                          : step >= 3 && d
                          ? trapOn
                            ? 'bg-white text-amber-900'
                            : 'bg-white text-slate-900'
                          : ''
                      }`}
                    >
                      {step >= 3 ? d : d ? '·' : ''}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Total */}
            <div className={`flex items-center justify-between rounded-xl border-2 px-3 py-2 ${trapOn ? 'border-amber-500 bg-amber-100 text-amber-950' : 'border-emerald-400 bg-emerald-50 text-emerald-950'}`}>
              <span className="text-xs font-black">{trapOn ? 'Wrong Total!' : 'Final Total'}</span>
              <span className="font-mono text-xl font-black tabular-nums">
                {trapOn ? '4,004 (too small!)' : step >= 3 ? '29,744' : '—'}
              </span>
            </div>
          </div>
        </Scene>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          disabled={step >= 3 && !trapOn}
          onClick={() => {
            setTrapOn(false);
            setStep((s) => Math.min(3, s + 1));
          }}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ArrowRight className="h-4 w-4" />
          {step === 0 ? 'Step 1: Ones' : step === 1 ? 'Step 2: Tens' : step === 2 ? 'Step 3: Hundreds' : 'Complete'}
        </button>
        <button
          type="button"
          onClick={triggerTrap}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border-2 border-amber-400 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-950 hover:bg-amber-100"
        >
          {isInternal ? 'Skip carry on 0?' : 'Shift 286 only 1 lane?'}
        </button>
        <button
          type="button"
          onClick={() => {
            setTrapOn(false);
            setStep(0);
          }}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      {trapOn ? (
        <CoachTip tone="oops" title="Oops">
          {isInternal
            ? '0 × 9 + 5 = 5 → 7,254 (not 7,204).'
            : '2 is Hundreds (200) → shift 2 lanes: 28,600 (total 29,744, not 4,004).'}
        </CoachTip>
      ) : step >= 3 ? (
        <CoachTip tone="aha" title="Exact">
          {isInternal ? '806 × 9 = 7,254' : '1,144 + 0 + 28,600 = 29,744'}
        </CoachTip>
      ) : null}
    </div>
  );
}

function BrokenHomeworkTab() {
  const [studentId, setStudentId] = useState(BROKEN_HOMEWORK[0].id);
  const [verdicts, setVerdicts] = useState({}); // { [id]: 'correct' | 'bug' }
  const [checkedRows, setCheckedRows] = useState({}); // { [id]: Set<number> }

  const student = BROKEN_HOMEWORK.find((s) => s.id === studentId) || BROKEN_HOMEWORK[0];
  const verdict = verdicts[student.id];
  const rowSet = checkedRows[student.id] || new Set();
  const bugCount = student.rows.filter((r) => !r.ok).length;
  const allRowsChecked = student.rows.every((_, idx) => rowSet.has(idx));

  function inspectRow(idx) {
    setCheckedRows((prev) => {
      const next = new Set(prev[student.id] || []);
      next.add(idx);
      return { ...prev, [student.id]: next };
    });
  }

  function revealAllRows() {
    setCheckedRows((prev) => ({
      ...prev,
      [student.id]: new Set(student.rows.map((_, i) => i)),
    }));
  }

  function chooseVerdict(choice) {
    setVerdicts((prev) => ({ ...prev, [student.id]: choice }));
    if (choice === 'bug' || student.correct) {
      revealAllRows();
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {BROKEN_HOMEWORK.map((s) => {
          const v = verdicts[s.id];
          const done = Boolean(v);
          return (
            <Pill key={s.id} active={studentId === s.id} onClick={() => setStudentId(s.id)}>
              {s.name} ({s.a}×{s.b}){done ? (s.correct ? ' ✓' : ' 🔧') : ''}
            </Pill>
          );
        })}
      </div>

      <Scene className="flex flex-col gap-3 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-slate-800">{student.name}&apos;s Notebook</p>
          <span className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-base font-black text-slate-900">
            {student.a} × {student.b}
          </span>
        </div>

        {/* Partial product rows */}
        <div className="flex flex-col gap-2">
          {student.rows.map((row, idx) => {
            const inspected = rowSet.has(idx);
            const showBug = inspected && !row.ok;
            const showOk = inspected && row.ok;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => inspectRow(idx)}
                className={`flex w-full cursor-pointer flex-col gap-1.5 rounded-xl border-2 px-3 py-2.5 text-left transition ${
                  showBug
                    ? 'border-amber-500 bg-amber-50 text-amber-950'
                    : showOk
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-extrabold text-slate-700">
                    {row.label}
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-900">
                    Shown: <strong>{row.shown}</strong>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      showBug
                        ? 'bg-amber-200 text-amber-950'
                        : showOk
                        ? 'bg-emerald-200 text-emerald-950'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {showBug ? '✗ Bug!' : showOk ? '✓ Exact' : 'Tap to check'}
                  </span>
                </div>
                {showBug && (
                  <div className="flex flex-wrap items-center gap-2 rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 text-xs font-bold text-emerald-900">
                    <span>Expected fix:</span>
                    <span className="font-mono text-sm font-black">{row.expected}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Total comparison */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-2.5 ${
            (verdict || allRowsChecked) && !student.correct
              ? 'border-amber-400 bg-amber-50 text-amber-950'
              : (verdict || allRowsChecked) && student.correct
              ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
              : 'border-slate-200 bg-slate-50 text-slate-800'
          }`}
        >
          <span className="font-mono text-sm font-bold">
            {student.name}&apos;s Total: <strong className="text-base">{student.shownTotal}</strong>
          </span>
          {(verdict || allRowsChecked) && (
            <span className="font-mono text-sm font-black">
              {student.correct ? `✓ Exact (${student.exactTotal})` : `Fix → ${student.exactTotal}`}
            </span>
          )}
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => chooseVerdict('correct')}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-700"
        >
          <CheckCircle2 className="h-4 w-4" /> Looks Correct ✓
        </button>
        <button
          type="button"
          onClick={() => chooseVerdict('bug')}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-xs hover:bg-amber-400"
        >
          <Wrench className="h-4 w-4" /> Spot Bug 🔧
        </button>
        {!allRowsChecked && (
          <button
            type="button"
            onClick={revealAllRows}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <Eye className="h-4 w-4" /> Check All Rows
          </button>
        )}
      </div>

      {verdict === 'correct' && student.correct && (
        <CoachTip tone="aha" title="Correct">{student.why}</CoachTip>
      )}
      {verdict === 'correct' && !student.correct && (
        <CoachTip tone="oops" title={`${bugCount} bug${bugCount > 1 ? 's' : ''}`}>
          {student.name} has {bugCount} wrong row{bugCount > 1 ? 's' : ''} — tap rows to inspect.
        </CoachTip>
      )}
      {verdict === 'bug' && student.correct && (
        <CoachTip tone="aha" title="All exact">{student.why}</CoachTip>
      )}
      {verdict === 'bug' && !student.correct && (
        <CoachTip tone="oops" title="Fixed">{student.why}</CoachTip>
      )}
      {!verdict && allRowsChecked && (
        <CoachTip tone={student.correct ? 'aha' : 'oops'} title={student.correct ? 'Exact' : 'Fix'}>
          {student.why}
        </CoachTip>
      )}
    </div>
  );
}

const ESTIMATE_TILES = [12500, 750, 300, 2600, 1000];

function EstimateTab() {
  const [activeId, setActiveId] = useState(ESTIMATE_PAIRS[0].id);
  const [matched, setMatched] = useState({}); // { [id]: true }
  const [peeked, setPeeked] = useState({}); // { [id]: true }
  const [lastWrong, setLastWrong] = useState(null);

  const pair = ESTIMATE_PAIRS.find((p) => p.id === activeId) || ESTIMATE_PAIRS[0];
  const isMatched = Boolean(matched[pair.id]);
  const isPeeked = Boolean(peeked[pair.id]);
  const diff = pair.exact - pair.estimate;
  const maxBar = Math.max(pair.estimate, pair.exact);

  function selectProblem(id) {
    setActiveId(id);
    setLastWrong(null);
  }

  function pickEstimate(val) {
    if (val === pair.estimate) {
      setMatched((prev) => ({ ...prev, [pair.id]: true }));
      setLastWrong(null);
    } else {
      setLastWrong(val);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {ESTIMATE_PAIRS.map((p) => (
          <Pill key={p.id} active={activeId === p.id} onClick={() => selectProblem(p.id)}>
            {p.expr}{matched[p.id] ? ' ✓' : ''}
          </Pill>
        ))}
      </div>

      <Scene className="flex flex-col gap-3 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-lg font-black text-slate-900">{pair.expr}</p>
            <p className="text-xs font-semibold text-slate-500">
              Rounded thinking: <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono font-bold text-amber-900">{pair.rounded}</span>
            </p>
          </div>
          <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-900">
            ≈ Estimate first!
          </span>
        </div>

        {/* Estimate! tiles */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {ESTIMATE_TILES.map((val) => {
            const isCorrectTile = isMatched && val === pair.estimate;
            const isWrongTry = lastWrong === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => pickEstimate(val)}
                className={`min-h-[54px] cursor-pointer rounded-xl border-2 px-2 py-2 text-center font-mono text-base font-black tabular-nums transition ${
                  isCorrectTile
                    ? 'border-emerald-500 bg-emerald-500 text-white shadow-sm'
                    : isWrongTry
                    ? 'border-amber-500 bg-amber-100 text-amber-950'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-teal-500 hover:bg-teal-50'
                }`}
              >
                <span className="block text-[10px] font-bold opacity-75">≈ Estimate</span>
                {fmtIN(val)}
              </button>
            );
          })}
        </div>

        {/* Matched comparison */}
        {isMatched && (
          <div className="flex flex-col gap-2.5 rounded-xl border-2 border-teal-200 bg-teal-50/50 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg border border-amber-400 bg-amber-100 px-3 py-1 font-mono text-sm font-black text-amber-950">
                  ESTIMATE ≈ {fmtIN(pair.estimate)}
                </span>
                {isPeeked && (
                  <span className="rounded-lg border border-emerald-500 bg-emerald-100 px-3 py-1 font-mono text-sm font-black text-emerald-950">
                    EXACT = {fmtIN(pair.exact)}
                  </span>
                )}
              </div>
              {!isPeeked && (
                <button
                  type="button"
                  onClick={() => setPeeked((prev) => ({ ...prev, [pair.id]: true }))}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-800"
                >
                  <Eye className="h-4 w-4" /> Peek Exact
                </button>
              )}
            </div>

            {isPeeked && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="w-20 shrink-0 text-amber-900">Estimate ≈</span>
                  <div className="h-4 flex-1 overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${Math.round((pair.estimate / maxBar) * 100)}%` }}
                    />
                  </div>
                  <span className="w-16 text-right font-mono tabular-nums text-amber-950">{fmtIN(pair.estimate)}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="w-20 shrink-0 text-emerald-900">Exact =</span>
                  <div className="h-4 flex-1 overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${Math.round((pair.exact / maxBar) * 100)}%` }}
                    />
                  </div>
                  <span className="w-16 text-right font-mono tabular-nums text-emerald-950">{fmtIN(pair.exact)}</span>
                </div>
                <p className="text-center text-xs font-bold text-slate-700">
                  {diff === 0
                    ? 'Exact match — 0 difference!'
                    : diff > 0
                    ? `Exact is ${fmtIN(diff)} more than the estimate.`
                    : `Exact is ${fmtIN(Math.abs(diff))} less than the estimate.`}
                </p>
              </div>
            )}
          </div>
        )}
      </Scene>

      {lastWrong !== null ? (
        <CoachTip tone="oops" title="Oops">
          {pair.rounded} ≠ {fmtIN(lastWrong)}
        </CoachTip>
      ) : isMatched && isPeeked ? (
        <CoachTip tone="aha" title="Compare">
          Approx. <strong>{fmtIN(pair.estimate)}</strong> · Exact <strong>{fmtIN(pair.exact)}</strong>
        </CoachTip>
      ) : isMatched ? (
        <CoachTip tone="aha" title="Matched">
          ≈ <strong>{fmtIN(pair.estimate)}</strong> — tap <strong>Peek Exact</strong>
        </CoachTip>
      ) : null}
    </div>
  );
}

const MYSTERY_PUZZLES = [
  {
    id: 'p1',
    label: 'Puzzle 1 (AB × G = GO)',
    title: 'Blue · Teal × Green = Green · Orange',
    example: { B: 1, T: 2, G: 3, O: 6 },
    exampleText: '12 × 3 = 36',
    slots: [
      { key: 'B', label: 'Blue ●', boxCls: 'border-sky-500 bg-sky-100 text-sky-950' },
      { key: 'T', label: 'Teal ■', boxCls: 'border-teal-500 bg-teal-100 text-teal-950' },
      { op: '×' },
      { key: 'G', label: 'Green ▲', boxCls: 'border-emerald-500 bg-emerald-100 text-emerald-950' },
      { op: '=' },
      { key: 'G', label: 'Green ▲', boxCls: 'border-emerald-500 bg-emerald-100 text-emerald-950' },
      { key: 'O', label: 'Orange ◆', boxCls: 'border-amber-500 bg-amber-100 text-amber-950' },
    ],
    keys: ['B', 'T', 'G', 'O'],
    compute: (v) => {
      const left = v.B * 10 + v.T;
      const right = v.G;
      const shown = v.G * 10 + v.O;
      return { left, right, actual: left * right, shown, eq: `${left} × ${right} = ${shown}` };
    },
  },
  {
    id: 'p2',
    label: 'Puzzle 2 (BB × G = OO)',
    title: 'Twin Blue × Green = Twin Orange',
    example: { B: 2, G: 3, O: 6 },
    exampleText: '22 × 3 = 66',
    slots: [
      { key: 'B', label: 'Blue ●', boxCls: 'border-sky-500 bg-sky-100 text-sky-950' },
      { key: 'B', label: 'Blue ●', boxCls: 'border-sky-500 bg-sky-100 text-sky-950' },
      { op: '×' },
      { key: 'G', label: 'Green ▲', boxCls: 'border-emerald-500 bg-emerald-100 text-emerald-950' },
      { op: '=' },
      { key: 'O', label: 'Orange ◆', boxCls: 'border-amber-500 bg-amber-100 text-amber-950' },
      { key: 'O', label: 'Orange ◆', boxCls: 'border-amber-500 bg-amber-100 text-amber-950' },
    ],
    keys: ['B', 'G', 'O'],
    compute: (v) => {
      const left = v.B * 10 + v.B;
      const right = v.G;
      const shown = v.O * 10 + v.O;
      return { left, right, actual: left * right, shown, eq: `${left} × ${right} = ${shown}` };
    },
  },
];

function DigitMysteryTab() {
  const [puzzleId, setPuzzleId] = useState('p1');
  const [values, setValues] = useState({ B: 1, T: 2, G: 3, O: 6 });
  const [activeKey, setActiveKey] = useState('B');
  const [found, setFound] = useState({ p1: ['12 × 3 = 36'], p2: [] });

  const puzzle = MYSTERY_PUZZLES.find((p) => p.id === puzzleId) || MYSTERY_PUZZLES[0];
  const allFilled = puzzle.keys.every((k) => values[k] >= 1 && values[k] <= 9);
  const result = allFilled ? puzzle.compute(values) : null;
  const isValid = Boolean(result && result.actual === result.shown);
  const foundList = found[puzzle.id] || [];

  function switchPuzzle(id) {
    const next = MYSTERY_PUZZLES.find((p) => p.id === id) || MYSTERY_PUZZLES[0];
    setPuzzleId(id);
    setValues(id === 'p1' ? { B: 1, T: 2, G: 3, O: 6 } : {});
    setActiveKey(next.keys[0]);
  }

  function setDigit(d) {
    const nextVals = { ...values, [activeKey]: d };
    setValues(nextVals);
    if (puzzle.keys.every((k) => nextVals[k] >= 1 && nextVals[k] <= 9)) {
      const res = puzzle.compute(nextVals);
      if (res.actual === res.shown) {
        setFound((prev) => {
          const list = prev[puzzle.id] || [];
          if (list.includes(res.eq)) return prev;
          return { ...prev, [puzzle.id]: [...list, res.eq] };
        });
      }
    }
  }

  function loadExample() {
    setValues({ ...puzzle.example });
    setFound((prev) => {
      const list = prev[puzzle.id] || [];
      if (list.includes(puzzle.exampleText)) return prev;
      return { ...prev, [puzzle.id]: [...list, puzzle.exampleText] };
    });
  }

  function clearDigits() {
    setValues({});
    setActiveKey(puzzle.keys[0]);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {MYSTERY_PUZZLES.map((p) => (
          <Pill key={p.id} active={puzzleId === p.id} onClick={() => switchPuzzle(p.id)}>
            {p.label}
          </Pill>
        ))}
      </div>

      <Scene className="flex flex-col items-center gap-3 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-center gap-2 text-center">
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
            Illustrative puzzle
          </span>
          <span className="text-xs font-bold text-slate-600">
            Same colour = same digit · No leading zero!
          </span>
        </div>

        {/* Equation boxes */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {puzzle.slots.map((slot, idx) =>
            slot.op ? (
              <span key={idx} className="px-1 font-mono text-2xl font-black text-slate-500">
                {slot.op}
              </span>
            ) : (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveKey(slot.key)}
                className={`flex h-16 w-14 cursor-pointer flex-col items-center justify-center rounded-xl border-2 transition ${slot.boxCls} ${
                  activeKey === slot.key ? 'ring-4 ring-teal-500/40 scale-[1.05]' : 'opacity-90 hover:opacity-100'
                }`}
              >
                <span className="text-[9px] font-extrabold leading-none">{slot.label}</span>
                <span className="mt-1 font-mono text-2xl font-black leading-none tabular-nums">
                  {values[slot.key] ?? '?'}
                </span>
              </button>
            )
          )}
        </div>

        {/* 1–9 keypad */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDigit(d)}
                className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-2 font-mono text-lg font-black transition ${
                  values[activeKey] === d
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Live equation check */}
        {allFilled && result && (
          <div
            className={`rounded-xl border-2 px-4 py-2 font-mono text-sm font-black ${
              isValid ? 'border-emerald-400 bg-emerald-50 text-emerald-950' : 'border-amber-400 bg-amber-50 text-amber-950'
            }`}
          >
            {isValid
              ? `✓ Valid! ${result.eq}`
              : `Check: ${result.left} × ${result.right} = ${result.actual}, not ${result.shown}`}
          </div>
        )}

        {/* Discovered solutions */}
        {foundList.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            <span className="text-[11px] font-bold text-slate-500">Found:</span>
            {foundList.map((eq) => (
              <span key={eq} className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-extrabold text-emerald-900">
                {eq}
              </span>
            ))}
          </div>
        )}
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={loadExample}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
        >
          <Sparkles className="h-4 w-4" /> Try Example ({puzzle.exampleText})
        </button>
        <button
          type="button"
          onClick={clearDigits}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Clear
        </button>
      </div>

      {isValid && (
        <CoachTip tone="aha" title="Valid">
          {result.eq}
        </CoachTip>
      )}
    </div>
  );
}

export default function S04ZeroTrapDetectiveSim() {
  const [tab, setTab] = useState('traps');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'traps' && <ZeroTrapsTab />}
      {tab === 'homework' && <BrokenHomeworkTab />}
      {tab === 'estimate' && <EstimateTab />}
      {tab === 'mystery' && <DigitMysteryTab />}
    </LabShell>
  );
}
