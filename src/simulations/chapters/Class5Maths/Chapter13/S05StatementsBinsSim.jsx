import { useState } from 'react';
import { Check, RotateCcw, Sparkles, X } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch13Art';
import { P169_STATEMENTS, SORTING_CARDS_P170, correctBinFor } from './ch13Configs';

const CONSECUTIVE_SAMPLES = [4, 7, 12];

const BINS = [
  { id: 'only2', label: '2 only' },
  { id: 'only5', label: '5 only' },
  { id: 'only10', label: '10 only' },
  { id: 'all', label: '2, 5 & 10' },
];

const BIN_LABEL = {
  only2: '2 only',
  only5: '5 only',
  only10: '10 only',
  all: '2, 5 & 10',
};

function wrongBinTip(card, targetBin) {
  if (card % 10 === 0 && targetBin === 'only10') {
    return 'Every multiple of 10 is also divisible by 2 & 5.';
  }
  const actual = correctBinFor(card);
  if (actual === 'all') return `${card} is divisible by 2, 5 & 10.`;
  if (actual === 'only2') return `${card} is divisible by 2 only.`;
  if (actual === 'only5') return `${card} is divisible by 5 only.`;
  return `${card} belongs in ${BIN_LABEL[actual]}.`;
}

export default function S05StatementsBinsSim() {
  const [mode, setMode] = useState('statements');

  // Statements (a–f) state
  const [stmtIdx, setStmtIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [sampleN, setSampleN] = useState(4);
  const [testedZero, setTestedZero] = useState(false);

  // Bins state
  const [placements, setPlacements] = useState({});
  const [selectedCard, setSelectedCard] = useState(null);
  const [flashBin, setFlashBin] = useState(null);

  // Triggered 1-line feedback (null when idle)
  const [tip, setTip] = useState(null);

  const stmt = P169_STATEMENTS[stmtIdx];
  const stmtAnswer = answers[stmt.id];
  const isConsecutive = stmt.id === 'd' || stmt.id === 'e';
  const isZero = stmt.id === 'f';

  const placedCount = Object.keys(placements).length;
  const allSorted = placedCount === SORTING_CARDS_P170.length;

  function switchMode(nextMode) {
    setMode(nextMode);
    setTip(null);
    setFlashBin(null);
  }

  function selectStatement(idx) {
    setStmtIdx(idx);
    const nextStmt = P169_STATEMENTS[idx];
    const saved = answers[nextStmt.id];
    if (saved !== undefined) {
      setTip({
        tone: saved.correct ? 'aha' : 'oops',
        title: saved.correct ? (nextStmt.answer ? 'True' : 'False') : 'Check',
        text: nextStmt.proof,
      });
    } else {
      setTip(null);
    }
  }

  function answerStatement(choice) {
    const correct = choice === stmt.answer;
    setAnswers((prev) => ({ ...prev, [stmt.id]: { choice, correct } }));
    setTip({
      tone: correct ? 'aha' : 'oops',
      title: correct ? (stmt.answer ? 'True' : 'False') : 'Oops',
      text: stmt.proof,
    });
  }

  function nextStatement() {
    selectStatement((stmtIdx + 1) % P169_STATEMENTS.length);
  }

  function handleSelectCard(card) {
    if (placements[card]) return;
    setFlashBin(null);
    setSelectedCard((prev) => (prev === card ? null : card));
  }

  function handleDropInBin(binId) {
    if (selectedCard === null) {
      setTip({
        tone: 'info',
        title: 'Pick',
        text: 'Select a number card first, then tap a bin.',
      });
      return;
    }

    const actual = correctBinFor(selectedCard);
    if (binId !== actual) {
      setFlashBin(binId);
      setTip({
        tone: 'oops',
        title: 'Oops',
        text: wrongBinTip(selectedCard, binId),
      });
      return;
    }

    const nextPlacements = { ...placements, [selectedCard]: binId };
    setPlacements(nextPlacements);
    setSelectedCard(null);
    setFlashBin(null);

    if (Object.keys(nextPlacements).length === SORTING_CARDS_P170.length) {
      setTip({
        tone: 'aha',
        title: 'Done',
        text: 'All 15 sorted — 10 only = EMPTY (10 = 2 × 5).',
      });
    } else {
      setTip({
        tone: 'aha',
        title: 'Exact',
        text: `${selectedCard} → ${BIN_LABEL[actual]}.`,
      });
    }
  }

  function handleAutoSort() {
    const all = {};
    for (const n of SORTING_CARDS_P170) {
      all[n] = correctBinFor(n);
    }
    setPlacements(all);
    setSelectedCard(null);
    setFlashBin(null);
    setTip({
      tone: 'aha',
      title: 'Sorted',
      text: 'All 15 sorted — 10 only = EMPTY (10 = 2 × 5).',
    });
  }

  function handleResetBins() {
    setPlacements({});
    setSelectedCard(null);
    setFlashBin(null);
    setTip(null);
  }

  const binCards = {
    only2: [],
    only5: [],
    only10: [],
    all: [],
  };
  for (const n of SORTING_CARDS_P170) {
    const b = placements[n];
    if (b && binCards[b]) binCards[b].push(n);
  }

  return (
    <LabShell>
      {/* 1. Pill mode bar */}
      <div className="flex items-center justify-center gap-2">
        <Pill active={mode === 'statements'} onClick={() => switchMode('statements')}>
          Statements (a–f)
        </Pill>
        <Pill active={mode === 'bins'} onClick={() => switchMode('bins')}>
          2 / 5 / 10 Bins
        </Pill>
      </div>

      {/* 2. Single Scene board */}
      <Scene className="p-4 sm:p-5">
        {mode === 'statements' ? (
          <div className="flex min-h-[15.5rem] flex-col justify-between gap-4">
            {/* Statement selector pills + domain badge */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {P169_STATEMENTS.map((item, idx) => {
                  const active = idx === stmtIdx;
                  const state = answers[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectStatement(idx)}
                      aria-label={`Statement ${item.id}`}
                      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border text-xs font-bold uppercase transition-colors ${
                        active
                          ? 'border-teal-700 bg-teal-700 text-white'
                          : state?.correct
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : state && !state.correct
                          ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {item.id}
                    </button>
                  );
                })}
              </div>

              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                Positive integers
              </span>
            </div>

            {/* Clean statement card */}
            <div className="flex min-h-[5.5rem] items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center shadow-2xs">
              <div className="flex flex-wrap items-baseline justify-center gap-2">
                <span className="font-mono text-sm font-bold text-teal-700">({stmt.id})</span>
                <span className="text-base font-semibold leading-snug text-slate-800 sm:text-lg">
                  {stmt.text}
                </span>
              </div>
            </div>

            {/* Fixed-height interactive probe strip (zero shift across a–f) */}
            <div
              className={`flex min-h-[2.75rem] flex-wrap items-center justify-center gap-2 rounded-xl px-3 py-1.5 ${
                isConsecutive || isZero || stmtAnswer
                  ? 'border border-dashed border-slate-200 bg-slate-50/70'
                  : 'border border-transparent'
              }`}
            >
              {isConsecutive ? (
                <>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    n =
                  </span>
                  {CONSECUTIVE_SAMPLES.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSampleN(val)}
                      className={`h-7 min-w-[2.25rem] cursor-pointer rounded-full border px-2 font-mono text-xs font-bold tabular-nums transition-colors ${
                        sampleN === val
                          ? 'border-teal-700 bg-teal-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                  <span className="mx-1 h-4 w-px bg-slate-200" aria-hidden="true" />
                  {stmt.id === 'd' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-slate-800 ring-1 ring-slate-200">
                      <span className="text-teal-700">
                        {sampleN} × {sampleN + 1} = {sampleN * (sampleN + 1)}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-600">
                        ÷{sampleN} &amp; ÷{sampleN + 1}
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-slate-800 ring-1 ring-slate-200">
                      <span className="text-teal-700">
                        {sampleN}, {sampleN + 1}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-600">
                        gap = 1 · common factor = 1
                      </span>
                    </span>
                  )}
                </>
              ) : isZero ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setTestedZero(true);
                      setTip({
                        tone: 'oops',
                        title: 'Undefined',
                        text: 'Division by 0 is undefined (0 × k = 0 only).',
                      });
                    }}
                    className="h-7 cursor-pointer rounded-full border border-amber-300 bg-amber-50 px-3 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100"
                  >
                    Test ÷ 0
                  </button>
                  {testedZero ? (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-bold text-amber-800 ring-1 ring-amber-300">
                      6 ÷ 0 = Undefined
                    </span>
                  ) : null}
                </>
              ) : stmtAnswer ? (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 font-mono text-xs font-bold text-slate-800 ring-1 ring-slate-200">
                  {stmt.id === 'a' ? '3 | 6  (odd factor, even number)' : null}
                  {stmt.id === 'b' ? '3 × 2 = 6  (odd base, even multiple)' : null}
                  {stmt.id === 'c' ? 'even × k = even  (never odd)' : null}
                </span>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="flex min-h-[15.5rem] flex-col gap-3">
            {/* Unsorted card tray */}
            <div className="rounded-xl border border-slate-200 bg-white p-2.5">
              <div className="mb-2 flex items-center justify-between px-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <span>Cards</span>
                <span className="font-mono tabular-nums text-teal-800">
                  {SORTING_CARDS_P170.length - placedCount} / {SORTING_CARDS_P170.length} left
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-8">
                {SORTING_CARDS_P170.map((card) => {
                  const isPlaced = Boolean(placements[card]);
                  const isSelected = selectedCard === card;
                  if (isPlaced) {
                    return (
                      <div
                        key={card}
                        aria-hidden="true"
                        className="h-9 rounded-lg border border-dashed border-slate-200 bg-slate-50/50"
                      />
                    );
                  }
                  return (
                    <button
                      key={card}
                      type="button"
                      onClick={() => handleSelectCard(card)}
                      className={`h-9 cursor-pointer rounded-lg border font-mono text-sm font-bold tabular-nums transition-colors ${
                        isSelected
                          ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-400 hover:bg-teal-50'
                      }`}
                    >
                      {card}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 mutually-exclusive bins */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {BINS.map((bin) => {
                const items = binCards[bin.id];
                const isOnly10EmptyDone = bin.id === 'only10' && allSorted && items.length === 0;
                const isFlashed = flashBin === bin.id;
                const isTargetReady = selectedCard !== null && !isFlashed;

                return (
                  <button
                    key={bin.id}
                    type="button"
                    onClick={() => handleDropInBin(bin.id)}
                    className={`flex min-h-[7.25rem] cursor-pointer flex-col items-stretch rounded-xl border-2 p-2 text-left transition-colors ${
                      isOnly10EmptyDone
                        ? 'border-amber-400 bg-amber-50'
                        : isFlashed
                        ? 'border-amber-500 bg-amber-50/80'
                        : isTargetReady
                        ? 'border-teal-300 bg-white hover:border-teal-600 hover:bg-teal-50/40'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-1 border-b border-slate-100 pb-1">
                      <span
                        className={`text-xs font-bold ${
                          isOnly10EmptyDone ? 'text-amber-900' : 'text-slate-800'
                        }`}
                      >
                        {bin.label}
                      </span>
                      <span className="font-mono text-[11px] font-bold tabular-nums text-slate-400">
                        {items.length}
                      </span>
                    </div>

                    {isOnly10EmptyDone ? (
                      <div className="flex flex-1 items-center justify-center">
                        <span className="rounded-lg border border-amber-300 bg-amber-100 px-2 py-1 font-mono text-[11px] font-extrabold tracking-wide text-amber-950">
                          10 only = EMPTY
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-wrap content-start gap-1">
                        {items.map((n) => (
                          <span
                            key={n}
                            className="inline-flex h-6 min-w-[2rem] items-center justify-center rounded-md bg-teal-50 px-1.5 font-mono text-xs font-bold tabular-nums text-teal-900 ring-1 ring-teal-200"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </Scene>

      {/* 3. Compact controls row (same min-height across modes) */}
      <div className="flex min-h-[2.25rem] flex-wrap items-center justify-center gap-2">
        {mode === 'statements' ? (
          <>
            <button
              type="button"
              onClick={() => answerStatement(true)}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-xs font-bold transition-colors ${
                stmtAnswer?.choice === true
                  ? stmtAnswer.correct
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-amber-500 bg-amber-500 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-emerald-500 hover:bg-emerald-50'
              }`}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              True
            </button>
            <button
              type="button"
              onClick={() => answerStatement(false)}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-xs font-bold transition-colors ${
                stmtAnswer?.choice === false
                  ? stmtAnswer.correct
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-amber-500 bg-amber-500 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-amber-500 hover:bg-amber-50'
              }`}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              False
            </button>
            <button
              type="button"
              onClick={nextStatement}
              className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              Next
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={handleAutoSort}
              disabled={allSorted}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-teal-700 bg-teal-700 px-4 text-xs font-bold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Auto-Sort All
            </button>
            <button
              type="button"
              onClick={handleResetBins}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </>
        )}
      </div>

      {/* 4. Reserved 1-line CoachTip slot (zero layout shift) */}
      <div className="min-h-[2.25rem]">
        {tip ? (
          <CoachTip tone={tip.tone} title={tip.title}>
            {tip.text}
          </CoachTip>
        ) : null}
      </div>
    </LabShell>
  );
}
