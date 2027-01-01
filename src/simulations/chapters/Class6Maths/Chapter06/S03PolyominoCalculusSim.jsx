import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { BASE_P24_CELLS, polyominoPerimeter } from './ch06Configs';

const COLS = 6;
const ROWS = 6;

const NINE_PRESETS = [
  {
    id: 'square3',
    label: '3×3 Compact (P=12)',
    cells: [
      [1, 1], [2, 1], [3, 1],
      [1, 2], [2, 2], [3, 2],
      [1, 3], [2, 3], [3, 3],
    ],
  },
  {
    id: 'step9',
    label: 'C-Strip (P=20)',
    cells: [
      [1, 1], [2, 1], [3, 1], [4, 1],
      [1, 2],
      [1, 3], [2, 3], [3, 3], [4, 3],
    ],
  },
  {
    id: 'hook9',
    label: 'Stair-9 (P=18)',
    cells: [
      [1, 1], [2, 1], [3, 1],
      [1, 2], [2, 2],
      [2, 3], [3, 3], [4, 3], [4, 2],
    ],
  },
];

export default function S03PolyominoCalculusSim() {
  const [mode, setMode] = useState('addOne'); // 'addOne' | 'nine' | 'cut'
  const [addedCell, setAddedCell] = useState([2, 1]); // U-pocket (k=3 -> -2) by default!
  const [ninePresetId, setNinePresetId] = useState('square3');
  const [cutState, setCutState] = useState('uncut'); // 'uncut' | 'separated' | 'endToEnd'

  // Add-One-Square calculations
  const baseKeySet = useMemo(() => new Set(BASE_P24_CELLS.map(([x, y]) => `${x},${y}`)), []);
  const baseP = useMemo(() => polyominoPerimeter(BASE_P24_CELLS), []);

  const validAdjacencies = useMemo(() => {
    const map = new Map();
    for (let y = 0; y < ROWS; y += 1) {
      for (let x = 0; x < COLS; x += 1) {
        const key = `${x},${y}`;
        if (baseKeySet.has(key)) continue;
        let k = 0;
        if (baseKeySet.has(`${x + 1},${y}`)) k += 1;
        if (baseKeySet.has(`${x - 1},${y}`)) k += 1;
        if (baseKeySet.has(`${x},${y + 1}`)) k += 1;
        if (baseKeySet.has(`${x},${y - 1}`)) k += 1;
        if (k > 0) map.set(key, k);
      }
    }
    return map;
  }, [baseKeySet]);

  const activeK = addedCell ? validAdjacencies.get(`${addedCell[0]},${addedCell[1]}`) || 0 : 0;
  const deltaP = addedCell ? 4 - 2 * activeK : 0;
  const newP = baseP + deltaP;

  const activeNine = NINE_PRESETS.find((p) => p.id === ninePresetId) || NINE_PRESETS[0];
  const nineP = useMemo(() => polyominoPerimeter(activeNine.cells), [activeNine.cells]);

  return (
    <LabShell
      question="How does attaching one tile along k shared edges change perimeter strictly by ΔP = 4 − 2k while Area stays invariant?"
      note={
        mode === 'addOne'
          ? addedCell
            ? `Shared edges k = ${activeK} → gains (${4 - activeK}) new sides and hides ${activeK} old ones: ΔP = 4 − 2(${activeK}) = ${deltaP >= 0 ? `+${deltaP}` : deltaP} (New P = ${newP}).`
            : `Base Area = 11 sq units, Perimeter = ${baseP}. Tap any dashed slot to attach 1 square.`
          : mode === 'nine'
            ? `9 unit squares keep Area = 9 sq units everywhere. Here Perimeter = ${nineP} (ranges from min 12 on 3×3 to max 20 on C-strip / 1×9 strip).`
            : cutState === 'uncut'
              ? '4 × 4 square: Area = 16, Perimeter = 16.'
              : cutState === 'separated'
                ? 'Cut in half into two 4 × 2 pieces: combined Area = 16, total Perimeter = 12 + 12 = 24 (1.5× original!).'
                : 'Rejoined along 2 cm edges into 8 × 2 strip: Area = 16, Perimeter = 20.'
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'addOne'} onClick={() => setMode('addOne')}>
            Add One Square (ΔP)
          </Pill>
          <Pill active={mode === 'nine'} onClick={() => setMode('nine')}>
            9-Square Shapes
          </Pill>
          <Pill active={mode === 'cut'} onClick={() => setMode('cut')}>
            Cut &amp; Rejoin
          </Pill>
        </div>

        {mode === 'nine' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {NINE_PRESETS.map((p) => (
              <Pill key={p.id} active={ninePresetId === p.id} onClick={() => setNinePresetId(p.id)}>
                {p.label}
              </Pill>
            ))}
          </div>
        )}

        {mode === 'cut' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <Pill active={cutState === 'uncut'} onClick={() => setCutState('uncut')}>
              Uncut 4×4 (P=16)
            </Pill>
            <Pill active={cutState === 'separated'} onClick={() => setCutState('separated')}>
              Split Half (P=24)
            </Pill>
            <Pill active={cutState === 'endToEnd'} onClick={() => setCutState('endToEnd')}>
              Rejoin 8×2 (P=20)
            </Pill>
          </div>
        )}
      </div>

      <Scene>
        {mode === 'addOne' && (
          <div className="grid gap-4 md:grid-cols-[270px_1fr] md:items-center">
            <div className="mx-auto grid grid-cols-6 gap-1 p-1">
              {Array.from({ length: ROWS }, (_, y) =>
                Array.from({ length: COLS }, (_, x) => {
                  const key = `${x},${y}`;
                  const isBase = baseKeySet.has(key);
                  const slotK = validAdjacencies.get(key);
                  const isAdded = addedCell && addedCell[0] === x && addedCell[1] === y;

                  if (isBase) {
                    return (
                      <div
                        key={key}
                        className="flex h-9 w-9 items-center justify-center rounded bg-teal-500 text-white"
                      />
                    );
                  }

                  if (slotK) {
                    const slotDelta = 4 - 2 * slotK;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setAddedCell([x, y])}
                        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded font-mono text-[11px] font-bold transition ${
                          isAdded
                            ? 'bg-amber-400 text-slate-900'
                            : 'border border-dashed border-slate-300 bg-slate-50/70 text-slate-400 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700'
                        }`}
                      >
                        {slotDelta >= 0 ? `+${slotDelta}` : slotDelta}
                      </button>
                    );
                  }

                  return <div key={key} className="h-9 w-9" />;
                })
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="py-2">
                <div className="text-[11px] text-slate-500">Shared Edges (k)</div>
                <div className="font-mono text-xl font-bold text-slate-900">{activeK}</div>
              </div>
              <div className="py-2">
                <div className="text-[11px] text-amber-700">ΔP = 4 − 2k</div>
                <div className="font-mono text-xl font-bold text-amber-900">
                  {deltaP >= 0 ? `+${deltaP}` : deltaP}
                </div>
              </div>
              <div className="py-2">
                <div className="text-[11px] text-teal-700">Total Perimeter</div>
                <div className="font-mono text-xl font-bold text-teal-900">{newP}</div>
              </div>
            </div>
          </div>
        )}

        {mode === 'nine' && (
          <div className="flex flex-col items-center gap-3">
            <div className="grid grid-cols-5 gap-1 p-1">
              {Array.from({ length: 5 }, (_, y) =>
                Array.from({ length: 5 }, (_, x) => {
                  const filled = activeNine.cells.some(([cx, cy]) => cx === x && cy === y);
                  return (
                    <div
                      key={`${x}-${y}`}
                      className={`h-9 w-9 rounded ${
                        filled ? 'bg-indigo-500' : 'bg-slate-100/60'
                      }`}
                    />
                  );
                })
              )}
            </div>
            <div className="font-mono text-sm font-bold text-slate-800">
              Area = 9 sq units · Perimeter = {nineP} units
            </div>
          </div>
        )}

        {mode === 'cut' && (
          <div className="flex flex-col items-center gap-3">
            <svg viewBox="0 0 360 124" className="h-auto w-full max-w-[360px] select-none">
              {cutState === 'uncut' && (
                <g>
                  <rect x="140" y="24" width="80" height="80" fill="#14b8a6" fillOpacity="0.25" stroke="#d97706" strokeWidth="3" />
                  <text x="180" y="16" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">4</text>
                  <text x="128" y="68" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">4</text>
                </g>
              )}
              {cutState === 'separated' && (
                <g>
                  <rect x="85" y="24" width="40" height="80" fill="#14b8a6" fillOpacity="0.25" stroke="#d97706" strokeWidth="3" />
                  <rect x="235" y="24" width="40" height="80" fill="#0ea5e9" fillOpacity="0.25" stroke="#d97706" strokeWidth="3" />
                  <text x="105" y="16" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">2</text>
                  <text x="255" y="16" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">2</text>
                  <text x="73" y="68" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">4</text>
                  <text x="287" y="68" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">4</text>
                </g>
              )}
              {cutState === 'endToEnd' && (
                <g>
                  <rect x="100" y="42" width="80" height="40" fill="#14b8a6" fillOpacity="0.25" />
                  <rect x="180" y="42" width="80" height="40" fill="#0ea5e9" fillOpacity="0.25" />
                  <line x1="180" y1="42" x2="180" y2="82" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,3" />
                  <rect x="100" y="42" width="160" height="40" fill="none" stroke="#d97706" strokeWidth="3" />
                  <text x="180" y="34" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">8</text>
                  <text x="88" y="66" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">2</text>
                  <text x="140" y="98" textAnchor="middle" className="fill-slate-500 font-mono text-[10px] font-bold">4</text>
                  <text x="220" y="98" textAnchor="middle" className="fill-slate-500 font-mono text-[10px] font-bold">4</text>
                </g>
              )}
            </svg>
            <div className="font-mono text-sm font-bold text-slate-800">
              Area = 16 sq units · Total Perimeter = {cutState === 'uncut' ? 16 : cutState === 'separated' ? 24 : 20} units
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
