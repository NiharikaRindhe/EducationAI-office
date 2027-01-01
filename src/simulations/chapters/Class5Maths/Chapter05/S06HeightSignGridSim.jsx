import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Eraser, Eye, RotateCcw, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, CottageSilhouette, KidFigure, MangoTree } from './Ch05Art';
import { KID_HEIGHTS, SIGN_GRID_CLUES, SIGN_GRID_SOLUTION } from './ch05Configs';

const TABS = [
  { id: 'stack', label: 'Stack Estimator' },
  { id: 'chart', label: 'ft/in ↔ cm Chart' },
  { id: 'sort', label: 'Sort 3 Kids' },
  { id: 'grid', label: '4×4 Sign Grid' },
];

const STACK_PRESETS = [
  { id: 'tree', label: 'Mango Tree ~12 m', targetM: 12, unitM: 3, expected: 4 },
  { id: 'pole', label: 'Flag Pole ~9 m', targetM: 9, unitM: 3, expected: 3 },
];

function FlagPoleProp({ x = 0, y = 0, height = 144 }) {
  const poleTop = y - height;
  return (
    <g>
      <ellipse cx={x} cy={y} rx="34" ry="5.5" fill="#94a3b8" opacity="0.28" />
      {/* Base plinth */}
      <rect x={x - 24} y={y - 10} width="48" height="10" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
      <rect x={x - 16} y={y - 18} width="32" height="8" rx="1.5" fill="#94a3b8" stroke="#475569" strokeWidth="1.2" />
      {/* Pole */}
      <rect x={x - 3.5} y={poleTop + 8} width="7" height={height - 26} rx="2" fill="#475569" />
      <circle cx={x} cy={poleTop + 4} r="5" fill="#f59e0b" stroke="#92400e" strokeWidth="1.2" />
      {/* Cheerful school pennant flag */}
      <path
        d={`M ${x + 3.5} ${poleTop + 10} L ${x + 62} ${poleTop + 26} L ${x + 3.5} ${poleTop + 42} Z`}
        fill="#0d9488"
        stroke="#115e59"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx={x + 22} cy={poleTop + 26} r="5" fill="#fbbf24" />
    </g>
  );
}

function StackEstimatorTab() {
  const [presetId, setPresetId] = useState('tree');
  const [count, setCount] = useState(1);

  const preset = STACK_PRESETS.find((p) => p.id === presetId) || STACK_PRESETS[0];
  const stackM = count * preset.unitM;
  const pxPerM = 14;
  const groundY = 236;
  const unitH = preset.unitM * pxPerM;
  const targetTopY = groundY - preset.targetM * pxPerM;
  const stackTopY = groundY - stackM * pxPerM;

  function switchPreset(nextId) {
    setPresetId(nextId);
    setCount(1);
  }

  return (
    <LabShell>
      <Scene className="p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:text-sm">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900 border border-amber-300">
            <Sparkles className="h-3 w-3" aria-hidden="true" /> Estimate!
          </span>
          <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-teal-900 font-mono font-bold">
            {count} × 3 m = {stackM} m
          </span>
          <span className="text-slate-400">vs</span>
          <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-800 font-mono font-bold">
            ~{preset.targetM} m target
          </span>
        </div>

        <svg viewBox="0 0 680 264" className="block w-full" role="img" aria-label={`Estimating height of ${preset.label} using stacked 3 metre cottages`}>
          <rect x="16" y="10" width="648" height="246" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />

          {/* Faint height grid */}
          {[0, 3, 6, 9, 12, 15].map((m) => {
            const gy = groundY - m * pxPerM;
            if (gy < 16) return null;
            return (
              <g key={m}>
                <line x1="68" y1={gy} x2="626" y2={gy} stroke={m === 0 ? '#64748b' : '#e2e8f0'} strokeWidth={m === 0 ? 2 : 1} />
                <text x="58" y={gy + 4} textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b" fontFamily="ui-monospace, monospace">
                  {m} m
                </text>
              </g>
            );
          })}

          {/* Ground grass strip */}
          <rect x="68" y={groundY} width="558" height="10" rx="3" fill="#bbf7d0" stroke="#86efac" strokeWidth="1" />

          {/* Target object on left */}
          {preset.id === 'tree' ? (
            <MangoTree x={215} y={groundY} height={preset.targetM * pxPerM} />
          ) : (
            <FlagPoleProp x={215} y={groundY} height={preset.targetM * pxPerM} />
          )}

          {/* Target height dashed line */}
          <line x1="150" y1={targetTopY} x2="540" y2={targetTopY} stroke="#0f766e" strokeWidth="1.8" strokeDasharray="6 4" />
          <rect x="544" y={targetTopY - 10} width="78" height="20" rx="6" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1" />
          <text x="583" y={targetTopY + 3.5} textAnchor="middle" fontSize="10" fontWeight="800" fill="#115e59" fontFamily="ui-monospace, monospace">
            ~{preset.targetM} m
          </text>

          {/* Stacked cottages */}
          {Array.from({ length: count }, (_, i) => {
            const cy = groundY - i * unitH;
            const isBase = i === 0;
            return (
              <CottageSilhouette
                key={i}
                x={416}
                y={cy}
                w={60}
                h={unitH}
                fill={isBase ? '#fef3c7' : '#fffbeb'}
                roof={isBase ? '#d97706' : '#f59e0b'}
                opacity={isBase ? 1 : 0.88}
                dashed={!isBase}
              />
            );
          })}

          {/* Stack height badge */}
          <line x1="484" y1={stackTopY} x2="532" y2={stackTopY} stroke="#d97706" strokeWidth="1.8" />
          <rect x="488" y={Math.max(18, Math.min(220, stackTopY + (stackTopY === targetTopY ? 12 : -10)))} width="50" height="20" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1" />
          <text
            x="513"
            y={Math.max(18, Math.min(220, stackTopY + (stackTopY === targetTopY ? 12 : -10))) + 13.5}
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="#92400e"
            fontFamily="ui-monospace, monospace"
          >
            {stackM} m
          </text>

          {/* Labels under ground */}
          <text x="215" y={groundY + 18} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
            {preset.id === 'tree' ? 'Mango Tree' : 'Flag Pole'}
          </text>
          <text x="446" y={groundY + 18} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
            {count} × 3 m Cottage{count === 1 ? '' : 's'}
          </text>
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {STACK_PRESETS.map((p) => (
            <Pill key={p.id} active={presetId === p.id} onClick={() => switchPreset(p.id)}>
              {p.label}
            </Pill>
          ))}
          <Pill active={false} disabled={count >= 5} onClick={() => setCount((c) => Math.min(5, c + 1))}>
            Stack +1
          </Pill>
          <Pill active={false} disabled={count <= 1} onClick={() => setCount((c) => Math.max(1, c - 1))}>
            Remove −1
          </Pill>
        </div>

        <div className="mt-2.5">
          {stackM === preset.targetM ? (
            <CoachTip tone="aha" title="Approx.">
              ~<strong>{preset.expected} cottages</strong> ≈ {preset.targetM} m
            </CoachTip>
          ) : stackM > preset.targetM ? (
            <CoachTip tone="oops" title="Too tall">
              {stackM} m &gt; ~{preset.targetM} m
            </CoachTip>
          ) : null}
        </div>
      </Scene>
    </LabShell>
  );
}

function formatHundredthsCm(hundredths) {
  const whole = Math.floor(hundredths / 100);
  const frac = hundredths % 100;
  if (frac === 0) return `${whole} cm`;
  return `${whole}.${String(frac).padStart(2, '0')} cm`;
}

function formatTenthsCm(tenths) {
  const whole = Math.floor(tenths / 10);
  const frac = tenths % 10;
  if (frac === 0) return `${whole} cm`;
  return `${whole}.${frac} cm`;
}

function HeightChartTab() {
  const [inches, setInches] = useState(50);
  const [mode, setMode] = useState('exact'); // 'exact' | 'approx'
  const [trapOpen, setTrapOpen] = useState(false);

  const minIn = 36; // 3 ft
  const maxIn = 66; // 5 ft 6 in
  const ft = Math.floor(inches / 12);
  const remIn = inches % 12;

  // Exact integer hundredths of cm (1 in = 2.54 cm, 1 ft = 30.48 cm)
  const exactCmHundredths = inches * 254;
  // Textbook approx integer tenths of cm (1 ft ≈ 30 cm, 1 in ≈ 2 cm 5 mm = 2.5 cm)
  const approxCmTenths = ft * 300 + remIn * 25;

  const chartTop = 26;
  const chartBottom = 246;
  const yForIn = (val) => chartBottom - ((val - minIn) / (maxIn - minIn)) * (chartBottom - chartTop);
  const activeY = yForIn(inches);
  const approxEquivIn = (approxCmTenths / 10) / 2.54;
  const approxY = Math.max(chartTop - 4, Math.min(chartBottom + 4, yForIn(approxEquivIn)));

  const majorFtIn = [36, 42, 48, 54, 60, 66];
  const cmTicks = [100, 110, 120, 130, 140, 150, 160];

  return (
    <LabShell note="Exact: 1 in = 2.54 cm · Approx.: 1 ft ≈ 30 cm, 1 in ≈ 2.5 cm">
      <Scene className="p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:text-sm">
          <span className="rounded-lg bg-teal-50 px-3 py-1 font-mono font-bold text-teal-900">
            {ft} ft {remIn} in = {inches} in
          </span>
          <span className="text-slate-400">→</span>
          <span
            className={`rounded-lg border px-3 py-1 font-mono font-bold ${
              mode === 'exact'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            {mode === 'exact'
              ? `${formatHundredthsCm(exactCmHundredths)} (exact)`
              : `≈ ${formatTenthsCm(approxCmTenths)} (approx.)`}
          </span>
        </div>

        <svg viewBox="0 0 680 272" className="block w-full" role="img" aria-label="Wall height chart comparing feet and inches on the left with centimetres on the right">
          <rect x="16" y="10" width="648" height="252" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />

          {/* Wall chart vertical strip */}
          <rect x="276" y={chartTop - 8} width="128" height={chartBottom - chartTop + 16} rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.8" />
          <line x1="340" y1={chartTop - 8} x2="340" y2={chartBottom + 8} stroke="#fde68a" strokeWidth="1.5" />

          <text x="262" y="20" textAnchor="end" fontSize="10.5" fontWeight="800" fill="#0f766e">
            ft / in
          </text>
          <text x="418" y="20" textAnchor="start" fontSize="10.5" fontWeight="800" fill="#b45309">
            cm (exact)
          </text>

          {/* Left side: every inch tick + major ft/in labels */}
          {Array.from({ length: maxIn - minIn + 1 }, (_, i) => {
            const val = minIn + i;
            const y = yForIn(val);
            const isFt = val % 12 === 0;
            const isHalf = val % 6 === 0;
            return (
              <line
                key={val}
                x1="276"
                y1={y}
                x2={isFt ? '302' : isHalf ? '294' : '286'}
                y2={y}
                stroke={isFt ? '#0f766e' : '#94a3b8'}
                strokeWidth={isFt ? 2 : 1}
              />
            );
          })}
          {majorFtIn.map((val) => {
            const y = yForIn(val);
            const f = Math.floor(val / 12);
            const r = val % 12;
            return (
              <text key={val} x="264" y={y + 3.5} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0f766e" fontFamily="ui-monospace, monospace">
                {r === 0 ? `${f} ft` : `${f} ft ${r} in`}
              </text>
            );
          })}

          {/* Right side: exact cm ticks */}
          {cmTicks.map((cm) => {
            const eqIn = cm / 2.54;
            const y = yForIn(eqIn);
            return (
              <g key={cm}>
                <line x1="378" y1={y} x2="404" y2={y} stroke="#b45309" strokeWidth="1.8" />
                <text x="416" y={y + 3.5} textAnchor="start" fontSize="10.5" fontWeight="700" fill="#92400e" fontFamily="ui-monospace, monospace">
                  {cm} cm
                </text>
              </g>
            );
          })}

          {/* Active exact horizontal marker */}
          <line x1="202" y1={activeY} x2="480" y2={activeY} stroke="#0f766e" strokeWidth="2.8" />
          <polygon points={`274,${activeY} 262,${activeY - 6} 262,${activeY + 6}`} fill="#0f766e" />
          <polygon points={`406,${activeY} 418,${activeY - 6} 418,${activeY + 6}`} fill="#0f766e" />

          {/* Optional textbook approx comparison dashed line */}
          {mode === 'approx' && (
            <g>
              <line x1="276" y1={approxY} x2="480" y2={approxY} stroke="#d97706" strokeWidth="2.2" strokeDasharray="5 3" />
              <circle cx="404" cy={approxY} r="4.5" fill="#d97706" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          )}

          {/* Side readout cards */}
          <rect x="34" y="96" width="160" height="80" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="1.5" />
          <text x="114" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
            Feet &amp; Inches
          </text>
          <text x="114" y="142" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
            {ft} ft {remIn} in
          </text>
          <text x="114" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569" fontFamily="ui-monospace, monospace">
            ({ft}×12) + {remIn} = {inches} in
          </text>

          <rect x="484" y={mode === 'approx' ? '44' : '96'} width="156" height="80" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="1.5" />
          <text x="562" y={mode === 'approx' ? '66' : '118'} textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
            Exact Centimetres
          </text>
          <text x="562" y={mode === 'approx' ? '90' : '142'} textAnchor="middle" fontSize="17" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
            {formatHundredthsCm(exactCmHundredths)}
          </text>
          <text x="562" y={mode === 'approx' ? '110' : '162'} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569" fontFamily="ui-monospace, monospace">
            {inches} × 2.54 cm
          </text>

          {mode === 'approx' && (
            <g>
              <rect x="484" y="140" width="156" height="80" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" strokeDasharray="5 3" />
              <text x="562" y="162" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400e">
                Textbook Approx. (≈)
              </text>
              <text x="562" y="186" textAnchor="middle" fontSize="17" fontWeight="800" fill="#b45309" fontFamily="ui-monospace, monospace">
                ≈ {formatTenthsCm(approxCmTenths)}
              </text>
              <text x="562" y="206" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#92400e" fontFamily="ui-monospace, monospace">
                {ft}×30 + {remIn}×2.5 cm
              </text>
            </g>
          )}
        </svg>

        <div className="mt-3">
          <SliderControl
            label="Height"
            value={inches}
            min={minIn}
            max={maxIn}
            step={1}
            onChange={(val) => {
              setTrapOpen(false);
              setInches(val);
            }}
            displayValue={`${ft} ft ${remIn} in`}
          />
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
          <Pill active={mode === 'exact'} onClick={() => setMode('exact')}>
            Exact (2.54 cm/in)
          </Pill>
          <Pill active={mode === 'approx'} onClick={() => setMode('approx')}>
            Textbook Approx (≈)
          </Pill>
          <Pill
            active={trapOpen}
            onClick={() => setTrapOpen((v) => !v)}
            className={trapOpen ? '!border-amber-600 !bg-amber-600 !text-white' : '!border-amber-300 !bg-amber-50 !text-amber-900'}
          >
            4 ft 2 in = 42 in?
          </Pill>
        </div>

        <div className="mt-2.5">
          {trapOpen ? (
            <CoachTip tone="oops">
              1 ft = <strong>12 in</strong> → 4 ft 2 in = <strong>50 in</strong> (127 cm exact).
            </CoachTip>
          ) : mode === 'approx' ? (
            <CoachTip tone="info" title="Approx.">
              ≈ <strong>{formatTenthsCm(approxCmTenths)}</strong> (Exact: {formatHundredthsCm(exactCmHundredths)})
            </CoachTip>
          ) : inches === 50 ? (
            <CoachTip tone="aha" title="Exact">
              4 ft 2 in = 50 in = <strong>127 cm</strong>
            </CoachTip>
          ) : null}
        </div>
      </Scene>
    </LabShell>
  );
}

const KID_BY_ID = Object.fromEntries(KID_HEIGHTS.map((k) => [k.id, k]));
const SCRAMBLED_IDS = ['k1', 'k3', 'k2']; // Asha (56 in), Meera (60 in), Kabir (50 in)
const SORTED_IDS = ['k2', 'k1', 'k3'];    // Kabir (50 in), Asha (56 in), Meera (60 in)

function toInches(k) {
  return k.ft * 12 + k.inch;
}

function SortKidsTab() {
  const [order, setOrder] = useState(SCRAMBLED_IDS);
  const [selectedIdx, setSelectedIdx] = useState(null);

  const isSorted = order.every((id, idx) => id === SORTED_IDS[idx]);
  const floorY = 198;
  const pxPerIn = 2.65;
  const slotsX = [175, 340, 505];

  function handlePick(idx) {
    if (selectedIdx === null) {
      setSelectedIdx(idx);
      return;
    }
    if (selectedIdx === idx) {
      setSelectedIdx(null);
      return;
    }
    setOrder((prev) => {
      const next = [...prev];
      [next[selectedIdx], next[idx]] = [next[idx], next[selectedIdx]];
      return next;
    });
    setSelectedIdx(null);
  }

  function reset() {
    setOrder(SCRAMBLED_IDS);
    setSelectedIdx(null);
  }

  return (
    <LabShell note="Simulated data">
      <Scene className="p-3 sm:p-4">
        <svg viewBox="0 0 680 246" className="block w-full" role="img" aria-label="Three kids standing on one floor line ready to be sorted from shortest to tallest">
          <rect x="16" y="10" width="648" height="226" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />

          {/* Faint height guide lines */}
          {[50, 56, 60].map((inches) => {
            const gy = floorY - inches * pxPerIn;
            return (
              <g key={inches}>
                <line x1="68" y1={gy} x2="626" y2={gy} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" />
                <text x="58" y={gy + 3.5} textAnchor="end" fontSize="9.5" fontWeight="700" fill="#64748b" fontFamily="ui-monospace, monospace">
                  {inches} in
                </text>
              </g>
            );
          })}

          {/* ONE shared floor line */}
          <line x1="58" y1={floorY} x2="626" y2={floorY} stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />

          {order.map((id, idx) => {
            const kid = KID_BY_ID[id];
            const totalIn = toInches(kid);
            const figH = totalIn * pxPerIn;
            const cx = slotsX[idx];
            const isSelected = selectedIdx === idx;
            return (
              <g
                key={id}
                onClick={() => handlePick(idx)}
                style={{ cursor: 'pointer' }}
                role="button"
                aria-label={`${kid.name}, ${kid.ft} ft ${kid.inch} in (${totalIn} in)`}
              >
                {/* Generous touch target & selection frame */}
                <rect
                  x={cx - 60}
                  y="24"
                  width="120"
                  height={floorY - 24 + 34}
                  rx="12"
                  fill={isSelected ? '#ccfbf1' : 'transparent'}
                  stroke={isSelected ? '#0f766e' : isSorted ? '#10b981' : 'transparent'}
                  strokeWidth={isSelected ? 2.5 : 1.5}
                  strokeDasharray={isSelected ? '5 3' : undefined}
                  opacity={isSelected ? 0.55 : 0.7}
                />

                <KidFigure
                  x={cx}
                  y={floorY}
                  height={figH}
                  shirt={kid.color}
                  label={`${kid.name} ${kid.ft} ft ${kid.inch} in`}
                />

                <text x={cx} y={floorY + 18} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">
                  {kid.name}
                </text>
                <text x={cx} y={floorY + 32} textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569" fontFamily="ui-monospace, monospace">
                  {kid.ft} ft {kid.inch} in ({totalIn} in)
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {order.map((id, idx) => {
            const kid = KID_BY_ID[id];
            return (
              <Pill key={id} active={selectedIdx === idx} onClick={() => handlePick(idx)}>
                {idx + 1}. {kid.name} ({toInches(kid)} in)
              </Pill>
            );
          })}
          <Pill active={false} onClick={reset}>
            <span className="inline-flex items-center gap-1">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset Scramble
            </span>
          </Pill>
        </div>

        {isSorted && (
          <div className="mt-2.5">
            <CoachTip tone="aha">
              <strong>Kabir (50 in) &lt; Asha (56 in) &lt; Meera (60 in)</strong>
            </CoachTip>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}

const SIGNS = ['+', '−', '×', '÷'];

function cloneClues() {
  return SIGN_GRID_CLUES.map((row) => [...row]);
}

function getConflicts(grid) {
  const cells = new Set();
  const messages = [];

  for (let r = 0; r < 4; r += 1) {
    const seen = {};
    for (let c = 0; c < 4; c += 1) {
      const val = grid[r][c];
      if (!val) continue;
      if (seen[val] !== undefined) {
        cells.add(`${r},${seen[val]}`);
        cells.add(`${r},${c}`);
        messages.push(`Row ${r + 1} repeats "${val}"`);
      } else {
        seen[val] = c;
      }
    }
  }

  for (let c = 0; c < 4; c += 1) {
    const seen = {};
    for (let r = 0; r < 4; r += 1) {
      const val = grid[r][c];
      if (!val) continue;
      if (seen[val] !== undefined) {
        cells.add(`${seen[val]},${c}`);
        cells.add(`${r},${c}`);
        messages.push(`Column ${c + 1} repeats "${val}"`);
      } else {
        seen[val] = r;
      }
    }
  }

  return { cells, messages: Array.from(new Set(messages)) };
}

function SignGridTab() {
  const [grid, setGrid] = useState(cloneClues);
  const [brush, setBrush] = useState('+');
  const [feedback, setFeedback] = useState(null);

  const { cells: conflictCells, messages: conflictMessages } = getConflicts(grid);
  const filledCount = grid.flat().filter(Boolean).length;
  const isSolved = filledCount === 16 && conflictCells.size === 0;

  function handleCell(r, c) {
    if (SIGN_GRID_CLUES[r][c] !== null) return;
    setFeedback(null);
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      next[r][c] = brush === 'erase' ? null : brush;
      return next;
    });
  }

  function checkGrid() {
    if (isSolved) {
      setFeedback({ tone: 'aha', text: 'Solved!' });
    } else if (conflictCells.size > 0) {
      setFeedback({
        tone: 'oops',
        text: conflictMessages.slice(0, 2).join('; '),
      });
    } else {
      setFeedback({
        tone: 'info',
        text: `${16 - filledCount} empty`,
      });
    }
  }

  function showSolution() {
    setGrid(SIGN_GRID_SOLUTION.map((row) => [...row]));
    setFeedback(null);
  }

  function reset() {
    setGrid(cloneClues());
    setFeedback(null);
  }

  return (
    <LabShell note="p. 69: 1 per row & col">
      <Scene className="p-3 sm:p-4">
        {/* Brush palette */}
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-bold text-slate-600">Brush:</span>
          {SIGNS.map((sign) => (
            <button
              key={sign}
              type="button"
              onClick={() => setBrush(sign)}
              className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-2 text-lg font-extrabold transition-all ${
                brush === sign
                  ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50'
              }`}
              aria-label={`Select ${sign} brush`}
              aria-pressed={brush === sign}
            >
              {sign}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setBrush('erase')}
            className={`inline-flex h-11 cursor-pointer items-center gap-1 rounded-xl border-2 px-3 text-xs font-bold transition-all ${
              brush === 'erase'
                ? 'border-slate-700 bg-slate-700 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
            aria-pressed={brush === 'erase'}
          >
            <Eraser className="h-4 w-4" aria-hidden="true" /> Erase
          </button>
        </div>

        {/* 4×4 Interactive Sign Grid */}
        <div className="mx-auto grid max-w-[292px] grid-cols-4 gap-2 rounded-2xl border-2 border-slate-300 bg-slate-100 p-2.5 sm:max-w-[320px]">
          {grid.map((row, r) =>
            row.map((val, c) => {
              const locked = SIGN_GRID_CLUES[r][c] !== null;
              const isDup = conflictCells.has(`${r},${c}`);
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  disabled={locked}
                  onClick={() => handleCell(r, c)}
                  aria-label={`Row ${r + 1} Column ${c + 1}${locked ? ' locked clue' : ''} ${val || 'empty'}${isDup ? ' duplicate conflict' : ''}`}
                  className={`relative flex h-15 w-full flex-col items-center justify-center rounded-xl text-2xl font-extrabold transition-all sm:h-16 ${
                    locked
                      ? 'cursor-not-allowed border-2 border-slate-300 bg-slate-200/90 text-slate-800'
                      : isDup
                      ? 'cursor-pointer border-2 border-dashed border-amber-500 bg-amber-50 text-amber-950'
                      : val
                      ? 'cursor-pointer border-2 border-teal-300 bg-teal-50/70 text-teal-900 hover:border-teal-500'
                      : 'cursor-pointer border-2 border-slate-200 bg-white text-slate-400 hover:border-teal-400 hover:bg-teal-50/40'
                  }`}
                >
                  <span>{val || '·'}</span>
                  {locked && (
                    <span className="absolute bottom-1 text-[9px] font-bold uppercase tracking-wide text-slate-500">
                      Clue
                    </span>
                  )}
                  {isDup && !locked && (
                    <span className="absolute bottom-0.5 inline-flex items-center gap-0.5 rounded bg-amber-200/90 px-1 text-[8.5px] font-extrabold text-amber-950">
                      <AlertTriangle className="h-2.5 w-2.5" aria-hidden="true" /> Dup
                    </span>
                  )}
                  {isDup && locked && (
                    <span className="absolute top-0.5 right-0.5 inline-flex items-center rounded bg-amber-200/90 p-0.5 text-amber-950" title="Duplicate with another cell">
                      <AlertTriangle className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            }),
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <Pill active={isSolved} onClick={checkGrid}>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Check Grid
            </span>
          </Pill>
          <Pill active={false} onClick={showSolution}>
            <span className="inline-flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Show Solution
            </span>
          </Pill>
          <Pill active={false} onClick={reset}>
            <span className="inline-flex items-center gap-1">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
            </span>
          </Pill>
        </div>

        {(conflictCells.size > 0 || isSolved || feedback) && (
          <div className="mt-2.5">
            {conflictCells.size > 0 ? (
              <CoachTip tone="oops" title="Duplicate">
                {conflictMessages.slice(0, 3).join(' · ')}
              </CoachTip>
            ) : isSolved ? (
              <CoachTip tone="aha">
                Solved — 1 per row &amp; col.
              </CoachTip>
            ) : (
              <CoachTip tone={feedback.tone}>{feedback.text}</CoachTip>
            )}
          </div>
        )}
      </Scene>
    </LabShell>
  );
}

export default function S06HeightSignGridSim() {
  const [tab, setTab] = useState('stack');

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Height estimator and sign grid tabs">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'stack' && <StackEstimatorTab />}
      {tab === 'chart' && <HeightChartTab />}
      {tab === 'sort' && <SortKidsTab />}
      {tab === 'grid' && <SignGridTab />}
    </div>
  );
}
