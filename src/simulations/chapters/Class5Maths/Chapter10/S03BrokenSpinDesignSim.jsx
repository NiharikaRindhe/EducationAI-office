import { useState } from 'react';
import {
  Check,
  Lock,
  Palette,
  RotateCw,
  FlipHorizontal2,
  Plus,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, FoldBadge, SpinBadge } from './Ch10Art';

const HALF_COLORS = [
  { id: 'teal', label: 'Teal', fill: '#0f766e', accent: '#fbbf24', stripe: 'none' },
  { id: 'coral', label: 'Coral', fill: '#e11d48', accent: '#fde68a', stripe: 'dots' },
  { id: 'gold', label: 'Gold', fill: '#d97706', accent: '#fef3c7', stripe: 'hatch' },
];

const QUAD_COLORS = [
  { id: 'duo', label: 'Teal + Gold', bg: '#ccfbf1', main: '#0f766e', dot: '#f59e0b' },
  { id: 'teal', label: 'All Teal', bg: '#99f6e4', main: '#0d9488', dot: '#0f766e' },
  { id: 'coral', label: 'Coral + Rose', bg: '#ffe4e6', main: '#e11d48', dot: '#fb7185' },
];

const QUARTER_LABELS = ['Start', '¼ turn', '½ turn', '¾ turn', '1 full'];
const MIRROR_OPTIONS = [
  { id: 'off', label: 'Off' },
  { id: 'v', label: 'Vertical ↕' },
  { id: 'h', label: 'Horizontal ↔' },
  { id: 'd1', label: 'Diagonal ↘' },
  { id: 'd2', label: 'Diagonal ↙' },
];

// Asymmetric kite/petal motif strictly inside local box around (0,0) so rotating around (0,48) stays inside bottom half
function KiteMotif({ fill, accent, ghost = false, stripe = 'none' }) {
  return (
    <g>
      <path
        d="M -22 18 L -8 -28 L 28 -10 L 8 18 Z"
        fill={ghost ? 'none' : fill}
        stroke={ghost ? '#0f766e' : '#0f172a'}
        strokeWidth={ghost ? 2.4 : 1.6}
        strokeDasharray={ghost ? '5 4' : undefined}
        strokeLinejoin="round"
        opacity={ghost ? 0.65 : 1}
      />
      {!ghost && (
        <>
          <line x1="-8" y1="-26" x2="8" y2="17" stroke={accent} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="24" cy="4" r="6" fill={accent} stroke="#0f172a" strokeWidth="1.2" />
          {stripe === 'dots' && (
            <>
              <circle cx="-11" cy="6" r="2.2" fill="#ffe4e6" />
              <circle cx="-4" cy="-6" r="2.2" fill="#ffe4e6" />
            </>
          )}
          {stripe === 'hatch' && (
            <path d="M -17 4 L 2 -14 M -12 14 L 10 -4" stroke="#fef3c7" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </>
      )}
      {ghost && <circle cx="24" cy="4" r="6" fill="none" stroke="#0f766e" strokeWidth="2" strokeDasharray="3 3" opacity="0.65" />}
    </g>
  );
}

// One quadrant swirl motif defined inside TL quadrant [-100, 0] x [-100, 0]
function QuadSwirl({ colorId, ghost = false }) {
  const c = QUAD_COLORS.find((x) => x.id === colorId) || QUAD_COLORS[0];
  if (ghost) {
    return (
      <g>
        <path
          d="M -86 -20 C -88 -66, -54 -88, -14 -72 C -36 -54, -44 -34, -22 -16 C -42 -10, -68 -8, -86 -20 Z"
          fill="none"
          stroke="#0f766e"
          strokeWidth="2.5"
          strokeDasharray="5 4"
        />
        <circle cx="-68" cy="-68" r="8" fill="none" stroke="#0f766e" strokeWidth="2" strokeDasharray="3 3" />
      </g>
    );
  }
  return (
    <g>
      <rect x="-100" y="-100" width="100" height="100" fill={c.bg} stroke="#cbd5e1" strokeWidth="1.5" />
      <path
        d="M -86 -20 C -88 -66, -54 -88, -14 -72 C -36 -54, -44 -34, -22 -16 C -42 -10, -68 -8, -86 -20 Z"
        fill={c.main}
        stroke="#0f172a"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="-68" cy="-68" r="8.5" fill={c.dot} stroke="#0f172a" strokeWidth="1.3" />
      <path
        d="M -72 -32 Q -52 -52 -34 -34"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </g>
  );
}

// 4-Blade Pinwheel (Spin YES = 4 clicks, Fold NO = 0 lines)
function PinwheelShape({ stroke = '#0f172a', fill = '#0f766e', accent = '#f59e0b', dashed = false, opacity = 1 }) {
  return (
    <g opacity={opacity}>
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path
            d="M 0 0 L 0 -76 L 44 -48 L 12 -14 Z"
            fill={dashed ? 'none' : fill}
            stroke={stroke}
            strokeWidth={dashed ? 2.2 : 1.6}
            strokeDasharray={dashed ? '5 4' : undefined}
            strokeLinejoin="round"
          />
          {!dashed && (
            <path d="M 4 -68 L 36 -47 L 16 -24 Z" fill={accent} opacity="0.9" />
          )}
        </g>
      ))}
      <circle
        cx="0"
        cy="0"
        r="9"
        fill={dashed ? 'none' : '#fef3c7'}
        stroke={stroke}
        strokeWidth={dashed ? 2 : 1.8}
        strokeDasharray={dashed ? '3 3' : undefined}
      />
    </g>
  );
}

// Square (Spin YES = 4 clicks, Fold YES = 4 lines)
function SquareShape({ stroke = '#0f172a', fill = '#0284c7', accent = '#bae6fd', dashed = false, opacity = 1 }) {
  return (
    <g opacity={opacity}>
      <rect
        x="-60"
        y="-60"
        width="120"
        height="120"
        rx="8"
        fill={dashed ? 'none' : fill}
        stroke={stroke}
        strokeWidth={dashed ? 2.4 : 1.8}
        strokeDasharray={dashed ? '5 4' : undefined}
      />
      {!dashed && (
        <>
          <rect x="-36" y="-36" width="72" height="72" rx="4" fill="none" stroke={accent} strokeWidth="3" />
          <circle cx="0" cy="0" r="8" fill="#fef3c7" stroke="#0f172a" strokeWidth="1.4" />
        </>
      )}
    </g>
  );
}

// Wonky Blob (Spin NO = only 1 click at full turn, Fold NO = 0 lines)
function BlobShape({ stroke = '#0f172a', fill = '#9333ea', accent = '#fde68a', dashed = false, opacity = 1 }) {
  return (
    <g opacity={opacity}>
      <path
        d="M -64 -16 C -68 -56, -24 -76, 12 -52 C 36 -38, 72 -48, 74 -8 C 76 34, 42 58, 8 62 C -26 66, -16 32, -40 24 C -62 16, -60 8, -64 -16 Z"
        fill={dashed ? 'none' : fill}
        stroke={stroke}
        strokeWidth={dashed ? 2.4 : 1.8}
        strokeDasharray={dashed ? '5 4' : undefined}
        strokeLinejoin="round"
      />
      {!dashed && (
        <circle cx="38" cy="24" r="9" fill={accent} stroke="#0f172a" strokeWidth="1.3" />
      )}
    </g>
  );
}

function getMirrorTransform(mirrorId) {
  if (mirrorId === 'v') return 'scale(-1, 1)';
  if (mirrorId === 'h') return 'scale(1, -1)';
  if (mirrorId === 'd1') return 'rotate(90) scale(1, -1)';
  if (mirrorId === 'd2') return 'rotate(-90) scale(1, -1)';
  return '';
}

function getMirrorLineCoords(mirrorId, span = 98) {
  if (mirrorId === 'v') return { x1: 0, y1: -span, x2: 0, y2: span };
  if (mirrorId === 'h') return { x1: -span, y1: 0, x2: span, y2: 0 };
  if (mirrorId === 'd1') return { x1: -span * 0.78, y1: -span * 0.78, x2: span * 0.78, y2: span * 0.78 };
  if (mirrorId === 'd2') return { x1: -span * 0.78, y1: span * 0.78, x2: span * 0.78, y2: -span * 0.78 };
  return null;
}

function HalfTurnRepair() {
  const [hasPiece, setHasPiece] = useState(false);
  const [rotSteps, setRotSteps] = useState(0); // 0=upright copy, 1=¼, 2=½ (target!), 3=¾
  const [colorIdx, setColorIdx] = useState(1); // starts Coral (wrong colour)
  const [spun, setSpun] = useState(false);

  const bottomColor = HALF_COLORS[colorIdx];
  const angleOk = hasPiece && rotSteps === 2;
  const colorOk = hasPiece && bottomColor.id === 'teal';
  const isExact = angleOk && colorOk;

  function handleAddOrRotate() {
    setSpun(false);
    if (!hasPiece) {
      setHasPiece(true);
      setRotSteps(0);
    } else {
      setRotSteps((r) => (r + 1) % 4);
    }
  }

  function handleSwapColor() {
    setSpun(false);
    if (!hasPiece) setHasPiece(true);
    setColorIdx((c) => (c + 1) % HALF_COLORS.length);
  }

  let tipTone = null;
  let tipTitle = '';
  let tipText = '';
  if (spun) {
    if (!hasPiece) {
      tipTone = 'oops';
      tipTitle = 'Missing piece';
      tipText = 'Tap Add Piece first.';
    } else if (isExact) {
      tipTone = 'aha';
      tipTitle = 'Exact match';
      tipText = 'Same spot, angle, size, and Teal colour.';
    } else if (!angleOk && !colorOk) {
      tipTone = 'oops';
      tipTitle = '2 fixes needed';
      tipText = `Fix angle (${rotSteps === 0 ? 'upright' : `${rotSteps}/4`}) and colour (${bottomColor.label} → Teal).`;
    } else if (!angleOk) {
      tipTone = 'oops';
      tipTitle = 'Angle off';
      tipText = 'Rotate bottom kite to match outline.';
    } else {
      tipTone = 'oops';
      tipTitle = 'Colour off';
      tipText = 'Swap colour to Teal.';
    }
  }

  return (
    <LabShell>
      <Scene className="flex flex-col items-center gap-3 p-4">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-slate-600">
          <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-teal-800">
            Top half: Fixed Teal
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-slate-700">
            Bottom: {hasPiece ? `${bottomColor.label} · ${rotSteps === 0 ? 'upright' : rotSteps === 1 ? '¼ turn' : rotSteps === 2 ? '½ turn' : '¾ turn'}` : 'Empty'}
          </span>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-amber-900">
            View: {spun ? 'Spun ½ turn' : 'Start'}
          </span>
        </div>

        <svg viewBox="0 0 280 250" className="h-56 w-auto max-w-full sm:h-64" role="img" aria-label="Half turn tile repair">
          <g transform="translate(140, 125)">
            {/* Base circle */}
            <circle cx="0" cy="0" r="106" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="101" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />

            {/* Spinnable tile */}
            <g
              style={{
                transform: `rotate(${spun ? 180 : 0}deg)`,
                transformOrigin: '0px 0px',
                transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Subtle half tint */}
              <path d="M -100 0 A 100 100 0 0 1 100 0 Z" fill="#f0fdfa" />
              <path d="M -100 0 A 100 100 0 0 0 100 0 Z" fill="#fffbeb" />
              <line x1="-100" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="5 4" />

              {/* Fixed Top Half */}
              <g transform="translate(0, -48)">
                <KiteMotif fill="#0f766e" accent="#fbbf24" />
              </g>

              {/* Editable Bottom Half */}
              {hasPiece ? (
                <g transform={`translate(0, 48) rotate(${rotSteps * 90})`}>
                  <KiteMotif fill={bottomColor.fill} accent={bottomColor.accent} stripe={bottomColor.stripe} />
                </g>
              ) : (
                <g transform="translate(0, 48)">
                  <rect x="-34" y="-22" width="68" height="44" rx="12" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
                  <text x="0" y="5" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="700">
                    ? Empty
                  </text>
                </g>
              )}

              {/* Top marker dot */}
              <circle cx="0" cy="-93" r="4" fill="#0f766e" />
            </g>

            {/* Ghost outline stays fixed at original top position during spin */}
            {spun && (
              <g transform="translate(0, -48)" pointerEvents="none">
                <KiteMotif fill="none" accent="none" ghost />
              </g>
            )}

            {/* Center pin */}
            <circle cx="0" cy="0" r="6" fill="#334155" stroke="#ffffff" strokeWidth="2" />
          </g>
        </svg>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleAddOrRotate}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-teal-700 bg-white px-4 py-2 text-xs font-bold text-teal-800 shadow-2xs transition hover:bg-teal-50"
          >
            {hasPiece ? <RotateCw className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {hasPiece ? 'Rotate Piece (¼)' : 'Add Piece'}
          </button>

          <button
            type="button"
            onClick={handleSwapColor}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-2xs transition hover:bg-slate-50"
          >
            <Palette className="h-3.5 w-3.5" />
            Swap Colour ({bottomColor.label})
          </button>

          <button
            type="button"
            onClick={() => setSpun((s) => !s)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {spun ? 'Spin Back' : 'Spin ½ Turn'}
          </button>
        </div>

        {tipTone && (
          <CoachTip tone={tipTone} title={tipTitle} className="w-full max-w-xl">
            {tipText}
          </CoachTip>
        )}
      </Scene>
    </LabShell>
  );
}

function QuarterTurnRepair() {
  // Sector order: 0=TL (locked), 1=TR, 2=BR, 3=BL
  const [sectors, setSectors] = useState([
    { rot: 0, colorIdx: 0 }, // locked exact
    { rot: 1, colorIdx: 0 }, // wrong turn
    { rot: 0, colorIdx: 2 }, // wrong colour
    { rot: 2, colorIdx: 1 }, // wrong turn + colour
  ]);
  const [tapMode, setTapMode] = useState('rotate'); // 'rotate' | 'color'
  const [spinStep, setSpinStep] = useState(0); // 0=start, 1=¼, 2=½, 3=¾, 4=1 full
  const [matchedSteps, setMatchedSteps] = useState([]); // array of step numbers 1..4 that matched
  const [showTrap, setShowTrap] = useState(false);

  const isTileFixed = sectors.every((s) => s.rot === 0 && s.colorIdx === 0);

  function updateSector(idx) {
    if (idx === 0) return; // locked
    setShowTrap(false);
    setSpinStep(0);
    setMatchedSteps([]);
    setSectors((prev) =>
      prev.map((sec, i) => {
        if (i !== idx) return sec;
        if (tapMode === 'rotate') {
          return { ...sec, rot: (sec.rot + 1) % 4 };
        }
        return { ...sec, colorIdx: (sec.colorIdx + 1) % QUAD_COLORS.length };
      }),
    );
  }

  function handleSpinStep() {
    setShowTrap(false);
    const next = spinStep >= 4 ? 1 : spinStep + 1;
    setSpinStep(next);
    if (spinStep >= 4) {
      setMatchedSteps(isTileFixed || next === 4 ? [next] : []);
      return;
    }
    const matchesAtStep = next === 4 || isTileFixed;
    if (matchesAtStep) {
      setMatchedSteps((prev) => (prev.includes(next) ? prev : [...prev, next]));
    }
  }

  const sectorNames = ['TL', 'TR', 'BR', 'BL'];
  const wrongOnes = sectors
    .map((s, i) => ({ name: sectorNames[i], ok: s.rot === 0 && s.colorIdx === 0 }))
    .filter((x) => !x.ok)
    .map((x) => x.name);

  let tipTone = null;
  let tipTitle = '';
  let tipText = '';
  if (showTrap) {
    tipTone = 'oops';
    tipTitle = 'Count = 4';
    tipText = 'Skip start — count ¼, ½, ¾, 1 full = 4 clicks.';
  } else if (spinStep > 0) {
    if (isTileFixed && spinStep === 4) {
      tipTone = 'aha';
      tipTitle = '4 clicks';
      tipText = '¼, ½, ¾, and 1 full all match.';
    } else if (isTileFixed) {
      tipTone = 'aha';
      tipTitle = `Click ${matchedSteps.length}/4`;
      tipText = `Matches at ${QUARTER_LABELS[spinStep]}.`;
    } else {
      tipTone = 'oops';
      tipTitle = spinStep === 4 ? '1 full alone ≠ ★' : `Off at ${QUARTER_LABELS[spinStep]}`;
      tipText = `Fix ${wrongOnes.join(', ')} to match TL.`;
    }
  } else if (isTileFixed) {
    tipTone = 'aha';
    tipTitle = 'Fixed';
    tipText = 'All 4 corners match — press Spin Slow & Count.';
  }

  return (
    <LabShell>
      <Scene className="flex flex-col items-center gap-3 p-4">
        {/* Tap mode pills + Match counter */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Pill active={tapMode === 'rotate'} onClick={() => setTapMode('rotate')}>
            Tap sector = Turn ¼
          </Pill>
          <Pill active={tapMode === 'color'} onClick={() => setTapMode('color')}>
            Tap sector = Colour
          </Pill>
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
            <Check className="h-3.5 w-3.5 text-amber-600" />
            Matches: {matchedSteps.length} / 4
          </span>
        </div>

        <svg viewBox="0 0 280 250" className="h-56 w-auto max-w-full sm:h-64" role="img" aria-label="Quarter turn 2 by 2 tile repair">
          <g transform="translate(140, 125)">
            {/* Tile rotating container */}
            <g
              style={{
                transform: `rotate(${spinStep * 90}deg)`,
                transformOrigin: '0px 0px',
                transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {sectors.map((sec, i) => {
                const isLocked = i === 0;
                const badgeX = i === 0 || i === 3 ? -84 : 84;
                const badgeY = i === 0 || i === 1 ? -84 : 84;
                return (
                  <g
                    key={i}
                    transform={`rotate(${i * 90})`}
                    onClick={() => updateSector(i)}
                    className={isLocked ? '' : 'cursor-pointer'}
                    role={isLocked ? undefined : 'button'}
                    aria-label={isLocked ? 'Top-left locked sector' : `Edit ${sectorNames[i]} sector`}
                  >
                    <g transform={`translate(-50, -50) rotate(${sec.rot * 90}) translate(50, 50)`}>
                      <QuadSwirl colorId={QUAD_COLORS[sec.colorIdx].id} />
                    </g>
                    {isLocked && (
                      <g transform={`translate(${badgeX}, ${badgeY})`}>
                        <circle r="11" fill="#0f766e" stroke="#ffffff" strokeWidth="1.5" />
                        <Lock x="-5" y="-5" width="10" height="10" color="#ffffff" />
                      </g>
                    )}
                    {!isLocked && (
                      <g transform={`translate(-50, -50)`}>
                        <rect x="-46" y="-46" width="92" height="92" fill="transparent" />
                      </g>
                    )}
                    <title>{isLocked ? 'Locked TL' : `Tap to change ${sectorNames[i]}`}</title>
                  </g>
                );
              })}

              {/* Outer crisp border */}
              <rect x="-100" y="-100" width="200" height="200" rx="6" fill="none" stroke="#334155" strokeWidth="3" />
              <line x1="0" y1="-100" x2="0" y2="100" stroke="#334155" strokeWidth="2" />
              <line x1="-100" y1="0" x2="100" y2="0" stroke="#334155" strokeWidth="2" />
            </g>

            {/* Fixed ghost outline when spinning */}
            {spinStep > 0 && (
              <g pointerEvents="none">
                {[0, 90, 180, 270].map((deg) => (
                  <g key={deg} transform={`rotate(${deg})`}>
                    <QuadSwirl colorId="duo" ghost />
                  </g>
                ))}
              </g>
            )}

            {/* Sector labels outside tile */}
            <text x="-112" y="-82" textAnchor="end" fontSize="11" fontWeight="700" fill="#0f766e">TL</text>
            <text x="112" y="-82" textAnchor="start" fontSize="11" fontWeight="700" fill="#475569">TR</text>
            <text x="112" y="90" textAnchor="start" fontSize="11" fontWeight="700" fill="#475569">BR</text>
            <text x="-112" y="90" textAnchor="end" fontSize="11" fontWeight="700" fill="#475569">BL</text>

            {/* Center hub */}
            <circle cx="0" cy="0" r="6" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
          </g>
        </svg>

        {/* Quarter step progress pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-400">
            Start (skip)
          </span>
          {[1, 2, 3, 4].map((step) => {
            const active = spinStep === step;
            const matched = matchedSteps.includes(step);
            return (
              <span
                key={step}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-bold transition ${
                  matched
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                    : active
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                {matched ? '✓ ' : ''}
                {QUARTER_LABELS[step]}
              </span>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleSpinStep}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800"
          >
            <RotateCw className="h-3.5 w-3.5" />
            {spinStep === 0 ? 'Spin Slow & Count' : spinStep < 4 ? `Next Stop (${QUARTER_LABELS[spinStep + 1]})` : 'Spin Again (¼)'}
          </button>

          <button
            type="button"
            onClick={() => setShowTrap(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-100"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Count Start + Finish = 5?
          </button>
        </div>

        {tipTone && (
          <CoachTip tone={tipTone} title={tipTitle} className="w-full max-w-xl">
            {tipText}
          </CoachTip>
        )}
      </Scene>
    </LabShell>
  );
}

function PinwheelVsSquare() {
  const [shapeId, setShapeId] = useState('pinwheel'); // 'pinwheel' | 'square' | 'blob'
  const [spinStep, setSpinStep] = useState(0); // 0..4
  const [mirrorIdx, setMirrorIdx] = useState(0); // 0..4
  const [testedSpin, setTestedSpin] = useState(false);
  const [testedFold, setTestedFold] = useState(false);

  const meta = {
    pinwheel: {
      name: '4-Blade Pinwheel',
      spinYes: true,
      spinNote: '4 clicks (¼, ½, ¾, 1 full)',
      foldYes: false,
      foldNote: '0 mirror lines',
      tip: 'Spin YES (4 clicks), Fold NO (0 lines).',
    },
    square: {
      name: 'Square',
      spinYes: true,
      spinNote: '4 clicks (¼, ½, ¾, 1 full)',
      foldYes: true,
      foldNote: '4 mirror lines',
      tip: 'Spin YES (4 clicks) · Fold YES (4 lines).',
    },
    blob: {
      name: 'Wonky Blob',
      spinYes: false,
      spinNote: '1 full alone ≠ ★',
      foldYes: false,
      foldNote: '0 mirror lines',
      tip: '1 full alone ≠ ★ · Fold NO.',
    },
  }[shapeId];

  const activeMirror = MIRROR_OPTIONS[mirrorIdx];
  const mirrorLine = getMirrorLineCoords(activeMirror.id);
  const mirrorTransform = getMirrorTransform(activeMirror.id);

  function selectShape(id) {
    setShapeId(id);
    setSpinStep(0);
    setMirrorIdx(0);
    setTestedSpin(false);
    setTestedFold(false);
  }

  function handleSpin() {
    setTestedSpin(true);
    setMirrorIdx(0);
    setSpinStep((s) => (s >= 4 ? 1 : s + 1));
  }

  function handleMirror() {
    setTestedFold(true);
    setSpinStep(0);
    setMirrorIdx((m) => (m + 1) % MIRROR_OPTIONS.length);
  }

  function renderShape(props) {
    if (shapeId === 'pinwheel') return <PinwheelShape {...props} />;
    if (shapeId === 'square') return <SquareShape {...props} />;
    return <BlobShape {...props} />;
  }

  return (
    <LabShell>
      <Scene className="flex flex-col items-center gap-3 p-4">
        {/* Shape toggles */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Pill active={shapeId === 'pinwheel'} onClick={() => selectShape('pinwheel')}>
            4-Blade Pinwheel
          </Pill>
          <Pill active={shapeId === 'square'} onClick={() => selectShape('square')}>
            Square
          </Pill>
          <Pill active={shapeId === 'blob'} onClick={() => selectShape('blob')}>
            Wonky Blob
          </Pill>
        </div>

        {/* Independent Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="inline-flex items-center gap-1.5">
            <SpinBadge yes={testedSpin ? meta.spinYes : false} label="Spin" />
            <span className="text-[11px] font-semibold text-slate-600">
              {testedSpin ? meta.spinNote : 'Tap Spin to test'}
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5">
            <FoldBadge yes={testedFold ? meta.foldYes : false} label="Fold" />
            <span className="text-[11px] font-semibold text-slate-600">
              {testedFold ? meta.foldNote : 'Tap Mirror Line to test'}
            </span>
          </div>
        </div>

        <svg viewBox="0 0 280 230" className="h-52 w-auto max-w-full sm:h-60" role="img" aria-label={`${meta.name} spin and fold test`}>
          <g transform="translate(140, 115)">
            {/* Subtle base ring */}
            <circle cx="0" cy="0" r="90" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />

            {/* Original ghost when testing spin or fold */}
            {(spinStep > 0 || activeMirror.id !== 'off') && (
              <g pointerEvents="none">
                {renderShape({ stroke: '#64748b', dashed: true, opacity: 0.65 })}
              </g>
            )}

            {/* Main rotated shape */}
            <g
              style={{
                transform: `rotate(${spinStep * 90}deg)`,
                transformOrigin: '0px 0px',
                transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {renderShape({ opacity: activeMirror.id !== 'off' ? 0.35 : 1 })}
            </g>

            {/* Reflected overlay when mirror line is active */}
            {activeMirror.id !== 'off' && (
              <g transform={mirrorTransform} opacity="0.88" pointerEvents="none">
                {renderShape({
                  stroke: meta.foldYes ? '#059669' : '#e11d48',
                  fill: meta.foldYes ? '#10b981' : '#f43f5e',
                  accent: meta.foldYes ? '#d1fae5' : '#ffe4e6',
                  opacity: 0.55,
                })}
              </g>
            )}

            {/* Mirror line */}
            {mirrorLine && (
              <line
                x1={mirrorLine.x1}
                y1={mirrorLine.y1}
                x2={mirrorLine.x2}
                y2={mirrorLine.y2}
                stroke={meta.foldYes ? '#059669' : '#e11d48'}
                strokeWidth="3"
                strokeDasharray="7 5"
              />
            )}

            <circle cx="0" cy="0" r="5" fill="#0f172a" stroke="#ffffff" strokeWidth="1.8" />
          </g>
        </svg>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleSpin}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-xs transition hover:bg-amber-600"
          >
            <RotateCw className="h-3.5 w-3.5" />
            Spin ({spinStep === 0 ? 'start → ¼' : spinStep < 4 ? QUARTER_LABELS[spinStep] : '1 full'})
          </button>

          <button
            type="button"
            onClick={handleMirror}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800"
          >
            <FlipHorizontal2 className="h-3.5 w-3.5" />
            Slide Mirror Line ({activeMirror.label})
          </button>
        </div>

        {(testedSpin || testedFold) && (
          <CoachTip
            tone={shapeId === 'square' ? 'aha' : 'info'}
            title={meta.name}
            className="w-full max-w-xl"
          >
            {activeMirror.id !== 'off' && shapeId === 'pinwheel'
              ? `${activeMirror.label} fold bends opposite — no match.`
              : activeMirror.id !== 'off' && shapeId === 'square'
              ? `Exact fold match on ${activeMirror.label} line.`
              : meta.tip}
          </CoachTip>
        )}
      </Scene>
    </LabShell>
  );
}

export default function S03BrokenSpinDesignSim() {
  const [tab, setTab] = useState('half'); // 'half' | 'quarter' | 'compare'

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'half'} onClick={() => setTab('half')}>
          Half-Turn Repair
        </Pill>
        <Pill active={tab === 'quarter'} onClick={() => setTab('quarter')}>
          Quarter-Turn Repair
        </Pill>
        <Pill active={tab === 'compare'} onClick={() => setTab('compare')}>
          Pinwheel vs Square
        </Pill>
      </div>

      {tab === 'half' && <HalfTurnRepair />}
      {tab === 'quarter' && <QuarterTurnRepair />}
      {tab === 'compare' && <PinwheelVsSquare />}
    </div>
  );
}
