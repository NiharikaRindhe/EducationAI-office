import { useState } from 'react';
import { Check, FlipHorizontal2, RotateCw, Star, Layers } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, FoldBadge, SpinBadge } from './Ch10Art';
import { SYMMETRY_TRAYS } from './ch10Configs';

// Shared geometry for Mandala Studio: exact equal side lengths s = 48
const SIDE = 48;
const HALF = SIDE / 2; // 24
const TRI_H = (Math.sqrt(3) / 2) * SIDE; // 41.569

const PATTERN_MODES = [
  {
    id: 'all',
    label: 'Symmetric all same',
    foldYes: true,
    foldLines: 4,
    spinYes: true,
    spinNote: '4 clicks (¼, ½, ¾, 1 full)',
    triColors: ['#f59e0b', '#f59e0b', '#f59e0b', '#f59e0b'],
    cornerColors: ['#0d9488', '#0d9488', '#0d9488', '#0d9488'],
  },
  {
    id: 'alt',
    label: '2-colour alternating',
    foldYes: true,
    foldLines: 2,
    spinYes: true,
    spinNote: '2 clicks (½ & 1 full)',
    triColors: ['#f59e0b', '#e11d48', '#f59e0b', '#e11d48'],
    cornerColors: ['#0d9488', '#0d9488', '#0d9488', '#0d9488'],
  },
  {
    id: 'broken',
    label: '1-sided broken',
    foldYes: true,
    foldLines: 1,
    spinYes: false,
    spinNote: 'only 1 click at full turn!',
    triColors: ['#e11d48', '#f59e0b', '#f59e0b', '#f59e0b'],
    cornerColors: ['#0d9488', '#0d9488', '#0d9488', '#0d9488'],
  },
];

// 6 illustrative border motifs (pp. 140–141)
const BORDER_MOTIFS = [
  {
    id: 'pinwheel',
    name: 'Pinwheel',
    tray: 'spin',
    fold: false,
    spin: true,
    mirrorAxis: 'v',
    foldTip: 'Flipping a pinwheel bends every blade backwards — NO mirror line matches!',
    spinTip: 'A pinwheel matches itself at ¼, ½, ¾, and 1 full turn!',
  },
  {
    id: 'heart',
    name: 'Heart / Arch',
    tray: 'fold',
    fold: true,
    spin: false,
    mirrorAxis: 'v',
    foldTip: 'A vertical line splits the Heart / Arch into two matching halves!',
    spinTip: 'At ½ turn it points upside-down — NO spin symmetry!',
  },
  {
    id: 'hexflower',
    name: 'Hexagon Flower',
    tray: 'both',
    fold: true,
    spin: true,
    mirrorAxis: 'v',
    foldTip: 'Every center line folds the Hexagon Flower neatly in half!',
    spinTip: 'It matches smoothly at ½ turn (and every ⅙ turn too)!',
  },
  {
    id: 'blockz',
    name: 'Block Letter Z',
    tray: 'spin',
    fold: false,
    spin: true,
    mirrorAxis: 'v',
    foldTip: 'Every fold flips Block Z into a backwards S — NO fold line!',
    spinTip: 'Turn Block Z by ½ turn and it lands RIGHT back on top of itself!',
  },
  {
    id: 'arrow',
    name: 'Arrow (→)',
    tray: 'fold',
    fold: true,
    spin: false,
    mirrorAxis: 'h',
    foldTip: 'A horizontal line across the middle folds the Arrow top-to-bottom!',
    spinTip: 'Spinning → by ½ turn gives ← pointing the wrong way — NO spin match!',
  },
  {
    id: 'flag',
    name: 'Lopsided Flag',
    tray: 'neither',
    fold: false,
    spin: false,
    mirrorAxis: 'v',
    foldTip: 'No line folds this flag-on-a-pole onto itself!',
    spinTip: 'It only returns after 1 full turn — full turn alone never counts!',
  },
];

function MotifArt({ id, stroke = '#0f172a', fillOverride, dashed = false, scale = 1 }) {
  const sProps = {
    stroke: dashed ? '#64748b' : stroke,
    strokeWidth: dashed ? 2.2 : 1.7,
    strokeDasharray: dashed ? '5 4' : undefined,
    strokeLinejoin: 'round',
  };

  return (
    <g transform={`scale(${scale})`}>
      {id === 'pinwheel' && (
        <g>
          {[0, 90, 180, 270].map((deg) => (
            <path
              key={deg}
              transform={`rotate(${deg})`}
              d="M 0 0 L 0 -42 L 26 -26 L 8 -8 Z"
              fill={dashed ? 'none' : fillOverride || '#0f766e'}
              {...sProps}
            />
          ))}
          <circle cx="0" cy="0" r="5.5" fill={dashed ? 'none' : '#fbbf24'} {...sProps} />
        </g>
      )}

      {id === 'heart' && (
        <path
          d="M 0 36 C -42 10, -44 -28, -20 -34 C -8 -37, -1 -28, 0 -20 C 1 -28, 8 -37, 20 -34 C 44 -28, 42 10, 0 36 Z"
          fill={dashed ? 'none' : fillOverride || '#e11d48'}
          {...sProps}
        />
      )}

      {id === 'hexflower' && (
        <g>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-24"
              rx="10"
              ry="18"
              transform={`rotate(${deg})`}
              fill={dashed ? 'none' : fillOverride || '#0284c7'}
              {...sProps}
            />
          ))}
          <circle cx="0" cy="0" r="11" fill={dashed ? 'none' : '#fbbf24'} {...sProps} />
        </g>
      )}

      {id === 'blockz' && (
        <path
          d="M -28 -34 L 28 -34 L 28 -20 L -10 20 L 28 20 L 28 34 L -28 34 L -28 20 L 10 -20 L -28 -20 Z"
          fill={dashed ? 'none' : fillOverride || '#7c3aed'}
          {...sProps}
        />
      )}

      {id === 'arrow' && (
        <path
          d="M -38 -12 L 4 -12 L 4 -28 L 40 0 L 4 28 L 4 12 L -38 12 Z"
          fill={dashed ? 'none' : fillOverride || '#d97706'}
          {...sProps}
        />
      )}

      {id === 'flag' && (
        <g>
          <rect
            x="-28"
            y="-38"
            width="8"
            height="76"
            rx="3"
            fill={dashed ? 'none' : fillOverride || '#334155'}
            {...sProps}
          />
          <path
            d="M -20 -34 L 34 -22 L 10 -6 L 24 10 L -20 12 Z"
            fill={dashed ? 'none' : fillOverride || '#ea580c'}
            {...sProps}
          />
          {!dashed && <circle cx="-24" cy="-41" r="4.5" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.2" />}
        </g>
      )}
    </g>
  );
}

function MandalaTileSet({ showTriangles, ringMode, pattern, ghost = false, fillOverride }) {
  const triStroke = ghost ? '#64748b' : '#0f172a';
  const strokeDash = ghost ? '5 4' : undefined;
  const triPath = `M ${-HALF} ${-HALF} L ${HALF} ${-HALF} L 0 ${-HALF - TRI_H} Z`;

  return (
    <g>
      {/* Central square (side = 48) */}
      <rect
        x={-HALF}
        y={-HALF}
        width={SIDE}
        height={SIDE}
        fill={ghost ? 'none' : fillOverride || '#0284c7'}
        stroke={triStroke}
        strokeWidth={ghost ? 2 : 1.7}
        strokeDasharray={strokeDash}
      />

      {/* 4 outer equilateral triangles (exact side = 48, attached edge-to-edge) */}
      {showTriangles &&
        [0, 90, 180, 270].map((deg, idx) => (
          <path
            key={deg}
            d={triPath}
            transform={`rotate(${deg})`}
            fill={ghost ? 'none' : fillOverride || pattern.triColors[idx]}
            stroke={triStroke}
            strokeWidth={ghost ? 2 : 1.6}
            strokeDasharray={strokeDash}
            strokeLinejoin="round"
          />
        ))}

      {/* Optional 8-slot outer corner squares (exact side = 48, touching central corners at 0 overlap) */}
      {ringMode === '8slot' &&
        [
          { x: HALF, y: -HALF - SIDE },
          { x: HALF, y: HALF },
          { x: -HALF - SIDE, y: HALF },
          { x: -HALF - SIDE, y: -HALF - SIDE },
        ].map((pos, idx) => (
          <rect
            key={idx}
            x={pos.x}
            y={pos.y}
            width={SIDE}
            height={SIDE}
            rx="2"
            fill={ghost ? 'none' : fillOverride || pattern.cornerColors[idx]}
            stroke={triStroke}
            strokeWidth={ghost ? 2 : 1.6}
            strokeDasharray={strokeDash}
          />
        ))}
    </g>
  );
}

function MandalaStudio() {
  const [showTriangles, setShowTriangles] = useState(true);
  const [ringMode, setRingMode] = useState('4slot'); // '4slot' (p.140 starter) | '8slot'
  const [patternId, setPatternId] = useState('all'); // 'all' | 'alt' | 'broken'
  const [spinStep, setSpinStep] = useState(0); // 0..4
  const [foldAxis, setFoldAxis] = useState('off'); // 'off' | 'v' | 'h' | 'd1'
  const [testedFold, setTestedFold] = useState(false);
  const [testedSpin, setTestedSpin] = useState(false);

  const pattern = PATTERN_MODES.find((p) => p.id === patternId) || PATTERN_MODES[0];

  // If triangles are off and ringMode is 4slot, it's just the blue square (4 folds, 4 spins).
  const isBareSquare = !showTriangles && ringMode === '4slot';
  const effectiveFoldYes = isBareSquare ? true : pattern.foldYes;
  const effectiveFoldLines = isBareSquare ? 4 : pattern.foldLines;
  const effectiveSpinYes = isBareSquare ? true : pattern.spinYes;
  const effectiveSpinNote = isBareSquare ? '4 clicks (¼, ½, ¾, 1 full)' : pattern.spinNote;

  // Check if current active fold axis matches!
  const foldAxisMatches =
    foldAxis === 'off'
      ? false
      : isBareSquare || patternId === 'all'
      ? true
      : patternId === 'alt'
      ? foldAxis === 'v' || foldAxis === 'h'
      : foldAxis === 'v';

  function resetTests() {
    setSpinStep(0);
    setFoldAxis('off');
    setTestedFold(false);
    setTestedSpin(false);
  }

  function handleTestFold() {
    setTestedFold(true);
    setSpinStep(0);
    const order = ['off', 'v', 'h', 'd1'];
    setFoldAxis((prev) => order[(order.indexOf(prev) + 1) % order.length]);
  }

  function handleTestSpin() {
    setTestedSpin(true);
    setFoldAxis('off');
    setSpinStep((s) => (s >= 4 ? 1 : s + 1));
  }

  const mirrorTransform =
    foldAxis === 'v'
      ? 'scale(-1, 1)'
      : foldAxis === 'h'
      ? 'scale(1, -1)'
      : foldAxis === 'd1'
      ? 'rotate(90) scale(1, -1)'
      : '';

  const mirrorLine =
    foldAxis === 'v'
      ? { x1: 0, y1: -98, x2: 0, y2: 98 }
      : foldAxis === 'h'
      ? { x1: -98, y1: 0, x2: 98, y2: 0 }
      : foldAxis === 'd1'
      ? { x1: -80, y1: -80, x2: 80, y2: 80 }
      : null;

  const spinTurnLabels = ['Start', '¼ turn', '½ turn', '¾ turn', '1 full'];
  const foldLabels = { off: 'Off', v: 'Vertical', h: 'Horizontal', d1: 'Diagonal' };

  return (
    <LabShell>
      <Scene className="flex flex-col items-center gap-3 p-4">
        {/* Top toggles */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Pill
            active={ringMode === '4slot'}
            onClick={() => {
              setRingMode('4slot');
              resetTests();
            }}
          >
            4-slot (p.140)
          </Pill>
          <Pill
            active={ringMode === '8slot'}
            onClick={() => {
              setRingMode('8slot');
              resetTests();
            }}
          >
            <Layers className="mr-1 inline h-3 w-3" />
            8-slot Ring
          </Pill>
          <Pill
            active={showTriangles}
            onClick={() => {
              setShowTriangles((v) => !v);
              resetTests();
            }}
          >
            Triangles: {showTriangles ? 'On' : 'Off'}
          </Pill>
        </div>

        {/* Pattern selector */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {PATTERN_MODES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPatternId(p.id);
                resetTests();
              }}
              className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                patternId === p.id
                  ? 'border-amber-500 bg-amber-100 text-amber-950'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-1.5">
            <FoldBadge yes={testedFold ? effectiveFoldYes : false} label="Fold" />
            <span className="text-[11px] font-semibold text-slate-600">
              {testedFold ? `${effectiveFoldLines} ${effectiveFoldLines === 1 ? 'line' : 'lines'}` : 'Tap Test Fold'}
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5">
            <SpinBadge yes={testedSpin ? effectiveSpinYes : false} label="Spin" />
            <span className="text-[11px] font-semibold text-slate-600">
              {testedSpin ? effectiveSpinNote : 'Tap Test Spin'}
            </span>
          </div>
        </div>

        <svg viewBox="-120 -116 240 232" className="h-56 w-auto max-w-full sm:h-64" role="img" aria-label="Equal-sided square and triangle mandala">
          <circle cx="0" cy="0" r="106" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />

          {/* Ghost outline when testing */}
          {(spinStep > 0 || foldAxis !== 'off') && (
            <g pointerEvents="none" opacity="0.65">
              <MandalaTileSet showTriangles={showTriangles} ringMode={ringMode} pattern={pattern} ghost />
            </g>
          )}

          {/* Main rotating mandala */}
          <g
            style={{
              transform: `rotate(${spinStep * 90}deg)`,
              transformOrigin: '0px 0px',
              transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            opacity={foldAxis !== 'off' ? 0.35 : 1}
          >
            <MandalaTileSet showTriangles={showTriangles} ringMode={ringMode} pattern={pattern} />
          </g>

          {/* Reflected overlay for fold test */}
          {foldAxis !== 'off' && (
            <g transform={mirrorTransform} opacity="0.65" pointerEvents="none">
              <MandalaTileSet
                showTriangles={showTriangles}
                ringMode={ringMode}
                pattern={pattern}
                fillOverride={foldAxisMatches ? '#10b981' : '#f43f5e'}
              />
            </g>
          )}

          {/* Mirror line */}
          {mirrorLine && (
            <line
              x1={mirrorLine.x1}
              y1={mirrorLine.y1}
              x2={mirrorLine.x2}
              y2={mirrorLine.y2}
              stroke={foldAxisMatches ? '#059669' : '#e11d48'}
              strokeWidth="3"
              strokeDasharray="6 4"
            />
          )}

          <circle cx="0" cy="0" r="4" fill="#0f172a" stroke="#ffffff" strokeWidth="1.4" />
        </svg>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleTestFold}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800"
          >
            <FlipHorizontal2 className="h-3.5 w-3.5" />
            Test Fold ✓ ({foldLabels[foldAxis]})
          </button>

          <button
            type="button"
            onClick={handleTestSpin}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-xs transition hover:bg-amber-600"
          >
            <RotateCw className="h-3.5 w-3.5" />
            Test Spin ★ ({spinTurnLabels[spinStep]})
          </button>
        </div>

        {(foldAxis !== 'off' || spinStep > 0) && (
          <CoachTip
            tone={
              foldAxis !== 'off'
                ? foldAxisMatches
                  ? 'aha'
                  : 'oops'
                : patternId === 'broken'
                ? 'oops'
                : patternId === 'alt' && (spinStep === 1 || spinStep === 3)
                ? 'oops'
                : 'aha'
            }
            title={foldAxis !== 'off' ? (foldAxisMatches ? 'Fold match' : 'No fold') : pattern.label}
            className="w-full max-w-xl"
          >
            {foldAxis !== 'off'
              ? foldAxisMatches
                ? `Matches across ${foldLabels[foldAxis]} line.`
                : `Colours swap on ${foldLabels[foldAxis]} line.`
              : patternId === 'alt'
              ? spinStep === 2 || spinStep === 4
                ? `Matches at ${spinTurnLabels[spinStep]}.`
                : `Gold/Coral swap at ${spinTurnLabels[spinStep]} — matches at ½ & 1 full.`
              : patternId === 'broken'
              ? '1 vertical fold line · no spin symmetry.'
              : `Matches at ${spinTurnLabels[spinStep]}.`}
          </CoachTip>
        )}
      </Scene>
    </LabShell>
  );
}

function BorderAndFourTrays() {
  const [selectedId, setSelectedId] = useState(BORDER_MOTIFS[0].id);
  const [placed, setPlaced] = useState({}); // { motifId: trayId }
  const [testingFold, setTestingFold] = useState(false);
  const [testingSpin, setTestingSpin] = useState(false);
  const [feedback, setFeedback] = useState(null); // { tone, title, text }

  const motif = BORDER_MOTIFS.find((m) => m.id === selectedId) || BORDER_MOTIFS[0];
  const sortedCount = Object.keys(placed).length;

  function pickMotif(id) {
    setSelectedId(id);
    setTestingFold(false);
    setTestingSpin(false);
    setFeedback(null);
  }

  function handleFold() {
    setTestingSpin(false);
    setTestingFold((v) => !v);
    setFeedback({
      tone: motif.fold ? 'aha' : 'oops',
      title: motif.fold ? 'Fold: YES (✓)' : 'Fold: NO',
      text: motif.foldTip,
    });
  }

  function handleSpin() {
    setTestingFold(false);
    setTestingSpin((v) => !v);
    setFeedback({
      tone: motif.spin ? 'aha' : 'oops',
      title: motif.spin ? 'Spin: YES (★)' : 'Spin: NO',
      text: motif.spinTip,
    });
  }

  function handleTrayPick(trayId) {
    if (trayId === motif.tray) {
      setPlaced((prev) => ({ ...prev, [motif.id]: trayId }));
      setFeedback({
        tone: 'aha',
        title: `Sorted into ${SYMMETRY_TRAYS.find((t) => t.id === trayId)?.label}!`,
        text: `${motif.name} has ${motif.fold ? '✓ Fold' : 'no fold'} and ${motif.spin ? '★ Spin' : 'no spin'}.`,
      });
    } else {
      const hint = !motif.fold && !motif.spin
        ? 'Test both Fold (✓) and Spin (★) — returning only at 1 full turn doesn’t count!'
        : motif.fold && !motif.spin
        ? 'Check Test Fold (✓) vs Test Spin (★): it folds neatly, does it match at ½ turn?'
        : !motif.fold && motif.spin
        ? 'Try Test Fold (✓) again — it flips backwards on a fold even though it spins cleanly!'
        : 'Look again! Try both Test Fold (✓) and Test Spin (★) — both match!';
      setFeedback({
        tone: 'oops',
        title: 'Not that tray — re-test!',
        text: hint,
      });
    }
  }

  const mirrorTransform = motif.mirrorAxis === 'h' ? 'scale(1, -1)' : 'scale(-1, 1)';
  const mirrorLine =
    motif.mirrorAxis === 'h'
      ? { x1: -60, y1: 0, x2: 60, y2: 0 }
      : { x1: 0, y1: -60, x2: 0, y2: 60 };

  return (
    <LabShell>
      <Scene className="flex flex-col items-center gap-3 p-4">
        {/* Explicit gallery label */}
        <div className="flex w-full flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
              Illustrative border shapes
            </span>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
              Added aid: Neither
            </span>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
            Sorted: {sortedCount} / {BORDER_MOTIFS.length}
          </span>
        </div>

        {/* 6-motif gallery */}
        <div className="grid w-full grid-cols-3 gap-2 sm:grid-cols-6">
          {BORDER_MOTIFS.map((m) => {
            const active = m.id === selectedId;
            const isSorted = Boolean(placed[m.id]);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => pickMotif(m.id)}
                className={`relative flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 transition ${
                  active
                    ? 'border-teal-700 bg-teal-50/70 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {isSorted && (
                  <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                )}
                <svg viewBox="-50 -50 100 100" className="h-11 w-11" aria-hidden="true">
                  <MotifArt id={m.id} scale={0.95} />
                </svg>
                <span className="text-center text-[10px] font-bold leading-tight text-slate-700">
                  {m.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Testing stage */}
        <div className="flex w-full flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 sm:flex-row sm:justify-around">
          <svg viewBox="-72 -66 144 132" className="h-36 w-36 shrink-0 sm:h-40 sm:w-40" role="img" aria-label={motif.name}>
            <circle cx="0" cy="0" r="58" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />

            {(testingFold || testingSpin) && (
              <MotifArt id={motif.id} dashed scale={1.1} />
            )}

            <g
              style={{
                transform: `rotate(${testingSpin ? 180 : 0}deg)`,
                transformOrigin: '0px 0px',
                transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              opacity={testingFold ? 0.32 : 1}
            >
              <MotifArt id={motif.id} scale={1.1} />
            </g>

            {testingFold && (
              <g transform={mirrorTransform} opacity="0.6" pointerEvents="none">
                <MotifArt
                  id={motif.id}
                  scale={1.1}
                  fillOverride={motif.fold ? '#10b981' : '#f43f5e'}
                  stroke={motif.fold ? '#047857' : '#be123c'}
                />
              </g>
            )}

            {testingFold && (
              <line
                x1={mirrorLine.x1}
                y1={mirrorLine.y1}
                x2={mirrorLine.x2}
                y2={mirrorLine.y2}
                stroke={motif.fold ? '#059669' : '#e11d48'}
                strokeWidth="2.8"
                strokeDasharray="6 4"
              />
            )}
          </svg>

          <div className="flex flex-col items-center gap-2.5 sm:items-start">
            <h3 className="text-base font-extrabold text-slate-800">{motif.name}</h3>
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              <button
                type="button"
                onClick={handleFold}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800"
              >
                <FlipHorizontal2 className="h-3.5 w-3.5" />
                {testingFold ? 'Hide Fold' : 'Test Fold (✓)'}
              </button>
              <button
                type="button"
                onClick={handleSpin}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-xs transition hover:bg-amber-600"
              >
                <RotateCw className="h-3.5 w-3.5" />
                {testingSpin ? 'Spin Back' : 'Test Spin ½ (★)'}
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                <Check className="h-3 w-3 text-emerald-600" /> Fold test
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                <Star className="h-3 w-3 fill-amber-400 text-amber-600" /> Spin test
              </span>
            </div>
          </div>
        </div>

        {/* 4 Sorting Trays from SYMMETRY_TRAYS */}
        <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
          {SYMMETRY_TRAYS.map((tray) => {
            const inTray = BORDER_MOTIFS.filter((m) => placed[m.id] === tray.id);
            const accent =
              tray.id === 'spin'
                ? 'border-amber-300 bg-amber-50/70 hover:bg-amber-100/70 text-amber-950'
                : tray.id === 'fold'
                ? 'border-emerald-300 bg-emerald-50/70 hover:bg-emerald-100/70 text-emerald-950'
                : tray.id === 'both'
                ? 'border-sky-300 bg-sky-50/70 hover:bg-sky-100/70 text-sky-950'
                : 'border-slate-300 bg-slate-100/80 hover:bg-slate-200/70 text-slate-800';
            return (
              <button
                key={tray.id}
                type="button"
                onClick={() => handleTrayPick(tray.id)}
                className={`flex min-h-[92px] cursor-pointer flex-col items-center gap-1.5 rounded-xl border-2 border-dashed p-2.5 text-center transition ${accent}`}
              >
                <span className="text-xs font-extrabold leading-tight">{tray.label}</span>
                <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-slate-700 shadow-2xs">
                  {tray.badge}
                </span>
                <div className="flex min-h-[24px] flex-wrap items-center justify-center gap-1">
                  {inTray.map((item) => (
                    <svg key={item.id} viewBox="-50 -50 100 100" className="h-6 w-6" aria-label={item.name}>
                      <MotifArt id={item.id} scale={0.95} />
                    </svg>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {feedback && (
          <CoachTip
            tone={feedback.tone}
            title={feedback.title}
            className="w-full max-w-xl"
          >
            {feedback.text}
          </CoachTip>
        )}
      </Scene>
    </LabShell>
  );
}

export default function S04PatternSortingSim() {
  const [tab, setTab] = useState('mandala'); // 'mandala' | 'trays'

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'mandala'} onClick={() => setTab('mandala')}>
          Mandala Studio
        </Pill>
        <Pill active={tab === 'trays'} onClick={() => setTab('trays')}>
          Border &amp; 4 Trays
        </Pill>
      </div>

      {tab === 'mandala' && <MandalaStudio />}
      {tab === 'trays' && <BorderAndFourTrays />}
    </div>
  );
}
