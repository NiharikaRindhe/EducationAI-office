import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles, ZoomIn, ZoomOut } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { BETWEEN_GATES, ORDER_PUZZLES, TRAIN_PATTERNS, fmtIndian } from './ch01Configs';

// Compute non-overlapping label positions across 3 vertical tiers for Zoom Line
function layoutZoomLabels(values, mapX) {
  const MIN_GAP = 62;
  const MIN_X = 48;
  const MAX_X = 592;
  const rowY = [40, 66, 92];
  const rowLastX = [-Infinity, -Infinity, -Infinity];

  return values.map((val) => {
    const px = mapX(val);
    // Pick the row whose rightmost label leaves the most room (preferring clear separation)
    let chosenRow = 0;
    let bestScore = -Infinity;
    for (let r = 0; r < 3; r += 1) {
      const gap = px - rowLastX[r];
      if (gap >= MIN_GAP) {
        chosenRow = r;
        break;
      }
      if (gap > bestScore) {
        bestScore = gap;
        chosenRow = r;
      }
    }
    let lx = Math.max(MIN_X, Math.min(MAX_X, px));
    if (lx - rowLastX[chosenRow] < MIN_GAP) {
      lx = Math.min(MAX_X, rowLastX[chosenRow] + MIN_GAP);
    }
    rowLastX[chosenRow] = lx;
    return { val, px, lx, ly: rowY[chosenRow] };
  });
}

// Compute 2-row staggered label positions strictly inside the two gateposts
function layoutGateLabels(values, mapX, lowX, highX) {
  const minX = lowX + 42;
  const maxX = highX - 42;
  const rowLastX = [-Infinity, -Infinity];
  return values.map((val, i) => {
    const px = mapX(val);
    const row = i % 2;
    let lx = Math.max(minX, Math.min(maxX, px));
    if (lx - rowLastX[row] < 58) {
      lx = Math.min(maxX, rowLastX[row] + 58);
    }
    rowLastX[row] = lx;
    return {
      val,
      px,
      lx,
      ly: row === 0 ? 58 : 88,
    };
  });
}

function getDigitRollInfo(prevVal, currVal) {
  if (prevVal === currVal) return null;
  const hundredsChanged = Math.floor(prevVal / 100) !== Math.floor(currVal / 100);
  const tensChanged = Math.floor(prevVal / 10) !== Math.floor(currVal / 10);
  const prevTail = String(prevVal).slice(-3).padStart(3, '0');
  const currTail = String(currVal).slice(-3).padStart(3, '0');
  if (hundredsChanged) {
    return {
      highlight: true,
      text: `${prevTail} → ${currTail}`,
      sub: 'hundreds flipped too!',
    };
  }
  if (tensChanged) {
    return {
      highlight: true,
      text: `${String(prevVal).slice(-2)} → ${String(currVal).slice(-2)}`,
      sub: 'tens flipped too!',
    };
  }
  return {
    highlight: false,
    text: `${fmtIndian(prevVal)} → ${fmtIndian(currVal)}`,
    sub: 'only ones moved',
  };
}

function ZeroTailBadge({ val, active }) {
  if (!active || val % 1000 !== 0) {
    return <span>{fmtIndian(val)}</span>;
  }
  const str = fmtIndian(val);
  const prefix = str.slice(0, -3);
  return (
    <span className="inline-flex items-center gap-0.5">
      <span>{prefix}</span>
      <span className="rounded bg-amber-300 px-1 py-0 text-amber-950 shadow-2xs ring-1 ring-amber-400">
        000
      </span>
    </span>
  );
}

export default function S02NumberTrainLineSim() {
  const [mode, setMode] = useState('train'); // 'train' | 'zoom' | 'gates'

  // ── Mode 1: Train Hops ──
  const [patternId, setPatternId] = useState(TRAIN_PATTERNS[0].id);
  const [hopIndex, setHopIndex] = useState(2);

  // ── Mode 2: Zoom Line (interactive ordering!) ──
  const [orderId, setOrderId] = useState(ORDER_PUZZLES[0].id);
  const [zoomed, setZoomed] = useState(false);
  const [placedCards, setPlacedCards] = useState([]);
  const [wrongCard, setWrongCard] = useState(null);
  const [zoomHint, setZoomHint] = useState('');

  // ── Mode 3: Between Gates ──
  const [gateId, setGateId] = useState(BETWEEN_GATES[1].id);
  const [pickedGateCards, setPickedGateCards] = useState([]);
  const [boingPost, setBoingPost] = useState(null); // 'low' | 'high' | null
  const [boingMsg, setBoingMsg] = useState('');

  // ── Train computations ──
  const pattern = TRAIN_PATTERNS.find((p) => p.id === patternId) || TRAIN_PATTERNS[0];
  const isReverse = pattern.step < 0;
  const stops = Array.from({ length: pattern.count }, (_, i) => pattern.start + i * pattern.step);
  const currentStop = stops[hopIndex];
  const stationX = (i) => (isReverse ? 568 - i * 100 : 68 + i * 100);
  const rollInfo =
    pattern.id === 'p2' && hopIndex > 0 ? getDigitRollInfo(stops[hopIndex - 1], currentStop) : null;

  // ── Zoom Line computations ──
  const orderPuzzle = ORDER_PUZZLES.find((p) => p.id === orderId) || ORDER_PUZZLES[0];
  const sortedCards = [...orderPuzzle.cards].sort((a, b) => a - b);
  const allPlaced = placedCards.length === sortedCards.length;
  const lineMin = zoomed && orderId === 'close4' ? 34000 : orderPuzzle.min;
  const lineMax = zoomed && orderId === 'close4' ? 41000 : orderPuzzle.max;
  const mapOrderX = (v) => 48 + ((v - lineMin) / (lineMax - lineMin)) * 544;
  const orderTicks = Array.from({ length: 5 }, (_, i) =>
    Math.round(lineMin + ((lineMax - lineMin) * i) / 4),
  );
  const placedLabels = layoutZoomLabels(placedCards, mapOrderX);

  function handleTicketPick(val) {
    if (placedCards.includes(val)) return;
    const expected = sortedCards[placedCards.length];
    if (val === expected) {
      const nextPlaced = [...placedCards, val];
      setPlacedCards(nextPlaced);
      setWrongCard(null);
      if (nextPlaced.length === sortedCards.length) {
        setZoomHint(`All ${sortedCards.length} tickets snapped onto their exact spots!`);
      } else {
        setZoomHint(`Nice! ${fmtIndian(val)} snapped onto the line. Pick the next smallest!`);
      }
    } else {
      setWrongCard(val);
      setZoomHint('Look at the leftmost column — is there a smaller ticket left?');
      window.setTimeout(() => setWrongCard((cur) => (cur === val ? null : cur)), 650);
    }
  }

  function switchOrderPuzzle(id) {
    setOrderId(id);
    setZoomed(false);
    setPlacedCards([]);
    setWrongCard(null);
    setZoomHint('');
  }

  // ── Between Gates computations ──
  const gate = BETWEEN_GATES.find((g) => g.id === gateId) || BETWEEN_GATES[0];
  const gatePad = (gate.high - gate.low) * 0.14;
  const gateLineMin = gate.low - gatePad;
  const gateLineMax = gate.high + gatePad;
  const mapGateX = (v) => 56 + ((v - gateLineMin) / (gateLineMax - gateLineMin)) * 528;
  const validTargets = gate.sample.filter((v) => v > gate.low && v < gate.high);
  const gateLowX = mapGateX(gate.low);
  const gateHighX = mapGateX(gate.high);
  const placedGateLabels = layoutGateLabels(pickedGateCards, mapGateX, gateLowX, gateHighX);

  function handleGateTap(val) {
    if (val === gate.low || val === gate.high) {
      const side = val === gate.low ? 'low' : 'high';
      setBoingPost(side);
      setBoingMsg(
        `Boing! Strictly between means INSIDE the fence — not standing on the gatepost!`,
      );
      window.setTimeout(() => setBoingPost((cur) => (cur === side ? null : cur)), 900);
      return;
    }
    if (val < gate.low || val > gate.high) {
      setBoingMsg(`Oops! ${fmtIndian(val)} is outside the fence.`);
      return;
    }
    setBoingPost(null);
    setPickedGateCards((prev) =>
      prev.includes(val) ? prev : [...prev, val].sort((a, b) => a - b),
    );
    setBoingMsg(
      gate.zeroTail && val % 1000 === 0
        ? `Yes! ${fmtIndian(val)} ends in 000 and sits strictly inside the fence!`
        : `Yes! ${fmtIndian(val)} fits strictly inside (${fmtIndian(gate.low)} < ${fmtIndian(val)} < ${fmtIndian(gate.high)}).`,
    );
  }

  const note =
    mode === 'train'
      ? `Rule: ${isReverse ? `← −${fmtIndian(Math.abs(pattern.step))}` : `+${fmtIndian(pattern.step)} →`} each hop! Station #${hopIndex + 1} is ${fmtIndian(currentStop)}.`
      : mode === 'zoom'
        ? zoomHint || 'Tap the shuffled tickets in order from smallest to biggest!'
        : boingMsg ||
          (gate.zeroTail
            ? 'Find the 1,000s strictly inside the fence — spot the glowing 000 ending!'
            : `Tap tickets to test if they stand strictly inside (${fmtIndian(gate.low)} to ${fmtIndian(gate.high)}).`);

  return (
    <LabShell
      question="How do big numbers jump in steady steps — and where do close neighbours sit on the line?"
      note={note}
    >
      {/* Inline keyframes for playful ticket wobble & gatepost boing */}
      <style>{`
        @keyframes ch01Wobble {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px) rotate(-2deg); }
          45% { transform: translateX(6px) rotate(2deg); }
          70% { transform: translateX(-4px) rotate(-1deg); }
          90% { transform: translateX(3px); }
        }
        @keyframes ch01Boing {
          0%, 100% { transform: translateY(0) scale(1); }
          30% { transform: translateY(-9px) scale(1.08); }
          60% { transform: translateY(2px) scale(0.97); }
        }
      `}</style>

      {/* Top 3-Tab Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'train'} onClick={() => setMode('train')}>
          Train Hops
        </Pill>
        <Pill
          active={mode === 'zoom'}
          onClick={() => {
            setMode('zoom');
            setWrongCard(null);
          }}
        >
          Zoom Line
        </Pill>
        <Pill
          active={mode === 'gates'}
          onClick={() => {
            setMode('gates');
            setBoingPost(null);
          }}
        >
          Between Gates
        </Pill>
      </div>

      <Scene className="bg-white p-3 sm:p-4">
        {/* ══════════════ TAB 1: TRAIN HOPS ══════════════ */}
        {mode === 'train' && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {TRAIN_PATTERNS.map((p) => (
                <Pill
                  key={p.id}
                  active={patternId === p.id}
                  onClick={() => {
                    setPatternId(p.id);
                    setHopIndex(p.id === 'p2' ? 1 : 2);
                  }}
                >
                  {p.label}
                </Pill>
              ))}
            </div>

            {/* +2 Rollover Digit-Change Badge */}
            {rollInfo && (
              <div className="flex justify-center">
                <div
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-extrabold shadow-2xs transition-all ${
                    rollInfo.highlight
                      ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-200'
                      : 'border border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  {rollInfo.highlight && <Sparkles className="h-3.5 w-3.5 text-amber-900" />}
                  <span className="font-mono">{rollInfo.text}</span>
                  <span className="font-sans text-[11px] font-bold opacity-85">
                    ({rollInfo.sub})
                  </span>
                </div>
              </div>
            )}

            {/* Countryside Railway SVG Scene */}
            <svg
              viewBox="0 0 640 240"
              className="h-auto w-full rounded-2xl"
              aria-label="Number train hopping across countryside stations"
            >
              <defs>
                <linearGradient id="ch01SkyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#bae6fd" />
                  <stop offset="65%" stopColor="#e0f2fe" />
                  <stop offset="100%" stopColor="#f0f9ff" />
                </linearGradient>
                <linearGradient id="ch01MeadowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#86efac" />
                  <stop offset="100%" stopColor="#4ade80" />
                </linearGradient>
              </defs>

              {/* Sky */}
              <rect x="0" y="0" width="640" height="240" fill="url(#ch01SkyGrad)" rx="16" />

              {/* Warm Sun */}
              <circle cx={isReverse ? 575 : 65} cy="42" r="24" fill="#fde047" opacity="0.95" />
              <circle cx={isReverse ? 575 : 65} cy="42" r="32" fill="#fef08a" opacity="0.4" />

              {/* Soft Clouds */}
              <g fill="#ffffff" opacity="0.9">
                <ellipse cx="180" cy="40" rx="28" ry="11" />
                <ellipse cx="164" cy="44" rx="18" ry="9" />
                <ellipse cx="200" cy="44" rx="20" ry="8" />
                <ellipse cx="445" cy="36" rx="30" ry="12" />
                <ellipse cx="426" cy="41" rx="18" ry="9" />
                <ellipse cx="468" cy="41" rx="18" ry="9" />
              </g>

              {/* Rolling Green Hills */}
              <ellipse cx="130" cy="196" rx="210" ry="56" fill="#bbf7d0" />
              <ellipse cx="515" cy="200" rx="230" ry="60" fill="#86efac" />
              <rect x="0" y="178" width="640" height="62" fill="url(#ch01MeadowGrad)" />

              {/* Little Pine Trees in Background */}
              {[118, 222, 418, 520].map((tx, idx) => (
                <g key={tx} transform={`translate(${tx}, ${idx % 2 === 0 ? 132 : 138})`}>
                  <rect x="-2.5" y="22" width="5" height="12" fill="#78350f" />
                  <polygon points="0,0 -11,17 11,17" fill="#15803d" />
                  <polygon points="0,8 -14,25 14,25" fill="#16a34a" />
                </g>
              ))}

              {/* Gravel Ballast & Wooden Railway Sleepers */}
              <rect x="18" y="170" width="604" height="11" rx="5" fill="#cbd5e1" opacity="0.7" />
              {Array.from({ length: 28 }, (_, i) => (
                <rect key={i} x={24 + i * 21.5} y="166" width="6" height="13" rx="2" fill="#78350f" />
              ))}
              {/* Steel Rail */}
              <line x1="18" x2="622" y1="168" y2="168" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
              <line x1="18" x2="622" y1="167" y2="167" stroke="#94a3b8" strokeWidth="1.2" />

              {/* Jump Arches (reverse rose left-pointing vs forward teal right-pointing) */}
              {stops.map((_, i) => {
                if (i >= hopIndex) return null;
                const x1 = stationX(i);
                const x2 = stationX(i + 1);
                const midX = (x1 + x2) / 2;
                const archColor = isReverse ? '#e11d48' : '#0f766e';
                const landX = isReverse ? x2 + 12 : x2 - 12;
                return (
                  <g key={`arc-${i}`}>
                    <path
                      d={`M ${x1} 126 Q ${midX} 54 ${landX} 122`}
                      fill="none"
                      stroke={archColor}
                      strokeWidth="3"
                      strokeDasharray="6 4"
                      strokeLinecap="round"
                    />
                    {/* Directional Arrowhead at Landing End */}
                    <polygon
                      points={
                        isReverse
                          ? `${landX - 4},128 ${landX + 6},120 ${landX + 1},114`
                          : `${landX + 4},128 ${landX - 6},120 ${landX - 1},114`
                      }
                      fill={archColor}
                    />
                    <rect
                      x={midX - 31}
                      y="64"
                      width="62"
                      height="21"
                      rx="10.5"
                      fill={archColor}
                    />
                    <text
                      x={midX}
                      y="78"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="800"
                      fontFamily="monospace"
                      fill="#ffffff"
                    >
                      {isReverse
                        ? `← −${fmtIndian(Math.abs(pattern.step))}`
                        : `+${fmtIndian(pattern.step)} →`}
                    </text>
                  </g>
                );
              })}

              {/* Station Signposts */}
              {stops.map((val, i) => {
                const x = stationX(i);
                const reached = i <= hopIndex;
                const active = i === hopIndex;
                return (
                  <g key={`${pattern.id}-${i}`}>
                    {/* Glowing active halo */}
                    {active && (
                      <circle cx={x} cy="168" r="14" fill="#fbbf24" opacity="0.45" />
                    )}
                    {/* Signpost pole */}
                    <line
                      x1={x}
                      x2={x}
                      y1="168"
                      y2="192"
                      stroke={active ? '#b45309' : '#64748b'}
                      strokeWidth="3"
                    />
                    {/* Track dot */}
                    <circle
                      cx={x}
                      cy="168"
                      r={active ? 7.5 : 5}
                      fill={active ? '#f59e0b' : reached ? (isReverse ? '#e11d48' : '#0f766e') : '#cbd5e1'}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    {/* Station plaque */}
                    <rect
                      x={x - 36}
                      y="188"
                      width="72"
                      height="32"
                      rx="9"
                      fill={active ? (isReverse ? '#be123c' : '#0f766e') : reached ? '#ffffff' : '#e2e8f0'}
                      stroke={active ? '#fde047' : reached ? '#64748b' : '#94a3b8'}
                      strokeWidth={active ? 3 : 1.8}
                    />
                    <text
                      x={x}
                      y="208"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="800"
                      fontFamily="monospace"
                      fill={active ? '#ffffff' : reached ? '#0f172a' : '#64748b'}
                    >
                      {reached ? fmtIndian(val) : '?'}
                    </text>
                  </g>
                );
              })}

              {/* Illustrated Steam Engine (faces LEFT when pattern.step < 0!) */}
              <g
                transform={`translate(${stationX(hopIndex)}, 112) scale(${isReverse ? -1 : 1}, 1) translate(-26, 0)`}
              >
                {/* Puffy Steam Trail */}
                <circle cx="32" cy="-2" r="5.5" fill="#ffffff" opacity="0.92" />
                <circle cx="22" cy="-9" r="7.5" fill="#ffffff" opacity="0.75" />
                <circle cx="10" cy="-14" r="6" fill="#ffffff" opacity="0.5" />
                {/* Cowcatcher (nose) */}
                <polygon points="44,32 52,42 44,42" fill="#475569" />
                {/* Red Boiler */}
                <rect x="14" y="18" width="32" height="24" rx="5" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />
                {/* Brass Dome */}
                <circle cx="28" cy="18" r="4.5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
                {/* Chimney */}
                <rect x="34" y="6" width="9" height="14" rx="2" fill="#334155" />
                <rect x="32" y="4" width="13" height="4" rx="1.5" fill="#1e293b" />
                {/* Headlight */}
                <circle cx="46" cy="26" r="3" fill="#fef08a" stroke="#b45309" strokeWidth="1" />
                {/* Warm Amber Cab */}
                <rect x="2" y="9" width="19" height="33" rx="4" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
                <rect x="0" y="6" width="23" height="4" rx="2" fill="#b45309" />
                <rect x="6" y="13" width="11" height="10" rx="2" fill="#bae6fd" stroke="#0369a1" strokeWidth="1" />
                {/* Wheels */}
                <circle cx="13" cy="46" r="8" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2.2" />
                <circle cx="13" cy="46" r="2.6" fill="#f59e0b" />
                <circle cx="36" cy="46" r="8" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2.2" />
                <circle cx="36" cy="46" r="2.6" fill="#f59e0b" />
                {/* Connecting Rod */}
                <line x1="13" x2="36" y1="46" y2="46" stroke="#fde68a" strokeWidth="2" />
              </g>
            </svg>

            {/* 2 Big Hop Buttons */}
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={hopIndex === 0}
                onClick={() => setHopIndex((i) => Math.max(0, i - 1))}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border-2 border-slate-200 bg-white px-6 py-2 text-sm font-extrabold text-slate-700 shadow-2xs transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="button"
                disabled={hopIndex === stops.length - 1}
                onClick={() => setHopIndex((i) => Math.min(stops.length - 1, i + 1))}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full px-6 py-2 text-sm font-extrabold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-35 ${
                  isReverse ? 'bg-rose-600 hover:bg-rose-700' : 'bg-teal-700 hover:bg-teal-800'
                }`}
              >
                Hop Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ══════════════ TAB 2: ZOOM LINE ══════════════ */}
        {mode === 'zoom' && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {ORDER_PUZZLES.map((p) => (
                <Pill
                  key={p.id}
                  active={orderId === p.id}
                  onClick={() => switchOrderPuzzle(p.id)}
                >
                  {p.label}
                </Pill>
              ))}
              {orderId === 'close4' && (
                <button
                  type="button"
                  onClick={() => setZoomed((v) => !v)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition ${
                    zoomed
                      ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                      : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'
                  }`}
                >
                  {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                  {zoomed ? 'Zoom Out' : 'Zoom In'}
                </button>
              )}
              {!allPlaced ? (
                <button
                  type="button"
                  onClick={() => {
                    setPlacedCards(sortedCards);
                    setWrongCard(null);
                    setZoomHint(`Shown in order: ${sortedCards.map(fmtIndian).join(' < ')}`);
                  }}
                  className="cursor-pointer rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Show All
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setPlacedCards([]);
                    setZoomHint('Shuffled again — tap smallest to biggest!');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800 hover:bg-teal-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Try Again
                </button>
              )}
            </div>

            {/* Interactive Shuffled Ticket Cards */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {orderPuzzle.cards.map((val) => {
                const rank = placedCards.indexOf(val);
                const isPlaced = rank !== -1;
                const isWrong = wrongCard === val;
                return (
                  <button
                    key={val}
                    type="button"
                    disabled={isPlaced}
                    onClick={() => handleTicketPick(val)}
                    style={isWrong ? { animation: 'ch01Wobble 0.48s ease-in-out' } : undefined}
                    className={`min-h-[44px] cursor-pointer rounded-xl border-2 px-3.5 py-2 font-mono text-sm font-extrabold tabular-nums transition-all ${
                      isPlaced
                        ? 'cursor-default border-teal-600 bg-teal-50 text-teal-800'
                        : isWrong
                          ? 'border-rose-500 bg-rose-50 text-rose-800 ring-2 ring-rose-200'
                          : 'border-amber-300 bg-amber-50 text-amber-950 shadow-2xs hover:-translate-y-0.5 hover:border-teal-600 hover:bg-white'
                    }`}
                  >
                    {isPlaced && (
                      <span className="mr-1.5 rounded-full bg-teal-700 px-1.5 py-0.5 font-sans text-[10px] font-black text-white">
                        #{rank + 1}
                      </span>
                    )}
                    {fmtIndian(val)}
                  </button>
                );
              })}
            </div>

            {/* Linear Zoomable Number Line SVG (zero overlapping labels!) */}
            <svg
              viewBox="0 0 640 170"
              className="h-auto w-full"
              aria-label="Zoomable linear number line"
            >
              <rect
                x="14"
                y="12"
                width="612"
                height="146"
                rx="16"
                fill={zoomed ? '#f0f9ff' : '#f8fafc'}
                stroke={zoomed ? '#7dd3fc' : '#e2e8f0'}
                strokeWidth="2"
              />

              {/* Subtle Scale Badge */}
              <rect
                x={zoomed ? 210 : 250}
                y="18"
                width={zoomed ? 220 : 140}
                height="18"
                rx="9"
                fill={zoomed ? '#0284c7' : '#e2e8f0'}
              />
              <text
                x="320"
                y="30"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill={zoomed ? '#ffffff' : '#475569'}
              >
                {zoomed ? 'ZOOMED IN (34,000 – 41,000)' : 'LINEAR SCALE'}
              </text>

              {/* Vertical Tick Guides */}
              {orderTicks.map((tick, idx) => {
                const tx = mapOrderX(tick);
                return (
                  <g key={tick}>
                    <line
                      x1={tx}
                      x2={tx}
                      y1="112"
                      y2="132"
                      stroke="#64748b"
                      strokeWidth="2"
                    />
                    <text
                      x={tx}
                      y="148"
                      textAnchor={idx === 0 ? 'start' : idx === orderTicks.length - 1 ? 'end' : 'middle'}
                      fontSize="10.5"
                      fontFamily="monospace"
                      fontWeight="700"
                      fill="#475569"
                    >
                      {fmtIndian(tick)}
                    </text>
                  </g>
                );
              })}

              {/* Main Number Line Axis */}
              <line
                x1="44"
                x2="596"
                y1="122"
                y2="122"
                stroke="#1e293b"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Empty prompt when none placed yet */}
              {placedCards.length === 0 && (
                <text
                  x="320"
                  y="78"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="#94a3b8"
                >
                  Tap the smallest ticket above to pin it here!
                </text>
              )}

              {/* Snapped Pins + Non-Overlapping 3-Tier Staggered Labels (two-pass: leaders behind pills) */}
              {placedLabels.map(({ val, px, lx, ly }) => (
                <line
                  key={`line-${val}`}
                  x1={px}
                  y1="122"
                  x2={lx}
                  y2={ly + 11}
                  stroke="#0f766e"
                  strokeWidth="1.6"
                  strokeDasharray="3 2"
                />
              ))}
              {placedLabels.map(({ val, px, lx, ly }) => (
                <g key={val}>
                  <circle cx={px} cy="122" r="6.5" fill="#0f766e" stroke="#ffffff" strokeWidth="2.2" />
                  <rect
                    x={lx - 26}
                    y={ly - 4}
                    width="52"
                    height="17"
                    rx="6"
                    fill="#ccfbf1"
                    stroke="#0f766e"
                    strokeWidth="1.5"
                  />
                  <text
                    x={lx}
                    y={ly + 8}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#134e4a"
                  >
                    {fmtIndian(val)}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        )}

        {/* ══════════════ TAB 3: BETWEEN GATES ══════════════ */}
        {mode === 'gates' && (
          <div className="flex flex-col items-center gap-3.5">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {BETWEEN_GATES.map((g) => (
                <Pill
                  key={g.id}
                  active={gateId === g.id}
                  onClick={() => {
                    setGateId(g.id);
                    setPickedGateCards([]);
                    setBoingPost(null);
                    setBoingMsg('');
                  }}
                >
                  {g.label}
                </Pill>
              ))}
            </div>

            {/* Linear Number Line with Two Sturdy Red/Brass Gatepost Fences */}
            <svg
              viewBox="0 0 640 190"
              className="h-auto w-full rounded-2xl"
              aria-label="Number line with two gatepost fences showing strictly between"
            >
              <rect x="12" y="10" width="616" height="170" rx="16" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="2" />

              {/* Soft Outside Zones */}
              <rect x="24" y="114" width={gateLowX - 24} height="32" fill="#fee2e2" opacity="0.7" rx="4" />
              <rect x={gateHighX} y="114" width={616 - gateHighX} height="32" fill="#fee2e2" opacity="0.7" rx="4" />
              {/* Safe Inside Pasture Zone */}
              <rect
                x={gateLowX}
                y="114"
                width={gateHighX - gateLowX}
                height="32"
                fill="#a7f3d0"
                opacity="0.75"
              />
              <text
                x={(gateLowX + gateHighX) / 2}
                y="142"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="#065f46"
              >
                INSIDE (strictly between)
              </text>

              {/* Main Linear Axis */}
              <line x1="28" x2="612" y1="126" y2="126" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />

              {/* Left & Right Gateposts */}
              {[
                { side: 'low', x: gateLowX, val: gate.low },
                { side: 'high', x: gateHighX, val: gate.high },
              ].map((post) => {
                const isBoing = boingPost === post.side;
                return (
                  <g
                    key={post.side}
                    style={
                      isBoing
                        ? {
                            transformOrigin: `${post.x}px 126px`,
                            animation: 'ch01Boing 0.55s ease-out',
                          }
                        : undefined
                    }
                  >
                    {/* Sturdy Red Wooden Post */}
                    <rect x={post.x - 5} y="44" width="10" height="90" rx="3" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />
                    {/* Horizontal Fence Stub Bars */}
                    <rect x={post.x - 10} y="62" width="20" height="4" rx="2" fill="#991b1b" />
                    <rect x={post.x - 10} y="82" width="20" height="4" rx="2" fill="#991b1b" />
                    {/* Brass Finial */}
                    <circle cx={post.x} cy="40" r="7" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
                    {/* Boing Bubble! */}
                    {isBoing && (
                      <g>
                        <rect
                          x={post.x - 31}
                          y="14"
                          width="62"
                          height="20"
                          rx="10"
                          fill="#e11d48"
                        />
                        <text
                          x={post.x}
                          y="28"
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="900"
                          fill="#ffffff"
                        >
                          BOING!
                        </text>
                      </g>
                    )}
                    {/* Gatepost Label Pill Below Axis */}
                    <rect
                      x={post.x - 32}
                      y="150"
                      width="64"
                      height="22"
                      rx="7"
                      fill="#b91c1c"
                      stroke="#fde047"
                      strokeWidth="1.8"
                    />
                    <text
                      x={post.x}
                      y="165"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontFamily="monospace"
                      fontWeight="800"
                      fill="#ffffff"
                    >
                      {fmtIndian(post.val)}
                    </text>
                  </g>
                );
              })}

              {/* Empty prompt inside fence */}
              {pickedGateCards.length === 0 && (
                <text
                  x={(gateLowX + gateHighX) / 2}
                  y="90"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#047857"
                  opacity="0.7"
                >
                  Tap tickets below to test them!
                </text>
              )}

              {/* Valid Inside Pins with Staggered Labels (two-pass: leaders behind pills) */}
              {placedGateLabels.map(({ val, px, lx, ly }) => (
                <line
                  key={`gline-${val}`}
                  x1={px}
                  y1="126"
                  x2={lx}
                  y2={ly + 11}
                  stroke="#059669"
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
              ))}
              {placedGateLabels.map(({ val, px, lx, ly }) => {
                const isZeroTh = gate.zeroTail && val % 1000 === 0;
                return (
                  <g key={val}>
                    <circle cx={px} cy="126" r="6.5" fill="#059669" stroke="#ffffff" strokeWidth="2.2" />
                    <rect
                      x={lx - 27}
                      y={ly - 4}
                      width="54"
                      height="18"
                      rx="6"
                      fill={isZeroTh ? '#fef3c7' : '#059669'}
                      stroke={isZeroTh ? '#f59e0b' : '#065f46'}
                      strokeWidth="1.6"
                    />
                    <text
                      x={lx}
                      y={ly + 8.5}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="800"
                      fill={isZeroTh ? '#92400e' : '#ffffff'}
                    >
                      {fmtIndian(val)}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Candidate Ticket Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {gate.sample.map((v) => {
                const inside = pickedGateCards.includes(v);
                const isGatepost = v === gate.low || v === gate.high;
                const isBoingThis =
                  (boingPost === 'low' && v === gate.low) ||
                  (boingPost === 'high' && v === gate.high);
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => handleGateTap(v)}
                    style={isBoingThis ? { animation: 'ch01Wobble 0.45s ease-in-out' } : undefined}
                    className={`min-h-[42px] cursor-pointer rounded-xl border-2 px-3.5 py-1.5 font-mono text-sm font-extrabold transition-all ${
                      inside
                        ? 'border-emerald-600 bg-emerald-100 text-emerald-950'
                        : isBoingThis
                          ? 'border-rose-500 bg-rose-100 text-rose-900'
                          : isGatepost
                            ? 'border-slate-300 bg-white text-slate-800 hover:border-rose-400 hover:bg-rose-50'
                            : 'border-slate-300 bg-white text-slate-800 hover:border-teal-600 hover:bg-teal-50'
                    }`}
                  >
                    <ZeroTailBadge val={v} active={gate.zeroTail && !isGatepost} />
                  </button>
                );
              })}
            </div>

            <div className="text-[11px] font-bold text-slate-500">
              {pickedGateCards.length === validTargets.length
                ? 'All strictly-between tickets found!'
                : `${pickedGateCards.length} of ${validTargets.length} inside tickets found`}
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
