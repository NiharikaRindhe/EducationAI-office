import { useState } from 'react';
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Eye,
  EyeOff,
  RotateCcw,
  Scale,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, JugIcon } from './Ch08Art';
import { COMPARE_DECKS, fmtIN, fmtSplit1000, PICNIC_FRUITS } from './ch08Configs';

const INITIAL_ORDER = ['apples', 'pineapple', 'mangoes', 'watermelon'];
const MAX_FRUIT_G = 3000;

function FruitArt({ id, size }) {
  const s = Math.max(40, Math.min(92, size));
  return (
    <svg
      viewBox="0 0 104 96"
      className="mx-auto h-24 w-24 shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <g transform={`translate(52, 49) scale(${s / 80})`}>
        {id === 'watermelon' && (
          <g>
            <ellipse cx="0" cy="4" rx="34" ry="26" fill="#15803d" stroke="#14532d" strokeWidth="2.5" />
            <path d="M -22 -14 Q -10 4 -22 22" fill="none" stroke="#86efac" strokeWidth="3.5" opacity="0.7" />
            <path d="M 0 -22 Q 4 4 0 30" fill="none" stroke="#86efac" strokeWidth="3.5" opacity="0.7" />
            <path d="M 22 -14 Q 10 4 22 22" fill="none" stroke="#86efac" strokeWidth="3.5" opacity="0.7" />
            <path d="M 0 -22 Q 4 -30 12 -28" fill="none" stroke="#713f12" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        {id === 'mangoes' && (
          <g>
            <path d="M -4 -18 Q 2 -26 10 -24" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-11" cy="2" rx="16" ry="21" transform="rotate(-18 -11 2)" fill="#fbbf24" stroke="#b45309" strokeWidth="2.2" />
            <ellipse cx="12" cy="5" rx="16" ry="21" transform="rotate(14 12 5)" fill="#f59e0b" stroke="#b45309" strokeWidth="2.2" />
            <ellipse cx="7" cy="-4" rx="4" ry="8" transform="rotate(14 7 -4)" fill="#fef3c7" opacity="0.6" />
          </g>
        )}
        {id === 'pineapple' && (
          <g>
            <path d="M 0 -10 L -16 -34 L -5 -22 L 0 -40 L 6 -22 L 16 -34 L 2 -10 Z" fill="#16a34a" stroke="#14532d" strokeWidth="1.8" strokeLinejoin="round" />
            <ellipse cx="0" cy="10" rx="22" ry="24" fill="#facc15" stroke="#a16207" strokeWidth="2.2" />
            <path d="M -14 -4 L 14 24 M -18 10 L 4 32 M -4 -12 L 18 10 M 14 -4 L -14 24 M 18 10 L -4 32 M 4 -12 L -18 10" stroke="#ca8a04" strokeWidth="1.8" opacity="0.8" />
          </g>
        )}
        {id === 'apples' && (
          <g>
            <path d="M -14 -14 Q -11 -24 -6 -24" fill="none" stroke="#713f12" strokeWidth="3" strokeLinecap="round" />
            <path d="M -10 -20 Q 0 -28 2 -18 Q -6 -15 -10 -20 Z" fill="#16a34a" />
            <circle cx="-13" cy="6" r="19" fill="#ef4444" stroke="#991b1b" strokeWidth="2.2" />
            <circle cx="14" cy="9" r="17" fill="#dc2626" stroke="#991b1b" strokeWidth="2.2" />
            <ellipse cx="-19" cy="0" rx="3.5" ry="7" transform="rotate(-15 -19 0)" fill="#fecaca" opacity="0.65" />
            <ellipse cx="8" cy="4" rx="3" ry="6" transform="rotate(-15 8 4)" fill="#fecaca" opacity="0.65" />
          </g>
        )}
      </g>
    </svg>
  );
}

function PicnicFruitSortTab() {
  const [order, setOrder] = useState(INITIAL_ORDER);
  const [selectedId, setSelectedId] = useState(null);
  const [direction, setDirection] = useState('desc');
  const [showGrams, setShowGrams] = useState(false);

  const byId = Object.fromEntries(PICNIC_FRUITS.map((f) => [f.id, f]));
  const items = order.map((id) => byId[id]);

  const targetIds = [...PICNIC_FRUITS]
    .sort((a, b) => (direction === 'desc' ? b.g - a.g : a.g - b.g))
    .map((f) => f.id);
  const isSorted = order.every((id, i) => id === targetIds[i]);

  function handleCardClick(id) {
    if (selectedId === null) {
      setSelectedId(id);
      return;
    }
    if (selectedId === id) {
      setSelectedId(null);
      return;
    }
    setOrder((prev) => {
      const next = [...prev];
      const i = next.indexOf(selectedId);
      const j = next.indexOf(id);
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
    setSelectedId(null);
  }

  function resetOrder() {
    setOrder(direction === 'desc' ? INITIAL_ORDER : ['watermelon', 'pineapple', 'mangoes', 'apples']);
    setSelectedId(null);
  }

  const arrowSign = direction === 'desc' ? '>' : '<';
  const sortedSummary = targetIds
    .map((id) => `${byId[id].name} (${fmtIN(byId[id].g)} g)`)
    .join(` ${arrowSign} `);

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex rounded-full border border-slate-200 bg-white p-0.5 shadow-2xs">
          <button
            type="button"
            onClick={() => {
              setDirection('desc');
              setSelectedId(null);
            }}
            className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
              direction === 'desc' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Heaviest → Lightest
          </button>
          <button
            type="button"
            onClick={() => {
              setDirection('asc');
              setSelectedId(null);
            }}
            className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
              direction === 'asc' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Lightest → Heaviest
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowGrams((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
            showGrams
              ? 'border-amber-400 bg-amber-100 text-amber-950'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showGrams ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {showGrams ? 'Hide Grams & Bars' : 'Show All in Grams'}
        </button>

        <button
          type="button"
          onClick={resetOrder}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Scramble
        </button>
      </div>

      <Scene className="p-3 sm:p-4">
        <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wide text-slate-500">
          <span>{direction === 'desc' ? 'Heaviest' : 'Lightest'}</span>
          <span className="inline-flex items-center gap-1 text-teal-700">
            <ArrowLeftRight className="h-3.5 w-3.5" /> Swap
          </span>
          <span>{direction === 'desc' ? 'Lightest' : 'Heaviest'}</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          {items.map((fruit, idx) => {
            const selected = selectedId === fruit.id;
            const correctSlot = fruit.id === targetIds[idx];
            const pct = Math.round((fruit.g / MAX_FRUIT_G) * 100);
            return (
              <button
                key={fruit.id}
                type="button"
                onClick={() => handleCardClick(fruit.id)}
                aria-pressed={selected}
                className={`relative flex cursor-pointer flex-col items-center rounded-2xl border-2 bg-white p-2.5 text-center transition-all duration-150 sm:p-3 ${
                  selected
                    ? 'border-teal-600 bg-teal-50/70 ring-4 ring-teal-200/70'
                    : isSorted
                    ? 'border-emerald-400 bg-emerald-50/40'
                    : correctSlot && showGrams
                    ? 'border-emerald-300 bg-white hover:border-teal-400'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <span
                  className={`absolute left-2 top-2 rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                    selected
                      ? 'bg-teal-700 text-white'
                      : isSorted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  #{idx + 1}
                </span>
                {selected && (
                  <span className="absolute right-2 top-2 rounded-full bg-teal-100 px-1.5 py-0.5 text-[10px] font-bold text-teal-900">
                    Swap?
                  </span>
                )}

                <div className="mt-3 flex h-24 w-full items-center justify-center">
                  <FruitArt id={fruit.id} size={fruit.fakeSize} />
                </div>

                <span className="mt-1 text-sm font-extrabold text-slate-800">{fruit.name}</span>
                <span className="mt-0.5 rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-bold text-slate-800">
                  {fruit.label}
                </span>

                {showGrams && (
                  <div className="mt-2.5 w-full space-y-1">
                    <div className="font-mono text-xs font-extrabold tabular-nums text-amber-900">
                      {fmtIN(fruit.g)} g
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 p-0.5">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: fruit.color }}
                      />
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </Scene>

      {isSorted && (
        <CoachTip tone="aha" title="Sorted">
          {sortedSummary}
        </CoachTip>
      )}
    </LabShell>
  );
}

function BalanceCompareTab() {
  const [deckKey, setDeckKey] = useState('kg');
  const [pairIdx, setPairIdx] = useState(0);
  const [converted, setConverted] = useState(false);
  const [pickedSign, setPickedSign] = useState(null);

  const deck = COMPARE_DECKS[deckKey];
  const pair = deck.pairs[pairIdx];
  const unit = deck.smallUnit;
  const answered = pickedSign !== null;
  const isCorrect = pickedSign === pair.sign;

  const tiltDeg = !answered
    ? 0
    : pair.leftVal > pair.rightVal
    ? -11
    : pair.leftVal < pair.rightVal
    ? 11
    : 0;

  function changeDeck(nextKey) {
    setDeckKey(nextKey);
    setPairIdx(0);
    setConverted(false);
    setPickedSign(null);
  }

  function stepPair(delta) {
    const len = deck.pairs.length;
    setPairIdx((prev) => (prev + delta + len) % len);
    setConverted(false);
    setPickedSign(null);
  }

  function pickSign(sign) {
    setPickedSign(sign);
  }

  const leftBig = pair.fakeBig === 'left';
  const rightBig = pair.fakeBig === 'right';
  const leftW = leftBig ? 196 : 154;
  const leftH = leftBig ? 86 : 68;
  const rightW = rightBig ? 196 : 154;
  const rightH = rightBig ? 86 : 68;

  const labelFont = (txt) => (txt.length > 13 ? 14 : txt.length > 10 ? 16 : 18);

  const panTextColor = (side) => {
    if (!answered) return '#0f172a';
    if (pair.sign === '=') return '#065f46';
    if ((pair.sign === '>' && side === 'left') || (pair.sign === '<' && side === 'right')) {
      return '#0f766e';
    }
    return '#475569';
  };

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {Object.entries(COMPARE_DECKS).map(([key, d]) => (
          <Pill key={key} active={deckKey === key} onClick={() => changeDeck(key)}>
            {d.label}
          </Pill>
        ))}
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 -28 640 306" className="mx-auto block h-auto w-full max-w-[680px]" role="img" aria-label={`Balance comparing ${pair.leftLabel} and ${pair.rightLabel}`}>
          {/* Floor line */}
          <line x1="60" y1="258" x2="580" y2="258" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

          {/* Fulcrum stand */}
          <path d="M 320 156 L 282 256 L 358 256 Z" fill="#0f766e" stroke="#115e59" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="266" y="248" width="108" height="10" rx="5" fill="#115e59" />

          {/* Rotating beam + upright hanging pans */}
          <g
            style={{
              transform: `rotate(${tiltDeg}deg)`,
              transformOrigin: '320px 154px',
              transformBox: 'view-box',
              transition: 'transform 620ms cubic-bezier(0.34, 1.32, 0.64, 1)',
            }}
          >
            {/* Beam bar */}
            <rect x="128" y="146" width="384" height="16" rx="8" fill="#334155" stroke="#1e293b" strokeWidth="2" />
            <circle cx="144" cy="154" r="5" fill="#94a3b8" />
            <circle cx="496" cy="154" r="5" fill="#94a3b8" />

            {/* Left hanging pan (counter-rotated to stay upright) */}
            <g
              style={{
                transform: `rotate(${-tiltDeg}deg)`,
                transformOrigin: '144px 154px',
                transformBox: 'view-box',
                transition: 'transform 620ms cubic-bezier(0.34, 1.32, 0.64, 1)',
              }}
            >
              <line x1="144" y1="154" x2="108" y2="112" stroke="#64748b" strokeWidth="2" />
              <line x1="144" y1="154" x2="180" y2="112" stroke="#64748b" strokeWidth="2" />
              {/* Pan cradle */}
              <path d={`M ${144 - leftW / 2 - 6} 112 L ${144 + leftW / 2 + 6} 112 L ${144 + leftW / 2 - 10} 122 L ${144 - leftW / 2 + 10} 122 Z`} fill="#475569" />
              {/* Card badge on pan */}
              <rect
                x={144 - leftW / 2}
                y={112 - leftH}
                width={leftW}
                height={leftH}
                rx={leftBig ? 20 : 12}
                fill={leftBig ? '#fffbeb' : '#ffffff'}
                stroke={
                  answered && pair.sign === '>'
                    ? '#0d9488'
                    : leftBig
                    ? '#f59e0b'
                    : '#94a3b8'
                }
                strokeWidth={leftBig ? 3.5 : 2}
              />
              {leftBig && !answered && (
                <text x="144" y={112 - leftH + 16} textAnchor="middle" fontSize="10" fontWeight="800" fill="#b45309">
                  big card!
                </text>
              )}
              <text
                x="144"
                y={112 - leftH / 2 + (converted || answered ? -4 : 6)}
                textAnchor="middle"
                fontSize={labelFont(pair.leftLabel)}
                fontWeight="800"
                fill={panTextColor('left')}
              >
                {pair.leftLabel}
              </text>
              {(converted || answered) && (
                <text
                  x="144"
                  y={112 - leftH / 2 + 18}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="800"
                  fill="#0f766e"
                  fontFamily="ui-monospace, monospace"
                >
                  = {fmtIN(pair.leftVal)} {unit}
                </text>
              )}
            </g>

            {/* Right hanging pan (counter-rotated to stay upright) */}
            <g
              style={{
                transform: `rotate(${-tiltDeg}deg)`,
                transformOrigin: '496px 154px',
                transformBox: 'view-box',
                transition: 'transform 620ms cubic-bezier(0.34, 1.32, 0.64, 1)',
              }}
            >
              <line x1="496" y1="154" x2="460" y2="112" stroke="#64748b" strokeWidth="2" />
              <line x1="496" y1="154" x2="532" y2="112" stroke="#64748b" strokeWidth="2" />
              <path d={`M ${496 - rightW / 2 - 6} 112 L ${496 + rightW / 2 + 6} 112 L ${496 + rightW / 2 - 10} 122 L ${496 - rightW / 2 + 10} 122 Z`} fill="#475569" />
              <rect
                x={496 - rightW / 2}
                y={112 - rightH}
                width={rightW}
                height={rightH}
                rx={rightBig ? 20 : 12}
                fill={rightBig ? '#fffbeb' : '#ffffff'}
                stroke={
                  answered && pair.sign === '<'
                    ? '#0d9488'
                    : rightBig
                    ? '#f59e0b'
                    : '#94a3b8'
                }
                strokeWidth={rightBig ? 3.5 : 2}
              />
              {rightBig && !answered && (
                <text x="496" y={112 - rightH + 16} textAnchor="middle" fontSize="10" fontWeight="800" fill="#b45309">
                  big card!
                </text>
              )}
              <text
                x="496"
                y={112 - rightH / 2 + (converted || answered ? -4 : 6)}
                textAnchor="middle"
                fontSize={labelFont(pair.rightLabel)}
                fontWeight="800"
                fill={panTextColor('right')}
              >
                {pair.rightLabel}
              </text>
              {(converted || answered) && (
                <text
                  x="496"
                  y={112 - rightH / 2 + 18}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="800"
                  fill="#0f766e"
                  fontFamily="ui-monospace, monospace"
                >
                  = {fmtIN(pair.rightVal)} {unit}
                </text>
              )}
            </g>
          </g>

          {/* Center pivot cap */}
          <circle cx="320" cy="154" r="14" fill="#ffffff" stroke="#0f766e" strokeWidth="3.5" />
          <text x="320" y="159" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f766e">
            {answered ? pair.sign : '?'}
          </text>

          {/* Status caption beneath fulcrum */}
          {answered && (
            <text x="320" y="232" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
              {pair.sign === '=' ? 'LEVEL' : pair.sign === '>' ? 'LEFT DOWN' : 'RIGHT DOWN'}
            </text>
          )}
        </svg>
      </Scene>

      {/* Big minimal action bar */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setConverted((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors ${
            converted
              ? 'border-amber-400 bg-amber-100 text-amber-950'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Scale className="h-4 w-4" />
          {converted ? 'Hide Converted' : 'Convert Both Pans'}
        </button>

        <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
          {['<', '=', '>'].map((sign) => {
            const isPicked = pickedSign === sign;
            const isTrue = sign === pair.sign;
            const btnStyle = isPicked
              ? isTrue
                ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                : 'border-amber-500 bg-amber-400 text-amber-950'
              : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-500 hover:bg-teal-50';
            return (
              <button
                key={sign}
                type="button"
                onClick={() => pickSign(sign)}
                aria-label={`Choose ${sign === '<' ? 'less than' : sign === '=' ? 'equal to' : 'greater than'}`}
                className={`flex h-12 w-16 cursor-pointer items-center justify-center rounded-xl border-2 text-2xl font-black transition-all ${btnStyle}`}
              >
                {sign}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 py-1.5">
          <button
            type="button"
            onClick={() => stepPair(-1)}
            aria-label="Previous pair"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[3.25rem] text-center font-mono text-xs font-bold tabular-nums text-slate-700">
            {pairIdx + 1} / {deck.pairs.length}
          </span>
          <button
            type="button"
            onClick={() => stepPair(1)}
            aria-label="Next pair"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {answered && (
        isCorrect ? (
          <CoachTip tone="aha" title="Correct">
            {fmtIN(pair.leftVal)} {unit} <strong>{pair.sign}</strong> {fmtIN(pair.rightVal)} {unit}
          </CoachTip>
        ) : (
          <CoachTip tone="oops" title="Retry">
            {fmtIN(pair.leftVal)} {unit} {pair.sign} {fmtIN(pair.rightVal)} {unit}
          </CoachTip>
        )
      )}
    </LabShell>
  );
}

const RIYA_BOTTLES = [
  { id: 'r_jug', label: '2 l', ml: 2000, cap: 2000, color: '#0284c7' },
  { id: 'r_500_1', label: '500 ml', ml: 500, cap: 500, color: '#38bdf8' },
  { id: 'r_500_2', label: '500 ml', ml: 500, cap: 500, color: '#0ea5e9' },
  { id: 'r_500_3', label: '500 ml', ml: 500, cap: 500, color: '#38bdf8' },
  { id: 'r_500_4', label: '500 ml', ml: 500, cap: 500, color: '#0ea5e9' },
];

const AARAV_BOTTLES = [
  { id: 'a_750_1', label: '750 ml', ml: 750, cap: 750, color: '#0d9488' },
  { id: 'a_750_2', label: '750 ml', ml: 750, cap: 750, color: '#14b8a6' },
  { id: 'a_750_3', label: '750 ml', ml: 750, cap: 750, color: '#0d9488' },
];

function RiyaAaravBottlesTab() {
  const [poured, setPoured] = useState(false);
  const [showMath, setShowMath] = useState(false);

  const tankTop = 98;
  const tankH = 180;
  const tankBottom = tankTop + tankH;
  const maxMl = 4500;
  const yForMl = (ml) => tankBottom - (ml / maxMl) * tankH;
  const hForMl = (ml) => (ml / maxMl) * tankH;

  const riyaTotal = 4000;
  const aaravTotal = 2250;
  const diffMl = riyaTotal - aaravTotal;

  // Build stacked segments from bottom up
  const buildSegments = (list) => {
    let acc = 0;
    return list.map((b) => {
      const yBottom = yForMl(acc);
      acc += b.ml;
      const yTop = yForMl(acc);
      return { ...b, segY: yTop, segH: yBottom - yTop };
    });
  };
  const riyaSegs = buildSegments(RIYA_BOTTLES);
  const aaravSegs = buildSegments(AARAV_BOTTLES);

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setPoured((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-bold shadow-xs transition-all ${
            poured
              ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              : 'border-sky-700 bg-sky-600 text-white hover:bg-sky-700'
          }`}
        >
          {poured ? <RotateCcw className="h-4 w-4" /> : <Droplets className="h-4 w-4" />}
          {poured ? 'Pour Back & Replay' : 'Pour All Bottles'}
        </button>

        <button
          type="button"
          onClick={() => setShowMath((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors ${
            showMath
              ? 'border-teal-600 bg-teal-50 text-teal-900'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showMath ? 'Hide Equation' : 'Show Equation'}
        </button>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 318" className="mx-auto block h-auto w-full max-w-[680px]" role="img" aria-label="Twin water tanks comparing Riya 4 litres and Aarav 2 litres 250 ml">
          {/* Column headers */}
          <text x="150" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0c4a6e">
            Riya (1 × 2 l + 4 × 500 ml)
          </text>
          <text x="490" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill="#115e59">
            Aarav (3 × 750 ml)
          </text>

          {/* Riya's bottles row */}
          <g transform="translate(22, 30)">
            {RIYA_BOTTLES.map((b, i) => {
              const isJug = i === 0;
              const bx = isJug ? 0 : 54 + (i - 1) * 52;
              return (
                <g key={b.id} opacity={poured ? 0.55 : 1}>
                  <JugIcon
                    x={bx}
                    y={0}
                    capacityMl={b.cap}
                    fillMl={poured ? 0 : b.ml}
                    w={isJug ? 34 : 28}
                    h={isJug ? 42 : 36}
                    liquid={b.color}
                    label={b.label}
                  />
                  {poured && (
                    <text
                      x={bx + (isJug ? 17 : 14)}
                      y="24"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="900"
                      fill="#0369a1"
                    >
                      ✓{i + 1}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Aarav's bottles row */}
          <g transform="translate(404, 34)">
            {AARAV_BOTTLES.map((b, i) => {
              const bx = i * 62;
              return (
                <g key={b.id} opacity={poured ? 0.55 : 1}>
                  <JugIcon
                    x={bx}
                    y={0}
                    capacityMl={b.cap}
                    fillMl={poured ? 0 : b.ml}
                    w={32}
                    h={38}
                    liquid={b.color}
                    label={b.label}
                  />
                  {poured && (
                    <text x={bx + 16} y="24" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0f766e">
                      ✓{i + 1}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Riya tank */}
          <g>
            <rect x="92" y={tankTop} width="124" height={tankH} rx="10" fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
            <g
              style={{
                transform: `scaleY(${poured ? 1 : 0})`,
                transformOrigin: `0px ${tankBottom}px`,
                transformBox: 'view-box',
                transition: 'transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {riyaSegs.map((seg) => (
                <g key={seg.id}>
                  <rect
                    x="95"
                    y={seg.segY}
                    width="118"
                    height={Math.max(1, seg.segH - 1)}
                    rx="3"
                    fill={seg.color}
                    opacity="0.9"
                  />
                  <text
                    x="154"
                    y={seg.segY + seg.segH / 2 + 4}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    {seg.label}
                  </text>
                </g>
              ))}
            </g>
            {/* Tick marks on left tank */}
            {[1000, 2000, 3000, 4000].map((ml) => {
              const ty = yForMl(ml);
              return (
                <g key={ml}>
                  <line x1="84" y1={ty} x2="100" y2={ty} stroke="#334155" strokeWidth="1.5" />
                  <text x="80" y={ty + 4} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#475569">
                    {ml / 1000} l
                  </text>
                </g>
              );
            })}
            <text x="154" y="302" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0c4a6e">
              {poured ? '4,000 ml (4 l)' : '0 ml'}
            </text>
          </g>

          {/* Aarav tank */}
          <g>
            <rect x="424" y={tankTop} width="124" height={tankH} rx="10" fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
            <g
              style={{
                transform: `scaleY(${poured ? 1 : 0})`,
                transformOrigin: `0px ${tankBottom}px`,
                transformBox: 'view-box',
                transition: 'transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {aaravSegs.map((seg) => (
                <g key={seg.id}>
                  <rect
                    x="427"
                    y={seg.segY}
                    width="118"
                    height={Math.max(1, seg.segH - 1)}
                    rx="3"
                    fill={seg.color}
                    opacity="0.9"
                  />
                  <text
                    x="486"
                    y={seg.segY + seg.segH / 2 + 4}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    {seg.label}
                  </text>
                </g>
              ))}
            </g>
            {/* Tick marks on right tank */}
            {[1000, 2000, 3000, 4000].map((ml) => {
              const ty = yForMl(ml);
              return (
                <g key={ml}>
                  <line x1="540" y1={ty} x2="556" y2={ty} stroke="#334155" strokeWidth="1.5" />
                  <text x="560" y={ty + 4} textAnchor="start" fontSize="10.5" fontWeight="700" fill="#475569">
                    {ml / 1000} l
                  </text>
                </g>
              );
            })}
            <text x="486" y="302" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#115e59">
              {poured ? '2,250 ml (2 l 250 ml)' : '0 ml'}
            </text>
          </g>

          {/* Difference bar bridge between tanks */}
          {poured && (
            <g>
              {/* Horizontal level guides */}
              <line x1="216" y1={yForMl(riyaTotal)} x2="424" y2={yForMl(riyaTotal)} stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4" />
              <line x1="216" y1={yForMl(aaravTotal)} x2="424" y2={yForMl(aaravTotal)} stroke="#0d9488" strokeWidth="2" strokeDasharray="5 4" />

              {/* Glowing difference bar */}
              <rect
                x="252"
                y={yForMl(riyaTotal)}
                width="136"
                height={hForMl(diffMl)}
                rx="10"
                fill="#fef3c7"
                stroke="#d97706"
                strokeWidth="2.5"
              />
              <text x="320" y={yForMl(riyaTotal) + hForMl(diffMl) / 2 - 12} textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">
                DIFFERENCE
              </text>
              <text x="320" y={yForMl(riyaTotal) + hForMl(diffMl) / 2 + 7} textAnchor="middle" fontSize="16" fontWeight="900" fill="#78350f">
                {fmtIN(diffMl)} ml
              </text>
              <text x="320" y={yForMl(riyaTotal) + hForMl(diffMl) / 2 + 24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e">
                ({fmtSplit1000(diffMl, 'l', 'ml')})
              </text>
            </g>
          )}
        </svg>
      </Scene>

      {showMath && (
        <div className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-3 text-xs font-semibold text-slate-700 sm:grid-cols-3 sm:text-[13px]">
          <div className="rounded-xl bg-sky-50 px-3 py-2 text-center text-sky-950">
            <div className="text-[11px] font-bold uppercase text-sky-700">Riya</div>
            <div className="mt-0.5 font-mono tabular-nums">2,000 + 4 × 500 = <strong>4,000 ml</strong></div>
          </div>
          <div className="rounded-xl bg-teal-50 px-3 py-2 text-center text-teal-950">
            <div className="text-[11px] font-bold uppercase text-teal-700">Aarav</div>
            <div className="mt-0.5 font-mono tabular-nums">3 × 750 = <strong>2,250 ml</strong></div>
          </div>
          <div className="rounded-xl bg-amber-50 px-3 py-2 text-center text-amber-950">
            <div className="text-[11px] font-bold uppercase text-amber-700">Riya − Aarav</div>
            <div className="mt-0.5 font-mono tabular-nums">4,000 − 2,250 = <strong>1,750 ml</strong></div>
          </div>
        </div>
      )}

      {poured && (
        <CoachTip tone="aha" title="Riya +1,750 ml">
          Riya 4,000 ml − Aarav 2,250 ml = <strong>1,750 ml (1 l 750 ml)</strong>.
        </CoachTip>
      )}
    </LabShell>
  );
}

const TABS = [
  { id: 'picnic', label: 'Picnic Fruit Sort' },
  { id: 'balance', label: '< = > Balance' },
  { id: 'bottles', label: 'Riya & Aarav Bottles' },
];

export default function S03TiltingBalanceSim() {
  const [tab, setTab] = useState('picnic');

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'picnic' && <PicnicFruitSortTab />}
      {tab === 'balance' && <BalanceCompareTab />}
      {tab === 'bottles' && <RiyaAaravBottlesTab />}
    </div>
  );
}
