import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { CH04_DATASETS } from './ch04Configs';

const EXPLORE_IDS = ['smritiRuns', 'imranExpenses', 'indiaPopulation'];
const AXIS_TITLES = {
  smritiRuns: 'Runs',
  imranExpenses: '₹',
  indiaPopulation: 'Crores',
};

function niceMaxTicks(maxValue, step) {
  const topUnits = Math.max(4, Math.ceil(maxValue / step));
  return topUnits * step;
}

export default function S03BarScaleDetectiveSim() {
  const [mode, setMode] = useState('explore');
  const [datasetId, setDatasetId] = useState('smritiRuns');
  const [scale, setScale] = useState(CH04_DATASETS.smritiRuns.defaultScale);
  const [horizontal, setHorizontal] = useState(false);

  // Detective puzzle state (Bhopal Ticket Sales p. 94)
  const [detectiveScale, setDetectiveScale] = useState(null);
  const [indoreUnits, setIndoreUnits] = useState(6); // Target = 7 (28 tickets)
  const [sagarUnits, setSagarUnits] = useState(0); // Target = 4 (16 tickets)

  const dataset = CH04_DATASETS[datasetId];
  const detectiveData = CH04_DATASETS.bhopalTickets;

  const handleSelectDataset = (nextId) => {
    const next = CH04_DATASETS[nextId];
    setDatasetId(nextId);
    setScale(next.defaultScale);
  };

  const maxDataVal = Math.max(...dataset.items.map((it) => it.value));
  const axisTop = useMemo(() => niceMaxTicks(maxDataVal, scale), [maxDataVal, scale]);

  const exploreTicks = useMemo(() => {
    const count = Math.round(axisTop / scale);
    return Array.from({ length: count + 1 }, (_, i) => i * scale);
  }, [axisTop, scale]);

  const nonMultiples = dataset.items.filter((it) => it.value % scale !== 0);
  const lastTickIdx = exploreTicks.length - 1;
  const tickLabelStride = lastTickIdx > 10 ? Math.ceil(lastTickIdx / 10) : 1;

  // Detective derived state
  const scaleCorrect = detectiveScale === detectiveData.trueScale;
  const indoreSolved = indoreUnits === 7;
  const sagarSolved = sagarUnits === 4;
  const puzzleSolved = scaleCorrect && indoreSolved && sagarSolved;

  return (
    <LabShell
      question="How do uniform bar scales keep large numbers readable—and how do two known bars reveal missing ticks and errors?"
      note={
        mode === 'detective'
          ? puzzleSolved
            ? 'Solved! 24 at 6 units and 20 at 5 units both give 1 unit = 4 tickets, fixing Indore (7 units = 28) and Sagar (4 units = 16).'
            : 'Clues: Vidisha = 24 tickets (6 grid units), Jabalpur = 20 tickets (5 grid units). Deduce 1 unit, then fix Indore (target 28) and plot Sagar (target 16).'
          : nonMultiples.length > 0
            ? `${nonMultiples.length} bar(s) sit smoothly between gridlines (exact fractional height under 1 unit = ${scale} ${dataset.unit}).`
            : `All bars land cleanly on gridlines at 1 unit = ${scale} ${dataset.unit} (${exploreTicks.length - 1} steps from 0).`
      }
    >
      {/* Top Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Pill active={mode === 'explore'} onClick={() => setMode('explore')}>
            Scale & Orientation Lab
          </Pill>
          <Pill active={mode === 'detective'} onClick={() => setMode('detective')}>
            Scale Detective (Bhopal p. 94)
          </Pill>
        </div>

        {mode === 'explore' && (
          <Pill active={horizontal} onClick={() => setHorizontal((h) => !h)}>
            {horizontal ? 'Layout: Horizontal Bars' : 'Layout: Vertical Bars'}
          </Pill>
        )}
      </div>

      {mode === 'explore' ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {EXPLORE_IDS.map((id) => (
                <Pill key={id} active={datasetId === id} onClick={() => handleSelectDataset(id)}>
                  {CH04_DATASETS[id].label}
                </Pill>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-500">1 unit =</span>
              {dataset.scaleOptions.map((s) => (
                <Pill key={s} active={scale === s} onClick={() => setScale(s)}>
                  {s} {dataset.unit}
                </Pill>
              ))}
            </div>
          </div>

          <Scene>
            {!horizontal ? (
              <svg viewBox="0 0 640 280" className="h-auto w-full select-none">
                <text
                  x="13"
                  y="138"
                  textAnchor="middle"
                  transform="rotate(-90 13 138)"
                  className="fill-slate-500 text-[11px] font-semibold"
                >
                  {AXIS_TITLES[datasetId]}
                </text>
                {/* Horizontal gridlines + Y-axis labels */}
                {exploreTicks.map((tickVal, idx) => {
                  const y = 235 - (tickVal / axisTop) * 195;
                  const showLabel = idx % tickLabelStride === 0 || idx === lastTickIdx;
                  return (
                    <g key={tickVal}>
                      <line
                        x1="64"
                        y1={y}
                        x2="620"
                        y2={y}
                        stroke={tickVal === 0 ? '#334155' : '#e2e8f0'}
                        strokeWidth={tickVal === 0 ? '2' : '1'}
                      />
                      {showLabel && (
                        <text x="54" y={y + 4} textAnchor="end" className="fill-slate-600 text-[11px] font-mono">
                          {tickVal}
                        </text>
                      )}
                    </g>
                  );
                })}
                {/* Vertical Axis line */}
                <line x1="64" y1="40" x2="64" y2="235" stroke="#334155" strokeWidth="2" />

                {/* Vertical Bars */}
                {dataset.items.map((item, idx) => {
                  const slotW = (620 - 80) / dataset.items.length;
                  const barW = Math.min(44, slotW * 0.62);
                  const x = 76 + idx * slotW + (slotW - barW) / 2;
                  const barH = (item.value / axisTop) * 195;
                  const y = 235 - barH;
                  return (
                    <g key={item.id}>
                      <rect
                        x={x}
                        y={y}
                        width={barW}
                        height={Math.max(0, barH)}
                        rx="5"
                        fill={item.color}
                        style={{ transition: 'all 300ms ease' }}
                      />
                      <text
                        x={x + barW / 2}
                        y={Math.max(16, y - 6)}
                        textAnchor="middle"
                        className="fill-slate-800 text-[11px] font-mono font-bold"
                      >
                        {item.value}
                      </text>
                      <text
                        x={x + barW / 2}
                        y="256"
                        textAnchor="middle"
                        className="fill-slate-600 text-[11px] font-medium"
                      >
                        {item.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            ) : (
              <svg viewBox="0 0 640 288" className="h-auto w-full select-none">
                {/* Vertical gridlines + X-axis labels */}
                {exploreTicks.map((tickVal, idx) => {
                  const x = 105 + (tickVal / axisTop) * 470;
                  const showLabel = idx % tickLabelStride === 0 || idx === lastTickIdx;
                  return (
                    <g key={tickVal}>
                      <line
                        x1={x}
                        y1="24"
                        x2={x}
                        y2="244"
                        stroke={tickVal === 0 ? '#334155' : '#e2e8f0'}
                        strokeWidth={tickVal === 0 ? '2' : '1'}
                      />
                      {showLabel && (
                        <text x={x} y="262" textAnchor="middle" className="fill-slate-600 text-[11px] font-mono">
                          {tickVal}
                        </text>
                      )}
                    </g>
                  );
                })}
                <line x1="105" y1="244" x2="575" y2="244" stroke="#334155" strokeWidth="2" />
                <text x="340" y="280" textAnchor="middle" className="fill-slate-500 text-[11px] font-semibold">
                  {AXIS_TITLES[datasetId]}
                </text>

                {/* Horizontal Bars */}
                {dataset.items.map((item, idx) => {
                  const rowH = 210 / dataset.items.length;
                  const barH = Math.min(24, rowH * 0.65);
                  const y = 30 + idx * rowH + (rowH - barH) / 2;
                  const barW = (item.value / axisTop) * 470;
                  return (
                    <g key={item.id}>
                      <text
                        x="95"
                        y={y + barH / 2 + 4}
                        textAnchor="end"
                        className="fill-slate-700 text-[11px] font-semibold"
                      >
                        {item.label}
                      </text>
                      <rect
                        x="105"
                        y={y}
                        width={Math.max(0, barW)}
                        height={barH}
                        rx="5"
                        fill={item.color}
                        style={{ transition: 'all 300ms ease' }}
                      />
                      <text
                        x={112 + barW}
                        y={y + barH / 2 + 4}
                        className="fill-slate-800 text-[11px] font-mono font-bold"
                      >
                        {item.value}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </Scene>
        </>
      ) : (
        <>
          {/* Detective Step 1: Deduce unit scale */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-y border-slate-100 py-2">
            <div className="text-xs font-medium text-slate-700">
              <span className="font-bold text-slate-900">Step 1:</span> Vidisha sold <span className="font-mono font-bold">24</span> (6 units) &amp; Jabalpur sold <span className="font-mono font-bold">20</span> (5 units). What is 1 unit?
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {detectiveData.scaleChoices.map((choice) => (
                <Pill key={choice} active={detectiveScale === choice} onClick={() => setDetectiveScale(choice)}>
                  {choice} tickets
                </Pill>
              ))}
            </div>
          </div>

          {detectiveScale !== null && !scaleCorrect && (
            <div className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700">
              Check Vidisha: 6 units × {detectiveScale} = {6 * detectiveScale}, not 24. Find what 1 grid unit must represent.
            </div>
          )}

          <Scene className="py-1">
            <svg viewBox="0 0 640 285" className="h-auto w-full select-none">
              <text
                x="14"
                y="132"
                textAnchor="middle"
                transform="rotate(-90 14 132)"
                className="fill-slate-500 text-[11px] font-semibold"
              >
                Tickets
              </text>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((unit) => {
                const y = 232 - unit * 27;
                const labelText =
                  unit === 0
                    ? '0'
                    : detectiveScale === null
                      ? '?'
                      : `${unit * detectiveScale}`;
                return (
                  <g key={unit}>
                    <line
                      x1="64"
                      y1={y}
                      x2="610"
                      y2={y}
                      stroke={unit === 0 ? '#334155' : '#e2e8f0'}
                      strokeWidth={unit === 0 ? '2' : '1'}
                    />
                    <text
                      x="54"
                      y={y + 4}
                      textAnchor="end"
                      className={`text-[11px] font-mono font-bold ${
                        scaleCorrect ? 'fill-emerald-700' : detectiveScale === null ? 'fill-amber-600' : 'fill-rose-600'
                      }`}
                    >
                      {labelText}
                    </text>
                  </g>
                );
              })}
              <line x1="64" y1="32" x2="64" y2="232" stroke="#334155" strokeWidth="2" />

              {detectiveData.items.map((item, idx) => {
                const slotW = (610 - 80) / detectiveData.items.length;
                const barW = 54;
                const x = 82 + idx * slotW + (slotW - barW) / 2;
                const units =
                  item.id === 'indore'
                    ? indoreUnits
                    : item.id === 'sagar'
                      ? sagarUnits
                      : item.targetUnits;
                const barH = units * 27;
                const y = 232 - barH;
                const isInteractive = !item.locked;
                const barSolved =
                  (item.id === 'indore' && indoreSolved) || (item.id === 'sagar' && sagarSolved);

                return (
                  <g key={item.id}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={Math.max(0, barH)}
                      rx="5"
                      fill={item.color}
                      stroke={isInteractive ? (barSolved ? '#059669' : '#d97706') : 'none'}
                      strokeWidth={isInteractive ? '2.5' : '0'}
                      style={{ transition: 'all 250ms ease' }}
                    />
                    {isInteractive ? (
                      <text
                        x={x + barW / 2}
                        y={Math.max(18, y - 18)}
                        textAnchor="middle"
                        className="fill-slate-800 text-[10.5px] font-mono font-bold"
                      >
                        <tspan x={x + barW / 2} dy="0">Target {item.targetValue}</tspan>
                        <tspan
                          x={x + barW / 2}
                          dy="12"
                          className={barSolved ? 'fill-emerald-700' : 'fill-amber-700'}
                        >
                          Now {units}u
                        </tspan>
                      </text>
                    ) : (
                      <text
                        x={x + barW / 2}
                        y={Math.max(18, y - 7)}
                        textAnchor="middle"
                        className="fill-slate-800 text-[11px] font-mono font-bold"
                      >
                        {item.clue ? `${item.targetValue} (${units}u)` : `${units}u`}
                      </text>
                    )}
                    <text
                      x={x + barW / 2}
                      y="255"
                      textAnchor="middle"
                      className="fill-slate-700 text-xs font-semibold"
                    >
                      {item.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Step 2 Bar Height Adjusters */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-4 border-t border-slate-100 pt-3">
              <div className="flex items-center gap-2 rounded-lg bg-amber-50/80 px-3 py-1.5 text-xs">
                <span className="font-semibold text-slate-800">Indore (Target 28):</span>
                <button
                  type="button"
                  aria-label="Decrease Indore units"
                  onClick={() => setIndoreUnits((u) => Math.max(0, u - 1))}
                  className="h-6 w-6 cursor-pointer rounded bg-white/90 font-bold text-slate-700 hover:bg-amber-100"
                >
                  −
                </button>
                <span className="w-12 text-center font-mono font-bold text-slate-900">
                  {indoreUnits}u ({detectiveScale ? indoreUnits * detectiveScale : '?'})
                </span>
                <button
                  type="button"
                  aria-label="Increase Indore units"
                  onClick={() => setIndoreUnits((u) => Math.min(7, u + 1))}
                  className="h-6 w-6 cursor-pointer rounded bg-white/90 font-bold text-slate-700 hover:bg-amber-100"
                >
                  +
                </button>
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-emerald-50/80 px-3 py-1.5 text-xs">
                <span className="font-semibold text-slate-800">Sagar (Target 16):</span>
                <button
                  type="button"
                  aria-label="Decrease Sagar units"
                  onClick={() => setSagarUnits((u) => Math.max(0, u - 1))}
                  className="h-6 w-6 cursor-pointer rounded bg-white/90 font-bold text-slate-700 hover:bg-emerald-100"
                >
                  −
                </button>
                <span className="w-12 text-center font-mono font-bold text-slate-900">
                  {sagarUnits}u ({detectiveScale ? sagarUnits * detectiveScale : '?'})
                </span>
                <button
                  type="button"
                  aria-label="Increase Sagar units"
                  onClick={() => setSagarUnits((u) => Math.min(7, u + 1))}
                  className="h-6 w-6 cursor-pointer rounded bg-white/90 font-bold text-slate-700 hover:bg-emerald-100"
                >
                  +
                </button>
              </div>
            </div>
          </Scene>
        </>
      )}
    </LabShell>
  );
}
