import { useId, useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { CH04_DATASETS } from './ch04Configs';

const PRESET_IDS = ['sleepHabits', 'presentStudents', 'absentees', 'kites'];

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x || 1;
}

function niceBarMax(maxVal) {
  if (maxVal <= 10) return Math.max(4, Math.ceil(maxVal / 2) * 2);
  const step = maxVal <= 50 ? 10 : maxVal <= 100 ? 20 : maxVal <= 250 ? 50 : 200;
  return Math.ceil(maxVal / step) * step;
}

function PictographSymbol({ type, fraction = 1, color = '#0284c7' }) {
  const clipId = useId();
  const size = 24;
  const f = Math.max(0, Math.min(1, fraction));
  const clipWidth = f <= 0 ? 0 : f >= 1 ? size : type === 'kite' ? 3 + f * 18 : 5 + f * 14;

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width={clipWidth} height="24" />
        </clipPath>
      </defs>
      {/* Faint ghost outline for partial icons */}
      <g opacity="0.18">
        {type === 'kite' ? (
          <path d="M12 2 L21 10 L12 20 L3 10 Z M12 20 L10 23 L14 23 Z" fill={color} />
        ) : (
          <>
            <circle cx="12" cy="7" r="4" fill={color} />
            <path d="M5 21 C5 15.5, 19 15.5, 19 21 Z" fill={color} />
          </>
        )}
      </g>
      {/* Clipped active symbol */}
      <g clipPath={`url(#${clipId})`}>
        {type === 'kite' ? (
          <>
            <path d="M12 2 L21 10 L12 20 L3 10 Z" fill={color} stroke="#0f172a" strokeWidth="1" />
            <line x1="12" y1="2" x2="12" y2="20" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.7" />
            <line x1="3" y1="10" x2="21" y2="10" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.7" />
            <path d="M12 20 L9.5 23 L14.5 23 Z" fill={color} />
          </>
        ) : (
          <>
            <circle cx="12" cy="7" r="4" fill={color} stroke="#0f172a" strokeWidth="1" />
            <path d="M5 21 C5 15.5, 19 15.5, 19 21 Z" fill={color} stroke="#0f172a" strokeWidth="1" />
          </>
        )}
      </g>
    </svg>
  );
}

export default function S02PictographScalingSim() {
  const [datasetId, setDatasetId] = useState('sleepHabits');
  const [iconKey, setIconKey] = useState(CH04_DATASETS.sleepHabits.defaultKey);
  const [asBarGraph, setAsBarGraph] = useState(false);
  const [customCounts, setCustomCounts] = useState(() =>
    Object.fromEntries(CH04_DATASETS.sleepHabits.items.map((it) => [it.id, it.count]))
  );

  const dataset = CH04_DATASETS[datasetId];

  const handleSelectDataset = (nextId) => {
    const next = CH04_DATASETS[nextId];
    setDatasetId(nextId);
    setIconKey(next.defaultKey);
    setCustomCounts(Object.fromEntries(next.items.map((it) => [it.id, it.count])));
  };

  const rows = useMemo(
    () =>
      dataset.items.map((it) => {
        const val = customCounts[it.id] ?? it.count;
        const full = Math.floor(val / iconKey);
        const remainder = val % iconKey;
        const fraction = remainder / iconKey;
        let fitType = 'exact';
        if (remainder > 0) {
          fitType = remainder * 2 === iconKey ? 'half' : 'awkward';
        }
        return { ...it, count: val, full, remainder, fraction, fitType };
      }),
    [dataset.items, customCounts, iconKey]
  );

  const barScaleMax = niceBarMax(Math.max(1, ...rows.map((r) => r.count)));
  const barTickCount = barScaleMax <= 50 && barScaleMax % 10 === 0 && barScaleMax > 40 ? 5 : 4;
  const barTicks = Array.from({ length: barTickCount + 1 }, (_, i) =>
    Math.round((barScaleMax * i) / barTickCount)
  );
  const hasOverflow = rows.some((r) => r.full > 28);
  const awkwardRows = rows.filter((r) => r.fitType === 'awkward');
  const stepDelta = datasetId === 'kites' ? 25 : 1;

  const adjustRow = (id, delta) => {
    setCustomCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }));
  };

  return (
    <LabShell
      question="When does one picture key produce clean whole or half icons vs awkward remainders—and how does it become a bar graph?"
      note={
        asBarGraph
          ? `Bar Graph View: continuous bar widths encode the exact same totals without forcing discrete symbols.`
          : hasOverflow
            ? `Some rows need more than 28 symbols under Key = ${iconKey}. Choose a bigger key so every row fits clearly!`
            : awkwardRows.length > 0
              ? `${awkwardRows.map((r) => `${r.label} (${r.count})`).join(', ')} leaves a fractional remainder under Key = ${iconKey} — harder to read precisely than whole or half symbols.`
              : `Every row fits Key = ${iconKey} as clean whole or exact half symbols!`
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {PRESET_IDS.map((id) => (
            <Pill key={id} active={datasetId === id} onClick={() => handleSelectDataset(id)}>
              {CH04_DATASETS[id].label}
            </Pill>
          ))}
        </div>
        <Pill active={asBarGraph} onClick={() => setAsBarGraph((v) => !v)}>
          {asBarGraph ? 'Switch to Pictograph' : 'Morph to Bar Graph'}
        </Pill>
      </div>

      {/* Key Legend Bar (only relevant in Pictograph view) */}
      {!asBarGraph && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-slate-100 py-2">
          <div className="flex items-center gap-2.5">
            <PictographSymbol type={dataset.iconType} fraction={1} color="#0284c7" />
            <span className="text-xs font-semibold text-slate-700">
              Key: 1 symbol = <span className="font-mono text-sm text-sky-700">{iconKey}</span> {dataset.unit}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-slate-500">Key size:</span>
            {dataset.keyOptions.map((k) => (
              <Pill key={k} active={iconKey === k} onClick={() => setIconKey(k)}>
                {k}
              </Pill>
            ))}
          </div>
        </div>
      )}

      {/* Main Canvas: Pictograph <-> Bar Graph */}
      <Scene className="py-1">
        <div className="divide-y divide-slate-100">
          {rows.map((row) => {
            const barWidthPct = barScaleMax > 0 ? (row.count / barScaleMax) * 100 : 0;
            const tooManyIcons = row.full > 28;
            const divisor = gcd(row.remainder, iconKey);
            const reducedNum = row.remainder / divisor;
            const reducedDen = iconKey / divisor;
            return (
              <div
                key={row.id}
                className="flex flex-col gap-2 py-2.5 sm:flex-row sm:items-center"
              >
                <div className="flex w-full shrink-0 items-center justify-between sm:w-44">
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{row.label}</div>
                    <div className="font-mono text-xs text-slate-500">
                      {row.count} {dataset.unit}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => adjustRow(row.id, -stepDelta)}
                      disabled={row.count === 0}
                      aria-label={`Decrease ${row.label}`}
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200 disabled:opacity-35"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustRow(row.id, stepDelta)}
                      aria-label={`Increase ${row.label}`}
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="min-h-[30px] flex-1">
                  {asBarGraph ? (
                    <div className="flex items-center gap-2">
                      <div className="h-6 flex-1 overflow-hidden rounded-lg bg-slate-200/70">
                        <div
                          className="h-full rounded-lg transition-all duration-500"
                          style={{ width: `${barWidthPct}%`, backgroundColor: row.color }}
                        />
                      </div>
                      <span className="w-12 text-right font-mono text-xs font-bold text-slate-700">
                        {row.count}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-1">
                      {row.count === 0 ? (
                        <span className="text-xs italic text-slate-400">0 symbols (empty)</span>
                      ) : tooManyIcons ? (
                        <span className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                          {row.full} icons needed! Choose a bigger key so symbols don’t overflow.
                        </span>
                      ) : (
                        <>
                          {Array.from({ length: row.full }, (_, i) => (
                            <PictographSymbol
                              key={`full-${i}`}
                              type={dataset.iconType}
                              fraction={1}
                              color={row.color}
                            />
                          ))}
                          {row.fraction > 0 && (
                            <PictographSymbol
                              type={dataset.iconType}
                              fraction={row.fraction}
                              color={row.color}
                            />
                          )}
                          <span
                            className={`ml-2 rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                              row.fitType === 'awkward'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-slate-200/70 text-slate-600'
                            }`}
                          >
                            {row.fitType === 'exact' && `${row.full} full`}
                            {row.fitType === 'half' && `${row.full} + ½`}
                            {row.fitType === 'awkward' && `${row.full} + ${reducedNum}/${reducedDen}`}
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          {asBarGraph && (
            <div className="flex flex-col gap-1 px-2.5 pt-1 sm:flex-row sm:items-center">
              <div className="hidden w-44 shrink-0 sm:block" />
              <div className="flex flex-1 items-center gap-2">
                <div className="relative flex-1 border-t-2 border-slate-300 pt-1.5">
                  <div className="flex justify-between font-mono text-[10px] font-semibold text-slate-500">
                    {barTicks.map((tv) => (
                      <span key={tv} className="relative flex flex-col items-center">
                        <span className="absolute -top-2 h-1.5 w-px bg-slate-400" />
                        {tv}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="w-12 text-right text-[10px] font-medium text-slate-400">
                  {dataset.unit}
                </span>
              </div>
            </div>
          )}
        </div>
      </Scene>
    </LabShell>
  );
}
