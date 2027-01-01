import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, StepperControl } from '../../Chapter01/sims/MathUI';

const ROW_PRESET_BASE = [200, 577, 626, 345, 790, 694, 109, 198, 120];
const HEIGHT_NAMES = ['Asha', 'Bina', 'Chetan', 'Dev', 'Esha'];
const HEIGHT_VALS = [125, 134, 142, 150, 158];

const GRID_4X4 = [
  [2430, 7500, 7350, 9870],
  [3115, 4795, 9124, 9230],
  [4580, 8632, 8280, 3446],
  [5785, 1944, 5805, 6034],
];

const PUZZLE_3X3_INIT = [
  [16200, 39344, 29765],
  [23609, 62871, 45306],
  [19381, 50319, 38408],
];

function isRowSupercell(arr, i) {
  const leftOk = i === 0 || arr[i] > arr[i - 1];
  const rightOk = i === arr.length - 1 || arr[i] > arr[i + 1];
  return leftOk && rightOk;
}

function isGridSupercell(grid, r, c) {
  const v = grid[r][c];
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  return dirs.every(([dr, dc]) => {
    const nr = r + dr;
    const nc = c + dc;
    if (nr < 0 || nr >= grid.length || nc < 0 || nc >= grid[0].length) return true;
    return v > grid[nr][nc];
  });
}

export function S01SupercellsLabSim() {
  const [mode, setMode] = useState('row'); // 'row' | 'grid' | 'heights'
  const [rowSize, setRowSize] = useState(7);
  const [rowVals, setRowVals] = useState(() => ROW_PRESET_BASE.slice(0, 7));
  const [swapA, setSwapA] = useState(null);
  const [inspectedIdx, setInspectedIdx] = useState(2);

  // 2D Grid state
  const [gridPreset, setGridPreset] = useState('table1'); // 'table1' | 'puzzleQ1'
  const [grid, setGrid] = useState(GRID_4X4);
  const [gridPick, setGridPick] = useState({ r: 2, c: 1 });
  const [gridSwap, setGridSwap] = useState(null);

  // Heights state (indices 0..4 into HEIGHT_VALS)
  const [heightOrder, setHeightOrder] = useState([2, 0, 4, 1, 3]);
  const [heightSwap, setHeightSwap] = useState(null);

  function changeRowSize(nextSize) {
    setRowSize(nextSize);
    setRowVals(ROW_PRESET_BASE.slice(0, nextSize));
    setSwapA(null);
    setInspectedIdx(0);
  }

  function applyRowArrangement(kind) {
    const sorted = [...rowVals].sort((a, b) => a - b);
    if (kind === 'asc') {
      setRowVals(sorted);
    } else if (kind === 'alt') {
      // Interleave peaks: high, low, high, low... maximizes supercells to ceil(n/2)
      const lo = sorted.slice(0, Math.floor(sorted.length / 2));
      const hi = sorted.slice(Math.floor(sorted.length / 2)).reverse();
      const alt = [];
      for (let i = 0; i < sorted.length; i += 1) {
        alt.push(i % 2 === 0 ? hi.shift() : lo.shift());
      }
      setRowVals(alt);
    }
    setSwapA(null);
  }

  function clickRowCell(idx) {
    setInspectedIdx(idx);
    if (swapA === null) {
      setSwapA(idx);
    } else if (swapA === idx) {
      setSwapA(null);
    } else {
      setRowVals((prev) => {
        const next = [...prev];
        [next[swapA], next[idx]] = [next[idx], next[swapA]];
        return next;
      });
      setSwapA(null);
    }
  }

  function switchGridPreset(kind) {
    setGridPreset(kind);
    setGrid(kind === 'table1' ? GRID_4X4.map((r) => [...r]) : PUZZLE_3X3_INIT.map((r) => [...r]));
    setGridPick(kind === 'table1' ? { r: 2, c: 1 } : { r: 1, c: 1 });
    setGridSwap(null);
  }

  function clickGridCell(r, c) {
    setGridPick({ r, c });
    if (gridPreset === 'puzzleQ1') {
      setGridSwap(null);
      return;
    }
    if (!gridSwap) {
      setGridSwap({ r, c });
    } else if (gridSwap.r === r && gridSwap.c === c) {
      setGridSwap(null);
    } else {
      setGrid((prev) => {
        const next = prev.map((row) => [...row]);
        [next[gridSwap.r][gridSwap.c], next[r][c]] = [next[r][c], next[gridSwap.r][gridSwap.c]];
        return next;
      });
      setGridSwap(null);
    }
  }

  function togglePuzzleSwap() {
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      next[1][1] = next[1][1] === 62871 ? 12876 : 62871;
      return next;
    });
    setGridPick({ r: 1, c: 1 });
    setGridSwap(null);
  }

  function clickChild(idx) {
    if (heightSwap === null) {
      setHeightSwap(idx);
    } else if (heightSwap === idx) {
      setHeightSwap(null);
    } else {
      setHeightOrder((prev) => {
        const next = [...prev];
        [next[heightSwap], next[idx]] = [next[idx], next[heightSwap]];
        return next;
      });
      setHeightSwap(null);
    }
  }

  function applyHeightPreset(kind) {
    if (kind === 'asc') setHeightOrder([0, 1, 2, 3, 4]);
    else if (kind === 'max2') setHeightOrder([4, 0, 3, 1, 2]);
    else if (kind === 'valley') setHeightOrder([4, 2, 0, 1, 3]);
    setHeightSwap(null);
  }

  const rowSuperCount = rowVals.filter((_, i) => isRowSupercell(rowVals, i)).length;
  const maxRowBound = Math.ceil(rowVals.length / 2);

  const gridSuperCount = useMemo(() => {
    let cnt = 0;
    for (let r = 0; r < grid.length; r += 1) {
      for (let c = 0; c < grid[0].length; c += 1) {
        if (isGridSupercell(grid, r, c)) cnt += 1;
      }
    }
    return cnt;
  }, [grid]);

  const heightLabels = heightOrder.map((hIdx, pos) => {
    const h = HEIGHT_VALS[hIdx];
    const tallerLeft = pos > 0 && HEIGHT_VALS[heightOrder[pos - 1]] > h ? 1 : 0;
    const tallerRight = pos < heightOrder.length - 1 && HEIGHT_VALS[heightOrder[pos + 1]] > h ? 1 : 0;
    return tallerLeft + tallerRight;
  });

  const noteText = useMemo(() => {
    if (mode === 'row') {
      const sel = rowVals[inspectedIdx];
      const superFlag = isRowSupercell(rowVals, inspectedIdx);
      return `Cell ${sel}: ${superFlag ? 'Supercell (strictly larger than adjacent)' : 'Not a supercell'}. Row has ${rowSuperCount} of max ceil(${rowVals.length}/2) = ${maxRowBound} supercells — click any two cells to swap!`;
    }
    if (mode === 'grid') {
      const { r, c } = gridPick;
      const val = grid[r]?.[c];
      const sup = val !== undefined && isGridSupercell(grid, r, c);
      return gridPreset === 'puzzleQ1'
        ? grid[1][1] === 12876
          ? `${gridSuperCount} supercell${gridSuperCount === 1 ? '' : 's'} active. Swapping digits 1 and 6 in the centre cell (62,871 → 12,876) flipped all 4 orthogonal neighbours into supercells!`
          : `${gridSuperCount} supercell${gridSuperCount === 1 ? '' : 's'} active. Swap two digits in the centre cell (62,871) to test how the orthogonal supercell count changes.`
        : `Selected ${val}: ${sup ? 'Supercell (exceeds all orthogonal left/right/up/down neighbours)' : 'Not a supercell'}. Total in grid: ${gridSuperCount}. Diagonals are ignored.`;
    }
    const twoCount = heightLabels.filter((x) => x === 2).length;
    return `Labels [${heightLabels.join(', ')}] (sum = ${heightLabels.reduce((a, b) => a + b, 0)}). Alternating short/tall heights means at most 2 of 5 children can say "2" (currently ${twoCount}); endpoints can never say "2". Click any two children to swap.`;
  }, [mode, rowVals, inspectedIdx, rowSuperCount, maxRowBound, gridPick, grid, gridPreset, gridSuperCount, heightLabels]);

  return (
    <LabShell
      question="What makes a cell a supercell, and why is ceil(n/2) the maximum in a row?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'row'} onClick={() => setMode('row')}>
          1D Supercell Row
        </Pill>
        <Pill active={mode === 'grid'} onClick={() => setMode('grid')}>
          2D Orthogonal Grid
        </Pill>
        <Pill active={mode === 'heights'} onClick={() => setMode('heights')}>
          Taller Neighbour Line
        </Pill>
      </div>

      {mode === 'row' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <StepperControl label="Cells n" value={rowSize} min={3} max={9} onChange={changeRowSize} />
          <Pill onClick={() => applyRowArrangement('alt')}>Alternating Peaks (Max)</Pill>
          <Pill onClick={() => applyRowArrangement('asc')}>Ascending (Min = 1)</Pill>
        </div>
      )}

      {mode === 'grid' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Pill active={gridPreset === 'table1'} onClick={() => switchGridPreset('table1')}>
            Table 1 (4×4)
          </Pill>
          <Pill active={gridPreset === 'puzzleQ1'} onClick={() => switchGridPreset('puzzleQ1')}>
            1→4 Swap Puzzle (p. 72)
          </Pill>
          {gridPreset === 'puzzleQ1' && (
            <Pill active={grid[1][1] === 12876} onClick={togglePuzzleSwap}>
              {grid[1][1] === 12876 ? 'Revert 12,876 → 62,871' : 'Swap Digits 1 ↔ 6 (62,871 → 12,876)'}
            </Pill>
          )}
        </div>
      )}

      {mode === 'heights' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Pill onClick={() => applyHeightPreset('asc')}>Ascending (1,1,1,1,0)</Pill>
          <Pill onClick={() => applyHeightPreset('max2')}>Alternating (Two 2s)</Pill>
          <Pill onClick={() => applyHeightPreset('valley')}>Valley (0,1,2,1,0)</Pill>
        </div>
      )}

      <Scene className="py-2">
        {mode === 'row' && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {rowVals.map((val, i) => {
                const superCell = isRowSupercell(rowVals, i);
                const isSwap = swapA === i;
                const isAdj = Math.abs(i - inspectedIdx) === 1;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => clickRowCell(i)}
                    className={`relative flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-xl border-2 font-mono transition ${
                      isSwap
                        ? 'border-indigo-600 bg-indigo-50 scale-105'
                        : superCell
                          ? 'border-amber-500 bg-amber-100 text-amber-950'
                          : isAdj
                            ? 'border-sky-400 bg-sky-50 text-slate-800'
                            : 'border-transparent bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                    }`}
                  >
                    {superCell && (
                      <span
                        title="Supercell"
                        className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-white"
                      >
                        ★
                      </span>
                    )}
                    <span className="text-sm font-extrabold">{val}</span>
                    <span className="text-[10px] font-bold uppercase text-slate-500">
                      {superCell ? 'Peak' : isAdj ? 'Adj.' : `#${i + 1}`}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="pt-1 font-mono text-xs font-semibold text-slate-500">
              Active Supercells: {rowSuperCount} / {maxRowBound} theoretical max (ceil({rowVals.length}/2))
            </div>
          </div>
        )}

        {mode === 'grid' && (
          <div className="flex flex-col items-center gap-3">
            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: `repeat(${grid[0].length}, minmax(0, 1fr))` }}
            >
              {grid.map((row, r) =>
                row.map((val, c) => {
                  const superCell = isGridSupercell(grid, r, c);
                  const isPicked = gridPick.r === r && gridPick.c === c;
                  const isOrth =
                    Math.abs(r - gridPick.r) + Math.abs(c - gridPick.c) === 1;
                  const isSwapTarget = gridSwap?.r === r && gridSwap?.c === c;
                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      onClick={() => clickGridCell(r, c)}
                      className={`relative flex h-14 w-20 cursor-pointer flex-col items-center justify-center rounded-xl border-2 font-mono transition ${
                        isSwapTarget
                          ? 'border-indigo-600 bg-indigo-50'
                          : isPicked
                            ? superCell
                              ? 'border-amber-600 bg-amber-200 text-amber-950 ring-2 ring-amber-300'
                              : 'border-teal-700 bg-teal-50 text-teal-950'
                            : isOrth
                              ? 'border-sky-400 bg-sky-50 text-slate-800'
                              : superCell
                                ? 'border-amber-400 bg-amber-100 text-amber-950'
                                : 'border-transparent bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                      }`}
                    >
                      {superCell && (
                        <span
                          title="Supercell"
                          className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-white"
                        >
                          ★
                        </span>
                      )}
                      <span className="text-xs font-extrabold sm:text-sm">
                        {val.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[9px] font-bold uppercase text-slate-500">
                        {superCell ? 'Super' : isOrth ? 'Orth' : ''}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
            <div className="pt-1 font-mono text-xs font-semibold text-slate-500">
              {gridPreset === 'puzzleQ1'
                ? `Supercells: ${gridSuperCount} (Blue = orthogonal neighbours of picked cell)`
                : `Supercells: ${gridSuperCount} · Blue border = orthogonal N/S/E/W neighbours`}
            </div>
          </div>
        )}

        {mode === 'heights' && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-end justify-center gap-3 border-b-2 border-slate-300 px-3 pt-2">
              {heightOrder.map((hIdx, pos) => {
                const h = HEIGHT_VALS[hIdx];
                const barH = Math.round((h / 160) * 140);
                const lbl = heightLabels[pos];
                const isSel = heightSwap === pos;
                return (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => clickChild(pos)}
                    className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-xl px-1.5 pt-1.5 pb-0 transition ${
                      isSel ? 'bg-indigo-100 ring-2 ring-indigo-500' : 'hover:bg-slate-100'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-extrabold ${
                        lbl === 2
                          ? 'bg-amber-500 text-white'
                          : lbl === 1
                            ? 'bg-teal-700 text-white'
                            : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {lbl}
                    </span>
                    <div
                      className="flex w-12 items-end justify-center rounded-t-xl bg-teal-600 pb-1.5 text-[10px] font-bold text-white transition-all"
                      style={{ height: barH }}
                    >
                      {h}
                    </div>
                    <span className="pb-1 text-[11px] font-semibold text-slate-600">
                      {HEIGHT_NAMES[hIdx]}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="text-[11px] font-medium text-slate-400">
              Bar heights proportional from 0 cm (true scale).
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
