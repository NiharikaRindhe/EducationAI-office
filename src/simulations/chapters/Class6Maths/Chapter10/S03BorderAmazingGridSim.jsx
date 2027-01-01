import { Fragment, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import {
  AMAZING_PRESETS,
  BORDER_CORNERS,
  BORDER_PRESETS,
  BORDER_SIDES,
  buildAdditionGrid,
  fmtSigned,
} from './ch10Configs';

// Map ring index 0..7 to 3x3 grid coordinates (row, col)
const RING_COORDS = [
  [0, 0], // 0
  [0, 1], // 1
  [0, 2], // 2
  [1, 2], // 3
  [2, 2], // 4
  [2, 1], // 5
  [2, 0], // 6
  [1, 0], // 7
];

export default function S03BorderAmazingGridSim() {
  const [mode, setMode] = useState('border'); // 'border' | 'amazing' | 'build'

  // ── Hollow Border State ──
  const [borderPresetId, setBorderPresetId] = useState(BORDER_PRESETS[0].id);
  const borderPreset = BORDER_PRESETS.find((p) => p.id === borderPresetId) || BORDER_PRESETS[0];
  const [cells, setCells] = useState(() => [...BORDER_PRESETS[0].initial]);
  const [activeCell, setActiveCell] = useState(null);
  const [showSolutions, setShowSolutions] = useState(false);

  // ── Amazing Grid State ──
  const [amazingPresetId, setAmazingPresetId] = useState(AMAZING_PRESETS[0].id);
  const [picks, setPicks] = useState([]); // [{r, c, val}]
  const [showDecomp, setShowDecomp] = useState(false);

  // ── Build Your Own Grid State ──
  const [rowOffsets, setRowOffsets] = useState([2, -1, 4, -5]);
  const [colOffsets, setColOffsets] = useState([0, 3, -2, 1]);
  const [buildPicks, setBuildPicks] = useState([]);

  const activeAmazingPreset =
    AMAZING_PRESETS.find((p) => p.id === amazingPresetId) || AMAZING_PRESETS[0];
  const currentRows = mode === 'build' ? rowOffsets : activeAmazingPreset.rows;
  const currentCols = mode === 'build' ? colOffsets : activeAmazingPreset.cols;
  const currentGrid = useMemo(
    () => buildAdditionGrid(currentRows, currentCols),
    [currentRows, currentCols],
  );
  const activePicks = mode === 'build' ? buildPicks : picks;
  const invariantSum =
    currentRows.reduce((a, b) => a + b, 0) + currentCols.reduce((a, b) => a + b, 0);
  const pickedSum = activePicks.reduce((acc, p) => acc + p.val, 0);

  // Side sums for border mode
  const sideStats = BORDER_SIDES.map((s) => {
    const vals = s.cells.map((idx) => cells[idx]);
    const complete = vals.every((v) => v !== null && v !== '' && !Number.isNaN(Number(v)));
    const sum = vals.reduce((acc, v) => acc + (v === null || v === '' ? 0 : Number(v)), 0);
    return { ...s, complete, sum, ok: complete && sum === borderPreset.target };
  });
  const allBordersOk = sideStats.every((s) => s.ok);

  function loadBorderPreset(id) {
    const next = BORDER_PRESETS.find((p) => p.id === id);
    if (!next) return;
    setBorderPresetId(id);
    setCells([...next.initial]);
    setActiveCell(null);
    setShowSolutions(false);
  }

  function applyBorderSolution(solIdx) {
    const sol = borderPreset.solutions[solIdx];
    if (sol) setCells([...sol]);
  }

  function handleCellInput(idx, raw) {
    if (borderPreset.fixed[idx]) return;
    setCells((prev) => {
      const next = [...prev];
      if (raw === '' || raw === '-') {
        next[idx] = raw;
      } else {
        const parsed = parseInt(raw, 10);
        next[idx] = Number.isNaN(parsed) ? '' : Math.max(-99, Math.min(99, parsed));
      }
      return next;
    });
  }

  function handleAmazingPick(r, c) {
    const isStruck = activePicks.some((p) => p.r === r || p.c === c);
    if (isStruck) return;
    const entry = { r, c, val: currentGrid[r][c] };
    if (mode === 'build') setBuildPicks((prev) => [...prev, entry]);
    else setPicks((prev) => [...prev, entry]);
  }

  function updateOffset(kind, idx, delta) {
    const setter = kind === 'row' ? setRowOffsets : setColOffsets;
    setter((prev) => {
      const next = [...prev];
      next[idx] = Math.max(-12, Math.min(12, next[idx] + delta));
      return next;
    });
    setBuildPicks([]);
  }

  // Build 3x3 slot lookup
  const coordToRing = new Map(RING_COORDS.map(([r, c], i) => [`${r}-${c}`, i]));

  return (
    <LabShell
      question={
        mode === 'border'
          ? 'Why do corner numbers affect TWO borders at once — and why can some border grids have multiple valid solutions?'
          : 'Pick one unstruck number from each row and column. Why does EVERY valid 4-number choice give the exact same sum?'
      }
      note={
        mode === 'border'
          ? allBordersOk
            ? `Solved! All 4 borders sum independently to ${fmtSigned(borderPreset.target)}. Try modifying a corner to see two sides change together!`
            : `Target border sum: ${fmtSigned(borderPreset.target)}. Click any corner cell to highlight the two orthogonal sides it shares.`
          : activePicks.length === 4
            ? `Sum = ${fmtSigned(pickedSum)} — IDENTICAL to Σrows + Σcols (${fmtSigned(invariantSum)})! Because each row & column offset is picked once.`
            : `Selected ${activePicks.length}/4 numbers (running sum: ${fmtSigned(pickedSum)}). Pick any unstruck cell!`
      }
    >
      {/* Top Mode Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'border'} onClick={() => setMode('border')}>
            Hollow Border Grid
          </Pill>
          <Pill active={mode === 'amazing'} onClick={() => { setMode('amazing'); setPicks([]); }}>
            Amazing Elimination Grid
          </Pill>
          <Pill active={mode === 'build'} onClick={() => { setMode('build'); setBuildPicks([]); }}>
            Build Your Own Grid
          </Pill>
        </div>

        {mode === 'border' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <Pill active={showSolutions} onClick={() => setShowSolutions((v) => !v)}>
              Solutions
            </Pill>
            {showSolutions &&
              borderPreset.solutions.map((_, sIdx) => (
                <button
                  key={sIdx}
                  type="button"
                  onClick={() => applyBorderSolution(sIdx)}
                  className="cursor-pointer rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800 hover:bg-teal-100"
                >
                  Sol {sIdx + 1}
                </button>
              ))}
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <Pill active={showDecomp} onClick={() => setShowDecomp((v) => !v)}>
              {showDecomp ? 'Hide rᵢ + cⱼ' : 'Reveal rᵢ + cⱼ'}
            </Pill>
            <button
              type="button"
              onClick={() => (mode === 'build' ? setBuildPicks([]) : setPicks([]))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200/80"
            >
              <RotateCcw className="h-3 w-3" /> Clear Picks
            </button>
          </div>
        )}
      </div>

      {/* Sub-preset Row */}
      {mode === 'border' && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {BORDER_PRESETS.map((p) => (
            <Pill key={p.id} active={borderPresetId === p.id} onClick={() => loadBorderPreset(p.id)}>
              {p.label}
            </Pill>
          ))}
        </div>
      )}

      {mode === 'amazing' && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {AMAZING_PRESETS.map((p) => (
            <Pill
              key={p.id}
              active={amazingPresetId === p.id}
              onClick={() => {
                setAmazingPresetId(p.id);
                setPicks([]);
              }}
            >
              {p.label}
            </Pill>
          ))}
        </div>
      )}

      {/* Main Interactive Stage */}
      <Scene>
        {mode === 'border' ? (
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
            {/* 3×3 Hollow Border Grid */}
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const key = `${r}-${c}`;
                  if (r === 1 && c === 1) {
                    return (
                      <div
                        key={key}
                        className={`flex h-[68px] w-[72px] flex-col items-center justify-center rounded-xl border-2 border-dashed text-center ${
                          allBordersOk
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                            : 'border-slate-300 bg-slate-100 text-slate-600'
                        }`}
                      >
                        <span className="text-[9px] font-bold uppercase tracking-wide">Target</span>
                        <span className="font-mono text-base font-extrabold">
                          {fmtSigned(borderPreset.target)}
                        </span>
                      </div>
                    );
                  }
                  const idx = coordToRing.get(key);
                  const isCorner = BORDER_CORNERS.has(idx);
                  const isFixed = borderPreset.fixed[idx];
                  const isHighlighted =
                    activeCell !== null &&
                    BORDER_SIDES.some(
                      (s) => s.cells.includes(activeCell) && s.cells.includes(idx),
                    );
                  return (
                    <div
                      key={key}
                      className={`relative flex h-[68px] w-[72px] items-center justify-center rounded-xl border-2 transition ${
                        isCorner ? 'ring-1 ring-amber-300/80' : ''
                      } ${
                        isFixed
                          ? 'border-slate-400 bg-slate-100'
                          : isHighlighted
                            ? 'border-teal-600 bg-teal-50/70'
                            : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isCorner && (
                        <span className="pointer-events-none absolute left-1/2 top-1 -translate-x-1/2 whitespace-nowrap text-[8px] font-bold uppercase text-amber-700">
                          2 sides
                        </span>
                      )}
                      <input
                        type="text"
                        inputMode="numeric"
                        aria-label={`Border cell ${idx + 1}`}
                        readOnly={isFixed}
                        value={cells[idx] === null ? '' : String(cells[idx])}
                        onFocus={() => setActiveCell(idx)}
                        onBlur={() => setActiveCell(null)}
                        onChange={(e) => handleCellInput(idx, e.target.value)}
                        className={`w-14 bg-transparent text-center font-mono text-lg font-extrabold outline-none ${
                          isCorner ? 'pt-3' : ''
                        } ${isFixed ? 'text-slate-700' : 'text-teal-900'}`}
                      />
                    </div>
                  );
                }),
              )}
            </div>

            {/* Live Side-Sum Readout Panel */}
            <div className="flex w-full max-w-[240px] flex-col divide-y divide-slate-100">
              {sideStats.map((s) => (
                <div
                  key={s.id}
                  className={`flex items-center justify-between px-1 py-2 text-xs font-bold ${
                    s.ok ? 'text-emerald-800' : 'text-slate-700'
                  }`}
                >
                  <span>{s.label} Row/Col</span>
                  <span className="inline-flex items-center gap-1 font-mono text-sm">
                    {s.complete ? fmtSigned(s.sum) : '…'} / {fmtSigned(borderPreset.target)}
                    {s.ok && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </span>
                </div>
              ))}
              {allBordersOk && (
                <div className="mt-2 rounded-full bg-emerald-600 px-3 py-1.5 text-center text-xs font-bold text-white">
                  All 4 sides verified!
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Amazing 4×4 Grid & Build Your Own Grid */
          <div className="flex flex-col items-center gap-3">
            <div className="overflow-x-auto">
              <div className="inline-grid grid-cols-5 gap-1.5">
                {/* Corner Label */}
                <div className="flex h-12 w-20 items-center justify-center rounded-lg bg-slate-100 text-[10px] font-bold uppercase text-slate-500">
                  {showDecomp || mode === 'build' ? 'rᵢ + cⱼ' : '4×4 Grid'}
                </div>

                {/* Column Offsets Header */}
                {currentCols.map((cVal, c) => (
                  <div
                    key={`col-${c}`}
                    className={`flex h-12 w-20 flex-col items-center justify-center rounded-lg px-1 text-xs font-bold ${
                      showDecomp || mode === 'build'
                        ? 'bg-sky-50 text-sky-900'
                        : 'text-slate-400'
                    }`}
                  >
                    {mode === 'build' ? (
                      <div className="flex w-full items-center justify-between gap-0.5">
                        <button
                          type="button"
                          onClick={() => updateOffset('col', c, -1)}
                          className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded bg-white text-xs hover:bg-sky-100"
                        >
                          −
                        </button>
                        <span className="min-w-0 flex-1 text-center font-mono text-[11px]">
                          {fmtSigned(cVal)}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateOffset('col', c, 1)}
                          className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded bg-white text-xs hover:bg-sky-100"
                        >
                          +
                        </button>
                      </div>
                    ) : showDecomp ? (
                      <span className="font-mono text-xs">c{c + 1}={fmtSigned(cVal)}</span>
                    ) : (
                      <span className="text-[10px]">Col {c + 1}</span>
                    )}
                  </div>
                ))}

                {/* Rows */}
                {currentGrid.map((row, r) => (
                  <Fragment key={r}>
                    {/* Row Offset Header */}
                    <div
                      className={`flex h-14 w-20 items-center justify-center rounded-lg px-1 text-xs font-bold ${
                        showDecomp || mode === 'build'
                          ? 'bg-amber-50 text-amber-900'
                          : 'text-slate-400'
                      }`}
                    >
                      {mode === 'build' ? (
                        <div className="flex w-full items-center justify-between gap-0.5">
                          <button
                            type="button"
                            onClick={() => updateOffset('row', r, -1)}
                            className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded bg-white text-xs hover:bg-amber-100"
                          >
                            −
                          </button>
                          <span className="min-w-0 flex-1 text-center font-mono text-[11px]">
                            {fmtSigned(currentRows[r])}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateOffset('row', r, 1)}
                            className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded bg-white text-xs hover:bg-amber-100"
                          >
                            +
                          </button>
                        </div>
                      ) : showDecomp ? (
                        <span className="font-mono text-xs">r{r + 1}={fmtSigned(currentRows[r])}</span>
                      ) : (
                        <span className="text-[10px]">Row {r + 1}</span>
                      )}
                    </div>

                    {/* Cells */}
                    {row.map((val, c) => {
                      const picked = activePicks.some((p) => p.r === r && p.c === c);
                      const struck = !picked && activePicks.some((p) => p.r === r || p.c === c);
                      const rv = currentRows[r];
                      const cv = currentCols[c];
                      const pairText = `${fmtSigned(rv, { showPlus: false })} ${cv >= 0 ? '+' : '−'} ${Math.abs(cv)}`;
                      return (
                        <button
                          key={`cell-${r}-${c}`}
                          type="button"
                          disabled={picked || struck}
                          onClick={() => handleAmazingPick(r, c)}
                          className={`flex h-14 w-20 flex-col items-center justify-center rounded-xl border-2 font-mono text-sm font-extrabold transition ${
                            picked
                              ? 'scale-[1.03] border-teal-700 bg-teal-600 text-white'
                              : struck
                                ? 'cursor-not-allowed border-slate-100 bg-slate-100/70 text-slate-300 line-through'
                                : 'cursor-pointer border-slate-200 bg-white text-slate-800 hover:border-teal-500 hover:bg-teal-50'
                          }`}
                        >
                          <span>{fmtSigned(val, { showPlus: val > 0 })}</span>
                          {(showDecomp || mode === 'build') && (
                            <span
                              className={`text-[9px] font-semibold ${
                                picked ? 'text-teal-100' : struck ? 'text-slate-300' : 'text-slate-400'
                              }`}
                            >
                              {pairText}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </Fragment>
                ))}
              </div>
            </div>

            {/* Sum Readout Strip */}
            <div className="flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-2.5 text-xs font-semibold">
              <span>Picked:</span>
              {activePicks.length === 0 ? (
                <span className="italic text-slate-400">Click any cell above</span>
              ) : (
                activePicks.map((p, i) => (
                  <span key={i} className="rounded bg-teal-700 px-2 py-0.5 font-mono text-white">
                    {fmtSigned(p.val)}
                  </span>
                ))
              )}
              <span className="ml-1 font-mono text-sm font-extrabold text-teal-900">
                = {fmtSigned(pickedSum)}
              </span>
              {(showDecomp || activePicks.length === 4) && (
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-900">
                  Σr + Σc = {fmtSigned(invariantSum)}
                </span>
              )}
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
