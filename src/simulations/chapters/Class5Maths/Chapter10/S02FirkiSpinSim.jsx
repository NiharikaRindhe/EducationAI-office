import { useState } from 'react';
import {
  FlipHorizontal2,
  FlipVertical2,
  Pin,
  RotateCcw,
  RotateCw,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, FoldBadge, SpinBadge } from './Ch10Art';
import { DIGIT_ITEMS } from './ch10Configs';

// Fraction turns strictly as fractions (no degrees shown in primary UI)
const FIRKI_TURNS = [
  { id: '0', label: 'Start', value: 0 },
  { id: '1/8', label: '⅛', value: 0.125 },
  { id: '1/4', label: '¼', value: 0.25 },
  { id: '1/2', label: '½', value: 0.5 },
  { id: '3/4', label: '¾', value: 0.75 },
  { id: '1', label: '1 full', value: 1 },
];

const SPIN_TURNS = [
  { id: '0', label: 'Start', value: 0 },
  { id: '1/4', label: '¼', value: 0.25 },
  { id: '1/2', label: '½', value: 0.5 },
  { id: '3/4', label: '¾', value: 0.75 },
  { id: '1', label: '1 full', value: 1 },
];

const CRAFT_STEPS = [
  { id: 1, label: '1. Diagonal X' },
  { id: 2, label: '2. Cut Halfway' },
  { id: 3, label: '3. Fold Corners' },
  { id: 4, label: '4. Pin & Spin!' },
];

// Single bright firki blade pointing upward-right from centre (0, 0)
function FirkiBlade({ fill, stroke, isGhost = false }) {
  const path = 'M 0 0 L -22 -52 L 0 -86 L 34 -42 Z';
  return (
    <path
      d={path}
      fill={isGhost ? 'none' : fill}
      stroke={isGhost ? '#94a3b8' : stroke}
      strokeWidth={isGhost ? 2.5 : 2.5}
      strokeDasharray={isGhost ? '5 4' : undefined}
      strokeLinejoin="round"
      opacity={isGhost ? 0.65 : 1}
    />
  );
}

function FirkiWheel({ isGhost = false }) {
  const blades = [
    { rot: 0, fill: '#f43f5e', stroke: '#be123c' },
    { rot: 90, fill: '#f59e0b', stroke: '#b45309' },
    { rot: 180, fill: '#0d9488', stroke: '#115e59' },
    { rot: 270, fill: '#7c3aed', stroke: '#5b21b6' },
  ];
  return (
    <g>
      {blades.map((b) => (
        <g key={b.rot} transform={`rotate(${b.rot})`}>
          <FirkiBlade fill={b.fill} stroke={b.stroke} isGhost={isGhost} />
        </g>
      ))}
      {/* Tracking sticker dot — explicitly excluded from shape match check! */}
      {!isGhost ? (
        <g transform="translate(0, -64)">
          <circle r="8" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <circle r="3.5" fill="#0f172a" />
        </g>
      ) : null}
    </g>
  );
}

function FirkiTab() {
  const [step, setStep] = useState(1);
  const [cutTooFar, setCutTooFar] = useState(false);
  const [turn, setTurn] = useState(0);

  const cx = 210;
  const cy = 126;
  const half = 76; // Square firki paper is 152x152

  const isExactQuarterMatch = turn === 0.25 || turn === 0.5 || turn === 0.75;
  const isEighth = turn === 0.125;
  const isFull = turn === 1;

  const activeTurnLabel = FIRKI_TURNS.find((t) => t.value === turn)?.label || 'Start';

  const handleStepChange = (next) => {
    setStep(next);
    if (next !== 2) setCutTooFar(false);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* 4-Step Craft Warm-Up Pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {CRAFT_STEPS.map((s) => (
          <Pill key={s.id} active={step === s.id} onClick={() => handleStepChange(s.id)}>
            {s.label}
          </Pill>
        ))}
      </div>

      {/* Main Firki Scene */}
      <Scene className="px-2 py-2 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
            {step === 4 ? (
              <>
                <Pin className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                Turn: {activeTurnLabel}
              </>
            ) : (
              <>
                <Scissors className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                Step {step} of 4
              </>
            )}
          </span>
          {step === 4 ? (
            <SpinBadge
              yes={isExactQuarterMatch}
              label={isFull ? '1 full alone ≠ ★' : 'Spin match'}
            />
          ) : (
            <span className="text-[11px] font-semibold text-slate-500">
              Fractions only (¼ ½ ¾ 1 full)
            </span>
          )}
        </div>

        <svg
          viewBox="0 0 420 250"
          className="mx-auto block h-auto w-full max-w-[460px] select-none"
          role="img"
          aria-label="Interactive paper firki craft and spin simulator"
        >
          <rect x="24" y="12" width="372" height="226" rx="16" fill="#f8fafc" stroke="#e2e8f0" />

          {step === 1 ? (
            <g transform={`translate(${cx}, ${cy})`}>
              <rect
                x={-half}
                y={-half}
                width={half * 2}
                height={half * 2}
                rx="6"
                fill="#fef3c7"
                stroke="#d97706"
                strokeWidth="2.5"
              />
              {/* Diagonal X fold creases */}
              <line x1={-half} y1={-half} x2={half} y2={half} stroke="#0f766e" strokeWidth="2.5" strokeDasharray="6 5" />
              <line x1={half} y1={-half} x2={-half} y2={half} stroke="#0f766e" strokeWidth="2.5" strokeDasharray="6 5" />
              <circle cx="0" cy="0" r="6" fill="#0f766e" />
              <text x="0" y="99" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                Fold both diagonals to mark an X
              </text>
            </g>
          ) : null}

          {step === 2 ? (
            <g transform={`translate(${cx}, ${cy})`}>
              {/* When cutTooFar is true, show 4 triangles separating slightly! */}
              {[0, 90, 180, 270].map((rot, idx) => {
                const colors = ['#fecdd3', '#fde68a', '#99f6e4', '#ddd6fe'];
                const strokes = ['#e11d48', '#d97706', '#0d9488', '#7c3aed'];
                const pull = cutTooFar ? 10 : 0;
                return (
                  <g
                    key={rot}
                    transform={`rotate(${rot}) translate(0, ${-pull})`}
                    style={{ transition: 'transform 350ms ease' }}
                  >
                    <path
                      d={`M 0 0 L ${-half} ${-half} L ${half} ${-half} Z`}
                      fill={colors[idx]}
                      stroke={strokes[idx]}
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}

              {!cutTooFar ? (
                <>
                  {/* Outer square frame */}
                  <rect
                    x={-half}
                    y={-half}
                    width={half * 2}
                    height={half * 2}
                    rx="4"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="2"
                  />
                  {/* Cut lines stopping halfway */}
                  {[
                    [-half, -half, -half / 2, -half / 2],
                    [half, -half, half / 2, -half / 2],
                    [half, half, half / 2, half / 2],
                    [-half, half, -half / 2, half / 2],
                  ].map(([x1, y1, x2, y2], i) => (
                    <g key={i}>
                      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#be123c" strokeWidth="3.5" strokeLinecap="round" />
                      {/* Stop dot halfway toward centre */}
                      <circle cx={x2} cy={y2} r="7" fill="#0d9488" stroke="#ffffff" strokeWidth="2" />
                    </g>
                  ))}
                  {/* Uncut centre safe zone */}
                  <circle cx="0" cy="0" r="24" fill="#ffffff" fillOpacity="0.45" stroke="#0d9488" strokeWidth="2" strokeDasharray="4 4" />
                  <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill="#115e59">
                    KEEP
                  </text>
                </>
              ) : (
                <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">
                  Loose pieces!
                </text>
              )}

              <text x="0" y="101" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={cutTooFar ? '#b45309' : '#475569'}>
                {cutTooFar ? 'Cut straight through — it fell apart!' : 'Snip only to each teal stop-dot'}
              </text>
            </g>
          ) : null}

          {step === 3 ? (
            <g transform={`translate(${cx}, ${cy})`}>
              {/* Soft base square outline */}
              <rect
                x={-half}
                y={-half}
                width={half * 2}
                height={half * 2}
                rx="6"
                fill="#f1f5f9"
                stroke="#cbd5e1"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              {/* 4 folded blade curls pointing toward centre */}
              <FirkiWheel />
              {/* Little curved arrow hints showing corner fold-in */}
              <circle cx="0" cy="0" r="10" fill="#e2e8f0" stroke="#475569" strokeWidth="2" strokeDasharray="3 2" />
              <text x="0" y="101" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                Fold every other corner to the centre
              </text>
            </g>
          ) : null}

          {step === 4 ? (
            <g transform={`translate(${cx}, ${cy})`}>
              {/* Faded ghost outline underneath */}
              <FirkiWheel isGhost />

              {/* Rotating 4-blade firki */}
              <g
                style={{
                  transform: `rotate(${turn * 360}deg)`,
                  transformOrigin: '0px 0px',
                  transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <FirkiWheel />
              </g>

              {/* Virtual wooden stick + shiny centre pin */}
              <circle cx="0" cy="0" r="10" fill="#334155" stroke="#ffffff" strokeWidth="2.5" />
              <circle cx="-2.5" cy="-2.5" r="3" fill="#cbd5e1" />
            </g>
          ) : null}
        </svg>

        {step === 4 ? (
          <div className="flex items-center justify-center gap-1.5 pb-1 text-[11px] font-semibold text-slate-600">
            <span
              className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-slate-900 bg-white"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-slate-900" />
            </span>
            Dot excluded from shape match
          </div>
        ) : null}
      </Scene>

      {/* Step-specific Controls */}
      {step === 2 ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Pill active={cutTooFar} onClick={() => setCutTooFar((v) => !v)}>
            {cutTooFar ? 'Undo cut past dot' : 'Cut past dot?'}
          </Pill>
          <button
            type="button"
            onClick={() => handleStepChange(3)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-teal-700 bg-teal-700 px-4 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800"
          >
            Next: Fold Corners
          </button>
        </div>
      ) : step === 4 ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {FIRKI_TURNS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTurn(t.value)}
              className={`min-w-[3.4rem] cursor-pointer rounded-full border px-4 py-2 text-sm font-extrabold transition ${
                turn === t.value
                  ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => handleStepChange(step + 1)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-teal-700 bg-teal-700 px-5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800"
          >
            Next Step
          </button>
          <Pill active={false} onClick={() => handleStepChange(4)}>
            Jump to Pin &amp; Spin!
          </Pill>
        </div>
      )}

      {/* CoachTip */}
      {step === 2 && cutTooFar ? (
        <CoachTip tone="oops" title="Cut too far">
          Stop at the dot or it splits into 4 pieces.
        </CoachTip>
      ) : step === 4 && isEighth ? (
        <CoachTip tone="oops" title="No match">
          At <strong>⅛ turn</strong>, blades miss the outline.
        </CoachTip>
      ) : step === 4 && isExactQuarterMatch ? (
        <CoachTip tone="aha" title={`Match (${activeTurnLabel})`}>
          Lands on outline (dot excluded).
        </CoachTip>
      ) : step === 4 && isFull ? (
        <CoachTip tone="info" title="1 full alone ≠ ★">
          Every shape returns at 1 full — try ¼, ½, or ¾.
        </CoachTip>
      ) : null}
    </div>
  );
}

// Combined items for Tab 2: H, F, plus all DIGIT_ITEMS (with stick 1 & hook 1)
const GLYPH_ITEMS = [
  {
    id: 'H',
    label: 'H',
    fold: true,
    foldAxis: 'both',
    spinHalf: true,
    note: 'Block H folds vertically & horizontally AND matches at ½ turn!',
  },
  {
    id: 'F',
    label: 'F',
    fold: false,
    foldAxis: 'none',
    spinHalf: false,
    note: 'F has NO fold match and NO spin match before 1 full turn!',
  },
  ...DIGIT_ITEMS.map((d) => ({
    ...d,
    foldAxis:
      d.id === '3'
        ? 'horizontal'
        : d.id === '0' || d.id === '1_plain' || d.id === '8'
        ? 'both'
        : 'none',
  })),
];

// Mathematically symmetric geometric SVG glyphs centred at (0, 0), height ~100px
// Note: '9' is rendered as '6' rotated 180° so the half-turn look-alike is pixel-exact!
function SymmetricGlyph({ id, fill = '#0f766e', isGhost = false }) {
  const strokeCol = isGhost ? '#94a3b8' : fill;
  const sw = 16;
  const dash = isGhost ? '5 4' : undefined;
  const strokeStyle = {
    fill: 'none',
    stroke: strokeCol,
    strokeWidth: isGhost ? 4 : sw,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeDasharray: dash,
    opacity: isGhost ? 0.55 : 1,
  };

  if (id === 'H') {
    return (
      <g {...strokeStyle}>
        <line x1="-26" y1="-44" x2="-26" y2="44" />
        <line x1="26" y1="-44" x2="26" y2="44" />
        <line x1="-26" y1="0" x2="26" y2="0" />
      </g>
    );
  }
  if (id === 'F') {
    return (
      <g {...strokeStyle}>
        <line x1="-24" y1="-44" x2="-24" y2="44" />
        <line x1="-24" y1="-44" x2="26" y2="-44" />
        <line x1="-24" y1="-2" x2="14" y2="-2" />
      </g>
    );
  }
  if (id === '0') {
    return <rect x="-26" y="-44" width="52" height="88" rx="26" {...strokeStyle} />;
  }
  if (id === '1_plain') {
    return <line x1="0" y1="-44" x2="0" y2="44" {...strokeStyle} />;
  }
  if (id === '1_hook') {
    return (
      <g {...strokeStyle}>
        <polyline points="-22,-22 0,-44 0,44" />
        <line x1="-24" y1="44" x2="24" y2="44" />
      </g>
    );
  }
  if (id === '2') {
    return (
      <path
        d="M -24 -22 A 24 22 0 0 1 24 -22 C 24 2 -24 14 -24 44 L 26 44"
        {...strokeStyle}
      />
    );
  }
  if (id === '3') {
    // Exact horizontal mirror symmetry across y = 0!
    return (
      <path
        d="M -22 -42 L 4 -42 A 21 21 0 0 1 4 0 L -12 0 L 4 0 A 21 21 0 0 1 4 42 L -22 42"
        {...strokeStyle}
      />
    );
  }
  if (id === '4') {
    return (
      <g {...strokeStyle}>
        <polyline points="12,44 12,-44 -26,16 28,16" />
      </g>
    );
  }
  if (id === '5') {
    return (
      <path
        d="M 22 -44 L -20 -44 L -22 -4 L 2 -4 A 24 24 0 1 1 -22 30"
        {...strokeStyle}
      />
    );
  }
  if (id === '6') {
    return (
      <g {...strokeStyle}>
        <circle cx="0" cy="18" r="24" />
        <path d="M -24 18 L -24 -12 C -24 -36 -6 -46 18 -40" />
      </g>
    );
  }
  if (id === '9') {
    // Exact 180° rotation of 6 so spinning ½ turn turns 6 <-> 9 pixel-for-pixel!
    return (
      <g transform="rotate(180)" {...strokeStyle}>
        <circle cx="0" cy="18" r="24" />
        <path d="M -24 18 L -24 -12 C -24 -36 -6 -46 18 -40" />
      </g>
    );
  }
  if (id === '7') {
    return <polyline points="-26,-44 26,-44 -12,44" {...strokeStyle} />;
  }
  // 8 — exact vertical, horizontal & ½-turn symmetry!
  return (
    <g {...strokeStyle}>
      <circle cx="0" cy="-21" r="21" />
      <circle cx="0" cy="21" r="21" />
    </g>
  );
}

function LettersDigitsTab() {
  const [selectedId, setSelectedId] = useState('H');
  const [turn, setTurn] = useState(0);
  const [mirrorOn, setMirrorOn] = useState(false);

  const item = GLYPH_ITEMS.find((g) => g.id === selectedId) || GLYPH_ITEMS[0];
  const isHalfTurn = turn === 0.5;
  const isFullTurn = turn === 1;
  const isLookAlike = Boolean(item.lookAlike);
  const mirrorAxis = item.foldAxis === 'horizontal' ? 'horizontal' : 'vertical';

  const handleSelect = (id) => {
    setSelectedId(id);
    setTurn(0);
    setMirrorOn(false);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Selector Pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {GLYPH_ITEMS.map((g) => (
          <Pill
            key={g.id}
            active={selectedId === g.id}
            onClick={() => handleSelect(g.id)}
            className="px-3 font-mono text-xs"
          >
            {g.label}
          </Pill>
        ))}
      </div>

      {/* Scene */}
      <Scene className="px-2 py-2 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1">
          <span className="text-[11px] font-semibold text-slate-500">
            Symmetric block font
          </span>
          <div className="flex items-center gap-1.5">
            <FoldBadge yes={item.fold} label="Fold" />
            <SpinBadge yes={item.spinHalf} label="½ Spin" />
          </div>
        </div>

        <svg
          viewBox="0 0 420 212"
          className="mx-auto block h-auto w-full max-w-[440px] select-none"
          role="img"
          aria-label={`Glyph ${item.label} rotated and mirror tested`}
        >
          <rect x="28" y="12" width="364" height="188" rx="16" fill="#f8fafc" stroke="#e2e8f0" />

          {/* Ghost outline of resting glyph */}
          <g transform="translate(210, 106)">
            <SymmetricGlyph id={item.id} isGhost />
          </g>

          {/* Animated active glyph */}
          <g
            transform="translate(210, 106)"
          >
            <g
              style={{
                transform: `rotate(${turn * 360}deg) scale(${
                  mirrorOn && mirrorAxis === 'vertical' ? -1 : 1
                }, ${mirrorOn && mirrorAxis === 'horizontal' ? -1 : 1})`,
                transformOrigin: '0px 0px',
                transition: 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <SymmetricGlyph
                id={item.id}
                fill={
                  isLookAlike && isHalfTurn
                    ? '#d97706'
                    : item.spinHalf && isHalfTurn
                    ? '#059669'
                    : '#0f766e'
                }
              />
            </g>
          </g>

          {/* Mirror fold line(s) when active */}
          {mirrorOn ? (
            mirrorAxis === 'horizontal' ? (
              <line
                x1="120"
                y1="106"
                x2="300"
                y2="106"
                stroke={item.fold ? '#059669' : '#d97706'}
                strokeWidth="3.5"
                strokeDasharray="7 5"
                strokeLinecap="round"
              />
            ) : (
              <>
                <line
                  x1="210"
                  y1="24"
                  x2="210"
                  y2="188"
                  stroke={item.fold ? '#059669' : '#d97706'}
                  strokeWidth="3.5"
                  strokeDasharray="7 5"
                  strokeLinecap="round"
                />
                {item.foldAxis === 'both' ? (
                  <line
                    x1="120"
                    y1="106"
                    x2="300"
                    y2="106"
                    stroke="#059669"
                    strokeWidth="2.5"
                    strokeDasharray="6 5"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                ) : null}
              </>
            )
          ) : null}

          {/* Small status badge at bottom of frame */}
          {isLookAlike && isHalfTurn ? (
            <g transform="translate(210, 184)">
              <rect x="-86" y="-11" width="172" height="22" rx="11" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="0" y="3.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">
                Turned into a {item.lookAlike}!
              </text>
            </g>
          ) : null}
        </svg>
      </Scene>

      {/* Controls: ¼, ½, ¾, 1 full + Mirror Fold toggle */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {SPIN_TURNS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTurn(t.value)}
            className={`min-w-[3.2rem] cursor-pointer rounded-full border px-3.5 py-2 text-sm font-extrabold transition ${
              turn === t.value
                ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
                : 'border-slate-300 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50'
            }`}
          >
            {t.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setMirrorOn((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
            mirrorOn
              ? 'border-violet-700 bg-violet-700 text-white shadow-sm'
              : 'border-violet-300 bg-violet-50 text-violet-900 hover:bg-violet-100'
          }`}
        >
          {mirrorAxis === 'horizontal' ? (
            <FlipVertical2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <FlipHorizontal2 className="h-4 w-4" aria-hidden="true" />
          )}
          Mirror Fold
        </button>
      </div>

      {/* CoachTip */}
      {isLookAlike && isHalfTurn ? (
        <CoachTip tone="oops" title="Look-alike">
          Turned into <strong>{item.lookAlike}</strong> — not itself.
        </CoachTip>
      ) : isFullTurn ? (
        <CoachTip tone="info" title="1 full alone ≠ ★">
          Every shape returns at 1 full turn.
        </CoachTip>
      ) : (turn === 0.25 || turn === 0.75) ? (
        <CoachTip tone="oops" title={`No match (${turn === 0.25 ? '¼' : '¾'})`}>
          Try <strong>½</strong> turn.
        </CoachTip>
      ) : isHalfTurn && item.spinHalf ? (
        <CoachTip tone="aha" title="½ match">
          {item.note}
        </CoachTip>
      ) : mirrorOn && !item.fold ? (
        <CoachTip tone="oops" title="No fold">
          {item.note}
        </CoachTip>
      ) : mirrorOn && item.fold ? (
        <CoachTip tone="aha" title="Fold match">
          {item.note}
        </CoachTip>
      ) : null}
    </div>
  );
}

const WHOLE_NUMBERS = [
  { id: '11', chars: ['1', '1'], dependsOnOne: true },
  { id: '1001', chars: ['1', '0', '0', '1'], dependsOnOne: true },
  { id: '69', chars: ['6', '9'], dependsOnOne: false },
  { id: '808', chars: ['8', '0', '8'], dependsOnOne: false },
  { id: '12', chars: ['1', '2'], dependsOnOne: true },
];

function getWholeNumberFacts(numId, oneStyle) {
  const isStick = oneStyle === 'stick';
  if (numId === '11') {
    return {
      fold: isStick,
      spinHalf: isStick,
      note: isStick
        ? 'With stick 1, 11 folds both ways AND matches at ½ turn!'
        : 'With hook 1, 11 loses both its fold AND its ½-turn match!',
    };
  }
  if (numId === '1001') {
    return {
      fold: isStick,
      spinHalf: isStick,
      note: isStick
        ? 'With stick 1, 1001 folds both ways AND matches rigidly at ½ turn!'
        : 'With hook 1, 1001 flips awkwardly — NO fold and NO ½-turn match!',
    };
  }
  if (numId === '69') {
    return {
      fold: false,
      spinHalf: true,
      note: 'Spin the WHOLE strip ½ turn: left 6 moves right as 9, and right 9 moves left as 6 — it still reads 69!',
    };
  }
  if (numId === '808') {
    return {
      fold: true,
      spinHalf: true,
      note: '808 is a superstar: folds both ways AND matches rigidly at ½ turn!',
    };
  }
  // 12
  return {
    fold: false,
    spinHalf: false,
    note: '12 has NO fold match and NO ½-turn match (the 2 flips backwards and swaps sides).',
  };
}

function RigidNumberStrip({ chars, oneStyle, isGhost = false }) {
  const spacing = 72;
  const startX = -((chars.length - 1) * spacing) / 2;
  const stripWidth = chars.length * spacing + 28;

  return (
    <g>
      {/* Tactile strip body */}
      <rect
        x={-stripWidth / 2}
        y="-56"
        width={stripWidth}
        height="112"
        rx="18"
        fill={isGhost ? 'none' : '#fffbeb'}
        stroke={isGhost ? '#94a3b8' : '#d97706'}
        strokeWidth={isGhost ? 2 : 3}
        strokeDasharray={isGhost ? '6 4' : undefined}
      />

      {/* Tiny corner tracking dot on strip top-left */}
      {!isGhost ? (
        <circle cx={-stripWidth / 2 + 16} cy="-40" r="4.5" fill="#0f766e" />
      ) : null}

      {/* Rigidly grouped digits */}
      {chars.map((ch, idx) => {
        const glyphId = ch === '1' ? (oneStyle === 'stick' ? '1_plain' : '1_hook') : ch;
        return (
          <g key={idx} transform={`translate(${startX + idx * spacing}, 0) scale(0.76)`}>
            <SymmetricGlyph id={glyphId} fill="#0f766e" isGhost={isGhost} />
          </g>
        );
      })}
    </g>
  );
}

function WholeNumbersTab() {
  const [numId, setNumId] = useState('69');
  const [oneStyle, setOneStyle] = useState('stick');
  // mode: 'rest' | 'spin' | 'flipV' | 'flipH'
  const [mode, setMode] = useState('rest');

  const preset = WHOLE_NUMBERS.find((n) => n.id === numId) || WHOLE_NUMBERS[0];
  const facts = getWholeNumberFacts(numId, oneStyle);

  const transformCss =
    mode === 'spin'
      ? 'rotate(180deg)'
      : mode === 'flipV'
      ? 'scale(-1, 1)'
      : mode === 'flipH'
      ? 'scale(1, -1)'
      : 'none';

  return (
    <div className="flex flex-col gap-3">
      {/* Whole Number Presets + 1-Style Toggle */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {WHOLE_NUMBERS.map((n) => (
          <Pill
            key={n.id}
            active={numId === n.id}
            onClick={() => {
              setNumId(n.id);
              setMode('rest');
            }}
            className="font-mono text-sm"
          >
            {n.id}
          </Pill>
        ))}
        <span className="mx-1 hidden h-5 w-px bg-slate-200 sm:inline-block" aria-hidden="true" />
        <Pill
          active={oneStyle === 'stick'}
          onClick={() => setOneStyle((s) => (s === 'stick' ? 'hook' : 'stick'))}
        >
          1 style: {oneStyle === 'stick' ? 'Stick (I)' : 'Hook (1)'}
        </Pill>
      </div>

      {/* Main Rigid Strip Scene */}
      <Scene className="px-2 py-2 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            Rigid strip · Symmetric block font
          </span>
          <div className="flex items-center gap-1.5">
            <FoldBadge yes={facts.fold} label="Fold" />
            <SpinBadge yes={facts.spinHalf} label="½ Spin" />
          </div>
        </div>

        <svg
          viewBox="0 0 420 202"
          className="mx-auto block h-auto w-full max-w-[460px] select-none"
          role="img"
          aria-label={`Rigid number strip for ${preset.id}`}
        >
          <rect x="20" y="12" width="380" height="178" rx="16" fill="#f8fafc" stroke="#e2e8f0" />

          {/* Resting ghost strip underneath */}
          <g transform="translate(210, 98)">
            <RigidNumberStrip chars={preset.chars} oneStyle={oneStyle} isGhost />
          </g>

          {/* Animated rigid strip */}
          <g transform="translate(210, 98)">
            <g
              style={{
                transform: transformCss,
                transformOrigin: '0px 0px',
                transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <RigidNumberStrip chars={preset.chars} oneStyle={oneStyle} />
            </g>
          </g>

          {/* Mirror fold line overlay */}
          {mode === 'flipV' ? (
            <line
              x1="210"
              y1="24"
              x2="210"
              y2="172"
              stroke={facts.fold ? '#059669' : '#d97706'}
              strokeWidth="3.5"
              strokeDasharray="7 5"
              strokeLinecap="round"
            />
          ) : null}
          {mode === 'flipH' ? (
            <line
              x1="44"
              y1="98"
              x2="376"
              y2="98"
              stroke={facts.fold ? '#059669' : '#d97706'}
              strokeWidth="3.5"
              strokeDasharray="7 5"
              strokeLinecap="round"
            />
          ) : null}

          <text x="210" y="180" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#64748b">
            Dot excluded from shape match
          </text>
        </svg>
      </Scene>

      {/* Rigid Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setMode((m) => (m === 'spin' ? 'rest' : 'spin'))}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
            mode === 'spin'
              ? 'border-amber-600 bg-amber-600 text-white shadow-sm'
              : 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
          }`}
        >
          <RotateCw className="h-4 w-4" aria-hidden="true" />
          ½ Turn Strip
        </button>

        <button
          type="button"
          onClick={() => setMode((m) => (m === 'flipV' ? 'rest' : 'flipV'))}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
            mode === 'flipV'
              ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
              : 'border-teal-300 bg-teal-50 text-teal-950 hover:bg-teal-100'
          }`}
        >
          <FlipHorizontal2 className="h-4 w-4" aria-hidden="true" />
          Vertical Fold
        </button>

        <button
          type="button"
          onClick={() => setMode((m) => (m === 'flipH' ? 'rest' : 'flipH'))}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
            mode === 'flipH'
              ? 'border-violet-700 bg-violet-700 text-white shadow-sm'
              : 'border-violet-300 bg-violet-50 text-violet-950 hover:bg-violet-100'
          }`}
        >
          <FlipVertical2 className="h-4 w-4" aria-hidden="true" />
          Horizontal Fold
        </button>

        {mode !== 'rest' ? (
          <Pill active={false} onClick={() => setMode('rest')}>
            <span className="inline-flex items-center gap-1">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </span>
          </Pill>
        ) : null}
      </div>

      {/* CoachTip */}
      {mode === 'spin' && numId === '69' ? (
        <CoachTip tone="aha" title="½ Match">
          6 ↔ 9 swap positions — still reads <strong>69</strong>.
        </CoachTip>
      ) : mode === 'spin' && facts.spinHalf ? (
        <CoachTip tone="aha" title="½ Match">
          {facts.note}
        </CoachTip>
      ) : mode === 'spin' && !facts.spinHalf ? (
        <CoachTip tone="oops" title="No ½ match">
          {facts.note}
        </CoachTip>
      ) : (mode === 'flipV' || mode === 'flipH') && facts.fold ? (
        <CoachTip tone="aha" title="Fold match">
          {facts.note}
        </CoachTip>
      ) : (mode === 'flipV' || mode === 'flipH') && !facts.fold ? (
        <CoachTip tone="oops" title="No fold">
          {numId === '69' ? 'Fold = NO, Spin = YES.' : facts.note}
        </CoachTip>
      ) : null}
    </div>
  );
}

export default function S02FirkiSpinSim() {
  const [tab, setTab] = useState('firki');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'firki'} onClick={() => setTab('firki')}>
          Build &amp; Spin Firki
        </Pill>
        <Pill active={tab === 'glyphs'} onClick={() => setTab('glyphs')}>
          Letters &amp; Digits 0–9
        </Pill>
        <Pill active={tab === 'whole'} onClick={() => setTab('whole')}>
          Whole Numbers
        </Pill>
      </div>

      {tab === 'firki' ? <FirkiTab /> : tab === 'glyphs' ? <LettersDigitsTab /> : <WholeNumbersTab />}
    </LabShell>
  );
}
