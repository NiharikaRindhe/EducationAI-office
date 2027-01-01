import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';

const GRID_SIZE = 6; // 6x6 cells (0..5)

export default function S02MirrorGridPunchSim() {
  const [mode, setMode] = useState('punch'); // 'punch' | 'mirror'
  const [foldMode, setFoldMode] = useState('quarter'); // 'halfV' | 'quarter' | 'diag'
  const [punches, setPunches] = useState([[1, 1]]);
  const [unfolded, setUnfolded] = useState(true);

  const [mirrorAxis, setMirrorAxis] = useState('two'); // 'vert' | 'diag' | 'two'
  const [mirrorCells, setMirrorCells] = useState(['0,1', '1,1', '1,2']);

  // Deduplicated reflected hole coordinates across 6x6 square (center axes x=2.5, y=2.5)
  const unfoldedHoles = useMemo(() => {
    const set = new Map();
    const addPt = (r, c) => set.set(`${r},${c}`, [r, c]);

    punches.forEach(([r, c]) => {
      addPt(r, c);
      if (!unfolded) return;
      if (foldMode === 'halfV') {
        addPt(r, GRID_SIZE - 1 - c);
      } else if (foldMode === 'quarter') {
        addPt(r, GRID_SIZE - 1 - c);
        addPt(GRID_SIZE - 1 - r, c);
        addPt(GRID_SIZE - 1 - r, GRID_SIZE - 1 - c);
      } else if (foldMode === 'diag') {
        addPt(c, r);
        addPt(GRID_SIZE - 1 - r, GRID_SIZE - 1 - c);
        addPt(GRID_SIZE - 1 - c, GRID_SIZE - 1 - r);
      }
    });
    return [...set.values()];
  }, [punches, unfolded, foldMode]);

  const togglePunch = (r, c, inFoldZone) => {
    if (!unfolded && !inFoldZone) return;
    const exists = punches.some(([pr, pc]) => pr === r && pc === c);
    if (exists) {
      setPunches((prev) => prev.filter(([pr, pc]) => !(pr === r && pc === c)));
    } else {
      setPunches((prev) => [...prev, [r, c]]);
    }
  };

  // Deduplicated mirror grid tiles
  const paintedMirrorSet = useMemo(() => {
    const set = new Set();
    mirrorCells.forEach((k) => {
      const [r, c] = k.split(',').map(Number);
      set.add(`${r},${c}`);
      if (mirrorAxis === 'vert' || mirrorAxis === 'two') {
        set.add(`${r},${GRID_SIZE - 1 - c}`);
      }
      if (mirrorAxis === 'two') {
        set.add(`${GRID_SIZE - 1 - r},${c}`);
        set.add(`${GRID_SIZE - 1 - r},${GRID_SIZE - 1 - c}`);
      }
      if (mirrorAxis === 'diag') {
        set.add(`${c},${r}`);
      }
    });
    return set;
  }, [mirrorCells, mirrorAxis]);

  const toggleMirrorCell = (r, c) => {
    const key = `${r},${c}`;
    setMirrorCells((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  return (
    <LabShell
      question="Why do perpendicular folds multiply punch holes — and how does mirror symmetry enforce perpendicular equal distance?"
      note={
        mode === 'punch'
          ? unfolded
            ? `Unfolded ${punches.length} punch(es) across "${foldMode === 'halfV' ? 'Half Fold' : foldMode === 'quarter' ? 'Quarter (V+H) Fold' : '2 Diagonals'}" → ${unfoldedHoles.length} unique hole(s) cleanly aligned!`
            : 'Paper folded! Tap squares inside the active fold zone to punch holes, then toggle Unfold.'
          : `Tap any square to draw — its mirror image updates live at equal perpendicular distance across the dashed mirror line(s).`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'punch'} onClick={() => setMode('punch')}>
            Fold &amp; Punch (p. 224)
          </Pill>
          <Pill active={mode === 'mirror'} onClick={() => setMode('mirror')}>
            Mirror Tile Grid (p. 229)
          </Pill>
        </div>

        {mode === 'punch' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'halfV', label: 'Half (1 Axis)' },
              { id: 'quarter', label: 'Quarter (V+H)' },
              { id: 'diag', label: '2 Diagonals' },
            ].map((f) => (
              <Pill key={f.id} active={foldMode === f.id} onClick={() => setFoldMode(f.id)}>
                {f.label}
              </Pill>
            ))}
            <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setUnfolded(false)}
                className={`cursor-pointer rounded-full px-3 py-1 transition ${
                  !unfolded ? 'bg-teal-700 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Folded
              </button>
              <button
                type="button"
                onClick={() => setUnfolded(true)}
                className={`cursor-pointer rounded-full px-3 py-1 transition ${
                  unfolded ? 'bg-teal-700 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Unfolded
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            <Pill active={mirrorAxis === 'vert'} onClick={() => setMirrorAxis('vert')}>
              Vertical Mirror
            </Pill>
            <Pill active={mirrorAxis === 'diag'} onClick={() => setMirrorAxis('diag')}>
              Diagonal Mirror
            </Pill>
            <Pill active={mirrorAxis === 'two'} onClick={() => setMirrorAxis('two')}>
              2 Axes (V+H)
            </Pill>
          </div>
        )}
      </div>

      <Scene>
        {mode === 'punch' ? (
          <div className="flex flex-col items-center gap-3">
            <div className="p-1">
              <div className="relative grid grid-cols-6 gap-1">
                {/* Fold Line Guides */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                  aria-hidden="true"
                >
                  {(foldMode === 'halfV' || foldMode === 'quarter') && (
                    <line
                      x1="50"
                      y1="0"
                      x2="50"
                      y2="100"
                      stroke="#0ea5e9"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      vectorEffect="non-scaling-stroke"
                    />
                  )}
                  {foldMode === 'quarter' && (
                    <line
                      x1="0"
                      y1="50"
                      x2="100"
                      y2="50"
                      stroke="#0ea5e9"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      vectorEffect="non-scaling-stroke"
                    />
                  )}
                  {foldMode === 'diag' && (
                    <>
                      <line
                        x1="0"
                        y1="0"
                        x2="100"
                        y2="100"
                        stroke="#0ea5e9"
                        strokeWidth="2"
                        strokeDasharray="6 4"
                        vectorEffect="non-scaling-stroke"
                      />
                      <line
                        x1="100"
                        y1="0"
                        x2="0"
                        y2="100"
                        stroke="#0ea5e9"
                        strokeWidth="2"
                        strokeDasharray="6 4"
                        vectorEffect="non-scaling-stroke"
                      />
                    </>
                  )}
                </svg>

                {Array.from({ length: GRID_SIZE }, (_, r) =>
                  Array.from({ length: GRID_SIZE }, (_, c) => {
                    const isSeed = punches.some(([pr, pc]) => pr === r && pc === c);
                    const isHole = unfoldedHoles.some(([hr, hc]) => hr === r && hc === c);
                    const inFoldZone =
                      foldMode === 'halfV'
                        ? c < 3
                        : foldMode === 'quarter'
                          ? r < 3 && c < 3
                          : r <= c && r + c <= 5;
                    const blocked = !unfolded && !inFoldZone;
                    return (
                      <button
                        key={`${r}-${c}`}
                        type="button"
                        disabled={blocked}
                        onClick={() => togglePunch(r, c, inFoldZone)}
                        className={`flex h-9 w-9 items-center justify-center rounded border transition ${
                          blocked
                            ? 'cursor-not-allowed border-slate-200 bg-slate-100/70 opacity-45'
                            : inFoldZone
                              ? 'cursor-pointer border-amber-300 bg-white hover:bg-amber-50'
                              : 'cursor-pointer border-slate-200 bg-slate-100/80 hover:bg-slate-200/70'
                        }`}
                      >
                        {isHole && (
                          <span
                            className={`h-4 w-4 rounded-full ${
                              isSeed ? 'bg-amber-600 ring-2 ring-amber-300' : 'bg-sky-600'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
            <div className="font-mono text-xs font-semibold text-slate-700">
              {unfoldedHoles.length} punched hole(s) visible · Tap cells to add/remove punches
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="p-1">
              <div className="relative grid grid-cols-6 gap-1">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                  aria-hidden="true"
                >
                  {(mirrorAxis === 'vert' || mirrorAxis === 'two') && (
                    <line
                      x1="50"
                      y1="0"
                      x2="50"
                      y2="100"
                      stroke="#f43f5e"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      vectorEffect="non-scaling-stroke"
                    />
                  )}
                  {mirrorAxis === 'two' && (
                    <line
                      x1="0"
                      y1="50"
                      x2="100"
                      y2="50"
                      stroke="#f43f5e"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      vectorEffect="non-scaling-stroke"
                    />
                  )}
                  {mirrorAxis === 'diag' && (
                    <line
                      x1="0"
                      y1="0"
                      x2="100"
                      y2="100"
                      stroke="#f43f5e"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      vectorEffect="non-scaling-stroke"
                    />
                  )}
                </svg>

                {Array.from({ length: GRID_SIZE }, (_, r) =>
                  Array.from({ length: GRID_SIZE }, (_, c) => {
                    const k = `${r},${c}`;
                    const filled = paintedMirrorSet.has(k);
                    const isDiag = mirrorAxis === 'diag' && r === c;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => toggleMirrorCell(r, c)}
                        className={`h-9 w-9 cursor-pointer rounded border transition ${
                          filled
                            ? 'border-teal-600 bg-teal-500'
                            : isDiag
                              ? 'border-rose-300 bg-rose-50/60 hover:bg-rose-100'
                              : 'border-slate-200 bg-white hover:bg-slate-100'
                        }`}
                      />
                    );
                  })
                )}
              </div>
            </div>
            <div className="text-xs font-medium text-slate-600">
              {paintedMirrorSet.size} mirrored squares active · Perpendicular reflection always preserves shape &amp; distance
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
