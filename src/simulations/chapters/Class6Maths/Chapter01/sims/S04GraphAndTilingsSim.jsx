import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SequenceStrip, StepperControl } from './MathUI';

const SUB_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
const sub = (k) => String(k).split('').map((d) => SUB_DIGITS[Number(d)]).join('');

const MODES = [
  { id: 'graph', label: 'Complete Graph Kₙ', minN: 2, maxN: 8, defN: 5 },
  { id: 'triangles', label: 'Stacked Triangles', minN: 1, maxN: 6, defN: 4 },
  { id: 'squares', label: 'Stacked Squares', minN: 1, maxN: 6, defN: 4 },
];

export function S04GraphAndTilingsSim() {
  const [mode, setMode] = useState('graph');
  const [n, setN] = useState(5);
  const [highlightNew, setHighlightNew] = useState(true);
  const [hoveredVertex, setHoveredVertex] = useState(null);
  const [lockedVertex, setLockedVertex] = useState(null);

  const meta = MODES.find((m) => m.id === mode);
  const clampedN = Math.max(meta.minN, Math.min(n, meta.maxN));
  const validLocked = lockedVertex !== null && lockedVertex < clampedN ? lockedVertex : null;
  const activeVertex = hoveredVertex !== null ? hoveredVertex : validLocked;

  function handleModeChange(nextId) {
    const nextMeta = MODES.find((m) => m.id === nextId);
    setMode(nextId);
    setN(nextMeta.defN);
    setHoveredVertex(null);
    setLockedVertex(null);
  }

  const sequence = useMemo(() => {
    const out = [];
    if (mode === 'graph') {
      for (let k = 2; k <= 8; k += 1) out.push((k * (k - 1)) / 2);
    } else {
      for (let k = 1; k <= 6; k += 1) out.push(k * k);
    }
    return out;
  }, [mode]);

  const noteText = useMemo(() => {
    if (mode === 'graph') {
      const edges = (clampedN * (clampedN - 1)) / 2;
      const sumTerms = Array.from({ length: clampedN - 1 }, (_, i) => i + 1).join(' + ');
      return `K${sub(clampedN)} has ${edges} ${edges === 1 ? 'edge' : 'edges'} (${sumTerms || 0} = T${sub(clampedN - 1)}). Adding vertex ${clampedN} connects to all ${clampedN - 1} existing vertices.`;
    }
    if (mode === 'triangles') {
      if (clampedN === 1) {
        return 'Stage 1: 1 unit triangle (1² = 1). Add row 2 (+3 triangles) to build the next square.';
      }
      const rowCounts = Array.from({ length: clampedN }, (_, r) => 2 * r + 1).join(' + ');
      return `${rowCounts} = ${clampedN}² = ${clampedN * clampedN} unit triangles. Row ${clampedN} adds ${clampedN} upright + ${clampedN - 1} inverted = ${2 * clampedN - 1} triangles.`;
    }
    if (clampedN === 1) {
      return 'Stage 1: 1 × 1 = 1 unit square. Base unit = 1.';
    }
    return `${clampedN} × ${clampedN} = ${clampedN * clampedN} unit squares. Adding an outer layer increases total squares by ${2 * clampedN - 1}.`;
  }, [mode, clampedN]);

  const vertices = useMemo(() => {
    if (mode !== 'graph') return [];
    const cx = 235;
    const cy = 152;
    const radius = 104;
    return Array.from({ length: clampedN }, (_, i) => {
      const theta = -Math.PI / 2 + (i * 2 * Math.PI) / clampedN;
      return {
        idx: i,
        x: cx + radius * Math.cos(theta),
        y: cy + radius * Math.sin(theta),
      };
    });
  }, [mode, clampedN]);

  return (
    <LabShell
      question="How do complete graphs, stacked triangles, and stacked squares generate triangular and square numbers?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        {MODES.map((m) => (
          <Pill key={m.id} active={mode === m.id} onClick={() => handleModeChange(m.id)}>
            {m.label}
          </Pill>
        ))}
        <StepperControl
          label={mode === 'graph' ? 'Vertices' : 'Layers'}
          value={clampedN}
          min={meta.minN}
          max={meta.maxN}
          onChange={setN}
        />
        <Pill active={highlightNew} onClick={() => setHighlightNew((v) => !v)}>
          Highlight New Increment
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 680 305" className="mx-auto block h-auto max-h-[305px] w-full">
          {mode === 'graph' && (
            <g>
              {vertices.map((v1, i) =>
                vertices.slice(i + 1).map((v2) => {
                  const touchesActive =
                    activeVertex !== null && (v1.idx === activeVertex || v2.idx === activeVertex);
                  const touchesNewest =
                    activeVertex === null &&
                    highlightNew &&
                    clampedN > 2 &&
                    v2.idx === clampedN - 1;
                  const active = touchesActive || touchesNewest;
                  const dimmed = activeVertex !== null && !touchesActive;

                  return (
                    <line
                      key={`${v1.idx}-${v2.idx}`}
                      x1={v1.x}
                      y1={v1.y}
                      x2={v2.x}
                      y2={v2.y}
                      stroke={active ? '#d97706' : '#0f766e'}
                      strokeWidth={active ? 2.4 : 1.6}
                      strokeOpacity={dimmed ? 0.18 : active ? 0.95 : 0.65}
                    />
                  );
                })
              )}

              {vertices.map((v) => {
                const isNewest = highlightNew && clampedN > 2 && v.idx === clampedN - 1;
                const isFocused = activeVertex === v.idx;
                const isLocked = validLocked === v.idx;
                return (
                  <g
                    key={v.idx}
                    onMouseEnter={() => setHoveredVertex(v.idx)}
                    onMouseLeave={() => setHoveredVertex(null)}
                    onClick={() => setLockedVertex((prev) => (prev === v.idx ? null : v.idx))}
                    className="cursor-pointer"
                  >
                    {isLocked && (
                      <circle
                        cx={v.x}
                        cy={v.y}
                        r={18}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        strokeDasharray="3 2"
                      />
                    )}
                    <circle
                      cx={v.x}
                      cy={v.y}
                      r={isFocused ? 15 : 13}
                      fill={isNewest || isFocused ? '#d97706' : '#0f766e'}
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                    <text
                      x={v.x}
                      y={v.y + 4}
                      textAnchor="middle"
                      className="pointer-events-none fill-white font-mono text-[11px] font-bold"
                    >
                      {v.idx + 1}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {mode === 'triangles' && (
            <g>
              {(() => {
                const s = Math.min(62, 240 / clampedN);
                const h = (s * Math.sqrt(3)) / 2;
                const cx = 235;
                const topY = 152 - (clampedN * h) / 2;
                const polys = [];

                for (let r = 0; r < clampedN; r += 1) {
                  const rowTop = topY + r * h;
                  const rowBot = rowTop + h;
                  const rowLeft = cx - ((r + 1) * s) / 2;
                  const isNewRow = highlightNew && clampedN > 1 && r === clampedN - 1;

                  // Upright triangles (r + 1)
                  for (let k = 0; k <= r; k += 1) {
                    const ax = rowLeft + (k + 0.5) * s;
                    const bx = rowLeft + k * s;
                    const cxPt = rowLeft + (k + 1) * s;
                    polys.push(
                      <polygon
                        key={`up-${r}-${k}`}
                        points={`${ax.toFixed(1)},${rowTop.toFixed(1)} ${bx.toFixed(1)},${rowBot.toFixed(1)} ${cxPt.toFixed(1)},${rowBot.toFixed(1)}`}
                        fill={isNewRow ? '#d97706' : '#0f766e'}
                        stroke="#ffffff"
                        strokeWidth={1.5}
                      />
                    );
                  }

                  // Inverted triangles (r)
                  for (let k = 0; k < r; k += 1) {
                    const ax = rowLeft + (k + 0.5) * s;
                    const bx = rowLeft + (k + 1.5) * s;
                    const apexX = rowLeft + (k + 1) * s;
                    polys.push(
                      <polygon
                        key={`dn-${r}-${k}`}
                        points={`${ax.toFixed(1)},${rowTop.toFixed(1)} ${bx.toFixed(1)},${rowTop.toFixed(1)} ${apexX.toFixed(1)},${rowBot.toFixed(1)}`}
                        fill={isNewRow ? '#fbbf24' : '#5eead4'}
                        stroke="#ffffff"
                        strokeWidth={1.5}
                      />
                    );
                  }

                  polys.push(
                    <text
                      key={`lbl-${r}`}
                      x={cx + (clampedN * s) / 2 + 16}
                      y={(rowTop + rowBot) / 2 + 4}
                      className={`font-mono text-[11px] font-bold ${isNewRow ? 'fill-amber-700' : 'fill-slate-400'}`}
                    >
                      row {r + 1}: {2 * r + 1}
                    </text>
                  );
                }
                return polys;
              })()}
            </g>
          )}

          {mode === 'squares' && (
            <g>
              {Array.from({ length: clampedN }, (_, r) =>
                Array.from({ length: clampedN }, (_, c) => {
                  const tile = Math.min(36, 210 / clampedN);
                  const gap = 3;
                  const span = clampedN * tile + (clampedN - 1) * gap;
                  const x = 235 - span / 2 + c * (tile + gap);
                  const y = 152 - span / 2 + r * (tile + gap);
                  const isNew = highlightNew && clampedN > 1 && (r === clampedN - 1 || c === clampedN - 1);
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={x}
                      y={y}
                      width={tile}
                      height={tile}
                      rx={5}
                      fill={isNew ? '#f59e0b' : '#0f766e'}
                      stroke="#ffffff"
                      strokeWidth={1.2}
                    />
                  );
                })
              )}
            </g>
          )}

          {/* Summary Card */}
          <g transform="translate(450, 56)">
            <rect x={0} y={0} width={206} height={192} rx={16} fill="#ffffff" stroke="#e2e8f0" />
            <text x={18} y={32} className="fill-slate-400 text-[11px] font-bold uppercase tracking-wider">
              {mode === 'graph' ? `K${sub(clampedN)} Edges` : `${clampedN}×${clampedN} Total`}
            </text>
            <text x={18} y={84} className="fill-teal-800 font-mono text-[42px] font-extrabold">
              {mode === 'graph' ? (clampedN * (clampedN - 1)) / 2 : clampedN * clampedN}
            </text>
            <line x1={18} y1={104} x2={188} y2={104} stroke="#e2e8f0" />
            <text x={18} y={130} className="fill-amber-700 font-mono text-[13px] font-bold">
              {mode === 'graph'
                ? clampedN > 2
                  ? `node ${clampedN}: +${clampedN - 1} edges`
                  : '1 edge connects 2 nodes'
                : clampedN > 1
                  ? `+${2 * clampedN - 1} newest units`
                  : 'Base unit = 1'}
            </text>
            <text x={18} y={158} className="fill-slate-500 text-[12px] font-medium">
              {mode === 'graph' && 'Each node touches n−1'}
              {mode === 'triangles' && 'Sum of first n odds = n²'}
              {mode === 'squares' && 'Grid size n × n = n²'}
            </text>
          </g>
        </svg>
      </Scene>

      <SequenceStrip
        terms={sequence}
        activeIndex={mode === 'graph' ? clampedN - 2 : clampedN - 1}
        prefix={mode === 'graph' ? 'K' : 'n'}
        startIndex={mode === 'graph' ? 2 : 1}
        formatLabel={mode === 'graph' ? (k) => `K${sub(k)}:` : undefined}
      />
    </LabShell>
  );
}
