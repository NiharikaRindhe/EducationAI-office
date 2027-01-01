import { useState } from 'react';
import {
  CheckCircle2,
  FlipHorizontal2,
  FlipVertical2,
  Grid2x2,
  RotateCcw,
  Scissors,
  Sparkles,
  UnfoldHorizontal,
} from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, FoldBadge, SpinBadge } from './Ch10Art';
import { LETTER_CARDS } from './ch10Configs';

const CUTOUTS = [
  {
    id: 'A',
    label: 'A',
    folds: 1,
    paperFill: '#fecdd3',
    paperStroke: '#e11d48',
    cutoutFill: '#fff1f2',
    cutoutStroke: '#be123c',
    tip: 'Fold once down the middle, snip half of A, and unfold to get a whole A!',
  },
  {
    id: 'Diya',
    label: 'Diya',
    folds: 1,
    paperFill: '#fde68a',
    paperStroke: '#d97706',
    cutoutFill: '#fef3c7',
    cutoutStroke: '#b45309',
    tip: 'One vertical fold gives a festive diya with a centred flame!',
  },
  {
    id: 'Boat',
    label: 'Boat',
    folds: 1,
    paperFill: '#bae6fd',
    paperStroke: '#0284c7',
    cutoutFill: '#e0f2fe',
    cutoutStroke: '#0369a1',
    tip: 'One vertical fold creates both sides of the hull and the peaked sail!',
  },
  {
    id: 'H',
    label: 'H (2 folds)',
    folds: 2,
    paperFill: '#e9d5ff',
    paperStroke: '#7c3aed',
    cutoutFill: '#f5f3ff',
    cutoutStroke: '#6d28d9',
    tip: 'Fold twice into a quarter sheet, snip one L-corner, then unfold step by step!',
  },
];

// Single-fold half shapes defined with x = 0 at the vertical fold crease, x <= 0 on the left half.
// Vertical span is roughly y = 10..132 (centred inside sheet height).
function HalfCutoutShape({ id, stroke }) {
  if (id === 'A') {
    return (
      <path
        d="M 0 10 L -12 10 L -66 132 L -45 132 L -33 104 L 0 104 L 0 84 L -24 84 L 0 28 Z"
        fill="#f43f5e"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    );
  }
  if (id === 'Diya') {
    return (
      <g>
        <path
          d="M 0 128 L -42 128 C -64 128 -80 106 -86 80 C -58 86 -28 88 0 88 Z"
          fill="#c2410c"
          stroke="#7c2d12"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M -6 108 C -30 108 -54 104 -70 96"
          fill="none"
          stroke="#fdba74"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="4 5"
        />
        <path
          d="M 0 18 C -15 38 -23 56 -16 74 C -11 86 0 86 0 86 Z"
          fill="#f59e0b"
          stroke="#b45309"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M 0 42 C -7 54 -10 66 -6 75 C -3 80 0 80 0 80 Z"
          fill="#fef08a"
        />
      </g>
    );
  }
  // Boat
  return (
    <g>
      <path
        d="M 0 18 L -42 84 L 0 84 Z"
        fill="#fff7ed"
        stroke="#0369a1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 0 124 L -56 124 L -84 84 L -32 90 L 0 90 Z"
        fill="#0284c7"
        stroke="#075985"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M -64 104 L -4 104"
        fill="none"
        stroke="#7dd3fc"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}

// One quarter of H (top-left quadrant, origin (0,0) at the centre cross of both folds)
function QuarterHShape() {
  return (
    <path
      d="M -56 -60 L -30 -60 L -30 -12 L 0 -12 L 0 0 L -56 0 Z"
      fill="#7c3aed"
      stroke="#4c1d95"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  );
}

// Symmetric geometric block-font letters centred at (0, 0) within ~w:104 h:128
function BlockLetterGlyph({ id, fill = '#0f766e', stroke = '#115e59', isGhost = false }) {
  const fillCol = isGhost ? 'none' : fill;
  const strokeCol = isGhost ? stroke : stroke;
  const sw = isGhost ? 3 : 2;
  const dash = isGhost ? '6 5' : undefined;
  const common = {
    fill: fillCol,
    stroke: strokeCol,
    strokeWidth: sw,
    strokeLinejoin: 'round',
    strokeDasharray: dash,
  };

  if (id === 'E') {
    return (
      <path
        d="M -42 -64 L 42 -64 L 42 -42 L -20 -42 L -20 -11 L 32 -11 L 32 11 L -20 11 L -20 42 L 42 42 L 42 64 L -42 64 Z"
        {...common}
      />
    );
  }
  if (id === 'N') {
    return (
      <path
        d="M -44 -64 L -22 -64 L 22 24 L 22 -64 L 44 -64 L 44 64 L 22 64 L -22 -24 L -22 64 L -44 64 Z"
        {...common}
      />
    );
  }
  if (id === 'X') {
    return (
      <g>
        <path d="M -46 -64 L -22 -64 L 46 64 L 22 64 Z" {...common} />
        <path d="M 22 -64 L 46 -64 L -22 64 L -46 64 Z" {...common} />
      </g>
    );
  }
  if (id === 'T') {
    return (
      <path
        d="M -52 -64 L 52 -64 L 52 -42 L 11 -42 L 11 64 L -11 64 L -11 -42 L -52 -42 Z"
        {...common}
      />
    );
  }
  if (id === 'K') {
    return (
      <path
        d="M -42 -64 L -20 -64 L -20 -14 L 24 -64 L 48 -64 L -6 0 L 48 64 L 24 64 L -20 14 L -20 64 L -42 64 Z"
        {...common}
      />
    );
  }
  if (id === 'V') {
    return (
      <path
        d="M -50 -64 L -26 -64 L 0 30 L 26 -64 L 50 -64 L 12 64 L -12 64 Z"
        {...common}
      />
    );
  }
  // O
  return (
    <g>
      <ellipse
        cx="0"
        cy="0"
        rx="44"
        ry="60"
        fill="none"
        stroke={isGhost ? stroke : fill}
        strokeWidth={isGhost ? 4 : 22}
        strokeDasharray={dash}
      />
      {!isGhost ? (
        <>
          <ellipse cx="0" cy="0" rx="55" ry="71" fill="none" stroke={stroke} strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="33" ry="49" fill="none" stroke={stroke} strokeWidth="2" />
        </>
      ) : null}
    </g>
  );
}

function FoldCutoutsTab() {
  const [cutoutId, setCutoutId] = useState('A');
  // For 1-fold shapes: 0 = Folded, 2 = Unfolded. For H (2-fold): 0 = Quarter, 1 = Half, 2 = Full.
  const [stage, setStage] = useState(0);
  // For H: 'right-down' (unfold right first, then down) vs 'down-right' (unfold down first, then right)
  const [unfoldOrder, setUnfoldOrder] = useState('right-down');
  // Off-centre fold trap offset in steps: -2, -1, 0, +1, +2 (multiplied by 22px on a 220px sheet)
  const [offsetStep, setOffsetStep] = useState(0);

  const preset = CUTOUTS.find((c) => c.id === cutoutId) || CUTOUTS[0];
  const isH = preset.id === 'H';
  const isOffCentre = offsetStep !== 0;

  const sheetLeft = 100;
  const sheetRight = 320;
  const sheetWidth = 220;
  const halfW = 110;
  const sheetTop = 42;
  const sheetBottom = 222;
  const sheetHeight = 180;
  const centreY = sheetTop + sheetHeight / 2;

  const creaseOffset = offsetStep * 22;
  const creaseX = 210 + creaseOffset;
  const leftW = creaseX - sheetLeft;
  const rightW = sheetRight - creaseX;
  const leftUnits = 5 + offsetStep;
  const rightUnits = 5 - offsetStep;
  const leftScale = leftW / halfW;
  const rightScale = rightW / halfW;

  const handleSelectPreset = (id) => {
    setCutoutId(id);
    setStage(0);
  };

  const handleStepUnfold = () => {
    if (isH) {
      setStage((s) => (s + 1) % 3);
    } else {
      setStage((s) => (s === 0 ? 2 : 0));
    }
  };

  const unfoldBtnLabel = isH
    ? stage === 0
      ? 'Unfold to Half'
      : stage === 1
      ? 'Unfold to Full'
      : 'Refold to Quarter'
    : stage === 0
    ? 'Unfold Paper'
    : 'Refold Paper';

  const stageLabel = isH
    ? stage === 0
      ? 'Quarter (folded twice)'
      : stage === 1
      ? unfoldOrder === 'right-down'
        ? 'Half (unfolded right)'
        : 'Half (unfolded down)'
      : 'Full H!'
    : stage === 0
    ? 'Folded in Half'
    : 'Unfolded!';

  const showRightHalf = !isH
    ? stage === 2
    : stage === 2 || (stage === 1 && unfoldOrder === 'right-down');
  const showBottomHalf = isH && (stage === 2 || (stage === 1 && unfoldOrder === 'down-right'));

  return (
    <div className="flex flex-col gap-3">
      {/* Preset cutout pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CUTOUTS.map((c) => (
          <Pill
            key={c.id}
            active={cutoutId === c.id}
            onClick={() => handleSelectPreset(c.id)}
          >
            {c.label}
          </Pill>
        ))}
      </div>

      {/* Main Origami Scene */}
      <Scene className="px-2 py-2 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1 pb-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
            <Scissors className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            {stageLabel}
          </span>
          <div className="flex items-center gap-1.5">
            {isH ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-violet-300 bg-violet-50 px-2.5 py-0.5 text-[11px] font-bold text-violet-900">
                <Sparkles className="h-3 w-3 text-violet-600" aria-hidden="true" />
                2 cross folds = ½ turn!
              </span>
            ) : null}
            <FoldBadge yes={!isOffCentre} label={isOffCentre ? 'Fold: uneven' : 'Fold'} />
          </div>
        </div>

        <svg
          viewBox="0 0 420 256"
          className="mx-auto block h-auto w-full max-w-[460px] select-none"
          role="img"
          aria-label={`Origami paper cutout for ${preset.label}`}
        >
          <defs>
            <filter id="ch10PaperShadow" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Subtle craft mat grid */}
          <rect x="20" y="14" width="380" height="228" rx="16" fill="#f8fafc" stroke="#e2e8f0" />
          <g stroke="#e2e8f0" strokeWidth="1" opacity="0.7">
            {[70, 120, 170, 220, 270, 320, 370].map((gx) => (
              <line key={gx} x1={gx} y1="14" x2={gx} y2="242" />
            ))}
            {[60, 100, 140, 180, 220].map((gy) => (
              <line key={gy} x1="20" y1={gy} x2="400" y2={gy} />
            ))}
          </g>

          {/* Distance ruler bars above paper to reveal off-centre fold trap */}
          <g fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace">
            <line
              x1={sheetLeft + 4}
              y1="28"
              x2={creaseX - 4}
              y2="28"
              stroke={isOffCentre ? '#d97706' : '#0f766e'}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <text
              x={(sheetLeft + creaseX) / 2}
              y="23"
              textAnchor="middle"
              fill={isOffCentre ? '#b45309' : '#0f766e'}
            >
              {leftUnits}
            </text>

            <line
              x1={creaseX + 4}
              y1="28"
              x2={sheetRight - 4}
              y2="28"
              stroke={isOffCentre ? '#d97706' : '#0f766e'}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <text
              x={(creaseX + sheetRight) / 2}
              y="23"
              textAnchor="middle"
              fill={isOffCentre ? '#b45309' : '#0f766e'}
            >
              {rightUnits}
            </text>
          </g>

          {/* Origami sheet base */}
          {!isH ? (
            <g filter="url(#ch10PaperShadow)">
              {/* Ghost right outline when folded & off-centre so uneven flap is unmistakable */}
              {stage === 0 ? (
                <rect
                  x={creaseX}
                  y={sheetTop}
                  width={rightW}
                  height={sheetHeight}
                  rx="4"
                  fill="#f1f5f9"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
              ) : null}

              {/* Left half sheet */}
              <rect
                x={sheetLeft}
                y={sheetTop}
                width={leftW}
                height={sheetHeight}
                rx="4"
                fill={preset.paperFill}
                stroke={preset.paperStroke}
                strokeWidth="2"
              />

              {/* Right half sheet when unfolded */}
              {showRightHalf ? (
                <rect
                  x={creaseX}
                  y={sheetTop}
                  width={rightW}
                  height={sheetHeight}
                  rx="4"
                  fill={isOffCentre ? '#fef3c7' : preset.paperFill}
                  stroke={isOffCentre ? '#d97706' : preset.paperStroke}
                  strokeWidth="2"
                />
              ) : null}

              {/* Left cutout half */}
              <g transform={`translate(${creaseX}, 60) scale(${leftScale}, 1)`}>
                <HalfCutoutShape id={preset.id} stroke={preset.cutoutStroke} />
              </g>

              {/* Right cutout half (mirrored — stretches or shrinks when off-centre!) */}
              {showRightHalf ? (
                <g transform={`translate(${creaseX}, 60) scale(${-rightScale}, 1)`}>
                  <HalfCutoutShape id={preset.id} stroke={isOffCentre ? '#b45309' : preset.cutoutStroke} />
                </g>
              ) : null}
            </g>
          ) : (
            <g filter="url(#ch10PaperShadow)">
              {/* Faint outline of full sheet when still folded */}
              {stage < 2 ? (
                <rect
                  x={sheetLeft}
                  y={sheetTop}
                  width={sheetWidth}
                  height={sheetHeight}
                  rx="4"
                  fill="#f1f5f9"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
              ) : null}

              {/* Top-left quadrant */}
              <rect
                x={sheetLeft}
                y={sheetTop}
                width={leftW}
                height={sheetHeight / 2}
                rx="2"
                fill={preset.paperFill}
                stroke={preset.paperStroke}
                strokeWidth="2"
              />
              {/* Top-right quadrant */}
              {showRightHalf ? (
                <rect
                  x={creaseX}
                  y={sheetTop}
                  width={rightW}
                  height={sheetHeight / 2}
                  rx="2"
                  fill={isOffCentre ? '#fef3c7' : preset.paperFill}
                  stroke={isOffCentre ? '#d97706' : preset.paperStroke}
                  strokeWidth="2"
                />
              ) : null}
              {/* Bottom-left quadrant */}
              {showBottomHalf ? (
                <rect
                  x={sheetLeft}
                  y={centreY}
                  width={leftW}
                  height={sheetHeight / 2}
                  rx="2"
                  fill={preset.paperFill}
                  stroke={preset.paperStroke}
                  strokeWidth="2"
                />
              ) : null}
              {/* Bottom-right quadrant */}
              {stage === 2 ? (
                <rect
                  x={creaseX}
                  y={centreY}
                  width={rightW}
                  height={sheetHeight / 2}
                  rx="2"
                  fill={isOffCentre ? '#fef3c7' : preset.paperFill}
                  stroke={isOffCentre ? '#d97706' : preset.paperStroke}
                  strokeWidth="2"
                />
              ) : null}

              {/* Top-left quarter cutout */}
              <g transform={`translate(${creaseX}, ${centreY}) scale(${leftScale}, 1)`}>
                <QuarterHShape />
              </g>
              {/* Top-right quarter cutout */}
              {showRightHalf ? (
                <g transform={`translate(${creaseX}, ${centreY}) scale(${-rightScale}, 1)`}>
                  <QuarterHShape />
                </g>
              ) : null}
              {/* Bottom-left quarter cutout */}
              {showBottomHalf ? (
                <g transform={`translate(${creaseX}, ${centreY}) scale(${leftScale}, -1)`}>
                  <QuarterHShape />
                </g>
              ) : null}
              {/* Bottom-right quarter cutout */}
              {stage === 2 ? (
                <g transform={`translate(${creaseX}, ${centreY}) scale(${-rightScale}, -1)`}>
                  <QuarterHShape />
                </g>
              ) : null}
            </g>
          )}

          {/* Glowing dashed mirror fold lines */}
          <line
            x1={creaseX}
            y1={sheetTop - 8}
            x2={creaseX}
            y2={sheetBottom + 8}
            stroke={isOffCentre ? '#d97706' : '#0d9488'}
            strokeWidth="3.5"
            strokeDasharray="7 5"
            strokeLinecap="round"
            opacity="0.95"
          />
          {isH ? (
            <line
              x1={sheetLeft - 10}
              y1={centreY}
              x2={sheetRight + 10}
              y2={centreY}
              stroke="#7c3aed"
              strokeWidth="3.5"
              strokeDasharray="7 5"
              strokeLinecap="round"
              opacity="0.9"
            />
          ) : null}

          {/* Small fold badge at bottom */}
          <text
            x={creaseX}
            y={sheetBottom + 20}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={isOffCentre ? '#b45309' : '#0f766e'}
          >
            {isOffCentre ? 'Off-centre crease' : 'Mirror fold line'}
          </text>
        </svg>
      </Scene>

      {/* Primary Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleStepUnfold}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-teal-700 bg-teal-700 px-5 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800"
        >
          <UnfoldHorizontal className="h-4 w-4" aria-hidden="true" />
          {unfoldBtnLabel}
        </button>

        {isH ? (
          <Pill
            active={unfoldOrder === 'down-right'}
            onClick={() => {
              setUnfoldOrder((o) => (o === 'right-down' ? 'down-right' : 'right-down'));
              if (stage === 2) setStage(1);
            }}
          >
            Order: {unfoldOrder === 'right-down' ? 'Right → Down' : 'Down → Right'}
          </Pill>
        ) : null}
      </div>

      {/* Off-Centre Fold Trap Slider */}
      <SliderControl
        label="Fold Position"
        value={offsetStep}
        min={-2}
        max={2}
        step={1}
        onChange={setOffsetStep}
        displayValue={offsetStep === 0 ? 'Centre (5|5)' : `${leftUnits} | ${rightUnits}`}
      />

      {/* Coach Tip Feedback */}
      {isOffCentre ? (
        <CoachTip tone="oops" title="Off-centre">
          Sides unequal ({leftUnits} | {rightUnits}) — slide to Centre (5|5).
        </CoachTip>
      ) : isH && stage === 2 ? (
        <CoachTip tone="aha" title="Same H">
          Either unfold order works · 2 cross folds = ½ turn.
        </CoachTip>
      ) : stage === 2 ? (
        <CoachTip tone="aha" title="Match">
          {preset.tip}
        </CoachTip>
      ) : null}
    </div>
  );
}

const TRAYS = [
  { id: 1, label: '1 Fold', icon: FlipHorizontal2, color: 'border-sky-300 bg-sky-50/80 text-sky-950' },
  { id: 2, label: '2 Folds', icon: Grid2x2, color: 'border-violet-300 bg-violet-50/80 text-violet-950' },
  { id: 0, label: 'No Fold', icon: RotateCcw, color: 'border-amber-300 bg-amber-50/80 text-amber-950' },
];

function LetterTraysTab() {
  const [selectedId, setSelectedId] = useState('E');
  // mirrorMode: 'none' | 'vertical' | 'horizontal' | 'both'
  const [mirrorMode, setMirrorMode] = useState('none');
  // placements: { [letterId]: 0 | 1 | 2 }
  const [placements, setPlacements] = useState({});
  // checked: { [letterId]: boolean }
  const [checked, setChecked] = useState({});

  const card = LETTER_CARDS.find((c) => c.id === selectedId) || LETTER_CARDS[0];
  const placedTray = placements[selectedId];
  const isChecked = Boolean(checked[selectedId]);
  const isCorrect = placedTray !== undefined && placedTray === card.folds;

  const verticalMatches = card.axis === 'vertical' || card.axis === 'both';
  const horizontalMatches = card.axis === 'horizontal' || card.axis === 'both';
  const currentFlipMatches =
    mirrorMode === 'vertical'
      ? verticalMatches
      : mirrorMode === 'horizontal'
      ? horizontalMatches
      : mirrorMode === 'both'
      ? verticalMatches && horizontalMatches
      : null;

  const handleSelectLetter = (id) => {
    setSelectedId(id);
    setMirrorMode('none');
  };

  const handlePlace = (trayId) => {
    setPlacements((prev) => ({ ...prev, [selectedId]: trayId }));
    setChecked((prev) => ({ ...prev, [selectedId]: false }));
  };

  const handleCheck = () => {
    if (placedTray === undefined) return;
    setChecked((prev) => ({ ...prev, [selectedId]: true }));
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Letter Cards Row */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {LETTER_CARDS.map((l) => {
          const done = checked[l.id] && placements[l.id] === l.folds;
          return (
            <Pill
              key={l.id}
              active={selectedId === l.id}
              onClick={() => handleSelectLetter(l.id)}
              className="min-w-[2.75rem] font-mono text-sm"
            >
              <span className="inline-flex items-center gap-1">
                {l.id}
                {done ? (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${selectedId === l.id ? 'text-emerald-200' : 'text-emerald-600'}`}
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            </Pill>
          );
        })}
      </div>

      {/* Main Letter Inspector Scene */}
      <Scene className="px-2 py-2 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1">
          <span className="text-[11px] font-semibold text-slate-500">
            Symmetric block font
          </span>
          <div className="flex items-center gap-1.5">
            <FoldBadge yes={card.folds > 0} label="Fold" />
            <SpinBadge yes={Boolean(card.spins)} label="½ Spin" />
          </div>
        </div>

        <svg
          viewBox="0 0 420 206"
          className="mx-auto block h-auto w-full max-w-[440px] select-none"
          role="img"
          aria-label={`Symmetric block letter ${card.id} with mirror line`}
        >
          <rect x="28" y="12" width="364" height="182" rx="16" fill="#f8fafc" stroke="#e2e8f0" />

          {/* Main glyph */}
          <g transform="translate(210, 103)">
            <BlockLetterGlyph id={card.id} fill="#0f766e" stroke="#115e59" />
          </g>

          {/* Flipped ghost overlay for live mirror testing */}
          {mirrorMode === 'vertical' || mirrorMode === 'both' ? (
            <g transform="translate(210, 103) scale(-1, 1)" opacity="0.88">
              <BlockLetterGlyph
                id={card.id}
                stroke={verticalMatches ? '#10b981' : '#d97706'}
                isGhost
              />
            </g>
          ) : null}
          {mirrorMode === 'horizontal' || mirrorMode === 'both' ? (
            <g transform="translate(210, 103) scale(1, -1)" opacity="0.88">
              <BlockLetterGlyph
                id={card.id}
                stroke={horizontalMatches ? '#10b981' : '#d97706'}
                isGhost
              />
            </g>
          ) : null}

          {/* Glowing dashed mirror lines */}
          {mirrorMode === 'vertical' || mirrorMode === 'both' ? (
            <line
              x1="210"
              y1="20"
              x2="210"
              y2="186"
              stroke={verticalMatches ? '#059669' : '#d97706'}
              strokeWidth="3.5"
              strokeDasharray="7 5"
              strokeLinecap="round"
            />
          ) : null}
          {mirrorMode === 'horizontal' || mirrorMode === 'both' ? (
            <line
              x1="120"
              y1="103"
              x2="300"
              y2="103"
              stroke={horizontalMatches ? '#059669' : '#d97706'}
              strokeWidth="3.5"
              strokeDasharray="7 5"
              strokeLinecap="round"
            />
          ) : null}

          {/* Match status chip inside SVG bottom corner */}
          {currentFlipMatches !== null ? (
            <g transform="translate(210, 180)">
              <rect
                x="-66"
                y="-11"
                width="132"
                height="21"
                rx="10.5"
                fill={currentFlipMatches ? '#d1fae5' : '#fef3c7'}
                stroke={currentFlipMatches ? '#10b981' : '#f59e0b'}
                strokeWidth="1.5"
              />
              <text
                x="0"
                y="3.5"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill={currentFlipMatches ? '#065f46' : '#92400e'}
              >
                {currentFlipMatches ? 'Exact fold match!' : 'Flip does not match!'}
              </text>
            </g>
          ) : null}
        </svg>

        {/* Live mirror-line toggle */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 pb-1">
          <span className="mr-1 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Mirror line:
          </span>
          <Pill active={mirrorMode === 'none'} onClick={() => setMirrorMode('none')}>
            Off
          </Pill>
          <Pill active={mirrorMode === 'vertical'} onClick={() => setMirrorMode('vertical')}>
            <span className="inline-flex items-center gap-1">
              <FlipHorizontal2 className="h-3.5 w-3.5" aria-hidden="true" />
              Vertical
            </span>
          </Pill>
          <Pill active={mirrorMode === 'horizontal'} onClick={() => setMirrorMode('horizontal')}>
            <span className="inline-flex items-center gap-1">
              <FlipVertical2 className="h-3.5 w-3.5" aria-hidden="true" />
              Horizontal
            </span>
          </Pill>
          <Pill active={mirrorMode === 'both'} onClick={() => setMirrorMode('both')}>
            Both
          </Pill>
        </div>
      </Scene>

      {/* 3 Wooden Sorting Trays */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {TRAYS.map((tray) => {
          const Icon = tray.icon;
          const lettersHere = LETTER_CARDS.filter((l) => placements[l.id] === tray.id);
          const isSelectedTray = placedTray === tray.id;
          return (
            <button
              key={tray.id}
              type="button"
              onClick={() => handlePlace(tray.id)}
              className={`flex min-h-[92px] cursor-pointer flex-col items-center gap-1.5 rounded-2xl border-2 px-2 py-2.5 text-center transition-all ${
                isSelectedTray
                  ? 'border-teal-700 bg-teal-50/90 shadow-sm ring-2 ring-teal-200'
                  : 'border-amber-300/90 bg-gradient-to-b from-amber-50 to-orange-50/80 hover:border-amber-400'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-950 sm:text-[13px]">
                <Icon className="h-4 w-4 text-amber-700" aria-hidden="true" />
                {tray.label}
              </span>
              <div className="flex min-h-[28px] flex-wrap items-center justify-center gap-1">
                {lettersHere.length === 0 ? (
                  <span className="text-[11px] font-medium text-amber-800/60">Tap to put {card.id}</span>
                ) : (
                  lettersHere.map((l) => (
                    <span
                      key={l.id}
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-md border font-mono text-xs font-extrabold ${
                        checked[l.id]
                          ? placements[l.id] === l.folds
                            ? 'border-emerald-400 bg-emerald-100 text-emerald-900'
                            : 'border-amber-400 bg-amber-100 text-amber-900'
                          : 'border-slate-300 bg-white text-slate-800'
                      }`}
                    >
                      {l.id}
                    </span>
                  ))
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Check Button & Feedback */}
      <div className="flex justify-center">
        <button
          type="button"
          disabled={placedTray === undefined}
          onClick={handleCheck}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-teal-700 bg-teal-700 px-6 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Check Letter {card.id}
        </button>
      </div>

      {isChecked ? (
        isCorrect ? (
          <CoachTip tone="aha" title={`${card.id} ✓`}>
            {card.note}
          </CoachTip>
        ) : card.id === 'N' ? (
          <CoachTip tone="oops" title="Tricky N">
            N flips backwards on fold, matches at ½ turn.
          </CoachTip>
        ) : (
          <CoachTip tone="oops" title="Try again">
            Check Vertical, Horizontal, and Both lines.
          </CoachTip>
        )
      ) : card.id === 'N' && currentFlipMatches === false ? (
        <CoachTip tone="oops" title="Tricky N">
          N flips backwards on fold, matches at ½ turn.
        </CoachTip>
      ) : null}
    </div>
  );
}

export default function S01PaperCutoutsSim() {
  const [tab, setTab] = useState('cutouts');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'cutouts'} onClick={() => setTab('cutouts')}>
          Fold &amp; Snip Cutouts
        </Pill>
        <Pill active={tab === 'letters'} onClick={() => setTab('letters')}>
          Letter Sorting Trays
        </Pill>
      </div>

      {tab === 'cutouts' ? <FoldCutoutsTab /> : <LetterTraysTab />}
    </LabShell>
  );
}
