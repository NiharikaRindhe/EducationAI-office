import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  RotateCcw,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import {
  KIT_COLORS,
  addFrac,
  compareFrac,
  fmtMixedText,
  reduceFrac,
  sumUnitPieces,
} from './ch02Configs';
import { FracStack } from './Ch02Art';

const SIM_STYLES = `
@keyframes ch02-shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  45% { transform: translateX(6px); }
  70% { transform: translateX(-4px); }
  90% { transform: translateX(3px); }
}
@keyframes ch02-snip-down {
  0% { transform: translateY(-28px) scale(0.95); opacity: 0; }
  25% { opacity: 1; }
  75% { opacity: 1; }
  100% { transform: translateY(72px) scale(1); opacity: 0; }
}
@keyframes ch02-pop {
  0% { transform: scale(0.9); opacity: 0.7; }
  65% { transform: scale(1.04); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}
.ch02-shake { animation: ch02-shake 380ms ease-in-out; }
.ch02-pop { animation: ch02-pop 220ms cubic-bezier(0.22, 1, 0.36, 1); }
.ch02-snip { animation: ch02-snip-down 650ms cubic-bezier(0.3, 0.8, 0.3, 1) forwards; }
`;

function ScissorsBadge({ x, y, delayMs = 0 }) {
  return (
    <g
      className="ch02-snip"
      style={{ animationDelay: `${delayMs}ms` }}
      pointerEvents="none"
    >
      <g transform={`translate(${x}, ${y})`}>
        {/* Soft golden glow */}
        <circle cx="0" cy="0" r="14" fill="#fde047" opacity="0.5" />
        {/* Blades */}
        <path d="M-2 1 L-5 -10 M2 1 L5 -10" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
        {/* Center screw */}
        <circle cx="0" cy="1" r="1.8" fill="#fbbf24" />
        {/* Finger handles */}
        <circle cx="-4.5" cy="6.5" r="4" fill="none" stroke="#be123c" strokeWidth="2.2" />
        <circle cx="4.5" cy="6.5" r="4" fill="none" stroke="#be123c" strokeWidth="2.2" />
      </g>
    </g>
  );
}

// ── Tab 1: Magic Cut ──────────────────────────────────────────────────────────
function MagicCutTab() {
  const [cuts, setCuts] = useState(1); // 1, 2, or 3
  const [snipKey, setSnipKey] = useState(0);

  const wholeW = 540;
  const startX = 30;
  const ribbonY = 48;
  const ribbonH = 66;
  const thirdW = wholeW / 3; // Locked 180px — NEVER changes!
  const totalParts = 3 * cuts;
  const shadedParts = cuts;
  const purple = KIT_COLORS[3];

  function handleCut(nextK) {
    setCuts(nextK);
    setSnipKey((v) => v + 1);
  }

  // Every interior cut line inside all 3 thirds
  const newCutLines = [];
  if (cuts > 1) {
    for (let third = 0; third < 3; third += 1) {
      for (let sub = 1; sub < cuts; sub += 1) {
        newCutLines.push(startX + third * thirdW + (sub * thirdW) / cuts);
      }
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Big playful scissors buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {[1, 2, 3].map((k) => {
          const active = cuts === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => handleCut(k)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 px-4 py-2 text-xs font-extrabold transition-all sm:text-sm ${
                active
                  ? 'border-purple-700 bg-purple-600 text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-purple-300 hover:bg-purple-50'
              }`}
            >
              <Scissors className="h-4 w-4" />
              <span>Cut into {k}</span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                  active ? 'bg-purple-800/70 text-purple-100' : 'bg-slate-100 text-slate-600'
                }`}
              >
                ×{k} → {k}/{3 * k}
              </span>
            </button>
          );
        })}
      </div>

      {/* Locked 1 Whole frame */}
      <Scene className="border-purple-200/80 bg-gradient-to-b from-purple-50/50 to-white p-3 sm:p-5">
        <svg
          viewBox="0 0 600 156"
          className="mx-auto h-auto w-full max-w-[660px] select-none"
          role="img"
          aria-label={`Locked 1 whole frame with ${shadedParts} of ${totalParts} purple ribbon shaded`}
        >
          <defs>
            <clipPath id="ch02-magic-ribbon-clip">
              <rect x={startX + 1.5} y={ribbonY + 1.5} width={wholeW - 3} height={ribbonH - 3} rx="10" />
            </clipPath>
          </defs>

          {/* Lock indicator & fixed width bracket over the shaded 1/3 */}
          <g>
            <line x1={startX} y1="24" x2={startX + thirdW} y2="24" stroke="#6d28d9" strokeWidth="2.5" />
            <line x1={startX} y1="18" x2={startX} y2="34" stroke="#6d28d9" strokeWidth="2.5" />
            <line x1={startX + thirdW} y1="18" x2={startX + thirdW} y2="34" stroke="#6d28d9" strokeWidth="2.5" />
            <rect x={startX + thirdW / 2 - 66} y="12" width="132" height="22" rx="11" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
            <text x={startX + thirdW / 2} y="27" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5b21b6">
              Locked width = 1/3
            </text>
          </g>

          {/* 1 Whole frame label */}
          <text x={startX + wholeW} y="30" textAnchor="end" fontSize="11" fontWeight="800" fill="#475569">
            1 Whole Frame (fixed!)
          </text>

          {/* Outer locked 1 Whole ribbon container */}
          <rect
            x={startX}
            y={ribbonY}
            width={wholeW}
            height={ribbonH}
            rx="12"
            fill="#f1f5f9"
            stroke="#475569"
            strokeWidth="3"
          />

          {/* Shaded purple 1/3 ribbon — ALWAYS exact width thirdW = 180 */}
          <g clipPath="url(#ch02-magic-ribbon-clip)">
            <rect
              x={startX}
              y={ribbonY}
              width={thirdW}
              height={ribbonH}
              fill={purple.fill}
            />
            {/* Glossy ribbon sheen */}
            <rect
              x={startX + 6}
              y={ribbonY + 9}
              width={thirdW - 12}
              height="12"
              rx="6"
              fill="#ffffff"
              opacity="0.22"
            />
          </g>

          {/* Original locked third divider lines (always at 1/3 and 2/3) */}
          <line x1={startX + thirdW} y1={ribbonY} x2={startX + thirdW} y2={ribbonY + ribbonH} stroke="#334155" strokeWidth="3" />
          <line x1={startX + thirdW * 2} y1={ribbonY} x2={startX + thirdW * 2} y2={ribbonY + ribbonH} stroke="#64748b" strokeWidth="2.5" />

          {/* Crisp white scissors cut lines zipping through EVERY third */}
          {newCutLines.map((cx, idx) => {
            const isShaded = cx < startX + thirdW;
            return (
              <line
                key={`${snipKey}-${idx}`}
                x1={cx}
                y1={ribbonY + 2}
                x2={cx}
                y2={ribbonY + ribbonH - 2}
                stroke={isShaded ? '#ffffff' : '#94a3b8'}
                strokeWidth={isShaded ? 3.2 : 2.2}
                strokeDasharray={isShaded ? 'none' : '5 3'}
              />
            );
          })}

          {/* Unit fraction labels inside shaded parts */}
          {Array.from({ length: shadedParts }, (_, i) => {
            const segW = thirdW / shadedParts;
            const tx = startX + i * segW + segW / 2;
            return (
              <text
                key={`lbl-${i}`}
                x={tx}
                y={ribbonY + ribbonH / 2 + 6}
                textAnchor="middle"
                fontSize={cuts === 3 ? '12' : cuts === 2 ? '14' : '16'}
                fontWeight="800"
                fill="#ffffff"
              >
                1/{totalParts}
              </text>
            );
          })}

          {/* Glowing scissors zipping down along the cuts */}
          {cuts > 1 &&
            newCutLines.map((cx, idx) => (
              <ScissorsBadge key={`sc-${snipKey}-${idx}`} x={cx} y={ribbonY - 6} delayMs={idx * 70} />
            ))}

          {/* Bottom ruler end markers */}
          <text x={startX} y={ribbonY + ribbonH + 22} fontSize="11" fontWeight="800" fill="#64748b">
            0
          </text>
          <text x={startX + thirdW} y={ribbonY + ribbonH + 22} textAnchor="middle" fontSize="12" fontWeight="800" fill="#6d28d9">
            {shadedParts}/{totalParts}
          </text>
          <text x={startX + wholeW} y={ribbonY + ribbonH + 22} textAnchor="end" fontSize="11" fontWeight="800" fill="#64748b">
            1 Whole
          </text>
        </svg>

        {/* Live equality chain */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          {[1, 2, 3].map((k, idx) => {
            const active = cuts === k;
            return (
              <div key={k} className="flex items-center gap-3">
                {idx > 0 && <span className="text-xl font-black text-purple-500">=</span>}
                <div
                  className={`flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-1.5 transition-all ${
                    active
                      ? 'scale-105 border-purple-600 bg-purple-50 shadow-sm'
                      : 'border-slate-200 bg-white opacity-70'
                  }`}
                >
                  <FracStack
                    n={k}
                    d={3 * k}
                    size="md"
                    colorClass={active ? 'text-purple-800' : 'text-slate-600'}
                  />
                </div>
              </div>
            );
          })}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800">
            <Lock className="h-3.5 w-3.5" /> Same exact length!
          </span>
        </div>
      </Scene>
    </div>
  );
}

// ── Tab 2: Fill One Whole ─────────────────────────────────────────────────────
const KIT_DENOMS = [2, 3, 4, 5, 6, 7, 8, 12];
const WHOLE_PRESETS = [
  { id: 'five', label: '5/5', pieces: [5, 5, 5, 5, 5] },
  { id: 'seven', label: '7/7', pieces: [7, 7, 7, 7, 7, 7, 7] },
  { id: 'half-quarters', label: '1/2 + 1/4 + 1/4', pieces: [2, 4, 4] },
  { id: 'puzzle7', label: '7-Piece Puzzle (5/6 + 2/12)', pieces: [6, 6, 6, 6, 6, 12, 12] },
];

function FillOneWholeTab() {
  const [pieces, setPieces] = useState([2, 4]);
  const [warning, setWarning] = useState(null); // { d, msg }
  const [shakeKey, setShakeKey] = useState(0);

  const total = sumUnitPieces(pieces);
  const isComplete = total.n === 1 && total.d === 1;
  const remaining = reduceFrac(total.d - total.n, total.d);

  // Build non-overlapping shoulder-to-shoulder segments using exact rational accumulation
  const placedSegments = pieces.reduce(
    (state, d, idx) => {
      const startPct = (state.acc.n / state.acc.d) * 100;
      const widthPct = (1 / d) * 100;
      return {
        acc: addFrac(state.acc, { n: 1, d }),
        items: [...state.items, { idx, d, startPct, widthPct }],
      };
    },
    { acc: { n: 0, d: 1 }, items: [] },
  ).items;

  function tryAddPiece(d) {
    const next = addFrac(total, { n: 1, d });
    if (compareFrac(next, { n: 1, d: 1 }) > 0) {
      setWarning({
        d,
        msg: isComplete
          ? 'Already 1 Whole! Tap a piece to pop it out first.'
          : `Oops, Look! Too big! A 1/${d} piece won't fit — try a smaller bite!`,
      });
      setShakeKey((v) => v + 1);
      return;
    }
    setWarning(null);
    setPieces((prev) => [...prev, d]);
  }

  function removePiece(removeIdx) {
    setWarning(null);
    setPieces((prev) => prev.filter((_, i) => i !== removeIdx));
  }

  function applyPreset(nextPieces) {
    setWarning(null);
    setPieces([...nextPieces]);
  }

  const usedPct = (total.n / total.d) * 100;

  return (
    <div className="flex flex-col gap-3">
      {/* Wooden magnetic Fraction Kit tray */}
      <Scene className="border-[3px] border-amber-700/35 bg-gradient-to-b from-amber-100/80 via-amber-50/90 to-orange-50/60 p-3.5 sm:p-5">
        {/* Two separate counters + Clear button */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* Counter 1: Piece Count */}
            <div className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-3 py-1.5 shadow-2xs">
              <span className="text-[11px] font-extrabold uppercase tracking-wide text-amber-800">
                Pieces:
              </span>
              <span className="font-mono text-lg font-black tabular-nums text-amber-950">
                {pieces.length}
              </span>
            </div>

            {/* Counter 2: Exact Rational Total */}
            <div
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1 shadow-2xs transition-colors ${
                isComplete
                  ? 'border-emerald-400 bg-emerald-100 text-emerald-900'
                  : 'border-slate-200 bg-white text-slate-900'
              }`}
            >
              <span className="text-[11px] font-extrabold uppercase tracking-wide opacity-80">
                Total:
              </span>
              {total.n === 0 ? (
                <span className="font-mono text-lg font-black text-slate-500">0</span>
              ) : (
                <FracStack
                  n={total.n}
                  d={total.d}
                  size="sm"
                  colorClass={isComplete ? 'text-emerald-800' : 'text-teal-800'}
                />
              )}
              {isComplete && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" /> 1 Whole Complete!
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => applyPreset([])}
            disabled={pieces.length === 0}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-300 bg-white px-3 py-1 text-xs font-bold text-amber-900 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Clear
          </button>
        </div>

        {/* Empty 1 Whole target frame (exact width = 100%) */}
        <div
          key={warning ? `shake-${shakeKey}` : 'frame'}
          className={`relative mx-auto w-full ${warning ? 'ch02-shake' : ''}`}
        >
          {/* Ruler labels */}
          <div className="mb-1 flex items-center justify-between px-0.5 text-[11px] font-extrabold text-amber-900/80">
            <span>0</span>
            <span>
              {isComplete
                ? 'Exact 1 Whole!'
                : remaining.n > 0
                  ? `Space left: ${fmtMixedText(remaining.n, remaining.d)}`
                  : ''}
            </span>
            <span>1 Whole</span>
          </div>

          <div
            className={`relative h-[68px] w-full rounded-2xl border-[3px] transition-colors ${
              isComplete
                ? 'border-emerald-600 bg-emerald-50 shadow-md'
                : warning
                  ? 'border-rose-500 bg-rose-50/60'
                  : 'border-amber-800/60 bg-white/95 shadow-inner'
            }`}
          >
            {/* Helpful faint halfway tick */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 border-l border-dashed border-slate-300"
              aria-hidden="true"
            />

            {/* Empty prompt */}
            {pieces.length === 0 && (
              <div className="flex h-full items-center justify-center text-xs font-bold text-amber-800/60">
                Tap a colour piece below to snap it inside!
              </div>
            )}

            {/* Shoulder-to-shoulder placed unit pieces */}
            {placedSegments.map((seg) => {
              const col = KIT_COLORS[seg.d];
              return (
                <button
                  key={`${seg.idx}-${seg.d}`}
                  type="button"
                  onClick={() => removePiece(seg.idx)}
                  title={`Remove 1/${seg.d}`}
                  aria-label={`Remove placed 1/${seg.d} piece`}
                  className="ch02-pop absolute top-1 bottom-1 flex cursor-pointer items-center justify-center rounded-lg border-2 font-mono text-xs font-extrabold text-white transition-transform hover:brightness-110"
                  style={{
                    left: `calc(${seg.startPct}% + 1.5px)`,
                    width: `calc(${seg.widthPct}% - 3px)`,
                    backgroundColor: col.fill,
                    borderColor: col.stroke,
                  }}
                >
                  <span className={seg.d >= 12 ? 'text-[10px]' : 'text-xs'}>1/{seg.d}</span>
                </button>
              );
            })}

            {/* Ghost overflow hint peeking past the right edge when a piece is too big */}
            {warning && !isComplete && (
              <div
                className="pointer-events-none absolute top-1 bottom-1 z-10 flex items-center justify-center rounded-lg border-2 border-dashed border-rose-600 bg-rose-400/40 font-mono text-[11px] font-extrabold text-rose-900"
                style={{
                  left: `${usedPct}%`,
                  width: `${Math.min((1 / warning.d) * 100, 100 - usedPct + 12)}%`,
                }}
              >
                1/{warning.d}
              </div>
            )}
          </div>
          <p className="mt-1 text-center text-[11px] font-semibold text-amber-900/75">
            Tap any placed piece inside the frame to pop it back out.
          </p>
        </div>

        {/* Overflow warning banner */}
        {warning && (
          <div className="mt-2.5 flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-center text-xs font-bold text-rose-800">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{warning.msg}</span>
          </div>
        )}

        {/* Colour-coded unit-piece palette */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {KIT_DENOMS.map((d) => {
            const col = KIT_COLORS[d];
            return (
              <button
                key={d}
                type="button"
                onClick={() => tryAddPiece(d)}
                className="inline-flex min-w-[60px] cursor-pointer items-center justify-center rounded-xl border-2 px-3 py-2 font-mono text-sm font-extrabold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:brightness-105"
                style={{ backgroundColor: col.fill, borderColor: col.stroke }}
              >
                + 1/{d}
              </button>
            );
          })}
        </div>
      </Scene>

      {/* Preset buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" /> Presets:
        </span>
        {WHOLE_PRESETS.map((preset) => (
          <Pill
            key={preset.id}
            active={
              pieces.length === preset.pieces.length &&
              pieces.every((p, idx) => p === preset.pieces[idx])
            }
            onClick={() => applyPreset(preset.pieces)}
          >
            {preset.label}
          </Pill>
        ))}
      </div>
    </div>
  );
}

// ── Tab 3: Fit Inside ─────────────────────────────────────────────────────────
const TARGET_RIBBONS = [2, 3, 4, 6];
const FIT_TILES = [6, 8, 12];
const TEXTBOOK_FITS = [
  { targetD: 3, tileD: 6, count: 2, label: '2/6 = 1/3' },
  { targetD: 4, tileD: 8, count: 2, label: '2/8 = 1/4' },
  { targetD: 2, tileD: 8, count: 4, label: '4/8 = 1/2' },
  { targetD: 2, tileD: 12, count: 6, label: '6/12 = 1/2' },
  { targetD: 3, tileD: 12, count: 4, label: '4/12 = 1/3' },
  { targetD: 4, tileD: 12, count: 3, label: '3/12 = 1/4' },
  { targetD: 6, tileD: 12, count: 2, label: '2/12 = 1/6' },
];

function FitInsideTab() {
  const [targetD, setTargetD] = useState(3);
  const [tiles, setTiles] = useState([]); // array of denominators matching tileD
  const [feedback, setFeedback] = useState(null); // { tone: 'warn' | 'good', msg }
  const [shakeKey, setShakeKey] = useState(0);
  const [foundKeys, setFoundKeys] = useState([]);

  const targetFrac = { n: 1, d: targetD };
  const targetCol = KIT_COLORS[targetD];
  const filledFrac = sumUnitPieces(tiles);
  const isExactFit = compareFrac(filledFrac, targetFrac) === 0;
  const activeTileD = tiles.length > 0 ? tiles[0] : null;
  const fillPct = Math.min(100, ((filledFrac.n / filledFrac.d) / (1 / targetD)) * 100);

  function selectTarget(d) {
    setTargetD(d);
    setTiles([]);
    setFeedback(null);
  }

  function tryAddTile(tileD) {
    // Exact rational check: can 1/tileD divide 1/targetD evenly?
    // (1/targetD) / (1/tileD) = tileD / targetD must be a whole integer!
    if (tileD % targetD !== 0) {
      const below = Math.floor(tileD / targetD);
      const above = below + 1;
      setFeedback({
        tone: 'warn',
        msg:
          below === 0
            ? `Oops, Look! A 1/${tileD} tile is BIGGER than 1/${targetD} — try smaller tiles!`
            : `Oops, Look! 1/${tileD} doesn't fit 1/${targetD} evenly (${below} leave a gap, ${above} poke out!).`,
      });
      setShakeKey((v) => v + 1);
      return;
    }

    if (activeTileD !== null && activeTileD !== tileD) {
      setFeedback({
        tone: 'warn',
        msg: `Keep matching tiles together! Tap Clear first to test 1/${tileD} tiles.`,
      });
      setShakeKey((v) => v + 1);
      return;
    }

    const nextTotal = addFrac(filledFrac, { n: 1, d: tileD });
    if (compareFrac(nextTotal, targetFrac) > 0) {
      setFeedback({
        tone: 'warn',
        msg: `Already full! ${tiles.length}/${tileD} already matches 1/${targetD} exactly.`,
      });
      setShakeKey((v) => v + 1);
      return;
    }

    const nextTiles = [...tiles, tileD];
    setTiles(nextTiles);

    const exactNow = compareFrac(nextTotal, targetFrac) === 0;
    if (exactNow) {
      const key = `${targetD}-${tileD}`;
      setFoundKeys((prev) => (prev.includes(key) ? prev : [...prev, key]));
      setFeedback({
        tone: 'good',
        msg: `Exact Fit! ${nextTiles.length} tiles of 1/${tileD} make ${nextTiles.length}/${tileD} = 1/${targetD}!`,
      });
    } else {
      const needed = tileD / targetD - nextTiles.length;
      setFeedback({
        tone: 'info',
        msg: `${nextTiles.length}/${tileD} snapped in — ${needed} more 1/${tileD} ${needed === 1 ? 'tile' : 'tiles'} to fill 1/${targetD}!`,
      });
    }
  }

  function removeTile(idx) {
    setTiles((prev) => prev.filter((_, i) => i !== idx));
    setFeedback(null);
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Pick a big target ribbon */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-extrabold text-slate-600">Target Ribbon:</span>
        {TARGET_RIBBONS.map((d) => {
          const col = KIT_COLORS[d];
          const active = targetD === d;
          return (
            <button
              key={d}
              type="button"
              onClick={() => selectTarget(d)}
              className={`cursor-pointer rounded-full border-2 px-4 py-1.5 font-mono text-xs font-extrabold transition-all ${
                active
                  ? 'text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
              style={active ? { backgroundColor: col.fill, borderColor: col.stroke } : undefined}
            >
              1/{d}
            </button>
          );
        })}
      </div>

      <Scene className="border-slate-200 bg-gradient-to-b from-slate-50 to-white p-4 sm:p-5">
        {/* Mini 1-Whole reference strip showing where the target ribbon lives */}
        <div className="mx-auto mb-4 flex max-w-md flex-col items-center gap-1">
          <div className="flex w-full items-center justify-between text-[10px] font-bold text-slate-500">
            <span>0</span>
            <span>Inside 1 Whole (zoomed in below so tiny tiles are easy to tap!)</span>
            <span>1</span>
          </div>
          <div className="relative h-4 w-full overflow-hidden rounded-full border border-slate-300 bg-slate-100">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${(1 / targetD) * 100}%`,
                backgroundColor: targetCol.fill,
              }}
            />
          </div>
        </div>

        {/* Zoomed big target ribbon holding tiny matching tiles */}
        <div className="mx-auto flex max-w-xl flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold text-slate-800">
              <span
                className="inline-block h-3.5 w-3.5 rounded-sm"
                style={{ backgroundColor: targetCol.fill }}
              />
              Fill this 1/{targetD} ribbon exactly!
            </span>
            <button
              type="button"
              onClick={() => {
                setTiles([]);
                setFeedback(null);
              }}
              disabled={tiles.length === 0}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3 w-3" /> Clear
            </button>
          </div>

          <div
            key={feedback?.tone === 'warn' ? `fit-shake-${shakeKey}` : 'fit-frame'}
            className={`relative h-[74px] w-full overflow-hidden rounded-2xl border-[3px] transition-colors ${
              isExactFit
                ? 'border-emerald-600 shadow-md'
                : feedback?.tone === 'warn'
                  ? 'border-rose-500 ch02-shake'
                  : ''
            }`}
            style={{
              backgroundColor: targetCol.light,
              borderColor: isExactFit
                ? '#059669'
                : feedback?.tone === 'warn'
                  ? '#f43f5e'
                  : targetCol.stroke,
            }}
          >
            {/* Empty prompt */}
            {tiles.length === 0 && (
              <div className="flex h-full items-center justify-center text-xs font-extrabold" style={{ color: targetCol.stroke }}>
                Target: 1/{targetD} — tap a tiny tile below!
              </div>
            )}

            {/* Snapped tiny tiles */}
            <div className="flex h-full w-full items-center p-1">
              {tiles.map((td, idx) => {
                const tCol = KIT_COLORS[td];
                const tileWidthPct = ((1 / td) / (1 / targetD)) * 100;
                return (
                  <button
                    key={`${idx}-${td}`}
                    type="button"
                    onClick={() => removeTile(idx)}
                    aria-label={`Remove 1/${td} tile`}
                    className="ch02-pop flex h-full shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 font-mono text-xs font-extrabold text-white transition-transform hover:brightness-110"
                    style={{
                      width: `${tileWidthPct}%`,
                      backgroundColor: tCol.fill,
                      borderColor: tCol.stroke,
                    }}
                  >
                    1/{td}
                  </button>
                );
              })}
            </div>

            {/* Subtle filled progress bar along bottom edge */}
            <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-1 bg-black/10">
              <div
                className="h-full bg-emerald-500 transition-all duration-200"
                style={{ width: `${fillPct}%` }}
              />
            </div>
          </div>

          {/* Live equation readout */}
          <div className="flex items-center justify-center gap-2.5 pt-1">
            {tiles.length > 0 ? (
              <>
                <FracStack n={tiles.length} d={activeTileD} size="md" colorClass="text-slate-900" />
                <span className={`text-xl font-black ${isExactFit ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {isExactFit ? '=' : 'vs'}
                </span>
                <FracStack n={1} d={targetD} size="md" colorClass="text-slate-900" />
                {isExactFit && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Exact Match!
                  </span>
                )}
              </>
            ) : (
              <span className="text-xs font-semibold text-slate-500">
                Try snapping 1/6, 1/8, or 1/12 tiles inside 1/{targetD}.
              </span>
            )}
          </div>
        </div>

        {/* Tiny tile buttons */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          {FIT_TILES.map((td) => {
            const tCol = KIT_COLORS[td];
            return (
              <button
                key={td}
                type="button"
                onClick={() => tryAddTile(td)}
                className="inline-flex min-w-[82px] cursor-pointer items-center justify-center rounded-xl border-2 px-4 py-2 font-mono text-sm font-extrabold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:brightness-105"
                style={{ backgroundColor: tCol.fill, borderColor: tCol.stroke }}
              >
                + 1/{td}
              </button>
            );
          })}
        </div>

        {/* Feedback banner */}
        {feedback && (
          <div
            className={`mx-auto mt-3 flex max-w-xl items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-center text-xs font-bold ${
              feedback.tone === 'good'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : feedback.tone === 'warn'
                  ? 'border-rose-200 bg-rose-50 text-rose-800'
                  : 'border-sky-200 bg-sky-50 text-sky-900'
            }`}
          >
            {feedback.tone === 'good' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : feedback.tone === 'warn' ? (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            ) : null}
            <span>{feedback.msg}</span>
          </div>
        )}
      </Scene>

      {/* Calm textbook discovery checklist */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TEXTBOOK_FITS.map((fit) => {
          const key = `${fit.targetD}-${fit.tileD}`;
          const done = foundKeys.includes(key);
          const isCurrent = targetD === fit.targetD;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                selectTarget(fit.targetD);
              }}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                done
                  ? 'border-emerald-300 bg-emerald-100 text-emerald-800'
                  : isCurrent
                    ? 'border-teal-300 bg-teal-50 text-teal-800'
                    : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
              }`}
            >
              {done && <CheckCircle2 className="h-3 w-3" />}
              {fit.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function S02MagicCutKitSim() {
  const [tab, setTab] = useState('cut');

  return (
    <LabShell
      question={
        tab === 'cut'
          ? 'What happens when scissors cut each piece into smaller equal parts? Watch the purple 1/3 width!'
          : tab === 'fill'
            ? 'Snap fraction kit pieces shoulder-to-shoulder to build 1 exact whole without overflowing!'
            : 'Which tiny tiles fit neatly inside 1/2, 1/3, 1/4, or 1/6 with zero gaps?'
      }
      note={
        tab === 'cut'
          ? 'Cutting makes MORE pieces that are SMALLER — the shaded ribbon stays the exact same length!'
          : tab === 'fill'
            ? 'Try the 7-Piece Puzzle (5/6 + 2/12): 7 pieces still add up to 1 exact whole!'
            : 'Tap any matching pill below to jump to that target ribbon and test all 7 textbook fits!'
      }
    >
      <style>{SIM_STYLES}</style>

      {/* Three super-clean tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'cut'} onClick={() => setTab('cut')}>
          Magic Cut
        </Pill>
        <Pill active={tab === 'fill'} onClick={() => setTab('fill')}>
          Fill One Whole
        </Pill>
        <Pill active={tab === 'fit'} onClick={() => setTab('fit')}>
          Fit Inside
        </Pill>
      </div>

      {tab === 'cut' ? (
        <MagicCutTab />
      ) : tab === 'fill' ? (
        <FillOneWholeTab />
      ) : (
        <FitInsideTab />
      )}
    </LabShell>
  );
}
