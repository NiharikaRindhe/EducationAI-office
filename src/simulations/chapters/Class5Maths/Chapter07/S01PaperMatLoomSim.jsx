import { useState } from 'react';
import { Check, Copy, Eye, Lightbulb, Palette, Scissors, Sparkles, Trash2 } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch07Art';
import { buildWeaveRow, WEAVE_RECIPES } from './ch07Configs';

const TABS = [
  { id: 'weave', label: 'Weave Mat' },
  { id: 'decode', label: 'Decode a Mat' },
  { id: 'grid', label: 'Grid Pattern' },
];

const DECODE_RECIPES = WEAVE_RECIPES.filter((r) => r.id === 'twoOne' || r.id === 'fourRow');

const GRID_PALETTES = [
  { id: 'tealAmber', name: 'Teal & Amber', vFill: '#0f766e', vEdge: '#115e59', hFill: '#f59e0b', hEdge: '#b45309', textO: '#451a03', textU: '#f0fdfa' },
  { id: 'plumMint', name: 'Plum & Mint', vFill: '#6d28d9', vEdge: '#5b21b6', hFill: '#34d399', hEdge: '#047857', textO: '#064e3b', textU: '#f5f3ff' },
  { id: 'kraft', name: 'Single-Colour', vFill: '#d9a46c', vEdge: '#9a6835', hFill: '#d9a46c', hEdge: '#9a6835', textO: '#451a03', textU: '#451a03' },
];

const GRID_TARGET = Array.from({ length: 6 }, (_, r) =>
  Array.from({ length: 6 }, (_, c) => (r + c) % 3 < 2)
);

function makeMatrix(recipeId, rows, cols) {
  return Array.from({ length: rows }, (_, r) => buildWeaveRow(recipeId, r, cols));
}

function makeEmptyMatrix(rows, cols) {
  return Array.from({ length: rows }, () => Array(cols).fill(false));
}

function findMismatches(actual, target) {
  const wrong = new Set();
  for (let r = 0; r < target.length; r++) {
    for (let c = 0; c < target[r].length; c++) {
      if (actual[r][c] !== target[r][c]) wrong.add(`${r}:${c}`);
    }
  }
  return wrong;
}

function formatRowHint(recipeId, rowIndex) {
  if (recipeId === 'alt') {
    return rowIndex % 2 === 0
      ? `Row ${rowIndex + 1}: 1 Under, 1 Over, repeating`
      : `Row ${rowIndex + 1}: 1 Over, 1 Under, repeating`;
  }
  if (recipeId === 'twoOne') {
    return rowIndex % 2 === 0
      ? `Row ${rowIndex + 1}: 2 Over, 1 Under, repeating`
      : `Row ${rowIndex + 1}: 2 Under, 1 Over, repeating`;
  }
  const r4 = rowIndex % 4;
  if (r4 === 0) return `Row ${rowIndex + 1}: 2 Over, 1 Under, repeating`;
  if (r4 === 1) return `Row ${rowIndex + 1}: starter 1 Under (Col 1), then 3 Over, 3 Under`;
  if (r4 === 2) return `Row ${rowIndex + 1}: 2 Under, 1 Over, repeating`;
  return `Row ${rowIndex + 1}: starter 1 Over (Col 1), then 3 Under, 3 Over`;
}

function WeaveCrossing({
  x,
  y,
  cellW,
  cellH,
  vThick,
  hThick,
  isOver,
  vColor,
  vStroke,
  hColor,
  hStroke,
  wrong,
  highlightStarter,
  singleColor,
  interactive,
  label,
  onToggle,
}) {
  const cx = x + cellW / 2;
  const cy = y + cellH / 2;
  const vx = cx - vThick / 2;
  const hy = cy - hThick / 2;

  const badgeFill = singleColor ? '#fef3c7' : isOver ? '#ffffff' : '#ffffff';
  const badgeStroke = isOver ? (singleColor ? '#78350f' : hStroke) : singleColor ? '#78350f' : vStroke;
  const badgeText = isOver ? (singleColor ? '#78350f' : hStroke) : singleColor ? '#78350f' : vStroke;

  function handleKeyDown(e) {
    if (interactive && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onToggle();
    }
  }

  return (
    <g
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={label}
      onClick={interactive ? onToggle : undefined}
      onKeyDown={handleKeyDown}
      className={interactive ? 'cursor-pointer focus:outline-none' : undefined}
    >
      {/* Generous hit target */}
      <rect x={x} y={y} width={cellW} height={cellH} fill="transparent" />

      {isOver ? (
        <>
          {/* Vertical strip underneath */}
          <rect x={vx} y={y} width={vThick} height={cellH} fill={vColor} stroke={vStroke} strokeWidth="0.8" />
          {/* Cast shadow from horizontal strip onto vertical strip */}
          <rect x={vx} y={hy - 3} width={vThick} height={3} fill="#0f172a" opacity="0.18" />
          <rect x={vx} y={hy + hThick} width={vThick} height={3} fill="#0f172a" opacity="0.22" />
          {/* Horizontal strip ON TOP */}
          <rect x={x} y={hy} width={cellW} height={hThick} fill={hColor} stroke={hStroke} strokeWidth="1" />
          <rect x={x} y={hy + 1.5} width={cellW} height={3} fill="#ffffff" opacity="0.28" />
        </>
      ) : (
        <>
          {/* Horizontal strip underneath */}
          <rect x={x} y={hy} width={cellW} height={hThick} fill={hColor} stroke={hStroke} strokeWidth="0.8" />
          {/* Cast shadow from vertical strip onto horizontal strip */}
          <rect x={vx - 3} y={hy} width={3} height={hThick} fill="#0f172a" opacity="0.18" />
          <rect x={vx + vThick} y={hy} width={3} height={hThick} fill="#0f172a" opacity="0.22" />
          {/* Vertical strip ON TOP */}
          <rect x={vx} y={y} width={vThick} height={cellH} fill={vColor} stroke={vStroke} strokeWidth="1" />
          <rect x={vx + 1.5} y={y} width={3} height={cellH} fill="#ffffff" opacity="0.26" />
        </>
      )}

      {/* O / U label badge (never colour alone) */}
      <rect
        x={cx - 8}
        y={cy - 7.5}
        width={16}
        height={15}
        rx="4"
        fill={badgeFill}
        fillOpacity={singleColor ? 0.96 : 0.86}
        stroke={badgeStroke}
        strokeWidth={isOver ? '1.1' : '0.9'}
        strokeDasharray={isOver ? undefined : '2.2 1.5'}
      />
      <text
        x={cx}
        y={cy + 3.5}
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="800"
        fill={badgeText}
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        {isOver ? 'O' : 'U'}
      </text>

      {highlightStarter && (
        <>
          <rect
            x={x + 2}
            y={y + 2}
            width={cellW - 4}
            height={cellH - 4}
            rx="5"
            fill="none"
            stroke="#d97706"
            strokeWidth="2.2"
            strokeDasharray="4 2.5"
            style={{ pointerEvents: 'none' }}
          />
          <circle cx={x + cellW - 7} cy={y + 7} r="5.5" fill="#f59e0b" />
          <text
            x={x + cellW - 7}
            y={y + 10.2}
            textAnchor="middle"
            fontSize="8"
            fontWeight="900"
            fill="#451a03"
            style={{ pointerEvents: 'none' }}
          >
            *
          </text>
        </>
      )}

      {wrong && (
        <rect
          x={x + 1.5}
          y={y + 1.5}
          width={cellW - 3}
          height={cellH - 3}
          rx="5"
          fill="#f59e0b"
          fillOpacity="0.16"
          stroke="#b45309"
          strokeWidth="2.4"
          strokeDasharray="5 3"
          style={{ pointerEvents: 'none' }}
        />
      )}
    </g>
  );
}

function FoldAndCutPreview() {
  return (
    <svg viewBox="0 0 640 310" className="mx-auto block w-full max-w-[640px]" role="img" aria-label="Fold and cut preview for 30 by 20 cm paper mat">
      {/* Step 1: Fold in half */}
      <g transform="translate(26, 34)">
        <rect x="0" y="0" width="166" height="122" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <line x1="0" y1="61" x2="166" y2="61" stroke="#b45309" strokeWidth="2" strokeDasharray="6 4" />
        <text x="83" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">30 × 20 cm sheet</text>
        <text x="83" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">Fold along middle</text>
        <path d="M 142 96 Q 152 62 142 30" fill="none" stroke="#0f766e" strokeWidth="2.2" />
        <polygon points="142,26 137,35 147,35" fill="#0f766e" />
        <text x="83" y="146" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">1. Fold in Half</text>
      </g>

      {/* Arrow */}
      <path d="M 202 95 L 222 95" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="227,95 219,90 219,100" fill="#64748b" />

      {/* Step 2: Safe 3 cm margin + snip slits */}
      <g transform="translate(236, 34)">
        <rect x="0" y="18" width="168" height="90" rx="6" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
        {/* Safe uncut margin strip */}
        <rect x="1" y="19" width="166" height="24" rx="5" fill="#a7f3d0" fillOpacity="0.7" />
        <line x1="0" y1="43" x2="168" y2="43" stroke="#047857" strokeWidth="2" strokeDasharray="5 3" />
        <text x="84" y="34.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#065f46">STOP! 3 cm uncut</text>

        {/* 7 slit cuts creating 8 strips */}
        {[1, 2, 3, 4, 5, 6, 7].map((i) => {
          const sx = 16 + i * 19;
          return (
            <line
              key={i}
              x1={sx}
              y1="108"
              x2={sx}
              y2="45"
              stroke="#be123c"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
          );
        })}
        <text x="84" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9f1239">Folded edge — snip slits here</text>
        <text x="84" y="146" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">2. Mark 3 cm &amp; Snip</text>
      </g>

      {/* Arrow */}
      <path d="M 414 95 L 434 95" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="439,95 431,90 431,100" fill="#64748b" />

      {/* Step 3: Unfold flat loom */}
      <g transform="translate(448, 34)">
        <rect x="0" y="0" width="166" height="122" rx="6" fill="#fef3c7" stroke="#0f766e" strokeWidth="2" />
        <rect x="1" y="1" width="164" height="22" rx="4" fill="#a7f3d0" fillOpacity="0.55" />
        <rect x="1" y="99" width="164" height="22" rx="4" fill="#a7f3d0" fillOpacity="0.55" />
        <line x1="0" y1="23" x2="166" y2="23" stroke="#047857" strokeWidth="1.4" strokeDasharray="4 3" />
        <line x1="0" y1="99" x2="166" y2="99" stroke="#047857" strokeWidth="1.4" strokeDasharray="4 3" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect
            key={i}
            x={16 + i * 17}
            y="23"
            width="14"
            height="76"
            fill="#0d9488"
            fillOpacity="0.22"
            stroke="#0f766e"
            strokeWidth="0.9"
          />
        ))}
        <text x="83" y="15.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065f46">3 cm uncut top</text>
        <text x="83" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065f46">3 cm uncut bottom</text>
        <text x="83" y="146" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">3. Unfold Flat Loom</text>
      </g>

            {/* Friendly summary ribbon */}
      <g transform="translate(80, 214)">
        <rect x="0" y="0" width="480" height="44" rx="12" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1.5" />
        <text x="240" y="27" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f766e">
          7 snips → 8 strips · Leave 3 cm uncut
        </text>
      </g>
    </svg>
  );
}

function WeaveMatTab() {
  const ROWS = 6;
  const COLS = 8;
  const [recipeId, setRecipeId] = useState('alt');
  const [cells, setCells] = useState(() => makeMatrix('alt', ROWS, COLS));
  const [singleColor, setSingleColor] = useState(false);
  const [showFoldCut, setShowFoldCut] = useState(false);
  const [checked, setChecked] = useState(false);

  const recipe = WEAVE_RECIPES.find((r) => r.id === recipeId) || WEAVE_RECIPES[0];
  const target = makeMatrix(recipeId, ROWS, COLS);
  const mismatches = checked ? findMismatches(cells, target) : new Set();

  function selectRecipe(nextId) {
    setRecipeId(nextId);
    setCells(makeMatrix(nextId, ROWS, COLS));
    setChecked(false);
    setShowFoldCut(false);
  }

  function toggleCell(r, c) {
    setCells((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row)));
    setChecked(false);
  }

  function autoWeave() {
    setCells(makeMatrix(recipeId, ROWS, COLS));
    setChecked(false);
    setShowFoldCut(false);
  }

  function clearMat() {
    setCells(makeEmptyMatrix(ROWS, COLS));
    setChecked(false);
    setShowFoldCut(false);
  }

  const vColor = singleColor ? '#d6a46f' : '#0d9488';
  const vStroke = singleColor ? '#8c5a2b' : '#115e59';
  const hColor = singleColor ? '#d6a46f' : '#f59e0b';
  const hStroke = singleColor ? '#8c5a2b' : '#b45309';

  // Exact 30 × 20 cm geometry (1 cm = 14 px -> 420 × 280 px)
  const matX = 110;
  const matY = 48;
  const matW = 420;
  const matH = 280;
  const margin = 42; // 3 cm
  const slitX = matX + margin; // 3 cm side borders -> 24 cm inner width = 336 px
  const slitY = matY + margin; // y = 90
  const cellW = (matW - margin * 2) / COLS; // 42 px
  const cellH = (matH - margin * 2) / ROWS; // 32.67 px

  const tipTone = !checked ? 'info' : mismatches.size === 0 ? 'aha' : 'oops';

  return (
    <div className="flex flex-col gap-3">
      {/* Recipe selector */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {WEAVE_RECIPES.map((r) => (
          <Pill key={r.id} active={recipeId === r.id} onClick={() => selectRecipe(r.id)}>
            {r.label}
            <span className={`ml-1.5 text-[10px] font-medium ${recipeId === r.id ? 'text-teal-100' : 'text-slate-400'}`}>
              {r.pageNote}
            </span>
          </Pill>
        ))}
      </div>

      {/* Main SVG Scene */}
      <Scene className="p-2.5 sm:p-4">
        {showFoldCut ? (
          <FoldAndCutPreview />
        ) : (
          <svg
            viewBox="0 0 640 368"
            className="mx-auto block w-full max-w-[640px]"
            role="img"
            aria-label={`Paper mat loom showing ${recipe.label} over-under weaving pattern`}
          >
            {/* Top 30 cm dimension */}
            <line x1={matX} y1="24" x2={matX + matW} y2="24" stroke="#64748b" strokeWidth="1.4" />
            <line x1={matX} y1="18" x2={matX} y2="30" stroke="#64748b" strokeWidth="1.4" />
            <line x1={matX + matW} y1="18" x2={matX + matW} y2="30" stroke="#64748b" strokeWidth="1.4" />
            <rect x="292" y="12" width="56" height="20" rx="6" fill="#f8fafc" />
            <text x="320" y="26" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#334155">
              30 cm
            </text>

            {/* Left 20 cm dimension */}
            <line x1="38" y1={matY} x2="38" y2={matY + matH} stroke="#64748b" strokeWidth="1.4" />
            <line x1="32" y1={matY} x2="44" y2={matY} stroke="#64748b" strokeWidth="1.4" />
            <line x1="32" y1={matY + matH} x2="44" y2={matY + matH} stroke="#64748b" strokeWidth="1.4" />
            <rect x="14" y="176" width="48" height="22" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
            <text x="38" y="191" textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">
              20 cm
            </text>

            {/* Paper sheet base frame */}
            <rect x={matX} y={matY} width={matW} height={matH} rx="6" fill="#fffbeb" stroke="#d97706" strokeWidth="1.8" />

            {/* Soft side strip overhangs to show continuous paper strips */}
            {Array.from({ length: ROWS }, (_, r) => {
              const cy = slitY + r * cellH + cellH / 2;
              return (
                <g key={`side-${r}`}>
                  <rect x={matX - 10} y={cy - 12} width={margin + 10} height={24} fill={hColor} stroke={hStroke} strokeWidth="0.9" rx="2" />
                  <rect x={matX + matW - margin} y={cy - 12} width={margin + 10} height={24} fill={hColor} stroke={hStroke} strokeWidth="0.9" rx="2" />
                </g>
              );
            })}

            {/* Uncut top & bottom 3 cm margin bands */}
            <rect x={matX + 1} y={matY + 1} width={matW - 2} height={margin - 1} rx="4" fill={singleColor ? '#e2c299' : '#ccfbf1'} fillOpacity="0.88" />
            <rect x={matX + 1} y={matY + matH - margin} width={matW - 2} height={margin - 1} rx="4" fill={singleColor ? '#e2c299' : '#ccfbf1'} fillOpacity="0.88" />

            {/* Dashed 3 cm cut boundary lines */}
            <line x1={matX} y1={slitY} x2={matX + matW} y2={slitY} stroke={singleColor ? '#78350f' : '#0f766e'} strokeWidth="1.8" strokeDasharray="6 4" />
            <line x1={matX} y1={matY + matH - margin} x2={matX + matW} y2={matY + matH - margin} stroke={singleColor ? '#78350f' : '#0f766e'} strokeWidth="1.8" strokeDasharray="6 4" />

            {/* Vertical strip tops/bottoms tucked into uncut margins */}
            {Array.from({ length: COLS }, (_, c) => {
              const cx = slitX + c * cellW + cellW / 2;
              return (
                <g key={`strip-hdr-${c}`}>
                  <rect x={cx - 17} y={slitY - 5} width="34" height="5" fill={vColor} opacity="0.65" />
                  <rect x={cx - 17} y={matY + matH - margin} width="34" height="5" fill={vColor} opacity="0.65" />
                  <text
                    x={cx}
                    y={matY + 25}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill={singleColor ? '#78350f' : '#115e59'}
                  >
                    {c + 1}
                  </text>
                </g>
              );
            })}

            {/* Bottom uncut label */}
            <text
              x={matX + matW / 2}
              y={matY + matH - 17}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={singleColor ? '#78350f' : '#0f766e'}
            >
              3 cm uncut bottom margin
            </text>

            {/* Weaving grid crossings */}
            {cells.map((row, r) =>
              row.map((isOver, c) => (
                <WeaveCrossing
                  key={`${r}-${c}`}
                  x={slitX + c * cellW}
                  y={slitY + r * cellH}
                  cellW={cellW}
                  cellH={cellH}
                  vThick={34}
                  hThick={24}
                  isOver={isOver}
                  vColor={vColor}
                  vStroke={vStroke}
                  hColor={hColor}
                  hStroke={hStroke}
                  singleColor={singleColor}
                  wrong={mismatches.has(`${r}:${c}`)}
                  interactive
                  label={`Row ${r + 1}, Strip ${c + 1}: ${isOver ? 'Over' : 'Under'}. Tap to flip.`}
                  onToggle={() => toggleCell(r, c)}
                />
              ))
            )}

            {/* Left row labels */}
            {Array.from({ length: ROWS }, (_, r) => (
              <text
                key={`rl-${r}`}
                x={matX - 24}
                y={slitY + r * cellH + cellH / 2 + 4}
                textAnchor="end"
                fontSize="11"
                fontWeight="800"
                fill="#475569"
              >
                R{r + 1}
              </text>
            ))}

            {/* Right margin callouts */}
            <g fontSize="10.5" fontWeight="700" fill="#475569">
              <line x1={matX + matW + 18} y1={matY} x2={matX + matW + 18} y2={slitY} stroke="#0f766e" strokeWidth="1.5" />
              <line x1={matX + matW + 14} y1={matY} x2={matX + matW + 22} y2={matY} stroke="#0f766e" strokeWidth="1.5" />
              <line x1={matX + matW + 14} y1={slitY} x2={matX + matW + 22} y2={slitY} stroke="#0f766e" strokeWidth="1.5" />
              <text x={matX + matW + 26} y={matY + 25} fill="#0f766e">3 cm uncut</text>

              <line x1={matX + matW + 18} y1={slitY} x2={matX + matW + 18} y2={matY + matH - margin} stroke="#64748b" strokeWidth="1.3" />
              <text x={matX + matW + 26} y={matY + matH / 2 + 4}>14 cm woven</text>

              <line x1={matX + matW + 18} y1={matY + matH - margin} x2={matX + matW + 18} y2={matY + matH} stroke="#0f766e" strokeWidth="1.5" />
              <line x1={matX + matW + 14} y1={matY + matH - margin} x2={matX + matW + 22} y2={matY + matH - margin} stroke="#0f766e" strokeWidth="1.5" />
              <line x1={matX + matW + 14} y1={matY + matH} x2={matX + matW + 22} y2={matY + matH} stroke="#0f766e" strokeWidth="1.5" />
              <text x={matX + matW + 26} y={matY + matH - 17} fill="#0f766e">3 cm uncut</text>
            </g>

            {/* Legend footer inside SVG */}
            <text x="320" y="352" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
              O = Over · U = Under · Crossings only
            </text>
          </svg>
        )}
      </Scene>

      {/* Primary Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={singleColor} onClick={() => setSingleColor((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Single-Colour View
          </span>
        </Pill>
        <Pill active={checked && mismatches.size === 0} onClick={() => { setShowFoldCut(false); setChecked(true); }}>
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Check Mat
          </span>
        </Pill>
        <Pill onClick={autoWeave}>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Auto-Weave Recipe
          </span>
        </Pill>
        <Pill onClick={clearMat}>
          <span className="inline-flex items-center gap-1.5">
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </span>
        </Pill>
        <Pill active={showFoldCut} onClick={() => setShowFoldCut((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
            Fold &amp; Cut
          </span>
        </Pill>
      </div>

      {(checked || singleColor) && (
        <CoachTip
          tone={tipTone}
          title={
            !checked
              ? 'Crossings only'
              : mismatches.size === 0
              ? 'Match!'
              : `${mismatches.size} mismatch${mismatches.size > 1 ? 'es' : ''}`
          }
        >
          {!checked
            ? 'Same colour — pattern is O/U crossings.'
            : mismatches.size === 0
            ? `Matches ${recipe.label} by O/U crossings.`
            : `Amber boxes differ from ${recipe.label}.`}
        </CoachTip>
      )}
    </div>
  );
}

function MiniWeaveSvg({
  matrix,
  vColor,
  vStroke,
  hColor,
  hStroke,
  wrongSet,
  highlightStarters,
  interactive,
  onToggle,
  ariaLabel,
}) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const padL = 26;
  const padT = 22;
  const cellW = 34;
  const cellH = 34;
  const w = padL + cols * cellW + 10;
  const h = padT + rows * cellH + 10;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mx-auto block w-full max-w-[320px]" role="img" aria-label={ariaLabel}>
      {Array.from({ length: cols }, (_, c) => (
        <text
          key={`mc-${c}`}
          x={padL + c * cellW + cellW / 2}
          y={14}
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fill="#64748b"
        >
          {c + 1}
        </text>
      ))}
      {Array.from({ length: rows }, (_, r) => (
        <text
          key={`mr-${r}`}
          x={padL - 8}
          y={padT + r * cellH + cellH / 2 + 4}
          textAnchor="end"
          fontSize="10"
          fontWeight="800"
          fill="#64748b"
        >
          R{r + 1}
        </text>
      ))}
      <rect x={padL} y={padT} width={cols * cellW} height={rows * cellH} rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
      {matrix.map((row, r) =>
        row.map((isOver, c) => (
          <WeaveCrossing
            key={`${r}-${c}`}
            x={padL + c * cellW}
            y={padT + r * cellH}
            cellW={cellW}
            cellH={cellH}
            vThick={26}
            hThick={24}
            isOver={isOver}
            vColor={vColor}
            vStroke={vStroke}
            hColor={hColor}
            hStroke={hStroke}
            singleColor={false}
            wrong={wrongSet ? wrongSet.has(`${r}:${c}`) : false}
            highlightStarter={highlightStarters && c === 0 && (r === 1 || r === 3)}
            interactive={interactive}
            label={`Row ${r + 1}, Strip ${c + 1}: ${isOver ? 'Over' : 'Under'}. Tap to flip.`}
            onToggle={interactive ? () => onToggle(r, c) : undefined}
          />
        ))
      )}
    </svg>
  );
}

function DecodeMatTab() {
  const ROWS = 4;
  const COLS = 8;
  const [recipeId, setRecipeId] = useState('twoOne');
  const [learner, setLearner] = useState(() => makeEmptyMatrix(ROWS, COLS));
  const [checked, setChecked] = useState(false);
  const [hintRow, setHintRow] = useState(null);

  const sample = makeMatrix(recipeId, ROWS, COLS);
  const mismatches = checked ? findMismatches(learner, sample) : new Set();

  function selectRecipe(nextId) {
    setRecipeId(nextId);
    setLearner(makeEmptyMatrix(ROWS, COLS));
    setChecked(false);
    setHintRow(null);
  }

  function toggleCell(r, c) {
    setLearner((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row)));
    setChecked(false);
  }

  function showNextRowHint() {
    const allWrong = findMismatches(learner, sample);
    if (allWrong.size === 0) {
      setChecked(true);
      setHintRow(null);
      return;
    }
    const firstWrongRow = Array.from({ length: ROWS }, (_, r) => r).find((r) =>
      Array.from({ length: COLS }, (_, c) => allWrong.has(`${r}:${c}`)).some(Boolean)
    );
    setHintRow(firstWrongRow ?? 0);
  }

  const tipTone = !checked ? 'info' : mismatches.size === 0 ? 'aha' : 'oops';

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {DECODE_RECIPES.map((r) => (
          <Pill key={r.id} active={recipeId === r.id} onClick={() => selectRecipe(r.id)}>
            {r.label}
          </Pill>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Scene className="flex flex-col items-center gap-2 p-3">
          <div className="flex w-full items-center justify-between px-1">
            <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-900">
              Sample Mat (different colours!)
            </span>
            {recipeId === 'fourRow' && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                * starter crossing
              </span>
            )}
          </div>
          <MiniWeaveSvg
            matrix={sample}
            vColor="#be123c"
            vStroke="#881337"
            hColor="#fde68a"
            hStroke="#b45309"
            highlightStarters={recipeId === 'fourRow'}
            interactive={false}
            ariaLabel="Sample woven mat to decode"
          />
          {recipeId === 'fourRow' && (
            <p className="text-center text-[11px] font-medium text-amber-900">
              * R2 C1 = 1 U · R4 C1 = 1 O
            </p>
          )}
        </Scene>

        <Scene className="flex flex-col items-center gap-2 p-3">
          <div className="flex w-full items-center justify-between px-1">
            <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-900">
              Your Mat
            </span>
            <span className="font-mono text-[11px] font-bold text-slate-500">
              {COLS} × {ROWS}
            </span>
          </div>
          <MiniWeaveSvg
            matrix={learner}
            vColor="#0d9488"
            vStroke="#115e59"
            hColor="#93c5fd"
            hStroke="#1d4ed8"
            wrongSet={mismatches}
            highlightStarters={recipeId === 'fourRow'}
            interactive
            onToggle={toggleCell}
            ariaLabel="Interactive learner mat for decoding crossings"
          />
          <p className="text-center text-[11px] font-medium text-slate-500">
            O / U crossings only
          </p>
        </Scene>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={checked && mismatches.size === 0} onClick={() => { setChecked(true); setHintRow(null); }}>
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Check Decode
          </span>
        </Pill>
        <Pill onClick={showNextRowHint}>
          <span className="inline-flex items-center gap-1.5">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            Row Hint
          </span>
        </Pill>
        <Pill onClick={() => { setLearner(makeMatrix(recipeId, ROWS, COLS)); setChecked(false); setHintRow(null); }}>
          <span className="inline-flex items-center gap-1.5">
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy Sample
          </span>
        </Pill>
        <Pill onClick={() => { setLearner(makeEmptyMatrix(ROWS, COLS)); setChecked(false); setHintRow(null); }}>
          <span className="inline-flex items-center gap-1.5">
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </span>
        </Pill>
      </div>

      {(checked || hintRow !== null) && (
        <CoachTip
          tone={tipTone}
          title={!checked ? 'Hint' : mismatches.size === 0 ? 'Decoded!' : `${mismatches.size} differ`}
        >
          {checked && mismatches.size === 0
            ? 'All O/U crossings match.'
            : checked
            ? `Flip amber-outlined crossings.`
            : `${formatRowHint(recipeId, hintRow)}.`}
        </CoachTip>
      )}
    </div>
  );
}

function GridPatternTab() {
  const [bottom, setBottom] = useState(() => makeEmptyMatrix(3, 6));
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [checked, setChecked] = useState(false);

  const pal = GRID_PALETTES[paletteIdx];
  const fullGrid = [...GRID_TARGET.slice(0, 3), ...bottom];
  const mismatches = checked ? findMismatches(fullGrid, GRID_TARGET) : new Set();

  function toggleBottomCell(rBottom, c) {
    setBottom((prev) => prev.map((row, ri) => (ri === rBottom ? row.map((v, ci) => (ci === c ? !v : v)) : row)));
    setChecked(false);
  }

  function fillExample() {
    setBottom(GRID_TARGET.slice(3, 6).map((row) => [...row]));
    setChecked(false);
  }

  function clearBottom() {
    setBottom(makeEmptyMatrix(3, 6));
    setChecked(false);
  }

  const size = 44;
  const padL = 44;
  const padT = 30;
  const tipTone = !checked ? 'info' : mismatches.size === 0 ? 'aha' : 'oops';

  return (
    <div className="flex flex-col gap-3">
      <Scene className="flex flex-col items-center gap-2 p-3 sm:p-4">
        <span className="rounded-full bg-slate-100 px-3 py-0.5 text-[11px] font-bold text-slate-700">
          Illustrative (6 × 6)
        </span>
        <svg viewBox="0 0 360 318" className="mx-auto block w-full max-w-[360px]" role="img" aria-label="6 by 6 illustrative repeating weave grid pattern">
          {/* Column headers */}
          {[0, 1, 2, 3, 4, 5].map((c) => (
            <text key={`gc-${c}`} x={padL + c * size + size / 2} y={19} textAnchor="middle" fontSize="11" fontWeight="800" fill="#64748b">
              {c + 1}
            </text>
          ))}
          {/* Row labels */}
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <text
              key={`gr-${r}`}
              x={padL - 10}
              y={padT + r * size + size / 2 + 4}
              textAnchor="end"
              fontSize="11"
              fontWeight="800"
              fill={r < 3 ? '#0f766e' : '#b45309'}
            >
              R{r + 1}
            </text>
          ))}

          {/* Top example tint border */}
          <rect x={padL - 3} y={padT - 3} width={6 * size + 6} height={3 * size + 6} rx="6" fill="#ccfbf1" fillOpacity="0.45" stroke="#0f766e" strokeWidth="1.2" />

          {/* Grid cells */}
          {fullGrid.map((row, r) =>
            row.map((isOver, c) => {
              const isEditable = r >= 3;
              return (
                <WeaveCrossing
                  key={`g-${r}-${c}`}
                  x={padL + c * size}
                  y={padT + r * size}
                  cellW={size}
                  cellH={size}
                  vThick={32}
                  hThick={30}
                  isOver={isOver}
                  vColor={pal.vFill}
                  vStroke={pal.vEdge}
                  hColor={pal.hFill}
                  hStroke={pal.hEdge}
                  singleColor={pal.id === 'kraft'}
                  wrong={isEditable && mismatches.has(`${r}:${c}`)}
                  interactive={isEditable}
                  label={
                    isEditable
                      ? `Row ${r + 1}, Column ${c + 1}: ${isOver ? 'Over' : 'Under'}. Tap to flip.`
                      : `Example Row ${r + 1}, Column ${c + 1}: ${isOver ? 'Over' : 'Under'}.`
                  }
                  onToggle={isEditable ? () => toggleBottomCell(r - 3, c) : undefined}
                />
              );
            })
          )}

          {/* Divider between example half and learner half */}
          <line x1={padL - 8} y1={padT + 3 * size} x2={padL + 6 * size + 8} y2={padT + 3 * size} stroke="#0f172a" strokeWidth="2.2" strokeDasharray="6 4" />
          <text x={padL + 3 * size} y={padT + 6 * size + 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
            R1–R3 example · R4–R6 repeat
          </text>
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={checked && mismatches.size === 0} onClick={() => setChecked(true)}>
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Check Pattern
          </span>
        </Pill>
        <Pill onClick={() => setPaletteIdx((i) => (i + 1) % GRID_PALETTES.length)}>
          <span className="inline-flex items-center gap-1.5">
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            Swap Palette ({pal.name})
          </span>
        </Pill>
        <Pill onClick={fillExample}>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Fill Example
          </span>
        </Pill>
        <Pill onClick={clearBottom}>
          <span className="inline-flex items-center gap-1.5">
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </span>
        </Pill>
      </div>

      {checked && (
        <CoachTip
          tone={tipTone}
          title={mismatches.size === 0 ? 'Match!' : `${mismatches.size} differ`}
        >
          {mismatches.size === 0
            ? 'R4–R6 match R1–R3 (weave ignores colour).'
            : 'Check amber cells in R4–R6.'}
        </CoachTip>
      )}
    </div>
  );
}

export default function S01PaperMatLoomSim() {
  const [tab, setTab] = useState('weave');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'weave' && <WeaveMatTab />}
      {tab === 'decode' && <DecodeMatTab />}
      {tab === 'grid' && <GridPatternTab />}
    </LabShell>
  );
}
