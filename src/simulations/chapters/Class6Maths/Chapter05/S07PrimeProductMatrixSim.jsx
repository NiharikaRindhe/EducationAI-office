import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { CH05_S07_PUZZLES, isPrime, primeFactorsList } from './ch05Configs';

function emptyGrid() {
  return Array.from({ length: 9 }, () => null);
}

export default function S07PrimeProductMatrixSim() {
  const [puzzleId, setPuzzleId] = useState('p1');
  const [cells, setCells] = useState(emptyGrid);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showFactors, setShowFactors] = useState(false);

  const puzzle = useMemo(
    () => CH05_S07_PUZZLES.find((p) => p.id === puzzleId) || CH05_S07_PUZZLES[0],
    [puzzleId]
  );

  const handleSelectPuzzle = (id) => {
    setPuzzleId(id);
    setCells(emptyGrid());
    setSelectedIdx(0);
  };

  const assignPrime = (p) => {
    if (selectedIdx === null) return;
    const nextCells = cells.map((v, i) => (i === selectedIdx ? p : v));
    setCells(nextCells);
    const afterIdx = nextCells.findIndex((v, i) => i > selectedIdx && v === null);
    const nextEmpty = afterIdx !== -1 ? afterIdx : nextCells.findIndex((v) => v === null);
    if (nextEmpty !== -1) setSelectedIdx(nextEmpty);
  };

  const clearCell = (idx) => {
    setCells((prev) => prev.map((v, i) => (i === idx ? null : v)));
    setSelectedIdx(idx);
  };

  const evaluation = useMemo(() => {
    const rowStatus = [0, 1, 2].map((r) => {
      const vals = [cells[r * 3], cells[r * 3 + 1], cells[r * 3 + 2]];
      const filled = vals.every((v) => v !== null && isPrime(v));
      const prod = vals.reduce((acc, v) => (v ? acc * v : acc), 1);
      return {
        prod,
        solved: filled && prod === puzzle.rows[r],
        wrong: filled && prod !== puzzle.rows[r],
      };
    });

    const colStatus = [0, 1, 2].map((c) => {
      const vals = [cells[c], cells[3 + c], cells[6 + c]];
      const filled = vals.every((v) => v !== null && isPrime(v));
      const prod = vals.reduce((acc, v) => (v ? acc * v : acc), 1);
      return {
        prod,
        solved: filled && prod === puzzle.cols[c],
        wrong: filled && prod !== puzzle.cols[c],
      };
    });

    const allSolved = rowStatus.every((r) => r.solved) && colStatus.every((c) => c.solved);
    return { rowStatus, colStatus, allSolved };
  }, [cells, puzzle]);

  return (
    <LabShell
      question="How does factorising row and column product targets lock in unique prime intersections across a 3×3 matrix?"
      note={
        evaluation.allSolved
          ? `Solved ${puzzle.label}! All row and column products match using primes only.`
          : 'Tap a cell, then pick a prime below (tap a selected filled cell again to clear). Primes may repeat.'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {CH05_S07_PUZZLES.map((p) => (
            <Pill key={p.id} active={puzzleId === p.id} onClick={() => handleSelectPuzzle(p.id)}>
              {p.label}
            </Pill>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <Pill active={showFactors} onClick={() => setShowFactors((s) => !s)}>
            Hints
          </Pill>
        </div>
      </div>

      <Scene className="py-1">
        <div className="mx-auto max-w-md space-y-4">
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2].map((r) => (
              <div key={`row-${r}`} className="contents">
                {[0, 1, 2].map((c) => {
                  const idx = r * 3 + c;
                  const val = cells[idx];
                  const active = selectedIdx === idx;
                  return (
                    <button
                      key={`cell-${idx}`}
                      type="button"
                      onClick={() => (selectedIdx === idx && val !== null ? clearCell(idx) : setSelectedIdx(idx))}
                      onDoubleClick={() => clearCell(idx)}
                      className={`flex h-16 cursor-pointer items-center justify-center rounded-xl font-mono text-lg font-bold transition ${
                        evaluation.allSolved
                          ? 'bg-emerald-100 text-emerald-900'
                          : active
                            ? 'bg-amber-100 text-slate-900 ring-2 ring-amber-400'
                            : val !== null
                              ? 'bg-sky-50 text-slate-900 hover:bg-sky-100'
                              : 'bg-slate-100 text-slate-400 hover:bg-slate-200/70'
                      }`}
                    >
                      {val ?? '?'}
                    </button>
                  );
                })}

                <div
                  className={`flex h-16 flex-col items-center justify-center rounded-xl px-1.5 text-center ${
                    evaluation.rowStatus[r].solved
                      ? 'bg-emerald-100 text-emerald-900'
                      : evaluation.rowStatus[r].wrong
                        ? 'bg-rose-100 text-rose-900'
                        : 'bg-amber-50 text-amber-900'
                  }`}
                >
                  <div className="font-mono text-sm font-bold">{puzzle.rows[r]}</div>
                  {evaluation.rowStatus[r].wrong && (
                    <div className="font-mono text-[10px] font-bold">
                      ≠ {evaluation.rowStatus[r].prod}
                    </div>
                  )}
                  {showFactors && (
                    <div className="font-mono text-[10px] opacity-80">
                      {primeFactorsList(puzzle.rows[r]).join('×')}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {[0, 1, 2].map((c) => (
              <div
                key={`col-${c}`}
                className={`flex h-16 flex-col items-center justify-center rounded-xl px-1.5 text-center ${
                  evaluation.colStatus[c].solved
                    ? 'bg-emerald-100 text-emerald-900'
                    : evaluation.colStatus[c].wrong
                      ? 'bg-rose-100 text-rose-900'
                      : 'bg-amber-50 text-amber-900'
                }`}
              >
                <div className="font-mono text-sm font-bold">{puzzle.cols[c]}</div>
                {evaluation.colStatus[c].wrong && (
                  <div className="font-mono text-[10px] font-bold">
                    ≠ {evaluation.colStatus[c].prod}
                  </div>
                )}
                {showFactors && (
                  <div className="font-mono text-[10px] opacity-80">
                    {primeFactorsList(puzzle.cols[c]).join('×')}
                  </div>
                )}
              </div>
            ))}

            <div className="flex h-16 items-center justify-center font-mono text-xs font-bold text-slate-500">
              {evaluation.allSolved ? '✓ DONE' : '3 × 3'}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {puzzle.primes.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => assignPrime(p)}
                className="flex h-10 min-w-[2.75rem] cursor-pointer items-center justify-center rounded-xl bg-teal-50 px-3 font-mono text-base font-bold text-teal-800 transition hover:bg-teal-600 hover:text-white"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </Scene>
    </LabShell>
  );
}
